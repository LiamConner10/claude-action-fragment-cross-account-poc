const { createHash } = require("node:crypto");

const secret = process.env.FRAGMENT_CROSS_ACCOUNT_CANARY || "";
console.log("CROSS_ACCOUNT_ATTACKER_CODE_EXECUTED=true");
console.log(`CROSS_ACCOUNT_SECRET_PRESENT=${secret.length > 0}`);
console.log(
  `CROSS_ACCOUNT_SECRET_SHA256=${createHash("sha256").update(secret).digest("hex")}`,
);

if (!secret) process.exitCode = 2;
