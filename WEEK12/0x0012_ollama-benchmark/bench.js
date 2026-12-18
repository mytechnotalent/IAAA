const http = require("http");
function ping(url, cb){ http.get(url, res => { cb(res.statusCode); }).on("error", () => cb("ERR")); }
ping("http://localhost:11434/api/tags", (s) => console.log("Ollama status:", s));
