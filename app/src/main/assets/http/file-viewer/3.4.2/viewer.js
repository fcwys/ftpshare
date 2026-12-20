import { aj as tt, ak as it, al as rt, am as ot, c as Ue, an as at, ao as lt, ap as nt, aq as st, _ as dt, ar as Le, as as ut, at as ae, n as De, au as ct, av as ft, aw as vt, ax as wt, ay as bt, az as Ie, aA as pt, aB as He, ab as ht, aC as gt, aD as mt, aE as yt, K as xt, aF as ve, aG as St, aH as Oe, aI as Be, aJ as zt, aa as Me, aK as Tt, aL as Et, aM as kt, D as Ze } from "./file-viewer-word-D95NKsky.js";
import { s as Vt } from "./file-viewer-spreadsheet-DhdujM07.js";
import { p as Rt } from "./file-viewer-presentation-DsWiVviQ.js";
import { p as Ft } from "./file-viewer-pdf-RB0diRfs.js";
import { o as At } from "./file-viewer-ofd-MUEu3l85.js";
import { t as _t, r as Ct, c as Lt, d as Ke } from "./file-viewer-text-C_r8lDeg.js";
import { e as Dt } from "./file-viewer-email-d514shlc.js";
import { d as It } from "./file-viewer-drawing-BtX0GbBR.js";
import { m as Ot } from "./file-viewer-mindmap-Ds1dNVEG.js";
import { c as Bt } from "./file-viewer-cad-BMubGllf.js";
tt("/file-viewer/3.4.2/");
const Mt = [rt, Vt, Rt, Ft, At, _t, Dt, It, Ot, Bt];
it(Mt, { id: "@file-viewer/vite-plugin:configured" });
var Kt = () => {
  Ct(() => import("./engine-Cqwba5Lg.js").then((t) => t.bM));
};
Kt();
const Pt = () => {
  ot(() => import("./RTFJS.bundle-BMs1HGEB.js").then((t) => t.R));
};
Pt();
function Nt(t, i) {
  let o = null;
  const l = () => Array.from(t.querySelectorAll("[data-viewer-toolbar-key]"));
  return () => {
    const v = t.getRootNode().activeElement, h = v === t ? o : v && t.contains(v) ? v.dataset.viewerToolbarKey : null;
    if (o = null, !h)
      return (V = !1) => {
      };
    const T = l().indexOf(v), s = v?.tagName === "INPUT" ? v : null, R = s && s.selectionStart !== null ? [s.selectionStart, s.selectionEnd, s.selectionDirection] : null;
    return (V = !1) => {
      if (!t.isConnected)
        return;
      if (t.hidden) {
        i.tabIndex = -1, i.focus({ preventScroll: !0 });
        return;
      }
      const n = l(), f = n.find((C) => C.dataset.viewerToolbarKey === h), A = (C) => !C.disabled && C.getClientRects().length > 0, N = f ? n.indexOf(f) : Math.max(0, T), _ = f && A(f) ? f : V ? void 0 : n.slice(N).find(A) || n.slice(0, N).reverse().find(A);
      _ ? (_.focus({ preventScroll: !0 }), _ === f && _.tagName === "INPUT" && R && _.setSelectionRange(R[0], R[1], R[2] || void 0)) : (o = h, t.tabIndex = -1, t.focus({ preventScroll: !0 }));
    };
  };
}
const we = (t) => t.code === "Space" || t.key === " " || t.key === "Spacebar";
function jt(t) {
  var i;
  const o = t.ownerDocument;
  let l = null, p;
  const v = () => {
    l = null;
  }, h = (n) => {
    (we(n) || n.key === "Tab" || n.key === "Escape") && v();
  }, T = (n) => {
    if (!we(n))
      return;
    const f = l;
    clearTimeout(p), p = setTimeout(() => {
      l === f && v();
    }, 0);
  }, s = (n) => {
    const f = n.target;
    return f?.tagName === "BUTTON" && t.contains(f) ? f : null;
  }, R = (n) => {
    if (!we(n) || n.defaultPrevented || n.isComposing || n.altKey || n.ctrlKey || n.metaKey)
      return;
    const f = s(n);
    !f?.dataset.viewerToolbarKey || f.disabled || (n.preventDefault(), l = { key: f.dataset.viewerToolbarKey });
  }, V = (n) => {
    if (!we(n))
      return;
    const f = l;
    if (v(), !f || n.defaultPrevented || n.isComposing || n.altKey || n.ctrlKey || n.metaKey)
      return;
    const A = s(n);
    !A || A.disabled || A.dataset.viewerToolbarKey !== f.key || (n.preventDefault(), A.click());
  };
  return o.addEventListener("keydown", h, !0), o.addEventListener("keyup", T, !0), o.addEventListener("pointerdown", v, !0), (i = o.defaultView) === null || i === void 0 || i.addEventListener("blur", v), t.addEventListener("keydown", R), t.addEventListener("keyup", V), () => {
    var n;
    v(), clearTimeout(p), o.removeEventListener("keydown", h, !0), o.removeEventListener("keyup", T, !0), o.removeEventListener("pointerdown", v, !0), (n = o.defaultView) === null || n === void 0 || n.removeEventListener("blur", v), t.removeEventListener("keydown", R), t.removeEventListener("keyup", V);
  };
}
const Ut = (t, i) => {
  let o = null, l = null, p = null, v;
  return (h, T, s, R, V = !1, n = !1) => {
    if ((h || T == null || V) && (v = void 0), i.setAttribute("aria-busy", String(!!h)), i.toggleAttribute("inert", !!h), !h && (T == null || V)) {
      o?.remove(), o = l = p = null;
      return;
    }
    o || (o = t.ownerDocument.createElement("div"), o.className = "file-viewer-web-source-status", o.setAttribute("part", "source-status"), l = t.ownerDocument.createElement("strong"), p = t.ownerDocument.createElement("p"), o.append(l, p), t.append(o)), o.dataset.fileViewerSourceState = h ? "loading" : "error", o.setAttribute("role", h ? "status" : "alert"), o.setAttribute("aria-live", h ? "polite" : "assertive"), o.setAttribute("aria-atomic", "true");
    const f = Ue(R);
    if (!h && (!v || v.error !== T)) {
      const _ = at(s, T, void 0, R && "subscribe" in R ? R.options : R);
      v = { error: T, detail: _.message };
    }
    const A = h ? "" : f("state.error.title"), N = h ? f(`preview.${h}`) : n ? f("error.unknown") : v.detail;
    l.hidden = !!h, l.textContent !== A && (l.textContent = A), p.textContent !== N && (p.textContent = N);
  };
}, Ht = () => typeof window < "u" && typeof document < "u", xe = (t = {}) => !!(t.url || t.file || t.buffer), Se = (t = {}) => ({
  url: t.url,
  file: t.file,
  buffer: t.buffer,
  filename: t.filename || t.name,
  name: t.name,
  type: t.type,
  size: t.size
}), Zt = [
  "theme",
  "rendererMode",
  "builtinRenderers",
  "autoRenderers",
  "preset",
  "presets",
  "renderers",
  "text",
  "archive",
  "chm",
  "pdf",
  "epub",
  "docx",
  "presentation",
  "spreadsheet",
  "iwork",
  "wordPerfect",
  "hangul",
  "typst",
  "geo",
  "data",
  "binary",
  "design",
  "drawing",
  "cad",
  "model"
], Pe = (t) => {
  const i = Object.getPrototypeOf(t);
  return i === Object.prototype || i === null;
}, ze = (t, i, o = /* @__PURE__ */ new WeakMap()) => {
  if (Object.is(t, i))
    return !0;
  if (t === null || i === null || typeof t != "object" || typeof i != "object")
    return !1;
  const l = o.get(t);
  if (l)
    return l === i;
  if (o.set(t, i), Array.isArray(t) || Array.isArray(i))
    return Array.isArray(t) && Array.isArray(i) && t.length === i.length && t.every((h, T) => ze(h, i[T], o));
  if (!Pe(t) || !Pe(i))
    return !1;
  const p = Object.keys(t).sort(), v = Object.keys(i).sort();
  return p.length === v.length && p.every((h, T) => h === v[T] && ze(t[h], i[h], o));
}, qt = (t, i) => Zt.some((o) => !ze(t?.[o], i?.[o])), Wt = (t, i) => !t || !i ? t === i : t.url === i.url && t.file === i.file && t.buffer === i.buffer && t.filename === i.filename && t.name === i.name && t.type === i.type && Object.is(t.size, i.size), $t = () => typeof fetch == "function", Gt = async ({ url: t, signal: i }) => {
  if (!$t())
    throw new Error("fetch is not available in the current environment.");
  const o = Et(t) || t, l = await fetch(o, { signal: i });
  if (!l.ok)
    throw new Error(`Failed to fetch file: ${l.status} ${l.statusText}`);
  return l.blob();
}, be = (t) => pt({
  filename: t.filename || t.name,
  file: t.file,
  url: t.url,
  fallback: t.type ? `preview.${t.type}` : He
}), Yt = async (t, i = {}) => {
  var o, l, p, v, h, T, s, R;
  const V = be(t), n = t.type || ae(V);
  if (t.buffer)
    return (o = i.onPhase) === null || o === void 0 || o.call(i, "reading"), {
      buffer: t.buffer,
      filename: V,
      type: n,
      size: (l = t.size) !== null && l !== void 0 ? l : t.buffer.byteLength,
      url: t.url
    };
  if (t.file) {
    (p = i.onPhase) === null || p === void 0 || p.call(i, "reading");
    const f = Oe(t.file, V);
    return {
      file: f,
      buffer: await Be(f),
      filename: f.name || V,
      type: n || ae(f.name),
      size: (v = t.size) !== null && v !== void 0 ? v : f.size,
      url: t.url
    };
  }
  if (t.url) {
    const f = zt({
      url: t.url,
      filename: V,
      type: n,
      pageHref: i.pageHref,
      streaming: i.streaming
    });
    if (!i.fetchFile && i.acceptsPdfUrl && f.streamPdf)
      return (h = i.onPhase) === null || h === void 0 || h.call(i, "streamingPdf"), { url: f.url, filename: f.filename, type: f.extension, size: t.size };
    (T = i.onPhase) === null || T === void 0 || T.call(i, "downloading");
    const A = await (i.fetchFile || Gt)({
      url: t.url,
      signal: i.signal,
      source: t
    });
    if (!A)
      throw new Error("Downloaded file is empty.");
    const N = Oe(A, V);
    return (s = i.onPhase) === null || s === void 0 || s.call(i, "reading"), {
      file: N,
      buffer: await Be(N),
      filename: N.name || V,
      type: n || ae(N.name),
      size: (R = t.size) !== null && R !== void 0 ? R : N.size,
      url: t.url
    };
  }
  return {
    filename: V,
    type: n
  };
}, D = async (t, i, o) => t ? i(t) : o, Jt = {
  download: !1,
  print: !1,
  exportHtml: !1,
  zoom: !1,
  zoomIn: !1,
  zoomOut: !1,
  zoomReset: !1
}, Qt = {
  scale: 1,
  label: "100%",
  canZoomIn: !1,
  canZoomOut: !1,
  canReset: !1
}, Ne = /* @__PURE__ */ new WeakMap(), Xt = `
:host,.file-viewer-web-shell{display:block;width:100%;height:100%;min-width:0;min-height:0;contain:content;--file-viewer-bg:transparent;--file-viewer-content-bg:transparent;--file-viewer-text:#172033;--file-viewer-muted:#607282;--file-viewer-font:14px/1.45 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;--file-viewer-border:rgba(20,35,53,.08);--file-viewer-toolbar-bg:rgba(255,255,255,.92);--file-viewer-toolbar-border:rgba(20,35,53,.06);--file-viewer-toolbar-shadow:0 18px 44px rgba(15,23,42,.16);--file-viewer-toolbar-radius:999px;--file-viewer-toolbar-gap:6px;--file-viewer-toolbar-min-height:45px;--file-viewer-toolbar-padding:6px 10px;--file-viewer-toolbar-floating-min-height:42px;--file-viewer-toolbar-floating-padding:6px;--file-viewer-toolbar-floating-offset:16px;--file-viewer-group-bg:rgba(20,35,53,.035);--file-viewer-group-border:rgba(20,35,53,.08);--file-viewer-group-gap:2px;--file-viewer-group-padding:2px;--file-viewer-button-color:#40546a;--file-viewer-button-hover-bg:rgba(33,163,102,.1);--file-viewer-button-hover-color:#16774c;--file-viewer-button-disabled-color:#aab5c0;--file-viewer-button-radius:8px;--file-viewer-button-min-width:42px;--file-viewer-button-height:30px;--file-viewer-button-padding:0 10px;--file-viewer-icon-button-size:30px;--file-viewer-zoom-meter-min-width:48px;--file-viewer-zoom-meter-padding:0 8px;--file-viewer-floating-button-min-width:48px;--file-viewer-floating-button-height:32px;--file-viewer-floating-icon-button-size:32px;--file-viewer-floating-zoom-meter-min-width:54px;--file-viewer-search-input-height:30px;--file-viewer-search-input-padding:0 10px;--file-viewer-search-button-min-width:32px;--file-viewer-search-button-padding:0 8px;--file-viewer-search-count-min-width:42px;--file-viewer-floating-search-input-height:32px;--file-viewer-focus-ring:rgba(31,157,103,.22);--file-viewer-z-toolbar:20;--file-viewer-z-floating-toolbar:30}
:host([theme='dark']),.file-viewer-web-shell[data-viewer-theme='dark']{--file-viewer-bg:#0f1720;--file-viewer-content-bg:#111b24;--file-viewer-text:#e5eef8;--file-viewer-muted:#cbd5e1;--file-viewer-border:rgba(148,163,184,.18);--file-viewer-toolbar-bg:rgba(15,23,42,.9);--file-viewer-toolbar-border:rgba(148,163,184,.18);--file-viewer-group-bg:rgba(148,163,184,.1);--file-viewer-group-border:rgba(148,163,184,.16);--file-viewer-button-color:#d7dee8;--file-viewer-button-hover-bg:rgba(45,212,191,.14);--file-viewer-button-hover-color:#5eead4;--file-viewer-button-disabled-color:#64748b;--file-viewer-input-bg:rgba(15,23,42,.78);--file-viewer-input-color:#f8fafc}
.file-viewer-web-shell,.file-viewer-web-shell *,.file-viewer-web-shell *::before,.file-viewer-web-shell *::after{box-sizing:border-box}
.file-viewer-web-shell{position:relative;width:100%;height:100%;min-height:0;display:flex;flex-direction:column;overflow:hidden;background:var(--file-viewer-render-surface-background,var(--file-viewer-bg));color:var(--file-viewer-text);font:var(--file-viewer-font);letter-spacing:0;box-sizing:border-box;contain:content}
.file-viewer-web-shell[data-viewer-density="compact"]{--file-viewer-toolbar-gap:3px;--file-viewer-toolbar-min-height:34px;--file-viewer-toolbar-padding:3px 5px;--file-viewer-toolbar-floating-min-height:32px;--file-viewer-toolbar-floating-padding:3px;--file-viewer-toolbar-floating-offset:10px;--file-viewer-group-gap:2px;--file-viewer-group-padding:2px;--file-viewer-button-radius:6px;--file-viewer-button-min-width:34px;--file-viewer-button-height:26px;--file-viewer-button-padding:0 6px;--file-viewer-icon-button-size:26px;--file-viewer-zoom-meter-min-width:42px;--file-viewer-zoom-meter-padding:0 5px;--file-viewer-floating-button-min-width:38px;--file-viewer-floating-button-height:28px;--file-viewer-floating-icon-button-size:28px;--file-viewer-floating-zoom-meter-min-width:46px;--file-viewer-search-input-height:26px;--file-viewer-search-input-padding:0 8px;--file-viewer-search-button-min-width:28px;--file-viewer-search-button-padding:0 6px;--file-viewer-search-count-min-width:36px;--file-viewer-floating-search-input-height:28px}
.file-viewer-web-content{position:relative;flex:1 1 auto;min-height:0;min-width:0;overflow:auto;overscroll-behavior:contain;background:var(--file-viewer-render-surface-background,var(--file-viewer-content-bg))}
.file-viewer-web-source-status{position:absolute;inset:0;z-index:10;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:24px;background:var(--file-viewer-toolbar-bg);color:var(--file-viewer-text);text-align:center;overflow:auto}
.file-viewer-web-source-status p{margin:0;max-width:560px;white-space:pre-wrap;overflow-wrap:anywhere}
.file-viewer-web-source-status strong{font-size:18px}
.file-viewer-web-toolbar{flex:0 0 auto;min-height:var(--file-viewer-toolbar-min-height);display:inline-flex;flex-wrap:wrap;max-width:100%;align-items:center;justify-content:flex-start;justify-content:safe flex-end;gap:var(--file-viewer-toolbar-gap);padding:var(--file-viewer-toolbar-padding);border-bottom:1px solid var(--file-viewer-toolbar-border);background:var(--file-viewer-toolbar-bg);box-sizing:border-box;z-index:var(--file-viewer-z-toolbar)}
.file-viewer-web-toolbar[hidden]{display:none!important}
.file-viewer-web-toolbar[data-toolbar-position="top-center"]{justify-content:flex-start;justify-content:safe center}
.file-viewer-web-toolbar[data-toolbar-position="bottom-right"]{position:absolute;right:calc(var(--file-viewer-toolbar-floating-offset) + env(safe-area-inset-right,0px));bottom:calc(var(--file-viewer-toolbar-floating-offset) + env(safe-area-inset-bottom,0px));min-height:var(--file-viewer-toolbar-floating-min-height);padding:var(--file-viewer-toolbar-floating-padding);border:1px solid var(--file-viewer-border);border-radius:var(--file-viewer-toolbar-radius);background:var(--file-viewer-toolbar-bg);box-shadow:var(--file-viewer-toolbar-shadow);backdrop-filter:blur(16px);z-index:var(--file-viewer-z-floating-toolbar)}
.file-viewer-web-toolbar-group{display:inline-flex;flex-shrink:0;flex-wrap:wrap;max-width:100%;box-sizing:border-box;align-items:center;gap:var(--file-viewer-group-gap);padding:var(--file-viewer-group-padding);border:1px solid var(--file-viewer-group-border);border-radius:var(--file-viewer-toolbar-radius);background:var(--file-viewer-group-bg)}
.file-viewer-web-toolbar>*,.file-viewer-web-toolbar-group>*{flex-shrink:0}
.file-viewer-web-toolbar button{flex-shrink:0;min-width:var(--file-viewer-button-min-width);height:var(--file-viewer-button-height);padding:var(--file-viewer-button-padding);border:0;border-radius:var(--file-viewer-button-radius);background:transparent;color:var(--file-viewer-button-color);font:inherit;font-size:12px;font-weight:800;line-height:1;letter-spacing:0;white-space:nowrap;cursor:pointer}
.file-viewer-web-toolbar button:hover:not(:disabled){background:var(--file-viewer-button-hover-bg);color:var(--file-viewer-button-hover-color)}
.file-viewer-web-toolbar button:disabled{color:var(--file-viewer-button-disabled-color);cursor:not-allowed}
.file-viewer-web-toolbar .file-viewer-web-icon-button{width:var(--file-viewer-icon-button-size);min-width:var(--file-viewer-icon-button-size);padding:0;display:inline-flex;align-items:center;justify-content:center}
.file-viewer-web-theme-button svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.file-viewer-web-toolbar .file-viewer-web-zoom-meter{min-width:var(--file-viewer-zoom-meter-min-width);height:var(--file-viewer-button-height);padding:var(--file-viewer-zoom-meter-padding);display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;color:var(--file-viewer-button-color)}
.file-viewer-web-toolbar .file-viewer-web-zoom-meter--readonly{font-size:12px;font-weight:800;line-height:1;white-space:nowrap}
.file-viewer-web-print-menu{position:relative;display:inline-flex}
.file-viewer-web-print-menu > button{min-width:var(--file-viewer-button-min-width);height:var(--file-viewer-button-height);padding:var(--file-viewer-button-padding);border:0;border-radius:var(--file-viewer-button-radius);background:transparent;color:var(--file-viewer-button-color);font:inherit;font-size:12px;font-weight:800;line-height:1;letter-spacing:0;white-space:nowrap;cursor:pointer}
.file-viewer-web-print-menu > button:hover:not(:disabled){background:var(--file-viewer-button-hover-bg);color:var(--file-viewer-button-hover-color)}
.file-viewer-web-print-menu > button:disabled{color:var(--file-viewer-button-disabled-color);cursor:not-allowed}
.file-viewer-web-print-menu-panel{position:absolute;top:calc(100% + 4px);right:0;z-index:40;min-width:118px;padding:4px;border:1px solid var(--file-viewer-group-border);border-radius:10px;background:var(--file-viewer-toolbar-bg);box-shadow:var(--file-viewer-toolbar-shadow);display:none;flex-direction:column;gap:2px}
.file-viewer-web-print-menu[data-open="true"] .file-viewer-web-print-menu-panel{display:flex}
.file-viewer-web-print-menu-panel button{width:100%;min-width:0;justify-content:flex-start;text-align:left;border-radius:8px}
.file-viewer-web-toolbar[data-toolbar-position="bottom-right"] .file-viewer-web-print-menu-panel{top:auto;bottom:calc(100% + 6px);z-index:50}
.file-viewer-web-search{gap:4px}
.file-viewer-web-search input{width:clamp(128px,18vw,220px);height:var(--file-viewer-search-input-height);box-sizing:border-box;border:0;border-radius:var(--file-viewer-toolbar-radius);padding:var(--file-viewer-search-input-padding);background:var(--file-viewer-input-bg);color:var(--file-viewer-input-color);font:inherit;font-size:12px;line-height:var(--file-viewer-search-input-height);letter-spacing:0;outline:0}
.file-viewer-web-search input:focus{box-shadow:0 0 0 2px var(--file-viewer-focus-ring)}
.file-viewer-web-search button{min-width:var(--file-viewer-search-button-min-width);height:var(--file-viewer-search-input-height);padding:var(--file-viewer-search-button-padding);border-radius:999px}
.file-viewer-web-search-count{min-width:var(--file-viewer-search-count-min-width);text-align:center;color:var(--file-viewer-muted);font-size:12px;font-weight:800;line-height:var(--file-viewer-search-input-height);white-space:nowrap}
.file-viewer-web-toolbar[data-toolbar-position="bottom-right"] button{min-width:var(--file-viewer-floating-button-min-width);height:var(--file-viewer-floating-button-height);border-radius:999px}
.file-viewer-web-toolbar[data-toolbar-position="bottom-right"] .file-viewer-web-icon-button{width:var(--file-viewer-floating-icon-button-size);min-width:var(--file-viewer-floating-icon-button-size)}
.file-viewer-web-toolbar[data-toolbar-position="bottom-right"] .file-viewer-web-zoom-meter{min-width:var(--file-viewer-floating-zoom-meter-min-width);height:var(--file-viewer-floating-button-height)}
.file-viewer-web-toolbar[data-toolbar-position="bottom-right"] .file-viewer-web-search button{min-width:var(--file-viewer-search-button-min-width);height:var(--file-viewer-floating-search-input-height)}
.file-viewer-web-toolbar[data-toolbar-position="bottom-right"] .file-viewer-web-search input{height:var(--file-viewer-floating-search-input-height);line-height:var(--file-viewer-floating-search-input-height);width:clamp(120px,18vw,190px)}
.file-viewer-web-shell[data-viewer-theme='dark']{color-scheme:dark;--file-viewer-bg:#0f1720;--file-viewer-content-bg:#111b24;--file-viewer-text:#e5eef8;--file-viewer-muted:#cbd5e1;--file-viewer-border:rgba(148,163,184,.18);--file-viewer-toolbar-bg:rgba(15,23,42,.9);--file-viewer-toolbar-border:rgba(148,163,184,.18);--file-viewer-group-bg:rgba(148,163,184,.1);--file-viewer-group-border:rgba(148,163,184,.16);--file-viewer-button-color:#d7dee8;--file-viewer-button-hover-bg:rgba(45,212,191,.14);--file-viewer-button-hover-color:#5eead4;--file-viewer-button-disabled-color:#64748b;--file-viewer-input-bg:rgba(15,23,42,.78);--file-viewer-input-color:#f8fafc}
@media (prefers-color-scheme:dark){.file-viewer-web-shell[data-viewer-theme='system']{color-scheme:dark;--file-viewer-bg:#0f1720;--file-viewer-content-bg:#111b24;--file-viewer-text:#e5eef8;--file-viewer-muted:#cbd5e1;--file-viewer-border:rgba(148,163,184,.18);--file-viewer-toolbar-bg:rgba(15,23,42,.9);--file-viewer-toolbar-border:rgba(148,163,184,.18);--file-viewer-group-bg:rgba(148,163,184,.1);--file-viewer-group-border:rgba(148,163,184,.16);--file-viewer-button-color:#d7dee8;--file-viewer-button-hover-bg:rgba(45,212,191,.14);--file-viewer-button-hover-color:#5eead4;--file-viewer-button-disabled-color:#64748b;--file-viewer-input-bg:rgba(15,23,42,.78);--file-viewer-input-color:#f8fafc}}
@media (max-width:640px){.file-viewer-web-toolbar{max-width:100%;overflow-x:auto;overflow-y:visible}.file-viewer-web-toolbar[data-toolbar-position="bottom-right"]{max-width:calc(100% - 32px);overflow:visible}.file-viewer-web-toolbar[data-toolbar-position="bottom-right"] .file-viewer-web-print-menu-panel{left:50%;right:auto;transform:translateX(-50%);min-width:min(148px,calc(100vw - 32px))}.file-viewer-web-search input{width:120px}}
`, q = (t, ...i) => {
  const o = t.part;
  if (o?.add) {
    o.add(...i);
    return;
  }
  const l = /* @__PURE__ */ new Set([
    ...(t.getAttribute("part") || "").split(/\s+/).filter(Boolean),
    ...i
  ]);
  t.setAttribute("part", [...l].join(" "));
}, Z = (t, i, o, l) => {
  const p = t.createElement("button");
  return p.type = "button", p.className = o, q(p, "button"), p.textContent = i, p.title = i, p.setAttribute("aria-label", i), p.addEventListener("click", () => {
    l();
  }), p;
}, ei = (t, i, o) => {
  const l = t.createElement("span");
  return l.className = `${o} file-viewer-web-zoom-meter--readonly`, q(l, "button"), l.textContent = i, l.title = i, l.setAttribute("aria-label", i), l;
}, ti = (t, i) => {
  t.innerHTML = i === "dark" ? '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41"/></svg>' : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/></svg>';
}, ii = (t, i = {}, o = {}) => {
  var l, p, v, h, T;
  if (!Ht())
    throw new Error("Flyfish File Viewer can only be mounted in a browser DOM environment.");
  const s = t.ownerDocument, R = lt((l = i.options) === null || l === void 0 ? void 0 : l.styleIsolation), V = R === "auto" || R === "shadow", n = t.shadowRoot, f = Ne.get(t), A = !!(n && f === n), N = typeof t.attachShadow == "function" && !t.shadowRoot;
  let _ = null, C = t;
  if (V && A && n)
    C = n;
  else if (V && N)
    try {
      C = t.attachShadow({ mode: "open" }), Ne.set(t, C);
    } catch {
      C = t;
    }
  else if (n && !A)
    if (_ = s.createElement("div"), _.dataset.fileViewerMountBoundary = "true", n.appendChild(_), V && typeof _.attachShadow == "function")
      try {
        C = _.attachShadow({ mode: "open" });
      } catch {
        C = _;
      }
    else
      C = _;
  else if (!V && A && n) {
    const e = s.createElement("slot");
    e.dataset.fileViewerLightDomSlot = "true", n.replaceChildren(e), C = t;
  }
  C.replaceChildren();
  const qe = nt(C, Xt, {
    adoptedStyleSheet: st(C)
  }), U = s.createElement("div");
  U.className = "file-viewer-web-shell", q(U, "shell");
  const M = s.createElement("div");
  M.className = "file-viewer-web-toolbar", q(M, "toolbar");
  const Y = s.createElement("div");
  Y.className = "file-viewer-web-content", q(Y, "content"), Y.dataset.viewerScrollContainer = "true", U.append(M, Y), C.appendChild(U);
  let J = !1, b = i;
  const I = dt(b.options, {
    ownerDocument: s,
    onError: (e) => {
      var a;
      const g = (a = b.options) === null || a === void 0 ? void 0 : a.onDiagnostic;
      g ? g({ code: "i18n-update-failed", level: "error", message: e instanceof Error ? e.message : String(e) }) : console.error(e);
    }
  }), m = xt(I), We = (e = {}, a = {}) => {
    const g = /* @__PURE__ */ new Set([...Object.keys(e), ...Object.keys(a)]);
    for (const x of g)
      if (!(x === "locale" || x === "messages" || x === "i18n") && e[x] !== a[x])
        return !1;
    return !0;
  }, Te = () => {
    var e, a, g;
    return {
      ...b.options,
      locale: (e = b.options) === null || e === void 0 ? void 0 : e.locale,
      messages: (a = b.options) === null || a === void 0 ? void 0 : a.messages,
      i18n: (g = b.options) === null || g === void 0 ? void 0 : g.i18n
    };
  }, j = (h = (v = (p = s.defaultView) === null || p === void 0 ? void 0 : p.matchMedia) === null || v === void 0 ? void 0 : v.call(p, "(prefers-color-scheme: dark)")) !== null && h !== void 0 ? h : null, $e = (e) => j ? Me(e, j.matches) : Me(e);
  let L = xe(b) ? Se(b) : null, k = null, pe = null, Ee = -1;
  const ke = Ut(U, Y), he = /* @__PURE__ */ new Set(), r = {
    loading: !1,
    ready: !1,
    error: null,
    lastEvent: null,
    lifecycle: null,
    availability: null,
    search: null,
    zoom: null,
    location: null,
    viewState: null,
    renderStatus: null
  }, Ve = () => {
    var e;
    return !((e = r.lifecycle) === null || e === void 0) && e.type ? r.lifecycle.type : L ? ae(be(L)) : "";
  }, Re = () => r.zoom || w.getZoomState() || Qt, ge = () => mt(r.availability || w.getCapabilities() || Jt, Re()), me = () => ({
    ...r,
    availability: ge(),
    search: r.search ? { ...r.search, matches: [...r.search.matches] } : null,
    zoom: r.zoom ? { ...r.zoom } : null,
    location: r.location ? { ...r.location } : null,
    viewState: Tt(r.viewState)
  }), Ge = () => {
    var e, a, g;
    U.dataset.viewerTheme = De((e = b.options) === null || e === void 0 ? void 0 : e.theme), U.dataset.viewerDensity = ht((g = (a = b.options) === null || a === void 0 ? void 0 : a.ui) === null || g === void 0 ? void 0 : g.density), gt(U, b.options);
  }, Ye = Nt(M, Y), Je = jt(M);
  let u = null, Q = "";
  const Qe = (e, a) => {
    var g;
    if (e.search === !1 || a.search === !1 || !r.ready || r.loading || r.error || Y.querySelector(".file-viewer-missing-renderer"))
      return !1;
    const x = w.getRenderer(Ve());
    return !!(!((g = x?.capabilities) === null || g === void 0) && g.search);
  }, le = () => {
    if (U.setAttribute("lang", I.locale), U.setAttribute("dir", Le[I.locale].direction), J)
      return;
    const e = Ye();
    Ge();
    const a = b.options || {}, g = ct(a), x = ge(), W = Qe(g, a), K = Re(), P = ft({
      toolbar: g,
      zoomState: K,
      renderedReady: r.ready,
      hasError: !!r.error
    }), H = vt(g, x, W);
    H.zoom = P.zoomIn || P.zoomOut || P.zoomReset;
    const ie = yt(H), ne = wt(a, Ve()), S = r.loading || !!r.error, d = Ue(I);
    if (M.hidden = !ie, M.dataset.toolbarPosition = ne, m.release(M), M.replaceChildren(), !ie) {
      e();
      return;
    }
    const O = () => {
      var z, c;
      if (!W)
        return;
      const y = r.search, B = (z = y?.total) !== null && z !== void 0 ? z : 0, $ = B > 0 ? ((c = y?.currentIndex) !== null && c !== void 0 ? c : -1) + 1 : 0, E = s.createElement("form");
      E.className = "file-viewer-web-toolbar-group file-viewer-web-search", q(E, "toolbar-group"), E.setAttribute("role", "search"), m.attr(E, "aria-label", () => d("toolbar.search"));
      const F = s.createElement("input");
      F.type = "search", F.dataset.viewerToolbarKey = "search-input", q(F, "input"), F.value = Q, m.attr(F, "placeholder", () => d("toolbar.searchPlaceholder")), m.attr(F, "title", () => d("toolbar.searchPlaceholder")), m.attr(F, "aria-label", () => d("toolbar.searchPlaceholder")), F.disabled = S, F.addEventListener("input", () => {
        Q = F.value;
      });
      const G = s.createElement("button");
      G.type = "submit", G.dataset.viewerToolbarKey = "search-submit", q(G, "button"), m.text(G, () => d("toolbar.search")), m.attr(G, "title", () => d("toolbar.search")), m.attr(G, "aria-label", () => d("toolbar.search")), G.disabled = S;
      const X = Z(s, "<", "file-viewer-web-icon-button", () => u?.previousSearchResult());
      X.dataset.viewerToolbarKey = "search-previous", m.attr(X, "title", () => d("toolbar.searchPrevious")), m.attr(X, "aria-label", () => d("toolbar.searchPrevious")), X.disabled = S || B < 1;
      const se = Z(s, ">", "file-viewer-web-icon-button", () => u?.nextSearchResult());
      se.dataset.viewerToolbarKey = "search-next", m.attr(se, "title", () => d("toolbar.searchNext")), m.attr(se, "aria-label", () => d("toolbar.searchNext")), se.disabled = S || B < 1;
      const de = Z(s, "x", "file-viewer-web-icon-button", async () => {
        Q = "", await u?.clearDocumentSearch();
      });
      de.dataset.viewerToolbarKey = "search-clear", m.attr(de, "title", () => d("toolbar.searchClear")), m.attr(de, "aria-label", () => d("toolbar.searchClear")), de.disabled = S || !Q && !y?.query;
      const ue = s.createElement("span");
      ue.className = "file-viewer-web-search-count", q(ue, "toolbar-status"), ue.textContent = `${$}/${B}`, ue.setAttribute("aria-live", "polite"), E.addEventListener("submit", (et) => {
        et.preventDefault(), Q = F.value;
        const Ce = Q.trim();
        Ce ? u?.searchDocument(Ce) : u?.clearDocumentSearch();
      }), E.append(F, G, X, se, de, ue), M.appendChild(E);
    }, re = () => {
      if (!H.zoom)
        return;
      const z = s.createElement("div");
      if (z.className = "file-viewer-web-toolbar-group", q(z, "toolbar-group"), m.attr(z, "aria-label", () => d("toolbar.zoomGroup")), P.zoomOut) {
        const c = Z(s, "-", "file-viewer-web-icon-button", () => u?.zoomOut());
        m.attr(c, "title", () => d("toolbar.zoomOut")), c.dataset.viewerToolbarKey = "zoom-out", m.attr(c, "aria-label", () => d("toolbar.zoomOut")), c.disabled = ve({
          action: "canZoomOut",
          availability: x,
          toolbarDisabled: S,
          zoomState: K
        }), z.appendChild(c);
      }
      if (P.zoomReset) {
        const c = Z(s, K.label, "file-viewer-web-zoom-meter", () => u?.resetZoom());
        m.attr(c, "title", () => d("toolbar.zoomReset")), c.dataset.viewerToolbarKey = "zoom-meter", c.disabled = ve({
          action: "canReset",
          availability: x,
          toolbarDisabled: S,
          zoomState: K
        }), z.appendChild(c);
      } else
        z.appendChild(ei(s, K.label, "file-viewer-web-zoom-meter"));
      if (P.zoomReset) {
        const c = Z(s, "1:1", "file-viewer-web-icon-button", () => u?.resetZoom());
        m.attr(c, "title", () => d("toolbar.zoomReset")), c.dataset.viewerToolbarKey = "zoom-reset", m.attr(c, "aria-label", () => d("toolbar.zoomReset")), c.disabled = ve({
          action: "canReset",
          availability: x,
          toolbarDisabled: S,
          zoomState: K
        }), z.appendChild(c);
      }
      if (P.zoomIn) {
        const c = Z(s, "+", "file-viewer-web-icon-button", () => u?.zoomIn());
        m.attr(c, "title", () => d("toolbar.zoomIn")), c.dataset.viewerToolbarKey = "zoom-in", m.attr(c, "aria-label", () => d("toolbar.zoomIn")), c.disabled = ve({
          action: "canZoomIn",
          availability: x,
          toolbarDisabled: S,
          zoomState: K
        }), z.appendChild(c);
      }
      z.childElementCount && M.appendChild(z);
    }, oe = (z, c, y, B, $) => {
      if (!z)
        return;
      const E = Z(s, y(), "", $);
      m.text(E, y), E.dataset.viewerToolbarKey = c, m.attr(E, "title", B), E.disabled = S, M.appendChild(E);
    }, fe = () => {
      if (!H.theme)
        return;
      const z = $e(a.theme), c = () => d(z === "dark" ? "toolbar.themeToLight" : "toolbar.themeToDark"), y = Z(s, "", "file-viewer-web-icon-button file-viewer-web-theme-button", async () => {
        var B;
        const $ = w.getViewState(), E = St((B = b.options) === null || B === void 0 ? void 0 : B.theme, j?.matches);
        b = {
          ...b,
          options: {
            ...b.options || {},
            theme: E
          }
        }, w.updateOptions({ theme: E }), _e({ type: "theme-change", payload: E }), L && await te(L).catch(() => null) && $ && await w.applyViewState($, {
          action: "restore",
          source: "api"
        });
      });
      q(y, "theme-toggle"), y.dataset.viewerToolbarKey = "theme", ti(y, z), m.attr(y, "title", c), m.attr(y, "aria-label", c), y.setAttribute("aria-pressed", String(z === "dark")), y.disabled = S, M.appendChild(y);
    };
    bt(g).forEach((z) => {
      if (z === "search")
        O();
      else if (z === "zoom")
        re();
      else if (z === "download")
        oe(H.download, "download", () => d("toolbar.download"), () => d("toolbar.downloadTitle"), () => u?.downloadOriginalFile());
      else if (z === "print") {
        if (!H.print)
          return;
        const c = s.createElement("div");
        c.className = "file-viewer-web-print-menu", q(c, "toolbar-group");
        const y = Z(s, d("toolbar.print"), "", () => {
          c.dataset.open = c.dataset.open === "true" ? "false" : "true";
        });
        m.text(y, () => d("toolbar.print")), m.attr(y, "title", () => d("toolbar.printTitle")), y.dataset.viewerToolbarKey = "print", m.attr(y, "aria-label", () => d("toolbar.printTitle")), y.setAttribute("aria-haspopup", "menu"), y.disabled = S;
        const B = s.createElement("div");
        B.className = "file-viewer-web-print-menu-panel", B.setAttribute("role", "menu");
        const $ = () => {
          c.dataset.open = "false";
        }, E = Z(s, d("toolbar.printDirect"), "", async () => {
          $(), await u?.printRenderedHtml();
        });
        m.text(E, () => d("toolbar.printDirect")), m.attr(E, "title", () => d("toolbar.printTitle")), E.dataset.viewerToolbarKey = "print-direct", E.setAttribute("role", "menuitem"), E.disabled = S;
        const F = Z(s, d("toolbar.printMask"), "", async () => {
          $(), await u?.printWithMask();
        });
        m.text(F, () => d("toolbar.printMask")), m.attr(F, "title", () => d("toolbar.printMaskTitle")), F.dataset.viewerToolbarKey = "print-mask", F.setAttribute("role", "menuitem"), F.disabled = S, B.append(E, F), c.append(y, B), c.addEventListener("focusout", (G) => {
          const X = G.relatedTarget;
          (!X || !c.contains(X)) && $();
        }), M.appendChild(c);
      } else z === "exportHtml" ? oe(H.exportHtml, "export-html", () => d("toolbar.exportHtml"), () => d("toolbar.exportHtmlTitle"), () => u?.exportRenderedHtml()) : z === "theme" && fe();
    }), e(r.loading || !r.ready && !r.error);
  };
  let ce = null;
  const Fe = () => {
    var e;
    De((e = b.options) === null || e === void 0 ? void 0 : e.theme) === "system" && (le(), ce?.());
  }, ee = (e) => {
    var a;
    const g = me();
    le(), Ae(), (a = b.onStateChange) === null || a === void 0 || a.call(b, g, e), he.forEach((x) => x(g, e));
  }, Ae = () => {
    var e;
    return ke(k?.pending && (!k.rendering || !r.renderStatus) || ((e = r.renderStatus) === null || e === void 0 ? void 0 : e.state) === "loading" ? k?.phase || "reading" : null, r.error, L ? L.type || ae(be(L)) : "", I, !!(k?.rendering && Y.querySelector(".file-viewer-render-error")), k?.unknownFailure);
  }, Xe = I.subscribe(() => {
    J || (U.setAttribute("lang", I.locale), U.setAttribute("dir", Le[I.locale].direction), Ae());
  }), _e = (e) => {
    var a, g, x;
    if (!(J || k !== pe)) {
      if (e.type === "load-start" || e.type === "load-complete" || e.type === "unload-start" || e.type === "unload-complete") {
        if (e.payload.version < Ee)
          return;
        Ee = e.payload.version;
      }
      r.lastEvent = e, e.type === "load-start" ? (r.renderStatus = null, r.loading = !0, r.ready = !1, r.error = null, r.lifecycle = e.payload, r.search = null, Q = "") : e.type === "load-complete" ? (k && (k.pending = !1), r.loading = ((a = r.renderStatus) === null || a === void 0 ? void 0 : a.state) === "loading", r.ready = !r.renderStatus || r.renderStatus.state === "ready", r.lifecycle = e.payload) : e.type === "unload-start" ? (r.loading = !0, r.ready = !1, r.lifecycle = e.payload) : e.type === "unload-complete" ? (r.renderStatus = null, r.loading = !!k?.pending, r.ready = !1, r.lifecycle = e.payload) : e.type === "render-status" && e.payload.scope === "document" ? (r.renderStatus = e.payload, r.loading = e.payload.state === "loading", r.ready = e.payload.state === "ready", r.error = e.payload.state === "error" ? (g = e.payload.error) !== null && g !== void 0 ? g : Ie(I.options) : null) : e.type === "operation-availability-change" ? r.availability = e.payload : e.type === "search-change" ? (r.search = e.payload, Q = e.payload.query) : e.type === "location-change" ? r.location = e.payload : e.type === "zoom-change" ? r.zoom = e.payload : e.type === "view-state-change" && (r.viewState = e.payload.state), (x = b.onEvent) === null || x === void 0 || x.call(b, e), ee(e);
    }
  }, w = ut(Y, {
    registry: o.registry,
    i18n: I,
    options: b.options,
    onEvent: _e
  });
  (T = j?.addEventListener) === null || T === void 0 || T.call(j, "change", Fe), le();
  const ye = () => {
    var e;
    const a = k;
    k = null, (e = a?.abort) === null || e === void 0 || e.abort();
  }, te = async (e) => {
    var a, g, x, W, K, P, H, ie, ne;
    ye(), L = e;
    const S = {
      abort: typeof AbortController < "u" ? new AbortController() : null,
      phase: "reading",
      pending: !0,
      rendering: !1
    };
    k = S;
    const d = () => {
      var O;
      return !J && k === S && !(!((O = S.abort) === null || O === void 0) && O.signal.aborted);
    };
    try {
      if (r.loading = !0, r.renderStatus = null, r.error = null, ee(), await ((a = w.prepare) === null || a === void 0 ? void 0 : a.call(w)), !d())
        return null;
      const O = e.type || ae(be(e)), re = w.getRenderer(O), oe = await Yt(e, {
        acceptsPdfUrl: re?.sourceAccess === "stream-preferred" && !!re.load,
        fetchFile: o.fetchFile,
        signal: (g = S.abort) === null || g === void 0 ? void 0 : g.signal,
        streaming: (W = (x = b.options) === null || x === void 0 ? void 0 : x.pdf) === null || W === void 0 ? void 0 : W.streaming,
        pageHref: (P = (K = s.defaultView) === null || K === void 0 ? void 0 : K.location) === null || P === void 0 ? void 0 : P.href,
        onPhase(fe) {
          d() && (S.phase = fe, ke(fe, null, O, I));
        }
      });
      return d() ? ((oe.buffer || oe.file) && (S.phase = "reading"), S.rendering = !0, pe = S, ee(), await w.load(oe, { signal: (H = S.abort) === null || H === void 0 ? void 0 : H.signal })) : null;
    } catch (O) {
      if (!d())
        return null;
      throw r.loading = !1, r.ready = !1, S.unknownFailure = O == null, r.error = O ?? Ie(I.options), S.pending = !1, ee(), (ie = o.onError) === null || ie === void 0 || ie.call(o, O, e), O;
    } finally {
      d() && S.pending && (S.pending = !1, r.loading = ((ne = r.renderStatus) === null || ne === void 0 ? void 0 : ne.state) === "loading", ee());
    }
  };
  return ce = async () => {
    if (!L)
      return;
    const e = w.getViewState();
    await te(L).catch(() => null) && e && await w.applyViewState(e, {
      action: "restore",
      source: "api"
    });
  }, L && te(L).catch(() => {
  }), u = {
    container: t,
    async load(e) {
      var a;
      J || (b = { ...e, options: (a = e.options) !== null && a !== void 0 ? a : b.options }, I.update(b.options), w.updateOptions(Te()), le(), xe(b) && await te(Se(b)));
    },
    async update(e = {}) {
      if (J)
        return;
      const a = e.options === void 0 ? b.options : {
        ...b.options,
        ...e.options,
        locale: e.options.locale,
        messages: e.options.messages,
        i18n: e.options.i18n
      }, g = !We(b.options, a), x = qt(b.options, a);
      b = {
        ...b,
        ...e,
        options: a
      };
      const W = xe(b) ? Se(b) : null, K = Wt(L, W), P = K && x ? w.getViewState() : null;
      e.options !== void 0 && I.update(b.options), w.updateOptions(Te()), g && le(), !(K && !x) && (W ? await te(W) && P && await w.applyViewState(P, {
        action: "restore",
        source: "api"
      }) : (ye(), pe = null, L = null, r.loading = !1, r.ready = !1, r.error = null, r.renderStatus = null, ee(), await w.load({ filename: He })));
    },
    async reload() {
      J || L && await te(L);
    },
    destroy() {
      var e;
      J || (J = !0, Xe(), m.destroy(), I.destroy(), Je(), ye(), (e = j?.removeEventListener) === null || e === void 0 || e.call(j, "change", Fe), w.destroy("component-unmount"), qe.remove(), C.replaceChildren(), _?.remove());
    },
    getApi() {
      return w;
    },
    downloadOriginalFile() {
      return D(w, (e) => e.download(), void 0);
    },
    printRenderedHtml(e) {
      return D(w, (a) => a.print(e), void 0);
    },
    printWithMask(e) {
      return D(w, (a) => a.printWithMask(e), void 0);
    },
    exportRenderedHtml() {
      return D(w, (e) => e.exportHtml({ download: !0 }).then(() => {
      }), void 0);
    },
    zoomIn() {
      return D(w, (e) => e.zoomIn(), null);
    },
    zoomOut() {
      return D(w, (e) => e.zoomOut(), null);
    },
    resetZoom() {
      return D(w, (e) => e.resetZoom(), null);
    },
    fitToView(e) {
      return D(w, (a) => a.fitToView(e), null);
    },
    getViewState() {
      return w.getViewState();
    },
    applyViewState(e, a) {
      return D(w, (g) => g.applyViewState(e, a), null);
    },
    searchDocument(e) {
      return D(w, (a) => a.search(e), null);
    },
    clearDocumentSearch() {
      return D(w, (e) => e.clearSearch(), null);
    },
    nextSearchResult() {
      return D(w, (e) => e.nextSearchResult(), null);
    },
    previousSearchResult() {
      return D(w, (e) => e.previousSearchResult(), null);
    },
    collectDocumentAnchors() {
      return D(w, (e) => e.collectDocumentAnchors(), []);
    },
    scrollToAnchor(e) {
      return D(w, (a) => a.scrollToDocumentAnchor(e), !1);
    },
    scrollToLine(e) {
      return D(w, (a) => a.scrollToLine(e), !1);
    },
    getDocumentTextChunks() {
      return w.getDocumentTextChunks();
    },
    getOperationAvailability() {
      return ge();
    },
    getZoomState() {
      return w.getZoomState();
    },
    getSearchState() {
      return w.getSearchState();
    },
    getState() {
      return me();
    },
    subscribe(e) {
      return he.add(e), e(me()), () => {
        he.delete(e);
      };
    }
  }, u;
}, ri = (t, i = {}, o = {}) => ii(t, i, {
  registry: kt,
  ...o
}), oi = [
  "cxx",
  "hh",
  "hxx",
  "c++",
  "h++",
  "mts",
  "cts",
  "kts",
  "scss",
  "less",
  "lua",
  "r",
  "pl",
  "pm",
  "zsh",
  "mm",
  "objc",
  "vb",
  "graphql",
  "gql",
  "xhtml",
  "rss",
  "atom",
  "xsd",
  "xsl",
  "plist",
  "xjb",
  "wsf",
  "jsp",
  "gemspec",
  "podspec",
  "thor",
  "irb",
  "mk",
  "mak",
  "conf",
  "cfg",
  "properties",
  "env",
  "editorconfig",
  "gitignore",
  "gitattributes",
  "srt",
  "vtt",
  "ass",
  "ssa",
  "ps1",
  "psm1",
  "bat",
  "cmd",
  "dart",
  "svelte",
  "rst",
  "adoc"
], ai = ["mkd", "mkdown", "mdown"], li = {
  conf: "ini",
  cfg: "ini",
  properties: "ini",
  env: "ini",
  editorconfig: "ini",
  gitignore: "txt",
  gitattributes: "txt",
  srt: "txt",
  vtt: "txt",
  ass: "txt",
  ssa: "txt",
  ps1: "txt",
  psm1: "txt",
  bat: "txt",
  cmd: "txt",
  dart: "txt",
  svelte: "txt",
  rst: "txt",
  adoc: "txt"
}, ni = Ze.find((t) => t.id === "code"), je = Ze.find((t) => t.id === "markdown"), si = [
  { ...ni, id: "ftpshare-code", extensions: oi },
  { ...je, id: "ftpshare-markdown", extensions: ai },
  // Use a private routing type: the core reserves .mmd/.mermaid for its optional
  // drawing renderer even when that renderer's runtime is not installed.
  { ...je, id: "ftpshare-mermaid", label: "Mermaid", extensions: ["ftpshare-mermaid"] }
], di = {
  id: "ftpshare-lightweight-formats",
  definitions: si,
  handlers: [
    { rendererId: "ftpshare-code", handler: (t, i, o, l) => Lt(t, i, li[o] || o, l) },
    { rendererId: "ftpshare-markdown", handler: (t, i, o, l) => Ke(t, i, "md", l) },
    { rendererId: "ftpshare-mermaid", handler: (t, i, o, l) => {
      const p = new TextDecoder().decode(t);
      let v = 3;
      for (const s of p.matchAll(/`+/g)) v = Math.max(v, s[0].length + 1);
      const h = "`".repeat(v), T = new TextEncoder().encode(h + `mermaid
` + p + `
` + h);
      return Ke(T.buffer, i, "md", l);
    } }
  ]
};
function yi(t, i, o) {
  const l = i.options || {}, p = l.renderers ? [l.renderers].flat() : [];
  return ri(t, { ...i, options: { ...l, renderers: [...p, di] } }, o);
}
export {
  yi as mountViewer
};
