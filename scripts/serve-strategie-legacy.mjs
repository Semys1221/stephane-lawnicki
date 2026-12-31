import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { dirname, extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../apps/strategie-legacy");
const port = Number(process.env.PORT || 3000);

const types = {
  ".html": "text/html; charset=utf-8",
};

function send(res, status, body, headers = {}) {
  res.writeHead(status, headers);
  res.end(body);
}

createServer((req, res) => {
  const url = new URL(req.url || "/", "http://127.0.0.1");
  const relative = url.pathname === "/" ? "/index.html" : url.pathname;
  const target = resolve(root, `.${normalize(relative)}`);

  if (target !== root && !target.startsWith(root + sep)) {
    send(res, 404, "The page could not be found\n", {
      "content-type": "text/plain; charset=utf-8",
    });
    return;
  }

  if (!existsSync(target) || !statSync(target).isFile()) {
    send(res, 404, "The page could not be found\n", {
      "content-type": "text/plain; charset=utf-8",
    });
    return;
  }

  res.writeHead(200, {
    "content-type": types[extname(target)] || "application/octet-stream",
  });
  createReadStream(target).pipe(res);
}).listen(port, "127.0.0.1");
