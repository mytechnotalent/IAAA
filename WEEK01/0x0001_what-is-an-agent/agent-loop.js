// A toy agent loop. No LLM; simulates model decisions.
function runAgent(goal) {
  const steps = [];
  steps.push("read file");
  steps.push("edit file");
  steps.push("run tests");
  return { goal, steps, done: true };
}
console.log(JSON.stringify(runAgent("fix typo"), null, 2));
