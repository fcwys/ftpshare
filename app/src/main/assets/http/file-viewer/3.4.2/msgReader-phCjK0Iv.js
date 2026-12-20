var U, x;
function H(t) {
  return x?.label !== t && (x = { label: t, decoder: new TextDecoder(t) }), x.decoder;
}
async function q(t, i, l) {
  if (t && t !== "iso-8859-1") try {
    return H(t), t;
  } catch (r) {
    if (!(r instanceof RangeError)) throw r;
  }
  return U != null || (U = await l()), U.supports(i) ? i : t || i;
}
function V(t, i) {
  if (!i) {
    let l = "";
    for (let r = 0; r < t.length; r += 4096) l += String.fromCharCode(...t.subarray(r, r + 4096));
    return l;
  }
  if (U && i.startsWith("cp")) return U.decodeSingleByte(t, i);
  try {
    return H(i).decode(t);
  } catch (l) {
    if (!U || !(l instanceof RangeError)) throw l;
    return U.decodeSingleByte(t, i);
  }
}
var z = (t, i) => Math.ceil(t / i);
function F(t, i) {
  if (t.name.length !== i.name.length) return t.name.length - i.name.length;
  let l = t.name.toUpperCase(), r = i.name.toUpperCase();
  return l < r ? -1 : l > r ? 1 : 0;
}
function $(t, i, l) {
  let r = t.children.slice(), s = i.children.find((e) => e.name === "__nameid_version1.0");
  s && !r.some((e) => e.name === s.name) && r.push(s);
  let g = r.findIndex((e) => e.name === "__properties_version1.0"), n = r[g];
  if (!n || !("read" in n) || n.size < 24 || (n.size - 24) % 16 || n.size + 8 > 2 * 1024 * 1024) throw new Error("Invalid embedded MSG properties.");
  r[g] = { name: n.name, size: n.size + 8, read() {
    let e = n.read(), a = new Uint8Array(e.length + 8);
    return a.set(e.subarray(0, 24)), a.set(e.subarray(24), 32), a;
  } };
  let h = [], c = 0, A = 0;
  function D(e, a) {
    let m = { entry: e, left: 4294967295, right: 4294967295, child: 4294967295, red: a }, M = h.push(m) - 1;
    return "read" in e && (e.size < 4096 ? c += z(e.size, 64) : A += z(e.size, 512)), M;
  }
  D({ ...t, name: "Root Entry", children: r }, !1);
  for (let e of h) {
    let a = function(u, _, d) {
      if (u >= _) return 4294967295;
      let C = u + _ >>> 1, w = D(m[C], d > 0 && d === M);
      return h[w].left = a(u, C, d + 1), h[w].right = a(C + 1, _, d + 1), w;
    };
    if (!("children" in e.entry)) continue;
    let m = e.entry.children.slice().sort(F);
    if (m.some((u, _) => _ > 0 && F(m[_ - 1], u) === 0)) throw new Error("Duplicate embedded MSG entry.");
    let M = Math.floor(Math.log2(m.length));
    e.child = a(0, m.length, 0);
  }
  let v = z(h.length, 4), S = z(c, 128), G = v + S, p = G + z(c, 8) + A, y = 0, E = 0;
  for (; y < z(p + y + E, 128); ) y = z(p + y + E, 128), E = z(Math.max(0, y - 109), 127);
  let N = (1 + p + y + E) * 512;
  if (N > l) throw new Error("Embedded MSG exceeds the size limit.");
  let f = new Uint8Array(N), R = new DataView(f.buffer), o = (e, a) => R.setUint32(e, a, !0), b = (e) => (e + 1) * 512;
  f.set([208, 207, 17, 224, 161, 177, 26, 225]), f.set([62, 0, 3, 0, 254, 255, 9, 0, 6, 0], 24), o(44, y), o(56, 4096), o(60, S ? v : 4294967294), o(64, S), o(68, E ? p + y : 4294967294), o(72, E), f.fill(255, 76, 512), f.fill(255, b(v), b(G)), f.fill(255, b(p));
  for (let e = 0; e < y; e++) {
    let a = e - 109;
    o(a < 0 ? 76 + e * 4 : b(p + y + Math.floor(a / 127)) + a % 127 * 4, p + e), o(b(p) + (p + e) * 4, 4294967293);
  }
  for (let e = 0; e < E; e++) {
    let a = p + y + e;
    o(b(a) + 508, e + 1 < E ? a + 1 : 4294967294), o(b(p) + a * 4, 4294967292);
  }
  let W = 0, B = 0;
  function T(e, a = !1) {
    if (!e) return 4294967294;
    let m = a ? B : W, M = b(a ? v : p);
    for (let u = m; u < m + e; u++) o(M + u * 4, u + 1 === m + e ? 4294967294 : u + 1);
    return a ? B += e : W += e, m;
  }
  return T(v), T(S), h.forEach(({ entry: e, left: a, right: m, child: M, red: u }, _) => {
    let d = 512 + 128 * _, C = e.name;
    for (let w = 0; w < C.length; w++) R.setUint16(d + w * 2, C.charCodeAt(w), !0);
    if (f[d + 64] = (C.length + 1) * 2, f[d + 66] = _ ? "read" in e ? 2 : 1 : 5, f[d + 67] = u ? 0 : 1, o(d + 68, a), o(d + 72, m), o(d + 76, M), "read" in e) {
      let w = e.size < 4096, I = T(z(e.size, w ? 64 : 512), w);
      o(d + 116, I), o(d + 120, e.size), e.size && f.set(e.read(), w ? b(G) + I * 64 : b(I));
    } else _ ? f.set(e.metadata, d + 80) : (f.set([11, 13, 2, 0, 0, 0, 0, 0, 192, 0, 0, 0, 0, 0, 0, 70], d + 80), o(d + 116, T(z(c, 8))), o(d + 120, c * 64));
  }), f;
}
var j = { 26: "messageClass", 55: "subject", 125: "headers", 3098: "senderName", 3103: "senderEmail", 23809: "senderSmtpAddress", 23810: "sentRepresentingSmtpAddress", 4096: "body", 4115: "bodyHtml", 4149: "messageId", 12289: "name", 12291: "email", 14846: "smtpAddress", 14083: "extension", 14084: "fileNameShort", 14087: "fileName", 14094: "attachMimeTag", 14098: "pidContentId" }, k = { 57: "clientSubmitTime", 3590: "messageDeliveryTime", 12295: "creationTime" };
function L(t, i, l) {
  if (i.size < l || (i.size - l) % 16 || i.size > 2 * 1024 * 1024) throw new Error("Invalid MSG property stream.");
  let r = new DataView(i.read().buffer);
  for (let s = l; s < i.size; s += 16) {
    let g = r.getUint32(s, !0);
    if (!g) break;
    let n = r.getUint32(s + 8, !0);
    g === 202702851 && (t.recipType = n), g === 1073545219 && (t.messageCodepage = n), g === 1071513603 && (t.internetCodepage = n), g === 2147352587 && (t.attachmentHidden = !!(n & 65535));
    let h = k[g >>> 16];
    if (h && (g & 65535) === 64) {
      let c = n + r.getUint32(s + 12, !0) * 4294967296;
      t[h] = new Date((c - 116444736e9) / 1e4).toUTCString();
    }
  }
}
var P = class {
  constructor(t, i, l, r) {
    this.root = t, this.limit = i, this.ansiEncoding = l, this.supplemental = r, this.attachments = /* @__PURE__ */ new Map();
  }
  attach(t, i) {
    if (this.attachments.has(t)) throw new Error("Ambiguous MSG attachment data.");
    this.attachments.set(t, i);
  }
  getAttachment(t) {
    let i = this.attachments.get(t);
    if (!i) throw new Error("MSG attachment data is not embedded.");
    return { fileName: t.fileName || "", content: i() };
  }
  getFileData() {
    return this.fields(this.root, "msg");
  }
  fields(t, i) {
    var l, r;
    let s = { dataType: i }, g = t.children.slice().sort((n, h) => n.name < h.name ? -1 : n.name > h.name ? 1 : 0);
    for (let n of g) {
      if ("children" in n) {
        i === "msg" && n.name.startsWith("__recip_version1.0") && ((l = s.recipients) != null ? l : s.recipients = []).push(this.fields(n, "recipient")), i === "msg" && n.name.startsWith("__attach_version1.0") && ((r = s.attachments) != null ? r : s.attachments = []).push(this.fields(n, "attachment")), i === "attachment" && /^__substg1\.0_3701000d$/i.test(n.name) && (s.innerMsgContent = !0, this.attach(s, () => $(n, this.root, this.limit)));
        continue;
      }
      if (n.name === "__properties_version1.0") {
        L(s, n, i === "msg" ? 32 : 8);
        continue;
      }
      let h = /^__substg1\.0_([0-9a-f]{8})$/i.exec(n.name);
      if (!h) continue;
      let c = parseInt(h[1], 16), A = c & 65535;
      if (A === 31 || A === 30) {
        let D = j[c >>> 16];
        if (!D) this.supplemental(s, c, n);
        else {
          let v = A === 31 ? "utf-16le" : this.ansiEncoding;
          s[D] = V(n.read(), v).split("\0", 1)[0];
        }
      } else c === 269680898 ? s.html = n.read() : c === 269025538 ? s.compressedRtf = n.read() : i === "attachment" && c === 922812674 && (s.contentLength = n.size, this.attach(s, n.read));
    }
    return s;
  }
};
export {
  V as decode,
  P as default,
  q as resolveEncoding
};
