const fs = require("fs");
const path = require("path");

const pagesDir = path.join(__dirname, "..", "pages");
const publicDir = path.join(__dirname, "..", "public");

const contentTypes = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "application/javascript",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon"
};

function servePage(res, filePath, statusCode = 200) {
  fs.readFile(filePath, "utf-8", (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("Internal Server Error");
      return;
    }
    res.writeHead(statusCode, { "Content-Type": "text/html" });
    res.end(data);
  });
}

function serveStatic(res, filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const contentType = contentTypes[ext] || "application/octet-stream";

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain" });
      res.end("Not Found");
      return;
    }
    res.writeHead(200, { "Content-Type": contentType });
    res.end(data);
  });
}

module.exports = (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;

  if (pathname === "/" || pathname === "/home") {
    servePage(res, path.join(pagesDir, "home.html"));
  } else if (pathname === "/about") {
    servePage(res, path.join(pagesDir, "about.html"));
  } else if (pathname === "/contact") {
    servePage(res, path.join(pagesDir, "contact.html"));
  } else if (pathname.startsWith("/public/")) {
    const relativePath = pathname.replace("/public/", "");
    const filePath = path.normalize(path.join(publicDir, relativePath));

    if (!filePath.startsWith(publicDir)) {
      res.writeHead(400, { "Content-Type": "text/plain" });
      res.end("Bad Request");
      return;
    }

    serveStatic(res, filePath);
  } else {
    servePage(res, path.join(pagesDir, "404.html"), 404);
  }
};
