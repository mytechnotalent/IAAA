const { execSync } = require("child_process");
function check(cmd) { try { return execSync(cmd, {stdio:"pipe"}).toString().trim(); } catch (e) { return "MISSING"; } }
console.log("node:", check("node --version"));
console.log("npm:", check("npm --version"));
console.log("git:", check("git --version"));
console.log("pi:", check("pi --version"));
