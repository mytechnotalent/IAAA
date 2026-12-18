const fs = require("fs");
const A = require("./autocorp");

const text = fs.readFileSync("products.yml", "utf8");
const config = A.parseProductsConfig(text);
const issues = [
  { title: "Fix typo in README" },
  { title: "Add priority field" },
];
const company = A.runCompany(config.products, issues);
console.log(JSON.stringify(company.summary, null, 2));
console.log(A.ceoDigest({ summary: company.summary, tests: { ok: true } }));
