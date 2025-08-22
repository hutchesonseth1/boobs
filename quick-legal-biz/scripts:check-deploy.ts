const https = require("https");

https.get("https://YOUR_PROJECT.vercel.app", (res) => {
  if (res.statusCode === 200) {
    console.log("✅ Deployment looks good!");
    process.exit(0);
  } else {
    console.error("❌ Deployment failed with status:", res.statusCode);
    process.exit(1);
  }
}).on("error", (e) => {
  console.error("❌ Deployment unreachable:", e.message);
  process.exit(1);
});
