import { J as k } from "./index-DzjIbObQ.js";
import { c as E, F as C, G as T, H as F } from "./file-viewer-word-D95NKsky.js";
var A = `
.odf-viewer{min-height:100%;padding:28px;overflow:auto;background:var(--file-viewer-render-surface-background,#dfe5eb);box-sizing:border-box}
.odf-shell{width:min(100%,980px);margin:0 auto}
.odf-page{min-height:360px;margin:0 auto 18px;padding:42px 48px;border-radius:4px;background:#fff;box-shadow:0 16px 38px rgba(15,23,42,.12);color:#1f2937;box-sizing:border-box}
.odf-page p{margin:0 0 12px;font-size:15px;line-height:1.85;white-space:pre-wrap}
.flyfish-rtf-viewer{min-height:100%;padding:28px;overflow:auto;background:var(--file-viewer-render-surface-background,#dfe5eb);color:#1f2937;box-sizing:border-box}
.flyfish-rtf-paper{width:min(100%,900px);min-height:980px;margin:0 auto;padding:54px 62px;background:#fff;box-shadow:0 16px 38px rgba(15,23,42,.12);line-height:1.75;box-sizing:border-box}.flyfish-rtf-paper p{margin:0 0 12px}
[data-viewer-theme='dark'] .odf-viewer,[data-viewer-theme='dark'] .flyfish-rtf-viewer{color-scheme:dark;background:var(--file-viewer-render-surface-background,#0d1117);color:#e6edf3}
[data-viewer-theme='dark'] .odf-page,[data-viewer-theme='dark'] .flyfish-rtf-paper{border:1px solid rgba(139,148,158,.24);background:#161b22;color:#e6edf3;box-shadow:0 18px 44px rgba(0,0,0,.34)}
@media (prefers-color-scheme:dark){[data-viewer-theme='system'] .odf-viewer,[data-viewer-theme='system'] .flyfish-rtf-viewer{color-scheme:dark;background:var(--file-viewer-render-surface-background,#0d1117);color:#e6edf3}[data-viewer-theme='system'] .odf-page,[data-viewer-theme='system'] .flyfish-rtf-paper{border:1px solid rgba(139,148,158,.24);background:#161b22;color:#e6edf3;box-shadow:0 18px 44px rgba(0,0,0,.34)}}
@media (max-width:720px){.odf-viewer,.flyfish-rtf-viewer{padding:14px}.odf-page{padding:28px 24px}.flyfish-rtf-paper{padding:36px 28px}}
`, g = (i = document) => {
  const e = i.createElement("style");
  return e.textContent = A, e;
}, N = (i, e, r, a) => {
  const o = document.createElement(e);
  return o.textContent = r, i.appendChild(o), o;
}, x = (i) => (i.textContent || "").replace(/\s+/g, " ").trim(), R = async (i, e) => {
  var r;
  const a = await ((r = i.file("content.xml")) === null || r === void 0 ? void 0 : r.async("text"));
  if (!a)
    throw e.error("word.error.missingOdfContent");
  const o = new DOMParser().parseFromString(a, "application/xml");
  if (o.querySelector("parsererror"))
    throw e.error("word.error.odfXmlParseFailed");
  return [{ blocks: [...Array.from(o.getElementsByTagName("text:h")).map(x), ...Array.from(o.getElementsByTagName("text:p")).map(x)].filter(Boolean) }];
}, z = (i) => {
  const e = document.createElement("div");
  e.className = "odf-viewer";
  const r = document.createElement("section");
  return r.className = "odf-shell", i.forEach((a) => {
    const o = document.createElement("article");
    o.className = "odf-page", a.blocks.forEach((n) => N(o, "p", n)), r.appendChild(o);
  }), e.appendChild(r), e;
}, P = async () => {
  const i = F();
  if (!i)
    throw new Error("RTF support is opt-in. Run `npx file-viewer-cli add rtf --write`, then `npx file-viewer-cli install --yes`.");
  const e = await i();
  return e.RTFJS || e.default || e;
}, D = async (i, e, r) => {
  var a, o, n, d, s, c, t, p;
  const u = await P(), f = e.ownerDocument || document, h = (n = (o = (a = r?.options) === null || a === void 0 ? void 0 : a.docx) === null || o === void 0 ? void 0 : o.externalLinkPolicy) !== null && n !== void 0 ? n : "block", w = (c = (s = (d = r?.options) === null || d === void 0 ? void 0 : d.docx) === null || s === void 0 ? void 0 : s.externalResourcePolicy) !== null && c !== void 0 ? c : "block";
  (t = u.loggingEnabled) === null || t === void 0 || t.call(u, !1);
  const b = await new u.Document(i, { onHyperlink: (l, y) => C(f, l, y, h) }).render(), m = f.createElement("div");
  m.className = "flyfish-rtf-viewer";
  const v = f.createElement("article");
  return v.className = "flyfish-rtf-paper", b.forEach((l) => v.append(T(f, l, { externalLinkPolicy: h, externalResourcePolicy: w }))), m.appendChild(v), e.replaceChildren(g(f), m), (p = r?.registerThumbnailAdapter) === null || p === void 0 || p.call(r, { getTarget: () => v }), { $el: e, unmount() {
    var l;
    (l = r?.registerThumbnailAdapter) === null || l === void 0 || l.call(r, null), e.replaceChildren();
  } };
};
async function B(i, e, r, a) {
  var o;
  const n = E(a?.i18n || a?.options), d = (r || "odt").toLowerCase();
  if (d === "rtf")
    return D(i, e, a);
  const s = await k.loadAsync(i);
  if (d === "odp") {
    const { renderOdp: t } = await import("./odp-BnxWpFi7.js"), p = await t(s, e, a);
    return e.prepend(g(e.ownerDocument)), p;
  }
  const c = await R(s, n);
  return e.replaceChildren(g(), z(c)), (o = a?.registerThumbnailAdapter) === null || o === void 0 || o.call(a, { getTarget: () => e.querySelector(".odf-page") || e }), { $el: e, unmount() {
    var t;
    (t = a?.registerThumbnailAdapter) === null || t === void 0 || t.call(a, null), e.replaceChildren();
  } };
}
export {
  B as default
};
