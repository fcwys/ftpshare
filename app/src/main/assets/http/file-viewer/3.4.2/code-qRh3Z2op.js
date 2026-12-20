import { c as re, e as H, K as ne, a as se, u as oe, b as ae } from "./file-viewer-word-D95NKsky.js";
import { r as le, e as F, l as ie, a as pe } from "./syntaxHighlight-CJ5r_Gen.js";
import { s as de, r as ue, c as ce } from "./largeText-BkbwCvAo.js";
function me(e) {
  let r = 1;
  for (let n = 0; n < e.length; n++) {
    const t = e.charCodeAt(n);
    t === 10 ? r++ : t === 13 && (r++, e.charCodeAt(n + 1) === 10 && n++);
  }
  return r;
}
var ge = (e) => /<!\s*(?:DOCTYPE|ENTITY)\b/i.test(e), he = 512 * 1024, fe = /<(?:script|style)(?:\s|>)/i, be = /<script(?:\s|>)/i, ve = /<style(?:\s|>)/i, U = (e) => {
  if (!fe.test(e)) return ["html"];
  let r = ["html"];
  return be.test(e) && r.push("babel", "estree", "typescript"), ve.test(e) && r.push("postcss"), r;
}, G = { cjs: { parser: "babel", plugins: ["babel", "estree"] }, css: { parser: "css", plugins: ["postcss"] }, graphql: { parser: "graphql", plugins: ["graphql"] }, gql: { parser: "graphql", plugins: ["graphql"] }, html: { parser: "html", plugins: ["html"], resolvePlugins: U }, htm: { parser: "html", plugins: ["html"], resolvePlugins: U }, ipynb: { parser: "json", plugins: ["babel", "estree"] }, js: { parser: "babel", plugins: ["babel", "estree"] }, json: { parser: "json", plugins: ["babel", "estree"] }, json5: { parser: "json5", plugins: ["babel", "estree"] }, jsonc: { parser: "jsonc", plugins: ["babel", "estree"] }, jsx: { parser: "babel", plugins: ["babel", "estree"] }, markdown: { parser: "markdown", plugins: ["markdown"] }, md: { parser: "markdown", plugins: ["markdown"] }, mjs: { parser: "babel", plugins: ["babel", "estree"] }, react: { parser: "babel", plugins: ["babel", "estree"] }, ts: { parser: "typescript", plugins: ["typescript", "estree"] }, tsx: { parser: "typescript", plugins: ["typescript", "estree"] }, vue: { parser: "vue", plugins: ["html", "babel", "estree", "typescript", "postcss"] }, xml: { parser: "xml", plugins: ["xml"], options: { xmlWhitespaceSensitivity: "preserve", xmlQuoteAttributes: "preserve", xmlSortAttributesByKey: !1 } }, yaml: { parser: "yaml", plugins: ["yaml"] }, yml: { parser: "yaml", plugins: ["yaml"] } }, ye = "http://www.w3.org/XML/1998/namespace", we = (e) => {
  var r, n;
  if (ge(e)) return "failed";
  if (typeof globalThis.DOMParser != "function") return "whitespace-sensitive";
  let t = new DOMParser().parseFromString(e, "application/xml");
  if (!t.documentElement) return "failed";
  for (let o of Array.from(t.getElementsByTagName("parsererror"))) if (o.namespaceURI === "http://www.mozilla.org/newlayout/xml/parsererror.xml" || o.namespaceURI === "http://www.w3.org/1999/xhtml") return "failed";
  let l = t.createTreeWalker(t, 1);
  for (let o = l.nextNode(); o; o = l.nextNode()) {
    let i = o;
    if (((r = i.getAttributeNS(ye, "space")) == null ? void 0 : r.toLowerCase()) === "preserve") return "whitespace-sensitive";
    if (i.firstElementChild) {
      for (let a = i.firstChild; a; a = a.nextSibling) if ((a.nodeType === 3 || a.nodeType === 4) && (n = a.nodeValue) != null && n.trim()) return "whitespace-sensitive";
    }
  }
}, xe = { babel: () => import("./babel-DBGY6CEN.js").then((e) => e.default), estree: () => import("./estree-CEp3s1x7.js").then((e) => e.default), typescript: () => import("./typescript-CCyN_FRl.js").then((e) => e.default), postcss: () => import("./postcss-CnOj1OGS.js").then((e) => e.default), html: () => import("./html-CuJB6BeM.js").then((e) => e.default), markdown: () => import("./markdown-DJL2D-a2.js").then((e) => e.default), yaml: () => import("./yaml-D7uVdhic.js").then((e) => e.default), graphql: () => import("./graphql-DgBh7_dD.js").then((e) => e.default), xml: () => import("./plugin-P5RbkOoG.js").then((e) => e.default) }, Le = async (e, r) => {
  var n, t;
  let l = import("./standalone-Oa3a94iV.js"), o = (t = (n = e.resolvePlugins) == null ? void 0 : n.call(e, r)) != null ? t : e.plugins, [i, ...a] = await Promise.all([l, ...o.map((p) => xe[p]())]);
  return { format: i.format, plugins: a };
}, Te = (e) => new TextEncoder().encode(e).byteLength, K = (e) => {
  var r;
  let n = (r = e?.prettyPrintMaxBytes) != null ? r : e?.virtualizeAboveBytes;
  return Number.isFinite(n) ? Math.max(0, Math.trunc(Number(n))) : he;
}, X = (e) => {
  let r = e.trim().toLowerCase();
  return Object.prototype.hasOwnProperty.call(G, r) ? G[r] : void 0;
}, Ce = (e) => !!X(e), Pe = async (e, r, n, t, l = Le) => {
  let o = K(n), i = Te(e);
  if (n?.prettyPrint !== !0) return { text: e, formatted: !1, reason: "disabled", sourceByteLength: i, maxBytes: o };
  let a = X(r);
  if (!a) return { text: e, formatted: !1, reason: "unsupported", sourceByteLength: i, maxBytes: o };
  let p = (s) => ({ text: e, formatted: !1, reason: s, parser: a.parser, sourceByteLength: i, maxBytes: o });
  if (i > o) return p("too-large");
  if (t != null && t.aborted) return p("aborted");
  try {
    if (a.parser === "xml") {
      let u = we(e);
      if (u) return p(u);
    }
    let s = await l(a, e);
    if (t != null && t.aborted) return p("aborted");
    let b = await s.format(e, { parser: a.parser, plugins: s.plugins, tabWidth: 2, useTabs: !1, printWidth: 80, endOfLine: "lf", ...a.options });
    return t != null && t.aborted ? p("aborted") : { text: b.replace(/\n$/, ""), formatted: !0, reason: "formatted", parser: a.parser, sourceByteLength: i, maxBytes: o };
  } catch {
    return p("failed");
  }
};
const c = (e, r, n, t) => {
  const l = e.createElement(r);
  return n && (l.className = n), typeof t == "string" && (l.textContent = t), l;
}, Se = (e) => {
  const r = e.createElement("style");
  return r.textContent = ce, r;
}, Ee = (e) => Math.min(2.6, Math.max(0.6, Number(e.toFixed(2)))), je = (e) => Array.from({ length: e }, (r, n) => String(n + 1)).join(`
`), k = (e, r) => {
  const n = c(e, "span", "code-source-line");
  n.dataset.line = String(r);
  const t = c(e, "span", "code-source-line-number", String(r));
  t.setAttribute("aria-hidden", "true");
  const l = c(e, "span", "code-source-line-content");
  return n.append(t, l), { row: n, content: l };
}, Ne = (e, r, n) => {
  const t = e.ownerDocument, l = c(t, "span");
  l.innerHTML = r;
  const o = [k(t, 1)];
  let i = 0;
  const a = [];
  let p = [];
  const s = () => o[i].content, b = () => {
    var d;
    return (d = p[p.length - 1]) !== null && d !== void 0 ? d : s();
  }, u = () => {
    i += 1, o.push(k(t, i + 1));
    let d = s();
    p = a.map((v) => {
      const y = v.cloneNode(!1);
      return d.append(y), d = y, y;
    });
  }, j = (d) => {
    var v;
    if (d.nodeType === 3) {
      const x = ((v = d.textContent) !== null && v !== void 0 ? v : "").split(/\r\n|\r|\n/);
      x.forEach((m, T) => {
        m && b().append(t.createTextNode(m)), T < x.length - 1 && u();
      });
      return;
    }
    if (d.nodeType !== 1)
      return;
    const y = d, L = y.cloneNode(!1);
    b().append(L), a.push(y), p.push(L), Array.from(y.childNodes).forEach(j), a.pop(), p.pop();
  };
  for (Array.from(l.childNodes).forEach(j); o.length < n; )
    o.push(k(t, o.length + 1));
  e.replaceChildren(...o.map((d) => d.row));
}, z = (e, r, n, t, l, o) => {
  if (r.replaceChildren(), l && o) {
    e.className = "code-area code-area--wrapped-line-numbers", e.replaceChildren(r), Ne(r, n, t);
    return;
  }
  if (e.className = l ? "code-area code-area--line-numbers" : "code-area", l) {
    const i = c(e.ownerDocument, "span", "code-line-numbers", je(t));
    i.setAttribute("aria-hidden", "true"), e.replaceChildren(i, r);
  } else
    e.replaceChildren(r);
  r.innerHTML = n;
}, Be = (e, r) => e.byteLength <= r * 2 + 4;
async function Me(e, r, n, t) {
  var l, o;
  const i = re(t?.i18n || t?.options), a = n || "txt", p = a.trim().toLowerCase(), s = (l = t?.options) === null || l === void 0 ? void 0 : l.text;
  let b, u;
  if (s?.prettyPrint === !0 && Ce(p) && Be(e, K(s)) && (b = H(e, s.encoding, s.fallbackEncoding).text, u = await Pe(b, p, s, t?.signal)), !u?.formatted && p !== "bundle" && p !== "bdl" && de(e, t))
    return ue(e, r, a, t);
  if (p === "patch") {
    const { default: h } = await import("./patch-DQfIMeJI.js");
    return h(e, r, a, t);
  }
  if (p === "bundle" || p === "bdl") {
    const { default: h } = await import("./gitBundle-uGDv9jsz.js");
    return h(e, r, a, t);
  }
  const j = b ?? H(e, s?.encoding, s?.fallbackEncoding).text, d = u?.formatted ? u.text : null, v = le(a), y = s?.toolbar !== !1, L = s?.lineNumbers === !0, x = s?.wrapLongLines === !0, m = r.ownerDocument, T = ne(t?.i18n);
  let O = !1, w = 1, N = d !== null, S = 0;
  const Z = ae(), g = c(m, "div", x ? "code-viewer code-viewer--wrap-lines" : "code-viewer");
  g.dataset.viewerZoomProvider = "code", g.dataset.textToolbar = String(y), g.dataset.lineNumbers = String(L), g.dataset.wrapLongLines = String(x), g.dataset.prettyPrint = (o = u?.reason) !== null && o !== void 0 ? o : "disabled";
  const R = c(m, "div", "code-toolbar"), Y = c(m, "span", "", a.toUpperCase()), _ = c(m, "div", "code-toolbar-meta"), A = c(m, "span", "code-format-status"), C = c(m, "button", "code-format-toggle");
  C.type = "button";
  const I = c(m, "strong");
  _.append(A, C, I), R.append(Y, _);
  const E = c(m, "pre", "code-area"), P = c(m, "code", `hljs language-${v}`);
  E.append(P), y && g.append(R), g.append(E), g.style.setProperty("--code-font-size", `${13 * w}px`), r.replaceChildren(Se(m), g);
  const Q = () => N && d !== null ? d : j, J = (h) => {
    const f = N && d !== null;
    g.dataset.textRepresentation = f ? "formatted" : "source", T.text(I, () => i("ui.text.ui.lines.24e137", { p0: h })), A.hidden = !f, T.text(A, () => f ? i("text.code.formattedPreview") : ""), C.hidden = d === null, T.text(C, () => i(f ? "text.code.showOriginal" : "text.code.showFormatted")), C.setAttribute("aria-pressed", String(f));
  }, V = async () => {
    const h = S + 1;
    S = h;
    const f = Q(), M = me(f);
    if (J(M), v === "plaintext") {
      z(E, P, F(f), M, L, x);
      return;
    }
    P.replaceChildren();
    const W = T.text(P, () => i("text.code.loadingHighlight"));
    try {
      const $ = await ie(), ee = await pe($, v);
      if (O || h !== S)
        return;
      W();
      const te = ee ? $.highlight(f, { language: v, ignoreIllegals: !0 }).value : F(f);
      z(E, P, te, M, L, x);
    } catch {
      !O && h === S && (W(), z(E, P, F(f), M, L, x));
    }
  }, q = () => {
    d !== null && (N = !N, V());
  };
  C.addEventListener("click", q), await V();
  const D = () => ({
    scale: w,
    label: `${Math.round(w * 100)}%`,
    canZoomIn: w < 2.6,
    canZoomOut: w > 0.6,
    canReset: w !== 1,
    minScale: 0.6,
    maxScale: 2.6
  }), B = (h) => (w = Ee(h), g.style.setProperty("--code-font-size", `${13 * w}px`), Z.emit(), D());
  return se(g, {
    zoomIn: () => B(w + 0.1),
    zoomOut: () => B(w - 0.1),
    resetZoom: () => B(1),
    setZoom: B,
    getState: D,
    subscribe: Z.subscribe
  }), {
    $el: r,
    unmount() {
      O = !0, T.destroy(), S += 1, C.removeEventListener("click", q), oe(g), r.replaceChildren();
    }
  };
}
const ke = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Me
}, Symbol.toStringTag, { value: "Module" }));
export {
  ke as a,
  me as c,
  Me as r
};
