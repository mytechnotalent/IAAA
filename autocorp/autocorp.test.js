const { test } = require("node:test");
const assert = require("node:assert/strict");
const A = require("./autocorp");

test("parseProductsConfig parses products", () => {
  const text = "selected: p1\n- name: p1\n  description: first\n  status: active\n- name: p2\n  description: second";
  const cfg = A.parseProductsConfig(text);
  assert.equal(cfg.selected, "p1");
  assert.equal(cfg.products.length, 2);
  assert.equal(cfg.products[0].status, "active");
});

test("selectProduct changes selected", () => {
  const cfg = { selected: "a", products: [{ name: "a" }, { name: "b" }] };
  const next = A.selectProduct(cfg, "b");
  assert.equal(next.selected, "b");
});

test("selectProduct throws on unknown", () => {
  const cfg = { selected: "a", products: [{ name: "a" }] };
  assert.throws(() => A.selectProduct(cfg, "z"), /Unknown/);
});

test("getSelectedProduct returns selected", () => {
  const cfg = { selected: "b", products: [{ name: "a" }, { name: "b", description: "x" }] };
  assert.equal(A.getSelectedProduct(cfg).description, "x");
});

test("listProducts returns copy", () => {
  const cfg = { products: [{ name: "a" }] };
  assert.equal(A.listProducts(cfg).length, 1);
});

test("triageIssue marks security as needs-human", () => {
  const r = A.triageIssue({ title: "Fix auth bypass" });
  assert.equal(r.label, "needs-human");
});

test("triageIssue marks typo as auto low", () => {
  const r = A.triageIssue({ title: "Fix typo in README" });
  assert.equal(r.label, "auto");
  assert.equal(r.priority, "low");
});

test("pmSpec returns requirements", () => {
  const s = A.pmSpec({ title: "Add feature" });
  assert.ok(s.requirements.length >= 2);
  assert.ok(s.acceptance.length >= 2);
});

test("createPlan returns steps", () => {
  const p = A.createPlan({ title: "X" });
  assert.ok(p.steps.length >= 3);
});

test("engImplement returns branch", () => {
  const e = A.engImplement({ title: "Add dark mode" });
  assert.match(e.branch, /agent/);
  assert.ok(e.filesChanged.length >= 1);
});

test("runTests computes pass/fail", () => {
  const r = A.runTests([{ status: "pass" }, { status: "fail" }]);
  assert.equal(r.passed, 1);
  assert.equal(r.failed, 1);
  assert.equal(r.ok, false);
});

test("qaEvaluate returns verdict", () => {
  const q = A.qaEvaluate([{ status: "pass" }, { status: "pass" }]);
  assert.equal(q.verdict, "pass");
  assert.ok(q.coverage > 0);
});

test("reviewDiff flags secret", () => {
  const r = A.reviewDiff("api_key = 123", { forbidSecrets: true });
  assert.equal(r.approved, false);
});

test("escalateIfNeeded escalates when blocked", () => {
  const r = A.escalateIfNeeded({ blocked: true, task: "X", reason: "unclear" });
  assert.equal(r.escalate, true);
  assert.match(r.title, /needs-human/);
});

test("escalateIfNeeded escalates on review reject", () => {
  const r = A.escalateIfNeeded({ blocked: false, review: { approved: false, findings: [{ message: "bad" }] }, task: "Y" });
  assert.equal(r.escalate, true);
});

test("runProductPipeline returns stages", () => {
  const cfg = { name: "p1" };
  const r = A.runProductPipeline(cfg, { title: "Fix typo" });
  assert.equal(r.product, "p1");
  assert.ok(r.stages.pm);
  assert.ok(r.stages.qa);
});

test("runCompany aggregates", () => {
  const products = [{ name: "p1" }, { name: "p2" }];
  const issues = [{ title: "Fix typo" }];
  const r = A.runCompany(products, issues);
  assert.equal(r.summary.total, 2);
  assert.ok(r.summary.ready + r.summary.escalated === 2);
});

test("nightlyReport contains sections", () => {
  const r = A.nightlyReport({ products: ["p1"], summary: { total: 1, ready: 1, escalated: 0 }, tests: { summary: "ok", ok: true }, escalations: [] });
  assert.match(r, /AutoCorp Nightly Report/);
  assert.match(r, /CEO Summary/);
});

test("ceoDigest summarizes", () => {
  const r = A.ceoDigest({ summary: { ready: 2, escalated: 1 }, tests: { ok: true } });
  assert.match(r, /2 pipelines ready/);
  assert.match(r, /green/);
});
