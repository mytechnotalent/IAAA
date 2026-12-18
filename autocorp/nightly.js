const fs = require("fs");
const A = require("./autocorp");

const text = fs.readFileSync("products.yml", "utf8");
const config = A.parseProductsConfig(text);
const issues = [{ title: "Fix typo in README" }, { title: "Fix auth bypass" }];
const company = A.runCompany(config.products, issues);
const tests = A.runTests([{ status: "pass" }, { status: "pass" }, { status: "pass" }]);
const escalations = company.results.filter((r) => r.status === "escalated").map((r) => r.issue);

const report = A.nightlyReport({
  date: new Date().toISOString().slice(0, 10),
  products: config.products.map((p) => p.name),
  summary: company.summary,
  tests,
  escalations,
  nextSteps: "CEO reviews escalations and selects next products.",
});

fs.writeFileSync("nightly-report.md", report);
console.log(report);
console.log("\nDigest:", A.ceoDigest({ summary: company.summary, tests }));
