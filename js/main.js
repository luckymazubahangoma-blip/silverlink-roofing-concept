/* Shared components, navigation and emergency modal — vanilla JS only. */
(function () {
  "use strict";
  const loadFragment = async (id, path) => {
    const target = document.getElementById(id);
    if (!target) return;
    try {
      const response = await fetch(path);
      if (!response.ok) throw new Error("Could not load " + path);
      target.innerHTML = await response.text();
    } catch (error) {
      console.error(error);
      target.innerHTML =
        '<p class="component-fallback">Shared site component could not load. Preview through a web server rather than opening the HTML file directly.</p>';
    }
  };
  const init = () => {
    const current = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-links a").forEach((a) => {
      if (a.getAttribute("href") === current)
        a.setAttribute("aria-current", "page");
    });
    const toggle = document.querySelector(".menu-toggle"),
      nav = document.querySelector(".nav-links");
    if (toggle && nav) {
      toggle.addEventListener("click", () => {
        const open = nav.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute(
          "aria-label",
          open ? "Close navigation" : "Open navigation",
        );
      });
      nav.querySelectorAll("a").forEach((a) =>
        a.addEventListener("click", () => {
          nav.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        }),
      );
    }
    document
      .querySelectorAll("[data-current-year]")
      .forEach((n) => (n.textContent = String(new Date().getFullYear())));
    const backdrop = document.getElementById("emergency-modal"),
      trigger = document.querySelector(".emergency-trigger");
    if (backdrop && trigger) {
      let previousFocus = null;
      const close = () => {
        backdrop.hidden = true;
        document.body.classList.remove("modal-open");
        trigger.setAttribute("aria-expanded", "false");
        if (previousFocus) previousFocus.focus();
      };
      trigger.addEventListener("click", () => {
        previousFocus = document.activeElement;
        backdrop.hidden = false;
        document.body.classList.add("modal-open");
        trigger.setAttribute("aria-expanded", "true");
        backdrop.querySelector(".modal-close").focus();
      });
      backdrop
        .querySelectorAll(".modal-close,.modal-cancel")
        .forEach((b) => b.addEventListener("click", close));
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) close();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !backdrop.hidden) close();
      });
    }
  };
  document.addEventListener("DOMContentLoaded", async () => {
    await Promise.all([
      loadFragment("shared-navbar", "shared/navbar.html"),
      loadFragment("shared-footer", "shared/footer.html"),
    ]);
    init();
  });
})();
