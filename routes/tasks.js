const fs = require("fs");
const path = require("path");
const sendResponse = require("../utils/sendResponse");
const parseBody = require("../utils/parseBody");

const dataPath = path.join(__dirname, "../data/tasks.json");

function getTasks(res) {
  const tasks = JSON.parse(fs.readFileSync(dataPath, "utf8"));
  sendResponse(res, 200, "application/json", JSON.stringify(tasks));
}

async function createTask(req, res) {
  try {
    const body = await parseBody(req);
    const tasks = JSON.parse(fs.readFileSync(dataPath, "utf8"));

    const newTask = {
      id: Date.now(),
      title: body.title
    };

    tasks.push(newTask);
    fs.writeFileSync(dataPath, JSON.stringify(tasks, null, 2));

    sendResponse(res, 201, "application/json", JSON.stringify(newTask));
  } catch {
    sendResponse(res, 400, "application/json", JSON.stringify({ error: "Bad request" }));
  }
}

module.exports = { getTasks, createTask };
