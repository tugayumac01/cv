import { hashSync } from "bcryptjs";

const password = process.argv[2];
if (!password) {
  console.error("Usage: node scripts/hash-admin-password.mjs <password>");
  process.exit(1);
}

const hash = hashSync(password, 12);
console.log(hash);
