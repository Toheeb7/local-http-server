const http = require("http");
const homeRoute = require("./routes/home");
const aboutRoute = require("./routes/about");
const { getTasks, createTask } = require("./routes/tasks");

const server = http.createServer((req, res) => {
  if (req.url === "/" && req.method === "GET") {
    homeRoute(req, res);
  }

  else if (req.url === "/about" && req.method === "GET") {
    aboutRoute(req, res);
  }

  else if (req.url === "/api/tasks" && req.method === "GET") {
    getTasks(res);
  }

  else if (req.url === "/api/tasks" && req.method === "POST") {
    createTask(req, res);
  }

  else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("404 Not Found");
  }
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
