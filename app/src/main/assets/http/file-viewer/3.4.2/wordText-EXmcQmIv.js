import { e as D, f as $, g as P } from "./file-viewer-word-D95NKsky.js";
import { mountWordDocument as g } from "./wordDoc-De57exFc.js";
var R = 0;
function F(C, p, E, e) {
  var s, l, c, i, a, d, u;
  const f = D(C).text, t = p.ownerDocument, x = `word-text-${++R}`, r = t.createElement("div");
  r.dataset.wordText = x;
  let v = "";
  if (E === "text") {
    const o = t.createElement("pre");
    o.style.cssText = "white-space:pre-wrap;overflow-wrap:anywhere;font:inherit", o.textContent = f, r.append(o);
  } else {
    const o = t.defaultView;
    if (!o) throw new Error("The Word HTML target must belong to a browser document");
    const y = { externalLinkPolicy: (c = (l = (s = e?.options) === null || s === void 0 ? void 0 : s.docx) === null || l === void 0 ? void 0 : l.externalLinkPolicy) !== null && c !== void 0 ? c : "block", externalResourcePolicy: (d = (a = (i = e?.options) === null || i === void 0 ? void 0 : i.docx) === null || a === void 0 ? void 0 : a.externalResourcePolicy) !== null && d !== void 0 ? d : "block" };
    r.innerHTML = $(t, f, y);
    const b = new o.DOMParser().parseFromString(f, "text/html"), m = o.CSSStyleSheet;
    if (m && typeof m.prototype.replaceSync == "function") {
      const w = new m(), T = t.createElement("span");
      for (const k of Array.from(b.querySelectorAll("style")))
        try {
          w.replaceSync(k.textContent || "");
          for (const h of Array.from(w.cssRules)) {
            if (h.type !== 1) continue;
            const S = h, L = S.selectorText.split(",").map((n) => n.trim());
            if (!L.every((n) => /^[\w\s.#>+~*-]+$/.test(n))) continue;
            T.style.cssText = S.style.cssText;
            const M = t.createElement("template");
            M.innerHTML = $(t, T.outerHTML, y);
            const H = (u = M.content.firstElementChild) === null || u === void 0 ? void 0 : u.style.cssText;
            H && (v += L.map((n) => `[data-word-text="${x}"] ${n}`).join(",") + `{${H}}
`);
          }
        } catch {
        }
    }
  }
  return g({ html: r.outerHTML, css: `${P()}
${v}` }, p, e);
}
export {
  F as renderWordText
};
