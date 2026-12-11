const admin = require("firebase-admin");

if (!admin.apps.length) {
  const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
}

const db = admin.firestore();

const PUBLIC_KEY = "pk_366c55664b77fa4828cd455508e0cc43b1c344a0f2bf2e3b5c960316d73ad9c0";
const SECRET_KEY = "bbba2d558b81f8781cd2462bae23a78d7b97389bc0b74c9fae48a1b967cf444a";

function parseBody(req) {
  if (!req.body) return {};
  if (typeof req.body === "object") return req.body;
  try {
    return JSON.parse(req.body);
  } catch (_) {
    const params = new URLSearchParams(req.body);
    const obj = {};
    for (const [k, v] of params.entries()) obj[k] = v;
    return obj;
  }
}

function extractGatewayStatus(verifyData) {
  const candidates = [
    verifyData?.order_details?.STATUS,
    verifyData?.order_details?.status,
    verifyData?.result?.STATUS,
    verifyData?.result?.status,
    verifyData?.result?.txn_status,
    verifyData?.data?.STATUS,
    verifyData?.data?.status,
    typeof verifyData?.status === "string" ? verifyData.status : ""
  ];
  for (const c of candidates) {
    if (c && String(c).trim()) return String(c).trim().toUpperCase();
  }
  return "";
}

