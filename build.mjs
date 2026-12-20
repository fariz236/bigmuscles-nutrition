import { cp, mkdir, copyFile, rm } from "node:fs/promises";

await rm("dist", { recursive: true, force: true });
await mkdir("dist", { recursive: true });
for (const file of ["index.html", "styles.css", "app.js", "catalog.js", "checkout.js", "admin.html", "admin.js", "admin.css", "_headers"]) {
  await copyFile(file, "dist/" + file);
}
await cp("assets", "dist/assets", { recursive: true });
console.log("Store assets ready in dist/. Deploy with the Worker.");
