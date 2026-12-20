import { randomBytes } from "node:crypto";
import { writeFile } from "node:fs/promises";

try {
  await writeFile(".dev.vars", "ADMIN_TOKEN=" + randomBytes(32).toString("hex") + "\n", {flag:"wx", mode:0o600});
} catch (error) {
  if (error.code !== "EEXIST") throw error;
}
console.log("Store http://127.0.0.1:5180/ · Admin http://127.0.0.1:5180/admin");
console.log("Find the private admin key after ADMIN_TOKEN= in .dev.vars.");
