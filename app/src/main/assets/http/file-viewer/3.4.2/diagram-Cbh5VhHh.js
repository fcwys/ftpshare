import { c as S, a1 as x, s as y, p as E } from "./file-viewer-word-D95NKsky.js";
import { P as M } from "./panzoom.es-tO8-hC_9.js";
var h = /* @__PURE__ */ new WeakMap(), C = (t) => {
  const r = h.get(t);
  if (r) return r;
  const i = t.defaultView;
  if (!i) return null;
  const e = E(i);
  return e.isSupported ? (h.set(t, e), e) : null;
}, v = (t, r, i, e) => {
  const c = C(t);
  if (!c) throw new Error(i);
  const u = c.sanitize(r, { RETURN_DOM_FRAGMENT: !0, USE_PROFILES: { html: e, svg: !0, svgFilters: !0, mathMl: e }, ADD_TAGS: e ? ["foreignObject"] : [], HTML_INTEGRATION_POINTS: e ? { foreignobject: !0 } : {}, FORBID_TAGS: ["script", "iframe", "object", "embed", "form", ...e ? [] : ["foreignObject"]], FORBID_ATTR: ["srcdoc"] });
  if (!u) throw new Error(i);
  y(u);
  const n = u.querySelector("svg");
  if (!n) throw new Error(i);
  return t.importNode(n, !0);
}, N = (t, r, i = "Unable to parse SVG safely.") => v(t, r, i, !1), R = (t, r, i, e) => v(t, r, i, e), A = (t) => t.defaultView || (typeof window < "u" ? window : void 0), T = (t, r) => r === "dark" ? !0 : r === "light" ? !1 : !!A(t)?.matchMedia?.("(prefers-color-scheme: dark)").matches, m = (t, r, i) => {
  const e = t.createElement(r);
  return i && (e.className = i), e;
}, F = (t, r) => {
  const i = r, e = i.endsWith("/") ? i : `${i}/`;
  try {
    return new URL(e, t.baseURI).href;
  } catch {
    return e;
  }
}, O = async (t, r, i, e) => {
  x(r);
  const u = (await import("./engine-Cqwba5Lg.js").then((a) => a.bM)).default, n = `file-viewer-mermaid-${Date.now()}-${Math.random().toString(36).slice(2)}`, o = r.includes("$$");
  u.initialize({ startOnLoad: !1, securityLevel: "strict", htmlLabels: o, theme: T(t, i) ? "dark" : "default" });
  const s = await u.render(n, r);
  return R(t, s.svg, e("drawing.error.svgParseFailed"), o);
}, p = (t, r, i, e, c, u = "500") => {
  const n = t.createElementNS("http://www.w3.org/2000/svg", "tspan");
  n.setAttribute("x", String(e)), n.setAttribute("dy", c), n.setAttribute("font-weight", u), n.textContent = i, r.appendChild(n);
}, b = (t, r, i, e) => {
  const n = t.createElementNS("http://www.w3.org/2000/svg", "svg");
  n.setAttribute("viewBox", "0 0 1100 720"), n.setAttribute("width", String(1100)), n.setAttribute("height", String(720));
  const o = t.createElementNS("http://www.w3.org/2000/svg", "rect");
  o.setAttribute("width", "100%"), o.setAttribute("height", "100%"), o.setAttribute("rx", "28"), o.setAttribute("fill", "#f8fbff"), n.appendChild(o);
  const s = t.createElementNS("http://www.w3.org/2000/svg", "rect");
  s.setAttribute("x", "42"), s.setAttribute("y", "42"), s.setAttribute("width", String(1016)), s.setAttribute("height", String(636)), s.setAttribute("rx", "22"), s.setAttribute("fill", "#ffffff"), s.setAttribute("stroke", "#cbd5e1"), n.appendChild(s);
  const a = t.createElementNS("http://www.w3.org/2000/svg", "text");
  a.setAttribute("x", "74"), a.setAttribute("y", "92"), a.setAttribute("fill", "#0f766e"), a.setAttribute("font-family", "Inter, Arial, sans-serif"), a.setAttribute("font-size", "24"), a.setAttribute("font-weight", "800"), e.bind(a, (f) => {
    f.textContent = e("ui.drawing.ui.plantuml.source.preview.89583d");
  }, "textContent"), n.appendChild(a);
  const w = t.createElementNS("http://www.w3.org/2000/svg", "text");
  w.setAttribute("x", "74"), w.setAttribute("y", "128"), w.setAttribute("fill", "#64748b"), w.setAttribute("font-family", "Inter, Arial, sans-serif"), w.setAttribute("font-size", "15"), e.text(w, "drawing.plantuml.configure"), n.appendChild(w);
  const l = t.createElementNS("http://www.w3.org/2000/svg", "text");
  l.setAttribute("x", "74"), l.setAttribute("y", "172"), l.setAttribute("fill", "#172033"), l.setAttribute("font-family", "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"), l.setAttribute("font-size", "16"), l.setAttribute("xml:space", "preserve");
  const g = r.replace(/\r\n?/g, `
`).split(`
`).slice(0, 26);
  return g.forEach((f, d) => {
    p(t, l, f.slice(0, 110), 74, d === 0 ? "0" : "24", /^\s*@/.test(f) ? "800" : "500");
  }), g.length < r.split(`
`).length && p(t, l, "... truncated for preview ...", 74, "24", "700"), n.appendChild(l), n;
}, V = async (t, r, i, e) => {
  if (!i?.plantumlServerUrl)
    return b(t, r, "Offline mode is active. Configure options.drawing.plantumlServerUrl for server-rendered PlantUML SVG.", e);
  const { encode: c } = await import("./browser-index-B1kyXUIa.js").then((a) => a.b), u = `${F(t, i.plantumlServerUrl)}${c(r)}`, n = A(t), o = new AbortController(), s = n?.setTimeout(() => o.abort(), Math.max(1e3, i?.plantumlTimeoutMs || 8e3));
  try {
    const a = await fetch(u, { signal: o.signal });
    if (!a.ok)
      throw e.error("drawing.error.plantumlRenderFailed", { status: a.status });
    return N(t, await a.text(), e("drawing.error.svgParseFailed"));
  } catch (a) {
    if (a instanceof DOMException && a.name === "AbortError")
      throw a;
    return b(t, r, "Configure options.drawing.plantumlServerUrl for full PlantUML SVG rendering.", e);
  } finally {
    s !== void 0 && n?.clearTimeout(s);
  }
}, L = (t, r, i) => {
  t.classList.add("drawing-svg", "drawing-diagram-svg"), t.setAttribute("role", "img"), i.bind(t, (e) => e.setAttribute("aria-label", i("ui.drawing.ui.diagram.preview.e53a74", { p0: r })), "aria-label"), !t.getAttribute("width") && t.viewBox.baseVal.width && t.setAttribute("width", String(Math.ceil(t.viewBox.baseVal.width))), !t.getAttribute("height") && t.viewBox.baseVal.height && t.setAttribute("height", String(Math.ceil(t.viewBox.baseVal.height)));
}, z = async ({ documentRef: t, text: r, target: i, kind: e, options: c, theme: u, viewerOptions: n }) => {
  const o = S(n), s = m(t, "div", "drawing-diagram-shell"), a = m(t, "div", "drawing-diagram-pan");
  s.appendChild(a), i.replaceChildren(s);
  const w = e === "mermaid" ? await O(t, r, u, o) : await V(t, r, c, o);
  L(w, e, o), a.replaceChildren(w);
  const l = M(a, { minScale: 0.4, maxScale: 4, canvas: !0 }), g = s.parentElement || s, f = (d) => {
    !d.ctrlKey && !d.metaKey || (d.preventDefault(), l.zoomWithWheel(d));
  };
  return g.addEventListener("wheel", f, { passive: !1 }), { setZoom(d) {
    l.zoom(d, { animate: !0 });
  }, reset() {
    l.reset({ animate: !0 });
  }, getScale() {
    return l.getScale();
  }, destroy() {
    g.removeEventListener("wheel", f), l.destroy();
  } };
};
export {
  z as renderDiagram
};
