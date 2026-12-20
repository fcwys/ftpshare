import { br as B, bo as Y, n as h } from "./engine-Cqwba5Lg.js";
var w = 1e-5, D = 2, q = 0.6;
function G(t) {
  return t === !1 ? !1 : t === "gap" ? "gap" : "arc";
}
h(G, "normalizeLineHops");
var j = 1e-6;
function v(t) {
  const n = [];
  for (let s = 0; s < t.length - 1; s++) n.push({
    a: t[s],
    b: t[s + 1]
  });
  return n;
}
h(v, "buildSegmentList");
function k(t, n, s, i) {
  const u = n.x - t.x, r = n.y - t.y, f = i.x - s.x, l = i.y - s.y, d = u * l - r * f;
  if (d === 0) return null;
  const o = s.x - t.x, e = s.y - t.y, a = (o * l - e * f) / d, c = (o * r - e * u) / d;
  return a <= j || a >= 1 - j || c <= j || c >= 1 - j ? null : {
    point: {
      x: t.x + a * u,
      y: t.y + a * r
    },
    tA: a,
    tB: c
  };
}
h(k, "segmentIntersection");
function T(t) {
  return Math.abs(t.b.x - t.a.x) >= Math.abs(t.b.y - t.a.y);
}
h(T, "isHorizontalSeg");
function R(t, n, s) {
  if (t.curve !== "rounded") return !1;
  const i = t.points, u = i[n], r = i[n + 1];
  if (!u || !r) return !1;
  const f = Math.hypot(r.x - u.x, r.y - u.y), l = s * f, d = B(t.cornerRadius), o = n > 0 ? S(i[n - 1], u, r, d) : null;
  if (o && l < o.cutLen) return !0;
  const e = n + 2 < i.length ? S(u, r, i[n + 2], d) : null;
  return e !== null && f - l < e.cutLen;
}
h(R, "crossingSitsInRoundedCorner");
function N(t) {
  const n = [];
  for (let s = 0; s < t.length; s++) {
    const i = t[s], u = v(i.points);
    for (let r = s + 1; r < t.length; r++) {
      const f = t[r], l = v(f.points);
      for (const [d, o] of u.entries()) for (const [e, a] of l.entries()) {
        const c = k(o.a, o.b, a.a, a.b);
        if (!c || R(i, d, c.tA) || R(f, e, c.tB)) continue;
        const y = T(o);
        y !== T(a) && y ? n.push({
          jumpEdgeId: i.id,
          otherEdgeId: f.id,
          segIndex: d,
          t: c.tA,
          point: c.point
        }) : n.push({
          jumpEdgeId: f.id,
          otherEdgeId: i.id,
          segIndex: e,
          t: c.tB,
          point: c.point
        });
      }
    }
  }
  return n;
}
h(N, "findEdgeIntersections");
function M(t) {
  const n = Math.round(t * 1e3) / 1e3;
  return Number.isInteger(n) ? `${n}` : `${n}`;
}
h(M, "fmt");
function A(t) {
  return `${M(t.x)},${M(t.y)}`;
}
h(A, "pointToString");
function P(t) {
  const n = t.b.x - t.a.x, s = t.b.y - t.a.y;
  return Math.abs(n) >= Math.abs(s) ? n >= 0 ? 1 : 0 : s >= 0 ? 1 : 0;
}
h(P, "getArcSweepFlag");
function F(t, n) {
  if (t.length < 2) return t.map((r) => ({ ...r }));
  const s = t.map((r) => ({ ...r })), i = n.arrowTypeStart && Y[n.arrowTypeStart];
  if (i) {
    const r = t[0], f = t[1], l = Math.atan2(f.y - r.y, f.x - r.x);
    s[0].x = r.x + i * Math.cos(l), s[0].y = r.y + i * Math.sin(l);
  }
  const u = n.arrowTypeEnd && Y[n.arrowTypeEnd];
  if (u) {
    const r = t.length, f = t[r - 2], l = t[r - 1], d = Math.atan2(l.y - f.y, l.x - f.x);
    s[r - 1].x = l.x - u * Math.cos(d), s[r - 1].y = l.y - u * Math.sin(d);
  }
  return s;
}
h(F, "applyMarkerOffsets");
function H(t, n, s, i, u) {
  const r = t.point.x, f = t.point.y, l = {
    x: r - n * t.r,
    y: f - s * t.r
  }, d = {
    x: r + n * t.r,
    y: f + s * t.r
  }, o = [`L${A(l)}`];
  return u === "arc" ? o.push(`A${M(t.r)},${M(t.r)} 0 0 ${i} ${A(d)}`) : o.push(`M${A(d)}`), o;
}
h(H, "emitJump");
function S(t, n, s, i) {
  const u = n.x - t.x, r = n.y - t.y, f = s.x - n.x, l = s.y - n.y, d = Math.hypot(u, r), o = Math.hypot(f, l);
  if (d < w || o < w) return null;
  const e = u / d, a = r / d, c = f / o, y = l / o, $ = e * c + a * y, m = Math.acos(Math.max(-1, Math.min(1, $)));
  if (m < w || Math.abs(Math.PI - m) < w) return null;
  const g = Math.min(i / Math.sin(m / 2), d / 2, o / 2);
  return {
    startX: n.x - e * g,
    startY: n.y - a * g,
    endX: n.x + c * g,
    endY: n.y + y * g,
    ctrlX: n.x,
    ctrlY: n.y,
    cutLen: g
  };
}
h(S, "computeRoundedCorner");
function J(t, n, s) {
  const i = t.points;
  if (i.length < 2) return "";
  const u = F(i, t), r = t.curve === "rounded", f = B(t.cornerRadius), l = v(u), d = /* @__PURE__ */ new Map();
  for (const e of n) {
    const a = l[e.segIndex];
    if (!a) continue;
    const c = Math.hypot(a.b.x - a.a.x, a.b.y - a.a.y), y = d.get(e.segIndex) ?? [];
    y.push({
      t: e.t,
      point: e.point,
      d: e.t * c,
      r: s.jumpRadius
    }), d.set(e.segIndex, y);
  }
  const o = [`M${A(u[0])}`];
  for (let e = 0; e < l.length; e++) {
    const a = l[e], c = Math.hypot(a.b.x - a.a.x, a.b.y - a.a.y), y = c === 0 ? 0 : (a.b.x - a.a.x) / c, $ = c === 0 ? 0 : (a.b.y - a.a.y) / c, m = P(a);
    let g = 0;
    if (r && e > 0) {
      const p = S(u[e - 1], u[e], u[e + 1] ?? u[e], f);
      p && (g = p.cutLen);
    }
    let L = c, x = null;
    r && e < l.length - 1 && (x = S(u[e], u[e + 1], u[e + 2] ?? u[e + 1], f), x && (L = c - x.cutLen));
    const E = s.jumpRadius * q, b = [...d.get(e) ?? []].sort((p, I) => p.t - I.t).filter((p) => {
      const I = Math.min(p.d - g, L - p.d) - D;
      return p.r = Math.min(p.r, I), p.r >= E;
    });
    for (let p = 0; p < b.length - 1; p++) {
      const I = b[p + 1].d - b[p].d;
      if (b[p].r + b[p + 1].r > I) {
        const X = I / 2;
        b[p].r = Math.min(b[p].r, X), b[p + 1].r = Math.min(b[p + 1].r, X);
      }
    }
    for (const p of b)
      p.r < E || o.push(...H(p, y, $, m, s.jumpStyle));
    r && x ? (o.push(`L${M(x.startX)},${M(x.startY)}`), o.push(`Q${M(x.ctrlX)},${M(x.ctrlY)} ${M(x.endX)},${M(x.endY)}`)) : o.push(`L${A(a.b)}`);
  }
  return o.join(" ");
}
h(J, "rewriteEdgePath");
function z(t) {
  return /^[\d\s+,.LMelm-]*$/.test(t);
}
h(z, "isStraightPath");
function C(t) {
  return t ? t === "linear" || t === "rounded" || t === "step" || t === "stepBefore" || t === "stepAfter" : !0;
}
h(C, "curveSupportsLineHops");
function O(t) {
  if (!t) return null;
  try {
    const n = typeof atob == "function" ? atob(t) : Buffer.from(t, "base64").toString(), s = JSON.parse(n);
    if (!Array.isArray(s)) return null;
    const i = [];
    for (const u of s) u && typeof u.x == "number" && typeof u.y == "number" && i.push({
      x: u.x,
      y: u.y
    });
    return i.length >= 2 ? i : null;
  } catch {
    return null;
  }
}
h(O, "decodeDataPoints");
function Q(t, n, s) {
  if (!s.enabled) return;
  const i = t.node();
  if (!i) return;
  const u = /* @__PURE__ */ new Map();
  for (const o of n) u.set(o.id, o);
  const r = /* @__PURE__ */ new Map();
  for (const o of i.querySelectorAll("path[data-id]")) {
    const e = o.getAttribute("data-id");
    e !== null && !r.has(e) && r.set(e, o);
  }
  const f = [];
  for (const o of n) {
    const e = r.get(o.id);
    if (!e) continue;
    const a = O(e.getAttribute("data-points")) ?? o.points;
    f.push({
      ...o,
      points: a
    });
  }
  const l = N(f);
  if (l.length === 0) return;
  const d = /* @__PURE__ */ new Map();
  for (const o of l) {
    const e = d.get(o.jumpEdgeId) ?? [];
    e.push(o), d.set(o.jumpEdgeId, e);
  }
  for (const o of f) {
    const e = d.get(o.id);
    if (!e || e.length === 0) continue;
    const a = u.get(o.id)?.curve;
    if (a !== void 0 && !C(a)) continue;
    const c = r.get(o.id);
    if (!c || a === void 0 && !z(c.getAttribute("d") ?? ""))
      continue;
    const y = c.getAttribute("style") ?? "", $ = /stroke-dasharray\s*:\s*0\s+([\d.]+)\s+[\d.]+\s+([\d.]+)/.exec(y), m = $ ? Number.parseFloat($[1]) : null, g = $ ? Number.parseFloat($[2]) : null, L = J(o, e, s);
    if (c.setAttribute("d", L), m !== null && g !== null && typeof c.getTotalLength == "function") {
      const x = c.getTotalLength(), E = `0 ${m} ${Math.max(0, x - m - g)} ${g}`, b = y.replace(/stroke-dasharray\s*:[^;]*;?/g, `stroke-dasharray: ${E};`).replace(/;\s*;+/g, ";");
      c.setAttribute("style", b);
    }
  }
}
h(Q, "applyLineJumpsToSvg");
export {
  Q as V,
  G as j
};
