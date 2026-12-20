import { D as te, P as he } from "./email-Cx-gkvw4.js";
var W = 128 * 1024 * 1024, ce = 1024, le = 4096, ne = 4294967294, ie = 4294967295, pe = 32768, ge = 24, we = [208, 207, 17, 224, 161, 177, 26, 225];
function ve(t) {
  const e = (o) => {
    throw new Error(`Invalid Outlook MSG: ${o}`);
  };
  (t.byteLength < 512 || t.byteLength > W) && e("source size limit");
  const m = new Uint8Array(t), r = new DataView(t);
  we.every((o, c) => m[c] === o) || e("missing CFB signature");
  const a = r.getUint16(26, !0), i = r.getUint16(30, !0);
  (r.getUint16(28, !0) !== 65534 || !(a === 3 && i === 9 || a === 4 && i === 12) || r.getUint16(32, !0) !== 6) && e("unsupported CFB header");
  const n = 2 ** i;
  (m.length % n || m.length < n * 2) && e("truncated sector");
  const d = m.length / n - 1, l = (o) => ((!Number.isInteger(o) || o < 0 || o >= d) && e("sector out of bounds"), (o + 1) * n), p = r.getUint32(44, !0), v = r.getUint32(72, !0);
  (!p || p > d || v > d) && e("invalid allocation table count");
  const g = /* @__PURE__ */ new Set(), x = [], z = (o) => {
    o !== ie && (l(o), g.has(o) && e("duplicate FAT/DIFAT sector"), g.add(o), x.push(o));
  };
  for (let o = 0; o < 109; o++) z(r.getUint32(76 + o * 4, !0));
  let s = r.getUint32(68, !0);
  for (let o = 0; o < v; o++) {
    const c = l(s);
    g.has(s) && e("cyclic DIFAT"), g.add(s);
    for (let y = 0; y < n - 4; y += 4) z(r.getUint32(c + y, !0));
    s = r.getUint32(c + n - 4, !0);
  }
  v && s !== ne && e("unterminated DIFAT"), (x.length !== p || p * (n / 4) < d) && e("incomplete FAT");
  const h = new Uint32Array(p * (n / 4));
  x.forEach((o, c) => {
    const y = l(o);
    for (let T = 0; T < n / 4; T++) h[c * (n / 4) + T] = r.getUint32(y + T * 4, !0);
  });
  const u = new Set(g), w = (o, c, y, T, R = y) => {
    const N = [];
    for (let U = o; U !== ne; )
      (U >= y || U >= c.length || T.has(U) || N.length >= R) && e("cyclic, shared or out-of-range allocation chain"), T.add(U), N.push(U), U = c[U];
    return N;
  }, $ = w(r.getUint32(48, !0), h, d, u, Math.ceil(pe * 128 / n));
  $.length || e("missing directory");
  const M = new Uint8Array($.length * n);
  $.forEach((o, c) => M.set(m.subarray(l(o), l(o) + n), c * n));
  const b = new DataView(M.buffer), I = M.length / 128, B = new TextDecoder("utf-16le"), V = Array.from({ length: I }, (o, c) => {
    const y = c * 128, T = b.getUint8(y + 66), R = b.getUint16(y + 64, !0);
    T && (![1, 2, 5].includes(T) || R < 2 || R > 64 || R % 2) && e("invalid directory entry");
    const N = b.getUint32(y + 120, !0), U = a === 4 ? b.getUint32(y + 124, !0) : 0, k = N + U * 2 ** 32;
    return (T === 2 || T === 5) && k > W && e("stream size limit"), { id: c, type: T, size: k, name: T ? B.decode(M.subarray(y, y + R - 2)) : "", left: b.getUint32(y + 68, !0), right: b.getUint32(y + 72, !0), child: b.getUint32(y + 76, !0), start: b.getUint32(y + 116, !0) };
  }), D = V[0];
  D.type !== 5 && e("missing root storage");
  const C = r.getUint32(64, !0);
  (C > d || r.getUint32(56, !0) !== 4096) && e("invalid MiniFAT header");
  const X = C ? w(r.getUint32(60, !0), h, d, u) : [];
  X.length !== C && e("incomplete MiniFAT");
  const f = new Uint32Array(C * (n / 4));
  X.forEach((o, c) => {
    const y = l(o);
    for (let T = 0; T < n / 4; T++) f[c * (n / 4) + T] = r.getUint32(y + T * 4, !0);
  });
  const E = D.size ? w(D.start, h, d, u) : [];
  E.length * n < D.size && e("truncated mini stream");
  const S = /* @__PURE__ */ new Set(), L = /* @__PURE__ */ new Set([0]), _ = (o) => ({ name: V[o].name, children: [], metadata: M.subarray(o * 128 + 80, o * 128 + 116) }), j = _(0), F = /* @__PURE__ */ new Map(), O = [{ id: D.child, depth: 1, parent: j }];
  let G;
  for (; O.length; ) {
    const o = O.pop();
    if (o.id === ie) continue;
    (o.id >= I || L.has(o.id) || o.depth > ge) && e("cyclic directory or nested storage limit"), L.add(o.id);
    const c = V[o.id];
    if (c.type !== 1 && c.type !== 2 && e("invalid child entry"), O.push({ ...o, id: c.left }, { ...o, id: c.right }), c.type === 1) {
      const U = F.get(o.parent) || { attachments: 0, recipients: 0 };
      c.name.startsWith("__attach_version1.0") && U.attachments++, c.name.startsWith("__recip_version1.0") && U.recipients++, (U.attachments > ce || U.recipients > le) && e("recipient/attachment limit exceeded"), F.set(o.parent, U);
      const k = _(c.id);
      o.parent.children.push(k), O.push({ id: c.child, depth: o.depth + 1, parent: k });
      continue;
    }
    const y = c.size < 4096, T = c.size ? w(c.start, y ? f : h, y ? Math.ceil(D.size / 64) : d, y ? S : u) : [], R = y ? 64 : n;
    T.length * R < c.size && e("truncated property or attachment stream"), y && T.some((U, k) => U * 64 + Math.min(64, Math.max(0, c.size - k * 64)) > D.size) && e("property exceeds mini stream");
    const N = () => {
      const U = new Uint8Array(c.size);
      for (let k = 0; k * R < c.size; k++) {
        const Y = T[k], ee = y ? l(E[Math.floor(Y * 64 / n)]) + Y * 64 % n : l(Y), ue = Math.min(R, c.size - k * R);
        U.set(m.subarray(ee, ee + ue), k * R);
      }
      return U;
    };
    if (o.parent === j && c.name === "__properties_version1.0") {
      (G || c.size < 32 || c.size > 2 * 1024 * 1024 || (c.size - 32) % 16) && e("invalid message property stream");
      const U = N();
      G = U, j.children.push({ name: c.name, size: c.size, read: () => U });
    } else o.parent.children.push({ name: c.name, size: c.size, read: N });
  }
  G || e("CFB is not an Outlook message");
  const q = new DataView(G.buffer), H = {};
  for (let o = 32; o + 16 <= q.byteLength; o += 16)
    if (q.getUint32(o, !0) === 1073545219) {
      H.messageCodepage = q.getUint32(o + 8, !0);
      break;
    }
  return { message: j, info: H };
}
var be = { 866: "ibm866", 1e4: "macintosh", 10007: "x-mac-cyrillic", 38598: "iso-8859-8-i", 50221: "iso-2022-jp", 50222: "iso-2022-jp", 65001: "utf-8", 1200: "utf-16le", 1201: "utf-16be", 20127: "windows-1252", 932: "shift_jis", 936: "gbk", 949: "euc-kr", 950: "big5", 54936: "gb18030", 20866: "koi8-r", 21866: "koi8-u", 874: "windows-874", 50220: "iso-2022-jp", 51932: "euc-jp", 51949: "euc-kr" }, de = (t) => t && t >= 28591 && t <= 28606 ? `iso-8859-${t - 28590}` : t && t >= 1250 && t <= 1258 ? `windows-${t}` : be[t || 0];
function K(t) {
  if (!(!t || t < 1 || !Number.isInteger(t)))
    return t === 28591 || t === 819 ? "cp28591" : de(t) || "cp" + t;
}
function fe(t) {
  try {
    return new TextDecoder(t);
  } catch (e) {
    if (!(e instanceof RangeError)) throw e;
  }
}
function ye(t, e, m, r) {
  var a;
  if (typeof t == "string") {
    if (t.length > 32 * 1024 * 1024) throw new Error("MSG HTML size limit exceeded.");
    return t.replace(/\0+$/, "");
  }
  const i = t instanceof ArrayBuffer ? new Uint8Array(t) : t;
  if (!(i instanceof Uint8Array) || i.length > 32 * 1024 * 1024) throw new Error("Invalid or oversized MSG HTML body.");
  let n;
  if (i[0] === 255 && i[1] === 254 ? n = "utf-16le" : i[0] === 254 && i[1] === 255 ? n = "utf-16be" : i[0] === 60 && i[1] === 0 && i[3] === 0 ? n = "utf-16le" : i[0] === 0 && i[1] === 60 && i[2] === 0 ? n = "utf-16be" : i[0] === 239 && i[1] === 187 && i[2] === 191 && (n = "utf-8"), n) return new TextDecoder(n).decode(i).replace(/\0+$/, "");
  const d = new TextDecoder("windows-1252").decode(i.subarray(0, 4096)), l = (a = /<meta\b[^>]*\bcharset\s*=\s*["']?\s*([a-z0-9._-]+)/i.exec(d)) === null || a === void 0 ? void 0 : a[1], p = [K(e), l, K(m)], v = (g) => {
    for (const x of p) {
      if (!x) continue;
      const z = fe(x);
      if (z) return z.decode(i).replace(/\0+$/, "");
      if (g?.supports(x)) return g.decodeSingleByte(i, x).replace(/\0+$/, "");
      if (!g && r) return r().then(v);
    }
    try {
      return new TextDecoder("utf-8", { fatal: !0 }).decode(i).replace(/\0+$/, "");
    } catch {
      return new TextDecoder("windows-1252").decode(i).replace(/\0+$/, "");
    }
  };
  return v();
}
var Q = 32 * 1024 * 1024, J = `{\\rtf1\\ansi\\mac\\deff0\\deftab720{\\fonttbl;}{\\f0\\fnil \\froman \\fswiss \\fmodern \\fscript \\fdecor MS Sans SerifSymbolArialTimes New RomanCourier{\\colortbl\\red0\\green0\\blue0\r
\\par \\pard\\plain\\f0\\fs20\\b\\i\\u\\tab\\tx`;
function xe(t) {
  let e = 0;
  for (const m of t) {
    e ^= m;
    for (let r = 0; r < 8; r++) e = e >>> 1 ^ (e & 1 ? 3988292384 : 0);
  }
  return e >>> 0;
}
function Ue(t) {
  const e = (h) => {
    throw new Error(`Invalid Outlook RTF: ${h}`);
  };
  (t.byteLength < 16 || t.byteLength > Q + 16) && e("compressed size limit");
  const m = new DataView(t.buffer, t.byteOffset, t.byteLength), r = m.getUint32(0, !0), a = m.getUint32(4, !0), i = m.getUint32(8, !0);
  (r + 4 !== t.length || a > Q) && e("size mismatch or expansion limit");
  const n = t.subarray(16);
  if (i === 1095517517)
    return n.length !== a && e("truncated uncompressed body"), n.slice();
  i !== 1967544908 && e("unknown compression type"), xe(n) !== m.getUint32(12, !0) && e("CRC mismatch");
  const d = new Uint8Array(4096), l = new Uint8Array(4096);
  d.set(new TextEncoder().encode(J)), l.fill(1, 0, J.length);
  const p = new Uint8Array(a);
  let v = J.length, g = 0, x = 0, z = !1;
  const s = (h) => {
    g >= a && e("decompressed size mismatch"), p[g++] = h, d[v] = h, l[v] = 1, v = v + 1 & 4095;
  };
  for (; x < n.length && !z; ) {
    const h = n[x++];
    for (let u = 0; u < 8 && !z; u++)
      if (h & 1 << u) {
        x + 2 > n.length && e("truncated reference");
        const w = n[x++], $ = n[x++];
        let M = w << 4 | $ >>> 4;
        if (M === v) {
          z = !0;
          break;
        }
        const b = ($ & 15) + 2;
        for (let I = 0; I < b; I++)
          l[M] || e("uninitialized dictionary reference"), s(d[M]), M = M + 1 & 4095;
      } else
        x >= n.length && e("truncated literal"), s(n[x++]);
  }
  return (!z || g !== a) && e("missing terminator or incomplete body"), p;
}
var Te = /* @__PURE__ */ new Set(["fonttbl", "colortbl", "stylesheet", "info", "pict", "object", "objdata", "header", "headerl", "headerr", "footer", "footerl", "footerr", "filetbl", "listtable", "listoverridetable", "listtext", "pntext", "fldinst", "datastore", "themedata", "colorschememapping", "xmlnstbl", "generator"]);
function Ae(t, e, m) {
  if (t.length > Q) throw new Error("Outlook RTF exceeds the body limit.");
  let r = "";
  for (let n = 0; n < t.length; n += 8192) r += String.fromCharCode(...t.subarray(n, n + 8192));
  if (!/^\{\\rtf[1-9]/.test(r)) throw new Error("Invalid Outlook RTF document.");
  const a = /* @__PURE__ */ new Map(), i = (n, d) => {
    if (!n) return;
    const l = a.get(n);
    if (l) return l;
    const p = K(n);
    if (!p) return;
    const v = p.startsWith("cp") ? void 0 : fe(p);
    return v ? a.set(n, (g) => v.decode(g)) : d?.supports(p) && a.set(n, (g) => d.decodeSingleByte(g, p)), a.get(n);
  };
  if (m) {
    const n = () => m().then((d) => re(r, e, (l) => i(l, d)));
    if (e && !i(e)) return n();
    for (const d of r.matchAll(/\\ansicpg(\d{1,5})(?!\d)/g))
      if (!i(Number(d[1]))) return n();
  }
  return re(r, e, i);
}
function re(t, e, m) {
  let r = { skip: !1, htmlTag: !1, htmlRtf: !1, uc: 1, starred: !1, decode: m(e) || m(1252) || ((s) => new TextDecoder().decode(s)) };
  const a = [], i = [], n = [], d = [];
  let l = 0, p = !1;
  const v = (s) => {
    r.skip || (r.htmlTag || i.push(s), r.htmlRtf || n.push(s));
  }, g = () => {
    d.length && (v(r.decode(new Uint8Array(d))), d.length = 0);
  }, x = (s) => {
    if (l > 0) {
      l--;
      return;
    }
    d.push(s);
  };
  let z = !1;
  for (let s = 0; s < t.length; ) {
    const h = t[s++];
    if (z) {
      if (!/[\s\0]/.test(h)) throw new Error("Unexpected content after Outlook RTF document.");
      continue;
    }
    if (h === "{") {
      if (g(), a.length >= 128) throw new Error("Outlook RTF nesting limit exceeded.");
      a.push({ ...r }), r = { ...r, starred: !1 }, l = 0;
      continue;
    }
    if (h === "}") {
      if (g(), !a.length) throw new Error("Unbalanced Outlook RTF document.");
      r = a.pop(), l = 0, z = a.length === 0;
      continue;
    }
    if (h === "\r" || h === `
`) continue;
    if (h !== "\\") {
      x(h.charCodeAt(0));
      continue;
    }
    const u = t[s++];
    if (u === "\\" || u === "{" || u === "}") {
      x(u.charCodeAt(0));
      continue;
    }
    if (u === "'") {
      const B = t.slice(s, s + 2);
      if (!/^[0-9a-f]{2}$/i.test(B)) throw new Error("Invalid Outlook RTF hex escape.");
      x(Number.parseInt(B, 16)), s += 2;
      continue;
    }
    if (g(), u === "*") {
      r.starred = !0;
      continue;
    }
    if (u === "~" || u === "_" || u === "-") {
      l ? l-- : v(u === "~" ? " " : u === "_" ? "‑" : "­");
      continue;
    }
    if (!u || !/[a-z]/i.test(u)) continue;
    let w = u;
    for (; s < t.length && /[a-z]/i.test(t[s]); ) w += t[s++];
    const $ = s;
    for (t[s] === "-" && s++; s < t.length && /[0-9]/.test(t[s]); ) s++;
    const M = t.slice($, s), b = M && M !== "-" ? Number(M) : void 0;
    if (t[s] === " " && s++, r.starred && (w !== "htmltag" && w !== "mhtmltag" && (r.skip = !0), r.starred = !1), Te.has(w) && (r.skip = !0), (w === "htmltag" || w === "mhtmltag") && (r.htmlTag = !0), w === "htmlrtf" && (r.htmlRtf = b !== 0), w === "fromhtml" && b === 1 && (p = !0), w === "ansicpg" && b !== void 0 && (r.decode = m(b) || r.decode), w === "uc" && b !== void 0 && (r.uc = Math.max(0, Math.min(16, b))), w === "u" && b !== void 0 && (v(String.fromCharCode(b & 65535)), l = r.uc), w === "bin") {
      if (b === void 0 || !Number.isSafeInteger(b) || b < 0 || s + b > t.length) throw new Error("Invalid Outlook RTF binary block.");
      s += b;
    }
    const I = { par: `
`, line: `
`, tab: "	", cell: "	", row: `
`, emdash: "—", endash: "–", bullet: "•", lquote: "‘", rquote: "’", ldblquote: "“", rdblquote: "”" }[w];
    I && (l ? l-- : v(I));
  }
  if (g(), a.length || !z) throw new Error("Truncated Outlook RTF document.");
  return { text: i.join("").trim(), html: p ? n.join("").trim() : void 0 };
}
var Z = () => import("./msgLegacy-LH3I0X5Y.js"), ze = 32 * 1024 * 1024, oe = 32 * 1024 * 1024, Me = 24, se = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", webp: "image/webp", avif: "image/avif", bmp: "image/bmp", tif: "image/tiff", tiff: "image/tiff", svg: "image/svg+xml", pdf: "application/pdf", txt: "text/plain", csv: "text/csv", html: "text/html", htm: "text/html", rtf: "application/rtf", msg: "application/vnd.ms-outlook", eml: "message/rfc822", zip: "application/zip", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation" }, Ee = /^image\/(?:png|jpeg|gif|webp|avif|bmp|x-ms-bmp)$/i, A = (t, e = ze) => {
  if (typeof t != "string") return "";
  if (t.length > e) throw new Error("Outlook MSG text exceeds the safety limit.");
  return t.replace(/\0+$/, "");
}, me = (t) => t.charCodeAt(0) < 32 || t.charCodeAt(0) === 127;
function $e(t, e) {
  const m = A(t, 32768).split(/[\\/]/).pop(), r = Array.from(m).filter((a) => !me(a)).join("").replace(/[\u202a-\u202e\u2066-\u2069]/g, "").replace(/[<>:"|?*]/g, "_").replace(/[. ]+$/, "").trim();
  return !r || r === "." || r === ".." ? e : r;
}
var Ce = (t) => ({ name: A(t.name, 32768), address: A(t.smtpAddress || t.email, 32768) }), P = (t) => t.map((e) => e.name && e.address ? `${e.name} <${e.address}>` : e.address || e.name || "").join(", "), ae = (t) => {
  const e = t instanceof ArrayBuffer ? new Uint8Array(t) : t;
  if (!(e instanceof Uint8Array) || e.length > W) throw new Error("Invalid or oversized MSG attachment.");
  return new Uint8Array(e).buffer;
};
function Se(t) {
  var e, m;
  const r = /* @__PURE__ */ new Set(), a = [{ item: t, depth: 0 }];
  let i = 0;
  for (; a.length; ) {
    const { item: n, depth: d } = a.pop();
    if (d > Me || r.has(n) || ++i > 32768) throw new Error("Outlook MSG nesting limit exceeded.");
    if (r.add(n), (((e = n.attachments) === null || e === void 0 ? void 0 : e.length) || 0) > ce || (((m = n.recipients) === null || m === void 0 ? void 0 : m.length) || 0) > le) throw new Error("Outlook MSG recipient/attachment limit exceeded.");
    for (const l of n.attachments || [])
      l.innerMsgContentFields && a.push({ item: l.innerMsgContentFields, depth: d + 1 });
  }
}
async function ke(t, e, m, r, a, i) {
  var n, d;
  if (i?.throwIfAborted(), e.error || e.dataType !== "msg") throw new Error(A(e.error) || "The file does not contain a readable Outlook message.");
  Se(e);
  const l = [], p = { name: A(e.senderName, 32768), address: A(e.senderSmtpAddress || e.senderEmail, 32768) }, v = { name: A(e.sentRepresentingName, 32768), address: A(e.sentRepresentingSmtpAddress || e.sentRepresentingEmail, 32768) }, g = !!(v.name || v.address), x = [g ? v : p].filter((f) => f.name || f.address), z = g && (p.address || p.name) && (p.address !== v.address || p.name !== v.name) ? [p] : [], s = [], h = [], u = [];
  for (const f of e.recipients || []) {
    const E = Ce(f);
    if (!E.name && !E.address) continue;
    const S = String((n = f.recipType) !== null && n !== void 0 ? n : "to").toLowerCase();
    (S === "cc" || S === "2" ? h : S === "bcc" || S === "3" ? u : s).push(E);
  }
  !s.length && e.displayTo && s.push({ name: A(e.displayTo, 32768) }), !h.length && e.displayCc && h.push({ name: A(e.displayCc, 32768) }), !u.length && e.displayBcc && u.push({ name: A(e.displayBcc, 32768) });
  let w = A(e.bodyHtml);
  !w && e.html && (w = await ye(e.html, e.internetCodepage, e.messageCodepage, Z)), i?.throwIfAborted();
  let $ = A(e.body), M;
  if (!((d = e.compressedRtf) === null || d === void 0) && d.length)
    try {
      const f = Ue(e.compressedRtf), E = await Ae(f, e.messageCodepage, Z);
      $ || ($ = E.text), w || (w = E.html || ""), M = ae(f);
    } catch (f) {
      if (!w && !$) throw f;
      l.push("email.msg.rtfUnavailable");
    }
  i?.throwIfAborted();
  let b = 0;
  const I = (e.attachments || []).map((f, E) => {
    const S = `attachment-${E + 1}`;
    let L = $e(f.fileName || f.fileNameShort || f.name, S);
    const _ = A(f.extension, 128).replace(/^\./, "");
    f.innerMsgContent && !/\.msg$/i.test(L) ? L += ".msg" : !L.includes(".") && /^[a-z0-9]{1,16}$/i.test(_) && (L += `.${_}`);
    const j = A(f.attachMimeTag, 256).split(";")[0].trim().toLowerCase(), F = f.innerMsgContent ? se.msg : /^[a-z0-9!#$&^_.+-]+\/[a-z0-9!#$&^_.+-]+$/i.test(j) ? j : se[L.split(".").pop().toLowerCase()] || "application/octet-stream", O = Number.isSafeInteger(f.contentLength) && f.contentLength >= 0 ? f.contentLength : -1;
    if (O > W) throw new Error("Outlook MSG attachment exceeds the size limit.");
    const G = A(f.pidContentId, 32768), q = A(f.contentLocation, 32768), H = { id: `msg-${E}`, name: L, size: O, mimeType: F, contentId: G, contentLocation: q, inline: !!f.attachmentHidden || !!G, async load() {
      i?.throwIfAborted();
      const o = t.getAttachment(f);
      if (!o || !(o.content instanceof Uint8Array)) throw new Error(`Attachment data is not embedded: ${L}`);
      const c = ae(o.content);
      return H.size = c.byteLength, i?.throwIfAborted(), c;
    } };
    return H;
  });
  for (const f of I)
    if (!(!(f.contentId || f.contentLocation || f.inline || w.includes(f.name)) || !Ee.test(f.mimeType || ""))) {
      i?.throwIfAborted();
      try {
        if (b + Math.max(0, f.size) > oe) throw new Error("Inline image size limit exceeded.");
        const S = await f.load();
        if (b += S.byteLength, b > oe) throw new Error("Inline image size limit exceeded.");
        i?.throwIfAborted();
        const _ = [te(f.contentId || ""), f.contentLocation].filter((F) => !!F);
        I.filter((F) => F.name === f.name).length === 1 && _.push(f.name);
        const j = _.map(te).filter((F) => !a.has(F));
        if (j.length) {
          const F = he(S, f.mimeType, r);
          j.forEach((O) => a.set(O, F));
        }
      } catch (S) {
        if (i?.aborted) throw S;
        l.includes("email.msg.inlineUnavailable") || l.push("email.msg.inlineUnavailable");
      }
    }
  const B = A(e.subject, 32768) || m, V = A(e.clientSubmitTime || e.messageDeliveryTime || e.creationTime, 4096), D = A(e.headers, 2 * 1024 * 1024), C = (f, E) => E ? `${f}: ${E.replace(/[\r\n\0]/g, " ")}` : "", X = D || ["X-File-Viewer-Source: Outlook MAPI properties (not transport headers)", C("Subject", B), C("From", P(x)), C("Sender", P(z)), C("To", P(s)), C("Cc", P(h)), C("Bcc", P(u)), C("Date", V), C("Message-ID", A(e.messageId, 32768)), C("Message-Class", A(e.messageClass, 32768))].filter(Boolean).join(`\r
`);
  return !w && !$ && !M && l.push("email.msg.noBody"), /\.smime(?:\.|$)|rpmsg|protected/i.test(A(e.messageClass, 32768)) && l.push("email.msg.protected"), { kind: "msg", subject: B, from: x, sender: z, to: s, cc: h, bcc: u, date: V, text: $, html: w, rtf: M, headers: X, attachments: I, warnings: l };
}
function Ie(t, e, m, r) {
  const a = { 66: "sentRepresentingName", 101: "sentRepresentingEmail", 3588: "displayTo", 3587: "displayCc", 3586: "displayBcc", 14099: "contentLocation" }[e >>> 16], i = e & 65535;
  if (!a || !m || i !== 31 && i !== 30) return;
  if (("read" in m ? m.size : m.length) > 65536) throw new Error("Outlook MSG metadata exceeds the safety limit.");
  const n = "read" in m ? m.read() : m, d = (i === 30 && r ? r(n) : new TextDecoder(i === 31 ? "utf-16le" : "windows-1252").decode(n)).replace(/\0+$/, "");
  for (const l of d) if (me(l) && !`	
\r`.includes(l)) return;
  t[a] = d;
}
async function Re(t, e, m, r, a) {
  a?.throwIfAborted();
  const { message: i, info: { messageCodepage: n } } = ve(t), d = await import("./msgReader-phCjK0Iv.js"), l = de(n), p = n ? await d.resolveEncoding(l, `cp${n}`, Z) : void 0;
  a?.throwIfAborted();
  const v = p ? (s) => d.decode(s, p) : void 0, g = new d.default(i, W, p, (s, h, u) => Ie(s, h, u, v)), x = m.length, z = new Map(r);
  try {
    return await ke(g, g.getFileData(), e, m, r, a);
  } catch (s) {
    throw m.splice(x).forEach((h) => URL.revokeObjectURL(h)), r.clear(), z.forEach((h, u) => r.set(u, h)), s;
  }
}
export {
  Ie as captureMsgProperty,
  ke as normalizeMsg,
  Re as parseMsg,
  $e as safeMsgAttachmentName
};
