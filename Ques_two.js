const http = require("http");

http.createServer((req, res) => {
  res.end("Welcome to Node.js");
}).listen(3000);
