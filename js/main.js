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

  // Active nav highlighting
  var sections = document.querySelectorAll("main section[id]");
  var navLinks = document.querySelectorAll("nav a");

  function setActive(id) {
    navLinks.forEach(function (link) {
      var on = link.getAttribute("href") === "#" + id;
      link.classList.toggle("active", on);
      if (on) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function updateActive() {
    if (!sections.length) return;
    var offset = 100; // just below the sticky header
    var current = sections[0];
    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= offset) current = section;
    });
    // When scrolled to the very bottom, the last section may never cross the offset.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      current = sections[sections.length - 1];
    }
    setActive(current.getAttribute("id"));
  }

  var ticking = false;
  window.addEventListener("scroll", function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      updateActive();
      ticking = false;
    });
  }, { passive: true });
  window.addEventListener("resize", updateActive);
  updateActive();

  // Project Details Modal functionality
  var projectCards = document.querySelectorAll("#projects .grid .card");
  var projectModal = document.getElementById("projectModal");
  var modalOverlay = document.getElementById("modalOverlay");
  var modalClose = document.getElementById("modalClose");
  var modalCloseBtn = document.getElementById("modalCloseBtn");
  var modalTag = document.getElementById("modalTag");
  var modalTitle = document.getElementById("modalTitle");
  var modalDesc = document.getElementById("modalDesc");
  var lastFocusedCard = null;

  function openProjectModal(card) {
    lastFocusedCard = card;
    var title = card.querySelector("h3").textContent;
    var projectData = window.projectDetailsData && window.projectDetailsData[title] ? window.projectDetailsData[title] : {
      tag: card.querySelector(".tag").textContent,
      meta: [],
      desc: card.querySelector("p").textContent,
      points: [card.querySelector("p").textContent]
    };

    modalTag.textContent = projectData.tag;
    modalTitle.textContent = title;
    modalDesc.textContent = projectData.desc;

    // Render metadata
    var modalMeta = document.getElementById("modalMeta");
    modalMeta.innerHTML = "";
    if (projectData.meta && projectData.meta.length > 0) {
      projectData.meta.forEach(function(m) {
        var div = document.createElement("div");
        div.innerHTML = "<dt>" + m[0] + "</dt><dd>" + m[1] + "</dd>";
        modalMeta.appendChild(div);
      });
      modalMeta.style.display = "grid";
    } else {
      modalMeta.style.display = "none";
    }

    // Render points list
    var pointsList = document.getElementById("modalPointsList");
    pointsList.innerHTML = "";
    projectData.points.forEach(function(pt) {
      var li = document.createElement("li");
      li.style.marginBottom = "8px";
      li.textContent = pt;
      pointsList.appendChild(li);
    });

    projectModal.classList.add("open");
    projectModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeProjectModal() {
    projectModal.classList.remove("open");
    projectModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedCard) {
      lastFocusedCard.focus();
    }
  }

  projectCards.forEach(function (card) {
    card.addEventListener("click", function () {
      openProjectModal(card);
    });
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openProjectModal(card);
      }
    });
  });

  if (modalOverlay) modalOverlay.addEventListener("click", closeProjectModal);
  if (modalClose) modalClose.addEventListener("click", closeProjectModal);
  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeProjectModal);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && projectModal.classList.contains("open")) {
      closeProjectModal();
    }
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
