const admin = require("firebase-admin");

if (!admin.apps.length) {
  const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
}

const db = admin.firestore();

async function getFastCount(query) {
  if (typeof query.count === "function") {
    const snap = await query.count().get();
    return snap.data().count || 0;
  }
  const snap = await query.select().get();
  return snap.size;
}

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  // Vercel CDN Cache: 5 min fresh + 10 min stale-while-revalidate (saves 99% Firestore reads)
  res.setHeader("Cache-Control", "public, s-maxage=300, stale-while-revalidate=600");

  if (req.method === "OPTIONS") return res.status(200).end();

  try {
    const [
      webCfgSnap,
      payCfgSnap,
      totalUsersCount,
      completedMatchesCount,
      newTournamentsCount,
      modesCount
    ] = await Promise.all([
      db.collection("appConfig").doc("website").get(),
      db.collection("appConfig").doc("payment").get(),
      getFastCount(db.collection("users")),
      getFastCount(db.collection("tournaments").where("status", "==", "COMPLETED")),
      getFastCount(db.collection("tournaments").where("status", "in", ["UPCOMING", "LIVE"])),
      getFastCount(db.collection("gameModes"))
    ]);

    const webCfg = webCfgSnap.exists ? webCfgSnap.data() : {};
    const payCfg = payCfgSnap.exists ? payCfgSnap.data() : {};

    const apkUrl =
      webCfg.apkDownloadUrl ||
      webCfg.apkUrl ||
      payCfg.apkDownloadUrl ||
      payCfg.apkUrl ||
      "./FragHexa.apk";

    return res.status(200).json({
      status: true,
      apkUrl,
      apkVersion: webCfg.apkVersion || "v1.0.0",
      stats: {
        registeredPlayers:
          typeof webCfg.registeredPlayersOverride === "number"
            ? webCfg.registeredPlayersOverride
            : totalUsersCount,
        matchesCompleted:
          typeof webCfg.matchesCompletedOverride === "number"
            ? webCfg.matchesCompletedOverride
            : completedMatchesCount,
        gameModesLive:
          typeof webCfg.gameModesLiveOverride === "number"
            ? webCfg.gameModesLiveOverride
            : modesCount,
        newTournaments:
          typeof webCfg.newTournamentsOverride === "number"
            ? webCfg.newTournamentsOverride
            : newTournamentsCount
      },
      screenshots: {
        home: webCfg.homeScreenshotUrl || "",
        wallet: webCfg.walletScreenshotUrl || "",
        addCoins: webCfg.addCoinsScreenshotUrl || "",
        withdraw: webCfg.withdrawScreenshotUrl || "",
        support: webCfg.supportScreenshotUrl || ""
      }
    });
  } catch (err) {
    res.setHeader("Cache-Control", "no-store");
    return res.status(200).json({
      status: false,
      message: err.message
    });
  }
};
