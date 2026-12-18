// Simulated tool loop
const tools = {
  read: (f) => "contents of " + f,
  bash: (c) => "ran: " + c,
};
function agent(task) {
  console.log("Task:", task);
  console.log("Tool read:", tools.read("app.js"));
  console.log("Tool bash:", tools.bash("npm test"));
}
agent("fix bug");
