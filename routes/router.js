const fs = require("fs");
const path = require("path");

// Helper function to serve HTML files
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

module.exports = (req, res) => {
  const url = req.url;

  // Routes
  if (url === "/" || url === "/home") {
    servePage(res, path.join(__dirname, "../pages/home.html"));
  } else if (url === "/about") {
    servePage(res, path.join(__dirname, "../pages/about.html"));
  } else if (url === "/contact") {
    servePage(res, path.join(__dirname, "../pages/contact.html"));
  } else if (url.startsWith("/public")) {
    // Serve CSS
    const filePath = path.join(__dirname, "..", url);
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404);
        res.end();
      } else {
        res.writeHead(200, { "Content-Type": "text/css" });
        res.end(data);
      }
    });
  } else {
    servePage(
      res,
      path.join(__dirname, "../pages/404.html"),
      404
    );
  }
};
