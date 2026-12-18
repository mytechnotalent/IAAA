// autocorp.js - orchestration logic for AutoCorp, an autonomous AI software company.
// The student is CEO. Pi Harness is the Manager. Products flow PM -> Eng -> QA in CI.

// ---------- Product catalog ----------

function parseProductsConfig(text) {
  const lines = text.split(/\r?\n/);
  let selected = null;
  const products = [];
  let current = null;
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    if (line.startsWith("selected:")) {
      selected = line.split(":")[1].trim();
      continue;
    }
    if (line.startsWith("- name:")) {
      if (current) products.push(current);
      current = { name: line.split(":").slice(1).join(":").trim(), description: "", status: "planned", stage: "backlog" };
      continue;
    }
    if (current && line.startsWith("description:")) {
      current.description = line.split(":").slice(1).join(":").trim();
      continue;
    }
    if (current && line.startsWith("status:")) {
      current.status = line.split(":").slice(1).join(":").trim();
      continue;
    }
  }
  if (current) products.push(current);
  return { selected, products };
}

function selectProduct(config, name) {
  const exists = config.products.some((p) => p.name === name);
  if (!exists) throw new Error("Unknown product: " + name);
  return { ...config, selected: name };
}

function getSelectedProduct(config) {
  return config.products.find((p) => p.name === config.selected) || null;
}

function listProducts(config) { return config.products.slice(); }

// ---------- Issue triage ----------

function triageIssue(issue) {
  if (!issue || !issue.title) {
    return { solvable: false, label: "needs-human", reason: "Missing issue title", priority: "high" };
  }
  const text = (issue.title + " " + (issue.body || "")).toLowerCase();
  const risky = ["delete", "secret", "password", "production", "deploy", "payment", "auth", "security"];
  if (risky.some((w) => text.includes(w))) {
    return { solvable: false, label: "needs-human", reason: "Touches sensitive area", priority: "high" };
  }
  if (text.includes("typo") || text.includes("docs") || text.includes("readme") || text.includes("test")) {
    return { solvable: true, label: "auto", reason: "Low-risk change", priority: "low" };
  }
  if (text.length > 500) {
    return { solvable: false, label: "needs-human", reason: "Issue too large/ambiguous", priority: "medium" };
  }
  return { solvable: true, label: "auto", reason: "Scoped change suitable for autonomous handling", priority: "medium" };
}

// ---------- Product Management stage ----------

function pmSpec(issue) {
  const title = issue && issue.title ? issue.title : "Untitled feature";
  return {
    title,
    requirements: [
      "User-facing value clearly stated",
      "Acceptance criteria defined",
      "Scope limited to one PR",
    ],
    acceptance: [
      "Tests pass",
      "Docs updated",
      "No secrets in diff",
    ],
    priority: triageIssue(issue).priority,
  };
}

// ---------- Engineering stage ----------

function createPlan(issue) {
  const title = issue && issue.title ? issue.title : "Untitled task";
  return {
    title,
    steps: [
      "Read relevant source files",
      "Implement change on feature branch",
      "Add or update tests",
      "Run full test suite",
      "Open pull request",
    ],
  };
}

function engImplement(spec) {
  spec = spec || {};
  return {
    branch: "agent/" + (spec.title || "work").toLowerCase().replace(/\s+/g, "-"),
    filesChanged: ["src/feature.js", "tests/feature.test.js"],
    diff: "+ added feature implementation",
    status: "implemented",
  };
}

// ---------- QA stage ----------

function runTests(results) {
  const passed = (results || []).filter((r) => r.status === "pass").length;
  const failed = (results || []).filter((r) => r.status === "fail").length;
  const total = (results || []).length;
  return {
    total, passed, failed,
    ok: failed === 0 && total > 0,
    summary: failed === 0 ? "All " + passed + " tests passed" : failed + " of " + total + " tests failed",
  };
}

function qaEvaluate(testResults) {
  const t = runTests(testResults);
  return {
    ...t,
    coverage: t.ok ? 85 : 40,
    verdict: t.ok ? "pass" : "fail",
  };
}

function reviewDiff(diff, policy) {
  const findings = [];
  const p = policy || {};
  const text = diff || "";
  if (p.forbidSecrets && /api[_-]?key|password|secret/i.test(text)) {
    findings.push({ severity: "high", message: "Potential secret in diff" });
  }
  if (p.requireTests && !/test/i.test(text)) {
    findings.push({ severity: "medium", message: "No test changes detected" });
  }
  if (text.length === 0) {
    findings.push({ severity: "low", message: "Empty diff" });
  }
  const approved = findings.filter((f) => f.severity === "high").length === 0;
  return { approved, findings };
}

