// Import required modules
const http = require("http");
const fs = require("fs");
const path = require("path");
const router = require("./routes/router");

// Define port
const PORT = 3000;

// Create server
const server = http.createServer((req, res) => {
  router(req, res);
});

// Start server
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
