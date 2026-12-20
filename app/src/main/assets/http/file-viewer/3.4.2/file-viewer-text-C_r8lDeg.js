import { p as h, s as g, D as p, r as F } from "./file-viewer-word-D95NKsky.js";
const _ = /* @__PURE__ */ Symbol.for("@file-viewer/renderer-text/xml-profiles"), b = globalThis;
function D() {
  var e;
  return (e = b[_]) === null || e === void 0 ? void 0 : e.values().next().value;
}
let u = null, R = null, A = null;
const I = (e) => {
  u = e;
}, x = () => u, y = () => R, C = () => A, E = (e) => {
  var i, r;
  const o = (r = (i = e.trim().replace(/[\u0000-\u0020\u007f-\u009f]/g, "").match(/^([a-z][a-z0-9+.-]*):/i)) === null || i === void 0 ? void 0 : i[1]) === null || r === void 0 ? void 0 : r.toLowerCase();
  return !o || ["http", "https", "mailto", "tel"].includes(o);
}, M = (e, i, r = {}) => {
  const t = () => {
    const l = e.createDocumentFragment();
    return l.append(e.createTextNode(i)), l;
  }, o = e.defaultView;
  if (!o)
    return t();
  const d = h(o);
  if (!d.isSupported)
    return t();
  const n = d.sanitize(i, {
    RETURN_DOM_FRAGMENT: !0,
    USE_PROFILES: r.allowSvg ? { html: !0, svg: !0, svgFilters: !0 } : { html: !0 },
    ADD_ATTR: ["target"],
    FORBID_TAGS: ["base", "embed", "form", "iframe", "object", "script", "style", "template"],
    FORBID_ATTR: ["action", "formaction", "srcdoc", "style"]
  });
  return n ? (n.querySelectorAll("*").forEach((l) => {
    for (const a of Array.from(l.attributes))
      /^on/i.test(a.name) && l.removeAttribute(a.name);
  }), n.querySelectorAll("a[href]").forEach((l) => {
    const a = l.getAttribute("href") || "";
    E(a) || l.removeAttribute("href"), (l.getAttribute("target") || "").toLowerCase() === "_blank" && (l.rel = "noopener noreferrer");
  }), r.allowSvg && g(n), n) : t();
}, m = ["code", "markdown"], f = p.filter((e) => m.includes(e.id));
if (f.length !== m.length)
  throw new Error("@file-viewer/renderer-text could not locate the shared code/markdown format definitions.");
const L = f, T = async (e, i, r, t) => {
  var o, d, n, l, a;
  if (r?.trim().toLowerCase() === "lrc") {
    const { default: s } = await import("./lrc-j6nlBTDf.js");
    return s(e, i, r, t);
  }
  if (/^(?:html|htm)$/i.test(r || "")) {
    const { default: s } = await import("./html-Mh7BJVyn.js");
    return s(e, i, r, t);
  }
  if (r?.trim().toLowerCase() === "xml" && (!((o = t?.options) === null || o === void 0) && o.xml)) {
    const s = D();
    if (s) {
      const { default: w } = await s();
      return w(e, i, t);
    }
    const c = "Enable @file-viewer/renderer-text/xml-profiles and deploy its self-hosted runtime assets.";
    try {
      (n = (d = t.options.xml).onDiagnostic) === null || n === void 0 || n.call(d, { code: "capability-unavailable", message: c });
    } catch {
    }
    try {
      (a = (l = t.options).onDiagnostic) === null || a === void 0 || a.call(l, { code: "xml-profile-capability-unavailable", level: "warning", message: c });
    } catch {
    }
  }
  const { default: v } = await import("./code-qRh3Z2op.js").then((s) => s.a);
  return v(e, i, r, t);
}, S = (e, i, r, t) => F(e, i, r || "", t, () => T(e, i, r, t)), V = (e, i, r, t) => import("./largeText-BkbwCvAo.js").then((o) => o.l).then(async ({ default: o, shouldVirtualizeMarkdownBuffer: d }) => {
  if (d(e, t))
    return o(e, i, r || "md", t);
  const { default: n } = await import("./markdown-DPuhqsWn.js");
  return n(e, i, t);
}), N = {
  id: "file-viewer-renderer-text",
  label: "Flyfish File Viewer text renderer",
  definitions: L,
  handlers: [
    {
      rendererId: "code",
      handler: S
    },
    {
      rendererId: "markdown",
      handler: V
    }
  ]
};
export {
  C as a,
  x as b,
  S as c,
  V as d,
  y as g,
  I as r,
  M as s,
  N as t
};
