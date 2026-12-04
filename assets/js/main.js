/* ==========================================================================
   华采蔬菜代办 · 站点交互脚本
   零依赖，原生 ES2018+。所有页面共用。
   ========================================================================== */
(function () {
  "use strict";

  /* ---------- 站点联系方式（改电话/微信请同步修改各页 HTML 中的可见文本） ---------- */
  var SITE = {
    phone: "138-0000-0000",
    phoneRaw: "13800000000",
    wechat: "huacai_daiban",
    address: "湖北省天门市张港镇"
  };

  var $ = function (sel, root) {
    return (root || document).querySelector(sel);
  };
  var $$ = function (sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ---------- Toast ---------- */
  var toastTimer = null;
  function toast(msg) {
    var el = $(".toast");
    if (!el) {
      el = document.createElement("div");
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("is-visible");
    }, 2200);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return fallbackCopy(text); }
      );
    }
    return Promise.resolve(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  /* ---------- 页头：吸顶阴影 + 移动端导航 ---------- */
  function initHeader() {
    var header = $(".site-header");
    if (!header) return;

    var onScroll = function () {
      header.classList.toggle("is-stuck", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    var toggle = $(".nav-toggle");
    var nav = $(".nav");
    if (!toggle || !nav) return;

    var close = function () {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
      document.body.style.overflow = "";
    };

    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      if (open) {
        close();
      } else {
        toggle.setAttribute("aria-expanded", "true");
        nav.classList.add("is-open");
        document.body.style.overflow = "hidden";
      }
    });

    $$(".nav__link", nav).forEach(function (link) {
      link.addEventListener("click", close);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") close();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 860) close();
    });
  }

  /* ---------- 滚动显现 ---------- */
  function initReveal() {
    var els = $$(".reveal");
    if (!els.length) return;

    if (!("IntersectionObserver" in window)) {
      els.forEach(function (el) { el.classList.add("is-in"); });
      return;
    }

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.06 }
    );

    els.forEach(function (el) { io.observe(el); });

    /* 兜底：无论观察器是否触发，2 秒后全部显示，防止内容永久不可见 */
    setTimeout(function () {
      els.forEach(function (el) { el.classList.add("is-in"); });
    }, 2000);
  }

  /* ---------- 播报条无缝循环 ---------- */
  function initTicker() {
    var track = $(".ticker__track");
    if (!track || track.dataset.cloned === "1") return;
    var clone = track.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    Array.prototype.forEach.call(clone.children, function (c) {
      c.setAttribute("tabindex", "-1");
    });
    while (clone.firstChild) track.appendChild(clone.firstChild);
    track.dataset.cloned = "1";
  }

  /* ---------- 行情渲染 ---------- */
  function trendBadge(item) {
    var map = {
      up: { cls: "trend--up", text: "涨", arrow: "▲" },
      down: { cls: "trend--down", text: "跌", arrow: "▼" },
      flat: { cls: "trend--flat", text: "平", arrow: "—" }
    };
    var t = map[item.trend] || map.flat;
    var delta = "";
    if (item.trend !== "flat" && item.delta) {
      delta = " " + (item.delta > 0 ? "+" : "") + item.delta.toFixed(2);
    }
    return (
      '<span class="trend ' + t.cls + '" title="较上一报价日">' +
      t.arrow + " " + t.text + delta +
      "</span>"
    );
  }

  function priceText(item) {
    return Number(item.price).toFixed(2);
  }

  /* 首页：行情看板 */
  function renderBoard() {
    var host = $("[data-market-board]");
    var data = window.HUACAI_MARKET;
    if (!host || !data) return;

    var limit = parseInt(host.getAttribute("data-limit") || "6", 10);
    var items = data.items.slice(0, limit);

    host.innerHTML = items
      .map(function (it) {
        return (
          '<div class="board__row">' +
          "<div>" +
          '<span class="board__name">' + escapeHtml(it.name) + "</span>" +
          '<span class="board__spec">' + escapeHtml(it.spec) + " · " + escapeHtml(it.origin) + "</span>" +
          "</div>" +
          trendBadge(it) +
          '<div class="board__price">' + priceText(it) + "<small>" + escapeHtml(data.unit) + "</small></div>" +
          "</div>"
        );
      })
      .join("");

    var dateEl = $("[data-market-date]");
    if (dateEl) dateEl.textContent = data.updated;
  }

  /* 品类页：行情表 + 筛选 */
  function renderTable() {
    var table = $("[data-market-table]");
    var data = window.HUACAI_MARKET;
    if (!table || !data) return;

    var tbody = $("tbody", table);
    var empty = $("[data-market-empty]");
    var countEl = $("[data-market-count]");
    var filterBtns = $$("[data-filter]");
    var search = $("[data-market-search]");
    var activeCat = "all";
    var keyword = "";

    function row(it) {
      return (
        "<tr data-cat=\"" + escapeHtml(it.cat) + "\">" +
        '<td class="name">' + escapeHtml(it.name) + "<small>" + escapeHtml(it.cat) + "</small></td>" +
        "<td>" + escapeHtml(it.spec) + "</td>" +
        "<td>" + escapeHtml(it.origin) + "</td>" +
        "<td class=\"nowrap\">" + escapeHtml(it.season) + "</td>" +
        '<td class="num">' + priceText(it) + "</td>" +
        "<td>" + trendBadge(it) + "</td>" +
        "<td>" + escapeHtml(it.pack) + "</td>" +
        "<td class=\"nowrap\">" + escapeHtml(it.moq) + "</td>" +
        "</tr>"
      );
    }

    function apply() {
      var kw = keyword.trim().toLowerCase();
      var list = data.items.filter(function (it) {
        var catOk = activeCat === "all" || it.cat === activeCat;
        var kwOk =
          !kw ||
          it.name.toLowerCase().indexOf(kw) > -1 ||
          it.cat.toLowerCase().indexOf(kw) > -1 ||
          it.spec.toLowerCase().indexOf(kw) > -1 ||
          it.origin.toLowerCase().indexOf(kw) > -1;
        return catOk && kwOk;
      });

      tbody.innerHTML = list.map(row).join("");
      if (empty) empty.hidden = list.length > 0;
      if (countEl) countEl.textContent = String(list.length);
    }

    filterBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeCat = btn.getAttribute("data-filter");
        filterBtns.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        apply();
      });
    });

    if (search) {
      search.addEventListener("input", function () {
        keyword = search.value || "";
        apply();
      });
    }

    var dateEl = $("[data-market-date]");
    if (dateEl) dateEl.textContent = data.updated;
    var noteEl = $("[data-market-note]");
    if (noteEl) noteEl.textContent = data.note;

    apply();
  }

  /* ---------- FAQ：锚点展开 + 分组高亮 + 全部展开 ---------- */
  function initFaq() {
    var items = $$(".faq-item");
    if (!items.length) return;

    function openFromHash() {
      var id = window.location.hash.replace("#", "");
      if (!id) return;
      var target = document.getElementById(id);
      if (target && target.tagName === "DETAILS") {
        target.open = true;
        setTimeout(function () {
          target.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 60);
      }
    }
    openFromHash();
    window.addEventListener("hashchange", openFromHash);

    var toggleAll = $("[data-faq-toggle-all]");
    if (toggleAll) {
      toggleAll.addEventListener("click", function () {
        var allOpen = items.every(function (d) { return d.open; });
        items.forEach(function (d) { d.open = !allOpen; });
        toggleAll.textContent = allOpen ? "展开全部" : "收起全部";
      });
    }

    var links = $$(".faq-nav a");
    var groups = $$(".faq-group");
    if (!links.length || !groups.length || !("IntersectionObserver" in window)) return;

    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var id = entry.target.id;
          links.forEach(function (a) {
            a.classList.toggle("is-active", a.getAttribute("href") === "#" + id);
          });
        });
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );
    groups.forEach(function (g) { io.observe(g); });
  }

  /* ---------- 预约调车表单 ---------- */
  function initContactForm() {
    var form = $("[data-booking-form]");
    if (!form) return;

    var result = $("[data-booking-result]");
    var resultText = $("[data-booking-text]");
    var fields = $$("[data-validate]", form);

    function setError(field, msg) {
      var wrap = field.closest(".field");
      var err = wrap ? $(".field__error", wrap) : null;
      field.setAttribute("aria-invalid", msg ? "true" : "false");
      if (err) err.textContent = msg || "";
    }

    function validateField(field) {
      var value = (field.value || "").trim();
      var msg = "";
      if (field.hasAttribute("required") && !value) {
        msg = "请填写这一项";
      } else if (field.type === "tel" && value) {
        if (!/^1[3-9]\d{9}$/.test(value.replace(/[-\s]/g, ""))) {
          msg = "请填写 11 位手机号";
        }
      }
      setError(field, msg);
      return !msg;
    }

    fields.forEach(function (field) {
      field.addEventListener("blur", function () { validateField(field); });
      field.addEventListener("input", function () {
        if (field.getAttribute("aria-invalid") === "true") validateField(field);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var ok = true;
      fields.forEach(function (field) {
        if (!validateField(field)) ok = false;
      });
      if (!ok) {
        var firstBad = $('[aria-invalid="true"]', form);
        if (firstBad) firstBad.focus();
        toast("还有必填项没填完");
        return;
      }

      var fd = new FormData(form);
      var veg = fd.getAll("veg");
      var lines = [
        "【预约调车 / 采购意向】",
        "称呼：" + (fd.get("name") || ""),
        "手机：" + (fd.get("phone") || ""),
        "市场/城市：" + (fd.get("city") || ""),
        "品类：" + (veg.length ? veg.join("、") : "未指定"),
        "需求量：" + (fd.get("amount") || "未指定"),
        "车型：" + (fd.get("truck") || "未指定"),
        "装车时间：" + (fd.get("date") || "待定"),
        "规格要求：" + (fd.get("note") || "未指定"),
        "备注：" + (fd.get("remark") || "无")
      ];
      var text = lines.join("\n");

      if (resultText) resultText.textContent = text;
      if (result) {
        result.hidden = false;
        result.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      toast("已生成预约信息");
    });

    var copyBtn = $("[data-booking-copy]");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var text = resultText ? resultText.textContent : "";
        if (!text) return;
        copyText(text).then(function (ok) {
          toast(ok ? "已复制，粘贴到微信发给我们即可" : "复制失败，请手动选中复制");
        });
      });
    }

    var resetBtn = $("[data-booking-reset]");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        form.reset();
        fields.forEach(function (f) { setError(f, ""); });
        if (result) result.hidden = true;
      });
    }

    /* 预填日期默认值：明天 */
    var dateInput = $('input[name="date"]', form);
    if (dateInput && !dateInput.value) {
      var d = new Date();
      d.setDate(d.getDate() + 1);
      var pad = function (n) { return n < 10 ? "0" + n : String(n); };
      dateInput.min = new Date().toISOString().slice(0, 10);
      dateInput.value = d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
    }
  }

  /* ---------- 一键复制（微信号 / 手机号等） ---------- */
  function initCopyButtons() {
    $$("[data-copy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var value = btn.getAttribute("data-copy");
        copyText(value).then(function (ok) {
          toast(ok ? "已复制：" + value : "复制失败，请手动复制");
        });
      });
    });
  }

  /* ---------- 回到顶部 ---------- */
  function initToTop() {
    var btn = $(".to-top");
    if (!btn) return;
    var onScroll = function () {
      btn.classList.toggle("is-visible", window.scrollY > 520);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- 页脚年份 ---------- */
  function initYear() {
    var y = String(new Date().getFullYear());
    $$("[data-year]").forEach(function (el) { el.textContent = y; });
  }

  /* ---------- 启动 ---------- */
  function boot() {
    initHeader();
    initReveal();
    initTicker();
    renderBoard();
    renderTable();
    initFaq();
    initContactForm();
    initCopyButtons();
    initToTop();
    initYear();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  /* 暴露给页面内联脚本使用 */
  window.HUACAI = { site: SITE, toast: toast, copy: copyText };
})();
