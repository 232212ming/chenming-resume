/* 动态数据源加载器：优先 fetch content/site.json，失败时用 content/site.js 的内置兜底数据。日常更新内容只改 site.json。 */
(function () {
  "use strict";
  function loadScript(src) { return new Promise(function (resolve, reject) { var s = document.createElement("script"); s.src = src; s.onload = resolve; s.onerror = reject; document.body.appendChild(s); }); }
  function start(data) { window.SITE = data; loadScript("assets/js/markdown.js").then(function () { return loadScript("assets/js/app.js"); }).catch(function () { var main = document.querySelector("main"); if (main) main.innerHTML = "<p style='padding:2rem'>页面脚本加载失败，请刷新重试。</p>"; }); }
  fetch("content/site.json", { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); }).then(function (data) { if (!data || !data.profile || !data.site) throw new Error("site.json 结构无效"); start(data); }).catch(function () { start(window.SITE_FALLBACK || window.SITE); });
})();
