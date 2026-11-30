(function () {
  "use strict";

  // Track-record test run
  var checks = [
    ["Test cases written for Detect AI", "80+", "pass"],
    ["Defects logged in Jira", "40+", "pass"],
    ["Critical issues fixed before release", "7+", "pass"],
    ["API endpoints tested on TrustFinder", "10", "pass"],
    ["Integration defects caught before release", "3", "bug"],
    ["Apps tested across Android, iOS and web", "8", "pass"]
  ];
  var list = document.getElementById("checks");
  var runBtn = document.getElementById("runBtn");
  function draw() {
    list.innerHTML = "";
    checks.forEach(function (c) {
      var li = document.createElement("li");
      var a = document.createElement("span");
      var b = document.createElement("span");
      a.textContent = c[0];
      b.className = "st";
      b.textContent = "Waiting";
      li.appendChild(a);
      li.appendChild(b);
      list.appendChild(li);
    });
  }
  draw();
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  runBtn.addEventListener("click", function () {
    runBtn.disabled = true;
    draw();
    checks.forEach(function (c, i) {
      setTimeout(function () {
        var st = list.children[i].lastChild;
        st.textContent = (c[2] === "bug" ? "Defect found: " : "Passed: ") + c[1];
        st.className = "st " + c[2];
        if (i === checks.length - 1) {
          runBtn.disabled = false;
          runBtn.textContent = "Run again";
        }
      }, reduce ? 0 : (i + 1) * 450);
    });
  });

  // Tabs
  var tabs = document.querySelectorAll('[role="tab"]');
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on);
        document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      });
    });
  });

  // Contact form: Formspree (set data-endpoint) or Netlify Forms (default)
  var form = document.getElementById("form");
  var status = document.getElementById("status");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    status.textContent = "Sending...";
    var endpoint = form.getAttribute("data-endpoint");
    var data = new FormData(form);
    var req = endpoint
      ? fetch(endpoint, { method: "POST", body: data, headers: { Accept: "application/json" } })
      : fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams(data).toString()
        });
    req.then(function (r) {
      if (!r.ok) throw new Error("Request failed");
      form.reset();
      status.textContent = "Thanks, your message was sent.";
    }).catch(function () {
      status.textContent = "Could not send. Please email me directly at majharulmunna21@gmail.com.";
    });
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
