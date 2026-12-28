const http = require("http");
const fs = require("fs");
const path = require("path");
const { URL } = require("url");

const PORT = process.env.PORT || 3000;
const DATA_FILE = path.join(__dirname, "data", "tasks.json");
const PUBLIC_DIR = path.join(__dirname, "public");

function readTasks() {
  try { return JSON.parse(fs.readFileSync(DATA_FILE, "utf8")); }
  catch { return []; }
}
function saveTasks(tasks) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2));
}
function send(res, status, data, type = "application/json") {
  res.writeHead(status, { "Content-Type": `${type}; charset=utf-8`, "Access-Control-Allow-Origin": "*" });
  res.end(type === "application/json" ? JSON.stringify(data) : data);
}
function body(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", chunk => raw += chunk);
    req.on("end", () => {
      try { resolve(raw ? JSON.parse(raw) : {}); } catch (e) { reject(e); }
    });
  });
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  if (req.method === "OPTIONS") {
    res.writeHead(204, { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "GET,POST,PUT,DELETE,OPTIONS", "Access-Control-Allow-Headers": "Content-Type" });
    return res.end();
  }

  if (url.pathname.startsWith("/api/tasks")) {
    let tasks = readTasks();
    if (req.method === "GET" && url.pathname === "/api/tasks") return send(res, 200, tasks);

    if (req.method === "POST" && url.pathname === "/api/tasks") {
      try {
        const input = await body(req);
        if (!input.title || !input.title.trim()) return send(res, 400, { error: "Task title is required." });
        const task = { id: Date.now().toString(), title: input.title.trim(), subject: (input.subject || "General").trim(), dueDate: input.dueDate || "", completed: false, createdAt: new Date().toISOString() };
        tasks.unshift(task); saveTasks(tasks);
        return send(res, 201, task);
      } catch { return send(res, 400, { error: "Invalid JSON." }); }
    }

    const match = url.pathname.match(/^\/api\/tasks\/([^/]+)$/);
    if (match) {
      const id = match[1];
      const index = tasks.findIndex(t => t.id === id);
      if (index < 0) return send(res, 404, { error: "Task not found." });
      if (req.method === "PUT") {
        try {
          const input = await body(req);
          tasks[index] = { ...tasks[index], ...input, id };
          saveTasks(tasks); return send(res, 200, tasks[index]);
        } catch { return send(res, 400, { error: "Invalid JSON." }); }
      }
      if (req.method === "DELETE") {
        tasks.splice(index, 1); saveTasks(tasks); return send(res, 200, { success: true });
      }
    }
    return send(res, 405, { error: "Method not allowed." });
  }

  const requested = url.pathname === "/" ? "index.html" : decodeURIComponent(url.pathname.slice(1));
  const filePath = path.resolve(PUBLIC_DIR, requested);
  if (!filePath.startsWith(PUBLIC_DIR + path.sep)) return send(res, 403, "Forbidden", "text/plain");
  fs.readFile(filePath, (err, content) => {
    if (err) return send(res, 404, "Not found", "text/plain");
    const ext = path.extname(filePath);
    const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".png": "image/png", ".svg": "image/svg+xml" };
    send(res, 200, content, types[ext] || "application/octet-stream");
  });
});

server.listen(PORT, () => console.log(`CampusConnect is running at http://localhost:${PORT}`));