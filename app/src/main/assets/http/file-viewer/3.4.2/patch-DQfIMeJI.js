import { e as F, c as M, K as S, a as E, u as Z, b as P } from "./file-viewer-word-D95NKsky.js";
import { l as V } from "./textTools-3j1JyQ_b.js";
import { s as R } from "./file-viewer-text-C_r8lDeg.js";
import { c as L } from "./code-qRh3Z2op.js";
const _ = `
.patch-viewer{min-height:100%;--patch-bg:#f6f8fa;--patch-surface:#fff;--patch-border:rgba(31,35,40,.12);--patch-text:#24292f;--patch-muted:#57606a;--patch-add:#dafbe1;--patch-del:#ffebe9;--patch-info:#ddf4ff;--patch-font-size:13px;background:var(--patch-bg);color:var(--patch-text);box-sizing:border-box}
.patch-toolbar{position:sticky;top:0;z-index:2;display:flex;height:46px;align-items:center;justify-content:space-between;gap:12px;padding:0 16px;border-bottom:1px solid var(--patch-border);background:rgba(255,255,255,.92);backdrop-filter:blur(12px);box-sizing:border-box}
.patch-toolbar span,.patch-toolbar strong{color:var(--patch-muted);font-size:12px;font-weight:800;letter-spacing:0}
.patch-body{padding:16px;overflow:auto;font-size:var(--patch-font-size)}
.patch-body .d2h-wrapper{min-width:860px}
.patch-body .d2h-file-wrapper{margin:0 0 16px;overflow:hidden;border:1px solid var(--patch-border);border-radius:8px;background:var(--patch-surface)}
.patch-body .d2h-file-header{display:flex;align-items:center;gap:8px;padding:10px 12px;border-bottom:1px solid var(--patch-border);background:#f8fafc;color:var(--patch-muted);font-weight:800}
.patch-body .d2h-file-name-wrapper{display:flex;min-width:0;align-items:center;gap:8px}
.patch-body .d2h-file-name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.patch-body .d2h-files-diff{display:flex}
.patch-body .d2h-file-side-diff{flex:1 1 0;min-width:0;overflow-x:auto}
.patch-body .d2h-diff-table{width:100%;border-collapse:collapse;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,'Liberation Mono',monospace;font-size:1em;line-height:1.58}
.patch-body .d2h-diff-table td{padding:0;vertical-align:top}
.patch-body td.d2h-code-side-linenumber,.patch-body td.d2h-code-linenumber{box-sizing:border-box;width:4.5em;min-width:4.5em;padding:0 8px;border-right:1px solid var(--patch-border);color:var(--patch-muted);text-align:right;white-space:nowrap;user-select:none}
/* Ignore template whitespace; only source spans preserve indentation. Long lines scroll without changing matched row heights. */
.patch-body .d2h-code-side-line,.patch-body .d2h-code-line{display:flex;min-height:1.58em;padding:0 10px;white-space:nowrap;word-break:normal;overflow-wrap:normal}
.patch-body .d2h-code-line-prefix{flex:0 0 1ch;white-space:pre;user-select:none}
.patch-body .d2h-code-line-ctn{display:block;flex:0 0 auto;white-space:pre}
.patch-body .d2h-emptyplaceholder{background:var(--patch-bg)}
.patch-body .d2h-ins{background:var(--patch-add)}
.patch-body .d2h-del{background:var(--patch-del)}
.patch-body .d2h-info{background:var(--patch-info);color:var(--patch-muted)}
.patch-body .d2h-file-list-wrapper{margin:0 0 16px;border:1px solid var(--patch-border);border-radius:8px;background:var(--patch-surface)}
.patch-body .d2h-file-list-header{padding:10px 12px;border-bottom:1px solid var(--patch-border);color:var(--patch-muted);font-weight:800}
.patch-body .d2h-file-list{margin:0;padding:8px 12px;list-style:none}
.patch-body .d2h-file-list-line{display:flex;gap:8px;padding:4px 0;color:var(--patch-text);font-size:.95em}
.patch-fallback{margin:0;padding:18px 20px;overflow:auto;border-radius:8px;background:#0d1117;color:#e6edf3;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,'Liberation Mono',monospace;font-size:var(--patch-font-size);line-height:1.7;white-space:pre}
[data-viewer-theme='dark'] .patch-viewer{--patch-bg:#0d1117;--patch-surface:#161b22;--patch-border:rgba(139,148,158,.24);--patch-text:#e6edf3;--patch-muted:#8b949e;--patch-add:rgba(46,160,67,.26);--patch-del:rgba(248,81,73,.24);--patch-info:rgba(56,139,253,.18)}
[data-viewer-theme='dark'] .patch-toolbar{background:rgba(13,17,23,.92)}
[data-viewer-theme='dark'] .patch-body .d2h-file-header{background:#161b22}
@media (prefers-color-scheme:dark){[data-viewer-theme='system'] .patch-viewer{--patch-bg:#0d1117;--patch-surface:#161b22;--patch-border:rgba(139,148,158,.24);--patch-text:#e6edf3;--patch-muted:#8b949e;--patch-add:rgba(46,160,67,.26);--patch-del:rgba(248,81,73,.24);--patch-info:rgba(56,139,253,.18)}[data-viewer-theme='system'] .patch-toolbar{background:rgba(13,17,23,.92)}[data-viewer-theme='system'] .patch-body .d2h-file-header{background:#161b22}}
`, p = (d, t, l, e) => {
  const i = d.createElement(t);
  return l && (i.className = l), typeof e == "string" && (i.textContent = e), i;
}, I = (d) => {
  const t = d.createElement("style");
  return t.textContent = _, t;
}, N = (d) => Math.min(2.4, Math.max(0.6, Number(d.toFixed(2))));
async function D(d, t, l = "patch", e) {
  var i, s, b, f, m;
  const o = t.ownerDocument || document, g = F(d, (s = (i = e?.options) === null || i === void 0 ? void 0 : i.text) === null || s === void 0 ? void 0 : s.encoding, (f = (b = e?.options) === null || b === void 0 ? void 0 : b.text) === null || f === void 0 ? void 0 : f.fallbackEncoding).text, y = await V().catch(() => null);
  if (!((m = e?.signal) === null || m === void 0) && m.aborted)
    throw e.signal.reason || new DOMException("Patch rendering aborted.", "AbortError");
  const w = M(e?.i18n || e?.options), u = S(e?.i18n), v = p(o, "strong");
  let a = 1;
  const x = P(), r = p(o, "div", "patch-viewer");
  r.dataset.viewerZoomProvider = "patch";
  const k = p(o, "div", "patch-toolbar");
  k.append(p(o, "span", void 0, l.toUpperCase()), v);
  const n = p(o, "div", "patch-body");
  if (y)
    try {
      const c = y(g, {
        drawFileList: !0,
        matching: "lines",
        outputFormat: "side-by-side",
        renderNothingWhenEmpty: !1
      });
      n.append(R(o, c, { allowSvg: !0 }));
    } catch {
      n.replaceChildren();
    }
  const z = n.getElementsByClassName("d2h-file-wrapper").length;
  if (z)
    u.text(v, () => w("text.patch.summary", { count: z }));
  else {
    (!n.hasChildNodes() || n.querySelector(".d2h-wrapper")) && n.replaceChildren(p(o, "pre", "patch-fallback", g));
    const c = L(g);
    u.text(v, () => w("text.code.lineCount", { count: c }));
  }
  r.append(k, n), r.style.setProperty("--patch-font-size", `${13 * a}px`), t.replaceChildren(I(o), r);
  const C = () => ({
    scale: a,
    label: `${Math.round(a * 100)}%`,
    canZoomIn: a < 2.4,
    canZoomOut: a > 0.6,
    canReset: a !== 1,
    minScale: 0.6,
    maxScale: 2.4
  }), h = (c) => (a = N(c), r.style.setProperty("--patch-font-size", `${13 * a}px`), x.emit(), C());
  return E(r, {
    zoomIn: () => h(a + 0.1),
    zoomOut: () => h(a - 0.1),
    resetZoom: () => h(1),
    setZoom: h,
    getState: C,
    subscribe: x.subscribe
  }), {
    $el: r,
    unmount() {
      u.destroy(), Z(r), t.replaceChildren();
    }
  };
}
export {
  D as default
};
