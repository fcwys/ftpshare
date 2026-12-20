const v = new TextEncoder(), T = (t) => t === 32 || t === 9, Z = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", R = new Uint8Array(256);
for (let t = 0; t < Z.length; t++)
  R[Z.charCodeAt(t)] = t;
function be(t) {
  let e = t.length;
  for (; e > 0 && t.charAt(e - 1) === "="; )
    e--;
  e % 4 === 1 && e--;
  const u = e % 4, r = Math.floor(e / 4) * 3 + (u ? u - 1 : 0), s = new ArrayBuffer(r), i = new Uint8Array(s);
  let n = 0;
  for (let o = 0; o < e; o += 4) {
    let a = R[t.charCodeAt(o)], c = R[t.charCodeAt(o + 1)], l = R[t.charCodeAt(o + 2)], h = R[t.charCodeAt(o + 3)];
    i[n++] = a << 2 | c >> 4, n < r && (i[n++] = (c & 15) << 4 | l >> 2), n < r && (i[n++] = (l & 3) << 6 | h & 63);
  }
  return s;
}
const _e = /* @__PURE__ */ new Map([
  // Hebrew. The logical and explicit ordering variants share the iso-8859-8 index.
  ["iso88598i", "iso-8859-8"],
  ["iso88598e", "iso-8859-8"],
  // Japanese. WHATWG shift_jis is the Windows-31J index, so cp932 text decodes
  // identically, including the NEC and IBM extension rows.
  ["shiftjis", "shift_jis"],
  ["windows31j", "shift_jis"],
  ["mskanji", "shift_jis"],
  ["eucjp", "euc-jp"],
  // ISO-2022-JP, including the -1 / -2 supersets. Escape sequences outside plain
  // ISO-2022-JP (JIS X 0212, the non-Japanese G2 sets, and the SO/SI katakana shifts
  // cp50222 uses) decode to replacement characters, but the Japanese text around them
  // still comes out right.
  ["iso2022jp", "iso-2022-jp"],
  ["iso2022jp1", "iso-2022-jp"],
  ["iso2022jp2", "iso-2022-jp"],
  ["junet", "iso-2022-jp"],
  // Korean. The WHATWG euc-kr index is the extended cp949 / UHC index.
  ["euckr", "euc-kr"],
  ["uhc", "euc-kr"],
  // Thai.
  ["tis620", "windows-874"]
]), Me = /* @__PURE__ */ new Map([
  ["932", "shift_jis"],
  ["936", "gbk"],
  ["949", "euc-kr"],
  ["950", "big5"],
  ["874", "windows-874"],
  // Microsoft's EUC-JP and ISO-2022-JP variants. euc-jp and iso-2022-jp cover
  // everything they can express.
  ["51932", "euc-jp"],
  ["50220", "iso-2022-jp"],
  ["50221", "iso-2022-jp"],
  ["50222", "iso-2022-jp"]
]), je = /^(?:cp|windows|ms|ibm)(\d+)$/;
function He(t) {
  return t.replace(/^(?:x-ms-|x-|cs)/, "").replace(/[\s._-]+/g, "");
}
const J = new Set([
  // UTF-8
  "unicode-1-1-utf-8 unicode11utf8 unicode20utf8 utf-8 utf8 x-unicode20utf8",
  // IBM866
  "866 cp866 csibm866 ibm866",
  // ISO-8859-2
  "csisolatin2 iso-8859-2 iso-ir-101 iso8859-2 iso88592 iso_8859-2 iso_8859-2:1987 l2 latin2",
  // ISO-8859-3
  "csisolatin3 iso-8859-3 iso-ir-109 iso8859-3 iso88593 iso_8859-3 iso_8859-3:1988 l3 latin3",
  // ISO-8859-4
  "csisolatin4 iso-8859-4 iso-ir-110 iso8859-4 iso88594 iso_8859-4 iso_8859-4:1988 l4 latin4",
  // ISO-8859-5
  "csisolatincyrillic cyrillic iso-8859-5 iso-ir-144 iso8859-5 iso88595 iso_8859-5 iso_8859-5:1988",
  // ISO-8859-6
  "arabic asmo-708 csiso88596e csiso88596i csisolatinarabic ecma-114 iso-8859-6 iso-8859-6-e",
  "iso-8859-6-i iso-ir-127 iso8859-6 iso88596 iso_8859-6 iso_8859-6:1987",
  // ISO-8859-7
  "csisolatingreek ecma-118 elot_928 greek greek8 iso-8859-7 iso-ir-126 iso8859-7 iso88597 iso_8859-7",
  "iso_8859-7:1987 sun_eu_greek",
  // ISO-8859-8
  "csiso88598e csisolatinhebrew hebrew iso-8859-8 iso-8859-8-e iso-ir-138 iso8859-8 iso88598 iso_8859-8",
  "iso_8859-8:1988 visual",
  // ISO-8859-8-I
  "csiso88598i iso-8859-8-i logical",
  // ISO-8859-10
  "csisolatin6 iso-8859-10 iso-ir-157 iso8859-10 iso885910 l6 latin6",
  // ISO-8859-13
  "iso-8859-13 iso8859-13 iso885913",
  // ISO-8859-14
  "iso-8859-14 iso8859-14 iso885914",
  // ISO-8859-15
  "csisolatin9 iso-8859-15 iso8859-15 iso885915 iso_8859-15 l9",
  // ISO-8859-16
  "iso-8859-16",
  // KOI8-R
  "cskoi8r koi koi8 koi8-r koi8_r",
  // KOI8-U
  "koi8-ru koi8-u",
  // macintosh
  "csmacintosh mac macintosh x-mac-roman",
  // windows-874
  "dos-874 iso-8859-11 iso8859-11 iso885911 tis-620 windows-874",
  // windows-1250
  "cp1250 windows-1250 x-cp1250",
  // windows-1251
  "cp1251 windows-1251 x-cp1251",
  // windows-1252
  "ansi_x3.4-1968 ascii cp1252 cp819 csisolatin1 ibm819 iso-8859-1 iso-ir-100 iso8859-1 iso88591",
  "iso_8859-1 iso_8859-1:1987 l1 latin1 us-ascii windows-1252 x-cp1252",
  // windows-1253
  "cp1253 windows-1253 x-cp1253",
  // windows-1254
  "cp1254 csisolatin5 iso-8859-9 iso-ir-148 iso8859-9 iso88599 iso_8859-9 iso_8859-9:1989 l5 latin5",
  "windows-1254 x-cp1254",
  // windows-1255
  "cp1255 windows-1255 x-cp1255",
  // windows-1256
  "cp1256 windows-1256 x-cp1256",
  // windows-1257
  "cp1257 windows-1257 x-cp1257",
  // windows-1258
  "cp1258 windows-1258 x-cp1258",
  // x-mac-cyrillic
  "x-mac-cyrillic x-mac-ukrainian",
  // GBK
  "chinese csgb2312 csiso58gb231280 gb2312 gb_2312 gb_2312-80 gbk iso-ir-58 x-gbk",
  // gb18030
  "gb18030",
  // Big5
  "big5 big5-hkscs cn-big5 csbig5 x-x-big5",
  // EUC-JP
  "cseucpkdfmtjapanese euc-jp x-euc-jp",
  // ISO-2022-JP
  "csiso2022jp iso-2022-jp",
  // Shift_JIS
  "csshiftjis ms932 ms_kanji shift-jis shift_jis sjis windows-31j x-sjis",
  // EUC-KR
  "cseuckr csksc56011987 euc-kr iso-ir-149 korean ks_c_5601-1987 ks_c_5601-1989 ksc5601 ksc_5601",
  "windows-949",
  // replacement
  "csiso2022kr hz-gb-2312 iso-2022-cn iso-2022-cn-ext iso-2022-kr replacement",
  // x-user-defined
  "x-user-defined"
].join(" ").split(" ")), Ve = /* @__PURE__ */ new Set([
  "csiso2022kr",
  "hz-gb-2312",
  "iso-2022-cn",
  "iso-2022-cn-ext",
  "iso-2022-kr",
  "replacement"
]), ze = {
  encoding: "replacement",
  decode: (t) => t && t.byteLength ? "�" : ""
}, Ge = /* @__PURE__ */ new Map([
  ["utf-16", "utf-16"],
  ["utf16", "utf-16"],
  ["utf_16", "utf-16"],
  ["utf-16le", "utf-16le"],
  ["utf-16be", "utf-16be"]
]);
function Be(t) {
  if (t = (t || "utf8").trim().toLowerCase(), J.has(t))
    return t;
  const e = Ge.get(t);
  if (e)
    return e;
  const u = He(t), r = u.match(je), s = r && Me.get(r[1]) || _e.get(u) || u;
  return J.has(s) ? s : null;
}
const ee = /* @__PURE__ */ new Map();
function _(t) {
  if (Ve.has(t))
    return ze;
  let e = ee.get(t);
  if (e === void 0) {
    e = null;
    try {
      e = new TextDecoder(t);
    } catch {
    }
    ee.set(t, e);
  }
  return e;
}
const W = new TextDecoder();
function we(t) {
  const e = Be(t);
  return e ? _(e) : null;
}
function ye(t) {
  return we(t) || _("windows-1252") || W;
}
const $e = /* @__PURE__ */ new Set(["utf-16le", "utf-16be"]), We = /* @__PURE__ */ new Set(["utf-16"]);
function Qe(t) {
  return t[0] === 254 && t[1] === 255 ? "utf-16be" : t[0] === 255 && t[1] === 254 ? "utf-16le" : null;
}
function Ke(t) {
  for (let e = 0; e < t.length; ) {
    const u = t[e];
    if (u < 128) {
      e++;
      continue;
    }
    let r;
    if (u >= 194 && u <= 223)
      r = 1;
    else if (u >= 224 && u <= 239)
      r = 2;
    else if (u >= 240 && u <= 244)
      r = 3;
    else
      return !1;
    if (e + r >= t.length)
      return !1;
    const s = t[e + 1], i = u === 224 ? 160 : u === 240 ? 144 : 128, n = u === 237 ? 159 : u === 244 ? 143 : 191;
    if (s < i || s > n)
      return !1;
    for (let o = 2; o <= r; o++)
      if ((t[e + o] & 192) !== 128)
        return !1;
    e += r + 1;
  }
  return !0;
}
function Q(t, e = W) {
  const u = t instanceof Uint8Array ? t : new Uint8Array(t);
  return Ke(u) ? e.decode(u) : ye("windows-1252").decode(u);
}
function K(t, e) {
  const u = t instanceof Uint8Array ? t : new Uint8Array(t), r = Be(e);
  let s = r ? _(r) : null;
  if (r && We.has(r)) {
    const i = Qe(u);
    s = i && _(i) || s;
  }
  return s ? s.decode(u) : Q(u);
}
const Xe = 1024, Ye = /charset\s*=\s*["']?\s*([^\s"';>]+)/;
function Ze(t) {
  const e = W.decode(t.subarray(0, Xe)).toLowerCase();
  let u = 0;
  for (; (u = e.indexOf("<meta", u)) >= 0; ) {
    let r = e.indexOf(">", u);
    r < 0 && (r = e.length);
    const s = Ye.exec(e.slice(u, r));
    if (s)
      return s[1];
    u = r;
  }
  return null;
}
function Je(t, e, u) {
  const r = new Uint8Array(t);
  if (e)
    return K(r, e);
  const s = u ? Ze(r) : null, i = s ? we(s) : null;
  return !i || $e.has(i.encoding) ? Q(r) : (i.encoding === "x-user-defined" ? ye("windows-1252") : i).decode(r);
}
async function X(t) {
  if ("arrayBuffer" in t)
    return await t.arrayBuffer();
  const e = new FileReader();
  return new Promise((u, r) => {
    e.onload = () => {
      u(e.result);
    }, e.onerror = () => {
      r(e.error);
    }, e.readAsArrayBuffer(t);
  });
}
function k(t) {
  return t >= 48 && t <= 57 ? t - 48 : t >= 97 && t <= 102 ? t - 97 + 10 : t >= 65 && t <= 70 ? t - 65 + 10 : -1;
}
function Y(t) {
  return t.replace(/[\r\n]+/g, " ");
}
function M(t, e, u) {
  let r = t.indexOf("*");
  r >= 0 && (t = t.slice(0, r)), e = e.toUpperCase();
  let s;
  if (e === "Q") {
    u = u.replace(/=\s+([0-9a-fA-F])/g, "=$1").replace(/[_\s]/g, " ");
    let i = v.encode(u), n = [];
    for (let a = 0, c = i.length; a < c; a++) {
      let l = i[a];
      if (a <= c - 2 && l === 61) {
        let h = k(i[a + 1]), d = k(i[a + 2]);
        if (h >= 0 && d >= 0) {
          n.push(h << 4 | d), a += 2;
          continue;
        }
      }
      n.push(l);
    }
    s = new ArrayBuffer(n.length);
    let o = new DataView(s);
    for (let a = 0, c = n.length; a < c; a++)
      o.setUint8(a, n[a]);
  } else e === "B" ? s = be(u.replace(/[^a-zA-Z0-9\+\/=]+/g, "")) : s = v.encode(u);
  return Y(K(s, t));
}
const Fe = "=\\?([^?\\s]+)\\?([QqBb])\\?([^?]*)\\?=", te = new RegExp(Fe, "g"), et = /^[ \t\r\n]+$/, tt = new RegExp(`^(?:${Fe}\\s*)+$`);
function ut(t) {
  return tt.test(t);
}
function rt(t) {
  const e = [];
  te.lastIndex = 0;
  let u = 0, r;
  for (; r = te.exec(t); )
    r.index > u && e.push({ text: t.substring(u, r.index) }), e.push({ charset: r[1], encoding: r[2], encodedText: r[3] }), u = r.index + r[0].length;
  return u < t.length && e.push({ text: t.substring(u) }), e;
}
function st(t, e) {
  const u = t.encoding.toUpperCase();
  return t.charset !== e.charset || u !== e.encoding.toUpperCase() ? !1 : u === "B" ? t.encodedText.length % 4 === 0 && !t.padded : !0;
}
function ue(t, e) {
  let u = "", r = null;
  for (let s = 0; s < t.length; s++) {
    const i = t[s];
    if (i.text !== void 0) {
      const n = t[s + 1];
      if (r && n && n.text === void 0 && et.test(i.text))
        continue;
      r && (u += M(r.charset, r.encoding, r.encodedText), r = null), u += i.text;
      continue;
    }
    if (r && e && st(r, i)) {
      r.encodedText += i.encodedText, r.padded = i.encodedText.endsWith("=");
      continue;
    }
    r && (u += M(r.charset, r.encoding, r.encodedText)), r = {
      charset: i.charset,
      encoding: i.encoding,
      encodedText: i.encodedText,
      padded: i.encodedText.endsWith("=")
    };
  }
  return r && (u += M(r.charset, r.encoding, r.encodedText)), u;
}
function F(t) {
  const e = rt((t || "").toString()), u = ue(e, !0);
  return u.indexOf("�") < 0 ? u : ue(e, !1);
}
function re(t, e) {
  e = e || "utf-8";
  let u = [];
  for (let i = 0; i < t.length; i++) {
    let n = t.charAt(i);
    const o = n === "%" ? k(t.charCodeAt(i + 1)) : -1, a = o >= 0 ? k(t.charCodeAt(i + 2)) : -1;
    if (a >= 0)
      u.push(o << 4 | a), i += 2;
    else if (n.charCodeAt(0) > 126) {
      const c = v.encode(n);
      for (let l = 0; l < c.length; l++)
        u.push(c[l]);
    } else
      u.push(n.charCodeAt(0));
  }
  const r = new ArrayBuffer(u.length), s = new DataView(r);
  for (let i = 0, n = u.length; i < n; i++)
    s.setUint8(i, u[i]);
  return K(r, e);
}
function nt(t) {
  let e = /* @__PURE__ */ new Map();
  Object.keys(t.params).forEach((u) => {
    let r = u.match(/\*((\d+)\*?)?$/);
    if (!r)
      return;
    let s = u.slice(0, r.index).toLowerCase(), i = Number(r[2]) || 0, n = e.get(s);
    n || (n = {
      charset: null,
      values: []
    }, e.set(s, n));
    let o = t.params[u], a = r[0].charAt(r[0].length - 1) === "*";
    i === 0 && a && (r = o.match(/^([^']*)'[^']*'(.*)$/)) && (n.charset = r[1] || "utf-8", o = r[2]), n.values.push({ nr: i, value: o, encoded: a }), delete t.params[u];
  }), e.forEach((u, r) => {
    if (Object.prototype.hasOwnProperty.call(t.params, r))
      return;
    let s = "", i = "";
    for (let n of u.values.sort((o, a) => o.nr - a.nr)) {
      if (n.encoded) {
        i += n.value;
        continue;
      }
      i && (s += re(i, u.charset), i = ""), s += n.value;
    }
    i && (s += re(i, u.charset)), t.params[r] = s;
  });
}
class it {
  constructor() {
    this.chunks = [], this.runBuffer = null, this.runStart = 0, this.runEnd = 0, this.pendingLineBreak = null;
  }
  // Whether the bytes sit in the run's buffer right at the end of the run
  continuesRun(e) {
    return e.buffer === this.runBuffer && e.byteOffset === this.runEnd;
  }
  flushRun() {
    this.runBuffer && this.runEnd > this.runStart && this.chunks.push(new Uint8Array(this.runBuffer, this.runStart, this.runEnd - this.runStart)), this.runBuffer = null;
  }
  update(e, u) {
    const r = this.pendingLineBreak;
    r && this.continuesRun(r) && e.buffer === this.runBuffer && e.byteOffset === this.runEnd + r.byteLength ? this.runEnd = e.byteOffset + e.byteLength : (this.flushRun(), r && this.chunks.push(r), this.runBuffer = e.buffer, this.runStart = e.byteOffset, this.runEnd = e.byteOffset + e.byteLength), this.pendingLineBreak = u;
  }
  // A part ended by the end of the message has no boundary to own its final line
  // break, so there it stays content
  finalize(e = !1) {
    const u = this.pendingLineBreak;
    return !e && u && (this.continuesRun(u) ? this.runEnd += u.byteLength : (this.flushRun(), this.chunks.push(u))), this.flushRun(), X(new Blob(this.chunks, { type: "application/octet-stream" }));
  }
}
class ve {
  constructor(e = 100 * 1024) {
    this.maxChunkSize = e, this.buffer = null, this.bufferPos = 0, this.chunks = [];
  }
  writeByte(e) {
    (!this.buffer || this.bufferPos >= this.buffer.length) && (this.flush(), this.buffer ??= new Uint8Array(this.maxChunkSize)), this.buffer[this.bufferPos++] = e;
  }
  // Copied in runs rather than a byte at a time
  writeBytes(e, u = 0, r = e.length) {
    for (; u < r; ) {
      (!this.buffer || this.bufferPos >= this.buffer.length) && (this.flush(), this.buffer ??= new Uint8Array(this.maxChunkSize));
      const s = Math.min(r - u, this.buffer.length - this.bufferPos);
      this.buffer.set(e.subarray(u, u + s), this.bufferPos), this.bufferPos += s, u += s;
    }
  }
  /**
   * Keeps a buffer the caller hands over and will not touch again. A large one is kept as
   * a chunk of its own instead of being copied, a small one is copied like any other write.
   */
  append(e) {
    e.length >= this.maxChunkSize / 2 ? (this.flush(), this.chunks.push(e)) : this.writeBytes(e);
  }
  flush() {
    this.buffer && this.bufferPos && (this.chunks.push(this.buffer.slice(0, this.bufferPos)), this.bufferPos = 0);
  }
  finalize() {
    return this.flush(), X(new Blob(this.chunks, { type: "application/octet-stream" }));
  }
}
class ot {
  constructor(e) {
    e = e || {}, this.decoder = e.decoder || new TextDecoder(), this.maxChunkSize = 100 * 1024, this.output = new ve(), this.remainder = "";
  }
  pushChunk(e) {
    e.length && this.output.append(new Uint8Array(be(e)));
  }
  flushRemainder() {
    this.pushChunk(this.remainder), this.remainder = "";
  }
  update(e) {
    let u = this.decoder.decode(e).replace(/[^a-zA-Z0-9+/=]+/g, ""), r = 0, s;
    for (; (s = u.indexOf("=", r)) >= 0; )
      this.remainder += u.substring(r, s), this.flushRemainder(), r = s + 1;
    if (this.remainder += u.substring(r), this.remainder.length >= this.maxChunkSize) {
      const i = Math.floor(this.remainder.length / 4) * 4;
      this.pushChunk(this.remainder.substring(0, i)), this.remainder = this.remainder.substring(i);
    }
  }
  finalize() {
    return this.flushRemainder(), this.output.finalize();
  }
}
const se = 61;
class at {
  constructor() {
    this.output = new ve(), this.pendingLineBreak = null;
  }
  writeLineBreak() {
    this.pendingLineBreak && this.output.writeBytes(this.pendingLineBreak);
  }
  // Quoted-printable source is 7 bit by definition, so it is decoded byte by byte and
  // the result is handed on as bytes. Running the body charset over the encoded source
  // instead corrupted every part whose charset was not ASCII compatible: the same
  // content that decoded correctly in base64 came out as mojibake in quoted-printable.
  //
  // As in PassThroughDecoder, a hard line break is only written once the next line
  // arrives, so the CRLF that belongs to a following boundary is not decoded as content,
  // and the break written is the one the line came with.
  update(e, u) {
    this.writeLineBreak();
    let r = e.length;
    for (; r > 0 && T(e[r - 1]); )
      r--;
    const s = r > 0 && e[r - 1] === se;
    s && r--;
    let i = 0;
    for (let n = 0; n < r; n++) {
      if (e[n] !== se || n + 2 >= r)
        continue;
      const o = k(e[n + 1]), a = k(e[n + 2]);
      o < 0 || a < 0 || (this.output.writeBytes(e, i, n), this.output.writeByte(o << 4 | a), n += 2, i = n + 1);
    }
    this.output.writeBytes(e, i, r), this.pendingLineBreak = s ? null : u;
  }
  // see PassThroughDecoder.finalize
  finalize(e = !1) {
    return e || this.writeLineBreak(), this.output.finalize();
  }
}
const lt = {
  EINVALIDOPTION: TypeError,
  EINVALIDINPUT: TypeError,
  EPARSERREUSED: Error,
  EMAXNESTINGDEPTH: Error,
  EMAXHEADERSIZE: Error,
  EMAXPARTCOUNT: Error,
  EMAXFORWARDEDADDRESSES: Error
};
function b(t, e) {
  const u = new lt[t](e);
  return u.code = t, u;
}
const ct = new TextDecoder("utf-8", { ignoreBOM: !0 }), ht = 4096, dt = 64, ft = (t) => {
  let e = 0, u = t.length;
  for (; e < u && T(t.charCodeAt(e)); )
    e++;
  for (; u > e && T(t.charCodeAt(u - 1)); )
    u--;
  return t.slice(e, u);
}, pt = /^(?:From |[!-9;-~]*[ \t]*:)/, Dt = /* @__PURE__ */ new Set([
  "content-type",
  "content-transfer-encoding",
  "content-disposition",
  "content-id",
  "content-description"
]);
class ne {
  constructor(e) {
    this.options = e, this.postalMime = e.postalMime;
    const u = this.postalMime.limits;
    if (this.postalMime.counters.partCount++, this.postalMime.counters.partCount > u.maxPartCount)
      throw b("EMAXPARTCOUNT", `Maximum MIME part count of ${u.maxPartCount} parts exceeded`);
    if (this.childNodes = [], this.finalizedChildCount = 0, e.parentNode) {
      if (this.parentNode = e.parentNode, this.depth = this.parentNode.depth + 1, this.depth > u.maxNestingDepth)
        throw b("EMAXNESTINGDEPTH", `Maximum MIME nesting depth of ${u.maxNestingDepth} levels exceeded`);
      e.parentNode.childNodes.push(this);
    } else
      this.depth = 0;
    this.state = "header", this.headerLines = [];
    const s = (e.parentMultipartType || null) === "digest" ? "message/rfc822" : "text/plain";
    this.contentType = {
      value: s,
      parsed: { value: s, params: {} },
      multipart: !1
    }, this.contentTransferEncoding = {
      value: "8bit",
      encoding: ""
    }, this.contentDisposition = {
      value: "",
      parsed: { value: "", params: {} }
    }, this.headers = [], this.rawHeaderLines = [], this.contentDecoder = null, this.content = null;
  }
  // `transferEncoding` is the lowercased token of the header, see processHeaders. It is
  // matched whole: `x-base64` or `7bit-base64` is no encoding Python or mailparser
  // decode, and decoding it here rendered as markup a body every other reader keeps as
  // inert base64
  setupContentDecoder(e) {
    e === "base64" ? this.contentDecoder = new ot() : e === "quoted-printable" ? this.contentDecoder = new at() : this.contentDecoder = new it();
  }
  // `boundaryEnded` tells that the part was ended by a multipart boundary, which owns
  // the line break after the last line of the part (RFC 2046 5.1.1)
  async finalize(e = !1) {
    this.state !== "finished" && (this.state === "header" && this.endHeaders(), this.postalMime.boundaries.remove(this), await this.finalizeChildNodes(e), this.content = this.contentDecoder ? await this.contentDecoder.finalize(e) : null, this.contentDecoder = null, this.state = "finished");
  }
  async finalizeChildNodes(e = !1) {
    for (; this.finalizedChildCount < this.childNodes.length; )
      await this.childNodes[this.finalizedChildCount++].finalize(e);
  }
  // Strip RFC 822 comments (parenthesized text) from structured header values.
  //
  // Inside an unquoted parameter value a parenthesis that continues the current token is
  // content, because `filename=Invoice(1).pdf` is a filename and not a token followed by
  // a comment, and deleting the parens silently renames the attachment.
  stripComments(e) {
    let u = "", r = 0, s = !1, i = !1, n = -1, o = !1, a = 0;
    const c = (p) => {
      u += e.slice(a, p), a = p + 1;
    };
    let l = !1, h = !1;
    const d = (p) => {
      l = !0, h = T(e.charCodeAt(p));
    }, f = () => !o || !l || h;
    for (let p = 0; p < e.length; p++) {
      const A = e.charAt(p);
      if (s)
        s = !1;
      else if (A === "\\")
        s = !0;
      else if (A === '"' && r === 0)
        i = !i;
      else if (!i) {
        if (A === "(" && f()) {
          r === 0 && (n = p), r++, c(p);
          continue;
        }
        if (A === ")" && r > 0) {
          r--, c(p);
          continue;
        }
        r === 0 && (A === "=" ? o = !0 : A === ";" && (o = !1));
      }
      r === 0 ? d(p) : c(p);
    }
    return r === 0 || e.indexOf(";", n) < 0 ? u + e.slice(a) : e;
  }
  parseStructuredHeader(e) {
    e = this.stripComments(e);
    let u = {
      value: "",
      params: {}
    }, r = !1, s = "", i = "value", n = "", o = !1, a = !1, c = !1, l;
    const h = () => {
      s.length && (s += n), n = "";
    };
    let d = -1;
    const f = (D) => {
      d >= 0 && (s += e.slice(d, D), d = -1);
    }, p = (D) => {
      d < 0 && (h(), d = D);
    }, A = () => {
      const D = s;
      return s = "", n = "", o = !1, D;
    }, g = (D, w) => {
      D && !Object.prototype.hasOwnProperty.call(u.params, D) && (u.params[D] = w);
    }, m = () => {
      const D = A();
      r === !1 ? u.value = D : g(r, D);
    }, C = () => {
      g(A().trim().toLowerCase(), "");
    };
    for (let D = 0, w = e.length; D < w; D++)
      switch (l = e.charAt(D), i) {
        case "key":
          if (l === "=") {
            f(D), r = A().trim().toLowerCase(), i = "value";
            break;
          }
          if (l === ";") {
            f(D), C();
            break;
          }
          d < 0 && (d = D);
          break;
        case "value":
          if (o && l !== ";") {
            c = !1;
            break;
          }
          if (c)
            p(D);
          else if (a && l === "\\") {
            f(D), c = !0;
            continue;
          } else a && l === a ? (f(D), a = !1, o = !0) : !a && l === '"' ? (f(D), a = l, h()) : !a && l === ";" ? (f(D), m(), i = "key") : !a && (l === " " || l === "	") ? (f(D), n += l) : p(D);
          c = !1;
          break;
      }
    return f(e.length), i === "value" ? m() : C(), u.value && (u.value = u.value.toLowerCase()), nt(u), u;
  }
  // Unfolds format=flowed text (RFC 3676 4.1). A line is read as its quote marks, one
  // space of stuffing and its content, in that order, and a line whose content ends in a
  // space is flowed: the next line of the same quote depth continues its paragraph. The
  // paragraph ends at a fixed line, at a change of quote depth and at the signature
  // separator, which is neither flowed nor fixed. Joining a quoted paragraph used to
  // leave the quote marks of the continuation lines inside the text, so a quoted reply
  // read `> one > two` instead of `> one two`.
  //
  // The quote marks and stuffing of the first line of a paragraph are kept as they were
  // written, so a fixed quoted line comes out exactly as it went in. An unquoted stuffed
  // line loses its stuffing, which is all the stuffing is for.
  decodeFlowedText(e, u) {
    const r = [];
    let s = [], i = !1, n = 0;
    for (let o = 0; o <= e.length; ) {
      let a = e.indexOf(`
`, o);
      a < 0 && (a = e.length);
      const c = e.slice(o, a);
      let l = 0;
      for (; c.charCodeAt(l) === 62; )
        l++;
      const h = c.charCodeAt(l) === 32 ? l + 1 : l, d = c.slice(h), f = d === "-- ";
      if (i && l === n && !f) {
        if (u) {
          const p = s[s.length - 1];
          s[s.length - 1] = p.slice(0, -1);
        }
        s.push(d);
      } else
        o && s.push(`
`), s.push(l ? c : d);
      if (i = !f && d.endsWith(" "), n = l, s.length >= ht) {
        const p = s.pop();
        r.push(s.join("")), s = [p];
      }
      o = a + 1;
    }
    return r.push(s.join("")), r.join("");
  }
  getTextContent() {
    if (!this.content)
      return "";
    let e = Je(this.content, this.contentType.parsed.params.charset, this.contentType.parsed.value === "text/html").replace(/\r\n/g, `
`);
    return this.contentType.parsed.value === "text/plain" && /^flowed$/i.test(this.contentType.parsed.params.format) && (e = this.decodeFlowedText(e, /^yes$/i.test(this.contentType.parsed.params.delsp))), e;
  }
  processHeaders() {
    let e = [];
    for (let n of this.headerLines)
      e.length && /^[ \t]/.test(n) ? e[e.length - 1].push(n) : e.push([n]);
    let u = /* @__PURE__ */ new Set();
    for (let n of e) {
      let o = n.join(`
`), a = o.indexOf(":"), c = a < 0 ? o : o.slice(0, a);
      this.rawHeaderLines.push({
        key: c.toLowerCase(),
        line: o
      });
      let l = n.join("");
      a = l.indexOf(":");
      let h = a < 0 ? l : l.slice(0, a), d = a < 0 ? "" : ft(Y(l.slice(a + 1)));
      this.headers.push({ key: h.toLowerCase(), originalKey: h, value: d });
      const f = h.toLowerCase();
      if (Dt.has(f) && !u.has(f))
        switch (u.add(f), f) {
          case "content-type":
            this.contentType.value = d;
            break;
          case "content-transfer-encoding":
            this.contentTransferEncoding.value = d;
            break;
          case "content-disposition":
            this.contentDisposition.value = d;
            break;
          case "content-id":
            this.contentId = d;
            break;
          case "content-description":
            this.contentDescription = d;
            break;
        }
    }
    this.contentType.parsed = this.parseStructuredHeader(this.contentType.value), this.contentType.multipart = /^multipart\//i.test(this.contentType.parsed.value) ? this.contentType.parsed.value.slice(this.contentType.parsed.value.indexOf("/") + 1) : !1;
    let r = this.contentType.multipart ? (this.contentType.parsed.params.boundary || "").trimEnd() : "";
    /[^\x00-\x7f]/.test(r) && (r = ""), this.contentType.multipart && !r && (this.contentType.parsed.value = "text/plain", this.contentType.multipart = !1), this.contentType.multipart && this.postalMime.boundaries.push(r, this), this.contentDisposition.parsed = this.parseStructuredHeader(this.contentDisposition.value);
    const s = this.contentDisposition.parsed.value, i = s.search(/[ \t]/);
    i >= 0 && (this.contentDisposition.parsed.value = s.slice(0, i)), this.contentTransferEncoding.encoding = (this.stripComments(this.contentTransferEncoding.value).toLowerCase().match(/^[ \t]*([\w-]+)/) || ["", ""])[1], this.setupContentDecoder(this.contentTransferEncoding.encoding), this.headerLines = [];
  }
  // Ends the header section and sets up the body
  endHeaders() {
    this.state = "body", this.processHeaders();
  }
  // Returns true when the line was not consumed: the headers ended with the line before
  // it, and the parser has to read it again, since the boundary this part declares was
  // not known yet when the line was checked for one
  feed(e, u) {
    switch (this.state) {
      case "header": {
        if (!e.length)
          return this.endHeaders(), !1;
        this.postalMime.counters.headerSize += Math.max(e.length, dt);
        const r = this.postalMime.limits.maxHeadersSize;
        if (this.postalMime.counters.headerSize > r)
          throw b("EMAXHEADERSIZE", `Maximum header size of ${r} bytes exceeded`);
        const s = Q(e, ct);
        if (!T(e[0]) && !pt.test(s))
          return this.endHeaders(), !0;
        this.headerLines.push(s);
        break;
      }
      case "body":
        this.contentDecoder && this.contentDecoder.update(e, u);
        break;
    }
    return !1;
  }
}
const At = new TextDecoder("utf-8", { ignoreBOM: !0 });
class gt {
  constructor() {
    this.byValue = /* @__PURE__ */ new Map(), this.byNode = /* @__PURE__ */ new Map(), this.lengths = /* @__PURE__ */ new Map(), this.nextOrder = 0;
  }
  get size() {
    return this.byNode.size;
  }
  /** Registers the boundary of a multipart node, which must be ASCII and not end in whitespace */
  push(e, u) {
    const r = { value: e, node: u, order: this.nextOrder++ }, s = this.byValue.get(e);
    s ? s.push(r) : this.byValue.set(e, [r]), this.byNode.set(u, r), this.lengths.set(e.length, (this.lengths.get(e.length) || 0) + 1);
  }
  /** Removes the boundary of a node, if it registered one */
  remove(e) {
    const u = this.byNode.get(e);
    if (!u)
      return;
    this.byNode.delete(e);
    const r = this.byValue.get(u.value);
    r.length === 1 ? this.byValue.delete(u.value) : r.splice(r.indexOf(u), 1);
    const s = this.lengths.get(u.value.length) - 1;
    s ? this.lengths.set(u.value.length, s) : this.lengths.delete(u.value.length);
  }
  /**
   * Finds the boundary a line delimits or terminates: `--` and the boundary, optionally
   * `--`, then optional whitespace (RFC 2046 5.1.1). When the line matches more than one
   * open boundary, the outermost wins: a boundary may not appear inside the parts it
   * delimits, and when a nested multipart declares the boundary of an ancestor anyway, or
   * one that the ancestor's terminator matches, the ancestor's delimiter is the one every
   * other parser reads the line as. Reading it as the nested one instead gave the nested
   * multipart parts, and an attachment after the ancestor's terminator, that Python and
   * Go leave in the epilogue.
   */
  match(e) {
    if (!this.byNode.size || e.length <= 2 || e[0] !== 45 || e[1] !== 45)
      return null;
    let u = e.length;
    for (; u > 2 && T(e[u - 1]); )
      u--;
    const r = this.find(e, u), s = u - 2 >= 2 && e[u - 1] === 45 && e[u - 2] === 45 ? this.find(e, u - 2) : null;
    return s && (!r || s.order < r.order) ? { node: s.node, isTerminator: !0 } : r ? { node: r.node, isTerminator: !1 } : null;
  }
  // the outermost open boundary equal to line[2..end]
  find(e, u) {
    if (!this.lengths.has(u - 2))
      return null;
    const r = this.byValue.get(At.decode(e.subarray(2, u)));
    return r ? r[0] : null;
  }
}
const ie = {
  "&AElig": "Æ",
  "&AElig;": "Æ",
  "&AMP": "&",
  "&AMP;": "&",
  "&Aacute": "Á",
  "&Aacute;": "Á",
  "&Abreve;": "Ă",
  "&Acirc": "Â",
  "&Acirc;": "Â",
  "&Acy;": "А",
  "&Afr;": "𝔄",
  "&Agrave": "À",
  "&Agrave;": "À",
  "&Alpha;": "Α",
  "&Amacr;": "Ā",
  "&And;": "⩓",
  "&Aogon;": "Ą",
  "&Aopf;": "𝔸",
  "&ApplyFunction;": "⁡",
  "&Aring": "Å",
  "&Aring;": "Å",
  "&Ascr;": "𝒜",
  "&Assign;": "≔",
  "&Atilde": "Ã",
  "&Atilde;": "Ã",
  "&Auml": "Ä",
  "&Auml;": "Ä",
  "&Backslash;": "∖",
  "&Barv;": "⫧",
  "&Barwed;": "⌆",
  "&Bcy;": "Б",
  "&Because;": "∵",
  "&Bernoullis;": "ℬ",
  "&Beta;": "Β",
  "&Bfr;": "𝔅",
  "&Bopf;": "𝔹",
  "&Breve;": "˘",
  "&Bscr;": "ℬ",
  "&Bumpeq;": "≎",
  "&CHcy;": "Ч",
  "&COPY": "©",
  "&COPY;": "©",
  "&Cacute;": "Ć",
  "&Cap;": "⋒",
  "&CapitalDifferentialD;": "ⅅ",
  "&Cayleys;": "ℭ",
  "&Ccaron;": "Č",
  "&Ccedil": "Ç",
  "&Ccedil;": "Ç",
  "&Ccirc;": "Ĉ",
  "&Cconint;": "∰",
  "&Cdot;": "Ċ",
  "&Cedilla;": "¸",
  "&CenterDot;": "·",
  "&Cfr;": "ℭ",
  "&Chi;": "Χ",
  "&CircleDot;": "⊙",
  "&CircleMinus;": "⊖",
  "&CirclePlus;": "⊕",
  "&CircleTimes;": "⊗",
  "&ClockwiseContourIntegral;": "∲",
  "&CloseCurlyDoubleQuote;": "”",
  "&CloseCurlyQuote;": "’",
  "&Colon;": "∷",
  "&Colone;": "⩴",
  "&Congruent;": "≡",
  "&Conint;": "∯",
  "&ContourIntegral;": "∮",
  "&Copf;": "ℂ",
  "&Coproduct;": "∐",
  "&CounterClockwiseContourIntegral;": "∳",
  "&Cross;": "⨯",
  "&Cscr;": "𝒞",
  "&Cup;": "⋓",
  "&CupCap;": "≍",
  "&DD;": "ⅅ",
  "&DDotrahd;": "⤑",
  "&DJcy;": "Ђ",
  "&DScy;": "Ѕ",
  "&DZcy;": "Џ",
  "&Dagger;": "‡",
  "&Darr;": "↡",
  "&Dashv;": "⫤",
  "&Dcaron;": "Ď",
  "&Dcy;": "Д",
  "&Del;": "∇",
  "&Delta;": "Δ",
  "&Dfr;": "𝔇",
  "&DiacriticalAcute;": "´",
  "&DiacriticalDot;": "˙",
  "&DiacriticalDoubleAcute;": "˝",
  "&DiacriticalGrave;": "`",
  "&DiacriticalTilde;": "˜",
  "&Diamond;": "⋄",
  "&DifferentialD;": "ⅆ",
  "&Dopf;": "𝔻",
  "&Dot;": "¨",
  "&DotDot;": "⃜",
  "&DotEqual;": "≐",
  "&DoubleContourIntegral;": "∯",
  "&DoubleDot;": "¨",
  "&DoubleDownArrow;": "⇓",
  "&DoubleLeftArrow;": "⇐",
  "&DoubleLeftRightArrow;": "⇔",
  "&DoubleLeftTee;": "⫤",
  "&DoubleLongLeftArrow;": "⟸",
  "&DoubleLongLeftRightArrow;": "⟺",
  "&DoubleLongRightArrow;": "⟹",
  "&DoubleRightArrow;": "⇒",
  "&DoubleRightTee;": "⊨",
  "&DoubleUpArrow;": "⇑",
  "&DoubleUpDownArrow;": "⇕",
  "&DoubleVerticalBar;": "∥",
  "&DownArrow;": "↓",
  "&DownArrowBar;": "⤓",
  "&DownArrowUpArrow;": "⇵",
  "&DownBreve;": "̑",
  "&DownLeftRightVector;": "⥐",
  "&DownLeftTeeVector;": "⥞",
  "&DownLeftVector;": "↽",
  "&DownLeftVectorBar;": "⥖",
  "&DownRightTeeVector;": "⥟",
  "&DownRightVector;": "⇁",
  "&DownRightVectorBar;": "⥗",
  "&DownTee;": "⊤",
  "&DownTeeArrow;": "↧",
  "&Downarrow;": "⇓",
  "&Dscr;": "𝒟",
  "&Dstrok;": "Đ",
  "&ENG;": "Ŋ",
  "&ETH": "Ð",
  "&ETH;": "Ð",
  "&Eacute": "É",
  "&Eacute;": "É",
  "&Ecaron;": "Ě",
  "&Ecirc": "Ê",
  "&Ecirc;": "Ê",
  "&Ecy;": "Э",
  "&Edot;": "Ė",
  "&Efr;": "𝔈",
  "&Egrave": "È",
  "&Egrave;": "È",
  "&Element;": "∈",
  "&Emacr;": "Ē",
  "&EmptySmallSquare;": "◻",
  "&EmptyVerySmallSquare;": "▫",
  "&Eogon;": "Ę",
  "&Eopf;": "𝔼",
  "&Epsilon;": "Ε",
  "&Equal;": "⩵",
  "&EqualTilde;": "≂",
  "&Equilibrium;": "⇌",
  "&Escr;": "ℰ",
  "&Esim;": "⩳",
  "&Eta;": "Η",
  "&Euml": "Ë",
  "&Euml;": "Ë",
  "&Exists;": "∃",
  "&ExponentialE;": "ⅇ",
  "&Fcy;": "Ф",
  "&Ffr;": "𝔉",
  "&FilledSmallSquare;": "◼",
  "&FilledVerySmallSquare;": "▪",
  "&Fopf;": "𝔽",
  "&ForAll;": "∀",
  "&Fouriertrf;": "ℱ",
  "&Fscr;": "ℱ",
  "&GJcy;": "Ѓ",
  "&GT": ">",
  "&GT;": ">",
  "&Gamma;": "Γ",
  "&Gammad;": "Ϝ",
  "&Gbreve;": "Ğ",
  "&Gcedil;": "Ģ",
  "&Gcirc;": "Ĝ",
  "&Gcy;": "Г",
  "&Gdot;": "Ġ",
  "&Gfr;": "𝔊",
  "&Gg;": "⋙",
  "&Gopf;": "𝔾",
  "&GreaterEqual;": "≥",
  "&GreaterEqualLess;": "⋛",
  "&GreaterFullEqual;": "≧",
  "&GreaterGreater;": "⪢",
  "&GreaterLess;": "≷",
  "&GreaterSlantEqual;": "⩾",
  "&GreaterTilde;": "≳",
  "&Gscr;": "𝒢",
  "&Gt;": "≫",
  "&HARDcy;": "Ъ",
  "&Hacek;": "ˇ",
  "&Hat;": "^",
  "&Hcirc;": "Ĥ",
  "&Hfr;": "ℌ",
  "&HilbertSpace;": "ℋ",
  "&Hopf;": "ℍ",
  "&HorizontalLine;": "─",
  "&Hscr;": "ℋ",
  "&Hstrok;": "Ħ",
  "&HumpDownHump;": "≎",
  "&HumpEqual;": "≏",
  "&IEcy;": "Е",
  "&IJlig;": "Ĳ",
  "&IOcy;": "Ё",
  "&Iacute": "Í",
  "&Iacute;": "Í",
  "&Icirc": "Î",
  "&Icirc;": "Î",
  "&Icy;": "И",
  "&Idot;": "İ",
  "&Ifr;": "ℑ",
  "&Igrave": "Ì",
  "&Igrave;": "Ì",
  "&Im;": "ℑ",
  "&Imacr;": "Ī",
  "&ImaginaryI;": "ⅈ",
  "&Implies;": "⇒",
  "&Int;": "∬",
  "&Integral;": "∫",
  "&Intersection;": "⋂",
  "&InvisibleComma;": "⁣",
  "&InvisibleTimes;": "⁢",
  "&Iogon;": "Į",
  "&Iopf;": "𝕀",
  "&Iota;": "Ι",
  "&Iscr;": "ℐ",
  "&Itilde;": "Ĩ",
  "&Iukcy;": "І",
  "&Iuml": "Ï",
  "&Iuml;": "Ï",
  "&Jcirc;": "Ĵ",
  "&Jcy;": "Й",
  "&Jfr;": "𝔍",
  "&Jopf;": "𝕁",
  "&Jscr;": "𝒥",
  "&Jsercy;": "Ј",
  "&Jukcy;": "Є",
  "&KHcy;": "Х",
  "&KJcy;": "Ќ",
  "&Kappa;": "Κ",
  "&Kcedil;": "Ķ",
  "&Kcy;": "К",
  "&Kfr;": "𝔎",
  "&Kopf;": "𝕂",
  "&Kscr;": "𝒦",
  "&LJcy;": "Љ",
  "&LT": "<",
  "&LT;": "<",
  "&Lacute;": "Ĺ",
  "&Lambda;": "Λ",
  "&Lang;": "⟪",
  "&Laplacetrf;": "ℒ",
  "&Larr;": "↞",
  "&Lcaron;": "Ľ",
  "&Lcedil;": "Ļ",
  "&Lcy;": "Л",
  "&LeftAngleBracket;": "⟨",
  "&LeftArrow;": "←",
  "&LeftArrowBar;": "⇤",
  "&LeftArrowRightArrow;": "⇆",
  "&LeftCeiling;": "⌈",
  "&LeftDoubleBracket;": "⟦",
  "&LeftDownTeeVector;": "⥡",
  "&LeftDownVector;": "⇃",
  "&LeftDownVectorBar;": "⥙",
  "&LeftFloor;": "⌊",
  "&LeftRightArrow;": "↔",
  "&LeftRightVector;": "⥎",
  "&LeftTee;": "⊣",
  "&LeftTeeArrow;": "↤",
  "&LeftTeeVector;": "⥚",
  "&LeftTriangle;": "⊲",
  "&LeftTriangleBar;": "⧏",
  "&LeftTriangleEqual;": "⊴",
  "&LeftUpDownVector;": "⥑",
  "&LeftUpTeeVector;": "⥠",
  "&LeftUpVector;": "↿",
  "&LeftUpVectorBar;": "⥘",
  "&LeftVector;": "↼",
  "&LeftVectorBar;": "⥒",
  "&Leftarrow;": "⇐",
  "&Leftrightarrow;": "⇔",
  "&LessEqualGreater;": "⋚",
  "&LessFullEqual;": "≦",
  "&LessGreater;": "≶",
  "&LessLess;": "⪡",
  "&LessSlantEqual;": "⩽",
  "&LessTilde;": "≲",
  "&Lfr;": "𝔏",
  "&Ll;": "⋘",
  "&Lleftarrow;": "⇚",
  "&Lmidot;": "Ŀ",
  "&LongLeftArrow;": "⟵",
  "&LongLeftRightArrow;": "⟷",
  "&LongRightArrow;": "⟶",
  "&Longleftarrow;": "⟸",
  "&Longleftrightarrow;": "⟺",
  "&Longrightarrow;": "⟹",
  "&Lopf;": "𝕃",
  "&LowerLeftArrow;": "↙",
  "&LowerRightArrow;": "↘",
  "&Lscr;": "ℒ",
  "&Lsh;": "↰",
  "&Lstrok;": "Ł",
  "&Lt;": "≪",
  "&Map;": "⤅",
  "&Mcy;": "М",
  "&MediumSpace;": " ",
  "&Mellintrf;": "ℳ",
  "&Mfr;": "𝔐",
  "&MinusPlus;": "∓",
  "&Mopf;": "𝕄",
  "&Mscr;": "ℳ",
  "&Mu;": "Μ",
  "&NJcy;": "Њ",
  "&Nacute;": "Ń",
  "&Ncaron;": "Ň",
  "&Ncedil;": "Ņ",
  "&Ncy;": "Н",
  "&NegativeMediumSpace;": "​",
  "&NegativeThickSpace;": "​",
  "&NegativeThinSpace;": "​",
  "&NegativeVeryThinSpace;": "​",
  "&NestedGreaterGreater;": "≫",
  "&NestedLessLess;": "≪",
  "&NewLine;": `
`,
  "&Nfr;": "𝔑",
  "&NoBreak;": "⁠",
  "&NonBreakingSpace;": " ",
  "&Nopf;": "ℕ",
  "&Not;": "⫬",
  "&NotCongruent;": "≢",
  "&NotCupCap;": "≭",
  "&NotDoubleVerticalBar;": "∦",
  "&NotElement;": "∉",
  "&NotEqual;": "≠",
  "&NotEqualTilde;": "≂̸",
  "&NotExists;": "∄",
  "&NotGreater;": "≯",
  "&NotGreaterEqual;": "≱",
  "&NotGreaterFullEqual;": "≧̸",
  "&NotGreaterGreater;": "≫̸",
  "&NotGreaterLess;": "≹",
  "&NotGreaterSlantEqual;": "⩾̸",
  "&NotGreaterTilde;": "≵",
  "&NotHumpDownHump;": "≎̸",
  "&NotHumpEqual;": "≏̸",
  "&NotLeftTriangle;": "⋪",
  "&NotLeftTriangleBar;": "⧏̸",
  "&NotLeftTriangleEqual;": "⋬",
  "&NotLess;": "≮",
  "&NotLessEqual;": "≰",
  "&NotLessGreater;": "≸",
  "&NotLessLess;": "≪̸",
  "&NotLessSlantEqual;": "⩽̸",
  "&NotLessTilde;": "≴",
  "&NotNestedGreaterGreater;": "⪢̸",
  "&NotNestedLessLess;": "⪡̸",
  "&NotPrecedes;": "⊀",
  "&NotPrecedesEqual;": "⪯̸",
  "&NotPrecedesSlantEqual;": "⋠",
  "&NotReverseElement;": "∌",
  "&NotRightTriangle;": "⋫",
  "&NotRightTriangleBar;": "⧐̸",
  "&NotRightTriangleEqual;": "⋭",
  "&NotSquareSubset;": "⊏̸",
  "&NotSquareSubsetEqual;": "⋢",
  "&NotSquareSuperset;": "⊐̸",
  "&NotSquareSupersetEqual;": "⋣",
  "&NotSubset;": "⊂⃒",
  "&NotSubsetEqual;": "⊈",
  "&NotSucceeds;": "⊁",
  "&NotSucceedsEqual;": "⪰̸",
  "&NotSucceedsSlantEqual;": "⋡",
  "&NotSucceedsTilde;": "≿̸",
  "&NotSuperset;": "⊃⃒",
  "&NotSupersetEqual;": "⊉",
  "&NotTilde;": "≁",
  "&NotTildeEqual;": "≄",
  "&NotTildeFullEqual;": "≇",
  "&NotTildeTilde;": "≉",
  "&NotVerticalBar;": "∤",
  "&Nscr;": "𝒩",
  "&Ntilde": "Ñ",
  "&Ntilde;": "Ñ",
  "&Nu;": "Ν",
  "&OElig;": "Œ",
  "&Oacute": "Ó",
  "&Oacute;": "Ó",
  "&Ocirc": "Ô",
  "&Ocirc;": "Ô",
  "&Ocy;": "О",
  "&Odblac;": "Ő",
  "&Ofr;": "𝔒",
  "&Ograve": "Ò",
  "&Ograve;": "Ò",
  "&Omacr;": "Ō",
  "&Omega;": "Ω",
  "&Omicron;": "Ο",
  "&Oopf;": "𝕆",
  "&OpenCurlyDoubleQuote;": "“",
  "&OpenCurlyQuote;": "‘",
  "&Or;": "⩔",
  "&Oscr;": "𝒪",
  "&Oslash": "Ø",
  "&Oslash;": "Ø",
  "&Otilde": "Õ",
  "&Otilde;": "Õ",
  "&Otimes;": "⨷",
  "&Ouml": "Ö",
  "&Ouml;": "Ö",
  "&OverBar;": "‾",
  "&OverBrace;": "⏞",
  "&OverBracket;": "⎴",
  "&OverParenthesis;": "⏜",
  "&PartialD;": "∂",
  "&Pcy;": "П",
  "&Pfr;": "𝔓",
  "&Phi;": "Φ",
  "&Pi;": "Π",
  "&PlusMinus;": "±",
  "&Poincareplane;": "ℌ",
  "&Popf;": "ℙ",
  "&Pr;": "⪻",
  "&Precedes;": "≺",
  "&PrecedesEqual;": "⪯",
  "&PrecedesSlantEqual;": "≼",
  "&PrecedesTilde;": "≾",
  "&Prime;": "″",
  "&Product;": "∏",
  "&Proportion;": "∷",
  "&Proportional;": "∝",
  "&Pscr;": "𝒫",
  "&Psi;": "Ψ",
  "&QUOT": '"',
  "&QUOT;": '"',
  "&Qfr;": "𝔔",
  "&Qopf;": "ℚ",
  "&Qscr;": "𝒬",
  "&RBarr;": "⤐",
  "&REG": "®",
  "&REG;": "®",
  "&Racute;": "Ŕ",
  "&Rang;": "⟫",
  "&Rarr;": "↠",
  "&Rarrtl;": "⤖",
  "&Rcaron;": "Ř",
  "&Rcedil;": "Ŗ",
  "&Rcy;": "Р",
  "&Re;": "ℜ",
  "&ReverseElement;": "∋",
  "&ReverseEquilibrium;": "⇋",
  "&ReverseUpEquilibrium;": "⥯",
  "&Rfr;": "ℜ",
  "&Rho;": "Ρ",
  "&RightAngleBracket;": "⟩",
  "&RightArrow;": "→",
  "&RightArrowBar;": "⇥",
  "&RightArrowLeftArrow;": "⇄",
  "&RightCeiling;": "⌉",
  "&RightDoubleBracket;": "⟧",
  "&RightDownTeeVector;": "⥝",
  "&RightDownVector;": "⇂",
  "&RightDownVectorBar;": "⥕",
  "&RightFloor;": "⌋",
  "&RightTee;": "⊢",
  "&RightTeeArrow;": "↦",
  "&RightTeeVector;": "⥛",
  "&RightTriangle;": "⊳",
  "&RightTriangleBar;": "⧐",
  "&RightTriangleEqual;": "⊵",
  "&RightUpDownVector;": "⥏",
  "&RightUpTeeVector;": "⥜",
  "&RightUpVector;": "↾",
  "&RightUpVectorBar;": "⥔",
  "&RightVector;": "⇀",
  "&RightVectorBar;": "⥓",
  "&Rightarrow;": "⇒",
  "&Ropf;": "ℝ",
  "&RoundImplies;": "⥰",
  "&Rrightarrow;": "⇛",
  "&Rscr;": "ℛ",
  "&Rsh;": "↱",
  "&RuleDelayed;": "⧴",
  "&SHCHcy;": "Щ",
  "&SHcy;": "Ш",
  "&SOFTcy;": "Ь",
  "&Sacute;": "Ś",
  "&Sc;": "⪼",
  "&Scaron;": "Š",
  "&Scedil;": "Ş",
  "&Scirc;": "Ŝ",
  "&Scy;": "С",
  "&Sfr;": "𝔖",
  "&ShortDownArrow;": "↓",
  "&ShortLeftArrow;": "←",
  "&ShortRightArrow;": "→",
  "&ShortUpArrow;": "↑",
  "&Sigma;": "Σ",
  "&SmallCircle;": "∘",
  "&Sopf;": "𝕊",
  "&Sqrt;": "√",
  "&Square;": "□",
  "&SquareIntersection;": "⊓",
  "&SquareSubset;": "⊏",
  "&SquareSubsetEqual;": "⊑",
  "&SquareSuperset;": "⊐",
  "&SquareSupersetEqual;": "⊒",
  "&SquareUnion;": "⊔",
  "&Sscr;": "𝒮",
  "&Star;": "⋆",
  "&Sub;": "⋐",
  "&Subset;": "⋐",
  "&SubsetEqual;": "⊆",
  "&Succeeds;": "≻",
  "&SucceedsEqual;": "⪰",
  "&SucceedsSlantEqual;": "≽",
  "&SucceedsTilde;": "≿",
  "&SuchThat;": "∋",
  "&Sum;": "∑",
  "&Sup;": "⋑",
  "&Superset;": "⊃",
  "&SupersetEqual;": "⊇",
  "&Supset;": "⋑",
  "&THORN": "Þ",
  "&THORN;": "Þ",
  "&TRADE;": "™",
  "&TSHcy;": "Ћ",
  "&TScy;": "Ц",
  "&Tab;": "	",
  "&Tau;": "Τ",
  "&Tcaron;": "Ť",
  "&Tcedil;": "Ţ",
  "&Tcy;": "Т",
  "&Tfr;": "𝔗",
  "&Therefore;": "∴",
  "&Theta;": "Θ",
  "&ThickSpace;": "  ",
  "&ThinSpace;": " ",
  "&Tilde;": "∼",
  "&TildeEqual;": "≃",
  "&TildeFullEqual;": "≅",
  "&TildeTilde;": "≈",
  "&Topf;": "𝕋",
  "&TripleDot;": "⃛",
  "&Tscr;": "𝒯",
  "&Tstrok;": "Ŧ",
  "&Uacute": "Ú",
  "&Uacute;": "Ú",
  "&Uarr;": "↟",
  "&Uarrocir;": "⥉",
  "&Ubrcy;": "Ў",
  "&Ubreve;": "Ŭ",
  "&Ucirc": "Û",
  "&Ucirc;": "Û",
  "&Ucy;": "У",
  "&Udblac;": "Ű",
  "&Ufr;": "𝔘",
  "&Ugrave": "Ù",
  "&Ugrave;": "Ù",
  "&Umacr;": "Ū",
  "&UnderBar;": "_",
  "&UnderBrace;": "⏟",
  "&UnderBracket;": "⎵",
  "&UnderParenthesis;": "⏝",
  "&Union;": "⋃",
  "&UnionPlus;": "⊎",
  "&Uogon;": "Ų",
  "&Uopf;": "𝕌",
  "&UpArrow;": "↑",
  "&UpArrowBar;": "⤒",
  "&UpArrowDownArrow;": "⇅",
  "&UpDownArrow;": "↕",
  "&UpEquilibrium;": "⥮",
  "&UpTee;": "⊥",
  "&UpTeeArrow;": "↥",
  "&Uparrow;": "⇑",
  "&Updownarrow;": "⇕",
  "&UpperLeftArrow;": "↖",
  "&UpperRightArrow;": "↗",
  "&Upsi;": "ϒ",
  "&Upsilon;": "Υ",
  "&Uring;": "Ů",
  "&Uscr;": "𝒰",
  "&Utilde;": "Ũ",
  "&Uuml": "Ü",
  "&Uuml;": "Ü",
  "&VDash;": "⊫",
  "&Vbar;": "⫫",
  "&Vcy;": "В",
  "&Vdash;": "⊩",
  "&Vdashl;": "⫦",
  "&Vee;": "⋁",
  "&Verbar;": "‖",
  "&Vert;": "‖",
  "&VerticalBar;": "∣",
  "&VerticalLine;": "|",
  "&VerticalSeparator;": "❘",
  "&VerticalTilde;": "≀",
  "&VeryThinSpace;": " ",
  "&Vfr;": "𝔙",
  "&Vopf;": "𝕍",
  "&Vscr;": "𝒱",
  "&Vvdash;": "⊪",
  "&Wcirc;": "Ŵ",
  "&Wedge;": "⋀",
  "&Wfr;": "𝔚",
  "&Wopf;": "𝕎",
  "&Wscr;": "𝒲",
  "&Xfr;": "𝔛",
  "&Xi;": "Ξ",
  "&Xopf;": "𝕏",
  "&Xscr;": "𝒳",
  "&YAcy;": "Я",
  "&YIcy;": "Ї",
  "&YUcy;": "Ю",
  "&Yacute": "Ý",
  "&Yacute;": "Ý",
  "&Ycirc;": "Ŷ",
  "&Ycy;": "Ы",
  "&Yfr;": "𝔜",
  "&Yopf;": "𝕐",
  "&Yscr;": "𝒴",
  "&Yuml;": "Ÿ",
  "&ZHcy;": "Ж",
  "&Zacute;": "Ź",
  "&Zcaron;": "Ž",
  "&Zcy;": "З",
  "&Zdot;": "Ż",
  "&ZeroWidthSpace;": "​",
  "&Zeta;": "Ζ",
  "&Zfr;": "ℨ",
  "&Zopf;": "ℤ",
  "&Zscr;": "𝒵",
  "&aacute": "á",
  "&aacute;": "á",
  "&abreve;": "ă",
  "&ac;": "∾",
  "&acE;": "∾̳",
  "&acd;": "∿",
  "&acirc": "â",
  "&acirc;": "â",
  "&acute": "´",
  "&acute;": "´",
  "&acy;": "а",
  "&aelig": "æ",
  "&aelig;": "æ",
  "&af;": "⁡",
  "&afr;": "𝔞",
  "&agrave": "à",
  "&agrave;": "à",
  "&alefsym;": "ℵ",
  "&aleph;": "ℵ",
  "&alpha;": "α",
  "&amacr;": "ā",
  "&amalg;": "⨿",
  "&amp": "&",
  "&amp;": "&",
  "&and;": "∧",
  "&andand;": "⩕",
  "&andd;": "⩜",
  "&andslope;": "⩘",
  "&andv;": "⩚",
  "&ang;": "∠",
  "&ange;": "⦤",
  "&angle;": "∠",
  "&angmsd;": "∡",
  "&angmsdaa;": "⦨",
  "&angmsdab;": "⦩",
  "&angmsdac;": "⦪",
  "&angmsdad;": "⦫",
  "&angmsdae;": "⦬",
  "&angmsdaf;": "⦭",
  "&angmsdag;": "⦮",
  "&angmsdah;": "⦯",
  "&angrt;": "∟",
  "&angrtvb;": "⊾",
  "&angrtvbd;": "⦝",
  "&angsph;": "∢",
  "&angst;": "Å",
  "&angzarr;": "⍼",
  "&aogon;": "ą",
  "&aopf;": "𝕒",
  "&ap;": "≈",
  "&apE;": "⩰",
  "&apacir;": "⩯",
  "&ape;": "≊",
  "&apid;": "≋",
  "&apos;": "'",
  "&approx;": "≈",
  "&approxeq;": "≊",
  "&aring": "å",
  "&aring;": "å",
  "&ascr;": "𝒶",
  "&ast;": "*",
  "&asymp;": "≈",
  "&asympeq;": "≍",
  "&atilde": "ã",
  "&atilde;": "ã",
  "&auml": "ä",
  "&auml;": "ä",
  "&awconint;": "∳",
  "&awint;": "⨑",
  "&bNot;": "⫭",
  "&backcong;": "≌",
  "&backepsilon;": "϶",
  "&backprime;": "‵",
  "&backsim;": "∽",
  "&backsimeq;": "⋍",
  "&barvee;": "⊽",
  "&barwed;": "⌅",
  "&barwedge;": "⌅",
  "&bbrk;": "⎵",
  "&bbrktbrk;": "⎶",
  "&bcong;": "≌",
  "&bcy;": "б",
  "&bdquo;": "„",
  "&becaus;": "∵",
  "&because;": "∵",
  "&bemptyv;": "⦰",
  "&bepsi;": "϶",
  "&bernou;": "ℬ",
  "&beta;": "β",
  "&beth;": "ℶ",
  "&between;": "≬",
  "&bfr;": "𝔟",
  "&bigcap;": "⋂",
  "&bigcirc;": "◯",
  "&bigcup;": "⋃",
  "&bigodot;": "⨀",
  "&bigoplus;": "⨁",
  "&bigotimes;": "⨂",
  "&bigsqcup;": "⨆",
  "&bigstar;": "★",
  "&bigtriangledown;": "▽",
  "&bigtriangleup;": "△",
  "&biguplus;": "⨄",
  "&bigvee;": "⋁",
  "&bigwedge;": "⋀",
  "&bkarow;": "⤍",
  "&blacklozenge;": "⧫",
  "&blacksquare;": "▪",
  "&blacktriangle;": "▴",
  "&blacktriangledown;": "▾",
  "&blacktriangleleft;": "◂",
  "&blacktriangleright;": "▸",
  "&blank;": "␣",
  "&blk12;": "▒",
  "&blk14;": "░",
  "&blk34;": "▓",
  "&block;": "█",
  "&bne;": "=⃥",
  "&bnequiv;": "≡⃥",
  "&bnot;": "⌐",
  "&bopf;": "𝕓",
  "&bot;": "⊥",
  "&bottom;": "⊥",
  "&bowtie;": "⋈",
  "&boxDL;": "╗",
  "&boxDR;": "╔",
  "&boxDl;": "╖",
  "&boxDr;": "╓",
  "&boxH;": "═",
  "&boxHD;": "╦",
  "&boxHU;": "╩",
  "&boxHd;": "╤",
  "&boxHu;": "╧",
  "&boxUL;": "╝",
  "&boxUR;": "╚",
  "&boxUl;": "╜",
  "&boxUr;": "╙",
  "&boxV;": "║",
  "&boxVH;": "╬",
  "&boxVL;": "╣",
  "&boxVR;": "╠",
  "&boxVh;": "╫",
  "&boxVl;": "╢",
  "&boxVr;": "╟",
  "&boxbox;": "⧉",
  "&boxdL;": "╕",
  "&boxdR;": "╒",
  "&boxdl;": "┐",
  "&boxdr;": "┌",
  "&boxh;": "─",
  "&boxhD;": "╥",
  "&boxhU;": "╨",
  "&boxhd;": "┬",
  "&boxhu;": "┴",
  "&boxminus;": "⊟",
  "&boxplus;": "⊞",
  "&boxtimes;": "⊠",
  "&boxuL;": "╛",
  "&boxuR;": "╘",
  "&boxul;": "┘",
  "&boxur;": "└",
  "&boxv;": "│",
  "&boxvH;": "╪",
  "&boxvL;": "╡",
  "&boxvR;": "╞",
  "&boxvh;": "┼",
  "&boxvl;": "┤",
  "&boxvr;": "├",
  "&bprime;": "‵",
  "&breve;": "˘",
  "&brvbar": "¦",
  "&brvbar;": "¦",
  "&bscr;": "𝒷",
  "&bsemi;": "⁏",
  "&bsim;": "∽",
  "&bsime;": "⋍",
  "&bsol;": "\\",
  "&bsolb;": "⧅",
  "&bsolhsub;": "⟈",
  "&bull;": "•",
  "&bullet;": "•",
  "&bump;": "≎",
  "&bumpE;": "⪮",
  "&bumpe;": "≏",
  "&bumpeq;": "≏",
  "&cacute;": "ć",
  "&cap;": "∩",
  "&capand;": "⩄",
  "&capbrcup;": "⩉",
  "&capcap;": "⩋",
  "&capcup;": "⩇",
  "&capdot;": "⩀",
  "&caps;": "∩︀",
  "&caret;": "⁁",
  "&caron;": "ˇ",
  "&ccaps;": "⩍",
  "&ccaron;": "č",
  "&ccedil": "ç",
  "&ccedil;": "ç",
  "&ccirc;": "ĉ",
  "&ccups;": "⩌",
  "&ccupssm;": "⩐",
  "&cdot;": "ċ",
  "&cedil": "¸",
  "&cedil;": "¸",
  "&cemptyv;": "⦲",
  "&cent": "¢",
  "&cent;": "¢",
  "&centerdot;": "·",
  "&cfr;": "𝔠",
  "&chcy;": "ч",
  "&check;": "✓",
  "&checkmark;": "✓",
  "&chi;": "χ",
  "&cir;": "○",
  "&cirE;": "⧃",
  "&circ;": "ˆ",
  "&circeq;": "≗",
  "&circlearrowleft;": "↺",
  "&circlearrowright;": "↻",
  "&circledR;": "®",
  "&circledS;": "Ⓢ",
  "&circledast;": "⊛",
  "&circledcirc;": "⊚",
  "&circleddash;": "⊝",
  "&cire;": "≗",
  "&cirfnint;": "⨐",
  "&cirmid;": "⫯",
  "&cirscir;": "⧂",
  "&clubs;": "♣",
  "&clubsuit;": "♣",
  "&colon;": ":",
  "&colone;": "≔",
  "&coloneq;": "≔",
  "&comma;": ",",
  "&commat;": "@",
  "&comp;": "∁",
  "&compfn;": "∘",
  "&complement;": "∁",
  "&complexes;": "ℂ",
  "&cong;": "≅",
  "&congdot;": "⩭",
  "&conint;": "∮",
  "&copf;": "𝕔",
  "&coprod;": "∐",
  "&copy": "©",
  "&copy;": "©",
  "&copysr;": "℗",
  "&crarr;": "↵",
  "&cross;": "✗",
  "&cscr;": "𝒸",
  "&csub;": "⫏",
  "&csube;": "⫑",
  "&csup;": "⫐",
  "&csupe;": "⫒",
  "&ctdot;": "⋯",
  "&cudarrl;": "⤸",
  "&cudarrr;": "⤵",
  "&cuepr;": "⋞",
  "&cuesc;": "⋟",
  "&cularr;": "↶",
  "&cularrp;": "⤽",
  "&cup;": "∪",
  "&cupbrcap;": "⩈",
  "&cupcap;": "⩆",
  "&cupcup;": "⩊",
  "&cupdot;": "⊍",
  "&cupor;": "⩅",
  "&cups;": "∪︀",
  "&curarr;": "↷",
  "&curarrm;": "⤼",
  "&curlyeqprec;": "⋞",
  "&curlyeqsucc;": "⋟",
  "&curlyvee;": "⋎",
  "&curlywedge;": "⋏",
  "&curren": "¤",
  "&curren;": "¤",
  "&curvearrowleft;": "↶",
  "&curvearrowright;": "↷",
  "&cuvee;": "⋎",
  "&cuwed;": "⋏",
  "&cwconint;": "∲",
  "&cwint;": "∱",
  "&cylcty;": "⌭",
  "&dArr;": "⇓",
  "&dHar;": "⥥",
  "&dagger;": "†",
  "&daleth;": "ℸ",
  "&darr;": "↓",
  "&dash;": "‐",
  "&dashv;": "⊣",
  "&dbkarow;": "⤏",
  "&dblac;": "˝",
  "&dcaron;": "ď",
  "&dcy;": "д",
  "&dd;": "ⅆ",
  "&ddagger;": "‡",
  "&ddarr;": "⇊",
  "&ddotseq;": "⩷",
  "&deg": "°",
  "&deg;": "°",
  "&delta;": "δ",
  "&demptyv;": "⦱",
  "&dfisht;": "⥿",
  "&dfr;": "𝔡",
  "&dharl;": "⇃",
  "&dharr;": "⇂",
  "&diam;": "⋄",
  "&diamond;": "⋄",
  "&diamondsuit;": "♦",
  "&diams;": "♦",
  "&die;": "¨",
  "&digamma;": "ϝ",
  "&disin;": "⋲",
  "&div;": "÷",
  "&divide": "÷",
  "&divide;": "÷",
  "&divideontimes;": "⋇",
  "&divonx;": "⋇",
  "&djcy;": "ђ",
  "&dlcorn;": "⌞",
  "&dlcrop;": "⌍",
  "&dollar;": "$",
  "&dopf;": "𝕕",
  "&dot;": "˙",
  "&doteq;": "≐",
  "&doteqdot;": "≑",
  "&dotminus;": "∸",
  "&dotplus;": "∔",
  "&dotsquare;": "⊡",
  "&doublebarwedge;": "⌆",
  "&downarrow;": "↓",
  "&downdownarrows;": "⇊",
  "&downharpoonleft;": "⇃",
  "&downharpoonright;": "⇂",
  "&drbkarow;": "⤐",
  "&drcorn;": "⌟",
  "&drcrop;": "⌌",
  "&dscr;": "𝒹",
  "&dscy;": "ѕ",
  "&dsol;": "⧶",
  "&dstrok;": "đ",
  "&dtdot;": "⋱",
  "&dtri;": "▿",
  "&dtrif;": "▾",
  "&duarr;": "⇵",
  "&duhar;": "⥯",
  "&dwangle;": "⦦",
  "&dzcy;": "џ",
  "&dzigrarr;": "⟿",
  "&eDDot;": "⩷",
  "&eDot;": "≑",
  "&eacute": "é",
  "&eacute;": "é",
  "&easter;": "⩮",
  "&ecaron;": "ě",
  "&ecir;": "≖",
  "&ecirc": "ê",
  "&ecirc;": "ê",
  "&ecolon;": "≕",
  "&ecy;": "э",
  "&edot;": "ė",
  "&ee;": "ⅇ",
  "&efDot;": "≒",
  "&efr;": "𝔢",
  "&eg;": "⪚",
  "&egrave": "è",
  "&egrave;": "è",
  "&egs;": "⪖",
  "&egsdot;": "⪘",
  "&el;": "⪙",
  "&elinters;": "⏧",
  "&ell;": "ℓ",
  "&els;": "⪕",
  "&elsdot;": "⪗",
  "&emacr;": "ē",
  "&empty;": "∅",
  "&emptyset;": "∅",
  "&emptyv;": "∅",
  "&emsp13;": " ",
  "&emsp14;": " ",
  "&emsp;": " ",
  "&eng;": "ŋ",
  "&ensp;": " ",
  "&eogon;": "ę",
  "&eopf;": "𝕖",
  "&epar;": "⋕",
  "&eparsl;": "⧣",
  "&eplus;": "⩱",
  "&epsi;": "ε",
  "&epsilon;": "ε",
  "&epsiv;": "ϵ",
  "&eqcirc;": "≖",
  "&eqcolon;": "≕",
  "&eqsim;": "≂",
  "&eqslantgtr;": "⪖",
  "&eqslantless;": "⪕",
  "&equals;": "=",
  "&equest;": "≟",
  "&equiv;": "≡",
  "&equivDD;": "⩸",
  "&eqvparsl;": "⧥",
  "&erDot;": "≓",
  "&erarr;": "⥱",
  "&escr;": "ℯ",
  "&esdot;": "≐",
  "&esim;": "≂",
  "&eta;": "η",
  "&eth": "ð",
  "&eth;": "ð",
  "&euml": "ë",
  "&euml;": "ë",
  "&euro;": "€",
  "&excl;": "!",
  "&exist;": "∃",
  "&expectation;": "ℰ",
  "&exponentiale;": "ⅇ",
  "&fallingdotseq;": "≒",
  "&fcy;": "ф",
  "&female;": "♀",
  "&ffilig;": "ﬃ",
  "&fflig;": "ﬀ",
  "&ffllig;": "ﬄ",
  "&ffr;": "𝔣",
  "&filig;": "ﬁ",
  "&fjlig;": "fj",
  "&flat;": "♭",
  "&fllig;": "ﬂ",
  "&fltns;": "▱",
  "&fnof;": "ƒ",
  "&fopf;": "𝕗",
  "&forall;": "∀",
  "&fork;": "⋔",
  "&forkv;": "⫙",
  "&fpartint;": "⨍",
  "&frac12": "½",
  "&frac12;": "½",
  "&frac13;": "⅓",
  "&frac14": "¼",
  "&frac14;": "¼",
  "&frac15;": "⅕",
  "&frac16;": "⅙",
  "&frac18;": "⅛",
  "&frac23;": "⅔",
  "&frac25;": "⅖",
  "&frac34": "¾",
  "&frac34;": "¾",
  "&frac35;": "⅗",
  "&frac38;": "⅜",
  "&frac45;": "⅘",
  "&frac56;": "⅚",
  "&frac58;": "⅝",
  "&frac78;": "⅞",
  "&frasl;": "⁄",
  "&frown;": "⌢",
  "&fscr;": "𝒻",
  "&gE;": "≧",
  "&gEl;": "⪌",
  "&gacute;": "ǵ",
  "&gamma;": "γ",
  "&gammad;": "ϝ",
  "&gap;": "⪆",
  "&gbreve;": "ğ",
  "&gcirc;": "ĝ",
  "&gcy;": "г",
  "&gdot;": "ġ",
  "&ge;": "≥",
  "&gel;": "⋛",
  "&geq;": "≥",
  "&geqq;": "≧",
  "&geqslant;": "⩾",
  "&ges;": "⩾",
  "&gescc;": "⪩",
  "&gesdot;": "⪀",
  "&gesdoto;": "⪂",
  "&gesdotol;": "⪄",
  "&gesl;": "⋛︀",
  "&gesles;": "⪔",
  "&gfr;": "𝔤",
  "&gg;": "≫",
  "&ggg;": "⋙",
  "&gimel;": "ℷ",
  "&gjcy;": "ѓ",
  "&gl;": "≷",
  "&glE;": "⪒",
  "&gla;": "⪥",
  "&glj;": "⪤",
  "&gnE;": "≩",
  "&gnap;": "⪊",
  "&gnapprox;": "⪊",
  "&gne;": "⪈",
  "&gneq;": "⪈",
  "&gneqq;": "≩",
  "&gnsim;": "⋧",
  "&gopf;": "𝕘",
  "&grave;": "`",
  "&gscr;": "ℊ",
  "&gsim;": "≳",
  "&gsime;": "⪎",
  "&gsiml;": "⪐",
  "&gt": ">",
  "&gt;": ">",
  "&gtcc;": "⪧",
  "&gtcir;": "⩺",
  "&gtdot;": "⋗",
  "&gtlPar;": "⦕",
  "&gtquest;": "⩼",
  "&gtrapprox;": "⪆",
  "&gtrarr;": "⥸",
  "&gtrdot;": "⋗",
  "&gtreqless;": "⋛",
  "&gtreqqless;": "⪌",
  "&gtrless;": "≷",
  "&gtrsim;": "≳",
  "&gvertneqq;": "≩︀",
  "&gvnE;": "≩︀",
  "&hArr;": "⇔",
  "&hairsp;": " ",
  "&half;": "½",
  "&hamilt;": "ℋ",
  "&hardcy;": "ъ",
  "&harr;": "↔",
  "&harrcir;": "⥈",
  "&harrw;": "↭",
  "&hbar;": "ℏ",
  "&hcirc;": "ĥ",
  "&hearts;": "♥",
  "&heartsuit;": "♥",
  "&hellip;": "…",
  "&hercon;": "⊹",
  "&hfr;": "𝔥",
  "&hksearow;": "⤥",
  "&hkswarow;": "⤦",
  "&hoarr;": "⇿",
  "&homtht;": "∻",
  "&hookleftarrow;": "↩",
  "&hookrightarrow;": "↪",
  "&hopf;": "𝕙",
  "&horbar;": "―",
  "&hscr;": "𝒽",
  "&hslash;": "ℏ",
  "&hstrok;": "ħ",
  "&hybull;": "⁃",
  "&hyphen;": "‐",
  "&iacute": "í",
  "&iacute;": "í",
  "&ic;": "⁣",
  "&icirc": "î",
  "&icirc;": "î",
  "&icy;": "и",
  "&iecy;": "е",
  "&iexcl": "¡",
  "&iexcl;": "¡",
  "&iff;": "⇔",
  "&ifr;": "𝔦",
  "&igrave": "ì",
  "&igrave;": "ì",
  "&ii;": "ⅈ",
  "&iiiint;": "⨌",
  "&iiint;": "∭",
  "&iinfin;": "⧜",
  "&iiota;": "℩",
  "&ijlig;": "ĳ",
  "&imacr;": "ī",
  "&image;": "ℑ",
  "&imagline;": "ℐ",
  "&imagpart;": "ℑ",
  "&imath;": "ı",
  "&imof;": "⊷",
  "&imped;": "Ƶ",
  "&in;": "∈",
  "&incare;": "℅",
  "&infin;": "∞",
  "&infintie;": "⧝",
  "&inodot;": "ı",
  "&int;": "∫",
  "&intcal;": "⊺",
  "&integers;": "ℤ",
  "&intercal;": "⊺",
  "&intlarhk;": "⨗",
  "&intprod;": "⨼",
  "&iocy;": "ё",
  "&iogon;": "į",
  "&iopf;": "𝕚",
  "&iota;": "ι",
  "&iprod;": "⨼",
  "&iquest": "¿",
  "&iquest;": "¿",
  "&iscr;": "𝒾",
  "&isin;": "∈",
  "&isinE;": "⋹",
  "&isindot;": "⋵",
  "&isins;": "⋴",
  "&isinsv;": "⋳",
  "&isinv;": "∈",
  "&it;": "⁢",
  "&itilde;": "ĩ",
  "&iukcy;": "і",
  "&iuml": "ï",
  "&iuml;": "ï",
  "&jcirc;": "ĵ",
  "&jcy;": "й",
  "&jfr;": "𝔧",
  "&jmath;": "ȷ",
  "&jopf;": "𝕛",
  "&jscr;": "𝒿",
  "&jsercy;": "ј",
  "&jukcy;": "є",
  "&kappa;": "κ",
  "&kappav;": "ϰ",
  "&kcedil;": "ķ",
  "&kcy;": "к",
  "&kfr;": "𝔨",
  "&kgreen;": "ĸ",
  "&khcy;": "х",
  "&kjcy;": "ќ",
  "&kopf;": "𝕜",
  "&kscr;": "𝓀",
  "&lAarr;": "⇚",
  "&lArr;": "⇐",
  "&lAtail;": "⤛",
  "&lBarr;": "⤎",
  "&lE;": "≦",
  "&lEg;": "⪋",
  "&lHar;": "⥢",
  "&lacute;": "ĺ",
  "&laemptyv;": "⦴",
  "&lagran;": "ℒ",
  "&lambda;": "λ",
  "&lang;": "⟨",
  "&langd;": "⦑",
  "&langle;": "⟨",
  "&lap;": "⪅",
  "&laquo": "«",
  "&laquo;": "«",
  "&larr;": "←",
  "&larrb;": "⇤",
  "&larrbfs;": "⤟",
  "&larrfs;": "⤝",
  "&larrhk;": "↩",
  "&larrlp;": "↫",
  "&larrpl;": "⤹",
  "&larrsim;": "⥳",
  "&larrtl;": "↢",
  "&lat;": "⪫",
  "&latail;": "⤙",
  "&late;": "⪭",
  "&lates;": "⪭︀",
  "&lbarr;": "⤌",
  "&lbbrk;": "❲",
  "&lbrace;": "{",
  "&lbrack;": "[",
  "&lbrke;": "⦋",
  "&lbrksld;": "⦏",
  "&lbrkslu;": "⦍",
  "&lcaron;": "ľ",
  "&lcedil;": "ļ",
  "&lceil;": "⌈",
  "&lcub;": "{",
  "&lcy;": "л",
  "&ldca;": "⤶",
  "&ldquo;": "“",
  "&ldquor;": "„",
  "&ldrdhar;": "⥧",
  "&ldrushar;": "⥋",
  "&ldsh;": "↲",
  "&le;": "≤",
  "&leftarrow;": "←",
  "&leftarrowtail;": "↢",
  "&leftharpoondown;": "↽",
  "&leftharpoonup;": "↼",
  "&leftleftarrows;": "⇇",
  "&leftrightarrow;": "↔",
  "&leftrightarrows;": "⇆",
  "&leftrightharpoons;": "⇋",
  "&leftrightsquigarrow;": "↭",
  "&leftthreetimes;": "⋋",
  "&leg;": "⋚",
  "&leq;": "≤",
  "&leqq;": "≦",
  "&leqslant;": "⩽",
  "&les;": "⩽",
  "&lescc;": "⪨",
  "&lesdot;": "⩿",
  "&lesdoto;": "⪁",
  "&lesdotor;": "⪃",
  "&lesg;": "⋚︀",
  "&lesges;": "⪓",
  "&lessapprox;": "⪅",
  "&lessdot;": "⋖",
  "&lesseqgtr;": "⋚",
  "&lesseqqgtr;": "⪋",
  "&lessgtr;": "≶",
  "&lesssim;": "≲",
  "&lfisht;": "⥼",
  "&lfloor;": "⌊",
  "&lfr;": "𝔩",
  "&lg;": "≶",
  "&lgE;": "⪑",
  "&lhard;": "↽",
  "&lharu;": "↼",
  "&lharul;": "⥪",
  "&lhblk;": "▄",
  "&ljcy;": "љ",
  "&ll;": "≪",
  "&llarr;": "⇇",
  "&llcorner;": "⌞",
  "&llhard;": "⥫",
  "&lltri;": "◺",
  "&lmidot;": "ŀ",
  "&lmoust;": "⎰",
  "&lmoustache;": "⎰",
  "&lnE;": "≨",
  "&lnap;": "⪉",
  "&lnapprox;": "⪉",
  "&lne;": "⪇",
  "&lneq;": "⪇",
  "&lneqq;": "≨",
  "&lnsim;": "⋦",
  "&loang;": "⟬",
  "&loarr;": "⇽",
  "&lobrk;": "⟦",
  "&longleftarrow;": "⟵",
  "&longleftrightarrow;": "⟷",
  "&longmapsto;": "⟼",
  "&longrightarrow;": "⟶",
  "&looparrowleft;": "↫",
  "&looparrowright;": "↬",
  "&lopar;": "⦅",
  "&lopf;": "𝕝",
  "&loplus;": "⨭",
  "&lotimes;": "⨴",
  "&lowast;": "∗",
  "&lowbar;": "_",
  "&loz;": "◊",
  "&lozenge;": "◊",
  "&lozf;": "⧫",
  "&lpar;": "(",
  "&lparlt;": "⦓",
  "&lrarr;": "⇆",
  "&lrcorner;": "⌟",
  "&lrhar;": "⇋",
  "&lrhard;": "⥭",
  "&lrm;": "‎",
  "&lrtri;": "⊿",
  "&lsaquo;": "‹",
  "&lscr;": "𝓁",
  "&lsh;": "↰",
  "&lsim;": "≲",
  "&lsime;": "⪍",
  "&lsimg;": "⪏",
  "&lsqb;": "[",
  "&lsquo;": "‘",
  "&lsquor;": "‚",
  "&lstrok;": "ł",
  "&lt": "<",
  "&lt;": "<",
  "&ltcc;": "⪦",
  "&ltcir;": "⩹",
  "&ltdot;": "⋖",
  "&lthree;": "⋋",
  "&ltimes;": "⋉",
  "&ltlarr;": "⥶",
  "&ltquest;": "⩻",
  "&ltrPar;": "⦖",
  "&ltri;": "◃",
  "&ltrie;": "⊴",
  "&ltrif;": "◂",
  "&lurdshar;": "⥊",
  "&luruhar;": "⥦",
  "&lvertneqq;": "≨︀",
  "&lvnE;": "≨︀",
  "&mDDot;": "∺",
  "&macr": "¯",
  "&macr;": "¯",
  "&male;": "♂",
  "&malt;": "✠",
  "&maltese;": "✠",
  "&map;": "↦",
  "&mapsto;": "↦",
  "&mapstodown;": "↧",
  "&mapstoleft;": "↤",
  "&mapstoup;": "↥",
  "&marker;": "▮",
  "&mcomma;": "⨩",
  "&mcy;": "м",
  "&mdash;": "—",
  "&measuredangle;": "∡",
  "&mfr;": "𝔪",
  "&mho;": "℧",
  "&micro": "µ",
  "&micro;": "µ",
  "&mid;": "∣",
  "&midast;": "*",
  "&midcir;": "⫰",
  "&middot": "·",
  "&middot;": "·",
  "&minus;": "−",
  "&minusb;": "⊟",
  "&minusd;": "∸",
  "&minusdu;": "⨪",
  "&mlcp;": "⫛",
  "&mldr;": "…",
  "&mnplus;": "∓",
  "&models;": "⊧",
  "&mopf;": "𝕞",
  "&mp;": "∓",
  "&mscr;": "𝓂",
  "&mstpos;": "∾",
  "&mu;": "μ",
  "&multimap;": "⊸",
  "&mumap;": "⊸",
  "&nGg;": "⋙̸",
  "&nGt;": "≫⃒",
  "&nGtv;": "≫̸",
  "&nLeftarrow;": "⇍",
  "&nLeftrightarrow;": "⇎",
  "&nLl;": "⋘̸",
  "&nLt;": "≪⃒",
  "&nLtv;": "≪̸",
  "&nRightarrow;": "⇏",
  "&nVDash;": "⊯",
  "&nVdash;": "⊮",
  "&nabla;": "∇",
  "&nacute;": "ń",
  "&nang;": "∠⃒",
  "&nap;": "≉",
  "&napE;": "⩰̸",
  "&napid;": "≋̸",
  "&napos;": "ŉ",
  "&napprox;": "≉",
  "&natur;": "♮",
  "&natural;": "♮",
  "&naturals;": "ℕ",
  "&nbsp": " ",
  "&nbsp;": " ",
  "&nbump;": "≎̸",
  "&nbumpe;": "≏̸",
  "&ncap;": "⩃",
  "&ncaron;": "ň",
  "&ncedil;": "ņ",
  "&ncong;": "≇",
  "&ncongdot;": "⩭̸",
  "&ncup;": "⩂",
  "&ncy;": "н",
  "&ndash;": "–",
  "&ne;": "≠",
  "&neArr;": "⇗",
  "&nearhk;": "⤤",
  "&nearr;": "↗",
  "&nearrow;": "↗",
  "&nedot;": "≐̸",
  "&nequiv;": "≢",
  "&nesear;": "⤨",
  "&nesim;": "≂̸",
  "&nexist;": "∄",
  "&nexists;": "∄",
  "&nfr;": "𝔫",
  "&ngE;": "≧̸",
  "&nge;": "≱",
  "&ngeq;": "≱",
  "&ngeqq;": "≧̸",
  "&ngeqslant;": "⩾̸",
  "&nges;": "⩾̸",
  "&ngsim;": "≵",
  "&ngt;": "≯",
  "&ngtr;": "≯",
  "&nhArr;": "⇎",
  "&nharr;": "↮",
  "&nhpar;": "⫲",
  "&ni;": "∋",
  "&nis;": "⋼",
  "&nisd;": "⋺",
  "&niv;": "∋",
  "&njcy;": "њ",
  "&nlArr;": "⇍",
  "&nlE;": "≦̸",
  "&nlarr;": "↚",
  "&nldr;": "‥",
  "&nle;": "≰",
  "&nleftarrow;": "↚",
  "&nleftrightarrow;": "↮",
  "&nleq;": "≰",
  "&nleqq;": "≦̸",
  "&nleqslant;": "⩽̸",
  "&nles;": "⩽̸",
  "&nless;": "≮",
  "&nlsim;": "≴",
  "&nlt;": "≮",
  "&nltri;": "⋪",
  "&nltrie;": "⋬",
  "&nmid;": "∤",
  "&nopf;": "𝕟",
  "&not": "¬",
  "&not;": "¬",
  "&notin;": "∉",
  "&notinE;": "⋹̸",
  "&notindot;": "⋵̸",
  "&notinva;": "∉",
  "&notinvb;": "⋷",
  "&notinvc;": "⋶",
  "&notni;": "∌",
  "&notniva;": "∌",
  "&notnivb;": "⋾",
  "&notnivc;": "⋽",
  "&npar;": "∦",
  "&nparallel;": "∦",
  "&nparsl;": "⫽⃥",
  "&npart;": "∂̸",
  "&npolint;": "⨔",
  "&npr;": "⊀",
  "&nprcue;": "⋠",
  "&npre;": "⪯̸",
  "&nprec;": "⊀",
  "&npreceq;": "⪯̸",
  "&nrArr;": "⇏",
  "&nrarr;": "↛",
  "&nrarrc;": "⤳̸",
  "&nrarrw;": "↝̸",
  "&nrightarrow;": "↛",
  "&nrtri;": "⋫",
  "&nrtrie;": "⋭",
  "&nsc;": "⊁",
  "&nsccue;": "⋡",
  "&nsce;": "⪰̸",
  "&nscr;": "𝓃",
  "&nshortmid;": "∤",
  "&nshortparallel;": "∦",
  "&nsim;": "≁",
  "&nsime;": "≄",
  "&nsimeq;": "≄",
  "&nsmid;": "∤",
  "&nspar;": "∦",
  "&nsqsube;": "⋢",
  "&nsqsupe;": "⋣",
  "&nsub;": "⊄",
  "&nsubE;": "⫅̸",
  "&nsube;": "⊈",
  "&nsubset;": "⊂⃒",
  "&nsubseteq;": "⊈",
  "&nsubseteqq;": "⫅̸",
  "&nsucc;": "⊁",
  "&nsucceq;": "⪰̸",
  "&nsup;": "⊅",
  "&nsupE;": "⫆̸",
  "&nsupe;": "⊉",
  "&nsupset;": "⊃⃒",
  "&nsupseteq;": "⊉",
  "&nsupseteqq;": "⫆̸",
  "&ntgl;": "≹",
  "&ntilde": "ñ",
  "&ntilde;": "ñ",
  "&ntlg;": "≸",
  "&ntriangleleft;": "⋪",
  "&ntrianglelefteq;": "⋬",
  "&ntriangleright;": "⋫",
  "&ntrianglerighteq;": "⋭",
  "&nu;": "ν",
  "&num;": "#",
  "&numero;": "№",
  "&numsp;": " ",
  "&nvDash;": "⊭",
  "&nvHarr;": "⤄",
  "&nvap;": "≍⃒",
  "&nvdash;": "⊬",
  "&nvge;": "≥⃒",
  "&nvgt;": ">⃒",
  "&nvinfin;": "⧞",
  "&nvlArr;": "⤂",
  "&nvle;": "≤⃒",
  "&nvlt;": "<⃒",
  "&nvltrie;": "⊴⃒",
  "&nvrArr;": "⤃",
  "&nvrtrie;": "⊵⃒",
  "&nvsim;": "∼⃒",
  "&nwArr;": "⇖",
  "&nwarhk;": "⤣",
  "&nwarr;": "↖",
  "&nwarrow;": "↖",
  "&nwnear;": "⤧",
  "&oS;": "Ⓢ",
  "&oacute": "ó",
  "&oacute;": "ó",
  "&oast;": "⊛",
  "&ocir;": "⊚",
  "&ocirc": "ô",
  "&ocirc;": "ô",
  "&ocy;": "о",
  "&odash;": "⊝",
  "&odblac;": "ő",
  "&odiv;": "⨸",
  "&odot;": "⊙",
  "&odsold;": "⦼",
  "&oelig;": "œ",
  "&ofcir;": "⦿",
  "&ofr;": "𝔬",
  "&ogon;": "˛",
  "&ograve": "ò",
  "&ograve;": "ò",
  "&ogt;": "⧁",
  "&ohbar;": "⦵",
  "&ohm;": "Ω",
  "&oint;": "∮",
  "&olarr;": "↺",
  "&olcir;": "⦾",
  "&olcross;": "⦻",
  "&oline;": "‾",
  "&olt;": "⧀",
  "&omacr;": "ō",
  "&omega;": "ω",
  "&omicron;": "ο",
  "&omid;": "⦶",
  "&ominus;": "⊖",
  "&oopf;": "𝕠",
  "&opar;": "⦷",
  "&operp;": "⦹",
  "&oplus;": "⊕",
  "&or;": "∨",
  "&orarr;": "↻",
  "&ord;": "⩝",
  "&order;": "ℴ",
  "&orderof;": "ℴ",
  "&ordf": "ª",
  "&ordf;": "ª",
  "&ordm": "º",
  "&ordm;": "º",
  "&origof;": "⊶",
  "&oror;": "⩖",
  "&orslope;": "⩗",
  "&orv;": "⩛",
  "&oscr;": "ℴ",
  "&oslash": "ø",
  "&oslash;": "ø",
  "&osol;": "⊘",
  "&otilde": "õ",
  "&otilde;": "õ",
  "&otimes;": "⊗",
  "&otimesas;": "⨶",
  "&ouml": "ö",
  "&ouml;": "ö",
  "&ovbar;": "⌽",
  "&par;": "∥",
  "&para": "¶",
  "&para;": "¶",
  "&parallel;": "∥",
  "&parsim;": "⫳",
  "&parsl;": "⫽",
  "&part;": "∂",
  "&pcy;": "п",
  "&percnt;": "%",
  "&period;": ".",
  "&permil;": "‰",
  "&perp;": "⊥",
  "&pertenk;": "‱",
  "&pfr;": "𝔭",
  "&phi;": "φ",
  "&phiv;": "ϕ",
  "&phmmat;": "ℳ",
  "&phone;": "☎",
  "&pi;": "π",
  "&pitchfork;": "⋔",
  "&piv;": "ϖ",
  "&planck;": "ℏ",
  "&planckh;": "ℎ",
  "&plankv;": "ℏ",
  "&plus;": "+",
  "&plusacir;": "⨣",
  "&plusb;": "⊞",
  "&pluscir;": "⨢",
  "&plusdo;": "∔",
  "&plusdu;": "⨥",
  "&pluse;": "⩲",
  "&plusmn": "±",
  "&plusmn;": "±",
  "&plussim;": "⨦",
  "&plustwo;": "⨧",
  "&pm;": "±",
  "&pointint;": "⨕",
  "&popf;": "𝕡",
  "&pound": "£",
  "&pound;": "£",
  "&pr;": "≺",
  "&prE;": "⪳",
  "&prap;": "⪷",
  "&prcue;": "≼",
  "&pre;": "⪯",
  "&prec;": "≺",
  "&precapprox;": "⪷",
  "&preccurlyeq;": "≼",
  "&preceq;": "⪯",
  "&precnapprox;": "⪹",
  "&precneqq;": "⪵",
  "&precnsim;": "⋨",
  "&precsim;": "≾",
  "&prime;": "′",
  "&primes;": "ℙ",
  "&prnE;": "⪵",
  "&prnap;": "⪹",
  "&prnsim;": "⋨",
  "&prod;": "∏",
  "&profalar;": "⌮",
  "&profline;": "⌒",
  "&profsurf;": "⌓",
  "&prop;": "∝",
  "&propto;": "∝",
  "&prsim;": "≾",
  "&prurel;": "⊰",
  "&pscr;": "𝓅",
  "&psi;": "ψ",
  "&puncsp;": " ",
  "&qfr;": "𝔮",
  "&qint;": "⨌",
  "&qopf;": "𝕢",
  "&qprime;": "⁗",
  "&qscr;": "𝓆",
  "&quaternions;": "ℍ",
  "&quatint;": "⨖",
  "&quest;": "?",
  "&questeq;": "≟",
  "&quot": '"',
  "&quot;": '"',
  "&rAarr;": "⇛",
  "&rArr;": "⇒",
  "&rAtail;": "⤜",
  "&rBarr;": "⤏",
  "&rHar;": "⥤",
  "&race;": "∽̱",
  "&racute;": "ŕ",
  "&radic;": "√",
  "&raemptyv;": "⦳",
  "&rang;": "⟩",
  "&rangd;": "⦒",
  "&range;": "⦥",
  "&rangle;": "⟩",
  "&raquo": "»",
  "&raquo;": "»",
  "&rarr;": "→",
  "&rarrap;": "⥵",
  "&rarrb;": "⇥",
  "&rarrbfs;": "⤠",
  "&rarrc;": "⤳",
  "&rarrfs;": "⤞",
  "&rarrhk;": "↪",
  "&rarrlp;": "↬",
  "&rarrpl;": "⥅",
  "&rarrsim;": "⥴",
  "&rarrtl;": "↣",
  "&rarrw;": "↝",
  "&ratail;": "⤚",
  "&ratio;": "∶",
  "&rationals;": "ℚ",
  "&rbarr;": "⤍",
  "&rbbrk;": "❳",
  "&rbrace;": "}",
  "&rbrack;": "]",
  "&rbrke;": "⦌",
  "&rbrksld;": "⦎",
  "&rbrkslu;": "⦐",
  "&rcaron;": "ř",
  "&rcedil;": "ŗ",
  "&rceil;": "⌉",
  "&rcub;": "}",
  "&rcy;": "р",
  "&rdca;": "⤷",
  "&rdldhar;": "⥩",
  "&rdquo;": "”",
  "&rdquor;": "”",
  "&rdsh;": "↳",
  "&real;": "ℜ",
  "&realine;": "ℛ",
  "&realpart;": "ℜ",
  "&reals;": "ℝ",
  "&rect;": "▭",
  "&reg": "®",
  "&reg;": "®",
  "&rfisht;": "⥽",
  "&rfloor;": "⌋",
  "&rfr;": "𝔯",
  "&rhard;": "⇁",
  "&rharu;": "⇀",
  "&rharul;": "⥬",
  "&rho;": "ρ",
  "&rhov;": "ϱ",
  "&rightarrow;": "→",
  "&rightarrowtail;": "↣",
  "&rightharpoondown;": "⇁",
  "&rightharpoonup;": "⇀",
  "&rightleftarrows;": "⇄",
  "&rightleftharpoons;": "⇌",
  "&rightrightarrows;": "⇉",
  "&rightsquigarrow;": "↝",
  "&rightthreetimes;": "⋌",
  "&ring;": "˚",
  "&risingdotseq;": "≓",
  "&rlarr;": "⇄",
  "&rlhar;": "⇌",
  "&rlm;": "‏",
  "&rmoust;": "⎱",
  "&rmoustache;": "⎱",
  "&rnmid;": "⫮",
  "&roang;": "⟭",
  "&roarr;": "⇾",
  "&robrk;": "⟧",
  "&ropar;": "⦆",
  "&ropf;": "𝕣",
  "&roplus;": "⨮",
  "&rotimes;": "⨵",
  "&rpar;": ")",
  "&rpargt;": "⦔",
  "&rppolint;": "⨒",
  "&rrarr;": "⇉",
  "&rsaquo;": "›",
  "&rscr;": "𝓇",
  "&rsh;": "↱",
  "&rsqb;": "]",
  "&rsquo;": "’",
  "&rsquor;": "’",
  "&rthree;": "⋌",
  "&rtimes;": "⋊",
  "&rtri;": "▹",
  "&rtrie;": "⊵",
  "&rtrif;": "▸",
  "&rtriltri;": "⧎",
  "&ruluhar;": "⥨",
  "&rx;": "℞",
  "&sacute;": "ś",
  "&sbquo;": "‚",
  "&sc;": "≻",
  "&scE;": "⪴",
  "&scap;": "⪸",
  "&scaron;": "š",
  "&sccue;": "≽",
  "&sce;": "⪰",
  "&scedil;": "ş",
  "&scirc;": "ŝ",
  "&scnE;": "⪶",
  "&scnap;": "⪺",
  "&scnsim;": "⋩",
  "&scpolint;": "⨓",
  "&scsim;": "≿",
  "&scy;": "с",
  "&sdot;": "⋅",
  "&sdotb;": "⊡",
  "&sdote;": "⩦",
  "&seArr;": "⇘",
  "&searhk;": "⤥",
  "&searr;": "↘",
  "&searrow;": "↘",
  "&sect": "§",
  "&sect;": "§",
  "&semi;": ";",
  "&seswar;": "⤩",
  "&setminus;": "∖",
  "&setmn;": "∖",
  "&sext;": "✶",
  "&sfr;": "𝔰",
  "&sfrown;": "⌢",
  "&sharp;": "♯",
  "&shchcy;": "щ",
  "&shcy;": "ш",
  "&shortmid;": "∣",
  "&shortparallel;": "∥",
  "&shy": "­",
  "&shy;": "­",
  "&sigma;": "σ",
  "&sigmaf;": "ς",
  "&sigmav;": "ς",
  "&sim;": "∼",
  "&simdot;": "⩪",
  "&sime;": "≃",
  "&simeq;": "≃",
  "&simg;": "⪞",
  "&simgE;": "⪠",
  "&siml;": "⪝",
  "&simlE;": "⪟",
  "&simne;": "≆",
  "&simplus;": "⨤",
  "&simrarr;": "⥲",
  "&slarr;": "←",
  "&smallsetminus;": "∖",
  "&smashp;": "⨳",
  "&smeparsl;": "⧤",
  "&smid;": "∣",
  "&smile;": "⌣",
  "&smt;": "⪪",
  "&smte;": "⪬",
  "&smtes;": "⪬︀",
  "&softcy;": "ь",
  "&sol;": "/",
  "&solb;": "⧄",
  "&solbar;": "⌿",
  "&sopf;": "𝕤",
  "&spades;": "♠",
  "&spadesuit;": "♠",
  "&spar;": "∥",
  "&sqcap;": "⊓",
  "&sqcaps;": "⊓︀",
  "&sqcup;": "⊔",
  "&sqcups;": "⊔︀",
  "&sqsub;": "⊏",
  "&sqsube;": "⊑",
  "&sqsubset;": "⊏",
  "&sqsubseteq;": "⊑",
  "&sqsup;": "⊐",
  "&sqsupe;": "⊒",
  "&sqsupset;": "⊐",
  "&sqsupseteq;": "⊒",
  "&squ;": "□",
  "&square;": "□",
  "&squarf;": "▪",
  "&squf;": "▪",
  "&srarr;": "→",
  "&sscr;": "𝓈",
  "&ssetmn;": "∖",
  "&ssmile;": "⌣",
  "&sstarf;": "⋆",
  "&star;": "☆",
  "&starf;": "★",
  "&straightepsilon;": "ϵ",
  "&straightphi;": "ϕ",
  "&strns;": "¯",
  "&sub;": "⊂",
  "&subE;": "⫅",
  "&subdot;": "⪽",
  "&sube;": "⊆",
  "&subedot;": "⫃",
  "&submult;": "⫁",
  "&subnE;": "⫋",
  "&subne;": "⊊",
  "&subplus;": "⪿",
  "&subrarr;": "⥹",
  "&subset;": "⊂",
  "&subseteq;": "⊆",
  "&subseteqq;": "⫅",
  "&subsetneq;": "⊊",
  "&subsetneqq;": "⫋",
  "&subsim;": "⫇",
  "&subsub;": "⫕",
  "&subsup;": "⫓",
  "&succ;": "≻",
  "&succapprox;": "⪸",
  "&succcurlyeq;": "≽",
  "&succeq;": "⪰",
  "&succnapprox;": "⪺",
  "&succneqq;": "⪶",
  "&succnsim;": "⋩",
  "&succsim;": "≿",
  "&sum;": "∑",
  "&sung;": "♪",
  "&sup1": "¹",
  "&sup1;": "¹",
  "&sup2": "²",
  "&sup2;": "²",
  "&sup3": "³",
  "&sup3;": "³",
  "&sup;": "⊃",
  "&supE;": "⫆",
  "&supdot;": "⪾",
  "&supdsub;": "⫘",
  "&supe;": "⊇",
  "&supedot;": "⫄",
  "&suphsol;": "⟉",
  "&suphsub;": "⫗",
  "&suplarr;": "⥻",
  "&supmult;": "⫂",
  "&supnE;": "⫌",
  "&supne;": "⊋",
  "&supplus;": "⫀",
  "&supset;": "⊃",
  "&supseteq;": "⊇",
  "&supseteqq;": "⫆",
  "&supsetneq;": "⊋",
  "&supsetneqq;": "⫌",
  "&supsim;": "⫈",
  "&supsub;": "⫔",
  "&supsup;": "⫖",
  "&swArr;": "⇙",
  "&swarhk;": "⤦",
  "&swarr;": "↙",
  "&swarrow;": "↙",
  "&swnwar;": "⤪",
  "&szlig": "ß",
  "&szlig;": "ß",
  "&target;": "⌖",
  "&tau;": "τ",
  "&tbrk;": "⎴",
  "&tcaron;": "ť",
  "&tcedil;": "ţ",
  "&tcy;": "т",
  "&tdot;": "⃛",
  "&telrec;": "⌕",
  "&tfr;": "𝔱",
  "&there4;": "∴",
  "&therefore;": "∴",
  "&theta;": "θ",
  "&thetasym;": "ϑ",
  "&thetav;": "ϑ",
  "&thickapprox;": "≈",
  "&thicksim;": "∼",
  "&thinsp;": " ",
  "&thkap;": "≈",
  "&thksim;": "∼",
  "&thorn": "þ",
  "&thorn;": "þ",
  "&tilde;": "˜",
  "&times": "×",
  "&times;": "×",
  "&timesb;": "⊠",
  "&timesbar;": "⨱",
  "&timesd;": "⨰",
  "&tint;": "∭",
  "&toea;": "⤨",
  "&top;": "⊤",
  "&topbot;": "⌶",
  "&topcir;": "⫱",
  "&topf;": "𝕥",
  "&topfork;": "⫚",
  "&tosa;": "⤩",
  "&tprime;": "‴",
  "&trade;": "™",
  "&triangle;": "▵",
  "&triangledown;": "▿",
  "&triangleleft;": "◃",
  "&trianglelefteq;": "⊴",
  "&triangleq;": "≜",
  "&triangleright;": "▹",
  "&trianglerighteq;": "⊵",
  "&tridot;": "◬",
  "&trie;": "≜",
  "&triminus;": "⨺",
  "&triplus;": "⨹",
  "&trisb;": "⧍",
  "&tritime;": "⨻",
  "&trpezium;": "⏢",
  "&tscr;": "𝓉",
  "&tscy;": "ц",
  "&tshcy;": "ћ",
  "&tstrok;": "ŧ",
  "&twixt;": "≬",
  "&twoheadleftarrow;": "↞",
  "&twoheadrightarrow;": "↠",
  "&uArr;": "⇑",
  "&uHar;": "⥣",
  "&uacute": "ú",
  "&uacute;": "ú",
  "&uarr;": "↑",
  "&ubrcy;": "ў",
  "&ubreve;": "ŭ",
  "&ucirc": "û",
  "&ucirc;": "û",
  "&ucy;": "у",
  "&udarr;": "⇅",
  "&udblac;": "ű",
  "&udhar;": "⥮",
  "&ufisht;": "⥾",
  "&ufr;": "𝔲",
  "&ugrave": "ù",
  "&ugrave;": "ù",
  "&uharl;": "↿",
  "&uharr;": "↾",
  "&uhblk;": "▀",
  "&ulcorn;": "⌜",
  "&ulcorner;": "⌜",
  "&ulcrop;": "⌏",
  "&ultri;": "◸",
  "&umacr;": "ū",
  "&uml": "¨",
  "&uml;": "¨",
  "&uogon;": "ų",
  "&uopf;": "𝕦",
  "&uparrow;": "↑",
  "&updownarrow;": "↕",
  "&upharpoonleft;": "↿",
  "&upharpoonright;": "↾",
  "&uplus;": "⊎",
  "&upsi;": "υ",
  "&upsih;": "ϒ",
  "&upsilon;": "υ",
  "&upuparrows;": "⇈",
  "&urcorn;": "⌝",
  "&urcorner;": "⌝",
  "&urcrop;": "⌎",
  "&uring;": "ů",
  "&urtri;": "◹",
  "&uscr;": "𝓊",
  "&utdot;": "⋰",
  "&utilde;": "ũ",
  "&utri;": "▵",
  "&utrif;": "▴",
  "&uuarr;": "⇈",
  "&uuml": "ü",
  "&uuml;": "ü",
  "&uwangle;": "⦧",
  "&vArr;": "⇕",
  "&vBar;": "⫨",
  "&vBarv;": "⫩",
  "&vDash;": "⊨",
  "&vangrt;": "⦜",
  "&varepsilon;": "ϵ",
  "&varkappa;": "ϰ",
  "&varnothing;": "∅",
  "&varphi;": "ϕ",
  "&varpi;": "ϖ",
  "&varpropto;": "∝",
  "&varr;": "↕",
  "&varrho;": "ϱ",
  "&varsigma;": "ς",
  "&varsubsetneq;": "⊊︀",
  "&varsubsetneqq;": "⫋︀",
  "&varsupsetneq;": "⊋︀",
  "&varsupsetneqq;": "⫌︀",
  "&vartheta;": "ϑ",
  "&vartriangleleft;": "⊲",
  "&vartriangleright;": "⊳",
  "&vcy;": "в",
  "&vdash;": "⊢",
  "&vee;": "∨",
  "&veebar;": "⊻",
  "&veeeq;": "≚",
  "&vellip;": "⋮",
  "&verbar;": "|",
  "&vert;": "|",
  "&vfr;": "𝔳",
  "&vltri;": "⊲",
  "&vnsub;": "⊂⃒",
  "&vnsup;": "⊃⃒",
  "&vopf;": "𝕧",
  "&vprop;": "∝",
  "&vrtri;": "⊳",
  "&vscr;": "𝓋",
  "&vsubnE;": "⫋︀",
  "&vsubne;": "⊊︀",
  "&vsupnE;": "⫌︀",
  "&vsupne;": "⊋︀",
  "&vzigzag;": "⦚",
  "&wcirc;": "ŵ",
  "&wedbar;": "⩟",
  "&wedge;": "∧",
  "&wedgeq;": "≙",
  "&weierp;": "℘",
  "&wfr;": "𝔴",
  "&wopf;": "𝕨",
  "&wp;": "℘",
  "&wr;": "≀",
  "&wreath;": "≀",
  "&wscr;": "𝓌",
  "&xcap;": "⋂",
  "&xcirc;": "◯",
  "&xcup;": "⋃",
  "&xdtri;": "▽",
  "&xfr;": "𝔵",
  "&xhArr;": "⟺",
  "&xharr;": "⟷",
  "&xi;": "ξ",
  "&xlArr;": "⟸",
  "&xlarr;": "⟵",
  "&xmap;": "⟼",
  "&xnis;": "⋻",
  "&xodot;": "⨀",
  "&xopf;": "𝕩",
  "&xoplus;": "⨁",
  "&xotime;": "⨂",
  "&xrArr;": "⟹",
  "&xrarr;": "⟶",
  "&xscr;": "𝓍",
  "&xsqcup;": "⨆",
  "&xuplus;": "⨄",
  "&xutri;": "△",
  "&xvee;": "⋁",
  "&xwedge;": "⋀",
  "&yacute": "ý",
  "&yacute;": "ý",
  "&yacy;": "я",
  "&ycirc;": "ŷ",
  "&ycy;": "ы",
  "&yen": "¥",
  "&yen;": "¥",
  "&yfr;": "𝔶",
  "&yicy;": "ї",
  "&yopf;": "𝕪",
  "&yscr;": "𝓎",
  "&yucy;": "ю",
  "&yuml": "ÿ",
  "&yuml;": "ÿ",
  "&zacute;": "ź",
  "&zcaron;": "ž",
  "&zcy;": "з",
  "&zdot;": "ż",
  "&zeetrf;": "ℨ",
  "&zeta;": "ζ",
  "&zfr;": "𝔷",
  "&zhcy;": "ж",
  "&zigrarr;": "⇝",
  "&zopf;": "𝕫",
  "&zscr;": "𝓏",
  "&zwj;": "‍",
  "&zwnj;": "‌"
}, mt = /* @__PURE__ */ new Map([
  [128, 8364],
  [130, 8218],
  [131, 402],
  [132, 8222],
  [133, 8230],
  [134, 8224],
  [135, 8225],
  [136, 710],
  [137, 8240],
  [138, 352],
  [139, 8249],
  [140, 338],
  [142, 381],
  [145, 8216],
  [146, 8217],
  [147, 8220],
  [148, 8221],
  [149, 8226],
  [150, 8211],
  [151, 8212],
  [152, 732],
  [153, 8482],
  [154, 353],
  [155, 8250],
  [156, 339],
  [158, 382],
  [159, 376]
]);
function Ct(t) {
  return t.replace(/&(#\d+|#x[a-f0-9]+|[a-z]+\d*);?/gi, (e, u) => {
    if (typeof ie[e] == "string")
      return ie[e];
    if (u.charAt(0) !== "#" || e.charAt(e.length - 1) !== ";")
      return e;
    let r;
    u.charAt(1).toLowerCase() === "x" ? r = parseInt(u.slice(2), 16) : r = parseInt(u.slice(1), 10);
    let s = "";
    return r === 0 || r >= 55296 && r <= 57343 || r > 1114111 ? "�" : (r = mt.get(r) ?? r, r > 65535 && (r -= 65536, s += String.fromCharCode(r >>> 10 & 1023 | 55296), r = 56320 | r & 1023), s += String.fromCharCode(r), s);
  });
}
const Te = (t) => t.toString(16).toUpperCase().padStart(2, "0");
function B(t) {
  return t.trim().replace(/[<>"'?&]/g, (e) => "&#x" + Te(e.charCodeAt(0)) + ";");
}
const Et = /[^A-Za-z0-9\-._~!$'()*+,;:@]+/g, xt = Array.from({ length: 256 }, (t, e) => "%" + Te(e));
function bt(t) {
  return t.replace(Et, (e) => Array.from(v.encode(e), (u) => xt[u]).join(""));
}
function Bt(t) {
  return "<div>" + B(t).replace(/\n/g, "<br />") + "</div>";
}
function oe(t, e) {
  let u = 1 / 0, r = null;
  return (s) => ((s < u || r && s > r.index) && (e.lastIndex = s, r = e.exec(t), u = s), r);
}
function ke(t, e) {
  const u = t.lastIndexOf(">") + 1;
  return e(t.slice(0, u)) + t.slice(u);
}
function q(t, e, u) {
  return ke(t, (r) => r.replace(e, u));
}
function ae(t, e, u, r) {
  const s = [];
  let i = 0, n = 0;
  for (; ; ) {
    e.lastIndex = n;
    const o = e.exec(t);
    if (!o)
      break;
    const a = o.index, c = t.indexOf(">", a);
    if (c < 0)
      break;
    u.lastIndex = a;
    const l = u.exec(t);
    if (!l) {
      n = c + 1;
      continue;
    }
    s.push(t.slice(i, a), r(...l)), i = n = a + l[0].length;
  }
  return s.push(t.slice(i)), s.join("");
}
function j(t, e, u, r, s, i) {
  const n = oe(t, />/g), o = oe(t, r), a = [];
  let c = 0, l = 0;
  for (; ; ) {
    e.lastIndex = l;
    const h = e.exec(t);
    if (!h)
      break;
    const d = h.index;
    l = d + 1;
    let f = d + h[0].length;
    if (u) {
      const g = n(f);
      if (!g)
        break;
      f = g.index + 1;
    }
    const p = o(f);
    if (!p)
      break;
    let A = p.index + p[0].length;
    if (s) {
      const g = n(A);
      if (!g)
        break;
      A = g.index + 1;
    }
    a.push(t.slice(c, d), i), c = l = A;
  }
  return a.push(t.slice(c)), a.join("");
}
function H(t, e) {
  const u = t.lastIndexOf(">");
  let r = -1;
  e.lastIndex = 0;
  let s;
  for (; (s = e.exec(t)) && s.index < u; )
    r = s.index;
  return r < 0 ? t : t.slice(t.indexOf(">", r) + 1);
}
function le(t, e) {
  e.lastIndex = 0;
  const u = e.exec(t);
  return u && u.index < t.lastIndexOf(">") ? t.slice(0, u.index) : t;
}
function wt(t) {
  return t = t.replace(/\r\n|[\n\r\u2028\u2029]/g, ""), t = j(t, /<!--/g, !1, /-->/g, !1, " "), t = q(t, /<br\b[^>]*>/gi, `
`), t = q(t, /<\/?(p|div|table|tr|td|th)\b[^>]*>/gi, `

`), t = j(t, /<script\b/gi, !0, /<\/script\b/gi, !0, " "), t = j(t, /<style\b/gi, !0, /<\/style\b/gi, !0, " "), t = H(t, /<body\b/gi), t = H(t, /<\/head\b/gi), t = H(t, /<!doctype\b/gi), t = le(t, /<\/body\b/gi), t = le(t, /<\/html\b/gi), t = ke(t, (e) => ae(e, /<a\b/gi, /<a\b[^>]*href\s*=\s*["']?([^\s"']+)[^>]*>/iy, (u, r) => ` (${r}) `)), t = q(t, /<\/?(span|em|i|strong|b|u|a)\b[^>]*>/gi, ""), t = ae(t, /<li\b/gi, /<li\b[^>]*>[\n\u0001\s]*/iy, () => "* "), t = q(t, /<hr\b[^>]*>/g, `
-------------
`), t = q(t, /<[^>]*>/g, " "), t = t.replace(/\u0001/g, `
`).replace(/[ \t]+/g, " ").replace(/^\s+$/gm, "").replace(/\n\n+/g, `

`).replace(/^\n+/, `
`).replace(/\n+$/, `
`), t = Ct(t), t;
}
let ce = null;
function Se(t) {
  if (typeof Intl > "u")
    return t;
  const e = new Date(t);
  return isNaN(e.getTime()) ? t : (ce ??= new Intl.DateTimeFormat("default", {
    year: "numeric",
    month: "numeric",
    day: "numeric",
    hour: "numeric",
    minute: "numeric",
    second: "numeric",
    hour12: !1
  }), ce.format(e));
}
function yt(t) {
  return (t.name ? [t.name, `<${t.address}>`] : [t.address]).join(" ");
}
function O(t) {
  let e = [], u = (r, s) => {
    if (s && e.push(", "), r.group) {
      let i = `${r.name}:`, n = ";";
      e.push(i), r.group.forEach(u), e.push(n);
    } else
      e.push(yt(r));
  };
  return t.forEach(u), e.join("");
}
function Ft(t) {
  return `<a href="mailto:${B(bt(t.address))}" class="postal-email-address">${B(t.name || `<${t.address}>`)}</a>`;
}
function I(t) {
  let e = [], u = (r, s) => {
    if (s && e.push('<span class="postal-email-address-separator">, </span>'), r.group) {
      let i = `<span class="postal-email-address-group">${B(r.name)}:</span>`, n = '<span class="postal-email-address-group">;</span>';
      e.push(i), r.group.forEach(u), e.push(n);
    } else
      e.push(Ft(r));
  };
  return t.forEach(u), e.join(" ");
}
function vt(t, e, u) {
  t = (t || "").toString(), e = e || 76;
  let r = 0, s = t.length, i = "", n, o;
  for (; r < s; ) {
    if (n = t.slice(r, r + e), n.length < e) {
      i += n;
      break;
    }
    if (o = n.match(/^[^\n\r]*(\r?\n|\r)/)) {
      n = o[0], i += n, r += n.length;
      continue;
    } else (o = n.match(/(\s+)[^\s]*$/)) && o[0].length - (o[1] || "").length < n.length ? n = n.slice(0, n.length - (o[0].length - (o[1] || "").length)) : (o = t.slice(r + n.length).match(/^[^\s]+(\s*)/)) && (n = n + o[0].slice(0, o[0].length - 0));
    i += n, r += n.length, r < s && (i += `\r
`);
  }
  return i;
}
function Tt(t) {
  let e = [];
  t.from && e.push({ key: "From", val: O([t.from]) }), t.subject && e.push({ key: "Subject", val: t.subject }), t.date && e.push({ key: "Date", val: Se(t.date) }), t.to && t.to.length && e.push({ key: "To", val: O(t.to) }), t.cc && t.cc.length && e.push({ key: "Cc", val: O(t.cc) }), t.bcc && t.bcc.length && e.push({ key: "Bcc", val: O(t.bcc) });
  let u = e.map((o) => o.key.length).reduce((o, a) => a > o ? a : o, 0);
  const r = e.flatMap((o) => {
    let a = u - o.key.length, c = `${o.key}: ${" ".repeat(a)}`, l = `${" ".repeat(o.key.length + 1)} ${" ".repeat(a)}`;
    return vt(o.val, 80).split(/\r?\n/).map((d) => d.trim()).map((d, f) => `${f ? l : c}${d}`);
  });
  let s = r.map((o) => o.length).reduce((o, a) => a > o ? a : o, 0), i = "-".repeat(s);
  return `
${i}
${r.join(`
`)}
${i}
`;
}
function kt(t) {
  let e = [];
  return t.from && e.push(
    // through the plural formatter, because `From:` may hold RFC 5322 group syntax
    // and a group has no address of its own
    `<div class="postal-email-header-key">From</div><div class="postal-email-header-value">${I([t.from])}</div>`
  ), t.subject && e.push(`<div class="postal-email-header-key">Subject</div><div class="postal-email-header-value postal-email-header-subject">${B(t.subject)}</div>`), t.date && e.push(`<div class="postal-email-header-key">Date</div><div class="postal-email-header-value postal-email-header-date" data-date="${B(t.date)}">${B(Se(t.date))}</div>`), t.to && t.to.length && e.push(`<div class="postal-email-header-key">To</div><div class="postal-email-header-value">${I(t.to)}</div>`), t.cc && t.cc.length && e.push(`<div class="postal-email-header-key">Cc</div><div class="postal-email-header-value">${I(t.cc)}</div>`), t.bcc && t.bcc.length && e.push(`<div class="postal-email-header-key">Bcc</div><div class="postal-email-header-value">${I(t.bcc)}</div>`), `<div class="postal-email-header">${e.length ? '<div class="postal-email-header-row">' : ""}${e.join(`</div>
<div class="postal-email-header-row">`)}${e.length ? "</div>" : ""}</div>`;
}
const y = 1, qe = 2, L = 4, he = 8, de = 16, Le = 32;
class St {
  constructor(e) {
    this.str = e, this.slots = new Int32Array(48), this.length = 0, this.cleaned = /* @__PURE__ */ new Map();
  }
  /**
   * Appends a token
   *
   * @param kind Kind and flags of the token
   * @param start Offset of its first character
   * @param end Offset just past its last character
   * @return Index of the token
   */
  push(e, u, r) {
    if ((this.length + 1) * 3 > this.slots.length) {
      const i = new Int32Array(this.slots.length * 2);
      i.set(this.slots), this.slots = i;
    }
    const s = this.length * 3;
    return this.slots[s] = e, this.slots[s + 1] = u, this.slots[s + 2] = r, this.length++;
  }
  /**
   * Offset of the first character of a token that is part of its value. A text run that is
   * no plain slice of the field still spans the whitespace and control characters its value
   * is trimmed of.
   */
  contentStart(e) {
    let u = this.slots[e * 3 + 1];
    const r = this.slots[e * 3 + 2];
    for (; u < r && Ae(this.str.charCodeAt(u)); )
      u++;
    return u;
  }
  /**
   * Offset just past the last character of a token that is part of its value
   */
  contentEnd(e) {
    const u = this.slots[e * 3 + 1];
    let r = this.slots[e * 3 + 2];
    for (; r > u && Ae(this.str.charCodeAt(r - 1)); )
      r--;
    return r;
  }
  /**
   * The character of an operator token, an empty string for a text run
   */
  operatorAt(e) {
    const u = e * 3;
    return this.slots[u] & y ? this.str.charAt(this.slots[u + 1]) : "";
  }
  /**
   * Whether a token is an operator
   */
  isOperator(e) {
    return (this.slots[e * 3] & y) !== 0;
  }
  /**
   * Whether the next character continues the run of a token without whitespace in between
   */
  noBreak(e) {
    return (this.slots[e * 3] & qe) !== 0;
  }
  /**
   * Whether a control character was left out of the value of a token
   */
  hasControl(e) {
    return (this.slots[e * 3] & Le) !== 0;
  }
  /**
   * Value of a token
   */
  value(e) {
    const u = this.cleaned.get(e);
    return u !== void 0 ? u : this.str.slice(this.slots[e * 3 + 1], this.slots[e * 3 + 2]);
  }
}
const qt = /\s/, Lt = /^("(?:[^"\\]|\\[\s\S])*"@\S+)(?:\s+([\s\S]+))?$/, Nt = /^[^@\s]+@[^@\s]+$/, Rt = /^[^@\s]+@\[[^[\]\\\s]*\]$/, Ot = /^@(?:[^@\s"]+|\[[^[\]\\\s]*\])$/;
function Ne(t) {
  return Nt.test(t) || Rt.test(t);
}
const It = /^[^@\s]+@\S+$/, fe = /\s*\b[^@\s]+@[^\s]+\b\s*/y, Pt = /@(\[[^[\]\\]*\])$/;
function Re(t) {
  const e = t.charAt(t.length - 1) === "]" ? Pt.exec(t) : null;
  return e ? t.length - e[1].length - 1 : t.lastIndexOf("@");
}
function pe(t) {
  const e = Re(t);
  if (e < 0)
    return t;
  const u = t.substring(0, e);
  return /^[^\s"(),:;<>@[\\\]]+$/.test(u) || /^"(?:[^"\\]|\\[\s\S])*"$/.test(u) ? t : '"' + u.replace(/["\\]/g, "\\$&") + '"@' + t.substring(e + 1);
}
function E(t) {
  return t === 32 || t >= 9 && t <= 13 || t === 160 || t === 5760 || t >= 8192 && t <= 8202 || t === 8232 || t === 8233 || t === 8239 || t === 8287 || t === 12288 || t === 65279;
}
function U(t) {
  return t === 32 || t === 9 || t === 13 || t === 10;
}
function De(t, e, u) {
  for (let r = e; r < u; r++)
    if (!U(t.charCodeAt(r)))
      return !1;
  return !0;
}
function Ae(t) {
  return t < 32 || t === 127 || E(t);
}
function ge(t) {
  return t >= 48 && t <= 57 || t >= 65 && t <= 90 || t >= 97 && t <= 122 || t === 95;
}
function me(t, e) {
  return ge(t.charCodeAt(e - 1)) !== ge(t.charCodeAt(e));
}
function Ce(t, e, u) {
  for (let r = e; r < u; r++)
    if (t.charCodeAt(r) === 64)
      return r;
  return -1;
}
const Ut = /^"(?:[^"\\]|\\[\s\S])*"/;
function G(t, e) {
  if (e < 0)
    return t;
  let u = e;
  for (; u > 0 && E(t.charCodeAt(u - 1)); )
    u--;
  let r = e + 1;
  for (; r < t.length && E(t.charCodeAt(r)); )
    r++;
  const s = u === e && r === e + 1 ? t : t.slice(0, u) + "@" + t.slice(r);
  return _t(s, u);
}
const Oe = new Uint8Array(128);
for (let t = 33; t < 127; t++)
  Oe[t] = '()<>[]:;@\\,."'.indexOf(String.fromCharCode(t)) < 0 ? 1 : 0;
function Ee(t) {
  return t < 128 ? Oe[t] === 1 : !E(t);
}
function _t(t, e) {
  const u = t.length;
  let r = e + 1, s = !1;
  for (; ; ) {
    const n = r;
    for (; r < u && Ee(t.charCodeAt(r)); )
      r++;
    if (r === n)
      break;
    let o = r;
    for (; o < u && U(t.charCodeAt(o)); )
      o++;
    if (t.charCodeAt(o) !== 46)
      break;
    for (o++; o < u && U(t.charCodeAt(o)); )
      o++;
    if (o >= u || !Ee(t.charCodeAt(o)))
      break;
    s = s || o !== r + 1, r = o;
  }
  if (!s)
    return t;
  let i = "";
  for (let n = e + 1; n < r; n++)
    U(t.charCodeAt(n)) || (i += t.charAt(n));
  return t.slice(0, e + 1) + i + t.slice(r);
}
function Ie(t) {
  const e = Ut.exec(t);
  if (e) {
    let r = e[0].length;
    for (; r < t.length && E(t.charCodeAt(r)); )
      r++;
    if (t.charAt(r) === "@" && t.indexOf("@", r + 1) < 0)
      return G(t, r);
  }
  const u = t.indexOf("@");
  return u < 0 || t.indexOf("@", u + 1) >= 0 || t.lastIndexOf('"') > u ? t : G(t, u);
}
function Mt(t) {
  const e = t.length;
  let u = 0;
  for (; u < e; ) {
    for (; u < e && E(t.charCodeAt(u)); )
      u++;
    if (u >= e)
      break;
    const r = u;
    let s = u;
    for (; s < e && !E(t.charCodeAt(s)); )
      s++;
    let i = Ce(t, r, s);
    if (i >= 0) {
      let n = -1;
      for (let a = s; a > r; a--)
        if (me(t, a)) {
          n = a;
          break;
        }
      let o = r;
      for (; n >= 0 && i >= 0; ) {
        if (i > o && s > i + 1 && n > i + 1) {
          for (let a = o; a < i; a++)
            if (me(t, a)) {
              if (a > r)
                return a;
              let c = r;
              for (; c > 0 && E(t.charCodeAt(c - 1)); )
                c--;
              return c;
            }
        }
        o = i + 1, i = Ce(t, o, s);
      }
    }
    u = s;
  }
  return -1;
}
function jt(t, e) {
  if (t = Ie(t), !qt.test(t))
    return { address: t, text: e };
  let u;
  const r = t.match(Lt);
  if (r) {
    if (!r[2])
      return { address: t, text: e };
    t = r[1], u = [r[2]];
  } else {
    if (t.indexOf('"') >= 0)
      return { address: t, text: e };
    const s = t.split(/\s+/);
    let i = s.findIndex(Ne);
    if (i < 0 && (i = s.findIndex((n) => It.test(n))), i < 0)
      return { address: t, text: e };
    t = s.splice(i, 1)[0], u = s;
  }
  return {
    address: t,
    text: [e, ...u].filter((s) => s).join(" ")
  };
}
function Ht(t) {
  const e = [];
  let u = "", r = "", s = 0, i = "", n = "", o = !1, a = "", c = !1, l = -1;
  for (let h = 0, d = t.length; h < d; h++) {
    const f = t.charAt(h);
    if (s) {
      f === "\\" && h < d - 1 ? r += t.charAt(++h) : f === "(" ? (s++, r += f) : f === ")" && !--s ? (e.push(r.trim()), r = "", o = n !== "@") : r += f;
      continue;
    }
    if (o && f !== "(" && (o = !1, f !== "@" && f !== "<" && !E(t.charCodeAt(h)) && (u += " ", n = " ")), i) {
      if (f === "\\" && i === '"' && h < d - 1) {
        u += f + t.charAt(++h), n = t.charAt(h);
        continue;
      }
      f === i && (i = "");
    } else if (f === '"')
      i = '"', c = !0;
    else if (f === ":" && l < 0 && a === "@" && !c)
      l = u.length + 1;
    else if (f === "[")
      i = "]";
    else if (f === "(") {
      s = 1;
      continue;
    } else if (f === "<") {
      u = "", n = "", e.length = 0, a = "", c = !1, l = -1;
      continue;
    }
    u += f, n = f, !a && !E(t.charCodeAt(h)) && (a = f);
  }
  return l >= 0 && u.indexOf("@", l) >= 0 && (u = u.slice(l)), s && e.push(r.trim()), { address: u.trim(), comments: e.filter((h) => h) };
}
function Pe(t, e, u) {
  let r = "text", s = {
    address: [],
    comment: [],
    text: [],
    addressControl: [],
    textControl: [],
    textWasQuoted: [],
    // Track which text tokens came from inside quotes
    // For a text run that is a quoted local part followed by the unquoted '@' and domain
    // of an addr-spec, '"user"@example.com', the length of the local part, -1 otherwise
    quotedLocalAt: []
  }, i = !1, n = !1, o = !1, a = 0, c = !0, l, h = !1;
  const d = { address: "", comment: "", text: "" };
  for (l = e; l < u; l++) {
    const p = t.value(l), A = l > e ? t.operatorAt(l - 1) : "", g = l > e && t.noBreak(l - 1);
    if (t.isOperator(l))
      switch (p) {
        case "<":
          r = "address", h = !1, o = !1;
          break;
        case "(":
          r = "comment", h = !1, c = c && De(t.str, a, t.contentStart(l));
          break;
        case '"':
          h = !h, r = "text", o = !1;
          break;
        default:
          r = "text", h = !1, p !== ")" ? o = !1 : a = t.contentEnd(l);
          break;
      }
    else {
      const m = A === '"' && g && l > e + 1 && t.operatorAt(l - 2) === '"', C = n && A === ")" && p.indexOf("@") >= 0, w = !C && o && n && A === ")" && (d.text === "." || p.charAt(0) === ".") && c && De(t.str, a, t.contentStart(l)) || !C && g && s[r].length > 0 && (A !== ")" || d[r] === "@" || p.charAt(0) === "@");
      if (w) {
        const S = s[r].length - 1;
        r === "text" && !h && (i && p.charAt(0) === "@" && (s.quotedLocalAt[S] = s.text[S].length), i = !1), s[r][S] += p, r === "text" && h && (s.textWasQuoted[S] = !0), t.hasControl(l) && r !== "comment" && (s[r === "text" ? "textControl" : "addressControl"][S] = !0);
      } else
        s[r].push(p), r !== "comment" && s[r === "text" ? "textControl" : "addressControl"].push(t.hasControl(l)), r === "text" && (s.textWasQuoted.push(h || m), s.quotedLocalAt.push(m && p.charAt(0) === "@" ? 0 : -1), i = h);
      d[r] = p.charAt(p.length - 1), r === "text" && (n = w && n || !h && p.indexOf("@") >= 0, o = !0, a = t.contentEnd(l), c = !0);
    }
  }
  let f = !1;
  return !s.text.length && s.comment.length && (s.text = s.comment, s.textControl = s.comment.map(() => !1), s.comment = [], f = !0), { data: s, textFromComment: f };
}
function Vt(t, e, u) {
  return F(Pe(t, e, u).data.text.join(" "));
}
function zt(t, e, u) {
  const r = Pe(t, e, u), s = r.data;
  let i = r.textFromComment, n;
  const o = [], a = [];
  let c = !1;
  if (s.address.forEach((g, m) => {
    const C = Ht(g);
    for (const D of C.comments)
      o.push(D);
    C.address && (a.length || (c = s.addressControl[m]), a.push(C.address));
  }), s.address = a, !s.address.length && s.text.length && !i) {
    const g = s.text.map((m) => Ie(m));
    for (n = 0; n < s.text.length; n++) {
      const m = s.quotedLocalAt[n], C = s.textWasQuoted[n] && m >= 0 && Ot.test(s.text[n].slice(m)) ? pe(s.text[n]) : "";
      if (C || !s.textWasQuoted[n] && Ne(g[n])) {
        s.address = [C || g[n]], c = s.textControl[n], s.text.splice(n, 1), s.textWasQuoted.splice(n, 1), s.quotedLocalAt.splice(n, 1), s.textControl.splice(n, 1);
        break;
      }
    }
    if (!s.address.length) {
      for (n = 0; n < s.text.length; n++)
        if (!s.textWasQuoted[n]) {
          const m = g[n], C = Mt(m);
          if (C >= 0) {
            fe.lastIndex = C;
            const D = fe.exec(m);
            if (D) {
              s.address = [D[0].trim()], c = s.textControl[n], s.text[n] = (m.slice(0, C) + " " + m.slice(C + D[0].length)).trim();
              break;
            }
          }
          s.text[n] = s.text[n].trim();
        }
    }
  }
  !s.text.length && s.comment.length && (s.text = s.comment, s.comment = []), s.address.length > 1 && (s.text = s.text.concat(s.address.splice(1)));
  const l = !s.address.length && s.textWasQuoted.some((g) => g);
  let h = s.text.join(" "), d = s.address.join(" ");
  if (!d && ut(h.trim()))
    return { address: "", name: F(h) };
  l && h.indexOf("@") >= 0 && (d = pe(G(h, Re(h))), c = s.textControl.some(Boolean), h = ""), { address: d, text: h } = jt(d, h), !h && o.length && (h = o.join(" "), i = !0);
  let f = d || (i ? "" : h) || "", p = h || d || "";
  f && (c || !d && s.textControl.some(Boolean)) && (p === f && (p = ""), f = "");
  const A = {
    address: f,
    name: F(p)
  };
  return (A.address === p || A.address === A.name) && (A.address.match(/@/) ? A.name = "" : A.address = ""), A;
}
class Gt {
  /**
   * @param str Address field string
   */
  constructor(e) {
    this.str = (e || "").toString(), this.operatorCurrent = "", this.operatorExpecting = "", this.node = -1, this.escaped = !1, this.inDomainLiteral = !1, this.afterAt = !1, this.inGroup = !1, this.innerQuoted = !1, this.innerComment = 0, this.innerLiteral = !1, this.innerEscaped = !1, this.list = new St(this.str), this.operators = {
      '"': '"',
      "(": ")",
      "<": ">",
      ",": "",
      // A group is read in the same pass as the rest of the list, so its ':' only marks
      // where the name ends and its members are tokenized like any other address
      ":": "",
      // Semicolons are not a legal delimiter per the RFC2822 grammar other
      // than for terminating a group, but they are also not valid for any
      // other use in this context.  Given that some mail clients have
      // historically allowed the semicolon as a delimiter equivalent to the
      // comma in their UI, it makes sense to treat them the same as a comma
      // when used outside of a group.
      ";": ""
    };
  }
  /**
   * Tokenizes the original input string
   *
   * @return An array of operator|text tokens
   */
  tokenize() {
    const e = this.str, u = e.length;
    for (let n = 0; n < u; n++)
      this.checkChar(e.charAt(n), n);
    this.closeText(u);
    const r = this.list, s = r.slots;
    let i = 0;
    for (let n = 0, o = r.length; n < o; n++) {
      const a = s[n * 3];
      let c = s[n * 3 + 1], l = s[n * 3 + 2];
      if (a & L) {
        const h = this.cleanValue(c, l, a).trim();
        if (!h)
          continue;
        r.cleaned.set(i, h);
      } else if (!(a & y)) {
        for (; c < l && E(e.charCodeAt(c)); )
          c++;
        for (; l > c && E(e.charCodeAt(l - 1)); )
          l--;
        if (c === l)
          continue;
      }
      s[i * 3] = a, s[i * 3 + 1] = c, s[i * 3 + 2] = l, i++;
    }
    return r.length = i, r;
  }
  /**
   * Ends the text run being collected, if there is one
   *
   * @param end Offset just past its last character
   */
  closeText(e) {
    this.node >= 0 && (this.list.slots[this.node * 3 + 2] = e, this.node = -1);
  }
  /**
   * Rebuilds the value of a text run that is no plain slice of the field, applying the
   * rules checkChar collects characters by: an escaping backslash is dropped, a line break
   * reads as a space and any other control character is left out
   *
   * @param start Offset of the first character of the run
   * @param end Offset just past its last character
   * @param kind Kind and flags of the run
   * @return Value of the run
   */
  cleanValue(e, u, r) {
    const s = this.str, i = (r & he) !== 0;
    let n = (r & de) !== 0, o = "";
    for (let a = e; a < u; a++) {
      const c = s.charAt(a);
      if (i && !n && c === "\\") {
        n = !0;
        continue;
      }
      n = !1, c === `
` ? o += " " : (c.charCodeAt(0) >= 33 || c === " " || c === "	") && (o += c);
    }
    return o;
  }
  /**
   * Checks if a character is an operator or text and acts accordingly
   *
   * @param chr Character from the address field
   * @param i Offset of the character in the field
   */
  checkChar(e, u) {
    !this.escaped && !this.operatorExpecting && (!this.inDomainLiteral && e === "[" && this.afterAt ? this.inDomainLiteral = !0 : this.inDomainLiteral && (e === "]" || e === "," || e === ";") && (this.inDomainLiteral = !1));
    let r = !1;
    if (this.operatorExpecting === ">" ? (r = this.trackInner(e), !r && e === ";" && this.inGroup && (this.closeText(u), this.operatorExpecting = "", this.resetInner())) : this.operatorExpecting === ")" && !this.escaped && (e === "(" ? this.innerComment++ : e === ")" && this.innerComment && (this.innerComment--, r = !0)), !this.escaped) {
      if (e === this.operatorExpecting && !r) {
        const s = this.str.charAt(u + 1);
        this.closeText(u), this.list.push(s && ![" ", "	", "\r", `
`, ",", ";"].includes(s) ? y | qe : y, u, u + 1), e !== ")" && (this.afterAt = !1), this.operatorExpecting = "", this.escaped = !1, this.resetInner();
        return;
      } else if (!this.operatorExpecting && !(this.inDomainLiteral && e === ":") && e in this.operators) {
        this.closeText(u), this.list.push(y, u, u + 1), e === ":" ? this.inGroup = !0 : e === ";" && (this.inGroup = !1), e !== "(" && (this.afterAt = !1), this.operatorExpecting = this.operators[e], this.escaped = !1, this.resetInner();
        return;
      } else if ((this.operatorExpecting === '"' || this.operatorExpecting === ")") && e === "\\") {
        this.escaped = !0, this.node >= 0 && (this.list.slots[this.node * 3] |= L);
        return;
      }
    }
    this.node < 0 && (this.node = this.list.push((this.operatorExpecting === '"' || this.operatorExpecting === ")" ? he : 0) | (this.escaped ? de : 0), u, u)), e === `
` && (e = " ", this.list.slots[this.node * 3] |= L), e.charCodeAt(0) >= 33 || e === " " || e === "	" ? !this.operatorExpecting && e !== " " && e !== "	" && (this.afterAt = e === "@") : this.list.slots[this.node * 3] |= e === "\r" ? L : L | Le, this.escaped = !1;
  }
  /**
   * Tracks the quoted strings, comments and domain literals inside an angle-addr, which its
   * closer must not be read from. A backslash escapes the next character inside a quoted
   * string and a comment. A domain literal opens right after an "@" and ends at the "]".
   * dtext holds the list separators as well, and inside the brackets they never split the
   * list anyway.
   *
   * @param chr Character from the address field
   * @return true while the character sits inside one of them, the one that closes it included
   */
  trackInner(e) {
    return this.innerEscaped ? (this.innerEscaped = !1, !0) : this.innerQuoted ? (e === "\\" ? this.innerEscaped = !0 : e === '"' && (this.innerQuoted = !1), !0) : this.innerComment ? (e === "\\" ? this.innerEscaped = !0 : e === "(" ? this.innerComment++ : e === ")" && this.innerComment--, !0) : this.innerLiteral ? (e === "]" && (this.innerLiteral = !1), !0) : e === '"' ? (this.innerQuoted = !0, !0) : e === "(" ? (this.innerComment = 1, !0) : e === "[" && this.afterAt ? (this.innerLiteral = !0, !0) : (E(e.charCodeAt(0)) || (this.afterAt = e === "@"), !1);
  }
  /**
   * Forgets the nesting collected for the operator that just opened or ended
   */
  resetInner() {
    this.innerQuoted = !1, this.innerComment = 0, this.innerLiteral = !1, this.innerEscaped = !1;
  }
}
function xe(t) {
  const e = [];
  for (let u = t.length - 1; u >= 0; u--) {
    const r = t[u], s = e.length ? e[e.length - 1] : null;
    s && r.address === "" && r.name && !r.group && s.address && s.name ? s.name = r.name + ", " + s.name : e.push(r);
  }
  return e.reverse();
}
function $t(t) {
  const e = new Gt(t).tokenize(), u = [];
  let r = null, s = [], i = 0;
  for (let n = 0, o = e.length; n <= o; n++) {
    const a = n < o ? e.operatorAt(n) : "";
    if (!(n < o && a !== "," && a !== ";" && a !== ":")) {
      if (a === ":") {
        r || (r = { name: Vt(e, i, n), group: [] }, s = []), i = n + 1;
        continue;
      }
      n > i && (r ? s : u).push(zt(e, i, n)), i = n + 1, r && (a === ";" || n === o) && (r.group = xe(s), u.push(r), r = null);
    }
  }
  return xe(u);
}
function V(t, e) {
  return $t(t);
}
function Wt(t) {
  let e = "";
  const u = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", r = new Uint8Array(t), s = r.byteLength, i = s % 3, n = s - i;
  let o, a, c, l, h;
  for (let d = 0; d < n; d = d + 3)
    h = r[d] << 16 | r[d + 1] << 8 | r[d + 2], o = (h & 16515072) >> 18, a = (h & 258048) >> 12, c = (h & 4032) >> 6, l = h & 63, e += u[o] + u[a] + u[c] + u[l];
  return i === 1 ? (h = r[n], o = (h & 252) >> 2, a = (h & 3) << 4, e += u[o] + u[a] + "==") : i === 2 && (h = r[n] << 8 | r[n + 1], o = (h & 64512) >> 10, a = (h & 1008) >> 4, c = (h & 15) << 2, e += u[o] + u[a] + u[c] + "="), e;
}
const Qt = 8192, Kt = /-?(?:\d{1,12}\.\d{1,3}|\d{1,15})/y, Xt = /"((?:[\x20\x21\x23-\x5b\x5d-\x7e]|\\["\\])*)"/y, Yt = /[A-Za-z*][!#$%&'*+\-.^_`|~0-9A-Za-z:/]*/y, Zt = /:[A-Za-z0-9+/=]*:/y, Jt = /\?[01]/y, eu = /@-?\d{1,15}/y, tu = /%"((?:[\x20\x21\x23\x24\x26-\x7e]|%[0-9a-f]{2})*)"/y, uu = /[a-z*][a-z0-9_\-.*]*/y, z = / */y;
function x(t, e) {
  e.lastIndex = t.pos;
  const u = e.exec(t.input);
  return u && (t.pos = e.lastIndex), u;
}
function Ue(t) {
  const e = x(t, Xt);
  return e && e[1].replace(/\\(["\\])/g, "$1");
}
function ru(t) {
  const e = x(t, tu);
  if (!e)
    return !1;
  try {
    return decodeURIComponent(e[1]), !0;
  } catch {
    return !1;
  }
}
function su(t) {
  const e = t.input.charAt(t.pos);
  switch (e) {
    case '"':
      return Ue(t) ?? !1;
    case ":":
      return !!x(t, Zt);
    case "?":
      return !!x(t, Jt);
    case "@":
      return !!x(t, eu);
    case "%":
      return ru(t);
  }
  return !!x(t, e === "-" || e >= "0" && e <= "9" ? Kt : Yt);
}
function nu(t) {
  const e = { input: t, pos: 0 };
  x(e, z);
  const u = Ue(e);
  if (u === null)
    return null;
  const r = /* @__PURE__ */ new Map();
  for (; e.input[e.pos] === ";"; ) {
    e.pos++, x(e, z);
    const s = x(e, uu);
    if (!s)
      return null;
    let i = !0;
    if (e.input[e.pos] === "=" && (e.pos++, i = su(e), i === !1))
      return null;
    r.set(s[0], i);
  }
  return x(e, z), e.pos === e.input.length ? { value: u, params: r } : null;
}
function iu(t) {
  let e;
  try {
    e = new URL(t);
  } catch {
    return !1;
  }
  if (e.origin !== t || !/^([a-z0-9_-]+\.)*[a-z0-9_-]+$|^\[[0-9a-f:.]+\]$/.test(e.hostname))
    return !1;
  const u = /^(localhost|.+\.localhost|127(\.\d+){3}|\[::1\])$/.test(e.hostname);
  return e.protocol === "https:" || e.protocol === "http:" && u;
}
function ou(t) {
  let e;
  for (const s of t)
    if (s.key === "otp-token") {
      if (e)
        return;
      e = s;
    }
  if (!e || e.value.length > Qt)
    return;
  const u = nu(e.value), r = u?.params.get("origin");
  if (!(!u?.value || typeof r != "string" || !iu(r)))
    return { code: u.value, origin: r };
}
function au(t) {
  return !!t && typeof t.getReader == "function";
}
function lu(t) {
  return t instanceof Blob || Object.prototype.toString.call(t) === "[object Blob]";
}
function cu(t) {
  const e = Object.prototype.toString.call(t);
  return e === "[object ArrayBuffer]" || e === "[object SharedArrayBuffer]";
}
const hu = /* @__PURE__ */ new Set(["arraybuffer", "base64", "utf8"]);
function du(t) {
  const e = String(t || "").replace(/[-_\s]/g, "").toLowerCase() || "arraybuffer";
  if (!hu.has(e))
    throw b("EINVALIDOPTION", `Unknown attachment encoding ${e}`);
  return e;
}
function fu(t, e, u) {
  return t.type === "subMessage" ? e === "html" ? kt(t.value) : Tt(t.value) : u ? e === "html" ? Bt(t.value) : wt(t.value) : t.value;
}
const pu = new Uint8Array([10]), Du = 256, Au = 2 * 1024 * 1024, gu = 1e4, mu = 10, Cu = 1e4;
function P(t) {
  if (!t)
    return 0;
  let e = 0;
  for (const u of Array.isArray(t) ? t : [t])
    e += 1 + (u.group ? u.group.length : 0);
  return e;
}
function N(t, e, u, r = 0) {
  if (t == null)
    return e;
  if (typeof t != "number" || !Number.isInteger(t) || t < r)
    throw b("EINVALIDOPTION", `${u} must be a ${r ? "positive" : "non-negative"} integer`);
  return t;
}
function Eu(t) {
  return {
    maxNestingDepth: N(t.maxNestingDepth, Du, "maxNestingDepth"),
    maxHeadersSize: N(t.maxHeadersSize, Au, "maxHeadersSize"),
    // The root part is always counted, so a limit of zero can parse nothing, not even
    // an empty message, and it threw EMAXPARTCOUNT from the constructor, where only
    // EINVALIDOPTION is thrown
    maxPartCount: N(t.maxPartCount, gu, "maxPartCount", 1),
    // A limit of 0 disables inline parsing entirely, so every message/rfc822 part
    // becomes an attachment.
    maxRfc822NestingDepth: N(t.maxRfc822NestingDepth, mu, "maxRfc822NestingDepth"),
    maxForwardedAddresses: N(t.maxForwardedAddresses, Cu, "maxForwardedAddresses")
  };
}
class $ {
  /**
   * Parses a raw email message
   *
   * @param buf Raw email message
   * @param options Parser options
   * @returns The parsed email
   */
  // async so that an invalid option rejects the returned promise instead of throwing
  // synchronously, which would escape a `.catch()` chain
  static async parse(e, u) {
    return new $(u).parse(e);
  }
  constructor(e, u) {
    this.options = e || {}, this.rfc822NestingDepth = u ? u.rfc822NestingDepth + 1 : 0, this.limits = u ? u.limits : Eu(this.options), this.counters = u ? u.counters : { headerSize: 0, partCount: 0, forwardedAddresses: 0 }, this.root = this.currentNode = new ne({ postalMime: this }), this.boundaries = new gt(), this.textContent = {}, this.textMap = /* @__PURE__ */ new Map(), this.textTypes = /* @__PURE__ */ new Set(), this.attachments = [], this.forceRfc822Attachments = !1, this.attachmentEncoding = du(this.options.attachmentEncoding), this.started = !1;
  }
  /** @internal */
  async finalize() {
    await this.root.finalize();
  }
  /** @internal */
  async processLine(e, u, r) {
    const s = this.boundaries.match(e);
    if (s)
      return s.isTerminator ? (await s.node.finalize(!0), this.currentNode = s.node.parentNode || this.root) : (await s.node.finalizeChildNodes(!0), this.currentNode = new ne({
        postalMime: this,
        parentNode: s.node,
        parentMultipartType: s.node.contentType.multipart
      })), r ? this.finalize() : void 0;
    if (this.currentNode.feed(e, u))
      return this.processLine(e, u, r);
    if (r)
      return this.finalize();
  }
  // Reads the next line without its line break. The break itself, the exact bytes between
  // the line and the next one, is returned alongside, because the body decoders write it
  // back out: a part has to keep the line endings it was sent with, see PassThroughDecoder.
  /** @internal */
  readLine() {
    let e = this.readPos, u = this.readPos;
    for (; this.readPos < this.av.length; ) {
      const r = this.av[this.readPos++];
      if (r !== 13 && r !== 10 && (u = this.readPos), r === 10)
        return {
          bytes: new Uint8Array(this.buf, e, u - e),
          lineBreak: this.av.subarray(u, this.readPos),
          done: this.readPos >= this.av.length
        };
    }
    return {
      bytes: new Uint8Array(this.buf, e, u - e),
      lineBreak: pu,
      done: this.readPos >= this.av.length
    };
  }
  // Records a text part or a nested message under the node that selects it
  /** @internal */
  addTextEntry(e, u, r) {
    let s = this.textMap.get(e);
    s || (s = {}, this.textMap.set(e, s));
    const i = s[u] || [];
    s[u] = i, i.push(r), this.textTypes.add(u);
  }
  // Sorts every leaf of the tree into text content, nested messages and attachments.
  // `alternative` is the closest enclosing multipart/alternative, if any: its text parts
  // are collected under the alternative itself, so that the body is assembled from one
  // representation of it rather than from every one. `related` tells whether the part
  // sits inside a multipart/related, where a Content-ID makes it an inline resource
  /** @internal */
  async collectNode(e, u, r) {
    if (e.contentType.multipart)
      e.contentType.multipart === "alternative" ? u = e : e.contentType.multipart === "related" && (r = !0);
    else {
      const s = this.isInlineMessageRfc822(e), i = s && this.rfc822NestingDepth >= this.limits.maxRfc822NestingDepth;
      if (s && !i)
        await this.collectSubMessage(e);
      else if (this.isInlineTextNode(e)) {
        const n = e.contentType.parsed.value === "text/html" ? "html" : "plain";
        this.addTextEntry(u || e, n, { type: "text", value: e.getTextContent() });
      } else e.content && this.collectAttachment(e, e.content, r, i);
    }
    for (let s of e.childNodes)
      await this.collectNode(s, u, r);
  }
  // Parses an inline message/rfc822 part with a nested parser and takes over its text
  // parts and attachments
  /** @internal */
  async collectSubMessage(e) {
    const u = new $({
      // Options that decide how a part is classified stay with the parser that
      // was configured, the limits and their counters come from this parser.
      // Attachments are encoded by the parent parser, so raw buffers are kept here.
      attachmentEncoding: "arraybuffer"
    }, this), r = await u.parse(e.content || new ArrayBuffer(0));
    if (this.counters.forwardedAddresses += P(r.from) + P(r.to) + P(r.cc) + P(r.bcc), this.counters.forwardedAddresses > this.limits.maxForwardedAddresses)
      throw b("EMAXFORWARDEDADDRESSES", `Maximum forwarded address count of ${this.limits.maxForwardedAddresses} addresses exceeded`);
    const s = u.textTypes.has("plain"), i = u.textTypes.has("html");
    (s || !i) && this.addTextEntry(e, "plain", { type: "subMessage", value: r }), i && this.addTextEntry(e, "html", { type: "subMessage", value: r }), u.textMap.forEach((n, o) => {
      this.textMap.set(o, n);
    });
    for (let n of r.attachments)
      this.attachments.push(n);
  }
  /** @internal */
  collectAttachment(e, u, r, s) {
    const i = e.contentDisposition.parsed.params.filename || e.contentType.parsed.params.name || null, n = {
      // An RFC 2231 filename is percent decoded without folding, since the same decoder
      // produces the boundary, so the fold happens here, see foldLineBreaks
      filename: i ? F(Y(i)) : null,
      mimeType: e.contentType.parsed.value,
      disposition: e.contentDisposition.parsed.value || null
    };
    switch (r && e.contentId && !s && (n.related = !0), s && (n.rfc822DepthExceeded = !0), e.contentDescription && (n.description = F(e.contentDescription)), e.contentId && (n.contentId = e.contentId), e.contentType.parsed.value) {
      // Special handling for calendar events
      case "text/calendar":
      case "application/ics": {
        e.contentType.parsed.params.method && (n.method = e.contentType.parsed.params.method.toString().toUpperCase().trim());
        const o = e.getTextContent();
        let a = o.length;
        for (; a > 0 && o.charCodeAt(a - 1) === 10; )
          a--;
        n.content = v.encode(o.slice(0, a) + `
`);
        break;
      }
      // Regular attachments
      default:
        n.content = u;
    }
    this.attachments.push(n);
  }
  // Joins the collected text parts into the plain and html bodies
  /** @internal */
  renderTextContent() {
    const e = {};
    this.textMap.forEach((u) => {
      this.textTypes.forEach((r) => {
        const s = e[r] || [];
        e[r] = s;
        const i = u[r], n = i || u[r === "html" ? "plain" : "html"] || [];
        for (const o of n)
          s.push(fu(o, r, !i));
      });
    }), Object.keys(e).forEach((u) => {
      this.textContent[u] = e[u].join(`
`);
    });
  }
  /** @internal */
  isInlineTextNode(e) {
    if (e.contentDisposition.parsed.value === "attachment")
      return !1;
    switch (e.contentType.parsed.value) {
      case "text/html":
      case "text/plain":
        return !0;
      default:
        return !1;
    }
  }
  /** @internal */
  isInlineMessageRfc822(e) {
    if (this.forceRfc822Attachments || e.contentType.parsed.value !== "message/rfc822")
      return !1;
    const u = e.contentTransferEncoding.encoding;
    return u === "base64" || u === "quoted-printable" ? !1 : (e.contentDisposition.parsed.value || (this.options.rfc822Attachments ? "attachment" : "inline")) === "inline";
  }
  // A delivery status or feedback report carries the offending message as a part. It is
  // evidence rather than content, so it is not inlined into the body of the report
  /** @internal */
  hasReportParts() {
    let e = !1, u = (r) => {
      r.contentType.multipart || ["message/delivery-status", "message/feedback-report"].includes(r.contentType.parsed.value) && (e = !0);
      for (let s of r.childNodes)
        u(s);
    };
    return u(this.root), e;
  }
  /** @internal */
  async resolveStream(e) {
    let u = 0, r = [];
    const s = e.getReader();
    for (; ; ) {
      const { done: o, value: a } = await s.read();
      if (o)
        break;
      if (!ArrayBuffer.isView(a)) {
        const c = b("EINVALIDINPUT", "Stream chunks must be Uint8Array values");
        throw s.cancel(c).catch(() => {
        }), c;
      }
      r.push(new Uint8Array(a.buffer, a.byteOffset, a.byteLength)), u += a.byteLength;
    }
    const i = new Uint8Array(u);
    let n = 0;
    for (let o of r)
      i.set(o, n), n += o.length;
    return i;
  }
  /** @internal */
  async resolveInput(e) {
    let u = e;
    if (au(u) && (u = await this.resolveStream(u)), u = u || new ArrayBuffer(0), typeof u == "string" && (u = v.encode(u)), lu(u) && (u = await X(u)), ArrayBuffer.isView(u))
      return u.buffer.slice(u.byteOffset, u.byteOffset + u.byteLength);
    if (!cu(u))
      throw b("EINVALIDINPUT", "Unsupported email input type");
    return u;
  }
  // Properties are added in the order the output has always had them, so the required
  // ones are filled in below rather than in the literal
  /** @internal */
  buildMessage() {
    const e = this.root.headers, u = {
      headers: e.map((i) => ({
        key: i.key,
        originalKey: i.originalKey,
        value: i.value
      }))
    };
    for (const i of ["from", "sender"]) {
      const n = e.find((o) => o.key === i);
      if (n && n.value) {
        const o = V(n.value);
        o && o.length && (u[i] = o[0]);
      }
    }
    for (const [i, n] of [
      ["delivered-to", "deliveredTo"],
      ["return-path", "returnPath"]
    ]) {
      const o = e.find((a) => a.key === i);
      if (o && o.value) {
        const a = V(o.value);
        a && a.length && a[0].address && (u[n] = a[0].address);
      }
    }
    for (const [i, n] of [
      ["to", "to"],
      ["cc", "cc"],
      ["bcc", "bcc"],
      ["reply-to", "replyTo"]
    ]) {
      const o = [];
      for (const a of e)
        if (a.key === i && a.value)
          for (const c of V(a.value))
            o.push(c);
      o.length && (u[n] = o);
    }
    for (const [i, n] of [
      ["subject", "subject"],
      ["message-id", "messageId"],
      ["in-reply-to", "inReplyTo"],
      ["references", "references"]
    ]) {
      const o = e.find((a) => a.key === i);
      o && o.value && (u[n] = F(o.value));
    }
    let r = e.find((i) => i.key === "date");
    if (r) {
      let i = new Date(r.value);
      u.date = i.toString() === "Invalid Date" ? r.value : i.toISOString();
    }
    const s = ou(e);
    return s && (u.otp = s), this.textContent.html && (u.html = this.textContent.html), this.textContent.plain && (u.text = this.textContent.plain), u.attachments = this.attachments, u.headerLines = this.root.rawHeaderLines.slice(), u;
  }
  // Every attachment holds binary content at this point, since nested parsers are
  // created with the arraybuffer encoding. The string check narrows the public content
  // type rather than handling a reachable case
  /** @internal */
  encodeAttachments() {
    switch (this.attachmentEncoding) {
      case "arraybuffer":
        break;
      case "base64":
        for (let e of this.attachments)
          e.content && typeof e.content != "string" && (e.content = Wt(e.content), e.encoding = "base64");
        break;
      case "utf8": {
        let e = new TextDecoder("utf8");
        for (let u of this.attachments)
          u.content && typeof u.content != "string" && (u.content = e.decode(u.content), u.encoding = "utf8");
        break;
      }
    }
  }
  /**
   * Parses a raw email message. A parser instance can be used once
   *
   * @param buf Raw email message
   * @returns The parsed email
   */
  async parse(e) {
    if (this.started)
      throw b("EPARSERREUSED", "Can not reuse parser, create a new PostalMime object");
    for (this.started = !0, this.buf = await this.resolveInput(e), this.av = new Uint8Array(this.buf), this.readPos = 0; this.readPos < this.av.length; ) {
      const r = this.readLine();
      await this.processLine(r.bytes, r.lineBreak, r.done);
    }
    this.forceRfc822Attachments = !!this.options.forceRfc822Attachments || this.hasReportParts(), await this.collectNode(this.root, !1, !1), this.rfc822NestingDepth === 0 && this.renderTextContent();
    const u = this.buildMessage();
    return this.encodeAttachments(), u;
  }
}
export {
  V as addressParser,
  F as decodeWords,
  $ as default
};
