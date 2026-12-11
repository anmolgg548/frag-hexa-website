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

function extractUpiFromText(text) {
  if (!text) return "";
  const direct = text.match(/upi:\/\/pay\?[^"'\\\s<>]+/i);
  if (direct && direct[0]) return direct[0].replace(/&amp;/g, "&");
  try {
    const decoded = decodeURIComponent(text);
    const decMatch = decoded.match(/upi:\/\/pay\?[^"'\\\s<>]+/i);
    if (decMatch && decMatch[0]) return decMatch[0].replace(/&amp;/g, "&");
  } catch (_) {}
  return "";
}

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();

  const action = req.query.action || "";
  const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});

  try {
    if (action === "test") {
      const spRes = await fetch("https://spacepay.in/api/payment/v1/pay", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          public_key: PUBLIC_KEY,
          secret_key: SECRET_KEY,
          customer_mobile: "9876543210",
          amount: "10",
          order_id: "TEST_" + Date.now(),
          redirect_url: "https://www.fraghexa.in",
          note: "Test order"
        })
      });
      const rawText = await spRes.text();
      return res.status(200).json({ httpStatus: spRes.status, spacepayResponse: rawText });
    }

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
      const spOrderId = spData?.result?.orderId || spData?.orderId || orderId;

      if (!paymentUrl) {
        return res.status(200).json({
          status: false,
          message: spData.message || spData.error || "SpacePay error: " + rawText.slice(0, 120)
        });
      }

      // Extract upi:// link from SpacePay API response or checkout page HTML
      let upiLink =
        spData?.result?.upi_link ||
        spData?.result?.upi_intent ||
        spData?.upi_link ||
        extractUpiFromText(rawText);

      if (!upiLink) {
        try {
          const pageRes = await fetch(paymentUrl);
          const pageHtml = await pageRes.text();
          upiLink = extractUpiFromText(pageHtml);
        } catch (_) {}
      }

      await db.collection("depositOrders").doc(orderId).set(
        { spacepayOrderId: spOrderId },
        { merge: true }
      );

      return res.status(200).json({
        status: true,
        payment_url: paymentUrl,
        upi_link: upiLink
      });
    }

    // 2. WEBHOOK CALLBACK (?action=webhook)
    if (action === "webhook") {
      const incomingId = body.order_id || body.ORDERID || body.orderId || req.query.order_id || "";
      if (!incomingId) return res.status(400).send("Missing order_id");

      const verifyRes = await fetch("https://spacepay.in/api/payment/v1/order-status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          public_key: PUBLIC_KEY,
          secret_key: SECRET_KEY,
          order_id: incomingId
        })
      });

      const verifyData = await verifyRes.json();
      const details = verifyData?.order_details || {};
      if (String(details.STATUS || "").toUpperCase() !== "SUCCESS") {
        return res.status(200).send("Payment not verified as SUCCESS");
      }

      let orderDocRef = db.collection("depositOrders").doc(incomingId);
      let orderSnap = await orderDocRef.get();

      if (!orderSnap.exists) {
        const qSnap = await db.collection("depositOrders")
          .where("spacepayOrderId", "==", incomingId)
          .limit(1)
          .get();
        if (qSnap.empty) return res.status(404).send("Order not found");
        orderDocRef = qSnap.docs[0].ref;
        orderSnap = qSnap.docs[0];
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
          gatewayRef: details.BANKTXNID || "",
          processedAt: now
        });

        tx.update(db.collection("transactions").doc(fsOrderId), {
          status: "SUCCESS",
          gatewayRef: details.BANKTXNID || ""
        });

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

      return res.status(200).send("OK");
    }

    return res.status(200).json({ status: true, message: "SpacePay Vercel API Active" });
  } catch (err) {
    return res.status(200).json({ status: false, message: "Server error: " + err.message });
  }
};
