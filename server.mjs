import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";

const port = Number(process.env.PORT || 5173);
// File previews load these fonts via CSS. Chrome blocks file:// preloads with crossorigin.
const preloads = ["bsd-800", "isa-400", "isa-600"].map(
  name => `</assets/fonts/${name}.woff2>; rel=preload; as=font; type="font/woff2"; crossorigin`
);
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".woff2": "font/woff2",
  ".webp": "image/webp",
};

const server = createServer(async (request, response) => {
  const path = request.url.split("?")[0];
  const file = path === "/" ? "/index.html" : path;
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }
  if (!/^\/(index\.html|app\.js|styles\.css|assets\/(cut|img|fonts)\/[\w-]+\.(webp|woff2))$/.test(file)) {
    response.writeHead(404).end();
    return;
  }
  try {
    const data = await readFile(new URL("." + file, import.meta.url));
    if (file === "/index.html") response.setHeader("Link", preloads);
    response.writeHead(200, {
      "Content-Type": types[extname(file)],
      "Cache-Control": "no-cache",
    }).end(data);
  } catch (error) {
    response.writeHead(error.code === "ENOENT" ? 404 : 500).end();
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`BigMuscles Nutrition running at http://127.0.0.1:${port}/`);
});
