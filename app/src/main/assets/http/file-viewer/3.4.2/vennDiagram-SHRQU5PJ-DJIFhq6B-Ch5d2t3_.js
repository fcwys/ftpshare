import { b as Bt, B as Ht, F as Xt, S as Vt, k as Yt, T as Kt, n as M, E as Mt, a8 as Zt, g as it, bg as Jt, ay as Qt, az as te, aA as ee, a as ne, v as se, I as re, bh as ie, J as ae } from "./engine-Cqwba5Lg.js";
var kt = (t, n) => ie(t, "a", -n), St = 1e-10;
function nt(t, n) {
  const s = le(t), e = s.filter((c) => oe(c, t));
  let r = 0, i = 0;
  const o = [];
  if (e.length > 1) {
    const c = Et(e);
    for (let l = 0; l < e.length; ++l) {
      const h = e[l];
      h.angle = Math.atan2(h.x - c.x, h.y - c.y);
    }
    e.sort((l, h) => h.angle - l.angle);
    let u = e[e.length - 1];
    for (let l = 0; l < e.length; ++l) {
      const h = e[l];
      i += (u.x + h.x) * (h.y - u.y);
      const d = {
        x: (h.x + u.x) / 2,
        y: (h.y + u.y) / 2
      };
      let f = null;
      for (let v = 0; v < h.parentIndex.length; ++v) if (u.parentIndex.includes(h.parentIndex[v])) {
        const y = t[h.parentIndex[v]], w = Math.atan2(h.x - y.x, h.y - y.y), T = Math.atan2(u.x - y.x, u.y - y.y);
        let g = T - w;
        g < 0 && (g += 2 * Math.PI);
        const p = T - g / 2;
        let m = q(d, {
          x: y.x + y.radius * Math.sin(p),
          y: y.y + y.radius * Math.cos(p)
        });
        m > y.radius * 2 && (m = y.radius * 2), (f == null || f.width > m) && (f = {
          circle: y,
          width: m,
          p1: h,
          p2: u,
          large: m > y.radius,
          sweep: !0
        });
      }
      f != null && (o.push(f), r += lt(f.circle.radius, f.width), u = h);
    }
  } else {
    let c = t[0];
    for (let l = 1; l < t.length; ++l) t[l].radius < c.radius && (c = t[l]);
    let u = !1;
    for (let l = 0; l < t.length; ++l) if (q(t[l], c) > Math.abs(c.radius - t[l].radius)) {
      u = !0;
      break;
    }
    u ? r = i = 0 : (r = c.radius * c.radius * Math.PI, o.push({
      circle: c,
      p1: {
        x: c.x,
        y: c.y + c.radius
      },
      p2: {
        x: c.x - St,
        y: c.y + c.radius
      },
      width: c.radius * 2,
      large: !0,
      sweep: !0
    }));
  }
  return i /= 2, n && (n.area = r + i, n.arcArea = r, n.polygonArea = i, n.arcs = o, n.innerPoints = e, n.intersectionPoints = s), r + i;
}
function oe(t, n) {
  return n.every((s) => q(t, s) < s.radius + St);
}
function le(t) {
  const n = [];
  for (let s = 0; s < t.length; ++s) for (let e = s + 1; e < t.length; ++e) {
    const r = Tt(t[s], t[e]);
    for (const i of r)
      i.parentIndex = [s, e], n.push(i);
  }
  return n;
}
function lt(t, n) {
  return t * t * Math.acos(1 - n / t) - (t - n) * Math.sqrt(n * (2 * t - n));
}
function q(t, n) {
  return Math.sqrt((t.x - n.x) * (t.x - n.x) + (t.y - n.y) * (t.y - n.y));
}
function gt(t, n, s) {
  if (s >= t + n) return 0;
  if (s <= Math.abs(t - n)) return Math.PI * Math.min(t, n) * Math.min(t, n);
  const e = t - (s * s - n * n + t * t) / (2 * s), r = n - (s * s - t * t + n * n) / (2 * s);
  return lt(t, e) + lt(n, r);
}
function Tt(t, n) {
  const s = q(t, n), e = t.radius, r = n.radius;
  if (s >= e + r || s <= Math.abs(e - r)) return [];
  const i = (e * e - r * r + s * s) / (2 * s), o = Math.sqrt(e * e - i * i), c = t.x + i * (n.x - t.x) / s, u = t.y + i * (n.y - t.y) / s, l = -(n.y - t.y) * (o / s), h = -(n.x - t.x) * (o / s);
  return [{
    x: c + l,
    y: u - h
  }, {
    x: c - l,
    y: u + h
  }];
}
function Et(t) {
  const n = {
    x: 0,
    y: 0
  };
  for (const s of t)
    n.x += s.x, n.y += s.y;
  return n.x /= t.length, n.y /= t.length, n;
}
function ce(t, n, s, e) {
  e = e || {};
  const r = e.maxIterations || 100, i = e.tolerance || 1e-10, o = t(n), c = t(s);
  let u = s - n;
  if (o * c > 0) throw "Initial bisect points must have opposite signs";
  if (o === 0) return n;
  if (c === 0) return s;
  for (let l = 0; l < r; ++l) {
    u /= 2;
    const h = n + u, d = t(h);
    if (d * o >= 0 && (n = h), Math.abs(u) < i || d === 0) return h;
  }
  return n + u;
}
function ct(t) {
  const n = new Array(t);
  for (let s = 0; s < t; ++s) n[s] = 0;
  return n;
}
function _t(t, n) {
  return ct(t).map(() => ct(n));
}
function Q(t, n) {
  let s = 0;
  for (let e = 0; e < t.length; ++e) s += t[e] * n[e];
  return s;
}
function ht(t) {
  return Math.sqrt(Q(t, t));
}
function ut(t, n, s) {
  for (let e = 0; e < n.length; ++e) t[e] = n[e] * s;
}
function K(t, n, s, e, r) {
  for (let i = 0; i < t.length; ++i) t[i] = n * s[i] + e * r[i];
}
function zt(t, n, s) {
  s = s || {};
  const e = s.maxIterations || n.length * 200, r = s.nonZeroDelta || 1.05, i = s.zeroDelta || 1e-3, o = s.minErrorDelta || 1e-6, c = s.minErrorDelta || 1e-5, u = s.rho !== void 0 ? s.rho : 1, l = s.chi !== void 0 ? s.chi : 2, h = s.psi !== void 0 ? s.psi : -0.5, d = s.sigma !== void 0 ? s.sigma : 0.5;
  let f;
  const v = n.length, y = new Array(v + 1);
  y[0] = n, y[0].fx = t(n), y[0].id = 0;
  for (let _ = 0; _ < v; ++_) {
    const a = n.slice();
    a[_] = a[_] ? a[_] * r : i, y[_ + 1] = a, y[_ + 1].fx = t(a), y[_ + 1].id = _ + 1;
  }
  function w(_) {
    for (let a = 0; a < _.length; a++) y[v][a] = _[a];
    y[v].fx = _.fx;
  }
  const T = (_, a) => _.fx - a.fx, g = n.slice(), p = n.slice(), m = n.slice(), x = n.slice();
  for (let _ = 0; _ < e; ++_) {
    if (y.sort(T), s.history) {
      const I = y.map((b) => {
        const E = b.slice();
        return E.fx = b.fx, E.id = b.id, E;
      });
      I.sort((b, E) => b.id - E.id), s.history.push({
        x: y[0].slice(),
        fx: y[0].fx,
        simplex: I
      });
    }
    f = 0;
    for (let I = 0; I < v; ++I) f = Math.max(f, Math.abs(y[0][I] - y[1][I]));
    if (Math.abs(y[0].fx - y[v].fx) < o && f < c) break;
    for (let I = 0; I < v; ++I) {
      g[I] = 0;
      for (let b = 0; b < v; ++b) g[I] += y[b][I];
      g[I] /= v;
    }
    const a = y[v];
    if (K(p, 1 + u, g, -u, a), p.fx = t(p), p.fx < y[0].fx)
      K(x, 1 + l, g, -l, a), x.fx = t(x), x.fx < p.fx ? w(x) : w(p);
    else if (p.fx >= y[v - 1].fx) {
      let I = !1;
      if (p.fx > a.fx ? (K(m, 1 + h, g, -h, a), m.fx = t(m), m.fx < a.fx ? w(m) : I = !0) : (K(m, 1 - h * u, g, h * u, a), m.fx = t(m), m.fx < p.fx ? w(m) : I = !0), I) {
        if (d >= 1) break;
        for (let b = 1; b < y.length; ++b)
          K(y[b], 1 - d, y[0], d, y[b]), y[b].fx = t(y[b]);
      }
    } else w(p);
  }
  return y.sort(T), {
    fx: y[0].fx,
    x: y[0]
  };
}
function he(t, n, s, e, r, i, o) {
  const c = s.fx, u = Q(s.fxprime, n);
  let l = c, h = c, d = u, f = 0;
  r = r || 1, i = i || 1e-6, o = o || 0.1;
  function v(y, w, T) {
    for (let g = 0; g < 16; ++g)
      if (r = (y + w) / 2, K(e.x, 1, s.x, r, n), l = e.fx = t(e.x, e.fxprime), d = Q(e.fxprime, n), l > c + i * r * u || l >= T) w = r;
      else {
        if (Math.abs(d) <= -o * u) return r;
        d * (w - y) >= 0 && (w = y), y = r, T = l;
      }
    return 0;
  }
  for (let y = 0; y < 10; ++y) {
    if (K(e.x, 1, s.x, r, n), l = e.fx = t(e.x, e.fxprime), d = Q(e.fxprime, n), l > c + i * r * u || y && l >= h) return v(f, r, h);
    if (Math.abs(d) <= -o * u) return r;
    if (d >= 0) return v(r, f, l);
    h = l, f = r, r *= 2;
  }
  return r;
}
function ue(t, n, s) {
  let e = {
    x: n.slice(),
    fx: 0,
    fxprime: n.slice()
  }, r = {
    x: n.slice(),
    fx: 0,
    fxprime: n.slice()
  };
  const i = n.slice();
  let o, c, u = 1, l;
  s = s || {}, l = s.maxIterations || n.length * 20, e.fx = t(e.x, e.fxprime), o = e.fxprime.slice(), ut(o, e.fxprime, -1);
  for (let h = 0; h < l; ++h) {
    if (u = he(t, o, e, r, u), s.history && s.history.push({
      x: e.x.slice(),
      fx: e.fx,
      fxprime: e.fxprime.slice(),
      alpha: u
    }), !u) ut(o, e.fxprime, -1);
    else {
      K(i, 1, r.fxprime, -1, e.fxprime);
      const d = Q(e.fxprime, e.fxprime), f = Math.max(0, Q(i, r.fxprime) / d);
      K(o, f, o, -1, r.fxprime), c = e, e = r, r = c;
    }
    if (ht(e.fxprime) <= 1e-5) break;
  }
  return s.history && s.history.push({
    x: e.x.slice(),
    fx: e.fx,
    fxprime: e.fxprime.slice(),
    alpha: u
  }), e;
}
function At(t, n = {}) {
  n.maxIterations = n.maxIterations || 500;
  const s = n.initialLayout || ge, e = n.lossFunction || tt, r = fe(t, n), i = s(r, n), o = Object.keys(i), c = [];
  for (const l of o)
    c.push(i[l].x), c.push(i[l].y);
  const u = zt((l) => {
    const h = {};
    for (let d = 0; d < o.length; ++d) {
      const f = o[d];
      h[f] = {
        x: l[2 * d],
        y: l[2 * d + 1],
        radius: i[f].radius
      };
    }
    return e(h, r);
  }, c, n).x;
  for (let l = 0; l < o.length; ++l) {
    const h = o[l];
    i[h].x = u[2 * l], i[h].y = u[2 * l + 1];
  }
  return i;
}
var $t = 1e-10;
function ft(t, n, s) {
  return Math.min(t, n) * Math.min(t, n) * Math.PI <= s + $t ? Math.abs(t - n) : ce((e) => gt(t, n, e) - s, 0, t + n);
}
function fe(t, n = {}) {
  const s = n.distinct, e = t.map((c) => Object.assign({}, c));
  function r(c) {
    return c.join(";");
  }
  if (s) {
    const c = /* @__PURE__ */ new Map();
    for (const u of e) for (let l = 0; l < u.sets.length; l++) {
      const h = String(u.sets[l]);
      c.set(h, u.size + (c.get(h) || 0));
      for (let d = l + 1; d < u.sets.length; d++) {
        const f = String(u.sets[d]), v = `${h};${f}`, y = `${f};${h}`;
        c.set(v, u.size + (c.get(v) || 0)), c.set(y, u.size + (c.get(y) || 0));
      }
    }
    for (const u of e) u.sets.length < 3 && (u.size = c.get(r(u.sets)));
  }
  const i = [], o = /* @__PURE__ */ new Set();
  for (const c of e) if (c.sets.length === 1) i.push(c.sets[0]);
  else if (c.sets.length === 2) {
    const u = c.sets[0], l = c.sets[1];
    o.add(r(c.sets)), o.add(r([l, u]));
  }
  i.sort((c, u) => c === u ? 0 : c < u ? -1 : 1);
  for (let c = 0; c < i.length; ++c) {
    const u = i[c];
    for (let l = c + 1; l < i.length; ++l) {
      const h = i[l];
      o.has(r([u, h])) || e.push({
        sets: [u, h],
        size: 0
      });
    }
  }
  return e;
}
function de(t, n, s) {
  const e = _t(n.length, n.length), r = _t(n.length, n.length);
  return t.filter((i) => i.sets.length === 2).forEach((i) => {
    const o = s[i.sets[0]], c = s[i.sets[1]], u = ft(Math.sqrt(n[o].size / Math.PI), Math.sqrt(n[c].size / Math.PI), i.size);
    e[o][c] = e[c][o] = u;
    let l = 0;
    i.size + 1e-10 >= Math.min(n[o].size, n[c].size) ? l = 1 : i.size <= 1e-10 && (l = -1), r[o][c] = r[c][o] = l;
  }), {
    distances: e,
    constraints: r
  };
}
function ye(t, n, s, e) {
  for (let i = 0; i < n.length; ++i) n[i] = 0;
  let r = 0;
  for (let i = 0; i < s.length; ++i) {
    const o = t[2 * i], c = t[2 * i + 1];
    for (let u = i + 1; u < s.length; ++u) {
      const l = t[2 * u], h = t[2 * u + 1], d = s[i][u], f = e[i][u], v = (l - o) * (l - o) + (h - c) * (h - c), y = Math.sqrt(v), w = v - d * d;
      f > 0 && y <= d || f < 0 && y >= d || (r += 2 * w * w, n[2 * i] += 4 * w * (o - l), n[2 * i + 1] += 4 * w * (c - h), n[2 * u] += 4 * w * (l - o), n[2 * u + 1] += 4 * w * (h - c));
    }
  }
  return r;
}
function ge(t, n = {}) {
  let s = pe(t, n);
  const e = n.lossFunction || tt;
  if (t.length >= 8) {
    const r = xe(t, n), i = e(r, t), o = e(s, t);
    i + 1e-8 < o && (s = r);
  }
  return s;
}
function xe(t, n = {}) {
  const s = n.restarts || 10, e = [], r = {};
  for (const f of t) f.sets.length === 1 && (r[f.sets[0]] = e.length, e.push(f));
  let { distances: i, constraints: o } = de(t, e, r);
  const c = ht(i.map(ht)) / i.length;
  i = i.map((f) => f.map((v) => v / c));
  const u = (f, v) => ye(f, v, i, o);
  let l = null;
  for (let f = 0; f < s; ++f) {
    const v = ue(u, ct(i.length * 2).map(Math.random), n);
    (!l || v.fx < l.fx) && (l = v);
  }
  const h = l.x, d = {};
  for (let f = 0; f < e.length; ++f) {
    const v = e[f];
    d[v.sets[0]] = {
      x: h[2 * f] * c,
      y: h[2 * f + 1] * c,
      radius: Math.sqrt(v.size / Math.PI)
    };
  }
  if (n.history) for (const f of n.history) ut(f.x, c);
  return d;
}
function pe(t, n) {
  const s = n && n.lossFunction ? n.lossFunction : tt, e = {}, r = {};
  for (const d of t) if (d.sets.length === 1) {
    const f = d.sets[0];
    e[f] = {
      x: 1e10,
      y: 1e10,
      rowid: e.length,
      size: d.size,
      radius: Math.sqrt(d.size / Math.PI)
    }, r[f] = [];
  }
  t = t.filter((d) => d.sets.length === 2);
  for (const d of t) {
    let f = d.weight != null ? d.weight : 1;
    const v = d.sets[0], y = d.sets[1];
    d.size + $t >= Math.min(e[v].size, e[y].size) && (f = 0), r[v].push({
      set: y,
      size: d.size,
      weight: f
    }), r[y].push({
      set: v,
      size: d.size,
      weight: f
    });
  }
  const i = [];
  Object.keys(r).forEach((d) => {
    let f = 0;
    for (let v = 0; v < r[d].length; ++v) f += r[d][v].size * r[d][v].weight;
    i.push({
      set: d,
      size: f
    });
  });
  function o(d, f) {
    return f.size - d.size;
  }
  i.sort(o);
  const c = {};
  function u(d) {
    return d.set in c;
  }
  function l(d, f) {
    e[f].x = d.x, e[f].y = d.y, c[f] = !0;
  }
  l({
    x: 0,
    y: 0
  }, i[0].set);
  for (let d = 1; d < i.length; ++d) {
    const f = i[d].set, v = r[f].filter(u), y = e[f];
    if (v.sort(o), v.length === 0) throw "ERROR: missing pairwise overlap information";
    const w = [];
    for (var h = 0; h < v.length; ++h) {
      const p = e[v[h].set], m = ft(y.radius, p.radius, v[h].size);
      w.push({
        x: p.x + m,
        y: p.y
      }), w.push({
        x: p.x - m,
        y: p.y
      }), w.push({
        y: p.y + m,
        x: p.x
      }), w.push({
        y: p.y - m,
        x: p.x
      });
      for (let x = h + 1; x < v.length; ++x) {
        const _ = e[v[x].set], a = ft(y.radius, _.radius, v[x].size), I = Tt({
          x: p.x,
          y: p.y,
          radius: m
        }, {
          x: _.x,
          y: _.y,
          radius: a
        });
        w.push(...I);
      }
    }
    let T = 1e50, g = w[0];
    for (const p of w) {
      e[f].x = p.x, e[f].y = p.y;
      const m = s(e, t);
      m < T && (T = m, g = p);
    }
    l(g, f);
  }
  return e;
}
function tt(t, n) {
  let s = 0;
  for (const e of n) {
    if (e.sets.length === 1) continue;
    let r;
    if (e.sets.length === 2) {
      const o = t[e.sets[0]], c = t[e.sets[1]];
      r = gt(o.radius, c.radius, q(o, c));
    } else r = nt(e.sets.map((o) => t[o]));
    const i = e.weight != null ? e.weight : 1;
    s += i * (r - e.size) * (r - e.size);
  }
  return s;
}
function Rt(t, n) {
  let s = 0;
  for (const e of n) {
    if (e.sets.length === 1) continue;
    let r;
    if (e.sets.length === 2) {
      const c = t[e.sets[0]], u = t[e.sets[1]];
      r = gt(c.radius, u.radius, q(c, u));
    } else r = nt(e.sets.map((c) => t[c]));
    const i = e.weight != null ? e.weight : 1, o = Math.log((r + 1) / (e.size + 1));
    s += i * o * o;
  }
  return s;
}
function me(t, n, s) {
  if (s == null ? t.sort((r, i) => i.radius - r.radius) : t.sort(s), t.length > 0) {
    const r = t[0].x, i = t[0].y;
    for (const o of t)
      o.x -= r, o.y -= i;
  }
  if (t.length === 2 && q(t[0], t[1]) < Math.abs(t[1].radius - t[0].radius) && (t[1].x = t[0].x + t[0].radius - t[1].radius - 1e-10, t[1].y = t[0].y), t.length > 1) {
    const r = Math.atan2(t[1].x, t[1].y) - n, i = Math.cos(r), o = Math.sin(r);
    for (const c of t) {
      const u = c.x, l = c.y;
      c.x = i * u - o * l, c.y = o * u + i * l;
    }
  }
  if (t.length > 2) {
    let r = Math.atan2(t[2].x, t[2].y) - n;
    for (; r < 0; ) r += 2 * Math.PI;
    for (; r > 2 * Math.PI; ) r -= 2 * Math.PI;
    if (r > Math.PI) {
      const i = t[1].y / (1e-10 + t[1].x);
      for (const o of t) {
        var e = (o.x + i * o.y) / (1 + i * i);
        o.x = 2 * e - o.x, o.y = 2 * e * i - o.y;
      }
    }
  }
}
function be(t) {
  t.forEach((r) => {
    r.parent = r;
  });
  function n(r) {
    return r.parent !== r && (r.parent = n(r.parent)), r.parent;
  }
  function s(r, i) {
    const o = n(r);
    o.parent = n(i);
  }
  for (let r = 0; r < t.length; ++r) for (let i = r + 1; i < t.length; ++i) {
    const o = t[r].radius + t[i].radius;
    q(t[r], t[i]) + 1e-10 < o && s(t[i], t[r]);
  }
  const e = /* @__PURE__ */ new Map();
  for (let r = 0; r < t.length; ++r) {
    const i = n(t[r]).parent.setid;
    e.has(i) || e.set(i, []), e.get(i).push(t[r]);
  }
  return t.forEach((r) => {
    delete r.parent;
  }), Array.from(e.values());
}
function dt(t) {
  const n = (s) => ({
    max: t.reduce((e, r) => Math.max(e, r[s] + r.radius), Number.NEGATIVE_INFINITY),
    min: t.reduce((e, r) => Math.min(e, r[s] - r.radius), Number.POSITIVE_INFINITY)
  });
  return {
    xRange: n("x"),
    yRange: n("y")
  };
}
function Dt(t, n, s) {
  n == null && (n = Math.PI / 2);
  let e = Pt(t).map((l) => Object.assign({}, l));
  const r = be(e);
  for (const l of r) {
    me(l, n, s);
    const h = dt(l);
    l.size = (h.xRange.max - h.xRange.min) * (h.yRange.max - h.yRange.min), l.bounds = h;
  }
  r.sort((l, h) => h.size - l.size), e = r[0];
  let i = e.bounds;
  const o = (i.xRange.max - i.xRange.min) / 50;
  function c(l, h, d) {
    if (!l) return;
    const f = l.bounds;
    let v, y;
    if (h) v = i.xRange.max - f.xRange.min + o;
    else {
      v = i.xRange.max - f.xRange.max;
      const w = (f.xRange.max - f.xRange.min) / 2 - (i.xRange.max - i.xRange.min) / 2;
      w < 0 && (v += w);
    }
    if (d) y = i.yRange.max - f.yRange.min + o;
    else {
      y = i.yRange.max - f.yRange.max;
      const w = (f.yRange.max - f.yRange.min) / 2 - (i.yRange.max - i.yRange.min) / 2;
      w < 0 && (y += w);
    }
    for (const w of l)
      w.x += v, w.y += y, e.push(w);
  }
  let u = 1;
  for (; u < r.length; )
    c(r[u], !0, !1), c(r[u + 1], !1, !0), c(r[u + 2], !0, !0), u += 3, i = dt(e);
  return Nt(e);
}
function Ot(t, n, s, e, r) {
  const i = Pt(t);
  n -= 2 * e, s -= 2 * e;
  const { xRange: o, yRange: c } = dt(i);
  if (o.max === o.min || c.max === c.min)
    return console.log("not scaling solution: zero size detected"), t;
  let u, l;
  if (r) {
    const v = Math.sqrt(r / Math.PI) * 2;
    u = n / v, l = s / v;
  } else
    u = n / (o.max - o.min), l = s / (c.max - c.min);
  const h = Math.min(l, u), d = (n - (o.max - o.min) * h) / 2, f = (s - (c.max - c.min) * h) / 2;
  return Nt(i.map((v) => ({
    radius: h * v.radius,
    x: e + d + (v.x - o.min) * h,
    y: e + f + (v.y - c.min) * h,
    setid: v.setid
  })));
}
function Nt(t) {
  const n = {};
  for (const s of t) n[s.setid] = s;
  return n;
}
function Pt(t) {
  return Object.keys(t).map((n) => Object.assign(t[n], { setid: n }));
}
function ve(t = {}) {
  let n = !1, s = 600, e = 350, r = 15, i = 1e3, o = Math.PI / 2, c = !0, u = null, l = !0, h = !0, d = null, f = null, v = !1, y = null, w = t && t.symmetricalTextCentre ? t.symmetricalTextCentre : !1, T = {}, g = t && t.colourScheme ? t.colourScheme : t && t.colorScheme ? t.colorScheme : [
    "#1f77b4",
    "#ff7f0e",
    "#2ca02c",
    "#d62728",
    "#9467bd",
    "#8c564b",
    "#e377c2",
    "#7f7f7f",
    "#bcbd22",
    "#17becf"
  ], p = 0, m = function(I) {
    if (I in T) return T[I];
    var b = T[I] = g[p];
    return p += 1, p >= g.length && (p = 0), b;
  }, x = At, _ = tt;
  function a(I) {
    let b = I.datum();
    const E = /* @__PURE__ */ new Set();
    b.forEach((k) => {
      k.size == 0 && k.sets.length == 1 && E.add(k.sets[0]);
    }), b = b.filter((k) => !k.sets.some((P) => E.has(P)));
    let R = {}, N = {};
    if (b.length > 0) {
      let k = x(b, {
        lossFunction: _,
        distinct: v
      });
      c && (k = Dt(k, o, f)), R = Ot(k, s, e, r, u), N = Ft(R, b, w);
    }
    const H = {};
    b.forEach((k) => {
      k.label && (H[k.sets] = k.label);
    });
    function j(k) {
      if (k.sets in H) return H[k.sets];
      if (k.sets.length == 1) return "" + k.sets[0];
    }
    I.selectAll("svg").data([R]).enter().append("svg");
    const z = I.select("svg");
    n ? z.attr("viewBox", `0 0 ${s} ${e}`) : z.attr("width", s).attr("height", e);
    const S = {};
    let $ = !1;
    z.selectAll(".venn-area path").each(function(k) {
      const P = this.getAttribute("d");
      k.sets.length == 1 && P && !v && ($ = !0, S[k.sets[0]] = _e(P));
    });
    function F(k) {
      return (P) => wt(k.sets.map((W) => {
        let Z = S[W], V = R[W];
        return Z || (Z = {
          x: s / 2,
          y: e / 2,
          radius: 1
        }), V || (V = {
          x: s / 2,
          y: e / 2,
          radius: 1
        }), {
          x: Z.x * (1 - P) + V.x * P,
          y: Z.y * (1 - P) + V.y * P,
          radius: Z.radius * (1 - P) + V.radius * P
        };
      }), y);
    }
    const D = z.selectAll(".venn-area").data(b, (k) => k.sets), U = D.enter().append("g").attr("class", (k) => `venn-area venn-${k.sets.length == 1 ? "circle" : "intersection"}${k.colour || k.color ? " venn-coloured" : ""}`).attr("data-venn-sets", (k) => k.sets.join("_")), L = U.append("path"), X = U.append("text").attr("class", "label").text((k) => j(k)).attr("text-anchor", "middle").attr("dy", ".35em").attr("x", s / 2).attr("y", e / 2);
    h && (L.style("fill-opacity", "0").filter((k) => k.sets.length == 1).style("fill", (k) => k.colour ? k.colour : k.color ? k.color : m(k.sets)).style("fill-opacity", ".25"), X.style("fill", (k) => k.colour || k.color ? "#FFF" : t.textFill ? t.textFill : k.sets.length == 1 ? m(k.sets) : "#444"));
    function A(k) {
      return typeof k.transition == "function" ? k.transition("venn").duration(i) : k;
    }
    let G = I;
    $ && typeof G.transition == "function" ? (G = A(I), G.selectAll("path").attrTween("d", F)) : G.selectAll("path").attr("d", (k) => wt(k.sets.map((P) => R[P])), y);
    const C = G.selectAll("text").filter((k) => k.sets in N).text((k) => j(k)).attr("x", (k) => Math.floor(N[k.sets].x)).attr("y", (k) => Math.floor(N[k.sets].y));
    l && ($ ? "on" in C ? C.on("end", at(R, j)) : C.each("end", at(R, j)) : C.each(at(R, j)));
    const O = A(D.exit()).remove();
    typeof D.transition == "function" && O.selectAll("path").attrTween("d", F);
    const Y = O.selectAll("text").attr("x", s / 2).attr("y", e / 2);
    return d !== null && (X.style("font-size", "0px"), C.style("font-size", d), Y.style("font-size", "0px")), {
      circles: R,
      textCentres: N,
      nodes: D,
      enter: U,
      update: G,
      exit: O
    };
  }
  return a.wrap = function(I) {
    return arguments.length ? (l = I, a) : l;
  }, a.useViewBox = function() {
    return n = !0, a;
  }, a.width = function(I) {
    return arguments.length ? (s = I, a) : s;
  }, a.height = function(I) {
    return arguments.length ? (e = I, a) : e;
  }, a.padding = function(I) {
    return arguments.length ? (r = I, a) : r;
  }, a.distinct = function(I) {
    return arguments.length ? (v = I, a) : v;
  }, a.colours = function(I) {
    return arguments.length ? (m = I, a) : m;
  }, a.colors = function(I) {
    return arguments.length ? (m = I, a) : m;
  }, a.fontSize = function(I) {
    return arguments.length ? (d = I, a) : d;
  }, a.round = function(I) {
    return arguments.length ? (y = I, a) : y;
  }, a.duration = function(I) {
    return arguments.length ? (i = I, a) : i;
  }, a.layoutFunction = function(I) {
    return arguments.length ? (x = I, a) : x;
  }, a.normalize = function(I) {
    return arguments.length ? (c = I, a) : c;
  }, a.scaleToFit = function(I) {
    return arguments.length ? (u = I, a) : u;
  }, a.styled = function(I) {
    return arguments.length ? (h = I, a) : h;
  }, a.orientation = function(I) {
    return arguments.length ? (o = I, a) : o;
  }, a.orientationOrder = function(I) {
    return arguments.length ? (f = I, a) : f;
  }, a.lossFunction = function(I) {
    return arguments.length ? (_ = I === "default" ? tt : I === "logRatio" ? Rt : I, a) : _;
  }, a;
}
function at(t, n) {
  return function(s) {
    const e = this, r = t[s.sets[0]].radius || 50, i = n(s) || "", o = i.split(/\s+/).reverse(), c = (i.length + o.length) / 3;
    let u = o.pop(), l = [u], h = 0;
    const d = 1.1;
    e.textContent = null;
    const f = [];
    function v(p) {
      const m = e.ownerDocument.createElementNS(e.namespaceURI, "tspan");
      return m.textContent = p, f.push(m), e.append(m), m;
    }
    let y = v(u);
    for (; u = o.pop(), !!u; ) {
      l.push(u);
      const p = l.join(" ");
      y.textContent = p, p.length > c && y.getComputedTextLength() > r && (l.pop(), y.textContent = l.join(" "), l = [u], y = v(u), h++);
    }
    const w = 0.35 - h * d / 2, T = e.getAttribute("x"), g = e.getAttribute("y");
    f.forEach((p, m) => {
      p.setAttribute("x", T), p.setAttribute("y", g), p.setAttribute("dy", `${w + m * d}em`);
    });
  };
}
function ot(t, n, s) {
  let e = n[0].radius - q(n[0], t);
  for (let r = 1; r < n.length; ++r) {
    const i = n[r].radius - q(n[r], t);
    i <= e && (e = i);
  }
  for (let r = 0; r < s.length; ++r) {
    const i = q(s[r], t) - s[r].radius;
    i <= e && (e = i);
  }
  return e;
}
function jt(t, n, s) {
  const e = [];
  for (const h of t)
    e.push({
      x: h.x,
      y: h.y
    }), e.push({
      x: h.x + h.radius / 2,
      y: h.y
    }), e.push({
      x: h.x - h.radius / 2,
      y: h.y
    }), e.push({
      x: h.x,
      y: h.y + h.radius / 2
    }), e.push({
      x: h.x,
      y: h.y - h.radius / 2
    });
  let r = e[0], i = ot(e[0], t, n);
  for (let h = 1; h < e.length; ++h) {
    const d = ot(e[h], t, n);
    d >= i && (r = e[h], i = d);
  }
  const o = zt((h) => -1 * ot({
    x: h[0],
    y: h[1]
  }, t, n), [r.x, r.y], {
    maxIterations: 500,
    minErrorDelta: 1e-10
  }).x, c = {
    x: s ? 0 : o[0],
    y: o[1]
  };
  let u = !0;
  for (const h of t) if (q(c, h) > h.radius) {
    u = !1;
    break;
  }
  for (const h of n) if (q(c, h) < h.radius) {
    u = !1;
    break;
  }
  if (u) return c;
  if (t.length == 1) return {
    x: t[0].x,
    y: t[0].y
  };
  const l = {};
  return nt(t, l), l.arcs.length === 0 ? {
    x: 0,
    y: -1e3,
    disjoint: !0
  } : l.arcs.length == 1 ? {
    x: l.arcs[0].circle.x,
    y: l.arcs[0].circle.y
  } : n.length ? jt(t, []) : Et(l.arcs.map((h) => h.p1));
}
function Ie(t) {
  const n = {}, s = Object.keys(t);
  for (const e of s) n[e] = [];
  for (let e = 0; e < s.length; e++) {
    const r = s[e], i = t[r];
    for (let o = e + 1; o < s.length; ++o) {
      const c = s[o], u = t[c], l = q(i, u);
      l + u.radius <= i.radius + 1e-10 ? n[c].push(r) : l + i.radius <= u.radius + 1e-10 && n[r].push(c);
    }
  }
  return n;
}
function Ft(t, n, s) {
  const e = {}, r = Ie(t);
  for (let i = 0; i < n.length; ++i) {
    const o = n[i].sets, c = {}, u = {};
    for (let f = 0; f < o.length; ++f) {
      c[o[f]] = !0;
      const v = r[o[f]];
      for (let y = 0; y < v.length; ++y) u[v[y]] = !0;
    }
    const l = [], h = [];
    for (let f in t) f in c ? l.push(t[f]) : f in u || h.push(t[f]);
    const d = jt(l, h, s);
    e[o] = d, d.disjoint && n[i].size > 0 && console.log("WARNING: area " + o + " not represented on screen");
  }
  return e;
}
function ke(t, n, s) {
  const e = [];
  return e.push(`
M`, t, n), e.push(`
m`, -s, 0), e.push(`
a`, s, s, 0, 1, 0, s * 2, 0), e.push(`
a`, s, s, 0, 1, 0, -s * 2, 0), e.join(" ");
}
function _e(t) {
  const n = t.split(" ");
  return {
    x: Number.parseFloat(n[1]),
    y: Number.parseFloat(n[2]),
    radius: -Number.parseFloat(n[4])
  };
}
function Lt(t) {
  if (t.length === 0) return [];
  const n = {};
  return nt(t, n), n.arcs;
}
function Ct(t, n) {
  if (t.length === 0) return "M 0 0";
  const s = Math.pow(10, n || 0), e = n != null ? (i) => Math.round(i * s) / s : (i) => i;
  if (t.length == 1) {
    const i = t[0].circle;
    return ke(e(i.x), e(i.y), e(i.radius));
  }
  const r = [
    `
M`,
    e(t[0].p2.x),
    e(t[0].p2.y)
  ];
  for (const i of t) {
    const o = e(i.circle.radius);
    r.push(`
A`, o, o, 0, i.large ? 1 : 0, i.sweep ? 1 : 0, e(i.p1.x), e(i.p1.y));
  }
  return r.join(" ");
}
function wt(t, n) {
  return Ct(Lt(t), n);
}
function we(t, n = {}) {
  const { lossFunction: s, layoutFunction: e = At, normalize: r = !0, orientation: i = Math.PI / 2, orientationOrder: o, width: c = 600, height: u = 350, padding: l = 15, scaleToFit: h = !1, symmetricalTextCentre: d = !1, distinct: f, round: v = 2 } = n;
  let y = e(t, {
    lossFunction: s === "default" || !s ? tt : s === "logRatio" ? Rt : s,
    distinct: f
  });
  r && (y = Dt(y, i, o));
  const w = Ot(y, c, u, l, h), T = Ft(w, t, d), g = new Map(Object.keys(w).map((x) => [x, {
    set: x,
    x: w[x].x,
    y: w[x].y,
    radius: w[x].radius
  }])), p = t.map((x) => {
    const _ = x.sets.map((I) => g.get(I)), a = Lt(_);
    return {
      circles: _,
      arcs: a,
      path: Ct(a, v),
      area: x,
      has: new Set(x.sets)
    };
  });
  function m(x) {
    let _ = "";
    for (const a of p) a.has.size > x.length && x.every((I) => a.has.has(I)) && (_ += " " + a.path);
    return _;
  }
  return p.map(({ circles: x, arcs: _, path: a, area: I }) => ({
    data: I,
    text: T[I.sets],
    circles: x,
    arcs: _,
    path: a,
    distinctPath: a + m(I.sets)
  }));
}
var yt = (function() {
  var t = /* @__PURE__ */ M(function(g, p, m, x) {
    for (m = m || {}, x = g.length; x--; m[g[x]] = p) ;
    return m;
  }, "o"), n = [5, 8], s = [
    7,
    8,
    11,
    12,
    17,
    19,
    22,
    24
  ], e = [1, 17], r = [1, 18], i = [
    7,
    8,
    11,
    12,
    14,
    15,
    16,
    17,
    19,
    20,
    21,
    22,
    24,
    27
  ], o = [1, 31], c = [1, 39], u = [
    7,
    8,
    11,
    12,
    17,
    19,
    22,
    24,
    27
  ], l = [1, 57], h = [1, 56], d = [1, 58], f = [1, 59], v = [1, 60], y = [
    7,
    8,
    11,
    12,
    16,
    17,
    19,
    20,
    22,
    24,
    27,
    31,
    32,
    33
  ], w = {
    trace: /* @__PURE__ */ M(function() {
    }, "trace"),
    yy: {},
    symbols_: {
      error: 2,
      start: 3,
      optNewlines: 4,
      VENN: 5,
      document: 6,
      EOF: 7,
      NEWLINE: 8,
      line: 9,
      statement: 10,
      TITLE: 11,
      SET: 12,
      identifier: 13,
      BRACKET_LABEL: 14,
      COLON: 15,
      NUMERIC: 16,
      UNION: 17,
      identifierList: 18,
      TEXT: 19,
      IDENTIFIER: 20,
      STRING: 21,
      INDENT_TEXT: 22,
      indentedTextTail: 23,
      STYLE: 24,
      stylesOpt: 25,
      styleField: 26,
      COMMA: 27,
      styleValue: 28,
      valueTokens: 29,
      valueToken: 30,
      HEXCOLOR: 31,
      RGBCOLOR: 32,
      RGBACOLOR: 33,
      $accept: 0,
      $end: 1
    },
    terminals_: {
      2: "error",
      5: "VENN",
      7: "EOF",
      8: "NEWLINE",
      11: "TITLE",
      12: "SET",
      14: "BRACKET_LABEL",
      15: "COLON",
      16: "NUMERIC",
      17: "UNION",
      19: "TEXT",
      20: "IDENTIFIER",
      21: "STRING",
      22: "INDENT_TEXT",
      24: "STYLE",
      27: "COMMA",
      31: "HEXCOLOR",
      32: "RGBCOLOR",
      33: "RGBACOLOR"
    },
    productions_: [
      0,
      [3, 4],
      [4, 0],
      [4, 2],
      [6, 0],
      [6, 2],
      [9, 1],
      [9, 1],
      [10, 1],
      [10, 2],
      [10, 3],
      [10, 4],
      [10, 5],
      [10, 2],
      [10, 3],
      [10, 4],
      [10, 5],
      [10, 3],
      [10, 3],
      [10, 3],
      [10, 4],
      [10, 4],
      [10, 2],
      [10, 3],
      [23, 1],
      [23, 1],
      [23, 1],
      [23, 2],
      [23, 2],
      [25, 1],
      [25, 3],
      [26, 3],
      [28, 1],
      [28, 1],
      [29, 1],
      [29, 2],
      [30, 1],
      [30, 1],
      [30, 1],
      [30, 1],
      [30, 1],
      [18, 1],
      [18, 3],
      [13, 1],
      [13, 1]
    ],
    performAction: /* @__PURE__ */ M(function(g, p, m, x, _, a, I) {
      var b = a.length - 1;
      switch (_) {
        case 1:
          return a[b - 1];
        case 2:
        case 3:
        case 4:
          this.$ = [];
          break;
        case 5:
          a[b - 1].push(a[b]), this.$ = a[b - 1];
          break;
        case 6:
          this.$ = [];
          break;
        case 7:
        case 22:
        case 32:
        case 36:
        case 37:
        case 38:
        case 39:
        case 40:
          this.$ = a[b];
          break;
        case 8:
          x.setDiagramTitle(a[b].substr(6)), this.$ = a[b].substr(6);
          break;
        case 9:
          x.addSubsetData([a[b]], void 0, void 0), x.setIndentMode && x.setIndentMode(!0);
          break;
        case 10:
          x.addSubsetData([a[b - 1]], a[b], void 0), x.setIndentMode && x.setIndentMode(!0);
          break;
        case 11:
          x.addSubsetData([a[b - 2]], void 0, parseFloat(a[b])), x.setIndentMode && x.setIndentMode(!0);
          break;
        case 12:
          x.addSubsetData([a[b - 3]], a[b - 2], parseFloat(a[b])), x.setIndentMode && x.setIndentMode(!0);
          break;
        case 13:
          if (a[b].length < 2) throw new Error("union requires multiple identifiers");
          x.validateUnionIdentifiers && x.validateUnionIdentifiers(a[b]), x.addSubsetData(a[b], void 0, void 0), x.setIndentMode && x.setIndentMode(!0);
          break;
        case 14:
          if (a[b - 1].length < 2) throw new Error("union requires multiple identifiers");
          x.validateUnionIdentifiers && x.validateUnionIdentifiers(a[b - 1]), x.addSubsetData(a[b - 1], a[b], void 0), x.setIndentMode && x.setIndentMode(!0);
          break;
        case 15:
          if (a[b - 2].length < 2) throw new Error("union requires multiple identifiers");
          x.validateUnionIdentifiers && x.validateUnionIdentifiers(a[b - 2]), x.addSubsetData(a[b - 2], void 0, parseFloat(a[b])), x.setIndentMode && x.setIndentMode(!0);
          break;
        case 16:
          if (a[b - 3].length < 2) throw new Error("union requires multiple identifiers");
          x.validateUnionIdentifiers && x.validateUnionIdentifiers(a[b - 3]), x.addSubsetData(a[b - 3], a[b - 2], parseFloat(a[b])), x.setIndentMode && x.setIndentMode(!0);
          break;
        case 17:
        case 18:
        case 19:
          x.addTextData(a[b - 1], a[b], void 0);
          break;
        case 20:
        case 21:
          x.addTextData(a[b - 2], a[b - 1], a[b]);
          break;
        case 23:
          x.addStyleData(a[b - 1], a[b]);
          break;
        case 24:
        case 25:
        case 26:
          var E = x.getCurrentSets();
          if (!E) throw new Error("text requires set");
          x.addTextData(E, a[b], void 0);
          break;
        case 27:
        case 28:
          var E = x.getCurrentSets();
          if (!E) throw new Error("text requires set");
          x.addTextData(E, a[b - 1], a[b]);
          break;
        case 29:
        case 41:
          this.$ = [a[b]];
          break;
        case 30:
        case 42:
          this.$ = [...a[b - 2], a[b]];
          break;
        case 31:
          this.$ = [a[b - 2], a[b]];
          break;
        case 33:
          this.$ = a[b].join(" ");
          break;
        case 34:
          this.$ = [a[b]];
          break;
        case 35:
          a[b - 1].push(a[b]), this.$ = a[b - 1];
          break;
        case 43:
        case 44:
          this.$ = a[b];
      }
    }, "anonymous"),
    table: [
      t(n, [2, 2], {
        3: 1,
        4: 2
      }),
      { 1: [3] },
      {
        5: [1, 3],
        8: [1, 4]
      },
      t(s, [2, 4], { 6: 5 }),
      t(n, [2, 3]),
      {
        7: [1, 6],
        8: [1, 8],
        9: 7,
        10: 9,
        11: [1, 10],
        12: [1, 11],
        17: [1, 12],
        19: [1, 13],
        22: [1, 14],
        24: [1, 15]
      },
      { 1: [2, 1] },
      t(s, [2, 5]),
      t(s, [2, 6]),
      t(s, [2, 7]),
      t(s, [2, 8]),
      {
        13: 16,
        20: e,
        21: r
      },
      {
        13: 20,
        18: 19,
        20: e,
        21: r
      },
      {
        13: 20,
        18: 21,
        20: e,
        21: r
      },
      {
        16: [1, 25],
        20: [1, 23],
        21: [1, 24],
        23: 22
      },
      {
        13: 20,
        18: 26,
        20: e,
        21: r
      },
      t(s, [2, 9], {
        14: [1, 27],
        15: [1, 28]
      }),
      t(i, [2, 43]),
      t(i, [2, 44]),
      t(s, [2, 13], {
        14: [1, 29],
        15: [1, 30],
        27: o
      }),
      t(i, [2, 41]),
      {
        16: [1, 34],
        20: [1, 32],
        21: [1, 33],
        27: o
      },
      t(s, [2, 22]),
      t(s, [2, 24], { 14: [1, 35] }),
      t(s, [2, 25], { 14: [1, 36] }),
      t(s, [2, 26]),
      {
        20: c,
        25: 37,
        26: 38,
        27: o
      },
      t(s, [2, 10], { 15: [1, 40] }),
      { 16: [1, 41] },
      t(s, [2, 14], { 15: [1, 42] }),
      { 16: [1, 43] },
      {
        13: 44,
        20: e,
        21: r
      },
      t(s, [2, 17], { 14: [1, 45] }),
      t(s, [2, 18], { 14: [1, 46] }),
      t(s, [2, 19]),
      t(s, [2, 27]),
      t(s, [2, 28]),
      t(s, [2, 23], { 27: [1, 47] }),
      t(u, [2, 29]),
      { 15: [1, 48] },
      { 16: [1, 49] },
      t(s, [2, 11]),
      { 16: [1, 50] },
      t(s, [2, 15]),
      t(i, [2, 42]),
      t(s, [2, 20]),
      t(s, [2, 21]),
      {
        20: c,
        26: 51
      },
      {
        16: l,
        20: h,
        21: [1, 53],
        28: 52,
        29: 54,
        30: 55,
        31: d,
        32: f,
        33: v
      },
      t(s, [2, 12]),
      t(s, [2, 16]),
      t(u, [2, 30]),
      t(u, [2, 31]),
      t(u, [2, 32]),
      t(u, [2, 33], {
        30: 61,
        16: l,
        20: h,
        31: d,
        32: f,
        33: v
      }),
      t(y, [2, 34]),
      t(y, [2, 36]),
      t(y, [2, 37]),
      t(y, [2, 38]),
      t(y, [2, 39]),
      t(y, [2, 40]),
      t(y, [2, 35])
    ],
    defaultActions: { 6: [2, 1] },
    parseError: /* @__PURE__ */ M(function(g, p) {
      if (p.recoverable) this.trace(g);
      else {
        var m = new Error(g);
        throw m.hash = p, m;
      }
    }, "parseError"),
    parse: /* @__PURE__ */ M(function(g) {
      var p = this, m = [0], x = [], _ = [null], a = [], I = this.table, b = "", E = 0, R = 0, N = 0, H = 2, j = 1, z = a.slice.call(arguments, 1), S = Object.create(this.lexer), $ = { yy: {} };
      for (var F in this.yy) Object.prototype.hasOwnProperty.call(this.yy, F) && ($.yy[F] = this.yy[F]);
      S.setInput(g, $.yy), $.yy.lexer = S, $.yy.parser = this, typeof S.yylloc > "u" && (S.yylloc = {});
      var D = S.yylloc;
      a.push(D);
      var U = S.options && S.options.ranges;
      typeof $.yy.parseError == "function" ? this.parseError = $.yy.parseError : this.parseError = Object.getPrototypeOf(this).parseError;
      function L(B) {
        m.length = m.length - 2 * B, _.length = _.length - B, a.length = a.length - B;
      }
      M(L, "popStack");
      function X() {
        var B = x.pop() || S.lex() || j;
        return typeof B != "number" && (B instanceof Array && (x = B, B = x.pop()), B = p.symbols_[B] || B), B;
      }
      M(X, "lex");
      for (var A, G, C, O, Y, k = {}, P, W, Z, V; ; ) {
        if (C = m[m.length - 1], this.defaultActions[C] ? O = this.defaultActions[C] : ((A === null || typeof A > "u") && (A = X()), O = I[C] && I[C][A]), typeof O > "u" || !O.length || !O[0]) {
          var rt = "";
          V = [];
          for (P in I[C]) this.terminals_[P] && P > H && V.push("'" + this.terminals_[P] + "'");
          S.showPosition ? rt = "Parse error on line " + (E + 1) + `:
` + S.showPosition() + `
Expecting ` + V.join(", ") + ", got '" + (this.terminals_[A] || A) + "'" : rt = "Parse error on line " + (E + 1) + ": Unexpected " + (A == j ? "end of input" : "'" + (this.terminals_[A] || A) + "'"), this.parseError(rt, {
            text: S.match,
            token: this.terminals_[A] || A,
            line: S.yylineno,
            loc: D,
            expected: V
          });
        }
        if (O[0] instanceof Array && O.length > 1) throw new Error("Parse Error: multiple actions possible at state: " + C + ", token: " + A);
        switch (O[0]) {
          case 1:
            m.push(A), _.push(S.yytext), a.push(S.yylloc), m.push(O[1]), A = null, G ? (A = G, G = null) : (R = S.yyleng, b = S.yytext, E = S.yylineno, D = S.yylloc, N > 0);
            break;
          case 2:
            if (W = this.productions_[O[1]][1], k.$ = _[_.length - W], k._$ = {
              first_line: a[a.length - (W || 1)].first_line,
              last_line: a[a.length - 1].last_line,
              first_column: a[a.length - (W || 1)].first_column,
              last_column: a[a.length - 1].last_column
            }, U && (k._$.range = [a[a.length - (W || 1)].range[0], a[a.length - 1].range[1]]), Y = this.performAction.apply(k, [
              b,
              R,
              E,
              $.yy,
              O[1],
              _,
              a
            ].concat(z)), typeof Y < "u") return Y;
            W && (m = m.slice(0, -1 * W * 2), _ = _.slice(0, -1 * W), a = a.slice(0, -1 * W)), m.push(this.productions_[O[1]][0]), _.push(k.$), a.push(k._$), Z = I[m[m.length - 2]][m[m.length - 1]], m.push(Z);
            break;
          case 3:
            return !0;
        }
      }
      return !0;
    }, "parse")
  };
  w.lexer = /* @__PURE__ */ (function() {
    return {
      EOF: 1,
      parseError: /* @__PURE__ */ M(function(g, p) {
        if (this.yy.parser) this.yy.parser.parseError(g, p);
        else throw new Error(g);
      }, "parseError"),
      setInput: /* @__PURE__ */ M(function(g, p) {
        return this.yy = p || this.yy || {}, this._input = g, this._more = this._backtrack = this.done = !1, this.yylineno = this.yyleng = 0, this.yytext = this.matched = this.match = "", this.conditionStack = ["INITIAL"], this.yylloc = {
          first_line: 1,
          first_column: 0,
          last_line: 1,
          last_column: 0
        }, this.options.ranges && (this.yylloc.range = [0, 0]), this.offset = 0, this;
      }, "setInput"),
      input: /* @__PURE__ */ M(function() {
        var g = this._input[0];
        return this.yytext += g, this.yyleng++, this.offset++, this.match += g, this.matched += g, g.match(/(?:\r\n?|\n).*/g) ? (this.yylineno++, this.yylloc.last_line++) : this.yylloc.last_column++, this.options.ranges && this.yylloc.range[1]++, this._input = this._input.slice(1), g;
      }, "input"),
      unput: /* @__PURE__ */ M(function(g) {
        var p = g.length, m = g.split(/(?:\r\n?|\n)/g);
        this._input = g + this._input, this.yytext = this.yytext.substr(0, this.yytext.length - p), this.offset -= p;
        var x = this.match.split(/(?:\r\n?|\n)/g);
        this.match = this.match.substr(0, this.match.length - 1), this.matched = this.matched.substr(0, this.matched.length - 1), m.length - 1 && (this.yylineno -= m.length - 1);
        var _ = this.yylloc.range;
        return this.yylloc = {
          first_line: this.yylloc.first_line,
          last_line: this.yylineno + 1,
          first_column: this.yylloc.first_column,
          last_column: m ? (m.length === x.length ? this.yylloc.first_column : 0) + x[x.length - m.length].length - m[0].length : this.yylloc.first_column - p
        }, this.options.ranges && (this.yylloc.range = [_[0], _[0] + this.yyleng - p]), this.yyleng = this.yytext.length, this;
      }, "unput"),
      more: /* @__PURE__ */ M(function() {
        return this._more = !0, this;
      }, "more"),
      reject: /* @__PURE__ */ M(function() {
        if (this.options.backtrack_lexer) this._backtrack = !0;
        else return this.parseError("Lexical error on line " + (this.yylineno + 1) + `. You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).
` + this.showPosition(), {
          text: "",
          token: null,
          line: this.yylineno
        });
        return this;
      }, "reject"),
      less: /* @__PURE__ */ M(function(g) {
        this.unput(this.match.slice(g));
      }, "less"),
      pastInput: /* @__PURE__ */ M(function() {
        var g = this.matched.substr(0, this.matched.length - this.match.length);
        return (g.length > 20 ? "..." : "") + g.substr(-20).replace(/\n/g, "");
      }, "pastInput"),
      upcomingInput: /* @__PURE__ */ M(function() {
        var g = this.match;
        return g.length < 20 && (g += this._input.substr(0, 20 - g.length)), (g.substr(0, 20) + (g.length > 20 ? "..." : "")).replace(/\n/g, "");
      }, "upcomingInput"),
      showPosition: /* @__PURE__ */ M(function() {
        var g = this.pastInput(), p = new Array(g.length + 1).join("-");
        return g + this.upcomingInput() + `
` + p + "^";
      }, "showPosition"),
      test_match: /* @__PURE__ */ M(function(g, p) {
        var m, x, _;
        if (this.options.backtrack_lexer && (_ = {
          yylineno: this.yylineno,
          yylloc: {
            first_line: this.yylloc.first_line,
            last_line: this.last_line,
            first_column: this.yylloc.first_column,
            last_column: this.yylloc.last_column
          },
          yytext: this.yytext,
          match: this.match,
          matches: this.matches,
          matched: this.matched,
          yyleng: this.yyleng,
          offset: this.offset,
          _more: this._more,
          _input: this._input,
          yy: this.yy,
          conditionStack: this.conditionStack.slice(0),
          done: this.done
        }, this.options.ranges && (_.yylloc.range = this.yylloc.range.slice(0))), x = g[0].match(/(?:\r\n?|\n).*/g), x && (this.yylineno += x.length), this.yylloc = {
          first_line: this.yylloc.last_line,
          last_line: this.yylineno + 1,
          first_column: this.yylloc.last_column,
          last_column: x ? x[x.length - 1].length - x[x.length - 1].match(/\r?\n?/)[0].length : this.yylloc.last_column + g[0].length
        }, this.yytext += g[0], this.match += g[0], this.matches = g, this.yyleng = this.yytext.length, this.options.ranges && (this.yylloc.range = [this.offset, this.offset += this.yyleng]), this._more = !1, this._backtrack = !1, this._input = this._input.slice(g[0].length), this.matched += g[0], m = this.performAction.call(this, this.yy, this, p, this.conditionStack[this.conditionStack.length - 1]), this.done && this._input && (this.done = !1), m) return m;
        if (this._backtrack) {
          for (var a in _) this[a] = _[a];
          return !1;
        }
        return !1;
      }, "test_match"),
      next: /* @__PURE__ */ M(function() {
        if (this.done) return this.EOF;
        this._input || (this.done = !0);
        var g, p, m, x;
        this._more || (this.yytext = "", this.match = "");
        for (var _ = this._currentRules(), a = 0; a < _.length; a++)
          if (m = this._input.match(this.rules[_[a]]), m && (!p || m[0].length > p[0].length)) {
            if (p = m, x = a, this.options.backtrack_lexer) {
              if (g = this.test_match(m, _[a]), g !== !1) return g;
              if (this._backtrack) {
                p = !1;
                continue;
              } else return !1;
            } else if (!this.options.flex) break;
          }
        return p ? (g = this.test_match(p, _[x]), g !== !1 ? g : !1) : this._input === "" ? this.EOF : this.parseError("Lexical error on line " + (this.yylineno + 1) + `. Unrecognized text.
` + this.showPosition(), {
          text: "",
          token: null,
          line: this.yylineno
        });
      }, "next"),
      lex: /* @__PURE__ */ M(function() {
        var g = this.next();
        return g || this.lex();
      }, "lex"),
      begin: /* @__PURE__ */ M(function(g) {
        this.conditionStack.push(g);
      }, "begin"),
      popState: /* @__PURE__ */ M(function() {
        return this.conditionStack.length - 1 > 0 ? this.conditionStack.pop() : this.conditionStack[0];
      }, "popState"),
      _currentRules: /* @__PURE__ */ M(function() {
        return this.conditionStack.length && this.conditionStack[this.conditionStack.length - 1] ? this.conditions[this.conditionStack[this.conditionStack.length - 1]].rules : this.conditions.INITIAL.rules;
      }, "_currentRules"),
      topState: /* @__PURE__ */ M(function(g) {
        return g = this.conditionStack.length - 1 - Math.abs(g || 0), g >= 0 ? this.conditionStack[g] : "INITIAL";
      }, "topState"),
      pushState: /* @__PURE__ */ M(function(g) {
        this.begin(g);
      }, "pushState"),
      stateStackSize: /* @__PURE__ */ M(function() {
        return this.conditionStack.length;
      }, "stateStackSize"),
      options: { "case-insensitive": !0 },
      performAction: /* @__PURE__ */ M(function(g, p, m, x) {
        switch (m) {
          case 0:
            break;
          case 1:
            break;
          case 2:
            break;
          case 3:
            if (g.getIndentMode && g.getIndentMode())
              return g.consumeIndentText = !0, this.begin("INITIAL"), 22;
            break;
          case 4:
            break;
          case 5:
            g.setIndentMode && g.setIndentMode(!1), this.begin("INITIAL"), this.unput(p.yytext);
            break;
          case 6:
            return this.begin("bol"), 8;
          case 7:
            break;
          case 8:
            break;
          case 9:
            return 7;
          case 10:
            return 11;
          case 11:
            return 5;
          case 12:
            return 12;
          case 13:
            return 17;
          case 14:
            if (g.consumeIndentText) g.consumeIndentText = !1;
            else return 19;
            break;
          case 15:
            return 24;
          case 16:
            return p.yytext = p.yytext.slice(2, -2), 14;
          case 17:
            return p.yytext = p.yytext.slice(1, -1).trim(), 14;
          case 18:
            return 16;
          case 19:
            return 31;
          case 20:
            return 33;
          case 21:
            return 32;
          case 22:
            return 20;
          case 23:
            return 21;
          case 24:
            return 27;
          case 25:
            return 15;
        }
      }, "anonymous"),
      rules: [
        /^(?:%%(?!\{)[^\n]*)/i,
        /^(?:[^\}]%%[^\n]*)/i,
        /^(?:[ \t]+(?=[\n\r]))/i,
        /^(?:[ \t]+(?=text\b))/i,
        /^(?:[ \t]+)/i,
        /^(?:[^ \t\n\r])/i,
        /^(?:[\n\r]+)/i,
        /^(?:%%[^\n]*)/i,
        /^(?:[ \t]+)/i,
        /^(?:$)/i,
        /^(?:title\s[^#\n;]+)/i,
        /^(?:venn-beta\b)/i,
        /^(?:set\b)/i,
        /^(?:union\b)/i,
        /^(?:text\b)/i,
        /^(?:style\b)/i,
        /^(?:\["[^\"]*"\])/i,
        /^(?:\[[^\]\"]+\])/i,
        /^(?:[+-]?(\d+(\.\d+)?|\.\d+))/i,
        /^(?:#[0-9a-fA-F]{3,8})/i,
        /^(?:rgba\(\s*[0-9.]+\s*[,]\s*[0-9.]+\s*[,]\s*[0-9.]+\s*[,]\s*[0-9.]+\s*\))/i,
        /^(?:rgb\(\s*[0-9.]+\s*[,]\s*[0-9.]+\s*[,]\s*[0-9.]+\s*\))/i,
        /^(?:[A-Za-z_][A-Za-z0-9\-_]*)/i,
        /^(?:"[^\"]*")/i,
        /^(?:,)/i,
        /^(?::)/i
      ],
      conditions: {
        bol: {
          rules: [
            0,
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            9,
            10,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18,
            19,
            20,
            21,
            22,
            23,
            24,
            25
          ],
          inclusive: !0
        },
        INITIAL: {
          rules: [
            0,
            1,
            6,
            7,
            8,
            9,
            10,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18,
            19,
            20,
            21,
            22,
            23,
            24,
            25
          ],
          inclusive: !0
        }
      }
    };
  })();
  function T() {
    this.yy = {};
  }
  return M(T, "Parser"), T.prototype = w, w.Parser = T, new T();
})();
yt.parser = yt;
var Me = yt, xt = [], pt = [], mt = [], bt = /* @__PURE__ */ new Set(), vt, It = !1, Se = /* @__PURE__ */ M((t, n, s) => {
  const e = st(t).sort(), r = s ?? 10 / Math.pow(t.length, 2);
  vt = e, e.length === 1 && bt.add(e[0]), xt.push({
    sets: e,
    size: r,
    label: n ? et(n) : void 0
  });
}, "addSubsetData"), Te = /* @__PURE__ */ M(() => xt, "getSubsetData"), et = /* @__PURE__ */ M((t) => {
  const n = t.trim();
  return n.length >= 2 && n.startsWith('"') && n.endsWith('"') ? n.slice(1, -1) : n;
}, "normalizeText"), Ee = /* @__PURE__ */ M((t) => t && et(t), "normalizeStyleValue"), ze = /* @__PURE__ */ M((t, n, s) => {
  const e = et(n);
  pt.push({
    sets: st(t).sort(),
    id: e,
    label: s ? et(s) : void 0
  });
}, "addTextData"), Ae = /* @__PURE__ */ M((t, n) => {
  const s = st(t).sort(), e = {};
  for (const [r, i] of n) e[r] = Ee(i) ?? i;
  mt.push({
    targets: s,
    styles: e
  });
}, "addStyleData"), $e = /* @__PURE__ */ M(() => mt, "getStyleData"), st = /* @__PURE__ */ M((t) => t.map((n) => et(n)), "normalizeIdentifierList"), Re = /* @__PURE__ */ M((t) => {
  const n = st(t).filter((s) => !bt.has(s));
  if (n.length > 0) throw new Error(`unknown set identifier: ${n.join(", ")}`);
}, "validateUnionIdentifiers"), De = /* @__PURE__ */ M(() => pt, "getTextData"), Oe = /* @__PURE__ */ M(() => vt, "getCurrentSets"), Ne = /* @__PURE__ */ M(() => It, "getIndentMode"), Pe = /* @__PURE__ */ M((t) => {
  It = t;
}, "setIndentMode"), je = ae.venn;
function qt() {
  return re(je, Mt().venn);
}
M(qt, "getConfig");
var Fe = {
  getConfig: qt,
  clear: /* @__PURE__ */ M(() => {
    se(), xt.length = 0, pt.length = 0, mt.length = 0, bt.clear(), vt = void 0, It = !1;
  }, "customClear"),
  setAccTitle: Kt,
  getAccTitle: Yt,
  setDiagramTitle: Vt,
  getDiagramTitle: Xt,
  getAccDescription: Ht,
  setAccDescription: Bt,
  addSubsetData: Se,
  getSubsetData: Te,
  addTextData: ze,
  addStyleData: Ae,
  validateUnionIdentifiers: Re,
  getTextData: De,
  getStyleData: $e,
  getCurrentSets: Oe,
  getIndentMode: Ne,
  setIndentMode: Pe
}, Le = /* @__PURE__ */ M((t) => `
  .venn-title {
    font-size: 32px;
    fill: ${t.vennTitleTextColor};
    font-family: ${t.fontFamily};
  }

  .venn-circle text {
    font-size: 48px;
    font-family: ${t.fontFamily};
  }

  .venn-intersection text {
    font-size: 48px;
    fill: ${t.vennSetTextColor};
    font-family: ${t.fontFamily};
  }

  .venn-text-node {
    font-family: ${t.fontFamily};
    color: ${t.vennSetTextColor};
  }
`, "getStyles");
function Ut(t) {
  const n = /* @__PURE__ */ new Map();
  for (const s of t) {
    const e = s.targets.join("|"), r = n.get(e);
    r ? Object.assign(r, s.styles) : n.set(e, { ...s.styles });
  }
  return n;
}
M(Ut, "buildStyleByKey");
var Ce = /* @__PURE__ */ M((t, n, s, e) => {
  const r = e.db, i = r.getConfig?.(), { themeVariables: o, look: c, handDrawnSeed: u } = Mt(), l = c === "handDrawn", h = [
    o.venn1,
    o.venn2,
    o.venn3,
    o.venn4,
    o.venn5,
    o.venn6,
    o.venn7,
    o.venn8
  ].filter(Boolean), d = r.getDiagramTitle?.(), f = r.getSubsetData(), v = r.getTextData(), y = Ut(r.getStyleData()), w = Wt(f), T = i?.width ?? 800, g = i?.height ?? 450, p = T / 1600, m = d ? 48 * p : 0, x = o.primaryTextColor ?? o.textColor, _ = Zt(n);
  _.attr("viewBox", `0 0 ${T} ${g}`), d && _.append("text").text(d).attr("class", "venn-title").attr("font-size", `${32 * p}px`).attr("text-anchor", "middle").attr("dominant-baseline", "middle").attr("x", "50%").attr("y", 32 * p).style("fill", o.vennTitleTextColor || o.titleColor);
  const a = it(document.createElement("div")), I = ve().width(T).height(g - m);
  a.datum(w).call(I);
  const b = l ? Jt.svg(a.select("svg").node()) : void 0, E = we(w, {
    width: T,
    height: g - m,
    padding: i?.padding ?? 15
  }), R = /* @__PURE__ */ new Map();
  for (const z of E) {
    const S = J([...z.data.sets].sort());
    R.set(S, z);
  }
  v.length > 0 && Gt(i, R, a, v, p, y);
  const N = Qt(o.background || "#f4f4f4");
  a.selectAll(".venn-circle").each(function(z, S) {
    const $ = it(this), F = J([...z.sets].sort()), D = y.get(F), U = h.length > 0 ? h[S % h.length] : void 0, L = D?.fill || U || o.primaryColor;
    $.classed(`venn-set-${S % 8}`, !0);
    const X = D?.["fill-opacity"] ?? 0.1, A = D?.stroke || L, G = D?.["stroke-width"] || `${5 * p}`;
    if (l && b) {
      const O = R.get(F);
      if (O && O.circles.length > 0) {
        const Y = O.circles[0], k = b.circle(Y.x, Y.y, Y.radius * 2, {
          roughness: 0.7,
          seed: u,
          fill: kt(L, 0.7),
          fillStyle: "hachure",
          fillWeight: 2,
          hachureGap: 8,
          hachureAngle: -41 + S * 60,
          stroke: A,
          strokeWidth: parseFloat(String(G))
        });
        $.select("path").remove(), $.node()?.insertBefore(k, $.select("text").node());
      }
    } else $.select("path").style("fill", L).style("fill-opacity", X).style("stroke", A).style("stroke-width", G).style("stroke-opacity", 0.95);
    const C = D?.color || (N ? te(L, 30) : ee(L, 30));
    $.select("text").style("font-size", `${48 * p}px`).style("fill", C);
  }), l && b ? a.selectAll(".venn-intersection").each(function(z) {
    const S = it(this), $ = J([...z.sets].sort()), F = y.get($), D = F?.fill;
    if (D) {
      const U = S.select("path"), L = U.attr("d");
      if (L) {
        const X = b.path(L, {
          roughness: 0.7,
          seed: u,
          fill: kt(D, 0.3),
          fillStyle: "cross-hatch",
          fillWeight: 2,
          hachureGap: 6,
          hachureAngle: 60,
          stroke: "none"
        }), A = U.node();
        A?.parentNode?.insertBefore(X, A), U.remove();
      }
    } else S.select("path").style("fill-opacity", 0);
    S.select("text").style("font-size", `${48 * p}px`).style("fill", F?.color ?? o.vennSetTextColor ?? x);
  }) : (a.selectAll(".venn-intersection text").style("font-size", `${48 * p}px`).style("fill", (z) => {
    const S = J([...z.sets].sort());
    return y.get(S)?.color ?? o.vennSetTextColor ?? x;
  }), a.selectAll(".venn-intersection path").style("fill-opacity", (z) => {
    const S = J([...z.sets].sort());
    return y.get(S)?.fill ? 1 : 0;
  }).style("fill", (z) => {
    const S = J([...z.sets].sort());
    return y.get(S)?.fill ?? "transparent";
  }));
  const H = _.append("g").attr("transform", `translate(0, ${m})`), j = a.select("svg").node();
  if (j && "childNodes" in j) for (const z of [...j.childNodes]) H.node()?.appendChild(z);
  ne(_, g, T, i?.useMaxWidth ?? !0);
}, "draw");
function J(t) {
  return t.join("|");
}
M(J, "stableSetsKey");
function Gt(t, n, s, e, r, i) {
  const o = t?.useDebugLayout ?? !1, c = s.select("svg").append("g").attr("class", "venn-text-nodes"), u = /* @__PURE__ */ new Map();
  for (const l of e) {
    const h = J(l.sets), d = u.get(h);
    d ? d.push(l) : u.set(h, [l]);
  }
  for (const [l, h] of u.entries()) {
    const d = n.get(l);
    if (!d?.text) continue;
    const f = d.text.x, v = d.text.y, y = Math.min(...d.circles.map((N) => N.radius)), w = Math.min(...d.circles.map((N) => N.radius - Math.hypot(f - N.x, v - N.y)));
    let T = Number.isFinite(w) ? Math.max(0, w) : 0;
    T === 0 && Number.isFinite(y) && (T = y * 0.6);
    const g = c.append("g").attr("class", "venn-text-area").attr("font-size", `${40 * r}px`);
    o && g.append("circle").attr("class", "venn-text-debug-circle").attr("cx", f).attr("cy", v).attr("r", T).attr("fill", "none").attr("stroke", "purple").attr("stroke-width", 1.5 * r).attr("stroke-dasharray", `${6 * r} ${4 * r}`);
    const p = Math.max(80 * r, T * 2 * 0.95), m = Math.max(60 * r, T * 2 * 0.95), x = (d.data.label && d.data.label.length > 0 ? Math.min(32 * r, T * 0.25) : 0) + (h.length <= 2 ? 30 * r : 0), _ = f - p / 2, a = v - m / 2 + x, I = Math.max(1, Math.ceil(Math.sqrt(h.length))), b = Math.max(1, Math.ceil(h.length / I)), E = p / I, R = m / b;
    for (const [N, H] of h.entries()) {
      const j = N % I, z = Math.floor(N / I), S = _ + E * (j + 0.5), $ = a + R * (z + 0.5);
      o && g.append("rect").attr("class", "venn-text-debug-cell").attr("x", _ + E * j).attr("y", a + R * z).attr("width", E).attr("height", R).attr("fill", "none").attr("stroke", "teal").attr("stroke-width", 1 * r).attr("stroke-dasharray", `${4 * r} ${3 * r}`);
      const F = E * 0.9, D = R * 0.9, U = g.append("foreignObject").attr("class", "venn-text-node-fo").attr("width", F).attr("height", D).attr("x", S - F / 2).attr("y", $ - D / 2).attr("overflow", "visible"), L = i.get(H.id)?.color, X = U.append("xhtml:span").attr("class", "venn-text-node").style("display", "flex").style("width", "100%").style("height", "100%").style("white-space", "normal").style("align-items", "center").style("justify-content", "center").style("text-align", "center").style("overflow-wrap", "normal").style("word-break", "normal").text(H.label ?? H.id);
      L && X.style("color", L);
    }
  }
}
M(Gt, "renderTextNodes");
function Wt(t) {
  const n = new Set(t.map((r) => [...r.sets].sort().join("|"))), s = new Map(t.filter((r) => r.sets.length === 1 && r.size !== void 0).map((r) => [r.sets[0], r.size])), e = [];
  for (const r of t) {
    if (r.sets.length < 3) continue;
    const i = [...r.sets].sort();
    for (let o = 0; o < i.length - 1; o++) for (let c = o + 1; c < i.length; c++) {
      const u = [i[o], i[c]], l = u.join("|");
      if (!n.has(l)) {
        n.add(l);
        const h = s.get(u[0]), d = s.get(u[1]), f = h !== void 0 && d !== void 0 ? Math.min(h, d) / 4 : 2.5;
        e.push({
          sets: u,
          size: f,
          label: ""
        });
      }
    }
  }
  return e.length > 0 ? [...t, ...e] : t;
}
M(Wt, "ensurePairwiseSubsets");
var Ue = {
  parser: Me,
  db: Fe,
  renderer: { draw: Ce },
  styles: Le
};
export {
  Ue as diagram
};
