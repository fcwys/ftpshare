import { c as q, a as J, u as K, b as Q, M as tt, N as et, h as rt, J as it } from "./file-viewer-word-D95NKsky.js";
import { i as nt } from "./file-viewer-drawing-BtX0GbBR.js";
var ot = "http://www.w3.org/2000/svg", Y = 6e3, at = 6e3, st = `
.drawing-viewer{display:flex;height:100%;min-height:360px;flex-direction:column;background:#edf2f7;color:#172033}
.drawing-toolbar{position:sticky;top:0;z-index:2;display:flex;min-height:46px;align-items:center;justify-content:space-between;gap:16px;padding:8px 14px;border-bottom:1px solid rgba(148,163,184,.35);background:rgba(248,250,252,.92);backdrop-filter:blur(12px)}
.drawing-title{display:flex;min-width:0;align-items:center;gap:10px}
.drawing-title span{display:inline-flex;height:24px;align-items:center;justify-content:center;border-radius:6px;padding:0 8px;background:#0f766e;color:#fff;font-size:11px;font-weight:800;letter-spacing:0}
.drawing-title strong{overflow:hidden;color:#172033;font-size:13px;font-weight:800;text-overflow:ellipsis;white-space:nowrap}
.drawing-actions{display:flex;flex-shrink:0;align-items:center;gap:6px}
.drawing-actions button{min-width:32px;height:28px;border:1px solid rgba(100,116,139,.28);border-radius:6px;background:#fff;color:#0f172a;cursor:pointer;font-size:12px;font-weight:800}
.drawing-actions button:hover{border-color:rgba(15,118,110,.5);color:#0f766e}
.drawing-actions span{min-width:48px;color:#64748b;font-size:12px;font-weight:800;text-align:center}
.drawing-stage{position:relative;min-height:0;flex:1;overflow:hidden}
.drawing-scroll{height:100%;overflow:auto;padding:22px}
.drawing-canvas{width:100%;min-height:420px;transition:transform .18s ease,zoom .18s ease}
.drawing-canvas .drawing-svg,.drawing-canvas svg{display:block;max-width:100%;height:auto;margin:0 auto;border-radius:10px;background:#fff;box-shadow:0 18px 42px rgba(15,23,42,.12)}
.drawing-canvas .drawing-mxgraph{display:block;width:100%;min-height:420px;overflow:hidden;border:0;border-radius:10px;background:#fff;box-shadow:0 18px 42px rgba(15,23,42,.12)}
.drawing-diagram-shell{display:flex;min-height:100%;align-items:center;justify-content:center;overflow:hidden;border-radius:10px;background:linear-gradient(135deg,#f8fafc,#eef6f4);box-shadow:0 18px 42px rgba(15,23,42,.12)}
.drawing-diagram-pan{display:inline-flex;min-width:240px;min-height:180px;align-items:center;justify-content:center;padding:32px;cursor:grab;touch-action:none}
.drawing-diagram-pan:active{cursor:grabbing}
.drawing-diagram-pan .drawing-diagram-svg{margin:0;box-shadow:none}
[data-viewer-theme='dark'] .drawing-diagram-shell{background:linear-gradient(135deg,#111827,#0f172a)}
@media (prefers-color-scheme:dark){[data-viewer-theme='system'] .drawing-diagram-shell{background:linear-gradient(135deg,#111827,#0f172a)}}
.drawing-state{position:absolute;inset:0;z-index:1;display:flex;align-items:center;justify-content:center;padding:24px;color:#64748b;font-size:14px;font-weight:700;text-align:center}
.drawing-state[hidden]{display:none!important}
.drawing-state.error{color:#b42318}
@media (max-width:720px){.drawing-toolbar{align-items:flex-start;flex-direction:column}.drawing-actions{width:100%;justify-content:space-between}.drawing-scroll{padding:12px}}
`, lt = (t) => {
  const e = t.createElement("style");
  return e.textContent = st, e;
}, ct = (t, e, r, n) => {
  const i = t.createElement(e);
  return i.className = r, i;
}, k = (t, e) => t.createElementNS(ot, e), dt = (t) => {
  const e = t?.toLowerCase();
  return e === "excalidraw" ? "excalidraw" : e === "mermaid" || e === "mmd" ? "mermaid" : e === "plantuml" || e === "puml" ? "plantuml" : "drawio";
}, gt = (t) => {
  const e = (t || "drawio").toLowerCase();
  return e === "dio" ? "DRAWIO" : e.toUpperCase();
}, ut = (t) => Math.min(3, Math.max(0.5, Number(t.toFixed(2)))), d = (t, e = 0) => {
  const r = Number(t);
  return Number.isFinite(r) ? r : e;
}, mt = (t) => !t || t === "transparent" || t === "rgba(0, 0, 0, 0)", ht = (t, e) => et(t, e ? rt(e) : void 0), ft = (t) => {
  try {
    return new URL(".", t).href;
  } catch {
    const e = t.lastIndexOf("/");
    return e >= 0 ? t.slice(0, e + 1) : "";
  }
}, V = (t) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), pt = (t) => {
  const e = new Uint8Array(18);
  return t.crypto.getRandomValues(e), Array.from(e, (r) => r.toString(16).padStart(2, "0")).join("");
}, wt = (t, e) => {
  const r = new URL(e, t.baseURI), n = new URL(t.baseURI);
  if (!/^https?:$/.test(r.protocol) || r.origin !== n.origin)
    throw new Error("The diagrams.net viewer script must use a same-origin HTTP(S) URL.");
  return r;
}, bt = (t, e, r, n) => {
  const i = ft(e.href), o = i.replace(/\/$/, ""), a = { PROXY_URL: `${i}proxy`, STYLE_PATH: `${i}styles`, SHAPES_PATH: `${i}shapes`, STENCIL_PATH: `${i}stencils`, DRAW_MATH_URL: `${i}math4/es5`, GRAPH_IMAGE_PATH: `${i}img`, mxImageBasePath: `${i}mxgraph/images`, mxBasePath: `${i}mxgraph/`, mxLoadStylesheets: !1, DRAWIO_BASE_URL: o, DRAWIO_LIGHTBOX_URL: o, DRAWIO_SERVER_URL: i, DRAWIO_VIEWER_URL: e.href, DRAWIO_LOG_URL: "", EXPORT_URL: `${i}export`, PLANT_URL: `${i}plant`, VSS_CONVERT_URL: `${i}VsdConverter/api/converter`, DRAWIO_GITLAB_URL: i, DRAWIO_GITHUB_URL: i, DRAWIO_GITHUB_API_URL: i, RT_WEBSOCKET_URL: `${i}rt`, NOTIFICATIONS_URL: `${i}notifications` }, l = { xml: t, toolbar: "zoom layers lightbox", nav: !0, resize: !0, "auto-fit": !0, "auto-crop": !0, "auto-origin": !0, "allow-zoom-in": !0, "allow-zoom-out": !0, border: 16, highlight: "#0f766e" }, p = ["default-src 'none'", `script-src 'nonce-${r}' ${i}`, `style-src 'unsafe-inline' ${i}`, `img-src data: blob: ${i}`, `font-src data: ${i}`, "media-src data: blob:", "connect-src 'none'", "object-src 'none'", "base-uri 'none'", "form-action 'none'"].join("; "), g = `
    Object.assign(window, ${JSON.stringify(a)});
    window.__fileViewerDrawioSentinel = 0;
    window.onDrawioViewerLoad = function () {
      try {
        GraphViewer.createViewerForElement(document.getElementById('graph'));
        parent.postMessage({ fileViewerDrawio: ${JSON.stringify(n)}, ok: true }, '*');
      } catch (error) {
        parent.postMessage({ fileViewerDrawio: ${JSON.stringify(n)}, ok: false, message: String(error && error.message || error) }, '*');
      }
    };
  `;
  return `<!doctype html>
<html><head>
  <meta charset="utf-8">
  <meta http-equiv="Content-Security-Policy" content="${V(p)}">
  <meta name="referrer" content="no-referrer">
  <style>html,body{margin:0;min-height:100%;background:#fff}#graph{max-width:100%;min-height:420px;border:1px solid transparent}</style>
  <script nonce="${r}">${g}<\/script>
</head><body>
  <div id="graph" class="mxgraph" data-mxgraph="${V(JSON.stringify(l))}"></div>
  <script src="${V(e.href)}"><\/script>
</body></html>`;
}, xt = async (t, e, r) => {
  let n;
  try {
    return await Promise.race([t, new Promise((i, o) => {
      n = setTimeout(() => o(new Error(r)), e);
    })]);
  } finally {
    n && clearTimeout(n);
  }
}, W = (t, e) => t.dataset.drawingRendered ? !1 : (t.dataset.drawingRendered = e, !0), U = (t, e, r) => {
  W(t, r) && (e.classList.add("drawing-svg"), t.appendChild(e));
}, yt = async () => Promise.reject(new Error("Optional module @excalidraw/excalidraw is not bundled")), At = (t) => {
  const e = t instanceof Error ? t.message : String(t);
  return e.includes("@excalidraw/excalidraw") && /(?:resolve|find|module|specifier)/i.test(e);
}, vt = () => {
  const t = console.error, e = (...r) => {
    const n = r.map((i) => String(i)).join(" ");
    n.includes("Failed to use workers for subsetting") || n.includes("Failed to fetch font family") || t(...r);
  };
  return console.error = e, () => {
    console.error === e && (console.error = t);
  };
}, B = (t) => Array.isArray(t.points) && t.points.length ? t.points.map((e) => [d(t.x) + d(e[0]), d(t.y) + d(e[1])]) : [[d(t.x), d(t.y)], [d(t.x) + d(t.width), d(t.y) + d(t.height)]], St = (t) => {
  const e = B(t), r = e.map((i) => i[0]), n = e.map((i) => i[1]);
  return Array.isArray(t.points) || (r.push(d(t.x) + d(t.width)), n.push(d(t.y) + d(t.height))), { minX: Math.min(...r), minY: Math.min(...n), maxX: Math.max(...r), maxY: Math.max(...n) };
}, Mt = (t) => {
  const e = { minX: Number.POSITIVE_INFINITY, minY: Number.POSITIVE_INFINITY, maxX: Number.NEGATIVE_INFINITY, maxY: Number.NEGATIVE_INFINITY }, r = t.reduce((n, i) => {
    const o = St(i);
    return { minX: Math.min(n.minX, o.minX), minY: Math.min(n.minY, o.minY), maxX: Math.max(n.maxX, o.maxX), maxY: Math.max(n.maxY, o.maxY) };
  }, e);
  return Number.isFinite(r.minX) ? r : { minX: 0, minY: 0, maxX: 800, maxY: 480 };
}, $t = (t) => {
  const e = mt(t.backgroundColor) ? void 0 : t.backgroundColor;
  return { stroke: t.strokeColor || "#1e1e1e", strokeWidth: Math.max(1, d(t.strokeWidth, 1)), roughness: Math.max(0, d(t.roughness, 1)), fill: e, fillStyle: t.fillStyle || "hachure", seed: d(t.seed, 1), strokeLineDash: t.strokeStyle === "dashed" ? [10, 8] : t.strokeStyle === "dotted" ? [2, 6] : void 0 };
}, _ = (t, e, r) => {
  const n = d(e.opacity, 100) / 100;
  n < 1 && r.setAttribute("opacity", String(n)), t.appendChild(r);
}, kt = (t, e) => {
  const r = k(t, "g"), n = d(e.angle);
  if (n) {
    const i = d(e.x) + d(e.width) / 2, o = d(e.y) + d(e.height) / 2;
    r.setAttribute("transform", `rotate(${n * 180 / Math.PI} ${i} ${o})`);
  }
  return r;
}, Ct = (t, e, r) => {
  const n = String(r.text || "");
  if (!n.trim())
    return;
  const i = k(t, "text"), o = Math.max(8, d(r.fontSize, 20)), a = o * 1.25, l = n.split(/\r?\n/), p = { 1: "Virgil, Segoe Print, Comic Sans MS, sans-serif", 2: "Helvetica, Arial, sans-serif", 3: "Cascadia Mono, Menlo, Consolas, monospace" };
  i.setAttribute("x", String(d(r.x))), i.setAttribute("y", String(d(r.y) + o)), i.setAttribute("fill", r.strokeColor || "#1e1e1e"), i.setAttribute("font-size", String(o)), i.setAttribute("font-family", p[d(r.fontFamily, 1)] || p[1]), i.setAttribute("font-weight", String(r.fontWeight || 400)), i.setAttribute("text-anchor", r.textAlign === "center" ? "middle" : r.textAlign === "right" ? "end" : "start"), r.textAlign === "center" ? i.setAttribute("x", String(d(r.x) + d(r.width) / 2)) : r.textAlign === "right" && i.setAttribute("x", String(d(r.x) + d(r.width))), l.forEach((g, f) => {
    const h = k(t, "tspan");
    h.setAttribute("x", i.getAttribute("x") || String(d(r.x))), h.setAttribute("dy", f === 0 ? "0" : String(a)), h.textContent = g, i.appendChild(h);
  }), _(e, r, i);
}, It = (t, e, r, n) => {
  if (!(r.endArrowhead || r.startArrowhead) || n.length < 2)
    return;
  const o = n[n.length - 1], a = n[n.length - 2], l = Math.atan2(o[1] - a[1], o[0] - a[0]), p = Math.max(10, d(r.strokeWidth, 1) * 7), g = [o[0] - p * Math.cos(l - Math.PI / 7), o[1] - p * Math.sin(l - Math.PI / 7)], f = [o[0] - p * Math.cos(l + Math.PI / 7), o[1] - p * Math.sin(l + Math.PI / 7)], h = k(t, "polygon");
  h.setAttribute("points", `${o.join(",")} ${g.join(",")} ${f.join(",")}`), h.setAttribute("fill", r.strokeColor || "#1e1e1e"), h.setAttribute("stroke", r.strokeColor || "#1e1e1e"), _(e, r, h);
}, Et = async (t, e, r, n, i) => {
  const { default: o } = await import("./rough.esm-C32k-0qo.js"), a = Mt(r), l = 80, p = Math.max(320, a.maxX - a.minX + l * 2), g = Math.max(220, a.maxY - a.minY + l * 2), f = k(t, "svg"), h = k(t, "g"), x = o.svg(f);
  f.setAttribute("viewBox", `${a.minX - l} ${a.minY - l} ${p} ${g}`), f.setAttribute("width", String(p)), f.setAttribute("height", String(g)), f.setAttribute("role", "img"), i.bind(f, (m) => m.setAttribute("aria-label", i("ui.drawing.ui.excalidraw.rough.js.preview.899b17")), "aria-label");
  const w = k(t, "rect");
  w.setAttribute("x", String(a.minX - l)), w.setAttribute("y", String(a.minY - l)), w.setAttribute("width", String(p)), w.setAttribute("height", String(g)), w.setAttribute("fill", e.appState?.viewBackgroundColor || "#ffffff"), f.appendChild(w), f.appendChild(h), r.forEach((m) => {
    const v = kt(t, m), y = $t(m), b = d(m.x), S = d(m.y), E = d(m.width), I = d(m.height);
    if (m.type === "text")
      Ct(t, v, m);
    else if (m.type === "rectangle")
      _(v, m, x.rectangle(b, S, E, I, y));
    else if (m.type === "diamond")
      _(v, m, x.polygon([[b + E / 2, S], [b + E, S + I / 2], [b + E / 2, S + I], [b, S + I / 2]], y));
    else if (m.type === "ellipse")
      _(v, m, x.ellipse(b + E / 2, S + I / 2, Math.abs(E), Math.abs(I), y));
    else if (m.type === "line" || m.type === "arrow" || m.type === "freedraw") {
      const A = B(m);
      _(v, m, x.linearPath(A, y)), m.type === "arrow" && It(t, v, m, A);
    }
    v.childNodes.length && h.appendChild(v);
  }), U(n, f, "rough");
}, Lt = async (t, e, r) => {
  const n = vt(), i = setTimeout(n, Y + 1e3), { exportToSvg: o, restore: a } = await yt();
  try {
    const l = a({ elements: e, appState: t.appState || {}, files: t.files || {} }, null, null, { repairBindings: !0, refreshDimensions: !0 }), p = l.elements.filter((f) => !f.isDeleted), g = await o({ elements: p, appState: { ...l.appState, exportBackground: !0, viewBackgroundColor: l.appState.viewBackgroundColor || "#ffffff" }, files: l.files || {} });
    U(r, g, "official");
  } finally {
    clearTimeout(i), setTimeout(n, 3e3);
  }
}, Rt = async (t, e, r, n) => {
  const i = JSON.parse(e), o = Array.isArray(i.elements) ? i.elements.filter((a) => !a.isDeleted) : [];
  if (!o.length)
    throw n.error("drawing.error.excalidrawEmpty");
  try {
    await xt(Lt(i, o, r), Y, n("drawing.error.excalidrawTimeout"));
  } catch (a) {
    At(a) || console.warn(a), await Et(t, i, o, r, n);
  }
}, Tt = (t, e) => Array.from(t.children).find((r) => r.localName === e) || null, F = (t) => {
  const e = /* @__PURE__ */ new Map();
  for (const r of (t || "").split(";")) {
    if (!r)
      continue;
    const [n, ...i] = r.split("=");
    e.set(n, i.join("=") || "1");
  }
  return e;
}, D = (t, e, r) => {
  const n = t.get(e);
  return n && n !== "none" ? n : r;
}, z = (t) => {
  const e = Tt(t, "mxGeometry");
  return e ? { x: d(e.getAttribute("x")), y: d(e.getAttribute("y")), width: Math.max(1, d(e.getAttribute("width"), 80)), height: Math.max(1, d(e.getAttribute("height"), 40)), points: Array.from(e.querySelectorAll("mxPoint")).map((r) => ({ x: d(r.getAttribute("x")), y: d(r.getAttribute("y")) })) } : null;
}, Ot = (t, e) => {
  const r = t.defaultView?.DOMParser || globalThis.DOMParser;
  return r ? new r().parseFromString(e.replace(/</g, "&lt;"), "text/html").documentElement.textContent || "" : e;
}, _t = (t) => {
  let e = "", r = 0;
  for (; r < t.length; ) {
    if (t[r] !== "<") {
      e += t[r], r += 1;
      continue;
    }
    let n = "", i = r + 1;
    for (; i < t.length; i += 1) {
      const a = t[i];
      if (n) {
        a === n && (n = "");
        continue;
      }
      if (a === '"' || a === "'") {
        n = a;
        continue;
      }
      if (a === ">")
        break;
    }
    if (i >= t.length) {
      e += "<", r += 1;
      continue;
    }
    const o = t.slice(r + 1, i).trim().toLowerCase();
    /^\/?br(?:\s|\/|$)/.test(o) && (e += `
`), r = i + 1;
  }
  return e;
}, G = (t, e) => e ? _t(Ot(t, e)).replace(/\u00a0/g, " ").replace(/[ \t]+/g, " ").trim() : "", Pt = /* @__PURE__ */ new Set(["script", "style", "foreignobject", "iframe", "object", "embed", "form", "link"]), Nt = /* @__PURE__ */ new Set(["href", "xlink:href", "url", "link", "image", "icon", "src", "srcset"]), j = (t) => {
  const e = t.charCodeAt(0);
  return e <= 31 || e >= 127 && e <= 159;
}, H = (t, e = "") => {
  let r = "";
  for (const n of t)
    r += j(n) ? e : n;
  return r;
}, Z = (t) => {
  const e = H(t).replace(/\s+/g, "").toLowerCase();
  return /(?:javascript|vbscript|data|file|blob|https?):|(?:^|[=("'])\/\/|\\\\/.test(e);
}, Dt = (t) => {
  const e = [];
  for (const [r, n] of F(t)) {
    const i = r.trim(), o = n.trim();
    /^[A-Za-z][A-Za-z0-9_.-]*$/.test(i) && (/(?:html|image|icon|link|href|url)/i.test(i) || Z(o) || [...o].some(j) || /[<>"'`\\]/.test(o) || /url\s*\(/i.test(o) || e.push(`${i}=${o}`));
  }
  return e.push("html=0"), `${e.join(";")};`;
}, Vt = (t, e) => G(t, e).replace(/[<>&"'`]/g, " ").split("").map((r) => j(r) ? " " : r).join("").replace(/\s+/g, " ").trim(), zt = (t, e, r = "This Draw.io file has no safely renderable mxGraphModel.") => {
  if (/<!\s*(?:doctype|entity)\b/i.test(e)) throw new Error(r);
  const n = t.defaultView?.DOMParser || globalThis.DOMParser, i = t.defaultView?.XMLSerializer || globalThis.XMLSerializer;
  if (!n || !i) throw new Error(r);
  const o = new n().parseFromString(e, "application/xml");
  if (o.querySelector("parsererror") || !o.querySelector("mxGraphModel"))
    throw new Error(r);
  for (const a of Array.from(o.querySelectorAll("*"))) {
    const l = a.localName.toLowerCase();
    if (Pt.has(l)) {
      a.remove();
      continue;
    }
    for (const p of Array.from(a.attributes)) {
      const g = p.name.toLowerCase();
      if (g.startsWith("on") || Nt.has(g)) {
        a.removeAttribute(p.name);
        continue;
      }
      if (g === "style") {
        a.setAttribute(p.name, Dt(p.value));
        continue;
      }
      if (g === "value" || g === "label" || g === "tooltip" || g === "title") {
        a.setAttribute(p.name, Vt(t, p.value));
        continue;
      }
      if (Z(p.value)) {
        a.removeAttribute(p.name);
        continue;
      }
      const f = H(p.value).replace(/[<>&"'`]/g, "").trim();
      a.setAttribute(p.name, f);
    }
  }
  return new i().serializeToString(o);
}, Ft = (t, e, r, n, i, o, a, l, p) => {
  if (!r)
    return;
  const g = k(t, "text"), f = Math.max(4, Math.floor(o / Math.max(7, l * 0.55))), h = r.includes(" ") ? r.split(/\s+/) : r.match(new RegExp(`.{1,${f}}`, "g")) || [r], x = [];
  let w = "";
  for (const y of h) {
    const b = w ? `${w} ${y}` : y;
    b.length > f && w ? (x.push(w), w = y) : w = b;
  }
  w && x.push(w);
  const m = l * 1.24, v = m * x.length;
  g.setAttribute("x", String(n + o / 2)), g.setAttribute("y", String(i + a / 2 - v / 2 + l)), g.setAttribute("fill", p), g.setAttribute("font-size", String(l)), g.setAttribute("font-family", "Inter, Segoe UI, Arial, sans-serif"), g.setAttribute("font-weight", "600"), g.setAttribute("text-anchor", "middle"), g.setAttribute("pointer-events", "none"), x.slice(0, 5).forEach((y, b) => {
    const S = k(t, "tspan");
    S.setAttribute("x", String(n + o / 2)), S.setAttribute("dy", b === 0 ? "0" : String(m)), S.textContent = y, g.appendChild(S);
  }), e.appendChild(g);
}, X = (t, e, r, n) => {
  const o = new DOMParser().parseFromString(e, "text/xml"), a = o.querySelector("parsererror");
  if (a)
    throw n.error("drawing.error.drawioParseFailed", { message: a.textContent || "invalid xml" });
  const l = o.querySelector("diagram"), p = l?.querySelector("mxGraphModel") || o.querySelector("mxGraphModel");
  if (!p)
    throw n.error("drawing.error.drawioNoModel");
  const g = Array.from(p.querySelectorAll("mxCell")), f = g.filter((s) => s.getAttribute("vertex") === "1" && s.getAttribute("connectable") !== "0").map((s) => ({ cell: s, id: s.getAttribute("id") || "", geometry: z(s), style: F(s.getAttribute("style")), text: G(t, s.getAttribute("value")) })).filter((s) => s.id && s.geometry);
  if (!f.length)
    throw n.error("drawing.error.drawioNoElements");
  const h = new Map(f.map((s) => [s.id, s])), x = f.flatMap((s) => [s.geometry.x, s.geometry.x + s.geometry.width]), w = f.flatMap((s) => [s.geometry.y, s.geometry.y + s.geometry.height]), m = [], v = g.filter((s) => s.getAttribute("edge") === "1");
  for (const s of v) {
    const u = h.get(s.getAttribute("source") || ""), $ = h.get(s.getAttribute("target") || ""), C = z(s);
    u?.geometry && m.push({ x: u.geometry.x + u.geometry.width / 2, y: u.geometry.y + u.geometry.height / 2 }), C?.points.forEach((R) => m.push(R)), $?.geometry && m.push({ x: $.geometry.x + $.geometry.width / 2, y: $.geometry.y + $.geometry.height / 2 });
  }
  x.push(...m.map((s) => s.x)), w.push(...m.map((s) => s.y));
  const y = 96, b = Math.min(...x) - y, S = Math.min(...w) - y, E = Math.max(480, Math.max(...x) - Math.min(...x) + y * 2), I = Math.max(320, Math.max(...w) - Math.min(...w) + y * 2), A = k(t, "svg");
  A.setAttribute("viewBox", `${b} ${S} ${E} ${I}`), A.setAttribute("width", String(Math.ceil(E))), A.setAttribute("height", String(Math.ceil(I))), A.setAttribute("role", "img"), n.bind(A, (s) => s.setAttribute("aria-label", l?.getAttribute("name") || n("ui.drawing.ui.draw.io.local.svg.preview.4eff7a")), "aria-label");
  const P = k(t, "defs"), L = k(t, "marker");
  L.setAttribute("id", "drawio-arrow"), L.setAttribute("viewBox", "0 0 10 10"), L.setAttribute("refX", "9"), L.setAttribute("refY", "5"), L.setAttribute("markerWidth", "7"), L.setAttribute("markerHeight", "7"), L.setAttribute("orient", "auto-start-reverse");
  const T = k(t, "path");
  T.setAttribute("d", "M 0 0 L 10 5 L 0 10 z"), T.setAttribute("fill", "#64748b"), L.appendChild(T), P.appendChild(L), A.appendChild(P);
  const M = k(t, "rect");
  M.setAttribute("x", String(b)), M.setAttribute("y", String(S)), M.setAttribute("width", String(E)), M.setAttribute("height", String(I)), M.setAttribute("fill", "#ffffff"), A.appendChild(M);
  for (const s of v) {
    const u = h.get(s.getAttribute("source") || ""), $ = h.get(s.getAttribute("target") || "");
    if (!u?.geometry || !$?.geometry)
      continue;
    const C = F(s.getAttribute("style")), R = D(C, "strokeColor", "#64748b"), O = [{ x: u.geometry.x + u.geometry.width / 2, y: u.geometry.y + u.geometry.height / 2 }, ...z(s)?.points || [], { x: $.geometry.x + $.geometry.width / 2, y: $.geometry.y + $.geometry.height / 2 }], c = k(t, "polyline");
    c.setAttribute("points", O.map((N) => `${N.x},${N.y}`).join(" ")), c.setAttribute("fill", "none"), c.setAttribute("stroke", R), c.setAttribute("stroke-width", "2"), C.get("dashed") === "1" && c.setAttribute("stroke-dasharray", "8 7"), C.get("endArrow") !== "none" && c.setAttribute("marker-end", "url(#drawio-arrow)"), A.appendChild(c);
  }
  for (const s of f) {
    const u = s.geometry, $ = D(s.style, "fillColor", "#f8fafc"), C = D(s.style, "strokeColor", "#64748b"), R = Math.max(10, d(s.style.get("fontSize"), 14)), O = s.style.has("ellipse") ? "ellipse" : s.style.get("shape") === "rhombus" ? "diamond" : "rect";
    if (O === "ellipse") {
      const c = k(t, "ellipse");
      c.setAttribute("cx", String(u.x + u.width / 2)), c.setAttribute("cy", String(u.y + u.height / 2)), c.setAttribute("rx", String(u.width / 2)), c.setAttribute("ry", String(u.height / 2)), c.setAttribute("fill", $), c.setAttribute("stroke", C), c.setAttribute("stroke-width", "2"), A.appendChild(c);
    } else if (O === "diamond") {
      const c = k(t, "polygon");
      c.setAttribute("points", [`${u.x + u.width / 2},${u.y}`, `${u.x + u.width},${u.y + u.height / 2}`, `${u.x + u.width / 2},${u.y + u.height}`, `${u.x},${u.y + u.height / 2}`].join(" ")), c.setAttribute("fill", $), c.setAttribute("stroke", C), c.setAttribute("stroke-width", "2"), A.appendChild(c);
    } else {
      const c = k(t, "rect");
      c.setAttribute("x", String(u.x)), c.setAttribute("y", String(u.y)), c.setAttribute("width", String(u.width)), c.setAttribute("height", String(u.height)), c.setAttribute("rx", s.style.get("rounded") === "1" ? "10" : "2"), c.setAttribute("fill", $), c.setAttribute("stroke", C), c.setAttribute("stroke-width", "2"), A.appendChild(c);
    }
    Ft(t, A, s.text, u.x, u.y, u.width, u.height, R, D(s.style, "fontColor", "#172033"));
  }
  U(r, A, "rough");
}, Ut = async (t, e, r, n, i) => {
  const o = t.defaultView || (typeof window < "u" ? window : void 0);
  if (!o)
    throw i.error("drawing.error.viewerInitFailed");
  const a = wt(t, n), l = zt(t, e, i("drawing.error.drawioNoModel")), p = pt(o), g = `file-viewer-drawio-${p}`, f = ct(t, "iframe", "drawing-mxgraph");
  i.bind(f, (h) => {
    h.title = i("ui.drawing.ui.diagrams.net.preview.2b1dc3");
  }, "title"), f.referrerPolicy = "no-referrer", f.sandbox.add("allow-scripts"), f.srcdoc = bt(l, a, p, g), await new Promise((h, x) => {
    const w = setTimeout(() => v(i("drawing.error.drawioTimeout")), at), m = () => {
      o.removeEventListener("message", y), clearTimeout(w);
    }, v = (b) => {
      m(), x(new Error(b));
    }, y = (b) => {
      b.source !== f.contentWindow || b.data?.fileViewerDrawio !== g || (b.data?.ok === !0 ? (m(), h()) : v(b.data?.message || i("drawing.error.viewerInitFailed")));
    };
    o.addEventListener("message", y), f.addEventListener("error", () => v(i("drawing.error.viewerLoadFailed")), { once: !0 }), r.appendChild(f);
  }), W(r, "official");
}, jt = async (t, e, r, n, i) => {
  if (!(n?.preferOfficial ?? nt())) {
    X(t, e, r, i);
    return;
  }
  const a = ht(n, t);
  try {
    await Ut(t, e, r, a, i);
  } catch (l) {
    console.warn(l), delete r.dataset.drawingRendered, r.replaceChildren(), X(t, e, r, i);
  }
};
async function Wt(t, e, r = "drawio", n) {
  const i = e.ownerDocument || document, o = dt(r), a = q(n?.i18n || n?.options), l = a.element, p = Q();
  let g = "loading", f = () => "", h = 1, x = !1, w = null;
  const m = l(i, "div", "drawing-viewer");
  m.dataset.viewerZoomProvider = "drawing";
  const v = l(i, "div", "drawing-toolbar"), y = l(i, "div", "drawing-title");
  y.append(l(i, "span", void 0, gt(r)), l(i, "strong", void 0, () => a(o === "excalidraw" ? "drawing.title.excalidraw" : o === "mermaid" ? "drawing.title.mermaid" : o === "plantuml" ? "drawing.title.plantuml" : "drawing.title.drawio")));
  const b = l(i, "div", "drawing-actions"), S = l(i, "button", void 0, "-"), E = l(i, "span"), I = l(i, "button", void 0, "+"), A = a.text(l(i, "button", void 0), "drawing.toolbar.fit");
  [S, I, A].forEach((c) => {
    c.type = "button";
  }), a.attr(S, "title", "drawing.toolbar.zoomOut"), a.attr(I, "title", "drawing.toolbar.zoomIn"), a.attr(A, "title", "drawing.toolbar.fitWidth"), b.append(S, E, I, A), v.append(y, b);
  const P = l(i, "div", "drawing-stage"), L = l(i, "div", "drawing-state"), T = l(i, "div", "drawing-scroll"), M = l(i, "div", "drawing-canvas");
  T.append(M), P.append(L, T), m.append(v, P), e.replaceChildren(lt(i), m);
  const s = () => {
    w?.destroy(), w = null, delete M.dataset.drawingRendered, M.replaceChildren();
  }, u = () => ({ scale: h, label: `${Math.round(h * 100)}%`, canZoomIn: h < 3, canZoomOut: h > 0.5, canReset: h !== 1, minScale: 0.5, maxScale: 3 }), $ = () => {
    if (w) {
      w.setZoom(h), E.textContent = `${Math.round(h * 100)}%`;
      return;
    }
    o === "excalidraw" ? (M.style.transform = `scale(${h})`, M.style.transformOrigin = "top center", M.style.zoom = "") : (M.style.transform = "", M.style.transformOrigin = "", M.style.zoom = String(h)), E.textContent = `${Math.round(h * 100)}%`;
  }, C = (c) => (h = ut(c), $(), p.emit(), u()), R = () => {
    L.hidden = g === "ready", L.classList.toggle("error", g === "error"), a.bind(L, (c) => {
      c.textContent = g === "error" ? f() : a("drawing.state.loading");
    }, "textContent"), $();
  }, O = async () => {
    g = "loading", f = () => "", h = 1, s(), R();
    try {
      const c = await tt(t);
      if (x)
        return;
      if (o === "excalidraw")
        await Rt(i, c, M, a);
      else if (o === "mermaid" || o === "plantuml") {
        const { renderDiagram: N } = await import("./diagram-Cbh5VhHh.js");
        w = await N({ documentRef: i, text: c, target: M, kind: o, options: n?.options?.drawing, theme: n?.options?.theme, viewerOptions: n?.i18n || n?.options });
      } else
        await jt(i, c, M, n?.options?.drawing, a);
      if (x)
        return;
      g = "ready", R();
    } catch (c) {
      if (x)
        return;
      console.error(c), f = () => it(c, n?.options), g = "error", R();
    }
  };
  return J(m, { zoomIn: () => C(h + 0.15), zoomOut: () => C(h - 0.15), resetZoom: () => C(1), setZoom: C, getState: u, subscribe: p.subscribe }), S.addEventListener("click", () => C(h - 0.15)), I.addEventListener("click", () => C(h + 0.15)), A.addEventListener("click", () => C(1)), R(), O(), { $el: m, unmount() {
    x = !0, w?.destroy(), K(m), e.replaceChildren();
  } };
}
export {
  Wt as default,
  G as normalizeDrawioText,
  zt as sanitizeOfficialDrawioXml
};
