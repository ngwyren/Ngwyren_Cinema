/**
 * @fileoverview Catalog Ready Hook (v2.10.4)
 * movies-catalog.js (1,4 MB) được nạp async để không chặn lần vẽ đầu:
 *  - Kho đã có khi app khởi động (thường là lấy từ cache) → app tự nạp, file này không làm gì.
 *  - Kho về sau khi app đã vẽ với ~70 phim mẫu → nạp kho đầy đủ rồi vẽ lại trang hiện tại.
 */
(() => {
  "use strict";

  function applyFullCatalog() {
    const app = window.app;
    if (!app || !app.service || !Array.isArray(window.NGWYREN_FULL_CATALOG)) return;
    if (app.service._fullCatalogLoaded) return;

    const scrollTopBefore = window.scrollY;
    app.ensureFullCatalogLoaded();

    // Chỉ vẽ lại khi người dùng chưa cuộn/mở phim, tránh giật trang
    const modalOpen = document.getElementById("movieDetailModal")?.classList.contains("open");
    if (!modalOpen && scrollTopBefore < 200 && typeof app.setNavigation === "function") {
      if (app._heroTracks) app._heroTracks = {};
      app.setNavigation(app.currentNav || "kham-pha", app.customFilterTitle || null, true);
    }
  }

  function whenAppReady() {
    if (window.app) {
      applyFullCatalog();
    } else {
      document.addEventListener("DOMContentLoaded", applyFullCatalog, { once: true });
    }
  }

  if (Array.isArray(window.NGWYREN_FULL_CATALOG)) {
    whenAppReady();
  } else {
    const tag = document.getElementById("fullCatalogScript");
    if (tag) tag.addEventListener("load", whenAppReady, { once: true });
  }
})();
