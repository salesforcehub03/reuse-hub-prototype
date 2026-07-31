(function () {
  var NAV_MAP = {
    home: "home.html",
    search: "search_filters.html",
    add_circle: "add_furniture.html",
    add: "add_furniture.html",
    chat: "chat.html",
    person: "profile.html",
  };

  function iconKey(icon) {
    var attr = icon.getAttribute("data-icon");
    var text = (attr || icon.textContent || "").trim().toLowerCase();
    return text;
  }

  function go(url) {
    return function (e) {
      e.preventDefault();
      window.location.href = url;
    };
  }

  // 1) Wire bottom navigation bars (home / search / add / chat / profile)
  document.querySelectorAll('nav, div').forEach(function (container) {
    var cls = container.className;
    if (typeof cls !== "string") return;
    if (!(cls.indexOf("fixed") !== -1 && cls.indexOf("bottom-0") !== -1)) return;

    container.querySelectorAll("a, button").forEach(function (item) {
      var icon = item.querySelector(".material-symbols-outlined");
      if (!icon) return;
      var key = iconKey(icon);
      if (NAV_MAP[key]) {
        item.style.cursor = "pointer";
        item.addEventListener("click", go(NAV_MAP[key]));
        item.dataset.navWired = "1";
      }
    });
  });

  // 2) Wire header notification bells and back arrows anywhere on the page
  document.querySelectorAll(".material-symbols-outlined").forEach(function (icon) {
    var key = iconKey(icon);
    var btn = icon.closest("button, a");
    if (!btn || btn.dataset.navWired) return;

    if (key === "notifications") {
      btn.style.cursor = "pointer";
      btn.addEventListener("click", go("notifications.html"));
      btn.dataset.navWired = "1";
    } else if (key === "arrow_back" || key === "chevron_left") {
      btn.style.cursor = "pointer";
      btn.addEventListener("click", function (e) {
        e.preventDefault();
        if (window.history.length > 1) {
          window.history.back();
        } else {
          window.location.href = "home.html";
        }
      });
      btn.dataset.navWired = "1";
    }
  });

  // 3) Wire furniture / listing cards to open the details screen
  document.querySelectorAll("img.object-cover").forEach(function (img) {
    var card =
      img.closest('div[class*="rounded-[24px]"]') ||
      img.closest('div[class*="rounded-2xl"]');
    if (!card) return;
    var outer =
      card.closest('div[class*="shadow-sm"], div[class*="shadow-md"], div[class*="shadow-lg"]') ||
      card;
    if (outer.dataset.cardWired) return;
    outer.dataset.cardWired = "1";
    outer.style.cursor = "pointer";
    outer.addEventListener("click", function (e) {
      if (e.target.closest("button")) return; // don't hijack favorite / add-to-cart taps
      window.location.href = "furniture_details.html";
    });
  });

  // 4) Notification list items route to the most relevant screen
  document.querySelectorAll(".notification-item").forEach(function (item) {
    if (item.dataset.navWired) return;
    item.dataset.navWired = "1";
    var target = "chat.html";
    if (item.querySelector('[data-icon="local_shipping"]')) target = "pickup_scheduler.html";
    else if (item.querySelector('[data-icon="grade"]')) target = "ratings_reviews.html";
    else if (item.querySelector('[data-icon="chair"]')) target = "my_listings.html";
    item.addEventListener("click", function () {
      window.location.href = target;
    });
  });

  // 5) Any remaining "#" links quietly do nothing instead of jumping to top
  document.querySelectorAll('a[href="#"]').forEach(function (a) {
    if (a.dataset.navWired) return;
    a.addEventListener("click", function (e) {
      e.preventDefault();
    });
  });
})();