async function verifyAndCreditOrder(incomingOrderId) {
  if (!incomingOrderId) return { ok: false, status: "MISSING_ID" };

  let orderDocRef = db.collection("depositOrders").doc(incomingOrderId);
  let orderSnap = await orderDocRef.get();

  if (!orderSnap.exists) {
    const qSnap = await db.collection("depositOrders")
      .where("spacepayOrderId", "==", incomingOrderId)
      .limit(1)
      .get();
    if (qSnap.empty) return { ok: false, status: "ORDER_NOT_FOUND" };
    orderDocRef = qSnap.docs[0].ref;
    orderSnap = qSnap.docs[0];
  }

  const existingOrder = orderSnap.data();
  if (existingOrder?.status === "SUCCESS") {
    return { ok: true, status: "SUCCESS" };
  }

  const checkIds = Array.from(
    new Set([incomingOrderId, orderSnap.id, existingOrder?.spacepayOrderId].filter(Boolean))
  );

  let verifiedSuccess = false;
  let bankTxnId = "";
  let lastRaw = "";

  for (const idToCheck of checkIds) {
    try {
      const verifyRes = await fetch("https://spacepay.in/api/payment/v1/order-status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          public_key: PUBLIC_KEY,
          secret_key: SECRET_KEY,
          order_id: idToCheck
        })
      });
      const raw = await verifyRes.text();
      lastRaw = raw;
      const verifyData = JSON.parse(raw);
      const st = extractGatewayStatus(verifyData);
      if (["SUCCESS", "PAID", "COMPLETED", "TXN_SUCCESS"].includes(st)) {
        verifiedSuccess = true;
        bankTxnId =
          verifyData?.order_details?.BANKTXNID ||
          verifyData?.result?.utr ||
          verifyData?.result?.bank_txn_id ||
          verifyData?.data?.utr ||
          verifyData?.utr ||
          "";
        break;
      }
    } catch (_) {}
  }

  if (!verifiedSuccess) {
    return { ok: false, status: "PENDING", debug: lastRaw.slice(0, 220) };
  }

  const fsOrderId = orderSnap.id;

  await db.runTransaction(async (tx) => {
    const freshOrderSnap = await tx.get(orderDocRef);
    const order = freshOrderSnap.data();
    if (!order || order.status === "SUCCESS") return;

    const userId = order.userId;
    const amount = Number(order.amount) || 0;
    const userRef = db.collection("users").doc(userId);
    const userSnap = await tx.get(userRef);
    if (!userSnap.exists) throw new Error("User not found");

    const user = userSnap.data();
    const now = Date.now();

    const bonusSnap = await tx.get(db.collection("appConfig").doc("bonusSettings"));
    const bonusCfg = bonusSnap.exists
      ? bonusSnap.data()
      : { firstDepositEnabled: true, firstDepositPercent: 25 };

    let bonusCoins = 0;
    const userUpdates = {
      depositCoins: admin.firestore.FieldValue.increment(amount)
    };

    if (bonusCfg.firstDepositEnabled && !user.firstDepositClaimed && Number(bonusCfg.firstDepositPercent) > 0) {
      bonusCoins = Math.floor((amount * Number(bonusCfg.firstDepositPercent)) / 100);
      userUpdates.firstDepositClaimed = true;
      if (bonusCoins > 0) {
        userUpdates.bonusCoins = admin.firestore.FieldValue.increment(bonusCoins);
      }
    }

    tx.update(orderDocRef, {
      status: "SUCCESS",
      gatewayRef: bankTxnId,
      processedAt: now
    });

    tx.set(
      db.collection("transactions").doc(fsOrderId),
      {
        status: "SUCCESS",
        gatewayRef: bankTxnId
      },
      { merge: true }
    );

    tx.update(userRef, userUpdates);

    if (bonusCoins > 0) {
      const bTxRef = db.collection("transactions").doc();
      tx.set(bTxRef, {
        txId: bTxRef.id,
        userId,
        type: "FIRST_DEPOSIT_BONUS",
        walletBucket: "BONUS_COINS",
        amount: bonusCoins,
        isCredit: true,
        status: "SUCCESS",
        gatewayRef: fsOrderId,
        note: `${bonusCfg.firstDepositPercent}% First Deposit Bonus`,
        timestamp: now
      });
    }
  });

  return { ok: true, status: "SUCCESS" };
}

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();

  const action = req.query.action || "";
  const body = parseBody(req);

  try {
    // 1. CREATE ORDER (?action=create)
    if (action === "create") {
      const { orderId, amount } = body;
      if (!orderId || !amount || Number(amount) <= 0) {
        return res.status(200).json({ status: false, message: "Invalid orderId or amount" });
      }

      const spRes = await fetch("https://spacepay.in/api/payment/v1/pay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          public_key: PUBLIC_KEY,
          secret_key: SECRET_KEY,
          customer_mobile: "9876543210",
          amount: String(amount),
          order_id: orderId,
          redirect_url: "https://www.fraghexa.in",
          note: "Add money"
        })
      });

      const rawText = await spRes.text();
      let spData = {};
      try {
        spData = JSON.parse(rawText);
      } catch (_) {
        return res.status(200).json({ status: false, message: "SpacePay Invalid Response: " + rawText.slice(0, 120) });
      }

      const paymentUrl = spData?.result?.payment_url || spData?.payment_url || "";
      const spOrderId = spData?.result?.orderId || spData?.result?.order_id || spData?.orderId || orderId;

      if (!paymentUrl) {
        return res.status(200).json({
          status: false,
          message: spData.message || spData.error || "SpacePay error: " + rawText.slice(0, 120)
        });
      }

      await db.collection("depositOrders").doc(orderId).set(
        { spacepayOrderId: spOrderId },
        { merge: true }
      );

      return res.status(200).json({
        status: true,
        payment_url: paymentUrl
      });
    }

    // 2. ACTIVE VERIFY SINGLE ORDER (?action=verify)
    if (action === "verify") {
      const orderId = body.orderId || body.order_id || req.query.orderId || req.query.order_id || "";
      const result = await verifyAndCreditOrder(orderId);
      return res.status(200).json(result);
    }

    // 3. AUTO-SYNC ALL PENDING ORDERS (?action=sync-pending)
    if (action === "sync-pending") {
      const snap = await db.collection("depositOrders")
        .where("status", "==", "PENDING")
        .limit(20)
        .get();

      const results = [];
      for (const doc of snap.docs) {
        const check = await verifyAndCreditOrder(doc.id);
        results.push({
          orderId: doc.id,
          amount: doc.data().amount,
          ...check
        });
      }
      return res.status(200).json({ checked: results.length, results });
    }

    // 4. WEBHOOK CALLBACK (?action=webhook)
    if (action === "webhook") {
      const incomingId =
        body.order_id ||
        body.ORDERID ||
        body.orderId ||
        body.customer_order_id ||
        body?.data?.order_id ||
        body?.result?.order_id ||
        req.query.order_id ||
        req.query.orderId ||
        "";
      const result = await verifyAndCreditOrder(incomingId);
      return res.status(200).send(result.ok ? "OK" : result.status);
    }

    return res.status(200).json({ status: true, message: "SpacePay Vercel API Active" });
  } catch (err) {
    return res.status(200).json({ status: false, message: "Server error: " + err.message });
  }
};
