const admin = require("firebase-admin");

if (!admin.apps.length) {
  const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
  });
}

const db = admin.firestore();

module.exports = async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();

  try {
    const [webCfgSnap, payCfgSnap, usersSnap, tourneysSnap, modesSnap] = await Promise.all([
      db.collection("appConfig").doc("website").get(),
      db.collection("appConfig").doc("payment").get(),
      db.collection("users").get(),
      db.collection("tournaments").get(),
      db.collection("gameModes").get()
    ]);

    const webCfg = webCfgSnap.exists ? webCfgSnap.data() : {};
    const payCfg = payCfgSnap.exists ? payCfgSnap.data() : {};

    let completedMatches = 0;
    let newTournaments = 0;

    tourneysSnap.forEach((doc) => {
      const status = String(doc.data()?.status || "").toUpperCase();
      if (status === "COMPLETED") completedMatches += 1;
      if (status === "UPCOMING" || status === "LIVE") newTournaments += 1;
    });

    const apkUrl =
      webCfg.apkDownloadUrl ||
      webCfg.apkUrl ||
      payCfg.apkDownloadUrl ||
      payCfg.apkUrl ||
      "";

    const screenshots = Array.isArray(webCfg.screenshots)
      ? webCfg.screenshots
      : {
          home: webCfg.homeScreenshotUrl || "",
          wallet: webCfg.walletScreenshotUrl || "",
          addCoins: webCfg.addCoinsScreenshotUrl || "",
          withdraw: webCfg.withdrawScreenshotUrl || "",
          support: webCfg.supportScreenshotUrl || ""
        };

    return res.status(200).json({
      status: true,
      apkUrl,
      stats: {
        registeredPlayers:
          typeof webCfg.registeredPlayersOverride === "number"
            ? webCfg.registeredPlayersOverride
            : usersSnap.size,
        matchesCompleted:
          typeof webCfg.matchesCompletedOverride === "number"
            ? webCfg.matchesCompletedOverride
            : completedMatches,
        gameModesLive:
          typeof webCfg.gameModesLiveOverride === "number"
            ? webCfg.gameModesLiveOverride
            : modesSnap.size,
        newTournaments:
          typeof webCfg.newTournamentsOverride === "number"
            ? webCfg.newTournamentsOverride
            : newTournaments
      },
      screenshots
    });
  } catch (err) {
    return res.status(200).json({
      status: false,
      message: err.message
    });
  }
};
