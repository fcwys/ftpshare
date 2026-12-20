import { c as Re, K as Xe, aa as Ye, L as ce } from "./file-viewer-word-D95NKsky.js";
var Ze = (n) => {
  const a = /^cid:/i.test(n.trim());
  let p = n.trim().replace(/^cid:/i, "").replace(/^<|>$/g, "");
  if (a)
    try {
      p = decodeURIComponent(p);
    } catch {
    }
  return p;
}, qe = 48 * 1024 * 1024, He = /* @__PURE__ */ new WeakMap(), Fe = (n) => /^image\/(?:png|jpeg|gif|webp|avif|bmp)$/i.test(n);
function et(n, a, p) {
  if (!Fe(a)) throw new Error("Unsupported inline email image type.");
  const e = `data:${a};base64,`, d = e.length + 4 * Math.ceil(n.byteLength / 3), f = He.get(p) || 0;
  if (d > qe - f) throw new Error("Email inline resource expansion limit exceeded.");
  const w = new Uint8Array(n), c = [];
  for (let k = 0; k < w.length; k += 24576)
    c.push(btoa(String.fromCharCode(...w.subarray(k, k + 24576))));
  const x = e + c.join("");
  return He.set(p, f + d), x;
}
var tt = new Set("a abbr address article aside b bdi bdo big blockquote br caption center cite code col colgroup dd del details div dl dt em figcaption figure font footer h1 h2 h3 h4 h5 h6 header hr i img ins kbd label li main mark ol p pre q rp rt ruby s samp section small span strike strong style sub summary sup table tbody td tfoot th thead time title tr tt u ul var wbr".split(" ")), at = new Set("script iframe frame frameset object embed applet svg math template noscript audio video source track input link meta base".split(" ")), nt = new Set("alt title class id style width height align valign bgcolor color face size border cellpadding cellspacing colspan rowspan dir lang role aria-label scope start type value open name text".split(" ")), ge = /^data:image\/(?:png|jpeg|gif|webp|avif|bmp);base64,[a-z0-9+/=\r\n]+$/i;
function rt(n, a, p = !1, e = document) {
  var d, f;
  if (n.length > 32 * 1024 * 1024) throw new Error("Email HTML exceeds the safety limit.");
  const c = e.createElement("template").content.ownerDocument;
  if (c.defaultView) throw new Error("Email parsing requires an inert template document.");
  const x = c.createElement("html");
  x.innerHTML = n;
  const k = (d = /^\s*(?:<!doctype[^>]*>\s*)?<html\b((?:[^>"']|"[^"]*"|'[^']*')*)>/i.exec(n.slice(0, 16384))) === null || d === void 0 ? void 0 : d[1];
  if (k) {
    const l = c.createElement("div");
    l.innerHTML = `<div${k}></div>`;
    for (const s of ["lang", "dir"]) {
      const o = (f = l.firstElementChild) === null || f === void 0 ? void 0 : f.getAttribute(s);
      o && x.setAttribute(s, o);
    }
  }
  const R = x.querySelector("head") || c.createElement("head"), g = x.querySelector("body") || c.createElement("body"), O = new Set(a.values()), K = (l) => {
    const s = l.trim();
    if (O.has(s) && /^blob:/.test(s) || ge.test(s)) return s;
    const o = Ze(s);
    let u = a.get(o);
    if (!u && !/^cid:/i.test(s))
      try {
        u = a.get(decodeURIComponent(o));
      } catch {
      }
    if (u && (/^blob:/.test(u) || ge.test(u))) return u;
    if (/^cid:/i.test(s)) {
      const h = [...a].filter(([N]) => N.toLowerCase() === o.toLowerCase());
      if (h.length === 1 && (/^blob:/.test(h[0][1]) || ge.test(h[0][1]))) return h[0][1];
    }
  };
  let q = 0;
  const y = (l) => {
    const s = K(l);
    if (s && (q += s.length, q > qe))
      throw new Error("Email inline resource expansion limit exceeded.");
    return s;
  }, $ = (l) => l.replace(/@import\s+(?:url\([^)]*\)|[^;]*);?/gi, "").replace(/url\(\s*(?:"([^"]*)"|'([^']*)'|([^)]*))\s*\)/gi, (s, o, u, h) => {
    var N, L;
    const M = y(String((L = (N = o ?? u) !== null && N !== void 0 ? N : h) !== null && L !== void 0 ? L : ""));
    return M ? `url("${M.replace(/["\\\r\n]/g, "")}")` : "none";
  }), D = (l) => {
    const s = l.localName.toLowerCase();
    for (const o of Array.from(l.attributes)) {
      const u = o.name.toLowerCase();
      if (s === "img" && u === "src") {
        const h = y(o.value);
        h ? l.setAttribute("src", h) : l.removeAttribute(o.name);
      } else if (u === "background") {
        const h = y(o.value);
        h ? l.setAttribute("background", h) : l.removeAttribute(o.name);
      } else s === "a" && u === "href" ? /^#[a-z0-9_:.\-]+$/i.test(o.value) || l.removeAttribute(o.name) : u === "style" ? l.setAttribute("style", $(o.value)) : nt.has(u) || l.removeAttribute(o.name);
    }
  };
  let S = 0;
  const E = (l) => {
    const s = [...l.children];
    for (; s.length; ) {
      const o = s.pop();
      if (++S > 1e5) throw new Error("Email HTML node limit exceeded.");
      const u = o.localName.toLowerCase();
      if (at.has(u)) {
        o.remove();
        continue;
      }
      if (!tt.has(u)) {
        const h = [...o.children];
        o.replaceWith(...Array.from(o.childNodes)), s.push(...h);
        continue;
      }
      D(o), u === "style" && (o.textContent = $(o.textContent || "")), s.push(...o.children);
    }
  };
  E(R), E(g), D(x), D(g), g.getAttribute("bgcolor") && !g.style.backgroundColor && (g.style.backgroundColor = g.getAttribute("bgcolor")), g.getAttribute("text") && !g.style.color && (g.style.color = g.getAttribute("text")), g.getAttribute("background") && !g.style.backgroundImage && (g.style.backgroundImage = `url("${g.getAttribute("background").replace(/["\\\r\n]/g, "")}")`);
  const i = (l, s = !1) => {
    let o = l.length;
    for (let u = 0; u < l.length; u++) {
      const h = l.charCodeAt(u);
      h === 38 ? o += 4 : h === 60 || h === 62 ? o += 3 : s && h === 34 && (o += 5);
    }
    return o;
  }, T = [x];
  let I = 0;
  for (; T.length; ) {
    const l = T.pop();
    if (l.nodeType === 3) I += i(l.nodeValue || "");
    else if (l.nodeType === 1) {
      I += 32;
      for (const s of Array.from(l.attributes)) I += s.name.length + i(s.value, !0) + 8;
    }
    if (I > 64 * 1024 * 1024) throw new Error("Email HTML serialization limit exceeded.");
    T.push(...Array.from(l.childNodes));
  }
  const Z = (l) => l.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), Q = (l) => Array.from(l.attributes).map((s) => ` ${s.name}="${Z(s.value)}"`).join(""), A = p ? "#111827" : "#fff", me = p ? "#e5e7eb" : "#172033";
  return `<!doctype html><html${Q(x)}><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'none'; connect-src 'none'; img-src blob: data:; style-src 'unsafe-inline'; font-src 'none'; media-src 'none'; object-src 'none'; frame-src 'none'; base-uri 'none'; form-action 'none'"><meta name="referrer" content="no-referrer"><style>:root{color-scheme:${p ? "dark" : "light"}}body{margin:0;padding:18px;font-family:Aptos,"Segoe UI",sans-serif;line-height:1.6;overflow-wrap:anywhere;background:${A};color:${me}}img{max-width:100%;height:auto}table{max-width:100%}</style>${R.innerHTML}</head><body${Q(g)}>${g.innerHTML}</body></html>`;
}
var ot = (n) => {
  const a = Re(n);
  return { get bcc() {
    return a("email.msg.bcc");
  }, get sender() {
    return a("email.msg.sender");
  }, get close() {
    return a("email.msg.close");
  }, get "email.msg.rtfUnavailable"() {
    return a("email.msg.rtfUnavailable");
  }, get "email.msg.inlineUnavailable"() {
    return a("email.msg.inlineUnavailable");
  }, get "email.msg.noBody"() {
    return a("email.msg.noBody");
  }, get "email.msg.protected"() {
    return a("email.msg.protected");
  } };
}, it = `
.email-viewer{position:relative;height:100%;min-height:0;display:flex;flex-direction:column;background:#f3f6f8;color:#172033;box-sizing:border-box}
.email-viewer *{box-sizing:border-box}
.email-header{max-height:35%;overflow:auto;flex:0 0 auto;padding:18px 22px;border-bottom:1px solid rgba(23,32,51,.08);background:#fff}
.email-header>span{color:#1f7a58;font-size:12px;font-weight:900}
.email-header h2{margin:4px 0 12px;font-size:22px;line-height:1.25}
.email-meta{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 18px}
.email-meta p{margin:0;color:#526275;font-size:13px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.email-meta strong{margin-right:8px;color:#172033}
.email-body{flex:1;min-height:0;display:grid;grid-template-columns:minmax(240px,300px) minmax(0,1fr)}
.email-sidebar{min-height:0;display:flex;flex-direction:column;gap:14px;padding:14px;border-right:1px solid rgba(23,32,51,.08);background:rgba(255,255,255,.7)}
.body-tabs{display:grid;grid-template-columns:repeat(auto-fit,minmax(52px,1fr));gap:6px;padding:4px;border-radius:12px;background:rgba(23,32,51,.06)}
.body-tabs button,.attachment-item,.attachment-preview-head button{font:inherit;cursor:pointer}
.body-tabs button{height:34px;border:0;border-radius:9px;background:transparent;color:#64748b;font-size:12px;font-weight:800}
.body-tabs button.active{background:#fff;color:#172033}
.body-tabs button:disabled{opacity:.4;cursor:not-allowed}
.attachment-panel{min-height:0;overflow:auto}
.attachment-title{display:flex;justify-content:space-between;color:#172033;font-size:14px;margin-bottom:8px}
.attachment-title span{color:#64748b}
.attachment-empty{margin:8px 0 0;color:#64748b;font-size:12px}
.attachment-item{width:100%;min-height:62px;display:grid;grid-template-columns:42px minmax(0,1fr);gap:10px;align-items:center;margin-bottom:8px;padding:9px;border:1px solid rgba(23,32,51,.08);border-radius:12px;background:#fff;text-align:left}
.attachment-item:hover,.attachment-item.active{border-color:rgba(31,122,88,.28);box-shadow:0 10px 22px rgba(23,32,51,.08)}
.attachment-item span{grid-row:span 2;height:38px;display:inline-flex;align-items:center;justify-content:center;border-radius:10px;background:rgba(31,122,88,.12);color:#1f7a58;font-size:11px;font-weight:900}
.attachment-item strong,.attachment-item em{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.attachment-item em{color:#64748b;font-size:12px;font-style:normal}
.message-panel{min-width:0;min-height:0;display:grid;grid-template-rows:minmax(0,1fr)}
.message-panel.has-attachment-preview{grid-template-rows:minmax(160px,46%) minmax(0,1fr)}
.email-rtf{height:100%;overflow:auto}
.email-notices{max-height:25%;overflow:auto;margin:0;padding:10px 22px;background:#fff7e8;color:#714700;font-size:13px;line-height:1.5}
.email-notices p{margin:4px 0}
.attachment-preview-actions{display:flex;gap:8px;align-items:center}
[data-viewer-theme='dark'] .email-notices{background:#332711;color:#f8daa0}
.email-message-content{min-height:0}
.email-html,.email-text{width:100%;height:100%;border:0;background:#fff}
.email-text{margin:0;overflow:auto;padding:20px;white-space:pre-wrap;word-break:break-word;line-height:1.65}
.attachment-preview{min-height:0;display:flex;flex-direction:column;border-top:1px solid rgba(23,32,51,.08)}
.attachment-preview[hidden]{display:none}
.attachment-preview-head{min-height:48px;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 14px;background:rgba(255,255,255,.78)}
.attachment-preview-head button{height:32px;padding:0 12px;border:0;border-radius:9px;background:#1f7a58;color:#fff;font-weight:800}
.attachment-target{flex:1;min-height:0;overflow:auto}
.email-attachment-render{width:100%;height:100%;min-height:320px}
.email-state{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:14px;background:rgba(243,246,248,.86);z-index:2}
.email-state span{width:34px;height:34px;border-radius:999px;border:3px solid rgba(31,122,88,.16);border-top-color:#1f7a58;animation:email-spin .9s linear infinite}
.email-error{position:absolute;right:18px;bottom:18px;width:min(460px,calc(100% - 36px));padding:14px;border-radius:14px;background:#fff7e8;color:#8a4b00;box-shadow:0 16px 36px rgba(23,32,51,.14);z-index:3}
.email-error p{margin:6px 0 0}
@keyframes email-spin{to{transform:rotate(360deg)}}
[data-viewer-theme='dark'] .email-viewer{background:#172033;color:#e5eef8}
[data-viewer-theme='dark'] .email-header,[data-viewer-theme='dark'] .email-sidebar,[data-viewer-theme='dark'] .attachment-item,[data-viewer-theme='dark'] .email-text,[data-viewer-theme='dark'] .attachment-preview-head{border-color:rgba(139,148,158,.2);background:#111827;color:#e5eef8}
[data-viewer-theme='dark'] .email-meta p,[data-viewer-theme='dark'] .attachment-item em,[data-viewer-theme='dark'] .attachment-title span,[data-viewer-theme='dark'] .attachment-empty{color:#94a3b8}
[data-viewer-theme='dark'] .email-meta strong,[data-viewer-theme='dark'] .attachment-title,[data-viewer-theme='dark'] .attachment-item strong{color:#f8fafc}
[data-viewer-theme='dark'] .body-tabs{background:rgba(139,148,158,.12)}[data-viewer-theme='dark'] .body-tabs button{color:#94a3b8}[data-viewer-theme='dark'] .body-tabs button.active{background:#1f2937;color:#f8fafc}
[data-viewer-theme='dark'] .email-html{background:#111827;color-scheme:dark}
[data-viewer-theme='dark'] .email-state{background:rgba(13,17,23,.9);color:#cbd5e1}
@media (prefers-color-scheme:dark){[data-viewer-theme='system'] .email-viewer{background:#172033;color:#e5eef8}[data-viewer-theme='system'] .email-header,[data-viewer-theme='system'] .email-sidebar,[data-viewer-theme='system'] .attachment-item,[data-viewer-theme='system'] .email-text,[data-viewer-theme='system'] .attachment-preview-head{border-color:rgba(139,148,158,.2);background:#111827;color:#e5eef8}[data-viewer-theme='system'] .email-meta p,[data-viewer-theme='system'] .attachment-item em,[data-viewer-theme='system'] .attachment-title span,[data-viewer-theme='system'] .attachment-empty{color:#94a3b8}[data-viewer-theme='system'] .email-meta strong,[data-viewer-theme='system'] .attachment-title,[data-viewer-theme='system'] .attachment-item strong{color:#f8fafc}[data-viewer-theme='system'] .body-tabs{background:rgba(139,148,158,.12)}[data-viewer-theme='system'] .body-tabs button{color:#94a3b8}[data-viewer-theme='system'] .body-tabs button.active{background:#1f2937;color:#f8fafc}[data-viewer-theme='system'] .email-html{background:#111827;color-scheme:dark}[data-viewer-theme='system'] .email-state{background:rgba(13,17,23,.9);color:#cbd5e1}}
@media (prefers-reduced-motion:reduce){.email-state span{animation:none}}
@media (max-width:860px){.email-sidebar{max-height:220px;overflow:auto}.email-meta,.email-body{grid-template-columns:1fr}.email-body{grid-template-rows:auto minmax(0,1fr)}.email-sidebar{border-right:0;border-bottom:1px solid rgba(23,32,51,.08)}}
`, J = (n) => n ? (Array.isArray(n) ? n : [n]).flatMap((p) => {
  const e = p;
  return e.group ? J(e.group) : [{ name: e.name || "", address: e.address || e.email || "" }];
}) : [], ae = (n) => n.map((a) => a.name && a.address ? `${a.name} <${a.address}>` : a.address || a.name || "").filter(Boolean).join(", "), De = async (n) => {
  if (n instanceof ArrayBuffer)
    return n;
  if (n instanceof Uint8Array) {
    const a = new Uint8Array(n.byteLength);
    return a.set(n), a.buffer;
  }
  return De(new TextEncoder().encode(n));
}, lt = (n) => (n || "").replace(/[<>]/g, ""), Ve = (n, a, p) => {
  const e = (n.attachments || []).map((d, f) => {
    var w;
    const c = typeof d.content == "string" ? d.content.length : ((w = d.content) === null || w === void 0 ? void 0 : w.byteLength) || 0, x = d.filename || `attachment-${f + 1}`;
    return { id: `${f}-${x}`, name: x, mimeType: d.mimeType, size: c, contentId: d.contentId, load: () => De(d.content) };
  });
  return Promise.all(e.map(async (d) => {
    if (!d.contentId || !Fe(d.mimeType || ""))
      return;
    const f = await d.load(), w = et(f, d.mimeType, a);
    p.set(lt(d.contentId), w);
  })).then(() => e);
}, _e = async (n, a, p, e) => {
  var d, f;
  const { default: w } = await import("./postal-mime-DujF5qRo.js"), c = await w.parse(n, { attachmentEncoding: "arraybuffer", maxNestingDepth: 24, maxHeadersSize: 2 * 1024 * 1024, maxPartCount: 1e4 }), x = await Ve(c, p, e);
  return { kind: "eml", subject: c.subject || a, from: J(c.from), to: J(c.to), cc: J(c.cc), date: c.date, text: c.text, html: c.html, headers: ((d = c.headerLines) === null || d === void 0 ? void 0 : d.map((k) => k.line).join(`
`)) || ((f = c.headers) === null || f === void 0 ? void 0 : f.map((k) => `${k.originalKey}: ${k.value}`).join(`
`)), attachments: x };
}, st = async (n, a, p, e, d) => {
  var f, w, c, x;
  const k = new TextDecoder("utf-8", { fatal: !1 }).decode(n), R = [...k.matchAll(/^From .*$\n/gm)].map((S) => S.index || 0), g = (f = R[0]) !== null && f !== void 0 ? f : 0, O = (w = R[1]) !== null && w !== void 0 ? w : k.length, K = k.slice(g, O).replace(/^From .*$\n/, ""), q = new TextEncoder().encode(K).buffer, { default: y } = await import("./postal-mime-DujF5qRo.js"), $ = await y.parse(q, { attachmentEncoding: "arraybuffer", maxNestingDepth: 24, maxHeadersSize: 2 * 1024 * 1024, maxPartCount: 1e4 }), D = await Ve($, p, e);
  return { kind: "mbox", subject: $.subject || d("email.mbox.subject", { filename: a }), from: J($.from), to: J($.to), cc: J($.cc), date: $.date, text: `${d("email.mbox.summary", { count: Math.max(1, R.length) })}

${$.text || ""}`, html: $.html, headers: ((c = $.headerLines) === null || c === void 0 ? void 0 : c.map((S) => S.line).join(`
`)) || ((x = $.headers) === null || x === void 0 ? void 0 : x.map((S) => `${S.originalKey}: ${S.value}`).join(`
`)), attachments: D };
}, dt = (n, a, p, e, d, f, w) => a === "msg" ? import("./msg-INw7Up2w.js").then(({ parseMsg: c }) => c(n, p, e, d, w)) : a === "mbox" ? st(n, p, e, d, f) : _e(n, p, e, d), Pe = (n) => {
  const a = n.lastIndexOf(".");
  return a >= 0 ? n.slice(a + 1).toLowerCase() : "bin";
};
async function ct(n, a, p = "eml", e) {
  var d, f, w, c, x, k;
  p = p.toLowerCase().replace(/^\./, "");
  const R = p === "msg" ? "msg" : p === "mbox" ? "mbox" : "eml", g = e?.filename || `message.${R}`, O = [], K = /* @__PURE__ */ new Map(), q = a.ownerDocument, y = Re(e?.i18n || e?.options), $ = y.formatBytes, D = () => {
    const t = { ...e?.options };
    return e?.i18n && (delete t.locale, delete t.messages, delete t.i18n), t;
  }, S = () => ot(e?.i18n || e?.options), E = Xe(e?.i18n), i = (t, v, C) => {
    const b = q.createElement(t);
    return v && (b.className = v), C !== void 0 && (b.textContent = C), b;
  }, T = (t, v, C) => {
    const b = i(t, C);
    return E.text(b, v), b;
  }, I = (t, v, C) => {
    const b = i("p");
    b.title = C || "-", b.append(T("strong", v), q.createTextNode(C || "-")), t.append(b);
  }, Z = new AbortController(), Q = () => {
    var t;
    E.destroy(), Z.abort((t = e?.signal) === null || t === void 0 ? void 0 : t.reason);
  };
  !((d = e?.signal) === null || d === void 0) && d.aborted ? Q() : (f = e?.signal) === null || f === void 0 || f.addEventListener("abort", Q, { once: !0 });
  const A = Z.signal, me = (x = (c = (w = a.ownerDocument.defaultView) === null || w === void 0 ? void 0 : w.matchMedia) === null || c === void 0 ? void 0 : c.call(w, "(prefers-color-scheme: dark)").matches) !== null && x !== void 0 ? x : !1, ve = Ye((k = e?.options) === null || k === void 0 ? void 0 : k.theme, me) === "dark", l = [];
  let s, o, u = 0, h, N = 0, L, M = !1, U = null, B = null;
  const V = i("section", "email-viewer"), Oe = i("style", void 0, it);
  a.replaceChildren(Oe, V);
  const ne = (t, v, C) => {
    t.addEventListener(v, C), l.push(() => t.removeEventListener(v, C));
  }, we = (t) => {
    if (!U) {
      U = i("div", "email-state"), U.append(i("span"), T("strong", t)), V.append(U);
      return;
    }
    const v = U.querySelector("strong");
    v && (E.release(v), E.text(v, t));
  }, pe = () => {
    U && E.release(U), U?.remove(), U = null;
  }, xe = () => {
    B && E.release(B), B?.remove(), B = null;
  }, he = (t) => {
    xe(), B = i("div", "email-error"), B.append(T("strong", () => y("email.error.title"))), B.append(i("p", void 0, t)), V.append(B);
  }, ue = async () => {
    const t = s;
    s = void 0, await ce(t);
  }, ye = async () => {
    const t = o;
    o = void 0, await ce(t);
  }, ke = async () => {
    var t;
    if (!M) {
      M = !0, E.destroy(), Z.abort(), u += 1, N += 1, h?.abort(), L?.abort(), (t = e?.signal) === null || t === void 0 || t.removeEventListener("abort", Q), l.splice(0).forEach((v) => v());
      try {
        await Promise.allSettled([ue(), ye()]);
      } finally {
        O.splice(0).forEach((v) => URL.revokeObjectURL(v)), K.clear(), V.parentNode === a && a.replaceChildren();
      }
    }
  }, Ke = async (t) => {
    A.throwIfAborted();
    const v = await t.load();
    if (M) return;
    A.throwIfAborted();
    const C = URL.createObjectURL(new Blob([v], { type: t.mimeType || "application/octet-stream" }));
    O.push(C);
    const b = q.createElement("a");
    b.href = C, b.download = t.name, q.body.append(b), b.click(), b.remove();
  }, We = async (t) => {
    var v, C;
    let b = t.html ? "html" : t.rtf && e?.renderNestedBuffer ? "rtf" : t.text ? "text" : "headers", _ = null;
    const Ee = [], re = [];
    E.release(V), V.replaceChildren(), U = null, B = null;
    const oe = i("header", "email-header");
    oe.append(i("span", void 0, t.kind.toUpperCase())), oe.append(i("h2", void 0, t.subject || g));
    const W = i("div", "email-meta");
    I(W, () => y("email.meta.from"), ae(t.from)), !((v = t.sender) === null || v === void 0) && v.length && I(W, () => S().sender, ae(t.sender)), I(W, () => y("email.meta.to"), ae(t.to)), t.cc.length && I(W, () => y("email.meta.cc"), ae(t.cc)), !((C = t.bcc) === null || C === void 0) && C.length && I(W, () => S().bcc, ae(t.bcc)), I(W, () => y("email.meta.date"), t.date || "-"), oe.append(W);
    const Ae = i("div", "email-body"), Le = i("aside", "email-sidebar"), Ce = i("div", "body-tabs"), ie = i("main", "message-panel"), G = i("div", "email-message-content"), ee = i("section", "attachment-preview");
    ee.hidden = !0;
    const $e = i("div", "attachment-preview-head"), je = i("strong"), fe = T("button", () => y("email.attachments.download"));
    fe.type = "button";
    const X = i("div", "attachment-target"), te = i("button", void 0, "×");
    te.type = "button", E.attr(te, "aria-label", () => S().close), E.attr(te, "title", () => S().close);
    const ze = i("div", "attachment-preview-actions");
    ze.append(fe, te), $e.append(je, ze), ee.append($e, X);
    const Y = i("div", "email-notices");
    Y.setAttribute("role", "status");
    const le = new Set(t.warnings || []), Se = () => {
      E.release(Y), Y.replaceChildren(), le.forEach((r) => Y.append(T("p", () => S()[r]))), Y.hidden = !le.size;
    };
    t.rtf && !t.html && !e?.renderNestedBuffer && le.add("email.msg.rtfUnavailable"), Se();
    const Te = (r) => {
      const m = i("pre", "email-text");
      m.textContent = r === "text" ? t.text || "" : t.headers || "", E.release(G), G.replaceChildren(m);
    }, Ue = async () => {
      var r;
      const m = ++u;
      h?.abort();
      const j = new AbortController();
      h = j;
      const H = () => j.abort(A.reason);
      A.aborted ? H() : A.addEventListener("abort", H, { once: !0 });
      const F = () => M || m !== u || j.signal.aborted;
      try {
        if (await ye(), F()) return;
        if (E.release(G), G.replaceChildren(), b === "html" && t.html) {
          const z = i("iframe", "email-html");
          z.title = t.subject || g, z.setAttribute("sandbox", ""), z.referrerPolicy = "no-referrer", z.srcdoc = rt(t.html, K, ve, a.ownerDocument), G.append(z);
        } else if (b === "rtf" && t.rtf && e?.renderNestedBuffer) {
          const z = i("div", "email-rtf");
          G.append(z);
          const P = await e.renderNestedBuffer(t.rtf, "rtf", z, { ...e, filename: `${g}.rtf`, signal: j.signal, options: { ...D(), docx: { ...(r = e.options) === null || r === void 0 ? void 0 : r.docx, externalResourcePolicy: "block", externalLinkPolicy: "block" } } });
          if (F()) {
            await ce(P);
            return;
          }
          o = P;
        } else
          Te(b === "headers" ? "headers" : "text");
      } catch (z) {
        if (F()) return;
        if (b === "rtf")
          le.add("email.msg.rtfUnavailable"), Se(), Te(t.text ? "text" : "headers");
        else
          throw z;
      } finally {
        A.removeEventListener("abort", H);
      }
    }, Ie = () => {
      Ee.forEach(({ mode: r, button: m }) => {
        m.classList.toggle("active", r === b), m.setAttribute("aria-pressed", String(r === b));
      });
    };
    [{ key: "html", label: () => "HTML", disabled: !t.html }, ...t.rtf ? [{ key: "rtf", label: () => "RTF", disabled: !e?.renderNestedBuffer }] : [], { key: "text", label: () => y("email.tabs.text"), disabled: !t.text }, { key: "headers", label: () => y("email.tabs.headers"), disabled: !t.headers }].forEach((r) => {
      const m = T("button", r.label);
      m.type = "button", m.disabled = r.disabled, ne(m, "click", () => {
        m.disabled || (b = r.key, Ie(), Ue().catch((j) => {
          !M && !A.aborted && he(j instanceof Error ? j.message : String(j));
        }));
      }), Ee.push({ mode: r.key, button: m }), Ce.append(m);
    }), Ie();
    const se = i("section", "attachment-panel"), Ne = i("div", "attachment-title");
    Ne.append(T("strong", () => y("email.attachments.title")), i("span", void 0, String(t.attachments.length))), se.append(Ne), t.attachments.length || se.append(T("p", () => y("email.attachments.empty"), "attachment-empty"));
    const Me = () => {
      re.forEach(({ id: r, button: m }) => {
        m.classList.toggle("active", r === _?.id);
      });
    }, Ge = async (r) => {
      var m;
      const j = ++N;
      L?.abort();
      const H = new AbortController();
      L = H;
      const F = () => H.abort(A.reason);
      A.aborted ? F() : A.addEventListener("abort", F, { once: !0 });
      const z = () => M || j !== N || H.signal.aborted;
      _ = r, Me(), ee.hidden = !1, ie.classList.add("has-attachment-preview"), xe(), je.textContent = r.name;
      try {
        if (we(() => y("email.attachments.opening", { name: r.name })), await ue(), z()) return;
        E.release(X), X.replaceChildren();
        const P = await r.load();
        if (z()) return;
        const Be = (m = re.find((de) => de.id === r.id)) === null || m === void 0 ? void 0 : m.button.querySelector("em"), Je = P.byteLength;
        Be && E.text(Be, () => $(Je));
        const be = i("div", "email-attachment-render");
        X.append(be);
        const Qe = Pe(r.name);
        if (e?.renderNestedBuffer) {
          const de = await e.renderNestedBuffer(P, Qe, be, { ...e, filename: r.name, options: D(), signal: H.signal });
          if (z()) {
            await ce(de);
            return;
          }
          s = de;
        } else
          be.append(T("div", () => y("email.attachments.nestedUnavailable", { name: r.name })));
      } catch (P) {
        if (z())
          return;
        console.error(P), he(P instanceof Error ? P.message : String(P));
      } finally {
        A.removeEventListener("abort", F), L === H && (L = void 0), !M && j === N && pe();
      }
    };
    t.attachments.forEach((r) => {
      const m = i("button", "attachment-item");
      m.type = "button";
      const j = i("span", void 0, Pe(r.name).toUpperCase() || "FILE"), H = i("strong", void 0, r.name), F = T("em", () => r.size < 0 ? "—" : $(r.size));
      m.append(j, H, F), ne(m, "click", () => {
        Ge(r);
      }), re.push({ id: r.id, button: m }), se.append(m);
    }), ne(te, "click", () => {
      var r;
      N += 1, L?.abort(), L = void 0;
      const m = _;
      _ = null, Me(), ee.hidden = !0, ie.classList.remove("has-attachment-preview"), pe(), ue().catch(() => {
      }), E.release(X), X.replaceChildren(), (r = re.find((j) => j.id === m?.id)) === null || r === void 0 || r.button.focus();
    }), ne(fe, "click", () => {
      _ && Ke(_).catch((r) => {
        !M && !A.aborted && he(r instanceof Error ? r.message : String(r));
      });
    }), Le.append(Ce, se), ie.append(G, ee), Ae.append(Le, ie), V.append(oe, Y, Ae), await Ue();
  };
  try {
    A.throwIfAborted(), we(() => y("email.loading.parsing"));
    const t = await dt(n, R, g, O, K, y, A);
    A.throwIfAborted(), await We(t), A.throwIfAborted();
  } catch (t) {
    throw await ke(), t;
  } finally {
    pe();
  }
  return { $el: V, unmount: ke };
}
const ht = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ct,
  parseEml: _e
}, Symbol.toStringTag, { value: "Module" }));
export {
  Ze as D,
  et as P,
  ht as e
};
