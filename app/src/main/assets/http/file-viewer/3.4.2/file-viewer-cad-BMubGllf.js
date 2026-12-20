import { D as s } from "./file-viewer-word-D95NKsky.js";
function h(e) {
  return e === "monochrome" ? "monochrome" : "source";
}
function u(e, r = "#000000") {
  return typeof e == "string" && e.trim() ? e.trim() : r;
}
function f(e, r) {
  return {
    background: r === "monochrome" ? "#ffffff" : "#05070d",
    foreground: r === "monochrome" ? u(e.monochromeColor) : "#f8fafc",
    contrastMode: "adaptive",
    minColorContrast: 2.4,
    showPageBounds: !0,
    showUnsupportedMarkers: !0,
    enableSpatialIndex: !0,
    maxVisibleTextLabels: 2400,
    ...e.canvasOptions
  };
}
function m(e) {
  return !!(e && typeof e.setColorMode == "function");
}
function p(e) {
  var r, i, n;
  const o = e;
  return (i = (r = o?.getSourceDocument) === null || r === void 0 ? void 0 : r.call(o)) !== null && i !== void 0 ? i : (n = o?.getDocument) === null || n === void 0 ? void 0 : n.call(o);
}
function D(e, r, i, n) {
  var o, d, a;
  if (!m(e))
    return !1;
  if ((o = e.setColorMode) === null || o === void 0 || o.call(e, r, i), n) {
    const t = f(n, r);
    !((d = e.isNativeRendererActive) === null || d === void 0) && d.call(e) && n.dwfBackground && (t.background = n.dwfBackground), (a = e.setCanvasOptions) === null || a === void 0 || a.call(e, t);
  }
  return !0;
}
const c = s.find((e) => e.id === "cad");
if (!c)
  throw new Error("@file-viewer/renderer-cad could not locate the shared CAD format definition.");
const l = c, v = (e, r, i, n) => import("./cad-Bp_piMQA.js").then(({ default: o }) => o(e, r, i, n)), w = {
  id: "file-viewer-renderer-cad",
  label: "Flyfish File Viewer CAD renderer",
  definitions: [l],
  handlers: [{
    rendererId: l.id,
    handler: v
  }]
};
export {
  D as a,
  p as b,
  w as c,
  f as d,
  h as n,
  u as r,
  m as s
};
