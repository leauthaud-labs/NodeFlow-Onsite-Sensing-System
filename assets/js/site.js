/*
   site.js: page furniture that is not the code generator itself:
   service worker registration, offline notice, the sticky action
   bar and contact details.

   loaded on every page. main.js is only loaded on the generator.
    */

(function () {
  "use strict";

  var CFG = self.NODEFLOW_CONFIG || {};
  var byId = function (id) {
    return document.getElementById(id);
  };
  var t = function (key, fallback) {
    var out = self.t ? self.t(key) : key;
    return out === key ? fallback : out;
  };

  /*
  contact details
     config.js ships with a sample address. until it is replaced the
     page says so rather than printing a mailto link that bounces.
                */
  function renderContact() {
    var slots = document.querySelectorAll(".contact-slot");
    if (!slots.length) return;
    var email = (CFG.contactEmail || "").trim();
    var usable = email && email.indexOf("@") > 0 && !/example\.org$/i.test(email);
    var url = (CFG.contactUrl || "").trim();
    slots.forEach(function (slot) {
      if (url) {
        var label = document.createElement("span");
        label.textContent = t("foot.contactLabel", "Contact us:") + " ";
        var lab = document.createElement("a");
        lab.href = url;
        lab.target = "_blank";
        lab.rel = "noopener";
        lab.textContent = t("foot.contactLab", "Leauthaud Lab website");
        slot.textContent = "";
        slot.appendChild(label);
        slot.appendChild(lab);
        return;
      }
      if (!usable) {
        slot.textContent = t("foot.contactSoon", "Contact details coming soon.");
        return;
      }
      var who = document.createElement("span");
      who.textContent =
        (CFG.contactName || t("foot.contactTeam", "The project team")) + ": ";
      var a = document.createElement("a");
      a.href = "mailto:" + email;
      a.textContent = email;
      slot.textContent = "";
      slot.appendChild(who);
      slot.appendChild(a);
    });
  }

  /* the user guide is a pdf built from latex, so it may not be there yet.
     show the link only when the file actually answers. a dead link in the
     instructions is worse than no link at all. */
  function revealGuideLink() {
    var link = byId("guide-link");
    var pending = byId("guide-pending");
    if (!link) return;

    fetch(link.getAttribute("href"), { method: "HEAD" })
      .then(function (r) {
        var type = r.headers.get("content-type") || "";
        if (r.ok && type.indexOf("html") === -1) {
          link.hidden = false;
          if (pending) pending.hidden = true;
        }
      })
      .catch(function () {
        /* offline, or not published yet. the pending line stays. */
      });
  }

  /*  footer year */
  function renderYear() {
    var y = byId("foot-year");
    if (y) y.textContent = String(new Date().getFullYear());
  }

  /*
  sticky action bar (small screens)
     appears once the form itself has been reached, and stands down
     whenever the real generate button is on screen: two buttons doing the
     same job in view at once is just noise.
              */
  function initStickyCta() {
    var bar = byId("sticky-cta");
    var form = byId("sensors-list");
    var genBtn = byId("gen-btn");
    if (!bar || !form || !("IntersectionObserver" in window)) return;

    var reachedForm = false;
    var genVisible = true;

    var update = function () {
      bar.hidden = !reachedForm || genVisible;
    };

    new IntersectionObserver(
      function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) reachedForm = true;
        });
        update();
      },
      { rootMargin: "0px 0px -30% 0px" },
    ).observe(form);

    if (genBtn) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          genVisible = e.isIntersecting;
        });
        update();
      }).observe(genBtn);
    } else {
      genVisible = false;
    }

    update();
  }

  /*  consent checkbox in the download dialog */
  function initSurveyConsent() {
    var cb = byId("consent-checkbox");
    var btn = byId("confirm-btn");
    if (!cb || !btn) return;
    cb.addEventListener("change", function () {
      btn.disabled = !cb.checked;
    });
  }

  /*  offline notice */
  function updateOnlineStatus() {
    var bar = byId("offline-bar");
    document.body.classList.toggle("is-offline", !navigator.onLine);
    if (!navigator.onLine) {
      if (!bar) {
        bar = document.createElement("div");
        bar.id = "offline-bar";
        bar.setAttribute("role", "status");
        bar.textContent = t(
          "bar.offline",
          "You are offline. The form still works and your file will download. Research information is sent when you reconnect.",
        );
        document.body.appendChild(bar);
      }
    } else if (bar) {
      bar.remove();
    }
  }

  /*  service worker */
  var IS_LOCAL =
    ["localhost", "127.0.0.1", "::1", ""].indexOf(location.hostname) !== -1 ||
    location.protocol === "file:";

  function initServiceWorker() {
    if (!("serviceWorker" in navigator)) return;

    if (IS_LOCAL) {
      navigator.serviceWorker.getRegistrations().then(function (rs) {
        rs.forEach(function (r) {
          r.unregister();
        });
      });
      if (window.caches)
        caches.keys().then(function (ks) {
          ks.forEach(function (k) {
            caches.delete(k);
          });
        });
      console.info(
        "[NodeFlow] localhost detected - service worker disabled for development.",
      );
      return;
    }

    window.addEventListener("load", function () {
      navigator.serviceWorker
        .register("sw.js")
        .then(function (reg) {
          var flush = function () {
            if (navigator.serviceWorker.controller) {
              navigator.serviceWorker.controller.postMessage("flush-queue");
            }
            if (reg.sync) reg.sync.register("flush-queue").catch(function () {});
          };
          window.addEventListener("online", flush);
          if (navigator.onLine) flush();
        })
        .catch(function () {});
    });
  }

  /*
  the generator page starts i18n itself at the end of main.js, once the
     form exists. every other page has no main.js, so it is started here.
              */
  if (self.NodeFlowI18n && typeof self.addBlock !== "function") {
    self.NodeFlowI18n.init();
  }

  /* the language toggle re-applies every data-i18n string, but not the ones
     this file wrote itself. redraw those when the language changes. */
  document.addEventListener("nodeflow:language", function () {
    renderContact();
    var offline = byId("offline-bar");
    if (offline)
      offline.textContent = t(
        "bar.offline",
        "You are offline. The form still works and your file will download. Research information is sent when you reconnect.",
      );
  });

  /*
  brand name
     the name is written NodeFlow with "On-site" as a subscript. page text
     keeps the plain words so translations, titles and search results read
     normally; this swaps them for the subscript form wherever they are shown,
     including text the form and the language menu add later. the Spanish
     pages call it "In Situ", which gets the same treatment.
              */
  var BRAND_RE = /NodeFlow (On-site|In Situ)/;
  var BRAND_SKIP = { SCRIPT: 1, STYLE: 1, TITLE: 1, OPTION: 1, TEXTAREA: 1, SUB: 1 };

  function brandify(root) {
    if (!root || !document.createTreeWalker) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (!p || BRAND_SKIP[p.nodeName] || p.isContentEditable) return NodeFilter.FILTER_REJECT;
        return BRAND_RE.test(n.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      },
    });
    var hits = [];
    while (walker.nextNode()) hits.push(walker.currentNode);
    hits.forEach(function (node) {
      var m, rest = node.nodeValue, frag = document.createDocumentFragment();
      while ((m = BRAND_RE.exec(rest))) {
        frag.appendChild(document.createTextNode(rest.slice(0, m.index) + "NodeFlow"));
        var sub = document.createElement("sub");
        sub.className = "brand-sub";
        sub.textContent = m[1];
        frag.appendChild(sub);
        rest = rest.slice(m.index + m[0].length);
      }
      frag.appendChild(document.createTextNode(rest));
      node.parentNode.replaceChild(frag, node);
    });
  }

  function watchBrand() {
    brandify(document.body);
    if (!("MutationObserver" in window)) return;
    new MutationObserver(function (records) {
      records.forEach(function (r) {
        if (r.type === "characterData") brandify(r.target.parentNode);
        else r.addedNodes.forEach(function (n) {
          if (n.nodeType === 1) brandify(n);
          else if (n.nodeType === 3) brandify(n.parentNode);
        });
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  /*  go */
  watchBrand();
  renderContact();
  renderYear();
  revealGuideLink();
  initStickyCta();
  initSurveyConsent();
  window.addEventListener("online", updateOnlineStatus);
  window.addEventListener("offline", updateOnlineStatus);
  updateOnlineStatus();
  initServiceWorker();
})();
