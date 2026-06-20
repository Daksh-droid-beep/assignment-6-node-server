// Import required modules
const http = require("http");
const router = require("./routes/router");

// Define port
const PORT = process.env.PORT || 3000;

// Create server
const server = http.createServer((req, res) => {
  req.on("error", (err) => {
    console.error("Request error:", err);
  });

  res.on("error", (err) => {
    console.error("Response error:", err);
  });

  router(req, res);
});

// Start server
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
