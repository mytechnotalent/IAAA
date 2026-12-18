(function () {
  const text = "selected: taskflow\n- name: taskflow\n  description: task manager\n  status: active\n- name: bookmark-manager\n  description: bookmarks\n  status: planned";
  const cfg = window.AutoCorp.parseProductsConfig(text);
  const ul = document.getElementById("products");
  cfg.products.forEach((p) => {
    const li = document.createElement("li");
    li.textContent = p.name + " - " + p.status;
    ul.appendChild(li);
  });
  const company = window.AutoCorp.runCompany(cfg.products, [{ title: "Fix typo" }]);
  const tests = window.AutoCorp.runTests([{ status: "pass" }, { status: "pass" }]);
  document.getElementById("digest").textContent = window.AutoCorp.ceoDigest({ summary: company.summary, tests });
})();