// ---------- Escalation ----------

function escalateIfNeeded(state) {
  state = state || {};
  if (state.blocked) {
    return {
      escalate: true,
      title: "needs-human: " + (state.task || "blocked task"),
      body: "The autonomous team could not proceed.\n\nReason: " + (state.reason || "unknown") +
        "\n\nContext: " + (state.context || "n/a") +
        "\n\nSuggested next step: " + (state.nextStep || "CEO review"),
    };
  }
  if (state.tests && !state.tests.ok) {
    return {
      escalate: true,
      title: "needs-human: failing tests on " + (state.task || "task"),
      body: "Tests failed and the team could not fix them automatically.\n\n" + (state.tests.summary || ""),
    };
  }
  if (state.review && !state.review.approved) {
    return {
      escalate: true,
      title: "needs-human: review rejected " + (state.task || "task"),
      body: "Reviewer found high-severity issues.\n\n" + (state.review.findings || []).map((f) => f.message).join("\n"),
    };
  }
  return { escalate: false };
}

// ---------- Product pipeline ----------

function runProductPipeline(product, issue) {
  const spec = pmSpec(issue);
  const plan = createPlan(issue);
  const impl = engImplement(spec);
  const tests = qaEvaluate([{ status: "pass" }, { status: "pass" }]);
  const review = reviewDiff(impl.diff, { forbidSecrets: true, requireTests: true });
  const state = { task: issue.title, tests, review, blocked: false };
  const esc = escalateIfNeeded(state);
  return {
    product: product ? product.name : "unknown",
    issue: issue.title,
    stages: { pm: spec, plan, engineering: impl, qa: tests, review },
    status: esc.escalate ? "escalated" : "ready-for-merge",
    escalation: esc,
  };
}

// ---------- Company orchestration ----------

function runCompany(products, issues) {
  const results = [];
  for (const product of products || []) {
    for (const issue of issues || []) {
      results.push(runProductPipeline(product, issue));
    }
  }
  const escalated = results.filter((r) => r.status === "escalated").length;
  const ready = results.filter((r) => r.status === "ready-for-merge").length;
  return {
    products: products.map((p) => p.name),
    results,
    summary: { total: results.length, ready, escalated },
  };
}

// ---------- Reporting ----------

function nightlyReport(data) {
  data = data || {};
  const lines = [];
  lines.push("# AutoCorp Nightly Report");
  lines.push("");
  lines.push("Date: " + (data.date || new Date().toISOString().slice(0, 10)));
  lines.push("");
  lines.push("## CEO Summary");
  lines.push("Products: " + ((data.products || []).join(", ") || "none"));
  lines.push("Pipelines run: " + (data.summary ? data.summary.total : 0));
  lines.push("Ready for merge: " + (data.summary ? data.summary.ready : 0));
  lines.push("Escalated to CEO: " + (data.summary ? data.summary.escalated : 0));
  lines.push("");
  lines.push("## Test Results");
  lines.push((data.tests && data.tests.summary) || "no test data");
  lines.push("");
  lines.push("## Escalations");
  if (data.escalations && data.escalations.length) {
    data.escalations.forEach((e) => lines.push("- " + e));
  } else {
    lines.push("- none");
  }
  lines.push("");
  lines.push("## Next Steps");
  lines.push(data.nextSteps || "CEO reviews escalations and selects next products.");
  return lines.join("\n");
}

function ceoDigest(data) {
  data = data || {};
  const s = data.summary || {};
  return "AutoCorp digest: " + (s.ready || 0) + " pipelines ready, " +
    (s.escalated || 0) + " need CEO decision, tests " +
    ((data.tests && data.tests.ok) ? "green" : "red") + ".";
}

function managerDigest(data) { return ceoDigest(data); }

const AutoCorpAPI = {
  parseProductsConfig,
  selectProduct,
  getSelectedProduct,
  listProducts,
  triageIssue,
  pmSpec,
  createPlan,
  engImplement,
  runTests,
  qaEvaluate,
  reviewDiff,
  escalateIfNeeded,
  runProductPipeline,
  runCompany,
  nightlyReport,
  ceoDigest,
  managerDigest,
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = AutoCorpAPI;
}
if (typeof window !== "undefined") {
  window.AutoCorp = AutoCorpAPI;
}
