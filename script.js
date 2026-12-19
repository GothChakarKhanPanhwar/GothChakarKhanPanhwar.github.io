(function () {
  "use strict";

  var locations = [
    {
      id: "village",
      title: "Goth Chakar Khan Panhwar",
      category: "Main Village",
      subtitle: "District Badin, Sindh, Pakistan",
      lat: 24.491702,
      lng: 69.061354,
      coords: "24.491702, 69.061354"
    },
    {
      id: "hospital",
      title: "Village Hospital Building",
      category: "Healthcare",
      subtitle: "Completed Building — Not Yet Operational",
      lat: 24.4903434,
      lng: 69.0636893,
      coords: "24.4903434, 69.0636893"
    },
    {
      id: "school",
      title: "Government Boys Lower Secondary School Chakar Khan Panhwer",
      category: "Education",
      subtitle: "SEMIS Code: 401010804 · UC Chakar Khan Panhwar",
      lat: 24.4909463,
      lng: 69.0633252,
      coords: "24.4909463, 69.0633252"
    },
    {
      id: "mosque",
      title: "Goth Chakar Khan Panhwar Masjid",
      category: "Religious",
      subtitle: "Community Place of Worship",
      lat: 24.4910742,
      lng: 69.063228,
      coords: "24.4910742, 69.0632280"
    }
  ];

  // Dynamic copyright year
  var yearEl = document.getElementById("yearNow");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // English (LTR) / Sindhi (RTL) Layout Switcher — no automatic translation
  var langToggle = document.getElementById("langToggle");
  var langLabel = document.getElementById("langToggleLabel");
  var brandText = document.getElementById("brandText");
  var rtlNotice = document.getElementById("rtlNotice");
  var currentLang = "en";

  if (langToggle) {
    langToggle.addEventListener("click", function () {
      currentLang = currentLang === "en" ? "sd" : "en";
      document.documentElement.dir = currentLang === "sd" ? "rtl" : "ltr";
      document.documentElement.lang = currentLang === "sd" ? "sd" : "en";
      if (langLabel) langLabel.textContent = currentLang === "sd" ? "English (LTR)" : "سنڌي (RTL)";
      if (brandText) brandText.textContent = currentLang === "sd" ? "ڳوٺ چاڪر خان پنھور" : "Chakar Khan Panhwar";
      if (rtlNotice) rtlNotice.hidden = currentLang !== "sd";
    });
  }

  // Dropdown "All Sections"
  var moreToggle = document.getElementById("moreToggle");
  var moreMenu = document.getElementById("moreMenu");
  if (moreToggle && moreMenu) {
    moreToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = moreMenu.hidden;
      moreMenu.hidden = !open;
      moreToggle.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", function () {
      moreMenu.hidden = true;
      moreToggle.setAttribute("aria-expanded", "false");
    });
  }

  // Mobile hamburger navigation
  var mobileToggle = document.getElementById("mobileToggle");
  var mobileNav = document.getElementById("mobileNav");
  if (mobileToggle && mobileNav) {
    mobileToggle.addEventListener("click", function () {
      var open = mobileNav.hidden;
      mobileNav.hidden = !open;
      mobileToggle.setAttribute("aria-expanded", String(open));
    });
    mobileNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        mobileNav.hidden = true;
        mobileToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Active navigation scroll-spy
  var sectionIds = [
    "home",
    "introduction",
    "about",
    "community",
    "history",
    "education",
    "healthcare",
    "mosque-madrasa",
    "maps",
    "development",
    "creator",
    "contact"
  ];
  var navLinks = document.querySelectorAll("[data-section]");

  function setActive(id) {
    navLinks.forEach(function (el) {
      var target = el.getAttribute("data-section");
      var isActive =
        target === id ||
        (target === "healthcare" && (id === "education" || id === "mosque-madrasa") && el.classList.contains("nav-link"));
      el.classList.toggle("active", isActive);
    });
  }

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        var visible = entries
          .filter(function (e) { return e.isIntersecting; })
          .sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; });
        if (visible.length > 0) setActive(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.25, 0.5] }
    );
    sectionIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }

  // Google Maps interactive location selector (zero paid API key needed)
  var listEl = document.getElementById("locationList");
  var searchEl = document.getElementById("mapSearch");
  var mapFrame = document.getElementById("googleMapFrame");
  var mapLabel = document.getElementById("selectedMapLabel");
  var selectedId = "village";

  function renderLocations(query) {
    if (!listEl) return;
    var q = (query || "").trim().toLowerCase();
    var filtered = locations.filter(function (loc) {
      if (!q) return true;
      return (
        loc.title.toLowerCase().indexOf(q) !== -1 ||
        loc.category.toLowerCase().indexOf(q) !== -1 ||
        loc.subtitle.toLowerCase().indexOf(q) !== -1 ||
        loc.coords.indexOf(q) !== -1
      );
    });

    listEl.innerHTML = "";
    if (filtered.length === 0) {
      var empty = document.createElement("div");
      empty.className = "loc-card";
      empty.textContent = "No matching village locations found.";
      listEl.appendChild(empty);
      return;
    }

    filtered.forEach(function (loc) {
      var card = document.createElement("div");
      card.className = "loc-card" + (loc.id === selectedId ? " active" : "");

      var trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "loc-trigger";
      trigger.addEventListener("click", function () {
        selectedId = loc.id;
        if (mapFrame) {
          var zoom = loc.id === "village" ? 16 : 17;
          mapFrame.src = "https://maps.google.com/maps?q=" + loc.lat + "," + loc.lng + "&z=" + zoom + "&output=embed";
          mapFrame.title = "Google Map showing " + loc.title;
        }
        if (mapLabel) {
          mapLabel.textContent = "Selected: " + loc.title + " (" + loc.coords + ")";
        }
        renderLocations(searchEl ? searchEl.value : "");
      });

      var meta = document.createElement("div");
      meta.className = "loc-meta";
      meta.textContent = loc.category + " · " + loc.coords;

      var title = document.createElement("div");
      title.className = "loc-title";
      title.textContent = loc.title;

      var sub = document.createElement("div");
      sub.className = "loc-sub";
      sub.textContent = loc.subtitle;

      trigger.appendChild(meta);
      trigger.appendChild(title);
      trigger.appendChild(sub);

      var links = document.createElement("div");
      links.className = "loc-links";

      var openMap = document.createElement("a");
      openMap.href = "https://www.google.com/maps?q=" + loc.lat + "," + loc.lng;
      openMap.target = "_blank";
      openMap.rel = "noopener noreferrer";
      openMap.textContent = "Open in Google Maps";

      var dirs = document.createElement("a");
      dirs.href = "https://www.google.com/maps/dir/?api=1&destination=" + loc.lat + "," + loc.lng;
      dirs.target = "_blank";
      dirs.rel = "noopener noreferrer";
      dirs.textContent = "Get Directions";

      links.appendChild(openMap);
      links.appendChild(dirs);

      card.appendChild(trigger);
      card.appendChild(links);
      listEl.appendChild(card);
    });
  }

  renderLocations("");
  if (searchEl) {
    searchEl.addEventListener("input", function () {
      renderLocations(searchEl.value);
    });
  }
})();
