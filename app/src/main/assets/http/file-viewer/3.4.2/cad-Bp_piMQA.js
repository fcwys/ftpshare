import { c as Yu, ai as Hu, aS as Vu, a as Gu, B as ju, ac as qu, u as Zu, aT as Ku, b as Qu, E as Ju, C as eh, aU as na, J as ia, h as th } from "./file-viewer-word-D95NKsky.js";
import { r as nh, n as ih, a as rh, s as sh, b as oh, d as ah } from "./file-viewer-cad-BMubGllf.js";
function U(t, e, n, i) {
  return i === void 0 ? { level: t, code: e, message: n } : { level: t, code: e, message: n, source: i };
}
function Hi(t) {
  return (t ?? []).filter((e) => e.level !== "info");
}
function lh() {
  return globalThis.DecompressionStream;
}
class ec {
  async inflateRaw(e) {
    const n = lh();
    if (!n)
      throw new Error("This browser does not expose DecompressionStream. Provide a custom InflateProvider, or pre-bundle a WASM/JS inflater.");
    try {
      return await ra(e, "deflate-raw", n);
    } catch (i) {
      try {
        return await ra(e, "deflate", n);
      } catch {
        throw i instanceof Error ? i : new Error(String(i));
      }
    }
  }
}
async function ra(t, e, n) {
  const r = new Blob([t]).stream().pipeThrough(new n(e)), o = await new Response(r).arrayBuffer();
  return new Uint8Array(o);
}
const ch = new TextDecoder("utf-8");
new TextDecoder("ascii");
function tt(t) {
  return ch.decode(t);
}
function he(t) {
  const e = [], n = t.replace(/\\/g, "/");
  for (const i of n.split("/"))
    !i || i === "." || (i === ".." ? e.pop() : e.push(i));
  return e.join("/");
}
function uh(t) {
  const e = he(t), n = e.lastIndexOf("/");
  return n < 0 ? "" : e.slice(0, n);
}
function nn(t, e) {
  if (!e)
    return he(t);
  if (e.startsWith("/"))
    return he(e.slice(1));
  const n = uh(t);
  return he((n ? n + "/" : "") + e);
}
function Vi(t) {
  const e = t.indexOf(":");
  return e >= 0 ? t.slice(e + 1) : t;
}
function V(t) {
  return Vi(t.localName || t.nodeName);
}
function B(t, e) {
  return t.getAttribute(e) ?? t.getAttributeNS(null, e) ?? void 0;
}
function Pe(t) {
  return Array.from(t.childNodes).filter((e) => e.nodeType === 1);
}
function ze(t, e = "document.xml") {
  const n = sa(t);
  if (n)
    return n;
  const i = hh(t);
  if (i !== t) {
    const r = sa(i);
    if (r)
      return r;
  }
  try {
    return mh(i);
  } catch (r) {
    throw new Error(`XML parse error in ${e}: ${String(r)}`);
  }
}
function sa(t) {
  if (!(typeof DOMParser > "u"))
    try {
      const e = new DOMParser().parseFromString(t, "application/xml");
      return e.getElementsByTagName("parsererror")[0] ? void 0 : e;
    } catch {
      return;
    }
}
function hh(t) {
  let e = t;
  return e = e.replace(/\s+xmlns:(?:schemaLocation|noNamespaceSchemaLocation)\s*=\s*("[^"]*"|'[^']*')/g, ""), /\s+xsi:schemaLocation\s*=/.test(e) && !/\s+xmlns:xsi\s*=/.test(e) && (e = e.replace(/<([A-Za-z_][\w.:-]*)(?=\s|>|\/)/, '<$1 xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"')), e;
}
class gt {
  constructor(e, n) {
    this.nodeType = 1, this.childNodes = [], this.nodeName = e, this.localName = Vi(e), this.attributes = n;
  }
  get textContent() {
    return this.childNodes.map((e) => e.textContent ?? "").join("");
  }
  get children() {
    return this.childNodes.filter((e) => e instanceof gt);
  }
  getAttribute(e) {
    return this.attributes.find((n) => n.name === e || n.nodeName === e)?.value ?? null;
  }
  getAttributeNS(e, n) {
    return this.attributes.find((i) => i.localName === n)?.value ?? null;
  }
  getElementsByTagName(e) {
    const n = [], i = (r) => {
      (e === "*" || r.nodeName === e || r.localName === e) && n.push(r);
      for (const o of r.childNodes)
        o instanceof gt && i(o);
    };
    for (const r of this.childNodes)
      r instanceof gt && i(r);
    return n;
  }
}
class dh {
  constructor(e) {
    this.textContent = e, this.nodeType = 3;
  }
}
class fh {
  constructor() {
    this.nodeType = 9, this.childNodes = [];
  }
  get textContent() {
    return this.childNodes.map((e) => e.textContent ?? "").join("");
  }
  get children() {
    return this.childNodes.filter((e) => e instanceof gt);
  }
  get documentElement() {
    return this.children[0];
  }
  getElementsByTagName(e) {
    const n = [], i = (r) => {
      (e === "*" || r.nodeName === e || r.localName === e) && n.push(r);
      for (const o of r.childNodes)
        o instanceof gt && i(o);
    };
    for (const r of this.childNodes)
      r instanceof gt && i(r);
    return n;
  }
}
function mh(t) {
  const e = new fh(), n = [e];
  let i = 0;
  for (; i < t.length; ) {
    const r = t.indexOf("<", i);
    if (r < 0) {
      nr(n[n.length - 1], t.slice(i));
      break;
    }
    if (r > i && nr(n[n.length - 1], t.slice(i, r)), t.startsWith("<!--", r)) {
      const f = t.indexOf("-->", r + 4);
      if (f < 0)
        throw new Error("Unclosed XML comment.");
      i = f + 3;
      continue;
    }
    if (t.startsWith("<![CDATA[", r)) {
      const f = t.indexOf("]]>", r + 9);
      if (f < 0)
        throw new Error("Unclosed XML CDATA section.");
      nr(n[n.length - 1], t.slice(r + 9, f)), i = f + 3;
      continue;
    }
    if (t.startsWith("<?", r)) {
      const f = t.indexOf("?>", r + 2);
      if (f < 0)
        throw new Error("Unclosed XML processing instruction.");
      i = f + 2;
      continue;
    }
    if (t.startsWith("<!", r)) {
      const f = t.indexOf(">", r + 2);
      if (f < 0)
        throw new Error("Unclosed XML declaration.");
      i = f + 1;
      continue;
    }
    const o = ph(t, r + 1);
    if (o < 0)
      throw new Error("Unclosed XML tag.");
    let s = t.slice(r + 1, o).trim();
    if (i = o + 1, !s)
      continue;
    if (s[0] === "/") {
      const f = s.slice(1).trim().split(/\s+/)[0] ?? "";
      let m = n.pop();
      for (; m && m instanceof gt && m.nodeName !== f && m.localName !== Vi(f) && n.length > 0; )
        m = n.pop();
      n.length === 0 && n.push(e);
      continue;
    }
    const a = s.endsWith("/");
    a && (s = s.slice(0, -1).trim());
    const l = s.search(/\s/), c = l < 0 ? s : s.slice(0, l), u = l < 0 ? "" : s.slice(l + 1), h = new gt(c, gh(u)), d = n[n.length - 1];
    h.parentNode = d, d.childNodes.push(h), a || n.push(h);
  }
  return e;
}
function nr(t, e) {
  if (!e)
    return;
  const n = tc(e);
  n.trim().length !== 0 && t.childNodes.push(new dh(n));
}
function ph(t, e) {
  let n = "";
  for (let i = e; i < t.length; i++) {
    const r = t[i];
    if (n)
      r === n && (n = "");
    else if (r === '"' || r === "'")
      n = r;
    else if (r === ">")
      return i;
  }
  return -1;
}
function gh(t) {
  const e = [], n = /([^\s=]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g;
  let i;
  for (; i = n.exec(t); ) {
    const r = i[1], o = tc(i[2] ?? i[3] ?? "");
    e.push({ name: r, nodeName: r, localName: Vi(r), value: o });
  }
  return e;
}
function tc(t) {
  return t.replace(/&(#x[0-9a-fA-F]+|#\d+|amp|lt|gt|quot|apos);/g, (e, n) => n === "amp" ? "&" : n === "lt" ? "<" : n === "gt" ? ">" : n === "quot" ? '"' : n === "apos" ? "'" : n.startsWith("#x") ? String.fromCodePoint(Number.parseInt(n.slice(2), 16)) : n.startsWith("#") ? String.fromCodePoint(Number.parseInt(n.slice(1), 10)) : e);
}
function nc(t, e = 2048) {
  const n = Math.min(e, t.length);
  if (n === 0)
    return !0;
  let i = 0, r = 0;
  for (let o = 0; o < n; o++) {
    const s = t[o];
    if (s === 0)
      return !1;
    s === 9 || s === 10 || s === 13 || s >= 32 && s <= 126 || s >= 160 ? i++ : r++;
  }
  return i / n > 0.85 && r < 20;
}
function ic(t) {
  const e = t.split(/[?#]/)[0] ?? t, n = e.lastIndexOf("/"), i = e.lastIndexOf(".");
  return i > n ? e.slice(i + 1).toLowerCase() : "";
}
function _t(t) {
  switch (ic(t)) {
    case "png":
      return "image/png";
    case "jpg":
    case "jpeg":
      return "image/jpeg";
    case "gif":
      return "image/gif";
    case "bmp":
      return "image/bmp";
    case "tif":
    case "tiff":
      return "image/tiff";
    case "w2d":
      return "application/x-dwf-w2d";
    case "hsf":
      return "model/vnd.hsf";
    case "fpage":
      return "application/vnd.ms-package.xps-fixeddocumentsequence+xml";
    case "fdseq":
      return "application/vnd.ms-package.xps-fixeddocumentsequence+xml";
    case "fdoc":
      return "application/vnd.ms-package.xps-fixeddocument+xml";
    default:
      return;
  }
}
async function Rr(t, e) {
  const n = new Blob([t], { type: e });
  return "createImageBitmap" in globalThis ? await createImageBitmap(n) : await new Promise((i, r) => {
    const o = URL.createObjectURL(n), s = new Image();
    s.onload = () => {
      URL.revokeObjectURL(o), i(s);
    }, s.onerror = () => {
      URL.revokeObjectURL(o), r(new Error("Failed to decode image"));
    }, s.src = o;
  });
}
function _e(t) {
  const e = t.match(/[-+]?(?:\d+\.\d*|\.\d+|\d+)(?:[eE][-+]?\d+)?/g);
  return e ? e.map(Number).filter(Number.isFinite) : [];
}
const bh = 101010256, ir = 33639248, rc = 67324752;
class ls {
  constructor(e, n, i, r) {
    this.entryMap = /* @__PURE__ */ new Map(), this.cache = /* @__PURE__ */ new Map(), this.bytes = e, this.entries = n, this.archiveBase = i, this.inflater = r ?? new ec();
    for (const o of n)
      this.entryMap.set(he(o.name), o);
  }
  static open(e, n) {
    const i = new DataView(e.buffer, e.byteOffset, e.byteLength), r = sc(i);
    if (r < 0)
      throw new Error("ZIP end-of-central-directory record was not found. This is not a DWF 6+/DWFx ZIP package.");
    const o = Je(i, r + 4), s = Je(i, r + 6);
    if (o !== 0 || s !== 0)
      throw new Error("Multi-disk ZIP archives are not supported.");
    const a = Je(i, r + 10), l = et(i, r + 12), c = et(i, r + 16);
    let u = 0, h = c;
    if (et(i, h) !== ir) {
      const m = Math.max(0, r - l - 1048576);
      let p = -1;
      for (let g = r - l; g >= m; g--)
        if (g >= 0 && et(i, g) === ir) {
          p = g;
          break;
        }
      if (p < 0)
        throw new Error("ZIP central directory could not be located.");
      h = p, u = h - c;
    }
    const d = [];
    let f = h;
    for (let m = 0; m < a; m++) {
      if (et(i, f) !== ir)
        throw new Error(`Bad central directory signature at ${f}.`);
      const p = Je(i, f + 8), g = Je(i, f + 10), y = Je(i, f + 12), b = Je(i, f + 14), x = et(i, f + 16), w = et(i, f + 20), v = et(i, f + 24), C = Je(i, f + 28), M = Je(i, f + 30), E = Je(i, f + 32), T = et(i, f + 42), L = e.subarray(f + 46, f + 46 + C), N = e.subarray(f + 46 + C + M, f + 46 + C + M + E), S = he(oa(L, p)), I = oa(N, p);
      S.endsWith("/") || d.push({ name: S, compressedSize: w, uncompressedSize: v, compressionMethod: g, crc32: x, localHeaderOffset: T, centralHeaderOffset: f - u, flags: p, lastModTime: y, lastModDate: b, comment: I }), f += 46 + C + M + E;
    }
    return new ls(e, d, u, n);
  }
  has(e) {
    return this.entryMap.has(he(e));
  }
  get(e) {
    return this.entryMap.get(he(e));
  }
  find(e) {
    return this.entries.find(e);
  }
  findAll(e) {
    return this.entries.filter(e);
  }
  async read(e) {
    const n = typeof e == "string" ? this.get(e) : e;
    if (!n)
      throw new Error(`ZIP entry not found: ${e}`);
    const i = this.cache.get(n.name);
    if (i)
      return i;
    const r = new DataView(this.bytes.buffer, this.bytes.byteOffset, this.bytes.byteLength), o = this.archiveBase + n.localHeaderOffset;
    if (et(r, o) !== rc)
      throw new Error(`Bad local header signature for ${n.name}.`);
    const s = Je(r, o + 26), a = Je(r, o + 28), l = o + 30 + s + a, c = this.bytes.subarray(l, l + n.compressedSize);
    let u;
    if (n.compressionMethod === 0)
      u = c.slice();
    else if (n.compressionMethod === 8)
      u = await this.inflater.inflateRaw(c);
    else
      throw new Error(`Unsupported ZIP compression method ${n.compressionMethod} for ${n.name}.`);
    if (n.uncompressedSize !== 0 && u.byteLength !== n.uncompressedSize && n.uncompressedSize < 4294967295)
      throw new Error(`ZIP entry size mismatch for ${n.name}: expected ${n.uncompressedSize}, got ${u.byteLength}.`);
    return this.cache.set(n.name, u), u;
  }
}
function yh(t) {
  if (t.byteLength < 22)
    return !1;
  const e = new DataView(t.buffer, t.byteOffset, t.byteLength);
  return et(e, 0) === rc ? !0 : sc(e) >= 0;
}
function sc(t) {
  const e = Math.max(0, t.byteLength - 65535 - 22);
  for (let n = t.byteLength - 22; n >= e; n--)
    if (et(t, n) === bh)
      return n;
  return -1;
}
function oa(t, e) {
  return (e & 2048) !== 0 ? tt(t) : Array.from(t, (n) => String.fromCharCode(n)).join("");
}
function Je(t, e) {
  return t.getUint16(e, !0);
}
function et(t, e) {
  return t.getUint32(e, !0);
}
async function xh(t) {
  const e = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), i = [];
  if (t.has("[Content_Types].xml")) {
    const s = ze(tt(await t.read("[Content_Types].xml")), "[Content_Types].xml");
    for (const a of Array.from(s.documentElement.children)) {
      const l = V(a);
      if (l === "Default") {
        const c = a.getAttribute("Extension")?.toLowerCase(), u = a.getAttribute("ContentType");
        c && u && n.set(c, u);
      } else if (l === "Override") {
        const c = he((a.getAttribute("PartName") ?? "").replace(/^\//, "")), u = a.getAttribute("ContentType");
        c && u && (e.set(c, u), i.push({ partName: c, contentType: u }));
      }
    }
  }
  const r = /* @__PURE__ */ new Map();
  return {
    zip: t,
    contentTypes: e,
    defaults: n,
    overrides: i,
    relationships: r,
    resources: t.entries.map((s) => ({ path: s.name, mediaType: aa(e, n, s.name), size: s.uncompressedSize })),
    readText: async (s) => tt(await t.read(he(s))),
    readBytes: async (s) => t.read(he(s)),
    getContentType: (s) => aa(e, n, s),
    getRelationships: async (s = "") => {
      const a = he(s), l = r.get(a);
      if (l)
        return l;
      const c = wh(a);
      if (!t.has(c))
        return r.set(a, []), [];
      const u = tt(await t.read(c)), h = ze(u, c), d = [];
      for (const f of Array.from(h.documentElement.children)) {
        if (V(f) !== "Relationship")
          continue;
        const m = f.getAttribute("Id") ?? "", p = f.getAttribute("Type") ?? "", g = f.getAttribute("Target") ?? "", y = f.getAttribute("TargetMode") ?? void 0;
        !m || !g || d.push({ id: m, type: p, target: g, targetMode: y, source: a, resolvedTarget: y === "External" ? g : nn(a, g) });
      }
      return r.set(a, d), d;
    }
  };
}
function wh(t) {
  const e = he(t);
  if (!e)
    return "_rels/.rels";
  const n = e.lastIndexOf("/");
  return n < 0 ? `_rels/${e}.rels` : `${e.slice(0, n)}/_rels/${e.slice(n + 1)}.rels`;
}
function aa(t, e, n) {
  const i = he(n), r = t.get(i);
  if (r)
    return r;
  const o = i.lastIndexOf(".");
  if (o >= 0)
    return e.get(i.slice(o + 1).toLowerCase());
}
function Li(t, e, n, i) {
  return {
    ...t,
    pages: e.map((r) => ({ id: r.id, name: r.name, kind: r.kind, width: r.width, height: r.height, sourcePath: r.sourcePath, diagnostics: r.diagnostics })),
    pageData: e,
    zip: n,
    opc: i
  };
}
const la = 1, ca = 4, vh = 16, Ch = 32, Mh = 64, Sh = 128, kh = 1, Nh = 2, Ph = 4, Eh = 8, Ah = 1, ua = 4, Th = 5, Ih = 1, Fh = 2, Lh = 4, Dh = 8, _h = 16, Rh = 32, Bh = 64, Oh = 128, oc = 0, ac = 1, Br = 2, lc = 3, cc = 4, $h = 5, Wh = 6, Ie = -2139062144, Or = -2139062145, uc = -2139062146;
async function Uh(t, e = {}) {
  const n = [], i = await Xh(t, n, e.sourcePath), r = [], o = /* @__PURE__ */ new Set(), s = e.maxMeshes ?? 1e4, a = e.maxTriangles ?? 1e7;
  let l = 0, c = 0;
  for (let h = 0; h < i.length && r.length < s && c < a; h++)
    if (i[h] === 83)
      try {
        const d = Yh(i, h, r.length + 1);
        if (!d)
          continue;
        const f = `${d.sourceStart}:${d.sourceEnd}`;
        if (o.has(f))
          continue;
        o.add(f), r.push(d), c += d.triangleCount, h = Math.max(h, d.sourceEnd - 1);
      } catch (d) {
        const f = String(d);
        /edgebreaker/i.test(f) && l++;
      }
  l > 0 && n.push(U("warning", "W3D_EDGEBREAKER_PARTIAL", `${l} connectivity-compressed shell candidate(s) were skipped.`, e.sourcePath)), r.length === 0 && n.push(U("error", "W3D_NO_MESHES", "No renderable W3D shell meshes were decoded.", e.sourcePath));
  const u = nd(r);
  return {
    kind: "w3d-model",
    title: e.title ?? "3D Model",
    meshes: r,
    bounds: u,
    diagnostics: n,
    sourcePath: e.sourcePath,
    stats: {
      meshCount: r.length,
      vertexCount: r.reduce((h, d) => h + d.vertexCount, 0),
      triangleCount: r.reduce((h, d) => h + d.triangleCount, 0),
      decodedBytes: i.byteLength,
      edgeCount: r.reduce((h, d) => h + Math.floor((d.edgeIndices?.length ?? 0) / 2), 0),
      materialCount: 0,
      textureCount: 0,
      pmiCount: 0,
      nodeCount: 0
    }
  };
}
async function Xh(t, e, n) {
  const i = new ec();
  for (let r = 0; r + 6 < t.length; r++) {
    if (t[r] !== 120)
      continue;
    const o = t[r + 1];
    if (o !== 1 && o !== 94 && o !== 156 && o !== 218)
      continue;
    const s = t.subarray(r), a = zh(s), l = [];
    a.length > 6 && l.push({ label: "raw-deflate-body", data: a.subarray(2, a.length - 4) }), s.length > 2 && l.push({ label: "raw-deflate-body-with-trailer", data: s.subarray(2) }), l.push({ label: "zlib-trimmed", data: a }), a.length !== s.length && l.push({ label: "zlib-with-padding", data: s });
    for (const c of l)
      try {
        return await i.inflateRaw(c.data);
      } catch {
      }
  }
  return t;
}
function zh(t) {
  let e = t.length;
  for (; e > 0 && t[e - 1] === 0; )
    e--;
  return e === t.length ? t : t.subarray(0, e);
}
function Yh(t, e, n) {
  const i = dc(t, e + 1), r = In(i);
  let o = 0;
  if ((r & Sh) !== 0 && (o = sd(i)), (r & Ch) !== 0 || ((r & vh) === 0 && me(i), In(i), (o & (kh | Nh)) !== 0))
    return;
  const a = (r & (la | Mh)) !== 0 ? In(i) : ua;
  let l, c, u;
  if (a === Th) {
    const m = me(i);
    if (m <= 0 || i.pos + m > t.length || m > 1e8)
      throw new Error("Bad edgebreaker block length.");
    const p = t.subarray(i.pos, i.pos + m);
    i.pos += m;
    const g = Hh(p);
    if ((r & la) === 0) {
      const y = g.pointCount * 3;
      if (i.pos + y * 4 > t.length)
        throw new Error("Edgebreaker shell has no following full-resolution vertex array.");
      l = da(t, i.pos, y), i.pos += y * 4;
    } else
      throw new Error("edgebreaker quantized-point reconstruction is not enabled for this shell.");
    if (c = ki(g.faces, g.pointCount), u = `edgebreaker-v${p[0] ?? 0}`, c.length < 3)
      throw new Error("Empty edgebreaker face list.");
  } else if (a === ua) {
    const m = me(i);
    if (m <= 0 || m > 1e7)
      throw new Error("Bad uncompressed shell point count.");
    l = da(t, i.pos, m * 3), i.pos += m * 3 * 4;
    const p = ha(i, m, (r & ca) !== 0, !1);
    c = ki(p.indices, m), u = "uncompressed";
  } else if (a === Ah) {
    const m = me(i);
    if (m <= 0 || m > 1e7)
      throw new Error("Bad compressed shell point count.");
    const p = (o & Eh) === 0 ? hc(i, 6) : [0, 0, 0, 1, 1, 1], g = In(i), y = me(i);
    if (y <= 0 || i.pos + y > t.length)
      throw new Error("Bad compressed shell point payload length.");
    l = Qh(t.subarray(i.pos, i.pos + y), m, g, p), i.pos += y;
    const b = ha(i, m, (r & ca) !== 0, (o & Ph) !== 0);
    c = ki(b.indices, m), u = `quantized-${g}`;
  } else
    throw new Error(`Unsupported W3D shell compression scheme ${a}.`);
  if (c.length < 3 || l.length < 9)
    return;
  const h = Jh(l, c), d = ed(l, c), f = id(l);
  return {
    id: `w3d-mesh-${n}`,
    name: `Mesh ${n}`,
    positions: l,
    normals: h,
    indices: c,
    edgeIndices: d,
    vertexCount: Math.floor(l.length / 3),
    triangleCount: Math.floor(c.length / 3),
    bounds: f,
    color: rd(n),
    sourceStart: e,
    sourceEnd: i.pos,
    decodeKind: u
  };
}
function Hh(t) {
  if (t.byteLength < 24)
    throw new Error("Edgebreaker block is too short.");
  const e = new DataView(t.buffer, t.byteOffset, t.byteLength), n = t[0], i = t[1], r = t[2], o = t[3], s = e.getInt32(4, !0), a = e.getInt32(8, !0);
  e.getInt32(12, !0);
  const l = e.getInt32(16, !0);
  if (e.getInt32(20, !0), n < 0 || n > 2 || i !== 0 || r < 0 || r > 3 || o < 0 || o > 3)
    throw new Error("Unsupported edgebreaker header.");
  if (s <= 0 || a < 0 || l <= 0)
    throw new Error("Invalid edgebreaker sizes.");
  let c = n >= 1 ? 24 : 20;
  const u = t.subarray(c, c + s);
  if (c += s + fa(c + s), c + a > t.length)
    throw new Error("Invalid edgebreaker MTable offset.");
  const h = Vh(t.subarray(c, c + a));
  c += a + fa(c + a);
  const d = Gh(u, h), f = qh(d.opcodePointCount, h, d.faces), m = [];
  for (const b of f)
    m.push(b[1], b[2], b[3]);
  const p = m.reduce((b, x) => Math.max(b, x), -1), g = m.reduce((b, x) => Math.min(b, x), l);
  if (g < 0 || p >= l)
    throw new Error(`Edgebreaker face index range ${g}..${p} is outside point count ${l}.`);
  const y = [];
  return { pointCount: l, faces: m, triangleCount: m.length / 3, diagnostics: y };
}
function Vh(t) {
  const e = dc(t, 0), n = me(e), i = (n & Ih) !== 0 ? me(e) : 0, r = (n & Fh) !== 0 ? me(e) : 0, o = (n & Lh) !== 0 ? r : 0, s = (n & Dh) !== 0 ? me(e) : 0, a = (n & _h) !== 0 ? me(e) : 0, l = lr(e, i), c = lr(e, r), u = lr(e, o), h = [];
  let d = 0;
  for (let b = 0; b < s; b++)
    d += me(e), h.push(d);
  const f = [], m = /* @__PURE__ */ new Map();
  d = 0;
  for (let b = 0; b < a; b += 2) {
    const x = me(e) + d;
    d = x;
    const w = me(e);
    f.push(x, w), m.set(x, w);
  }
  const p = (n & Rh) !== 0 ? hc(e, 6) : void 0, g = (n & Bh) !== 0 ? [me(e), me(e), me(e)] : [11, 11, 11], y = (n & Oh) !== 0 ? [me(e), me(e), me(e)] : [11, 11, 11];
  return { flags: n, mlengths: l, m2stackoffsets: c, m2gateoffsets: u, dummies: h, patches: f, patchMap: m, bounding: p, quantization: g, normalQuantization: y };
}
function Gh(t, e) {
  const n = Array.from(t), i = [];
  let r = 0, o = 0;
  for (; o < n.length; ) {
    const { ecount: s, offsets: a } = jh(n, o, e);
    if (s <= 0)
      throw new Error(`Invalid edgebreaker boundary loop length ${s}.`);
    const l = [], c = [], u = [], h = [], d = [];
    for (let b = 0; b < s; b++)
      c[b] = b - 1, l[b] = b + 1, u[b] = r++, h[b] = Ie;
    c[0] = s - 1, l[s - 1] = 0;
    let f = 0, m = 0, p = s;
    const g = [], y = [];
    for (; ; ) {
      for (y.length === 0 && y.push(p++); p + 2 >= l.length; )
        l.push(0), c.push(0), u.push(0), h.push(Ie);
      const b = d.length;
      d.push({ start: 0, twin: Ie }, { start: 0, twin: Ie }, { start: 0, twin: Ie });
      const x = [3, u[f], u[l[f]], -1];
      h[f] !== Ie && h[f] >= 0 && h[f] < d.length && (d[h[f]].twin = b), d[b].twin = h[f], d[b].start = u[f], d[b + 1].start = u[l[f]];
      const w = n[o++];
      if (w === oc) {
        x[3] = r, d[b + 1].twin = Ie, d[b + 2].twin = Ie, d[b + 2].start = r;
        const v = y.pop();
        l[c[f]] = v, c[v] = c[f], l[v] = f, c[f] = v, u[v] = u[f], u[f] = r, h[f] = b + 1, h[v] = b + 2, r++;
      } else if (w === ac)
        x[3] = u[c[f]], d[b + 1].twin = Ie, d[b + 2].twin = h[c[f]], h[c[f]] !== Ie && h[c[f]] >= 0 && h[c[f]] < d.length && (d[h[c[f]]].twin = b + 2), d[b + 2].start = u[c[f]], u[f] = u[c[f]], y.push(c[f]), c[f] = c[c[f]], l[c[f]] = f, h[f] = b + 1;
      else if (w === Br)
        if (x[3] = u[c[f]], d[b + 1].twin = h[l[f]], h[l[f]] !== Ie && h[l[f]] >= 0 && h[l[f]] < d.length && (d[h[l[f]]].twin = b + 1), d[b + 2].twin = h[c[f]], h[c[f]] !== Ie && h[c[f]] >= 0 && h[c[f]] < d.length && (d[h[c[f]]].twin = b + 2), d[b + 2].start = u[c[f]], y.push(f, c[f], l[f]), $r(x) && i.push(x), g.length > 0)
          f = g.pop();
        else
          break;
      else if (w === lc)
        x[3] = u[l[l[f]]], d[b + 1].twin = h[l[f]], h[l[f]] !== Ie && h[l[f]] >= 0 && h[l[f]] < d.length && (d[h[l[f]]].twin = b + 1), d[b + 2].twin = Ie, d[b + 2].start = u[l[l[f]]], y.push(l[f]), l[f] = l[l[f]], c[l[f]] = f, h[f] = b + 2;
      else if (w === cc) {
        let v = f;
        const C = (a[m] ?? 0) + 1;
        for (let E = 0; E < C; E++)
          v = l[v];
        x[3] = u[l[v]], d[b + 1].twin = Ie, d[b + 2].twin = Ie, d[b + 2].start = u[l[v]], m++;
        const M = y.pop();
        g.push(M), l[c[f]] = M, c[M] = c[f], l[M] = l[v], c[l[v]] = M, h[M] = b + 2, u[M] = u[f], u[f] = u[l[v]], h[f] = b + 1, c[f] = v, l[v] = f;
      } else
        throw new Error(`Unsupported edgebreaker opcode ${w}.`);
      if (w !== Br)
        if ($r(x))
          i.push(x);
        else
          throw new Error("Invalid edgebreaker triangle.");
      if (o >= n.length)
        break;
    }
  }
  return { faces: i, opcodePointCount: r };
}
function jh(t, e, n) {
  let i = 0, r = 0, o = 0, s = 0;
  const a = [], l = [], c = [];
  for (let u = e; u < t.length; u++) {
    const h = t[u];
    if (h === oc)
      i -= 1;
    else if (h === ac)
      i += 1;
    else if (h === Br)
      if (i += 3, a.length > 0) {
        const d = l.pop();
        c[d] = i - 2 - a.pop();
      } else
        break;
    else if (h === lc)
      i += 1;
    else if (h === cc)
      i -= 1, l.push(r), a.push(i), c[r] = 0, r++;
    else if (h === $h) {
      const d = n.mlengths[o++] ?? 0;
      i -= d + 1;
    } else if (h === Wh)
      n.mlengths[s], i -= 1, s++;
    else
      throw new Error(`Bad edgebreaker opcode ${h}.`);
  }
  return { ecount: i, offsets: c };
}
function qh(t, e, n) {
  const i = new Int32Array(t);
  for (const s of e.dummies)
    s >= 0 && s < t && (i[s] = Or);
  for (let s = 0; s + 1 < e.patches.length; s += 2) {
    const a = e.patches[s];
    a >= 0 && a < t && i[a] !== Or && (i[a] = uc);
  }
  let r = 0;
  for (let s = 0; s < t; s++)
    i[s] < 0 ? r++ : i[s] = r;
  const o = [];
  for (const s of n) {
    const a = s[1], l = s[2], c = s[3];
    if (sr(a, i) || sr(l, i) || sr(c, i))
      continue;
    const u = [3, rr(a, i, e), rr(l, i, e), rr(c, i, e)];
    $r(u) && o.push(u);
  }
  return o;
}
function rr(t, e, n) {
  return e[t] === uc ? n.patchMap.get(t) ?? t : t - e[t];
}
function sr(t, e) {
  return t < 0 || t >= e.length || e[t] === Or;
}
function $r(t) {
  return t[1] !== t[2] && t[2] !== t[3] && t[3] !== t[1] && t[1] >= 0 && t[2] >= 0 && t[3] >= 0;
}
function ha(t, e, n, i) {
  In(t);
  const r = me(t);
  if (r <= 0 || t.pos + r > t.bytes.length)
    throw new Error("Bad compressed face-list payload length.");
  const o = t.bytes.subarray(t.pos, t.pos + r);
  t.pos += r;
  const s = Zh(o, i);
  return { indices: Kh(s, e, n), values: s };
}
function Zh(t, e) {
  if (t.length < 2)
    throw new Error("Face payload is too short.");
  const n = t[0], i = n / 8;
  if (i !== 1 && i !== 2 && i !== 4)
    throw new Error(`Unsupported face-list sample width ${n}.`);
  const r = [], o = new DataView(t.buffer, t.byteOffset, t.byteLength);
  for (let s = 1; s + i <= t.length; s += i)
    i === 1 ? r.push(e ? o.getInt8(s) : o.getUint8(s)) : i === 2 ? r.push(e ? o.getInt16(s, !0) : o.getUint16(s, !0)) : r.push(e ? o.getInt32(s, !0) : o.getUint32(s, !0));
  return r;
}
function Kh(t, e, n) {
  const i = [];
  let r = 0;
  for (; r < t.length; ) {
    const o = t[r++], s = Math.abs(o);
    if (s < 3 || r + s > t.length)
      throw new Error("Invalid face list run.");
    const a = t.slice(r, r + s);
    if (r += s, a.some((l) => l < 0 || l >= e))
      throw new Error("Face index out of range.");
    if (n)
      if (o > 0)
        for (let l = 2; l < a.length; l++)
          (l & 1) === 0 ? i.push(a[l - 2], a[l - 1], a[l]) : i.push(a[l - 1], a[l - 2], a[l]);
      else
        for (let l = 2; l < a.length; l++)
          i.push(a[0], a[l - 1], a[l]);
    else if (o > 0)
      for (let l = 2; l < a.length; l++)
        i.push(a[0], a[l - 1], a[l]);
  }
  return i;
}
function Qh(t, e, n, i) {
  if (n === 8) {
    if (t.length < e * 3)
      throw new Error("Short 8-bit quantized point payload.");
    const a = new Float32Array(e * 3);
    for (let l = 0; l < e; l++)
      for (let c = 0; c < 3; c++) {
        const u = t[l * 3 + c], h = i[c], d = i[c + 3];
        a[l * 3 + c] = u === 255 ? d : h + (d - h) * (u / 255);
      }
    return a;
  }
  const r = new Float32Array(e * 3);
  let o = 0;
  const s = (1 << n) - 1;
  for (let a = 0; a < e * 3; a++) {
    let l = 0;
    for (let d = 0; d < n; d++) {
      const f = t[o >> 3] ?? 0;
      l = l << 1 | f >> 7 - (o & 7) & 1, o++;
    }
    const c = a % 3, u = i[c], h = i[c + 3];
    r[a] = l === s ? h : u + (h - u) * (l / s);
  }
  return r;
}
function ki(t, e) {
  return e <= 65535 ? new Uint16Array(t) : new Uint32Array(t);
}
function Jh(t, e) {
  const n = new Float32Array(t.length);
  for (let i = 0; i + 2 < e.length; i += 3) {
    const r = e[i] * 3, o = e[i + 1] * 3, s = e[i + 2] * 3, a = t[r], l = t[r + 1], c = t[r + 2], u = t[o], h = t[o + 1], d = t[o + 2], f = t[s], m = t[s + 1], p = t[s + 2], g = u - a, y = h - l, b = d - c, x = f - a, w = m - l, v = p - c, C = y * v - b * w, M = b * x - g * v, E = g * w - y * x;
    n[r] = (n[r] ?? 0) + C, n[r + 1] = (n[r + 1] ?? 0) + M, n[r + 2] = (n[r + 2] ?? 0) + E, n[o] = (n[o] ?? 0) + C, n[o + 1] = (n[o + 1] ?? 0) + M, n[o + 2] = (n[o + 2] ?? 0) + E, n[s] = (n[s] ?? 0) + C, n[s + 1] = (n[s + 1] ?? 0) + M, n[s + 2] = (n[s + 2] ?? 0) + E;
  }
  for (let i = 0; i < n.length; i += 3) {
    const r = n[i], o = n[i + 1], s = n[i + 2], a = Math.hypot(r, o, s) || 1;
    n[i] = r / a, n[i + 1] = o / a, n[i + 2] = s / a;
  }
  return n;
}
function ed(t, e, n = Math.PI / 5) {
  if (e.length < 3)
    return;
  const i = [], r = /* @__PURE__ */ new Map();
  for (let l = 0, c = 0; l + 2 < e.length; l += 3, c++) {
    const u = e[l], h = e[l + 1], d = e[l + 2], f = td(t, u, h, d);
    i.push(f), or(r, u, h, c), or(r, h, d, c), or(r, d, u, c);
  }
  const o = Math.cos(n), s = [];
  for (const l of r.values())
    if (l.tris.length === 1)
      s.push(l.a, l.b);
    else if (l.tris.length >= 2) {
      let c = !1;
      for (let u = 0; u < l.tris.length && !c; u++)
        for (let h = u + 1; h < l.tris.length; h++) {
          const d = i[l.tris[u]], f = i[l.tris[h]];
          if (d[0] * f[0] + d[1] * f[1] + d[2] * f[2] < o) {
            c = !0;
            break;
          }
        }
      c && s.push(l.a, l.b);
    }
  if (s.length === 0)
    return;
  const a = Math.floor(t.length / 3);
  return ki(s, a);
}
function td(t, e, n, i) {
  const r = e * 3, o = n * 3, s = i * 3, a = t[r], l = t[r + 1], c = t[r + 2], u = t[o], h = t[o + 1], d = t[o + 2], f = t[s], m = t[s + 1], p = t[s + 2], g = u - a, y = h - l, b = d - c, x = f - a, w = m - l, v = p - c;
  let C = y * v - b * w, M = b * x - g * v, E = g * w - y * x;
  const T = Math.hypot(C, M, E) || 1;
  return C /= T, M /= T, E /= T, [C, M, E];
}
function or(t, e, n, i) {
  const r = Math.min(e, n), o = Math.max(e, n), s = `${r}:${o}`;
  let a = t.get(s);
  a || (a = { a: r, b: o, tris: [] }, t.set(s, a)), a.tris.push(i);
}
function nd(t) {
  if (t.length === 0)
    return { min: [0, 0, 0], max: [1, 1, 1], center: [0.5, 0.5, 0.5], radius: 1 };
  const e = [1 / 0, 1 / 0, 1 / 0], n = [-1 / 0, -1 / 0, -1 / 0];
  for (const o of t)
    for (let s = 0; s < 3; s++)
      e[s] = Math.min(e[s], o.bounds.min[s]), n[s] = Math.max(n[s], o.bounds.max[s]);
  const i = [(e[0] + n[0]) / 2, (e[1] + n[1]) / 2, (e[2] + n[2]) / 2], r = Math.max(1e-6, Math.hypot(n[0] - i[0], n[1] - i[1], n[2] - i[2]));
  return { min: e, max: n, center: i, radius: r };
}
function id(t) {
  const e = [1 / 0, 1 / 0, 1 / 0], n = [-1 / 0, -1 / 0, -1 / 0];
  for (let i = 0; i < t.length; i += 3) {
    const r = t[i], o = t[i + 1], s = t[i + 2];
    r < e[0] && (e[0] = r), o < e[1] && (e[1] = o), s < e[2] && (e[2] = s), r > n[0] && (n[0] = r), o > n[1] && (n[1] = o), s > n[2] && (n[2] = s);
  }
  return { min: e, max: n };
}
function rd(t) {
  const e = t * 0.61803398875 % 1, n = 0.34, i = 0.62, r = i + n - i * n, o = 2 * i - r;
  return [ar(o, r, e + 1 / 3), ar(o, r, e), ar(o, r, e - 1 / 3)];
}
function ar(t, e, n) {
  return n < 0 && (n += 1), n > 1 && (n -= 1), n < 1 / 6 ? t + (e - t) * 6 * n : n < 1 / 2 ? e : n < 2 / 3 ? t + (e - t) * (2 / 3 - n) * 6 : t;
}
function da(t, e, n) {
  if (e + n * 4 > t.length)
    throw new Error("Float array exceeds W3D stream length.");
  const i = new Float32Array(n), r = new DataView(t.buffer, t.byteOffset + e, n * 4);
  for (let o = 0; o < n; o++)
    i[o] = r.getFloat32(o * 4, !0);
  return i;
}
function hc(t, e) {
  const n = [];
  for (let i = 0; i < e; i++)
    n.push(od(t));
  return n;
}
function lr(t, e) {
  const n = [];
  for (let i = 0; i < e; i++)
    n.push(me(t));
  return n;
}
function dc(t, e = 0) {
  return { bytes: t, pos: e, view: new DataView(t.buffer, t.byteOffset, t.byteLength) };
}
function In(t) {
  if (t.pos >= t.bytes.length)
    throw new Error("Unexpected end of W3D stream.");
  return t.bytes[t.pos++];
}
function sd(t) {
  const e = t.view.getUint16(t.pos, !0);
  return t.pos += 2, e;
}
function me(t) {
  const e = t.view.getInt32(t.pos, !0);
  return t.pos += 4, e;
}
function od(t) {
  const e = t.view.getFloat32(t.pos, !0);
  return t.pos += 4, e;
}
function fa(t) {
  return 3 - (t - 1) % 4;
}
async function ad(t, e, n) {
  const i = t.diagnostics;
  t.metadata ?? (t.metadata = {}), t.materials ?? (t.materials = []), t.textures ?? (t.textures = []), t.sceneTree ?? (t.sceneTree = []), t.pmi ?? (t.pmi = []), t.views ?? (t.views = []), t.animations ?? (t.animations = []), await ld(t, e, n, i);
  const r = e.find((h) => /descriptor/i.test(h.role ?? "") || /descriptor\.xml$/i.test(h.path));
  if (r && n.zip.has(r.path))
    try {
      cd(t, tt(await n.readBytes(r.path)), r.path);
    } catch (h) {
      i.push(U("warning", "EMODEL_DESCRIPTOR_PARSE_FAILED", `Failed to parse eModel descriptor: ${String(h)}`, r.path));
    }
  const o = e.find((h) => /content\s+definition/i.test(h.role ?? "")), s = o && n.zip.has(o.path) ? hd(t, tt(await n.readBytes(o.path)), o.path, i) : [], a = e.find((h) => /content\s+presentation/i.test(h.role ?? "")), l = /* @__PURE__ */ new Map();
  let c = /* @__PURE__ */ new Map();
  if (a && n.zip.has(a.path))
    try {
      const { nodes: h, pmi: d, views: f, animations: m, materials: p } = dd(tt(await n.readBytes(a.path)), a.path, l);
      c = p, t.sceneTree = h, t.pmi = d, t.views = pc(t.views ?? [], f), t.animations = m;
      const g = new Map((t.materials ?? []).map((y) => [y.id, y]));
      for (const y of p.values())
        g.set(y.id, md(y, t.textures ?? []));
      t.materials = Array.from(g.values());
    } catch (h) {
      i.push(U("warning", "EMODEL_PRESENTATION_PARSE_FAILED", `Failed to parse eModel presentation: ${String(h)}`, a.path));
    }
  pd(t, s, l, c);
  const u = bc(t.sceneTree ?? []);
  (t.views?.length ?? 0) > 0 && !t.initialView && (t.initialView = t.views[0]), t.stats.materialCount = t.materials?.length ?? 0, t.stats.textureCount = t.textures?.length ?? 0, t.stats.pmiCount = t.pmi?.length ?? 0, t.stats.nodeCount = u;
}
async function ld(t, e, n, i) {
  const r = [];
  for (const o of e.filter((s) => /texture/i.test(s.role ?? "") || /texture/i.test(s.title ?? ""))) {
    if (!n.zip.has(o.path))
      continue;
    let s, a;
    try {
      const l = wd(await n.readBytes(o.path));
      s = l?.width, a = l?.height;
    } catch (l) {
      i.push(U("warning", "EMODEL_TEXTURE_SIZE_FAILED", `Failed to read texture size: ${String(l)}`, o.path));
    }
    r.push({ id: o.path, name: yc(o.title) ?? xd(o.path), path: o.path, mediaType: o.mediaType, width: s, height: a, role: o.role });
  }
  if (t.textures = r, r.length > 0) {
    const o = r.find((s) => /thread/i.test(s.name ?? "")) ?? r.find((s) => !/environment/i.test(s.name ?? "")) ?? r[0];
    if (o) {
      const s = { id: "dwfx-default-textured", name: "DWFx default material", color: [0.72, 0.74, 0.78], textureId: o.id, roughness: 0.6, metalness: 0.03, doubleSided: !0, source: o.path };
      t.materials = [s];
    }
  }
}
function cd(t, e, n) {
  const i = ze(e, n), r = i.documentElement;
  if (r) {
    const a = Array.from(r.getElementsByTagName("*")).find((c) => V(c) === "Units")?.getAttribute("type");
    a && (t.metadata.units = a);
    const l = r.getAttribute("name");
    l && (t.metadata.spaceName = l);
  }
  for (const s of Array.from(i.getElementsByTagName("*")).filter((a) => V(a) === "Property")) {
    const a = s.getAttribute("name"), l = s.getAttribute("value");
    a && l && (t.metadata[a] = l);
  }
  const o = ud(t.metadata);
  o && (t.views = pc(t.views ?? [], [o]), t.initialView = o);
}
function ud(t) {
  const e = si(t._ViewCubeHomeCameraPosition), n = si(t._ViewCubeHomeCameraTarget), i = si(t._ViewCubeHomeCameraUpVector), r = si(t._ViewCubeHomeCameraField);
  if (!(!e && !n && !i))
    return { id: "descriptor-home-view", label: "Home", camera: { position: e, target: n, up: i, field: r, projection: t._ViewCubeHomeCameraProjection === "1" ? "perspective" : "orthographic" } };
}
function hd(t, e, n, i) {
  try {
    const r = ze(e, n), o = [];
    for (const s of Array.from(r.getElementsByTagName("*")).filter((a) => V(a) === "Instance")) {
      const a = s.getAttribute("id") ?? "";
      a && o.push({ id: a, renderableRef: s.getAttribute("renderableRef") ?? void 0, node: s.getAttribute("node") ?? void 0, geometricVariation: s.getAttribute("geometricVariation") ?? void 0 });
    }
    return t.metadata.contentInstanceCount = String(o.length), o;
  } catch (r) {
    return i.push(U("warning", "EMODEL_CONTENTDEF_PARSE_FAILED", `Failed to parse eModel content definition: ${String(r)}`, n)), [];
  }
}
function dd(t, e, n) {
  const i = ze(t, e), r = Array.from(i.getElementsByTagName("*")).filter((u) => V(u) === "View"), o = [];
  for (const u of r) {
    const h = fc(u);
    for (const d of h)
      o.push(Wr(d, n));
  }
  if (o.length === 0)
    for (const u of Array.from(i.getElementsByTagName("*")).filter((h) => V(h) === "ReferenceNode" && !bd(h)))
      o.push(Wr(u, n));
  const s = [];
  for (const u of Array.from(i.getElementsByTagName("*")).filter((h) => /ModelViewNode|View/i.test(V(h)))) {
    const h = u.getAttribute("id") ?? `view-${s.length + 1}`, d = u.getAttribute("label") ?? u.getAttribute("name") ?? h, f = Di(u).find((p) => V(p) === "Camera") ?? Array.from(u.getElementsByTagName("*")).find((p) => V(p) === "Camera"), m = f ? gd(f) : void 0;
    (m || /ModelViewNode/i.test(V(u))) && s.push({ id: h, label: d, camera: m });
  }
  const a = [];
  for (const u of Array.from(i.getElementsByTagName("*"))) {
    const h = V(u);
    /PMI|Markup|Dimension|Annotation|Callout|Leader|Note/i.test(h) && a.push({ id: u.getAttribute("id") ?? `pmi-${a.length + 1}`, type: /Leader/i.test(h) ? "leader" : /Text|Note|Dimension/i.test(h) ? "text" : "markup", label: u.getAttribute("label") ?? u.getAttribute("name") ?? h, text: u.getAttribute("text") ?? u.textContent?.trim() ?? void 0, targetRef: u.getAttribute("contentElementRefs") ?? u.getAttribute("target") ?? void 0, properties: mc(u) });
  }
  const l = [];
  for (const u of Array.from(i.getElementsByTagName("*")).filter((h) => /Animation|Sequence|Timeline/i.test(V(h))))
    l.push({ id: u.getAttribute("id") ?? `animation-${l.length + 1}`, name: u.getAttribute("label") ?? u.getAttribute("name") ?? V(u), targetRef: u.getAttribute("target") ?? void 0 });
  const c = fd(i);
  return { nodes: o, pmi: a, views: gc(s), animations: l, materials: c };
}
function fd(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of Array.from(t.getElementsByTagName("*")).filter((i) => V(i) === "InstanceAttributes")) {
    const i = n.getAttribute("id");
    if (!i)
      continue;
    const r = Di(n).find((d) => V(d) === "Color") ?? Array.from(n.getElementsByTagName("*")).find((d) => V(d) === "Color");
    if (!r)
      continue;
    const o = Array.from(r.getElementsByTagName("*")).find((d) => V(d) === "Channel" && /diffuse/i.test(d.getAttribute("type") ?? "")), s = Array.from(r.getElementsByTagName("*")).find((d) => V(d) === "Channel" && /environment/i.test(d.getAttribute("type") ?? "")), a = Number(o?.getAttribute("red")), l = Number(o?.getAttribute("green")), c = Number(o?.getAttribute("blue"));
    if (![a, l, c].every(Number.isFinite))
      continue;
    const u = Number(r.getAttribute("gloss")), h = yc(s?.getAttribute("name") ?? void 0);
    e.set(i, {
      id: `material-${i}`,
      name: `Material ${i}`,
      color: [a, l, c],
      opacity: 1,
      roughness: Number.isFinite(u) ? Math.max(0.12, Math.min(0.92, 1 - u / 128)) : 0.58,
      metalness: 0.03,
      textureName: h,
      doubleSided: !0,
      source: "content-presentation"
    });
  }
  return e;
}
function md(t, e) {
  if (t.textureId || !t.textureName)
    return t;
  const n = cr(t.textureName), i = e.find((r) => cr(r.name ?? "").includes(n) || n.includes(cr(r.name ?? "")));
  return i ? { ...t, textureId: i.id } : t;
}
function cr(t) {
  return t.replace(/&quot;/g, "").replace(/["{}]/g, "").toLowerCase();
}
function Wr(t, e) {
  const n = yd(t.getAttribute("contentElementRefs") ?? t.getAttribute("contentRefs") ?? ""), i = {
    id: t.getAttribute("id") ?? `node-${Math.random().toString(36).slice(2)}`,
    label: t.getAttribute("label") ?? t.getAttribute("name") ?? V(t),
    contentRefs: n,
    meshIds: [],
    children: [],
    properties: mc(t)
  };
  for (const r of n)
    e.set(r, i);
  for (const r of fc(t))
    i.children.push(Wr(r, e));
  return i;
}
function pd(t, e, n, i) {
  const r = new Map(n), o = e.length === t.meshes.length;
  e.forEach((s, a) => {
    const l = t.meshes[a];
    if (!l)
      return;
    const c = [s.renderableRef, s.id].filter(Boolean);
    l.selectionRefs = c, l.nodeId = s.node;
    const u = i.get(s.id) ?? (s.renderableRef ? i.get(s.renderableRef) : void 0);
    u && o && (l.materialId = u.id, l.color = u.color);
    for (const h of c) {
      const d = r.get(h);
      if (d) {
        l.name = d.label || l.name, d.meshIds.push(l.id);
        break;
      }
    }
  });
}
function gd(t) {
  const e = ri(t, "positionX", "positionY", "positionZ"), n = ri(t, "targetX", "targetY", "targetZ"), i = ri(t, "upVectorX", "upVectorY", "upVectorZ"), r = ri(t, "fieldWidth", "fieldHeight", "fieldDepth");
  return { position: e, target: n, up: i, field: r, projection: t.getAttribute("projectionType") ?? void 0 };
}
function ri(t, e, n, i) {
  const r = [Number(t.getAttribute(e)), Number(t.getAttribute(n)), Number(t.getAttribute(i))];
  return r.every(Number.isFinite) ? r : void 0;
}
function si(t) {
  if (!t)
    return;
  const e = t.trim().split(/[\s,]+/).map(Number).filter(Number.isFinite);
  return e.length >= 3 ? [e[0], e[1], e[2]] : void 0;
}
function Di(t) {
  return Array.from(t.children);
}
function fc(t) {
  const e = [];
  for (const n of Di(t)) {
    const i = V(n);
    if (i.endsWith("Node"))
      e.push(n);
    else if (i === "Nodes" || i === "Views")
      for (const r of Di(n))
        V(r).endsWith("Node") && e.push(r);
  }
  return e;
}
function bd(t) {
  let e = ma(t);
  for (; e; ) {
    if (V(e) === "ReferenceNode")
      return !0;
    e = ma(e);
  }
  return !1;
}
function ma(t) {
  return (t.parentElement ?? t.parentNode) || void 0;
}
function mc(t) {
  const e = {};
  for (const n of Array.from(t.attributes))
    e[n.localName || n.name] = n.value;
  return e;
}
function yd(t) {
  return t.trim().split(/[\s,]+/).filter(Boolean);
}
function pc(t, e) {
  return gc([...t, ...e]);
}
function gc(t) {
  const e = /* @__PURE__ */ new Set(), n = [];
  for (const i of t) {
    const r = i.id || i.label;
    e.has(r) || (e.add(r), n.push(i));
  }
  return n;
}
function bc(t) {
  let e = 0;
  for (const n of t)
    e += 1 + bc(n.children);
  return e;
}
function xd(t) {
  const e = t.lastIndexOf("/");
  return e >= 0 ? t.slice(e + 1) : t;
}
function yc(t) {
  if (t)
    return t.replace(/^"|"$/g, "").replace(/&quot;/g, '"');
}
function wd(t) {
  if (t.length >= 24 && t[0] === 137 && t[1] === 80 && t[2] === 78 && t[3] === 71)
    return { width: pa(t, 16), height: pa(t, 20) };
  if (t.length >= 4 && t[0] === 255 && t[1] === 216) {
    let e = 2;
    for (; e + 9 < t.length; ) {
      if (t[e] !== 255) {
        e++;
        continue;
      }
      const n = t[e + 1];
      for (e += 2; t[e] === 255; )
        e++;
      if (n === 217 || n === 218 || e + 2 > t.length)
        break;
      const i = t[e] << 8 | t[e + 1];
      if (i < 2 || e + i > t.length)
        break;
      if (n >= 192 && n <= 195 || n >= 197 && n <= 199 || n >= 201 && n <= 203 || n >= 205 && n <= 207)
        return { width: t[e + 5] << 8 | t[e + 6], height: t[e + 3] << 8 | t[e + 4] };
      e += i;
    }
  }
}
function pa(t, e) {
  return (t[e] << 24 | t[e + 1] << 16 | t[e + 2] << 8 | t[e + 3]) >>> 0;
}
const vd = /* @__PURE__ */ new Set([
  "http://schemas.microsoft.com/xps/2005/06/fixedrepresentation",
  "http://schemas.openxps.org/oxps/v1.0/fixedrepresentation"
]);
async function ga(t) {
  const e = await xh(t), n = [], i = [], r = await Md(e, i, n);
  if (i.length === 0) {
    const s = await kd(e, n);
    for (const a of s)
      try {
        const l = await e.readText(a), c = ze(l, a), u = Array.from(c.getElementsByTagName("*")).filter((h) => V(h) === "DocumentReference");
        u.length === 0 && n.push(U("warning", "DWFX_NO_DOCREF", `No DocumentReference elements found in ${a}.`, a));
        for (const h of u) {
          const d = h.getAttribute("Source");
          if (!d)
            continue;
          const f = nn(a, d);
          await Nd(e, f, i, n);
        }
      } catch (l) {
        n.push(U("warning", "DWFX_FDSEQ_READ_FAILED", `Failed to read fixed document sequence: ${String(l)}`, a));
      }
  }
  if (i.length === 0) {
    const s = t.entries.filter((a) => /\.fpage$/i.test(a.name));
    for (const [a, l] of s.entries()) {
      const c = await cs(e, l.name, n);
      i.push({
        id: `page-${a + 1}`,
        name: l.name.split("/").pop() ?? `Page ${a + 1}`,
        kind: "xps-fixed-page",
        sourcePath: l.name,
        width: c.width,
        height: c.height,
        diagnostics: []
      });
    }
  }
  if (i.length === 0) {
    const s = t.entries.some((a) => /\.(w3d|hsf)$/i.test(a.name)) || r.some((a) => /emodel/i.test(a.type));
    i.push({
      id: "unsupported-1",
      name: s ? "Unsupported 3D DWFx package" : "Unsupported DWFx package",
      kind: "unsupported",
      width: 1e3,
      height: 1e3,
      reason: s ? "This DWFx package contains 3D eModel/W3D content but no supported 2D FixedPage or preview image resource was found." : "No XPS FixedPage parts or supported DWF manifest preview resources were found.",
      diagnostics: [U("error", "DWFX_NO_PAGES", "No supported renderable page was found in this DWFx package.")]
    });
  }
  const o = {
    kind: "dwfx",
    pages: [],
    resources: e.resources,
    diagnostics: n,
    packageEntries: t.entries.map((s) => s.name)
  };
  return Li(o, i, t, e);
}
function Cd(t) {
  return t.has("[Content_Types].xml") && (t.has("_rels/.rels") || t.entries.some((e) => /\.(fpage|dwfseq)$/i.test(e.name)));
}
async function Md(t, e, n) {
  const i = await Sd(t, n), r = [];
  for (const o of i)
    try {
      const s = await t.readText(o), a = Pd(s, o);
      r.push(...a), n.push(U("info", "DWFX_DWF_MANIFEST_FOUND", `Found DWFx DWF manifest with ${a.length} section(s).`, o));
    } catch (s) {
      n.push(U("warning", "DWFX_DWF_MANIFEST_PARSE_FAILED", `Failed to parse DWFx DWF manifest: ${String(s)}`, o));
    }
  for (const o of r.filter((s) => Ed(s))) {
    const s = ya(o, /2d\s+streaming\s+graphics/i) ?? o.resources.find((c) => /\.fpage$/i.test(c.path));
    if (!s || !/\.fpage$/i.test(At(s.path)))
      continue;
    const a = At(s.path);
    if (!t.zip.has(a))
      continue;
    const l = await cs(t, a, n);
    e.push({
      id: `page-${e.length + 1}`,
      name: o.title || s.title || oi(a),
      kind: "xps-fixed-page",
      sourcePath: a,
      width: Number.isFinite(l.width) && l.width > 0 ? l.width : 1e3,
      height: Number.isFinite(l.height) && l.height > 0 ? l.height : 1e3,
      diagnostics: []
    });
  }
  if (e.length > 0)
    return r;
  for (const o of r.filter((s) => Ad(s))) {
    const s = Td(o, t.zip), a = ya(o, /3d\s+streaming\s+graphics/i) ?? o.resources.find((l) => /\.(w3d|hsf)$/i.test(l.path));
    if (a && t.zip.has(a.path))
      try {
        const l = await Uh(await t.zip.read(a.path), { title: o.title || a.title || oi(a.path), sourcePath: a.path });
        if (await ad(l, o.resources, t), l.meshes.length > 0) {
          e.push({
            id: `w3d-${e.length + 1}`,
            name: o.title || a.title || oi(a.path),
            kind: "w3d-model",
            sourcePath: a.path,
            width: 1e3,
            height: 1e3,
            model: l,
            diagnostics: l.diagnostics
          });
          continue;
        }
        e.push({
          id: `unsupported-3d-${e.length + 1}`,
          name: o.title || "Unsupported 3D eModel",
          kind: "unsupported",
          width: 1e3,
          height: 1e3,
          sourcePath: a.path,
          reason: "A W3D/HSF 3D stream exists, but no renderable shell geometry was decoded.  The package is intentionally not shown as a thumbnail so this failure is visible during production validation.",
          diagnostics: [
            ...l.diagnostics,
            U("warning", "DWFX_3D_W3D_UNSUPPORTED", "Detected a 3D W3D resource, but no renderable shell geometry was decoded.", a.path)
          ]
        });
        continue;
      } catch (l) {
        e.push({
          id: `unsupported-3d-${e.length + 1}`,
          name: o.title || "Unsupported 3D eModel",
          kind: "unsupported",
          width: 1e3,
          height: 1e3,
          sourcePath: a.path,
          reason: `A W3D/HSF 3D stream exists, but geometry parsing failed: ${String(l)}`,
          diagnostics: [U("warning", "DWFX_W3D_PARSE_FAILED", `Failed to parse W3D geometry: ${String(l)}`, a.path)]
        });
        continue;
      }
    if (s && t.zip.has(s.path)) {
      const l = await t.zip.read(s.path), c = Fd(l) ?? { width: 1e3, height: 1e3 };
      e.push({
        id: `image-${e.length + 1}`,
        name: o.title || s.title || oi(s.path),
        kind: "image",
        sourcePath: s.path,
        mediaType: s.mediaType ?? _t(s.path) ?? "image/png",
        width: c.width,
        height: c.height,
        diagnostics: [
          U("info", "DWFX_3D_PREVIEW_ONLY", "No W3D/HSF geometry stream was declared; showing the embedded section preview image.", s.path)
        ]
      });
    }
  }
  return r;
}
async function Sd(t, e) {
  const n = /* @__PURE__ */ new Set(), i = (o) => {
    o && n.add(he(At(o)));
  }, r = /* @__PURE__ */ new Set();
  try {
    const o = await t.getRelationships("");
    for (const s of o)
      (/documentsequence/i.test(s.type) || /\.dwfseq$/i.test(s.resolvedTarget)) && r.add(he(s.resolvedTarget)), /document$/i.test(s.type) && /manifest\.xml$/i.test(s.resolvedTarget) && i(s.resolvedTarget);
  } catch (o) {
    e.push(U("warning", "DWFX_DWFSEQ_RELS_FAILED", `Failed to inspect DWFx package relationships: ${String(o)}`));
  }
  for (const o of t.zip.entries)
    /\.dwfseq$/i.test(o.name) && r.add(o.name);
  for (const o of r)
    if (t.zip.has(o))
      try {
        const s = await t.readText(o), a = ze(s, o), l = Array.from(a.getElementsByTagName("*")).filter((u) => V(u) === "ManifestReference");
        for (const u of l)
          i(u.getAttribute("Source") ?? u.getAttribute("source") ?? void 0);
        const c = await t.getRelationships(o).catch(() => []);
        for (const u of c)
          (/document/i.test(u.type) || /manifest\.xml$/i.test(u.resolvedTarget)) && i(u.resolvedTarget);
      } catch (s) {
        e.push(U("warning", "DWFX_DWFSEQ_READ_FAILED", `Failed to read DWFDocumentSequence ${o}: ${String(s)}`, o));
      }
  for (const o of t.zip.entries)
    /^dwf\/documents\/.*\/manifest\.xml$/i.test(o.name) && i(o.name);
  return Array.from(n).filter((o) => t.zip.has(o));
}
async function kd(t, e) {
  const n = /* @__PURE__ */ new Set();
  try {
    const i = await t.getRelationships("");
    for (const r of i)
      (vd.has(r.type) || /fixedrepresentation/i.test(r.type) || /\.fdseq$/i.test(r.resolvedTarget)) && n.add(he(r.resolvedTarget));
  } catch (i) {
    e.push(U("warning", "DWFX_ROOT_RELS_FAILED", `Failed to read package relationships: ${String(i)}`));
  }
  for (const i of t.overrides)
    (/fixeddocumentsequence/i.test(i.contentType) || /\.fdseq$/i.test(i.partName)) && n.add(i.partName);
  for (const i of t.zip.entries)
    /\.fdseq$/i.test(i.name) && n.add(i.name);
  return Array.from(n);
}
async function Nd(t, e, n, i) {
  let r;
  try {
    r = await t.readText(e);
  } catch (a) {
    i.push(U("warning", "DWFX_FDOC_READ_FAILED", `Failed to read fixed document ${e}: ${String(a)}`, e));
    return;
  }
  const o = ze(r, e), s = Array.from(o.getElementsByTagName("*")).filter((a) => V(a) === "PageContent");
  for (const a of s) {
    const l = a.getAttribute("Source");
    if (!l)
      continue;
    let c = nn(e, At(l));
    const u = l.startsWith("#") ? l.slice(1) : void 0;
    if (u) {
      const g = (await t.getRelationships(e)).find((y) => y.id === u);
      g && (c = g.resolvedTarget);
    }
    c = At(c);
    const h = a.getAttribute("Width"), d = a.getAttribute("Height"), f = h && d ? { width: Number(h), height: Number(d) } : await cs(t, c, i), m = n.length + 1;
    n.push({
      id: `page-${m}`,
      name: `Page ${m}`,
      kind: "xps-fixed-page",
      sourcePath: c,
      width: Number.isFinite(f.width) && f.width > 0 ? f.width : 1e3,
      height: Number.isFinite(f.height) && f.height > 0 ? f.height : 1e3,
      diagnostics: []
    });
  }
}
async function cs(t, e, n) {
  try {
    const i = At(e), r = tt(await t.readBytes(i)), o = ze(r, i), s = o.documentElement ?? Array.from(o.getElementsByTagName("*"))[0];
    return { width: Number(s?.getAttribute("Width") ?? 1e3), height: Number(s?.getAttribute("Height") ?? 1e3) };
  } catch (i) {
    return n.push(U("warning", "DWFX_PAGE_SIZE_FAILED", `Failed to read FixedPage size: ${String(i)}`, e)), { width: 1e3, height: 1e3 };
  }
}
function Pd(t, e) {
  const n = ze(t, e);
  return Array.from(n.getElementsByTagName("*")).filter((r) => V(r) === "Section").map((r, o) => {
    const s = kt(r, "name") ?? `section-${o + 1}`, a = kt(r, "title") ?? s, l = kt(r, "type") ?? "", c = Array.from(r.getElementsByTagName("*")).filter((u) => V(u).endsWith("Resource") || V(u) === "Resource").map((u) => {
      const h = kt(u, "href") ?? "";
      return {
        path: he(At(h)),
        role: kt(u, "role"),
        mediaType: kt(u, "mime"),
        title: kt(u, "title"),
        size: Id(u, "size")
      };
    }).filter((u) => u.path.length > 0);
    return { type: l, name: s, title: a, resources: c };
  }).filter((r) => r.resources.length > 0 || r.type.length > 0);
}
function Ed(t) {
  return /(^|\.)ePlot$/i.test(t.type) || /com\.autodesk\.dwf\.ePlot$/i.test(t.type);
}
function Ad(t) {
  return /(^|\.)eModel$/i.test(t.type) || /com\.autodesk\.dwf\.eModel$/i.test(t.type);
}
function Td(t, e) {
  const n = t.resources.filter((s) => /^(image\/|application\/octet-stream)/i.test(s.mediaType ?? "") || /\.(png|jpe?g|gif|bmp)$/i.test(s.path)), i = n.filter((s) => /thumbnail|preview/i.test(s.role ?? "") || /thumbnail|preview/i.test(s.title ?? "")), r = i.length > 0 ? i : n.filter((s) => !/texture/i.test(s.role ?? ""));
  return (r.length > 0 ? r : n).filter((s) => e.has(s.path)).sort((s, a) => ba(a) - ba(s))[0];
}
function ba(t) {
  let e = t.size ?? 0;
  return /thumbnail/i.test(t.role ?? "") && (e += 5e6), /preview/i.test(t.role ?? "") && (e += 4e6), /icon/i.test(t.role ?? "") && (e -= 2e6), /texture/i.test(t.role ?? "") && (e -= 3e6), e;
}
function kt(t, e) {
  return t.getAttribute(e) ?? t.getAttribute(`dwf:${e}`) ?? t.getAttribute(`ePlot:${e}`) ?? t.getAttribute(`eModel:${e}`) ?? Array.from(t.attributes).find((n) => n.localName === e)?.value ?? void 0;
}
function Id(t, e) {
  const n = kt(t, e);
  if (n === void 0)
    return;
  const i = Number(n);
  return Number.isFinite(i) ? i : void 0;
}
function ya(t, e) {
  return t.resources.find((n) => e.test(n.role ?? ""));
}
function At(t) {
  return he((t.split(/[?#]/)[0] ?? t).replace(/^\//, ""));
}
function oi(t) {
  const e = At(t), n = e.lastIndexOf("/");
  return n >= 0 ? e.slice(n + 1) : e;
}
function Fd(t) {
  if (t.length >= 24 && t[0] === 137 && t[1] === 80 && t[2] === 78 && t[3] === 71)
    return { width: xa(t, 16), height: xa(t, 20) };
  if (t.length >= 4 && t[0] === 255 && t[1] === 216) {
    let e = 2;
    for (; e + 9 < t.length; ) {
      if (t[e] !== 255) {
        e++;
        continue;
      }
      const n = t[e + 1];
      for (e += 2; t[e] === 255; )
        e++;
      if (n === 217 || n === 218 || e + 2 > t.length)
        break;
      const i = t[e] << 8 | t[e + 1];
      if (i < 2 || e + i > t.length)
        break;
      if (n >= 192 && n <= 195 || n >= 197 && n <= 199 || n >= 201 && n <= 203 || n >= 205 && n <= 207)
        return { width: t[e + 5] << 8 | t[e + 6], height: t[e + 3] << 8 | t[e + 4] };
      e += i;
    }
  }
}
function xa(t, e) {
  return (t[e] << 24 | t[e + 1] << 16 | t[e + 2] << 8 | t[e + 3]) >>> 0;
}
function Pt(t) {
  const e = Ld(t), n = [];
  let i = 0, r = "", o = 0, s = 0, a = 0, l = 0, c, u;
  const h = () => i < e.length && e[i]?.kind === "num", d = () => {
    const m = e[i++];
    if (!m || m.kind !== "num")
      throw new Error(`Expected number in path data near token ${i}.`);
    return m.value;
  }, f = () => d() !== 0;
  for (; i < e.length; ) {
    const m = e[i];
    if (!m)
      break;
    if (m.kind === "cmd") {
      if (r = m.value, i++, r === "F" || r === "f") {
        h() && d();
        continue;
      }
    } else if (!r) {
      i++;
      continue;
    }
    const p = r === r.toLowerCase(), g = r.toUpperCase(), y = (x) => p ? o + x : x, b = (x) => p ? s + x : x;
    if (g === "M") {
      if (!h())
        continue;
      const x = y(d()), w = b(d());
      for (n.push({ type: "M", x, y: w }), o = a = x, s = l = w, c = u = void 0; h(); ) {
        const v = y(d()), C = b(d());
        n.push({ type: "L", x: v, y: C }), o = v, s = C;
      }
    } else if (g === "L")
      for (; h(); ) {
        const x = y(d()), w = b(d());
        n.push({ type: "L", x, y: w }), o = x, s = w, c = u = void 0;
      }
    else if (g === "H")
      for (; h(); ) {
        const x = y(d());
        n.push({ type: "L", x, y: s }), o = x, c = u = void 0;
      }
    else if (g === "V")
      for (; h(); ) {
        const x = b(d());
        n.push({ type: "L", x: o, y: x }), s = x, c = u = void 0;
      }
    else if (g === "C")
      for (; h(); ) {
        const x = y(d()), w = b(d()), v = y(d()), C = b(d()), M = y(d()), E = b(d());
        n.push({ type: "C", x1: x, y1: w, x2: v, y2: C, x: M, y: E }), o = M, s = E, c = { x: v, y: C }, u = void 0;
      }
    else if (g === "S")
      for (; h(); ) {
        const x = c ? { x: 2 * o - c.x, y: 2 * s - c.y } : { x: o, y: s }, w = y(d()), v = b(d()), C = y(d()), M = b(d());
        n.push({ type: "C", x1: x.x, y1: x.y, x2: w, y2: v, x: C, y: M }), o = C, s = M, c = { x: w, y: v }, u = void 0;
      }
    else if (g === "Q")
      for (; h(); ) {
        const x = y(d()), w = b(d()), v = y(d()), C = b(d());
        n.push({ type: "Q", x1: x, y1: w, x: v, y: C }), o = v, s = C, u = { x, y: w }, c = void 0;
      }
    else if (g === "T")
      for (; h(); ) {
        const x = u ? { x: 2 * o - u.x, y: 2 * s - u.y } : { x: o, y: s }, w = y(d()), v = b(d());
        n.push({ type: "Q", x1: x.x, y1: x.y, x: w, y: v }), o = w, s = v, u = x, c = void 0;
      }
    else if (g === "A")
      for (; h(); ) {
        const x = Math.abs(d()), w = Math.abs(d()), v = d(), C = f(), M = f(), E = y(d()), T = b(d());
        n.push({ type: "A", rx: x, ry: w, rotation: v, largeArc: C, sweep: M, x: E, y: T }), o = E, s = T, c = u = void 0;
      }
    else g === "Z" ? (n.push({ type: "Z" }), o = a, s = l, c = u = void 0) : i++;
  }
  return n;
}
function Ni(t, e) {
  let n = 0, i = 0, r = 0, o = 0;
  for (const s of e)
    switch (s.type) {
      case "M":
        t.moveTo(s.x, s.y), n = r = s.x, i = o = s.y;
        break;
      case "L":
        t.lineTo(s.x, s.y), n = s.x, i = s.y;
        break;
      case "C":
        t.bezierCurveTo(s.x1, s.y1, s.x2, s.y2, s.x, s.y), n = s.x, i = s.y;
        break;
      case "Q":
        t.quadraticCurveTo(s.x1, s.y1, s.x, s.y), n = s.x, i = s.y;
        break;
      case "A": {
        const a = xc(n, i, s.rx, s.ry, s.rotation, s.largeArc, s.sweep, s.x, s.y, 32);
        for (const [l, c] of a)
          t.lineTo(l, c);
        n = s.x, i = s.y;
        break;
      }
      case "Z":
        t.closePath(), n = r, i = o;
        break;
    }
}
function Gi(t, e = 0.75) {
  const n = [];
  let i, r = 0, o = 0, s = 0, a = 0;
  const l = () => (i || (i = { points: [], closed: !1 }, n.push(i)), i), c = (u, h) => {
    const d = l(), f = d.points.length;
    f >= 2 && Math.abs(d.points[f - 2] - u) < 1e-9 && Math.abs(d.points[f - 1] - h) < 1e-9 || d.points.push(u, h);
  };
  for (const u of t)
    switch (u.type) {
      case "M":
        i = { points: [u.x, u.y], closed: !1 }, n.push(i), r = s = u.x, o = a = u.y;
        break;
      case "L":
        c(u.x, u.y), r = u.x, o = u.y;
        break;
      case "C": {
        const h = wa(r, o, u.x, u.y, e);
        for (let d = 1; d <= h; d++) {
          const f = d / h, m = va(r, u.x1, u.x2, u.x, f), p = va(o, u.y1, u.y2, u.y, f);
          c(m, p);
        }
        r = u.x, o = u.y;
        break;
      }
      case "Q": {
        const h = wa(r, o, u.x, u.y, e);
        for (let d = 1; d <= h; d++) {
          const f = d / h, m = Ca(r, u.x1, u.x, f), p = Ca(o, u.y1, u.y, f);
          c(m, p);
        }
        r = u.x, o = u.y;
        break;
      }
      case "A": {
        const h = xc(r, o, u.rx, u.ry, u.rotation, u.largeArc, u.sweep, u.x, u.y, Math.max(8, Math.ceil(24 / Math.max(e, 0.1))));
        for (const [d, f] of h)
          c(d, f);
        r = u.x, o = u.y;
        break;
      }
      case "Z":
        i && (c(s, a), i.closed = !0), r = s, o = a;
        break;
    }
  return n.filter((u) => u.points.length >= 2);
}
function Ld(t) {
  const e = [], n = /([MmLlHhVvCcSsQqTtAaZzFf])|([-+]?(?:\d+\.\d*|\.\d+|\d+)(?:[eE][-+]?\d+)?)/g;
  let i;
  for (; (i = n.exec(t)) !== null; )
    i[1] ? e.push({ kind: "cmd", value: i[1] }) : i[2] && e.push({ kind: "num", value: Number(i[2]) });
  return e;
}
function wa(t, e, n, i, r) {
  const o = Math.hypot(n - t, i - e);
  return Math.max(4, Math.min(96, Math.ceil(o / Math.max(1.5, r * 6))));
}
function va(t, e, n, i, r) {
  const o = 1 - r;
  return o * o * o * t + 3 * o * o * r * e + 3 * o * r * r * n + r * r * r * i;
}
function Ca(t, e, n, i) {
  const r = 1 - i;
  return r * r * t + 2 * r * i * e + i * i * n;
}
function xc(t, e, n, i, r, o, s, a, l, c) {
  if (n === 0 || i === 0 || Math.abs(t - a) < 1e-9 && Math.abs(e - l) < 1e-9)
    return [[a, l]];
  const u = r * Math.PI / 180, h = Math.cos(u), d = Math.sin(u), f = (t - a) / 2, m = (e - l) / 2;
  let p = h * f + d * m, g = -d * f + h * m;
  n = Math.abs(n), i = Math.abs(i);
  const y = p * p / (n * n) + g * g / (i * i);
  if (y > 1) {
    const O = Math.sqrt(y);
    n *= O, i *= O;
  }
  const b = n * n, x = i * i, w = p * p, v = g * g;
  let C = (b * x - b * v - x * w) / (b * v + x * w);
  C = Math.max(0, C);
  const M = (o === s ? -1 : 1) * Math.sqrt(C), E = M * (n * g / i), T = M * (-i * p / n), L = h * E - d * T + (t + a) / 2, N = d * E + h * T + (e + l) / 2, S = (p - E) / n, I = (g - T) / i, _ = (-p - E) / n, A = (-g - T) / i;
  let z = Math.atan2(I, S), R = Math.atan2(S * A - I * _, S * _ + I * A);
  !s && R > 0 && (R -= 2 * Math.PI), s && R < 0 && (R += 2 * Math.PI);
  const X = Math.max(2, Math.min(c, Math.ceil(Math.abs(R) / (Math.PI / 16)))), $ = [];
  for (let O = 1; O <= X; O++) {
    const G = z + R * O / X, Z = h * n * Math.cos(G) - d * i * Math.sin(G) + L, te = d * n * Math.cos(G) + h * i * Math.sin(G) + N;
    $.push([Z, te]);
  }
  return $;
}
const Dd = 1e6, _d = /^\uFEFF?\s*\(DWF\s+V\d{2}\.\d{2}(?:\s|\))/i;
function Rd(t) {
  return _d.test(t);
}
function Bd(t, e) {
  const n = new zd(t), i = [], r = [], o = [], s = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set();
  let l, c, u, h = 0, d = "#000000", f = !1, m = !0, p = 1, g = 1, y = 0, b = !1, x = !1;
  const w = (L) => {
    s.set(L, (s.get(L) ?? 0) + 1);
  }, v = (L) => {
    if (!(!Number.isInteger(L) || L < 0))
      return o[L];
  }, C = (L) => {
    const N = n.readInteger();
    if (N === void 0 || N < 1 || N > Dd) {
      i.push(U("error", "LEGACY_ASCII_DWF_INVALID_POINT_COUNT", `Opcode ${L} has an invalid point count at byte ${n.position}.`, e)), x = !0;
      return;
    }
    const S = new Array(N * 2);
    for (let I = 0; I < N; I++) {
      const _ = n.readPoint();
      if (!_) {
        i.push(U("error", "LEGACY_ASCII_DWF_TRUNCATED_POINT_SET", `Opcode ${L} ended before point ${I + 1} of ${N} at byte ${n.position}.`, e)), x = !0;
        return;
      }
      S[I * 2] = _[0], S[I * 2 + 1] = _[1];
    }
    return S;
  };
  for (; !n.eof && !b && !x && (n.skipWhitespace(), !n.eof); ) {
    const L = n.position, N = n.peek();
    if (N === "(") {
      const S = n.readExtendedAscii();
      if (S === void 0) {
        i.push(U("error", "LEGACY_ASCII_DWF_UNTERMINATED_EXTENDED_OPCODE", `Unterminated extended ASCII opcode at byte ${L}.`, e));
        break;
      }
      const I = Wd(S);
      if (!I)
        continue;
      const _ = I.name.toLowerCase();
      if (w(`(${I.name})`), _ === "dwf")
        l = I.operands.match(/\bV\d{2}\.\d{2}\b/i)?.[0]?.toUpperCase();
      else if (_ === "colormap") {
        const A = jt(I.operands), z = A[0];
        if (z === void 0 || !Number.isInteger(z) || z < 1)
          i.push(U("warning", "LEGACY_ASCII_DWF_INVALID_COLORMAP", "The legacy DWF ColorMap does not declare a valid color count.", e));
        else {
          const R = Math.floor((A.length - 1) / 4), X = Math.min(z, R);
          o.length = 0;
          for (let $ = 0; $ < X; $++) {
            const O = 1 + $ * 4;
            o.push(ur(A[O], A[O + 1], A[O + 2], A[O + 3]));
          }
          R < z && i.push(U("warning", "LEGACY_ASCII_DWF_TRUNCATED_COLORMAP", `ColorMap declares ${z} colors but contains ${R}.`, e)), h !== void 0 && (d = v(h) ?? d), u !== void 0 && (c = v(u) ?? c);
        }
      } else if (_ === "background") {
        const A = jt(I.operands);
        A.length === 1 && Number.isInteger(A[0]) ? (u = A[0], c = v(A[0]) ?? c) : A.length >= 3 && (c = ur(A[0], A[1], A[2], A[3] ?? 255), u = void 0);
      } else if (_ === "color") {
        const A = jt(I.operands);
        A.length === 1 && Number.isInteger(A[0]) ? (h = A[0], d = v(A[0]) ?? d) : A.length >= 3 && (d = ur(A[0], A[1], A[2], A[3] ?? 255), h = void 0);
      } else if (_ === "lineweight") {
        const A = jt(I.operands)[0];
        A !== void 0 && Number.isFinite(A) && (p = Math.max(0.2, Math.abs(A)));
      } else if (_ === "markersize") {
        const A = jt(I.operands)[0];
        A !== void 0 && Number.isFinite(A) && (g = Math.max(1, Math.abs(A)));
      } else if (_ === "visibility") {
        const A = I.operands.trim().toLowerCase(), z = jt(A)[0];
        m = z !== void 0 ? z !== 0 : !/^(?:off|false|hidden)\b/.test(A);
      } else _ === "endofdwf" && (b = !0);
      continue;
    }
    if (!N || !Ud(N)) {
      n.skipLine();
      continue;
    }
    switch (n.advance(), w(N), N) {
      case "C": {
        const S = n.readInteger();
        if (S === void 0) {
          i.push(U("error", "LEGACY_ASCII_DWF_INVALID_COLOR_INDEX", `Color opcode C is missing its palette index at byte ${n.position}.`, e)), x = !0;
          break;
        }
        h = S;
        const I = v(S);
        I && (d = I);
        break;
      }
      case "F":
        f = !0;
        break;
      case "f":
        f = !1;
        break;
      case "V":
        m = !0;
        break;
      case "v":
        m = !1;
        break;
      case "L": {
        const S = n.readPoint(), I = n.readPoint();
        if (!S || !I) {
          i.push(U("error", "LEGACY_ASCII_DWF_TRUNCATED_LINE", `Line opcode L is missing coordinates at byte ${n.position}.`, e)), x = !0;
          break;
        }
        m ? r.push({ type: "polyline", points: [S[0], S[1], I[0], I[1]], stroke: d, lineWidth: p }) : y++;
        break;
      }
      case "P": {
        const S = C(N);
        if (!S)
          break;
        m ? f && S.length >= 6 ? r.push({ type: "polygon", points: S, fill: d }) : r.push({ type: "polyline", points: S, stroke: d, lineWidth: p }) : y++;
        break;
      }
      case "T": {
        const S = C(N);
        if (!S)
          break;
        if (!m) {
          y++;
          break;
        }
        Od(r, S, d);
        break;
      }
      case "M": {
        const S = C(N);
        if (!S)
          break;
        if (!m) {
          y++;
          break;
        }
        const I = Math.max(1, g, p);
        for (let _ = 0; _ + 1 < S.length; _ += 2)
          r.push({
            type: "rect",
            x: S[_] - I / 2,
            y: S[_ + 1] - I / 2,
            width: I,
            height: I,
            fill: d
          });
        break;
      }
      default:
        a.add(Xd(N)), n.skipLine();
        break;
    }
    n.position <= L && n.advance();
  }
  const M = $d(r), E = r.length, T = l ?? "legacy ASCII DWF";
  if (E === 0)
    i.push(U("warning", "LEGACY_ASCII_DWF_NO_GEOMETRY", `${T} contained no supported visible geometry.`, e));
  else {
    const L = ["L", "P", "T", "M"].map((S) => `${S}=${s.get(S) ?? 0}`).join(", "), N = y > 0 ? `; skipped ${y} hidden geometry operation(s)` : "";
    i.push(U("info", "LEGACY_ASCII_DWF_PARSED", `Parsed ${T} readable WHIP!/W2D stream (${L}) into ${E} geometry primitive(s)${N}.`, e));
  }
  return a.size > 0 && i.push(U("warning", "LEGACY_ASCII_DWF_UNSUPPORTED_OPCODES", `Ignored unsupported readable WHIP!/W2D opcode(s): ${Array.from(a).sort().join(", ")}.`, e)), b || i.push(U("warning", "LEGACY_ASCII_DWF_MISSING_END", "The readable WHIP!/W2D stream did not contain a complete (EndOfDWF) marker.", e)), c && M && r.unshift({
    type: "rect",
    x: M.minX,
    y: M.minY,
    width: Math.max(1, M.maxX - M.minX),
    height: Math.max(1, M.maxY - M.minY),
    fill: c
  }), { primitives: r, diagnostics: i, bounds: M, version: l, background: c };
}
function Od(t, e, n) {
  const i = Math.floor(e.length / 2);
  for (let r = 2; r < i; r++) {
    const o = r % 2 === 0 ? r - 2 : r - 1, s = r % 2 === 0 ? r - 1 : r - 2, a = e[o * 2], l = e[o * 2 + 1], c = e[s * 2], u = e[s * 2 + 1], h = e[r * 2], d = e[r * 2 + 1];
    (c - a) * (d - l) - (u - l) * (h - a) !== 0 && t.push({ type: "polygon", points: [a, l, c, u, h, d], fill: n });
  }
}
function $d(t) {
  let e = 1 / 0, n = 1 / 0, i = -1 / 0, r = -1 / 0;
  const o = (s, a) => {
    e = Math.min(e, s), n = Math.min(n, a), i = Math.max(i, s), r = Math.max(r, a);
  };
  for (const s of t)
    if ("points" in s)
      for (let a = 0; a + 1 < s.points.length; a += 2)
        o(s.points[a], s.points[a + 1]);
    else if (s.type === "rect")
      o(s.x, s.y), o(s.x + s.width, s.y + s.height);
    else if (s.type === "text") {
      const a = s.size ?? 12;
      o(s.x, s.y), o(s.x + s.text.length * a * 0.6, s.y + a);
    } else if (s.type === "path")
      for (const a of s.commands)
        "x" in a && "y" in a && typeof a.x == "number" && typeof a.y == "number" && o(a.x, a.y), "x1" in a && "y1" in a && typeof a.x1 == "number" && typeof a.y1 == "number" && o(a.x1, a.y1), "x2" in a && "y2" in a && typeof a.x2 == "number" && typeof a.y2 == "number" && o(a.x2, a.y2);
  return Number.isFinite(e) ? { minX: e, minY: n, maxX: i, maxY: r } : void 0;
}
function Wd(t) {
  const e = t.trimStart(), n = e.match(/^([^\s()]+)/);
  if (n?.[1])
    return { name: n[1], operands: e.slice(n[1].length) };
}
function jt(t) {
  return Array.from(t.matchAll(/[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/g), (e) => Number(e[0]));
}
function ur(t, e, n, i = 255) {
  const r = ai(t), o = ai(e), s = ai(n), a = ai(i);
  if (a === 255)
    return `rgb(${r}, ${o}, ${s})`;
  const l = Number((a / 255).toFixed(4));
  return `rgba(${r}, ${o}, ${s}, ${l})`;
}
function ai(t) {
  return Math.max(0, Math.min(255, Math.round(t)));
}
function Ud(t) {
  const e = t.charCodeAt(0);
  return e >= 65 && e <= 90 || e >= 97 && e <= 122;
}
function Xd(t) {
  const e = t.charCodeAt(0);
  return e >= 32 && e <= 126 ? t : `0x${e.toString(16).padStart(2, "0")}`;
}
class zd {
  constructor(e) {
    this.source = e, this.position = 0;
  }
  get eof() {
    return this.position >= this.source.length;
  }
  peek() {
    return this.source[this.position];
  }
  advance() {
    this.eof || this.position++;
  }
  skipWhitespace() {
    for (; !this.eof; ) {
      const e = this.source.charCodeAt(this.position);
      if (e !== 32 && e !== 9 && e !== 10 && e !== 13 && e !== 12)
        break;
      this.position++;
    }
  }
  skipLine() {
    for (; !this.eof && this.source.charCodeAt(this.position++) !== 10; )
      ;
  }
  readInteger() {
    const e = this.readNumber();
    return e !== void 0 && Number.isInteger(e) ? e : void 0;
  }
  readPoint() {
    const e = this.position, n = this.readNumber();
    if (n === void 0) {
      this.position = e;
      return;
    }
    if (this.skipWhitespace(), this.source[this.position] !== ",") {
      this.position = e;
      return;
    }
    this.position++;
    const i = this.readNumber();
    if (i === void 0) {
      this.position = e;
      return;
    }
    return [n, i];
  }
  readNumber() {
    this.skipWhitespace();
    const e = this.position;
    (this.source[this.position] === "+" || this.source[this.position] === "-") && this.position++;
    let n = 0;
    for (; !this.eof && hr(this.source.charCodeAt(this.position)); )
      this.position++, n++;
    if (this.source[this.position] === ".")
      for (this.position++; !this.eof && hr(this.source.charCodeAt(this.position)); )
        this.position++, n++;
    if (n === 0) {
      this.position = e;
      return;
    }
    if (this.source[this.position] === "e" || this.source[this.position] === "E") {
      const r = this.position;
      this.position++, (this.source[this.position] === "+" || this.source[this.position] === "-") && this.position++;
      let o = 0;
      for (; !this.eof && hr(this.source.charCodeAt(this.position)); )
        this.position++, o++;
      o === 0 && (this.position = r);
    }
    const i = Number(this.source.slice(e, this.position));
    if (!Number.isFinite(i)) {
      this.position = e;
      return;
    }
    return i;
  }
  readExtendedAscii() {
    if (this.source[this.position] !== "(")
      return;
    const e = this.position++;
    let n = 1, i, r = !1;
    for (; !this.eof; ) {
      const o = this.source[this.position++];
      if (i) {
        r ? r = !1 : o === "\\" ? r = !0 : o === i && (i = void 0);
        continue;
      }
      if (o === "'" || o === '"')
        i = o;
      else if (o === "(")
        n++;
      else if (o === ")" && (n--, n === 0))
        return this.source.slice(e + 1, this.position - 1);
    }
  }
}
function hr(t) {
  return t >= 48 && t <= 57;
}
function wc(t, e) {
  const n = tt(t);
  if (Rd(n))
    return { format: "legacy-ascii-dwf", ...Bd(n, e) };
  const i = [], r = [];
  let o = "#000000", s, a = 1, l = 0;
  if (/<svg[\s>]/i.test(n)) {
    const h = n.matchAll(/<path\b[^>]*\bd=["']([^"']+)["'][^>]*>/gi);
    for (const f of h) {
      const m = f[0], p = f[1];
      r.push({ type: "path", commands: Pt(p), stroke: qt(m, "stroke") ?? o, fill: qt(m, "fill") ?? void 0, lineWidth: Number(qt(m, "stroke-width") ?? a) }), l++;
    }
    const d = n.matchAll(/<(polyline|polygon)\b[^>]*\bpoints=["']([^"']+)["'][^>]*>/gi);
    for (const f of d) {
      const m = f[0], p = _e(f[2]);
      p.length >= 4 && r.push({ type: f[1].toLowerCase() === "polygon" ? "polygon" : "polyline", points: p, stroke: qt(m, "stroke") ?? o, fill: qt(m, "fill") ?? void 0, lineWidth: Number(qt(m, "stroke-width") ?? a) }), l++;
    }
  }
  const c = n.split(/\r?\n/);
  for (const h of c) {
    const d = h.trim();
    if (!d || d.startsWith("#") || d.startsWith("//"))
      continue;
    const f = d.toLowerCase(), m = _e(d);
    if (/^(color|stroke|pen|wt_color)\b/i.test(d)) {
      o = Sa(d) ?? o, l++;
      continue;
    }
    if (/^(fill|brush|wt_fill)\b/i.test(d)) {
      s = Sa(d) ?? s ?? "#000000", l++;
      continue;
    }
    if (/^(nofill|fillnone)\b/i.test(d)) {
      s = void 0, l++;
      continue;
    }
    if (/^(linewidth|lineweight|weight|wt_line_weight)\b/i.test(d) && m.length >= 1) {
      a = Math.max(0.2, m[0]), l++;
      continue;
    }
    if ((/^path\b/i.test(d) || /\bPath\s*Data\b/.test(d)) && /[MmLlCcQqAaZz]/.test(d)) {
      const p = d.replace(/^path\b[:=]?/i, "").replace(/^.*?Data\s*=\s*/i, "").replace(/^['"]|['"]$/g, "");
      r.push({ type: "path", commands: Pt(p), stroke: o, fill: s, lineWidth: a }), l++;
      continue;
    }
    if (/^(line|wt_line)\b/i.test(d) && m.length >= 4) {
      r.push({ type: "polyline", points: m.slice(0, 4), stroke: o, lineWidth: a }), l++;
      continue;
    }
    if ((/^(polyline|wt_polyline|pline)\b/i.test(d) || /\bPolyline\b/i.test(d)) && m.length >= 4) {
      r.push({ type: "polyline", points: Ma(m), stroke: o, lineWidth: a }), l++;
      continue;
    }
    if ((/^(polygon|wt_polygon)\b/i.test(d) || /\bPolygon\b/i.test(d)) && m.length >= 6) {
      r.push({ type: "polygon", points: Ma(m), stroke: o, fill: s ?? "#000000", lineWidth: a }), l++;
      continue;
    }
    if (/^(rect|rectangle|wt_rectangle)\b/i.test(d) && m.length >= 4) {
      r.push({ type: "rect", x: m[0], y: m[1], width: m[2], height: m[3], stroke: o, fill: s, lineWidth: a }), l++;
      continue;
    }
    if (/^(circle|ellipse)\b/i.test(d) && m.length >= 3) {
      const [p, g, y] = m, b = 72, x = [];
      for (let w = 0; w <= b; w++) {
        const v = Math.PI * 2 * w / b;
        x.push(p + Math.cos(v) * y, g + Math.sin(v) * y);
      }
      r.push({ type: "polygon", points: x, stroke: o, fill: s, lineWidth: a }), l++;
      continue;
    }
    if (/^(text|wt_text)\b/i.test(d) && m.length >= 2) {
      const p = m[0], g = m[1], y = m.length >= 3 ? m[2] : 12, x = d.match(/["']([^"']+)["']/)?.[1] ?? d.replace(/^(text|wt_text)\b/i, "").replace(/[-+]?(?:\d+\.\d*|\.\d+|\d+)(?:[eE][-+]?\d+)?/g, "").trim();
      r.push({ type: "text", x: p, y: g, size: y, text: x || "Text", fill: o }), l++;
      continue;
    }
    (f.includes("wt_") || f.includes("whip") || f.includes("dwf")) && l++;
  }
  const u = Yd(r);
  return r.length === 0 ? i.push(U("warning", "W2D_TEXT_NO_GEOMETRY", `Textual W2D parser did not find supported geometry commands in ${e}.`, e)) : i.push(U("info", "W2D_TEXT_PARSED", `Parsed ${r.length} supported vector primitives from ${e}.`, e)), l === 0 && i.push(U("warning", "W2D_TEXT_UNKNOWN_DIALECT", "The file is textual, but does not look like the supported WHIP/W2D textual subset.", e)), { format: "generic-text", primitives: r, diagnostics: i, bounds: u };
}
function Ma(t) {
  return t.length >= 5 && Number.isInteger(t[0]) && t.length - 1 === t[0] * 2 ? t.slice(1) : t;
}
function qt(t, e) {
  return t.match(new RegExp(`${e}=["']([^"']+)["']`, "i"))?.[1];
}
function Sa(t) {
  const e = t.match(/#(?:[0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})\b/i)?.[0];
  if (e)
    return e;
  const n = _e(t);
  return n.length >= 3 ? `rgb(${Math.max(0, Math.min(255, n[0]))}, ${Math.max(0, Math.min(255, n[1]))}, ${Math.max(0, Math.min(255, n[2]))})` : t.match(/\b(black|white|red|green|blue|yellow|cyan|magenta|gray|grey)\b/i)?.[1];
}
function Yd(t) {
  let e = 1 / 0, n = 1 / 0, i = -1 / 0, r = -1 / 0;
  const o = (s, a) => {
    e = Math.min(e, s), n = Math.min(n, a), i = Math.max(i, s), r = Math.max(r, a);
  };
  for (const s of t)
    if ("points" in s)
      for (let a = 0; a + 1 < s.points.length; a += 2)
        o(s.points[a], s.points[a + 1]);
    else if (s.type === "rect")
      o(s.x, s.y), o(s.x + s.width, s.y + s.height);
    else if (s.type === "text")
      o(s.x, s.y), o(s.x + s.text.length * (s.size ?? 12) * 0.6, s.y + (s.size ?? 12));
    else if (s.type === "path")
      for (const a of s.commands)
        "x" in a && "y" in a && typeof a.x == "number" && typeof a.y == "number" && o(a.x, a.y), "x1" in a && "y1" in a && typeof a.x1 == "number" && typeof a.y1 == "number" && o(a.x1, a.y1), "x2" in a && "y2" in a && typeof a.x2 == "number" && typeof a.y2 == "number" && o(a.x2, a.y2);
  return Number.isFinite(e) ? { minX: e, minY: n, maxX: i, maxY: r } : void 0;
}
const Hd = 1, Vd = 2, Gd = 4, jd = 8, qd = 16, Zd = 32, Kd = 64, Qd = 128, Jd = 256, ef = 512, tf = 1024;
function nf(t, e) {
  return new rf(t, e).parse();
}
class rf {
  constructor(e, n) {
    this.bytes = e, this.sourcePath = n, this.pos = 0, this.current = { x: 0, y: 0 }, this.primitives = [], this.diagnostics = [], this.unsupportedOpcodes = [], this.opcodes = 0, this.decimalRevision = 600, this.state = {
      stroke: "#000000",
      fill: void 0,
      fillOn: !1,
      visible: !0,
      lineWidth: 1,
      fontHeight: 120,
      fontRotation: 0,
      fontName: "sans-serif"
    }, this.view = new DataView(e.buffer, e.byteOffset, e.byteLength);
  }
  parse() {
    for (; this.pos < this.bytes.length && (this.eatWhitespace(), !(this.pos >= this.bytes.length)); ) {
      const e = this.pos, n = this.u8();
      this.opcodes++;
      try {
        if (n === 40) {
          this.pos = e, this.parseExtendedAscii(e);
          continue;
        }
        if (n === 123) {
          if (!this.parseExtendedBinary(e))
            break;
          continue;
        }
        if (this.parseSingleByteOpcode(n))
          continue;
        this.unsupportedOpcodes.push({ offset: e, opcode: n, message: `Unsupported/unknown W2D single-byte opcode 0x${n.toString(16).padStart(2, "0")}.` });
        break;
      } catch (i) {
        this.unsupportedOpcodes.push({ offset: e, opcode: n, message: `Failed while decoding W2D opcode 0x${n.toString(16)}: ${String(i)}` });
        break;
      }
    }
    if (this.primitives.length > 0 ? this.diagnostics.push(U("info", "W2D_BINARY_PARSED", `Parsed ${this.primitives.length} vector primitives from binary WHIP!/W2D stream (${this.opcodes} opcodes).`, this.sourcePath)) : this.diagnostics.push(U("warning", "W2D_BINARY_NO_GEOMETRY", "Binary WHIP!/W2D parser did not emit supported geometry.", this.sourcePath)), this.unsupportedOpcodes.length > 0) {
      const e = this.unsupportedOpcodes[0];
      this.diagnostics.push(U("warning", "W2D_BINARY_PARTIAL", `${this.unsupportedOpcodes.length} unsupported opcode(s); first at byte ${e.offset}: ${e.message}`, this.sourcePath));
    }
    return {
      primitives: this.primitives,
      diagnostics: this.diagnostics,
      bounds: of(this.primitives),
      opcodes: this.opcodes,
      unsupportedOpcodes: this.unsupportedOpcodes
    };
  }
  parseSingleByteOpcode(e) {
    switch (e) {
      case 0:
        return !0;
      case 3: {
        const i = this.u8(), r = this.u8(), o = this.u8(), s = this.u8();
        return this.state.stroke = Na(i, r, o, s), this.state.fillOn && (this.state.fill = this.state.stroke), !0;
      }
      case 6:
        return this.readBinaryFont(), !0;
      case 7:
        return this.gouraudPolytriangles(16), !0;
      case 12: {
        const i = [this.point16Relative(), this.point16Relative()];
        return this.polyline(i), !0;
      }
      case 16: {
        const i = this.pointSet16Relative();
        return this.pointSetPrimitive(i), !0;
      }
      case 18: {
        const i = this.point16Relative(), r = this.u16();
        return this.ellipsePrimitive(i, r, r, 0, 0, 0), !0;
      }
      case 20:
        return this.polytriangles(this.pointSet16Relative()), !0;
      case 23:
        return this.state.lineWidth = Math.max(0.2, Math.abs(this.i32())), !0;
      case 24: {
        const i = this.point32Relative(), r = ka(this.readWhipString());
        return this.text(i, r), this.skipComplexTextOptions(), !0;
      }
      case 146: {
        const i = this.point32Relative(), r = this.u32(), o = this.u16(), s = this.u16();
        return this.ellipsePrimitive(i, r, r, o, s, 0, !1), !0;
      }
      case 172:
        return this.readCount(), !0;
      case 204:
        return this.readCount(), !0;
      case 228:
        return this.readCount(), !0;
    }
    switch (String.fromCharCode(e)) {
      case "B":
        return this.polyline(this.pointSet32Relative()), !0;
      case "C":
        return this.state.stroke = Ea(this.readAsciiInteger()), this.state.fillOn && (this.state.fill = this.state.stroke), !0;
      case "c":
        return this.state.stroke = Ea(this.u8()), this.state.fillOn && (this.state.fill = this.state.stroke), !0;
      case "E": {
        const i = this.readAsciiPoint(), r = this.readAsciiPoint();
        return this.ellipsePrimitive(i, r.x, r.y, 0, 0, 0), !0;
      }
      case "e": {
        const i = this.point32Relative(), r = this.u32(), o = this.u32(), s = this.u16(), a = this.u16(), l = this.u16();
        return this.ellipsePrimitive(i, r, o, s, a, l), !0;
      }
      case "F":
        return this.state.fillOn = !0, this.state.fill = this.state.stroke, !0;
      case "f":
        return this.state.fillOn = !1, this.state.fill = void 0, !0;
      case "g":
        return this.gouraudPolytriangles(32), !0;
      case "L": {
        const i = [this.readAsciiPoint(), this.readAsciiPoint()];
        return this.polyline(i), !0;
      }
      case "l": {
        const i = [this.point32Relative(), this.point32Relative()];
        return this.polyline(i), !0;
      }
      case "N":
        return this.i32(), !0;
      case "n":
        return this.u16(), !0;
      case "O":
        return this.current = { x: this.i32(), y: this.i32() }, !0;
      case "P":
        return this.pointSetPrimitive(this.pointSetAscii()), !0;
      case "p":
        return this.pointSetPrimitive(this.pointSet32Relative()), !0;
      case "R": {
        const i = this.readAsciiPoint(), r = this.readAsciiInteger();
        return this.ellipsePrimitive(i, r, r, 0, 0, 0), !0;
      }
      case "r": {
        const i = this.point32Relative(), r = this.u32();
        return this.ellipsePrimitive(i, r, r, 0, 0, 0), !0;
      }
      case "T":
        return this.polytriangles(this.pointSetAscii()), !0;
      case "t":
        return this.polytriangles(this.pointSet32Relative()), !0;
      case "V":
        return this.state.visible = !0, !0;
      case "v":
        return this.state.visible = !1, !0;
      case "x": {
        const i = this.point32Relative(), r = ka(this.readWhipString());
        return this.text(i, r), !0;
      }
    }
    return !1;
  }
  parseExtendedAscii(e) {
    const { token: n, expr: i } = this.readBalancedExpression(e);
    switch (n) {
      case "(W2D": {
        const r = i.match(/V(\d+)\.(\d+)/i);
        r && (this.decimalRevision = Number(r[1]) * 100 + Number(r[2]));
        break;
      }
      case "(Color": {
        const r = Pa(i);
        r.length >= 3 && (this.state.stroke = lf(r[0], r[1], r[2]));
        break;
      }
      case "(LineWeight": {
        const r = Pa(i);
        r.length >= 1 && (this.state.lineWidth = Math.max(0.2, Math.abs(r[0])));
        break;
      }
      case "(Font": {
        const r = i.match(/\(Height\s+(-?\d+)/i)?.[1], o = i.match(/\(Rotation\s+(-?\d+)/i)?.[1], s = i.match(/\(Name\s+(['"])(.*?)\1/i)?.[2];
        r && (this.state.fontHeight = Math.max(1, Math.abs(Number(r)))), o && (this.state.fontRotation = Number(o) || 0), s && (this.state.fontName = s);
        break;
      }
      case "(EndOfDWF":
        this.pos = this.bytes.length;
        break;
    }
  }
  parseExtendedBinary(e) {
    if (this.remaining() < 6)
      return !1;
    const n = this.u32(), i = this.u16();
    return i === 17 || i === 16 || i === 291 ? (this.unsupportedOpcodes.push({ offset: e, opcode: `{${i.toString(16)}}`, message: "Embedded compressed WHIP block detected. This build renders uncompressed binary W2D streams and manifest markup XML; compressed nested blocks are skipped." }), this.pos = n > 0 && this.pos + n <= this.bytes.length ? this.pos + n : this.bytes.length, !0) : n > 0 && this.pos + n <= this.bytes.length ? (this.pos += n, !0) : (this.unsupportedOpcodes.push({ offset: e, opcode: `{${i.toString(16)}}`, message: "Unsupported extended binary WHIP object with unknown payload size." }), !1);
  }
  readBinaryFont() {
    const e = this.u16();
    e & Hd && (this.state.fontName = this.readWhipString() || this.state.fontName), e & Vd && this.u8(), e & Gd && this.u8(), e & jd && this.u8(), e & qd && this.u8(), e & Zd && (this.state.fontHeight = Math.max(1, Math.abs(this.i32()))), e & Kd && (this.state.fontRotation = this.u16()), e & Qd && this.u16(), e & Jd && this.u16(), e & ef && this.u16(), e & tf && this.i32();
  }
  skipComplexTextOptions() {
    this.skipScoringOption(), this.skipScoringOption();
    for (let e = 0; e < 4; e++)
      this.i32(), this.i32();
    if (this.decimalRevision >= 600 && this.pos < this.bytes.length) {
      const e = Math.max(0, this.readCount() - 1);
      for (let n = 0; n < e; n++)
        this.readCount();
    }
  }
  skipScoringOption() {
    const e = Math.max(0, this.readCount() - 1);
    for (let n = 0; n < e; n++)
      this.readCount();
  }
  pointSetPrimitive(e) {
    this.state.fillOn ? this.polygon(e, this.state.fill ?? this.state.stroke, this.state.stroke) : this.polyline(e);
  }
  polytriangles(e) {
    if (!(!this.state.visible || e.length < 3))
      for (let n = 0; n + 2 < e.length; n++)
        this.polygon([e[n], e[n + 1], e[n + 2]], this.state.stroke, void 0);
  }
  gouraudPolytriangles(e) {
    const n = this.readCount(), i = e === 16 ? 8 : 12;
    if (n < 3 || n > Math.floor(this.remaining() / i))
      throw new Error("Invalid or truncated Gouraud polytriangle point set.");
    const r = [], o = [];
    for (let s = 0; s < n; s++)
      r.push(e === 16 ? this.point16Relative() : this.point32Relative()), o.push(Na(this.u8(), this.u8(), this.u8(), this.u8()));
    if (this.state.visible)
      for (let s = 0; s + 2 < n; s++) {
        const a = o.slice(s, s + 3), l = a.every((c) => c === a[0]);
        this.primitives.push({
          type: "polygon",
          points: dr(r.slice(s, s + 3)),
          fill: a[0],
          ...l ? {} : { vertexColors: a }
        });
      }
  }
  polyline(e) {
    !this.state.visible || e.length < 2 || this.primitives.push({ type: "polyline", points: dr(e), stroke: this.state.stroke, lineWidth: this.state.lineWidth });
  }
  polygon(e, n, i) {
    !this.state.visible || e.length < 3 || this.primitives.push({ type: "polygon", points: dr(e), fill: n, stroke: i, lineWidth: this.state.lineWidth });
  }
  ellipsePrimitive(e, n, i, r, o, s, a = this.state.fillOn) {
    const l = sf(e, n, i, r, o, s);
    a ? this.polygon(l, this.state.fill ?? this.state.stroke, this.state.stroke) : this.polyline(l);
  }
  text(e, n) {
    !this.state.visible || !n.trim() || this.primitives.push({
      type: "text",
      x: e.x,
      y: e.y,
      text: n,
      size: Math.max(10, Math.abs(this.state.fontHeight)),
      fill: this.state.stroke
    });
  }
  pointSet32Relative() {
    const e = this.readCount(), n = [];
    for (let i = 0; i < e; i++)
      n.push(this.point32Relative());
    return n;
  }
  pointSet16Relative() {
    const e = this.readCount(), n = [];
    for (let i = 0; i < e; i++)
      n.push(this.point16Relative());
    return n;
  }
  pointSetAscii() {
    const e = this.readAsciiInteger(), n = [];
    for (let i = 0; i < e; i++)
      n.push(this.readAsciiPoint());
    return n;
  }
  point32Relative() {
    const e = this.i32(), n = this.i32();
    return this.current = { x: this.current.x + e, y: this.current.y + n }, { ...this.current };
  }
  point16Relative() {
    const e = this.i16(), n = this.i16();
    return this.current = { x: this.current.x + e, y: this.current.y + n }, { ...this.current };
  }
  readAsciiPoint() {
    const e = this.readAsciiInteger();
    this.peek() === 44 && this.pos++;
    const n = this.readAsciiInteger();
    return { x: e, y: n };
  }
  readAsciiInteger() {
    this.eatWhitespace();
    const e = this.pos;
    for ((this.peek() === 43 || this.peek() === 45) && this.pos++; this.pos < this.bytes.length && af(this.bytes[this.pos]); )
      this.pos++;
    const n = li(this.bytes.subarray(e, this.pos)), i = Number.parseInt(n, 10);
    return Number.isFinite(i) ? i : 0;
  }
  readWhipString() {
    this.eatWhitespace();
    const e = this.peek();
    if (e === 123) {
      this.pos++;
      const i = this.i32(), r = Math.max(0, i * 2);
      if (this.pos + r > this.bytes.length)
        throw new Error("Truncated binary WHIP string.");
      const o = new TextDecoder("utf-16le").decode(this.bytes.subarray(this.pos, this.pos + r));
      return this.pos += r, this.peek() === 125 && this.pos++, o;
    }
    if (e === 34 || e === 39) {
      const i = this.u8(), r = [];
      let o = !1;
      for (; this.pos < this.bytes.length; ) {
        const s = this.u8();
        if (o)
          r.push(s), o = !1;
        else if (s === 92)
          r.push(s), o = !0;
        else {
          if (s === i)
            break;
          r.push(s);
        }
      }
      return li(new Uint8Array(r));
    }
    const n = this.pos;
    for (; this.pos < this.bytes.length; ) {
      const i = this.bytes[this.pos];
      if (i === 32 || i === 9 || i === 10 || i === 13 || i === 41)
        break;
      this.pos++;
    }
    return li(this.bytes.subarray(n, this.pos));
  }
  readBalancedExpression(e) {
    this.pos = e;
    let n = 0, i = 0, r = !1;
    for (; this.pos < this.bytes.length; ) {
      const a = this.u8();
      if (i)
        r ? r = !1 : a === 92 ? r = !0 : a === i && (i = 0);
      else if (a === 34 || a === 39)
        i = a;
      else if (a === 40)
        n++;
      else if (a === 41 && (n--, n <= 0))
        break;
    }
    const o = li(this.bytes.subarray(e, this.pos));
    return { token: o.match(/^\([^\s()]+/)?.[0] ?? "(", expr: o };
  }
  readCount() {
    const e = this.u8();
    return e !== 0 ? e : 256 + this.u16();
  }
  eatWhitespace() {
    for (; this.pos < this.bytes.length; ) {
      const e = this.bytes[this.pos];
      if (e === 32 || e === 9 || e === 10 || e === 13)
        this.pos++;
      else
        break;
    }
  }
  remaining() {
    return this.bytes.length - this.pos;
  }
  peek() {
    return this.pos < this.bytes.length ? this.bytes[this.pos] : void 0;
  }
  u8() {
    if (this.remaining() < 1)
      throw new Error("Unexpected EOF");
    return this.view.getUint8(this.pos++);
  }
  i16() {
    if (this.remaining() < 2)
      throw new Error("Unexpected EOF");
    const e = this.view.getInt16(this.pos, !0);
    return this.pos += 2, e;
  }
  u16() {
    if (this.remaining() < 2)
      throw new Error("Unexpected EOF");
    const e = this.view.getUint16(this.pos, !0);
    return this.pos += 2, e;
  }
  i32() {
    if (this.remaining() < 4)
      throw new Error("Unexpected EOF");
    const e = this.view.getInt32(this.pos, !0);
    return this.pos += 4, e;
  }
  u32() {
    if (this.remaining() < 4)
      throw new Error("Unexpected EOF");
    const e = this.view.getUint32(this.pos, !0);
    return this.pos += 4, e;
  }
}
function dr(t) {
  const e = [];
  for (const n of t)
    e.push(n.x, n.y);
  return e;
}
function sf(t, e, n, i, r, o) {
  let s = i, a = r;
  s === 0 && a === 0 ? a = 65536 : a <= s && (a += 65536);
  const l = a - s, c = Math.max(16, Math.min(144, Math.ceil(Math.abs(l) / 65536 * 96))), u = o * Math.PI * 2 / 65536, h = Math.cos(u), d = Math.sin(u), f = [];
  for (let m = 0; m <= c; m++) {
    const p = (s + l * m / c) * Math.PI * 2 / 65536, g = Math.cos(p) * e, y = Math.sin(p) * n;
    f.push({ x: t.x + g * h - y * d, y: t.y + g * d + y * h });
  }
  return f;
}
function ka(t) {
  return t.replace(/\\P/gi, `
`).replace(/\\L|\\l/g, "").replace(/\\O|\\o/g, "").replace(/\\H[-+]?\d*\.?\d+x;/gi, "").replace(/\\S([^;]+);/gi, "$1").replace(/\\[A-Za-z][^;]*;/g, "").replace(/\\~/g, " ").replace(/\\\\/g, "\\").trim();
}
function of(t) {
  let e = 1 / 0, n = 1 / 0, i = -1 / 0, r = -1 / 0;
  const o = (s, a) => {
    e = Math.min(e, s), n = Math.min(n, a), i = Math.max(i, s), r = Math.max(r, a);
  };
  for (const s of t)
    if ("points" in s)
      for (let a = 0; a + 1 < s.points.length; a += 2)
        o(s.points[a], s.points[a + 1]);
    else if (s.type === "rect")
      o(s.x, s.y), o(s.x + s.width, s.y + s.height);
    else if (s.type === "text") {
      const a = s.size ?? 12;
      o(s.x, s.y), o(s.x, s.y + a);
    } else if (s.type === "path")
      for (const a of s.commands)
        "x" in a && "y" in a && o(a.x, a.y), "x1" in a && "y1" in a && o(a.x1, a.y1), "x2" in a && "y2" in a && o(a.x2, a.y2);
  return Number.isFinite(e) ? { minX: e, minY: n, maxX: i, maxY: r } : void 0;
}
function af(t) {
  return t >= 48 && t <= 57;
}
function li(t) {
  return Array.from(t, (e) => String.fromCharCode(e)).join("");
}
function lf(t, e, n) {
  return `rgb(${rn(t)}, ${rn(e)}, ${rn(n)})`;
}
function Na(t, e, n, i) {
  return `rgba(${rn(t)}, ${rn(e)}, ${rn(n)}, ${Math.max(0, Math.min(1, i / 255))})`;
}
function rn(t) {
  return Math.max(0, Math.min(255, Math.round(t)));
}
function Pa(t) {
  return (t.match(/[-+]?(?:\d+\.\d*|\.\d+|\d+)(?:[eE][-+]?\d+)?/g) ?? []).map(Number).filter(Number.isFinite);
}
function Ea(t) {
  return ["#000000", "#ff0000", "#ffff00", "#00ff00", "#00ffff", "#0000ff", "#ff00ff", "#000000", "#808080", "#c0c0c0"][t] ?? "#000000";
}
function cf(t) {
  return t.entries.some((e) => /\.w2d$/i.test(e.name) || /manifest\.xml$/i.test(e.name) || /descriptor\.xml$/i.test(e.name) || /\.hsf$/i.test(e.name));
}
async function Aa(t) {
  const e = [], n = [], i = t.entries.map((l) => ({ path: l.name, mediaType: _t(l.name), size: l.uncompressedSize })), r = t.entries.find((l) => /(^|\/)manifest\.xml$/i.test(l.name));
  let o = [];
  if (r)
    try {
      o = hf(tt(await t.read(r)), r.name), e.push(U("info", "DWF_MANIFEST_FOUND", `Found DWF manifest with ${o.length} section(s).`, r.name));
    } catch (l) {
      e.push(U("warning", "DWF_MANIFEST_PARSE_FAILED", `Failed to parse DWF manifest: ${String(l)}`, r.name));
    }
  else
    e.push(U("info", "DWF_NO_MANIFEST", "No manifest.xml was found; falling back to resource discovery."));
  if (o.length > 0)
    for (const l of o) {
      const c = mr(l, /2d\s+streaming\s+graphics/i) ?? l.resources.find((m) => /\.w2d$/i.test(m.path));
      if (!c)
        continue;
      const u = mr(l, /^descriptor$/i) ?? { path: he(l.name + "/descriptor.xml") };
      let h = {};
      if (u && t.has(u.path))
        try {
          h = df(tt(await t.read(u.path)), c.path);
        } catch (m) {
          e.push(U("warning", "DWF_DESCRIPTOR_PARSE_FAILED", `Failed to parse descriptor for ${l.title}: ${String(m)}`, u.path));
        }
      const d = [], f = [];
      try {
        const m = await vc(t, c.path);
        f.push(...m.primitives), d.push(...m.diagnostics);
      } catch (m) {
        d.push(U("warning", "DWF_W2D_READ_FAILED", `Failed to read or parse ${c.path}: ${String(m)}`, c.path));
      }
      for (const m of l.resources.filter((p) => /markup\s+private/i.test(p.role ?? "") && /\.xml$/i.test(p.path)))
        if (t.has(m.path))
          try {
            const p = ff(tt(await t.read(m.path)), m.path, h.w2dTransform);
            f.push(...p.primitives), d.push(...p.diagnostics);
          } catch (p) {
            d.push(U("warning", "DWF_MARKUP_XML_PARSE_FAILED", `Failed to parse markup private XML: ${String(p)}`, m.path));
          }
      if (f.length > 0) {
        const m = mf(f), p = m ? Math.max(1, m.maxX - m.minX) : h.paperWidth ?? 1e3, g = m ? Math.max(1, m.maxY - m.minY) : h.paperHeight ?? 1e3;
        n.push({
          id: `page-${n.length + 1}`,
          name: l.title || c.title || Pi(c.path),
          kind: "w2d-text",
          sourcePath: c.path,
          width: p,
          height: g,
          primitives: f,
          bounds: m,
          diagnostics: d
        });
      } else {
        const m = mr(l, /thumbnail|preview/i) ?? l.resources.find((p) => /\.(png|jpe?g|gif|bmp)$/i.test(p.path));
        m && t.has(m.path) && n.push({
          id: `image-${n.length + 1}`,
          name: l.title || Pi(m.path),
          kind: "image",
          sourcePath: m.path,
          mediaType: m.mediaType ?? _t(m.path) ?? "image/png",
          width: 1e3,
          height: 1e3,
          diagnostics: [...d, U("warning", "DWF_IMAGE_FALLBACK", "Vector stream did not produce geometry; using section thumbnail as fallback.", m.path)]
        });
      }
    }
  n.length === 0 && await uf(t, n, e);
  const s = t.entries.filter((l) => /\.hsf$/i.test(l.name));
  if (s.length > 0 && (e.push(U("warning", "DWF_3D_HSF_DETECTED", `Detected ${s.length} HSF/3D resource(s). This frontend build reports them but does not render 3D HSF.`, s[0]?.name)), n.length === 0 && n.push({
    id: "unsupported-3d",
    name: "Unsupported 3D DWF",
    kind: "unsupported",
    width: 1e3,
    height: 1e3,
    sourcePath: s[0]?.name,
    reason: "3D HSF resource detected; not implemented in this pure frontend native renderer build.",
    diagnostics: [U("warning", "DWF_3D_HSF_UNSUPPORTED", "3D HSF rendering is not implemented in this build.", s[0]?.name)]
  })), n.length === 0) {
    const l = pf(t);
    l && n.push({
      id: "image-1",
      name: Pi(l.name),
      kind: "image",
      sourcePath: l.name,
      mediaType: _t(l.name) ?? "image/png",
      width: 1e3,
      height: 1e3,
      diagnostics: [U("info", "DWF_IMAGE_FALLBACK", "No supported vector page was found; using an embedded preview/image resource.", l.name)]
    });
  }
  n.length === 0 && n.push({
    id: "unsupported-1",
    name: "Unsupported DWF package",
    kind: "unsupported",
    width: 1e3,
    height: 1e3,
    reason: "No supported W2D, XPS FixedPage, or preview image resource was found.",
    diagnostics: [U("error", "DWF_NO_SUPPORTED_PAGE", "No supported renderable DWF resource was found.")]
  });
  const a = {
    kind: "dwf",
    pages: [],
    resources: i,
    diagnostics: e,
    packageEntries: t.entries.map((l) => l.name)
  };
  return Li(a, n, t, void 0);
}
async function uf(t, e, n) {
  const i = t.entries.filter((r) => /\.w2d$/i.test(r.name));
  for (const r of i)
    try {
      const o = await vc(t, r.name), s = o.bounds, a = s ? Math.max(1, s.maxX - s.minX) : 1e3, l = s ? Math.max(1, s.maxY - s.minY) : 1e3;
      o.primitives.length > 0 && e.push({
        id: `page-${e.length + 1}`,
        name: Pi(r.name),
        kind: "w2d-text",
        sourcePath: r.name,
        width: a,
        height: l,
        primitives: o.primitives,
        bounds: s,
        diagnostics: o.diagnostics
      });
    } catch (o) {
      n.push(U("warning", "DWF_W2D_READ_FAILED", `Failed to read ${r.name}: ${String(o)}`, r.name));
    }
}
async function vc(t, e) {
  const n = await t.read(e);
  return nc(n) ? wc(n, e) : nf(n, e);
}
function hf(t, e) {
  const n = ze(t, e);
  return Array.from(n.getElementsByTagName("*")).filter((r) => bt(r) === "Section").map((r, o) => {
    const s = fe(r, "name") ?? `section-${o + 1}`, a = fe(r, "title") ?? s, l = Array.from(r.getElementsByTagName("*")).filter((c) => bt(c).endsWith("Resource") || bt(c) === "Resource").map((c) => ({
      path: he(fe(c, "href") ?? ""),
      role: fe(c, "role"),
      mediaType: fe(c, "mime"),
      title: fe(c, "title")
    })).filter((c) => c.path.length > 0);
    return { name: s, title: a, resources: l };
  }).filter((r) => r.resources.length > 0);
}
function df(t, e) {
  const n = ze(t, "descriptor.xml"), i = Array.from(n.getElementsByTagName("*")).find((l) => bt(l) === "Paper"), r = {};
  if (i) {
    r.paperWidth = ut(i, "width"), r.paperHeight = ut(i, "height");
    const l = fe(i, "clip");
    l && (r.clip = _e(l));
  }
  const o = Array.from(n.getElementsByTagName("*")).filter((l) => /GraphicResource$/i.test(bt(l)) || bt(l) === "GraphicResource"), s = o.find((l) => he(fe(l, "href") ?? "") === he(e)) ?? o.find((l) => /2d\s+streaming\s+graphics/i.test(fe(l, "role") ?? "")), a = s ? _e(fe(s, "transform") ?? "") : [];
  return a.length >= 14 && (r.w2dTransform = { sx: a[0] || 1, sy: a[5] || a[0] || 1, tx: a[12] || 0, ty: a[13] || 0 }), r;
}
function ff(t, e, n) {
  const i = ze(t, e), r = [], o = (l, c) => n ? { x: (l - n.tx) / n.sx, y: (c - n.ty) / n.sy } : { x: l, y: c }, s = (l) => _e(fe(l, "Points") ?? fe(l, "points") ?? "");
  for (const l of Array.from(i.getElementsByTagName("*"))) {
    const c = bt(l);
    if (c === "Polyline2D" || c === "Leader") {
      const u = s(l);
      if (u.length >= 4) {
        const h = [];
        for (let f = 0; f + 1 < u.length; f += 2) {
          const m = o(u[f], u[f + 1]);
          h.push(m.x, m.y);
        }
        const d = fr(l);
        r.push({ type: "polyline", points: h, stroke: d.stroke, lineWidth: d.lineWidth });
      }
    } else if (c === "Tag" || c === "Target") {
      const u = ut(l, "CenterX"), h = ut(l, "CenterY"), d = ut(l, "Width"), f = ut(l, "Height");
      if ([u, h, d, f].every((m) => m !== void 0)) {
        const m = o(u - d / 2, h - f / 2), p = o(u + d / 2, h - f / 2), g = o(u + d / 2, h + f / 2), y = o(u - d / 2, h + f / 2), b = fr(l);
        r.push({ type: "polygon", points: [m.x, m.y, p.x, p.y, g.x, g.y, y.x, y.y], stroke: b.stroke, fill: b.fill, lineWidth: b.lineWidth });
      }
    } else if (c === "Text") {
      const u = ut(l, "X"), h = ut(l, "Y");
      if (u !== void 0 && h !== void 0) {
        const d = Array.from(l.getElementsByTagName("*")).filter((m) => bt(m) === "TextPhrase"), f = d.map((m) => fe(m, "String") ?? "").filter(Boolean).join(`
`);
        if (f) {
          const m = o(u, h), p = ut(l, "Height"), g = d.length ? ut(d[0], "FontHeight") : void 0, y = n && p ? Math.max(10, Math.abs(p / n.sy)) : g ?? 12, b = d.length ? fe(d[0], "Color") : void 0;
          r.push({ type: "text", x: m.x, y: m.y, text: f, size: y, fill: b ? Ur(b) : fr(l).stroke });
        }
      }
    }
  }
  const a = [];
  return r.length > 0 && a.push(U("info", "DWF_MARKUP_XML_PARSED", `Parsed ${r.length} markup primitive(s) from markup private XML.`, e)), { primitives: r, diagnostics: a };
}
function fr(t) {
  let e = "#0000ff", n, i = 1;
  const r = Array.from(t.getElementsByTagName("*")).filter((o) => bt(o) === "FormatProperty");
  for (const o of r) {
    const s = (fe(o, "Name") ?? "").toUpperCase(), a = (fe(o, "Enabled") ?? "true").toLowerCase() !== "false", l = fe(o, "ModifierUIntVal") ?? fe(o, "UIntValue") ?? fe(o, "DblValue") ?? fe(o, "IntValue");
    !a || l === void 0 || (s === "LINECOLOR" && (e = Ur(l)), s === "FILLCOLOR" && (n = Ur(l)), s === "LINEWEIGHT" && (i = Math.max(1, Number(l) || i)), s === "NOFILL" && /true/i.test(fe(o, "BoolValue") ?? "") && (n = void 0));
  }
  return { stroke: e, fill: n, lineWidth: i };
}
function Ur(t) {
  const e = Number(t);
  if (!Number.isFinite(e))
    return "#000000";
  const n = e >>> 0, i = n >>> 16 & 255, r = n >>> 8 & 255, o = n & 255;
  return `rgb(${i}, ${r}, ${o})`;
}
function mf(t) {
  let e = 1 / 0, n = 1 / 0, i = -1 / 0, r = -1 / 0;
  const o = (s, a) => {
    e = Math.min(e, s), n = Math.min(n, a), i = Math.max(i, s), r = Math.max(r, a);
  };
  for (const s of t)
    if ("points" in s)
      for (let a = 0; a + 1 < s.points.length; a += 2)
        o(s.points[a], s.points[a + 1]);
    else if (s.type === "rect")
      o(s.x, s.y), o(s.x + s.width, s.y + s.height);
    else if (s.type === "text") {
      const a = s.size ?? 12;
      o(s.x, s.y), o(s.x, s.y + a);
    } else if (s.type === "path")
      for (const a of s.commands)
        "x" in a && "y" in a && o(a.x, a.y), "x1" in a && "y1" in a && o(a.x1, a.y1), "x2" in a && "y2" in a && o(a.x2, a.y2);
  return Number.isFinite(e) ? { minX: e, minY: n, maxX: i, maxY: r } : void 0;
}
function mr(t, e) {
  return t.resources.find((n) => e.test(n.role ?? ""));
}
function fe(t, e) {
  return t.getAttribute(e) ?? t.getAttribute(`dwf:${e}`) ?? t.getAttribute(`ePlot:${e}`) ?? Array.from(t.attributes).find((n) => n.localName === e)?.value ?? void 0;
}
function bt(t) {
  const e = t.localName || t.nodeName, n = e.indexOf(":");
  return n >= 0 ? e.slice(n + 1) : e;
}
function ut(t, e) {
  const n = fe(t, e);
  if (n === void 0)
    return;
  const i = Number(n);
  return Number.isFinite(i) ? i : void 0;
}
function Pi(t) {
  const e = t.lastIndexOf("/");
  return e >= 0 ? t.slice(e + 1) : t;
}
function pf(t) {
  const e = t.entries.filter((n) => /\.(png|jpe?g|gif|bmp)$/i.test(n.name));
  if (e.length !== 0)
    return e.sort((n, i) => Ta(i.name, i.uncompressedSize) - Ta(n.name, n.uncompressedSize))[0];
}
function Ta(t, e) {
  let n = Math.min(e, 1e7) / 1e3;
  return /thumbnail|preview/i.test(t) && (n += 5e3), ic(t) === "png" && (n += 100), n;
}
async function Cc(t, e = {}) {
  const n = await gf(t), i = e.fileName ?? (t instanceof File ? t.name : void 0) ?? "document.dwf";
  if (yh(n)) {
    const s = ls.open(n, e.inflater);
    return Cd(s) ? await ga(s) : cf(s) ? await Aa(s) : s.entries.some((a) => /\.fpage$/i.test(a.name)) ? await ga(s) : await Aa(s);
  }
  if (nc(n)) {
    const s = wc(n, i), a = s.format === "legacy-ascii-dwf", l = [{
      id: "page-1",
      name: i,
      kind: "w2d-text",
      width: s.bounds ? Math.max(1, s.bounds.maxX - s.bounds.minX) : 1e3,
      height: s.bounds ? Math.max(1, s.bounds.maxY - s.bounds.minY) : 1e3,
      sourcePath: i,
      primitives: s.primitives,
      bounds: s.bounds,
      diagnostics: s.diagnostics
    }], c = {
      kind: a ? "dwf" : "unknown",
      pages: [],
      resources: [{ path: i, mediaType: a ? "model/vnd.dwf" : "text/plain", size: n.byteLength }],
      diagnostics: a ? [U("info", "LEGACY_ASCII_DWF_MODE", `Opened ${s.version ?? "legacy"} readable WHIP!/W2D stream as a classic DWF document.`, i)] : [U("warning", "RAW_TEXT_W2D_MODE", "Input is not a DWF ZIP package; opened it as a textual W2D-like vector stream.", i)],
      packageEntries: [i]
    };
    return Li(c, l);
  }
  const r = {
    id: "unsupported-raw",
    name: i,
    kind: "unsupported",
    width: 1e3,
    height: 1e3,
    sourcePath: i,
    reason: "Input is neither a ZIP-based DWF/DWFx package nor a supported textual W2D stream.",
    diagnostics: [U("error", "UNSUPPORTED_RAW_FORMAT", "Unsupported raw DWF input. DWF 6+/DWFx ZIP packages or readable legacy WHIP!/W2D streams are required for this build.", i)]
  }, o = {
    kind: "unknown",
    pages: [],
    resources: [{ path: i, size: n.byteLength }],
    diagnostics: r.diagnostics,
    packageEntries: [i]
  };
  return Li(o, [r]);
}
async function gf(t) {
  return t instanceof Uint8Array ? t : t instanceof ArrayBuffer ? new Uint8Array(t) : new Uint8Array(await t.arrayBuffer());
}
const Ia = { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
function Ge(t, e) {
  return {
    a: t.a * e.a + t.c * e.b,
    b: t.b * e.a + t.d * e.b,
    c: t.a * e.c + t.c * e.d,
    d: t.b * e.c + t.d * e.d,
    e: t.a * e.e + t.c * e.f + t.e,
    f: t.b * e.e + t.d * e.f + t.f
  };
}
function yt(t, e, n) {
  return [t.a * e + t.c * n + t.e, t.b * e + t.d * n + t.f];
}
function _i(t) {
  if (!t)
    return { ...Ia };
  const e = _e(t);
  return e.length >= 6 ? { a: e[0], b: e[1], c: e[2], d: e[3], e: e[4], f: e[5] } : { ...Ia };
}
function Xe(t, e = 1) {
  if (!t || t === "Transparent" || t === "{x:Null}")
    return;
  let n = t.trim();
  if (n.startsWith("{") || n.includes("Brush"))
    return;
  const i = Mc(n);
  if (i && (n = i), n.startsWith("sc#")) {
    const r = _e(n);
    if (r.length >= 3) {
      const o = r.length >= 4 ? 1 : 0, s = r.length >= 4 ? r[0] : 1, a = Math.round((r[o] ?? 0) * 255), l = Math.round((r[o + 1] ?? 0) * 255), c = Math.round((r[o + 2] ?? 0) * 255);
      return ci(a, l, c, s * e);
    }
  }
  if (n.startsWith("#")) {
    const r = n.slice(1);
    if (r.length === 3) {
      const o = parseInt(r[0] + r[0], 16), s = parseInt(r[1] + r[1], 16), a = parseInt(r[2] + r[2], 16);
      return ci(o, s, a, e);
    }
    if (r.length === 6)
      return ci(parseInt(r.slice(0, 2), 16), parseInt(r.slice(2, 4), 16), parseInt(r.slice(4, 6), 16), e);
    if (r.length === 8) {
      const o = parseInt(r.slice(0, 2), 16) / 255;
      return ci(parseInt(r.slice(2, 4), 16), parseInt(r.slice(4, 6), 16), parseInt(r.slice(6, 8), 16), o * e);
    }
  }
  return /^rgba?\(/i.test(n), n;
}
function Rt(t, e = 4278190080) {
  if (!t)
    return e;
  const n = t.trim(), i = n.match(/^rgba?\(([^)]+)\)/i);
  if (i) {
    const o = i[1].split(",").map((u) => u.trim()), s = Number(o[0] ?? 0), a = Number(o[1] ?? 0), l = Number(o[2] ?? 0), c = o[3] === void 0 ? 1 : Number(o[3]);
    return pr(s, a, l, Math.round(c * 255));
  }
  if (n.startsWith("#")) {
    const o = n.slice(1);
    if (o.length === 6)
      return pr(parseInt(o.slice(0, 2), 16), parseInt(o.slice(2, 4), 16), parseInt(o.slice(4, 6), 16), 255);
    if (o.length === 8)
      return pr(parseInt(o.slice(2, 4), 16), parseInt(o.slice(4, 6), 16), parseInt(o.slice(6, 8), 16), parseInt(o.slice(0, 2), 16));
  }
  const r = Mc(n);
  return r ? Rt(r, e) : e;
}
function pr(t, e, n, i) {
  return t = Dt(t), e = Dt(e), n = Dt(n), i = Dt(i), t & 255 | (e & 255) << 8 | (n & 255) << 16 | (i & 255) << 24;
}
function ci(t, e, n, i) {
  return `rgba(${Dt(t)}, ${Dt(e)}, ${Dt(n)}, ${Math.max(0, Math.min(1, i))})`;
}
function Dt(t) {
  return Math.max(0, Math.min(255, Math.round(t)));
}
function Mc(t) {
  switch (t.toLowerCase()) {
    case "black":
      return "#000000";
    case "white":
      return "#ffffff";
    case "red":
      return "#ff0000";
    case "green":
      return "#008000";
    case "blue":
      return "#0000ff";
    case "yellow":
      return "#ffff00";
    case "cyan":
      return "#00ffff";
    case "magenta":
      return "#ff00ff";
    case "gray":
    case "grey":
      return "#808080";
    case "transparent":
      return "#00000000";
    default:
      return;
  }
}
function Ri(t) {
  const e = t.margin ?? 24, n = Math.max(1, t.canvasWidth - e * 2), i = Math.max(1, t.canvasHeight - e * 2), o = Math.min(n / Math.max(1, t.pageWidth), i / Math.max(1, t.pageHeight)) * (t.zoom ?? 1), s = (t.canvasWidth - t.pageWidth * o) / 2 + (t.panX ?? 0) - (t.sourceMinX ?? 0) * o, a = (t.canvasHeight - t.pageHeight * o) / 2 + (t.panY ?? 0) - (t.sourceMinY ?? 0) * o;
  return { a: o, b: 0, c: 0, d: o, e: s, f: a };
}
function us(t, e, n, i = 1, r = 0, o = 0) {
  const s = t.bounds, a = s?.minX ?? 0;
  s?.minY;
  const l = s?.maxY ?? t.height, c = s ? Math.max(1, s.maxX - s.minX) : t.width, u = s ? Math.max(1, s.maxY - s.minY) : t.height, h = 24, d = Math.max(1, e - h * 2), f = Math.max(1, n - h * 2), m = Math.min(d / Math.max(1, c), f / Math.max(1, u)) * i, p = (e - c * m) / 2 + r, g = (n - u * m) / 2 + o;
  return { a: m, b: 0, c: 0, d: -m, e: p - a * m, f: g + l * m };
}
function yn(t) {
  const e = Math.hypot(t.a, t.b), n = Math.hypot(t.c, t.d);
  return Math.max(1e-12, (e + n) * 0.5);
}
function ji(t) {
  const e = t.getBoundingClientRect?.(), n = e && e.width > 0 ? e.width : Number(t.style.width?.replace("px", "")) || t.width;
  return Math.max(1, t.width / Math.max(1, n));
}
function dn(t, e, n = {}, i) {
  const r = yn(e), o = Math.max(0, Math.abs(t || 0) * r), s = n.lineWeightMode ?? "adaptive";
  if (s === "physical")
    return Math.max(1e-6, Math.abs(t || 1));
  const a = Math.max(1, i.dpr || 1), l = Math.max(0.25, (n.minStrokeCssPx ?? 0.55) * a);
  if (s === "hairline")
    return l / r;
  const c = Math.max(0.05, i.zoom ?? 1), u = n.maxOverviewStrokeCssPx ?? 1.15, h = c <= 1 ? u : Math.min(24, u * (1 + Math.log2(c) * 1.6)), d = Math.max(l, h * a);
  return Math.max(l, Math.min(o, d)) / r;
}
function Sc(t, e, n = {}, i) {
  if ((n.lineWeightMode ?? "adaptive") === "physical")
    return !0;
  const r = Math.max(1, i.dpr || 1), o = n.minTextCssPx ?? 3.5;
  return Math.abs(t * yn(e)) >= o * r;
}
function kc(t, e, n = {}, i) {
  if (!t || (n.lineWeightMode ?? "adaptive") === "physical")
    return !0;
  const r = Math.max(1, i.dpr || 1), o = Math.max(0, n.minFilledAreaCssPx ?? 0.12) * r * r;
  if (o <= 0)
    return !0;
  const s = ui(e, t.minX, t.minY), a = ui(e, t.maxX, t.minY), l = ui(e, t.maxX, t.maxY), c = ui(e, t.minX, t.maxY), u = [s[0], a[0], l[0], c[0]], h = [s[1], a[1], l[1], c[1]];
  return (Math.max(...u) - Math.min(...u)) * (Math.max(...h) - Math.min(...h)) >= o;
}
function ui(t, e, n) {
  return [t.a * e + t.c * n + t.e, t.b * e + t.d * n + t.f];
}
class Nc {
  constructor(e = {}) {
    this.fbPtr = 0, this.fbBytes = 0, this.width = 0, this.height = 0, this.wasmUrl = e.wasmUrl ?? "./public/dwfv-render.wasm";
  }
  async init() {
    if (this.exports)
      return;
    const e = await fetch(this.wasmUrl);
    if (!e.ok)
      throw new Error(`Failed to load WASM raster backend: ${e.status} ${e.statusText}`);
    const n = await e.arrayBuffer(), i = await WebAssembly.instantiate(n, {});
    this.exports = i.instance.exports;
  }
  begin(e, n, i = "#ffffff") {
    const r = this.requireExports();
    this.width = Math.max(1, Math.floor(e)), this.height = Math.max(1, Math.floor(n)), this.fbBytes = this.width * this.height * 4, r.dwfv_reset_heap(), this.fbPtr = r.dwfv_alloc(this.fbBytes), this.ensureMemory(this.fbPtr + this.fbBytes), r.dwfv_clear(this.fbPtr, this.width, this.height, Rt(i, 4294967295));
  }
  drawPolyline(e, n, i, r = 1) {
    const o = this.requireExports();
    if (e.length < 4 || !i)
      return;
    const s = Math.floor(e.length / 2), a = this.allocF32(s * 2), l = new Float32Array(o.memory.buffer, a, s * 2);
    for (let c = 0; c < s; c++) {
      const [u, h] = yt(n, e[c * 2], e[c * 2 + 1]);
      l[c * 2] = u, l[c * 2 + 1] = h;
    }
    o.dwfv_draw_polyline(this.fbPtr, this.width, this.height, a, s, Rt(i, 4278190080), Math.max(1, r));
  }
  drawPolygon(e, n, i) {
    const r = this.requireExports();
    if (e.length < 6 || !i)
      return;
    const o = Math.floor(e.length / 2), s = this.allocF32(o * 2), a = new Float32Array(r.memory.buffer, s, o * 2);
    for (let l = 0; l < o; l++) {
      const [c, u] = yt(n, e[l * 2], e[l * 2 + 1]);
      a[l * 2] = c, a[l * 2 + 1] = u;
    }
    r.dwfv_draw_polygon(this.fbPtr, this.width, this.height, s, o, Rt(i, 4278190080));
  }
  toImageData() {
    const e = this.requireExports(), n = new Uint8ClampedArray(e.memory.buffer, this.fbPtr, this.fbBytes);
    return new ImageData(new Uint8ClampedArray(n), this.width, this.height);
  }
  allocF32(e) {
    const n = this.requireExports(), i = e * 4, r = n.dwfv_alloc(i);
    return this.ensureMemory(r + i), r;
  }
  ensureMemory(e) {
    const n = this.requireExports(), i = 65536, r = n.memory.buffer.byteLength;
    e > r && n.memory.grow(Math.ceil((e - r) / i));
  }
  requireExports() {
    if (!this.exports)
      throw new Error("WASM backend is not initialized. Call init() first.");
    return this.exports;
  }
}
const Bi = 12, Fa = 128 * 1024 * 1024, bf = 4, yf = { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
class xf {
  constructor(e) {
    this.scenes = /* @__PURE__ */ new Map(), this.gpuBytes = 0, this.tick = 0, this.canvas = e ?? document.createElement("canvas");
    const n = this.canvas.getContext("webgl", {
      alpha: !1,
      antialias: !0,
      depth: !1,
      stencil: !1,
      preserveDrawingBuffer: !0,
      powerPreference: "high-performance"
    });
    if (!n)
      throw new Error("WebGLRenderingContext is not available.");
    this.gl = n, this.program = _f(n, Rf, Bf), this.aPos = n.getAttribLocation(this.program, "a_pos"), this.aColor = n.getAttribLocation(this.program, "a_color");
    const i = n.getUniformLocation(this.program, "u_matrix"), r = n.getUniformLocation(this.program, "u_viewport");
    if (this.aPos < 0 || this.aColor < 0 || !i || !r)
      throw new Error("Failed to resolve WebGL shader locations.");
    this.uMatrix = i, this.uViewport = r;
  }
  render(e, n, i, r = {}) {
    const o = [];
    if (i.width <= 0 || i.height <= 0)
      return { commands: 0, warnings: o, gpuBytes: this.gpuBytes, vertexCount: 0, pathCount: 0, cacheHit: !0 };
    this.resize(i.width, i.height);
    const s = Ri({
      canvasWidth: this.canvas.width,
      canvasHeight: this.canvas.height,
      pageWidth: e.width,
      pageHeight: e.height,
      zoom: r.zoom,
      panX: r.panX,
      panY: r.panY
    }), a = { dpr: ji(i), zoom: r.zoom ?? 1 }, l = Pf(e, s, r);
    let c = this.scenes.get(l);
    const u = !!c;
    if (!c) {
      const f = wf(n);
      c = this.compileScene(e, l, f, s, r, a), this.scenes.set(l, c), this.gpuBytes += c.gpuBytes, this.evictIfNeeded(r), c = this.scenes.get(l) ?? c;
    }
    c.lastUsed = ++this.tick;
    const h = this.gl, d = Df(r.background ?? "#ffffff");
    if (h.viewport(0, 0, this.canvas.width, this.canvas.height), h.disable(h.DEPTH_TEST), h.disable(h.CULL_FACE), h.enable(h.BLEND), h.blendFunc(h.SRC_ALPHA, h.ONE_MINUS_SRC_ALPHA), h.clearColor(d[0], d[1], d[2], d[3]), h.clear(h.COLOR_BUFFER_BIT), h.useProgram(this.program), h.bindBuffer(h.ARRAY_BUFFER, c.buffer), h.enableVertexAttribArray(this.aPos), h.vertexAttribPointer(this.aPos, 2, h.FLOAT, !1, Bi, 0), h.enableVertexAttribArray(this.aColor), h.vertexAttribPointer(this.aColor, 4, h.UNSIGNED_BYTE, !0, Bi, 8), h.uniform4f(this.uMatrix, s.a, s.b, s.c, s.d), h.uniform4f(this.uViewport, s.e, s.f, this.canvas.width, this.canvas.height), h.drawArrays(h.TRIANGLES, 0, c.vertexCount), r.compositeToTarget ?? !0) {
      const f = i.getContext("2d");
      if (!f)
        throw new Error("CanvasRenderingContext2D is not available for WebGL compositing.");
      f.save(), f.setTransform(1, 0, 0, 1, 0, 0), f.clearRect(0, 0, i.width, i.height), f.drawImage(this.canvas, 0, 0), f.restore();
    }
    return c.vertexCount === 0 && o.push(U("warning", "WEBGL_XPS_EMPTY_SCENE", "WebGL XPS scene contained no drawable vector geometry; Canvas/WASM fallback may be required.", e.sourcePath)), {
      commands: c.pathCount,
      warnings: o,
      gpuBytes: this.gpuBytes,
      vertexCount: c.vertexCount,
      pathCount: c.pathCount,
      cacheHit: u
    };
  }
  dispose() {
    for (const e of this.scenes.values())
      this.gl.deleteBuffer(e.buffer);
    this.scenes.clear(), this.gpuBytes = 0;
  }
  resize(e, n) {
    (this.canvas.width !== e || this.canvas.height !== n) && (this.canvas.width = e, this.canvas.height = n);
  }
  compileScene(e, n, i, r, o, s) {
    const a = new Cf();
    let l = 0;
    for (const m of i)
      l++, vf(a, m, r, o, s);
    const c = a.byteLength, u = o.maxGpuCacheBytes ?? Fa;
    if (c > u)
      throw new Error(`WebGL XPS scene buffer would require ${_a(c)}, exceeding maxGpuCacheBytes=${_a(u)}.`);
    const h = this.gl, d = h.createBuffer();
    if (!d)
      throw new Error("Failed to allocate WebGLBuffer.");
    h.bindBuffer(h.ARRAY_BUFFER, d), h.bufferData(h.ARRAY_BUFFER, a.toArrayBuffer(), h.STATIC_DRAW);
    const f = h.getError();
    if (f !== h.NO_ERROR)
      throw h.deleteBuffer(d), new Error(`WebGL XPS buffer upload failed: 0x${f.toString(16)} for ${e.sourcePath}.`);
    return { key: n, buffer: d, vertexCount: a.vertexCount, gpuBytes: c, pathCount: l, lastUsed: ++this.tick };
  }
  evictIfNeeded(e) {
    const n = e.maxGpuCacheBytes ?? Fa, i = e.maxCachedScenes ?? bf;
    for (; this.scenes.size > Math.max(1, i) || this.gpuBytes > n; ) {
      let r;
      for (const o of this.scenes.values())
        (!r || o.lastUsed < r.lastUsed) && (r = o);
      if (!r)
        break;
      this.scenes.delete(r.key), this.gl.deleteBuffer(r.buffer), this.gpuBytes -= r.gpuBytes;
    }
  }
}
function wf(t) {
  const e = [];
  return Pc(t, yf, 1, e), e;
}
function Pc(t, e, n, i) {
  const r = V(t), o = Ef(t), s = Ge(e, o), a = n * Tc(B(t, "Opacity"));
  if (r === "Path") {
    const l = Af(t);
    if (l.length > 0) {
      const c = Da(t, "Fill", a), u = Da(t, "Stroke", a), h = Number(B(t, "StrokeThickness") ?? 1);
      (c || u && h > 0) && i.push({
        commands: l,
        matrix: s,
        opacity: a,
        fill: c,
        stroke: u,
        thickness: Number.isFinite(h) ? h : 1,
        lineStyle: Ff(t),
        fillRule: If(t),
        bounds: Lf(l)
      });
    }
  }
  for (const l of Pe(t))
    V(l).includes(".") || Pc(l, s, a, i);
}
function vf(t, e, n, i, r) {
  const o = Ge(n, e.matrix), s = yn(e.matrix), a = Math.max(1e-6, e.thickness || 1), l = Math.max(0.01, dn(a, o, i, r) * s), c = Gi(e.commands, 0.5), u = e.fill ? Xr(e.fill) : void 0, h = e.stroke ? Xr(e.stroke) : void 0;
  if (u && kc(e.bounds, o, i, r))
    for (const d of c)
      (d.closed || d.points.length >= 6) && Mf(t, La(d.points, e.matrix), u);
  if (h && e.thickness > 0)
    for (const d of c) {
      const f = La(d.points, e.matrix), m = d.closed ? kf(f) : f;
      e.lineStyle.dash.length > 0 ? Sf(t, m, l, e.lineStyle, h) : Ec(t, m, l, h);
    }
}
let Cf = class {
  constructor() {
    this.buffer = new ArrayBuffer(64 * 1024), this.view = new DataView(this.buffer), this.vertexCount = 0;
  }
  get byteLength() {
    return this.vertexCount * Bi;
  }
  push(e, n, i) {
    if (!Number.isFinite(e) || !Number.isFinite(n))
      return;
    const r = this.byteLength;
    this.ensure(Bi), this.view.setFloat32(r, e, !0), this.view.setFloat32(r + 4, n, !0), this.view.setUint8(r + 8, i.r), this.view.setUint8(r + 9, i.g), this.view.setUint8(r + 10, i.b), this.view.setUint8(r + 11, i.a), this.vertexCount++;
  }
  toArrayBuffer() {
    return this.buffer.slice(0, this.byteLength);
  }
  ensure(e) {
    const n = this.byteLength + e;
    if (n <= this.buffer.byteLength)
      return;
    let i = this.buffer.byteLength;
    for (; i < n; )
      i *= 2;
    const r = new ArrayBuffer(i);
    new Uint8Array(r).set(new Uint8Array(this.buffer, 0, this.byteLength)), this.buffer = r, this.view = new DataView(this.buffer);
  }
};
function Mf(t, e, n) {
  if (e.length < 3)
    return;
  const i = e[0];
  for (let r = 1; r + 1 < e.length; r++) {
    const o = e[r], s = e[r + 1];
    Nf(i, o, s) < 1e-6 || (t.push(i.x, i.y, n), t.push(o.x, o.y, n), t.push(s.x, s.y, n));
  }
}
function Ec(t, e, n, i) {
  if (e.length < 2)
    return;
  const r = Math.max(0.05, n * 0.5);
  for (let o = 0; o + 1 < e.length; o++)
    Ac(t, e[o], e[o + 1], r, i);
}
function Sf(t, e, n, i, r) {
  if (e.length < 2 || i.dash.length === 0)
    return;
  const o = i.dash.map((h) => Math.max(0.01, h * n)), s = o.reduce((h, d) => h + d, 0);
  if (s <= 0.01) {
    Ec(t, e, n, r);
    return;
  }
  let a = 0, l = o[0], c = !0, u = (i.dashOffset * n % s + s) % s;
  for (; u > l; )
    u -= l, a = (a + 1) % o.length, l = o[a], c = !c;
  l -= u;
  for (let h = 0; h + 1 < e.length; h++) {
    const d = e[h], f = e[h + 1], m = f.x - d.x, p = f.y - d.y, g = Math.hypot(m, p);
    if (g <= 1e-9)
      continue;
    let y = 0;
    for (; y < g - 1e-9; ) {
      const b = Math.min(l, g - y);
      if (c && b > 1e-9) {
        const x = y / g, w = (y + b) / g;
        Ac(t, { x: d.x + m * x, y: d.y + p * x }, { x: d.x + m * w, y: d.y + p * w }, Math.max(0.05, n * 0.5), r);
      }
      y += b, l -= b, l <= 1e-9 && (a = (a + 1) % o.length, l = o[a], c = !c);
    }
  }
}
function Ac(t, e, n, i, r) {
  const o = n.x - e.x, s = n.y - e.y, a = Math.hypot(o, s);
  if (a <= 1e-9)
    return;
  const l = -s / a * i, c = o / a * i, u = e.x + l, h = e.y + c, d = e.x - l, f = e.y - c, m = n.x - l, p = n.y - c, g = n.x + l, y = n.y + c;
  t.push(u, h, r), t.push(d, f, r), t.push(m, p, r), t.push(u, h, r), t.push(m, p, r), t.push(g, y, r);
}
function La(t, e) {
  const n = [];
  for (let i = 0; i + 1 < t.length; i += 2) {
    const [r, o] = yt(e, t[i] ?? 0, t[i + 1] ?? 0);
    n.push({ x: r, y: o });
  }
  return n;
}
function kf(t) {
  if (t.length < 2)
    return t;
  const e = t[0], n = t[t.length - 1];
  return e.x === n.x && e.y === n.y ? t : [...t, { x: e.x, y: e.y }];
}
function Nf(t, e, n) {
  return Math.abs((e.x - t.x) * (n.y - t.y) - (e.y - t.y) * (n.x - t.x));
}
function Pf(t, e, n) {
  const i = n.lineWeightMode ?? "adaptive", r = i === "physical" ? "physical" : String(Math.round(Math.log2(Math.max(1e-12, yn(e))) * 8));
  return `${t.id}|${t.sourcePath}|${t.width}x${t.height}|lw:${i}:${r}`;
}
function Ef(t) {
  let e = _i(B(t, "RenderTransform") ?? B(t, "Transform"));
  for (const r of Pe(t)) {
    const o = V(r);
    if (o.endsWith(".RenderTransform") || o.endsWith(".Transform")) {
      const s = Pe(r).find((a) => V(a) === "MatrixTransform");
      s && (e = Ge(e, _i(B(s, "Matrix"))));
    }
  }
  const n = Number(B(t, "Canvas.Left") ?? 0), i = Number(B(t, "Canvas.Top") ?? 0);
  return (n || i) && (e = Ge({ a: 1, b: 0, c: 0, d: 1, e: n, f: i }, e)), e;
}
function Af(t) {
  const e = B(t, "Data");
  if (e)
    return Pt(e);
  for (const n of Pe(t))
    if (V(n) === "Path.Data")
      for (const i of Pe(n)) {
        const r = B(i, "Figures");
        if (r)
          return Pt(r);
      }
  return [];
}
function Da(t, e, n) {
  const i = B(t, e);
  if (i)
    return Xe(i, n);
  const r = Tf(t, e, "SolidColorBrush");
  if (r)
    return Xe(B(r, "Color"), n * Tc(B(r, "Opacity")));
}
function Tf(t, e, n) {
  const i = `${V(t)}.${e}`;
  for (const r of Pe(t))
    if (V(r) === i)
      return Pe(r).find((o) => V(o) === n);
}
function Tc(t) {
  if (!t)
    return 1;
  const e = Number(t);
  return Number.isFinite(e) ? Math.max(0, Math.min(1, e)) : 1;
}
function If(t) {
  const e = B(t, "Data") ?? "";
  return /F0/.test(e) ? "nonzero" : "evenodd";
}
function Ff(t) {
  const e = (B(t, "StrokeStartLineCap") ?? "").toLowerCase(), n = (B(t, "StrokeEndLineCap") ?? "").toLowerCase(), i = (B(t, "StrokeDashCap") ?? "").toLowerCase(), r = e === "round" || n === "round" || i === "round" ? "round" : e === "square" || n === "square" || i === "square" ? "square" : "butt", o = (B(t, "StrokeLineJoin") ?? "").toLowerCase(), s = o === "round" ? "round" : o === "bevel" ? "bevel" : "miter", a = Number(B(t, "StrokeMiterLimit") ?? 10);
  return {
    cap: r,
    join: s,
    miterLimit: Number.isFinite(a) && a > 0 ? a : 10,
    dash: _e(B(t, "StrokeDashArray") ?? "").filter((l) => Number.isFinite(l) && l > 0),
    dashOffset: Number(B(t, "StrokeDashOffset") ?? 0) || 0
  };
}
function Lf(t) {
  let e = 1 / 0, n = 1 / 0, i = -1 / 0, r = -1 / 0;
  const o = (s, a) => {
    !Number.isFinite(s) || !Number.isFinite(a) || (e = Math.min(e, s), n = Math.min(n, a), i = Math.max(i, s), r = Math.max(r, a));
  };
  for (const s of t)
    s.type === "M" || s.type === "L" ? o(s.x, s.y) : s.type === "C" ? (o(s.x1, s.y1), o(s.x2, s.y2), o(s.x, s.y)) : s.type === "Q" ? (o(s.x1, s.y1), o(s.x, s.y)) : s.type === "A" && (o(s.x - s.rx, s.y - s.ry), o(s.x + s.rx, s.y + s.ry));
  return Number.isFinite(e) ? { minX: e, minY: n, maxX: i, maxY: r } : void 0;
}
function Xr(t) {
  const e = Rt(t, 4278190080);
  return { r: e & 255, g: e >>> 8 & 255, b: e >>> 16 & 255, a: e >>> 24 & 255 };
}
function Df(t) {
  const e = Xr(t);
  return [e.r / 255, e.g / 255, e.b / 255, e.a / 255];
}
function _a(t) {
  return t < 1024 ? `${t} B` : t < 1024 * 1024 ? `${(t / 1024).toFixed(1)} KiB` : `${(t / 1024 / 1024).toFixed(1)} MiB`;
}
function _f(t, e, n) {
  const i = Ra(t, t.VERTEX_SHADER, e), r = Ra(t, t.FRAGMENT_SHADER, n), o = t.createProgram();
  if (!o)
    throw new Error("Failed to create WebGLProgram.");
  if (t.attachShader(o, i), t.attachShader(o, r), t.linkProgram(o), t.deleteShader(i), t.deleteShader(r), !t.getProgramParameter(o, t.LINK_STATUS)) {
    const s = t.getProgramInfoLog(o) ?? "unknown link error";
    throw t.deleteProgram(o), new Error(`WebGL program link failed: ${s}`);
  }
  return o;
}
function Ra(t, e, n) {
  const i = t.createShader(e);
  if (!i)
    throw new Error("Failed to create WebGLShader.");
  if (t.shaderSource(i, n), t.compileShader(i), !t.getShaderParameter(i, t.COMPILE_STATUS)) {
    const r = t.getShaderInfoLog(i) ?? "unknown shader compile error";
    throw t.deleteShader(i), new Error(`WebGL shader compile failed: ${r}`);
  }
  return i;
}
const Rf = `
attribute vec2 a_pos;
attribute vec4 a_color;
uniform vec4 u_matrix;
uniform vec4 u_viewport;
varying vec4 v_color;
void main() {
  float x = u_matrix.x * a_pos.x + u_matrix.z * a_pos.y + u_viewport.x;
  float y = u_matrix.y * a_pos.x + u_matrix.w * a_pos.y + u_viewport.y;
  vec2 clip = vec2((x / u_viewport.z) * 2.0 - 1.0, 1.0 - (y / u_viewport.w) * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  v_color = a_color;
}
`, Bf = `
precision mediump float;
varying vec4 v_color;
void main() {
  gl_FragColor = v_color;
}
`;
class Of {
  constructor(e) {
    this.document = e, this.fontCache = /* @__PURE__ */ new Map(), this.xmlCache = /* @__PURE__ */ new Map();
  }
  async render(e, n, i = {}) {
    if (!this.document.opc)
      throw new Error("XPS page requires an OPC package view.");
    const o = Hi(e.diagnostics), a = (await this.getXmlDocument(e.sourcePath)).documentElement, l = n.getContext("2d");
    if (!l)
      throw new Error("CanvasRenderingContext2D is not available.");
    const c = i.background ?? "#ffffff", u = { dpr: ji(n), zoom: i.zoom ?? 1 }, h = Ri({ canvasWidth: n.width, canvasHeight: n.height, pageWidth: e.width, pageHeight: e.height, zoom: i.zoom, panX: i.panX, panY: i.panY });
    let d = 0;
    if (i.preferWebgl ?? !0)
      try {
        const f = this.getWebGlBackend(i.webglCanvas);
        i.webglCanvas && (i.webglCanvas.style.visibility = "visible");
        const m = f.render(e, a, n, { ...i, compositeToTarget: !i.webglCanvas });
        return l.save(), l.setTransform(1, 0, 0, 1, 0, 0), l.clearRect(0, 0, n.width, n.height), l.restore(), d += m.commands, d += await this.renderElementToCanvas(a, l, e.sourcePath, h, 1, o, { vectors: !1, overlays: !0 }, i, u), o.push(...m.warnings), { backend: "webgl-xps", commands: d, warnings: o };
      } catch (f) {
        i.webglCanvas && (i.webglCanvas.style.visibility = "hidden"), o.push(U("warning", "WEBGL_XPS_BACKEND_FALLBACK", `WebGL XPS vector path failed, falling back to ${i.preferWasm ? "WASM raster" : "Canvas2D"}: ${String(f)}`, e.sourcePath));
      }
    if (i.webglCanvas && (i.webglCanvas.style.visibility = "hidden"), i.preferWasm)
      try {
        return this.wasm ?? (this.wasm = new Nc({ wasmUrl: i.wasmUrl })), await this.wasm.init(), this.wasm.begin(n.width, n.height, c), d += this.renderElementToWasm(a, h, 1, o, i, u), l.setTransform(1, 0, 0, 1, 0, 0), l.putImageData(this.wasm.toImageData(), 0, 0), d += await this.renderElementToCanvas(a, l, e.sourcePath, h, 1, o, { vectors: !1, overlays: !0 }, i, u), { backend: "wasm-raster", commands: d, warnings: o };
      } catch (f) {
        o.push(U("warning", "WASM_BACKEND_FALLBACK", `WASM raster path failed, falling back to Canvas2D: ${String(f)}`));
      }
    return l.save(), l.setTransform(1, 0, 0, 1, 0, 0), l.fillStyle = c, l.fillRect(0, 0, n.width, n.height), l.restore(), d += await this.renderElementToCanvas(a, l, e.sourcePath, h, 1, o, { vectors: !0, overlays: !0 }, i, u), { backend: "canvas2d", commands: d, warnings: o };
  }
  getWebGlBackend(e) {
    return (!this.webgl || this.webglCanvas !== e) && (this.webgl?.dispose(), this.webgl = new xf(e), this.webglCanvas = e), this.webgl;
  }
  getXmlDocument(e) {
    let n = this.xmlCache.get(e);
    return n || (n = this.document.opc.readText(e).then((r) => ze(r, e)), this.xmlCache.set(e, n)), n;
  }
  dispose() {
    this.webgl?.dispose(), this.webgl = void 0, this.webglCanvas = void 0, this.xmlCache.clear(), this.fontCache.clear();
  }
  async renderElementToCanvas(e, n, i, r, o, s, a, l, c) {
    const u = V(e), h = Oa(e), d = Ge(r, h), f = o * zr(B(e, "Opacity"));
    let m = 0;
    if (u === "Path" && a.vectors) {
      const p = gr(e);
      if (p.length > 0) {
        n.save(), n.setTransform(d.a, d.b, d.c, d.d, d.e, d.f), n.globalAlpha = f;
        const g = B(e, "Clip");
        g && (n.beginPath(), Ni(n, Pt(g)), n.clip()), n.beginPath(), Ni(n, p);
        const y = Pn(e, "Fill", f), b = Pn(e, "Stroke", f), x = Number(B(e, "StrokeThickness") ?? 1), w = Wf(p);
        y && kc(w, d, l, c) && (n.fillStyle = y, n.fill(Vf(e))), b && x > 0 && (n.strokeStyle = b, n.lineWidth = dn(x, d, l, c), $f(n, e, n.lineWidth), n.stroke()), n.restore(), m++;
      }
    } else if (u === "Glyphs" && a.overlays)
      m += await this.drawGlyphs(n, i, e, d, f, s, l, c);
    else if (u === "Image" && a.overlays) {
      const p = B(e, "Source") ?? B(e, "ImageSource");
      if (p)
        try {
          await this.drawImageResource(n, i, p, d, f, e), m++;
        } catch (g) {
          s.push(U("warning", "XPS_IMAGE_DRAW_FAILED", `Failed to draw image ${p}: ${String(g)}`, i));
        }
    } else u === "Canvas" || u === "FixedPage" || u.endsWith(".RenderTransform") || u.endsWith(".Resources");
    if (u === "Path" && a.overlays) {
      const p = Ic(e, "Fill", "ImageBrush"), g = p ? B(p, "ImageSource") : void 0;
      if (p && g)
        try {
          await this.drawImageBrush(n, i, g, d, f, e, p), m++;
        } catch (y) {
          s.push(U("warning", "XPS_IMAGEBRUSH_FAILED", `Failed to draw ImageBrush ${g}: ${String(y)}`, i));
        }
    }
    for (const p of Pe(e))
      V(p).includes(".") || (m += await this.renderElementToCanvas(p, n, i, d, f, s, a, l, c));
    return m;
  }
  renderElementToWasm(e, n, i, r, o, s) {
    if (!this.wasm)
      return 0;
    const a = V(e), l = Oa(e), c = Ge(n, l), u = i * zr(B(e, "Opacity"));
    let h = 0;
    if (a === "Path") {
      const d = gr(e);
      if (d.length > 0) {
        const f = Pn(e, "Fill", u), m = Pn(e, "Stroke", u), p = Number(B(e, "StrokeThickness") ?? 1), g = dn(p, c, o, s) * Math.max(1e-12, Math.hypot(c.a, c.b)), y = Gi(d, 0.5);
        if (f)
          for (const b of y)
            (b.closed || b.points.length >= 6) && this.wasm.drawPolygon(b.points, c, f);
        if (m && p > 0)
          for (const b of y)
            this.wasm.drawPolyline(b.points, c, m, g);
        h++;
      }
    }
    for (const d of Pe(e))
      V(d).includes(".") || (h += this.renderElementToWasm(d, c, u, r, o, s));
    return h;
  }
  async drawGlyphs(e, n, i, r, o, s, a, l) {
    const c = B(i, "UnicodeString") ?? "";
    if (!c)
      return 0;
    const u = Number(B(i, "OriginX") ?? 0), h = Number(B(i, "OriginY") ?? 0), d = Number(B(i, "FontRenderingEmSize") ?? 12);
    if (!Sc(d, r, a, l))
      return 0;
    const f = Pn(i, "Fill", o) ?? "#000000", m = await this.fontFamilyForGlyphs(n, i, s) ?? "sans-serif";
    e.save(), e.setTransform(r.a, r.b, r.c, r.d, r.e, r.f), e.globalAlpha = o, e.fillStyle = f, e.font = `${d}px "${m}"`, e.textBaseline = "alphabetic";
    const p = B(i, "Indices");
    return p ? Uf(e, c, p, u, h, d) : e.fillText(c, u, h), e.restore(), 1;
  }
  async fontFamilyForGlyphs(e, n, i) {
    const r = B(n, "FontUri");
    if (!r)
      return;
    const o = nn(e, r.replace(/^\//, ""));
    let s = this.fontCache.get(o);
    return s || (s = this.loadFontFace(o).catch((a) => {
      i.push(U("warning", "XPS_FONT_LOAD_FAILED", `Failed to load embedded XPS font ${o}: ${String(a)}`, e));
    }), this.fontCache.set(o, s)), s;
  }
  async loadFontFace(e) {
    const n = globalThis.FontFace, i = document.fonts;
    if (!n || !i)
      return;
    let r = await this.document.opc.readBytes(e), o = _t(e) ?? "font/ttf";
    /\.odttf$/i.test(e) && (r = Xf(e, r), o = "font/ttf");
    const s = `dwfv_xps_${Yf(e)}`, a = new Blob([r], { type: o }), l = URL.createObjectURL(a), c = new n(s, `url("${l}")`);
    try {
      return await c.load(), i.add(c), URL.revokeObjectURL(l), s;
    } catch (u) {
      throw URL.revokeObjectURL(l), u;
    }
  }
  async drawImageResource(e, n, i, r, o, s) {
    const a = this.document.opc, l = nn(n, i.replace(/^\//, "")), c = await a.readBytes(l), u = await Rr(c, a.getContentType(l) ?? _t(l) ?? "image/png"), h = Number(B(s, "Width") ?? ("width" in u ? u.width : 0)), d = Number(B(s, "Height") ?? ("height" in u ? u.height : 0)), f = Number(B(s, "Canvas.Left") ?? B(s, "X") ?? 0), m = Number(B(s, "Canvas.Top") ?? B(s, "Y") ?? 0);
    e.save(), e.setTransform(r.a, r.b, r.c, r.d, r.e, r.f), e.globalAlpha = o, e.drawImage(u, f, m, h || u.width, d || u.height), e.restore();
  }
  async drawImageBrush(e, n, i, r, o, s, a) {
    const l = this.document.opc, c = nn(n, i.replace(/^\//, "")), u = await l.readBytes(c), h = await Rr(u, l.getContentType(c) ?? _t(c) ?? "image/png"), d = $a(B(a, "Viewport")) ?? $a(B(a, "Viewbox")) ?? [0, 0, Number(h.width ?? 1), Number(h.height ?? 1)], f = gr(s);
    e.save(), e.setTransform(r.a, r.b, r.c, r.d, r.e, r.f), e.globalAlpha = o, f.length > 0 && (e.beginPath(), Ni(e, f), e.clip()), e.drawImage(h, d[0], d[1], d[2], d[3]), e.restore();
  }
}
function $f(t, e, n) {
  const i = (B(e, "StrokeStartLineCap") ?? "").toLowerCase(), r = (B(e, "StrokeEndLineCap") ?? "").toLowerCase(), o = (B(e, "StrokeDashCap") ?? "").toLowerCase();
  i === "round" || r === "round" || o === "round" ? t.lineCap = "round" : i === "square" || r === "square" || o === "square" ? t.lineCap = "square" : t.lineCap = "butt";
  const s = (B(e, "StrokeLineJoin") ?? "").toLowerCase();
  t.lineJoin = s === "round" ? "round" : s === "bevel" ? "bevel" : "miter";
  const a = Number(B(e, "StrokeMiterLimit") ?? 10);
  Number.isFinite(a) && a > 0 && (t.miterLimit = a);
  const l = _e(B(e, "StrokeDashArray") ?? "");
  if (l.length > 0) {
    const c = Number(B(e, "StrokeDashOffset") ?? 0);
    t.setLineDash(l.map((u) => Math.max(0, u * n))), t.lineDashOffset = Number.isFinite(c) ? c * n : 0;
  } else
    t.setLineDash([]), t.lineDashOffset = 0;
}
function Wf(t) {
  let e = 1 / 0, n = 1 / 0, i = -1 / 0, r = -1 / 0;
  const o = (s, a) => {
    !Number.isFinite(s) || !Number.isFinite(a) || (e = Math.min(e, s), n = Math.min(n, a), i = Math.max(i, s), r = Math.max(r, a));
  };
  for (const s of t)
    s.type === "M" || s.type === "L" ? o(s.x, s.y) : s.type === "C" ? (o(s.x1, s.y1), o(s.x2, s.y2), o(s.x, s.y)) : s.type === "Q" ? (o(s.x1, s.y1), o(s.x, s.y)) : s.type === "A" && (o(s.x - s.rx, s.y - s.ry), o(s.x + s.rx, s.y + s.ry));
  return Number.isFinite(e) ? { minX: e, minY: n, maxX: i, maxY: r } : void 0;
}
function Uf(t, e, n, i, r, o) {
  const s = n.split(";");
  let a = i, l = 0;
  for (const c of s) {
    const u = c.trim();
    if (!u)
      continue;
    const h = u.split(","), d = Number(h[1] ?? ""), f = Number(h[3] ?? 0), m = Number(h[4] ?? 0), p = e[l++] ?? "";
    p && t.fillText(p, a + (Number.isFinite(f) ? f : 0), r + (Number.isFinite(m) ? m : 0)), Number.isFinite(d) && d > 0 ? a += d * o / 100 : a += t.measureText(p || " ").width;
  }
  l < e.length && t.fillText(e.slice(l), a, r);
}
function Xf(t, e) {
  const i = (t.split("/").pop() ?? "").replace(/\.odttf$/i, "").replace(/[^0-9a-fA-F]/g, "");
  if (i.length !== 32 || e.length < 32)
    return e;
  const r = new Uint8Array(16);
  for (let s = 0; s < 16; s++)
    r[s] = parseInt(i.slice(s * 2, s * 2 + 2), 16);
  const o = new Uint8Array(e);
  for (let s = 0; s < Math.min(32, o.length); s++)
    o[s] = (o[s] ?? 0) ^ r[15 - s % 16];
  if (!Ba(o)) {
    const s = zf(i), a = new Uint8Array(e);
    for (let l = 0; l < Math.min(32, a.length); l++)
      a[l] = (a[l] ?? 0) ^ s[15 - l % 16];
    if (Ba(a))
      return a;
  }
  return o;
}
function zf(t) {
  const e = new Uint8Array(16), n = new Uint8Array(16);
  for (let i = 0; i < 16; i++)
    n[i] = parseInt(t.slice(i * 2, i * 2 + 2), 16);
  e[0] = n[3], e[1] = n[2], e[2] = n[1], e[3] = n[0], e[4] = n[5], e[5] = n[4], e[6] = n[7], e[7] = n[6];
  for (let i = 8; i < 16; i++)
    e[i] = n[i];
  return e;
}
function Ba(t) {
  if (t.length < 4)
    return !1;
  const e = String.fromCharCode(t[0], t[1], t[2], t[3]);
  return e === "OTTO" || e === "true" || e === "typ1" || e === "ttcf" || t[0] === 0 && t[1] === 1 && t[2] === 0 && t[3] === 0;
}
function Yf(t) {
  let e = 2166136261;
  for (let n = 0; n < t.length; n++)
    e ^= t.charCodeAt(n), e = Math.imul(e, 16777619);
  return (e >>> 0).toString(36);
}
function Oa(t) {
  let e = _i(B(t, "RenderTransform") ?? B(t, "Transform"));
  for (const r of Pe(t)) {
    const o = V(r);
    if (o.endsWith(".RenderTransform") || o.endsWith(".Transform")) {
      const s = Pe(r).find((a) => V(a) === "MatrixTransform");
      s && (e = Ge(e, _i(B(s, "Matrix"))));
    }
  }
  const n = Number(B(t, "Canvas.Left") ?? 0), i = Number(B(t, "Canvas.Top") ?? 0);
  return (n || i) && (e = Ge({ a: 1, b: 0, c: 0, d: 1, e: n, f: i }, e)), e;
}
function gr(t) {
  const e = B(t, "Data");
  if (e)
    return Pt(e);
  for (const n of Pe(t))
    if (V(n) === "Path.Data")
      for (const i of Pe(n)) {
        const r = B(i, "Figures");
        if (r)
          return Pt(r);
        if (V(i) === "PathGeometry") {
          const o = Hf(i);
          if (o)
            return Pt(o);
        }
      }
  return [];
}
function Hf(t) {
  const e = [];
  for (const n of Pe(t).filter((i) => V(i) === "PathFigure")) {
    const i = _e(B(n, "StartPoint") ?? "");
    i.length >= 2 && e.push(`M ${i[0]} ${i[1]}`);
    for (const r of Pe(n)) {
      const o = V(r);
      if (o === "LineSegment") {
        const s = _e(B(r, "Point") ?? "");
        s.length >= 2 && e.push(`L ${s[0]} ${s[1]}`);
      } else if (o === "PolyLineSegment") {
        const s = _e(B(r, "Points") ?? "");
        for (let a = 0; a + 1 < s.length; a += 2)
          e.push(`L ${s[a]} ${s[a + 1]}`);
      } else if (o === "BezierSegment") {
        const s = _e(B(r, "Point1") + " " + B(r, "Point2") + " " + B(r, "Point3"));
        s.length >= 6 && e.push(`C ${s.slice(0, 6).join(" ")}`);
      } else if (o === "PolyBezierSegment") {
        const s = _e(B(r, "Points") ?? "");
        for (let a = 0; a + 5 < s.length; a += 6)
          e.push(`C ${s.slice(a, a + 6).join(" ")}`);
      }
    }
    B(n, "IsClosed") === "true" && e.push("Z");
  }
  return e.length ? e.join(" ") : void 0;
}
function Pn(t, e, n) {
  const i = B(t, e);
  if (i)
    return Xe(i, n);
  const r = Ic(t, e, "SolidColorBrush");
  if (r)
    return Xe(B(r, "Color"), n * zr(B(r, "Opacity")));
}
function Ic(t, e, n) {
  const i = `${V(t)}.${e}`;
  for (const r of Pe(t))
    if (V(r) === i)
      return Pe(r).find((o) => V(o) === n);
}
function zr(t) {
  if (!t)
    return 1;
  const e = Number(t);
  return Number.isFinite(e) ? Math.max(0, Math.min(1, e)) : 1;
}
function Vf(t) {
  const e = B(t, "Data") ?? "";
  return /F0/.test(e) ? "nonzero" : "evenodd";
}
function $a(t) {
  if (!t)
    return;
  const e = _e(t);
  if (e.length >= 4)
    return [e[0], e[1], e[2], e[3]];
}
const Oi = 12, Wa = 96 * 1024 * 1024, Gf = 3;
class jf {
  constructor(e) {
    this.scenes = /* @__PURE__ */ new Map(), this.gpuBytes = 0, this.tick = 0, this.canvas = e ?? document.createElement("canvas");
    const n = this.canvas.getContext("webgl", {
      alpha: !1,
      antialias: !0,
      depth: !1,
      stencil: !1,
      preserveDrawingBuffer: !0,
      powerPreference: "high-performance"
    });
    if (!n)
      throw new Error("WebGLRenderingContext is not available.");
    this.gl = n, this.program = em(n, tm, nm), this.aPos = n.getAttribLocation(this.program, "a_pos"), this.aColor = n.getAttribLocation(this.program, "a_color");
    const i = n.getUniformLocation(this.program, "u_matrix"), r = n.getUniformLocation(this.program, "u_viewport");
    if (this.aPos < 0 || this.aColor < 0 || !i || !r)
      throw new Error("Failed to resolve WebGL shader locations.");
    this.uMatrix = i, this.uViewport = r;
  }
  render(e, n, i = {}) {
    const r = [];
    if (n.width <= 0 || n.height <= 0)
      return { commands: 0, warnings: r, gpuBytes: this.gpuBytes, vertexCount: 0, textCount: 0, cacheHit: !0 };
    this.resize(n.width, n.height);
    const o = us(e, this.canvas.width, this.canvas.height, i.zoom, i.panX, i.panY), s = { dpr: ji(n), zoom: i.zoom ?? 1 }, a = qf(e, o, i);
    let l = this.scenes.get(a);
    const c = !!l;
    l || (l = this.compileScene(e, a, i, o, s), this.scenes.set(a, l), this.gpuBytes += l.gpuBytes, this.evictIfNeeded(i), l = this.scenes.get(a) ?? l), l.lastUsed = ++this.tick;
    const u = this.gl, h = Jf(i.background ?? "#ffffff");
    u.viewport(0, 0, this.canvas.width, this.canvas.height), u.disable(u.DEPTH_TEST), u.disable(u.CULL_FACE), u.enable(u.BLEND), u.blendFunc(u.SRC_ALPHA, u.ONE_MINUS_SRC_ALPHA), u.clearColor(h[0], h[1], h[2], h[3]), u.clear(u.COLOR_BUFFER_BIT), u.useProgram(this.program), u.bindBuffer(u.ARRAY_BUFFER, l.buffer), u.enableVertexAttribArray(this.aPos), u.vertexAttribPointer(this.aPos, 2, u.FLOAT, !1, Oi, 0), u.enableVertexAttribArray(this.aColor), u.vertexAttribPointer(this.aColor, 4, u.UNSIGNED_BYTE, !0, Oi, 8), u.uniform4f(this.uMatrix, o.a, o.b, o.c, o.d), u.uniform4f(this.uViewport, o.e, o.f, this.canvas.width, this.canvas.height), u.drawArrays(u.TRIANGLES, 0, l.vertexCount);
    const d = n.getContext("2d");
    if (!d)
      throw new Error("CanvasRenderingContext2D is not available for WebGL text overlay.");
    return d.save(), d.setTransform(1, 0, 0, 1, 0, 0), d.clearRect(0, 0, n.width, n.height), (i.compositeToTarget ?? !0) && d.drawImage(this.canvas, 0, 0), this.drawTextOverlay(d, e, o), d.restore(), l.vertexCount === 0 && e.primitives.some((f) => f.type !== "text") && r.push(U("warning", "WEBGL_EMPTY_SCENE", "WebGL scene contained no drawable geometry; Canvas/WASM fallback may be required.", e.sourcePath)), {
      commands: l.primitiveCount,
      warnings: r,
      gpuBytes: this.gpuBytes,
      vertexCount: l.vertexCount,
      textCount: l.textCount,
      cacheHit: c
    };
  }
  dispose() {
    for (const e of this.scenes.values())
      this.gl.deleteBuffer(e.buffer);
    this.scenes.clear(), this.gpuBytes = 0;
  }
  resize(e, n) {
    (this.canvas.width !== e || this.canvas.height !== n) && (this.canvas.width = e, this.canvas.height = n);
  }
  compileScene(e, n, i, r, o) {
    const s = new Zf();
    let a = 0, l = 0;
    for (const m of e.primitives) {
      if (m.type === "text") {
        l++;
        continue;
      }
      a++, Kf(s, m, r, i, o);
    }
    const c = s.byteLength, u = i.maxGpuCacheBytes ?? Wa;
    if (c > u)
      throw new Error(`WebGL scene buffer would require ${Xa(c)}, exceeding maxGpuCacheBytes=${Xa(u)}.`);
    const h = this.gl, d = h.createBuffer();
    if (!d)
      throw new Error("Failed to allocate WebGLBuffer.");
    h.bindBuffer(h.ARRAY_BUFFER, d), h.bufferData(h.ARRAY_BUFFER, s.toArrayBuffer(), h.STATIC_DRAW);
    const f = h.getError();
    if (f !== h.NO_ERROR)
      throw h.deleteBuffer(d), new Error(`WebGL buffer upload failed: 0x${f.toString(16)}.`);
    return {
      key: n,
      buffer: d,
      vertexCount: s.vertexCount,
      gpuBytes: c,
      primitiveCount: a,
      textCount: l,
      lastUsed: ++this.tick
    };
  }
  evictIfNeeded(e) {
    const n = e.maxGpuCacheBytes ?? Wa, i = e.maxCachedScenes ?? Gf;
    for (; this.scenes.size > Math.max(1, i) || this.gpuBytes > n; ) {
      let r;
      for (const o of this.scenes.values())
        (!r || o.lastUsed < r.lastUsed) && (r = o);
      if (!r)
        break;
      this.scenes.delete(r.key), this.gl.deleteBuffer(r.buffer), this.gpuBytes -= r.gpuBytes;
    }
  }
  drawTextOverlay(e, n, i) {
    const r = this.canvas.width, o = this.canvas.height;
    for (const s of n.primitives) {
      if (s.type !== "text")
        continue;
      const a = Ge(i, s.matrix ?? Fc), [l, c] = yt(a, s.x, s.y), u = Dc(a), h = Math.max(2, Math.min(768, Math.abs((s.size ?? 12) * u)));
      if (h < 2.5)
        continue;
      const d = s.text.split(/\n/), f = d.reduce((g, y) => Math.max(g, y.length), 0), m = Math.max(24, f * h * 0.65), p = Math.max(h, d.length * h * 1.15);
      if (!(l + m < -64 || l > r + 64 || c + p < -64 || c - p > o + 64)) {
        e.save(), e.setTransform(1, 0, 0, 1, 0, 0), e.fillStyle = s.fill ?? s.stroke ?? "#000000", e.font = `${h}px sans-serif`, e.textBaseline = "alphabetic";
        for (let g = 0; g < d.length; g++)
          e.fillText(d[g] ?? "", l, c + g * h * 1.15);
        e.restore();
      }
    }
  }
}
const Fc = { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
function qf(t, e, n) {
  const i = n.lineWeightMode ?? "adaptive", r = i === "physical" ? "physical" : String(Math.round(Math.log2(Math.max(1e-12, yn(e))) * 8));
  return `${t.id}|${t.sourcePath}|${t.primitives.length}|lw:${i}:${r}`;
}
class Zf {
  constructor() {
    this.buffer = new ArrayBuffer(64 * 1024), this.view = new DataView(this.buffer), this.vertexCount = 0;
  }
  get byteLength() {
    return this.vertexCount * Oi;
  }
  push(e, n, i) {
    if (!Number.isFinite(e) || !Number.isFinite(n))
      return;
    const r = this.byteLength;
    this.ensure(Oi), this.view.setFloat32(r, e, !0), this.view.setFloat32(r + 4, n, !0), this.view.setUint8(r + 8, i.r), this.view.setUint8(r + 9, i.g), this.view.setUint8(r + 10, i.b), this.view.setUint8(r + 11, i.a), this.vertexCount++;
  }
  toArrayBuffer() {
    return this.buffer.slice(0, this.byteLength);
  }
  ensure(e) {
    const n = this.byteLength + e;
    if (n <= this.buffer.byteLength)
      return;
    let i = this.buffer.byteLength;
    for (; i < n; )
      i *= 2;
    const r = new ArrayBuffer(i);
    new Uint8Array(r).set(new Uint8Array(this.buffer, 0, this.byteLength)), this.buffer = r, this.view = new DataView(this.buffer);
  }
}
function Kf(t, e, n, i, r) {
  const o = e.matrix ?? Fc, s = Dc(o), a = Ge(n, o), l = Math.max(0.01, dn(e.lineWidth ?? 1, a, i, r) * s);
  if (e.type === "polyline") {
    const c = mt(e.stroke ?? "#000000");
    di(t, hi(e.points, o), l, c);
  } else if (e.type === "polygon") {
    const c = hi(e.points, o);
    if (e.vertexColors?.length === c.length) {
      for (let u = 1; u + 1 < c.length; u++)
        if (!(Lc(c[0], c[u], c[u + 1]) < 1e-6))
          for (const h of [0, u, u + 1])
            t.push(c[h].x, c[h].y, mt(e.vertexColors[h]));
    } else e.fill && br(t, c, mt(e.fill));
    e.stroke && di(t, Ua(c), l, mt(e.stroke));
  } else if (e.type === "rect") {
    const c = hi([
      e.x,
      e.y,
      e.x + e.width,
      e.y,
      e.x + e.width,
      e.y + e.height,
      e.x,
      e.y + e.height
    ], o);
    e.fill && br(t, c, mt(e.fill)), e.stroke && di(t, Ua(c), l, mt(e.stroke));
  } else if (e.type === "path") {
    const c = Gi(e.commands, 0.5), u = e.fill ? mt(e.fill) : void 0, h = e.stroke ? mt(e.stroke) : void 0;
    for (const d of c) {
      const f = hi(d.points, o);
      u && (d.closed || f.length >= 6) && br(t, f, u), h && di(t, f, l, h);
    }
  }
}
function hi(t, e) {
  const n = [];
  for (let i = 0; i + 1 < t.length; i += 2) {
    const [r, o] = yt(e, t[i] ?? 0, t[i + 1] ?? 0);
    n.push({ x: r, y: o });
  }
  return n;
}
function br(t, e, n) {
  if (e.length < 3)
    return;
  const i = e[0];
  for (let r = 1; r + 1 < e.length; r++) {
    const o = e[r], s = e[r + 1];
    Lc(i, o, s) < 1e-6 || (t.push(i.x, i.y, n), t.push(o.x, o.y, n), t.push(s.x, s.y, n));
  }
}
function di(t, e, n, i) {
  if (e.length < 2)
    return;
  const r = Math.max(0.05, n * 0.5);
  for (let o = 0; o + 1 < e.length; o++)
    Qf(t, e[o], e[o + 1], r, i);
}
function Qf(t, e, n, i, r) {
  const o = n.x - e.x, s = n.y - e.y, a = Math.hypot(o, s);
  if (a <= 1e-9)
    return;
  const l = -s / a * i, c = o / a * i, u = e.x + l, h = e.y + c, d = e.x - l, f = e.y - c, m = n.x - l, p = n.y - c, g = n.x + l, y = n.y + c;
  t.push(u, h, r), t.push(d, f, r), t.push(m, p, r), t.push(u, h, r), t.push(m, p, r), t.push(g, y, r);
}
function Ua(t) {
  if (t.length < 2)
    return t;
  const e = t[0], n = t[t.length - 1];
  return e.x === n.x && e.y === n.y ? t : [...t, { x: e.x, y: e.y }];
}
function Lc(t, e, n) {
  return Math.abs((e.x - t.x) * (n.y - t.y) - (e.y - t.y) * (n.x - t.x));
}
function Dc(t) {
  const e = Math.hypot(t.a, t.b), n = Math.hypot(t.c, t.d);
  return Math.max(1e-9, (e + n) * 0.5);
}
function mt(t) {
  const e = Rt(t, 4278190080);
  return { r: e & 255, g: e >>> 8 & 255, b: e >>> 16 & 255, a: e >>> 24 & 255 };
}
function Jf(t) {
  const e = mt(t);
  return [e.r / 255, e.g / 255, e.b / 255, e.a / 255];
}
function Xa(t) {
  return t < 1024 ? `${t} B` : t < 1024 * 1024 ? `${(t / 1024).toFixed(1)} KiB` : `${(t / 1024 / 1024).toFixed(1)} MiB`;
}
function em(t, e, n) {
  const i = za(t, t.VERTEX_SHADER, e), r = za(t, t.FRAGMENT_SHADER, n), o = t.createProgram();
  if (!o)
    throw new Error("Failed to create WebGLProgram.");
  if (t.attachShader(o, i), t.attachShader(o, r), t.linkProgram(o), t.deleteShader(i), t.deleteShader(r), !t.getProgramParameter(o, t.LINK_STATUS)) {
    const s = t.getProgramInfoLog(o) ?? "unknown link error";
    throw t.deleteProgram(o), new Error(`WebGL program link failed: ${s}`);
  }
  return o;
}
function za(t, e, n) {
  const i = t.createShader(e);
  if (!i)
    throw new Error("Failed to create WebGLShader.");
  if (t.shaderSource(i, n), t.compileShader(i), !t.getShaderParameter(i, t.COMPILE_STATUS)) {
    const r = t.getShaderInfoLog(i) ?? "unknown shader compile error";
    throw t.deleteShader(i), new Error(`WebGL shader compile failed: ${r}`);
  }
  return i;
}
const tm = `
attribute vec2 a_pos;
attribute vec4 a_color;
uniform vec4 u_matrix;
uniform vec4 u_viewport;
varying vec4 v_color;
void main() {
  float x = u_matrix.x * a_pos.x + u_matrix.z * a_pos.y + u_viewport.x;
  float y = u_matrix.y * a_pos.x + u_matrix.w * a_pos.y + u_viewport.y;
  vec2 clip = vec2((x / u_viewport.z) * 2.0 - 1.0, 1.0 - (y / u_viewport.w) * 2.0);
  gl_Position = vec4(clip, 0.0, 1.0);
  v_color = a_color;
}
`, nm = `
precision mediump float;
varying vec4 v_color;
void main() {
  gl_FragColor = v_color;
}
`, _c = 4e6;
function Rc(t, e, n) {
  if (t.length !== 6 || !t.every(Number.isFinite) || !Number.isSafeInteger(e) || !Number.isSafeInteger(n))
    return;
  const [i, r, o, s, a, l] = t, c = (o - i) * (l - r) - (s - r) * (a - i);
  if (!Number.isFinite(c) || Math.abs(c) < 1e-9)
    return;
  const u = Math.max(0, Math.floor(Math.min(i, o, a))), h = Math.max(0, Math.floor(Math.min(r, s, l))), d = Math.min(e, Math.ceil(Math.max(i, o, a))) - u, f = Math.min(n, Math.ceil(Math.max(r, s, l))) - h;
  return d > 0 && f > 0 ? { x: u, y: h, width: d, height: f } : void 0;
}
function im(t, e, n, i) {
  if (e.length !== 3)
    return;
  const r = Rc(t, n, i);
  if (!r)
    return;
  const { x: o, y: s, width: a, height: l } = r;
  if (a * l > _c)
    throw new Error("Canvas Gouraud pixel budget exceeded. Use WebGL or reduce the viewport.");
  let [c, u, h, d, f, m] = t, p = (h - c) * (m - u) - (d - u) * (f - c);
  p < 0 && ([h, d, f, m] = [f, m, h, d], e = [e[0], e[2], e[1]], p = -p);
  const g = e.map((C) => {
    const M = Rt(C, 4278190080);
    return [M & 255, M >>> 8 & 255, M >>> 16 & 255, M >>> 24 & 255];
  }), y = (C, M, E, T) => T < M || T === M && E > C, b = y(h, d, f, m), x = y(f, m, c, u), w = y(c, u, h, d), v = new Uint8ClampedArray(a * l * 4);
  for (let C = 0; C < l; C++)
    for (let M = 0; M < a; M++) {
      const E = o + M + 0.5, T = s + C + 0.5, L = (f - h) * (T - d) - (m - d) * (E - h), N = (c - f) * (T - m) - (u - m) * (E - f), S = (h - c) * (T - u) - (d - u) * (E - c);
      if (L < 0 || L === 0 && !b || N < 0 || N === 0 && !x || S < 0 || S === 0 && !w)
        continue;
      const I = L / p, _ = N / p, A = S / p, z = (C * a + M) * 4;
      for (let R = 0; R < 4; R++)
        v[z + R] = I * g[0][R] + _ * g[1][R] + A * g[2][R];
    }
  return { x: o, y: s, width: a, height: l, data: v };
}
function rm(t, e, n) {
  const i = im(e, n, t.canvas.width, t.canvas.height);
  if (!i)
    return;
  const r = t.canvas.ownerDocument.createElement("canvas");
  r.width = i.width, r.height = i.height;
  const o = r.getContext("2d");
  if (!o)
    throw new Error("CanvasRenderingContext2D is not available for Gouraud shading.");
  const s = o.createImageData(i.width, i.height);
  s.data.set(i.data), o.putImageData(s, 0, 0), t.save(), t.setTransform(1, 0, 0, 1, 0, 0), t.drawImage(r, i.x, i.y), t.restore();
}
class sm {
  async render(e, n, i = {}) {
    const r = Hi(e.diagnostics), o = i.background ?? "#ffffff";
    if (i.preferWebgl ?? !0)
      try {
        const d = this.getWebGlBackend(i.webglCanvas);
        i.webglCanvas && (i.webglCanvas.style.visibility = "visible");
        const f = d.render(e, n, { ...i, compositeToTarget: !i.webglCanvas }), m = lm(f.gpuBytes), p = f.cacheHit ? "cache hit" : "cache upload";
        return r.push(U("info", "WEBGL_W2D_RENDERED", `WebGL rendered ${f.vertexCount} vertices, ${f.textCount} text item(s), GPU cache ${m}, ${p}.`, e.sourcePath)), r.push(...f.warnings), { backend: "webgl", commands: f.commands, warnings: r };
      } catch (d) {
        r.push(U("warning", "WEBGL_BACKEND_FALLBACK", `WebGL vector path failed, falling back to ${i.preferWasm ? "WASM raster" : "Canvas2D"}: ${String(d)}`, e.sourcePath));
      }
    i.webglCanvas && (i.webglCanvas.style.visibility = "hidden");
    const s = n.getContext("2d");
    if (!s)
      throw new Error("CanvasRenderingContext2D is not available.");
    const a = us(e, n.width, n.height, i.zoom, i.panX, i.panY), l = { dpr: ji(n), zoom: i.zoom ?? 1 };
    let c = 0;
    const u = e.primitives.some((d) => d.type === "polygon" && d.vertexColors);
    if (i.preferWasm && !u)
      try {
        this.wasm ?? (this.wasm = new Nc({ wasmUrl: i.wasmUrl })), await this.wasm.init(), this.wasm.begin(n.width, n.height, o);
        for (const d of e.primitives)
          c += this.drawPrimitiveWasm(d, a, i, l);
        s.setTransform(1, 0, 0, 1, 0, 0), s.putImageData(this.wasm.toImageData(), 0, 0);
        for (const d of e.primitives.filter((f) => f.type === "text"))
          c += this.drawPrimitiveCanvas(s, d, a, i, l);
        return { backend: "wasm-raster", commands: c, warnings: r };
      } catch (d) {
        r.push(U("warning", "WASM_BACKEND_FALLBACK", `WASM raster path failed, falling back to Canvas2D: ${String(d)}`, e.sourcePath));
      }
    let h = 0;
    for (const d of e.primitives) {
      if (d.type !== "polygon" || d.vertexColors?.length !== d.points.length / 2)
        continue;
      const f = Ge(a, d.matrix ?? { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 });
      for (let m = 1; m + 1 < d.vertexColors.length; m++) {
        const p = [0, m, m + 1].flatMap((y) => yt(f, d.points[y * 2], d.points[y * 2 + 1])), g = Rc(p, n.width, n.height);
        if (h += g ? g.width * g.height : 0, h > _c)
          throw new Error("Canvas Gouraud frame pixel budget exceeded. Use WebGL or reduce the viewport.");
      }
    }
    s.save(), s.setTransform(1, 0, 0, 1, 0, 0), s.fillStyle = o, s.fillRect(0, 0, n.width, n.height), s.restore();
    for (const d of e.primitives)
      c += this.drawPrimitiveCanvas(s, d, a, i, l);
    return { backend: "canvas2d", commands: c, warnings: r };
  }
  dispose() {
    this.webgl?.dispose(), this.webgl = void 0, this.webglCanvas = void 0;
  }
  getWebGlBackend(e) {
    return (!this.webgl || this.webglCanvas !== e) && (this.webgl?.dispose(), this.webgl = new jf(e), this.webglCanvas = e), this.webgl;
  }
  drawPrimitiveCanvas(e, n, i, r, o) {
    const s = Ge(i, n.matrix ?? { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 }), a = Xe(n.stroke ?? "#000000") ?? "#000000", l = Xe(n.fill);
    let c = !1;
    if (n.type === "polygon" && n.vertexColors?.length === n.points.length / 2) {
      for (let u = 1; u + 1 < n.vertexColors.length; u++) {
        const h = [0, u, u + 1], d = h.flatMap((f) => yt(s, n.points[f * 2], n.points[f * 2 + 1]));
        rm(e, d, h.map((f) => n.vertexColors[f]));
      }
      if (c = !0, !n.stroke)
        return 1;
    }
    if (n.type === "text") {
      const [u, h] = yt(s, n.x, n.y), d = Math.max(1, Math.abs((n.size ?? 12) * am(s)));
      if (!Sc(n.size ?? 12, s, r, o) || u > e.canvas.width + 64 || h > e.canvas.height + 64 || u < -e.canvas.width || h < -e.canvas.height)
        return 0;
      e.save(), e.setTransform(1, 0, 0, 1, 0, 0), e.fillStyle = l ?? a, e.font = `${Math.min(768, d)}px sans-serif`, e.textBaseline = "alphabetic";
      for (const [f, m] of n.text.split(/\n/).entries())
        e.fillText(m, u, h + f * d * 1.15);
      return e.restore(), 1;
    }
    if (e.save(), e.setTransform(s.a, s.b, s.c, s.d, s.e, s.f), e.lineWidth = dn(n.lineWidth ?? 1, s, r, o), n.type === "polyline") {
      if (n.points.length >= 4) {
        e.beginPath(), e.moveTo(n.points[0], n.points[1]);
        for (let u = 2; u + 1 < n.points.length; u += 2)
          e.lineTo(n.points[u], n.points[u + 1]);
        e.strokeStyle = a, e.stroke();
      }
    } else if (n.type === "polygon") {
      if (n.points.length >= 6) {
        e.beginPath(), e.moveTo(n.points[0], n.points[1]);
        for (let u = 2; u + 1 < n.points.length; u += 2)
          e.lineTo(n.points[u], n.points[u + 1]);
        e.closePath(), l && !c && (e.fillStyle = l, e.fill()), n.stroke && (e.strokeStyle = a, e.stroke());
      }
    } else n.type === "rect" ? (l && (e.fillStyle = l, e.fillRect(n.x, n.y, n.width, n.height)), n.stroke && (e.strokeStyle = a, e.strokeRect(n.x, n.y, n.width, n.height))) : n.type === "path" && (e.beginPath(), Ni(e, n.commands), l && (e.fillStyle = l, e.fill()), n.stroke && (e.strokeStyle = a, e.stroke()));
    return e.restore(), 1;
  }
  drawPrimitiveWasm(e, n, i, r) {
    if (!this.wasm || e.type === "text")
      return 0;
    const o = Ge(n, e.matrix ?? { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 }), s = yn(o), a = (l) => dn(l ?? 1, o, i, r) * s;
    if (e.type === "polyline")
      this.wasm.drawPolyline(e.points, o, Xe(e.stroke ?? "#000000"), a(e.lineWidth));
    else if (e.type === "polygon")
      this.wasm.drawPolygon(e.points, o, Xe(e.fill)), e.stroke && this.wasm.drawPolyline(om(e.points), o, Xe(e.stroke), a(e.lineWidth));
    else if (e.type === "rect") {
      const l = [e.x, e.y, e.x + e.width, e.y, e.x + e.width, e.y + e.height, e.x, e.y + e.height, e.x, e.y];
      e.fill && this.wasm.drawPolygon(l, o, Xe(e.fill)), e.stroke && this.wasm.drawPolyline(l, o, Xe(e.stroke), a(e.lineWidth));
    } else if (e.type === "path") {
      const l = Gi(e.commands, 0.5), c = Xe(e.fill), u = Xe(e.stroke);
      if (c)
        for (const h of l)
          (h.closed || h.points.length >= 6) && this.wasm.drawPolygon(h.points, o, c);
      if (u)
        for (const h of l)
          this.wasm.drawPolyline(h.points, o, u, a(e.lineWidth));
    }
    return 1;
  }
}
function om(t) {
  if (t.length < 4)
    return t;
  const e = t[0], n = t[1], i = t[t.length - 2], r = t[t.length - 1];
  return e === i && n === r ? t : [...t, e, n];
}
function am(t) {
  return Math.max(1e-9, (Math.hypot(t.a, t.b) + Math.hypot(t.c, t.d)) * 0.5);
}
function lm(t) {
  return t < 1024 ? `${t} B` : t < 1024 * 1024 ? `${(t / 1024).toFixed(1)} KiB` : `${(t / 1024 / 1024).toFixed(1)} MiB`;
}
class cm {
  constructor() {
    this.cache = /* @__PURE__ */ new Map();
  }
  async render(e, n, i = {}) {
    const r = i.webglCanvas ?? n;
    i.webglCanvas && (i.webglCanvas.style.visibility = "visible"), um(n);
    const o = this.ensureContext(r), s = this.ensureProgram(o), a = this.ensureEdgeProgram(o), l = this.ensureScene(o, e);
    this.evictScenes(o, i.maxCachedScenes ?? 2, i.maxGpuCacheBytes ?? 160 * 1024 * 1024), o.viewport(0, 0, r.width, r.height), o.enable(o.DEPTH_TEST), o.disable(o.CULL_FACE), o.clearColor(0.97, 0.98, 1, 1), o.clear(o.COLOR_BUFFER_BIT | o.DEPTH_BUFFER_BIT), o.useProgram(s.program);
    const c = hm(e, r, i);
    o.uniformMatrix4fv(s.uMvp, !1, c.mvp), o.uniformMatrix4fv(s.uModel, !1, dm()), o.uniform3f(s.uLight0, 0.35, 0.65, 0.68), o.uniform3f(s.uLight1, -0.75, 0.4, -0.5), o.uniform1f(s.uAmbient, 0.28);
    let u = 0;
    o.enable(o.POLYGON_OFFSET_FILL), o.polygonOffset(1, 1);
    for (const h of l.meshes) {
      const d = h.mesh.color ?? [0.72, 0.74, 0.78];
      o.uniform3f(s.uColor, d[0], d[1], d[2]), h.vao && "bindVertexArray" in o ? o.bindVertexArray(h.vao) : Ya(o, s, h), o.bindBuffer(o.ELEMENT_ARRAY_BUFFER, h.index), o.drawElements(o.TRIANGLES, h.indexCount, h.indexType, 0), u++;
    }
    o.disable(o.POLYGON_OFFSET_FILL), Yr(o) && o.bindVertexArray(null), o.useProgram(a.program), o.uniformMatrix4fv(a.uMvp, !1, c.mvp), o.uniform3f(a.uColor, 0.035, 0.04, 0.045), o.enable(o.DEPTH_TEST);
    for (const h of l.meshes)
      !h.edgeIndex || !h.edgeIndexCount || (o.bindBuffer(o.ARRAY_BUFFER, h.pos), o.enableVertexAttribArray(a.aPosition), o.vertexAttribPointer(a.aPosition, 3, o.FLOAT, !1, 0, 0), o.bindBuffer(o.ELEMENT_ARRAY_BUFFER, h.edgeIndex), o.drawElements(o.LINES, h.edgeIndexCount, h.edgeIndexType ?? h.indexType, 0), u++);
    return { backend: "threejs-webgl", commands: u, warnings: Hi(e.diagnostics) };
  }
  dispose() {
    if (this.gl)
      for (const e of this.cache.values())
        yr(this.gl, e);
    this.cache.clear(), this.program = void 0, this.edgeProgram = void 0;
  }
  ensureContext(e) {
    if (this.gl && this.currentCanvas === e)
      return this.gl;
    const n = e.getContext("webgl2", { antialias: !0, alpha: !1 }) ?? e.getContext("webgl", { antialias: !0, alpha: !1 });
    if (!n)
      throw new Error("WebGL is not available for 3D W3D rendering.");
    if (this.gl && this.currentCanvas !== e) {
      for (const i of this.cache.values())
        yr(this.gl, i);
      this.cache.clear();
    }
    return this.gl = n, this.currentCanvas = e, this.program = void 0, this.edgeProgram = void 0, n;
  }
  ensureProgram(e) {
    if (this.program)
      return this.program;
    const n = mi(e, e.VERTEX_SHADER, `
      attribute vec3 a_position;
      attribute vec3 a_normal;
      uniform mat4 u_mvp;
      uniform mat4 u_model;
      varying vec3 v_normal;
      void main() {
        v_normal = normalize((u_model * vec4(a_normal, 0.0)).xyz);
        gl_Position = u_mvp * vec4(a_position, 1.0);
      }
    `), i = mi(e, e.FRAGMENT_SHADER, `
      precision mediump float;
      varying vec3 v_normal;
      uniform vec3 u_color;
      uniform vec3 u_light0;
      uniform vec3 u_light1;
      uniform float u_ambient;
      void main() {
        vec3 n = normalize(v_normal);
        float d0 = max(dot(n, normalize(u_light0)), 0.0);
        float d1 = max(dot(n, normalize(u_light1)), 0.0) * 0.45;
        vec3 color = u_color * (u_ambient + d0 * 0.78 + d1);
        gl_FragColor = vec4(color, 1.0);
      }
    `), r = Ha(e, n, i), o = {
      program: r,
      aPosition: e.getAttribLocation(r, "a_position"),
      aNormal: e.getAttribLocation(r, "a_normal"),
      uMvp: Mt(e, r, "u_mvp"),
      uModel: Mt(e, r, "u_model"),
      uColor: Mt(e, r, "u_color"),
      uLight0: Mt(e, r, "u_light0"),
      uLight1: Mt(e, r, "u_light1"),
      uAmbient: Mt(e, r, "u_ambient")
    };
    return this.program = o, o;
  }
  ensureEdgeProgram(e) {
    if (this.edgeProgram)
      return this.edgeProgram;
    const n = mi(e, e.VERTEX_SHADER, `
      attribute vec3 a_position;
      uniform mat4 u_mvp;
      void main() {
        gl_Position = u_mvp * vec4(a_position, 1.0);
      }
    `), i = mi(e, e.FRAGMENT_SHADER, `
      precision mediump float;
      uniform vec3 u_color;
      void main() {
        gl_FragColor = vec4(u_color, 0.9);
      }
    `), r = Ha(e, n, i);
    return this.edgeProgram = {
      program: r,
      aPosition: e.getAttribLocation(r, "a_position"),
      uMvp: Mt(e, r, "u_mvp"),
      uColor: Mt(e, r, "u_color")
    }, this.edgeProgram;
  }
  evictScenes(e, n, i) {
    let r = Array.from(this.cache.values()).reduce((o, s) => o + s.bytes, 0);
    for (; this.cache.size > Math.max(1, n) || r > i; ) {
      const o = this.cache.entries().next().value;
      if (!o)
        break;
      this.cache.delete(o[0]), yr(e, o[1]), r -= o[1].bytes;
    }
  }
  ensureScene(e, n) {
    const i = this.cache.get(n);
    if (i)
      return i;
    const r = [];
    let o = 0;
    const s = this.ensureProgram(e), a = typeof e.createVertexArray == "function";
    for (const c of n.model.meshes) {
      const u = fi(e, e.ARRAY_BUFFER, c.positions), h = c.normals ?? new Float32Array(c.positions.length), d = fi(e, e.ARRAY_BUFFER, h), f = fi(e, e.ELEMENT_ARRAY_BUFFER, c.indices), m = c.edgeIndices ? fi(e, e.ELEMENT_ARRAY_BUFFER, c.edgeIndices) : void 0, p = {
        mesh: c,
        pos: u,
        normal: d,
        index: f,
        edgeIndex: m,
        indexType: c.indices instanceof Uint32Array ? e.UNSIGNED_INT : e.UNSIGNED_SHORT,
        edgeIndexType: c.edgeIndices instanceof Uint32Array ? e.UNSIGNED_INT : e.UNSIGNED_SHORT,
        indexCount: c.indices.length,
        edgeIndexCount: c.edgeIndices?.length,
        bytes: c.positions.byteLength + h.byteLength + c.indices.byteLength + (c.edgeIndices?.byteLength ?? 0)
      };
      if ((c.indices instanceof Uint32Array || c.edgeIndices instanceof Uint32Array) && !Yr(e) && !e.getExtension("OES_element_index_uint"))
        throw new Error("This WebGL implementation does not support 32-bit element indices.");
      if (a) {
        const g = e, y = g.createVertexArray();
        g.bindVertexArray(y), Ya(e, s, p), g.bindVertexArray(null), p.vao = y;
      }
      r.push(p), o += p.bytes;
    }
    const l = { page: n, meshes: r, bytes: o };
    return this.cache.set(n, l), l;
  }
}
function yr(t, e) {
  for (const n of e.meshes)
    t.deleteBuffer(n.pos), t.deleteBuffer(n.normal), t.deleteBuffer(n.index), n.edgeIndex && t.deleteBuffer(n.edgeIndex), n.vao && Yr(t) && t.deleteVertexArray(n.vao);
}
function fi(t, e, n) {
  const i = t.createBuffer();
  if (!i)
    throw new Error("Failed to create WebGL buffer.");
  return t.bindBuffer(e, i), t.bufferData(e, n, t.STATIC_DRAW), i;
}
function Ya(t, e, n) {
  t.bindBuffer(t.ARRAY_BUFFER, n.pos), t.enableVertexAttribArray(e.aPosition), t.vertexAttribPointer(e.aPosition, 3, t.FLOAT, !1, 0, 0), t.bindBuffer(t.ARRAY_BUFFER, n.normal), t.enableVertexAttribArray(e.aNormal), t.vertexAttribPointer(e.aNormal, 3, t.FLOAT, !1, 0, 0);
}
function um(t) {
  const e = t.getContext("2d");
  e && (e.setTransform(1, 0, 0, 1, 0, 0), e.clearRect(0, 0, t.width, t.height));
}
function mi(t, e, n) {
  const i = t.createShader(e);
  if (!i)
    throw new Error("Failed to create WebGL shader.");
  if (t.shaderSource(i, n), t.compileShader(i), !t.getShaderParameter(i, t.COMPILE_STATUS)) {
    const r = t.getShaderInfoLog(i) ?? "unknown shader error";
    throw t.deleteShader(i), new Error(r);
  }
  return i;
}
function Ha(t, e, n) {
  const i = t.createProgram();
  if (!i)
    throw new Error("Failed to create WebGL program.");
  if (t.attachShader(i, e), t.attachShader(i, n), t.linkProgram(i), !t.getProgramParameter(i, t.LINK_STATUS)) {
    const r = t.getProgramInfoLog(i) ?? "unknown program link error";
    throw t.deleteProgram(i), new Error(r);
  }
  return i;
}
function Mt(t, e, n) {
  const i = t.getUniformLocation(e, n);
  if (!i)
    throw new Error(`Missing shader uniform ${n}.`);
  return i;
}
function hm(t, e, n) {
  const i = t.model.bounds, r = Math.max(1e-6, e.width / Math.max(1, e.height)), o = n.yaw ?? -0.78, s = gm(n.pitch ?? 0.55, -1.45, 1.45), a = Math.max(0.05, Math.min(100, n.zoom ?? 1)), l = Math.max(1e-4, i.radius), c = l * 2.55 / a, u = Math.cos(s), h = [Math.sin(o) * u, Math.sin(s), Math.cos(o) * u], d = i.center, f = [Math.cos(o), 0, -Math.sin(o)], m = [
    f[1] * h[2] - f[2] * h[1],
    f[2] * h[0] - f[0] * h[2],
    f[0] * h[1] - f[1] * h[0]
  ], p = l * 2 / Math.max(1, Math.min(e.width, e.height)) / Math.max(0.1, a), g = (n.panX ?? 0) * p, y = (n.panY ?? 0) * p, b = [
    d[0] - f[0] * g + m[0] * y,
    d[1] - f[1] * g + m[1] * y,
    d[2] - f[2] * g + m[2] * y
  ], x = [b[0] + h[0] * c, b[1] + h[1] * c, b[2] + h[2] * c], w = mm(x, b, [0, 1, 0]), v = fm(Math.PI / 4, r, Math.max(1e-3, c - l * 2.2), c + l * 3.2);
  return { mvp: pm(v, w) };
}
function dm() {
  return new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
}
function fm(t, e, n, i) {
  const r = 1 / Math.tan(t / 2), o = 1 / (n - i);
  return new Float32Array([
    r / e,
    0,
    0,
    0,
    0,
    r,
    0,
    0,
    0,
    0,
    (i + n) * o,
    -1,
    0,
    0,
    2 * i * n * o,
    0
  ]);
}
function mm(t, e, n) {
  let i = t[0] - e[0], r = t[1] - e[1], o = t[2] - e[2], s = Math.hypot(i, r, o) || 1;
  i /= s, r /= s, o /= s;
  let a = n[1] * o - n[2] * r, l = n[2] * i - n[0] * o, c = n[0] * r - n[1] * i;
  s = Math.hypot(a, l, c) || 1, a /= s, l /= s, c /= s;
  const u = r * c - o * l, h = o * a - i * c, d = i * l - r * a;
  return new Float32Array([
    a,
    u,
    i,
    0,
    l,
    h,
    r,
    0,
    c,
    d,
    o,
    0,
    -(a * t[0] + l * t[1] + c * t[2]),
    -(u * t[0] + h * t[1] + d * t[2]),
    -(i * t[0] + r * t[1] + o * t[2]),
    1
  ]);
}
function pm(t, e) {
  const n = new Float32Array(16);
  for (let i = 0; i < 4; i++)
    for (let r = 0; r < 4; r++)
      n[i * 4 + r] = t[0 + r] * e[i * 4 + 0] + t[4 + r] * e[i * 4 + 1] + t[8 + r] * e[i * 4 + 2] + t[12 + r] * e[i * 4 + 3];
  return n;
}
function gm(t, e, n) {
  return Math.max(e, Math.min(n, t));
}
function Yr(t) {
  return typeof WebGL2RenderingContext < "u" && t instanceof WebGL2RenderingContext;
}
class bm {
  constructor(e) {
    this.document = e;
  }
  async render(e, n, i = {}) {
    const r = this.document.pageData[e];
    if (!r)
      throw new Error(`Page index out of range: ${e}`);
    return r.kind !== "w2d-text" && r.kind !== "w3d-model" && i.webglCanvas && (i.webglCanvas.style.visibility = "hidden"), r.kind === "xps-fixed-page" ? (this.xps ?? (this.xps = new Of(this.document)), await this.xps.render(r, n, i)) : r.kind === "w2d-text" ? (this.w2d ?? (this.w2d = new sm()), await this.w2d.render(r, n, i)) : r.kind === "w3d-model" ? (this.w3d ?? (this.w3d = new cm()), await this.w3d.render(r, n, i)) : r.kind === "image" ? await this.renderImage(r, n, i) : this.renderUnsupported(r, n, i);
  }
  dispose() {
    this.xps?.dispose(), this.w2d?.dispose(), this.w3d?.dispose();
  }
  async renderImage(e, n, i) {
    const r = this.document.zip;
    if (!r)
      throw new Error("Image page requires a ZIP package.");
    const o = n.getContext("2d");
    if (!o)
      throw new Error("CanvasRenderingContext2D is not available.");
    o.save(), o.setTransform(1, 0, 0, 1, 0, 0), o.fillStyle = i.background ?? "#ffffff", o.fillRect(0, 0, n.width, n.height), o.restore();
    const s = await Rr(await r.read(e.sourcePath), e.mediaType), a = "width" in s ? s.width : s.naturalWidth, l = "height" in s ? s.height : s.naturalHeight, c = Math.min(n.width / Math.max(1, a), n.height / Math.max(1, l)) * (i.zoom ?? 1), u = a * c, h = l * c, d = (n.width - u) / 2 + (i.panX ?? 0), f = (n.height - h) / 2 + (i.panY ?? 0);
    return o.drawImage(s, d, f, u, h), { backend: "image", commands: 1, warnings: Hi(e.diagnostics) };
  }
  renderUnsupported(e, n, i) {
    const r = n.getContext("2d");
    if (!r)
      throw new Error("CanvasRenderingContext2D is not available.");
    return r.save(), r.setTransform(1, 0, 0, 1, 0, 0), r.fillStyle = i.background ?? "#ffffff", r.fillRect(0, 0, n.width, n.height), r.fillStyle = "#111827", r.font = "16px sans-serif", Va(r, e.name, 32, 48, n.width - 64, 24), r.font = "13px sans-serif", r.fillStyle = "#92400e", Va(r, e.reason, 32, 88, n.width - 64, 20), r.restore(), { backend: "unsupported", commands: 0, warnings: [...e.diagnostics, U("warning", "PAGE_UNSUPPORTED", e.reason, e.sourcePath)] };
  }
}
function Va(t, e, n, i, r, o) {
  const s = e.split(/\s+/);
  let a = "";
  for (const l of s) {
    const c = a ? `${a} ${l}` : l;
    t.measureText(c).width > r && a ? (t.fillText(a, n, i), a = l, i += o) : a = c;
  }
  a && t.fillText(a, n, i);
}
let ym = class {
  constructor(e, n = {}) {
    this.pageIndex = 0, this.zoom = 1, this.panX = 0, this.panY = 0, this.yaw = -0.78, this.pitch = 0.55, this.rendering = !1, this.renderAgain = !1, this.renderRaf = 0, this.renderSeq = 0, this.currentDpr = 1, this.preferWebgl = n.preferWebgl ?? !0, this.preferWasm = n.preferWasm ?? !0, this.wasmUrl = n.wasmUrl, this.background = n.background ?? "#ffffff", this.maxDevicePixelRatio = n.maxDevicePixelRatio ?? 2, this.maxCanvasPixels = n.maxCanvasPixels ?? 16777216, this.maxGpuCacheBytes = n.maxGpuCacheBytes, this.maxCachedScenes = n.maxCachedScenes, this.lineWeightMode = n.lineWeightMode ?? "adaptive", this.minStrokeCssPx = n.minStrokeCssPx, this.maxOverviewStrokeCssPx = n.maxOverviewStrokeCssPx, this.minTextCssPx = n.minTextCssPx, this.minFilledAreaCssPx = n.minFilledAreaCssPx, this.root = document.createElement("div"), this.root.className = "dwfv-root";
    const i = document.createElement("div");
    i.className = "dwfv-toolbar", this.pageSelect = document.createElement("select"), this.zoomOutButton = xr("−"), this.zoomInButton = xr("+"), this.resetButton = xr("适应"), this.status = document.createElement("span"), this.status.className = "dwfv-status", i.append("页: ", this.pageSelect, this.zoomOutButton, this.zoomInButton, this.resetButton, this.status);
    const r = document.createElement("div");
    r.className = "dwfv-workspace", this.treePanel = document.createElement("div"), this.treePanel.className = "dwfv-tree", this.treePanel.style.display = "none";
    const o = document.createElement("div");
    o.className = "dwfv-stage", this.webglCanvas = document.createElement("canvas"), this.webglCanvas.className = "dwfv-canvas dwfv-webgl-canvas", this.webglCanvas.style.visibility = "hidden", this.canvas = document.createElement("canvas"), this.canvas.className = "dwfv-canvas dwfv-overlay-canvas", this.canvas.style.touchAction = "none", o.append(this.webglCanvas, this.canvas), r.append(this.treePanel, o), this.root.append(i, r), e.replaceChildren(this.root), this.pageSelect.addEventListener("change", () => {
      this.pageIndex = this.pageSelect.selectedIndex, this.resetView(), this.populateModelTree(), this.requestRender();
    }), this.zoomOutButton.addEventListener("click", () => {
      this.zoomAtCenter(0.8), this.requestRender();
    }), this.zoomInButton.addEventListener("click", () => {
      this.zoomAtCenter(1.25), this.requestRender();
    }), this.resetButton.addEventListener("click", () => {
      this.resetView(), this.requestRender();
    }), this.canvas.addEventListener("wheel", (s) => this.onWheel(s), { passive: !1 }), this.canvas.addEventListener("pointerdown", (s) => this.onPointerDown(s)), window.addEventListener("pointermove", (s) => this.onPointerMove(s)), window.addEventListener("pointerup", () => {
      this.drag = void 0;
    }), this.canvas.addEventListener("contextmenu", (s) => s.preventDefault()), new ResizeObserver(() => this.requestRender()).observe(o), this.setStatus("选择 .dwf/.dwfx 文件");
  }
  setPreferWebgl(e) {
    this.preferWebgl = e, this.requestRender();
  }
  setPreferWasm(e) {
    this.preferWasm = e, this.requestRender();
  }
  setLineWeightMode(e) {
    this.lineWeightMode = e, this.renderer?.dispose(), this.requestRender();
  }
  async load(e, n = {}) {
    this.setStatus("解析文件中…"), this.renderer?.dispose(), this.doc = await Cc(e, { fileName: n.fileName }), this.renderer = new bm(this.doc), this.pageIndex = n.pageIndex ?? 0, this.zoom = 1, this.panX = this.panY = 0, this.yaw = -0.78, this.pitch = 0.55, this.preferWebgl = n.preferWebgl ?? this.preferWebgl, this.preferWasm = n.preferWasm ?? this.preferWasm, this.wasmUrl = n.wasmUrl ?? this.wasmUrl, this.background = n.background ?? this.background, this.maxGpuCacheBytes = n.maxGpuCacheBytes ?? this.maxGpuCacheBytes, this.maxCachedScenes = n.maxCachedScenes ?? this.maxCachedScenes, this.lineWeightMode = n.lineWeightMode ?? this.lineWeightMode, this.minStrokeCssPx = n.minStrokeCssPx ?? this.minStrokeCssPx, this.maxOverviewStrokeCssPx = n.maxOverviewStrokeCssPx ?? this.maxOverviewStrokeCssPx, this.minTextCssPx = n.minTextCssPx ?? this.minTextCssPx, this.minFilledAreaCssPx = n.minFilledAreaCssPx ?? this.minFilledAreaCssPx, this.populatePages(), this.populateModelTree(), await this.render();
  }
  async render() {
    if (!(!this.renderer || !this.doc)) {
      if (this.rendering)
        return this.renderAgain = !0, this.pendingRender;
      this.rendering = !0;
      try {
        this.resizeCanvasToDisplaySize();
        const e = this.doc.pageData[this.pageIndex];
        if (!e)
          return;
        const n = ++this.renderSeq, i = this.renderer.render(this.pageIndex, this.canvas, {
          zoom: this.zoom,
          panX: this.panX,
          panY: this.panY,
          preferWebgl: this.preferWebgl,
          preferWasm: this.preferWasm,
          wasmUrl: this.wasmUrl,
          background: this.background,
          maxGpuCacheBytes: this.maxGpuCacheBytes,
          maxCachedScenes: this.maxCachedScenes,
          webglCanvas: this.webglCanvas,
          yaw: this.yaw,
          pitch: this.pitch,
          lineWeightMode: this.lineWeightMode,
          minStrokeCssPx: this.minStrokeCssPx,
          maxOverviewStrokeCssPx: this.maxOverviewStrokeCssPx,
          minTextCssPx: this.minTextCssPx,
          minFilledAreaCssPx: this.minFilledAreaCssPx
        });
        this.pendingRender = i;
        try {
          const r = await i;
          if (this.pendingRender === i && n === this.renderSeq) {
            const o = r.warnings.filter((a) => a.level !== "info").length, s = this.currentDpr > 1 ? ` · DPR ${this.currentDpr.toFixed(2)}` : "";
            this.setStatus(`${this.doc.kind.toUpperCase()} · ${e.kind} · ${r.backend} · ${r.commands} ops${s}${o ? ` · ${o} 警告` : ""}`, o > 0);
          }
          return r;
        } catch (r) {
          throw n === this.renderSeq && this.setStatus(`渲染失败：${String(r)}`, !0), r;
        }
      } finally {
        this.rendering = !1, this.renderAgain && (this.renderAgain = !1, this.requestRender());
      }
    }
  }
  getDocument() {
    return this.doc;
  }
  fit() {
    this.resetView(), this.requestRender();
  }
  dispose() {
    this.renderRaf && cancelAnimationFrame(this.renderRaf), this.renderRaf = 0, this.renderer?.dispose(), this.renderer = void 0, this.doc = void 0, this.root.replaceChildren();
  }
  requestRender() {
    this.renderRaf || (this.renderRaf = requestAnimationFrame(() => {
      this.renderRaf = 0, this.render();
    }));
  }
  populatePages() {
    this.pageSelect.replaceChildren();
    const e = this.doc?.pageData ?? [];
    for (const [n, i] of e.entries()) {
      const r = document.createElement("option");
      r.value = String(n), r.textContent = `${n + 1}. ${i.name} (${i.kind})`, this.pageSelect.append(r);
    }
    this.pageSelect.selectedIndex = Math.max(0, Math.min(this.pageIndex, e.length - 1));
  }
  populateModelTree() {
    const e = this.doc?.pageData[this.pageIndex];
    if (!e || e.kind !== "w3d-model" || !e.model.sceneTree?.length) {
      this.treePanel.style.display = "none", this.treePanel.replaceChildren();
      return;
    }
    this.treePanel.style.display = "";
    const n = document.createElement("div");
    n.className = "dwfv-tree-header", n.textContent = `模型结构 · ${e.model.stats.nodeCount ?? 0} 节点`;
    const i = document.createElement("div");
    i.className = "dwfv-tree-stats", i.textContent = `${e.model.stats.meshCount} meshes · ${e.model.stats.triangleCount} triangles · ${e.model.stats.textureCount ?? 0} textures`;
    const r = document.createElement("div");
    r.className = "dwfv-tree-content";
    for (const o of e.model.sceneTree)
      r.append(Bc(o));
    this.treePanel.replaceChildren(n, i, r);
  }
  resizeCanvasToDisplaySize() {
    const e = this.canvas.getBoundingClientRect(), n = Math.max(1, e.width), i = Math.max(1, e.height);
    let r = Math.max(1, Math.min(this.maxDevicePixelRatio, window.devicePixelRatio || 1));
    const o = n * i * r * r;
    o > this.maxCanvasPixels && (r *= Math.sqrt(this.maxCanvasPixels / o)), this.currentDpr = r;
    const s = Math.max(1, Math.floor(n * r)), a = Math.max(1, Math.floor(i * r));
    (this.canvas.width !== s || this.canvas.height !== a) && (this.canvas.width = s, this.canvas.height = a), (this.webglCanvas.width !== s || this.webglCanvas.height !== a) && (this.webglCanvas.width = s, this.webglCanvas.height = a);
  }
  resetView() {
    this.zoom = 1, this.panX = 0, this.panY = 0, this.yaw = -0.78, this.pitch = 0.55;
    const e = this.doc?.pageData[this.pageIndex];
    if (e?.kind === "w3d-model") {
      const n = e.model.initialView?.camera, i = n?.position, r = n?.target;
      if (i && r) {
        const o = i[0] - r[0], s = i[1] - r[1], a = i[2] - r[2], l = Math.hypot(o, s, a);
        if (l > 1e-6) {
          this.pitch = Math.max(-1.45, Math.min(1.45, Math.asin(s / l))), this.yaw = Math.atan2(o, a);
          const c = Math.max(1e-6, e.model.bounds.radius);
          this.zoom = Math.max(0.05, Math.min(100, c * 2.55 / l));
        }
      }
    }
  }
  zoomAtCenter(e) {
    if (this.resizeCanvasToDisplaySize(), this.is3dPage()) {
      this.zoom = Math.max(0.05, Math.min(100, this.zoom * e));
      return;
    }
    const n = this.canvas.width / 2, i = this.canvas.height / 2;
    this.zoomAroundPoint(e, n, i);
  }
  zoomAroundPoint(e, n, i) {
    const r = this.zoom, o = Math.max(0.05, Math.min(64, r * e));
    if (o === r)
      return;
    const s = this.pagePointAtCanvasPoint(n, i, r, this.panX, this.panY);
    if (s) {
      const l = this.pageMatrixAt(o, 0, 0);
      if (l) {
        const [c, u] = yt(l, s.x, s.y);
        this.panX = n - c, this.panY = i - u, this.zoom = o;
        return;
      }
    }
    const a = o / r;
    this.panX = n - (n - this.panX) * a, this.panY = i - (i - this.panY) * a, this.zoom = o;
  }
  onWheel(e) {
    if (!this.doc)
      return;
    e.preventDefault(), this.resizeCanvasToDisplaySize();
    const n = this.canvas.getBoundingClientRect(), i = (e.clientX - n.left) * this.currentDpr, r = (e.clientY - n.top) * this.currentDpr, o = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? e.deltaY * 16 : e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? e.deltaY * Math.max(1, n.height) : e.deltaY, s = Math.exp(-o * 15e-4);
    this.is3dPage() ? this.zoom = Math.max(0.05, Math.min(100, this.zoom * s)) : this.zoomAroundPoint(s, i, r), this.requestRender();
  }
  onPointerDown(e) {
    this.canvas.setPointerCapture?.(e.pointerId), this.is3dPage() && e.preventDefault();
    const n = this.is3dPage() ? e.button === 2 || e.shiftKey ? "pan3d" : "rotate3d" : "pan2d";
    this.drag = { x: e.clientX, y: e.clientY, panX: this.panX, panY: this.panY, yaw: this.yaw, pitch: this.pitch, mode: n };
  }
  onPointerMove(e) {
    if (!this.drag)
      return;
    const n = e.clientX - this.drag.x, i = e.clientY - this.drag.y;
    this.drag.mode === "rotate3d" ? (this.yaw = this.drag.yaw + n * 8e-3, this.pitch = Math.max(-1.45, Math.min(1.45, this.drag.pitch + i * 8e-3))) : (this.panX = this.drag.panX + n * this.currentDpr, this.panY = this.drag.panY + i * this.currentDpr), this.requestRender();
  }
  is3dPage() {
    return this.doc?.pageData[this.pageIndex]?.kind === "w3d-model";
  }
  pagePointAtCanvasPoint(e, n, i, r, o) {
    const s = this.pageMatrixAt(i, r, o);
    if (!s)
      return;
    const a = s.a * s.d - s.b * s.c;
    if (!Number.isFinite(a) || Math.abs(a) < 1e-12)
      return;
    const l = e - s.e, c = n - s.f;
    return {
      x: (s.d * l - s.c * c) / a,
      y: (-s.b * l + s.a * c) / a
    };
  }
  pageMatrixAt(e, n, i) {
    const r = this.doc?.pageData[this.pageIndex];
    if (!r)
      return;
    const o = Math.max(1, this.canvas.width), s = Math.max(1, this.canvas.height);
    if (r.kind === "w2d-text")
      return us(r, o, s, e, n, i);
    if (r.kind === "xps-fixed-page")
      return Ri({
        canvasWidth: o,
        canvasHeight: s,
        pageWidth: Math.max(1, r.width),
        pageHeight: Math.max(1, r.height),
        zoom: e,
        panX: n,
        panY: i
      });
    if (r.kind === "image")
      return Ri({
        canvasWidth: o,
        canvasHeight: s,
        pageWidth: Math.max(1, r.width),
        pageHeight: Math.max(1, r.height),
        zoom: e,
        panX: n,
        panY: i,
        margin: 0
      });
  }
  setStatus(e, n = !1) {
    this.status.textContent = e, this.status.classList.toggle("dwfv-warn", n);
  }
};
function xr(t) {
  const e = document.createElement("button");
  return e.type = "button", e.textContent = t, e;
}
function Bc(t) {
  const e = document.createElement("details");
  e.open = t.children.length > 0 && t.children.length < 20;
  const n = document.createElement("summary");
  if (n.textContent = t.label || t.id, t.meshIds.length > 0 && (n.title = `${t.meshIds.length} mesh(es)`), e.append(n), t.contentRefs.length > 0) {
    const i = document.createElement("div");
    i.className = "dwfv-tree-meta", i.textContent = t.contentRefs.slice(0, 3).join(", "), e.append(i);
  }
  for (const i of t.children)
    e.append(Bc(i));
  return e;
}
const Ga = /* @__PURE__ */ new WeakMap();
function ja(t) {
  const n = Xe(t)?.match(/^rgba?\(([^)]+)\)$/i);
  if (!n)
    return;
  const i = n[1].split(",").map(Number);
  if (!(i.length < 3 || !i.every(Number.isFinite)))
    return [i[0], i[1], i[2], i[3] ?? 1];
}
function qa(t) {
  return t.slice(0, 3).reduce((e, n, i) => {
    const r = Math.max(0, Math.min(255, n)) / 255, o = r <= 0.04045 ? r / 12.92 : ((r + 0.055) / 1.055) ** 2.4;
    return e + o * [0.2126, 0.7152, 0.0722][i];
  }, 0);
}
function Qt(t, e) {
  if (e.contrastMode !== "adaptive")
    return t;
  const n = ja(t), i = ja(e.background ?? "#ffffff");
  if (!n || !i || n[3] === 0)
    return t;
  const r = qa(i), o = (d) => {
    const f = qa(d);
    return (Math.max(f, r) + 0.05) / (Math.min(f, r) + 0.05);
  }, s = e.minColorContrast ?? 2.4, a = Number.isFinite(s) ? Math.max(1, Math.min(21, s)) : 2.4;
  if (o(n) >= a)
    return t;
  const l = 1.05 / (r + 0.05) >= (r + 0.05) / 0.05 ? 255 : 0, c = (d) => n.slice(0, 3).map((f) => Math.round(f + (l - f) * d));
  let u = 0, h = 1;
  for (let d = 0; d < 16; d++) {
    const f = (u + h) / 2;
    o(c(f)) >= a ? h = f : u = f;
  }
  return `rgba(${c(h).join(", ")}, ${n[3]})`;
}
function Oc(t) {
  return JSON.stringify([t.contrastMode ?? "preserve", t.background ?? "#ffffff", t.minColorContrast ?? 2.4]);
}
function xm(t, e) {
  if (t.kind !== "w2d-text" || e.contrastMode !== "adaptive")
    return t;
  const n = Oc(e);
  let i = Ga.get(t);
  i || Ga.set(t, i = /* @__PURE__ */ new Map());
  const r = i.get(n);
  if (r)
    return r;
  const o = {
    ...t,
    primitives: t.primitives.map((s) => {
      const a = { ...s };
      return s.stroke !== void 0 && (a.stroke = Qt(s.stroke, e)), s.fill !== void 0 && (a.fill = Qt(s.fill, e)), s.type === "polygon" && a.type === "polygon" && s.vertexColors && (a.vertexColors = s.vertexColors.map((l) => Qt(l, e))), s.type === "polyline" && s.stroke === void 0 && (a.stroke = Qt("#000000", e)), s.type === "text" && s.fill === void 0 && s.stroke === void 0 && (a.fill = Qt("#000000", e)), a;
    })
  };
  return i.size >= 8 && i.delete(i.keys().next().value), i.set(n, o), o;
}
function wm(t, e) {
  return e.contrastMode !== "adaptive" ? t : t.replace(/(\b(?:Fill|Stroke|Color)\s*=\s*)(["'])([^"']*)\2/gi, (n, i, r, o) => {
    const s = Qt(o, e);
    return s === o ? n : `${i}${r}${s}${r}`;
  });
}
const Za = /* @__PURE__ */ new WeakMap(), hs = {
  black: { r: 0, g: 0, b: 0, a: 1 },
  white: { r: 255, g: 255, b: 255, a: 1 },
  red: { r: 255, g: 0, b: 0, a: 1 },
  green: { r: 0, g: 128, b: 0, a: 1 },
  blue: { r: 0, g: 0, b: 255, a: 1 },
  yellow: { r: 255, g: 255, b: 0, a: 1 },
  cyan: { r: 0, g: 255, b: 255, a: 1 },
  magenta: { r: 255, g: 0, b: 255, a: 1 },
  gray: { r: 128, g: 128, b: 128, a: 1 },
  grey: { r: 128, g: 128, b: 128, a: 1 },
  transparent: { r: 0, g: 0, b: 0, a: 0 }
};
function $i(t) {
  if (typeof t != "string")
    return;
  const e = Wn(t);
  return e ? $c(e) : void 0;
}
function vm(t, e) {
  const n = $i(e);
  if (!n || t.kind !== "w2d-text" && t.kind !== "w3d-model")
    return t;
  let i = Za.get(t);
  i || (i = /* @__PURE__ */ new Map(), Za.set(t, i));
  const r = i.get(n);
  if (r)
    return r;
  let o;
  if (t.kind === "w2d-text")
    o = {
      ...t,
      primitives: t.primitives.map((s) => Mm(s, n))
    };
  else {
    const s = Wn(n) ?? hs.black, a = [s.r / 255, s.g / 255, s.b / 255];
    o = {
      ...t,
      model: {
        ...t.model,
        meshes: t.model.meshes.map((l) => ({
          ...l,
          color: [a[0], a[1], a[2]]
        })),
        materials: t.model.materials?.map((l) => ({
          ...l,
          color: [a[0], a[1], a[2]]
        }))
      }
    };
  }
  return i.set(n, o), o;
}
function Cm(t, e) {
  const n = $i(e);
  return !n || !t ? t : t.replace(/(\b(?:Fill|Stroke|Color)\s*=\s*)(["'])([^"']*)\2/gi, (i, r, o, s) => Wn(s) ? `${r}${o}${Ei(n, s)}${o}` : i);
}
function Ei(t, e) {
  const n = Wn(t) ?? hs.black, i = e ? Wn(e) : void 0;
  return $c({
    r: n.r,
    g: n.g,
    b: n.b,
    a: qi(n.a * (i?.a ?? 1))
  });
}
function Mm(t, e) {
  const n = { ...t };
  return t.stroke !== void 0 && (n.stroke = Ei(e, t.stroke)), t.fill !== void 0 && (n.fill = Ei(e, t.fill)), t.type === "polygon" && n.type === "polygon" && t.vertexColors && (n.vertexColors = t.vertexColors.map((i) => Ei(e, i))), t.type === "polyline" && t.stroke === void 0 && (n.stroke = e), t.type === "text" && t.stroke === void 0 && t.fill === void 0 && (n.fill = e), n;
}
function Wn(t) {
  const e = t.trim();
  if (!e)
    return;
  const n = hs[e.toLowerCase()];
  if (n)
    return { ...n };
  if (/^#[0-9a-f]{3}$/i.test(e))
    return {
      r: parseInt(e[1] + e[1], 16),
      g: parseInt(e[2] + e[2], 16),
      b: parseInt(e[3] + e[3], 16),
      a: 1
    };
  if (/^#[0-9a-f]{4}$/i.test(e))
    return {
      r: parseInt(e[1] + e[1], 16),
      g: parseInt(e[2] + e[2], 16),
      b: parseInt(e[3] + e[3], 16),
      a: parseInt(e[4] + e[4], 16) / 255
    };
  if (/^#[0-9a-f]{6}$/i.test(e))
    return {
      r: parseInt(e.slice(1, 3), 16),
      g: parseInt(e.slice(3, 5), 16),
      b: parseInt(e.slice(5, 7), 16),
      a: 1
    };
  if (/^#[0-9a-f]{8}$/i.test(e))
    return {
      r: parseInt(e.slice(3, 5), 16),
      g: parseInt(e.slice(5, 7), 16),
      b: parseInt(e.slice(7, 9), 16),
      a: parseInt(e.slice(1, 3), 16) / 255
    };
  if (/^sc#/i.test(e)) {
    const r = e.slice(3).split(",").map((o) => Number(o.trim()));
    if (r.length === 3 && r.every(Number.isFinite))
      return { r: r[0] * 255, g: r[1] * 255, b: r[2] * 255, a: 1 };
    if (r.length === 4 && r.every(Number.isFinite))
      return { r: r[1] * 255, g: r[2] * 255, b: r[3] * 255, a: qi(r[0]) };
  }
  const i = e.match(/^rgba?\(([^)]+)\)$/i);
  if (i) {
    const r = i[1].split(",").map((o) => o.trim());
    if (r.length === 3 || r.length === 4) {
      const o = r.slice(0, 3).map(Sm), s = r[3] === void 0 ? 1 : km(r[3]);
      if (o.every((a) => a !== void 0) && s !== void 0)
        return { r: o[0], g: o[1], b: o[2], a: s };
    }
  }
}
function Sm(t) {
  const e = t.endsWith("%"), n = Number(e ? t.slice(0, -1) : t);
  if (Number.isFinite(n))
    return Ai(e ? n * 2.55 : n);
}
function km(t) {
  const e = t.endsWith("%"), n = Number(e ? t.slice(0, -1) : t);
  if (Number.isFinite(n))
    return qi(e ? n / 100 : n);
}
function $c(t) {
  const e = Ai(t.r), n = Ai(t.g), i = Ai(t.b), r = qi(t.a);
  return r >= 0.999999 ? `rgb(${e}, ${n}, ${i})` : `rgba(${e}, ${n}, ${i}, ${Math.round(r * 1e6) / 1e6})`;
}
function Ai(t) {
  return Math.max(0, Math.min(255, Math.round(t)));
}
function qi(t) {
  return Math.max(0, Math.min(1, t));
}
class Nm extends ym {
  constructor(e, n = {}) {
    super(e, n), this.monochromeColor = $i(n.monochromeColor), this.contrastOptions = { contrastMode: n.contrastMode, minColorContrast: n.minColorContrast };
  }
  async load(e, n = {}) {
    Object.prototype.hasOwnProperty.call(n, "monochromeColor") && this.updateMonochromeColor(n.monochromeColor, !1), n.contrastMode !== void 0 && (this.contrastOptions.contrastMode = n.contrastMode), n.minColorContrast !== void 0 && (this.contrastOptions.minColorContrast = n.minColorContrast), await super.load(e, n);
  }
  /** Switches between source colors (undefined) and a fixed plot color. */
  setMonochromeColor(e) {
    this.updateMonochromeColor(e, !0);
  }
  getMonochromeColor() {
    return this.monochromeColor;
  }
  setContrastOptions(e) {
    this.contrastOptions = { ...this.contrastOptions, ...e }, this.requestRender();
  }
  async render() {
    const e = this;
    if (e.rendering)
      return super.render();
    const n = e.renderer, i = this.monochromeColor, r = { ...this.contrastOptions, background: e.background }, o = i || Oc(r);
    n && (this.preparedRenderer === n && this.preparedColor !== o && n.dispose(), this.preparedRenderer = n, this.preparedColor = o);
    const s = e.doc, a = e.pageIndex, l = s?.pageData[a];
    if (!i && r.contrastMode !== "adaptive" || !s || !l)
      return super.render();
    const c = i ? vm(l, i) : xm(l, r);
    s.pageData[a] = c;
    const u = s.opc, h = u?.readText;
    u && h && (u.readText = async (d) => {
      const f = await h.call(u, d);
      return i ? Cm(f, i) : wm(f, r);
    });
    try {
      return await super.render();
    } finally {
      s.pageData[a] === c && (s.pageData[a] = l), u && h && (u.readText = h);
    }
  }
  dispose() {
    this.preparedRenderer = void 0, this.preparedColor = void 0, super.dispose();
  }
  updateMonochromeColor(e, n) {
    const i = $i(e);
    i !== this.monochromeColor && (this.monochromeColor = i, n && this.requestRender());
  }
}
var Pm = Object.defineProperty, Em = (t, e, n) => e in t ? Pm(t, e, { enumerable: !0, configurable: !0, writable: !0, value: n }) : t[e] = n, D = (t, e, n) => Em(t, typeof e != "symbol" ? e + "" : e, n);
async function Un(t) {
  if (t.buffer instanceof Uint8Array) return t.buffer;
  if (t.buffer instanceof ArrayBuffer) return new Uint8Array(t.buffer);
  if (t.file) return new Uint8Array(await t.file.arrayBuffer());
  throw new Error("CadLoadInput requires a File, ArrayBuffer, or Uint8Array.");
}
function Am(t) {
  return t.byteOffset === 0 && t.byteLength === t.buffer.byteLength ? t.buffer : t.slice().buffer;
}
function sn(t) {
  var e, n, i;
  const r = (i = (n = t.fileName) != null ? n : (e = t.file) == null ? void 0 : e.name) != null ? i : "", o = r.lastIndexOf(".");
  return o >= 0 ? r.slice(o + 1).toLowerCase() : "";
}
function on(t, e) {
  const n = sn(t);
  if (n === "dwg") return "dwg";
  if (n === "dxf") return "dxf";
  if (n === "dwfx") return "dwfx";
  if (n === "xps") return "xps";
  if (n === "dwf") return "dwf";
  if (e && e.byteLength >= 6) {
    const i = Ka(e.slice(0, 6));
    if (/^AC10/.test(i)) return "dwg";
    if (e[0] === 80 && e[1] === 75) return "dwfx";
    const r = Ka(e.slice(0, Math.min(e.byteLength, 2048))).toUpperCase();
    if (r.includes("SECTION") && r.includes("ENTITIES")) return "dxf";
    if (r.includes("DWF")) return "dwf";
  }
  return "unknown";
}
function Ka(t) {
  return Array.from(t, (e) => e >= 32 && e <= 126 ? String.fromCharCode(e) : " ").join("");
}
class Tm {
  constructor(e = []) {
    D(this, "loaders", []);
    for (const n of e) this.register(n);
  }
  register(e) {
    const n = this.loaders.findIndex((i) => i.id === e.id);
    return n >= 0 ? this.loaders.splice(n, 1, e) : this.loaders.push(e), this;
  }
  unregister(e) {
    const n = this.loaders.findIndex((i) => i.id === e);
    return n >= 0 && this.loaders.splice(n, 1), this;
  }
  list() {
    return [...this.loaders];
  }
  async detect(e) {
    const n = await Un(e), i = on(e, n), r = this.loaders.find((s) => s.formats.includes(i) && s.accepts(e, n));
    if (r) return { loader: r, bytes: n, format: i };
    const o = this.loaders.find((s) => s.accepts(e, n));
    if (o) return { loader: o, bytes: n, format: i };
    throw new Error(`No CAD loader registered for ${i === "unknown" ? "this file" : i.toUpperCase()}.`);
  }
  async load(e, n = {}) {
    const { loader: i, bytes: r } = await this.detect(e);
    return i.load({ ...e, buffer: r }, n);
  }
}
const Im = "wasm/dwg-worker.js";
class Fm {
  constructor() {
    D(this, "worker"), D(this, "sequence", 0), D(this, "pending", /* @__PURE__ */ new Map());
  }
  load(e, n, i = {}) {
    var r, o, s, a, l;
    if (!Hr()) throw new Error("Web Worker is not available in this runtime.");
    const c = this.ensureWorker(i), u = ++this.sequence, h = Math.max(0, Number((r = i.workerTimeoutMs) != null ? r : 0)), d = (a = (o = i.fileName) != null ? o : n.fileName) != null ? a : (s = n.file) == null ? void 0 : s.name, f = Dm(e, n, i);
    return (l = i.onProgress) == null || l.call(i, { phase: "worker-start", format: "dwg", message: "Dispatching DWG parse to worker…", total: e.byteLength }), new Promise((m, p) => {
      var g;
      if ((g = i.signal) != null && g.aborted) {
        p(gi());
        return;
      }
      const y = { resolve: m, reject: p, onProgress: i.onProgress, signal: i.signal };
      h > 0 && (y.timer = setTimeout(() => {
        this.pending.delete(u), this.resetWorker(), p(new Error(`DWG worker timed out after ${h} ms.`));
      }, h)), i.signal && (y.abortHandler = () => {
        this.pending.delete(u), this.resetWorker(), p(gi());
      }, i.signal.addEventListener("abort", y.abortHandler, { once: !0 })), this.pending.set(u, y);
      try {
        c.postMessage({
          type: "load",
          requestId: u,
          bytes: f,
          fileName: d,
          options: Qa(i)
        }, [f]);
      } catch (b) {
        this.pending.delete(u), pi(y), p(b instanceof Error ? b : new Error(String(b)));
      }
    });
  }
  preload(e = {}) {
    var n, i;
    if (!Hr()) return Promise.reject(new Error("Web Worker is not available in this runtime."));
    const r = this.ensureWorker(e), o = ++this.sequence, s = Math.max(0, Number((n = e.workerTimeoutMs) != null ? n : 0));
    return (i = e.onProgress) == null || i.call(e, { phase: "worker-start", format: "dwg", message: "Starting DWG worker warmup…" }), new Promise((a, l) => {
      var c;
      if ((c = e.signal) != null && c.aborted) {
        l(gi());
        return;
      }
      const u = {
        resolve: () => a(),
        reject: l,
        onProgress: e.onProgress,
        signal: e.signal
      };
      s > 0 && (u.timer = setTimeout(() => {
        this.pending.delete(o), this.resetWorker(), l(new Error(`DWG worker warmup timed out after ${s} ms.`));
      }, s)), e.signal && (u.abortHandler = () => {
        this.pending.delete(o), this.resetWorker(), l(gi());
      }, e.signal.addEventListener("abort", u.abortHandler, { once: !0 })), this.pending.set(o, u);
      try {
        r.postMessage({ type: "warmup", requestId: o, options: Qa(e) });
      } catch (h) {
        this.pending.delete(o), pi(u), l(h instanceof Error ? h : new Error(String(h)));
      }
    });
  }
  terminate() {
    this.resetWorker();
  }
  ensureWorker(e) {
    return this.worker || (this.worker = Lm(e), this.worker.onmessage = (n) => this.handleMessage(n.data), this.worker.onerror = (n) => {
      const i = n.message || "DWG worker failed.";
      this.rejectAll(new Error(i)), this.resetWorker(!1);
    }, this.worker.onmessageerror = () => {
      this.rejectAll(new Error("DWG worker returned a message that could not be cloned.")), this.resetWorker(!1);
    }), this.worker;
  }
  handleMessage(e) {
    var n, i;
    if (e.type === "ready") return;
    const r = this.pending.get(e.requestId);
    if (!r) return;
    if (e.type === "progress") {
      (n = r.onProgress) == null || n.call(r, e.progress);
      return;
    }
    if (this.pending.delete(e.requestId), pi(r), e.type === "result") {
      r.resolve(e.result);
      return;
    }
    if (e.type === "warmup-result") {
      (i = r.onProgress) == null || i.call(r, { phase: "worker-ready", format: "dwg", message: "DWG worker warmup complete.", percent: 100, elapsedMs: e.elapsedMs }), r.resolve(void 0);
      return;
    }
    const o = new Error(e.error.message);
    o.name = e.error.name || "DwgWorkerError", e.error.stack && (o.stack = e.error.stack), r.reject(o);
  }
  rejectAll(e) {
    for (const [, n] of this.pending)
      pi(n), n.reject(e);
    this.pending.clear();
  }
  resetWorker(e = !0) {
    var n;
    e && this.rejectAll(new Error("DWG worker was terminated.")), (n = this.worker) == null || n.terminate(), this.worker = void 0;
  }
}
function Hr() {
  return typeof Worker < "u" && typeof URL < "u";
}
function Lm(t) {
  return t.workerFactory ? t.workerFactory() : new Worker(Rm(t.workerUrl), { type: "module", name: "lightweight-cad-dwg-loader" });
}
function Qa(t) {
  return {
    // Resolve the asset directory on the UI thread. Relative paths such as
    // './wasm' must be relative to the document URL, not to the generated
    // worker chunk URL. Otherwise the worker may request /assets/wasm/... and
    // receive the app's HTML fallback instead of libredwg-web.wasm.
    wasmPath: _m(t.wasmPath),
    includePaperSpace: t.includePaperSpace,
    maxInsertDepth: t.maxInsertDepth,
    keepRaw: !!t.keepRaw
  };
}
function Dm(t, e, n) {
  return e.file || n.transferInputBuffer === !0 ? Am(t) : t.slice().buffer;
}
function pi(t) {
  t.timer && clearTimeout(t.timer), t.signal && t.abortHandler && t.signal.removeEventListener("abort", t.abortHandler);
}
function gi() {
  if (typeof DOMException < "u") return new DOMException("DWG loading was aborted.", "AbortError");
  const t = new Error("DWG loading was aborted.");
  return t.name = "AbortError", t;
}
function _m(t) {
  const e = (t?.trim() || "/wasm").replace(/\/+$/, "");
  return e === "" ? Ja() : Wc(e) ? e : e.startsWith("/") ? `${Ja()}${e}` : new URL(e, ds()).href.replace(/\/+$/, "");
}
function Rm(t) {
  if (t instanceof URL) return t;
  const e = t?.trim() || Im;
  return Wc(e) ? e : new URL(e, ds()).href;
}
function ds() {
  return typeof document < "u" && document.baseURI ? document.baseURI : typeof location < "u" && location.href ? location.href : "http://localhost/";
}
function Ja() {
  return typeof location < "u" && location.origin ? location.origin : new URL(ds()).origin;
}
function Wc(t) {
  return /^[a-z][a-z0-9+.-]*:/i.test(t);
}
class Bm {
  constructor(e = {}) {
    D(this, "id", "dwg"), D(this, "label", "DWG / LibreDWG WebAssembly"), D(this, "formats", ["dwg"]), D(this, "defaults"), D(this, "workerClient", new Fm()), this.defaults = { useWorker: !0, ...e };
  }
  accepts(e, n) {
    return sn(e) === "dwg" ? !0 : on(e, n) === "dwg";
  }
  async load(e, n = {}) {
    var i, r, o;
    const s = { ...this.defaults, ...n };
    (i = s.onProgress) == null || i.call(s, { phase: "read", format: "dwg", message: "Reading DWG bytes…" });
    const a = await Un(e), l = (o = e.fileName) != null ? o : (r = e.file) == null ? void 0 : r.name;
    if (s.useWorker === !1)
      throw new Error("DWG main-thread parsing is intentionally not bundled by the default viewer. Keep useWorker enabled, or register a custom DWG loader for non-browser runtimes.");
    if (!Hr())
      throw new Error("DWG loading requires Web Worker support in this build. Provide a custom loader for this runtime.");
    try {
      return await this.workerClient.load(a, e, { ...s, fileName: l });
    } catch (c) {
      throw Om(c) ? c : $m(c);
    }
  }
  terminateWorker() {
    this.workerClient.terminate();
  }
  preload(e = {}) {
    const n = { ...this.defaults, ...e };
    return n.useWorker === !1 ? Promise.reject(new Error("DWG preload requires worker mode in the default viewer.")) : this.workerClient.preload(n);
  }
}
function Om(t) {
  return t instanceof Error && t.name === "AbortError";
}
function $m(t) {
  const e = t instanceof Error ? t.message : String(t), n = /worker|fetch|wasm|magic word|mime|network|404|failed to initialize/i.test(e), i = new Error(`${e}${n ? " If the worker asset cannot be resolved by your bundler/CDN, pass workerUrl or workerFactory to CadViewer." : ""}`);
  return t instanceof Error && (i.name = t.name, i.stack = t.stack), i;
}
const el = 4096, Wm = 256, Um = 2e4, Xm = 2e6, zm = 5e4;
function Ym(t) {
  var e, n, i, r, o, s;
  const a = [], l = { status: "unsupported", patternName: typeof t.patternName == "string" ? t.patternName : void 0, segments: [], dots: [], diagnostics: [] }, c = (b, x = !1) => (l.status = x ? "budget-exceeded" : "unsupported", l.segments = [], l.dots = [], l.diagnostics = [b], { loops: a, hatch: l }), u = t.boundaryPaths;
  if (!Array.isArray(u) || !u.length) return c("HATCH has no supported boundary paths.");
  if (u.length > 128) return c("HATCH boundary budget exceeded.", !0);
  let h = 0;
  for (const b of u) {
    const x = Fn(b);
    if (!x) return c("HATCH contains an invalid boundary.");
    const w = [];
    if (Array.isArray(x.vertices)) {
      if (x.isClosed !== !0 && x.isClosed !== 1) return c("Open HATCH polyline boundaries are unsupported.");
      if (x.vertices.length + h > el) return c("HATCH vertex budget exceeded.", !0);
      for (const v of x.vertices) {
        const C = St(v);
        if (!C || Number((n = (e = Fn(v)) == null ? void 0 : e.bulge) != null ? n : 0) !== 0) return c("Curved or invalid HATCH polyline boundaries are unsupported.");
        w.push(C);
      }
    } else if (Array.isArray(x.edges)) {
      if (x.edges.length + h > el) return c("HATCH vertex budget exceeded.", !0);
      let v;
      for (const C of x.edges) {
        const M = Fn(C), E = St(M?.start), T = St(M?.end);
        if (Number(M?.type) !== 1 || !E || !T) return c("Nonlinear or invalid HATCH boundary edges are unsupported.");
        if (v && !wr(v, E)) return c("Disconnected HATCH boundary edges are unsupported.");
        w.push(E), v = T;
      }
      if (!v || !w.length || !wr(v, w[0])) return c("Open HATCH boundaries are unsupported.");
    } else return c("HATCH boundary geometry is unsupported.");
    if (w.length > 1 && wr(w[0], w[w.length - 1]) && w.pop(), w.length < 3) return c("HATCH boundary requires at least three vertices.");
    h += w.length, a.push({ vertices: w, isClosed: !0 });
  }
  const d = St(t.extrusionDirection);
  if (d && (Math.abs(d.x) > 1e-10 || Math.abs(d.y) > 1e-10 || Math.abs(((i = d.z) != null ? i : 1) - 1) > 1e-10))
    return c("Non-WCS HATCH extrusion is unsupported.");
  if (Number((r = t.solidFill) != null ? r : 0) !== 0 || Number((o = t.gradientFlag) != null ? o : 0) !== 0) return c("This HATCH compiler supports line patterns only.");
  if (a.length > 1 && Number((s = t.hatchStyle) != null ? s : 0) !== 0) return c("Nested HATCH boundaries require normal island detection.");
  const f = t.definitionLines;
  if (!Array.isArray(f) || !f.length) return c("HATCH has no usable pattern definition lines.");
  if (f.length > Wm) return c("HATCH definition budget exceeded.", !0);
  let m = 0;
  const p = (b) => {
    if (m += b, !Number.isFinite(m) || m > Xm) throw new Error("budget");
  }, g = (b, x) => {
    if (l.segments.length + l.dots.length >= zm) throw new Error("budget");
    if (!St(b) || x && !St(x)) throw new Error("invalid");
    x ? l.segments.push({ start: b, end: x }) : l.dots.push(b);
  }, y = a.map((b) => b.vertices);
  try {
    for (const b of f) {
      const x = Fn(b), w = Ln(x?.angle), v = St(x?.base), C = St(x?.offset), M = x?.dashLengths;
      if (w === void 0 || !v || !C || !Array.isArray(M) || M.length > 256 || !M.every((z) => typeof z == "number" && Number.isFinite(z))) throw new Error("invalid");
      const E = Math.cos(w), T = Math.sin(w), L = -T * C.x + E * C.y;
      if (!Number.isFinite(L) || Math.abs(L) < 1e-12) throw new Error("invalid");
      let N = 1 / 0, S = -1 / 0;
      for (const z of y) for (const R of z) {
        const X = (-T * (R.x - v.x) + E * (R.y - v.y)) / L;
        N = Math.min(N, X), S = Math.max(S, X);
      }
      const I = Math.ceil(N - 1e-8), _ = Math.floor(S + 1e-8);
      if (!Number.isSafeInteger(I) || !Number.isSafeInteger(_) || _ - I + 1 > Um) throw new Error("budget");
      p(Math.max(0, _ - I + 1) * h);
      const A = M.reduce((z, R) => z + Math.abs(R), 0);
      if (M.length && (!Number.isFinite(A) || A < 1e-12)) throw new Error("invalid");
      for (let z = I; z <= _; z++) {
        const R = { x: v.x + z * C.x, y: v.y + z * C.y }, X = [];
        for (const O of y) for (let G = 0; G < O.length; G++) {
          const Z = O[G], te = O[(G + 1) % O.length], re = -T * (Z.x - R.x) + E * (Z.y - R.y), le = -T * (te.x - R.x) + E * (te.y - R.y);
          if (re <= 0 && le > 0 || le <= 0 && re > 0) {
            const k = -re / (le - re);
            X.push(E * (Z.x + k * (te.x - Z.x) - R.x) + T * (Z.y + k * (te.y - Z.y) - R.y));
          }
        }
        if (X.sort((O, G) => O - G), X.length % 2) throw new Error("invalid");
        const $ = (O) => ({ x: R.x + O * E, y: R.y + O * T });
        for (let O = 0; O + 1 < X.length; O += 2) {
          const G = X[O], Z = X[O + 1];
          if (Z - G < 1e-9) continue;
          if (!M.length) {
            g($(G), $(Z));
            continue;
          }
          const te = Math.floor(G / A) - 1, re = Math.floor(Z / A);
          if (!Number.isSafeInteger(te) || !Number.isSafeInteger(re)) throw new Error("budget");
          p((re - te + 1) * M.length);
          for (let le = te; le <= re; le++) {
            let k = le * A;
            for (const we of M) {
              const Re = k + Math.abs(we);
              we > 0 && Math.min(Z, Re) - Math.max(G, k) > 1e-9 ? g($(Math.max(G, k)), $(Math.min(Z, Re))) : we === 0 && k >= G && k <= Z && g($(k)), k = Re;
            }
          }
        }
      }
    }
    return l.status = "ready", { loops: a, hatch: l };
  } catch (b) {
    const x = b instanceof Error && b.message === "budget";
    return c(x ? "HATCH pattern geometry budget exceeded; no partial fill was emitted." : "Invalid or unsupported HATCH pattern definition; no partial fill was emitted.", x);
  }
}
function Fn(t) {
  return t && typeof t == "object" && !Array.isArray(t) ? t : void 0;
}
function Ln(t) {
  return typeof t == "number" && Number.isFinite(t) ? t : void 0;
}
function St(t) {
  const e = Fn(t), n = Ln(e?.x), i = Ln(e?.y);
  return n === void 0 || i === void 0 ? void 0 : { x: n, y: i, ...Ln(e?.z) === void 0 ? {} : { z: Ln(e?.z) } };
}
function wr(t, e) {
  return Math.hypot(t.x - e.x, t.y - e.y) <= Math.max(1e-8, Math.max(Math.abs(t.x), Math.abs(t.y), Math.abs(e.x), Math.abs(e.y)) * 1e-12);
}
function Uc(t) {
  var e, n, i, r, o, s, a;
  return {
    format: t.format,
    sourceName: t.sourceName,
    units: t.units,
    header: (e = t.header) != null ? e : {},
    layers: (n = t.layers) != null ? n : {},
    lineTypes: (i = t.lineTypes) != null ? i : {},
    blocks: (r = t.blocks) != null ? r : {},
    entities: (o = t.entities) != null ? o : [],
    pages: t.pages,
    savedView: t.savedView,
    dataLinks: t.dataLinks,
    dataTables: t.dataTables,
    xrecords: t.xrecords,
    dictionaries: t.dictionaries,
    metadata: (s = t.metadata) != null ? s : {},
    warnings: (a = t.warnings) != null ? a : [],
    raw: t.raw
  };
}
function $t(t) {
  switch (String(t ?? "").toUpperCase()) {
    case "LINE":
      return "line";
    case "CIRCLE":
      return "circle";
    case "ARC":
      return "arc";
    case "LWPOLYLINE":
    case "POLYLINE":
    case "POLYLINE_2D":
    case "POLYLINE2D":
    case "POLYLINE_3D":
    case "POLYLINE3D":
    case "LEADER":
    case "MULTILEADER":
      return "polyline";
    case "ELLIPSE":
      return "ellipse";
    case "TEXT":
    case "MTEXT":
    case "ATTRIB":
    case "ATTDEF":
    case "DIMENSION":
      return "text";
    case "POINT":
      return "point";
    case "INSERT":
    case "MINSERT":
      return "insert";
    case "SOLID":
    case "TRACE":
    case "3DFACE":
      return "solid";
    case "HATCH":
      return "hatch";
    case "SPLINE":
      return "spline";
    case "PATH":
    case "XPS_PATH":
    case "DWF_PATH":
      return "path";
    case "IMAGE":
    case "RASTER_IMAGE":
    case "DWF_IMAGE":
      return "image";
    case "VIEWPORT":
      return "viewport";
    case "TABLE":
    case "ACAD_TABLE":
    case "ACDBTABLE":
      return "table";
    default:
      return "unsupported";
  }
}
function Zi(t, e, n = {}) {
  var i, r, o, s, a, l, c, u, h, d, f, m, p, g, y, b, x, w, v, C, M, E, T, L, N, S, I, _, A, z, R, X, $, O, G, Z, te, re, le, k, we, Re, it, rt, st, ve, ge, ot, xt, pe, q, at, $e, Ze, Ke, wt, xn, ft, Ye, wn, zt, He, Zn, Kn, Qn, vn, Jn, Ce, lt, ei, vt, Cn, Mn, Sn, kn, ti, ni, F, W, j, K, ee, Me, de, Qe, se, be, We, Ee, ct, Ne, Yt, Ft, Ht, Vt, Gt, Nn, ks, Ns, Ps, Es, As, Ts, Is, Fs, Ls, Ds, _s, Rs, Bs, Os, $s, Ws, Us, Xs, zs, Ys, Hs, Vs, Gs, js, qs, Zs, Ks, Qs, Js, eo, to, no, io, ro, so, oo, ao, lo, co, uo, ho, fo, mo, po, go, bo, yo, xo, wo, vo, Co, Mo, So, ko, No, Po, Eo, Ao, To, Io, Fo, Lo, Do, _o, Ro, Bo, Oo, $o, Wo, Uo, Xo, zo, Yo, Ho, Vo, Go;
  const Ae = e ?? String((o = (r = (i = t.type) != null ? i : t.entityType) != null ? r : t.objectName) != null ? o : "UNKNOWN").toUpperCase(), P = n.includeUnknownProperties === !1 ? { type: Ae, kind: $t(Ae) } : { ...t, type: Ae, kind: $t(Ae) };
  n.keepRaw && (P.raw = t), P.handle = Q((s = t.handle) != null ? s : t.id), P.layer = Q((a = t.layer) != null ? a : t.layerName), P.lineType = Q((l = t.lineType) != null ? l : t.linetype), P.lineTypeScale = (h = Y((u = (c = t.lineTypeScale) != null ? c : t.linetypeScale) != null ? u : t.ltscale)) != null ? h : P.lineTypeScale, P.flag = (f = Y((d = t.flag) != null ? d : t.flags)) != null ? f : P.flag, P.constantWidth = (g = Y((p = (m = t.constantWidth) != null ? m : t.constWidth) != null ? p : t.const_width)) != null ? g : P.constantWidth, P.thickness = (y = Y(t.thickness)) != null ? y : P.thickness;
  const Wu = t.isClosed === !0 || t.closed === !0 || t.shape === !0, Uu = /^(POLYLINE|POLYLINE_2D|POLYLINE2D|POLYLINE_3D|POLYLINE3D|SPLINE)$/.test(Ae), Xu = Ae === "LWPOLYLINE";
  (Wu || Uu && (Number((b = P.flag) != null ? b : 0) & 1) === 1 || Xu && (Number((x = P.flag) != null ? x : 0) & 512) === 512) && (P.isClosed = !0);
  const er = (w = n.numericColorMode) != null ? w : "auto", Ct = Y(t.color), jo = Y((E = (M = (C = (v = t.colorIndex) != null ? v : t.colorNumber) != null ? C : t.aci) != null ? M : t.aciColor) != null ? E : t.color_index);
  P.colorIndex = jo ?? (er !== "rgb" && Ct !== void 0 && Math.abs(Ct) <= 257 ? Ct : void 0);
  const qo = (_ = (I = (S = (N = (L = (T = t.trueColor) != null ? T : t.true_color) != null ? L : t.truecolor) != null ? N : t.colorRGB) != null ? S : t.colorRgb) != null ? I : t.rgbColor) != null ? _ : t.rgb, zu = Ct !== void 0 && Ct >= 0 && Ct <= 16777215 && (er === "rgb" || er === "auto" && Math.abs(Ct) > 257);
  P.trueColor = qo ?? (zu ? Ct : void 0), (typeof t.color == "string" || typeof t.color == "number") && (P.color = t.color), P.colorNumber = (A = Y(t.colorNumber)) != null ? A : P.colorNumber, P.colorName = (R = Q((z = t.colorName) != null ? z : t.color_name)) != null ? R : P.colorName, P.fillColor = (X = t.fillColor) != null ? X : t.fill_color, P.fillColorIndex = (G = Y((O = ($ = t.fillColorIndex) != null ? $ : t.fill_color_index) != null ? O : t.fillColorNumber)) != null ? G : P.fillColorIndex, P.opacity = (te = Y((Z = t.opacity) != null ? Z : t.alpha)) != null ? te : P.opacity, P.lineweight = Y((re = t.lineweight) != null ? re : t.lineWeight), P.isVisible = !(t.isVisible === !1 || t.visible === !1);
  const ne = je(t.text);
  if (P.startPoint = (it = Fe((Re = (we = (k = (le = t.startPoint) != null ? le : ne?.startPoint) != null ? k : t.start) != null ? we : t.p0) != null ? Re : t.from)) != null ? it : P.startPoint, P.endPoint = (ot = Fe((ge = (ve = (st = (rt = t.endPoint) != null ? rt : ne?.endPoint) != null ? st : t.end) != null ? ve : t.p1) != null ? ge : t.to)) != null ? ot : P.endPoint, P.center = (pe = Fe((xt = t.center) != null ? xt : t.centerPoint)) != null ? pe : P.center, P.insertionPoint = (wt = Fe((Ke = (Ze = ($e = (at = (q = t.insertionPoint) != null ? q : ne?.startPoint) != null ? at : t.position) != null ? $e : t.location) != null ? Ze : t.point) != null ? Ke : t.basePoint)) != null ? wt : P.insertionPoint, P.radius = (xn = Y(t.radius)) != null ? xn : P.radius, P.startAngle = (Ye = Y((ft = t.startAngle) != null ? ft : t.start_angle)) != null ? Ye : P.startAngle, P.endAngle = (zt = Y((wn = t.endAngle) != null ? wn : t.end_angle)) != null ? zt : P.endAngle, P.majorAxisEndPoint = (Kn = Fe((Zn = (He = t.majorAxisEndPoint) != null ? He : t.majorAxis) != null ? Zn : t.major)) != null ? Kn : P.majorAxisEndPoint, P.axisRatio = (vn = Y((Qn = t.axisRatio) != null ? Qn : t.ratio)) != null ? vn : P.axisRatio, P.height = (lt = Y((Ce = (Jn = t.height) != null ? Jn : t.textHeight) != null ? Ce : ne?.textHeight)) != null ? lt : P.height, P.textHeight = (Cn = Y((vt = (ei = t.textHeight) != null ? ei : t.height) != null ? vt : ne?.textHeight)) != null ? Cn : P.textHeight, P.fontFamily = (Sn = Q((Mn = t.fontFamily) != null ? Mn : ne?.fontFamily)) != null ? Sn : P.fontFamily, P.textStyleWidthFactor = (kn = Y(t.textStyleWidthFactor)) != null ? kn : P.textStyleWidthFactor, Ae === "MTEXT" && (P.width = (W = Y((F = (ni = (ti = t.rectWidth) != null ? ti : t.width) != null ? ni : t.referenceWidth) != null ? F : t.rect_width)) != null ? W : P.width, P.attachmentPoint = (ee = Y((K = (j = t.attachmentPoint) != null ? j : t.attachment) != null ? K : t.attachment_point)) != null ? ee : P.attachmentPoint, P.lineSpacingFactor = (Qe = Y((de = (Me = t.lineSpacingFactor) != null ? Me : t.lineSpacing) != null ? de : t.linespace_factor)) != null ? Qe : P.lineSpacingFactor, P.lineSpacingStyle = (be = Y((se = t.lineSpacingStyle) != null ? se : t.linespace_style)) != null ? be : P.lineSpacingStyle), P.xScale = (ct = Y((Ee = (We = t.xScale) != null ? We : t.widthFactor) != null ? Ee : ne?.xScale)) != null ? ct : P.xScale, P.generationFlag = (Ft = Y((Yt = (Ne = t.generationFlag) != null ? Ne : t.textGenerationFlag) != null ? Yt : ne?.generationFlag)) != null ? Ft : P.generationFlag, P.halign = (Gt = Y((Vt = (Ht = t.halign) != null ? Ht : t.horizontalAlignment) != null ? Vt : ne?.halign)) != null ? Gt : P.halign, P.valign = (Ns = Y((ks = (Nn = t.valign) != null ? Nn : t.verticalAlignment) != null ? ks : ne?.valign)) != null ? Ns : P.valign, P.extrusionDirection = (As = Fe((Es = (Ps = t.extrusionDirection) != null ? Ps : t.extrusion) != null ? Es : ne?.extrusionDirection)) != null ? As : P.extrusionDirection, P.rotation = (Fs = Y((Is = (Ts = t.rotation) != null ? Ts : t.angle) != null ? Is : ne?.rotation)) != null ? Fs : P.rotation, Ae === "MTEXT" && P.rotation === void 0) {
    const Te = Fe((Ds = (Ls = t.direction) != null ? Ls : t.directionVector) != null ? Ds : t.x_axis_dir);
    Te && Math.hypot(Te.x, Te.y) > 1e-12 && (P.rotation = Math.atan2(Te.y, Te.x));
  }
  P.text = (Us = Q((Ws = ($s = (Os = (Bs = (Rs = (_s = ne?.text) != null ? _s : t.text) != null ? Rs : t.value) != null ? Bs : t.string) != null ? Os : t.contents) != null ? $s : t.defaultValue) != null ? Ws : t.default_value)) != null ? Us : P.text, P.rawText = (Xs = Q(t.rawText)) != null ? Xs : P.rawText, P.value = (qs = Q((js = (Gs = (Vs = (Hs = (Ys = (zs = t.value) != null ? zs : ne?.text) != null ? Ys : t.text) != null ? Hs : t.string) != null ? Vs : t.contents) != null ? Gs : t.defaultValue) != null ? js : t.default_value)) != null ? qs : P.value, P.name = (Ks = Q((Zs = t.name) != null ? Zs : t.blockName)) != null ? Ks : P.name, P.blockName = (Js = Q((Qs = t.blockName) != null ? Qs : t.name)) != null ? Js : P.blockName, P.effectiveBlockName = (io = Q((no = (to = (eo = t.effectiveBlockName) != null ? eo : t.effectiveName) != null ? to : t.dynamicBlockName) != null ? no : t.originalBlockName)) != null ? io : P.effectiveBlockName, P.extensionDictionaryHandle = (ao = Xn((oo = (so = (ro = t.extensionDictionaryHandle) != null ? ro : t.ownerDictionaryHardId) != null ? so : t.ownerdictionaryHardId) != null ? oo : t.xdicobjhandle)) != null ? ao : P.extensionDictionaryHandle, P.ownerBlockRecordHandle = (uo = Xn((co = (lo = t.ownerBlockRecordHandle) != null ? lo : t.ownerBlockRecordSoftId) != null ? co : t.ownerHandle)) != null ? uo : P.ownerBlockRecordHandle, P.attributeTag = (po = Q((mo = (fo = (ho = t.attributeTag) != null ? ho : t.tag) != null ? fo : t.tagString) != null ? mo : t.attrTag)) != null ? po : P.attributeTag, P.attributePrompt = (yo = Q((bo = (go = t.attributePrompt) != null ? go : t.prompt) != null ? bo : t.promptString)) != null ? yo : P.attributePrompt, P.attributeFlags = (vo = Y((wo = (xo = t.attributeFlags) != null ? xo : t.flags) != null ? wo : t.flag)) != null ? vo : P.attributeFlags, (Ae === "INSERT" || Ae === "MINSERT") && (P.insertRowCount = (ko = Nt((So = (Mo = (Co = t.insertRowCount) != null ? Co : t.rowCount) != null ? Mo : t.numRows) != null ? So : t.num_rows)) != null ? ko : P.insertRowCount, P.insertColumnCount = (To = Nt((Ao = (Eo = (Po = (No = t.insertColumnCount) != null ? No : t.columnCount) != null ? Po : t.numColumns) != null ? Eo : t.numCols) != null ? Ao : t.num_cols)) != null ? To : P.insertColumnCount, P.insertRowSpacing = (Lo = Y((Fo = (Io = t.insertRowSpacing) != null ? Io : t.rowSpacing) != null ? Fo : t.row_spacing)) != null ? Lo : P.insertRowSpacing, P.insertColumnSpacing = (Ro = Y((_o = (Do = t.insertColumnSpacing) != null ? Do : t.columnSpacing) != null ? _o : t.col_spacing)) != null ? Ro : P.insertColumnSpacing);
  const Zo = Vc((Oo = (Bo = t.xdata) != null ? Bo : t.extendedData) != null ? Oo : t.xData);
  if (Zo.length > 0 && (P.xdata = Zo), Ae === "INSERT" || Ae === "MINSERT") {
    const Te = Fe(t.scale);
    if (Te)
      P.scale = Te;
    else {
      const ii = Y(($o = t.scaleX) != null ? $o : t.xScale), tr = (Uo = Y((Wo = t.scaleY) != null ? Wo : t.yScale)) != null ? Uo : ii, ta = Y((Xo = t.scaleZ) != null ? Xo : t.zScale);
      ii !== void 0 && tr !== void 0 && (P.scale = ta === void 0 ? { x: ii, y: tr } : { x: ii, y: tr, z: ta });
    }
  }
  const Ko = vr((zo = t.vertices) != null ? zo : t.points);
  Ko.length > 0 && (P.vertices = Ko);
  const Qo = vr((Yo = t.controlPoints) != null ? Yo : t.control_points);
  Qo.length > 0 && (P.controlPoints = Qo);
  const Jo = vr((Ho = t.fitPoints) != null ? Ho : t.fit_points);
  Jo.length > 0 && (P.fitPoints = Jo);
  const ea = (Go = (Vo = t.attribs) != null ? Vo : t.attributes) != null ? Go : t.attributeEntities;
  if (Array.isArray(ea) && (P.attribs = ea.filter((Te) => !!Te && typeof Te == "object").map((Te) => Zi(Te, void 0, n))), (Ae === "TABLE" || Ae === "ACAD_TABLE" || Ae === "ACDBTABLE") && (P.table = Hm(t)), Ae === "HATCH" && Array.isArray(t.boundaryPaths)) {
    const Te = Ym(t);
    P.loops = Te.loops, P.hatch = Te.hatch, P.hatch.status !== "ready" && (P.hatch.source = Tt({ boundaryPaths: t.boundaryPaths, definitionLines: t.definitionLines, patternName: t.patternName, solidFill: t.solidFill, hatchStyle: t.hatchStyle, extrusionDirection: t.extrusionDirection }));
  }
  return P;
}
function Hm(t) {
  var e, n, i, r, o, s, a, l, c, u, h, d, f, m, p, g, y, b, x, w, v, C, M, E, T, L, N, S, I, _, A;
  const z = je((e = t.ldata) != null ? e : t.linkedData), R = je((n = t.tdata) != null ? n : t.linkedTableData), X = (l = Nt((a = (s = (o = (r = (i = t.rowCount) != null ? i : t.rowsCount) != null ? r : t.numRows) != null ? o : t.num_rows) != null ? s : R?.numRows) != null ? a : R?.num_rows)) != null ? l : 0, $ = (g = Nt((p = (m = (f = (d = (h = (u = (c = t.columnCount) != null ? c : t.columnsCount) != null ? u : t.numColumns) != null ? h : t.numCols) != null ? d : t.num_cols) != null ? f : R?.numColumns) != null ? m : R?.numCols) != null ? p : R?.num_cols)) != null ? g : 0, O = Yc((w = (x = (b = (y = t.cells) != null ? y : t.tableCells) != null ? b : t.cellValues) != null ? x : R?.rows) != null ? w : t.data), G = $ || jm(O), Z = X || (G > 0 ? Math.ceil(O.length / G) : 0), te = O.map(({ cell: re, index: le }) => qm(re, le, G));
  return {
    name: Q((M = (C = (v = t.tableName) != null ? v : t.name) != null ? C : z?.name) != null ? M : z?.description),
    rowCount: Z,
    columnCount: G,
    cells: te,
    rowHeights: tl((T = (E = t.rowHeights) != null ? E : t.rowHeightArr) != null ? T : t.row_heights),
    columnWidths: tl((N = (L = t.columnWidths) != null ? L : t.columnWidthArr) != null ? N : t.col_widths),
    dataLinkHandle: Xn((I = (S = t.dataLinkHandle) != null ? S : t.dataLink) != null ? I : t.data_link),
    titleSuppressed: Wi((_ = t.titleSuppressed) != null ? _ : t.title_suppressed),
    headerSuppressed: Wi((A = t.headerSuppressed) != null ? A : t.header_suppressed)
  };
}
function Fe(t) {
  var e, n, i, r, o, s;
  if (!t || typeof t != "object") return;
  const a = t, l = Number((n = (e = a.x) != null ? e : a.X) != null ? n : a[0]), c = Number((r = (i = a.y) != null ? i : a.Y) != null ? r : a[1]), u = (s = (o = a.z) != null ? o : a.Z) != null ? s : a[2], h = u === void 0 ? void 0 : Number(u);
  if (!(!Number.isFinite(l) || !Number.isFinite(c)))
    return Number.isFinite(h) ? { x: l, y: c, z: h } : { x: l, y: c };
}
function vr(t) {
  var e, n;
  if (!Array.isArray(t)) return [];
  const i = [];
  for (const r of t) {
    const o = Fe(r);
    if (!o) continue;
    const s = r, a = o, l = Y(s.bulge);
    l !== void 0 && (a.bulge = l);
    const c = Y((e = s.startWidth) != null ? e : s.start_width);
    c !== void 0 && (a.startWidth = c);
    const u = Y((n = s.endWidth) != null ? n : s.end_width);
    u !== void 0 && (a.endWidth = u), i.push(a);
  }
  return i;
}
function En(t) {
  var e, n, i, r;
  const o = {};
  for (const s of t.entities) {
    const a = String((e = s.type) != null ? e : "UNKNOWN").toUpperCase();
    o[a] = ((n = o[a]) != null ? n : 0) + 1;
  }
  return {
    format: t.format,
    sourceName: t.sourceName,
    entityCount: t.entities.length,
    layerCount: Object.keys(t.layers).length,
    blockCount: Object.keys(t.blocks).length,
    pageCount: (r = (i = t.pages) == null ? void 0 : i.length) != null ? r : 0,
    byType: o,
    warnings: [...t.warnings]
  };
}
function Xc(t) {
  var e, n, i;
  if (t.isClosed === !0) return !0;
  const r = String((e = t.type) != null ? e : "").toUpperCase(), o = Number((n = t.flag) != null ? n : 0), s = r === "LWPOLYLINE", a = /^(POLYLINE|POLYLINE_2D|POLYLINE2D|POLYLINE_3D|POLYLINE3D)$/.test(r);
  if (s && (o & 512) === 512 || a && (o & 1) === 1) return !0;
  if (!s && !a) return !1;
  const l = (i = t.vertices) != null ? i : t.points;
  if (!Array.isArray(l) || l.length < 3) return !1;
  const c = l[0], u = l[l.length - 1];
  if (!c || !u) return !1;
  const h = l.reduce((d, f) => Math.max(d, Math.abs(f.x), Math.abs(f.y)), 1);
  return Math.hypot(c.x - u.x, c.y - u.y) <= Math.max(1e-9, h * 1e-12);
}
function zc(t) {
  var e;
  let n = Cr(t.constantWidth);
  for (const i of (e = t.vertices) != null ? e : [])
    n = Math.max(n, Cr(i.startWidth), Cr(i.endWidth));
  return n;
}
function Vr(t, e) {
  e.name && (t[e.name] = e, t[e.name.toLowerCase()] = e);
}
function Vm(t, e) {
  e.name && (t[e.name] = e, t[e.name.toLowerCase()] = e);
}
function Gm(t) {
  return t != null && t.length ? t.flatMap((e) => e.entities.map((n) => ({ ...n, pageIndex: e.index }))) : [];
}
function Y(t) {
  const e = Number(t);
  return Number.isFinite(e) ? e : void 0;
}
function Q(t) {
  if (typeof t != "string" && typeof t != "number") return;
  const e = String(t);
  return e.length > 0 ? e : void 0;
}
function je(t) {
  return t && typeof t == "object" && !Array.isArray(t) ? t : void 0;
}
function Nt(t) {
  const e = Y(t);
  if (!(e === void 0 || e <= 0))
    return Math.max(1, Math.trunc(e));
}
function Wi(t) {
  if (typeof t == "boolean") return t;
  if (t === 0 || t === "0") return !1;
  if (t === 1 || t === "1") return !0;
}
function tl(t) {
  if (!Array.isArray(t)) return;
  const e = t.map(Y).filter((n) => n !== void 0);
  return e.length > 0 ? e : void 0;
}
function Xn(t) {
  var e, n, i, r, o, s;
  if (Array.isArray(t))
    return Q((n = (e = t[3]) != null ? e : t[2]) != null ? n : t[t.length - 1]);
  if (t && typeof t == "object") {
    const a = t;
    return Q((s = (o = (r = (i = a.absolute_ref) != null ? i : a.absoluteRef) != null ? r : a.handle) != null ? o : a.id) != null ? s : a.value);
  }
  return Q(t);
}
function Yc(t) {
  var e, n, i;
  if (!Array.isArray(t)) {
    const s = je(t), a = (n = (e = s?.rows) != null ? e : s?.values) != null ? n : s?.cells;
    return Array.isArray(a) ? Yc(a) : [];
  }
  const r = [];
  let o = 0;
  for (const s of t) {
    if (Array.isArray(s)) {
      for (const c of s) r.push({ cell: c, index: o++ });
      continue;
    }
    const a = je(s), l = (i = a?.cells) != null ? i : a?.values;
    if (Array.isArray(l) && !("text" in (a ?? {})) && !("value" in (a ?? {}))) {
      for (const c of l) r.push({ cell: c, index: o++ });
      continue;
    }
    r.push({ cell: s, index: o++ });
  }
  return r;
}
function jm(t) {
  var e, n, i;
  let r = -1;
  for (const { cell: o } of t) {
    const s = je(o), a = Y((i = (n = (e = s?.column) != null ? e : s?.columnIndex) != null ? n : s?.col) != null ? i : s?.column_index);
    a !== void 0 && (r = Math.max(r, Math.trunc(a)));
  }
  return r >= 0 ? r + 1 : 0;
}
function qm(t, e, n) {
  var i, r, o, s, a, l, c, u, h, d, f, m, p, g, y, b, x, w, v, C, M, E, T, L, N, S, I, _, A, z, R, X, $, O, G, Z, te, re, le;
  const k = je(t), we = k ? Zm(k) : Tt(t), Re = Q(k ? (a = (s = (o = (r = (i = k.text) != null ? i : k.textValue) != null ? r : k.text_value) != null ? o : k.valueString) != null ? s : k.value_string) != null ? a : k.displayValue : t), it = Re ?? Hc(we), rt = Math.max(0, Math.trunc((u = Y((c = (l = k?.row) != null ? l : k?.rowIndex) != null ? c : k?.row_index)) != null ? u : n > 0 ? Math.floor(e / n) : e)), st = Math.max(0, Math.trunc((m = Y((f = (d = (h = k?.column) != null ? h : k?.columnIndex) != null ? d : k?.col) != null ? f : k?.column_index)) != null ? m : n > 0 ? e % n : 0)), ve = Q((p = k?.attrText) != null ? p : k?.attributeText), ge = ve ? { value: ve } : Km((g = k?.blockAttributes) != null ? g : k?.attributes);
  return {
    row: rt,
    column: st,
    text: it,
    ...we !== void 0 ? { value: we } : {},
    ...Q((y = k?.dataType) != null ? y : k?.typeName) || Y((b = k?.cellType) != null ? b : k?.type) !== void 0 ? { dataType: (v = Q((x = k?.dataType) != null ? x : k?.typeName)) != null ? v : Y((w = k?.cellType) != null ? w : k?.type) } : {},
    ...Q((C = k?.formula) != null ? C : k?.expression) ? { formula: Q((M = k?.formula) != null ? M : k?.expression) } : {},
    ...Nt((T = (E = k?.rowSpan) != null ? E : k?.mergedHeight) != null ? T : k?.merged_height_flag) ? { rowSpan: Nt((N = (L = k?.rowSpan) != null ? L : k?.mergedHeight) != null ? N : k?.merged_height_flag) } : {},
    ...Nt((I = (S = k?.columnSpan) != null ? S : k?.mergedWidth) != null ? I : k?.merged_width_flag) ? { columnSpan: Nt((A = (_ = k?.columnSpan) != null ? _ : k?.mergedWidth) != null ? A : k?.merged_width_flag) } : {},
    ...Wi((R = (z = k?.isMerged) != null ? z : k?.mergedValue) != null ? R : k?.is_merged_value) !== void 0 ? { isMerged: Wi(($ = (X = k?.isMerged) != null ? X : k?.mergedValue) != null ? $ : k?.is_merged_value) } : {},
    ...Y((O = k?.textHeight) != null ? O : k?.text_height) !== void 0 ? { textHeight: Y((G = k?.textHeight) != null ? G : k?.text_height) } : {},
    ...Xn((te = (Z = k?.blockTableRecordId) != null ? Z : k?.blockRecordHandle) != null ? te : k?.block_handle) ? { blockTableRecordId: Xn((le = (re = k?.blockTableRecordId) != null ? re : k?.blockRecordHandle) != null ? le : k?.block_handle) } : {},
    ...ge && Object.keys(ge).length > 0 ? { blockAttributes: ge } : {}
  };
}
function Zm(t) {
  const e = je(t.value), n = [
    e?.valueString,
    e?.value_string,
    e?.dataString,
    e?.data_string,
    e?.dataLong,
    e?.data_long,
    e?.dataDouble,
    e?.data_double,
    e?.dataDate,
    e?.data_date,
    e?.dataPoint,
    e?.data_point,
    e?.data3dPoint,
    e?.data_3dpoint,
    t.rawValue,
    t.value
  ];
  for (const i of n) {
    const r = Tt(i);
    if (r !== void 0 && r !== "") return r;
  }
}
function Hc(t) {
  if (t == null) return "";
  if (typeof t == "string" || typeof t == "number" || typeof t == "boolean") return String(t);
  if (!Array.isArray(t) && typeof t == "object" && "x" in t && "y" in t) {
    const e = t;
    return [e.x, e.y, e.z].filter((n) => n !== void 0).join(", ");
  }
  try {
    return JSON.stringify(t);
  } catch {
    return String(t);
  }
}
function Km(t) {
  var e;
  const n = je(t);
  if (!n) return;
  const i = {};
  for (const [r, o] of Object.entries(n)) {
    const s = (e = Q(o)) != null ? e : Hc(Tt(o));
    s && (i[r] = s);
  }
  return Object.keys(i).length > 0 ? i : void 0;
}
function Vc(t) {
  var e, n, i, r, o, s;
  if (!t) return [];
  if (Array.isArray(t)) {
    if (t.some((f) => {
      var m, p;
      return ((m = je(f)) == null ? void 0 : m.appName) !== void 0 || ((p = je(f)) == null ? void 0 : p.applicationName) !== void 0;
    }))
      return t.flatMap((f) => Vc(f));
    const d = t.map(bi).filter((f) => !!f);
    return d.length > 0 ? [{ entries: d }] : [];
  }
  const a = je(t);
  if (!a) return [];
  const l = Q((n = (e = a.appName) != null ? e : a.applicationName) != null ? n : a.app), c = Array.isArray(a.customStrings) ? a.customStrings.map((d) => ({ code: 1e3, value: d })) : void 0, u = (s = (o = (r = (i = a.entries) != null ? i : a.value) != null ? r : a.values) != null ? o : a.data) != null ? s : c;
  if (Array.isArray(u)) {
    const d = u.map(bi).filter((f) => !!f);
    return d.length > 0 ? [{ appName: l, entries: d }] : [];
  }
  if (l) {
    const d = bi(u);
    return d ? [{ appName: l, entries: [d] }] : [];
  }
  const h = [];
  for (const [d, f] of Object.entries(a)) {
    const m = (Array.isArray(f) ? f : [f]).map(bi).filter((p) => !!p);
    m.length > 0 && h.push({ appName: d, entries: m });
  }
  return h;
}
function bi(t) {
  var e, n, i, r, o, s, a;
  const l = je(t);
  if (l) {
    const u = Tt((i = (n = (e = l.value) != null ? e : l.data) != null ? n : l.text) != null ? i : l);
    return u === void 0 ? void 0 : {
      ...Y((r = l.code) != null ? r : l.groupCode) !== void 0 ? { code: Y((o = l.code) != null ? o : l.groupCode) } : {},
      ...Q((s = l.name) != null ? s : l.key) ? { name: Q((a = l.name) != null ? a : l.key) } : {},
      value: u
    };
  }
  const c = Tt(t);
  return c === void 0 ? void 0 : { value: c };
}
function Tt(t, e = 0, n = /* @__PURE__ */ new WeakSet()) {
  if (t === null) return null;
  if (typeof t == "string" || typeof t == "boolean") return t;
  if (typeof t == "number") return Number.isFinite(t) ? t : String(t);
  if (typeof t == "bigint") return t.toString();
  if (t instanceof Date) return t.toISOString();
  if (ArrayBuffer.isView(t)) return Array.from(new Uint8Array(t.buffer, t.byteOffset, Math.min(t.byteLength, 65536)));
  if (e >= 12 || !t || typeof t != "object") return;
  if (n.has(t)) return "[Circular]";
  if (n.add(t), Array.isArray(t)) {
    const r = t.slice(0, 1e5).map((o) => Tt(o, e + 1, n)).filter((o) => o !== void 0);
    return n.delete(t), r;
  }
  const i = {};
  for (const [r, o] of Object.entries(t).slice(0, 1e4)) {
    const s = Tt(o, e + 1, n);
    s !== void 0 && (i[r] = s);
  }
  return n.delete(t), i;
}
function Cr(t) {
  const e = Math.abs(Number(t));
  return Number.isFinite(e) ? e : 0;
}
const Mr = 'ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif', _n = 100;
function fs(t, e = !0, n = 1, i, r = 1) {
  var o;
  const s = Number.isFinite(r) && r > 0 ? r : 1;
  let a = { height: 1, width: s, font: nl(i), bold: !1, italic: !1, underline: !1, overline: !1, strike: !1 };
  const l = [];
  let c = 0, u;
  const h = [{ runs: [], align: "left" }];
  let d = h[0], f = "";
  const m = () => {
    f && d.runs.push({ text: f, style: { ...a } }), f = "";
  }, p = () => {
    m(), d = { runs: [], align: d.align }, h.push(d);
  };
  for (let g = 0; g < t.length; ) {
    const y = t[g];
    if (y === "\r" || y === `
`) {
      y === "\r" && t[g + 1] === `
` && g++, p(), g++;
      continue;
    }
    if (y === "%" && t[g + 1] === "%") {
      const x = (o = t[g + 2]) == null ? void 0 : o.toLowerCase(), w = x === "d" ? "°" : x === "p" ? "±" : x === "c" ? "∅" : x === "%" ? "%" : void 0;
      if (w !== void 0) {
        f += w, g += 3;
        continue;
      }
      if (x === "u" || x === "o") {
        m(), a = { ...a, [x === "u" ? "underline" : "overline"]: !a[x === "u" ? "underline" : "overline"] }, g += 3;
        continue;
      }
      const v = t.slice(g + 2, g + 5);
      if (/^\d{3}$/.test(v)) {
        f += String.fromCharCode(Number(v)), g += 5;
        continue;
      }
    }
    if (e && (y === "{" || y === "}")) {
      m(), y === "{" ? l.length < 8 && c === 0 ? l.push({ ...a }) : (c === 0 && (u = { ...a }), c++) : c > 0 ? --c === 0 && u && (a = u) : l.length && (a = l.pop()), g++;
      continue;
    }
    if (y !== "\\" || g + 1 >= t.length) {
      f += y, g++;
      continue;
    }
    const b = t[g + 1];
    if (b === "\\") {
      f += "\\", g += 2;
      continue;
    }
    if ((b === "U" || b === "u") && t[g + 2] === "+" && /^[0-9a-f]{4}$/i.test(t.slice(g + 3, g + 7))) {
      f += String.fromCharCode(parseInt(t.slice(g + 3, g + 7), 16)), g += 7;
      continue;
    }
    if (!e) {
      f += y, g++;
      continue;
    }
    if (b === "{" || b === "}") {
      f += b, g += 2;
      continue;
    }
    if (b === "~" || b === " ") {
      f += b === "~" ? " " : " ", g += 2;
      continue;
    }
    if (b === "P" || b === "X") {
      p(), g += 2;
      continue;
    }
    if ("LlOoKk".includes(b)) {
      m();
      const x = b.toLowerCase() === "l" ? "underline" : b.toLowerCase() === "o" ? "overline" : "strike";
      a = { ...a, [x]: b === b.toUpperCase() }, g += 2;
      continue;
    }
    if ("AaCcFfHhQqTtWwSsp".includes(b)) {
      const x = Qm(t, g + 2), w = x >= 0 ? t.slice(g + 2, x) : "";
      if (x >= 0) {
        if ("AaCcHhQqTtWw".includes(b) && !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?x?$/i.test(w)) {
          f += t.slice(g, x + 1), g = x + 1;
          continue;
        }
        if (m(), b === "S" || b === "s") f += w.replace(/[\^#]/g, "/");
        else if (b === "H" || b === "h") {
          const v = /x$/i.test(w), C = Number(v ? w.slice(0, -1) : w), M = v ? a.height * C : C / Math.max(1e-9, Math.abs(n));
          Number.isFinite(M) && M > 0 && M <= 1e3 && (a = { ...a, height: M });
        } else if (b === "W" || b === "w") {
          const v = /x$/i.test(w), C = Number(v ? w.slice(0, -1) : w) * (v ? s : 1);
          Number.isFinite(C) && C > 0 && C <= 1e3 && (a = { ...a, width: C });
        } else if (b === "F" || b === "f") {
          const [v, ...C] = w.split("|");
          a = { ...a, font: nl(v), bold: C.includes("b1"), italic: C.includes("i1") };
        } else if (b === "p") {
          const v = w.match(/q([lcr])/);
          v && (d.align = v[1] === "c" ? "center" : v[1] === "r" ? "right" : "left");
        }
        g = x + 1;
        continue;
      }
    }
    f += y, g++;
  }
  return m(), { text: h.map((g) => g.runs.map((y) => y.text).join("")).join(`
`), paragraphs: h };
}
function nl(t) {
  if (!t || /\.shx$/i.test(t)) return Mr;
  const e = t.replace(/["\\\r\n\u0000-\u001f]/g, "").trim();
  return e ? `"${e}", ${Mr}` : Mr;
}
function Qm(t, e) {
  for (let n = e; n < t.length; n++) {
    if (t[n] === ";") return n;
    if (`\\\r
{}`.includes(t[n])) return -1;
  }
  return -1;
}
function Gc(t, e, n) {
  var i, r, o, s, a, l, c, u;
  const h = String(e.type).toUpperCase() === "MTEXT", d = Math.abs(Number((r = (i = e.textHeight) != null ? i : e.height) != null ? r : 1)) || 1, f = n ?? fs(String((a = (s = (o = e.rawText) != null ? o : e.text) != null ? s : e.value) != null ? a : ""), h, d, e.fontFamily, h ? e.textStyleWidthFactor : 1), m = qc(e), p = Number(e.width), g = h && Number.isFinite(p) && p > 0 ? p / d / m : 1 / 0, y = Number((l = e.lineSpacingFactor) != null ? l : 1), b = h ? 5 / 3 * (Number.isFinite(y) && y >= 0.25 && y <= 4 ? y : 1) : 1.22, x = Number(e.lineSpacingStyle) === 2, w = [], v = /* @__PURE__ */ new Map(), C = (_, A) => {
    const z = jc(A), R = `${z}\0${_}`;
    let X = v.get(R);
    return X === void 0 && (t.font = z, X = t.measureText(_).width / _n, v.set(R, X)), X * A.width;
  };
  for (const _ of f.paragraphs) {
    let A = { fragments: [], width: 0, height: 1, y: 0 }, z = !1;
    const R = () => {
      for (; A.fragments.length && /^[ \t]+$/.test(A.fragments[A.fragments.length - 1].text); )
        A.width -= A.fragments.pop().width;
      if (Number.isFinite(g)) {
        const $ = _.align === "center" ? (g - A.width) / 2 : _.align === "right" ? g - A.width : 0;
        for (const O of A.fragments) O.x += $;
      }
      w.push(A), A = { fragments: [], width: 0, height: 1, y: 0 }, z = !0;
    }, X = ($, O, G) => {
      A.fragments.push({ text: $, x: A.width, width: G, style: O }), A.width += G, A.height = Math.max(A.height, O.height);
    };
    for (const $ of _.runs) {
      const O = h ? (c = $.text.match(/[ \t]+|[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]|[^ \t\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]+/gu)) != null ? c : [] : [$.text];
      for (const G of O) {
        const Z = C(G, $.style);
        if (A.width > 0 && A.width + Z > g + 1e-8 && R(), !(z && !A.fragments.length && /^[ \t]+$/.test(G))) {
          if (Z <= g || !Number.isFinite(g) || G.includes(" ")) {
            X(G, $.style, Z);
            continue;
          }
          for (const te of G) {
            const re = C(te, $.style);
            A.width > 0 && A.width + re > g + 1e-8 && R(), X(te, $.style, re);
          }
        }
      }
    }
    R();
  }
  let M = 0;
  for (let _ = 0; _ < w.length; _++)
    w[_].y = M, _ + 1 < w.length && (M += x ? b : Math.max(b, w[_].height * b));
  const E = w.length ? M + w[w.length - 1].height : 0, T = Number.isFinite(g) ? g : w.reduce((_, A) => Math.max(_, A.width), 0), L = Math.trunc(Number((u = e.attachmentPoint) != null ? u : 1)), N = L >= 1 && L <= 9 ? L : 1, S = h ? -((N - 1) % 3) * T / 2 : 0, I = h ? -Math.floor((N - 1) / 3) * E / 2 : 0;
  return { lines: w, width: T, height: E, offsetX: S, offsetY: I, multiline: h };
}
function jc(t) {
  return `${t.italic ? "italic " : ""}${t.bold ? "bold " : ""}${_n * t.height}px ${t.font}`;
}
function qc(t) {
  var e;
  const n = Math.abs(Number((e = t.xScale) != null ? e : 1));
  return Number.isFinite(n) && n > 1e-9 ? n : 1;
}
function Jm(t, e, n) {
  var i, r, o, s, a, l;
  let c = 1 / 0, u = 1 / 0, h = -1 / 0, d = -1 / 0, f = 0;
  const m = Number((i = t.halign) != null ? i : 0), p = Number((r = t.valign) != null ? r : 0);
  for (const E of e.lines) {
    const T = e.multiline ? 0 : m === 1 || m === 4 ? -E.width / 2 : m === 2 ? -E.width : 0;
    for (const L of E.fragments) {
      const N = L.style.height, S = e.multiline || p === 3 ? 0 : p === 2 ? -N / 2 : -N;
      c = Math.min(c, e.offsetX + T + L.x), h = Math.max(h, e.offsetX + T + L.x + L.width), u = Math.min(u, e.offsetY + E.y + S), d = Math.max(d, e.offsetY + E.y + S + N), f = Math.max(f, N * 0.3);
    }
  }
  if (!Number.isFinite(c)) return { minX: n.x, minY: n.y, maxX: n.x, maxY: n.y };
  const g = Math.abs(Number((s = (o = t.textHeight) != null ? o : t.height) != null ? s : 1)) || 1, y = Number((a = t.generationFlag) != null ? a : 0), b = g * qc(t) * (y & 2 ? -1 : 1), x = -g * (y & 4 ? -1 : 1), w = Number((l = t.rotation) != null ? l : 0), v = Math.cos(w), C = Math.sin(w), M = { minX: 1 / 0, minY: 1 / 0, maxX: -1 / 0, maxY: -1 / 0 };
  for (const E of [c - f, h + f]) for (const T of [u - f, d + f]) {
    const L = n.x + E * b * v - T * x * C, N = n.y + E * b * C + T * x * v;
    M.minX = Math.min(M.minX, L), M.maxX = Math.max(M.maxX, L), M.minY = Math.min(M.minY, N), M.maxY = Math.max(M.maxY, N);
  }
  return M;
}
function Zc(t, e, n, i) {
  var r, o;
  const s = i ?? Gc(t, e), a = Number((r = e.halign) != null ? r : 0), l = Number((o = e.valign) != null ? o : 0);
  t.textAlign = "left", t.textBaseline = s.multiline ? "top" : l === 1 ? "bottom" : l === 2 ? "middle" : l === 3 ? "top" : "alphabetic";
  for (const c of s.lines) {
    const u = s.multiline ? 0 : a === 1 || a === 4 ? -c.width / 2 : a === 2 ? -c.width : 0;
    for (const h of c.fragments) {
      const d = (s.offsetX + u + h.x) * n, f = (s.offsetY + c.y) * n;
      if (t.save(), t.translate(d, f), t.scale(n / _n * h.style.width, n / _n), t.font = jc(h.style), t.fillText(h.text, 0, 0), h.style.underline || h.style.overline || h.style.strike) {
        t.strokeStyle = t.fillStyle, t.lineWidth = 5;
        const m = s.multiline || l === 3 ? 0 : l === 2 ? -50 : -100;
        for (const p of [h.style.underline ? m + 110 : void 0, h.style.overline ? m : void 0, h.style.strike ? m + 55 : void 0])
          p !== void 0 && (t.beginPath(), t.moveTo(0, p * h.style.height), t.lineTo(h.width / h.style.width * _n, p * h.style.height), t.stroke());
      }
      t.restore();
    }
  }
  return s;
}
function dt() {
  return { minX: 1 / 0, minY: 1 / 0, maxX: -1 / 0, maxY: -1 / 0 };
}
function nt(t) {
  return Number.isFinite(t.minX) && Number.isFinite(t.minY) && Number.isFinite(t.maxX) && Number.isFinite(t.maxY) && t.maxX >= t.minX && t.maxY >= t.minY;
}
function Se(t, e) {
  H(e) && (t.minX = Math.min(t.minX, e.x), t.minY = Math.min(t.minY, e.y), t.maxX = Math.max(t.maxX, e.x), t.maxY = Math.max(t.maxY, e.y));
}
function ep(t, e, n) {
  if (!H(e) || !Number.isFinite(n)) return;
  const i = Math.abs(n);
  Se(t, { x: e.x - i, y: e.y - i }), Se(t, { x: e.x + i, y: e.y + i });
}
function Kc(t, e) {
  nt(e) && (Se(t, { x: e.minX, y: e.minY }), Se(t, { x: e.maxX, y: e.maxY }));
}
function Qc(t, e = 0.02, n = 1e-6) {
  if (!nt(t)) return { minX: -10, minY: -10, maxX: 10, maxY: 10 };
  const i = Math.max((t.maxX - t.minX) * e, n), r = Math.max((t.maxY - t.minY) * e, n);
  return { minX: t.minX - i, minY: t.minY - r, maxX: t.maxX + i, maxY: t.maxY + r };
}
function H(t) {
  return !!t && typeof t == "object" && Number.isFinite(t.x) && Number.isFinite(t.y);
}
function ue(t) {
  return { x: t.x, y: t.y };
}
function Wt(t) {
  return t * Math.PI / 180;
}
function zn(t, e, n, i, r = !0, o = 64) {
  if (!H(t) || !Number.isFinite(e)) return [];
  let s = n, a = i;
  if (!Number.isFinite(s) || !Number.isFinite(a)) return [];
  (Math.abs(s) > Math.PI * 2 + 1e-6 || Math.abs(a) > Math.PI * 2 + 1e-6) && (s = Wt(s), a = Wt(a)), r && a < s && (a += Math.PI * 2), !r && s < a && (s += Math.PI * 2);
  const l = a - s, c = Math.max(8, Math.min(256, Math.ceil(Math.abs(l) / (Math.PI * 2) * o))), u = [];
  for (let h = 0; h <= c; h++) {
    const d = s + l * (h / c);
    u.push({ x: t.x + Math.cos(d) * e, y: t.y + Math.sin(d) * e });
  }
  return u;
}
function ms(t, e, n = 1, i = 0, r = Math.PI * 2, o = 96) {
  if (!H(t) || !H(e)) return [];
  const s = Math.hypot(e.x, e.y);
  if (!Number.isFinite(s) || s <= 0) return [];
  const a = s * (Number.isFinite(n) && n > 0 ? n : 1), l = Math.atan2(e.y, e.x);
  let c = Number.isFinite(i) ? i : 0, u = Number.isFinite(r) ? r : Math.PI * 2;
  (Math.abs(c) > Math.PI * 2 + 1e-6 || Math.abs(u) > Math.PI * 2 + 1e-6) && (c = Wt(c), u = Wt(u)), u < c && (u += Math.PI * 2);
  const h = Math.max(12, Math.min(256, Math.ceil(Math.abs(u - c) / (Math.PI * 2) * o))), d = [], f = Math.cos(l), m = Math.sin(l);
  for (let p = 0; p <= h; p++) {
    const g = c + (u - c) * (p / h), y = Math.cos(g) * s, b = Math.sin(g) * a;
    d.push({ x: t.x + y * f - b * m, y: t.y + y * m + b * f });
  }
  return d;
}
function Jc(t, e, n = 0, i = 16) {
  if (!Number.isFinite(n) || Math.abs(n) < 1e-12) return [ue(t), ue(e)];
  const r = Math.hypot(e.x - t.x, e.y - t.y);
  if (r <= 1e-12) return [ue(t), ue(e)];
  const o = 4 * Math.atan(n), s = Math.abs(r / (2 * Math.sin(o / 2))), a = { x: (t.x + e.x) / 2, y: (t.y + e.y) / 2 }, l = (e.x - t.x) / r, c = (e.y - t.y) / r, u = n >= 0 ? 1 : -1, h = Math.sqrt(Math.max(s * s - (r / 2) ** 2, 0)), d = { x: a.x - u * c * h, y: a.y + u * l * h }, f = Math.atan2(t.y - d.y, t.x - d.x), m = Math.atan2(e.y - d.y, e.x - d.x);
  return zn(d, s, f, m, n >= 0, i);
}
function en(t, e, n) {
  return Math.min(n, Math.max(e, t));
}
const il = 128 * 1024 * 1024, Sr = 2e6, rl = 5e5, kr = 1048576, tp = 256, np = 2e4, Nr = 1e5;
function ip(t) {
  var e;
  const n = [], i = op(sp(t, n), n), r = [], o = [], s = /* @__PURE__ */ new Map(), a = [], l = [], c = [], u = [], h = [], d = [];
  let f, m, p = "";
  const g = /* @__PURE__ */ new Map();
  for (const y of i) {
    if (y.section === "TABLES" && y.type === "LAYER") {
      const C = ap(y);
      C && o.push(C);
      continue;
    }
    const b = Gr(y.section, y.blockName), x = kp(y, b, g), w = (e = ke(y.pairs, 5)) != null ? e : ke(y.pairs, 105), v = pp(y.pairs, n, `${y.type}${w ? ` ${w}` : ""}`);
    if (w && v.length > 0 && s.set(Le(w), v), x && v.length > 0 && a.push({ handle: w, locator: x, groups: v }), y.section === "ENTITIES" || y.section === "BLOCKS") {
      if (y.type === "INSERT" || y.type === "MINSERT")
        f = w, m = x, p = b;
      else if (y.type === "ATTRIB") {
        const C = b === p && f ? f : Mp(y.pairs), M = b === p ? m : void 0;
        r.push({ ownerHandle: C, ownerLocator: M, attribute: lp(y, v) });
      } else y.type, f = void 0, m = void 0;
      (y.type === "ACAD_TABLE" || y.type === "TABLE") && l.push({ blockName: y.blockName, locator: x, entity: cp(y, v) });
      continue;
    }
    if (y.section === "OBJECTS")
      switch (y.type) {
        case "DICTIONARY":
        case "ACDBDICTIONARYWDFLT":
          c.push(up(y));
          break;
        case "XRECORD":
          u.push(hp(y, n));
          break;
        case "DATALINK":
          h.push(dp(y));
          break;
        case "DATATABLE":
          d.push(fp(y));
          break;
        case "TABLECONTENT": {
          const C = mp(y);
          C && d.push(C);
          break;
        }
      }
  }
  return gp(c, u), { layers: o, attributes: r, xdataByHandle: s, xdataByLocator: a, tables: l, dictionaries: c, xrecords: u, dataLinks: h, dataTables: d, warnings: n };
}
function rp(t, e) {
  var n, i, r, o, s, a, l, c;
  for (const f of e.layers) {
    const m = Object.prototype.hasOwnProperty.call(t.layers, f.name) ? t.layers[f.name] : void 0;
    Vr(t.layers, { ...m, ...f });
  }
  const u = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map(), d = new Set(Object.values(t.blocks));
  al(t.entities, Gr("ENTITIES"), u, h);
  for (const f of d) al(f.entities, Gr("BLOCKS", f.name), u, h);
  for (const { ownerHandle: f, ownerLocator: m, attribute: p } of e.attributes) {
    const g = (n = f ? u.get(Le(f)) : void 0) != null ? n : m ? h.get(Ti(m)) : void 0;
    if (!g || g.kind !== "insert" && !/^(INSERT|MINSERT)$/i.test(g.type)) {
      t.warnings.push(`DXF ATTRIB ${(r = (i = p.handle) != null ? i : p.attributeTag) != null ? r : "(unknown)"} could not be matched to its INSERT${f ? ` ${f}` : ""}.`);
      continue;
    }
    const y = (o = g.attribs) != null ? o : g.attribs = [];
    y.some((b) => Np(b, p)) || y.push(p);
  }
  for (const [f, m] of e.xdataByHandle) {
    const p = u.get(f);
    p && (p.xdata = m);
  }
  for (const { handle: f, locator: m, groups: p } of e.xdataByLocator) {
    const g = h.get(Ti(m));
    if (g) g.xdata = p;
    else {
      if (f && u.has(Le(f))) continue;
      t.warnings.push(`DXF XDATA on ${f ? `${m.type} ${f}` : `handleless ${m.type} #${m.ordinal + 1}`} could not be matched to a normalized entity.`);
    }
  }
  for (const { blockName: f, locator: m, entity: p } of e.tables) {
    const g = (s = p.handle ? u.get(Le(p.handle)) : void 0) != null ? s : m ? h.get(Ti(m)) : void 0;
    if (g) {
      g.kind = "table", g.table = p.table, g.xdata = (a = p.xdata) != null ? a : g.xdata;
      continue;
    }
    if (f) {
      const y = (l = t.blocks[f]) != null ? l : t.blocks[f.toLocaleLowerCase()];
      y ? y.entities.push(p) : t.warnings.push(`DXF table ${(c = p.handle) != null ? c : "(unknown)"} belongs to missing block ${f}.`);
    } else
      t.entities.push(p);
    iu(p, u);
  }
  e.dictionaries.length > 0 && (t.dictionaries = yi(t.dictionaries, e.dictionaries)), e.xrecords.length > 0 && (t.xrecords = yi(t.xrecords, e.xrecords)), e.dataLinks.length > 0 && (t.dataLinks = yi(t.dataLinks, e.dataLinks)), e.dataTables.length > 0 && (t.dataTables = yi(t.dataTables, e.dataTables)), t.warnings.push(...e.warnings), t.metadata.dxfBusinessData = {
    attributes: e.attributes.length,
    nativeTables: e.tables.length,
    dataTables: e.dataTables.length,
    dataLinks: e.dataLinks.length,
    xrecords: e.xrecords.length
  };
}
function sp(t, e) {
  const n = Math.min(t.length, il);
  t.length > n && e.push(`DXF BOM metadata scan was capped at ${il.toLocaleString()} characters.`);
  const i = [];
  let r = 0, o = !1;
  const s = () => {
    if (r >= n) return;
    const a = r;
    for (; r < n && t.charCodeAt(r) !== 10 && t.charCodeAt(r) !== 13; ) r += 1;
    const l = t.slice(a, r);
    return r < n && t.charCodeAt(r) === 13 && (r += 1), r < n && t.charCodeAt(r) === 10 && (r += 1), l;
  };
  for (; i.length < Sr; ) {
    const a = s(), l = s();
    if (a === void 0 || l === void 0) break;
    const c = Number(a.trim());
    if (!Number.isInteger(c)) continue;
    const u = l.length > kr ? l.slice(0, kr) : l;
    u.length !== l.length && (o = !0), i.push({ code: c, value: u.trimEnd() });
  }
  return i.length >= Sr && r < n && e.push(`DXF BOM metadata scan was capped at ${Sr.toLocaleString()} group-code pairs.`), o && e.push(`One or more DXF metadata values were capped at ${kr.toLocaleString()} characters.`), i;
}
function op(t, e) {
  var n;
  const i = [];
  let r = "", o = [], s = !1;
  const a = () => {
    if (o.length === 0 || r === "") {
      o = [];
      return;
    }
    i.length < rl ? i.push({ section: r, type: o[0].value.trim().toUpperCase(), pairs: o }) : s = !0, o = [];
  };
  for (let c = 0; c < t.length; c += 1) {
    const u = t[c];
    if (u.code === 0 && u.value.trim().toUpperCase() === "SECTION") {
      a();
      const h = t[c + 1];
      r = h?.code === 2 ? h.value.trim().toUpperCase() : "", h?.code === 2 && (c += 1);
      continue;
    }
    if (u.code === 0 && u.value.trim().toUpperCase() === "ENDSEC") {
      a(), r = "";
      continue;
    }
    r && (u.code === 0 && a(), o.push(u));
  }
  a(), s && e.push(`DXF BOM metadata scan was capped at ${rl.toLocaleString()} records.`);
  let l;
  for (const c of i)
    c.section === "BLOCKS" && (c.type === "BLOCK" ? (l = (n = ye(c.pairs, 2)) != null ? n : ye(c.pairs, 3), c.blockName = l) : c.type === "ENDBLK" ? (c.blockName = l, l = void 0) : c.blockName = l);
  return i;
}
function ap(t) {
  const e = ye(t.pairs, 2);
  if (!e) return;
  const n = { name: e }, i = ie(t.pairs, 70);
  i !== void 0 && Number.isInteger(i) && (n.isFrozen = (i & 1) !== 0, n.isLocked = (i & 4) !== 0);
  const r = ie(t.pairs, 62);
  r !== void 0 && Number.isInteger(r) && Math.abs(r) <= 256 && (n.colorIndex = Math.abs(r), n.isVisible = r >= 0);
  const o = ie(t.pairs, 420);
  o !== void 0 && Number.isInteger(o) && o >= 0 && o <= 16777215 && (n.trueColor = o);
  const s = ye(t.pairs, 6);
  s !== void 0 && (n.lineType = s);
  const a = ie(t.pairs, 370);
  return a !== void 0 && (n.lineweight = a), n;
}
function lp(t, e) {
  var n;
  const i = {
    type: "ATTRIB",
    handle: ke(t.pairs, 5),
    layer: (n = ye(t.pairs, 8)) != null ? n : "0",
    text: xe(sl(t.pairs, [3, 1])),
    rawText: sl(t.pairs, [3, 1]),
    tag: xe(ye(t.pairs, 2)),
    prompt: xe(ye(t.pairs, 3)),
    attributeFlags: ie(t.pairs, 70),
    insertionPoint: tu(t.pairs, 10),
    textHeight: ie(t.pairs, 40),
    rotation: Ep(ie(t.pairs, 50)),
    isVisible: ie(t.pairs, 60) !== 1,
    xdata: e
  };
  return Zi(i, "ATTRIB", { includeUnknownProperties: !1 });
}
function cp(t, e) {
  var n, i;
  const r = It(t.pairs, "AcDbTable"), o = Yn(ie(r, 91), 5e3), s = Yn(ie(r, 92), 5e3), a = Math.min(1e6, o * s), l = [];
  for (let h = 0; h < r.length; h += 1) r[h].code === 171 && l.push(h);
  const c = [];
  if (l.length > 0)
    for (let h = 0; h < Math.min(a || l.length, l.length); h += 1) {
      const d = r.slice(l[h], (n = l[h + 1]) != null ? n : r.length), f = Cp(d);
      c.push({
        row: s > 0 ? Math.floor(h / s) : h,
        column: s > 0 ? h % s : 0,
        text: f,
        dataType: ie(d, 171),
        formula: xe(ye(d, 300)),
        isMerged: ie(d, 173) === 1,
        blockTableRecordId: ke(d, 340)
      });
    }
  const u = {
    type: "ACAD_TABLE",
    handle: ke(t.pairs, 5),
    layer: (i = ye(t.pairs, 8)) != null ? i : "0",
    insertionPoint: tu(t.pairs, 10),
    blockName: ye(It(t.pairs, "AcDbBlockReference"), 2),
    rowCount: o,
    columnCount: s,
    rowHeights: ol(r, 141).slice(0, o),
    columnWidths: ol(r, 142).slice(0, s),
    cells: c,
    xdata: e
  };
  return Zi(u, "ACAD_TABLE", { includeUnknownProperties: !1 });
}
function up(t) {
  var e, n;
  const i = [];
  for (let r = 0; r < t.pairs.length; r += 1) {
    if (t.pairs[r].code !== 3) continue;
    const o = t.pairs.slice(r + 1).find((s) => s.code === 350 || s.code === 360 || s.code === 3);
    o && o.code !== 3 && o.value && i.push({ name: (e = xe(t.pairs[r].value)) != null ? e : t.pairs[r].value, handle: o.value });
  }
  return {
    handle: (n = ke(t.pairs, 5)) != null ? n : ke(t.pairs, 105),
    ownerHandle: eu(t.pairs),
    entries: i
  };
}
function hp(t, e) {
  var n, i;
  const r = It(t.pairs, "AcDbXrecord"), o = r.findIndex((a) => a.code === 280), s = r.filter((a, l) => l !== o);
  return s.length > Nr && e.push(`DXF XRECORD ${(n = ke(t.pairs, 5)) != null ? n : "(handleless)"} was capped at ${Nr.toLocaleString()} values.`), {
    handle: (i = ke(t.pairs, 5)) != null ? i : ke(t.pairs, 105),
    ownerHandle: eu(t.pairs),
    cloning: ie(r, 280),
    data: s.slice(0, Nr).map((a) => ({ code: a.code, value: nu(a) }))
  };
}
function dp(t) {
  var e, n, i, r, o;
  const s = It(t.pairs, "AcDbDataLink"), a = ie(s, 170), l = ie(s, 171), c = ie(s, 172), u = (e = ie(s, 173)) != null ? e : 0, h = (n = ie(s, 174)) != null ? n : 0, d = (i = ie(s, 175)) != null ? i : 0, f = (r = ie(s, 176)) != null ? r : 0, m = a && l && c ? Ap(a, l, c, u, h, d, f) : void 0;
  return {
    handle: (o = ke(t.pairs, 5)) != null ? o : ke(t.pairs, 105),
    dataAdapter: xe(ye(s, 1)),
    description: xe(ye(s, 300)),
    tooltip: xe(ye(s, 301)),
    connectionString: xe(ye(s, 302)),
    updateOption: ie(s, 91),
    pathOption: ie(s, 177),
    updateStatus: xe(ye(s, 304)),
    lastUpdated: m
  };
}
function fp(t) {
  var e, n, i;
  const r = It(t.pairs, "AcDbDataTable", "ACDBDATATABLE"), o = Yn(ie(r, 90), 1e5), s = Yn(ie(r, 91), 1e6), a = [], l = [];
  for (let c = 0; c < r.length; c += 1) r[c].code === 92 && l.push(c);
  for (let c = 0; c < Math.min(o || l.length, l.length); c += 1) {
    const u = r.slice(l[c], (e = l[c + 1]) != null ? e : r.length), h = (n = xe(ye(u, 2))) != null ? n : `Column ${c + 1}`, d = u.findIndex((p) => p.code === 2), f = bp(u.slice(d + 1)), m = s > 0 ? f.slice(0, s) : f;
    a.push({ name: h, type: ie(u, 92), values: m });
  }
  return {
    handle: (i = ke(t.pairs, 5)) != null ? i : ke(t.pairs, 105),
    name: xe(ye(r, 1)),
    rowCount: s || Math.max(0, ...a.map((c) => c.values.length)),
    columnCount: o || a.length,
    columns: a
  };
}
function mp(t) {
  var e;
  const n = It(t.pairs, "AcDbLinkedTableData");
  if (n.length === 0) return;
  const i = xe(ye(It(t.pairs, "AcDbLinkedData"), 1)), r = [];
  for (let c = 0; c < n.length; c += 1) {
    if (n[c].code !== 300 || n[c].value.trim().toUpperCase() !== "VALUE") continue;
    const u = vp(n, c + 1, ["CELLCONTENT_END", "FORMATTEDCELLCONTENT_BEGIN"]), h = wp(n.slice(c + 1, u));
    r.push(h ?? ""), c = Math.max(c, u - 1);
  }
  if (r.length === 0) return;
  const o = yp(n), s = Math.max(1, o.length || xp(n, r.length)), a = Math.max(1, Math.ceil(r.length / s)), l = Array.from({ length: s }, (c, u) => {
    var h;
    return {
      name: (h = o[u]) != null ? h : `Column ${u + 1}`,
      values: Array.from({ length: a }, (d, f) => {
        var m;
        return (m = r[f * s + u]) != null ? m : "";
      })
    };
  });
  return {
    handle: (e = ke(t.pairs, 5)) != null ? e : ke(t.pairs, 105),
    name: i,
    rowCount: a,
    columnCount: s,
    columns: l
  };
}
function pp(t, e, n) {
  var i, r, o;
  const s = [];
  let a, l = 0, c = !1;
  for (let u = 0; u < t.length; u += 1) {
    const h = t[u];
    if (h.code === 1001) {
      if (s.length >= tp) {
        a = void 0, c = !0;
        continue;
      }
      a = { appName: (i = xe(h.value)) != null ? i : h.value, entries: [] }, s.push(a);
    } else if (a && h.code >= 1e3 && h.code <= 1071) {
      if (l >= np) {
        c = !0;
        continue;
      }
      let d = nu(h);
      if (h.code >= 1010 && h.code <= 1013) {
        const m = ((r = t[u + 1]) == null ? void 0 : r.code) === h.code + 10 ? t[u + 1] : void 0, p = ((o = t[u + (m ? 2 : 1)]) == null ? void 0 : o.code) === h.code + 20 ? t[u + (m ? 2 : 1)] : void 0, g = Number(h.value), y = Number(m?.value), b = Number(p?.value);
        Number.isFinite(g) && Number.isFinite(y) && (d = Number.isFinite(b) ? { x: g, y, z: b } : { x: g, y }), m && (u += 1), p && (u += 1);
      }
      const f = { code: h.code, value: d };
      a.entries.push(f), l += 1;
    }
  }
  return c && e.push(`DXF XDATA on ${n} exceeded its safe metadata limit and was truncated.`), s.filter((u) => u.entries.length > 0);
}
function gp(t, e) {
  var n;
  const i = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
  for (const o of t) {
    o.handle && i.set(Le(o.handle), o);
    for (const s of o.entries) r.set(Le(s.handle), { name: s.name, dictionary: o });
  }
  for (const o of e) {
    if (!o.handle) continue;
    const s = r.get(Le(o.handle));
    if (!s) continue;
    o.entryName = s.name;
    const a = [s.name];
    let l = s.dictionary;
    const c = /* @__PURE__ */ new Set();
    for (; l != null && l.handle && !c.has(Le(l.handle)); ) {
      c.add(Le(l.handle));
      const u = r.get(Le(l.handle));
      if (!u) break;
      a.unshift(u.name), l = i.get(Le((n = u.dictionary.handle) != null ? n : ""));
    }
    o.dictionaryPath = a;
  }
}
function bp(t) {
  var e, n, i;
  const r = [];
  for (let o = 0; o < t.length; o += 1) {
    const s = t[o];
    if (s.code === 71) r.push(s.value.trim() !== "0");
    else if (s.code === 93 || s.code === 40) r.push(ou(s.value));
    else if (s.code === 3) r.push((e = xe(s.value)) != null ? e : s.value);
    else if ([331, 360, 350, 340, 330].includes(s.code)) r.push(s.value);
    else if (s.code === 10 || s.code === 11) {
      const a = ((n = t[o + 1]) == null ? void 0 : n.code) === s.code + 10 ? t[o + 1] : void 0, l = ((i = t[o + (a ? 2 : 1)]) == null ? void 0 : i.code) === s.code + 20 ? t[o + (a ? 2 : 1)] : void 0, c = Number(s.value), u = Number(a?.value), h = Number(l?.value);
      Number.isFinite(c) && Number.isFinite(u) && r.push(Number.isFinite(h) ? { x: c, y: u, z: h } : { x: c, y: u }), a && (o += 1), l && (o += 1);
    }
  }
  return r;
}
function yp(t) {
  var e;
  const n = [];
  for (let i = 0; i < t.length - 1; i += 1) {
    if (t[i].code !== 300) continue;
    const r = t[i + 1];
    r.code === 1 && r.value.trim().toUpperCase() === "LINKEDTABLEDATACOLUMN_BEGIN" && n.push((e = xe(t[i].value)) != null ? e : t[i].value);
  }
  return n;
}
function xp(t, e) {
  const n = t.find((r, o) => {
    var s;
    return r.code === 90 && ((s = t[o - 1]) == null ? void 0 : s.value) !== "VALUE";
  }), i = Yn(n ? Number(n.value) : void 0, 1e5);
  return i > 0 ? Math.min(i, Math.max(1, e)) : 1;
}
function wp(t) {
  var e;
  for (const n of t)
    if (!(n.code === 300 && /^(VALUE|CONTENTFORMAT|CELLCONTENT)/i.test(n.value))) {
      if ([1, 2, 3, 300, 301, 302, 303, 304].includes(n.code)) return (e = xe(n.value)) != null ? e : n.value;
      if (n.code >= 10 && n.code <= 59 || n.code >= 90 && n.code <= 99 || n.code >= 170 && n.code <= 179 || n.code >= 270 && n.code <= 299) return ou(n.value);
      if (n.code >= 310 && n.code <= 369) return n.value;
    }
}
function vp(t, e, n) {
  const i = new Set(n.map((r) => r.toUpperCase()));
  for (let r = e; r < t.length; r += 1) if (i.has(t[r].value.trim().toUpperCase())) return r;
  return t.length;
}
function Cp(t) {
  var e;
  const n = t.filter((r) => r.code === 302).map((r) => r.value), i = t.filter((r) => r.code === 303 || r.code === 1).map((r) => r.value);
  return (e = xe((i.length > 0 ? i : n).join(""))) != null ? e : "";
}
function It(t, ...e) {
  const n = new Set(e.map((r) => r.toUpperCase()));
  let i = -1;
  for (let r = 0; r < t.length; r += 1)
    t[r].code === 100 && n.has(t[r].value.trim().toUpperCase()) && (i = r + 1);
  return i >= 0 ? t.slice(i) : t;
}
function Mp(t) {
  var e;
  const n = It(t, "AcDbAttribute");
  return (e = ke(n, 330)) != null ? e : ke(t, 330);
}
function eu(t) {
  var e, n, i;
  const r = t.findIndex((o) => o.code === 100);
  return (i = (e = t.slice(0, r >= 0 ? r : t.length).filter((o) => o.code === 330).at(-1)) == null ? void 0 : e.value) != null ? i : (n = t.find((o) => o.code === 330)) == null ? void 0 : n.value;
}
function ye(t, e) {
  var n;
  return Q((n = t.find((i) => i.code === e)) == null ? void 0 : n.value);
}
function sl(t, e) {
  const n = t.filter((i) => e.includes(i.code)).map((i) => i.value);
  return n.length > 0 ? n.join("") : void 0;
}
function ke(t, e) {
  const n = ye(t, e);
  return n?.trim() || void 0;
}
function ie(t, e) {
  const n = t.find((r) => r.code === e);
  if (!n) return;
  const i = Number(n.value);
  return Number.isFinite(i) ? i : void 0;
}
function ol(t, e) {
  return t.filter((n) => n.code === e).map((n) => Number(n.value)).filter(Number.isFinite);
}
function tu(t, e) {
  const n = ie(t, e), i = ie(t, e + 10), r = ie(t, e + 20);
  if (!(n === void 0 || i === void 0))
    return r === void 0 ? { x: n, y: i } : { x: n, y: i, z: r };
}
function nu(t) {
  var e;
  if (t.code === 290) return t.value.trim() !== "0";
  if (Sp(t.code)) return (e = xe(t.value)) != null ? e : t.value;
  const n = Number(t.value);
  return Number.isFinite(n) ? n : t.value;
}
function Sp(t) {
  return t >= 0 && t <= 9 || t === 100 || t === 101 || t === 102 || t === 105 || t >= 300 && t <= 369 || t >= 390 && t <= 399 || t >= 410 && t <= 419 || t >= 430 && t <= 439 || t >= 470 && t <= 481 || t >= 999 && t <= 1009;
}
function xe(t) {
  const e = Q(t);
  if (e !== void 0)
    return e.replace(/\\\\|\\U\+([0-9a-fA-F]{4})|%%([cCdDpP])|\\P/g, (n, i, r) => i ? String.fromCharCode(parseInt(i, 16)) : r ? r.toLowerCase() === "c" ? "∅" : r.toLowerCase() === "d" ? "°" : "±" : n === "\\P" ? `
` : n);
}
function iu(t, e) {
  t.handle && e.set(Le(t.handle), t);
}
function al(t, e, n, i) {
  var r;
  const o = /* @__PURE__ */ new Map();
  for (const s of t) {
    iu(s, n);
    const a = ru(s.type);
    if (!su(a)) continue;
    const l = (r = o.get(a)) != null ? r : 0;
    o.set(a, l + 1), i.set(Ti({ context: e, type: a, ordinal: l }), s);
  }
}
function kp(t, e, n) {
  var i;
  if (t.section !== "ENTITIES" && t.section !== "BLOCKS") return;
  const r = ru(t.type);
  if (!su(r)) return;
  const o = `${e}\0${r}`, s = (i = n.get(o)) != null ? i : 0;
  return n.set(o, s + 1), { context: e, type: r, ordinal: s };
}
function ru(t) {
  const e = t.trim().toUpperCase();
  return e === "MINSERT" ? "INSERT" : /^POLYLINE(?:2D|3D|_2D|_3D)?$/.test(e) ? "POLYLINE" : e === "ACAD_TABLE" || e === "ACDBTABLE" ? "TABLE" : e;
}
function su(t) {
  return !["", "ATTRIB", "SEQEND", "VERTEX", "BLOCK", "ENDBLK"].includes(t);
}
function Gr(t, e) {
  var n;
  return `${t.trim().toUpperCase()}\0${(n = e?.trim().toUpperCase()) != null ? n : ""}`;
}
function Ti(t) {
  return `${t.context}\0${t.type}\0${t.ordinal}`;
}
function Np(t, e) {
  var n, i, r, o, s, a;
  return t.handle && e.handle ? Le(t.handle) === Le(e.handle) : ((n = t.attributeTag) != null ? n : "").trim().toLocaleUpperCase() === ((i = e.attributeTag) != null ? i : "").trim().toLocaleUpperCase() && ((o = (r = t.text) != null ? r : t.value) != null ? o : "") === ((a = (s = e.text) != null ? s : e.value) != null ? a : "") && Pp(t.insertionPoint, e.insertionPoint);
}
function Pp(t, e) {
  var n, i;
  return !t || !e ? t === e : t.x === e.x && t.y === e.y && ((n = t.z) != null ? n : 0) === ((i = e.z) != null ? i : 0);
}
function Le(t) {
  return t.trim().toUpperCase();
}
function Yn(t, e) {
  return !Number.isFinite(t) || t === void 0 || t <= 0 ? 0 : Math.min(e, Math.trunc(t));
}
function Ep(t) {
  return t === void 0 ? void 0 : t * Math.PI / 180;
}
function ou(t) {
  const e = Number(t);
  return Number.isFinite(e) ? e : t;
}
function Ap(t, e, n, i, r, o, s) {
  const a = new Date(Date.UTC(t, e - 1, n, i, r, o, s));
  return Number.isNaN(a.getTime()) ? void 0 : a.toISOString();
}
function yi(t, e) {
  const n = [...t ?? []], i = /* @__PURE__ */ new Map();
  n.forEach((r, o) => {
    r.handle && i.set(Le(r.handle), o);
  });
  for (const r of e) {
    const o = r.handle ? Le(r.handle) : void 0, s = o ? i.get(o) : void 0;
    s === void 0 ? (o && i.set(o, n.length), n.push(r)) : n[s] = r;
  }
  return n;
}
class Tp {
  constructor(e = {}) {
    D(this, "id", "dxf"), D(this, "label", "DXF / JavaScript parser"), D(this, "formats", ["dxf"]), D(this, "defaults"), this.defaults = e;
  }
  accepts(e, n) {
    return sn(e) === "dxf" || on(e, n) === "dxf";
  }
  async load(e, n = {}) {
    var i, r;
    const o = { ...this.defaults, ...n }, s = performance.now(), a = await Un(e), l = Op(a, o.dxfEncoding), c = [];
    let u;
    try {
      u = await Ip(l);
    } catch (f) {
      c.push(`dxf-parser failed, using built-in fallback parser: ${f instanceof Error ? f.message : String(f)}`), u = Vp(l);
    }
    const h = Fp(u, (r = e.fileName) != null ? r : (i = e.file) == null ? void 0 : i.name, c);
    rp(h, ip(l));
    const d = performance.now() - s;
    return { document: h, raw: u, bytes: a.byteLength, elapsedMs: d, format: "dxf", warnings: h.warnings };
  }
}
async function Ip(t) {
  var e;
  const n = await import("./dist-D5nvITb9.js"), i = (e = n.default) != null ? e : n.DxfParser;
  if (!i) throw new Error("dxf-parser did not expose a parser constructor.");
  return new i().parseSync(t);
}
function Fp(t, e, n = []) {
  const i = t && typeof t == "object" ? t : {}, r = Lp(i), o = Dp(i), s = (Array.isArray(i.entities) ? i.entities : []).filter((l) => !!l && typeof l == "object").map((l) => ps(l)), a = Uc({
    format: "dxf",
    sourceName: e,
    header: i.header && typeof i.header == "object" ? i.header : {},
    layers: r,
    blocks: o,
    entities: s,
    metadata: { parser: "dxf-parser + cad-viewer normalizer" },
    warnings: n,
    raw: t
  });
  return s.length === 0 && a.warnings.push("DXF file did not expose any ENTITIES."), a;
}
function ps(t) {
  var e, n, i, r, o, s, a, l, c, u, h, d, f, m, p, g, y, b, x, w, v, C, M, E, T, L, N, S, I, _, A, z, R, X, $, O, G, Z, te, re, le, k, we, Re, it, rt, st, ve, ge, ot, xt;
  const pe = String((n = (e = t.type) != null ? e : t.entityType) != null ? n : "UNKNOWN").toUpperCase(), q = Zi(t, pe), at = Y((r = (i = t.colorIndex) != null ? i : t.colorNumber) != null ? r : t.aci), $e = Y(t.color);
  if (q.colorIndex = at ?? ($e !== void 0 && Math.abs($e) <= 257 ? $e : void 0), q.trueColor = (l = (a = (s = (o = t.trueColor) != null ? o : t.true_color) != null ? s : t.colorRGB) != null ? a : t.trueColorValue) != null ? l : $e !== void 0 && Math.abs($e) > 257 ? $e : void 0, q.layer = (u = Q((c = t.layer) != null ? c : t.layerName)) != null ? u : "0", q.isClosed = !!((d = (h = t.shape) != null ? h : t.closed) != null ? d : t.isClosed) || (Number((m = (f = t.flag) != null ? f : t.flags) != null ? m : 0) & 1) === 1, pe === "LINE" && (q.startPoint = (w = (b = q.startPoint) != null ? b : Fe({ x: (p = t.x1) != null ? p : t.x, y: (g = t.y1) != null ? g : t.y, z: (y = t.z1) != null ? y : t.z })) != null ? w : (x = q.vertices) == null ? void 0 : x[0], q.endPoint = (M = (v = q.endPoint) != null ? v : Fe({ x: t.x2, y: t.y2, z: t.z2 })) != null ? M : (C = q.vertices) == null ? void 0 : C[1]), (pe === "TEXT" || pe === "MTEXT" || pe === "ATTRIB" || pe === "ATTDEF") && (q.insertionPoint = (L = Fe((T = (E = t.startPoint) != null ? E : t.position) != null ? T : t.insertionPoint)) != null ? L : q.insertionPoint, q.rawText = Q((I = (S = (N = t.rawText) != null ? N : t.text) != null ? S : t.string) != null ? I : t.value), q.text = (_ = Hp(q.rawText, pe === "MTEXT")) != null ? _ : q.text, q.textHeight = (z = Y((A = t.textHeight) != null ? A : t.height)) != null ? z : q.textHeight, q.rotation = cl((R = t.rotation) != null ? R : t.angle)), (pe === "ARC" || pe === "ELLIPSE") && (q.startAngle = ul((X = t.startAngle) != null ? X : t.start_angle), q.endAngle = ul(($ = t.endAngle) != null ? $ : t.end_angle)), pe === "INSERT") {
    q.blockName = (G = Q((O = t.name) != null ? O : t.blockName)) != null ? G : q.blockName, q.insertionPoint = (re = Fe((te = (Z = t.position) != null ? Z : t.insertionPoint) != null ? te : t.point)) != null ? re : q.insertionPoint;
    const Ze = Y((k = (le = t.xScale) != null ? le : t.scaleX) != null ? k : t.xscale), Ke = Y((Re = (we = t.yScale) != null ? we : t.scaleY) != null ? Re : t.yscale), wt = Y((rt = (it = t.zScale) != null ? it : t.scaleZ) != null ? rt : t.zscale);
    (Ze !== void 0 || Ke !== void 0 || wt !== void 0) && (q.scale = { x: Ze ?? 1, y: (st = Ke ?? Ze) != null ? st : 1, z: wt ?? 1 }), q.rotation = cl((ve = t.rotation) != null ? ve : t.angle);
  }
  if (pe === "SPLINE") {
    const Ze = Ui((ot = (ge = t.controlPoints) != null ? ge : t.control_points) != null ? ot : t.points);
    Ze.length && (q.controlPoints = Ze);
    const Ke = Ui((xt = t.fitPoints) != null ? xt : t.fit_points);
    Ke.length && (q.fitPoints = Ke);
  }
  return pe === "HATCH" && (q.loops = Bp(t), q.fillColorIndex = q.colorIndex), (pe === "SOLID" || pe === "TRACE" || pe === "3DFACE") && (q.vertices = Rp(t), q.fillColorIndex = q.colorIndex), q;
}
function Lp(t) {
  var e, n, i, r, o, s, a, l, c, u, h, d, f, m, p, g, y, b, x, w, v, C;
  const M = /* @__PURE__ */ Object.create(null), E = t.tables, T = (i = (n = (e = t.layers) != null ? e : E?.layer) != null ? n : E?.LAYER) != null ? i : E?.layers, L = _p(T);
  for (const N of L) {
    const S = N, I = Q((r = S.name) != null ? r : S.layerName);
    I && Vr(M, {
      name: I,
      color: (s = (o = S.color) != null ? o : S.colorNumber) != null ? s : S.colorIndex,
      colorIndex: Y((l = (a = S.colorNumber) != null ? a : S.colorIndex) != null ? l : S.color),
      trueColor: Y((c = S.trueColor) != null ? c : S.true_color),
      lineType: Q((u = S.lineType) != null ? u : S.linetype),
      lineweight: Y((h = S.lineweight) != null ? h : S.lineWeight),
      // dxf-parser stores a negative layer color (62 < 0) as Math.abs(color)
      // plus visible:false, so the sign alone cannot detect a turned-off layer.
      isVisible: S.isVisible === !1 || S.visible === !1 || S.off === !0 ? !1 : Number((m = (f = (d = S.colorNumber) != null ? d : S.colorIndex) != null ? f : S.color) != null ? m : 1) >= 0,
      isFrozen: !!((b = (p = S.isFrozen) != null ? p : S.frozen) != null ? b : Number((y = (g = S.flags) != null ? g : S.flag) != null ? y : 0) & 1),
      isLocked: !!((C = (x = S.isLocked) != null ? x : S.locked) != null ? C : Number((v = (w = S.flags) != null ? w : S.flag) != null ? v : 0) & 4),
      raw: S
    });
  }
  return M[0] || Vr(M, { name: "0", colorIndex: 7, isVisible: !0 }), M;
}
function Dp(t) {
  const e = {}, n = t.blocks;
  if (!n || typeof n != "object") return e;
  if (Array.isArray(n))
    for (const i of n) ll(e, i);
  else
    for (const [i, r] of Object.entries(n)) ll(e, r, i);
  return e;
}
function ll(t, e, n) {
  var i, r, o, s;
  if (!e || typeof e != "object") return;
  const a = e, l = Q((r = (i = a.name) != null ? i : a.blockName) != null ? r : n);
  if (!l) return;
  const c = (Array.isArray(a.entities) ? a.entities : []).filter((u) => !!u && typeof u == "object").map((u) => ps(u));
  Vm(t, { name: l, basePoint: (s = Fe((o = a.basePoint) != null ? o : a.position)) != null ? s : { x: 0, y: 0 }, entities: c, raw: a });
}
function _p(t) {
  if (!t) return [];
  if (Array.isArray(t)) return t;
  if (typeof t != "object") return [];
  const e = t;
  return Array.isArray(e.entries) ? e.entries : Array.isArray(e.records) ? e.records : Array.isArray(e.layers) ? e.layers : e.layers && typeof e.layers == "object" ? Object.values(e.layers) : Object.values(e).filter((n) => n && typeof n == "object");
}
function Ui(t) {
  return Array.isArray(t) ? t.map(Fe).filter((e) => !!e) : [];
}
function Rp(t) {
  var e, n, i, r;
  const o = Ui((e = t.vertices) != null ? e : t.points);
  if (o.length) return o;
  const s = [];
  for (let a = 0; a < 4; a++) {
    const l = Fe({ x: (n = t[`x${a}`]) != null ? n : t[`x${a + 1}`], y: (i = t[`y${a}`]) != null ? i : t[`y${a + 1}`], z: (r = t[`z${a}`]) != null ? r : t[`z${a + 1}`] });
    l && s.push(l);
  }
  return s;
}
function Bp(t) {
  var e, n;
  const i = (n = (e = t.boundaryLoops) != null ? e : t.loops) != null ? n : t.paths;
  if (Array.isArray(i))
    return i.map((r) => {
      var o;
      const s = r;
      return { vertices: Ui((o = s.vertices) != null ? o : s.points), isClosed: !0 };
    }).filter((r) => r.vertices && r.vertices.length > 0);
}
function cl(t) {
  const e = Y(t);
  if (e !== void 0)
    return Math.abs(e) > Math.PI * 2 + 1e-6 ? Wt(e) : e;
}
function ul(t) {
  const e = Y(t);
  if (e !== void 0)
    return Math.abs(e) > Math.PI * 2 + 1e-6 ? Wt(e) : e;
}
function Op(t, e) {
  const n = jr(e);
  if (n) return an(t, n);
  const i = $p(t);
  if (i) return an(t, i);
  let r;
  try {
    r = new TextDecoder("utf-8", { fatal: !0 }).decode(t);
  } catch {
  }
  const o = jr(Xp(t));
  return r !== void 0 && (o === "utf-8" || Up(Wp(t))) ? r : o ? an(t, o) : r !== void 0 ? r : zp(t);
}
const hl = {
  ANSI_874: "windows-874",
  ANSI_932: "shift_jis",
  ANSI_936: "gb18030",
  ANSI_949: "euc-kr",
  ANSI_950: "big5",
  ANSI_1250: "windows-1250",
  ANSI_1251: "windows-1251",
  ANSI_1252: "windows-1252",
  ANSI_1253: "windows-1253",
  ANSI_1254: "windows-1254",
  ANSI_1255: "windows-1255",
  ANSI_1256: "windows-1256",
  ANSI_1257: "windows-1257",
  ANSI_1258: "windows-1258",
  BIG5: "big5",
  CP874: "windows-874",
  CP932: "shift_jis",
  CP936: "gb18030",
  CP949: "euc-kr",
  CP950: "big5",
  CP1250: "windows-1250",
  CP1251: "windows-1251",
  CP1252: "windows-1252",
  CP1253: "windows-1253",
  CP1254: "windows-1254",
  CP1255: "windows-1255",
  CP1256: "windows-1256",
  CP1257: "windows-1257",
  CP1258: "windows-1258",
  GB18030: "gb18030",
  GB2312: "gb18030",
  GBK: "gb18030",
  SHIFT_JIS: "shift_jis",
  SHIFTJIS: "shift_jis",
  SJIS: "shift_jis",
  UTF8: "utf-8",
  UTF_8: "utf-8",
  UTF16: "utf-16le",
  UTF_16: "utf-16le",
  UTF16LE: "utf-16le",
  UTF_16LE: "utf-16le",
  UTF16BE: "utf-16be",
  UTF_16BE: "utf-16be"
};
function $p(t) {
  if (t.length >= 3 && t[0] === 239 && t[1] === 187 && t[2] === 191) return "utf-8";
  if (t.length >= 2 && t[0] === 255 && t[1] === 254) return "utf-16le";
  if (t.length >= 2 && t[0] === 254 && t[1] === 255) return "utf-16be";
}
function au(t, e, n) {
  var i, r, o, s, a;
  const l = an(t.subarray(0, Math.min(t.byteLength, 131072)), "iso-8859-1").replace(/\r\n/g, `
`).replace(/\r/g, `
`).split(`
`);
  let c = !1, u = "";
  for (let h = 0; h < l.length - 1; h += 2) {
    const d = (i = l[h]) == null ? void 0 : i.trim(), f = (r = l[h + 1]) == null ? void 0 : r.trim();
    if (d === "0" && f?.toUpperCase() === "SECTION") {
      c = ((o = l[h + 2]) == null ? void 0 : o.trim()) === "2" && ((s = l[h + 3]) == null ? void 0 : s.trim().toUpperCase()) === "HEADER", u = "";
      continue;
    }
    if (d === "0" && (c = !1, u = ""), !!c) {
      if (d === "9") u = (a = f?.toUpperCase()) != null ? a : "";
      else if (u === e && d === n && f) return f;
    }
  }
}
function Wp(t) {
  var e;
  return (e = au(t, "$ACADVER", "1")) == null ? void 0 : e.toUpperCase();
}
function Up(t) {
  const e = t ? /^AC(\d{4})$/.exec(t) : null;
  return !!e && Number(e[1]) >= 1021;
}
function Xp(t) {
  return au(t, "$DWGCODEPAGE", "3");
}
function jr(t) {
  const e = t?.trim();
  if (!e) return;
  const n = e.replace(/[-\s]+/g, "_").toUpperCase();
  if (hl[n]) return hl[n];
  const i = /^ANSI_(\d{3,4})$/.exec(n);
  if (i) return jr(`cp${i[1]}`);
  const r = /^CP(\d{3,4})$/.exec(n);
  return r ? r[1] === "936" ? "gb18030" : r[1] === "950" ? "big5" : r[1] === "932" ? "shift_jis" : r[1] === "949" ? "euc-kr" : `windows-${r[1]}` : e;
}
function an(t, e) {
  try {
    return new TextDecoder(e, { fatal: !1 }).decode(t);
  } catch {
    return new TextDecoder("utf-8", { fatal: !1 }).decode(t);
  }
}
function zp(t) {
  const e = ["windows-1252", "gb18030", "big5", "shift_jis", "euc-kr", "iso-8859-1"];
  let n = "", i = Number.POSITIVE_INFINITY;
  for (const r of e) {
    const o = an(t, r), s = Yp(o, r);
    s < i && (i = s, n = o);
  }
  return n || an(t, "utf-8");
}
function Yp(t, e) {
  const n = Pr(t, /\uFFFD/g), i = Pr(t, /[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g), r = Pr(t, /[\u3400-\u9FFF\uF900-\uFAFF]/g), o = t.includes("SECTION") && (t.includes("ENTITIES") || t.includes("HEADER"));
  let s = n * 1e4 + i * 1e3;
  return o && (s -= 500), e === "windows-1252" && (s -= 2), e === "gb18030" && r >= 2 && (s -= 50 + Math.min(r, 200) * 2), s;
}
function Pr(t, e) {
  var n, i;
  return (i = (n = t.match(e)) == null ? void 0 : n.length) != null ? i : 0;
}
function Hp(t, e) {
  const n = Q(t);
  if (n !== void 0)
    return fs(n, e).text;
}
function Vp(t) {
  var e, n, i;
  const r = t.replace(/\r\n/g, `
`).replace(/\r/g, `
`).split(`
`), o = [];
  for (let d = 0; d < r.length - 1; d += 2) {
    const f = Number((e = r[d]) == null ? void 0 : e.trim()), m = (n = r[d + 1]) != null ? n : "";
    Number.isFinite(f) && o.push({ code: f, value: m.trimEnd() });
  }
  const s = [], a = {};
  let l = "", c = [], u;
  for (let d = 0; d < o.length; d++) {
    const f = o[d];
    if (f.code === 0 && f.value === "SECTION") {
      l = ((i = o[d + 1]) == null ? void 0 : i.code) === 2 ? o[d + 1].value.toUpperCase() : "", d++;
      continue;
    }
    if (f.code === 0 && f.value === "ENDSEC") {
      h(), l = "";
      continue;
    }
    l === "ENTITIES" && (f.code === 0 ? (h(), c = [f]) : c.push(f));
  }
  return h(), { header: {}, tables: {}, entities: s, blocks: a };
  function h() {
    var d, f;
    if (!c.length) return;
    const m = (d = c[0]) == null ? void 0 : d.value.toUpperCase();
    if (m === "VERTEX" && u) {
      const g = Ue(c, 10, 20, 30);
      g && ((f = u.vertices) != null ? f : u.vertices = []).push({ ...g, bulge: oe(c, 42) }), c = [];
      return;
    }
    if (m === "SEQEND") {
      u && s.push(u), u = void 0, c = [];
      return;
    }
    if (u && (s.push(u), u = void 0), !m || m === "EOF") {
      c = [];
      return;
    }
    const p = Gp(m, c);
    m === "POLYLINE" ? u = p : s.push(p), c = [];
  }
}
function Gp(t, e) {
  var n, i, r, o, s, a, l, c;
  const u = {
    type: t,
    handle: An(e, 5),
    layer: (n = An(e, 8)) != null ? n : "0",
    colorIndex: oe(e, 62),
    trueColor: oe(e, 420),
    lineType: An(e, 6),
    lineweight: oe(e, 370)
  };
  switch (t) {
    case "LINE":
      Object.assign(u, { startPoint: Ue(e, 10, 20, 30), endPoint: Ue(e, 11, 21, 31) });
      break;
    case "CIRCLE":
      Object.assign(u, { center: Ue(e, 10, 20, 30), radius: oe(e, 40) });
      break;
    case "ARC":
      Object.assign(u, { center: Ue(e, 10, 20, 30), radius: oe(e, 40), startAngle: xi(oe(e, 50)), endAngle: xi(oe(e, 51)) });
      break;
    case "POINT":
      Object.assign(u, { point: Ue(e, 10, 20, 30) });
      break;
    case "TEXT":
    case "MTEXT":
      Object.assign(u, { insertionPoint: Ue(e, 10, 20, 30), text: Zp(e), textHeight: oe(e, 40), rotation: xi(oe(e, 50)) });
      break;
    case "LWPOLYLINE":
      Object.assign(u, { vertices: qp(e), flag: oe(e, 70), isClosed: (Number((i = oe(e, 70)) != null ? i : 0) & 1) === 1 });
      break;
    case "POLYLINE":
      Object.assign(u, { vertices: [], flag: oe(e, 70), isClosed: (Number((r = oe(e, 70)) != null ? r : 0) & 1) === 1 });
      break;
    case "ELLIPSE":
      Object.assign(u, { center: Ue(e, 10, 20, 30), majorAxisEndPoint: Ue(e, 11, 21, 31), axisRatio: oe(e, 40), startAngle: oe(e, 41), endAngle: oe(e, 42) });
      break;
    case "SPLINE":
      Object.assign(u, { controlPoints: jp(e, 10, 20, 30), degree: oe(e, 71), isClosed: (Number((o = oe(e, 70)) != null ? o : 0) & 1) === 1 });
      break;
    case "INSERT":
      Object.assign(u, { name: An(e, 2), blockName: An(e, 2), insertionPoint: Ue(e, 10, 20, 30), rotation: xi(oe(e, 50)), scale: { x: (s = oe(e, 41)) != null ? s : 1, y: (l = (a = oe(e, 42)) != null ? a : oe(e, 41)) != null ? l : 1, z: (c = oe(e, 43)) != null ? c : 1 } });
      break;
    case "SOLID":
    case "TRACE":
    case "3DFACE":
      Object.assign(u, { vertices: [Ue(e, 10, 20, 30), Ue(e, 11, 21, 31), Ue(e, 12, 22, 32), Ue(e, 13, 23, 33)].filter(Boolean) });
      break;
  }
  return ps(u);
}
function oe(t, e) {
  var n;
  const i = (n = t.find((o) => o.code === e)) == null ? void 0 : n.value, r = Number(i);
  return Number.isFinite(r) ? r : void 0;
}
function An(t, e) {
  var n;
  const i = (n = t.find((r) => r.code === e)) == null ? void 0 : n.value;
  return i && i.length > 0 ? i : void 0;
}
function Ue(t, e, n, i) {
  const r = oe(t, e), o = oe(t, n), s = oe(t, i);
  if (!(r === void 0 || o === void 0))
    return s === void 0 ? { x: r, y: o } : { x: r, y: o, z: s };
}
function jp(t, e, n, i) {
  const r = [];
  for (let o = 0; o < t.length; o++) {
    if (t[o].code !== e) continue;
    const s = Number(t[o].value), a = t.slice(o + 1).find((h) => h.code === n), l = t.slice(o + 1).find((h) => h.code === i), c = Number(a?.value), u = Number(l?.value);
    Number.isFinite(s) && Number.isFinite(c) && r.push(Number.isFinite(u) ? { x: s, y: c, z: u } : { x: s, y: c });
  }
  return r;
}
function qp(t) {
  const e = [];
  for (let n = 0; n < t.length; n++) {
    if (t[n].code !== 10) continue;
    const i = Number(t[n].value);
    let r, o;
    for (let s = n + 1; s < t.length && t[s].code !== 10; s++)
      t[s].code === 20 && (r = Number(t[s].value)), t[s].code === 42 && (o = Number(t[s].value));
    Number.isFinite(i) && Number.isFinite(r) && e.push({ x: i, y: r, bulge: Number.isFinite(o) ? o : void 0 });
  }
  return e;
}
function Zp(t) {
  const e = t.filter((n) => n.code === 1 || n.code === 3).map((n) => n.value);
  return e.length ? e.join("") : void 0;
}
function xi(t) {
  return typeof t == "number" && Number.isFinite(t) ? Wt(t) : void 0;
}
function gs(t) {
  const e = t[0];
  if (!e || !e.width || !e.height) throw new Error("CAD canvas is not ready for capture.");
  const n = e.ownerDocument.createElement("canvas");
  n.width = e.width, n.height = e.height;
  const i = n.getContext("2d");
  if (!i) throw new Error("Canvas 2D is required for CAD capture.");
  for (const r of t)
    i.drawImage(r, 0, 0, n.width, n.height);
  return n;
}
class Kp {
  constructor(e = {}) {
    D(this, "id", "dwf"), D(this, "label", "DWF/DWFx native viewer powered by dwf-viewer"), D(this, "formats", ["dwf", "dwfx", "xps"]), D(this, "nativeRenderer", !0), D(this, "defaults"), D(this, "native"), D(this, "host"), D(this, "lastStats"), this.defaults = e;
  }
  accepts(e, n) {
    const i = sn(e);
    if (i === "dwf" || i === "dwfx" || i === "xps") return !0;
    const r = on(e, n);
    return r === "dwf" || r === "dwfx" || r === "xps";
  }
  async load(e, n = {}) {
    var i, r, o, s, a;
    const l = { ...this.defaults, ...n }, c = performance.now(), u = (r = e.fileName) != null ? r : (i = e.file) == null ? void 0 : i.name, h = await Un(e), d = ml(on(e, h), sn(e));
    (o = l.onProgress) == null || o.call(l, { phase: "parse", format: d, message: "Opening DWF/DWFx with dwf-viewer…", percent: 48 });
    const f = await Cc(h, { fileName: u });
    (s = l.onProgress) == null || s.call(l, { phase: "normalize", format: d, message: "Reading DWF pages, sheets and model metadata…", percent: 76 });
    const m = dl(f, u, d, l.keepRaw === !0), p = performance.now() - c;
    return (a = l.onProgress) == null || a.call(l, { phase: "done", format: m.format, message: "DWF/DWFx document ready.", percent: 100, elapsedMs: p }), { document: m, raw: l.keepRaw ? f : void 0, bytes: h.byteLength, elapsedMs: p, format: m.format, warnings: m.warnings };
  }
  async mount(e, n, i = {}) {
    var r, o, s, a, l, c;
    const u = { ...this.defaults, ...i }, h = performance.now(), d = (o = e.fileName) != null ? o : (r = e.file) == null ? void 0 : r.name, f = await Un(e), m = ml(on(e, f), sn(e)), p = n0(u), g = pl(u), y = i0(u, p, g), b = cu(u, p, g);
    (s = u.onProgress) == null || s.call(u, { phase: "native-render", format: m, message: "Mounting native DWF renderer…", percent: 28 }), this.unmount(), this.host = n, n.replaceChildren(), this.native = new Nm(n, y), (a = u.onProgress) == null || a.call(u, { phase: "parse", format: m, message: "Parsing DWF package and page streams…", percent: 58 }), await this.native.load(f, {
      fileName: d,
      ...b
    }), (l = u.onProgress) == null || l.call(u, { phase: "render", format: m, message: "Rendering DWF/DWFx with dwf-viewer…", percent: 88 }), this.lastStats = await this.native.render();
    const x = this.native.getDocument(), w = dl(x, d, m, u.keepRaw === !0);
    w.metadata.loaderMode = "Native DWF", w.metadata.nativeRenderer = "dwf-viewer", w.metadata.nativeRenderStats = this.lastStats ? { ...this.lastStats, warnings: this.lastStats.warnings.length } : void 0;
    const v = performance.now() - h;
    return (c = u.onProgress) == null || c.call(u, { phase: "done", format: w.format, message: "DWF/DWFx rendered.", percent: 100, elapsedMs: v }), { document: w, raw: u.keepRaw ? x : void 0, bytes: f.byteLength, elapsedMs: v, format: w.format, warnings: w.warnings };
  }
  unmount() {
    var e;
    (e = this.native) == null || e.dispose(), this.native = void 0, this.lastStats = void 0, this.host && this.host.replaceChildren();
  }
  fit() {
    var e;
    (e = this.native) == null || e.fit();
  }
  zoomIn() {
    var e;
    const n = (e = this.native) == null ? void 0 : e.zoomInButton;
    n?.click();
  }
  zoomOut() {
    var e;
    const n = (e = this.native) == null ? void 0 : e.zoomOutButton;
    n?.click();
  }
  resize() {
    var e;
    (e = this.native) == null || e.render();
  }
  setNativeOptions(e) {
    var n, i, r, o, s, a;
    const l = this.native;
    if (l) {
      if (typeof e.dwfBackground == "string") l.background = e.dwfBackground;
      else {
        const c = pl(e);
        c && (l.background = c);
      }
      typeof e.dwfPreferWebgl == "boolean" && ((n = l.setPreferWebgl) == null || n.call(l, e.dwfPreferWebgl)), typeof e.dwfPreferWasm == "boolean" && ((i = l.setPreferWasm) == null || i.call(l, e.dwfPreferWasm)), e.dwfLineWeightMode && ((r = l.setLineWeightMode) == null || r.call(l, e.dwfLineWeightMode)), (o = l.setMonochromeColor) == null || o.call(l, bs(e)), (s = l.setContrastOptions) == null || s.call(l, lu(e)), wi(l, "minStrokeCssPx", e.dwfMinStrokeCssPx), wi(l, "maxOverviewStrokeCssPx", e.dwfMaxOverviewStrokeCssPx), wi(l, "minTextCssPx", e.dwfMinTextCssPx), wi(l, "minFilledAreaCssPx", e.dwfMinFilledAreaCssPx), (a = l.render) == null || a.call(l);
    }
  }
  getLastNativeStats() {
    return this.lastStats;
  }
  async captureCanvas() {
    const e = this.native;
    if (!e) throw new Error("No DWF document is loaded.");
    if (await e.render(), await e.render(), this.native !== e) throw new Error("DWF document changed during capture.");
    const n = [e.webglCanvas, e.canvas].filter((i) => {
      var r;
      const o = (r = i.ownerDocument.defaultView) == null ? void 0 : r.getComputedStyle(i);
      return o?.display !== "none" && o?.visibility !== "hidden";
    });
    return gs(n);
  }
}
function dl(t, e, n, i) {
  var r, o, s, a, l, c, u, h, d;
  const f = fl((r = t?.diagnostics) != null ? r : []), m = ((o = t?.pageData) != null ? o : []).map((g, y) => Qp(g, y));
  for (const g of (s = t?.pageData) != null ? s : []) f.push(...fl(g.diagnostics));
  const p = {
    parser: "dwf-viewer",
    nativeRenderer: "dwf-viewer",
    dwfKind: t?.kind,
    packageEntries: (l = (a = t?.packageEntries) == null ? void 0 : a.length) != null ? l : 0,
    resources: (u = (c = t?.resources) == null ? void 0 : c.length) != null ? u : 0,
    pageKinds: o0(((h = t?.pageData) != null ? h : []).map((g) => g.kind)),
    pageNames: ((d = t?.pages) != null ? d : []).map((g) => g.name)
  };
  return Uc({
    format: n,
    sourceName: e,
    layers: {},
    blocks: {},
    pages: m,
    entities: Gm(m),
    metadata: p,
    warnings: a0(f),
    raw: i ? t : void 0
  });
}
function Qp(t, e) {
  const n = Jp(t, e);
  return {
    index: e,
    name: t.name || t.sourcePath || `${e + 1}`,
    width: t.width || 1e3,
    height: t.height || 1e3,
    entities: n
  };
}
function Jp(t, e) {
  return t.kind === "w2d-text" ? t.primitives.flatMap((n, i) => e0(n, e, i)) : t.kind === "image" ? [{ type: "DWF_IMAGE_PAGE", kind: "image", pageIndex: e, width: t.width, height: t.height, imageSource: t.sourcePath }] : t.kind === "w3d-model" ? t.model.meshes.map((n, i) => ({
    id: n.id,
    type: "W3D_MESH",
    kind: "solid",
    pageIndex: e,
    color: n.color ? s0(n.color) : void 0,
    name: n.name || `mesh-${i + 1}`,
    raw: { vertexCount: n.vertexCount, triangleCount: n.triangleCount, materialId: n.materialId }
  })) : t.kind === "xps-fixed-page" ? [{ type: "XPS_FIXED_PAGE", kind: "viewport", pageIndex: e, width: t.width, height: t.height, raw: { sourcePath: t.sourcePath } }] : [{ type: "DWF_PAGE", kind: "viewport", pageIndex: e, width: t.width, height: t.height, raw: { sourcePath: t.sourcePath } }];
}
function e0(t, e, n) {
  const i = {
    id: `dwf-${e}-${n}`,
    pageIndex: e,
    color: t.stroke,
    fillColor: t.fill,
    lineweight: t.lineWidth,
    raw: { matrix: t.matrix }
  };
  if (t.type === "polyline" || t.type === "polygon")
    return [{
      ...i,
      type: t.type === "polygon" ? "DWF_POLYGON" : "DWF_POLYLINE",
      kind: "polyline",
      vertices: t0(t.points),
      isClosed: t.type === "polygon"
    }];
  if (t.type === "path")
    return [{ ...i, type: "DWF_PATH", kind: "path", commands: t.commands }];
  if (t.type === "text")
    return [{
      ...i,
      type: "DWF_TEXT",
      kind: "text",
      insertionPoint: { x: t.x, y: t.y, z: 0 },
      text: t.text,
      textHeight: t.size
    }];
  if (t.type === "rect") {
    const r = t.x, o = t.y, s = t.width, a = t.height;
    return [{
      ...i,
      type: "DWF_RECT",
      kind: "polyline",
      isClosed: !0,
      vertices: [
        { x: r, y: o, z: 0 },
        { x: r + s, y: o, z: 0 },
        { x: r + s, y: o + a, z: 0 },
        { x: r, y: o + a, z: 0 }
      ]
    }];
  }
  return [];
}
function t0(t) {
  const e = [];
  for (let n = 0; n + 1 < t.length; n += 2) e.push({ x: t[n], y: t[n + 1], z: 0 });
  return e;
}
function fl(t) {
  return t.filter((e) => e.level !== "info").map((e) => `${e.code}: ${e.message}${e.source ? ` (${e.source})` : ""}`);
}
function ml(t, e) {
  return e === "dwf" || e === "dwfx" || e === "xps" ? e : t === "dwf" || t === "dwfx" || t === "xps" ? t : "dwf";
}
function n0(t) {
  if (t.dwfWasmUrl) return t.dwfWasmUrl;
  if (typeof document > "u") return;
  const e = t.wasmPath ? new URL(r0(t.wasmPath), document.baseURI).href : new URL("wasm/", document.baseURI).href;
  return new URL("dwfv-render.wasm", e).href;
}
function pl(t) {
  var e;
  if (t.dwfBackground) return t.dwfBackground;
  const n = t.canvasOptions;
  return (e = n?.background) != null ? e : "#05070d";
}
function bs(t) {
  var e, n, i;
  const r = t;
  return r.colorMode !== "monochrome" ? void 0 : ((e = r.monochromeColor) == null ? void 0 : e.trim()) || ((i = (n = r.canvasOptions) == null ? void 0 : n.foreground) == null ? void 0 : i.trim()) || "#ffffff";
}
function lu(t) {
  var e, n;
  const i = t.canvasOptions;
  return { contrastMode: (e = i?.contrastMode) != null ? e : "adaptive", minColorContrast: (n = i?.minColorContrast) != null ? n : 2.4 };
}
function i0(t, e, n) {
  var i, r;
  const o = bs(t);
  return {
    ...cu(t, e, n),
    maxDevicePixelRatio: (i = t.dwfMaxDevicePixelRatio) != null ? i : 2,
    maxCanvasPixels: (r = t.dwfMaxCanvasPixels) != null ? r : 16777216,
    ...o ? { monochromeColor: o } : {}
  };
}
function cu(t, e, n) {
  var i, r, o, s, a;
  const l = bs(t);
  return {
    wasmUrl: e,
    preferWebgl: (i = t.dwfPreferWebgl) != null ? i : !0,
    preferWasm: (r = t.dwfPreferWasm) != null ? r : !0,
    background: n,
    ...lu(t),
    maxGpuCacheBytes: (o = t.dwfMaxGpuCacheBytes) != null ? o : 160 * 1024 * 1024,
    maxCachedScenes: (s = t.dwfMaxCachedScenes) != null ? s : 2,
    lineWeightMode: (a = t.dwfLineWeightMode) != null ? a : "adaptive",
    minStrokeCssPx: t.dwfMinStrokeCssPx,
    maxOverviewStrokeCssPx: t.dwfMaxOverviewStrokeCssPx,
    minTextCssPx: t.dwfMinTextCssPx,
    minFilledAreaCssPx: t.dwfMinFilledAreaCssPx,
    ...l ? { monochromeColor: l } : {}
  };
}
function wi(t, e, n) {
  typeof n == "number" && Number.isFinite(n) && (t[e] = n);
}
function r0(t) {
  return t.endsWith("/") ? t : `${t}/`;
}
function s0(t) {
  const [e, n, i] = t.map((r) => Math.max(0, Math.min(255, Math.round(r * 255))));
  return `#${Er(e)}${Er(n)}${Er(i)}`;
}
function Er(t) {
  return t.toString(16).padStart(2, "0");
}
function o0(t) {
  var e;
  const n = {};
  for (const i of t) n[i] = ((e = n[i]) != null ? e : 0) + 1;
  return n;
}
function a0(t) {
  return Array.from(new Set(t));
}
function l0(t = {}) {
  return new Tm([
    new Bm(t),
    new Tp(t),
    new Kp(t)
  ]);
}
const uu = [
  "block-attributes",
  "native-table",
  "data-table",
  "xdata",
  "xrecord",
  "text-table"
], c0 = uu.filter((t) => t !== "xdata" && t !== "xrecord"), u0 = 1e6;
function h0(t, e = {}) {
  var n;
  const i = d0(e), r = {
    document: t,
    options: i,
    tables: [],
    warnings: [],
    visitedEntities: 0,
    seenEntities: /* @__PURE__ */ new WeakSet(),
    emittedRows: 0,
    stopped: !1
  };
  if (i.sources.has("block-attributes") && Zt(r, m0(r)), i.sources.has("native-table"))
    for (const l of p0(r)) Zt(r, l);
  if (i.sources.has("data-table"))
    for (const l of b0(r)) Zt(r, l);
  if (i.sources.has("xdata"))
    for (const l of x0(r)) Zt(r, l);
  if (i.sources.has("xrecord"))
    for (const l of w0(r)) Zt(r, l);
  if (i.sources.has("text-table") && i.textTables !== !1)
    for (const l of v0(r)) Zt(r, l);
  !["dwg", "dxf"].includes(t.format) && r.tables.length === 0 && r.warnings.push({
    code: "unsupported-format",
    message: `${t.format.toUpperCase()} does not expose a normalized component/property model for BOM extraction.`
  });
  const o = {};
  for (const l of r.tables) o[l.source] = ((n = o[l.source]) != null ? n : 0) + 1;
  const s = r.tables.filter((l) => l.source === "block-attributes"), a = Qr([
    ...r.warnings,
    ...r.tables.flatMap((l) => l.warnings)
  ]);
  return {
    schemaVersion: 1,
    sourceName: t.sourceName,
    format: t.format,
    tables: r.tables,
    summary: {
      tableCount: r.tables.length,
      rowCount: r.tables.reduce((l, c) => l + c.rows.length, 0),
      sourceCounts: o,
      blockItemCount: s.reduce((l, c) => l + c.rows.length, 0),
      blockQuantity: s.reduce(
        (l, c) => c.rows.reduce((u, h) => {
          var d;
          return fu(u, (d = h.quantity) != null ? d : 1);
        }, l),
        0
      )
    },
    warnings: a
  };
}
function d0(t) {
  var e, n, i;
  return {
    sources: new Set((n = (e = t.sources) == null ? void 0 : e.filter((r) => uu.includes(r))) != null ? n : c0),
    textTables: (i = t.textTables) != null ? i : "auto",
    recursiveBlocks: t.recursiveBlocks !== !1,
    aggregateBlocks: t.aggregateBlocks !== !1,
    includeInvisible: t.includeInvisible !== !1,
    includePaperSpace: t.includePaperSpace === !0,
    includeAnonymousBlocks: t.includeAnonymousBlocks === !0,
    maxDepth: Kt(t.maxDepth, 16, 1, 128),
    maxEntities: Kt(t.maxEntities, 25e4, 1, 2e6),
    maxRows: Kt(t.maxRows, 1e5, 1, 1e6),
    maxCells: Kt(t.maxCells, 1e6, 1, 5e6),
    minTextTableRows: Kt(t.minTextTableRows, 3, 2, 100),
    minTextTableColumns: Kt(t.minTextTableColumns, 2, 2, 100),
    textRowTolerance: xl(t.textRowTolerance),
    textColumnTolerance: xl(t.textColumnTolerance)
  };
}
function Zt(t, e) {
  if (!e || e.rows.length === 0) return;
  e.warnings = Qr(e.warnings);
  const n = t.options.maxRows - t.emittedRows;
  if (n <= 0) {
    f0(t, e.source);
    return;
  }
  if (e.rows.length > n) {
    e.rows = e.rows.slice(0, n);
    const i = {
      code: "max-rows",
      source: e.source,
      message: `BOM extraction stopped at the configured ${t.options.maxRows.toLocaleString()} row limit.`
    };
    e.warnings.push(i), t.warnings.push(i), t.stopped = !0;
  }
  e.warnings = Qr(e.warnings), t.emittedRows += e.rows.length, t.tables.push(e);
}
function Ut(t, e = 0) {
  return Math.max(0, t.options.maxRows - t.emittedRows - e);
}
function f0(t, e) {
  t.stopped || (t.stopped = !0, t.warnings.push({
    code: "max-rows",
    source: e,
    message: `BOM extraction stopped at the configured ${t.options.maxRows.toLocaleString()} row limit.`
  }));
}
function m0(t) {
  const e = [], n = /* @__PURE__ */ new Map(), i = ys(t.document, t.options.includePaperSpace), r = (p, g, y, b) => {
    var x;
    if (t.stopped || !Ki(p, t.options) || !Qi(t, "block-attributes", p) || p.kind !== "insert" && !/^(INSERT|MINSERT)$/i.test(p.type)) return;
    const w = qe((x = p.blockName) != null ? x : p.name) || "(unnamed block)", v = qe(p.effectiveBlockName) || w;
    if (A0(w) || /^\*/.test(w) && !T0(w) && !t.options.includeAnonymousBlocks && v === w) return;
    const C = E0(t.document.blocks, w), M = k0(p, C, t.warnings), E = I0(p.insertRowCount, p.insertColumnCount), T = qr(g, E), L = Object.fromEntries(Object.keys(M).map((I) => [xs(I), I])), N = {
      blockName: w,
      effectiveName: v,
      attributes: F0(M),
      attributeLabels: L,
      quantity: T,
      layers: new Set(p.layer ? [p.layer] : []),
      handles: new Set(p.handle ? [p.handle] : [])
    };
    if (t.options.aggregateBlocks) {
      const I = Zr([v.toLocaleUpperCase(), N.attributes]), _ = n.get(I);
      if (_) {
        _.quantity = qr(_.quantity, T, !0);
        for (const A of N.layers) _.layers.add(A);
        for (const A of N.handles) _.handles.add(A);
      } else
        n.set(I, N);
    } else
      e.push(N);
    if (!t.options.recursiveBlocks || !C) {
      t.options.recursiveBlocks && !C && w !== "(unnamed block)" && t.warnings.push({ code: "missing-block", source: "block-attributes", blockName: w, handle: p.handle, message: `Block definition ${w} is missing; the reference is still included.` });
      return;
    }
    if (b >= t.options.maxDepth) {
      t.warnings.push({ code: "max-depth", source: "block-attributes", blockName: w, message: `Stopped recursive block traversal at depth ${t.options.maxDepth}.` });
      return;
    }
    const S = C.name.toLocaleUpperCase();
    if (y.includes(S)) {
      t.warnings.push({ code: "cyclic-block", source: "block-attributes", blockName: w, message: `Skipped cyclic block reference ${[...y, S].join(" → ")}.` });
      return;
    }
    for (const I of C.entities) r(I, T, [...y, S], b + 1);
  };
  for (const p of i) r(p, 1, [], 0);
  const o = t.options.aggregateBlocks ? [...n.values()] : e, s = Ut(t), a = o.slice(0, s);
  if (a.length === 0) return;
  const l = /* @__PURE__ */ new Map();
  for (const p of a)
    for (const [g, y] of Object.entries(p.attributeLabels)) l.has(g) || l.set(g, y);
  const c = [...l.entries()].sort(([p], [g]) => p.localeCompare(g)), u = /* @__PURE__ */ new Set(["item", "block", "quantity", "layers"]), h = c.map(([p, g]) => ({
    key: Gn(fn(g), u),
    label: g,
    dataType: "string",
    sourceKey: p
  })), d = [
    { key: "item", label: "Item", dataType: "string" },
    { key: "block", label: "Source block", dataType: "string" },
    { key: "quantity", label: "Quantity", dataType: "number" },
    { key: "layers", label: "Layers", dataType: "string" },
    ...h
  ], f = a.sort((p, g) => p.effectiveName.localeCompare(g.effectiveName, void 0, { numeric: !0 })).map((p, g) => {
    var y;
    const b = {
      item: p.effectiveName,
      block: p.blockName,
      quantity: p.quantity,
      layers: [...p.layers].sort().join(", ")
    };
    for (const x of h) b[x.key] = (y = p.attributes[x.sourceKey]) != null ? y : "";
    return {
      id: `block-${g + 1}`,
      cells: b,
      quantity: p.quantity,
      sourceHandles: [...p.handles],
      blockName: p.blockName,
      effectiveBlockName: p.effectiveName,
      layer: [...p.layers].sort().join(", ")
    };
  }), m = [];
  return a.length < o.length && m.push({
    code: "max-rows",
    source: "block-attributes",
    message: `Block BOM rows were capped at the configured ${t.options.maxRows.toLocaleString()} row limit.`
  }), { id: "block-attributes", name: "Block attributes", source: "block-attributes", confidence: 1, columns: d, rows: f, warnings: m };
}
function p0(t) {
  var e, n;
  const i = [], r = hu(t.document, t.options.includePaperSpace);
  let o = 0, s = 0;
  for (const a of r) {
    if (t.stopped) break;
    const l = Ut(t, s);
    if (l <= 0) break;
    if (!Ki(a, t.options) || a.kind !== "table" && !/^(TABLE|ACAD_TABLE|ACDBTABLE)$/i.test(a.type)) continue;
    if (o += 1, !Qi(t, "native-table", a)) break;
    const c = a.table;
    if (!c || c.cells.length === 0) {
      const d = {
        code: "empty-native-table",
        source: "native-table",
        handle: a.handle,
        message: `Native table ${(e = a.handle) != null ? e : o} has no cached cells. Modern TABLECONTENT or its external DataLink may not be exposed by the DWG parser.`
      };
      t.warnings.push(d);
      continue;
    }
    const u = [];
    if (c.cells.length > t.options.maxCells) {
      const d = {
        code: "max-cells",
        source: "native-table",
        handle: a.handle,
        message: `Native table cells were capped at ${t.options.maxCells.toLocaleString()} values.`
      };
      u.push(d);
    }
    const h = g0(
      a,
      o,
      (n = t.document.dataLinks) != null ? n : [],
      u,
      l,
      t.options.maxCells
    );
    h.rows.length > 0 && (s += h.rows.length, i.push(h));
  }
  return i;
}
function g0(t, e, n, i, r, o) {
  var s, a, l, c;
  const u = t.table, h = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), f = Math.max(1, Math.min(o, r + 2));
  let m = 0, p = 0;
  for (let X = 0; X < u.cells.length && X < o; X += 1) {
    const $ = u.cells[X];
    if (!yl($.row) || !yl($.column)) {
      m += 1;
      continue;
    }
    if (!h.has($.row) && h.size >= f) {
      p += 1;
      continue;
    }
    const O = (s = h.get($.row)) != null ? s : /* @__PURE__ */ new Map();
    (!O.has($.column) || !((a = O.get($.column)) != null && a.text) && $.text) && O.set($.column, $), h.set($.row, O), Dn($) !== "" && d.add($.column);
  }
  m > 0 && i.push({
    code: "invalid-table-cell",
    source: "native-table",
    handle: t.handle,
    message: `Ignored ${m.toLocaleString()} native table cell${m === 1 ? "" : "s"} with invalid or extreme coordinates.`
  }), p > 0 && i.push({
    code: "max-rows",
    source: "native-table",
    handle: t.handle,
    message: `Native table rows were capped at the configured ${r.toLocaleString()} row limit.`
  });
  const g = [...h.keys()].sort((X, $) => X - $);
  let y = qe(u.name) || `Native table ${e}`, b = g[0];
  const x = b === void 0 ? void 0 : h.get(b);
  if (x) {
    const X = [...x.values()].filter(($) => Dn($) !== "");
    u.titleSuppressed !== !0 && X.length === 1 && g.length > 1 && (y = Dn(X[0]) || y, b = g[1]);
  }
  const w = Math.max(0, g.indexOf(b)), v = g[w], C = v === void 0 ? void 0 : h.get(v), M = g.slice(w + 1), E = u.headerSuppressed !== !0 && !!C && (u.headerSuppressed === !1 || D0(C, M.map((X) => h.get(X)))), T = E ? M : g.slice(w), L = T.slice(0, Math.min(r, o)), N = [...d].sort((X, $) => X - $), S = Math.max(1, Math.floor(o / Math.max(1, L.length))), I = N.slice(0, S);
  T.length > L.length && i.push({
    code: "max-rows",
    source: "native-table",
    handle: t.handle,
    message: `Native table rows were capped at the configured ${r.toLocaleString()} row limit.`
  }), I.length < N.length && i.push({
    code: "max-cells",
    source: "native-table",
    handle: t.handle,
    message: `Native table output was capped at ${o.toLocaleString()} cells.`
  });
  const _ = /* @__PURE__ */ new Set(), A = I.map((X, $) => {
    const O = (E ? Dn(C?.get(X)) : "") || `Column ${$ + 1}`;
    return {
      key: Gn(fn(O), _),
      label: O,
      dataType: ws(L.map((G) => {
        var Z;
        return Kr((Z = h.get(G)) == null ? void 0 : Z.get(X));
      })),
      sourceKey: String(X)
    };
  }), z = [];
  for (const X of L) {
    if (z.length >= r) break;
    const $ = h.get(X), O = {};
    let G = !1;
    for (const Z of A) {
      const te = $.get(Number(Z.sourceKey)), re = Kr(te);
      O[Z.key] = re, re !== "" && (G = !0);
    }
    G && z.push({ id: `native-${(l = t.handle) != null ? l : e}-${X}`, cells: O, sourceHandles: t.handle ? [t.handle] : void 0 });
  }
  const R = u.dataLinkHandle ? n.find((X) => W0(X.handle, u.dataLinkHandle)) : void 0;
  return u.dataLinkHandle && !R && i.push({
    code: "external-data-unavailable",
    source: "native-table",
    handle: t.handle,
    message: `Table references DataLink ${u.dataLinkHandle}, but no link metadata or external workbook was embedded. Cached cells are returned without network access.`
  }), {
    id: `native-table-${(c = t.handle) != null ? c : e}`,
    name: y,
    source: "native-table",
    confidence: 1,
    columns: A,
    rows: z,
    handle: t.handle,
    dataLink: R,
    warnings: i
  };
}
function b0(t) {
  var e, n;
  const i = [];
  let r = 0;
  for (let o = 0; o < ((n = (e = t.document.dataTables) == null ? void 0 : e.length) != null ? n : 0); o += 1) {
    const s = Ut(t, r);
    if (t.stopped || s <= 0) break;
    const a = y0(
      t.document.dataTables[o],
      o,
      s,
      t.options.maxCells
    );
    a.rows.length > 0 && (r += a.rows.length, i.push(a));
  }
  return i;
}
function y0(t, e, n, i) {
  var r, o, s;
  const a = t.columns.slice(0, i);
  let l = 0;
  for (const m of a) l = Math.max(l, m.values.length);
  const c = a.length > 0 ? Math.min(n, i, l) : 0, u = /* @__PURE__ */ new Set(), h = a.map((m, p) => ({
    key: Gn(fn(m.name || `Column ${p + 1}`), u),
    label: m.name || `Column ${p + 1}`,
    dataType: R0(m.values, c),
    sourceKey: String(p)
  })), d = [];
  for (let m = 0; m < c; m += 1) {
    const p = {};
    let g = !1;
    for (let y = 0; y < h.length; y += 1) {
      const b = jn((r = a[y]) == null ? void 0 : r.values[m]);
      p[h[y].key] = b, b !== "" && (g = !0);
    }
    g && d.push({ id: `data-${(o = t.handle) != null ? o : e}-${m}`, cells: p, sourceHandles: t.handle ? [t.handle] : void 0 });
  }
  const f = [];
  return (a.length < t.columns.length || i < Math.min(n, l)) && f.push({
    code: "max-cells",
    source: "data-table",
    handle: t.handle,
    message: `DataTable columns and values per column were capped at ${i.toLocaleString()} entries.`
  }), c < Math.min(i, l) && f.push({
    code: "max-rows",
    source: "data-table",
    handle: t.handle,
    message: "DataTable rows were capped at the configured BOM row limit."
  }), {
    id: `data-table-${(s = t.handle) != null ? s : e + 1}`,
    name: qe(t.name) || `Data table ${e + 1}`,
    source: "data-table",
    confidence: 1,
    columns: h,
    rows: d,
    handle: t.handle,
    warnings: f
  };
}
function x0(t) {
  var e, n, i;
  const r = /* @__PURE__ */ new Map();
  for (const l of hu(t.document, t.options.includePaperSpace)) {
    if (t.stopped || !Qi(t, "xdata", l)) break;
    if (Ki(l, t.options))
      for (let c = 0; c < ((n = (e = l.xdata) == null ? void 0 : e.length) != null ? n : 0); c += 1) {
        const u = l.xdata[c];
        if (u.entries.length === 0) continue;
        const h = qe(u.appName) || "Unscoped XDATA", d = (i = r.get(h)) != null ? i : [];
        d.push({ entity: l, group: u, sequence: c }), r.set(h, d);
      }
  }
  const o = [], s = /* @__PURE__ */ new Set();
  let a = 0;
  for (const [l, c] of r) {
    const u = Ut(t, a);
    if (u <= 0) break;
    const h = c.slice(0, u), d = h.map(({ group: w }) => N0(w)), f = [...new Set(d.flatMap((w) => Object.keys(w)))].sort((w, v) => w.localeCompare(v, void 0, { numeric: !0 })), m = /* @__PURE__ */ new Set(["entity", "type", "block", "layer"]), p = f.map((w) => ({
      key: Gn(fn(w), m),
      label: w,
      dataType: ws(d.map((v) => {
        var C;
        return (C = v[w]) != null ? C : "";
      })),
      sourceKey: w
    })), g = [
      { key: "entity", label: "Entity", dataType: "string" },
      { key: "type", label: "Type", dataType: "string" },
      { key: "block", label: "Block", dataType: "string" },
      { key: "layer", label: "Layer", dataType: "string" },
      ...p
    ], y = L0(`xdata-${fn(l)}`, s), b = h.map(({ entity: w, sequence: v }, C) => {
      var M, E, T, L, N;
      const S = {
        entity: (M = w.handle) != null ? M : String(C + 1),
        type: w.type,
        block: (T = (E = w.effectiveBlockName) != null ? E : w.blockName) != null ? T : "",
        layer: (L = w.layer) != null ? L : ""
      };
      for (const I of p) S[I.key] = (N = d[C][I.sourceKey]) != null ? N : "";
      return { id: `${y}-${C}-${v}`, cells: S, sourceHandles: w.handle ? [w.handle] : void 0 };
    }), x = [];
    h.length < c.length && x.push({ code: "max-rows", source: "xdata", message: "XDATA rows were capped at the configured BOM row limit." }), a += b.length, o.push({ id: y, name: l, source: "xdata", confidence: 1, columns: g, rows: b, warnings: x });
  }
  return o;
}
function w0(t) {
  var e, n, i, r, o, s, a;
  const l = [];
  let c = 0;
  for (let u = 0; u < ((n = (e = t.document.xrecords) == null ? void 0 : e.length) != null ? n : 0); u += 1) {
    const h = Ut(t, c);
    if (t.stopped || h <= 0) break;
    const d = t.document.xrecords[u];
    if (d.data.length === 0) continue;
    const f = Math.min(d.data.length, t.options.maxCells, h), m = [];
    t.options.maxCells < Math.min(d.data.length, h) && m.push({ code: "max-cells", source: "xrecord", handle: d.handle, message: `XRecord groups were capped at ${t.options.maxCells.toLocaleString()} values.` }), h < Math.min(d.data.length, t.options.maxCells) && m.push({ code: "max-rows", source: "xrecord", handle: d.handle, message: "XRecord rows were capped at the configured BOM row limit." });
    const p = [];
    for (let y = 0; y < f; y += 1) {
      const b = d.data[y];
      p.push({
        id: `xrecord-${(i = d.handle) != null ? i : u}-${y}`,
        cells: {
          index: y + 1,
          code: (r = b.code) != null ? r : "",
          value: jn(b.value)
        },
        sourceHandles: d.handle ? [d.handle] : void 0
      });
    }
    const g = (o = d.dictionaryPath) == null ? void 0 : o.join(" / ");
    l.push({
      id: `xrecord-${(s = d.handle) != null ? s : u + 1}`,
      name: g || d.entryName || `XRecord ${(a = d.handle) != null ? a : u + 1}`,
      source: "xrecord",
      confidence: 1,
      columns: [
        { key: "index", label: "#", dataType: "number" },
        { key: "code", label: "Group code", dataType: "mixed" },
        { key: "value", label: "Value", dataType: "mixed" }
      ],
      rows: p,
      handle: d.handle,
      warnings: m
    }), c += p.length;
  }
  return l;
}
function gl(t, e, n = Number.POSITIVE_INFINITY) {
  let i = 0, r = t.length;
  for (; i < r; ) {
    const s = i + r >>> 1;
    t[s].x < e ? i = s + 1 : r = s;
  }
  let o;
  for (const s of [i - 1, i]) {
    if (s < 0 || s >= t.length) continue;
    const a = Math.abs(t[s].x - e);
    a <= n && (!o || a < o.distance) && (o = { column: s, distance: a });
  }
  return o;
}
function v0(t) {
  var e, n, i, r, o, s, a;
  const l = /* @__PURE__ */ new Map();
  let c = 0;
  for (const f of ys(t.document, t.options.includePaperSpace)) {
    if (t.stopped || !Qi(t, "text-table", f)) break;
    if (!Ki(f, t.options) || !/^(TEXT|MTEXT)$/i.test(f.type)) continue;
    const m = (e = f.insertionPoint) != null ? e : f.startPoint, p = B0(f.text);
    if (!m || !p || !O0(f.rotation)) continue;
    if (c >= t.options.maxCells) {
      t.warnings.push({
        code: "max-cells",
        source: "text-table",
        message: `Text-table candidates were capped at ${t.options.maxCells.toLocaleString()} entities.`
      });
      break;
    }
    const g = (n = f.layer) != null ? n : "0", y = (i = l.get(g)) != null ? i : [];
    y.push({ entity: f, text: p, x: m.x, y: m.y, height: Math.max(1e-9, Math.abs((o = (r = f.textHeight) != null ? r : f.height) != null ? o : 1)) }), l.set(g, y), c += 1;
  }
  const u = [];
  let h = 0, d = 0;
  for (const [f, m] of l) {
    if (Ut(t, d) <= 0) break;
    if (m.length < t.options.minTextTableRows * t.options.minTextTableColumns) continue;
    const p = Rn(m.map((x) => x.height)) || 1, g = (s = t.options.textRowTolerance) != null ? s : p * 0.7, y = (a = t.options.textColumnTolerance) != null ? a : p * 2.2, b = C0(m, g);
    for (const x of M0(b, g)) {
      const w = Ut(t, d);
      if (w <= 0) break;
      const v = S0(x, f, y, t.options, h + 1, w);
      v && (h += 1, d += v.rows.length, u.push(v));
    }
  }
  return u;
}
function C0(t, e) {
  const n = [];
  for (const i of [...t].sort((r, o) => o.y - r.y || r.x - o.x)) {
    let r = n[n.length - 1];
    (!r || Math.abs(r.y - i.y) > e) && (r = { y: i.y, cells: [] }, n.push(r));
    const o = r.cells.length;
    r.cells.push(i), r.y = (r.y * o + i.y) / (o + 1);
  }
  return n.map((i) => ({ ...i, cells: i.cells.sort((r, o) => r.x - o.x) }));
}
function M0(t, e) {
  if (t.length < 2) return t.length ? [t] : [];
  const n = t.slice(1).map((s, a) => Math.abs(t[a].y - s.y)).filter((s) => s > e), i = Rn(n) || e * 2, r = Math.max(e * 5, i * 2.6), o = [[]];
  for (let s = 0; s < t.length; s += 1)
    s > 0 && Math.abs(t[s - 1].y - t[s].y) > r && o.push([]), o[o.length - 1].push(t[s]);
  return o;
}
function S0(t, e, n, i, r, o) {
  if (t.length < i.minTextTableRows || o <= 0) return;
  const s = t.slice(0, Math.max(i.minTextTableRows, o + 1)), a = [], l = s.flatMap((N) => N.cells).sort((N, S) => N.x - S.x);
  for (const N of l) {
    const S = a[a.length - 1];
    S && Math.abs(S.x - N.x) <= n ? (S.x = (S.x * S.count + N.x) / (S.count + 1), S.count += 1) : a.push({ x: N.x, count: 1 });
  }
  const c = a.filter((N) => N.count >= Math.max(2, Math.ceil(s.length * 0.45)));
  if (c.length < i.minTextTableColumns) return;
  const u = s.map((N) => {
    var S;
    const I = /* @__PURE__ */ new Map();
    for (const _ of N.cells) {
      const A = gl(c, _.x, n * 1.5);
      if (!A) continue;
      const z = (S = I.get(A.column)) != null ? S : [];
      z.push(_), I.set(A.column, z);
    }
    return I;
  }), h = u.reduce((N, S) => N + S.size, 0) / Math.max(1, s.length * c.length), d = s.flatMap((N) => N.cells.map((S) => {
    var I, _;
    return (_ = (I = gl(c, S.x)) == null ? void 0 : I.distance) != null ? _ : n;
  })), f = 1 - Math.min(1, (Rn(d) || 0) / Math.max(n, 1e-9)), m = c.map((N, S) => vi(u[0].get(S))), p = u.slice(1).flatMap((N) => c.map((S, I) => vi(N.get(I)))), g = _0(m, p), y = Rn(u.map((N) => N.size)) || c.length, b = 1 - Math.min(1, Rn(u.map((N) => Math.abs(N.size - y))) / Math.max(1, c.length)), x = $0(h * 0.42 + f * 0.28 + b * 0.15 + g * 0.15), w = i.textTables === !0 ? 0.48 : 0.82;
  if (x < w) return;
  const v = g >= 0.56 && s.length > i.minTextTableRows, C = /* @__PURE__ */ new Set(), M = c.map((N, S) => {
    const I = v ? m[S] || `Column ${S + 1}` : `Column ${S + 1}`, _ = u.slice(v ? 1 : 0).map((A) => zi(vi(A.get(S))));
    return { key: Gn(fn(I), C), label: I, dataType: ws(_), sourceKey: String(S) };
  }), E = u.slice(v ? 1 : 0), T = [];
  for (let N = 0; N < E.length && !(T.length >= o); N += 1) {
    const S = E[N], I = {}, _ = /* @__PURE__ */ new Set();
    let A = !1;
    for (const z of M) {
      const R = S.get(Number(z.sourceKey)), X = zi(vi(R));
      I[z.key] = X, X !== "" && (A = !0);
      for (const $ of R ?? []) $.entity.handle && _.add($.entity.handle);
    }
    A && T.push({ id: `text-${r}-${N}`, cells: I, sourceHandles: [..._] });
  }
  const L = [];
  return x < 0.82 && L.push({ code: "low-confidence-text-table", source: "text-table", message: `Text table reconstruction confidence is ${Math.round(x * 100)}%; verify column alignment before using it as a manufacturing BOM.` }), (T.length < E.length || s.length < t.length) && L.push({ code: "max-rows", source: "text-table", message: "Text table rows were capped at the configured BOM row limit." }), {
    id: `text-table-${r}`,
    name: e === "0" ? `Text table ${r}` : `${e} text table`,
    source: "text-table",
    confidence: x,
    columns: M,
    rows: T,
    warnings: L
  };
}
function k0(t, e, n) {
  var i, r;
  const o = /* @__PURE__ */ new Map(), s = (l, c) => {
    var u, h, d, f;
    const m = qe(l.attributeTag);
    if (!m) return;
    const p = xs(m), g = qe((u = l.text) != null ? u : l.value), y = o.get(p);
    y != null && y.instance && c && y.handle && y.handle !== l.handle && n.push({
      code: "duplicate-attribute",
      source: "block-attributes",
      blockName: t.blockName,
      handle: t.handle,
      message: `Duplicate attribute tag ${m} on block ${(d = (h = t.blockName) != null ? h : t.name) != null ? d : "(unnamed)"}. The last instance value is used.`
    }), (!y || c || g) && o.set(p, { label: (f = y?.label) != null ? f : m, value: g, handle: l.handle, instance: c });
  };
  for (const l of (i = e?.entities) != null ? i : []) /^ATTDEF$/i.test(l.type) && s(l, !1);
  const a = /* @__PURE__ */ new Set();
  for (const l of (r = t.attribs) != null ? r : [])
    l.handle && a.has(l.handle) || (l.handle && a.add(l.handle), s(l, !0));
  return Object.fromEntries([...o.values()].map(({ label: l, value: c }) => [l, c]));
}
function N0(t) {
  const e = {}, n = (i, r) => {
    if (i === null || typeof i == "string" || typeof i == "number" || typeof i == "boolean") {
      P0(e, r, i);
      return;
    }
    if (Array.isArray(i)) {
      i.forEach((o, s) => n(o, `${r}.${s + 1}`));
      return;
    }
    for (const [o, s] of Object.entries(i)) n(s, `${r}.${o}`);
  };
  return t.entries.forEach((i, r) => {
    const o = qe(i.name) || (i.code !== void 0 ? String(i.code) : `Value ${r + 1}`);
    n(i.value, o);
  }), e;
}
function P0(t, e, n) {
  let i = e, r = 2;
  for (; i in t; ) i = `${e} ${r++}`;
  t[i] = n;
}
function ys(t, e) {
  var n;
  const i = [...t.entities];
  if (e) for (const r of (n = t.pages) != null ? n : []) i.push(...r.entities);
  return du(i);
}
function hu(t, e) {
  const n = ys(t, e), i = /* @__PURE__ */ new Set();
  for (const r of Object.values(t.blocks))
    i.has(r) || (i.add(r), n.push(...r.entities));
  return du(n);
}
function du(t) {
  const e = [], n = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set();
  for (const r of t) {
    if (i.has(r)) continue;
    i.add(r);
    const o = qe(r.handle);
    o && n.has(o.toLocaleUpperCase()) || (o && n.add(o.toLocaleUpperCase()), e.push(r));
  }
  return e;
}
function Ki(t, e) {
  return !(!e.includeInvisible && t.isVisible === !1 || !e.includePaperSpace && t.isInPaperSpace === !0);
}
function Qi(t, e, n) {
  return t.seenEntities.has(n) || (t.seenEntities.add(n), t.visitedEntities += 1, t.visitedEntities <= t.options.maxEntities) ? !0 : (t.warnings.some((i) => i.code === "max-entities") || t.warnings.push({ code: "max-entities", source: e, message: `BOM traversal stopped at ${t.options.maxEntities.toLocaleString()} unique entities.` }), t.stopped = !0, !1);
}
function E0(t, e) {
  var n, i;
  return (i = (n = t[e]) != null ? n : t[e.toLocaleLowerCase()]) != null ? i : Object.values(t).find((r) => r.name.localeCompare(e, void 0, { sensitivity: "accent" }) === 0);
}
function A0(t) {
  return /^\*?(MODEL|PAPER)_SPACE(?:\d+)?$/i.test(t) || /^\$(MODEL|PAPER)_SPACE/i.test(t);
}
function T0(t) {
  return /^\*U/i.test(t);
}
function I0(t, e) {
  return qr(Xi(t), Xi(e));
}
function qr(t, e, n = !1) {
  const i = Xi(t), r = Xi(e);
  return n ? fu(i, r) : i > Number.MAX_SAFE_INTEGER / r ? Number.MAX_SAFE_INTEGER : i * r;
}
function fu(t, e) {
  const n = bl(t), i = bl(e);
  return n > Number.MAX_SAFE_INTEGER - i ? Number.MAX_SAFE_INTEGER : n + i;
}
function Xi(t) {
  return Number.isFinite(t) ? Math.max(1, Math.min(Number.MAX_SAFE_INTEGER, Math.trunc(t))) : t === Number.POSITIVE_INFINITY ? Number.MAX_SAFE_INTEGER : 1;
}
function bl(t) {
  return Number.isFinite(t) ? Math.max(0, Math.min(Number.MAX_SAFE_INTEGER, Math.trunc(t))) : t === Number.POSITIVE_INFINITY ? Number.MAX_SAFE_INTEGER : 0;
}
function xs(t) {
  return t.trim().toLocaleUpperCase();
}
function F0(t) {
  return Object.fromEntries(Object.entries(t).map(([e, n]) => [xs(e), n.trim()]).sort(([e], [n]) => e.localeCompare(n)));
}
function Zr(t) {
  return t === null || typeof t != "object" ? JSON.stringify(t) : Array.isArray(t) ? `[${t.map(Zr).join(",")}]` : `{${Object.entries(t).sort(([e], [n]) => e.localeCompare(n)).map(([e, n]) => `${JSON.stringify(e)}:${Zr(n)}`).join(",")}}`;
}
function fn(t) {
  return t.trim().toLocaleLowerCase().replace(/[^\p{L}\p{N}]+/gu, "_").replace(/^_+|_+$/g, "") || "column";
}
function Gn(t, e) {
  let n = t, i = 2;
  for (; e.has(n); ) n = `${t}_${i++}`;
  return e.add(n), n;
}
function L0(t, e) {
  let n = t, i = 2;
  for (; e.has(n); ) n = `${t}-${i++}`;
  return e.add(n), n;
}
function yl(t) {
  return Number.isSafeInteger(t) && t >= 0 && t <= u0;
}
function Dn(t) {
  return t ? qe(t.text) || qe(jn(t.value)) : "";
}
function Kr(t) {
  if (!t) return "";
  const e = jn(t.value);
  return e === "" ? zi(t.text) : e;
}
function D0(t, e) {
  const n = [...t.values()].map(Dn).filter(Boolean);
  if (n.length < 2 || new Set(n.map((s) => s.toLocaleUpperCase())).size !== n.length) return !1;
  const i = n.filter((s) => typeof zi(s) == "string").length / n.length, r = e.slice(0, 12).flatMap((s) => [...s.values()].map(Kr)).filter((s) => s !== ""), o = r.filter((s) => typeof s == "number" || typeof s == "boolean").length / Math.max(1, r.length);
  return i >= 0.8 && (o >= 0.15 || n.some(mu));
}
function _0(t, e) {
  const n = t.filter((a) => a !== "");
  if (n.length < 2) return 0;
  const i = new Set(n.map((a) => String(a).toLocaleUpperCase())).size / n.length, r = n.filter((a) => typeof a == "string").length / n.length, o = n.filter((a) => mu(String(a))).length / n.length, s = e.filter((a) => a !== "" && (typeof a == "number" || typeof a == "boolean")).length / Math.max(1, e.filter((a) => a !== "").length);
  return Math.min(1, i * 0.25 + r * 0.25 + o * 0.3 + s * 0.2);
}
function mu(t) {
  return /^(item|part|part\s*no|number|no\.?|name|description|material|qty|quantity|count|unit|规格|型号|名称|材料|数量|序号|代号|图号)$/i.test(t.trim());
}
function ws(t) {
  const e = new Set(t.filter((n) => n !== "" && n !== null).map((n) => typeof n));
  return e.size === 0 || e.size === 1 && e.has("string") ? "string" : e.size === 1 && e.has("number") ? "number" : e.size === 1 && e.has("boolean") ? "boolean" : "mixed";
}
function R0(t, e) {
  const n = /* @__PURE__ */ new Set(), i = Math.min(t.length, e);
  for (let r = 0; r < i; r += 1) {
    const o = jn(t[r]);
    if (o !== "" && o !== null && n.add(typeof o), n.size > 1) return "mixed";
  }
  return n.size === 0 || n.has("string") ? "string" : n.has("number") ? "number" : n.has("boolean") ? "boolean" : "mixed";
}
function jn(t) {
  if (t == null) return t ?? "";
  if (typeof t == "string" || typeof t == "number" || typeof t == "boolean") return t;
  try {
    return JSON.stringify(t);
  } catch {
    return String(t);
  }
}
function zi(t) {
  const e = qe(t);
  if (!e) return "";
  if (/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i.test(e)) {
    const n = Number(e);
    if (Number.isFinite(n)) return n;
  }
  return /^(true|false)$/i.test(e) ? e.toLocaleLowerCase() === "true" : e;
}
function B0(t) {
  return qe(t).replace(/\\P/gi, " ").replace(/\{\\[^;{}]+;([^{}]*)\}/g, "$1").replace(/%%[dpc]/gi, " ").replace(/\s+/g, " ").trim();
}
function vi(t) {
  return (t ?? []).sort((e, n) => e.x - n.x).map((e) => e.text).join(" ").trim();
}
function O0(t) {
  if (!Number.isFinite(t)) return !0;
  const e = Math.abs(Number(t) % Math.PI);
  return Math.min(e, Math.abs(Math.PI - e)) <= 0.06;
}
function Rn(t) {
  const e = t.filter(Number.isFinite).sort((i, r) => i - r);
  if (e.length === 0) return 0;
  const n = Math.floor(e.length / 2);
  return e.length % 2 ? e[n] : (e[n - 1] + e[n]) / 2;
}
function $0(t) {
  return Math.round(Math.max(0, Math.min(1, t)) * 1e3) / 1e3;
}
function W0(t, e) {
  return !!t && !!e && t.trim().toLocaleUpperCase() === e.trim().toLocaleUpperCase();
}
function qe(t) {
  return typeof t == "string" || typeof t == "number" ? String(t).trim() : "";
}
function xl(t) {
  const e = Number(t);
  return Number.isFinite(e) && e > 0 ? e : void 0;
}
function Kt(t, e, n, i) {
  const r = Number(t);
  return Number.isFinite(r) ? Math.max(n, Math.min(i, Math.trunc(r))) : e;
}
function Qr(t) {
  var e, n, i;
  const r = [], o = /* @__PURE__ */ new Set();
  for (const s of t) {
    const a = [s.code, (e = s.source) != null ? e : "", (n = s.handle) != null ? n : "", (i = s.blockName) != null ? i : "", s.message].join("\0");
    o.has(a) || (o.add(a), r.push(s));
  }
  return r;
}
const Jr = "cadColorMode", Ii = "cadMonochromeColor";
function U0(t, e = {}) {
  var n;
  const i = (n = e.mode) != null ? n : "source", r = vs(t), o = pu(e.monochromeColor);
  if (r.mode === i && r.monochromeColor === o)
    return t;
  const s = { ...t.metadata };
  return i === "monochrome" ? (s[Jr] = i, o ? s[Ii] = o : delete s[Ii]) : (delete s[Jr], delete s[Ii]), { ...t, metadata: s };
}
function vs(t) {
  const e = t?.metadata, n = e?.[Jr] === "monochrome" ? "monochrome" : "source", i = pu(e?.[Ii]);
  return i ? { mode: n, monochromeColor: i } : { mode: n };
}
function pu(t) {
  return typeof t != "string" ? void 0 : t.trim() || void 0;
}
class Be {
  /**
   * Converts an unsigned byte to a signed byte as used in SHX format.
   * Values > 127 are converted to their signed equivalent (-128 to -1).
   * @param value - The unsigned byte value to convert
   * @returns The signed byte value
   */
  static byteToSByte(e) {
    return (e & 127) - (e & 128 ? 128 : 0);
  }
  /**
   * Creates a new ShxFileReader instance.
   * @param arraybuffer - The ArrayBuffer to read from
   */
  constructor(e) {
    this.position = 0, this.data = new DataView(e);
  }
  /**
   * Reads a specified number of bytes from the current position.
   * @param length - Number of bytes to read (optional)
   * @returns A Uint8Array containing the read bytes
   * @throws Error if reading beyond buffer bounds
   */
  readBytes(e = 1) {
    this.data.byteLength < this.position + e && this.throwOutOfRangeError(this.position + e);
    const n = new Uint8Array(this.data.buffer, this.position, e);
    return this.position += e, n;
  }
  /**
   * Skips a specified number of bytes from the current position.
   * @param length - Number of bytes to skip
   * @throws Error if skipping beyond buffer bounds
   */
  skip(e) {
    this.data.byteLength < this.position + e && this.throwOutOfRangeError(this.position + e), this.position += e;
  }
  /**
   * Reads an unsigned 8-bit integer.
   * @returns The read uint8 value
   * @throws Error if reading beyond buffer bounds
   */
  readUint8() {
    this.data.byteLength < this.position + 1 && this.throwOutOfRangeError(this.position + 1);
    const e = this.data.getUint8(this.position);
    return this.position += 1, e;
  }
  /**
   * Reads a signed 8-bit integer.
   * @returns The read int8 value
   * @throws Error if reading beyond buffer bounds
   */
  readInt8() {
    this.data.byteLength < this.position + 1 && this.throwOutOfRangeError(this.position + 1);
    const e = this.data.getInt8(this.position);
    return this.position += 1, e;
  }
  /**
   * Reads an unsigned 16-bit integer.
   * @param littleEndian If false, a big-endian value should be read.
   * @returns The read uint16 value
   * @throws Error if reading beyond buffer bounds
   */
  readUint16(e = !0) {
    this.data.byteLength < this.position + 2 && this.throwOutOfRangeError(this.position + 2);
    const n = this.data.getUint16(this.position, e);
    return this.position += 2, n;
  }
  /**
   * Reads a signed 16-bit integer.
   * @returns The read int16 value
   * @throws Error if reading beyond buffer bounds
   */
  readInt16() {
    this.data.byteLength < this.position + 2 && this.throwOutOfRangeError(this.position + 2);
    const e = this.data.getInt16(this.position, !0);
    return this.position += 2, e;
  }
  /**
   * Reads an unsigned 32-bit integer.
   * @returns The read uint32 value
   * @throws Error if reading beyond buffer bounds
   */
  readUint32() {
    this.data.byteLength < this.position + 4 && this.throwOutOfRangeError(this.position + 4);
    const e = this.data.getUint32(this.position, !0);
    return this.position += 4, e;
  }
  /**
   * Reads a signed 32-bit integer.
   * @returns The read int32 value
   * @throws Error if reading beyond buffer bounds
   */
  readInt32() {
    this.data.byteLength < this.position + 4 && this.throwOutOfRangeError(this.position + 4);
    const e = this.data.getInt32(this.position, !0);
    return this.position += 4, e;
  }
  /**
   * Reads a 32-bit floating point number.
   * @returns The read float32 value
   * @throws Error if reading beyond buffer bounds
   */
  readFloat32() {
    this.data.byteLength < this.position + 4 && this.throwOutOfRangeError(this.position + 4);
    const e = this.data.getFloat32(this.position, !0);
    return this.position += 4, e;
  }
  /**
   * Reads a 64-bit floating point number.
   * @returns The read float64 value
   * @throws Error if reading beyond buffer bounds
   */
  readFloat64() {
    this.data.byteLength < this.position + 8 && this.throwOutOfRangeError(this.position + 8);
    const e = this.data.getFloat64(this.position, !0);
    return this.position += 8, e;
  }
  /**
   * Sets the current read position in the buffer.
   * @param position - The new position to set
   */
  setPosition(e) {
    this.data.byteLength < e && this.throwOutOfRangeError(e), this.position = e;
  }
  /**
   * Checks if the current position is at the end of the buffer.
   * @returns True if at the end of the buffer, false otherwise
   */
  isEnd() {
    return this.position === this.data.byteLength - 1;
  }
  /**
   * Gets the current position in the buffer.
   * @returns The current position
   */
  get currentPosition() {
    return this.position;
  }
  /**
   * Gets the total length of the buffer.
   * @returns The buffer length in bytes
   */
  get length() {
    return this.data.byteLength;
  }
  /**
   * Throws an error when attempting to read beyond buffer bounds.
   * @param position - The position that caused the error
   * @throws Error with details about the out of range access
   */
  throwOutOfRangeError(e) {
    throw new Error(
      `Position ${e} is out of range for the data length ${this.data.byteLength}!`
    );
  }
}
var ae = /* @__PURE__ */ ((t) => (t.SHAPES = "shapes", t.BIGFONT = "bigfont", t.UNIFONT = "unifont", t))(ae || {});
class X0 {
  parse(e) {
    const n = this.parseHeader(e).split(" "), i = n[1].toLocaleLowerCase();
    if (!Object.values(ae).includes(i))
      throw new Error(`Invalid font type: ${i}`);
    return {
      fileHeader: n[0],
      fontType: i,
      fileVersion: n[2]
    };
  }
  parseHeader(e) {
    let n = "", i = 0;
    for (; e.currentPosition < e.length - 2 && i < 1024; ) {
      const r = e.readUint8();
      if (r === 13) {
        const o = e.currentPosition, s = e.readUint8(), a = e.readUint8();
        if (s === 10 && a === 26)
          break;
        e.setPosition(o), n += String.fromCharCode(r);
      } else
        n += String.fromCharCode(r);
      i++;
    }
    return n.trim();
  }
}
const mn = 10, z0 = [13, 10, 0];
function gu(t, e) {
  if (e === 0) {
    t.orientation = "horizontal";
    return;
  }
  if (e === 2) {
    t.orientation = "horizontal", t.dualOrientation = !0;
    return;
  }
  t.orientation = "vertical";
}
function bu(t) {
  const e = {};
  for (const [n, i] of Object.entries(t))
    e[i] = n;
  return e;
}
function yu(t) {
  const e = t.indexOf(0);
  return e < 0 ? { name: null, bytecode: t } : { name: e > 0 ? new TextDecoder("ascii").decode(t.subarray(0, e)) : null, bytecode: t.subarray(e + 1) };
}
class Y0 {
  parse(e) {
    try {
      e.readBytes(4);
      const n = e.readInt16();
      if (n <= 0)
        throw new Error("Invalid shape count in font file");
      const i = [];
      for (let l = 0; l < n; l++) {
        const c = e.readUint16(), u = e.readUint16();
        u > 0 && i.push({ code: c, length: u });
      }
      const r = {};
      for (const l of i)
        try {
          const c = e.readBytes(l.length);
          c.length === l.length && (r[l.code] = c);
        } catch {
          console.warn(`Failed to read shape data for code ${l.code}`);
        }
      const o = {}, s = {};
      for (const [l, c] of Object.entries(r)) {
        const u = Number(l);
        if (u === 0) {
          o[u] = c;
          continue;
        }
        const { name: h, bytecode: d } = yu(c);
        o[u] = d, h && (s[h] = u);
      }
      const a = {
        data: o,
        names: Object.keys(s).length > 0 ? s : void 0,
        codeToName: Object.keys(s).length > 0 ? bu(s) : void 0,
        info: "",
        baseUp: 8,
        baseDown: 2,
        height: mn,
        width: mn,
        orientation: "horizontal",
        isExtended: !1
      };
      if (0 in o) {
        const l = o[0];
        try {
          const c = new TextDecoder().decode(l);
          let u = l.findIndex((h) => z0.includes(h));
          u >= 0 && (a.info = c.substring(0, u), u + 3 < l.length && (a.baseUp = l[u + 1], a.baseDown = l[u + 2], a.height = a.baseDown + a.baseUp, a.width = a.height, gu(a, l[u + 3])));
        } catch {
          console.warn("Failed to parse font info block");
        }
      }
      return a;
    } catch (n) {
      const i = n instanceof Error ? n.message : String(n);
      throw new Error(`Failed to parse shape font: ${i}`);
    }
  }
}
class H0 {
  parse(e) {
    try {
      e.readInt16();
      const n = e.readInt16(), i = e.readInt16();
      if (n <= 0)
        throw new Error("Invalid character count in font file");
      e.skip(i * 4);
      const r = [];
      for (let a = 0; a < n; a++) {
        const l = e.readUint16(), c = e.readUint16(), u = e.readUint32();
        (l !== 0 || c !== 0 || u !== 0) && r.push({ code: l, length: c, offset: u });
      }
      const o = {};
      for (const a of r)
        try {
          e.setPosition(a.offset);
          const l = e.readBytes(a.length);
          l.length === a.length && (o[a.code] = l);
        } catch {
          console.warn(`Failed to read bigfont data for code ${a.code}`);
        }
      const s = {
        data: o,
        info: "",
        baseUp: 8,
        baseDown: 2,
        height: mn,
        width: mn,
        orientation: "horizontal",
        isExtended: !1
      };
      if (0 in o) {
        const a = o[0];
        try {
          const l = this.utf8ArrayToStr(a);
          if (l.pos >= 0) {
            let c = l.text;
            for (; c.length > 0 && c.charCodeAt(c.length - 1) === 0; )
              c = c.slice(0, -1);
            s.info = c;
            const u = this.parseBigfontMetrics(a, l.pos + 1);
            u && Object.assign(s, u);
          }
        } catch {
          console.warn("Failed to parse bigfont info block");
        }
      }
      return s;
    } catch (n) {
      const i = n instanceof Error ? n.message : String(n);
      throw new Error(`Failed to parse big font: ${i}`);
    }
  }
  parseBigfontMetrics(e, n) {
    let i = n;
    for (; i < e.length && e[i] === 0; )
      i++;
    const r = e.length - i;
    if (r <= 0)
      return null;
    const o = (s) => s === 0 ? "horizontal" : "vertical";
    if (r >= 5) {
      const s = e[i++];
      i++;
      const a = o(e[i++]), l = e[i++];
      return {
        baseUp: s,
        baseDown: 0,
        height: s,
        width: l,
        orientation: a,
        isExtended: !0
      };
    }
    if (r === 4 && e[i + 1] === 0 && e[i + 3] > 0 && e[i + 3] !== e[i]) {
      const s = e[i++];
      i++;
      const a = o(e[i++]), l = e[i];
      return {
        baseUp: s,
        baseDown: 0,
        height: s,
        width: l,
        orientation: a,
        isExtended: !0
      };
    }
    if (r === 4) {
      const s = e[i++], a = e[i++], l = o(e[i++]);
      return {
        baseUp: s,
        baseDown: a,
        height: s + a,
        width: s + a,
        orientation: l,
        isExtended: !1
      };
    }
    if (r === 3) {
      const s = e[i++], a = e[i++], l = o(a), c = a === 2;
      return {
        baseUp: s,
        baseDown: 0,
        height: s,
        width: s,
        orientation: l,
        // Dual-orientation vertical bigfonts (modes=2) use composite bytecode.
        isExtended: c,
        verticalDualMode: c
      };
    }
    return null;
  }
  utf8ArrayToStr(e) {
    let n = "", i = 0;
    for (; i < e.length; ) {
      const r = e[i];
      switch (r >> 4) {
        case 0:
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
        case 6:
        case 7:
          n += String.fromCharCode(r);
          break;
        case 12:
        case 13: {
          const o = e[i++];
          n += String.fromCharCode((r & 31) << 6 | o & 63);
          break;
        }
        case 14: {
          const o = e[i++], s = e[i++];
          n += String.fromCharCode(
            (r & 15) << 12 | (o & 63) << 6 | (s & 63) << 0
          );
          break;
        }
      }
      if (n.charCodeAt(n.length - 1) === 0) break;
      i++;
    }
    return { text: n, pos: i };
  }
}
class V0 {
  parse(e) {
    try {
      const n = e.readInt32();
      if (n <= 0)
        throw new Error("Invalid character count in font file");
      const i = e.readInt16(), r = e.readBytes(i), o = {
        data: {},
        info: "",
        baseUp: 8,
        baseDown: 2,
        height: mn,
        width: mn,
        orientation: "horizontal",
        isExtended: !1
      };
      try {
        const l = new TextDecoder().decode(r);
        let c = l.indexOf("\0");
        c >= 0 && (o.info = l.substring(0, c), c + 3 < r.length && (o.baseUp = r[c + 1], o.baseDown = r[c + 2], o.height = o.baseUp + o.baseDown, o.width = o.height, gu(o, r[c + 3])));
      } catch {
        console.warn("Failed to parse unifont info block");
      }
      const s = {}, a = {};
      for (let l = 0; l < n - 1; l++)
        try {
          const c = e.readUint16(), u = e.readUint16();
          if (u > 0) {
            const h = e.readBytes(u);
            if (h.length === u) {
              const { name: d, bytecode: f } = yu(h);
              f.length > 0 && (s[c] = f, d && (a[d] = c));
            }
          }
        } catch {
          console.warn("Failed to read unifont character data");
          break;
        }
      return o.data = s, o.names = Object.keys(a).length > 0 ? a : void 0, o.codeToName = Object.keys(a).length > 0 ? bu(a) : void 0, o;
    } catch (n) {
      const i = n instanceof Error ? n.message : String(n);
      throw new Error(`Failed to parse unifont: ${i}`);
    }
  }
}
class G0 {
  static createParser(e) {
    switch (e) {
      case ae.SHAPES:
        return new Y0();
      case ae.BIGFONT:
        return new H0();
      case ae.UNIFONT:
        return new V0();
      default:
        throw new Error(`Unsupported font type: ${e}`);
    }
  }
}
const wl = 0.2;
class j0 {
  /**
   * Whether the aligned glyph should store the resolved advance as explicit.
   * When false, {@link ShxShape.hasExplicitAdvance} is preserved from the source glyph.
   */
  markAlignedAdvanceExplicit(e) {
    return !1;
  }
}
class Yi extends j0 {
  constructor(e = wl) {
    super(), this.cellWidthFactor = e;
  }
  /**
   * True when ink extends left of the glyph origin (UNIFONT center-cell encoding).
   */
  static isCenterOriginGlyph(e) {
    return e.bbox.minX < -1e-6;
  }
  /**
   * Resolves ink-based advance for a glyph at a scaled cell width.
   *
   * Left-origin glyphs (`minX >= 0`): `maxX + cellWidth * factor`.
   * Center-origin glyphs (`minX < 0`): advance to the right cell edge
   * (`max(maxX, cellWidth / 2)`) plus padding, so narrow centered punctuation
   * keeps trailing whitespace instead of colliding with the next glyph.
   */
  static computeAdvance(e, n, i = wl) {
    if (!e.polylines.some((s) => s.length >= 2))
      return n * i;
    const r = n * i, { maxX: o } = e.bbox;
    return Yi.isCenterOriginGlyph(e) ? Math.max(o, n / 2) + r : o + r;
  }
  resolve(e, n) {
    var i, r;
    return e.hasExplicitAdvance ? (i = (r = e.lastPoint) == null ? void 0 : r.x) != null ? i : 0 : Yi.computeAdvance(e, n, this.cellWidthFactor);
  }
  markAlignedAdvanceExplicit(e) {
    return !0;
  }
}
const qn = new Yi();
class ce {
  /**
   * Creates a new Point instance.
   * @param x - The x-coordinate (defaults to 0)
   * @param y - The y-coordinate (defaults to 0)
   */
  constructor(e = 0, n = 0) {
    this.x = e, this.y = n;
  }
  /**
   * Sets the coordinates of the point.
   * @param x - The new x-coordinate
   * @param y - The new y-coordinate
   * @returns The point instance for method chaining
   */
  set(e, n) {
    return this.x = e, this.y = n, this;
  }
  /**
   * Calculates the length (magnitude) of the vector from origin to this point.
   * @returns The length of the vector
   */
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  /**
   * Normalizes the point vector to have a length of 1.
   * @returns The point instance for method chaining
   */
  normalize() {
    const e = this.length();
    return e !== 0 && (this.x /= e, this.y /= e), this;
  }
  /**
   * Creates a new Point instance with the same coordinates.
   * @returns A new Point instance with the same x and y values
   */
  clone() {
    return new ce(this.x, this.y);
  }
  /**
   * Adds another point's coordinates to this point.
   * @param point - The point to add
   * @returns The point instance for method chaining
   */
  add(e) {
    return this.x += e.x, this.y += e.y, this;
  }
  /**
   * Subtracts another point's coordinates from this point.
   * @param point - The point to subtract
   * @returns The point instance for method chaining
   */
  subtract(e) {
    return this.x -= e.x, this.y -= e.y, this;
  }
  /**
   * Multiplies both coordinates by a scalar value.
   * @param scalar - The scalar value to multiply by
   * @returns The point instance for method chaining
   */
  multiply(e) {
    return this.x *= e, this.y *= e, this;
  }
  /**
   * Divides both coordinates by a scalar value.
   * @param scalar - The scalar value to divide by
   * @returns The point instance for method chaining
   */
  divide(e) {
    return e !== 0 && (this.x /= e, this.y /= e), this;
  }
  /**
   * Multiplies x and y coordinates by different scalar values.
   * @param xScalar - The scalar value to multiply x-coordinate by
   * @param yScalar - The scalar value to multiply y-coordinate by
   * @returns The point instance for method chaining
   */
  multiplyScalars(e, n) {
    return this.x *= e, this.y *= n, this;
  }
  /**
   * Divides x and y coordinates by different scalar values.
   * @param xScalar - The scalar value to divide x-coordinate by
   * @param yScalar - The scalar value to divide y-coordinate by
   * @returns The point instance for method chaining
   */
  divideScalars(e, n) {
    return e !== 0 && (this.x /= e), n !== 0 && (this.y /= n), this;
  }
  /**
   * Calculates the Euclidean distance to another point.
   * @param point - The point to calculate distance to
   * @returns The distance between the two points
   */
  distanceTo(e) {
    const n = this.x - e.x, i = this.y - e.y;
    return Math.sqrt(n * n + i * i);
  }
}
function xu(t) {
  const { width: e, capHeight: n, descenderHeight: i, origin: r = "baseline" } = t, o = n + i;
  return r === "top" ? { minX: -e / 2, maxX: e / 2, minY: -o, maxY: 0 } : { minX: 0, maxX: e, minY: -i, maxY: n };
}
function q0(t) {
  return [t.minX, t.minY, t.maxX, t.maxY].every(Number.isFinite);
}
function Z0(t, e, n = 1e-6) {
  return e.minX >= t.minX - n && e.maxX <= t.maxX + n && e.minY >= t.minY - n && e.maxY <= t.maxY + n;
}
function K0(t, e) {
  return {
    minX: Math.min(t.minX, e.minX),
    minY: Math.min(t.minY, e.minY),
    maxX: Math.max(t.maxX, e.maxX),
    maxY: Math.max(t.maxY, e.maxY)
  };
}
function Q0(t, e, n) {
  const i = t.maxX - t.minX, r = t.maxY - t.minY;
  return `<rect x="${t.minX}" y="${-t.maxY}" width="${i}" height="${r}" fill="none" stroke="${e}" stroke-width="${n}"/>`;
}
function vl(t, e) {
  const n = t.maxX - t.minX, i = t.maxY - t.minY;
  return `<rect x="${t.minX}" y="${-t.maxY}" width="${n}" height="${i}" fill="${e}"/>`;
}
function J0(t, e, n, i, r, o, s) {
  const a = ` stroke-dasharray="${s}"`;
  return `<line x1="${t}" y1="${-e}" x2="${n}" y2="${-i}" stroke="${r}" stroke-width="${o}"${a}/>`;
}
function eg(t, e, n) {
  const { capHeight: i, descenderHeight: r, origin: o = "baseline" } = t, s = i + r, a = xu(t);
  let l, c, u;
  o === "top" ? (i > 0 && (l = { minX: a.minX, maxX: a.maxX, minY: -i, maxY: 0 }), r > 0 && (c = {
    minX: a.minX,
    maxX: a.maxX,
    minY: -s,
    maxY: -i
  }), u = -i) : (i > 0 && (l = { minX: a.minX, maxX: a.maxX, minY: 0, maxY: i }), r > 0 && (c = {
    minX: a.minX,
    maxX: a.maxX,
    minY: -r,
    maxY: 0
  }), u = 0);
  const h = [
    l ? vl(l, "rgba(255, 0, 0, 0.06)") : "",
    c ? vl(c, "rgba(255, 0, 0, 0.14)") : "",
    Q0(a, e, n)
  ];
  return u !== void 0 && r > 0 && i > 0 && h.push(
    J0(
      a.minX,
      u,
      a.maxX,
      u,
      e,
      n,
      "4 2"
    )
  ), `<g>${h.join("")}</g>`;
}
class ln {
  constructor(e, n = [], i = !1) {
    this.lastPoint = e, this.polylines = n, this.hasExplicitAdvance = i;
  }
  /**
   * Get the bounding box of the shape
   * @returns Bounding box of the shape
   */
  get bbox() {
    if (this._bbox)
      return this._bbox;
    let e = 1 / 0, n = -1 / 0, i = 1 / 0, r = -1 / 0;
    return this.polylines.forEach((o) => {
      o.forEach((s) => {
        e = Math.min(e, s.x), n = Math.max(n, s.x), i = Math.min(i, s.y), r = Math.max(r, s.y);
      });
    }), this._bbox = { minX: e, minY: i, maxX: n, maxY: r }, this._bbox;
  }
  /**
   * Offset the shape by a point
   * @param p The point to offset the shape by
   * @param isNewInstance Whether to return a new instance of the shape or modify the current instance
   * @returns The offset shape
   */
  offset(e, n = !0) {
    var i, r;
    return n ? new ln(
      (i = this.lastPoint) == null ? void 0 : i.clone().add(e),
      this.polylines.map((o) => o.map((s) => s.clone().add(e))),
      this.hasExplicitAdvance
    ) : ((r = this.lastPoint) == null || r.add(e), this.polylines.forEach((o) => o.forEach((s) => s.add(e))), this._bbox && (this._bbox.maxX += e.x, this._bbox.minX += e.x, this._bbox.maxY += e.y, this._bbox.minY += e.y), this);
  }
  /**
   * Normalizes a shape so that its bounding box’s bottom-left corner moves to the origin (0,0).
   * It doesn’t change the size or orientation, only repositions the shape.
   * @param isNewInstance Whether to return a new instance of the shape or modify the current instance
   * @returns The offset shape
   */
  normalizeToOrigin(e = !1) {
    const n = this.bbox;
    return this.offset(new ce(-n.minX, -n.minY), e);
  }
  /**
   * Converts the shape to an SVG string
   * @param options SVG rendering options
   * @returns SVG string
   */
  toSVG(e = {}) {
    const {
      strokeWidth: n = "0.5%",
      strokeColor: i = "black",
      isAutoFit: r = !1,
      fontCell: o
    } = e;
    let s, a;
    const l = (c) => this.polylines.map((u) => {
      let h = "";
      return u.forEach((d, f) => {
        const { x: m, y: p } = c(d);
        h += f === 0 ? `M ${m} ${p} ` : `L ${m} ${p} `;
      }), `<path d="${h}" stroke="${i}" stroke-width="${n}" fill="none"/>`;
    }).join("");
    if (o) {
      const {
        padding: c = 0.1,
        expandToFit: u = !1,
        showFrame: h = !1,
        frameColor: d = "red",
        frameStrokeWidth: f = "0.5%"
      } = o, m = xu(o), p = this.bbox;
      let g = m;
      u && q0(p) && !Z0(m, p) && (g = K0(m, p));
      const y = g.maxX - g.minX, b = g.maxY - g.minY, x = y * c, w = b * c, v = g.minX - x, C = g.maxX + x, M = g.minY - w, E = g.maxY + w;
      a = l((L) => ({
        x: L.x,
        y: -L.y
      }));
      const T = h ? eg(o, d, f) : "";
      return s = `${v} ${-E} ${C - v} ${E - M}`, `<svg width="100%" height="100%" viewBox="${s}" preserveAspectRatio="xMidYMid meet">${T}${a}</svg>`;
    } else if (r) {
      const c = this.bbox, u = 0.2, h = c.maxX - c.minX, d = c.maxY - c.minY, f = h === 0 ? d : h, m = d === 0 ? h : d, p = c.minX - f * u, g = c.maxX + f * u, y = c.minY - m * u, b = c.maxY + m * u;
      a = l((x) => ({
        x: x.x,
        y: -x.y
      })), s = `${p} ${-b} ${g - p} ${b - y}`;
    } else
      s = "0 0 20 20", a = l((c) => ({
        x: c.x + 5,
        y: -c.y + 15
      }));
    return `<svg width="100%" height="100%" viewBox="${s}" preserveAspectRatio="xMidYMid meet">${a}</svg>`;
  }
}
const Cl = 8, Ml = 48, tg = 0.4, ng = [
  52164,
  45795,
  49829,
  50150,
  54992,
  47610,
  54754,
  46532,
  51906,
  53947,
  49332,
  51706,
  46532,
  54224,
  52946,
  52714,
  52219,
  45755,
  51403,
  46532,
  53947,
  50410,
  49332,
  52219,
  52141,
  46532,
  50150,
  51120,
  50150,
  54992,
  51663,
  50119,
  53186,
  46532,
  46525,
  51365,
  52149,
  47016,
  46532,
  51889,
  51706,
  46025,
  47037,
  55031,
  48122,
  50935,
  47531,
  48122,
  51965,
  55e3
];
function Ji(t, e) {
  const { height: n, width: i, baseUp: r, baseDown: o } = t, s = n > 0 ? e / n : 1, a = s * r, l = s * o;
  return {
    size: e,
    capHeight: a,
    descenderHeight: l,
    cellWidth: s * i,
    totalHeight: a + l
  };
}
function ig(t, e, n) {
  if (t.header.fontType !== ae.SHAPES || !(0 in t.content.data))
    return !1;
  const i = -(n.descenderHeight + n.capHeight * 0.2);
  return e.bbox.minY < i;
}
function wu(t, e) {
  const n = -(e.descenderHeight + e.capHeight * 0.05);
  return !(t.bbox.minY < n || t.bbox.maxY - t.bbox.minY < e.capHeight * 0.05);
}
function rg(t, e, n) {
  if (t.header.fontType !== ae.BIGFONT || t.content.baseDown > 0)
    return 0;
  const { height: i } = t.content;
  if (i <= 0)
    return 0;
  const r = i * tg, o = [], s = /* @__PURE__ */ new Set(), a = (c) => {
    if (s.has(c) || c <= 255 || !(c in t.content.data))
      return;
    s.add(c);
    const u = e(c);
    if (!u)
      return;
    const h = u.bbox.minY;
    h > 0 && h <= r && o.push(h);
  };
  for (const c of ng)
    if (a(c), o.length >= Ml)
      break;
  if (o.length < Cl) {
    for (const c of Object.keys(t.content.data))
      if (a(Number(c)), o.length >= Ml)
        break;
  }
  if (o.length < Cl)
    return 0;
  o.sort((c, u) => c - u);
  const l = Math.floor(o.length / 2);
  return o.length % 2 === 0 ? (o[l - 1] + o[l]) / 2 : o[l];
}
function sg(t, e, n) {
  if (t.header.fontType !== ae.UNIFONT)
    return !1;
  if (t.content.dualOrientation)
    return !0;
  const i = Ji(t.content, n);
  for (const r of [48, 65, 78, 49]) {
    if (!(r in t.content.data))
      continue;
    const o = e(r);
    if (o && wu(o, i))
      return !0;
  }
  return !1;
}
function og(t, e, n, i = qn, r = !1, o = 0) {
  var s, a;
  let l = t;
  if (e.header.fontType === ae.BIGFONT && o > 0) {
    const h = e.content.height > 0 ? n.size / e.content.height : 1;
    l = l.offset(new ce(0, -o * h), !0);
  }
  if (e.header.fontType === ae.UNIFONT || ig(e, t, n)) {
    const h = e.header.fontType === ae.UNIFONT && (r || e.content.dualOrientation || wu(t, n));
    (e.header.fontType !== ae.UNIFONT || !h) && (l = l.offset(new ce(0, n.capHeight), !0));
  }
  const c = i.resolve(l, n.cellWidth), u = i.markAlignedAdvanceExplicit(l) ? !0 : l.hasExplicitAdvance;
  return new ln(
    new ce(c, (s = (a = l.lastPoint) == null ? void 0 : a.y) != null ? s : 0),
    l.polylines,
    u
  );
}
function ag(t, e, n, i = qn, r = !1, o = 0) {
  const s = Ji(e.content, n);
  return og(
    t,
    e,
    s,
    i,
    r,
    o
  );
}
const Sl = Math.PI / 4;
class Hn {
  /**
   * Creates a bulge-defined arc
   * @param start Start point
   * @param end End point
   * @param bulge Bulge factor (-1 to 1, where 1 is a semicircle)
   */
  static fromBulge(e, n, i) {
    const r = Math.max(-1, Math.min(1, i));
    return new Hn({
      start: e,
      end: n,
      bulge: r
    });
  }
  /**
   * Creates an octant-defined arc
   * @param center Center point of the arc
   * @param radius Radius of the arc
   * @param startOctant Starting octant (0-7)
   * @param octantCount Number of octants to span (0-8, where 0 means 8 octants)
   * @param isClockwise Whether the arc goes clockwise
   */
  static fromOctant(e, n, i, r, o) {
    return new Hn({
      center: e,
      radius: n,
      startOctant: i,
      octantCount: r,
      isClockwise: o
    });
  }
  constructor(e) {
    if (e.start && e.end && e.bulge !== void 0) {
      this.start = e.start.clone(), this.end = e.end.clone(), this.bulge = e.bulge, this.isClockwise = e.bulge < 0;
      const n = this.end.clone().subtract(this.start), i = n.length();
      if (Math.abs(this.bulge) * i / 2 === 0) {
        this.radius = 0, this.center = this.start.clone(), this.startAngle = Math.atan2(n.y, n.x), this.endAngle = this.startAngle;
        return;
      }
      const r = 4 * Math.atan(Math.abs(this.bulge));
      this.radius = i / (2 * Math.sin(r / 2));
      const o = this.start.clone().add(n.clone().divide(2)), s = new ce(-n.y, n.x);
      s.normalize(), s.multiply(Math.abs(this.radius * Math.cos(r / 2))), this.center = o.clone(), this.isClockwise ? this.center.subtract(s) : this.center.add(s), this.startAngle = Math.atan2(this.start.y - this.center.y, this.start.x - this.center.x), this.endAngle = Math.atan2(this.end.y - this.center.y, this.end.x - this.center.x), this.isClockwise ? this.endAngle >= this.startAngle && (this.endAngle -= 2 * Math.PI) : this.endAngle <= this.startAngle && (this.endAngle += 2 * Math.PI);
    } else if (e.center && e.radius !== void 0 && e.startOctant !== void 0 && e.octantCount !== void 0 && e.isClockwise !== void 0) {
      this.center = e.center.clone(), this.radius = e.radius, this.isClockwise = e.isClockwise, this.startAngle = e.startOctant * Sl;
      const n = (e.octantCount === 0 ? 8 : e.octantCount) * Sl;
      this.endAngle = this.startAngle + (this.isClockwise ? -n : n), this.start = this.center.clone().add(
        new ce(
          this.radius * Math.cos(this.startAngle),
          this.radius * Math.sin(this.startAngle)
        )
      ), this.end = this.center.clone().add(
        new ce(this.radius * Math.cos(this.endAngle), this.radius * Math.sin(this.endAngle))
      );
    } else
      throw new Error("Invalid arc parameters");
  }
  /**
   * Tessellates the arc into a series of points that approximate the arc.
   * @param circleSpan The angle span between tessellated points (default Math.PI / 18)
   * @returns Array of points representing the tessellated arc
   */
  tessellate(e = Math.PI / 18) {
    if (this.radius === 0)
      return [this.start.clone(), this.end.clone()];
    const n = [this.start.clone()], i = Math.abs(this.endAngle - this.startAngle), r = Math.max(1, Math.floor(i / e));
    for (let o = 1; o < r; o++) {
      const s = o / r, a = this.isClockwise ? this.startAngle - s * i : this.startAngle + s * i;
      n.push(
        this.center.clone().add(new ce(this.radius * Math.cos(a), this.radius * Math.sin(a)))
      );
    }
    return n.push(
      this.end ? this.end.clone() : this.center.clone().add(
        new ce(
          this.radius * Math.cos(this.endAngle),
          this.radius * Math.sin(this.endAngle)
        )
      )
    ), n;
  }
}
const lg = Math.PI / 18, cg = 1e-6;
class ug {
  constructor(e) {
    this.shapeCache = /* @__PURE__ */ new Map(), this.subshapeCache = /* @__PURE__ */ new Map(), this.shapeData = /* @__PURE__ */ new Map(), this.fontData = e;
  }
  /**
   * Releases parsed shapes and cached shapes
   */
  release() {
    this.shapeCache.clear(), this.subshapeCache.clear(), this.shapeData.clear();
  }
  /**
   * Parses a character's shape with the given font size.
   * @param code - The character code
   * @param size - The font size
   * @returns The parsed shape or undefined if the character is not found
   */
  getCharShape(e, n) {
    const i = this.fontData.header.fontType === ae.SHAPES && !(0 in this.fontData.content.data) ? n : n / this.fontData.content.height;
    return this.parseAndScale(e, { factor: i });
  }
  /**
   * Parses a character's shape with scaling options
   * @param code - The character code
   * @param options - Scaling options (factor or height/width)
   * @returns The parsed shape or undefined if the character is not found
   */
  parseAndScale(e, n) {
    var i;
    if (e === 0)
      return;
    let r;
    if (this.shapeCache.has(e))
      r = this.shapeCache.get(e);
    else {
      const o = this.fontData.content.data;
      if (o[e]) {
        const s = this.prepareBigfontGlyphBytecode(e, o[e]), a = this.fontData.header.fontType !== ae.BIGFONT;
        r = this.parseShape(s, { flushOnEnd: !0, initialPenDown: a }), this.shapeData.set(e, r), this.shapeCache.set(e, r);
      }
    }
    if (r) {
      if (n.factor !== void 0)
        return this.scaleShapeByFactor(r, n.factor);
      if (n.height !== void 0) {
        const o = (i = n.width) != null ? i : n.height;
        return this.scaleShapeByHeightAndWidth(r, n.height, o);
      } else
        return r;
    }
  }
  /** Strips the embedded character-code prefix from dual-byte BIGFONT parent glyphs. */
  prepareBigfontGlyphBytecode(e, n) {
    if (this.fontData.header.fontType !== ae.BIGFONT || e <= 255)
      return n;
    const i = e >> 8 & 255, r = e & 255;
    if (n.length >= 2 && n[0] === i && n[1] === r) {
      let o = 2;
      return n[o] === 0 && o++, n.slice(o);
    }
    return n;
  }
  /**
   * Dual-orientation vertical BIGFONT files (e.g. gbcbig.shx) use 0x8e/0x8f markers on
   * code 7 instead of real subshapes. Only the marker byte is skipped; following setup
   * commands (push / pen up / xy origin) are executed normally.
   */
  isVerticalDualBigfontMarker(e, n, i) {
    return this.fontData.content.verticalDualMode ? i === "open" ? e[n] === 142 : e[n] === 143 : !1;
  }
  /**
   * Scales a shape according to the given scale factor
   * @param shape - The shape to scale
   * @param factor - The scale factor
   * @returns The scaled shape
   */
  scaleShapeByFactor(e, n) {
    var i;
    return new ln(
      (i = e.lastPoint) == null ? void 0 : i.clone().multiply(n),
      e.polylines.map((r) => r.map((o) => o.clone().multiply(n))),
      e.hasExplicitAdvance
    );
  }
  /**
   * Scales a shape according to the given height and width
   * @param shape - The shape to scale
   * @param height - The target height
   * @param width - The target width
   * @returns The scaled shape
   */
  scaleShapeByHeightAndWidth(e, n, i) {
    var r;
    const o = e.bbox, s = o.maxY - o.minY, a = o.maxX - o.minX, l = s > 0 ? n / s : 1, c = a > 0 ? i / a : 1, u = (r = e.lastPoint) == null ? void 0 : r.clone();
    u && (u.x *= c, u.y *= l);
    const h = e.polylines.map(
      (d) => d.map((f) => {
        const m = f.clone();
        return m.x *= c, m.y *= l, m;
      })
    );
    return new ln(u, h, e.hasExplicitAdvance);
  }
  /**
   * Whether code 14 (0x0E) should skip the following command for the current layout.
   * Defaults to horizontal text layout when no orientation is supplied.
   */
  shouldSkipVerticalFlagCommand(e = !1) {
    const { content: n, header: i } = this.fontData;
    return i.fontType === ae.BIGFONT ? !n.verticalDualMode : n.dualOrientation ? !e : n.orientation === "horizontal";
  }
  /** Marks that bytecode explicitly defines horizontal advance. */
  markAdvanceDefined(e) {
    e.hasExplicitAdvance = !0;
  }
  /** Records a terminal pen-up XY move (codes 8/9). */
  notePenUpPositioning(e) {
    e.pendingTerminalAdvance = !0;
  }
  /** Clears a pending advance when later bytecode supersedes the prior XY move. */
  clearPendingAdvance(e) {
    e.pendingTerminalAdvance = !1;
  }
  stateHasInk(e) {
    return e.currentPolyline.length > 1 ? !0 : e.polylines.some((n) => n.length >= 2);
  }
  /**
   * Confirms terminal pen-up XY (codes 8/9) as advance definition.
   * Ignores closure moves that return to the origin after drawing (e.g. txt `A`).
   */
  finalizeAdvanceFlag(e) {
    if (!e.pendingTerminalAdvance)
      return;
    const n = e.currentPoint.x;
    if (Math.abs(n) > cg) {
      e.hasExplicitAdvance = !0;
      return;
    }
    this.stateHasInk(e) || (e.hasExplicitAdvance = !0);
  }
  /**
   * Parses the shape of a character.
   * @param data - The data of the character
   * @param options - Optional parse settings
   * @returns The parsed shape
   */
  parseShape(e, n = {}) {
    var i, r;
    let o = new ce();
    const s = [];
    let a = [];
    const l = [];
    let c = (i = n.initialPenDown) != null ? i : !1;
    c && a.push(o.clone());
    const u = {
      currentPoint: o,
      polylines: s,
      currentPolyline: a,
      sp: l,
      isPenDown: c,
      scale: 1,
      // Top-level glyphs flush trailing pen-down strokes at 0x00. Subshape
      // primitives and inherited-pen unifont subshapes (amgdt %%132) opt in
      // via flushOnEnd; bigfont subshape cache keeps flush off to avoid regressions.
      flushEndPolyline: (r = n.flushOnEnd) != null ? r : !1,
      hasExplicitAdvance: !1,
      pendingTerminalAdvance: !1
    };
    for (let h = 0; h < e.length; h++) {
      const d = e[h];
      d <= 15 ? h = this.handleSpecialCommand(d, e, h, u) : (this.clearPendingAdvance(u), this.handleVectorCommand(d, u));
    }
    return this.finalizeAdvanceFlag(u), this.buildShapeFromState(u);
  }
  /** Builds a shape result, including any trailing pen-down polyline. */
  buildShapeFromState(e) {
    const n = e.polylines.map((i) => i.map((r) => r.clone()));
    return e.currentPolyline.length > 1 && n.push(e.currentPolyline.map((i) => i.clone())), new ln(e.currentPoint.clone(), n, e.hasExplicitAdvance);
  }
  /**
   * Please refer to special codes reference in the following link for more information.
   * https://help.autodesk.com/view/OARX/2023/ENU/?guid=GUID-06832147-16BE-4A66-A6D0-3ADF98DC8228
   * @param command - The command byte
   * @param data - The data of the character
   * @param index - The index of the command byte
   * @param state - The state of the parser
   * @returns The index of the next command byte
   */
  handleSpecialCommand(e, n, i, r) {
    var o;
    let s = i;
    switch (e) {
      case 0:
        this.finalizeAdvanceFlag(r), r.flushEndPolyline && r.currentPolyline.length > 1 ? (r.polylines.push(r.currentPolyline.slice()), r.currentPolyline = []) : r.flushEndPolyline && (r.currentPolyline = []), r.isPenDown = !1;
        break;
      case 1:
        this.clearPendingAdvance(r), r.isPenDown || r.currentPolyline.push(r.currentPoint.clone()), r.isPenDown = !0;
        break;
      case 2:
        r.isPenDown = !1, r.currentPolyline.length > 1 && r.polylines.push(r.currentPolyline.slice()), r.currentPolyline = [];
        break;
      case 3:
        this.clearPendingAdvance(r), s++, r.scale /= n[s];
        break;
      case 4:
        this.clearPendingAdvance(r), s++, r.scale *= n[s];
        break;
      case 5:
        if (this.clearPendingAdvance(r), r.sp.length === 4)
          throw new Error("The position stack is only four locations deep");
        r.sp.push(r.currentPoint.clone());
        break;
      case 6:
        this.clearPendingAdvance(r), r.currentPoint = (o = r.sp.pop()) != null ? o : r.currentPoint, r.currentPolyline.length > 1 && (r.polylines.push(r.currentPolyline.slice()), r.currentPolyline = []), r.isPenDown && r.currentPolyline.push(r.currentPoint.clone());
        break;
      case 7:
        this.clearPendingAdvance(r), s = this.handleSubshapeCommand(n, s, r);
        break;
      case 8:
        s = this.handleXYDisplacement(n, s, r);
        break;
      case 9:
        s = this.handleMultipleXYDisplacements(n, s, r);
        break;
      case 10:
        this.clearPendingAdvance(r), s = this.handleOctantArc(n, s, r);
        break;
      case 11:
        this.clearPendingAdvance(r), s = this.handleFractionalArc(n, s, r);
        break;
      case 12:
        this.clearPendingAdvance(r), s = this.handleBulgeArc(n, s, r);
        break;
      case 13:
        this.clearPendingAdvance(r), s = this.handleMultipleBulgeArcs(n, s, r);
        break;
      case 14:
        this.clearPendingAdvance(r), this.shouldSkipVerticalFlagCommand() && (s = this.skipCode(n, ++s));
        break;
    }
    return s;
  }
  handleVectorCommand(e, n) {
    const i = (e & 240) >> 4, r = e & 15, o = this.getVectorForDirection(r);
    n.currentPoint.add(o.multiply(i * n.scale)), n.isPenDown && n.currentPolyline.push(n.currentPoint.clone());
  }
  /**
   * Get the vector for the given direction code. Please refer to the following link for more information.
   * https://help.autodesk.com/view/OARX/2023/ENU/?guid=GUID-0A8E12A1-F4AB-44AD-8A9B-2140E0D5FD23
   * @param dir - The direction code of the vector
   * @returns Returns the vector for the given direction code
   */
  getVectorForDirection(e) {
    const n = new ce();
    switch (e) {
      case 0:
        n.x = 1;
        break;
      case 1:
        n.x = 1, n.y = 0.5;
        break;
      case 2:
        n.x = 1, n.y = 1;
        break;
      case 3:
        n.x = 0.5, n.y = 1;
        break;
      case 4:
        n.y = 1;
        break;
      case 5:
        n.x = -0.5, n.y = 1;
        break;
      case 6:
        n.x = -1, n.y = 1;
        break;
      case 7:
        n.x = -1, n.y = 0.5;
        break;
      case 8:
        n.x = -1;
        break;
      case 9:
        n.x = -1, n.y = -0.5;
        break;
      case 10:
        n.x = -1, n.y = -1;
        break;
      case 11:
        n.x = -0.5, n.y = -1;
        break;
      case 12:
        n.y = -1;
        break;
      case 13:
        n.x = 0.5, n.y = -1;
        break;
      case 14:
        n.x = 1, n.y = -1;
        break;
      case 15:
        n.x = 1, n.y = -0.5;
        break;
    }
    return n;
  }
  handleSubshapeCommand(e, n, i) {
    let r = n, o = 0, s, a = i.scale * this.fontData.content.baseUp, l = a;
    const c = i.currentPoint.clone();
    switch (i.currentPolyline.length > 1 && (i.polylines.push(i.currentPolyline.slice()), i.currentPolyline = []), this.fontData.header.fontType) {
      case ae.SHAPES:
        r++, o = e[r];
        break;
      case ae.BIGFONT:
        if (r++, this.isVerticalDualBigfontMarker(e, r, "open"))
          return r;
        if (this.isVerticalDualBigfontMarker(e, r, "close"))
          return r + 1;
        o = e[r], o === 0 && (r++, o = e[r++] << 8 | e[r++], c.x = Be.byteToSByte(e[r++]) * i.scale, c.y = Be.byteToSByte(e[r++]) * i.scale, this.fontData.content.isExtended ? (l = e[r++] * i.scale, a = e[r] * i.scale) : (a = e[r] * i.scale, l = a));
        break;
      case ae.UNIFONT:
        r++, o = e[r++] << 8 | e[r++], r--;
        break;
    }
    if (o !== 0)
      if (this.fontData.header.fontType === ae.UNIFONT) {
        const u = i.isPenDown;
        s = this.getScaledSubshapeAtInsertPoint(
          o,
          l,
          a,
          c,
          u
        ), s != null && s.polylines.some((h) => h.length >= 2) && (i.polylines.push(...s.polylines.slice()), s.lastPoint && (i.currentPoint = s.lastPoint.clone()), i.currentPolyline = [], i.isPenDown && i.currentPolyline.push(i.currentPoint.clone()));
      } else if (this.fontData.header.fontType === ae.SHAPES)
        s = this.getScaledSubshapeAtInsertPoint(
          o,
          l,
          a,
          c
        ), s && (i.polylines.push(...s.polylines.slice()), s.lastPoint && (i.currentPoint = s.lastPoint.clone(), s.hasExplicitAdvance && this.markAdvanceDefined(i))), i.currentPolyline = [], i.isPenDown && i.currentPolyline.push(i.currentPoint.clone());
      else {
        if (s = this.getScaledSubshapeAtInsertPoint(
          o,
          l,
          a,
          c
        ), s && (i.polylines.push(...s.polylines.slice()), o === 2 && s.lastPoint)) {
          const u = s.lastPoint.x - c.x;
          u > i.currentPoint.x && (i.currentPoint.x = u), this.markAdvanceDefined(i);
        }
        i.currentPolyline = [];
      }
    return r;
  }
  handleXYDisplacement(e, n, i) {
    let r = n;
    const o = new ce();
    return o.x = Be.byteToSByte(e[++r]), o.y = Be.byteToSByte(e[++r]), i.currentPoint.add(o.multiply(i.scale)), i.isPenDown ? i.currentPolyline.push(i.currentPoint.clone()) : this.notePenUpPositioning(i), r;
  }
  handleMultipleXYDisplacements(e, n, i) {
    let r = n;
    for (; !(r + 1 >= e.length); ) {
      const o = new ce();
      if (o.x = Be.byteToSByte(e[++r]), o.y = Be.byteToSByte(e[++r]), o.x === 0 && o.y === 0)
        break;
      i.currentPoint.add(o.multiply(i.scale)), i.isPenDown ? i.currentPolyline.push(i.currentPoint.clone()) : this.notePenUpPositioning(i);
    }
    return r;
  }
  handleOctantArc(e, n, i) {
    let r = n;
    const o = e[++r] * i.scale, s = Be.byteToSByte(e[++r]), a = (s & 112) >> 4;
    let l = s & 7;
    const c = s < 0, u = Math.PI / 4 * a, h = i.currentPoint.clone().subtract(new ce(Math.cos(u) * o, Math.sin(u) * o)), d = Hn.fromOctant(h, o, a, l, c).tessellate();
    return i.isPenDown && (i.currentPolyline.pop(), i.currentPolyline.push(...d.slice())), i.currentPoint = d[d.length - 1].clone(), r;
  }
  handleFractionalArc(e, n, i) {
    let r = n;
    const o = e[++r], s = e[++r], a = e[++r], l = e[++r], c = (a * 255 + l) * i.scale, u = Be.byteToSByte(e[++r]), h = (u & 112) >> 4;
    let d = u & 7;
    d === 0 && (d = 8), s !== 0 && d--;
    const f = Math.PI / 4;
    let m = f * d, p = lg, g = 1;
    u < 0 && (p = -p, m = -m, g = -1);
    let y = f * h, b = y + m;
    y += f * o / 256 * g, b += f * s / 256 * g;
    const x = i.currentPoint.clone().subtract(new ce(c * Math.cos(y), c * Math.sin(y)));
    if (i.currentPoint = x.clone().add(new ce(c * Math.cos(b), c * Math.sin(b))), i.isPenDown) {
      let w = y;
      const v = [];
      if (v.push(
        x.clone().add(new ce(c * Math.cos(w), c * Math.sin(w)))
      ), p > 0)
        for (; w + p < b; )
          w += p, v.push(
            x.clone().add(new ce(c * Math.cos(w), c * Math.sin(w)))
          );
      else
        for (; w + p > b; )
          w += p, v.push(
            x.clone().add(new ce(c * Math.cos(w), c * Math.sin(w)))
          );
      v.push(x.clone().add(new ce(c * Math.cos(b), c * Math.sin(b)))), i.currentPolyline.push(...v);
    }
    return r;
  }
  handleBulgeArc(e, n, i) {
    let r = n;
    const o = new ce();
    o.x = Be.byteToSByte(e[++r]), o.y = Be.byteToSByte(e[++r]);
    const s = Be.byteToSByte(e[++r]);
    return i.currentPoint = this.handleArcSegment(
      i.currentPoint,
      o,
      s,
      i.scale,
      i.isPenDown,
      i.currentPolyline
    ), r;
  }
  handleMultipleBulgeArcs(e, n, i) {
    let r = n;
    for (; !(r + 1 >= e.length); ) {
      const o = new ce();
      if (o.x = Be.byteToSByte(e[++r]), o.y = Be.byteToSByte(e[++r]), o.x === 0 && o.y === 0 || r + 1 >= e.length)
        break;
      const s = Be.byteToSByte(e[++r]);
      i.currentPoint = this.handleArcSegment(
        i.currentPoint,
        o,
        s,
        i.scale,
        i.isPenDown,
        i.currentPolyline
      );
    }
    return r;
  }
  skipCode(e, n) {
    switch (e[n]) {
      case 0:
        break;
      case 1:
        break;
      case 2:
        break;
      case 3:
      case 4:
        n++;
        break;
      case 5:
        break;
      case 6:
        break;
      case 7:
        switch (this.fontData.header.fontType) {
          case ae.SHAPES:
            n++;
            break;
          case ae.BIGFONT:
            n++, this.isVerticalDualBigfontMarker(e, n, "open") ? n++ : this.isVerticalDualBigfontMarker(e, n, "close") ? n += 2 : e[n] === 0 && (n += this.fontData.content.isExtended ? 6 : 5);
            break;
          case ae.UNIFONT:
            n += 2;
            break;
        }
        break;
      case 8:
        n += 2;
        break;
      case 9:
        for (; n++, !(n >= e.length); ) {
          const i = e[n];
          if (n++, n >= e.length)
            break;
          const r = e[n];
          if (i === 0 && r === 0)
            break;
        }
        break;
      case 10:
        n += 2;
        break;
      case 11:
        n += 5;
        break;
      case 12:
        n += 3;
        break;
      case 13:
        for (; n++, !(n >= e.length); ) {
          const i = e[n];
          if (n++, n >= e.length)
            break;
          const r = e[n];
          if (i === 0 && r === 0)
            break;
          n++;
        }
        break;
    }
    return n;
  }
  getScaledSubshapeAtInsertPoint(e, n, i, r, o = !1) {
    let s;
    if (o) {
      const c = this.fontData.content.data[e];
      if (!c)
        return;
      s = this.parseShape(c, { initialPenDown: !0, flushOnEnd: !0 });
    } else if (s = this.subshapeCache.get(e), !s) {
      const c = this.fontData.content.data[e];
      if (!c)
        return;
      const u = this.fontData.header.fontType !== ae.BIGFONT;
      s = this.parseShape(c, {
        flushOnEnd: !1,
        initialPenDown: u
      }), this.shapeData.set(e, s), this.subshapeCache.set(e, s);
    }
    const a = this.fontData.header.fontType === ae.BIGFONT ? void 0 : i / this.fontData.content.baseUp, l = s.polylines.some((c) => c.length > 0);
    return (a !== void 0 ? this.scaleShapeByFactor(s, a) : this.scaleShapeByHeightAndWidth(
      l ? s.normalizeToOrigin(!0) : s,
      i,
      n
    )).offset(r, !1);
  }
  /**
   * Handles drawing an arc segment with the given vector and bulge
   * @param currentPoint The starting point of the arc
   * @param vec The displacement vector
   * @param bulge The bulge value (will be normalized by 127.0)
   * @param scale The current scale factor
   * @param isPenDown Whether the pen is currently down (drawing)
   * @param currentPolyline The current polyline being built
   * @returns The new current point after the arc
   */
  handleArcSegment(e, n, i, r, o, s) {
    n.x *= r, n.y *= r, i < -127 && (i = -127);
    const a = e.clone();
    if (o)
      if (i === 0)
        s.push(a.clone().add(n));
      else {
        const l = a.clone().add(n), c = Hn.fromBulge(a, l, i / 127).tessellate();
        s.push(...c.slice(1));
      }
    return a.add(n), a;
  }
}
class hg {
  /**
   * Creates a new ShxFont instance.
   * @param data - Either raw binary data of the SHX font file (ArrayBuffer) or pre-parsed font data (ShxFontData)
   * @throws {Error} If the font data is invalid or cannot be parsed
   */
  constructor(e) {
    if (e instanceof ArrayBuffer) {
      const n = new Be(e), i = new X0().parse(n), r = G0.createParser(i.fontType).parse(n);
      this.fontData = {
        header: i,
        content: r
      };
    } else
      this.fontData = e;
    this.shapeParser = new ug(this.fontData);
  }
  /**
   * Return true if this font contains glyph of the specified character. Otherwise, return false.
   * @param char - The character to check
   * @returns True if this font contains glyph of the specified character. Otherwise, return false.
   */
  hasChar(e) {
    return this.fontData.content.data[e] !== void 0;
  }
  /**
   * Return true if this font contains a shape with the specified name. Otherwise, return false.
   * Shape names are matched case-insensitively.
   * @param name - The shape name to check (for example, "GRS")
   * @returns True if this font contains the named shape. Otherwise, return false.
   */
  hasShape(e) {
    return this.getShapeCode(e) !== void 0;
  }
  /**
   * Gets the character code for a named shape.
   * @param name - The shape name to look up
   * @returns The character code, or undefined if the shape is not found
   */
  getShapeCode(e) {
    const n = this.fontData.content.names;
    if (n)
      return n[e.toUpperCase()];
  }
  /**
   * Gets the shape name for a character code, if one is defined.
   * @param code - The character code to look up
   * @returns The shape name, or undefined if the code has no name
   */
  getShapeName(e) {
    var n;
    const i = (n = this.fontData.content.codeToName) == null ? void 0 : n[e];
    if (i !== void 0)
      return i;
    const r = this.fontData.content.names;
    if (r) {
      for (const [o, s] of Object.entries(r))
        if (s === e)
          return o;
    }
  }
  /**
   * Returns scaled font metrics for a target render size.
   * @param size - Target font size in drawing units
   */
  getFontMetrics(e) {
    return Ji(this.fontData.content, e);
  }
  /**
   * Returns a layout-ready glyph: scaled geometry with baseline alignment applied.
   *
   * Prefer this over {@link ShxFont.getCharShape} when placing text for display.
   *
   * @param code - The character code to get the shape for
   * @param size - The desired font size
   */
  getLayoutCharShape(e, n, i = qn) {
    const r = this.getCharShape(e, n);
    if (r)
      return ag(
        r,
        this.fontData,
        n,
        i,
        this.usesUnifontBaselineOriginFont(n),
        this.getBigfontBaselineInkPaddingNative()
      );
  }
  /**
   * Returns the cached median baseline ink padding for BIGFONT layout normalization.
   *
   * @returns Padding in native font units from shape #0 height, or 0 when not applicable
   */
  getBigfontBaselineInkPaddingNative() {
    if (this.bigfontBaselineInkPaddingNative === void 0) {
      const e = this.fontData.content.height;
      this.bigfontBaselineInkPaddingNative = rg(
        this.fontData,
        (n) => this.getCharShape(n, e)
      );
    }
    return this.bigfontBaselineInkPaddingNative;
  }
  /**
   * Returns whether this UNIFONT encodes horizontal glyphs with baseline at y = 0.
   *
   * The result is computed once via {@link detectUnifontBaselineOriginFont} and cached,
   * because baseline-origin detection is independent of render size.
   *
   * @param size - Font size used when sampling glyph geometry for detection
   * @returns True when baseline-origin UNIFONT shifting should be skipped during layout
   */
  usesUnifontBaselineOriginFont(e) {
    return this.unifontBaselineOriginFont === void 0 && (this.unifontBaselineOriginFont = sg(
      this.fontData,
      (n) => this.getCharShape(n, e),
      e
    )), this.unifontBaselineOriginFont;
  }
  /**
   * Gets the shape data for a named shape at a given font size.
   * Shape names are matched case-insensitively.
   * @param name - The shape name to get the shape for
   * @param size - The desired font size
   * @returns The shape data for the named shape, or undefined if it is not found in the font
   */
  getShapeByName(e, n) {
    const i = this.getShapeCode(e);
    if (i !== void 0)
      return this.getCharShape(i, n);
  }
  /**
   * Gets the scaled shape geometry for a character code.
   *
   * Returns the glyph as encoded in the SHX file, scaled to `size`. Vertical placement
   * and mixed-font baseline alignment are the responsibility of the text renderer;
   * see the `textLayout` module and {@link ShxFont.getFontMetrics}.
   *
   * @param code - The character code to get the shape for
   * @param size - The desired font size
   * @returns The shape data for the character, or undefined if the character is not found in the font
   */
  getCharShape(e, n) {
    return this.shapeParser.getCharShape(e, n);
  }
  /**
   * Releases resources used by the font.
   * This should be called when the font is no longer needed to free up memory.
   */
  release() {
    this.shapeParser.release();
  }
}
function dg(t, e, n, i = qn) {
  const r = Ji(e.content, n);
  return i.resolve(t, r.cellWidth);
}
function fg(t, e, n = 0) {
  return t.offset(new ce(e, n), !0);
}
function mg(t, e = 0, n = {}) {
  var i;
  const r = (i = n.advance) != null ? i : qn;
  let o = 0;
  const s = [];
  for (const { font: a, code: l, size: c } of t) {
    const u = a.getLayoutCharShape(l, c, r);
    u && (s.push({
      shape: fg(u, o, e),
      x: o
    }), o += dg(u, a.fontData, c, r));
  }
  return s;
}
const vu = Object.freeze({
  resolveShape: () => {
  },
  resolveText: () => {
  }
}), kl = "Complex SHX linetype glyphs";
class pg {
  constructor() {
    D(this, "fonts", /* @__PURE__ */ new Map()), D(this, "requirements", []);
  }
  async add(e) {
    var n, i;
    const r = es((i = e.fileName) != null ? i : (n = e.file) == null ? void 0 : n.name);
    if (!r) throw new Error("A fileName is required when adding an SHX reference buffer.");
    if (!/\.shx$/i.test(r)) throw new Error(`${r} is not an SHX reference file.`);
    if (!e.file && !e.buffer) throw new Error(`No file content was provided for ${r}.`);
    const o = e.file ? new Uint8Array(await e.file.arrayBuffer()) : gg(e.buffer);
    if (o.byteLength === 0) throw new Error(`${r} is empty.`);
    let s;
    try {
      s = new hg(bg(o));
    } catch (u) {
      const h = u instanceof Error ? u.message : String(u);
      throw new Error(`Unable to parse SHX reference ${r}: ${h}`);
    }
    const a = pt(r), l = this.fonts.get(a), c = {
      kind: "shx",
      fileName: r,
      bytes: o.byteLength,
      fontType: s.fontData.header.fontType,
      glyphCount: Object.keys(s.fontData.content.data).length
    };
    return this.fonts.set(a, { key: a, font: s, info: c, shapeCache: /* @__PURE__ */ new Map(), textCache: /* @__PURE__ */ new Map() }), l?.font.release(), { ...c };
  }
  setDocument(e) {
    var n, i;
    if (!e) {
      this.requirements = [];
      return;
    }
    const r = /* @__PURE__ */ new Map(), o = (c) => {
      const u = es(c), h = u ? pt(u) : "*";
      let d = r.get(h);
      return d || (d = { fileName: u || void 0, shapeNumbers: /* @__PURE__ */ new Set(), texts: /* @__PURE__ */ new Set() }, r.set(h, d)), d;
    };
    for (const c of new Set(Object.values((n = e.lineTypes) != null ? n : {})))
      for (const u of c.pattern) {
        const h = Number((i = u.elementTypeFlag) != null ? i : 0);
        if (h === 0) continue;
        const d = o(u.fontName), f = Math.trunc(Number(u.shapeNumber));
        (h & 4) === 4 && Number.isFinite(f) && d.shapeNumbers.add(f), (h & 2) === 2 && u.text && d.texts.add(u.text);
      }
    const s = Array.isArray(e.metadata.requiredShxFonts) ? e.metadata.requiredShxFonts : [];
    for (const c of s) o(String(c));
    const a = r.get("*"), l = [...r.entries()].filter(([c]) => c !== "*");
    if (a && l.length === 1) {
      const c = l[0][1];
      for (const u of a.shapeNumbers) c.shapeNumbers.add(u);
      for (const u of a.texts) c.texts.add(u);
      r.delete("*");
    }
    this.requirements = [...r.values()];
  }
  has(e) {
    return this.fonts.has(pt(e));
  }
  remove(e) {
    const n = pt(e), i = this.fonts.get(n);
    return i ? (i.font.release(), this.fonts.delete(n), !0) : !1;
  }
  clear() {
    for (const e of this.fonts.values()) e.font.release();
    this.fonts.clear();
  }
  getState() {
    const e = [];
    for (const n of this.requirements) {
      if (n.fileName) {
        const i = this.fonts.get(pt(n.fileName));
        i ? El(i.font, n) || e.push({ kind: "shx", fileName: n.fileName, identified: !0, reason: "incompatible" }) : e.push({ kind: "shx", fileName: n.fileName, identified: !0, reason: "not-loaded" });
        continue;
      }
      [...this.fonts.values()].some((i) => El(i.font, n)) || e.push({ kind: "shx", fileName: "External SHX font", identified: !1, reason: this.fonts.size ? "incompatible" : "not-loaded" });
    }
    return {
      missing: e,
      loaded: [...this.fonts.values()].map(({ info: n }) => ({ ...n })).sort((n, i) => n.fileName.localeCompare(i.fileName))
    };
  }
  resolveShape(e, n) {
    const i = Math.trunc(Number(e));
    if (!Number.isFinite(i) || i < 0) return;
    const r = this.resolveFont(n, (a) => a.hasChar(i));
    if (!r) return;
    const o = r.shapeCache.get(i);
    if (o !== void 0) return o ?? void 0;
    let s;
    try {
      const a = r.font.getCharShape(i, 1);
      s = a ? Pl(a.polylines) : void 0;
    } catch {
      s = void 0;
    }
    return r.shapeCache.set(i, s ?? null), s;
  }
  resolveText(e, n) {
    if (!e) return;
    const i = Array.from(e, (a) => {
      var l;
      return (l = a.codePointAt(0)) != null ? l : 0;
    }), r = this.resolveFont(n, (a) => i.every((l) => a.hasChar(l)));
    if (!r) return;
    const o = r.textCache.get(e);
    if (o !== void 0) return o ?? void 0;
    let s;
    try {
      const a = mg(i.map((l) => ({ font: r.font, code: l, size: 1 })));
      s = Pl(a.flatMap(({ shape: l }) => l.polylines));
    } catch {
      s = void 0;
    }
    return r.textCache.set(e, s ?? null), s;
  }
  resolveFont(e, n) {
    if (e) {
      const o = this.fonts.get(pt(e));
      return o && n(o.font) ? o : void 0;
    }
    const i = this.requirements.map(({ fileName: o }) => o ? this.fonts.get(pt(o)) : void 0).filter((o) => o !== void 0 && n(o.font));
    if (i.length === 1) return i[0];
    const r = [...this.fonts.values()].filter((o) => n(o.font));
    return r.length === 1 ? r[0] : void 0;
  }
}
function Nl(t, e) {
  const n = Array.isArray(t.metadata.requiredShxFonts) ? t.metadata.requiredShxFonts.map(String) : [];
  t.metadata.missingReferences = e.missing.map((r) => ({ ...r })), t.metadata.loadedReferences = e.loaded.map((r) => ({ ...r })), t.metadata.loadedShxFonts = n.filter((r) => e.loaded.some((o) => pt(o.fileName) === pt(r)));
  for (let r = t.warnings.length - 1; r >= 0; r--)
    t.warnings[r].startsWith(kl) && t.warnings.splice(r, 1);
  if (e.missing.length === 0) return;
  const i = e.missing.map(({ fileName: r, reason: o }) => o === "incompatible" ? `${r} (missing required glyphs)` : r);
  t.warnings.push(`${kl} are using a dash/dot fallback until the missing reference${i.length === 1 ? " is" : "s are"} supplied: ${i.join(", ")}.`);
}
function es(t) {
  var e;
  return (e = String(t ?? "").trim().split(/[\\/]/).filter(Boolean).pop()) != null ? e : "";
}
function pt(t) {
  return es(t).toLocaleLowerCase("en-US");
}
function Pl(t) {
  const e = t.map((n) => n.filter((i) => Number.isFinite(i.x) && Number.isFinite(i.y)).map((i) => ({ x: i.x, y: i.y }))).filter((n) => n.length >= 2);
  return e.length > 0 ? { polylines: e } : void 0;
}
function El(t, e) {
  var n;
  for (const i of e.shapeNumbers) if (!t.hasChar(i)) return !1;
  for (const i of e.texts)
    for (const r of i) if (!t.hasChar((n = r.codePointAt(0)) != null ? n : 0)) return !1;
  return !0;
}
function gg(t) {
  return t instanceof Uint8Array ? t.slice() : new Uint8Array(t.slice(0));
}
function bg(t) {
  return t.buffer.slice(t.byteOffset, t.byteOffset + t.byteLength);
}
function yg(t) {
  const e = t;
  return e.nativeRenderer === !0 && typeof e.mount == "function";
}
const xg = {
  1: "#ff0000",
  2: "#ffff00",
  3: "#00ff00",
  4: "#00ffff",
  5: "#0000ff",
  6: "#ff00ff",
  8: "#808080",
  9: "#c0c0c0",
  10: "#ff0000",
  11: "#ff7f7f",
  12: "#a50000",
  13: "#a55252",
  14: "#7f0000",
  15: "#7f3f3f",
  16: "#4c0000",
  17: "#4c2626",
  18: "#260000",
  19: "#261313",
  20: "#ff3f00",
  21: "#ff9f7f",
  22: "#a52900",
  23: "#a56752",
  24: "#7f1f00",
  25: "#7f4f3f",
  26: "#4c1300",
  27: "#4c2f26",
  28: "#260900",
  29: "#261713",
  30: "#ff7f00",
  31: "#ffbf7f",
  32: "#a55200",
  33: "#a57c52",
  34: "#7f3f00",
  35: "#7f5f3f",
  36: "#4c2600",
  37: "#4c3926",
  38: "#261300",
  39: "#261c13",
  40: "#ffbf00",
  41: "#ffdf7f",
  42: "#a57c00",
  43: "#a59152",
  44: "#7f5f00",
  45: "#7f6f3f",
  46: "#4c3900",
  47: "#4c4226",
  48: "#261c00",
  49: "#262113",
  50: "#ffff00",
  51: "#ffff7f",
  52: "#a5a500",
  53: "#a5a552",
  54: "#7f7f00",
  55: "#7f7f3f",
  56: "#4c4c00",
  57: "#4c4c26",
  58: "#262600",
  59: "#262613",
  60: "#bfff00",
  61: "#dfff7f",
  62: "#7ca500",
  63: "#91a552",
  64: "#5f7f00",
  65: "#6f7f3f",
  66: "#394c00",
  67: "#424c26",
  68: "#1c2600",
  69: "#212613",
  70: "#7fff00",
  71: "#bfff7f",
  72: "#52a500",
  73: "#7ca552",
  74: "#3f7f00",
  75: "#5f7f3f",
  76: "#264c00",
  77: "#394c26",
  78: "#132600",
  79: "#1c2613",
  80: "#3fff00",
  81: "#9fff7f",
  82: "#29a500",
  83: "#67a552",
  84: "#1f7f00",
  85: "#4f7f3f",
  86: "#134c00",
  87: "#2f4c26",
  88: "#092600",
  89: "#172613",
  90: "#00ff00",
  91: "#7fff7f",
  92: "#00a500",
  93: "#52a552",
  94: "#007f00",
  95: "#3f7f3f",
  96: "#004c00",
  97: "#264c26",
  98: "#002600",
  99: "#132613",
  100: "#00ff3f",
  101: "#7fff9f",
  102: "#00a529",
  103: "#52a567",
  104: "#007f1f",
  105: "#3f7f4f",
  106: "#004c13",
  107: "#264c2f",
  108: "#002609",
  109: "#132617",
  110: "#00ff7f",
  111: "#7fffbf",
  112: "#00a552",
  113: "#52a57c",
  114: "#007f3f",
  115: "#3f7f5f",
  116: "#004c26",
  117: "#264c39",
  118: "#002613",
  119: "#13261c",
  120: "#00ffbf",
  121: "#7fffdf",
  122: "#00a57c",
  123: "#52a591",
  124: "#007f5f",
  125: "#3f7f6f",
  126: "#004c39",
  127: "#264c42",
  128: "#00261c",
  129: "#132621",
  130: "#00ffff",
  131: "#7fffff",
  132: "#00a5a5",
  133: "#52a5a5",
  134: "#007f7f",
  135: "#3f7f7f",
  136: "#004c4c",
  137: "#264c4c",
  138: "#002626",
  139: "#132626",
  140: "#00bfff",
  141: "#7fdfff",
  142: "#007ca5",
  143: "#5291a5",
  144: "#005f7f",
  145: "#3f6f7f",
  146: "#00394c",
  147: "#26424c",
  148: "#001c26",
  149: "#132126",
  150: "#007fff",
  151: "#7fbfff",
  152: "#0052a5",
  153: "#527ca5",
  154: "#003f7f",
  155: "#3f5f7f",
  156: "#00264c",
  157: "#26394c",
  158: "#001326",
  159: "#131c26",
  160: "#003fff",
  161: "#7f9fff",
  162: "#0029a5",
  163: "#5267a5",
  164: "#001f7f",
  165: "#3f4f7f",
  166: "#00134c",
  167: "#262f4c",
  168: "#000926",
  169: "#131726",
  170: "#0000ff",
  171: "#7f7fff",
  172: "#0000a5",
  173: "#5252a5",
  174: "#00007f",
  175: "#3f3f7f",
  176: "#00004c",
  177: "#26264c",
  178: "#000026",
  179: "#131326",
  180: "#3f00ff",
  181: "#9f7fff",
  182: "#2900a5",
  183: "#6752a5",
  184: "#1f007f",
  185: "#4f3f7f",
  186: "#13004c",
  187: "#2f264c",
  188: "#090026",
  189: "#171326",
  190: "#7f00ff",
  191: "#bf7fff",
  192: "#5200a5",
  193: "#7c52a5",
  194: "#3f007f",
  195: "#5f3f7f",
  196: "#26004c",
  197: "#39264c",
  198: "#130026",
  199: "#1c1326",
  200: "#bf00ff",
  201: "#df7fff",
  202: "#7c00a5",
  203: "#9152a5",
  204: "#5f007f",
  205: "#6f3f7f",
  206: "#39004c",
  207: "#42264c",
  208: "#1c0026",
  209: "#211326",
  210: "#ff00ff",
  211: "#ff7fff",
  212: "#a500a5",
  213: "#a552a5",
  214: "#7f007f",
  215: "#7f3f7f",
  216: "#4c004c",
  217: "#4c264c",
  218: "#260026",
  219: "#261326",
  220: "#ff00bf",
  221: "#ff7fdf",
  222: "#a5007c",
  223: "#a55291",
  224: "#7f005f",
  225: "#7f3f6f",
  226: "#4c0039",
  227: "#4c2642",
  228: "#26001c",
  229: "#261321",
  230: "#ff007f",
  231: "#ff7fbf",
  232: "#a50052",
  233: "#a5527c",
  234: "#7f003f",
  235: "#7f3f5f",
  236: "#4c0026",
  237: "#4c2639",
  238: "#260013",
  239: "#26131c",
  240: "#ff003f",
  241: "#ff7f9f",
  242: "#a50029",
  243: "#a55267",
  244: "#7f001f",
  245: "#7f3f4f",
  246: "#4c0013",
  247: "#4c262f",
  248: "#260009",
  249: "#261317",
  250: "#333333",
  251: "#505050",
  252: "#696969",
  253: "#828282",
  254: "#bebebe",
  255: "#ffffff"
};
function Bt(t, e = "#ffffff", n = e) {
  var i;
  if (typeof t != "number" || Number.isNaN(t)) return e;
  const r = Math.abs(Math.trunc(t));
  return r === 0 || r === 256 || r === 257 ? e : r === 7 ? n : (i = xg[r]) != null ? i : e;
}
function Vn(t, e = "rgb") {
  const n = Math.max(0, Math.trunc(t)) & 16777215, i = n >> 16 & 255, r = n >> 8 & 255, o = n & 255;
  return `rgb(${e === "rgb" ? i : o}, ${r}, ${e === "rgb" ? o : i})`;
}
function Ot(t) {
  var e, n, i, r, o, s;
  if (typeof t == "string") {
    const a = t.trim();
    return a ? /^(#|rgb\(|rgba\(|hsl\(|hsla\()/i.test(a) ? (e = wg(a)) != null ? e : a : {
      red: "#ff0000",
      yellow: "#ffff00",
      green: "#00ff00",
      cyan: "#00ffff",
      blue: "#0000ff",
      magenta: "#ff00ff",
      white: "#ffffff",
      black: "#000000",
      grey: "#808080",
      gray: "#808080"
    }[a.toLowerCase()] : void 0;
  }
  if (t && typeof t == "object") {
    const a = t, l = Number((n = a.r) != null ? n : a.red), c = Number((i = a.g) != null ? i : a.green), u = Number((r = a.b) != null ? r : a.blue), h = Number((s = (o = a.a) != null ? o : a.alpha) != null ? s : 1);
    if ([l, c, u].every(Number.isFinite))
      return Number.isFinite(h) && h >= 0 && h < 1 ? `rgba(${l}, ${c}, ${u}, ${h})` : `rgb(${l}, ${c}, ${u})`;
  }
}
function wg(t) {
  if (!t) return;
  const e = t.trim();
  if (/^#[0-9a-f]{8}$/i.test(e)) {
    const n = parseInt(e.slice(1, 3), 16) / 255, i = parseInt(e.slice(3, 5), 16), r = parseInt(e.slice(5, 7), 16), o = parseInt(e.slice(7, 9), 16);
    return n >= 0.999 ? `rgb(${i}, ${r}, ${o})` : `rgba(${i}, ${r}, ${o}, ${rs(n)})`;
  }
  if (/^#[0-9a-f]{6}$/i.test(e) || /^#[0-9a-f]{3}$/i.test(e)) return e;
  if (/^sc#/i.test(e)) {
    const n = e.slice(3).split(",").map((a) => Number(a.trim())), [i, r, o, s] = n.length === 4 ? n : [1, ...n];
    if ([i, r, o, s].every(Number.isFinite)) return `rgba(${Math.round(r * 255)}, ${Math.round(o * 255)}, ${Math.round(s * 255)}, ${rs(i)})`;
  }
}
function cn(t, e, n = {}) {
  var i, r, o, s, a;
  const l = (i = n.foreground) != null ? i : "#ffffff", c = l;
  let u;
  const h = (o = (r = Ot(t.trueColor)) != null ? r : Ot(t.color)) != null ? o : Ot(t.colorName);
  if (h && (u = h), !u) {
    const d = Eg(t, ["trueColor", "true_color", "truecolor", "colorRGB", "colorRgb", "rgbColor", "rgb"]);
    typeof d == "number" && d >= 0 && d <= 16777215 && (u = Vn(d, (s = n.trueColorByteOrder) != null ? s : "rgb"));
  }
  if (!u) {
    const d = ku(t.colorIndex, t.colorNumber, t.aci);
    typeof d == "number" && Math.abs(d) <= 257 && d !== 256 && d !== 0 && d !== 257 && (u = Bt(d, c, l));
  }
  if (!u && typeof t.color == "number") {
    const d = Number(t.color);
    Math.abs(d) <= 257 ? d !== 0 && d !== 256 && d !== 257 && (u = Bt(d, c, l)) : u = Vn(d, (a = n.trueColorByteOrder) != null ? a : "rgb");
  }
  if (!u) {
    const d = Pg(e, t.layer);
    u = Sg(d, n);
  }
  return Cu(u ?? c, e, n);
}
function ts(t, e, n = {}) {
  var i, r, o, s, a;
  let l;
  const c = Ot(t.fillColor);
  if (c && (l = c), !l && typeof t.fillColor == "number") {
    const u = t.fillColor;
    l = Math.abs(u) <= 257 ? Bt(u, (i = n.foreground) != null ? i : "#ffffff", (r = n.foreground) != null ? r : "#ffffff") : Vn(u, (o = n.trueColorByteOrder) != null ? o : "rgb");
  }
  return !l && typeof t.fillColorIndex == "number" && (l = Bt(t.fillColorIndex, (s = n.foreground) != null ? s : "#ffffff", (a = n.foreground) != null ? a : "#ffffff")), l ? Cu(l, e, n) : void 0;
}
function vg(t, e, n = {}) {
  var i, r, o, s, a;
  const l = vs(e);
  if (((i = n.colorMode) != null ? i : l.mode) !== "monochrome") return t;
  const c = Ot((s = (o = (r = n.monochromeColor) != null ? r : l.monochromeColor) != null ? o : n.foreground) != null ? s : "#000000");
  if (!c) return t;
  const u = Bn(c);
  if (!u) return c;
  const h = Bn(t);
  return is({
    r: u.r,
    g: u.g,
    b: u.b,
    a: u.a * ((a = h?.a) != null ? a : 1)
  });
}
function Cu(t, e, n) {
  var i;
  const r = vs(e), o = (i = n.colorMode) != null ? i : r.mode, s = vg(t, e, n);
  return o === "monochrome" ? s : Cg(s, n);
}
function Cg(t, e = {}) {
  var n, i, r;
  if (e.contrastMode !== "adaptive") return t;
  const o = (n = e.background) != null ? n : "#0b1020", s = (i = e.foreground) != null ? i : "#ffffff";
  return Mg(t, o, s, (r = e.minColorContrast) != null ? r : 2.4);
}
function Mg(t, e, n, i = 2.4) {
  var r, o;
  const s = (r = Bn(n)) != null ? r : { r: 255, g: 255, b: 255, a: 1 }, a = (o = Bn(e)) != null ? o : { r: 11, g: 16, b: 32, a: 1 }, l = Bn(t);
  if (!l) return t;
  const c = Al(l, a);
  if (Ar(c, a) >= i) return t;
  const u = ns(a), h = u < 0.5 ? { r: 255, g: 255, b: 255, a: l.a } : { r: 0, g: 0, b: 0, a: l.a };
  for (const d of [0.25, 0.4, 0.55, 0.7, 0.85, 1]) {
    const f = Ag(l, h, d);
    if (Ar(Al(f, a), a) >= i) return is(f);
  }
  return Ar(s, a) >= i ? is(s) : u < 0.5 ? "#ffffff" : "#000000";
}
function Mu(t) {
  return t ? t.isVisible !== !1 && t.isFrozen !== !0 : !0;
}
function Sg(t, e) {
  var n, i, r;
  if (!t) return;
  const o = (n = e.foreground) != null ? n : "#ffffff", s = Ot(t.trueColor);
  if (s) return s;
  if (typeof t.trueColor == "number" && t.trueColor >= 0 && t.trueColor <= 16777215) return Vn(t.trueColor, (i = e.trueColorByteOrder) != null ? i : "rgb");
  const a = Ot(t.color);
  if (a) return a;
  if (Ng(t.colorIndex)) return Bt(t.colorIndex, o, o);
  if (typeof t.color == "number") {
    const l = Number(t.color);
    return Math.abs(l) <= 257 ? Bt(l, o, o) : Vn(l, (r = e.trueColorByteOrder) != null ? r : "rgb");
  }
  if (typeof t.colorIndex == "number") return Bt(t.colorIndex, o, o);
}
function kg(t) {
  return ku(t.colorIndex, t.colorNumber, t.aci) === 0 ? !0 : t.trueColor === void 0 && t.color === 0;
}
function Su(t, e, n, i = {}) {
  if (!kg(t)) return t;
  const r = cn(e, n, { ...i, colorMode: "source" });
  return { ...t, color: r, trueColor: void 0, colorIndex: void 0, colorNumber: void 0 };
}
function Ng(t) {
  return typeof t == "number" && Number.isFinite(t) && Math.abs(Math.trunc(t)) >= 1 && Math.abs(Math.trunc(t)) <= 255;
}
function Pg(t, e) {
  var n, i;
  if (!(!t || !e))
    return (i = (n = t.layers[e]) != null ? n : t.layers[e.toLowerCase()]) != null ? i : Object.values(t.layers).find((r) => r.name.toLowerCase() === e.toLowerCase());
}
function ku(...t) {
  for (const e of t)
    if (typeof e == "number" && Number.isFinite(e)) return e;
}
function Eg(t, e) {
  const n = t;
  for (const i of e) {
    const r = n[i];
    if (typeof r == "number" && Number.isFinite(r)) return r;
  }
}
function Bn(t) {
  const e = t.trim().toLowerCase();
  if (/^#[0-9a-f]{3}$/i.test(e))
    return {
      r: parseInt(e[1] + e[1], 16),
      g: parseInt(e[2] + e[2], 16),
      b: parseInt(e[3] + e[3], 16),
      a: 1
    };
  if (/^#[0-9a-f]{6}$/i.test(e))
    return {
      r: parseInt(e.slice(1, 3), 16),
      g: parseInt(e.slice(3, 5), 16),
      b: parseInt(e.slice(5, 7), 16),
      a: 1
    };
  const n = e.match(/^rgba?\(([^)]+)\)$/i);
  if (n) {
    const i = n[1].split(/[,\s/]+/).filter(Boolean).map((r) => Number(r.replace("%", "")));
    if (i.length >= 3 && i.slice(0, 3).every(Number.isFinite)) {
      const r = /%/.test(n[1]);
      return {
        r: un(r ? i[0] * 2.55 : i[0]),
        g: un(r ? i[1] * 2.55 : i[1]),
        b: un(r ? i[2] * 2.55 : i[2]),
        a: Number.isFinite(i[3]) ? Math.max(0, Math.min(1, i[3])) : 1
      };
    }
  }
}
function Al(t, e) {
  const n = t.a + e.a * (1 - t.a);
  return n <= 0 ? { r: 0, g: 0, b: 0, a: 0 } : {
    r: (t.r * t.a + e.r * e.a * (1 - t.a)) / n,
    g: (t.g * t.a + e.g * e.a * (1 - t.a)) / n,
    b: (t.b * t.a + e.b * e.a * (1 - t.a)) / n,
    a: n
  };
}
function Ag(t, e, n) {
  const i = Math.max(0, Math.min(1, n));
  return {
    r: t.r + (e.r - t.r) * i,
    g: t.g + (e.g - t.g) * i,
    b: t.b + (e.b - t.b) * i,
    a: t.a
  };
}
function ns(t) {
  const e = [t.r, t.g, t.b].map((n) => {
    const i = n / 255;
    return i <= 0.03928 ? i / 12.92 : ((i + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * e[0] + 0.7152 * e[1] + 0.0722 * e[2];
}
function Ar(t, e) {
  const n = ns(t), i = ns(e), r = Math.max(n, i), o = Math.min(n, i);
  return (r + 0.05) / (o + 0.05);
}
function is(t) {
  const e = un(t.r), n = un(t.g), i = un(t.b);
  return t.a < 0.999 ? `rgba(${e}, ${n}, ${i}, ${rs(t.a)})` : `rgb(${e}, ${n}, ${i})`;
}
function un(t) {
  return Math.max(0, Math.min(255, Math.round(t)));
}
function rs(t) {
  return Math.round(t * 1e3) / 1e3;
}
const Tg = { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
function Tr(t, e) {
  return {
    a: t.a * e.a + t.c * e.b,
    b: t.b * e.a + t.d * e.b,
    c: t.a * e.c + t.c * e.d,
    d: t.b * e.c + t.d * e.d,
    e: t.a * e.e + t.c * e.f + t.e,
    f: t.b * e.e + t.d * e.f + t.f
  };
}
function Tl(t, e) {
  return { a: 1, b: 0, c: 0, d: 1, e: t, f: e };
}
function Ig(t) {
  const e = Math.cos(t), n = Math.sin(t);
  return { a: e, b: n, c: -n, d: e, e: 0, f: 0 };
}
function Fg(t, e = t) {
  return { a: t, b: 0, c: 0, d: e, e: 0, f: 0 };
}
function Oe(t, e) {
  return {
    x: t.x * e.a + t.y * e.c + e.e,
    y: t.x * e.b + t.y * e.d + e.f,
    z: "z" in t ? t.z : void 0
  };
}
function Il(t, e) {
  if (t)
    return t.map((n) => ({ cmd: n.cmd, points: n.points.map((i) => Oe(i, e)) }));
}
function Cs(t, e = { x: 0, y: 0 }) {
  var n, i, r, o, s, a;
  const l = (n = t.insertionPoint) != null ? n : { x: 0, y: 0 }, c = t.scale, u = Number(typeof c == "object" && c ? (i = c.x) != null ? i : 1 : (r = t.scaleX) != null ? r : 1), h = Number(typeof c == "object" && c ? (o = c.y) != null ? o : u : (s = t.scaleY) != null ? s : u), d = Number((a = t.rotation) != null ? a : 0);
  let f = Tl(l.x, l.y);
  return f = Tr(f, Ig(Number.isFinite(d) ? d : 0)), f = Tr(f, Fg(Number.isFinite(u) ? u : 1, Number.isFinite(h) ? h : 1)), f = Tr(f, Tl(-e.x, -e.y)), f;
}
function pn(t, e) {
  var n, i, r, o;
  const s = { ...t }, a = e.a * e.d - e.b * e.c, l = Math.sqrt(Math.abs(a)), c = Math.hypot(e.a, e.b), u = Math.hypot(e.c, e.d);
  if (t.startPoint && (s.startPoint = Oe(t.startPoint, e)), t.endPoint && (s.endPoint = Oe(t.endPoint, e)), t.center && (s.center = Oe(t.center, e)), t.insertionPoint && (s.insertionPoint = Oe(t.insertionPoint, e)), t.majorAxisEndPoint) {
    const f = Oe({ x: 0, y: 0 }, e), m = Oe(t.majorAxisEndPoint, e);
    s.majorAxisEndPoint = { x: m.x - f.x, y: m.y - f.y, z: m.z };
  }
  t.vertices && (s.vertices = t.vertices.map((f) => ({
    ...Oe(f, e),
    bulge: f.bulge,
    startWidth: Fl(f.startWidth, l),
    endWidth: Fl(f.endWidth, l)
  }))), t.points && (s.points = t.points.map((f) => Oe(f, e))), t.controlPoints && (s.controlPoints = t.controlPoints.map((f) => Oe(f, e))), t.fitPoints && (s.fitPoints = t.fitPoints.map((f) => Oe(f, e))), t.attribs && (s.attribs = t.attribs.map((f) => pn(f, e))), t.commands && (s.commands = Il(t.commands, e)), t.loops && (s.loops = t.loops.map((f) => {
    var m;
    return {
      ...f,
      vertices: (m = f.vertices) == null ? void 0 : m.map((p) => Oe(p, e)),
      commands: Il(f.commands, e)
    };
  })), t.hatch && (s.hatch = {
    ...t.hatch,
    segments: t.hatch.segments.map((f) => ({ start: Oe(f.start, e), end: Oe(f.end, e) })),
    dots: t.hatch.dots.map((f) => Oe(f, e))
  }), typeof t.radius == "number" && Number.isFinite(l) && (s.radius = t.radius * l), typeof t.constantWidth == "number" && Number.isFinite(l) && (s.constantWidth = t.constantWidth * l), typeof t.thickness == "number" && Number.isFinite(l) && (s.thickness = t.thickness * l), typeof t.lineTypeScale == "number" && Number.isFinite(l) && (s.lineTypeScale = t.lineTypeScale * l), (t.kind === "text" || /^(TEXT|MTEXT|ATTRIB|ATTDEF|DIMENSION)$/i.test(String((n = t.type) != null ? n : ""))) && (typeof t.textHeight == "number" && Number.isFinite(u) && (s.textHeight = t.textHeight * u), typeof t.height == "number" && Number.isFinite(u) && (s.height = t.height * u), u > 1e-14 && Number.isFinite(c) && (s.xScale = Number((i = t.xScale) != null ? i : 1) * c / u), String(t.type).toUpperCase() === "MTEXT" && typeof t.width == "number" && Number.isFinite(c) && (s.width = t.width * c));
  const h = Math.atan2(e.b, e.a), d = t.kind === "ellipse" || String((r = t.type) != null ? r : "").toUpperCase() === "ELLIPSE";
  return (typeof t.rotation == "number" || t.kind === "text" || t.kind === "insert") && (s.rotation = Lg(Number((o = t.rotation) != null ? o : 0) + (Number.isFinite(h) ? h : 0))), Number.isFinite(h) && Math.abs(h) > 1e-14 && (!d && typeof t.startAngle == "number" && (s.startAngle = t.startAngle + h), !d && typeof t.endAngle == "number" && (s.endAngle = t.endAngle + h)), a < 0 && s.vertices && (s.vertices = s.vertices.map((f) => ({ ...f, bulge: typeof f.bulge == "number" ? -f.bulge : void 0 }))), s;
}
function Fl(t, e) {
  return typeof t == "number" && Number.isFinite(e) ? t * e : t;
}
function Lg(t) {
  if (!Number.isFinite(t)) return t;
  const e = Math.PI * 2, n = ((t + Math.PI) % e + e) % e - Math.PI;
  return Math.abs(n) <= 1e-12 ? 0 : n;
}
const Dg = 16, _g = 96, Rg = 0.01;
function Nu(t, e = {}) {
  var n;
  const i = dt();
  for (const o of (n = t.pages) != null ? n : [])
    Se(i, { x: 0, y: 0 }), Se(i, { x: o.width, y: o.height });
  const r = Eu(t, e);
  for (const o of t.entities) Kc(i, Au(o, r));
  return Qc(i);
}
function Pu(t, e, n = "auto", i = {}) {
  if (n === "extents") return e;
  const r = Bg(t);
  if (!r) return e;
  if (n === "saved-view") return r;
  const o = dt(), s = Eu(t, i);
  let a = 0;
  for (const l of t.entities) {
    const c = Wg(Au(l, s), r);
    c && (a++, Kc(o, c));
  }
  return a === 0 || !Ug(o, r) ? r : Qc(o);
}
function Bg(t) {
  const e = t.savedView;
  if (!e || e.source !== "vport" || e.sceneTransformApplied !== !0 || !H(e.center)) return;
  const n = Number(e.viewHeight), i = Number(e.aspectRatio);
  if (!Number.isFinite(n) || n <= 1e-9 || !Number.isFinite(i) || i <= 1e-9) return;
  const r = n * i;
  return {
    minX: e.center.x - r / 2,
    minY: e.center.y - n / 2,
    maxX: e.center.x + r / 2,
    maxY: e.center.y + n / 2
  };
}
function Eu(t, e) {
  var n, i;
  return {
    document: t,
    maxInsertDepth: Math.max(0, Math.floor((n = e.maxInsertDepth) != null ? n : Dg)),
    maxCurveSegments: Math.max(12, Math.floor((i = e.maxCurveSegments) != null ? i : _g))
  };
}
function Au(t, e, n = 0) {
  const i = dt();
  return Tu(i, t, e, n), i;
}
function Tu(t, e, n, i) {
  var r, o, s, a, l, c, u, h, d, f, m, p, g, y, b;
  const x = String((r = e.type) != null ? r : "").toUpperCase(), w = (o = e.kind) != null ? o : $t(x);
  if (w === "insert") {
    const v = $g(n.document, (s = e.blockName) != null ? s : e.name);
    if (v && i < n.maxInsertDepth) {
      const C = Cs(e, (a = v.basePoint) != null ? a : { x: 0, y: 0 });
      for (const M of v.entities) Tu(t, pn(M, C), n, i + 1);
      return;
    }
  }
  if (w === "line")
    H(e.startPoint) && Se(t, e.startPoint), H(e.endPoint) && Se(t, e.endPoint);
  else if (w === "circle" || w === "arc")
    H(e.center) && Number.isFinite(e.radius) && ep(t, e.center, Number(e.radius));
  else if (w === "polyline" || w === "solid" || w === "spline")
    for (const v of [...(l = e.vertices) != null ? l : [], ...(c = e.points) != null ? c : [], ...(u = e.controlPoints) != null ? u : [], ...(h = e.fitPoints) != null ? h : []])
      H(v) && Se(t, v);
  else if (w === "ellipse") {
    if (H(e.center) && H(e.majorAxisEndPoint))
      for (const v of ms(
        e.center,
        e.majorAxisEndPoint,
        Number((d = e.axisRatio) != null ? d : 1),
        Number((f = e.startAngle) != null ? f : 0),
        Number((m = e.endAngle) != null ? m : Math.PI * 2),
        n.maxCurveSegments
      )) Se(t, v);
  } else if (w === "path")
    for (const v of (p = e.commands) != null ? p : []) for (const C of v.points) Se(t, C);
  else if (w === "hatch")
    for (const v of (g = e.loops) != null ? g : []) {
      for (const C of (y = v.vertices) != null ? y : []) Se(t, C);
      for (const C of (b = v.commands) != null ? b : []) for (const M of C.points) Se(t, M);
    }
  else {
    const v = Og(e);
    v && Se(t, v);
  }
}
function Og(t) {
  for (const e of ["startPoint", "insertionPoint", "center", "point", "location"]) {
    const n = t[e];
    if (H(n)) return n;
  }
  if (Array.isArray(t.vertices) && H(t.vertices[0])) return t.vertices[0];
  if (Array.isArray(t.commands)) {
    const e = t.commands.find((n) => n.points.length > 0);
    if (e) return e.points[0];
  }
}
function $g(t, e) {
  var n, i;
  if (e)
    return (i = (n = t.blocks[e]) != null ? n : t.blocks[e.toLowerCase()]) != null ? i : Object.values(t.blocks).find((r) => r.name.toLowerCase() === e.toLowerCase());
}
function Wg(t, e) {
  if (!nt(t) || !nt(e)) return;
  const n = {
    minX: Math.max(t.minX, e.minX),
    minY: Math.max(t.minY, e.minY),
    maxX: Math.min(t.maxX, e.maxX),
    maxY: Math.min(t.maxY, e.maxY)
  };
  return nt(n) ? n : void 0;
}
function Ug(t, e) {
  if (!nt(t) || !nt(e)) return !1;
  const n = Math.hypot(t.maxX - t.minX, t.maxY - t.minY), i = Math.hypot(e.maxX - e.minX, e.maxY - e.minY);
  return i > 1e-9 && n / i >= Rg;
}
const ss = 1e5, Iu = /* @__PURE__ */ new Set(["", "bylayer", "15"]), Ms = /* @__PURE__ */ new Set(["byblock", "14"]), Xg = /* @__PURE__ */ new Set(["continuous", "16"]), hn = (t) => String(t ?? "").trim().toLowerCase();
function zg(t) {
  return Ms.has(hn(t));
}
function Fu(t, e, n) {
  if (!zg(t.lineType)) return t;
  const i = Lu(e, n);
  return {
    ...t,
    lineType: i || "Continuous",
    lineTypeScale: $n(t.lineTypeScale, 1) * $n(e.lineTypeScale, 1)
  };
}
function Lu(t, e) {
  var n, i, r;
  let o = String((n = t.lineType) != null ? n : "").trim();
  const s = hn(o);
  return Iu.has(s) ? o = (r = (i = qg(e, t.layer)) == null ? void 0 : i.lineType) != null ? r : "Continuous" : Ms.has(s) && (o = "Continuous"), o || "Continuous";
}
function os(t, e) {
  var n, i, r;
  if (!e) return;
  const o = Lu(t, e), s = hn(o);
  if (Xg.has(s) || Iu.has(s) || Ms.has(s)) return;
  const a = jg(e, o);
  if (!(a != null && a.pattern.length)) return;
  const l = $n(t.lineTypeScale, $n((n = e.header) == null ? void 0 : n.CELTSCALE, 1)), c = $n((i = e.header) == null ? void 0 : i.LTSCALE, 1) * l, u = Yg(a, c), h = u.reduce((p, g) => p + g.length, 0);
  if (!Number.isFinite(h) || h <= 1e-9) return;
  const d = u.some((p) => !p.draw && p.length > 1e-12), f = u.some((p) => p.marker || On(p));
  if (!d && !f) return;
  const m = { name: a.name, segments: Gg(u, d), runs: u, period: h };
  if (d && u[0].draw && u[0].length > 0 && u.some(On)) {
    const p = /^(?:LW)?POLYLINE(?:_?2D|_?3D)?$/.test(t.type), g = e.format === "dwg" && t.type === "LWPOLYLINE" ? 256 : 128, y = t.hasContinuousLinetypePattern === !0 || (Number(t.flag) & g) !== 0;
    m.fit = p && !y && !((r = t.vertices) != null && r.some((b) => b.bulge)) ? "edge" : "path";
  }
  return m;
}
function Du(t, e, n, i = ss) {
  const r = t.filter((b) => Number.isFinite(b.x) && Number.isFinite(b.y));
  if (r.length < 2 || n.runs.length === 0) return { segments: [], dots: [] };
  const o = [];
  for (let b = 0; b < r.length - 1; b++) o.push([r[b], r[b + 1]]);
  e && o.push([r[r.length - 1], r[0]]);
  const s = Number.isFinite(i) ? Math.max(1, Math.floor(i)) : ss, a = o.reduce((b, [x, w]) => b + Math.hypot(w.x - x.x, w.y - x.y), 0), l = (n.period > 1e-12 ? a / n.period : Number.POSITIVE_INFINITY) * Math.max(1, n.runs.length);
  if (!Number.isFinite(l) || l > s)
    return { segments: o, dots: [] };
  const c = { segments: [], dots: [] };
  let u = 0, h = n.runs[0].length, d = !0, f = 1 / 0;
  const m = (b) => {
    u = 0, d = !0, f = Math.floor(b / n.period), h = f ? (b - f * n.period + n.runs[0].length) / 2 : 1 / 0;
  };
  n.fit === "path" && !e && m(a);
  const p = (b) => {
    const x = c.dots[c.dots.length - 1];
    return x && Math.hypot(x.x - b.x, x.y - b.y) <= 1e-10 ? x : (c.dots.push(b), b);
  }, g = () => {
    u = (u + 1) % n.runs.length, u === 0 && f--, h = f === 0 ? 1 / 0 : n.runs[u].length, d = !0;
  }, y = (b, x, w, v, C) => {
    var M, E;
    const T = Vg(b, x, w / C, v / C), L = p(x);
    if (!T) return;
    T.fallbackPoint = L;
    const N = (M = c.markers) == null ? void 0 : M.at(-1);
    N && N.fallbackPoint === L && N.kind === T.kind && N.fontName === T.fontName && N.shapeNumber === T.shapeNumber && N.text === T.text && N.angle === T.angle && N.scale === T.scale && N.point.x === T.point.x && N.point.y === T.point.y || ((E = c.markers) != null ? E : c.markers = []).push(T);
  };
  for (const [b, x] of o) {
    const w = x.x - b.x, v = x.y - b.y, C = Math.hypot(w, v);
    if (C <= 1e-14) continue;
    n.fit === "edge" && m(C);
    let M = 0;
    for (; M < C - 1e-12; ) {
      let E = 0;
      for (; h <= 1e-12 && E < n.runs.length; ) {
        const N = n.runs[u];
        if (d && N.marker) {
          const S = M / C, I = { x: b.x + w * S, y: b.y + v * S };
          On(N) ? y(N, I, w, v, C) : p(I);
        }
        g(), E++;
      }
      if (h <= 1e-12) break;
      const T = n.runs[u];
      if (d) {
        if (T.marker && T.draw) {
          const N = M / C, S = { x: b.x + w * N, y: b.y + v * N };
          On(T) ? y(T, S, w, v, C) : p(S);
        }
        d = !1;
      }
      const L = Math.min(h, C - M);
      if (T.draw && L > 1e-12) {
        const N = M / C, S = (M + L) / C;
        c.segments.push([
          { x: b.x + w * N, y: b.y + v * N },
          { x: b.x + w * S, y: b.y + v * S }
        ]);
      }
      if (M += L, h -= L, h <= 1e-12) {
        if (!T.draw && On(T)) {
          const N = M / C;
          y(T, { x: b.x + w * N, y: b.y + v * N }, w, v, C);
        }
        g();
      }
    }
  }
  return c;
}
function Yg(t, e) {
  const n = [];
  for (const i of t.pattern) {
    const r = Number(i.length), o = (Number(i.elementTypeFlag) & 6) !== 0;
    Number.isFinite(r) && n.push({
      draw: r >= 0,
      length: Math.abs(r) * e,
      marker: r === 0 || r > 0 && o,
      element: i,
      globalScale: e
    });
  }
  return n;
}
function Hg(t, e) {
  const n = Math.cos(t.angle), i = Math.sin(t.angle);
  return e.polylines.map((r) => r.map((o) => {
    const s = o.x * t.scale, a = o.y * t.scale;
    return {
      x: t.point.x + s * n - a * i,
      y: t.point.y + s * i + a * n
    };
  }));
}
function _u(t, e, n) {
  var i, r;
  if (!((i = t.markers) != null && i.length)) return t.dots;
  const o = /* @__PURE__ */ new Set();
  let s = ss * 10;
  for (const a of t.markers) {
    const l = a.kind === "shape" ? e.resolveShape(Number(a.shapeNumber), a.fontName) : e.resolveText((r = a.text) != null ? r : "", a.fontName);
    if (l) {
      for (const c of l.polylines)
        if (s -= c.length, s < 0) break;
      if (s < 0) break;
      for (const c of Hg(a, l))
        c.length < 2 || (n(c), o.add(a.fallbackPoint));
    }
  }
  return t.dots.filter((a) => !o.has(a));
}
function On(t) {
  var e;
  return (Number((e = t.element) == null ? void 0 : e.elementTypeFlag) & 6) !== 0;
}
function Vg(t, e, n, i) {
  var r;
  const o = t.element, s = Number((r = o?.elementTypeFlag) != null ? r : 0);
  if (!o || s === 0) return;
  const a = Ci(o.offsetX, 0) * t.globalScale, l = Ci(o.offsetY, 0) * t.globalScale, c = Ci(o.rotation, 0), u = Math.atan2(i, n), h = {
    x: e.x + n * a - i * l,
    y: e.y + i * a + n * l
  }, d = {
    fallbackPoint: e,
    point: h,
    angle: (s & 1) === 1 ? c : u + c,
    scale: Math.abs(Ci(o.scale, 1) * t.globalScale),
    fontName: o.fontName
  }, f = Number(o.shapeNumber);
  if ((s & 4) === 4 && Number.isFinite(f))
    return { ...d, kind: "shape", shapeNumber: Math.trunc(f) };
  if ((s & 2) === 2 && o.text)
    return { ...d, kind: "text", text: o.text };
}
function Gg(t, e) {
  if (!e) return [];
  const n = [];
  for (const r of t) {
    if (r.length <= 1e-12) continue;
    const o = n[n.length - 1];
    o?.draw === r.draw ? o.length += r.length : n.push({ draw: r.draw, length: r.length });
  }
  const i = [];
  for (const r of n) {
    const o = i.length % 2 === 0;
    r.draw !== o && i.push(1e-9), i.push(r.length);
  }
  return i.length % 2 === 1 && i.push(1e-9), i;
}
function jg(t, e) {
  var n, i, r;
  const o = hn(e), s = (n = t.lineTypes) != null ? n : {};
  return (r = (i = s[e]) != null ? i : s[o]) != null ? r : Object.values(s).find((a) => hn(a.name) === o || hn(a.handle) === o);
}
function qg(t, e) {
  var n, i;
  if (!(!t || !e))
    return (i = (n = t.layers[e]) != null ? n : t.layers[e.toLowerCase()]) != null ? i : Object.values(t.layers).find((r) => r.name.toLowerCase() === e.toLowerCase());
}
function $n(t, e) {
  const n = Number(t);
  return Number.isFinite(n) && n > 0 ? n : e;
}
function Ci(t, e) {
  const n = Number(t);
  return Number.isFinite(n) ? n : e;
}
const Zg = (t) => Math.abs(t.a - 1) < 1e-12 && Math.abs(t.b) < 1e-12 && Math.abs(t.c) < 1e-12 && Math.abs(t.d - 1) < 1e-12 && Math.abs(t.e) < 1e-9 && Math.abs(t.f) < 1e-9;
function Ru(t) {
  var e, n, i, r;
  if (t.metadata.sceneTransformApplied === !0 || ((e = t.savedView) == null ? void 0 : e.sceneTransformApplied) === !1) return t;
  const o = (i = (n = t.savedView) == null ? void 0 : n.sceneTransform) != null ? i : Tg;
  return Zg(o) ? t : {
    ...t,
    entities: t.entities.map((s) => pn(s, o)),
    pages: (r = t.pages) == null ? void 0 : r.map((s) => ({
      ...s,
      entities: s.entities.map((a) => pn(a, o))
    })),
    metadata: {
      ...t.metadata,
      sceneTransformApplied: !0
    }
  };
}
const Kg = {
  background: "#0b1020",
  foreground: "#ffffff",
  showUnsupportedMarkers: !1,
  showImagePlaceholders: !0,
  showPageBounds: !0,
  minScale: 1e-9,
  maxScale: 1e9,
  wheelZoomFactor: 1.14,
  trueColorByteOrder: "rgb",
  maxInsertDepth: 16,
  fitMode: "auto",
  contrastMode: "adaptive",
  minColorContrast: 2.4,
  maxCurveSegments: 96,
  spatialIndexCellCount: 72,
  maxVerticesPerBatch: 65536,
  textMinPixelHeight: 4,
  maxVisibleTextLabels: 2500,
  powerPreference: "high-performance",
  antialias: !0,
  preserveDrawingBuffer: !1,
  enableSpatialIndex: !0,
  shxGlyphResolver: vu
};
class Ll {
  constructor(e, n = {}) {
    D(this, "canvas"), D(this, "ctx"), D(this, "opts"), D(this, "sourceDocument"), D(this, "document"), D(this, "bounds", dt()), D(this, "view", { centerX: 0, centerY: 0, scale: 1 }), D(this, "fitScale", 1), D(this, "dpr", 1), D(this, "isDragging", !1), D(this, "lastPointer"), D(this, "resizeObserver"), D(this, "imageCache", /* @__PURE__ */ new Map()), D(this, "stats", { total: 0, drawn: 0, skipped: 0, byType: {}, unsupported: {}, renderElapsedMs: 0, backend: "canvas2d" }), D(this, "onStats"), D(this, "onViewChange");
    const i = e.getContext("2d");
    if (!i) throw new Error("Canvas 2D context is not available.");
    this.canvas = e, this.ctx = i, this.opts = { ...Kg, ...n }, this.canvas.classList.add("cad-viewer-canvas"), this.bindEvents(), typeof ResizeObserver < "u" && (this.resizeObserver = new ResizeObserver(() => this.resize()), this.resizeObserver.observe(e)), this.resize();
  }
  captureCanvas() {
    return this.render(), gs([this.canvas]);
  }
  destroy() {
    var e;
    (e = this.resizeObserver) == null || e.disconnect();
  }
  clear() {
    this.sourceDocument = void 0, this.document = void 0, this.bounds = dt(), this.view = { centerX: 0, centerY: 0, scale: 1 }, this.fitScale = 1, this.render(), this.emitViewChange();
  }
  setDocument(e) {
    this.sourceDocument = e, this.document = Ru(e), this.bounds = Nu(this.document, this.boundsOptions()), this.fitToView();
  }
  refreshReferences() {
    this.render(), this.emitViewChange();
  }
  getDocument() {
    return this.document;
  }
  getSourceDocument() {
    return this.sourceDocument;
  }
  setOptions(e) {
    const n = e.fitMode !== void 0 && e.fitMode !== this.opts.fitMode;
    if (Object.assign(this.opts, e), n && this.document) {
      this.fitToView();
      return;
    }
    this.render(), this.emitViewChange();
  }
  getOptions() {
    return { ...this.opts };
  }
  fitToView(e = 0.92, n = this.opts.fitMode) {
    const i = this.document ? Pu(this.document, this.bounds, n, this.boundsOptions()) : this.bounds;
    if (!nt(i)) {
      this.view = { centerX: 0, centerY: 0, scale: 1 }, this.fitScale = 1, this.render(), this.emitViewChange();
      return;
    }
    const r = Math.max(1, this.cssWidth), o = Math.max(1, this.cssHeight), s = Math.max(i.maxX - i.minX, 1e-9), a = Math.max(i.maxY - i.minY, 1e-9), l = this.clampScale(Math.min(r / s, o / a) * e);
    this.fitScale = l, this.view = {
      centerX: (i.minX + i.maxX) / 2,
      centerY: (i.minY + i.maxY) / 2,
      scale: l
    }, this.render(), this.emitViewChange();
  }
  resize() {
    this.dpr = Math.max(1, window.devicePixelRatio || 1);
    const e = Math.max(1, Math.floor(this.cssWidth * this.dpr)), n = Math.max(1, Math.floor(this.cssHeight * this.dpr));
    (this.canvas.width !== e || this.canvas.height !== n) && (this.canvas.width = e, this.canvas.height = n), this.render(), this.emitViewChange();
  }
  zoom(e, n) {
    if (!Number.isFinite(e) || e <= 0) return;
    const i = n ?? { x: this.cssWidth / 2, y: this.cssHeight / 2 }, r = this.screenToWorld(i);
    this.view.scale = this.clampScale(this.view.scale * e);
    const o = this.screenToWorld(i);
    this.view.centerX += r.x - o.x, this.view.centerY += r.y - o.y, this.render(), this.emitViewChange();
  }
  zoomIn() {
    this.zoom(this.opts.wheelZoomFactor);
  }
  zoomOut() {
    this.zoom(1 / this.opts.wheelZoomFactor);
  }
  panByScreenDelta(e, n) {
    !Number.isFinite(e) || !Number.isFinite(n) || (this.view.centerX -= e / this.view.scale, this.view.centerY += n / this.view.scale, this.render(), this.emitViewChange());
  }
  setViewState(e) {
    if (![e.centerX, e.centerY, e.scale].every(Number.isFinite)) throw new Error("Invalid view state.");
    this.view = { ...e, scale: this.clampScale(e.scale) }, this.render(), this.emitViewChange();
  }
  getViewState() {
    return { ...this.view };
  }
  getBounds() {
    return { ...this.bounds };
  }
  getStats() {
    return Qg(this.stats);
  }
  getZoomRatio() {
    return Math.abs(this.fitScale) < 1e-12 ? 1 : this.view.scale / this.fitScale;
  }
  getZoomPercent() {
    return this.getZoomRatio() * 100;
  }
  worldToScreen(e) {
    return {
      x: this.cssWidth / 2 + (e.x - this.view.centerX) * this.view.scale,
      y: this.cssHeight / 2 - (e.y - this.view.centerY) * this.view.scale
    };
  }
  screenToWorld(e) {
    return {
      x: this.view.centerX + (e.x - this.cssWidth / 2) / this.view.scale,
      y: this.view.centerY - (e.y - this.cssHeight / 2) / this.view.scale
    };
  }
  render() {
    var e, n;
    const i = performance.now();
    if (this.stats = { total: 0, drawn: 0, skipped: 0, byType: {}, unsupported: {}, renderElapsedMs: 0, backend: "canvas2d" }, this.clearCanvas(), this.document) {
      this.opts.showPageBounds && (e = this.document.pages) != null && e.length && this.drawPageBounds(this.document);
      for (const r of this.document.entities) this.drawEntityTracked(r, 0);
    }
    return this.stats.renderElapsedMs = performance.now() - i, (n = this.onStats) == null || n.call(this, this.getStats()), this.getStats();
  }
  get cssWidth() {
    return this.canvas.clientWidth || 1;
  }
  get cssHeight() {
    return this.canvas.clientHeight || 1;
  }
  bindEvents() {
    this.canvas.addEventListener("wheel", (n) => {
      n.preventDefault();
      const i = n.deltaY < 0 ? this.opts.wheelZoomFactor : 1 / this.opts.wheelZoomFactor;
      this.zoom(i, { x: n.offsetX, y: n.offsetY });
    }, { passive: !1 }), this.canvas.addEventListener("pointerdown", (n) => {
      this.canvas.setPointerCapture(n.pointerId), this.isDragging = !0, this.lastPointer = { x: n.clientX, y: n.clientY }, this.canvas.classList.add("is-dragging");
    }), this.canvas.addEventListener("pointermove", (n) => {
      !this.isDragging || !this.lastPointer || (this.panByScreenDelta(n.clientX - this.lastPointer.x, n.clientY - this.lastPointer.y), this.lastPointer = { x: n.clientX, y: n.clientY });
    });
    const e = (n) => {
      n && this.canvas.hasPointerCapture(n.pointerId) && this.canvas.releasePointerCapture(n.pointerId), this.isDragging = !1, this.lastPointer = void 0, this.canvas.classList.remove("is-dragging");
    };
    this.canvas.addEventListener("pointerup", e), this.canvas.addEventListener("pointercancel", () => e());
  }
  clearCanvas() {
    const e = this.ctx;
    e.save(), e.setTransform(this.dpr, 0, 0, this.dpr, 0, 0), e.clearRect(0, 0, this.cssWidth, this.cssHeight), e.fillStyle = this.opts.background, e.fillRect(0, 0, this.cssWidth, this.cssHeight), e.restore();
  }
  drawPageBounds(e) {
    var n;
    const i = this.ctx;
    i.save(), i.setTransform(this.dpr, 0, 0, this.dpr, 0, 0), i.strokeStyle = "rgba(148, 163, 184, 0.35)", i.lineWidth = 1, i.setLineDash([8, 6]);
    for (const r of (n = e.pages) != null ? n : []) {
      const o = this.worldToScreen({ x: 0, y: 0 }), s = this.worldToScreen({ x: r.width, y: r.height });
      i.strokeRect(Math.min(o.x, s.x), Math.min(o.y, s.y), Math.abs(s.x - o.x), Math.abs(s.y - o.y));
    }
    i.restore();
  }
  drawEntityTracked(e, n) {
    var i, r;
    this.stats.total++;
    const o = String((i = e.type) != null ? i : "UNKNOWN").toUpperCase();
    this.stats.byType[o] = ((r = this.stats.byType[o]) != null ? r : 0) + 1;
    const s = this.lookupLayer(e.layer);
    if (e.isVisible === !1 || !Mu(s)) {
      this.stats.skipped++;
      return;
    }
    this.drawEntity(e, o, n);
  }
  drawEntity(e, n, i) {
    var r, o;
    switch ((r = e.kind) != null ? r : $t(n)) {
      case "line":
        return this.drawLine(e);
      case "circle":
        return this.drawCircle(e);
      case "arc":
        return this.drawArc(e);
      case "polyline":
        return this.drawPolyline(e);
      case "ellipse":
        return this.drawEllipse(e);
      case "text":
        return this.drawText(e);
      case "point":
        return this.drawPoint(e);
      case "insert":
        return this.drawInsert(e, i);
      case "solid":
        return this.drawSolid(e);
      case "hatch":
        return this.drawHatch(e);
      case "spline":
        return this.drawSpline(e);
      case "path":
        return this.drawPath(e);
      case "image":
        return this.drawImage(e);
      case "viewport":
        return this.markSkipped(n);
      default:
        this.stats.unsupported[n] = ((o = this.stats.unsupported[n]) != null ? o : 0) + 1, this.stats.skipped++, this.opts.showUnsupportedMarkers && this.drawUnsupportedMarker(e);
    }
  }
  beginStyledPath(e, n = !1, i = !0) {
    var r, o;
    const s = this.ctx;
    s.save(), s.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    const a = cn(e, this.document, { foreground: this.opts.foreground, background: this.opts.background, trueColorByteOrder: this.opts.trueColorByteOrder, contrastMode: this.opts.contrastMode, minColorContrast: this.opts.minColorContrast }), l = (r = ts(e, this.document, { foreground: this.opts.foreground, background: this.opts.background, trueColorByteOrder: this.opts.trueColorByteOrder, contrastMode: this.opts.contrastMode, minColorContrast: this.opts.minColorContrast })) != null ? r : a;
    s.strokeStyle = a, s.fillStyle = n ? l : a, s.globalAlpha = en(Number((o = e.opacity) != null ? o : 1), 0, 1), s.lineCap = "round", s.lineJoin = "round";
    const c = typeof e.lineweight == "number" && e.lineweight > 0 ? e.lineweight / 30 : 1, u = zc(e) * Math.abs(this.view.scale);
    s.lineWidth = Math.max(1, Math.min(256, Math.max(c, Number.isFinite(u) ? u : 0)));
    const h = i ? os(e, this.document) : void 0;
    s.setLineDash(h ? h.segments.map((d) => Math.max(0.05, d * this.view.scale)) : []), s.beginPath();
  }
  finishStroke() {
    this.ctx.stroke(), this.ctx.restore(), this.stats.drawn++;
  }
  finishFillStroke(e = !1) {
    e && this.ctx.fill(), this.ctx.stroke(), this.ctx.restore(), this.stats.drawn++;
  }
  drawLine(e) {
    const n = e.startPoint, i = e.endPoint;
    if (!H(n) || !H(i)) return this.markSkipped("LINE");
    this.strokeWorldPolyline(e, [n, i], !1);
  }
  drawCircle(e) {
    const n = e.center, i = Number(e.radius);
    if (!H(n) || !Number.isFinite(i)) return this.markSkipped("CIRCLE");
    this.strokeWorldPolyline(e, zn(ue(n), i, 0, Math.PI * 2, !0), !0);
  }
  drawArc(e) {
    const n = e.center, i = Number(e.radius), r = Number(e.startAngle), o = Number(e.endAngle);
    if (!H(n) || !Number.isFinite(i) || !Number.isFinite(r) || !Number.isFinite(o)) return this.markSkipped("ARC");
    this.strokeWorldPolyline(e, zn(ue(n), i, r, o, !0), !1);
  }
  drawPolyline(e) {
    var n, i;
    const r = (n = e.vertices) != null ? n : e.points;
    if (!Array.isArray(r) || r.length < 2) return this.markSkipped(String(e.type));
    const o = Xc(e), s = [], a = o ? r.length : r.length - 1;
    for (let l = 0; l < a; l++) {
      const c = r[l], u = r[(l + 1) % r.length];
      if (!H(c) || !H(u)) continue;
      const h = Jc(c, u, Number((i = c.bulge) != null ? i : 0));
      s.length > 0 && h.shift(), s.push(...h);
    }
    this.strokeWorldPolyline(e, s, o);
  }
  drawEllipse(e) {
    var n, i, r, o, s;
    const a = e.center, l = e.majorAxisEndPoint, c = Number((n = e.axisRatio) != null ? n : 1);
    if (!H(a) || !H(l)) return this.markSkipped("ELLIPSE");
    const u = ms(a, l, c, Number((i = e.startAngle) != null ? i : 0), Number((r = e.endAngle) != null ? r : Math.PI * 2)), h = Math.abs(Number((o = e.endAngle) != null ? o : Math.PI * 2) - Number((s = e.startAngle) != null ? s : 0)) >= Math.PI * 2 - 1e-6;
    this.strokeWorldPolyline(e, u, h);
  }
  drawPoint(e) {
    var n, i, r;
    const o = (r = (i = (n = e.point) != null ? n : e.location) != null ? i : e.center) != null ? r : e.insertionPoint;
    if (!H(o)) return this.markSkipped("POINT");
    const s = this.worldToScreen(o);
    this.beginStyledPath(e), this.ctx.moveTo(s.x - 3, s.y), this.ctx.lineTo(s.x + 3, s.y), this.ctx.moveTo(s.x, s.y - 3), this.ctx.lineTo(s.x, s.y + 3), this.finishStroke();
  }
  drawText(e) {
    var n, i, r, o, s, a, l, c, u, h;
    const d = (Number((n = e.halign) != null ? n : 0) !== 0 || Number((i = e.valign) != null ? i : 0) !== 0) && H(e.endPoint) ? e.endPoint : (o = (r = e.insertionPoint) != null ? r : e.startPoint) != null ? o : e.center, f = String((l = (a = (s = e.rawText) != null ? s : e.text) != null ? a : e.value) != null ? l : ""), m = Number((u = (c = e.textHeight) != null ? c : e.height) != null ? u : 1);
    if (!H(d) || !f || !Number.isFinite(m) || m === 0) return this.markSkipped(String(e.type));
    this.drawTextAt(e, d, m, Number((h = e.rotation) != null ? h : 0));
  }
  drawInsert(e, n) {
    var i, r;
    const o = this.lookupBlock((i = e.blockName) != null ? i : e.name);
    if (o && n < this.opts.maxInsertDepth) {
      const c = Cs(e, (r = o.basePoint) != null ? r : { x: 0, y: 0 });
      for (const u of o.entities) {
        const h = Su(u, e, this.document, { foreground: this.opts.foreground, background: this.opts.background, trueColorByteOrder: this.opts.trueColorByteOrder, contrastMode: this.opts.contrastMode, minColorContrast: this.opts.minColorContrast }), d = Fu(h, e, this.document);
        this.drawEntityTracked(pn(d, c), n + 1);
      }
      return;
    }
    const s = e.insertionPoint;
    if (!H(s)) return this.markSkipped("INSERT");
    const a = this.worldToScreen(s);
    this.beginStyledPath(e);
    const l = 5;
    if (this.ctx.rect(a.x - l, a.y - l, l * 2, l * 2), this.finishStroke(), Array.isArray(e.attribs)) for (const c of e.attribs) this.drawText(c);
  }
  drawSolid(e) {
    var n;
    const i = (n = e.vertices) != null ? n : e.points;
    if (!Array.isArray(i) || i.length < 3) return this.markSkipped(String(e.type));
    this.beginStyledPath(e, !0);
    const r = this.worldToScreen(i[0]);
    this.ctx.moveTo(r.x, r.y);
    for (const o of i.slice(1)) {
      if (!H(o)) continue;
      const s = this.worldToScreen(o);
      this.ctx.lineTo(s.x, s.y);
    }
    this.ctx.closePath(), this.finishFillStroke(!0);
  }
  drawHatch(e) {
    var n, i;
    if (e.hatch) {
      if (e.hatch.status !== "ready") return this.markSkipped("HATCH");
      this.beginStyledPath(e, !1, !1);
      for (const o of e.hatch.segments) {
        const s = this.worldToScreen(o.start), a = this.worldToScreen(o.end);
        this.ctx.moveTo(s.x, s.y), this.ctx.lineTo(a.x, a.y);
      }
      this.ctx.stroke();
      for (const o of e.hatch.dots) {
        const s = this.worldToScreen(o);
        this.ctx.beginPath(), this.ctx.arc(s.x, s.y, Math.max(0.5, this.ctx.lineWidth / 2), 0, Math.PI * 2), this.ctx.fill();
      }
      this.ctx.restore(), this.stats.drawn++;
      return;
    }
    const r = e.loops;
    if (!Array.isArray(r) || r.length === 0) return this.markSkipped("HATCH");
    this.beginStyledPath(e, !0);
    for (const o of r)
      if ((n = o.commands) != null && n.length) this.addPathCommands(o.commands);
      else if ((i = o.vertices) != null && i.length) {
        const s = this.worldToScreen(o.vertices[0]);
        this.ctx.moveTo(s.x, s.y);
        for (const a of o.vertices.slice(1)) {
          const l = this.worldToScreen(a);
          this.ctx.lineTo(l.x, l.y);
        }
        this.ctx.closePath();
      }
    this.finishFillStroke(!!ts(e, this.document, { foreground: this.opts.foreground, background: this.opts.background, trueColorByteOrder: this.opts.trueColorByteOrder, contrastMode: this.opts.contrastMode, minColorContrast: this.opts.minColorContrast }));
  }
  drawSpline(e) {
    var n;
    const i = (n = e.fitPoints) != null && n.length ? e.fitPoints : e.controlPoints;
    if (!i || i.length < 2) return this.markSkipped("SPLINE");
    this.strokeWorldPolyline(e, i, !!e.isClosed);
  }
  drawPath(e) {
    var n;
    if (!((n = e.commands) != null && n.length)) return this.markSkipped(String(e.type));
    this.beginStyledPath(e, !!e.fillColor), this.addPathCommands(e.commands), this.finishFillStroke(!!e.fillColor);
  }
  addPathCommands(e) {
    for (const n of e)
      if (n.cmd === "M") {
        const i = this.worldToScreen(n.points[0]);
        this.ctx.moveTo(i.x, i.y);
      } else if (n.cmd === "L") {
        const i = this.worldToScreen(n.points[0]);
        this.ctx.lineTo(i.x, i.y);
      } else if (n.cmd === "C") {
        const [i, r, o] = n.points.map((s) => this.worldToScreen(s));
        this.ctx.bezierCurveTo(i.x, i.y, r.x, r.y, o.x, o.y);
      } else if (n.cmd === "Q") {
        const [i, r] = n.points.map((o) => this.worldToScreen(o));
        this.ctx.quadraticCurveTo(i.x, i.y, r.x, r.y);
      } else n.cmd === "Z" && this.ctx.closePath();
  }
  drawImage(e) {
    var n, i;
    const r = e.insertionPoint;
    if (!H(r)) return this.markSkipped(String(e.type));
    const o = Number((n = e.width) != null ? n : 32), s = Number((i = e.height) != null ? i : 32), a = this.worldToScreen(r), l = this.worldToScreen({ x: r.x + o, y: r.y - s }), c = Math.min(a.x, l.x), u = Math.min(a.y, l.y), h = Math.abs(l.x - a.x), d = Math.abs(l.y - a.y), f = e.imageDataUrl;
    if (f) {
      const m = this.getImage(f);
      if (m.complete && m.naturalWidth > 0) {
        this.ctx.save(), this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0), this.ctx.drawImage(m, c, u, h, d), this.ctx.restore(), this.stats.drawn++;
        return;
      }
      m.onload = () => this.render();
    }
    if (!this.opts.showImagePlaceholders) return this.markSkipped(String(e.type));
    this.beginStyledPath(e), this.ctx.rect(c, u, h, d), this.ctx.moveTo(c, u), this.ctx.lineTo(c + h, u + d), this.ctx.moveTo(c + h, u), this.ctx.lineTo(c, u + d), this.finishStroke();
  }
  getImage(e) {
    let n = this.imageCache.get(e);
    return n || (n = new Image(), n.src = e, this.imageCache.set(e, n)), n;
  }
  drawUnsupportedMarker(e) {
    const n = this.entityAnchor(e);
    if (!n) return;
    const i = this.worldToScreen(n);
    this.beginStyledPath(e), this.ctx.moveTo(i.x - 4, i.y - 4), this.ctx.lineTo(i.x + 4, i.y + 4), this.ctx.moveTo(i.x + 4, i.y - 4), this.ctx.lineTo(i.x - 4, i.y + 4), this.finishStroke();
  }
  drawTextAt(e, n, i, r) {
    var o, s, a;
    const l = this.ctx, c = this.worldToScreen(n);
    l.save(), l.setTransform(this.dpr, 0, 0, this.dpr, 0, 0), l.translate(c.x, c.y), l.rotate(-r);
    const u = Number((o = e.generationFlag) != null ? o : 0), h = Number((s = e.xScale) != null ? s : 1);
    l.scale((u & 2 ? -1 : 1) * (Number.isFinite(h) && Math.abs(h) > 1e-9 ? Math.abs(h) : 1), u & 4 ? -1 : 1);
    const d = Math.abs(i) * this.view.scale;
    l.fillStyle = cn(e, this.document, { foreground: this.opts.foreground, background: this.opts.background, trueColorByteOrder: this.opts.trueColorByteOrder, contrastMode: this.opts.contrastMode, minColorContrast: this.opts.minColorContrast }), l.globalAlpha = en(Number((a = e.opacity) != null ? a : 1), 0, 1), Zc(l, e, d), l.restore(), this.stats.drawn++;
  }
  strokeWorldPolyline(e, n, i) {
    const r = n.filter(H);
    if (r.length < 2) return this.markSkipped(String(e.type));
    const o = os(e, this.document);
    if (o) {
      const a = Du(r, i, o);
      this.beginStyledPath(e, !1, !1);
      for (const [c, u] of a.segments) {
        const h = this.worldToScreen(c), d = this.worldToScreen(u);
        this.ctx.moveTo(h.x, h.y), this.ctx.lineTo(d.x, d.y);
      }
      const l = _u(a, this.opts.shxGlyphResolver, (c) => {
        const u = this.worldToScreen(c[0]);
        this.ctx.moveTo(u.x, u.y);
        for (let h = 1; h < c.length; h++) {
          const d = this.worldToScreen(c[h]);
          this.ctx.lineTo(d.x, d.y);
        }
      });
      if (this.ctx.stroke(), l.length > 0) {
        this.ctx.setLineDash([]), this.ctx.beginPath();
        const c = Math.max(0.5, this.ctx.lineWidth / 2);
        for (const u of l) {
          const h = this.worldToScreen(u);
          this.ctx.moveTo(h.x + c, h.y), this.ctx.arc(h.x, h.y, c, 0, Math.PI * 2);
        }
        this.ctx.fillStyle = this.ctx.strokeStyle, this.ctx.fill();
      }
      this.ctx.restore(), this.stats.drawn++;
      return;
    }
    this.beginStyledPath(e);
    const s = this.worldToScreen(r[0]);
    this.ctx.moveTo(s.x, s.y);
    for (const a of r.slice(1)) {
      const l = this.worldToScreen(a);
      this.ctx.lineTo(l.x, l.y);
    }
    i && this.ctx.closePath(), this.finishStroke();
  }
  markSkipped(e) {
    var n;
    this.stats.skipped++, this.stats.unsupported[e] = (n = this.stats.unsupported[e]) != null ? n : 0;
  }
  entityAnchor(e) {
    for (const n of ["startPoint", "insertionPoint", "center", "point", "location"]) {
      const i = e[n];
      if (H(i)) return ue(i);
    }
    if (Array.isArray(e.vertices) && H(e.vertices[0])) return ue(e.vertices[0]);
    if (Array.isArray(e.commands) && e.commands.length) {
      const n = e.commands.find((i) => i.points.length > 0);
      if (n) return ue(n.points[0]);
    }
  }
  lookupLayer(e) {
    var n, i;
    if (!(!this.document || !e))
      return (i = (n = this.document.layers[e]) != null ? n : this.document.layers[e.toLowerCase()]) != null ? i : Object.values(this.document.layers).find((r) => r.name.toLowerCase() === e.toLowerCase());
  }
  lookupBlock(e) {
    var n, i;
    if (!(!this.document || !e))
      return (i = (n = this.document.blocks[e]) != null ? n : this.document.blocks[e.toLowerCase()]) != null ? i : Object.values(this.document.blocks).find((r) => r.name.toLowerCase() === e.toLowerCase());
  }
  clampScale(e) {
    return Math.min(this.opts.maxScale, Math.max(this.opts.minScale, e));
  }
  boundsOptions() {
    return { maxInsertDepth: this.opts.maxInsertDepth, maxCurveSegments: this.opts.maxCurveSegments };
  }
  emitViewChange() {
    var e;
    (e = this.onViewChange) == null || e.call(this, {
      view: this.getViewState(),
      fitScale: this.fitScale,
      zoomRatio: this.getZoomRatio(),
      zoomPercent: this.getZoomPercent(),
      bounds: this.getBounds()
    });
  }
}
function Qg(t) {
  return {
    total: t.total,
    drawn: t.drawn,
    skipped: t.skipped,
    byType: { ...t.byType },
    unsupported: { ...t.unsupported },
    renderElapsedMs: t.renderElapsedMs,
    backend: t.backend,
    primitiveCount: t.primitiveCount,
    visiblePrimitiveCount: t.visiblePrimitiveCount,
    culledPrimitiveCount: t.culledPrimitiveCount,
    gpuMemoryBytes: t.gpuMemoryBytes,
    buildElapsedMs: t.buildElapsedMs
  };
}
const Jg = {
  background: "#0b1020",
  foreground: "#ffffff",
  showUnsupportedMarkers: !1,
  showImagePlaceholders: !0,
  showPageBounds: !0,
  minScale: 1e-9,
  maxScale: 1e9,
  wheelZoomFactor: 1.14,
  trueColorByteOrder: "rgb",
  maxInsertDepth: 16,
  fitMode: "auto",
  contrastMode: "adaptive",
  minColorContrast: 2.4,
  maxCurveSegments: 96,
  spatialIndexCellCount: 72,
  maxVerticesPerBatch: 65536,
  textMinPixelHeight: 4,
  maxVisibleTextLabels: 2500,
  powerPreference: "high-performance",
  antialias: !0,
  preserveDrawingBuffer: !1,
  enableSpatialIndex: !0,
  shxGlyphResolver: vu
};
class Dl {
  constructor(e, n = {}) {
    D(this, "canvas"), D(this, "backend", "webgl"), D(this, "gl"), D(this, "program"), D(this, "eventController", new AbortController()), D(this, "imageCache", /* @__PURE__ */ new Map()), D(this, "opts"), D(this, "sourceDocument"), D(this, "document"), D(this, "bounds", dt()), D(this, "view", { centerX: 0, centerY: 0, scale: 1 }), D(this, "fitScale", 1), D(this, "dpr", 1), D(this, "isDragging", !1), D(this, "lastPointer"), D(this, "resizeObserver"), D(this, "overlayCanvas"), D(this, "overlayCtx"), D(this, "scene"), D(this, "stats", { total: 0, drawn: 0, skipped: 0, byType: {}, unsupported: {}, renderElapsedMs: 0, backend: "webgl", primitiveCount: 0, visiblePrimitiveCount: 0, culledPrimitiveCount: 0, gpuMemoryBytes: 0, buildElapsedMs: 0 }), D(this, "rafHandle", 0), D(this, "onStats"), D(this, "onViewChange");
    const i = eb(e, n);
    if (!i) throw new Error('WebGL is not available. Use renderer: "canvas2d" to force the Canvas2D fallback.');
    this.canvas = e, this.gl = i, this.program = tb(i), this.opts = { ...Jg, ...n }, this.canvas.classList.add("cad-viewer-canvas", "cad-viewer-webgl-canvas"), this.createOverlayCanvas(), this.bindEvents(), typeof ResizeObserver < "u" && (this.resizeObserver = new ResizeObserver(() => this.resize()), this.resizeObserver.observe(e)), this.resize();
  }
  captureCanvas() {
    return this.render(), gs([this.canvas, ...this.overlayCanvas ? [this.overlayCanvas] : []]);
  }
  static isSupported() {
    return Bu();
  }
  destroy() {
    var e, n;
    this.eventController.abort(), (e = this.resizeObserver) == null || e.disconnect(), this.cancelScheduledRender(), this.disposeScene(), (n = this.overlayCanvas) == null || n.remove();
  }
  clear() {
    this.sourceDocument = void 0, this.document = void 0, this.bounds = dt(), this.view = { centerX: 0, centerY: 0, scale: 1 }, this.fitScale = 1, this.disposeScene(), this.render(), this.emitViewChange();
  }
  setDocument(e) {
    this.sourceDocument = e, this.document = Ru(e), this.bounds = Nu(this.document, this.boundsOptions()), this.disposeScene();
    const n = Ol(this.document, this.opts, this.bounds);
    this.scene = Rl(this.gl, n), this.stats = Ul(this.scene, 0), this.fitToView();
  }
  refreshReferences() {
    if (!this.document) return;
    const e = { ...this.view }, n = this.fitScale;
    this.disposeScene();
    const i = Ol(this.document, this.opts, this.bounds);
    this.scene = Rl(this.gl, i), this.stats = Ul(this.scene, 0), this.view = e, this.fitScale = n, this.render(), this.emitViewChange();
  }
  getDocument() {
    return this.document;
  }
  getSourceDocument() {
    return this.sourceDocument;
  }
  setOptions(e) {
    var n, i;
    const r = ab(this.opts, e), o = e.fitMode !== void 0 && e.fitMode !== this.opts.fitMode;
    if (this.opts = { ...this.opts, ...e }, r && ((n = this.sourceDocument) != null ? n : this.document)) {
      this.setDocument((i = this.sourceDocument) != null ? i : this.document);
      return;
    }
    if (o && this.document) {
      this.fitToView();
      return;
    }
    this.render(), this.emitViewChange();
  }
  getOptions() {
    return { ...this.opts };
  }
  fitToView(e = 0.92, n = this.opts.fitMode) {
    const i = this.document ? Pu(this.document, this.bounds, n, this.boundsOptions()) : this.bounds;
    if (!nt(i)) {
      this.view = { centerX: 0, centerY: 0, scale: 1 }, this.fitScale = 1, this.render(), this.emitViewChange();
      return;
    }
    const r = Math.max(1, this.cssWidth), o = Math.max(1, this.cssHeight), s = Math.max(i.maxX - i.minX, 1e-9), a = Math.max(i.maxY - i.minY, 1e-9), l = this.clampScale(Math.min(r / s, o / a) * e);
    this.fitScale = l, this.view = {
      centerX: (i.minX + i.maxX) / 2,
      centerY: (i.minY + i.maxY) / 2,
      scale: l
    }, this.render(), this.emitViewChange();
  }
  resize() {
    this.dpr = Math.max(1, window.devicePixelRatio || 1);
    const e = Math.max(1, Math.floor(this.cssWidth * this.dpr)), n = Math.max(1, Math.floor(this.cssHeight * this.dpr));
    (this.canvas.width !== e || this.canvas.height !== n) && (this.canvas.width = e, this.canvas.height = n), this.resizeOverlay(e, n), this.render(), this.emitViewChange();
  }
  zoom(e, n) {
    if (!Number.isFinite(e) || e <= 0) return;
    const i = n ?? { x: this.cssWidth / 2, y: this.cssHeight / 2 }, r = this.screenToWorld(i);
    this.view.scale = this.clampScale(this.view.scale * e);
    const o = this.screenToWorld(i);
    this.view.centerX += r.x - o.x, this.view.centerY += r.y - o.y, this.scheduleRender(), this.emitViewChange();
  }
  zoomIn() {
    this.zoom(this.opts.wheelZoomFactor);
  }
  zoomOut() {
    this.zoom(1 / this.opts.wheelZoomFactor);
  }
  panByScreenDelta(e, n) {
    !Number.isFinite(e) || !Number.isFinite(n) || (this.view.centerX -= e / this.view.scale, this.view.centerY += n / this.view.scale, this.scheduleRender(), this.emitViewChange());
  }
  setViewState(e) {
    if (![e.centerX, e.centerY, e.scale].every(Number.isFinite)) throw new Error("Invalid view state.");
    this.view = { ...e, scale: this.clampScale(e.scale) }, this.render(), this.emitViewChange();
  }
  getViewState() {
    return { ...this.view };
  }
  getBounds() {
    return { ...this.bounds };
  }
  getStats() {
    return lb(this.stats);
  }
  getZoomRatio() {
    return Math.abs(this.fitScale) < 1e-12 ? 1 : this.view.scale / this.fitScale;
  }
  getZoomPercent() {
    return this.getZoomRatio() * 100;
  }
  worldToScreen(e) {
    return {
      x: this.cssWidth / 2 + (e.x - this.view.centerX) * this.view.scale,
      y: this.cssHeight / 2 - (e.y - this.view.centerY) * this.view.scale
    };
  }
  screenToWorld(e) {
    return {
      x: this.view.centerX + (e.x - this.cssWidth / 2) / this.view.scale,
      y: this.view.centerY - (e.y - this.cssHeight / 2) / this.view.scale
    };
  }
  render() {
    return this.cancelScheduledRender(), this.renderNow();
  }
  renderNow() {
    var e;
    const n = performance.now(), i = this.gl;
    i.viewport(0, 0, this.canvas.width, this.canvas.height);
    const r = as(this.opts.background, [11, 16, 32, 255]);
    i.clearColor(r[0] / 255, r[1] / 255, r[2] / 255, r[3] / 255), i.clear(i.COLOR_BUFFER_BIT), i.disable(i.DEPTH_TEST), i.enable(i.BLEND), i.blendFunc(i.SRC_ALPHA, i.ONE_MINUS_SRC_ALPHA);
    let o = 0, s = 0;
    const a = this.scene, l = this.visibleWorldBounds();
    if (a) {
      i.useProgram(this.program.program), i.uniform2f(this.program.uViewCenter, this.view.centerX - a.origin.x, this.view.centerY - a.origin.y), i.uniform1f(this.program.uScale, this.view.scale * this.dpr), i.uniform2f(this.program.uViewport, this.canvas.width, this.canvas.height), i.uniform1f(this.program.uPointSize, Math.max(1, this.dpr));
      const u = this.drawBatches(a.lineBatches, i.LINES, l);
      o += u.visible, s += u.culled;
      const h = this.drawBatches(a.triangleBatches, i.TRIANGLES, l);
      o += h.visible, s += h.culled;
      const d = this.drawBatches(a.lineTypePointBatches, i.POINTS, l);
      o += d.visible, s += d.culled, i.uniform1f(this.program.uPointSize, Math.max(2, Math.min(12, 4 * this.dpr)));
      const f = this.drawBatches(a.pointBatches, i.POINTS, l);
      o += f.visible, s += f.culled;
    }
    this.renderOverlay(l);
    const c = performance.now() - n;
    return this.stats = a ? { ...a.stats, renderElapsedMs: c, backend: "webgl", primitiveCount: a.primitiveCount, visiblePrimitiveCount: o, culledPrimitiveCount: s, gpuMemoryBytes: a.gpuMemoryBytes, buildElapsedMs: a.buildElapsedMs } : { total: 0, drawn: 0, skipped: 0, byType: {}, unsupported: {}, renderElapsedMs: c, backend: "webgl", primitiveCount: 0, visiblePrimitiveCount: 0, culledPrimitiveCount: 0, gpuMemoryBytes: 0, buildElapsedMs: 0 }, (e = this.onStats) == null || e.call(this, this.getStats()), this.getStats();
  }
  drawBatches(e, n, i) {
    const r = this.gl;
    let o = 0, s = 0;
    for (const a of e) {
      if (!Fr(a.bounds, i)) {
        s += a.primitiveCount;
        continue;
      }
      r.bindBuffer(r.ARRAY_BUFFER, a.positionBuffer), r.enableVertexAttribArray(this.program.aPosition), r.vertexAttribPointer(this.program.aPosition, 2, r.FLOAT, !1, 0, 0), r.bindBuffer(r.ARRAY_BUFFER, a.colorBuffer), r.enableVertexAttribArray(this.program.aColor), r.vertexAttribPointer(this.program.aColor, 4, r.UNSIGNED_BYTE, !0, 0, 0), r.drawArrays(n, 0, a.vertexCount), o += a.primitiveCount;
    }
    return { visible: o, culled: s };
  }
  scheduleRender() {
    this.rafHandle || (this.rafHandle = window.requestAnimationFrame(() => {
      this.rafHandle = 0, this.renderNow();
    }));
  }
  cancelScheduledRender() {
    this.rafHandle && (window.cancelAnimationFrame(this.rafHandle), this.rafHandle = 0);
  }
  renderOverlay(e) {
    var n, i;
    const r = this.overlayCtx, o = this.overlayCanvas;
    !r || !o || (r.save(), r.setTransform(this.dpr, 0, 0, this.dpr, 0, 0), r.clearRect(0, 0, this.cssWidth, this.cssHeight), this.opts.showPageBounds && (i = (n = this.document) == null ? void 0 : n.pages) != null && i.length && this.drawPageBoundsOverlay(r), this.scene && (this.drawImagesOverlay(r, this.scene.imageItems, e), this.drawTextOverlay(r, this.scene.textItems, e)), r.restore());
  }
  drawPageBoundsOverlay(e) {
    var n, i;
    if ((i = (n = this.document) == null ? void 0 : n.pages) != null && i.length) {
      e.save(), e.strokeStyle = "rgba(148, 163, 184, 0.34)", e.lineWidth = 1, e.setLineDash([8, 6]);
      for (const r of this.document.pages) {
        const o = this.worldToScreen({ x: 0, y: 0 }), s = this.worldToScreen({ x: r.width, y: r.height });
        e.strokeRect(Math.min(o.x, s.x), Math.min(o.y, s.y), Math.abs(s.x - o.x), Math.abs(s.y - o.y));
      }
      e.restore();
    }
  }
  drawTextOverlay(e, n, i) {
    const r = this.opts.maxVisibleTextLabels;
    let o = 0;
    for (const s of n) {
      if (o >= r) break;
      const a = Math.abs(s.height) * this.view.scale;
      if (a * s.maxRunHeight < this.opts.textMinPixelHeight || (s.layout || (s.layout = Gc(e, s.entity, s.parsed), s.bounds = Jm(s.entity, s.layout, s.point)), !Fr(s.bounds, i))) continue;
      const l = this.worldToScreen(s.point);
      e.save(), e.translate(l.x, l.y), e.rotate(-s.rotation), e.scale((s.generationFlag & 2 ? -1 : 1) * s.xScale, s.generationFlag & 4 ? -1 : 1), e.fillStyle = s.color, e.globalAlpha = s.opacity, Zc(e, s.entity, a, s.layout), e.restore(), o++;
    }
  }
  drawImagesOverlay(e, n, i) {
    for (const r of n) {
      if (!Fr(r.bounds, i)) continue;
      const o = this.worldToScreen(r.point), s = this.worldToScreen({ x: r.point.x + r.width, y: r.point.y - r.height }), a = Math.min(o.x, s.x), l = Math.min(o.y, s.y), c = Math.abs(s.x - o.x), u = Math.abs(s.y - o.y);
      if (!(c < 1 || u < 1)) {
        if (r.source) {
          const h = this.getImage(r.source);
          if (h.complete && h.naturalWidth > 0) {
            e.save(), e.globalAlpha = r.opacity, e.drawImage(h, a, l, c, u), e.restore();
            continue;
          }
          h.onload = () => this.scheduleRender();
        }
        this.opts.showImagePlaceholders && (e.save(), e.strokeStyle = r.color, e.globalAlpha = r.opacity, e.lineWidth = 1, e.strokeRect(a, l, c, u), e.beginPath(), e.moveTo(a, l), e.lineTo(a + c, l + u), e.moveTo(a + c, l), e.lineTo(a, l + u), e.stroke(), e.restore());
      }
    }
  }
  getImage(e) {
    let n = this.imageCache.get(e);
    return n || (n = new Image(), n.src = e, this.imageCache.set(e, n)), n;
  }
  createOverlayCanvas() {
    const e = this.canvas.parentElement;
    if (!e || typeof document > "u") return;
    window.getComputedStyle(e).position === "static" && (e.style.position = "relative");
    const n = document.createElement("canvas");
    n.className = "cad-viewer-text-overlay", n.setAttribute("aria-hidden", "true"), n.style.position = "absolute", n.style.inset = "0", n.style.width = "100%", n.style.height = "100%", n.style.pointerEvents = "none", n.style.zIndex = "1";
    const i = n.getContext("2d");
    i && (e.appendChild(n), this.overlayCanvas = n, this.overlayCtx = i);
  }
  resizeOverlay(e, n) {
    this.overlayCanvas && (this.overlayCanvas.width !== e || this.overlayCanvas.height !== n) && (this.overlayCanvas.width = e, this.overlayCanvas.height = n);
  }
  bindEvents() {
    const e = this.eventController.signal;
    this.canvas.addEventListener("wheel", (i) => {
      i.preventDefault();
      const r = i.deltaY < 0 ? this.opts.wheelZoomFactor : 1 / this.opts.wheelZoomFactor;
      this.zoom(r, { x: i.offsetX, y: i.offsetY });
    }, { passive: !1, signal: e }), this.canvas.addEventListener("pointerdown", (i) => {
      this.canvas.setPointerCapture(i.pointerId), this.isDragging = !0, this.lastPointer = { x: i.clientX, y: i.clientY }, this.canvas.classList.add("is-dragging");
    }, { signal: e }), this.canvas.addEventListener("pointermove", (i) => {
      !this.isDragging || !this.lastPointer || (this.panByScreenDelta(i.clientX - this.lastPointer.x, i.clientY - this.lastPointer.y), this.lastPointer = { x: i.clientX, y: i.clientY });
    }, { signal: e });
    const n = (i) => {
      i && this.canvas.hasPointerCapture(i.pointerId) && this.canvas.releasePointerCapture(i.pointerId), this.isDragging = !1, this.lastPointer = void 0, this.canvas.classList.remove("is-dragging");
    };
    this.canvas.addEventListener("pointerup", n, { signal: e }), this.canvas.addEventListener("pointercancel", () => n(), { signal: e }), this.canvas.addEventListener("webglcontextlost", (i) => {
      i.preventDefault(), this.cancelScheduledRender();
    }, { signal: e });
  }
  visibleWorldBounds() {
    const e = this.cssWidth / Math.max(this.view.scale, 1e-12) / 2, n = this.cssHeight / Math.max(this.view.scale, 1e-12) / 2;
    return {
      minX: this.view.centerX - e,
      maxX: this.view.centerX + e,
      minY: this.view.centerY - n,
      maxY: this.view.centerY + n
    };
  }
  get cssWidth() {
    return this.canvas.clientWidth || 1;
  }
  get cssHeight() {
    return this.canvas.clientHeight || 1;
  }
  clampScale(e) {
    return Math.min(this.opts.maxScale, Math.max(this.opts.minScale, e));
  }
  boundsOptions() {
    return { maxInsertDepth: this.opts.maxInsertDepth, maxCurveSegments: this.opts.maxCurveSegments };
  }
  disposeScene() {
    if (!this.scene) return;
    const e = this.gl;
    for (const n of [...this.scene.lineBatches, ...this.scene.triangleBatches, ...this.scene.lineTypePointBatches, ...this.scene.pointBatches])
      e.deleteBuffer(n.positionBuffer), e.deleteBuffer(n.colorBuffer);
    this.scene = void 0;
  }
  emitViewChange() {
    var e;
    (e = this.onViewChange) == null || e.call(this, {
      view: this.getViewState(),
      fitScale: this.fitScale,
      zoomRatio: this.getZoomRatio(),
      zoomPercent: this.getZoomPercent(),
      bounds: this.getBounds()
    });
  }
}
function Bu() {
  var t, e;
  if (typeof document > "u") return !1;
  const n = document.createElement("canvas");
  return !!((e = (t = n.getContext("webgl2")) != null ? t : n.getContext("webgl")) != null ? e : n.getContext("experimental-webgl"));
}
function eb(t, e) {
  var n, i, r, o, s, a;
  const l = {
    alpha: !1,
    antialias: (n = e.antialias) != null ? n : !0,
    depth: !1,
    stencil: !1,
    preserveDrawingBuffer: (i = e.preserveDrawingBuffer) != null ? i : !1,
    powerPreference: (r = e.powerPreference) != null ? r : "high-performance"
  };
  return (a = (s = (o = t.getContext("webgl2", l)) != null ? o : t.getContext("webgl", l)) != null ? s : t.getContext("experimental-webgl", l)) != null ? a : void 0;
}
function tb(t) {
  var e;
  const n = `
    attribute vec2 a_position;
    attribute vec4 a_color;
    uniform vec2 u_viewCenter;
    uniform float u_scale;
    uniform vec2 u_viewport;
    uniform float u_pointSize;
    varying vec4 v_color;
    void main() {
      vec2 screen = vec2(
        u_viewport.x * 0.5 + (a_position.x - u_viewCenter.x) * u_scale,
        u_viewport.y * 0.5 - (a_position.y - u_viewCenter.y) * u_scale
      );
      vec2 clip = vec2(screen.x / u_viewport.x * 2.0 - 1.0, 1.0 - screen.y / u_viewport.y * 2.0);
      gl_Position = vec4(clip, 0.0, 1.0);
      gl_PointSize = u_pointSize;
      v_color = a_color;
    }
  `, i = `
    precision mediump float;
    varying vec4 v_color;
    void main() {
      gl_FragColor = v_color;
    }
  `, r = _l(t, t.VERTEX_SHADER, n), o = _l(t, t.FRAGMENT_SHADER, i), s = t.createProgram();
  if (!s) throw new Error("Failed to create WebGL program.");
  if (t.attachShader(s, r), t.attachShader(s, o), t.linkProgram(s), !t.getProgramParameter(s, t.LINK_STATUS)) {
    const h = (e = t.getProgramInfoLog(s)) != null ? e : "Unknown WebGL program link error.";
    throw t.deleteProgram(s), new Error(h);
  }
  t.deleteShader(r), t.deleteShader(o);
  const a = t.getUniformLocation(s, "u_viewCenter"), l = t.getUniformLocation(s, "u_scale"), c = t.getUniformLocation(s, "u_viewport"), u = t.getUniformLocation(s, "u_pointSize");
  if (!a || !l || !c || !u) throw new Error("Failed to resolve WebGL shader uniforms.");
  return {
    program: s,
    aPosition: t.getAttribLocation(s, "a_position"),
    aColor: t.getAttribLocation(s, "a_color"),
    uViewCenter: a,
    uScale: l,
    uViewport: c,
    uPointSize: u
  };
}
function _l(t, e, n) {
  var i;
  const r = t.createShader(e);
  if (!r) throw new Error("Failed to create WebGL shader.");
  if (t.shaderSource(r, n), t.compileShader(r), !t.getShaderParameter(r, t.COMPILE_STATUS)) {
    const o = (i = t.getShaderInfoLog(r)) != null ? i : "Unknown WebGL shader compile error.";
    throw t.deleteShader(r), new Error(o);
  }
  return r;
}
function Rl(t, e) {
  let n = 0;
  const i = (l) => l.map((c) => {
    const u = Bl(t, c.positions), h = Bl(t, c.colors), d = c.positions.byteLength + c.colors.byteLength;
    return n += d, {
      positionBuffer: u,
      colorBuffer: h,
      vertexCount: c.positions.length / 2,
      primitiveCount: c.primitiveCount,
      bounds: c.bounds,
      gpuBytes: d
    };
  }), r = i(e.lineBatches), o = i(e.triangleBatches), s = i(e.lineTypePointBatches), a = i(e.pointBatches);
  return {
    origin: e.origin,
    lineBatches: r,
    triangleBatches: o,
    lineTypePointBatches: s,
    pointBatches: a,
    textItems: e.textItems,
    imageItems: e.imageItems,
    stats: e.stats,
    primitiveCount: e.primitiveCount,
    gpuMemoryBytes: n,
    buildElapsedMs: e.buildElapsedMs
  };
}
function Bl(t, e) {
  const n = t.createBuffer();
  if (!n) throw new Error("Failed to create WebGL buffer.");
  return t.bindBuffer(t.ARRAY_BUFFER, n), t.bufferData(t.ARRAY_BUFFER, e, t.STATIC_DRAW), n;
}
function Ol(t, e, n) {
  const i = performance.now(), r = nt(n) ? { x: (n.minX + n.maxX) / 2, y: (n.minY + n.maxY) / 2 } : { x: 0, y: 0 }, o = new nb(t, e, n, r);
  for (const a of t.entities) o.addEntityTracked(a, 0);
  const s = o.finalize();
  return s.buildElapsedMs = performance.now() - i, s;
}
class nb {
  constructor(e, n, i, r) {
    D(this, "document"), D(this, "opts"), D(this, "bounds"), D(this, "origin"), D(this, "lineBuckets", /* @__PURE__ */ new Map()), D(this, "triangleBuckets", /* @__PURE__ */ new Map()), D(this, "lineTypePointBuckets", /* @__PURE__ */ new Map()), D(this, "pointBuckets", /* @__PURE__ */ new Map()), D(this, "textItems", []), D(this, "imageItems", []), D(this, "stats", { total: 0, drawn: 0, skipped: 0, byType: {}, unsupported: {}, backend: "webgl", primitiveCount: 0, visiblePrimitiveCount: 0, culledPrimitiveCount: 0, gpuMemoryBytes: 0, buildElapsedMs: 0 }), D(this, "tileSize"), D(this, "maxVerticesPerBatch"), D(this, "primitiveCount", 0), this.document = e, this.opts = n, this.bounds = i, this.origin = r;
    const o = nt(i) ? Math.max(i.maxX - i.minX, i.maxY - i.minY, 1e-9) : 1;
    this.tileSize = n.enableSpatialIndex ? o / Math.max(8, n.spatialIndexCellCount) : Number.POSITIVE_INFINITY, this.maxVerticesPerBatch = Math.max(4096, Math.floor(n.maxVerticesPerBatch));
  }
  addEntityTracked(e, n) {
    var i, r;
    this.stats.total++;
    const o = String((i = e.type) != null ? i : "UNKNOWN").toUpperCase();
    this.stats.byType[o] = ((r = this.stats.byType[o]) != null ? r : 0) + 1;
    const s = this.lookupLayer(e.layer);
    if (e.isVisible === !1 || !Mu(s)) {
      this.stats.skipped++;
      return;
    }
    this.addEntity(e, o, n);
  }
  finalize() {
    const e = Mi(this.lineBuckets, this.maxVerticesPerBatch), n = Mi(this.triangleBuckets, this.maxVerticesPerBatch), i = Mi(this.lineTypePointBuckets, this.maxVerticesPerBatch), r = Mi(this.pointBuckets, this.maxVerticesPerBatch);
    return this.stats.primitiveCount = this.primitiveCount, {
      origin: this.origin,
      lineBatches: e,
      triangleBatches: n,
      lineTypePointBatches: i,
      pointBatches: r,
      textItems: this.textItems,
      imageItems: this.imageItems,
      stats: this.stats,
      primitiveCount: this.primitiveCount,
      buildElapsedMs: 0
    };
  }
  addEntity(e, n, i) {
    var r, o;
    switch ((r = e.kind) != null ? r : $t(n)) {
      case "line":
        return this.addLineEntity(e);
      case "circle":
        return this.addCircleEntity(e);
      case "arc":
        return this.addArcEntity(e);
      case "polyline":
        return this.addPolylineEntity(e);
      case "ellipse":
        return this.addEllipseEntity(e);
      case "text":
        return this.addTextEntity(e);
      case "point":
        return this.addPointEntity(e);
      case "insert":
        return this.addInsertEntity(e, i);
      case "solid":
        return this.addSolidEntity(e);
      case "hatch":
        return this.addHatchEntity(e);
      case "spline":
        return this.addSplineEntity(e);
      case "path":
        return this.addPathEntity(e);
      case "image":
        return this.addImageEntity(e);
      case "viewport":
        return this.markSkipped(n);
      default:
        this.stats.unsupported[n] = ((o = this.stats.unsupported[n]) != null ? o : 0) + 1, this.stats.skipped++, this.opts.showUnsupportedMarkers && this.addUnsupportedMarker(e);
    }
  }
  addLineEntity(e) {
    if (!H(e.startPoint) || !H(e.endPoint)) return this.markSkipped("LINE");
    this.addPolyline([e.startPoint, e.endPoint], !1, this.strokeBytes(e), e), this.stats.drawn++;
  }
  addCircleEntity(e) {
    const n = e.center, i = Number(e.radius);
    if (!H(n) || !Number.isFinite(i)) return this.markSkipped("CIRCLE");
    const r = Math.max(16, Math.min(this.opts.maxCurveSegments, Math.ceil(Math.sqrt(Math.abs(i)) * 12))), o = zn(n, i, 0, Math.PI * 2, !0, r);
    this.addPolyline(o, !0, this.strokeBytes(e), e), this.stats.drawn++;
  }
  addArcEntity(e) {
    const n = e.center, i = Number(e.radius), r = Number(e.startAngle), o = Number(e.endAngle);
    if (!H(n) || !Number.isFinite(i) || !Number.isFinite(r) || !Number.isFinite(o)) return this.markSkipped("ARC");
    this.addPolyline(zn(n, i, r, o, !0, this.opts.maxCurveSegments), !1, this.strokeBytes(e), e), this.stats.drawn++;
  }
  addPolylineEntity(e) {
    var n, i;
    const r = (n = e.vertices) != null ? n : e.points;
    if (!Array.isArray(r) || r.length < 2) return this.markSkipped(String(e.type));
    const o = Xc(e), s = [], a = o ? r.length : r.length - 1;
    for (let l = 0; l < a; l++) {
      const c = r[l], u = r[(l + 1) % r.length];
      if (!H(c) || !H(u)) continue;
      const h = Jc(c, u, Number((i = c.bulge) != null ? i : 0), Math.max(4, Math.min(24, this.opts.maxCurveSegments / 4)));
      s.length > 0 && h.shift(), s.push(...h);
    }
    if (s.length < 2) return this.markSkipped(String(e.type));
    this.addPolyline(s, o, this.strokeBytes(e), e), this.stats.drawn++;
  }
  addEllipseEntity(e) {
    var n, i, r, o, s;
    if (!H(e.center) || !H(e.majorAxisEndPoint)) return this.markSkipped("ELLIPSE");
    const a = ms(e.center, e.majorAxisEndPoint, Number((n = e.axisRatio) != null ? n : 1), Number((i = e.startAngle) != null ? i : 0), Number((r = e.endAngle) != null ? r : Math.PI * 2), this.opts.maxCurveSegments), l = Math.abs(Number((o = e.endAngle) != null ? o : Math.PI * 2) - Number((s = e.startAngle) != null ? s : 0)) >= Math.PI * 2 - 1e-6;
    this.addPolyline(a, l, this.strokeBytes(e), e), this.stats.drawn++;
  }
  addTextEntity(e) {
    var n, i, r, o, s, a, l, c, u, h, d, f, m;
    const p = Number((n = e.halign) != null ? n : 0), g = Number((i = e.valign) != null ? i : 0), y = (p !== 0 || g !== 0) && H(e.endPoint) ? e.endPoint : (o = (r = e.insertionPoint) != null ? r : e.startPoint) != null ? o : e.center, b = Number((a = (s = e.textHeight) != null ? s : e.height) != null ? a : 1), x = String(e.type).toUpperCase() === "MTEXT", w = fs(String((u = (c = (l = e.rawText) != null ? l : e.text) != null ? c : e.value) != null ? u : ""), x, b, e.fontFamily, x ? e.textStyleWidthFactor : 1), v = w.text;
    if (!H(y) || !v || !Number.isFinite(b) || b === 0) return this.markSkipped(String(e.type));
    const C = ue(y), M = Number((h = e.xScale) != null ? h : 1), E = Number.isFinite(M) && Math.abs(M) > 1e-9 ? Math.abs(M) : 1;
    this.textItems.push({
      point: C,
      text: v,
      entity: e,
      parsed: w,
      height: b,
      maxRunHeight: w.paragraphs.reduce((T, L) => L.runs.reduce((N, S) => Math.max(N, S.style.height), T), 1),
      rotation: Number((d = e.rotation) != null ? d : 0),
      xScale: E,
      generationFlag: Number((f = e.generationFlag) != null ? f : 0),
      halign: p,
      valign: g,
      color: cn(e, this.document, this.colorOptions()),
      opacity: en(Number((m = e.opacity) != null ? m : 1), 0, 1),
      // The overlay measures the complete layout before its first culling pass.
      bounds: { minX: C.x, minY: C.y, maxX: C.x, maxY: C.y }
    }), this.stats.drawn++;
  }
  addPointEntity(e) {
    var n, i, r;
    const o = (r = (i = (n = e.point) != null ? n : e.location) != null ? i : e.center) != null ? r : e.insertionPoint;
    if (!H(o)) return this.markSkipped("POINT");
    this.addPoint(o, this.strokeBytes(e)), this.stats.drawn++;
  }
  addInsertEntity(e, n) {
    var i, r;
    const o = this.lookupBlock((i = e.blockName) != null ? i : e.name);
    if (o && n < this.opts.maxInsertDepth) {
      const a = Cs(e, (r = o.basePoint) != null ? r : { x: 0, y: 0 });
      for (const l of o.entities) {
        const c = Su(l, e, this.document, this.colorOptions()), u = Fu(c, e, this.document);
        this.addEntityTracked(pn(u, a), n + 1);
      }
      return;
    }
    const s = e.insertionPoint;
    if (!H(s)) return this.markSkipped("INSERT");
    if (this.addPoint(s, this.strokeBytes(e)), Array.isArray(e.attribs)) for (const a of e.attribs) this.addTextEntity(a);
    this.stats.drawn++;
  }
  addSolidEntity(e) {
    var n, i;
    const r = (n = e.vertices) != null ? n : e.points;
    if (!Array.isArray(r) || r.length < 3) return this.markSkipped(String(e.type));
    const o = r.filter(H).map(ue);
    if (o.length < 3) return this.markSkipped(String(e.type));
    const s = (i = this.fillBytes(e)) != null ? i : this.strokeBytes(e);
    this.addTriangleFan(o, s), this.addPolyline(o, !0, this.strokeBytes(e), e), this.stats.drawn++;
  }
  addHatchEntity(e) {
    var n, i;
    if (e.hatch) {
      if (e.hatch.status !== "ready") return this.markSkipped("HATCH");
      const l = this.strokeBytes(e);
      for (const c of e.hatch.segments) this.addPolyline([ue(c.start), ue(c.end)], !1, l);
      for (const c of e.hatch.dots) this.addLineTypePoint(ue(c), l);
      this.stats.drawn++;
      return;
    }
    const r = e.loops;
    if (!Array.isArray(r) || r.length === 0) return this.markSkipped("HATCH");
    const o = this.strokeBytes(e), s = this.fillBytes(e);
    let a = !1;
    for (const l of r) {
      const c = (n = l.commands) != null && n.length ? $l(l.commands, this.opts.maxCurveSegments) : ((i = l.vertices) != null ? i : []).filter(H).map(ue);
      c.length < 2 || (this.addPolyline(c, !0, o, e), s && c.length >= 3 && this.addTriangleFan(c, s), a = !0);
    }
    if (!a) return this.markSkipped("HATCH");
    this.stats.drawn++;
  }
  addSplineEntity(e) {
    var n;
    const i = (n = e.fitPoints) != null && n.length ? e.fitPoints : e.controlPoints;
    if (!i || i.length < 2) return this.markSkipped("SPLINE");
    this.addPolyline(i.filter(H).map(ue), !!e.isClosed, this.strokeBytes(e), e), this.stats.drawn++;
  }
  addPathEntity(e) {
    var n;
    if (!((n = e.commands) != null && n.length)) return this.markSkipped(String(e.type));
    const i = $l(e.commands, this.opts.maxCurveSegments);
    if (i.length < 2) return this.markSkipped(String(e.type));
    this.addPolyline(i, !1, this.strokeBytes(e), e);
    const r = this.fillBytes(e);
    r && i.length >= 3 && this.addTriangleFan(i, r), this.stats.drawn++;
  }
  addImageEntity(e) {
    var n, i, r, o;
    const s = e.insertionPoint;
    if (!H(s)) return this.markSkipped(String(e.type));
    const a = Number((n = e.width) != null ? n : 32), l = Number((i = e.height) != null ? i : 32);
    if (!Number.isFinite(a) || !Number.isFinite(l)) return this.markSkipped(String(e.type));
    const c = ue(s), u = Ir([c, { x: c.x + a, y: c.y - l }]);
    this.imageItems.push({ point: c, width: a, height: l, source: (r = e.imageDataUrl) != null ? r : e.imageSource, color: cn(e, this.document, this.colorOptions()), opacity: en(Number((o = e.opacity) != null ? o : 1), 0, 1), bounds: u }), this.stats.drawn++;
  }
  addUnsupportedMarker(e) {
    const n = sb(e);
    n && this.addPoint(n, this.strokeBytes(e));
  }
  addPolyline(e, n, i, r) {
    const o = e.filter(H).map(ue);
    if (o.length < 2 || (n && ob(o[0], o[o.length - 1]) && o.pop(), o.length < 2)) return;
    const s = r ? zc(r) : 0, a = r ? os(r, this.document) : void 0;
    if (a) {
      const l = Du(o, n, a);
      for (const [u, h] of l.segments)
        this.addSegment(u, h, i), s > 1e-9 && this.addWideSegment(u, h, s, i, !0);
      const c = _u(l, this.opts.shxGlyphResolver, (u) => {
        for (let h = 1; h < u.length; h++)
          this.addSegment(u[h - 1], u[h], i);
      });
      for (const u of c) this.addLineTypePoint(u, i);
      return;
    }
    for (let l = 0; l < o.length - 1; l++) this.addSegment(o[l], o[l + 1], i);
    n && this.addSegment(o[o.length - 1], o[0], i), s > 1e-9 && this.addWidePolyline(o, n, s, i);
  }
  addWidePolyline(e, n, i, r) {
    for (let o = 0; o < e.length - 1; o++) this.addWideSegment(e[o], e[o + 1], i, r, !1);
    n && this.addWideSegment(e[e.length - 1], e[0], i, r, !1);
    for (const o of e) this.addWideDisc(o, i / 2, r);
  }
  addWideSegment(e, n, i, r, o) {
    const s = n.x - e.x, a = n.y - e.y, l = Math.hypot(s, a);
    if (!Number.isFinite(l) || l <= 1e-14) return;
    const c = Math.abs(i) / 2, u = -a / l * c, h = s / l * c;
    this.addTriangleFan([
      { x: e.x + u, y: e.y + h },
      { x: n.x + u, y: n.y + h },
      { x: n.x - u, y: n.y - h },
      { x: e.x - u, y: e.y - h }
    ], r), o && (this.addWideDisc(e, c, r), this.addWideDisc(n, c, r));
  }
  addWideDisc(e, n, i) {
    if (!Number.isFinite(n) || n <= 1e-9) return;
    const r = [], o = 8;
    for (let s = 0; s < o; s++) {
      const a = s / o * Math.PI * 2;
      r.push({ x: e.x + Math.cos(a) * n, y: e.y + Math.sin(a) * n });
    }
    this.addTriangleFan([e, ...r, r[0]], i);
  }
  addSegment(e, n, i) {
    if (!H(e) || !H(n) || Math.hypot(e.x - n.x, e.y - n.y) <= 1e-14) return;
    const r = this.batchFor(this.lineBuckets, Ir([e, n]));
    Lt(r, e, i, this.origin), Lt(r, n, i, this.origin), r.primitiveCount++, this.primitiveCount++;
  }
  addPoint(e, n) {
    const i = this.batchFor(this.pointBuckets, Wl(e));
    Lt(i, e, n, this.origin), i.primitiveCount++, this.primitiveCount++;
  }
  addLineTypePoint(e, n) {
    const i = this.batchFor(this.lineTypePointBuckets, Wl(e));
    Lt(i, e, n, this.origin), i.primitiveCount++, this.primitiveCount++;
  }
  addTriangleFan(e, n) {
    const i = e.filter(H).map(ue);
    if (i.length < 3) return;
    const r = Ir(i), o = this.batchFor(this.triangleBuckets, r);
    for (let s = 1; s < i.length - 1; s++)
      Lt(o, i[0], n, this.origin), Lt(o, i[s], n, this.origin), Lt(o, i[s + 1], n, this.origin), o.primitiveCount++, this.primitiveCount++;
  }
  batchFor(e, n) {
    const i = this.bucketKey(n);
    let r = e.get(i);
    return r || (r = ib(), e.set(i, r)), Se(r.bounds, { x: n.minX, y: n.minY }), Se(r.bounds, { x: n.maxX, y: n.maxY }), r;
  }
  bucketKey(e) {
    if (!Number.isFinite(this.tileSize)) return "all";
    const n = (e.minX + e.maxX) / 2, i = (e.minY + e.maxY) / 2, r = Math.floor((n - this.bounds.minX) / this.tileSize), o = Math.floor((i - this.bounds.minY) / this.tileSize);
    return `${r}:${o}`;
  }
  strokeBytes(e) {
    var n;
    return as(cn(e, this.document, this.colorOptions()), [255, 255, 255, 255], en(Number((n = e.opacity) != null ? n : 1), 0, 1));
  }
  fillBytes(e) {
    var n;
    const i = ts(e, this.document, this.colorOptions());
    return i ? as(i, [255, 255, 255, 255], en(Number((n = e.opacity) != null ? n : 1), 0, 1)) : void 0;
  }
  colorOptions() {
    return { foreground: this.opts.foreground, background: this.opts.background, trueColorByteOrder: this.opts.trueColorByteOrder, contrastMode: this.opts.contrastMode, minColorContrast: this.opts.minColorContrast };
  }
  markSkipped(e) {
    var n;
    this.stats.skipped++, this.stats.unsupported[e] = (n = this.stats.unsupported[e]) != null ? n : 0;
  }
  lookupLayer(e) {
    var n, i;
    if (e)
      return (i = (n = this.document.layers[e]) != null ? n : this.document.layers[e.toLowerCase()]) != null ? i : Object.values(this.document.layers).find((r) => r.name.toLowerCase() === e.toLowerCase());
  }
  lookupBlock(e) {
    var n, i;
    if (e)
      return (i = (n = this.document.blocks[e]) != null ? n : this.document.blocks[e.toLowerCase()]) != null ? i : Object.values(this.document.blocks).find((r) => r.name.toLowerCase() === e.toLowerCase());
  }
}
function ib() {
  return { positions: [], colors: [], bounds: dt(), primitiveCount: 0 };
}
function Lt(t, e, n, i) {
  t.positions.push(e.x - i.x, e.y - i.y), t.colors.push(n[0], n[1], n[2], n[3]);
}
function Mi(t, e) {
  const n = [];
  for (const i of t.values()) {
    const r = i.positions.length / 2;
    if (r <= 0 || !nt(i.bounds)) continue;
    if (r <= e) {
      n.push({ positions: new Float32Array(i.positions), colors: new Uint8Array(i.colors), bounds: { ...i.bounds }, primitiveCount: i.primitiveCount });
      continue;
    }
    const o = rb(i), s = Math.max(o, Math.floor(e / o) * o);
    for (let a = 0; a < r; a += s) {
      const l = Math.min(r, a + s), c = i.positions.slice(a * 2, l * 2), u = i.colors.slice(a * 4, l * 4), h = dt();
      for (let d = 0; d < c.length; d += 2) Se(h, { x: c[d], y: c[d + 1] });
      n.push({ positions: new Float32Array(c), colors: new Uint8Array(u), bounds: { ...i.bounds }, primitiveCount: Math.floor((l - a) / o) });
    }
  }
  return n;
}
function rb(t) {
  const e = t.positions.length / 2;
  return e === t.primitiveCount ? 1 : e === t.primitiveCount * 3 ? 3 : 2;
}
function $l(t, e) {
  const n = [];
  let i, r;
  const o = (s) => {
    (!n.length || Math.hypot(n[n.length - 1].x - s.x, n[n.length - 1].y - s.y) > 1e-12) && n.push(ue(s)), i = ue(s);
  };
  for (const s of t)
    if (s.cmd === "M")
      i = ue(s.points[0]), r = i, o(i);
    else if (s.cmd === "L")
      o(s.points[0]);
    else if (s.cmd === "Q" && i && s.points.length >= 2) {
      const a = i, [l, c] = s.points, u = Math.max(4, Math.min(e, 24));
      for (let h = 1; h <= u; h++) {
        const d = h / u, f = 1 - d;
        o({ x: f * f * a.x + 2 * f * d * l.x + d * d * c.x, y: f * f * a.y + 2 * f * d * l.y + d * d * c.y });
      }
    } else if (s.cmd === "C" && i && s.points.length >= 3) {
      const a = i, [l, c, u] = s.points, h = Math.max(6, Math.min(e, 32));
      for (let d = 1; d <= h; d++) {
        const f = d / h, m = 1 - f;
        o({
          x: m ** 3 * a.x + 3 * m * m * f * l.x + 3 * m * f * f * c.x + f ** 3 * u.x,
          y: m ** 3 * a.y + 3 * m * m * f * l.y + 3 * m * f * f * c.y + f ** 3 * u.y
        });
      }
    } else s.cmd === "Z" && r && o(r);
  return n;
}
function sb(t) {
  for (const e of ["startPoint", "insertionPoint", "center", "point", "location"]) {
    const n = t[e];
    if (H(n)) return ue(n);
  }
  if (Array.isArray(t.vertices) && H(t.vertices[0])) return ue(t.vertices[0]);
  if (Array.isArray(t.commands) && t.commands.length) {
    const e = t.commands.find((n) => n.points.length > 0);
    if (e) return ue(e.points[0]);
  }
}
function Ir(t) {
  const e = dt();
  for (const n of t) Se(e, n);
  return e;
}
function ob(t, e) {
  const n = Math.max(1, Math.abs(t.x), Math.abs(t.y), Math.abs(e.x), Math.abs(e.y));
  return Math.hypot(t.x - e.x, t.y - e.y) <= Math.max(1e-9, n * 1e-12);
}
function Wl(t) {
  return { minX: t.x, minY: t.y, maxX: t.x, maxY: t.y };
}
function Fr(t, e) {
  return t.minX <= e.maxX && t.maxX >= e.minX && t.minY <= e.maxY && t.maxY >= e.minY;
}
function ab(t, e) {
  return e.trueColorByteOrder !== void 0 && e.trueColorByteOrder !== t.trueColorByteOrder || e.contrastMode !== void 0 && e.contrastMode !== t.contrastMode || e.minColorContrast !== void 0 && e.minColorContrast !== t.minColorContrast || e.foreground !== void 0 && e.foreground !== t.foreground || e.background !== void 0 && e.background !== t.background || e.maxInsertDepth !== void 0 && e.maxInsertDepth !== t.maxInsertDepth || e.maxCurveSegments !== void 0 && e.maxCurveSegments !== t.maxCurveSegments || e.spatialIndexCellCount !== void 0 && e.spatialIndexCellCount !== t.spatialIndexCellCount || e.maxVerticesPerBatch !== void 0 && e.maxVerticesPerBatch !== t.maxVerticesPerBatch || e.enableSpatialIndex !== void 0 && e.enableSpatialIndex !== t.enableSpatialIndex || e.shxGlyphResolver !== void 0 && e.shxGlyphResolver !== t.shxGlyphResolver;
}
function Ul(t, e) {
  return { ...t.stats, renderElapsedMs: e, backend: "webgl", primitiveCount: t.primitiveCount, visiblePrimitiveCount: 0, culledPrimitiveCount: 0, gpuMemoryBytes: t.gpuMemoryBytes, buildElapsedMs: t.buildElapsedMs };
}
function lb(t) {
  return {
    total: t.total,
    drawn: t.drawn,
    skipped: t.skipped,
    byType: { ...t.byType },
    unsupported: { ...t.unsupported },
    renderElapsedMs: t.renderElapsedMs,
    backend: t.backend,
    primitiveCount: t.primitiveCount,
    visiblePrimitiveCount: t.visiblePrimitiveCount,
    culledPrimitiveCount: t.culledPrimitiveCount,
    gpuMemoryBytes: t.gpuMemoryBytes,
    buildElapsedMs: t.buildElapsedMs
  };
}
function as(t, e, n = 1) {
  const i = t.trim().toLowerCase();
  let r;
  if (/^#[0-9a-f]{3}$/i.test(i))
    r = [parseInt(i[1] + i[1], 16), parseInt(i[2] + i[2], 16), parseInt(i[3] + i[3], 16), 255];
  else if (/^#[0-9a-f]{6}$/i.test(i))
    r = [parseInt(i.slice(1, 3), 16), parseInt(i.slice(3, 5), 16), parseInt(i.slice(5, 7), 16), 255];
  else {
    const s = i.match(/^rgba?\(([^)]+)\)$/i);
    if (s) {
      const a = s[1].split(/[\s,\/]+/).filter(Boolean), l = a.slice(0, 3).some((u) => u.includes("%")), c = a.map((u) => Number(u.replace("%", "")));
      c.length >= 3 && c.slice(0, 3).every(Number.isFinite) && (r = [Tn(l ? c[0] * 2.55 : c[0]), Tn(l ? c[1] * 2.55 : c[1]), Tn(l ? c[2] * 2.55 : c[2]), Tn((Number.isFinite(c[3]) ? c[3] : 1) * 255)]);
    }
  }
  const o = r ?? e;
  return [o[0], o[1], o[2], Tn(o[3] * n)];
}
function Tn(t) {
  return Math.max(0, Math.min(255, Math.round(t)));
}
class cb {
  constructor(e = {}) {
    D(this, "canvas"), D(this, "renderer"), D(this, "registry"), D(this, "nativeHost"), D(this, "options"), D(this, "referenceRegistry", new pg()), D(this, "shxGlyphResolver"), D(this, "externalShxGlyphResolver"), D(this, "lastResult"), D(this, "activeNativeLoader");
    var n, i, r, o, s, a;
    if (this.options = { autoFit: !0, colorMode: "source", ...e }, this.externalShxGlyphResolver = (n = e.canvasOptions) == null ? void 0 : n.shxGlyphResolver, this.shxGlyphResolver = {
      resolveShape: (l, c) => {
        var u, h;
        return (h = this.referenceRegistry.resolveShape(l, c)) != null ? h : (u = this.externalShxGlyphResolver) == null ? void 0 : u.resolveShape(l, c);
      },
      resolveText: (l, c) => {
        var u, h;
        return (h = this.referenceRegistry.resolveText(l, c)) != null ? h : (u = this.externalShxGlyphResolver) == null ? void 0 : u.resolveText(l, c);
      }
    }, this.registry = (i = e.registry) != null ? i : l0(e), e.loaders) for (const l of e.loaders) this.registry.register(l);
    if (this.canvas = (r = e.canvas) != null ? r : document.createElement("canvas"), this.canvas.classList.add("cad-viewer-canvas"), e.container)
      e.container.classList.add("cad-viewer-container"), e.canvas || (this.canvas.style.width = "100%", this.canvas.style.height = "100%", this.canvas.style.display = "block", e.container.appendChild(this.canvas)), this.nativeHost = (o = e.nativeHost) != null ? o : document.createElement("div"), this.nativeHost.classList.add("cad-viewer-native-host"), e.nativeHost || e.container.appendChild(this.nativeHost);
    else if (e.nativeHost)
      this.nativeHost = e.nativeHost, this.nativeHost.classList.add("cad-viewer-native-host");
    else if ((s = e.canvas) != null && s.parentElement) {
      e.canvas.parentElement.classList.add("cad-viewer-container");
      const l = document.createElement("div");
      l.classList.add("cad-viewer-native-host"), e.canvas.parentElement.appendChild(l), this.nativeHost = l;
    }
    this.renderer = ub((a = e.renderer) != null ? a : "auto", this.canvas, {
      ...e.canvasOptions,
      shxGlyphResolver: this.shxGlyphResolver
    }), this.renderer.onStats = (l) => {
      var c, u;
      return (u = (c = this.options).onRenderStats) == null ? void 0 : u.call(c, l);
    }, this.renderer.onViewChange = (l) => {
      var c, u;
      return (u = (c = this.options).onViewChange) == null ? void 0 : u.call(c, l);
    };
  }
  registerLoader(e) {
    return this.registry.register(e), this;
  }
  async loadFile(e, n = {}) {
    var i, r;
    return (r = (i = this.options).onLoadStart) == null || r.call(i, e), this.loadThroughRegistry({ file: e, fileName: e.name }, n, e.name);
  }
  async loadBuffer(e, n, i = {}) {
    var r, o;
    return (o = (r = this.options).onLoadStart) == null || o.call(r, e), this.loadThroughRegistry({ buffer: e, fileName: n }, i, n);
  }
  async load(e, n = {}) {
    var i, r, o, s;
    return (r = (i = this.options).onLoadStart) == null || r.call(i, e), this.loadThroughRegistry(e, n, (s = e.fileName) != null ? s : (o = e.file) == null ? void 0 : o.name);
  }
  async addReference(e) {
    var n, i;
    try {
      const r = await this.referenceRegistry.add(e);
      return this.refreshCurrentReferences(), r;
    } catch (r) {
      const o = zl(r);
      throw (i = (n = this.options).onError) == null || i.call(n, o), o;
    }
  }
  async addReferenceFile(e) {
    return this.addReference({ file: e, fileName: e.name });
  }
  async addReferenceBuffer(e, n) {
    return this.addReference({ buffer: e, fileName: n });
  }
  removeReference(e) {
    const n = this.referenceRegistry.remove(e);
    return n && this.refreshCurrentReferences(), n;
  }
  clearReferences() {
    this.referenceRegistry.clear(), this.refreshCurrentReferences();
  }
  getReferenceState() {
    return this.referenceRegistry.getState();
  }
  getMissingReferences() {
    return this.getReferenceState().missing;
  }
  getLoadedReferences() {
    return this.getReferenceState().loaded;
  }
  setDocument(e, n) {
    var i, r;
    this.deactivateNativeRenderer(), this.activateDocumentReferences(e);
    const o = {
      document: e,
      raw: e.raw,
      bytes: 0,
      elapsedMs: 0,
      format: e.format,
      warnings: e.warnings,
      summary: En(e),
      fileName: n
    };
    return this.renderer.setDocument(this.createRenderDocument(e)), this.options.autoFit || this.renderer.render(), this.lastResult = o, (r = (i = this.options).onLoad) == null || r.call(i, o), o;
  }
  fit(e) {
    var n, i;
    this.activeNativeLoader ? (i = (n = this.activeNativeLoader).fit) == null || i.call(n) : this.renderer.fitToView(0.92, e);
  }
  zoomIn() {
    var e, n;
    this.activeNativeLoader ? (n = (e = this.activeNativeLoader).zoomIn) == null || n.call(e) : this.renderer.zoomIn();
  }
  zoomOut() {
    var e, n;
    this.activeNativeLoader ? (n = (e = this.activeNativeLoader).zoomOut) == null || n.call(e) : this.renderer.zoomOut();
  }
  resize() {
    var e, n;
    this.activeNativeLoader ? (n = (e = this.activeNativeLoader).resize) == null || n.call(e) : this.renderer.resize();
  }
  /**
   * Switches the active viewer between authored colors and a fixed plot color.
   * The parsed document is never rewritten. Existing pan/zoom state is retained.
   */
  setColorMode(e, n = this.options.monochromeColor) {
    const i = e === "monochrome" ? "monochrome" : "source", r = Xl(n);
    i === this.getColorMode() && r === this.getMonochromeColor() || (this.options.colorMode = i, this.options.monochromeColor = r, this.refreshColorPolicy());
  }
  getColorMode() {
    return this.options.colorMode === "monochrome" ? "monochrome" : "source";
  }
  getMonochromeColor() {
    return Xl(this.options.monochromeColor);
  }
  setCanvasOptions(e) {
    var n, i, r, o;
    this.options.canvasOptions = { ...(n = this.options.canvasOptions) != null ? n : {}, ...e }, e.shxGlyphResolver && (this.externalShxGlyphResolver = e.shxGlyphResolver), this.renderer.setOptions({ ...e, shxGlyphResolver: this.shxGlyphResolver }), this.activeNativeLoader && ((o = (r = this.activeNativeLoader).setNativeOptions) == null || o.call(r, {
      ...this.mergeLoadOptions({}),
      dwfBackground: (i = e.background) != null ? i : this.options.dwfBackground
    }));
  }
  async preloadDwg(e = {}) {
    const n = this.registry.list().find((i) => i.id === "dwg");
    if (!(n != null && n.preload)) throw new Error("The registered DWG loader does not support preload().");
    return n.preload(this.mergeLoadOptions(e));
  }
  clear() {
    this.lastResult = void 0, this.deactivateNativeRenderer(), this.renderer.clear(), this.referenceRegistry.setDocument(void 0), this.emitReferenceState();
  }
  destroy() {
    var e, n, i;
    this.deactivateNativeRenderer();
    for (const r of this.registry.list()) {
      const o = r;
      (e = o.terminateWorker) == null || e.call(o), (n = o.unmount) == null || n.call(o), (i = o.destroy) == null || i.call(o);
    }
    this.referenceRegistry.clear(), this.renderer.destroy();
  }
  getLoadResult() {
    return this.lastResult;
  }
  getDocument() {
    var e;
    return this.activeNativeLoader ? (e = this.lastResult) == null ? void 0 : e.document : this.renderer.getDocument();
  }
  getSourceDocument() {
    var e;
    return (e = this.lastResult) == null ? void 0 : e.document;
  }
  /** Returns a fresh BOM derived from the parser-owned WCS document, or undefined before a file is loaded. */
  getBom(e = {}) {
    const n = this.getSourceDocument();
    return n ? h0(n, e) : void 0;
  }
  getZoomPercent() {
    return this.activeNativeLoader ? 100 : this.renderer.getZoomPercent();
  }
  isNativeRendererActive() {
    return !!this.activeNativeLoader;
  }
  /** Captures the current view, including text overlays, without changing source data or pan/zoom. */
  async captureCanvas() {
    if (!this.lastResult) throw new Error("No CAD document is loaded.");
    if (this.activeNativeLoader) {
      if (!this.activeNativeLoader.captureCanvas) throw new Error("The native loader does not support capture.");
      return this.activeNativeLoader.captureCanvas();
    }
    return this.renderer.captureCanvas();
  }
  async loadThroughRegistry(e, n, i) {
    var r, o;
    try {
      const s = this.mergeLoadOptions(n);
      Lr(s.signal);
      const a = await this.registry.detect(e), l = { ...e, buffer: a.bytes };
      if (yg(a.loader))
        return await this.applyNativeLoadResult(a.loader, l, s, i);
      const c = await a.loader.load(l, s);
      return this.applyLoadResult(c, i);
    } catch (s) {
      const a = zl(s);
      throw (o = (r = this.options).onError) == null || o.call(r, a), a;
    }
  }
  applyLoadResult(e, n) {
    var i, r, o, s;
    this.deactivateNativeRenderer(), (r = (i = this.options).onLoadProgress) == null || r.call(i, { phase: "render", format: e.format, message: "Rendering normalized CAD scene…", percent: 96 }), this.activateDocumentReferences(e.document), e.warnings = e.document.warnings, this.renderer.setDocument(this.createRenderDocument(e.document)), this.options.autoFit || this.renderer.render();
    const a = {
      ...e,
      fileName: n,
      summary: En(e.document)
    };
    return this.lastResult = a, (s = (o = this.options).onLoad) == null || s.call(o, a), a;
  }
  async applyNativeLoadResult(e, n, i, r) {
    var o, s, a;
    if (!this.nativeHost)
      throw new Error("Native DWF rendering requires CadViewerOptions.container, nativeHost, or a canvas parent element.");
    Lr(i.signal), this.renderer.clear(), (o = this.activeNativeLoader) == null || o.unmount(), this.activeNativeLoader = e, this.canvas.style.display = "none", this.nativeHost.classList.add("is-active");
    try {
      const l = await e.mount(n, this.nativeHost, i);
      Lr(i.signal), this.activateDocumentReferences(l.document), l.warnings = l.document.warnings;
      const c = {
        ...l,
        fileName: r,
        summary: En(l.document)
      };
      return this.lastResult = c, this.emitNativeRenderStats(l), (a = (s = this.options).onLoad) == null || a.call(s, c), c;
    } catch (l) {
      throw this.deactivateNativeRenderer(), l;
    }
  }
  deactivateNativeRenderer() {
    var e, n;
    if (!this.activeNativeLoader && !((e = this.nativeHost) != null && e.classList.contains("is-active"))) {
      this.canvas.style.display = "";
      return;
    }
    (n = this.activeNativeLoader) == null || n.unmount(), this.activeNativeLoader = void 0, this.nativeHost && (this.nativeHost.classList.remove("is-active"), this.nativeHost.replaceChildren()), this.canvas.style.display = "";
  }
  emitNativeRenderStats(e) {
    var n, i, r, o, s, a, l;
    const c = e.document.metadata, u = Number((r = (i = (n = c.nativeRenderStats) == null ? void 0 : n.commands) != null ? i : e.document.entities.length) != null ? r : 0), h = String((s = (o = c.nativeRenderStats) == null ? void 0 : o.backend) != null ? s : "webgl").includes("webgl") ? "webgl" : "canvas2d";
    (l = (a = this.options).onRenderStats) == null || l.call(a, {
      total: u,
      drawn: u,
      skipped: 0,
      byType: En(e.document).byType,
      unsupported: {},
      renderElapsedMs: e.elapsedMs,
      backend: h,
      primitiveCount: u,
      visiblePrimitiveCount: u,
      culledPrimitiveCount: 0,
      gpuMemoryBytes: void 0,
      buildElapsedMs: e.elapsedMs
    });
  }
  mergeLoadOptions(e) {
    const n = this.options.onProgress, i = e.onProgress;
    return {
      ...this.options,
      ...e,
      onProgress: (r) => {
        var o, s;
        (s = (o = this.options).onLoadProgress) == null || s.call(o, r), n?.(r), i && i !== n && i(r);
      }
    };
  }
  createRenderDocument(e) {
    return U0(e, {
      mode: this.getColorMode(),
      monochromeColor: this.getMonochromeColor()
    });
  }
  refreshColorPolicy() {
    var e, n, i;
    if (this.activeNativeLoader) {
      (n = (e = this.activeNativeLoader).setNativeOptions) == null || n.call(e, this.mergeLoadOptions({}));
      return;
    }
    const r = (i = this.lastResult) == null ? void 0 : i.document;
    if (!r) return;
    const o = this.renderer.getViewState();
    this.renderer.setDocument(this.createRenderDocument(r)), this.renderer.setViewState(o);
  }
  activateDocumentReferences(e) {
    this.referenceRegistry.setDocument(e), Nl(e, this.referenceRegistry.getState()), this.emitReferenceState();
  }
  refreshCurrentReferences() {
    var e;
    const n = (e = this.lastResult) == null ? void 0 : e.document;
    n && (this.referenceRegistry.setDocument(n), Nl(n, this.referenceRegistry.getState()), this.lastResult.warnings = n.warnings, this.lastResult.summary = En(n), this.activeNativeLoader || this.renderer.refreshReferences()), this.emitReferenceState();
  }
  emitReferenceState() {
    var e, n;
    (n = (e = this.options).onReferenceStateChange) == null || n.call(e, this.referenceRegistry.getState());
  }
}
function Xl(t) {
  return typeof t != "string" ? void 0 : t.trim() || void 0;
}
function zl(t) {
  return t instanceof Error ? t : new Error(String(t));
}
function Lr(t) {
  if (t != null && t.aborted)
    throw new DOMException("Loading cancelled.", "AbortError");
}
function ub(t, e, n = {}) {
  if (t === "canvas2d") return new Ll(e, n);
  if (t === "webgl") return new Dl(e, n);
  if (Bu())
    try {
      return new Dl(e, n);
    } catch {
    }
  return new Ll(e, n);
}
async function Ou(t) {
  const e = t();
  if (!e?.captureCanvas)
    throw new Error("The CAD engine does not support canvas snapshots.");
  const n = await e.captureCanvas();
  if (t() !== e)
    throw new Error("The CAD document changed during export.");
  return n;
}
function hb(t, e = "CAD drawing", n) {
  return {
    includeDocumentStyles: !1,
    getPrintMaskPages: n ? () => [n()] : void 0,
    async toHtml() {
      const i = await Ou(t), r = i.ownerDocument.createElement("img");
      r.src = i.toDataURL("image/png"), r.alt = e, r.width = i.width, r.height = i.height, r.style.cssText = "display:block;max-width:100%;height:auto;margin:0 auto;";
      const o = i.ownerDocument.createElement("div");
      return o.dataset.viewerPrintPageIndex = "0", o.appendChild(r), o.outerHTML;
    }
  };
}
const db = 12e4, fb = 0.92, De = 1e-9, Yl = 8, mb = 0.05, pb = 64, gb = `
.cad-shell{display:flex;height:100%;min-height:100%;flex-direction:column;background:#f5f7fb;color:#142335;container-type:inline-size;container-name:file-viewer-cad}
.cad-shell *{box-sizing:border-box}
.cad-toolbar{display:flex;flex-shrink:0;min-height:48px;align-items:center;justify-content:space-between;gap:16px;padding:0 14px;border-bottom:1px solid rgba(15,23,42,.08);background:#fff}
.cad-tools,.cad-meta{display:flex;align-items:center;gap:8px}
.cad-tools{flex-wrap:wrap;padding:6px 0}
.cad-tools button.cad-export-image{min-width:44px;min-height:40px;padding:0 10px;white-space:nowrap}
.cad-tools button[hidden]{display:none}
.cad-tools button:disabled{cursor:not-allowed;opacity:.46}
.cad-export-error{margin:0;padding:6px 14px;background:#fff4ed;color:#b42318;font-size:12px}
.cad-export-error[hidden]{display:none}
.cad-tools button{min-width:34px;min-height:30px;border:0;border-radius:8px;background:rgba(15,23,42,.06);color:#25344c;cursor:pointer;font-weight:800;letter-spacing:0;transition:background-color .18s ease,color .18s ease}
.cad-tools button:hover{background:rgba(31,150,110,.14);color:#0f8f62}
.cad-tools button.cad-color-mode{min-width:52px;padding:0 10px;font-size:12px}
.cad-tools button.cad-color-mode[aria-pressed='true']{background:#0f172a;color:#fff}
.cad-tools button.cad-color-mode:disabled{cursor:not-allowed;opacity:.46}
.cad-zoom,.cad-meta span{color:#64748b;font-size:12px;font-weight:800;letter-spacing:0}
.cad-meta span{border-radius:999px;padding:5px 9px;background:rgba(15,23,42,.06)}
.cad-body{display:grid;min-height:0;flex:1;grid-template-columns:minmax(176px,236px) minmax(0,1fr) minmax(142px,176px);background:#eef2f7}
.cad-body.without-layers{grid-template-columns:minmax(0,1fr) minmax(142px,176px)}
.cad-layers,.cad-inspector{min-height:0;overflow:auto;border-right:1px solid rgba(15,23,42,.08);background:#fff}
.cad-layers[hidden]{display:none}
.cad-inspector{border-right:0;border-left:1px solid rgba(15,23,42,.08);padding:14px}
.cad-layers-head{position:sticky;top:0;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px 12px 9px;border-bottom:1px solid rgba(148,163,184,.16);background:rgba(255,255,255,.96);color:#1f2a3d;font-size:12px;z-index:1}
.cad-layers-head span{color:#7b8ca5;font-size:11px;font-weight:800;white-space:nowrap}
.cad-layers-list{display:flex;flex-direction:column;gap:2px;padding:7px 8px 10px}
.cad-layers button{display:grid;width:100%;min-height:30px;grid-template-columns:14px minmax(0,1fr);align-items:center;gap:7px;border:0;border-radius:6px;background:transparent;color:#25344c;cursor:pointer;font-size:12px;font-weight:700;text-align:left}
.cad-layers button:hover{background:#f1f5f9}
.cad-layers button.muted{color:#94a3b8}
.cad-layers button span:last-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cad-layer-color{width:8px;height:8px;justify-self:center;border-radius:50%;background:#1f966e;box-shadow:0 0 0 1px rgba(15,23,42,.12),0 0 0 3px rgba(31,150,110,.1)}
.cad-layers button.muted .cad-layer-color{background:#94a3b8!important;box-shadow:none;opacity:.45}
.cad-canvas-wrap{position:relative;min-width:0;min-height:0;overflow:hidden;background:linear-gradient(90deg,rgba(15,23,42,.04) 1px,transparent 1px),linear-gradient(180deg,rgba(15,23,42,.04) 1px,transparent 1px),#f8fafc;background-size:28px 28px}
.cad-stage{position:relative;width:100%;height:100%;min-height:420px;overflow:hidden}
.cad-stage canvas{position:absolute;inset:0;display:block;width:100%!important;height:100%!important}
.cad-native-stage{position:absolute;inset:0;z-index:2;display:none;overflow:hidden}
.cad-native-stage:not(:empty),.cad-native-stage.is-active{display:block}
.cad-native-stage *{box-sizing:border-box}
.dwfv-root{height:100%;min-height:0;display:grid;grid-template-rows:auto 1fr;font-family:system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;color:#111827}
.dwfv-toolbar{display:flex;gap:8px;align-items:center;padding:8px 12px;background:#fff;border-bottom:1px solid #e5e7eb}
.dwfv-toolbar button,.dwfv-toolbar select{font:inherit}
.dwfv-workspace{min-height:0;display:grid;grid-template-columns:minmax(220px,300px) 1fr}
.dwfv-tree{overflow:auto;border-right:1px solid #d6d8dd;background:#fff;font-size:12px;padding:8px}
.dwfv-tree[style*="display: none"]+.dwfv-stage{grid-column:1/-1}
.dwfv-tree-header{font-weight:700;margin-bottom:4px}
.dwfv-tree-stats{color:#6b7280;margin-bottom:8px}
.dwfv-tree details{margin-left:8px}
.dwfv-tree summary{cursor:pointer;padding:2px 0}
.dwfv-tree-meta{color:#6b7280;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:10px;padding-left:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dwfv-stage{position:relative;overflow:hidden;background:#e5e7eb}
.dwfv-canvas{position:absolute;top:0;right:0;bottom:0;left:0;width:100%;height:100%}
.dwfv-webgl-canvas{pointer-events:none}
.dwfv-overlay-canvas{pointer-events:auto;touch-action:none;cursor:grab}
.dwfv-overlay-canvas:active{cursor:grabbing}
.dwfv-status{margin-left:auto;font-size:12px;color:#4b5563}
.dwfv-warn{color:#92400e}
.cad-viewer-container{position:relative;overflow:hidden;min-width:0;min-height:0}
.cad-viewer-canvas{display:block;width:100%;height:100%;cursor:grab;touch-action:none;-webkit-user-select:none;user-select:none}
.cad-viewer-canvas.is-dragging{cursor:grabbing}
.cad-viewer-webgl-canvas{position:relative;z-index:0}
.cad-viewer-text-overlay{display:block;contain:strict;-webkit-user-select:none;user-select:none}
.cad-viewer-native-host{position:absolute;top:0;right:0;bottom:0;left:0;display:none;z-index:2;min-width:0;min-height:0;background:#05070d}
.cad-viewer-native-host.is-active{display:block}
.cad-viewer-native-host .dwfv-root{height:100%;min-height:0;color:#dbeafe;background:#05070d}
.cad-viewer-native-host .dwfv-toolbar{min-height:34px;padding:5px 8px;gap:6px;border-bottom:1px solid rgba(71,85,105,.65);background:#0f172af5;color:#e5e7eb}
.cad-viewer-native-host .dwfv-toolbar button,.cad-viewer-native-host .dwfv-toolbar select{height:24px;border:1px solid rgba(100,116,139,.75);border-radius:6px;background:#111827;color:#e5e7eb;font-size:12px}
.cad-viewer-native-host .dwfv-toolbar button{padding:0 8px;cursor:pointer}
.cad-viewer-native-host .dwfv-toolbar button:hover,.cad-viewer-native-host .dwfv-toolbar select:hover{border-color:#60a5fa;color:#bfdbfe}
.cad-viewer-native-host .dwfv-status{color:#93c5fd;font-size:12px}
.cad-viewer-native-host .dwfv-workspace{min-height:0;background:#05070d}
.cad-viewer-native-host .dwfv-stage{background:#05070d}
.cad-viewer-native-host .dwfv-tree{border-right:1px solid rgba(71,85,105,.7);background:#0f172a;color:#dbeafe}
.cad-viewer-native-host .dwfv-tree-stats,.cad-viewer-native-host .dwfv-tree-meta{color:#94a3b8}
.cad-viewer-native-host .dwfv-warn{color:#fbbf24}
.cad-native-stage .dwfv-root,.cad-native-stage .dwfv-workspace,.cad-native-stage .dwfv-stage{width:100%;min-width:0;min-height:0}
.cad-native-stage .dwfv-root{height:100%}
.cad-state{position:absolute;inset:50% auto auto 50%;max-width:min(520px,calc(100% - 48px));transform:translate(-50%,-50%);border-radius:12px;padding:14px 18px;background:rgba(255,255,255,.92);box-shadow:0 14px 38px rgba(15,23,42,.12);color:#53637a;font-size:13px;font-weight:800;text-align:center}
.cad-state[hidden]{display:none!important}
.cad-state.error{color:#b42318}
.cad-inspector strong{display:block;margin-bottom:12px;color:#1f2a3d;font-size:13px}
.cad-inspector dl{display:grid;gap:8px;margin:0}
.cad-inspector dl div{display:flex;align-items:center;justify-content:space-between;gap:12px;border-radius:8px;padding:8px 10px;background:#f8fafc}
.cad-inspector dt,.cad-inspector dd{margin:0;font-size:12px}
.cad-inspector dt{color:#7b8ca5;font-weight:700}
.cad-inspector dd{color:#20304a;font-weight:900}
.cad-warning{margin:12px 0 0;border-radius:8px;padding:10px;background:rgba(245,158,11,.13);color:#92400e;font-size:12px;line-height:1.55}
[data-viewer-theme='dark'] .cad-shell{background:#111827;color:#e5edf6}
[data-viewer-theme='dark'] .cad-body{background:#0d1117}
[data-viewer-theme='dark'] .cad-toolbar,[data-viewer-theme='dark'] .cad-layers,[data-viewer-theme='dark'] .cad-inspector{border-color:rgba(139,148,158,.2);background:#111827;color:#e5edf6}
[data-viewer-theme='dark'] .cad-layers-head{border-color:rgba(139,148,158,.2);background:rgba(17,24,39,.96);color:#f8fafc}
[data-viewer-theme='dark'] .cad-tools button,[data-viewer-theme='dark'] .cad-meta span,[data-viewer-theme='dark'] .cad-inspector dl div{background:#1f2937;color:#cbd5e1}
[data-viewer-theme='dark'] .cad-layers button:not(.muted),[data-viewer-theme='dark'] .cad-inspector strong,[data-viewer-theme='dark'] .cad-inspector dd{color:#e5edf6}
[data-viewer-theme='dark'] .cad-layers button:hover{background:#1f2937}
[data-viewer-theme='dark'] .cad-zoom,[data-viewer-theme='dark'] .cad-meta span,[data-viewer-theme='dark'] .cad-inspector dt,[data-viewer-theme='dark'] .cad-layers-head span{color:#94a3b8}
[data-viewer-theme='dark'] .cad-canvas-wrap{background:linear-gradient(90deg,rgba(148,163,184,.08) 1px,transparent 1px),linear-gradient(180deg,rgba(148,163,184,.08) 1px,transparent 1px),#090d14;background-size:28px 28px}
[data-viewer-theme='dark'] .cad-state{background:rgba(15,23,42,.92);color:#cbd5e1;box-shadow:0 18px 44px rgba(0,0,0,.34)}
@media (prefers-color-scheme:dark){[data-viewer-theme='system'] .cad-shell{background:#111827;color:#e5edf6}[data-viewer-theme='system'] .cad-body{background:#0d1117}[data-viewer-theme='system'] .cad-toolbar,[data-viewer-theme='system'] .cad-layers,[data-viewer-theme='system'] .cad-inspector{border-color:rgba(139,148,158,.2);background:#111827;color:#e5edf6}[data-viewer-theme='system'] .cad-layers-head{border-color:rgba(139,148,158,.2);background:rgba(17,24,39,.96);color:#f8fafc}[data-viewer-theme='system'] .cad-tools button,[data-viewer-theme='system'] .cad-meta span,[data-viewer-theme='system'] .cad-inspector dl div{background:#1f2937;color:#cbd5e1}[data-viewer-theme='system'] .cad-layers button:not(.muted),[data-viewer-theme='system'] .cad-inspector strong,[data-viewer-theme='system'] .cad-inspector dd{color:#e5edf6}[data-viewer-theme='system'] .cad-layers button:hover{background:#1f2937}[data-viewer-theme='system'] .cad-zoom,[data-viewer-theme='system'] .cad-meta span,[data-viewer-theme='system'] .cad-inspector dt,[data-viewer-theme='system'] .cad-layers-head span{color:#94a3b8}[data-viewer-theme='system'] .cad-canvas-wrap{background:linear-gradient(90deg,rgba(148,163,184,.08) 1px,transparent 1px),linear-gradient(180deg,rgba(148,163,184,.08) 1px,transparent 1px),#090d14;background-size:28px 28px}[data-viewer-theme='system'] .cad-state{background:rgba(15,23,42,.92);color:#cbd5e1;box-shadow:0 18px 44px rgba(0,0,0,.34)}}
@media (max-width:860px){.cad-body,.cad-body.without-layers{grid-template-columns:minmax(0,1fr)}.cad-layers,.cad-inspector,.cad-meta{display:none}.cad-tools{flex:1}.cad-tools button{min-width:44px;min-height:40px}}
@container file-viewer-cad (max-width:600px){.cad-meta{display:none}.cad-tools{flex:1}.cad-tools button{min-width:44px;min-height:40px}}
`, bb = () => {
  const t = document.createElement("style");
  return t.textContent = gb, t;
}, J = (t, e, n) => {
  const i = document.createElement(t);
  return e && (i.className = e), n !== void 0 && (i.textContent = n), i;
}, yb = (t) => (t || "dxf").toLowerCase(), Et = (t) => t.trim().toLocaleLowerCase(), Hl = (t) => {
  const e = t.replace(/[^a-z]/gi, "");
  if (!e)
    return 0;
  const n = e === e.toLocaleUpperCase(), i = e === e.toLocaleLowerCase();
  return !n && !i ? 3 : n ? 2 : 1;
}, xb = (t, e) => {
  const n = Hl(t), i = Hl(e);
  return n !== i ? n > i : t.length !== e.length ? t.length > e.length : t.localeCompare(e, void 0, { sensitivity: "base" }) < 0;
}, Vl = (t, e) => {
  if (typeof e != "string" && typeof e != "number")
    return;
  const n = String(e);
  !n || t.sourceNames.includes(n) || t.sourceNames.push(n);
}, Dr = (t) => {
  if (!t)
    return [];
  const e = /* @__PURE__ */ new Map();
  return Object.entries(t.document.layers).forEach(([n, i]) => {
    var r, o, s, a, l;
    const c = typeof i.name == "string" && i.name ? i.name : n, u = Et(c || n), h = e.get(u);
    if (!h) {
      e.set(u, {
        ...i,
        name: c || n,
        sourceNames: Array.from(new Set([n, c].filter((d) => typeof d == "string" && d.length > 0))),
        duplicateCount: 1
      });
      return;
    }
    h.duplicateCount += 1, Vl(h, n), Vl(h, c), h.isVisible = h.isVisible !== !1 || i.isVisible !== !1, h.isFrozen = !!h.isFrozen && !!i.isFrozen, h.isLocked = !!h.isLocked || !!i.isLocked, h.color = (r = h.color) !== null && r !== void 0 ? r : i.color, h.colorIndex = (o = h.colorIndex) !== null && o !== void 0 ? o : i.colorIndex, h.trueColor = (s = h.trueColor) !== null && s !== void 0 ? s : i.trueColor, h.lineType = (a = h.lineType) !== null && a !== void 0 ? a : i.lineType, h.lineweight = (l = h.lineweight) !== null && l !== void 0 ? l : i.lineweight, xb(c, h.name) && (h.name = c);
  }), Array.from(e.values()).sort((n, i) => n.name.localeCompare(i.name, void 0, {
    numeric: !0,
    sensitivity: "base"
  }));
}, Si = (t, e = "zh-CN") => Number.isFinite(t) ? new Intl.NumberFormat(e).format(Math.round(t || 0)) : "0", Gl = (t) => t.ownerDocument ? th(t.ownerDocument) : "file:///", wb = "file-viewer-input.dwg", _r = (t) => {
  const [e, n] = Array.from(t.values());
  return !e || !n ? null : {
    center: {
      x: (e.x + n.x) / 2,
      y: (e.y + n.y) / 2
    },
    distance: Math.hypot(n.x - e.x, n.y - e.y)
  };
}, jl = (t, e, n) => {
  const i = /* @__PURE__ */ new Map();
  let r = null, o = !1;
  const s = (u) => {
    u.preventDefault(), u.stopImmediatePropagation();
  }, a = (u) => {
    if (u.pointerType === "touch") {
      i.set(u.pointerId, { x: u.clientX, y: u.clientY });
      try {
        t.setPointerCapture(u.pointerId);
      } catch {
      }
      i.size < 2 || (o = !0, r = _r(i), e(), s(u));
    }
  }, l = (u) => {
    if (!(u.pointerType !== "touch" || !i.has(u.pointerId)) && (i.set(u.pointerId, { x: u.clientX, y: u.clientY }), !!o)) {
      if (i.size >= 2) {
        const h = _r(i);
        r && h && r.distance > 0 && h.distance > 0 && n({
          center: h.center,
          deltaX: h.center.x - r.center.x,
          deltaY: h.center.y - r.center.y,
          factor: Math.min(2, Math.max(0.5, h.distance / r.distance))
        }), r = h;
      }
      s(u);
    }
  }, c = (u) => {
    if (!(u.pointerType !== "touch" || !i.has(u.pointerId))) {
      i.delete(u.pointerId), r = i.size >= 2 ? _r(i) : null, i.size === 0 && (o = !1);
      try {
        t.hasPointerCapture(u.pointerId) && t.releasePointerCapture(u.pointerId);
      } catch {
      }
    }
  };
  return t.addEventListener("pointerdown", a, { capture: !0 }), t.addEventListener("pointermove", l, { capture: !0 }), t.addEventListener("pointerup", c, { capture: !0 }), t.addEventListener("pointercancel", c, { capture: !0 }), () => {
    t.removeEventListener("pointerdown", a, { capture: !0 }), t.removeEventListener("pointermove", l, { capture: !0 }), t.removeEventListener("pointerup", c, { capture: !0 }), t.removeEventListener("pointercancel", c, { capture: !0 }), i.clear();
  };
}, Ss = () => ({
  minX: Number.POSITIVE_INFINITY,
  minY: Number.POSITIVE_INFINITY,
  maxX: Number.NEGATIVE_INFINITY,
  maxY: Number.NEGATIVE_INFINITY
}), Xt = (t) => !!t && Number.isFinite(t.minX) && Number.isFinite(t.minY) && Number.isFinite(t.maxX) && Number.isFinite(t.maxY) && t.maxX >= t.minX && t.maxY >= t.minY, gn = (t) => t.maxX - t.minX, bn = (t) => t.maxY - t.minY, vb = (t) => gn(t) > De || bn(t) > De, ht = (t) => !!t && typeof t == "object" && Number.isFinite(t.x) && Number.isFinite(t.y), Ve = (t, e) => {
  ht(e) && (t.minX = Math.min(t.minX, e.x), t.minY = Math.min(t.minY, e.y), t.maxX = Math.max(t.maxX, e.x), t.maxY = Math.max(t.maxY, e.y));
}, Cb = (t, e) => {
  Xt(e) && (Ve(t, { x: e.minX, y: e.minY }), Ve(t, { x: e.maxX, y: e.maxY }));
}, ql = (t) => {
  const e = Ss();
  return t.forEach((n) => Cb(e, n)), Xt(e) ? e : null;
}, Zl = (t) => Math.max(gn(t), De) * Math.max(bn(t), De), Kl = (t, e, n) => {
  const i = Number(n);
  if (!ht(e) || !Number.isFinite(i))
    return;
  const r = Math.abs(i);
  Ve(t, { x: e.x - r, y: e.y - r }), Ve(t, { x: e.x + r, y: e.y + r });
}, Jt = (t, e) => {
  Array.isArray(e) && e.forEach((n) => Ve(t, n));
}, Ql = (t, e) => {
  Array.isArray(e) && e.forEach((n) => {
    const i = n.points;
    Jt(t, i);
  });
}, Mb = (t, e) => {
  var n, i, r, o;
  const s = e.insertionPoint || e.startPoint || e.center;
  if (!ht(s))
    return;
  const a = String((i = (n = e.text) !== null && n !== void 0 ? n : e.value) !== null && i !== void 0 ? i : ""), l = Math.abs(Number((o = (r = e.textHeight) !== null && r !== void 0 ? r : e.height) !== null && o !== void 0 ? o : 1)), c = a.split(/\r?\n/g), u = Math.max(1, ...c.map((d) => d.length)) * Math.max(l, 1) * 0.62, h = Math.max(1, c.length) * Math.max(l, 1) * 1.22;
  Ve(t, s), Ve(t, { x: s.x + u, y: s.y - h });
}, Sb = (t) => {
  var e;
  for (const r of ["startPoint", "insertionPoint", "center", "point", "location"]) {
    const o = t[r];
    if (ht(o))
      return o;
  }
  const n = t.vertices || t.points;
  if (Array.isArray(n) && ht(n[0]))
    return n[0];
  const i = (e = t.commands) === null || e === void 0 ? void 0 : e.find((r) => r.points.length > 0);
  return i?.points[0];
}, kb = (t) => {
  var e, n, i, r, o;
  const s = Ss(), a = String((e = t.type) !== null && e !== void 0 ? e : "").toUpperCase(), l = t.kind || $t(a);
  if (l === "viewport")
    return null;
  if (l === "line")
    Ve(s, t.startPoint), Ve(s, t.endPoint);
  else if (l === "circle" || l === "arc")
    Kl(s, t.center, t.radius);
  else if (l === "polyline" || l === "solid" || l === "spline")
    Jt(s, t.vertices), Jt(s, t.points), Jt(s, t.controlPoints), Jt(s, t.fitPoints);
  else if (l === "ellipse") {
    const c = t.center, u = t.majorAxisEndPoint;
    if (ht(c) && ht(u)) {
      const h = Math.hypot(u.x, u.y), d = h * Math.abs(Number((n = t.axisRatio) !== null && n !== void 0 ? n : 1));
      Kl(s, c, Math.max(h, d));
    }
  } else if (l === "text")
    Mb(s, t);
  else if (l === "path")
    Ql(s, t.commands);
  else if (l === "hatch")
    (i = t.loops) === null || i === void 0 || i.forEach((c) => {
      Jt(s, c.vertices), Ql(s, c.commands);
    });
  else if (l === "image") {
    const c = t.insertionPoint, u = Number((r = t.width) !== null && r !== void 0 ? r : 32), h = Number((o = t.height) !== null && o !== void 0 ? o : 32);
    ht(c) && Number.isFinite(u) && Number.isFinite(h) && (Ve(s, c), Ve(s, { x: c.x + u, y: c.y - h }));
  } else
    Ve(s, Sb(t));
  return Xt(s) ? s : null;
}, Nb = () => ({ a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 }), Jl = (t, e) => ({ a: 1, b: 0, c: 0, d: 1, e: t, f: e }), Pb = (t, e) => ({ a: t, b: 0, c: 0, d: e, e: 0, f: 0 }), Eb = (t) => {
  const e = Math.cos(t), n = Math.sin(t);
  return { a: e, b: n, c: -n, d: e, e: 0, f: 0 };
}, Fi = (t, e) => ({
  a: t.a * e.a + t.c * e.b,
  b: t.b * e.a + t.d * e.b,
  c: t.a * e.c + t.c * e.d,
  d: t.b * e.c + t.d * e.d,
  e: t.a * e.e + t.c * e.f + t.e,
  f: t.b * e.e + t.d * e.f + t.f
}), Ab = (t, e) => ({
  x: t.x * e.a + t.y * e.c + e.e,
  y: t.x * e.b + t.y * e.d + e.f
}), Tb = (t, e) => {
  const n = Ss();
  return [
    { x: t.minX, y: t.minY },
    { x: t.minX, y: t.maxY },
    { x: t.maxX, y: t.minY },
    { x: t.maxX, y: t.maxY }
  ].forEach((i) => Ve(n, Ab(i, e))), Xt(n) ? n : null;
}, Ib = (t, e = { x: 0, y: 0 }) => {
  var n, i, r, o, s;
  const a = t.insertionPoint || { x: 0, y: 0 }, l = t.scale, c = Number(typeof l == "object" && l ? (n = l.x) !== null && n !== void 0 ? n : 1 : (i = t.scaleX) !== null && i !== void 0 ? i : 1), u = Number(typeof l == "object" && l ? (r = l.y) !== null && r !== void 0 ? r : c : (o = t.scaleY) !== null && o !== void 0 ? o : c), h = Number((s = t.rotation) !== null && s !== void 0 ? s : 0);
  let d = Jl(ht(a) ? a.x : 0, ht(a) ? a.y : 0);
  return d = Fi(d, Eb(Number.isFinite(h) ? h : 0)), d = Fi(d, Pb(Number.isFinite(c) ? c : 1, Number.isFinite(u) ? u : 1)), d = Fi(d, Jl(-e.x, -e.y)), d;
}, $u = (t, e) => {
  if (typeof e != "string" && typeof e != "number")
    return;
  const n = String(e);
  return t.layers[n] || t.layers[n.toLocaleLowerCase()] || Object.values(t.layers).find((i) => Et(i.name) === Et(n));
}, Fb = (t, e) => {
  if (typeof e != "string" && typeof e != "number")
    return;
  const n = String(e);
  return t.blocks[n] || t.blocks[n.toLocaleLowerCase()] || Object.values(t.blocks).find((i) => Et(i.name) === Et(n));
}, Lb = (t, e) => {
  if (e.isVisible === !1)
    return !1;
  const n = $u(t, e.layer);
  return n ? n.isVisible !== !1 && !n.isFrozen : !0;
}, Db = (t, e) => {
  const n = [], i = (r, o, s) => {
    var a, l;
    if (!Lb(t, r))
      return;
    const c = String((a = r.type) !== null && a !== void 0 ? a : "").toUpperCase();
    if ((r.kind || $t(c)) === "insert") {
      const f = Fb(t, (l = r.blockName) !== null && l !== void 0 ? l : r.name);
      if (f && o < e) {
        const m = Fi(s, Ib(r, f.basePoint || { x: 0, y: 0 }));
        f.entities.forEach((p) => i(p, o + 1, m));
        return;
      }
    }
    const h = kb(r);
    if (!h)
      return;
    const d = Tb(h, s);
    d && n.push(d);
  };
  return t.entities.forEach((r) => i(r, 0, Nb())), n;
}, tn = (t) => {
  const e = gn(t), n = bn(t);
  if (e > De && n > De)
    return t;
  const i = (t.minX + t.maxX) / 2, r = (t.minY + t.maxY) / 2, o = Math.max(e, n, 1) * 0.5;
  return {
    minX: i - (e > De ? e / 2 : o),
    maxX: i + (e > De ? e / 2 : o),
    minY: r - (n > De ? n / 2 : o),
    maxY: r + (n > De ? n / 2 : o)
  };
}, _b = (t) => {
  let e = t.filter(Xt);
  const n = e.filter(vb);
  n.length > 0 && (e = n);
  const i = ql(e);
  if (!i || e.length < 8)
    return i ? tn(i) : null;
  const r = e.map((b) => ({
    bounds: b,
    x: (b.minX + b.maxX) / 2,
    y: (b.minY + b.maxY) / 2
  })), o = Math.max(1, Math.floor(r.length * 0.05)), s = [...r].sort((b, x) => b.x - x.x), a = [...r].sort((b, x) => b.y - x.y), l = s[Math.min(o, s.length - 1)].x, c = s[Math.max(s.length - 1 - o, 0)].x, u = a[Math.min(o, a.length - 1)].y, h = a[Math.max(a.length - 1 - o, 0)].y, d = r.filter((b) => b.x >= l && b.x <= c && b.y >= u && b.y <= h).map((b) => b.bounds), f = Math.max(4, Math.floor(e.length * 0.55)), m = d.length >= f ? ql(d) : null;
  if (!m)
    return tn(i);
  const p = Math.max(gn(i), bn(i), De), g = Math.max(gn(m), bn(m), De), y = Zl(i) / Zl(m);
  return p / g >= Yl || y >= Yl ** 2 ? tn(m) : tn(i);
}, Rb = (t) => {
  const e = Number(t.fitPadding);
  return !Number.isFinite(e) || e <= 0 ? fb : Math.min(1, Math.max(0.2, e));
}, Bb = (t, e, n) => {
  var i;
  if (!t || n.fitMode === "native")
    return e && Xt(e) ? tn(e) : null;
  const r = Number((i = n.maxInsertDepth) !== null && i !== void 0 ? i : 16), o = Number.isFinite(r) ? Math.max(0, r) : 16, s = Db(t, o);
  return _b(s) || (e && Xt(e) ? tn(e) : null);
}, Ob = (t, e) => {
  const n = Et(e.name), i = new Set(e.sourceNames);
  return Object.entries(t.layers).forEach(([r, o]) => {
    (Et(r) === n || Et(o.name) === n) && (i.add(r), i.add(o.name));
  }), Array.from(i);
};
async function zb(t, e, n = "dxf", i) {
  var r, o;
  const s = yb(n), a = ((r = i?.options) === null || r === void 0 ? void 0 : r.cad) || {}, l = Yu(i?.i18n || i?.options), c = Hu(i?.options), u = nh(a.monochromeColor);
  let h = ih(a.colorMode), d = "loading", f = () => l("cad.state.loadingViewer"), m = () => "", p = null, g = null, y = null, b = [], x = null, w = null, v = null, C = null, M = null, E = !0, T = 1, L = !1, N = !1;
  const S = bb(), I = J("div", "cad-shell");
  I.dataset.viewerZoomProvider = "cad";
  const _ = J("div", "cad-toolbar"), A = J("div", "cad-tools"), z = l.text(J("button", void 0), "cad.toolbar.fit"), R = J("button", void 0, "-"), X = J("span", "cad-zoom", "100%"), $ = J("button", void 0, "+"), O = J("button", "cad-color-mode");
  O.hidden = a.showColorModeToggle === !1;
  const G = J("div", "cad-meta"), Z = J("span", void 0, s.toUpperCase()), te = J("span", void 0, "AUTO");
  [z, R, $, O].forEach((F) => {
    F.type = "button";
  }), l.attr(z, "title", "cad.toolbar.fit"), l.attr(R, "title", "cad.toolbar.zoomOut"), l.attr($, "title", "cad.toolbar.zoomIn"), A.append(z, R, X, $, O);
  const re = ["png", "jpeg"].map((F) => {
    const W = J("button", `cad-export-image cad-export-${F}`, F.toUpperCase());
    return W.type = "button", l.attr(W, "title", "cad.toolbar.exportImage", { format: F.toUpperCase() }), W.setAttribute("aria-label", W.title), W.hidden = !i?.requestSnapshotDownload || a.showImageExport === !1 || !Vu(i?.options), W.addEventListener("click", async () => {
      var j;
      if (!(L || d !== "ready" || N)) {
        N = !0, le.hidden = !0, Ce();
        try {
          await ((j = i?.requestSnapshotDownload) === null || j === void 0 ? void 0 : j.call(i, async (K) => {
            const ee = await Ou(() => x), Me = await Ku(ee, F, K, ee.width / ve.clientWidth), de = $e().replace(/\.[^.]+$/, "") || "drawing";
            return { blob: Me, filename: `${de}.${F === "jpeg" ? "jpg" : "png"}` };
          }));
        } catch (K) {
          L || (l.text(le, "cad.error.exportFailed", { message: K instanceof Error ? K.message : String(K) }), le.hidden = !1, console.error(K));
        } finally {
          N = !1, L || Ce();
        }
      }
    }), A.append(W), W;
  });
  G.append(Z, te), _.append(A, G);
  const le = J("p", "cad-export-error");
  le.setAttribute("role", "alert"), le.hidden = !0;
  const k = J("div", "cad-body without-layers"), we = J("aside", "cad-layers");
  we.hidden = !0;
  const Re = J("div", "cad-layers-head"), it = l.text(J("span", void 0), "cad.layers.count", { count: 0 });
  Re.append(l.text(J("strong", void 0), "cad.layers.title"), it);
  const rt = J("div", "cad-layers-list");
  we.append(Re, rt);
  const st = J("div", "cad-canvas-wrap"), ve = J("div", "cad-stage"), ge = J("div", "cad-native-stage");
  ve.append(ge);
  const ot = J("div", "cad-state", f());
  st.append(ve, ot);
  const xt = J("aside", "cad-inspector"), pe = l.text(J("strong", void 0), "cad.inspector.title"), q = J("dl"), at = J("p", "cad-warning");
  at.hidden = !0, xt.append(pe, q, at), k.append(we, st, xt), I.append(_, le, k), e.replaceChildren(S, I);
  const $e = () => i?.filename || `drawing.${s}`, Ze = () => s === "dwg" ? wb : $e(), Ke = (F) => (F.document.sourceName = $e(), F), wt = () => p?.warnings || p?.document.warnings || [], xn = () => {
    var F, W, j, K;
    if (!((F = x?.isNativeRendererActive) === null || F === void 0) && F.call(x))
      return Math.round(T * 100);
    const ee = (K = (W = y?.zoomPercent) !== null && W !== void 0 ? W : (j = x?.getZoomPercent) === null || j === void 0 ? void 0 : j.call(x)) !== null && K !== void 0 ? K : 100;
    return Number.isFinite(ee) ? Math.round(ee) : 100;
  }, ft = () => {
    const F = d === "ready" && !!x, W = xn();
    return {
      scale: W / 100,
      label: `${W}%`,
      canZoomIn: F,
      canZoomOut: F,
      canReset: F,
      minScale: 0.05,
      maxScale: 16
    };
  }, Ye = Qu(), wn = Ju(), zt = () => ({
    renderer: "cad",
    scale: ft().scale,
    zoom: ft(),
    extra: {
      status: d,
      view: y ? { ...y } : null,
      backend: g?.backend,
      colorMode: h,
      monochromeColor: h === "monochrome" ? u : void 0,
      layerCount: b.length,
      visibleLayers: b.filter((F) => F.isVisible !== !1 && !F.isFrozen).map((F) => F.name)
    }
  }), He = (F, W = "viewer") => {
    const j = zt();
    return L || wn.emit(eh(j, { action: F, source: W })), j;
  }, Zn = (F) => Math.min(pb, Math.max(mb, F)), Kn = (F) => {
    Ye.emit(), Ce(), He(F, "user");
  }, Qn = () => {
    M?.(), M = null;
    const F = ge.querySelector(".dwfv-overlay-canvas");
    if (!F)
      return;
    let W = !1;
    const j = (se) => {
      W || (W = !0, queueMicrotask(() => {
        var be;
        W = !1, !L && (!((be = x?.isNativeRendererActive) === null || be === void 0) && be.call(x)) && Kn(se);
      }));
    }, K = (se, be) => {
      !Number.isFinite(se) || se <= 0 || (T = Zn(T * se), j(be));
    }, ee = (se) => {
      const be = se.target, We = be instanceof Element ? be.closest("button") : null;
      if (!We || !ge.contains(We))
        return;
      const Ee = (We.textContent || "").trim();
      Ee === "+" ? K(1.25, "zoom-in") : Ee === "-" || Ee === "−" ? K(0.8, "zoom-out") : /适应|fit|reset/i.test(Ee) && (T = 1, j("zoom-reset"));
    }, Me = (se) => {
      const be = F.getBoundingClientRect(), We = se.deltaMode === WheelEvent.DOM_DELTA_LINE ? se.deltaY * 16 : se.deltaMode === WheelEvent.DOM_DELTA_PAGE ? se.deltaY * Math.max(1, be.height) : se.deltaY;
      K(Math.exp(-We * 15e-4), "cad-view-change");
    }, de = (se) => {
      se.target instanceof HTMLSelectElement && ge.contains(se.target) && (T = 1, j("zoom-reset"));
    }, Qe = jl(F, () => {
      E = !1;
    }, ({ center: se, factor: be }) => {
      const We = -Math.log(be) / 15e-4;
      F.dispatchEvent(new WheelEvent("wheel", {
        bubbles: !0,
        cancelable: !0,
        clientX: se.x,
        clientY: se.y,
        deltaMode: WheelEvent.DOM_DELTA_PIXEL,
        deltaY: We
      }));
    });
    ge.addEventListener("click", ee), ge.addEventListener("change", de), F.addEventListener("wheel", Me), M = () => {
      Qe(), ge.removeEventListener("click", ee), ge.removeEventListener("change", de), F.removeEventListener("wheel", Me);
    };
  }, vn = () => {
    const F = p?.summary, W = [
      [l("cad.inspector.entities"), Si(F?.entityCount, c)],
      [l("cad.inspector.blocks"), Si(F?.blockCount, c)],
      [l("cad.inspector.pages"), Si(F?.pageCount, c)],
      [l("cad.inspector.drawn"), Si(g?.drawn, c)]
    ];
    q.replaceChildren(...W.map(([K, ee]) => {
      const Me = J("div");
      return Me.append(J("dt", void 0, K), J("dd", void 0, ee)), Me;
    }));
    const j = wt()[0];
    at.textContent = j || "", at.hidden = !j;
  }, Jn = () => {
    l.text(it, "cad.layers.count", { count: b.length }), we.hidden = b.length === 0, k.classList.toggle("without-layers", b.length === 0), rt.replaceChildren(...b.map((F) => {
      const W = J("button");
      W.type = "button";
      const j = F.isVisible !== !1 && !F.isFrozen;
      W.classList.toggle("muted", !j), l.bind(W, (ee) => {
        ee.title = F.duplicateCount > 1 ? l("cad.layers.merged", { name: F.name, count: F.duplicateCount }) : F.name;
      }, "title"), W.setAttribute("aria-pressed", String(j));
      const K = J("span", "cad-layer-color");
      return h === "monochrome" ? K.style.background = u : typeof F.color == "string" && (K.style.background = F.color), W.append(K, J("span", void 0, F.name)), W.addEventListener("click", () => {
        const ee = oh(x);
        if (!ee)
          return;
        const Me = !j;
        Ob(ee, F).forEach((de) => {
          const Qe = ee.layers[de] || $u(ee, de);
          Qe && (Qe.isVisible = Me);
        }), p = x?.setDocument(ee, $e()) || null, b = Dr(p), lt(), queueMicrotask(() => {
          E = !0, vt(), Ye.emit(), He("layer-toggle", "user");
        });
      }), W;
    }));
  }, Ce = () => {
    re.forEach((W) => {
      W.disabled = d !== "ready" || N || !x || typeof x.captureCanvas != "function";
    }), X.textContent = `${xn()}%`, te.textContent = (g?.backend || "auto").toUpperCase();
    const F = sh(x);
    O.disabled = d !== "ready" || !F, O.setAttribute("aria-pressed", String(h === "monochrome")), l.bind(O, (W) => {
      W.textContent = l(h === "monochrome" ? "cad.toolbar.monochrome" : "cad.toolbar.colorSource");
    }), l.bind(O, (W) => {
      W.title = l(h === "monochrome" ? "cad.toolbar.colorSource" : "cad.toolbar.monochrome");
    }, "title"), ot.hidden = d === "ready", ot.classList.toggle("error", d === "error"), l.bind(ot, (W) => {
      W.textContent = d === "error" ? m() : f();
    });
  }, lt = () => {
    Ce(), Jn(), vn();
  }, ei = (F) => {
    const W = F.format ? `${F.format.toUpperCase()} ` : "", j = Number.isFinite(F.percent) ? ` ${Math.round(F.percent || 0)}%` : "";
    f = () => `${W}${F.message}${j}`, Ce();
  }, vt = () => {
    var F, W, j, K;
    if (!x)
      return !1;
    if (!((F = x.isNativeRendererActive) === null || F === void 0) && F.call(x))
      return T = 1, x.fit(), !0;
    const ee = x.renderer, Me = (W = ee.getBounds) === null || W === void 0 ? void 0 : W.call(ee), de = Bb(x.getDocument(), Me, a);
    if (!de || !ee.setViewState)
      return x.fit(), !0;
    const Qe = Math.max(1, ve.clientWidth || x.canvas.clientWidth || e.clientWidth), se = Math.max(1, ve.clientHeight || x.canvas.clientHeight || e.clientHeight), be = Math.max(gn(de), De), We = Math.max(bn(de), De), Ee = a.canvasOptions || {}, ct = Number((j = Ee.minScale) !== null && j !== void 0 ? j : De), Ne = Number((K = Ee.maxScale) !== null && K !== void 0 ? K : 1e9), Yt = Math.min(Qe / be, se / We) * Rb(a), Ft = Math.min(Number.isFinite(Ne) ? Ne : 1e9, Math.max(Number.isFinite(ct) ? ct : De, Yt)), Ht = {
      centerX: (de.minX + de.maxX) / 2,
      centerY: (de.minY + de.maxY) / 2,
      scale: Ft
    };
    return ee.fitScale = Ft, ee.setViewState(Ht), !0;
  }, Cn = (F = "user", W = "zoom-reset") => {
    E = !0, vt(), Ye.emit(), Ce(), He(W, F);
  }, Mn = (F) => {
    if (E = !0, !vt())
      return {
        applied: !1,
        mode: F.mode,
        resize: F.resize,
        source: F.source,
        reason: "not-ready",
        provider: "view-state"
      };
    Ye.emit(), Ce();
    const j = He("fit", F.source);
    return {
      applied: !0,
      mode: F.mode,
      resize: F.resize,
      scale: j.scale,
      source: F.source,
      provider: "view-state",
      state: j
    };
  }, Sn = () => {
    E = !1, x?.zoomIn(), Ye.emit(), Ce(), He("zoom-in", "user");
  }, kn = () => {
    E = !1, x?.zoomOut(), Ye.emit(), Ce(), He("zoom-out", "user");
  };
  Gu(I, {
    zoomIn: () => (Sn(), ft()),
    zoomOut: () => (kn(), ft()),
    resetZoom: () => (Cn(), ft()),
    fit: Mn,
    getState: ft,
    subscribe: Ye.subscribe
  }), ju(I, {
    getState: zt,
    async applyState(F, W = {}) {
      const j = W.source || "api", K = W.action || "restore";
      return W.notify !== !1 ? He(K, j) : zt();
    },
    fit: Mn,
    subscribe: wn.subscribe
  }), z.addEventListener("click", () => Cn()), $.addEventListener("click", Sn), R.addEventListener("click", kn), O.addEventListener("click", () => {
    const F = h;
    if (h = h === "monochrome" ? "source" : "monochrome", !rh(x, h, u, a)) {
      h = F, Ce();
      return;
    }
    lt(), He("cad-view-change", "user");
  });
  const ti = () => {
    var F, W, j, K, ee, Me, de;
    const { wasmPath: Qe, workerUrl: se, dwfWasmUrl: be } = na(a, Gl(e)), We = ah(a, h), Ee = new cb({
      container: ve,
      nativeHost: ge,
      renderer: a.renderer || "auto",
      wasmPath: Qe,
      workerUrl: se,
      dwfWasmUrl: be,
      dxfEncoding: a.dxfEncoding,
      useWorker: (F = a.useWorker) !== null && F !== void 0 ? F : !0,
      workerTimeoutMs: (W = a.workerTimeoutMs) !== null && W !== void 0 ? W : db,
      preferDwgWasm: (j = a.preferDwgWasm) !== null && j !== void 0 ? j : !0,
      includePaperSpace: (K = a.includePaperSpace) !== null && K !== void 0 ? K : !0,
      maxInsertDepth: a.maxInsertDepth,
      keepRaw: (ee = a.keepRaw) !== null && ee !== void 0 ? ee : !1,
      dwfPreferWebgl: (Me = a.dwfPreferWebgl) !== null && Me !== void 0 ? Me : !0,
      dwfPreferWasm: (de = a.dwfPreferWasm) !== null && de !== void 0 ? de : !0,
      dwfBackground: a.dwfBackground,
      dwfMaxDevicePixelRatio: a.dwfMaxDevicePixelRatio,
      dwfMaxCanvasPixels: a.dwfMaxCanvasPixels,
      dwfMaxGpuCacheBytes: a.dwfMaxGpuCacheBytes,
      dwfMaxCachedScenes: a.dwfMaxCachedScenes,
      dwfLineWeightMode: a.dwfLineWeightMode,
      dwfMinStrokeCssPx: a.dwfMinStrokeCssPx,
      dwfMaxOverviewStrokeCssPx: a.dwfMaxOverviewStrokeCssPx,
      dwfMinTextCssPx: a.dwfMinTextCssPx,
      dwfMinFilledAreaCssPx: a.dwfMinFilledAreaCssPx,
      colorMode: h,
      monochromeColor: u,
      autoFit: !0,
      canvasOptions: We,
      onLoadProgress: ei,
      onRenderStats: (Ne) => {
        g = Ne, Ce(), vn();
      },
      onViewChange: (Ne) => {
        y = Ne, Ye.emit(), He("cad-view-change", "user"), Ce();
      },
      onLoad: (Ne) => {
        p = Ke(Ne), b = Dr(Ne), lt();
      },
      onError: (Ne) => {
        m = () => ia(Ne, i?.options) || l("cad.error.parseFailed"), Ce();
      }
    });
    C?.();
    const ct = Ee.renderer;
    return C = jl(Ee.canvas, () => {
      E = !1;
    }, ({ center: Ne, deltaX: Yt, deltaY: Ft, factor: Ht }) => {
      var Vt, Gt;
      const Nn = Ee.canvas.getBoundingClientRect();
      (Vt = ct.panByScreenDelta) === null || Vt === void 0 || Vt.call(ct, Yt, Ft), (Gt = ct.zoom) === null || Gt === void 0 || Gt.call(ct, Ht, {
        x: Ne.x - Nn.left,
        y: Ne.y - Nn.top
      });
    }), a.preloadDwg !== !1 && s === "dwg" && Ee.preloadDwg({ wasmPath: Qe, workerUrl: se }).catch(() => {
    }), Ee;
  }, ni = async () => {
    var F;
    d = "loading", f = () => l("cad.state.parsing"), m = () => "", p = null, g = null, y = null, b = [], E = !0, T = 1, M?.(), M = null, lt(), v?.abort();
    const W = new AbortController();
    v = W;
    try {
      x?.destroy(), x = ti();
      const j = na(a, Gl(e)), K = await x.loadBuffer(t.slice(0), Ze(), {
        signal: W.signal,
        transferInputBuffer: !1,
        dxfEncoding: a.dxfEncoding,
        wasmPath: j.wasmPath,
        workerUrl: j.workerUrl,
        dwfWasmUrl: j.dwfWasmUrl
      });
      if (L || W.signal.aborted)
        return;
      p = Ke(K), b = Dr(K), d = "ready", !((F = x.isNativeRendererActive) === null || F === void 0) && F.call(x) && Qn(), lt(), queueMicrotask(() => {
        vt(), Ye.emit(), He("init", "viewer"), Ce();
      });
    } catch (j) {
      if (L || W.signal.aborted)
        return;
      console.error(j), d = "error", m = () => ia(j, i?.options) || l("cad.error.parseFailed"), lt();
    }
  };
  return typeof ResizeObserver < "u" && (w = new ResizeObserver(() => {
    x?.resize(), E && requestAnimationFrame(() => {
      !L && E && (vt(), Ye.emit(), Ce());
    });
  }), w.observe(ve)), lt(), (o = i?.registerExportAdapter) === null || o === void 0 || o.call(i, hb(() => x, i.filename, () => ve.querySelector(".dwfv-stage") || ve)), ni(), {
    $el: I,
    unmount() {
      var F;
      L = !0, (F = i?.registerExportAdapter) === null || F === void 0 || F.call(i, null), qu(I), Zu(I), v?.abort(), v = null, C?.(), C = null, M?.(), M = null, w?.disconnect(), w = null, x?.destroy(), x = null, e.replaceChildren();
    }
  };
}
export {
  zb as default
};
