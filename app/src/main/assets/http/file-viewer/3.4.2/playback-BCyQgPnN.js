import { p as Kt, m as Zt } from "./pptx-CX_QSYAO.js";
var Gt = { left: "inset(0 0 0 100%)", right: "inset(0 100% 0 0)", up: "inset(100% 0 0 0)", down: "inset(0 0 100% 0)" }, Lt = { left: [1, 0], right: [-1, 0], up: [0, 1], down: [0, -1] }, G = (i) => Math.round(i * 1e4) / 100 + "%", _ = (i, t) => G(i) + " " + G(t), V = (i) => Math.min(1, Math.max(0, i)), at = (i) => (i + 1) * 73 % 101 / 101;
function L(i, t) {
  let e = ["0% 0%"];
  for (let r = 0; r < i; r++) {
    let a = t(r);
    e.push(...a, a[0], "0% 0%");
  }
  return "polygon(" + e.join(",") + ")";
}
function j(i, t, e, r) {
  return [_(i, t), _(i + e, t), _(i + e, t + r), _(i, t + r)];
}
function F(i, t) {
  return Array.from({ length: i + 1 }, (e, r) => ({ clipPath: t(r / i) }));
}
function Jt(i, t, e, r) {
  let a = Math.max(2, Math.ceil(12 / i));
  return F(16, (n) => L(i, (s) => {
    let l = ["50% 50%"];
    for (let f = 0; f <= a; f++) {
      let o = (f / a - (t ? 0.5 : 0)) * n * (e !== r ? -1 : 1), c = 2 * Math.PI * (s + o) / i + (t && r ? Math.PI : 0);
      l.push(_(0.5 + 0.78 * Math.sin(c), 0.5 - 0.78 * Math.cos(c)));
    }
    return l;
  }));
}
function te(i, t, e) {
  let r = (a) => {
    let n = a / 2, s = 0.5 - n, l = 0.5 + n;
    return i === "barn" ? e ? j(s, 0, a, 1) : j(0, s, 1, a) : i === "diamond" ? [_(0.5, 0.5 - a), _(0.5 + a, 0.5), _(0.5, 0.5 + a), _(0.5 - a, 0.5)] : i === "plus" ? [[s, 0], [l, 0], [l, s], [1, s], [1, l], [l, l], [l, 1], [s, 1], [s, l], [0, l], [0, s], [s, s]].map(([f, o]) => _(f, o)) : i === "circle" ? Array.from({ length: 32 }, (f, o) => {
      let c = o * Math.PI / 16;
      return _(0.5 + a * 0.72 * Math.cos(c), 0.5 + a * 0.72 * Math.sin(c));
    }) : j(s, s, a, a);
  };
  return t ? F(1, (a) => {
    let n = r(1 - a);
    return "polygon(evenodd, 0% 0%,100% 0%,100% 100%,0% 100%,0% 0%," + n.concat(n[0]).join(",") + ")";
  }) : F(1, (a) => "polygon(" + r(a).join(",") + ")");
}
function ee(i, t) {
  let e = t.includes("vert") || t === "down";
  if (i === "checkerboard") return F(1, (n) => L(42, (s) => {
    let l = Math.floor(s / 7), f = (s % 7 - 1 + l % 2 / 2) / 6, o = V(f), c = V(f + n / 6) - o;
    return e ? j(l / 6, o, 1 / 6, c) : j(o, l / 6, c, 1 / 6);
  }));
  if (i === "dissolve") return F(8, (n) => L(96, (s) => {
    let l = V((n - at(s) * 0.75) * 4);
    return j((s % 12 + (1 - l) / 2) / 12, (Math.floor(s / 12) + (1 - l) / 2) / 8, l / 12, l / 8);
  }));
  if (i === "strips") {
    let n = t.includes("left") || t.includes("l"), s = t.includes("up") || t.includes("u");
    return F(10, (l) => L(12, (f) => {
      let o = V(2 * l - f / 11);
      return j(n ? 1 - o : 0, (s ? 11 - f : f) / 12, o, 1 / 12);
    }));
  }
  let r = i === "randombar", a = r ? 32 : 6;
  return F(r ? 8 : 1, (n) => L(a, (s) => {
    let l = r ? V(4 * n - at(s) * 3) : n;
    return e ? j(s / a, 0, l / a, 1) : j(0, s / a, 1, l / a);
  }));
}
function Rt(i, t, e, r) {
  let a = t.includes("vertical");
  switch (i) {
    case "flash":
      return [{ opacity: 0 }, { opacity: 1, offset: 0.14 }, { opacity: 0.15, offset: 0.48 }, { opacity: 1 }];
    case "random": {
      let n = ["blinds", "checkerboard", "circle", "wipe", "wheel", "dissolve"];
      return Rt(n[Math.floor(Math.random() * n.length)], t, e, r);
    }
    case "wipe":
      return [{ clipPath: Gt[e] }, { clipPath: "inset(0)" }];
    case "wheel":
    case "wedge": {
      let n = parseInt(t, 10);
      return Jt([1, 2, 3, 4, 8].includes(n) ? n : 1, i === "wedge", t.endsWith("reverse"), r);
    }
    case "slide":
    case "stretch": {
      let n = t.includes("bottom") ? "up" : t.includes("top") ? "down" : t.includes("right") ? "left" : t.includes("left") ? "right" : e, [s, l] = Lt[n];
      return i === "slide" ? [{ translate: G(s) + " " + G(l) }, { translate: "0% 0%" }] : [{ scale: s ? "0 1" : "1 0", translate: G(s / 2) + " " + G(l / 2) }, { scale: "1 1", translate: "0% 0%" }];
    }
    case "circle":
    case "box":
    case "diamond":
    case "plus":
    case "barn":
      return te(i, t.startsWith("in") !== r, a);
    case "strips":
    case "checkerboard":
    case "blinds":
    case "randombar":
    case "dissolve":
      return ee(i, t);
    case "pixelate":
      return [{ filter: "blur(14px)", opacity: 0 }, { filter: "blur(0px)", opacity: 1 }];
    case "image":
    case "fade":
      return [{ opacity: 0 }, { opacity: 1 }];
  }
}
function ie(i, t) {
  let e = (r, a) => _(t ? 1 - r : r, a);
  if (i === "ripple") return F(10, (r) => L(1, () => Array.from({ length: 48 }, (a, n) => {
    let s = n * Math.PI / 24, l = 0.74 * r + 0.04 * Math.sin(r * Math.PI) * Math.sin(8 * s - 12 * r);
    return e(0.5 + l * Math.cos(s), 0.5 + l * Math.sin(s));
  })));
  if (i === "curtains" || i === "drape") {
    let r = (a, n) => Array.from({ length: 17 }, (s, l) => {
      let f = (n > 0 ? l : 16 - l) / 16, o = Math.sin(a * Math.PI) * (0.04 * Math.cos(f * Math.PI * 8) + 0.12 * (f - 0.5));
      return i === "curtains" ? e(0.5 + n * 0.5 * V(a + o), f) : e(f, n > 0 ? 0 : V(a + o));
    });
    return F(6, (a) => L(1, () => [...r(a, 1), ...r(a, -1)]));
  }
  if (i === "shred" || i === "wind") {
    let r = i === "shred" ? 26 : 12;
    return F(6, (a) => L(r, (n) => {
      let s = V(a * 1.6 - 0.6 * at(n)), l = n / r, f = (n + 1) / r, o = V(s + (i === "wind" ? 0.25 : 0.04) * Math.sin(Math.PI * s));
      return [e(0, l), e(s, l), e(o, (l + f) / 2), e(s, f), e(0, f)];
    }));
  }
  if (i === "fracture") {
    let r = (a) => {
      let n = a % 24 / 6;
      return [V(Math.min(n, 3 - n)), V(Math.min(n - 1, 4 - n))];
    };
    return F(6, (a) => L(24, (n) => {
      let s = r(n), l = r(n + 1), f = [0.42, 0.47], o = V(2 * a - at(n)), [c, u] = f.map((d, p) => (d + s[p] + l[p]) / 3);
      return [s, l, f].map(([d, p]) => e(c + o * (d - c), u + o * (p - u)));
    }));
  }
  if (i === "honeycomb") {
    let r = [[-2, 0], [-1, -1], [1, -1], [2, 0], [1, 1], [-1, 1]];
    return F(5, (a) => L(63, (n) => {
      let s = n % 9, l = Math.floor(n / 9), f = V(2 * a - (s + l) / 14);
      return r.map(([o, c]) => e((s + o * f / 3) / 8, (l + (s % 2 + c * f) / 2) / 6));
    }));
  }
  return F(6, (r) => L(60, (a) => {
    let n = V(r * 2.5 - at(a) * 1.5), s = (1 - n) * Math.PI / 2, l = Math.cos(s) * n / 2, f = Math.sin(s) * n / 2;
    return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([o, c]) => e((a % 10 + 0.5 + o * l - c * f) / 10, (Math.floor(a / 10) + 0.5 + o * f + c * l) / 6));
  }));
}
var tt = /* @__PURE__ */ new Map();
function jt(i, t) {
  let e = tt.get(i);
  return e || (e = t(), tt.size >= 32 && tt.delete(tt.keys().next().value), tt.set(i, e)), e;
}
function W(i, t = "", e = "left", r = !1) {
  return jt([i, t, e, r].join(":"), () => Rt(i, t, e, r));
}
function ae(i, t) {
  return jt(i + ":" + t, () => ie(i, t));
}
var it = /* @__PURE__ */ new WeakMap();
function re(i) {
  let t = i.createElement("canvas");
  t.width = 128, t.height = 1600;
  let e = t.getContext("2d");
  if (!e) return;
  let r = e.createImageData(128, t.height), a = 8192, n = new Uint8Array(a), s = new Uint16Array(25), l = 1;
  for (let c = 0; c < a; c++) {
    l = Math.imul(l, 1664525) + 1013904223;
    let u = (l >>> 24) + (l >>> 16 & 255) + (l >>> 8 & 255);
    n[c] = 1 + Math.floor(u * 24 / 768), s[n[c]]++;
  }
  let f = Math.round(0.4 * 255), o = 0;
  for (let c = 1; c <= 24; c++) {
    o += s[c];
    let u = Math.round((255 - f) * o / a);
    for (let d = 0; d < a; d++) r.data[4 * (c * a + d) + 3] = u + (n[d] <= c ? f : 0);
  }
  return e.putImageData(r, 0, 0), t;
}
function Pt(i, t) {
  if (!t.startsWith("data:image/png;")) return;
  let e = ["0% 0%", "0% 100%"].map((r) => ({ maskImage: 'url("' + t + '")', maskRepeat: "no-repeat", maskPosition: r, maskSize: "100% 2500%", easing: "steps(24, end)" }));
  return it.set(i, e), e;
}
function Ct(i, t = !1) {
  var e, r;
  let a = i.defaultView;
  if (!(!((r = (e = a?.CSS) === null || e === void 0 ? void 0 : e.supports) === null || r === void 0) && r.call(e, "mask-position", "0% 100%"))) return;
  let n = it.get(i);
  if (n || t && n === null) return n ?? void 0;
  try {
    let s = re(i);
    if (!s) return;
    if (!t) return Pt(i, s.toDataURL());
    it.set(i, null), s.toBlob((l) => {
      if (!l || it.get(i)) return;
      let f = new a.FileReader();
      f.onload = () => {
        typeof f.result == "string" && !it.get(i) && Pt(i, f.result);
      }, f.readAsDataURL(l);
    });
  } catch {
    return;
  }
}
function ne(i, t) {
  var e, r;
  let a = t, n = i.offsetWidth || 1, s = i.offsetHeight || 1, l = parseFloat(a.style.width) || a.offsetWidth || 1, f = parseFloat(a.style.height) || a.offsetHeight || 1, o = (parseFloat(a.style.left) || a.offsetLeft || 0) + l / 2, c = (parseFloat(a.style.top) || a.offsetTop || 0) + f / 2;
  if (!((e = a.parentElement) === null || e === void 0) && e.hasAttribute("data-pptx-playback-text")) for (let d = a.offsetParent; d && d !== i && i.contains(d); d = d.offsetParent) o += d.offsetLeft, c += d.offsetTop;
  let u = (r = /rotate\(([-.\d]+)deg\)/.exec(a.style.transform)) === null || r === void 0 ? void 0 : r[1];
  return { width: n, height: s, x: o, y: c, w: l, h: f, rotation: Number(u) || 0 };
}
var zt = { abs: Math.abs, acos: Math.acos, asin: Math.asin, atan: Math.atan, ceil: Math.ceil, cos: Math.cos, cosh: Math.cosh, deg: (i) => i * 180 / Math.PI, exp: Math.exp, floor: Math.floor, ln: Math.log, rad: (i) => i * Math.PI / 180, rand: (i) => i * Math.random(), sin: Math.sin, sinh: Math.sinh, sqrt: Math.sqrt, tan: Math.tan, tanh: Math.tanh };
function vt(i, t, e) {
  var r;
  if (typeof i == "number") return Number.isFinite(i) ? i : void 0;
  if (i.length > 128) return;
  let a = i.replace(/\s/g, "").replace(/#?\bppt_[xywhr]\b/g, (d) => "#" + d.replace("#", "")), n = { "#ppt_x": t.x / t.width, "#ppt_y": t.y / t.height, "#ppt_w": t.w / t.width, "#ppt_h": t.h / t.height, "#ppt_r": (r = t.rotation) !== null && r !== void 0 ? r : 0 }, s = 0;
  function l() {
    var d, p;
    let h = a[s];
    if (h === "$" && e !== void 0) return s++, e;
    let g = (d = /^([a-z]+)\(/.exec(a.slice(s))) === null || d === void 0 ? void 0 : d[1];
    if (g) {
      s += g.length + 1;
      let w = c();
      if (g === "min" || g === "max") {
        if (a[s++] !== ",") return NaN;
        let m = c();
        return a[s++] === ")" ? Math[g](w, m) : NaN;
      }
      return a[s++] !== ")" ? NaN : Object.prototype.hasOwnProperty.call(zt, g) ? zt[g](w) : NaN;
    }
    if (a.startsWith("pi", s)) return s += 2, Math.PI;
    if (h === "e") return s++, Math.E;
    if (h === "+" || h === "-") return s++, (h === "-" ? -1 : 1) * l();
    if (h === "(") {
      s++;
      let w = c();
      return a[s++] === ")" ? w : NaN;
    }
    let b = /^(?:#ppt_[xywhr]|(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)/i.exec(a.slice(s));
    return b ? (s += b[0].length, (p = n[b[0]]) !== null && p !== void 0 ? p : Number(b[0])) : NaN;
  }
  function f() {
    let d = l();
    return a[s] !== "^" ? d : (s++, d ** f());
  }
  function o() {
    let d = f();
    for (; a[s] === "*" || a[s] === "/" || a[s] === "%"; ) {
      let p = a[s++], h = f();
      d = p === "*" ? d * h : p === "/" ? d / h : d % h;
    }
    return d;
  }
  function c() {
    let d = o();
    for (; a[s] === "+" || a[s] === "-"; ) {
      let p = a[s++], h = o();
      d += p === "+" ? h : -h;
    }
    return d;
  }
  let u = c();
  if (s === a.length && Number.isFinite(u) && Math.abs(u) <= 36e3) return u;
}
function It(i, t, e) {
  var r;
  let a = (n) => Math.min(100, Math.max(-100, n));
  switch (i) {
    case "ppt_x":
      return { translate: a(t - e.x / e.width) * e.width + "px 0px", composite: "add" };
    case "ppt_y":
      return { translate: "0px " + a(t - e.y / e.height) * e.height + "px", composite: "add" };
    case "ppt_w":
      return { transform: "scaleX(" + a(t * e.width / e.w) + ")", composite: "add" };
    case "ppt_h":
      return { transform: "scaleY(" + a(t * e.height / e.h) + ")", composite: "add" };
    case "ppt_r":
    case "style.rotation":
      return { rotate: t + "deg" };
    case "xskew":
    case "yskew":
      return { transform: "skew" + (i === "xskew" ? "X" : "Y") + "(" + t + "deg)", composite: "add" };
    case "xshear":
    case "yshear":
      return { transform: "skew" + (i === "xshear" ? "X" : "Y") + "(" + Math.atan(t) + "rad)", composite: "add" };
    case "scaleX":
    case "scaleY":
      return { transform: i + "(" + a(t) + ")", composite: "add" };
    case "style.opacity":
      return { opacity: Math.max(0, Math.min(1, t)) };
    case "style.fontSize":
      return { fontSize: Math.max(0, Math.min(4096, ((r = e.fontSize) !== null && r !== void 0 ? r : 16) * t)) + "px" };
  }
}
var Nt = /[MLCQHVZE]|[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi;
function le(i, t, e) {
  var r;
  if (!(t.width > 0 && t.height > 0) || !i || i.length > 16384 || i.replace(Nt, "").replace(/[\s,]/g, "")) return [];
  let a = (r = i.match(Nt)) !== null && r !== void 0 ? r : [], n = 0, s = "", l = 0, f = [0, 0], o = f, c = [];
  function u(d, p = !1) {
    p || (l += Math.hypot((d[0] - f[0]) / t.width, (d[1] - f[1]) / t.height)), c.push({ x: d[0], y: d[1], length: l }), f = d;
  }
  for (; n < a.length; ) {
    if (c.length > 768) return [];
    /^[a-z]$/i.test(a[n]) && (s = a[n++]);
    let d = s.toUpperCase(), p = s !== d;
    if (d === "E") {
      if (n !== a.length) return [];
      break;
    }
    if (d === "Z") {
      u(o), s = "";
      continue;
    }
    if (!s || !c.length && d !== "M") return [];
    let h = (b) => {
      let w = Number(a[n++]);
      if (!Number.isFinite(w) || Math.abs(w) > 100) return NaN;
      let m = b ? t.height : t.width, v = e ? 0 : b ? t.y : t.x;
      return w * m + (p ? f[b] : -v);
    }, g = () => [h(0), h(1)];
    if (d === "M") o = g(), u(o, !0), s = p ? "l" : "L";
    else if (d === "L") u(g());
    else if (d === "H") u([h(0), f[1]]);
    else if (d === "V") u([f[0], h(1)]);
    else if (d === "C" || d === "Q") {
      let b = f, w = g(), m = g(), v = d === "C" ? g() : m, y = (M, P, T) => Math.hypot(M[0] - 2 * P[0] + T[0], M[1] - 2 * P[1] + T[1]), x = d === "Q" ? y(b, w, m) / 3 : Math.max(y(b, w, m), y(w, m, v));
      if (!Number.isFinite(x)) return [];
      let C = x < 1e-8 ? 1 : Math.min(48, 2 * Math.ceil(Math.sqrt(x) / 2));
      for (let M = 1; M <= C; M++) {
        let P = M / C, T = 1 - P, Y = (q) => d === "Q" ? T * T * b[q] + 2 * T * P * w[q] + P * P * m[q] : T ** 3 * b[q] + 3 * T * T * P * w[q] + 3 * T * P * P * m[q] + P ** 3 * v[q];
        u([Y(0), Y(1)]);
      }
    } else return [];
    if (!Number.isFinite(f[0]) || !Number.isFinite(f[1])) return [];
  }
  return !l || c.length > 768 ? [] : c.map(({ x: d, y: p, length: h }) => ({ translate: d.toFixed(3) + "px " + p.toFixed(3) + "px", offset: h / l }));
}
function se(i, t) {
  var e;
  switch (i.kind) {
    case "motion":
      return le(i.path, t, i.origin === "layout");
    case "move":
      return [{ translate: i.x * t.width + "px " + i.y * t.height + "px" }, { translate: "0px 0px" }];
    case "scale":
      return [i.from, i.to].map((r) => ({ scale: r.join(" ") }));
    case "rotate":
      return [i.from, i.to].map((r) => ({ rotate: r + "deg" }));
    case "numeric": {
      let r = [];
      for (let [a, n] of i.values.entries()) {
        let s = vt(n.value, t);
        if (s === void 0) return [];
        let l = i.values[a + 1];
        if (n.formula && l) {
          let f = vt(l.value, t);
          if (f === void 0 || r.length > 256) return [];
          let o = Math.min(48, Math.max(8, Math.ceil(i.duration * (l.offset - n.offset) / 25)));
          for (let c = 0; c <= o; c++) {
            let u = c / o, d = vt(n.formula, t, s + (f - s) * u);
            if (d === void 0) return [];
            r.push({ ...It(i.property, d, t), offset: n.offset + (l.offset - n.offset) * u });
          }
          continue;
        }
        !((e = i.values[a - 1]) === null || e === void 0) && e.formula || r.push({ ...It(i.property, s, t), offset: n.offset, ...i.discrete ? { easing: "steps(1, end)" } : {} });
      }
      return r;
    }
    default:
      return [];
  }
}
var rt = (i) => Math.max(0, Math.min(1, i));
function yt(i) {
  var t;
  let e = /^#([\da-f]{6})$/i.exec(i);
  if (e) return { rgb: [0, 2, 4].map((a) => parseInt(e[1].slice(a, a + 2), 16) / 255), alpha: 1 };
  let r = /^rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)\s*(?:[,/]\s*([\d.]+))?\s*\)$/.exec(i);
  if (r) return { rgb: r.slice(1, 4).map((a) => rt(Number(a) / 255)), alpha: rt(Number((t = r[4]) !== null && t !== void 0 ? t : 1)) };
}
function Et([i, t, e]) {
  let r = Math.max(i, t, e), a = Math.min(i, t, e), n = r - a, s = (r + a) / 2;
  return [((n ? r === i ? (t - e) / n : r === t ? (e - i) / n + 2 : (i - t) / n + 4 : 0) * 60 + 360) % 360, n === 0 ? 0 : n / (1 - Math.abs(2 * s - 1)), s];
}
function oe([i, t, e], r) {
  return "hsl(" + i + " " + rt(t) * 100 + "% " + rt(e) * 100 + "%" + (r < 1 ? " / " + r : "") + ")";
}
function Tt(i, t) {
  let e = i.map((r) => Math.round(rt(r) * 255)).join(",");
  return t < 1 ? "rgba(" + e + "," + t + ")" : "rgb(" + e + ")";
}
function ce(i, t) {
  var e;
  let r = (e = i.from) !== null && e !== void 0 ? e : t, a = yt(r);
  if (r === "none" && i.to) {
    let c = yt(i.to);
    if (c) return [{ [i.property]: Tt(c.rgb, 0) }, { [i.property]: i.to }];
  }
  if (i.to && i.space !== "hsl") return [{ [i.property]: r }, { [i.property]: i.to }];
  if (!a) return i.to ? [{ [i.property]: r }, { [i.property]: i.to }] : [];
  if (i.by && "rgb" in i.by) {
    let c = i.by.rgb;
    return [a.rgb, a.rgb.map((u, d) => u + c[d])].map((u) => ({ [i.property]: Tt(u, a.alpha) }));
  }
  let n = Et(a.rgb), s, l = 0;
  if (i.by && "hsl" in i.by) {
    let [c, u, d] = i.by.hsl, p = c;
    i.space === "hsl" && c !== 0 && (Math.abs(c) === 360 ? p = i.counterClockwise ? -360 : 360 : (i.counterClockwise ? c > 0 : c < 0) && (p += c > 0 ? -360 : 360)), s = [p, u, d];
  } else if (i.to) {
    let c = yt(i.to);
    if (!c) return [];
    let u = Et(c.rgb);
    l = c.alpha - a.alpha, n[1] < 1e-4 && (n[0] = u[0]), u[1] < 1e-4 && (u[0] = n[0]);
    let d = (u[0] - n[0] + 360) % 360;
    i.counterClockwise && d > 0 && (d -= 360), s = [d, u[1] - n[1], u[2] - n[2]];
  }
  if (!s) return [];
  let f = s, o = Math.max(1, Math.ceil(Math.abs(f[0]) / 15));
  return Array.from({ length: o + 1 }, (c, u) => ({ offset: u / o, [i.property]: oe(n.map((d, p) => d + f[p] * u / o), a.alpha + l * (u / o)) }));
}
var kt = class {
  constructor() {
    this.byParagraph = /* @__PURE__ */ new Map(), this.restore = [], this.remaining = 768;
  }
  groups(i, t, e = !1) {
    var r, a, n;
    let s = t.characters, l = t.iterate;
    if (l?.delay === 0 && t.animateBackground && !s && !t.paragraphs && !t.part && (t.kind === "motion" && t.origin === "layout" || (t.kind === "show" || t.kind === "hide") && t.effect === "dissolve")) return [i];
    let f = i.flatMap((u) => u.matches(".slide-prgrph") ? [u] : Array.from(u.querySelectorAll(":scope > .slide-prgrph")));
    if (!s && l?.type === "el") return (l.backwards ? f.reverse() : f).map((u) => [u]);
    let o = [], c = 0;
    for (let u of f) {
      let d = this.units(u, e && !s && l?.type === "wd");
      if (!d.length && u.textContent) return s ? [] : [i];
      l?.type === "wd" && d.length && !d[0].word && this.markWords(u, d);
      let p = -1;
      for (let h of d) s && (h.end + c <= s[0] || h.start + c > s[1]) || l && /^\s+$/.test((r = h.element.textContent) !== null && r !== void 0 ? r : "") || (l?.type === "wd" && p === h.word ? o[o.length - 1].push(h.element) : o.push([h.element]), p = h.word);
      c += ((n = (a = d[d.length - 1]) === null || a === void 0 ? void 0 : a.end) !== null && n !== void 0 ? n : 0) + 1;
    }
    return l ? l.backwards ? o.reverse() : o : [o.flat()];
  }
  wordEnds(i) {
    var t;
    let e = Intl.Segmenter;
    !this.words && e && (this.words = new e(void 0, { granularity: "word" }));
    let r = this.words ? this.words.segment(i) : i.matchAll(/\S+|\s+/gu), a = [];
    for (let n of r) a.push(((t = n.index) !== null && t !== void 0 ? t : 0) + ("segment" in n ? n.segment : n[0]).length);
    return a;
  }
  markWords(i, t) {
    var e, r;
    let a = (e = i.querySelector("[data-office-paragraph]")) !== null && e !== void 0 ? e : i, n = 0, s = 0;
    for (let l of this.wordEnds((r = a.textContent) !== null && r !== void 0 ? r : "")) for (s++; n < t.length && t[n].start < l; ) t[n++].word = s;
  }
  units(i, t) {
    var e, r;
    let a = this.byParagraph.get(i);
    if (a) return a;
    let n = (e = i.querySelector("[data-office-paragraph]")) !== null && e !== void 0 ? e : i, s = n.ownerDocument, l = [];
    this.byParagraph.set(i, l);
    let f = (r = n.textContent) !== null && r !== void 0 ? r : "";
    if (f.length > this.remaining) return l;
    let o = s.createTreeWalker(n, 4), c = [];
    for (let g = o.nextNode(); g; g = o.nextNode()) c.push(g);
    let u = Intl.Segmenter, d = t ? this.wordEnds(f) : void 0;
    !d && !this.segmenter && u && (this.segmenter = new u(void 0, { granularity: "grapheme" }));
    let p = 0, h = 0;
    for (let g of c) {
      if (!g.data) continue;
      let b = s.createElement("span");
      b.dataset.pptxPlaybackText = "";
      let w = (m) => {
        let v = s.createElement("span");
        v.textContent = m, /^\s+$/.test(m) || (v.style.display = "inline-block"), b.appendChild(v), l.push({ element: v, start: p, end: p + m.length, word: d ? h + 1 : 0 }), p += m.length;
      };
      if (d) {
        let m = p, v = m + g.length;
        for (; h < d.length && d[h] <= v; ) w(g.data.slice(p - m, d[h] - m)), h++;
        p < v && w(g.data.slice(p - m));
      } else if (this.segmenter) for (let m of this.segmenter.segment(g.data)) w(m.segment);
      else for (let m of g.data) w(m);
      g.replaceWith(b), this.restore.push(() => b.replaceWith(g));
    }
    return this.remaining -= t ? f.length : l.length, l;
  }
  destroy() {
    for (let i of this.restore) i();
    this.restore.length = 0, this.byParagraph.clear();
  }
};
function de(i, t) {
  if (t.kind === "diagram") return i.flatMap((o) => Array.from(o.querySelectorAll("[data-pptx-dgm]")).filter((c) => {
    var u;
    return (u = c.getAttribute("data-pptx-dgm")) === null || u === void 0 ? void 0 : u.split(" ").includes(t.model);
  }));
  let { grid: e, category: r, series: a } = t, n = (o) => i.flatMap((c) => Array.from(c.querySelectorAll(o)));
  if (e) return n(".bb-axis,.bb-grid,.bb-legend,.pptx-chart-legend,.bb-title");
  if (a === void 0 && r === void 0) return n(".bb-target");
  let s = a === void 0 ? ".bb-target" : ".bb-target-fv-s" + a, l = a === void 0 || a === 0;
  if (r === void 0) return n(s + (l ? ',.bb-target[class*="bb-target-fv-c"]' : ""));
  let f = ["bar", "circle", "text"].map((o) => s + " .bb-" + o + "-" + r);
  return l && f.push(".bb-target-fv-c" + r), n(f.join(","));
}
var Wt = /* @__PURE__ */ new Set(["cube", "rotate", "prism", "orbit", "flip", "prestige", "switch", "gallery", "conveyor", "ferris", "fallOver"]), $ = Math.PI / 180;
function ue(i, t, e) {
  let r = i.direction !== "up" && i.direction !== "down", a = r ? t : e, n = i.direction === "right" || i.direction === "down" ? -1 : 1, s = i.effect === "prism" && i.inverted && !i.content, l = i.effect === "fallOver" ? e * 1.38 : i.effect === "flip" ? a * 0.94 : i.effect === "gallery" ? a * 1.28 : s && r ? a * 0.96 : Math.max(t, e) * 1.62, f = 4 / 9, o = i.effect === "flip" ? 18 : i.effect === "gallery" ? 24 : 12, c = (u) => {
    let d = [];
    for (let p = 0; p <= o; p++) {
      let h = p / o, g = Math.PI * h / 2, b = Math.sin(g), w = Math.cos(g), m = 0, v = 0, y = 0, x = 0, C = 0, M = 1, P = 1;
      switch (i.effect) {
        case "prism":
        case "cube":
        case "orbit":
        case "rotate": {
          let S = i.inverted || i.effect === "orbit" ? -1 : 1, z = i.content || i.effect === "orbit" || i.effect === "rotate", I = u ? w : b;
          if (i.inverted && !z) {
            let N = r ? h : h * h * (3 - 2 * h), E = Math.sin(N * Math.PI), O = u ? 1 - N : N;
            x = (u ? -1 : 1) * (r ? 59 * O ** 1.12 : 90 * O);
            let R = Math.abs(x) * $, D = Math.cos(R) / 2, B = (r ? 0.017 + 0.03 * (1 - E) ** 2 : 0.023) * Math.min(1, 4 * E), H = r ? Math.max(-0.5, Math.min(0.5, (0.5 - N) * (1 + 0.26 * (1 - E)) - 0.012 * E)) : (0.5 - N) * (1 - 0.12 * E), X = 1 + (r ? 0.72 : 0.34) * E ** (r ? 1.75 : 0.84);
            y = Math.sin(R) * a * 0.5 - l * (X - 1), m = (H * X + (u ? 1 : -1) * (D + B * X)) * a;
            break;
          }
          m = (u ? 1 : -1) * I / 2 * a, y = -I * a / 2, S < 0 ? y += Math.sin(Math.PI * h) * a * 0.18 : z && (y += Math.sin(Math.PI * h) * a * 0.23), x = (u ? 90 - 90 * h : -90 * h) * S;
          break;
        }
        case "gallery":
        case "conveyor":
        case "ferris": {
          let S = u ? 1 - h : h, z = u ? 1 : -1;
          if (i.effect === "ferris") {
            let I = S * Math.PI / 2;
            v = -z * Math.sin(I) * e * 1.16, m = -a * (1 - Math.cos(I)) * 0.68, C = -z * Math.sin(I) * 22, M = 1 + 0.45 * Math.sin(Math.PI * S);
          } else if (i.effect === "gallery") {
            let I = Math.sin(Math.PI * h), N = Math.min(1, Math.max(0, (h - 0.34) / 0.325)), E = N * N * (3 - 2 * N), O = 0.27 * I * l / a, R = Math.atan(O), D = 0.125 - 0.03 * I, B = 0.5 + 0.04 * I - (1 + D - 0.02 * I) * E;
            m = a * (B + (u ? D : 0) + z * Math.cos(R) / 2), x = -R / $, y = m * O - l * (1 / (1 - 0.2 * I) - 1);
          } else m = z * S * a, x = z * Math.sin(Math.PI * h) * 20, v = e * 0.085 * Math.sin(Math.PI * h), y = -a * 0.21 * Math.sin(Math.PI * h);
          break;
        }
        case "prestige": {
          u ? M = 0.96 + 0.04 * Math.min(1, 2 * h) : (v = -e * h ** 4 * 1.2, y = t * 0.12 * Math.sin(Math.PI * h), C = 5 * Math.sin(Math.PI * h) * h);
          break;
        }
        case "flip": {
          let S = Math.min(1, u ? (1 - h) / (1 - f) : h / f);
          x = (u ? 90 : -90) * S ** 2 * (0.25 + 0.75 * S ** 2), y = -0.17 * a * Math.abs(Math.sin(x * $)), P = (u ? h < f : h > f) ? 0 : 1;
          break;
        }
        case "switch": {
          m = (u ? 1 : -1) * Math.sin(Math.PI * h) * a * 0.5, y = -(u ? 1 - h : h) * a * 0.45, M = 1 - 0.02 * Math.sin(Math.PI * h);
          break;
        }
        case "fallOver":
          u || (x = Math.min(128, 100 * (h / 0.88) ** 5.2), v = e * 0.5 * (1 - Math.cos(x * $)), y = -e * 0.5 * Math.sin(x * $), P = Math.min(1, (1 - h) * 9));
          break;
      }
      let T = (r ? m : 0) * n, Y = (r ? 0 : m * n) + v, q = 0.25 * e * Math.sin(x * $), A = i.effect === "fallOver" ? "translateY(" + q / 2 + "px) skewY(" + -n * Math.atan(q / t) + "rad) rotateX(" + x + "deg)" : (r ? "rotateY(" : "rotateX(") + x * (r ? n : -n) + "deg)", k = "perspective(" + l + "px) translate3d(" + T + "px," + Y + "px," + y + "px) " + A + " rotateZ(" + C * n + "deg) scale(" + M + ")";
      d.push({ offset: h, transform: k, opacity: P, zIndex: (i.effect === "fallOver" || i.effect === "prestige" ? !u : h >= (i.effect === "flip" ? f : 0.5) === u) ? 2 : 1, filter: "brightness(" + (s ? 1 - 0.36 * Math.max(0, (Math.abs(x) - 31) / 59) : 1 - 0.22 * (1 - Math.abs(Math.cos(x * $)))) + ")" });
    }
    return d;
  };
  return { incoming: c(!0), outgoing: c(!1) };
}
var St = () => W("fade"), Vt = ["fade", "wipe", "split", "cover", "push", "checker", "wheel", "zoom", "blinds"], Yt = /* @__PURE__ */ new Set(["airplane", "origami", "pageCurl", "peelOff", "curtains", "drape", "crush", "prestige", "blinds", "checker", "comb", "fracture", "wind", "glitter", "honeycomb", "shred", "vortex", "ripple", "warp", "doors", "window", "blinds3d", "dissolve", "randomBar"]), ut, ft;
function Ht() {
  return ft ?? (ft = import("./playback-morph-CL8ABxD3.js").catch((i) => {
    throw ft = void 0, i;
  }));
}
function $t() {
  return ut ?? (ut = import("./playback-surfaces-5AHvliXH.js").catch((i) => {
    throw ut = void 0, i;
  }));
}
function ke(i) {
  if (i?.effect === "morph" || i?.effect === "pan") return Ht();
  if (i && Yt.has(i.effect)) return $t();
}
function fe(i) {
  let { direction: t = "left", variant: e = "" } = i, [r, a] = e ? [e.includes("l") ? 1 : -1, e.includes("u") ? 1 : -1] : Lt[t];
  return { move: (n) => "translate(" + r * n + "%, " + a * n + "%)", rotate: (n) => "perspective(1600px) rotate" + (r ? "Y" : "X") + "(" + (r || -a) * n + "deg)", anchor: r ? (r > 0 ? "left" : "right") + " center" : "center " + (a > 0 ? "top" : "bottom") };
}
function he(i) {
  let t = [], e = [];
  for (let r = 0; r < 10; r++) {
    let a = r % 2 ? 100 : 0;
    for (let [n, s] of [[0, 0], [100, 0], [100, 10], [0, 10], [0, 0]]) {
      let l = r * 10 + s;
      t.push((i ? [l, a] : [a, l]).join("% ") + "%"), e.push((i ? [l, n] : [n, l]).join("% ") + "%");
    }
    t.push("0% 0%"), e.push("0% 0%");
  }
  return [t, e].map((r) => ({ clipPath: "polygon(" + r.join(",") + ")" }));
}
function et(i, t, e) {
  var r, a;
  if (typeof CSS > "u" || !(!((r = CSS.supports) === null || r === void 0) && r.call(CSS, "mask-image", "linear-gradient(black, transparent)"))) return t;
  let { effect: n, direction: s = "left", inward: l, orientation: f } = i;
  if (n === "strips") {
    let v = (a = i.variant) !== null && a !== void 0 ? a : "lu", y = v.includes("u"), x = v.includes("l"), C = "linear-gradient(to " + ((y ? "bottom" : "top") + (x ? " right" : " left")) + ",transparent 33.33%,#000 66.67%)";
    return [0, 100].map((M) => ({ maskImage: C, maskRepeat: "no-repeat", maskSize: "300% 300%", maskPosition: (x ? M : 100 - M) + "% " + (y ? M : 100 - M) + "%", easing: "cubic-bezier(.31,.05,.69,.95)" }));
  }
  if (n === "plus") {
    if (l || !CSS.supports("mask-composite", "add")) return t;
    let v = (y) => "linear-gradient(to " + y + ",transparent,#000 19% 81%,transparent)";
    return [0, 164].map((y) => ({ maskImage: v("right") + "," + v("bottom"), maskRepeat: "no-repeat", maskPosition: "center", maskSize: y + "% 100%,100% " + y + "%", maskComposite: "add", easing: "cubic-bezier(.3,.16,.73,.58)" }));
  }
  if (n === "circle" && e) {
    if (l) return t;
    let v = e * 0.115;
    return [0, e / 2 + v].map((y) => ({ maskImage: "radial-gradient(circle closest-side, #000 calc(100% - " + v + "px), transparent 100%)", maskRepeat: "no-repeat", maskPosition: "center", maskSize: y * 2 + "px " + y * 2 + "px", clipPath: "circle(" + y + "px)" }));
  }
  let o = n === "split";
  if (o && !CSS.supports("mask-composite", "intersect")) return t;
  let c = o ? f === "vertical" : s === "left" || s === "right", u = o ? l ? 50 : 25 : 100 / 3, d = o ? 25 : 100 / 3, p = (v) => "linear-gradient(to " + v + ",transparent " + u + "%,rgba(0,0,0,.16) " + (u + d * 0.25) + "%,rgba(0,0,0,.84) " + (u + d * 0.75) + "%,#000 " + (u + d) + "%)", h = p(c ? "right" : "bottom"), g = p(c ? "left" : "top"), b = o ? "200%" : "300%", w = (v) => c ? v + "% 0%" : "0% " + v + "%", m = s === "right" || s === "down";
  return [0, 50, 100].map((v) => ({ maskImage: o ? h + ", " + g : m ? g : h, maskPosition: o ? w(v) + ", " + w(100 - v) : w(m ? 100 - v : v), maskComposite: o && !l ? "intersect" : "add", maskRepeat: "no-repeat", maskSize: c ? b + " 100%" : "100% " + b, clipPath: t[v === 0 ? 0 : t.length - 1].clipPath }));
}
function qt(i, t = 960, e = 540) {
  let { direction: r, throughBlack: a, inward: n, orientation: s = "horizontal", variant: l, spokes: f = 4 } = i, { move: o, rotate: c, anchor: u } = fe(i), d = i.effect === "random" ? Vt[Math.floor(Math.random() * Vt.length)] : i.effect, p = (g) => ({ incoming: g }), h = (g) => ({ outgoing: g.map((b) => ({ ...b, zIndex: 2 })), incoming: [{ opacity: 1 }, { opacity: 1 }] });
  if (d === "reveal") {
    let g = "cubic-bezier(.36,0,.64,1)";
    return { outgoing: [{ opacity: 1, easing: g }, { opacity: 0, offset: 0.5 }, { opacity: 0 }], incoming: [{ opacity: 0 }, { opacity: 0, offset: 0.5, easing: g }, { opacity: 1 }] };
  }
  if (a) {
    if (d === "cut") return { outgoing: [{ opacity: 0 }, { opacity: 0 }], incoming: [{ opacity: 0, easing: "steps(1, end)" }, { opacity: 1 }] };
    let g = d === "flythrough";
    return { outgoing: [{ opacity: 1, transform: o(0) }, { opacity: 0, offset: 0.5, transform: g ? n ? "scale(.3)" : "scale(2.2)" : o(0) }, { opacity: 0 }], incoming: [{ opacity: 0 }, { opacity: 0, offset: 0.5, transform: g ? n ? "scale(2.2)" : "scale(.3)" : o(0) }, { opacity: 1, transform: o(0) }] };
  }
  switch (d) {
    case "cut":
      return p([{ opacity: 1 }, { opacity: 1 }]);
    case "fade":
    case "morph":
      return p(St());
    case "wipe":
      return p(et(i, W("wipe", "", r)));
    case "wheel":
      return p(W("wheel", String(f)));
    case "wheelReverse":
      return p(W("wheel", f === 4 ? "4reverse" : "1reverse"));
    case "blinds":
    case "randomBar":
    case "checker":
      return p(W(d === "checker" ? "checkerboard" : d === "randomBar" ? "randombar" : "blinds", s));
    case "circle":
      return p(et(i, W("circle", n ? "in" : "out"), Math.hypot(t, e)));
    case "plus":
      return p(et(i, W(d, n ? "in" : "out")));
    case "diamond":
    case "dissolve":
    case "wedge":
      return p(W(d, n ? "in" : "out"));
    case "strips":
      return p(et(i, W("strips", l ?? "lu")));
    case "split":
      return p(et(i, W("barn", (n ? "in" : "out") + s)));
    case "comb":
      return p(he(s === "vertical"));
    case "cover":
      return p([{ transform: o(100), easing: l ? "cubic-bezier(.25,.14,.26,1)" : "cubic-bezier(.6,0,.4,1)" }, { transform: o(0) }]);
    case "pull":
      return h([{ transform: o(0), easing: "cubic-bezier(.57,0,.56,1)" }, { transform: o(-100) }]);
    case "push":
    case "pan":
      return { outgoing: [{ transform: o(0) }, { transform: o(-100) }], incoming: [{ transform: o(100) }, { transform: o(0) }] };
    case "zoom": {
      let g = W("box", n ? "in" : "out");
      return p(n ? [g[0], { ...g[1], offset: 0.5 }, g[1]] : g);
    }
    case "newsflash":
      return p([{ opacity: 0, transform: "scale(0) rotate(360deg)" }, { opacity: 0.28, transform: "scale(.1) rotate(355deg)", offset: 0.1 }, { opacity: 0.59, transform: "scale(.25) rotate(298deg)", offset: 0.25 }, { opacity: 0.88, transform: "scale(.5) rotate(195deg)", offset: 0.5 }, { opacity: 0.98, transform: "scale(.75) rotate(90deg)", offset: 0.75 }, { opacity: 1, transform: "scale(1) rotate(0deg)" }]);
    case "flash":
      return { outgoing: [{ filter: "contrast(1) brightness(1)" }, { filter: "contrast(0) brightness(2)", offset: 0.27 }, { filter: "contrast(0) brightness(2)" }], incoming: [{ opacity: 0 }, { opacity: 0, offset: 0.29 }, { opacity: 1, filter: "contrast(0) brightness(2)", offset: 0.32 }, { opacity: 1, filter: "contrast(.5) brightness(2.8)", offset: 0.5 }, { opacity: 1, filter: "contrast(1) brightness(1)" }] };
    case "prism":
    case "cube":
    case "rotate":
    case "orbit":
    case "flip":
    case "prestige":
    case "gallery":
    case "conveyor":
    case "ferris":
    case "switch":
    case "fallOver":
      return ue(i, t, e);
    case "pageCurl":
      return i.doublePage ? p(W("barn", "outvertical").map((g, b) => ({ ...g, filter: b ? "brightness(1)" : "brightness(.55)" }))) : h([{ transformOrigin: u, transform: c(0), filter: "brightness(1)" }, { transformOrigin: u, transform: c(40) + " skewY(-6deg)", filter: "brightness(.8)", offset: 0.55 }, { transformOrigin: u, transform: c(90), filter: "brightness(.4)" }]);
    case "peelOff":
    case "origami":
      return h([{ transformOrigin: u, transform: c(0), filter: "brightness(1)" }, { transformOrigin: u, transform: c(90), filter: "brightness(.5)" }]);
    case "flythrough":
    case "warp": {
      let g = d === "warp" ? !n : !!n, b = (w) => Array.from({ length: 13 }, (m, v) => {
        let y = v / 12, x = y * y * (3 - 2 * y), C = w ? 1 - x : x, M = w === g;
        return { transform: "scale(" + (1 + (M ? 1.3 : -0.66) * C) + ")", opacity: d === "flythrough" ? 1 - C : M ? 1 : 1 - C, zIndex: M ? 1 : 2 };
      });
      return { incoming: b(!0), outgoing: b(!1) };
    }
    case "window":
    case "doors":
      return p(W("barn", d === "window" ? "invertical" : "outvertical"));
    case "blinds3d":
      return p(W("blinds", s));
    case "shred":
    case "wind":
    case "glitter":
    case "honeycomb":
    case "fracture":
    case "ripple":
    case "drape":
    case "curtains":
      return p(ae(d, r === "right"));
    case "crush":
      return h([{ scale: "1 1" }, { scale: "1.05 .01", opacity: 0 }]);
    case "airplane":
      return h([{ transform: o(0) }, { transform: o(10) + " rotate(18deg) scale(.45, .18)", offset: 0.6 }, { transform: o(-110) + " rotate(-20deg) scale(.15, .08)" }]);
    case "vortex":
      return h([{ transform: "none" }, { transform: "rotate(-480deg) scale(0)" }]);
    default:
      return p(St());
  }
}
function pe(i, t) {
  let e = new Set(Array.from(t.querySelectorAll("[data-pptx-morph]"), (r) => r.getAttribute("data-pptx-morph")));
  return e.size > 0 && Array.from(i.querySelectorAll("[data-pptx-morph]")).some((r) => e.has(r.getAttribute("data-pptx-morph")));
}
function ht(i) {
  let t = i.parentElement, e = t != null && t.classList.contains("group-content") ? t.parentElement : t;
  return e != null && e.classList.contains("group") ? e : void 0;
}
function me(i, t) {
  var e, r;
  if (i.closest(".slide-background")) return !0;
  if (!(!((e = i.parentElement) === null || e === void 0) && e.classList.contains("slide")) || !i.hasAttribute("data-pptx-match") || i.hasAttribute("data-pptx-morph") || i.hasAttribute("data-pptx-model") || !((r = i.textContent) === null || r === void 0) && r.trim() || !i.matches("svg,.group") && !i.hasAttribute("data-office-shape")) return !1;
  let a = i.style;
  if (!a.width || !a.height || !t.width || !t.height) return !1;
  let n = i.getBoundingClientRect();
  return n.left <= t.left + 1 && n.top <= t.top + 1 && n.right >= t.right - 1 && n.bottom >= t.bottom - 1;
}
function Ft(i, t) {
  var e, r, a;
  let n = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map();
  for (let l of i.querySelectorAll("[data-pptx-morph],[data-pptx-match],[data-pptx-model],[data-office-shape]")) {
    if (n.size >= 512) break;
    if (l.matches("table") || l.querySelector(".chart, [data-chart-id]")) continue;
    let f = (r = (e = l.dataset.pptxMorph) !== null && e !== void 0 ? e : l.dataset.pptxModel) !== null && r !== void 0 ? r : l.dataset.pptxMatch, o = (a = l.textContent) === null || a === void 0 ? void 0 : a.trim();
    if (!f && (!o || o.length > 512)) continue;
    let c = ht(l), u = JSON.stringify([c && s.get(c), l.tagName, !!l.dataset.pptxMorph, f || l.dataset.officeShape + ":" + o]);
    n.set(u, n.has(u) ? null : l), l.classList.contains("group") && (t.has(u) || t.set(u, t.size), s.set(l, t.get(u)));
  }
  return n;
}
function Xt(i, t) {
  let e = /* @__PURE__ */ new Map();
  return { sources: Ft(i, e), targets: Ft(t, e) };
}
function Ut(i, t) {
  for (let [e, r] of i.sources) {
    if (!r || t && r !== t) continue;
    let a = i.targets.get(e);
    if (a && r.dataset.pptxModel === a.dataset.pptxModel) return !0;
  }
  return !1;
}
function Se(i, t, e) {
  return !!i.getAttribute("data-pptx-model") && Ut(Xt(t, e), i);
}
function Ot(i, t, e) {
  var r;
  let a = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  for (let s of i.querySelectorAll("[data-office-shape]:not([data-pptx-playback-id]),[data-pptx-morph]:not([data-pptx-playback-id])")) {
    if (s.querySelector("[data-pptx-playback-text]")) continue;
    let l = t.groups([s], { kind: "show", id: "", at: 0, duration: 0, iterate: { type: e === "byWord" ? "wd" : "lt", delay: 0, backwards: !1 } }, e === "byWord");
    for (let f of l) {
      let o = f.map((d) => d.textContent).join("");
      if (!o || f[0] === s) continue;
      let c = JSON.stringify([s.getAttribute("data-pptx-morph"), o]), u = (r = n.get(c)) !== null && r !== void 0 ? r : 0;
      n.set(c, u + 1), a.set(c + ":" + u, f);
    }
  }
  return a;
}
function ge(i, t) {
  for (let e = 0; e < i.length; e++) {
    let r = i[e].textContent.length, a = t[e].textContent.length;
    if (r === a) continue;
    let n = r > a ? i : t, s = n[e], l = s.cloneNode(!1), f = s.textContent, o = Math.min(r, a);
    s.textContent = f.slice(0, o), l.textContent = f.slice(o), s.after(l), n.splice(e + 1, 0, l);
  }
}
function ve(i, t, { sources: e, targets: r }, a, n, s, l, f, o) {
  var c;
  let u = /* @__PURE__ */ new Map(), d = new kt(), p = new kt(), h = a === "byWord" || a === "byChar", g = h ? Ot(t, d, a) : void 0, b = h ? Ot(i, p, a) : void 0;
  if (a === "byWord" && g && b) for (let [A, k] of b) {
    let S = g.get(A);
    S && (S.length > 1 || k.length > 1) && ge(S, k);
  }
  let w = (c = i.querySelector(":scope > .slide")) !== null && c !== void 0 ? c : i, m = w.getBoundingClientRect(), v = m.width / w.offsetWidth || 1, y = [], x = [], C = (A, k) => {
    if (y.length >= 512) return;
    let S = A.getBoundingClientRect(), z = k.getBoundingClientRect();
    if (!S.width || !S.height || !z.width || !z.height) return;
    let I = A.getAttribute("data-pptx-model");
    I && I === k.getAttribute("data-pptx-model") && i.parentElement && m.width && m.height && x.push({ id: I, source: A, target: k, from: S, to: z, bounds: m, stage: i.parentElement });
    let N = (U) => {
      let Q = i.ownerDocument.defaultView.getComputedStyle(U).transform, dt = /^matrix\(([^)]+)\)$/.exec(Q);
      if (!dt) return 0;
      let [J, K] = dt[1].split(",").map(Number);
      return Math.atan2(K, J) * 180 / Math.PI;
    }, E = (N(A) - N(k) + 540) % 360 - 180, O = (U, Q, dt) => {
      var J;
      let K = (J = U.style) === null || J === void 0 ? void 0 : J[Q];
      return K != null && K.endsWith("px") && parseFloat(K) > 0 ? parseFloat(K) : dt;
    }, R = O(A, "width", S.width / v), D = O(A, "height", S.height / v), B = O(k, "width", z.width / v), H = O(k, "height", z.height / v), X = ht(k), nt = X && u.get(X), mt = (S.left - z.left + (S.width - z.width) / 2) / v, gt = (S.top - z.top + (S.height - z.height) / 2) / v, lt = R / B, st = D / H, ot = 1, ct = 1;
    if (k.classList.contains("group") && u.set(k, { from: A, x: lt, y: st }), nt && nt.from === ht(A)) {
      let U = A.style, Q = k.style;
      ot = nt.x, ct = nt.y, mt = ((parseFloat(U.left) || 0) + R / 2) / ot - ((parseFloat(Q.left) || 0) + B / 2), gt = ((parseFloat(U.top) || 0) + D / 2) / ct - ((parseFloat(Q.top) || 0) + H / 2), lt /= ot, st /= ct;
    }
    y.push([A, k, { translate: mt + "px " + gt + "px", scale: lt + " " + st, rotate: E + "deg" }, { translate: -mt * ot + "px " + -gt * ct + "px", scale: 1 / lt + " " + 1 / st, rotate: -E + "deg" }]);
  };
  for (let [A, k] of r) {
    let S = e.get(A);
    !S || !k || h && k.querySelector("[data-pptx-playback-text]") || C(S, k);
  }
  for (let [A, k] of b ?? []) {
    let S = g?.get(A);
    S && k.forEach((z, I) => C(S[I], z));
  }
  if (f) {
    let A = [{ opacity: 0, offset: 0.3333333333333333 }, { opacity: 0, offset: 1 }], k = [{ opacity: 0, offset: 0 }, { opacity: 0, offset: 2 / 3, easing: "cubic-bezier(.33,.5,.67,.78)" }], S = /* @__PURE__ */ new Set();
    for (let [N, { from: E }] of u) S.add(E), S.add(N);
    let z = [], I = (N, E, O) => {
      for (let [R, D] of N) if (!(!D || E.has(R))) for (let B of Array.isArray(D) ? D : [D]) {
        if (z.length >= 2 * (512 - y.length)) return;
        let H = ht(B);
        H && !S.has(H) || h && B.querySelector("[data-pptx-playback-text]") || me(B, m) || z.push([B, O]);
      }
    };
    I(e, r, A), I(r, e, k), g && b && (I(g, b, A), I(b, g, k));
    for (let [N, E] of z) n(N, E);
  }
  let M = { translate: "0px 0px", scale: "1 1", rotate: "0deg" };
  for (let [A, k, S, z] of y) n(k, [S, M]), n(A, [M, z]);
  let P = !0, T, Y = [];
  if (o) for (let A of x) o(A, s, l, () => P).then((k) => {
    k && (P ? Y.push(k) : k());
  }).catch(() => {
  });
  let q = y.filter(([A, k]) => A.localName === "svg" && k.localName === "svg").map(([A, k]) => [A, k]);
  return q.length && Ht().then((A) => {
    P && (T = A.animateContours(q, s, l));
  }).catch(() => {
  }), () => {
    P = !1, T?.();
    for (let A of Y) A();
    d.destroy(), p.destroy();
  };
}
function ye(i, t, e) {
  let r = i.parentElement;
  if (!r) return;
  let a = r.ownerDocument, n = a.createElement("div");
  n.dataset.pptxTransitionBackground = "", n.setAttribute("aria-hidden", "true"), n.style.cssText = "position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:0";
  let s = [];
  for (let l of [t, i]) {
    let f = l.matches(".slide") ? l : l.querySelector(":scope > .slide");
    if (!f) continue;
    let o = a.createElement("div");
    o.style.cssText = "position:absolute;top:0;left:0;overflow:hidden;transform-origin:top left;", o.style.width = f.offsetWidth + "px", o.style.height = f.offsetHeight + "px", o.style.background = a.defaultView.getComputedStyle(f).background, r.classList.contains("has-fitted-slots") && (o.style.transform = "scale(var(--pptx-slide-scale))");
    let c = f.querySelector(":scope > .slide-background");
    if (c) {
      let u = a.createComment("slide background");
      c.replaceWith(u), o.append(c), s.push(() => u.replaceWith(c));
    }
    f.setAttribute("data-pptx-floating-content", ""), s.push(() => f.removeAttribute("data-pptx-floating-content")), n.append(o);
  }
  return r.prepend(n), n.children.length === 2 && e(n.lastElementChild, [{ opacity: 0 }, { opacity: 1 }]), () => {
    for (let l of s) l();
    n.remove();
  };
}
function Ae(i, t, e, r, a) {
  let n = e.effect === "pan" && t && !e.throughBlack && pe(i, t), s = n ? { incoming: St() } : Wt.has(e.effect) || e.effect === "circle" ? qt(e, i.offsetWidth || 960, i.offsetHeight || 540) : qt(e), l = [], f = e.effect === "morph" || n, o = f && t ? Xt(t, i) : void 0, c = f ? n || e.morphBy === "byWord" || e.morphBy === "byChar" || o && Ut(o) ? "cubic-bezier(.27,.06,.34,1)" : "cubic-bezier(.33,0,.57,1)" : e.effect === "gallery" || e.effect === "fallOver" || e.effect === "prestige" || e.effect === "flip" || e.effect === "prism" && e.inverted && !e.content ? "linear" : e.effect === "wedge" ? "cubic-bezier(.36,.24,.58,.83)" : e.effect === "push" ? "cubic-bezier(.36,0,.59,1)" : Wt.has(e.effect) ? "cubic-bezier(.36,0,.64,1)" : "linear", u = (v, y) => {
    let x = v.animate(y, { duration: e.duration, easing: c, fill: "both" });
    return l.push(x), x;
  }, d = (e.effect === "reveal" ? !e.throughBlack : e.content || e.effect === "conveyor" || e.effect === "ferris" || e.effect === "window" || e.effect === "rotate" || e.effect === "orbit" || e.effect === "flythrough" && !e.throughBlack) && t ? ye(i, t, (v, y) => ((e.effect === "reveal" || e.effect === "window") && (y[0].easing = "cubic-bezier(.36,0,.64,1)"), u(v, y))) : void 0;
  e.effect === "gallery" && (i.setAttribute("data-pptx-gallery", ""), t?.setAttribute("data-pptx-gallery", ""));
  let p = t && s.outgoing ? u(t, s.outgoing) : void 0, h = u(i, s.incoming), g = t && o ? ve(i, t, o, e.morphBy, u, h, e.duration, e.effect === "morph" && !e.throughBlack, a) : void 0;
  h.onfinish = r;
  let b = !0, w, m = t && !e.throughBlack && Yt.has(e.effect) && $t();
  if (t && m) {
    let v = () => b && h.playState !== "finished" && h.playState !== "idle";
    m.then((y) => y.playSurface(i, t, e, h, v, (x) => {
      h.effect.setKeyframes(x), p?.cancel();
    }, (x, C) => {
      let M = u(x, C);
      h.playState === "paused" && M.pause(), h.playState !== "paused" && h.startTime != null ? M.startTime = h.startTime : M.currentTime = h.currentTime;
    })).then((y) => {
      b ? w = y : y?.();
    }).catch(() => {
    });
  }
  return Object.assign(() => {
    b = !1, w?.();
    for (let v of l) v.onfinish = null, v.cancel();
    g?.(), d?.(), e.effect === "gallery" && (i.removeAttribute("data-pptx-gallery"), t?.removeAttribute("data-pptx-gallery"));
  }, { clock: h });
}
var Dt = "[data-pptx-playback-id]", bt = "data-pptx-playback-hidden", wt = (i) => {
  var t, e;
  return !!(!((e = (t = i.ownerDocument.defaultView) === null || t === void 0 ? void 0 : t.matchMedia) === null || e === void 0) && e.call(t, "(prefers-reduced-motion: reduce)").matches);
}, Pe = class {
  constructor(i) {
    this.overlay = i, this.tracks = /* @__PURE__ */ new Map();
  }
  advance(i, t, e) {
    this.stop(t), !(t <= i) && e?.transferAudio((r, a, n) => {
      if (t >= i + n || this.tracks.size >= 16) return !1;
      let s = r.cloneNode(!1);
      return s.loop = a.loop, s.muted = a.muted, s.volume = a.volume, r.before(s), r.hidden = !0, this.overlay.appendChild(r), this.tracks.set(r, { first: i, end: i + n }), !0;
    });
  }
  stop(i) {
    for (let [t, e] of this.tracks) i !== void 0 && i > e.first && i < e.end && !t.ended && !t.paused || (t.paused || t.pause(), t.remove(), this.tracks.delete(t));
  }
}, Mt = () => ({ timers: /* @__PURE__ */ new Set(), animations: /* @__PURE__ */ new Set() }), Z = (i) => i.kind === "show" || i.kind === "hide", pt = (i) => i.kind === "play" || i.kind === "pause" || i.kind === "stop" || i.kind === "togglePause";
function At(i) {
  return i.kind === "color" || i.kind === "discrete" ? i.property === "fill" || i.property === "stroke" : i.kind === "paint" && i.property !== "opacity";
}
function _t(i, t) {
  if (t.kind === "model") return i.filter((s) => s.hasAttribute("data-pptx-model"));
  if (pt(t)) return i.flatMap((s) => Array.from(s.querySelectorAll(Zt)));
  t.part && (i = de(i, t.part));
  let e = t.paragraphs, r = e ? i.flatMap((s) => Array.from(s.querySelectorAll(":scope > .slide-prgrph")).slice(e[0], e[1] + 1)) : i, a = t.kind === "textStyle" || t.kind === "discrete" && t.property === "fontWeight" || t.kind === "numeric" && t.property === "style.fontSize" || (t.kind === "color" || t.kind === "discrete") && t.property === "color";
  if (!a && !At(t) || a && (t.characters || t.iterate)) return r;
  let n = a ? "[data-office-paragraph] span:not([data-pptx-playback-text],[data-pptx-playback-text] *)" : "path,rect,ellipse,polygon,polyline,circle,line";
  return r.flatMap((s) => Array.from(s.querySelectorAll(n)).filter((l) => !l.closest("defs")));
}
function Bt(i, t) {
  let e = i / t;
  return i * e * e * (1 - e / 2);
}
var xt = /* @__PURE__ */ new Map();
function be({ accelerate: i = 0, decelerate: t = 0, timeFilter: e }) {
  if (!i && !t && !e) return "linear";
  let r = typeof CSS < "u" && CSS.supports("animation-timing-function", "linear(0,1)");
  if (r && e) return "linear(" + e.map(([f, o]) => o + " " + 100 * f + "%").join(",") + ")";
  if (i + t > 1 || !i && !t) return "linear";
  if (!r) return i === 1 ? "cubic-bezier(.333333,0,.666667,.333333)" : t === 1 ? "cubic-bezier(.333333,.666667,.666667,1)" : "cubic-bezier(" + i * 0.5 + ",0," + (1 - t * 0.5) + ",1)";
  let a = i + "/" + t, n = xt.get(a);
  if (n) return n;
  let s = 1 / (1 - (i + t) / 2), l = "linear(" + Array.from({ length: 33 }, (f, o) => {
    let c = o / 32;
    return +(c < i ? s * Bt(c, i) : c > 1 - t ? 1 - s * Bt(1 - c, t) : s * (c - i / 2)).toFixed(6);
  }).join(",") + ")";
  return xt.size < 32 && xt.set(a, l), l;
}
function we(i) {
  let { duration: t, repeat: e = 1, reverse: r = !1 } = i;
  return { duration: t, easing: be(i), direction: r ? "alternate" : "normal", iterations: e === -1 ? 1 / 0 : e * (r ? 2 : 1), fill: i.hold ? "forwards" : "none" };
}
function Me(i, t, e, r) {
  var a, n;
  if (e.kind === "discrete") return e.values.map(({ offset: l, value: f }) => ({ offset: l, [e.property]: f, easing: "steps(1, end)" }));
  if (e.kind === "textStyle") return [{ [e.property]: e.value }, { [e.property]: e.value }];
  if (e.kind === "color") return ce(e, i.ownerDocument.defaultView.getComputedStyle(t).getPropertyValue(e.property));
  if (e.kind === "paint") {
    if (e.property === "strokeOpacity" && e.value === 1 && parseFloat(i.ownerDocument.defaultView.getComputedStyle(t).strokeWidth) === 0) {
      let p = { strokeOpacity: 1, strokeWidth: "1px" };
      return [p, p];
    }
    if (e.property !== "fillType") return [{ [e.property]: e.value }, { [e.property]: e.value }];
    let l = i.ownerDocument.defaultView, f = l.getComputedStyle(t).fill, o = (a = /url\(["']?[^)]*#([\w.:-]+)["']?\)/.exec(f)) === null || a === void 0 ? void 0 : a[1], c = o && ((n = t.closest("svg")) === null || n === void 0 ? void 0 : n.getElementById(o)), u = c && c.querySelector("stop");
    if (!u) return [];
    let d = l.getComputedStyle(u).stopColor;
    return [{ fill: d }, { fill: d }];
  }
  let s = r.get(t);
  return s || (s = ne(i, t), r.set(t, s)), e.kind === "numeric" && e.property === "style.fontSize" && s.fontSize === void 0 && (s.fontSize = parseFloat(i.ownerDocument.defaultView.getComputedStyle(t).fontSize) || 16), se(e, s);
}
var Ce = class Qt {
  constructor(t, e, r) {
    var a, n;
    this.slide = t, this.animateModel = r, this.main = Mt(), this.text = new kt(), this.boxes = /* @__PURE__ */ new WeakMap(), this.triggers = /* @__PURE__ */ new Map(), this.visibility = /* @__PURE__ */ new Map(), this.mediaState = /* @__PURE__ */ new Map(), this.posters = /* @__PURE__ */ new Map(), this.visibilityAnimations = /* @__PURE__ */ new Map(), this.held = /* @__PURE__ */ new Map(), this.pendingCharts = /* @__PURE__ */ new Map(), this.deferred = /* @__PURE__ */ new Set(), this.remainingBindings = 8192, this.index = 0, this.view = t.ownerDocument.defaultView || window;
    let s = /* @__PURE__ */ new Map();
    t.querySelectorAll(Dt).forEach((c) => {
      var u;
      let d = c.getAttribute("data-pptx-playback-id"), p = (u = s.get(d)) !== null && u !== void 0 ? u : [];
      p.push(c), s.set(d, p);
    });
    let l, f = (c) => {
      var u, d;
      if (!l) {
        let p = /* @__PURE__ */ new Set(), h = (g) => {
          var b, w;
          for (let m of (b = g?.actions) !== null && b !== void 0 ? b : []) (m.characters || ((w = m.iterate) === null || w === void 0 ? void 0 : w.type) === "lt") && p.add(m.id);
        };
        h(e.initial), h(e.modelClips), (u = e.steps) === null || u === void 0 || u.forEach(h), (d = e.triggers) === null || d === void 0 || d.forEach((g) => g.steps.forEach(h)), l = p;
      }
      return l.has(c);
    }, o = (c) => {
      var u, d, p, h, g;
      let b = [], w = c.duration;
      for (let m of c.actions) {
        if (!this.remainingBindings) break;
        let v = (u = s.get(m.id)) !== null && u !== void 0 ? u : [], y = _t(v, m);
        if (pt(m) && m.hideIcon) for (let M of v) M.querySelector("audio[data-pptx-media-id]") && !this.visibility.has(M) && this.visibility.set(M, { hidden: !0, aria: M.getAttribute("aria-hidden") });
        if (!y.length && ((d = m.part) === null || d === void 0 ? void 0 : d.kind) === "chart" && v.length === 1 && /^chart\d+$/.test(v[0].id) && !v[0].querySelector("svg") && !v[0].hasAttribute("data-file-viewer-missing-capability")) {
          let M = { ...m, elements: y };
          this.bindAfterRender(v[0], M), b.push(M);
          continue;
        }
        if (!y.length) continue;
        let x = !At(m) && (m.iterate || m.characters) ? this.text.groups(y, m, ((p = m.iterate) === null || p === void 0 ? void 0 : p.type) === "wd" && !f(m.id)) : [y];
        if (m.animateBackground && m.iterate && !At(m) && m.kind !== "textStyle" && m.kind !== "color" && m.kind !== "discrete" && !(m.kind === "numeric" && m.property === "style.fontSize")) {
          let M = y.filter((P) => P.localName === "svg");
          M.length && x[0] !== y && x.unshift(M);
        }
        let C = (g = (h = m.iterate) === null || h === void 0 ? void 0 : h.delay) !== null && g !== void 0 ? g : 0;
        for (let [M, P] of x.entries()) {
          if (!P.length || P.length > this.remainingBindings || m.at + C * M > 6e5) break;
          this.remainingBindings -= P.length, b.push({ ...m, at: m.at + C * M, elements: P }), w = Math.max(w, c.duration + C * M), this.rememberVisibility(m, P);
        }
      }
      return { actions: b.sort((m, v) => m.at - v.at), duration: w };
    };
    this.initial = e.initial && o(e.initial), e.modelClips && (this.clips = { step: o(e.modelClips), clock: Mt() }), this.steps = ((a = e.steps) !== null && a !== void 0 ? a : []).map(o).filter((c) => c.actions.length > 0);
    for (let { id: c, steps: u } of (n = e.triggers) !== null && n !== void 0 ? n : []) {
      if (!s.has(c)) continue;
      let d = u.map(o).filter((p) => p.actions.length);
      d.length && this.triggers.set(c, { steps: d, clock: Mt(), index: 0 });
    }
    this.resetVisibility();
  }
  get hasNext() {
    return this.index < this.steps.length;
  }
  get firstModel() {
    var t, e, r;
    let a = (n) => {
      var s;
      return (s = n?.actions.find((l) => l.kind === "model")) === null || s === void 0 ? void 0 : s.elements[0];
    };
    return (r = (t = a(this.initial)) !== null && t !== void 0 ? t : a((e = this.clips) === null || e === void 0 ? void 0 : e.step)) !== null && r !== void 0 ? r : a(this.steps[0]);
  }
  static poster(t, e) {
    let r = t.ownerDocument.createElement("img");
    return r.alt = "", r.dataset.pptxVideoPoster = "", r.src = e, r;
  }
  static preparePoster(t, e) {
    var r, a;
    let n = e.actions.find((s) => s.kind === "play" && s.at === 0);
    if (n) for (let s of t.querySelectorAll("video[data-pptx-media-id][poster]")) {
      if (((r = s.closest(Dt)) === null || r === void 0 ? void 0 : r.getAttribute("data-pptx-playback-id")) !== n.id || !s.paused || s.currentTime || !s.src.startsWith("blob:")) continue;
      let l = (a = s.getAttribute("poster")) === null || a === void 0 ? void 0 : a.trim();
      if (l && /^data:image\//i.test(l)) return { video: s, source: l, poster: this.poster(s, l) };
    }
  }
  start(t, e, r) {
    var a;
    if (t && this.initial) {
      for (let n of this.initial.actions) if (!(n.kind !== "play" || n.at !== 0)) for (let s of n.elements) {
        let l = s;
        if (l.localName !== "video" || !l.paused || l.currentTime || this.posters.has(l)) continue;
        let f = (a = l.getAttribute("poster")) === null || a === void 0 ? void 0 : a.trim();
        if (!f || !/^data:image\//i.test(f)) continue;
        let o = e?.video === l && e.source === f ? e.poster : Qt.poster(l, f);
        o.style.cssText = l.style.cssText, l.before(o);
        let c = l.preload, u = l.src, d = !1, p = () => {
          l.src !== u || l.preload !== c || !l.paused || l.currentTime || l.seeking || l.readyState || l.autoplay || l.error || l.networkState === l.NETWORK_LOADING || (d = !0, l.preload = "auto", l.load());
        }, h, g, b = () => {
          this.posters.get(l) === w && (this.posters.delete(l), h !== void 0 && this.view.clearTimeout(h), g !== void 0 && this.view.cancelAnimationFrame(g), o.remove(), d && l.preload === "auto" && (l.preload = c));
        }, w = (m = !1) => {
          var v, y, x, C, M;
          if (l.removeEventListener("suspend", p), m && d && l.readyState < l.HAVE_CURRENT_DATA) return o.remove(), b;
          m && r?.playState === "running" && l.playsInline && l.readyState >= 2 && !((y = (v = this.view).matchMedia) === null || y === void 0) && y.call(v, "(pointer: coarse)").matches && !((M = (C = (x = l.ownerDocument.defaultView) === null || x === void 0 ? void 0 : x.CSS) === null || C === void 0 ? void 0 : C.supports) === null || M === void 0) && M.call(C, "-webkit-touch-callout", "none") ? h === void 0 && (h = this.view.setTimeout(b, 50), r.finished.then(() => {
            if (this.posters.get(l) === w) {
              if (l.paused || !this.view.requestAnimationFrame) return b();
              g = this.view.requestAnimationFrame(() => {
                g = this.view.requestAnimationFrame(b);
              });
            }
          }, b)) : b();
        };
        this.posters.set(l, w), t >= 180 && u.startsWith("blob:") && !l.seeking && !l.readyState && !l.autoplay && (l.networkState !== l.NETWORK_LOADING ? p() : c === "none" && l.addEventListener("suspend", p, { once: !0 }));
      }
    }
    return this.steps.some((n) => n.actions.some((s) => Z(s) && s.effect === "dissolve")) && !wt(this.slide) && Ct(this.slide.ownerDocument, !0), this.clips && !wt(this.slide) && this.run(this.clips.step, this.clips.clock, t), this.initial ? this.run(this.initial, this.main, t) : 0;
  }
  trigger(t) {
    var e;
    for (let r = t; r && r !== this.slide; r = r.parentElement) {
      let a = (e = r.getAttribute) === null || e === void 0 ? void 0 : e.call(r, "data-pptx-playback-id"), n = a && this.triggers.get(a);
      if (n) return this.settle(n.clock), this.run(n.steps[n.index], n.clock), n.index = (n.index + 1) % n.steps.length, !0;
    }
    return !1;
  }
  next() {
    this.settle(this.main);
    let t = this.steps[this.index];
    if (t) return this.index += 1, this.run(t, this.main);
  }
  previous() {
    if (this.index === 0) return !1;
    this.index -= 1, this.clear(), Kt(this.slide), this.resetVisibility(), this.restore(this.initial);
    for (let t = 0; t < this.index; t++) this.restore(this.steps[t]);
    return !0;
  }
  finish() {
    if (this.clips) {
      let { clock: t } = this.clips;
      for (let e of t.timers) this.view.clearTimeout(e);
      t.timers.clear();
      for (let e of t.animations) e.pause();
    }
    this.settle(this.main);
    for (let t of this.triggers.values()) this.settle(t.clock);
  }
  destroy() {
    this.clips && this.cancel(this.clips.clock), this.clear();
    for (let [t, e] of this.pendingCharts) t.removeEventListener("pptxchartready", e.ready);
    this.pendingCharts.clear();
    for (let [t, e] of this.mediaState) t.paused || t.pause(), t.loop = e.loop, t.muted = e.muted, t.volume !== e.volume && (t.volume = e.volume);
    this.mediaState.clear(), this.text.destroy();
    for (let [t, e] of this.visibility) t.removeAttribute(bt), e.aria === null ? t.removeAttribute("aria-hidden") : t.setAttribute("aria-hidden", e.aria);
  }
  rememberVisibility(t, e, r = !1) {
    if (Z(t)) for (let a of e) {
      if (this.visibility.has(a)) continue;
      let n = t.kind === "show";
      this.visibility.set(a, { hidden: n, aria: a.getAttribute("aria-hidden") }), r && this.setVisible(a, !n);
    }
  }
  bindAfterRender(t, e) {
    let r = this.pendingCharts.get(t);
    if (r) {
      r.actions.push(e);
      return;
    }
    let a = [e], n = () => {
      this.pendingCharts.delete(t);
      for (let s of a) {
        let l = _t([t], s);
        !l.length || l.length > this.remainingBindings || (this.remainingBindings -= l.length, s.elements = l, this.rememberVisibility(s, l, !0));
      }
      for (let s of this.deferred) s.elements.length && (this.deferred.delete(s), this.apply(s, this.main, !0));
    };
    t.addEventListener("pptxchartready", n, { once: !0 }), this.pendingCharts.set(t, { actions: a, ready: n });
  }
  resetVisibility() {
    for (let [t, { hidden: e }] of this.visibility) this.setVisible(t, !e);
  }
  setVisible(t, e) {
    t.toggleAttribute(bt, !e), e ? t.removeAttribute("aria-hidden") : t.setAttribute("aria-hidden", "true");
  }
  hold(t, e, r) {
    var a, n;
    let s = "property" in e ? e.property : e.kind, l = (a = this.held.get(t)) !== null && a !== void 0 ? a : /* @__PURE__ */ new Map();
    (n = l.get(s)) === null || n === void 0 || n.cancel(), l.set(s, r), this.held.set(t, l);
  }
  restore(t) {
    var e;
    for (let r of (e = t?.actions) !== null && e !== void 0 ? e : []) r.elements.length || this.deferred.add(r), Z(r) ? r.elements.forEach((a) => this.setVisible(a, r.kind === "show")) : r.hold && !pt(r) && this.apply(r, this.main, !0);
  }
  run(t, e, r = 0) {
    var a;
    e.pending = t;
    let n = /* @__PURE__ */ new Map();
    for (let s of t.actions) {
      let l = s.at + r, f = (a = n.get(l)) !== null && a !== void 0 ? a : [];
      f.push(s), n.set(l, f);
    }
    for (let [s, l] of n) {
      let f = () => {
        let o = wt(this.slide);
        for (let c of l) this.apply(c, e, o);
      };
      if (!s) f();
      else {
        let o = this.view.setTimeout(() => {
          e.timers.delete(o), f();
        }, s);
        e.timers.add(o);
      }
    }
    return t.duration;
  }
  apply(t, e, r) {
    var a;
    t.elements.length || this.deferred.add(t);
    for (let n of t.elements) {
      if (pt(t)) {
        this.applyMedia(n, t);
        continue;
      }
      let s = typeof n.animate == "function" && (t.duration > 0 || t.hold || t.kind === "paint" || t.kind === "textStyle"), l;
      if (Z(t)) {
        let c = this.visibilityAnimations.get(n);
        c && (c.onfinish = null, c.cancel(), this.visibilityAnimations.delete(n));
        let u = t.kind === "show";
        if (!t.effect || r || !s) {
          this.setVisible(n, u);
          continue;
        }
        if (!u && n.hasAttribute(bt)) continue;
        this.setVisible(n, !0);
        let d = u && t.effect === "wipe" && t.direction ? { left: "right", right: "left", up: "down", down: "up" }[t.direction] : t.direction, p = t.effect === "dissolve" ? Ct(n.ownerDocument) : void 0, h = p ?? W(t.effect, t.variant, d, !u);
        l = u ? h : h.slice().reverse();
      } else if (!s || r && !t.hold || t.kind === "model" && !this.animateModel || (l = t.kind === "model" ? [{}, {}] : Me(this.slide, n, t, this.boxes), !l.length)) continue;
      let f = we(t);
      if (r) {
        let c = { ...t.reverse ? l[0] : l[l.length - 1], offset: void 0 };
        l = [c, c], f = { duration: 0, fill: "forwards" }, t.kind === "model" && t.reverse && (f.direction = "reverse");
      }
      let o = n.animate(l, f);
      if (t.kind === "model" && ((a = this.animateModel) === null || a === void 0 || a.call(this, n, t, o).catch(() => {
      })), r) {
        this.hold(n, t, o);
        continue;
      }
      e.animations.add(o), Z(t) && this.visibilityAnimations.set(n, o), o.onfinish = () => {
        if (e.animations.delete(o), Z(t)) {
          if (this.visibilityAnimations.get(n) !== o) return;
          this.visibilityAnimations.delete(n), this.setVisible(n, t.kind === "show");
        } else t.hold && this.hold(n, t, o);
      };
    }
  }
  transferAudio(t) {
    for (let [e, r] of this.mediaState) r.slides && e.localName === "audio" && !e.paused && !e.ended && t(e, r, r.slides) && this.mediaState.delete(e);
  }
  applyMedia(t, e) {
    var r;
    let a = (r = this.posters.get(t)) === null || r === void 0 ? void 0 : r(e.kind === "play");
    if (e.kind === "play" || e.kind === "togglePause" && t.paused) {
      if (this.mediaState.has(t) || (this.mediaState.set(t, { loop: t.loop, volume: t.volume, muted: t.muted, slides: e.slides }), e.loop !== void 0 && (t.loop = e.loop), e.volume === 0 ? t.muted = !0 : e.volume !== void 0 && (t.volume = e.volume)), e.from !== void 0 && t.currentTime !== e.from) try {
        t.currentTime = e.from;
      } catch {
      }
      let n = t.play();
      n ? n.then(a, a ?? (() => {
      })) : a?.();
    } else t.paused || t.pause(), e.kind === "stop" && (t.currentTime = 0);
  }
  settle(t) {
    if (!t.timers.size && !t.animations.size) {
      t.pending = void 0;
      return;
    }
    let e = t.pending;
    this.cancel(t), this.restore(e);
  }
  cancel(t) {
    if (t === this.main) {
      for (let e of this.posters.values()) e();
      this.posters.clear();
    }
    t.pending = void 0;
    for (let e of t.timers) this.view.clearTimeout(e);
    for (let e of t.animations) e.onfinish = null, e.cancel();
    t.timers.clear(), t.animations.clear();
  }
  clear() {
    this.deferred.clear(), this.cancel(this.main);
    for (let t of this.triggers.values()) this.cancel(t.clock), t.index = 0;
    for (let t of this.held.values()) for (let e of t.values()) e.cancel();
    this.held.clear(), this.visibilityAnimations.clear();
  }
};
export {
  Pe as PptxShowAudio,
  Ce as PptxSlidePlayer,
  Ae as animateSlideTransition,
  Se as matchedModel,
  ke as prepareTransition,
  wt as reducesMotion
};
