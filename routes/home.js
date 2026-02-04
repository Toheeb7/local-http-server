const fs = require("fs");
const path = require("path");
const sendResponse = require("../utils/sendResponse");

function homeRoute(req, res) {
  const filePath = path.join(__dirname, "../public/index.html");
  const html = fs.readFileSync(filePath, "utf8");
  sendResponse(res, 200, "text/html", html);
}

module.exports = homeRoute;
