const sendResponse = require("../utils/sendResponse");

function aboutRoute(req, res) {
  sendResponse(res, 200, "text/html", "<h1>About Page</h1>");
}

module.exports = aboutRoute;
