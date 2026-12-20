import { j as Dn, V as Rn } from "./chunk-3GCGMST5-CMieh930-Cv90c7Q4.js";
import { j as Bn, w as Ln, H as Gn } from "./chunk-EBZ3SEQC-Cmr_tn2G-CtEMz3uZ.js";
import { R as Wn, n as x, bG as On, bH as Un, bI as le } from "./engine-Cqwba5Lg.js";
var Xe = !1;
function Hn(t) {
  Xe = t;
}
x(Hn, "setLayeredThrowsOnFailure");
function je() {
  return Xe;
}
x(je, "layeredThrowsOnFailure");
var Xn = 6;
function Ce(t, { measure: r }) {
  const n = Dn(t.config?.layered?.lineHops);
  if (n === !1) return;
  const a = t.edges.filter((e) => Array.isArray(e.points) && e.points.length >= 2).map((e) => ({
    id: e.id,
    points: e.points,
    curve: e.curve,
    cornerRadius: e.cornerRadius,
    arrowTypeStart: e.arrowTypeStart,
    arrowTypeEnd: e.arrowTypeEnd
  }));
  Rn(r.groups.edgePaths, a, {
    enabled: !0,
    jumpRadius: Xn,
    jumpStyle: n
  });
}
x(Ce, "applyLayeredLineJumps");
var yt = {
  Node: 0,
  Dummy: 1,
  Label: 2,
  StartPort: 3,
  EndPort: 4
}, jn = [
  "w",
  "h",
  "kind",
  "pin",
  "hint",
  "key",
  "span"
], Cn = [
  "tail",
  "head",
  "minlen",
  "labelW",
  "labelH",
  "tailDx",
  "headDx",
  "tailFixed",
  "headFixed"
];
function Ye(t, r) {
  const n = [];
  for (const a of t) for (const e of jn) n.push(a[e]);
  for (const a of r) for (const e of Cn) n.push(+a[e]);
  return n;
}
x(Ye, "layoutInputs");
function _t(t, r, n = yt.Node) {
  return {
    w: t,
    h: r,
    kind: n,
    pin: 0,
    hint: NaN,
    key: NaN,
    span: 0,
    x: 0,
    y: 0,
    rank: 0
  };
}
x(_t, "lnode");
function qt(t, r, n = 1, a = 0, e = 0) {
  return {
    tail: t,
    head: r,
    minlen: n,
    labelW: a,
    labelH: e,
    tailDx: 0,
    headDx: 0,
    tailFixed: !1,
    headFixed: !1,
    reversed: !1,
    points: [],
    labelX: 0,
    labelY: 0
  };
}
x(qt, "ledge");
var Yn = 24, De = 2e4, ce = 16, Re = 8, Jn = 0.125, Be = 3, Kn = 20, zn = 10, Pn = 14, _n = 2, qn = 28, Le = 12, Vn = 12, Qn = 8, Zn = 4, Ge = 0.5, Lt = 0.5, fe = 1, $n = 12, We = 24, tr = 40, Oe = 400, zt = 16, ae = new Float64Array(2 * zt + 2), ie = new Float64Array(2 * zt + 2), Bt = {
  Held: 0,
  Leaves: 1,
  Arrives: 2
};
function Xt(t) {
  return t === yt.Dummy || t === yt.Label;
}
x(Xt, "isDummy");
function Je(t, r, n, a) {
  return t === yt.Node ? n / 2 + a / 2 : t === r ? a : a / 2;
}
x(Je, "gapBetween");
function de(t, r, n, a) {
  for (let e = r + 1; e < n; e++) {
    const u = t[e], f = a[u];
    let w = e - 1;
    for (; w >= r && (a[t[w]] > f || a[t[w]] === f && t[w] > u); )
      t[w + 1] = t[w], w--;
    t[w + 1] = u;
  }
}
x(de, "sortRange");
function Ke(t, r, n, a, e, u) {
  const f = /* @__PURE__ */ x((m, X) => n[m] < n[X] || n[m] === n[X] && (e ? a[m] > a[X] : a[m] < a[X]), "before"), w = 8;
  for (let m = 0; m < r; m += w) for (let X = m + 1, E = Math.min(r, m + w); X < E; X++) {
    const U = t[X];
    let b = X - 1;
    for (; b >= m && f(U, t[b]); )
      t[b + 1] = t[b], b--;
    t[b + 1] = U;
  }
  let S = t, A = u;
  for (let m = w; m < r; m *= 2) {
    for (let E = 0; E < r; E += 2 * m) {
      const U = Math.min(r, E + m), b = Math.min(r, E + 2 * m);
      let H = E, z = U, q = E;
      for (; H < U && z < b; ) A[q++] = f(S[z], S[H]) ? S[z++] : S[H++];
      for (; H < U; ) A[q++] = S[H++];
      for (; z < b; ) A[q++] = S[z++];
    }
    const X = S;
    S = A, A = X;
  }
  if (S !== t) for (let m = 0; m < r; m++) t[m] = S[m];
}
x(Ke, "sortByBary");
function ne(t, r, n) {
  const a = t.length;
  if (a === 0) return {
    width: 0,
    height: 0
  };
  const e = r.length;
  if (a === 1 && e === 0 && t[0].kind === yt.Node) {
    const i = t[0];
    return i.rank = 0, i.x = i.w / 2, i.y = i.h / 2, {
      width: i.w,
      height: i.h
    };
  }
  let u = 1;
  if (e > 0) {
    const i = /* @__PURE__ */ new Set();
    for (const v of r) {
      const Y = Math.min(v.tail, v.head), et = Math.max(v.tail, v.head), K = Y * a + et;
      if (v.labelW > 0 || i.has(K)) {
        u = 2;
        break;
      }
      i.add(K);
    }
  }
  ke(t, r), Ie(t, r, u);
  const f = new Int32Array(e);
  let w = 0;
  for (let i = 0; i < e; i++) {
    const v = r[i];
    f[i] = Math.abs(t[v.head].rank - t[v.tail].rank), f[i] > 1 && (w += f[i] - 1);
  }
  const S = new Uint8Array(e);
  if (w > De) {
    const i = [];
    for (let v = 0; v < e; v++) f[v] > 1 && i.push(v);
    i.sort((v, Y) => f[Y] - f[v] || v - Y);
    for (const v of i) {
      if (w <= De) break;
      S[v] = 1, w -= f[v] - 1;
    }
  }
  const A = a + w, m = new Float64Array(A), X = new Float64Array(A), E = new Uint8Array(A), U = new Int32Array(A);
  let b = 0;
  for (let i = 0; i < a; i++) {
    const v = t[i];
    m[i] = v.w, X[i] = v.h, E[i] = v.kind, U[i] = v.rank, v.rank > b && (b = v.rank);
  }
  let H = 0;
  for (let i = 0; i < e; i++) S[i] || (H += f[i]);
  const z = new Int32Array(H), q = new Int32Array(H), ot = new Float64Array(H), I = new Float64Array(H), O = new Int32Array(e).fill(-1), J = new Uint8Array(b + 1), W = new Int32Array(e).fill(-1);
  let V = !1;
  for (let i = 0; i < a; i++) t[i].span > 0 && t[i].kind === yt.Node && (V = !0);
  const _ = V ? new Uint8Array(H) : void 0, F = V ? new Uint8Array(H) : void 0, o = new Int32Array(e).fill(-1), c = new Int32Array(e).fill(-1), N = new Float64Array(A).fill(NaN);
  for (let i = 0; i < a; i++) N[i] = t[i].key;
  let T = !1;
  {
    let i = a, v = 0;
    for (let Y = 0; Y < e; Y++) {
      if (S[Y]) continue;
      const et = r[Y], K = et.reversed ? et.head : et.tail, it = et.reversed ? et.tail : et.head, At = et.reversed ? et.headDx : et.tailDx, dt = et.reversed ? et.tailDx : et.headDx;
      (At !== 0 || dt !== 0) && (T = !0);
      const kt = U[K], Tt = U[it];
      let Rt = -1;
      et.labelW > 0 && (Rt = kt + (Tt - kt >> 1), u === 2 && Tt - kt >= 4 ? (Rt & 1) === 1 && (Rt += et.reversed ? 1 : -1) : u === 2 && (Rt & 1) === 0 && (Rt += et.reversed ? 1 : -1));
      let Wt = K;
      Tt - kt > 1 && (O[Y] = i), o[Y] = v, _ && !(et.reversed ? et.headFixed : et.tailFixed) && (_[v] = et.reversed ? Bt.Arrives : Bt.Leaves);
      for (let Ct = kt + 1; Ct < Tt; Ct++) {
        const Gt = i++;
        U[Gt] = Ct, N[Gt] = N[K] + (N[it] - N[K]) * (Ct - kt) / (Tt - kt), Ct === Rt ? (m[Gt] = et.labelW, X[Gt] = et.labelH, E[Gt] = yt.Label, W[Y] = Gt, J[Ct] |= et.reversed ? 2 : 1) : E[Gt] = yt.Dummy, z[v] = Wt, q[v] = Gt, ot[v] = Wt === K ? At : 0, v++, Wt = Gt;
      }
      z[v] = Wt, q[v] = it, ot[v] = Wt === K ? At : 0, I[v] = dt, F && !(et.reversed ? et.tailFixed : et.headFixed) && (F[v] = et.reversed ? Bt.Leaves : Bt.Arrives), c[Y] = v, v++;
    }
  }
  let B;
  if (n.groups) {
    const { of: i, parent: v } = n.groups;
    B = new Int32Array(A);
    for (let K = 0; K < a; K++) B[K] = i[K];
    const Y = /* @__PURE__ */ x((K) => {
      let it = 0;
      for (; K >= 0; K = v[K]) it++;
      return it;
    }, "depth"), et = /* @__PURE__ */ x((K, it) => {
      let At = Y(K), dt = Y(it);
      for (; At > dt; At--) K = v[K];
      for (; dt > At; dt--) it = v[it];
      for (; K !== it; )
        K = v[K], it = v[it];
      return K;
    }, "lca");
    for (let K = 0; K < e; K++) {
      if (O[K] < 0) continue;
      const it = r[K], At = et(i[it.tail], i[it.head]);
      for (let dt = O[K], kt = dt + f[K] - 1; dt < kt; dt++) B[dt] = At;
    }
  }
  const y = new Int32Array(A + 1), l = new Int32Array(A + 1);
  for (let i = 0; i < H; i++)
    y[z[i] + 1]++, l[q[i] + 1]++;
  for (let i = 0; i < A; i++)
    y[i + 1] += y[i], l[i + 1] += l[i];
  const s = new Int32Array(H), d = new Int32Array(H);
  {
    const i = y.slice(0, A), v = l.slice(0, A);
    for (let Y = 0; Y < H; Y++)
      s[i[z[Y]]++] = Y, d[v[q[Y]]++] = Y;
  }
  const g = new Int32Array(b + 2);
  for (let i = 0; i < A; i++) g[U[i] + 1]++;
  for (let i = 0; i <= b; i++) g[i + 1] += g[i];
  const M = new Int32Array(A), L = new Int32Array(A);
  {
    const i = new Int32Array(A), v = g.slice(0, b + 1);
    for (let K = 0; K < A; K++) i[v[U[K]]++] = K;
    for (let K = 0; K <= b; K++) v[K] = g[K];
    const Y = new Uint8Array(A), et = [];
    for (let K = 0; K < A; K++)
      if (!Y[i[K]])
        for (et.push(i[K]); et.length > 0; ) {
          const it = et.pop();
          if (!Y[it]) {
            Y[it] = 1, M[v[U[it]]++] = it;
            for (let At = y[it + 1] - 1; At >= y[it]; At--) {
              const dt = q[s[At]];
              Y[dt] || et.push(dt);
            }
          }
        }
  }
  const k = /* @__PURE__ */ x((i, v) => {
    const Y = g[i], et = g[i + 1];
    if (et - Y < 2) return !1;
    for (let At = Y; At < et; At++) if (Number.isNaN(v(M[At]))) return !1;
    const K = Array.from(M.subarray(Y, et)), it = /* @__PURE__ */ new Map();
    return K.forEach((At, dt) => it.set(At, dt)), K.sort((At, dt) => v(At) - v(dt) || it.get(At) - it.get(dt)), M.set(K, Y), !0;
  }, "sortRank");
  for (let i = 0; i <= b; i++) k(i, (v) => N[v]);
  let h = !1;
  for (let i = 0; i < a; i++) t[i].pin !== 0 && (h = !0);
  if (h) for (let i = 0; i <= b; i++) {
    const v = Array.from(M.subarray(g[i], g[i + 1])), Y = /* @__PURE__ */ new Map();
    v.forEach((K, it) => Y.set(K, it));
    const et = /* @__PURE__ */ x((K) => K < a ? t[K].pin : 0, "pinOf");
    v.sort((K, it) => et(K) - et(it) || Y.get(K) - Y.get(it)), M.set(v, g[i]);
  }
  const Q = new Uint8Array(b + 1), p = /* @__PURE__ */ x((i) => i < a && (t[i].kind === yt.StartPort || t[i].kind === yt.EndPort) ? t[i].hint : NaN, "hint");
  for (const i of [0, b]) k(i, p) && (Q[i] = 1);
  const C = /* @__PURE__ */ x(() => {
    for (let i = 0; i <= b; i++) {
      const v = g[i];
      for (let Y = v, et = g[i + 1]; Y < et; Y++) L[M[Y]] = Y - v;
    }
  }, "setPositions");
  C();
  const j = {
    n: A,
    real: a,
    maxRank: b,
    W: m,
    KIND: E,
    RANK: U,
    EF: z,
    ET: q,
    EFD: ot,
    ETD: I,
    succStart: y,
    succE: s,
    predStart: l,
    predE: d,
    layerStart: g,
    order: M,
    pos: L,
    offsets: T,
    fixed: Q,
    GRP: B,
    groupParent: n.groups?.parent
  };
  let D = 0, nt = 0;
  if (H > 0 && b > 0 && ([D, nt] = nn(j, t), C()), n.orderOnly) {
    const i = he(j, n);
    for (let v = 0; v < a; v++) t[v].x = i[v];
    for (let v = 0; v < e; v++) {
      const Y = r[v], et = Y.reversed ? Y.head : Y.tail, K = Y.reversed ? Y.tail : Y.head, it = [U[et], i[et]];
      if (!S[v] && O[v] >= 0) for (let At = O[v], dt = At + f[v] - 1; At < dt; At++) it.push(U[At], i[At]);
      it.push(U[K], i[K]), Y.points = it;
    }
    return {
      width: 0,
      height: 0,
      crossings: D,
      declared: nt
    };
  }
  _ && F && ze(j, t, _, F);
  const rt = he(j, n), ft = Ze(j);
  if (_ && F) {
    const i = _e(j, _, F);
    qe(j, t, rt, i, n, ft), Ve(j, t, rt, _, F, i, ft), Qe(j, rt, ft, n);
    for (let v = 0; v < e; v++) {
      if (S[v]) continue;
      const Y = r[v], et = ot[o[v]], K = I[c[v]];
      Y.tailDx = Y.reversed ? K : et, Y.headDx = Y.reversed ? et : K;
    }
  }
  Pe(j, rt, ft);
  const vt = new Uint8Array(A);
  ft && !n.tracks && tn(j, rt, ft, O, f, n.apart ? 0 : n.edgeSep, vt), n.tracks || en(j, rt, O, f, n.edgeSep, vt);
  const ut = new Int32Array(e + 1), R = n.tracks || _ && !n.straight ? {
    from: [],
    to: [],
    rank: [],
    lower: [],
    track: [],
    levels: [],
    wide: []
  } : void 0, ht = new Int32Array(b + 1);
  if (R) {
    for (let i = 0; i < e; i++) {
      if (ut[i] = R.from.length, S[i]) continue;
      const v = O[i];
      let Y = !1;
      for (let it = v, At = v < 0 ? v : v + f[i] - 1; it < At; it++) {
        const dt = ft !== void 0 && ft[U[it]] === 1;
        !n.tracks && dt !== (vt[it] === 1) && (Y = !0);
      }
      if (Y) continue;
      let et = rt[z[o[i]]] + ot[o[i]], K = U[z[o[i]]];
      for (let it = v, At = v < 0 ? v : v + f[i] - 1; it < At; it++)
        ft && ft[U[it]] || (R.from.push(et), R.to.push(rt[it]), R.rank.push(K), R.lower.push(it), et = rt[it], K = U[it]);
      R.from.push(et), R.to.push(rt[q[c[i]]] + I[c[i]]), R.rank.push(K), R.lower.push(-1);
    }
    ut[e] = R.from.length;
  }
  const gt = /* @__PURE__ */ x((i, v) => {
    let Y = !1;
    for (let et = g[i]; et < g[i + 1]; et++) {
      const K = E[M[et]];
      if (K === v) Y = !0;
      else if (K !== yt.Dummy) return !1;
    }
    return Y;
  }, "portOnly"), Mt = gt(0, yt.StartPort) ? u : 0, wt = gt(b, yt.EndPort) ? u : 0, P = new Float64Array(b + 1);
  for (let i = 0; i < H; i++) {
    const v = Math.abs(rt[z[i]] + ot[i] - rt[q[i]] - I[i]);
    v > P[U[z[i]]] && (P[U[z[i]]] = v);
  }
  const Z = new Float64Array(b + 1), G = new Float64Array(b + 1), $ = /* @__PURE__ */ x((i) => (i < Mt || i >= b - wt ? n.portSep : n.rankSep) / u, "usual"), tt = new Float64Array(b + 1);
  for (let i = 0; i < b; i++) tt[i] = R ? $(i) : Math.max($(i), Math.min(Be * n.rankSep / u, P[i] * Jn));
  const st = new Uint8Array(b + 1).fill(1);
  for (let i = 0; i < a; i++) st[U[i]] = 0;
  for (let i = 1; i < b; i++) {
    if (n.tracks || !st[i] || J[i] !== 1 && J[i] !== 2) continue;
    const v = Math.min((n.headRoom ?? 0) / 2, tt[J[i] === 1 ? i - 1 : i] / 2);
    tt[i - 1] += J[i] === 1 ? -v : v, tt[i] += J[i] === 1 ? v : -v;
  }
  const lt = /* @__PURE__ */ x((i) => E[i] === yt.Dummy && st[U[i]] && !n.tracks ? (G[U[i]] - Z[U[i]]) / 4 : 0, "inset"), Et = n.tracks ? Kn : qn, at = n.tracks ? zn : Le, mt = n.tracks ? Pn : Le, ct = new Int32Array(b + 1);
  if (R) {
    const i = new Float64Array(b + 1);
    for (let Y = 0; Y < b; Y++) {
      if (ft && ft[Y]) continue;
      let et = Y + 1;
      for (i[Y] = tt[Y]; et < b && ft && ft[et]; ) i[Y] += tt[et++];
      ct[Y] = et;
    }
    for (let Y = 0; Y < R.from.length; Y++) R.wide.push(Math.abs(R.from[Y] - R.to[Y]) > _n * i[R.rank[Y]] ? 1 : 0);
    const v = new Float64Array(b + 1);
    $e(R, ht, !n.tracks, i, v);
    for (let Y = 0; Y < b; Y++) ht[Y] > 0 ? tt[Y] += Math.max(0, 2 * Et + (ht[Y] - 1) * at - i[Y]) : v[Y] > 0 && (tt[Y] += Math.max(0, Math.min(Be * n.rankSep, v[Y]) - i[Y]));
  }
  let pt = 0;
  for (let i = 0; i <= b; i++) {
    let v = 0;
    for (let Y = g[i]; Y < g[i + 1]; Y++) X[M[Y]] > v && (v = X[M[Y]]);
    Z[i] = pt, G[i] = pt + v, pt += v + tt[i];
  }
  const xt = pt, bt = /* @__PURE__ */ x((i, v = R.track[i]) => {
    const Y = R.rank[i], et = G[Y], K = Z[ct[Y]], it = n.tracks ? ht[Y] : R.levels[i], At = it > 1 ? Math.min(mt, (K - et - 2 * Et) / (it - 1)) : 0;
    return (et + K) / 2 + (v - (it - 1) / 2) * At;
  }, "trackY");
  let It = 1 / 0, Dt = -1 / 0;
  for (let i = 0; i < A; i++) {
    const v = m[i] / 2;
    rt[i] - v < It && (It = rt[i] - v), rt[i] + v > Dt && (Dt = rt[i] + v);
  }
  const Ut = new Uint8Array(b + 1), Ht = new Uint8Array(b + 1);
  for (let i = 0; i < a; i++)
    E[i] !== yt.Node || !_ || (l[i + 1] > l[i] && (Ut[U[i]] = 1), y[i + 1] > y[i] && (Ht[U[i]] = 1));
  for (let i = 0; i < a; i++) {
    const v = t[i], Y = v.rank;
    v.x = rt[i] - It, E[i] === yt.Node && Ht[Y] && !Ut[Y] ? v.y = G[Y] - v.h / 2 : E[i] === yt.Node && Ut[Y] && !Ht[Y] ? v.y = Z[Y] + v.h / 2 : v.y = (Z[Y] + G[Y]) / 2;
  }
  for (let i = 0; i < e; i++) {
    const v = r[i], Y = t[v.reversed ? v.head : v.tail], et = t[v.reversed ? v.tail : v.head], K = [Y.x + (v.reversed ? v.headDx : v.tailDx), Y.y + Y.h / 2], it = O[i];
    if (R && ut[i + 1] > ut[i]) for (let dt = ut[i]; dt < ut[i + 1]; dt++) {
      if (R.track[dt] >= 0 && (n.tracks || R.wide[dt] === 1)) {
        const Tt = bt(dt);
        K.push(R.from[dt] - It, Tt, R.to[dt] - It, Tt);
      } else R.track[dt] > 0 && K.push(R.from[dt] - It, bt(dt, R.track[dt] - 1));
      const kt = R.lower[dt];
      kt < 0 || (K.push(rt[kt] - It, Z[U[kt]] + lt(kt)), G[U[kt]] > Z[U[kt]] && K.push(rt[kt] - It, G[U[kt]] - lt(kt)));
    }
    else if (it >= 0) for (let dt = it, kt = it + f[i] - 1; dt < kt; dt++) {
      if (vt[dt]) continue;
      const Tt = rt[dt] - It, Rt = Z[U[dt]], Wt = G[U[dt]];
      K.push(Tt, Rt + lt(dt)), Wt > Rt && K.push(Tt, Wt - lt(dt));
    }
    if (K.push(et.x + (v.reversed ? v.tailDx : v.headDx), et.y - et.h / 2), v.reversed) for (let dt = 0, kt = K.length - 2; dt < kt; dt += 2, kt -= 2) {
      const Tt = K[dt], Rt = K[dt + 1];
      K[dt] = K[kt], K[dt + 1] = K[kt + 1], K[kt] = Tt, K[kt + 1] = Rt;
    }
    v.points = K;
    const At = W[i];
    At >= 0 ? (v.labelX = rt[At] - It, v.labelY = (Z[U[At]] + G[U[At]]) / 2) : v.labelW > 0 && (v.labelX = (K[0] + K[K.length - 2]) / 2, v.labelY = (K[1] + K[K.length - 1]) / 2);
  }
  return {
    width: Dt - It,
    height: xt
  };
}
x(ne, "layered");
function ke(t, r) {
  const n = t.length, a = r.length, e = new Int32Array(n + 1);
  for (let A = 0; A < a; A++) {
    const m = r[A];
    m.reversed = t[m.head].kind === yt.StartPort || t[m.tail].kind === yt.EndPort, m.reversed || e[m.tail + 1]++;
  }
  for (let A = 0; A < n; A++) e[A + 1] += e[A];
  const u = new Int32Array(e[n]);
  {
    const A = e.slice(0, n);
    for (let m = 0; m < a; m++) r[m].reversed || (u[A[r[m].tail]++] = m);
  }
  const f = new Uint8Array(n), w = e.slice(0, n), S = [];
  for (let A = 0; A < n; A++)
    if (f[A] === 0)
      for (S.push(A), f[A] = 1; S.length > 0; ) {
        const m = S[S.length - 1];
        if (w[m] < e[m + 1]) {
          const X = r[u[w[m]++]], E = X.head;
          f[E] === 1 ? X.reversed = !0 : f[E] === 0 && (f[E] = 1, S.push(E));
        } else
          f[m] = 2, S.pop();
      }
}
x(ke, "orient");
function Ie(t, r, n) {
  const a = t.length, e = r.length, u = new Int32Array(e), f = new Int32Array(e), w = new Int32Array(e), S = new Int32Array(a + 1), A = new Int32Array(a + 1);
  for (let I = 0; I < e; I++) {
    const O = r[I], J = O.reversed ? O.head : O.tail, W = O.reversed ? O.tail : O.head;
    u[I] = J, f[I] = W, w[I] = Math.max(1, O.minlen) * n, S[J + 1]++, A[W + 1]++;
  }
  for (let I = 0; I < a; I++)
    S[I + 1] += S[I], A[I + 1] += A[I];
  const m = new Int32Array(e), X = new Int32Array(e);
  {
    const I = S.slice(0, a), O = A.slice(0, a);
    for (let J = 0; J < e; J++)
      m[I[u[J]]++] = J, X[O[f[J]]++] = J;
  }
  const E = new Int32Array(a);
  for (let I = 0; I < a; I++) t[I].kind === yt.StartPort && (E[I] = -n);
  const U = new Int32Array(a);
  for (let I = 0; I < a; I++) U[I] = A[I + 1] - A[I];
  const b = new Int32Array(a);
  let H = 0;
  for (let I = 0; I < a; I++) U[I] === 0 && (b[H++] = I);
  for (let I = 0; I < H; I++) {
    const O = b[I];
    for (let J = S[O]; J < S[O + 1]; J++) {
      const W = m[J], V = f[W];
      E[O] + w[W] > E[V] && (E[V] = E[O] + w[W]), --U[V] === 0 && (b[H++] = V);
    }
  }
  for (let I = 0; I < 8; I++) {
    let O = !1;
    for (let J = H - 1; J >= 0; J--) {
      const W = b[J], V = A[W + 1] - A[W], _ = S[W + 1] - S[W];
      if (V === 0 && _ === 0) continue;
      let F = -1 / 0, o = 1 / 0;
      for (let N = A[W]; N < A[W + 1]; N++) {
        const T = X[N];
        F = Math.max(F, E[u[T]] + w[T]);
      }
      for (let N = S[W]; N < S[W + 1]; N++) {
        const T = m[N];
        o = Math.min(o, E[f[T]] - w[T]);
      }
      let c = E[W];
      _ > V && o !== 1 / 0 ? c = o : V > _ && F !== -1 / 0 && (c = F), c !== E[W] && (E[W] = c, O = !0);
    }
    if (!O) break;
  }
  let z = 1 / 0, q = -1 / 0, ot = !1;
  for (let I = 0; I < a; I++) {
    const O = t[I].kind;
    O === yt.StartPort && (ot = !0), !(O === yt.StartPort || O === yt.EndPort) && (E[I] < z && (z = E[I]), E[I] > q && (q = E[I]));
  }
  z === 1 / 0 && (z = 0, q = 0);
  for (let I = 0; I < a; I++) t[I].kind === yt.StartPort ? E[I] = z - n : t[I].kind === yt.EndPort && (E[I] = q + n);
  ot && (z -= n);
  for (let I = 0; I < a; I++) t[I].rank = E[I] - z;
}
x(Ie, "rank");
function Se(t, r, n, a, e, u, f) {
  const w = n === 0 ? t.predStart : t.succStart, S = n === 0 ? t.predE : t.succE, A = n === 0 ? t.EF : t.ET, m = t.pos;
  for (let b = w[r]; b < w[r + 1]; b++) e[S[b]] !== Bt.Held && u.push(S[b]);
  if (u.length < 2) return 0;
  u.sort((b, H) => m[A[b]] - m[A[H]] || b - H);
  const X = /* @__PURE__ */ x((b) => {
    let H = 0;
    f[0] = 0;
    for (let z = 1; z < u.length; z++) {
      const q = e[u[z]] === e[u[z - 1]];
      f[z] = b(q && e[u[z]] === Bt.Leaves, q), H += f[z];
    }
    return H;
  }, "fill");
  let E = X(() => 1);
  if (a / E < Re && (E = X((b) => b ? 0.5 : 1)), a / E < Re && (E = X((b, H) => H ? 0 : 1)), E === 0) return 0;
  const U = Math.min(ce, a / E);
  for (let b = 1; b < u.length; b++) f[b] *= U;
  return E * U;
}
x(Se, "sideEnds");
function ze(t, r, n, a) {
  const { real: e, W: u, EFD: f, ETD: w } = t;
  for (let S = 0; S < e; S++) {
    const A = Math.min(r[S].span, u[S]);
    if (!(A <= 0 || r[S].kind !== yt.Node))
      for (let m = 0; m < 2; m++) {
        const X = [], E = [], U = Se(t, S, m, A, m === 0 ? a : n, X, E);
        if (U === 0) continue;
        const b = m === 0 ? w : f;
        let H = -U / 2;
        for (let z = 0; z < X.length; z++)
          H += E[z], b[X[z]] = H;
      }
  }
}
x(ze, "spread");
function Pt(t, r, n, a) {
  if (!r) return n;
  const { KIND: e, RANK: u, EF: f, ET: w, succStart: S, succE: A, predStart: m, predE: X } = t;
  for (let E = 0; E < 1e5; E++) {
    const U = a === 0 ? f[n] : w[n];
    if (e[U] !== yt.Dummy || !r[u[U]]) break;
    n = a === 0 ? X[m[U]] : A[S[U]];
  }
  return n;
}
x(Pt, "follow");
function Pe(t, r, n) {
  const { maxRank: a, KIND: e, EF: u, ET: f, EFD: w, ETD: S, succStart: A, succE: m, predStart: X, predE: E, layerStart: U, order: b } = t;
  for (const [H, z] of [[0, yt.StartPort], [a, yt.EndPort]]) {
    const q = U[H], ot = U[H + 1], I = [];
    for (let O = q; O < ot; O++) {
      const J = b[O], W = z === yt.StartPort;
      if (e[J] !== z || (W ? A[J + 1] - A[J] : X[J + 1] - X[J]) !== 1) break;
      const V = Pt(t, n, W ? m[A[J]] : E[X[J]], W ? 1 : 0), _ = W ? r[f[V]] + S[V] : r[u[V]] + w[V];
      if (I.length > 0 && _ < I[I.length - 1] + fe) break;
      I.push(_);
    }
    if (!(I.length === 0 || I.length !== ot - q))
      for (let O = q; O < ot; O++) r[b[O]] = I[O - q];
  }
}
x(Pe, "alignPorts");
function _e(t, r, n) {
  const a = [new Int32Array(t.n), new Int32Array(t.n)];
  for (let e = 0; e < t.EF.length; e++)
    n[e] !== Bt.Held && a[0][t.ET[e]]++, r[e] !== Bt.Held && a[1][t.EF[e]]++;
  return a;
}
x(_e, "freeEnds");
function qe(t, r, n, a, e, u) {
  const f = e.edgeSep, { n: w, real: S, maxRank: A, KIND: m, RANK: X, W: E, EF: U, ET: b, EFD: H, ETD: z, succStart: q, succE: ot, predStart: I, predE: O, layerStart: J, order: W, pos: V } = t, _ = /* @__PURE__ */ x((B) => m[B] === yt.Label || m[B] === yt.Dummy && !(u !== void 0 && u[X[B]] === 1), "placed"), F = /* @__PURE__ */ x((B, y) => {
    const l = y === 0 ? U[B] : b[B];
    return [y === 0 ? n[l] + H[B] : n[l] + z[B], l < S && r[l].kind === yt.Node ? a[1 - y][l] : 0];
  }, "end"), o = /* @__PURE__ */ x((B) => {
    const y = J[X[B]], l = y + V[B], s = /* @__PURE__ */ x((d) => E[d] / 2 + E[B] / 2 + Je(m[d], m[B], e.nodeSep, f), "clear");
    return [l > y ? n[W[l - 1]] + s(W[l - 1]) : -1 / 0, l + 1 < J[X[B] + 1] ? n[W[l + 1]] - s(W[l + 1]) : 1 / 0];
  }, "room"), c = /* @__PURE__ */ x((B, y, l, s, d) => {
    const g = (y[1] !== l[1] ? y[1] < l[1] : Math.abs(y[0] - B) <= Math.abs(l[0] - B)) ? [y[0], l[0]] : [l[0], y[0]];
    return g.find((M) => M >= s && M <= d) ?? Math.max(s, Math.min(d, g[0]));
  }, "choose"), N = new Uint8Array(w), T = [];
  for (let B = 1; B < A; B++) for (let y = J[B]; y < J[B + 1]; y++) {
    if (!_(W[y]) || N[W[y]]) continue;
    let l = W[y];
    for (; Xt(m[U[O[I[l]]]]); ) l = U[O[I[l]]];
    let s = l, d = -1 / 0, g = 1 / 0;
    T.length = 0;
    for (let M = l; Xt(m[M]); M = b[ot[q[M]]]) {
      if (s = M, !_(M)) continue;
      N[M] = 1, T.push(M);
      const [L, k] = o(M);
      L > d && (d = L), k < g && (g = k);
    }
    if (d <= g) {
      const M = c(n[T[0]], F(O[I[l]], 0), F(ot[q[s]], 1), d, g);
      for (const L of T) n[L] = M;
      continue;
    }
    for (const M of T) {
      const [L, k] = o(M);
      L > k || (n[M] = c(n[M], F(Pt(t, u, O[I[M]], 0), 0), F(Pt(t, u, ot[q[M]], 1), 1), L, k));
    }
  }
}
x(qe, "alignLabels");
function Ve(t, r, n, a, e, u, f) {
  const { real: w, W: S, EF: A, ET: m, EFD: X, ETD: E, succStart: U, succE: b, predStart: H, predE: z, pos: q } = t, ot = /* @__PURE__ */ x((O, J, W, V, _) => {
    if (u[J][W] < 2) return 0;
    O = Pt(t, f, O, J);
    const F = J === 0 ? A[O] : m[O], o = J === 0 ? n[F] + X[O] : n[F] + E[O];
    if (_ && Math.abs(o - n[W]) <= V / 2 + Lt) return Math.max(-V / 2, Math.min(V / 2, o - n[W]));
    let c = o, N = 0;
    F < w && r[F].kind === yt.Node && (J === 0 ? a : e)[O] !== Bt.Held && u[1 - J][F] >= 2 && (N = Math.max(0, Math.min(r[F].span, S[F])), N > 0 && (c = n[F]));
    const T = Math.max(n[W] - V / 2, c - N / 2), B = Math.min(n[W] + V / 2, c + N / 2);
    if (T > B + Lt) {
      const l = Math.max(0, V / 2 - tr);
      return Math.max(-l, Math.min(l, o - n[W]));
    }
    const y = (n[W] * N + c * V) / (N + V);
    return Math.max(T, Math.min(B, y)) - n[W];
  }, "wanted"), I = [];
  for (let O = 0; O < w; O++) {
    const J = Math.min(r[O].span, S[O]);
    if (!(J <= 0 || r[O].kind !== yt.Node))
      for (let W = 0; W < 2; W++) {
        const V = W === 0 ? A : m, _ = W === 0 ? H : U, F = W === 0 ? z : b, o = [], c = [];
        if (Se(t, O, W, J, W === 0 ? e : a, o, c), o.length === 0) continue;
        o.length === 1 && (c[0] = 0);
        const N = [];
        for (let T = _[O]; T < _[O + 1]; T++) N.push(F[T]);
        N.sort((T, B) => q[V[T]] - q[V[B]] || T - B), I.push({
          v: O,
          side: W,
          span: J,
          ids: o,
          room: c,
          all: N
        });
      }
  }
  for (let O = 0, J = !0; J && O < 6; O++) {
    J = !1;
    for (const { v: W, side: V, span: _, ids: F, room: o, all: c } of I) {
      const N = V === 0 ? e : a, T = V === 0 ? E : X;
      let B = 0, y = -_ / 2;
      for (let l = 0; l <= c.length; l++) {
        const s = l < c.length && N[c[l]] === Bt.Held;
        if (l < c.length && !s) continue;
        let d = 0;
        for (let M = l - 1; M >= 0 && N[c[M]] !== Bt.Held; M--) d++;
        const g = s ? T[c[l]] - ce : _ / 2;
        if (d > 0) {
          const M = [], L = [];
          let k = 0;
          for (let p = 0; p < d; p++) {
            p > 0 && (k += o[B + p]), M.push(ot(F[B + p], V, W, _, O > 0) - k), L.push(1);
            let C = p > 0 && o[B + p] === 0;
            for (; M.length > 1 && (C || M[M.length - 2] / L[L.length - 2] > M[M.length - 1] / L[L.length - 1]); ) {
              C = !1;
              const j = M.pop(), D = L.pop();
              M[M.length - 1] += j, L[L.length - 1] += D;
            }
          }
          const h = k;
          let Q = 0;
          k = 0;
          for (let p = 0; p < M.length; p++) {
            const C = g - h < y ? (y + g - h) / 2 : Math.max(y, Math.min(g - h, M[p] / L[p]));
            for (let j = 0; j < L[p]; j++, Q++)
              Q > 0 && (k += o[B + Q]), Math.abs(T[F[B + Q]] - C - k) > 0.01 && (J = !0), T[F[B + Q]] = C + k;
          }
          B += d;
        }
        s && (y = T[c[l]] + ce);
      }
    }
  }
}
x(Ve, "settle");
function Qe(t, r, n, a) {
  const { n: e, KIND: u, RANK: f, EF: w, ET: S, EFD: A, ETD: m, layerStart: X, order: E, pos: U } = t, b = /* @__PURE__ */ x((o) => n !== void 0 && u[o] === yt.Dummy && n[f[o]] === 1, "passed"), H = [], z = [], q = [], ot = [];
  for (let o = 0; o < w.length; o++) {
    if (b(w[o])) continue;
    const c = Pt(t, n, o, 1);
    H.push(w[o]), z.push(S[c]), q.push(A[o]), ot.push(m[c]);
  }
  const I = /* @__PURE__ */ x((o) => r[z[o]] + ot[o] - r[H[o]] - q[o], "off"), O = new Int32Array(e), J = [];
  for (let o = 0; o < e; o++)
    O[o] = o, J.push([o]);
  const W = /* @__PURE__ */ x((o, c) => {
    let N = O[o], T = O[c];
    if (N !== T) {
      J[N].length < J[T].length && ([N, T] = [T, N]);
      for (const B of J[T])
        O[B] = N, J[N].push(B);
      J[T] = [];
    }
  }, "join"), V = [];
  for (let o = 0; o < H.length; o++) {
    const c = Math.abs(I(o));
    c < 0.01 ? W(H[o], z[o]) : c <= We && V.push(o);
  }
  if (V.length === 0) return;
  V.sort((o, c) => Math.abs(I(o)) - Math.abs(I(c)) || o - c);
  const _ = /* @__PURE__ */ x((o) => Fe(t, a, o), "gap"), F = /* @__PURE__ */ x((o, c) => {
    for (const N of J[o]) {
      const T = X[f[N]], B = X[f[N] + 1], y = T + U[N];
      if (y > T && O[E[y - 1]] !== o && r[N] + c - r[E[y - 1]] < _(N) + _(E[y - 1]) - 0.01 || y + 1 < B && O[E[y + 1]] !== o && r[E[y + 1]] - r[N] - c < _(N) + _(E[y + 1]) - 0.01) return !1;
    }
    return !0;
  }, "free");
  for (const o of V) {
    const c = I(o);
    if (Math.abs(c) < 0.01) {
      W(H[o], z[o]);
      continue;
    }
    if (Math.abs(c) > We || O[H[o]] === O[z[o]]) continue;
    const N = O[H[o]], T = O[z[o]], B = J[N].length <= J[T].length ? N : T;
    for (const y of [B, B === N ? T : N]) {
      const l = y === N ? c : -c;
      if (!(Math.abs(c) > $n && !J[y].every((s) => u[s] === yt.Dummy)) && F(y, l)) {
        for (const s of J[y]) r[s] += l;
        W(H[o], z[o]);
        break;
      }
    }
  }
}
x(Qe, "snap");
function Ze(t) {
  const { maxRank: r, KIND: n, layerStart: a, order: e } = t, u = new Uint8Array(r + 1);
  let f = !1;
  for (let w = 1; w < r; w++) {
    let S = a[w + 1] > a[w];
    for (let A = a[w]; S && A < a[w + 1]; A++) n[e[A]] !== yt.Dummy && (S = !1);
    S && (u[w] = 1, f = !0);
  }
  return f ? u : void 0;
}
x(Ze, "emptyRanks");
function $e(t, r, n, a, e) {
  const { from: u, to: f, rank: w, track: S, levels: A, wide: m } = t, X = u.length, E = /* @__PURE__ */ new Map();
  for (let o = 0; o < X; o++) {
    if (S.push(-1), A.push(0), Math.abs(u[o] - f[o]) < Lt) continue;
    const c = E.get(w[o]);
    c ? c.push(o) : E.set(w[o], [o]);
  }
  if (E.size === 0) return;
  const U = new Float64Array(X), b = new Float64Array(X);
  for (let o = 0; o < X; o++)
    U[o] = Math.min(u[o], f[o]), b[o] = Math.max(u[o], f[o]);
  const H = /* @__PURE__ */ x((o, c) => o >= U[c] - Lt && o <= b[c] + Lt ? 1 : 0, "within"), z = /* @__PURE__ */ x((o, c) => Math.abs(u[o] - u[c]) < Lt || Math.abs(f[o] - f[c]) < Lt, "mates"), q = /* @__PURE__ */ x((o, c) => U[o] < b[c] - Lt && U[c] < b[o] - Lt, "overlap"), ot = /* @__PURE__ */ x((o, c) => q(o, c) && !z(o, c), "clash"), I = /* @__PURE__ */ x((o, c) => q(o, c) || H(f[o], c) + H(u[c], o) + H(f[c], o) + H(u[o], c) > 0, "meet"), O = /* @__PURE__ */ x((o, c) => H(f[o], c) + H(u[c], o), "crossings"), J = /* @__PURE__ */ x((o) => {
    const c = o.map((T, B) => B).sort((T, B) => U[o[T]] - U[o[B]]), N = [];
    for (let T = 0; T < c.length; T++) {
      const B = c[T], y = b[o[B]] + 4 * Lt;
      for (let l = T + 1; l < c.length && U[o[c[l]]] <= y; l++) {
        const s = c[l];
        N.push(Math.min(B, s), Math.max(B, s));
      }
    }
    return N;
  }, "nearPairs"), W = /* @__PURE__ */ x((o) => {
    o.sort((p, C) => b[C] - U[C] - (b[p] - U[p]) || U[p] - U[C] || p - C);
    const c = o.length, N = [], T = o.map((p, C) => C), B = /* @__PURE__ */ x((p) => {
      for (; T[p] !== p; ) p = T[p] = T[T[p]];
      return p;
    }, "find"), y = c <= Oe, l = y ? J(o) : [], s = y ? o.map(() => []) : [];
    for (let p = 0; p < l.length; p += 2) {
      const C = l[p], j = l[p + 1];
      ot(o[C], o[j]) && (s[C].push(j), s[j].push(C));
    }
    let d = o.map((p, C) => C);
    if (y) {
      const p = new Int32Array(c), C = [];
      for (let D = 0; D < c; D++)
        N.push([]), C.push([]);
      for (let D = 0; D < l.length; D += 2) {
        const nt = l[D], rt = l[D + 1], ft = o[nt], vt = o[rt];
        if (!I(ft, vt)) continue;
        T[B(nt)] = B(rt);
        const ut = O(ft, vt), R = O(vt, ft);
        if (ut === R) continue;
        const ht = ut < R ? nt : rt, gt = ut < R ? rt : nt;
        N[gt].push(ht), C[ht].push(gt), p[gt]++;
      }
      const j = new Uint8Array(c);
      d = [];
      for (let D = 0; D < c; D++) {
        let nt = -1;
        for (let rt = 0; rt < c && !(!j[rt] && ((nt < 0 || p[rt] < p[nt]) && (nt = rt), p[rt] === 0)); rt++)
          ;
        j[nt] = 1, d.push(nt);
        for (const rt of C[nt]) p[rt]--;
      }
    }
    const g = /* @__PURE__ */ new Set(), M = [];
    let L = 0;
    for (const p of d) {
      const C = o[p];
      let j = 0;
      for (const D of N[p] ?? []) S[o[D]] >= j && (j = S[o[D]] + 1);
      if (y) {
        g.clear();
        for (const D of s[p]) g.add(S[o[D]]);
        for (; g.has(j); ) j++;
      } else {
        for (var k; M[j]?.some((D) => ot(C, D)); ) j++;
        (M[k = j] ?? (M[k] = [])).push(C);
      }
      S[C] = j, j >= L && (L = j + 1);
    }
    const h = new Int32Array(c).fill(L), Q = new Int32Array(c).fill(-1);
    for (let p = 0; p < c; p++) {
      const C = B(p);
      h[C] = Math.min(h[C], S[o[p]]), Q[C] = Math.max(Q[C], S[o[p]]);
    }
    for (let p = 0; p < c; p++) {
      const C = B(p);
      A[o[p]] = Q[C] - h[C] + 1, n && (S[o[p]] -= h[C]);
    }
    return L;
  }, "lay"), V = /* @__PURE__ */ x((o, c, N) => {
    const T = le(f[o] - u[o], c);
    for (let B = 0; B <= zt; B++) {
      const y = B / zt, l = 1 - y;
      N[2 * B] = u[o] + (f[o] - u[o]) * y * y * (3 - 2 * y), N[2 * B + 1] = c * (3 * T * y * l * l + 3 * (1 - T) * y * y * l + y * y * y);
    }
  }, "sample"), _ = /* @__PURE__ */ x((o, c, N) => {
    const T = N * N * 1.000000001;
    for (let B = 0; B <= zt; B++) {
      const y = o[2 * B], l = o[2 * B + 1];
      for (let s = 0; s < zt; s++) {
        const d = c[2 * s + 2] - c[2 * s], g = c[2 * s + 3] - c[2 * s + 1], M = Math.max(0, Math.min(1, ((y - c[2 * s]) * d + (l - c[2 * s + 1]) * g) / (d * d + g * g || 1))), L = y - c[2 * s] - M * d, k = l - c[2 * s + 1] - M * g;
        if (L * L + k * k < T && Math.hypot(L, k) < N) return !0;
      }
    }
    return !1;
  }, "reaches"), F = /* @__PURE__ */ x((o, c, N, T) => {
    const B = Math.max(N / 2, N - 2 * Vn);
    return V(o, B, ae), V(c, B, ie), _(ae, ie, T) || _(ie, ae, T);
  }, "near");
  for (const [o, c] of E) {
    if (!n) {
      r[o] = W(c);
      continue;
    }
    if (c.length > Oe) continue;
    const N = c.filter((M) => m[M] === 1);
    W(N);
    const T = new Set(N.filter((M) => A[M] > 1)), B = J(c);
    for (let M = 0; M < B.length; M += 2) {
      const L = c[B[M]], k = c[B[M + 1]];
      T.has(L) && T.has(k) || !ot(L, k) || u[L] < f[L] != u[k] < f[k] || F(L, k, a[o], m[L] === 1 || m[k] === 1 ? Qn : Zn) && T.add(L).add(k);
    }
    for (const M of N)
      S[M] = -1, A[M] = 0;
    if (T.size === 0) continue;
    let y = 0, l = 0;
    const s = /* @__PURE__ */ new Set();
    for (let M = 0; M < B.length; M += 2) {
      const L = c[B[M]], k = c[B[M + 1]];
      if (T.has(L) && T.has(k)) {
        if (!q(L, k)) continue;
        u[L] < f[L] != u[k] < f[k] ? y++ : z(L, k) || l++;
      } else (T.has(L) || T.has(k)) && I(L, k) && s.add(L).add(k);
    }
    if (y > l) {
      for (const M of c) (b[M] - U[M]) * Ge > e[o] && (e[o] = (b[M] - U[M]) * Ge);
      continue;
    }
    const d = c.filter((M) => T.has(M) || m[M] !== 1 && s.has(M));
    W(d);
    let g = 0;
    for (const M of d) A[M] > g && (g = A[M]);
    r[o] = g;
  }
}
x($e, "assignTracks");
function tn(t, r, n, a, e, u, f) {
  const { maxRank: w, EF: S, ET: A, EFD: m, ETD: X, succStart: E, succE: U, predStart: b, predE: H, layerStart: z, order: q } = t, ot = new Float64Array(r.length), I = new Float64Array(r.length), O = new Float64Array(r.length);
  for (let W = 0; W < a.length; W++) {
    const V = a[W];
    if (V < 0) continue;
    const _ = V + e[W] - 1, F = t.RANK[V];
    for (let o = V; o < _; o++) {
      if (!n[F + o - V]) continue;
      let c = o;
      for (; c + 1 < _ && n[F + c + 1 - V]; ) c++;
      const N = H[b[o]], T = U[E[c]], B = r[S[N]] + m[N], y = r[A[T]] + X[T], l = c - o + 2;
      for (let s = o; s <= c; s++)
        ot[s] = B + (y - B) * (s - o + 1) / l, I[s] = B, O[s] = y;
      o = c;
    }
  }
  const J = [];
  for (let W = 1; W < w; W++) {
    if (!n[W]) continue;
    const V = z[W], _ = z[W + 1], F = Array.from(q.subarray(V, _)).sort((o, c) => I[o] - I[c] || O[o] - O[c] || o - c);
    for (let o = 0; o < F.length; ) {
      J.length = 0;
      let c = o;
      for (; c < F.length && Math.abs(I[F[c]] - I[F[o]]) < fe && Math.abs(O[F[c]] - O[F[o]]) < fe; c++) J.push(F[c]);
      J.sort((N, T) => t.pos[N] - t.pos[T]);
      for (let N = 0; N < J.length; N++) {
        const T = J[N];
        r[T] = ot[T] + (N - (J.length - 1) / 2) * u, (J.length === 1 || u === 0) && (f[T] = 1);
      }
      o = c;
    }
  }
}
x(tn, "straighten");
function en(t, r, n, a, e, u) {
  const { maxRank: f, W: w, KIND: S, RANK: A, EF: m, ET: X, EFD: E, ETD: U, succStart: b, succE: H, predStart: z, predE: q, layerStart: ot, order: I } = t, O = new Uint8Array(f + 1);
  let J = !1;
  for (let W = 1; W < f; W++) {
    let V = !1, _ = !1;
    for (let F = ot[W]; F < ot[W + 1]; F++) {
      const o = S[I[F]];
      o === yt.Label ? V = !0 : o !== yt.Dummy && (_ = !0);
    }
    V && !_ && (O[W] = 1, J = !0);
  }
  if (J)
    for (let W = 0; W < n.length; W++) {
      const V = n[W];
      if (!(V < 0))
        for (let _ = V, F = V + a[W] - 1; _ < F; _++) {
          if (S[_] !== yt.Dummy || !O[A[_]]) continue;
          let o = _, c = _;
          for (; o > V && u[o - 1]; ) o--;
          for (; c + 1 < F && u[c + 1]; ) c++;
          const N = q[z[o]], T = H[b[c]], B = r[m[N]] + E[N], y = r[X[T]] + U[T], l = Math.min(B, y) - e, s = Math.max(B, y) + e;
          let d = !0;
          const g = A[_];
          for (let L = ot[g]; d && L < ot[g + 1]; L++) {
            const k = I[L];
            S[k] === yt.Label && r[k] + w[k] / 2 > l && r[k] - w[k] / 2 < s && (d = !1);
          }
          if (!d) continue;
          u[_] = 1;
          const M = c - o + 2;
          for (let L = o; L <= c; L++) r[L] = B + (y - B) * (L - o + 1) / M;
        }
    }
}
x(en, "pastLabels");
function nn(t, r) {
  const { n, real: a, maxRank: e, W: u, EF: f, ET: w, EFD: S, ETD: A, succStart: m, succE: X, predStart: E, predE: U, layerStart: b, order: H, pos: z, offsets: q, fixed: ot, GRP: I, groupParent: O } = t;
  let J = 0;
  for (let P = 0; P <= e; P++) J = Math.max(J, b[P + 1] - b[P]);
  if (J < 2) return [0, 0];
  const W = q ? new Int32Array(f.length) : void 0, V = new Int32Array(W ? f.length : 0), _ = new Int32Array(W ? n : 0), F = W ? X.slice() : X, o = new Uint8Array(W ? n : 0);
  if (W) {
    const P = U.slice(), Z = /* @__PURE__ */ x((G, $, tt, st) => {
      for (let lt = $ + 1; lt < tt; lt++)
        if (st[G[lt]] !== st[G[$]])
          return G.subarray($, tt).sort((Et, at) => st[Et] - st[at]), !0;
      return !1;
    }, "byOffset");
    for (let G = 0; G < n; G++) {
      if (_[G] = 1, Z(P, E[G], E[G + 1], A)) for (let $ = E[G] + 1; $ < E[G + 1]; $++)
        A[P[$]] !== A[P[$ - 1]] && _[G]++, V[P[$]] = _[G] - 1;
      Z(F, m[G], m[G + 1], S) && (o[G] = 1);
    }
  }
  let c = 1;
  for (; c < (W ? J + f.length : J); ) c <<= 1;
  const N = new Int32Array(2 * c), T = new Int32Array(f.length), B = /* @__PURE__ */ x(() => {
    let P = 0;
    for (let Z = 0; Z < e; Z++) {
      let G = b[Z + 2] - b[Z + 1];
      if (W) {
        let st = 0;
        for (let lt = b[Z + 1]; lt < b[Z + 2]; lt++) {
          const Et = H[lt];
          for (let at = E[Et]; at < E[Et + 1]; at++) W[U[at]] = st + V[U[at]];
          st += _[Et];
        }
        G = st;
      }
      if (G < 2) continue;
      let $ = 0;
      for (let st = b[Z]; st < b[Z + 1]; st++) {
        const lt = H[st], Et = m[lt], at = m[lt + 1], mt = $;
        for (let pt = Et; pt < at; pt++) T[$++] = W ? W[F[pt]] : z[w[X[pt]]];
        const ct = $ - mt;
        if (!(ct < 2))
          if (W && o[lt]) for (let pt = mt + 1; pt < $; pt++) {
            const xt = T[pt], bt = S[F[Et + pt - mt]];
            let It = pt - 1;
            for (; It >= mt && S[F[Et + It - mt]] === bt && T[It] > xt; )
              T[It + 1] = T[It], It--;
            T[It + 1] = xt;
          }
          else if (ct <= 12) for (let pt = mt + 1; pt < $; pt++) {
            const xt = T[pt];
            let bt = pt - 1;
            for (; bt >= mt && T[bt] > xt; )
              T[bt + 1] = T[bt], bt--;
            T[bt + 1] = xt;
          }
          else T.subarray(mt, $).sort();
      }
      if ($ < 2) continue;
      let tt = 1;
      for (; tt < G; ) tt <<= 1;
      N.fill(0, 0, 2 * tt);
      for (let st = 0; st < $; st++) {
        let lt = T[st] + tt;
        for (N[lt]++; lt > 1; )
          (lt & 1) === 0 && (P += N[lt + 1]), lt >>= 1, N[lt]++;
      }
    }
    return P;
  }, "count"), y = B(), l = new Float64Array(n), s = new Int32Array(J), d = new Int32Array(J), g = O ? O.length : 0, M = new Int32Array(g);
  for (let P = 0; P < g; P++) for (let Z = P; Z >= 0; Z = O[Z]) M[P]++;
  const L = new Float64Array(g), k = new Int32Array(g), h = new Int32Array(g), Q = /* @__PURE__ */ x((P, Z) => {
    const G = b[P], $ = b[P + 1];
    for (let at = G; at < $; at++) for (let mt = I[H[at]]; mt >= 0; mt = O[mt])
      L[mt] = 0, k[mt] = 0;
    for (let at = G; at < $; at++) {
      const mt = H[at];
      for (let ct = I[mt]; ct >= 0; ct = O[ct])
        k[ct] === 0 && (h[ct] = at), L[ct] += Z[mt], k[ct]++;
    }
    const tt = /* @__PURE__ */ x((at) => at >= n ? L[at - n] / k[at - n] : Z[at], "value"), st = /* @__PURE__ */ x((at) => at >= n ? h[at - n] : G + z[at], "first"), lt = /* @__PURE__ */ x((at, mt) => {
      let ct = at, pt = mt, xt = I[at], bt = I[mt], It = xt < 0 ? 0 : M[xt], Dt = bt < 0 ? 0 : M[bt];
      for (; It > Dt; It--)
        ct = n + xt, xt = O[xt];
      for (; Dt > It; Dt--)
        pt = n + bt, bt = O[bt];
      for (; xt !== bt; )
        ct = n + xt, xt = O[xt], pt = n + bt, bt = O[bt];
      return tt(ct) - tt(pt) || st(ct) - st(pt);
    }, "compare"), Et = Array.from(H.subarray(G, $)).sort(lt);
    H.set(Et, G);
    for (let at = G; at < $; at++) z[H[at]] = at - G;
  }, "arrange");
  if (I) {
    const P = new Float64Array(n);
    for (let Z = 0; Z <= e; Z++) {
      for (let G = b[Z]; G < b[Z + 1]; G++) P[H[G]] = G - b[Z];
      Q(Z, P);
    }
  }
  let p = I ? B() : y;
  if (p === 0) return [0, y];
  const C = H.slice(), j = Math.min(p, y), D = /* @__PURE__ */ x((P, Z) => {
    const G = P ? E : m, $ = P ? U : X, tt = P ? f : w, st = P ? S : A;
    for (let lt = 1; lt <= e; lt++) {
      const Et = P ? lt : e - lt;
      if (ot[Et]) continue;
      const at = b[Et], mt = b[Et + 1];
      let ct = 0;
      for (let xt = at; xt < mt; xt++) {
        const bt = H[xt], It = bt < a ? r[bt].pin : 0;
        if (It !== 0) {
          l[bt] = It * 1e9, s[ct++] = bt;
          continue;
        }
        const Dt = G[bt], Ut = G[bt + 1];
        if (Dt === Ut) {
          if (I) {
            const i = P ? b[Et] - b[Et - 1] : b[Et + 2] - b[Et + 1];
            l[bt] = (xt - at) * i / (mt - at);
            continue;
          }
          l[bt] = -1;
          continue;
        }
        let Ht = 0;
        for (let i = Dt; i < Ut; i++) {
          const v = tt[$[i]];
          Ht += z[v], q && u[v] > 0 && (Ht += st[$[i]] / u[v]);
        }
        l[bt] = Ht / (Ut - Dt), s[ct++] = bt;
      }
      if (I) {
        Q(Et, l);
        continue;
      }
      if (ct < 2) continue;
      Ke(s, ct, l, z, Z, d);
      let pt = 0;
      for (let xt = at; xt < mt; xt++) l[H[xt]] !== -1 && (H[xt] = s[pt++]);
      for (let xt = at; xt < mt; xt++) z[H[xt]] = xt - at;
    }
  }, "sweep"), nt = /* @__PURE__ */ x(() => {
    let P = 0;
    for (let Z = 0; Z <= e; Z++) for (let G = b[Z]; G < b[Z + 1]; G++)
      if (!(H[G] >= a))
        for (let $ = G + 1; $ < b[Z + 1]; $++) H[$] < H[G] && P++;
    return P;
  }, "outOfOrder"), rt = /* @__PURE__ */ x(() => {
    for (let P = 0; P <= e; P++) for (let Z = b[P]; Z < b[P + 1]; Z++) z[H[Z]] = Z - b[P];
  }, "settlePositions"), ft = /* @__PURE__ */ x((P) => P < a ? r[P].pin : 0, "pinOf"), vt = /* @__PURE__ */ x((P, Z) => {
    const G = Z ? f[P] : w[P];
    return q && u[G] > 0 ? z[G] + (Z ? S[P] : A[P]) / u[G] : z[G];
  }, "at"), ut = /* @__PURE__ */ x((P, Z) => {
    let G = 0;
    for (let $ = E[P]; $ < E[P + 1]; $++) {
      const tt = vt(U[$], !0);
      for (let st = E[Z]; st < E[Z + 1]; st++) tt > vt(U[st], !0) && G++;
    }
    for (let $ = m[P]; $ < m[P + 1]; $++) {
      const tt = vt(X[$], !1);
      for (let st = m[Z]; st < m[Z + 1]; st++) tt > vt(X[st], !1) && G++;
    }
    return G;
  }, "between"), R = /* @__PURE__ */ x(() => {
    for (let P = 0; P < 8; P++) {
      let Z = !1;
      for (let G = 0; G <= e; G++) {
        if (ot[G]) continue;
        const $ = b[G];
        for (let tt = $; tt + 1 < b[G + 1]; tt++) {
          const st = H[tt], lt = H[tt + 1];
          ft(st) !== ft(lt) || I && I[st] !== I[lt] || ut(lt, st) >= ut(st, lt) || (H[tt] = lt, H[tt + 1] = st, z[lt] = tt - $, z[st] = tt + 1 - $, Z = !0);
        }
      }
      if (!Z) break;
    }
  }, "transpose"), ht = H.slice(), gt = n <= 600;
  let Mt = C, wt = 1 / 0;
  for (let P = 0; P < (gt ? 2 : 1); P++) {
    P > 0 && (H.set(ht), rt());
    let Z = j;
    const G = ht.slice();
    for (let tt = 0, st = 0; st < 4 && tt < Yn; tt++, st++) {
      D((tt + P) % 2 === 0, tt % 4 >= 2);
      const lt = B();
      if (lt < Z && (Z = lt, G.set(H), st = 0, lt === 0))
        break;
    }
    if (H.set(G), gt && Z > 0) {
      rt(), R();
      const tt = B();
      tt < Z && (Z = tt, G.set(H));
    }
    const $ = gt ? nt() : 0;
    (P === 0 || Z < p || Z === p && $ < wt) && (p = Z, Mt = G, wt = $);
  }
  if (H.set(Mt), rt(), C.set(Mt), I && (p = B()), !gt) return [p, y];
  for (let P = 0; P < a; P++) if (r[P].pin !== 0) return [p, y];
  if (wt === 0 || ot[0] || ot[e]) return [p, y];
  for (let P = 0; P <= e; P++) H.subarray(b[P], b[P + 1]).reverse();
  return rt(), (B() > p || nt() >= wt) && H.set(C), [p, y];
}
x(nn, "reduceCrossings");
function Fe(t, r, n) {
  return t.W[n] / 2 + (t.KIND[n] === yt.Node ? r.nodeSep : r.edgeSep) / 2;
}
x(Fe, "halfRoom");
function he(t, r) {
  const { n, maxRank: a, W: e, KIND: u, EF: f, ET: w, EFD: S, ETD: A, succStart: m, succE: X, predStart: E, predE: U, layerStart: b, order: H, pos: z } = t, q = f.length, ot = new Float64Array(n);
  for (let h = 0; h < n; h++) ot[h] = Fe(t, r, h);
  const I = new Int32Array(q);
  for (let h = 0; h < q; h++) I[h] = z[w[h]];
  for (let h = 0; h < n; h++) m[h + 1] - m[h] > 1 && de(X, m[h], m[h + 1], I);
  for (let h = 0; h < q; h++) I[h] = z[f[h]];
  for (let h = 0; h < n; h++) E[h + 1] - E[h] > 1 && de(U, E[h], E[h + 1], I);
  const O = new Uint8Array(q);
  for (let h = 1; h <= a; h++) {
    const Q = b[h] - b[h - 1], p = b[h], C = b[h + 1];
    let j = 0, D = p;
    for (let nt = p; nt < C; nt++) {
      const rt = H[nt];
      let ft = -1;
      if (Xt(u[rt])) {
        const ut = f[U[E[rt]]];
        Xt(u[ut]) && (ft = ut);
      }
      const vt = ft >= 0 ? z[ft] : Q;
      if (ft >= 0 || nt === C - 1) {
        for (let ut = D; ut <= nt; ut++) {
          const R = H[ut], ht = Xt(u[R]);
          for (let gt = E[R]; gt < E[R + 1]; gt++) {
            const Mt = U[gt], wt = z[f[Mt]];
            (wt < j || vt < wt) && !(ht && Xt(u[f[Mt]])) && (O[Mt] = 1);
          }
        }
        D = nt + 1, j = vt;
      }
    }
  }
  const J = [], W = new Int32Array(n), V = new Int32Array(n), _ = new Float64Array(n), F = new Int32Array(n), o = new Int32Array(n), c = new Float64Array(n), N = new Int32Array(n), T = new Int32Array(n + 1), B = new Int32Array(n), y = new Int32Array(n), l = new Int32Array(n), s = new Float64Array(n);
  for (let h = 0; h < 4; h++) {
    const Q = h < 2, p = (h & 1) === 1, C = Q ? E : m, j = Q ? U : X, D = Q ? f : w, nt = Q ? A : S, rt = Q ? S : A;
    for (let R = 0; R < n; R++)
      W[R] = R, V[R] = R, _[R] = 0, N[R] = 0, T[R + 1] = 0, s[R] = 0;
    for (let R = 0; R <= a; R++) {
      const ht = Q ? R : a - R, gt = b[ht], Mt = b[ht + 1], wt = Q ? ht - 1 : ht + 1, P = wt >= 0 && wt <= a ? b[wt + 1] - b[wt] - 1 : 0;
      let Z = -1;
      for (let G = p ? Mt - 1 : gt; p ? G >= gt : G < Mt; p ? G-- : G++) {
        const $ = H[G], tt = C[$], st = C[$ + 1] - tt;
        if (st === 0) continue;
        const lt = tt + (st - 1 >> 1), Et = tt + (st >> 1);
        for (let at = 0; at < 2 && !(at === 1 && lt === Et); at++) {
          const mt = j[at === 0 !== p ? lt : Et], ct = D[mt], pt = p ? P - z[ct] : z[ct];
          V[$] === $ && Z < pt && O[mt] === 0 && (V[ct] = $, V[$] = W[$] = W[ct], _[$] = _[ct] + rt[mt] - nt[mt], Z = pt);
        }
      }
    }
    let ft = 0;
    for (let R = 0; R <= a; R++) {
      const ht = b[R], gt = b[R + 1];
      for (let Mt = ht + 1; Mt < gt; Mt++) {
        const wt = p ? H[Mt] : H[Mt - 1], P = p ? H[Mt - 1] : H[Mt], Z = ot[wt] + ot[P];
        F[ft] = W[wt], o[ft] = W[P], c[ft] = p ? Z - _[wt] + _[P] : Z + _[wt] - _[P], N[W[P]]++, T[W[wt] + 1]++, ft++;
      }
    }
    for (let R = 0; R < n; R++) T[R + 1] += T[R];
    for (let R = 0; R < n; R++) y[R] = T[R];
    for (let R = 0; R < ft; R++) B[y[F[R]]++] = R;
    let vt = 0;
    for (let R = 0; R < n; R++) W[R] === R && N[R] === 0 && (l[vt++] = R);
    for (let R = 0; R < vt; R++) {
      const ht = l[R];
      for (let gt = T[ht]; gt < T[ht + 1]; gt++) {
        const Mt = B[gt], wt = o[Mt];
        s[ht] + c[Mt] > s[wt] && (s[wt] = s[ht] + c[Mt]), --N[wt] === 0 && (l[vt++] = wt);
      }
    }
    for (let R = vt - 1; R >= 0; R--) {
      const ht = l[R];
      let gt = 1 / 0;
      for (let Mt = T[ht]; Mt < T[ht + 1]; Mt++) {
        const wt = B[Mt], P = s[o[wt]] - c[wt];
        P < gt && (gt = P);
      }
      gt !== 1 / 0 && gt > s[ht] && (s[ht] = gt);
    }
    const ut = new Float64Array(n);
    for (let R = 0; R < n; R++) ut[R] = (p ? -s[W[R]] : s[W[R]]) + _[R];
    J.push(ut);
  }
  let d = 0, g = 1 / 0;
  const M = [], L = [];
  for (let h = 0; h < 4; h++) {
    let Q = 1 / 0, p = -1 / 0;
    const C = J[h];
    for (let j = 0; j < n; j++) {
      const D = e[j] / 2;
      C[j] - D < Q && (Q = C[j] - D), C[j] + D > p && (p = C[j] + D);
    }
    M.push(Q), L.push(p), p - Q < g && (g = p - Q, d = h);
  }
  for (let h = 0; h < 4; h++) {
    const Q = (h & 1) === 0 ? M[d] - M[h] : L[d] - L[h];
    if (Q !== 0) {
      const p = J[h];
      for (let C = 0; C < n; C++) p[C] += Q;
    }
  }
  const k = new Float64Array(n);
  for (let h = 0; h < n; h++) {
    let Q = J[0][h], p = J[1][h], C = J[2][h], j = J[3][h], D;
    Q > p && (D = Q, Q = p, p = D), C > j && (D = C, C = j, j = D), Q > C && (D = Q, Q = C, C = D), p > j && (D = p, p = j, j = D), p > C && (D = p, p = C, C = D), k[h] = (p + C) / 2;
  }
  return k;
}
x(he, "position");
var St = {
  Top: 0,
  Right: 1,
  Bottom: 2,
  Left: 3
}, er = 4e4, nr = 400, rr = 500, or = 1.5, sr = 4;
function ue(t, r, n, a) {
  return {
    nodes: t.map(({ x: e, y: u, w: f, h: w }) => ({
      x: e,
      y: u,
      w: f,
      h: w
    })),
    edges: r.map(({ route: e, labelX: u, labelY: f }) => ({
      route: e,
      labelX: u,
      labelY: f
    })),
    levels: n.map(({ x: e, y: u, ports: f }) => ({
      x: e,
      y: u,
      ports: f.map(({ px: w, py: S }) => ({
        px: w,
        py: S
      }))
    })),
    total: a
  };
}
x(ue, "snapshot");
function pe(t, r, n, a) {
  return r.forEach((e, u) => Object.assign(e, t.nodes[u])), n.forEach((e, u) => Object.assign(e, t.edges[u])), a.forEach((e, u) => {
    const f = t.levels[u];
    e.x = f.x, e.y = f.y, e.ports.forEach((w, S) => Object.assign(w, f.ports[S]));
  }), t.total;
}
x(pe, "restore");
var Ue = 24, Yt = 0.5, ge = 3, ye = 2, ar = Math.max(3, ge, ye + 1), $t = 0.62, ir = 128, jt = {
  Curved: 0,
  Stepped: 1,
  Linear: 2
};
function rn(t) {
  return t.tracks ? jt.Stepped : t.straight ? jt.Linear : jt.Curved;
}
x(rn, "styleOf");
function Vt(t, r, n = jt.Curved) {
  let a = 0;
  for (const y of r) y.src !== y.dst && y.route.length > 3 && (a += (y.route.length / 3 - 1) * ar);
  const e = new Float64Array(a), u = new Float64Array(a), f = new Float64Array(a), w = new Float64Array(a), S = new Float64Array(a), A = new Float64Array(a), m = new Int32Array(a), X = new Uint8Array(a);
  let E = 0, U = 1 / 0, b = -1 / 0, H = NaN, z = NaN, q = NaN, ot = NaN;
  const I = /* @__PURE__ */ x((y, l, s, d, g, M) => {
    const L = E - 1;
    s === q && d === ot && (M === d && z === d || g === s && H === s) && m[L] === y && X[L] === l && (s - H) * (g - s) + (d - z) * (M - d) > 0 && (E--, s = H, d = z), H = s, z = d, q = g, ot = M, X[E] = l, e[E] = Math.min(s, g), f[E] = Math.max(s, g), u[E] = s <= g ? d : M, w[E] = s <= g ? M : d, S[E] = Math.min(d, M), A[E] = Math.max(d, M), S[E] < U && (U = S[E]), A[E] > b && (b = A[E]), m[E++] = y;
  }, "add");
  for (let y = 0; y < r.length; y++) {
    const l = r[y];
    if (l.src === l.dst) continue;
    const s = l.route, d = /* @__PURE__ */ x((h) => Math.abs(s[h] - s[h - 3]) < 0.01 || Math.abs(s[h + 1] - s[h - 2]) < 0.01, "aligned"), g = /* @__PURE__ */ x((h) => Math.abs(s[h] - s[h - 3]) + Math.abs(s[h + 1] - s[h - 2]), "length"), M = /* @__PURE__ */ x((h) => n === jt.Curved && h > 0 && h < s.length - 3 && d(h) && d(h + 3) && g(h) >= 0.01 && g(h + 3) >= 0.01 && Math.abs(s[h] - s[h - 3]) < 0.01 != Math.abs(s[h + 3] - s[h]) < 0.01, "turns");
    let L = s[0], k = s[1];
    for (let h = 3; h < s.length; h += 3) {
      const Q = (h === 3 ? 1 : 0) | (h === s.length - 3 ? 2 : 0), p = L, C = k, j = s[h], D = s[h + 1];
      if (L = j, k = D, d(h) || n === jt.Linear) {
        if (!M(h)) {
          I(y, Q, p, C, j, D);
          continue;
        }
        const ut = M(h - 3) ? g(h) / 2 : g(h), R = M(h + 3) ? g(h + 3) / 2 : g(h + 3), ht = (j - s[h - 3]) / g(h), gt = (D - s[h - 2]) / g(h), Mt = (s[h + 3] - j) / g(h + 3), wt = (s[h + 4] - D) / g(h + 3), P = j - ht * ut, Z = D - gt * ut;
        I(y, Q, p, C, P, Z);
        const G = j - ht * ut * (1 - $t), $ = D - gt * ut * (1 - $t), tt = j + Mt * R * (1 - $t), st = D + wt * R * (1 - $t);
        L = j + Mt * R, k = D + wt * R;
        const lt = Q | (h + 3 === s.length - 3 ? 2 : 0);
        let Et = P, at = Z;
        for (let mt = 1; mt <= ye; mt++) {
          const ct = mt / ye, pt = 1 - ct, xt = pt * pt * pt * P + 3 * pt * pt * ct * G + 3 * pt * ct * ct * tt + ct * ct * ct * L, bt = pt * pt * pt * Z + 3 * pt * pt * ct * $ + 3 * pt * ct * ct * st + ct * ct * ct * k;
          I(y, lt, Et, at, xt, bt), Et = xt, at = bt;
        }
        continue;
      }
      if (n === jt.Stepped) {
        const ut = s[h + 2] === 0, R = ut ? p : (p + j) / 2, ht = ut ? (C + D) / 2 : C;
        I(y, Q, p, C, R, ht), I(y, Q, R, ht, ut ? j : R, ut ? ht : D), I(y, Q, ut ? j : R, ut ? ht : D, j, D);
        continue;
      }
      const nt = s[h + 2] === 0, rt = nt ? le(j - p, D - C) : le(D - C, j - p);
      let ft = p, vt = C;
      for (let ut = 1; ut <= ge; ut++) {
        const R = ut / ge, ht = 1 - R, gt = R * R * (3 - 2 * R), Mt = 3 * rt * R * ht * ht + 3 * (1 - rt) * R * R * ht + R * R * R, wt = p + (j - p) * (nt ? gt : Mt), P = C + (D - C) * (nt ? Mt : gt);
        I(y, Q, ft, vt, wt, P), ft = wt, vt = P;
      }
    }
  }
  const O = b > U ? Math.round(Math.sqrt(E)) : 1, J = b > U ? O / (b - U) : 0, W = /* @__PURE__ */ x((y) => Math.min(O - 1, Math.floor((y - U) * J)), "bandOf"), V = new Int32Array(E), _ = new Int32Array(O + 1);
  for (let y = 0; y < E; y++) {
    V[y] = W(S[y]);
    for (let l = V[y], s = W(A[y]); l <= s; l++) _[l + 1]++;
  }
  for (let y = 0; y < O; y++) _[y + 1] += _[y];
  const F = _.slice(0, O), o = new Int32Array(_[O]);
  for (let y = 0; y < E; y++) for (let l = V[y], s = W(A[y]); l <= s; l++) o[F[l]++] = y;
  const c = new Float64Array(r.length * 8), N = /* @__PURE__ */ x((y, l, s, d) => Math.abs(y[l] - y[s]) < Yt && Math.abs(y[l] - y[d]) < Yt || Math.abs(y[l + 1] - y[s + 1]) < Yt && Math.abs(y[l + 1] - y[d + 1]) < Yt, "inLine");
  for (let y = 0; y < r.length; y++) {
    const l = r[y].route;
    if (l.length < 6) continue;
    let s = 3;
    for (; s + 3 < l.length && N(l, 0, s, s + 3); ) s += 3;
    const d = l.length - 3;
    let g = d - 3;
    for (; g >= 3 && N(l, d, g, g - 3); ) g -= 3;
    c.set([
      l[0],
      l[1],
      l[s],
      l[s + 1],
      l[g],
      l[g + 1],
      l[d],
      l[d + 1]
    ], y * 8);
  }
  const T = /* @__PURE__ */ x((y, l, s, d) => {
    const g = y * 8 + (l === 1 ? 0 : 4), M = c[g], L = c[g + 1], k = c[g + 2] - M, h = c[g + 3] - L, Q = k * k + h * h, p = Q > 0 ? Math.max(0, Math.min(1, ((s - M) * k + (d - L) * h) / Q)) : 0;
    return Math.hypot(s - M - p * k, d - L - p * h) < Yt;
  }, "onRun");
  let B = 0;
  for (let y = 0; y < O; y++) {
    const l = _[y + 1];
    if (l - _[y] > ir) o.subarray(_[y], l).sort((s, d) => e[s] - e[d] || s - d);
    else for (let s = _[y] + 1; s < l; s++) {
      const d = o[s];
      let g = s;
      for (; g > _[y] && e[o[g - 1]] > e[d]; g--) o[g] = o[g - 1];
      o[g] = d;
    }
    for (let s = _[y]; s < l; s++) {
      const d = o[s], g = f[d] - e[d], M = w[d] - u[d], L = V[d] === y;
      for (let k = s + 1; k < l; k++) {
        const h = o[k];
        if (e[h] > f[d]) break;
        if (A[h] < S[d] || S[h] > A[d] || m[d] === m[h] || !L && V[h] !== y) continue;
        const Q = g * (u[h] - u[d]) - M * (e[h] - e[d]), p = g * (w[h] - u[d]) - M * (f[h] - e[d]);
        if (Q > 0 == p > 0) continue;
        const C = f[h] - e[h], j = w[h] - u[h], D = C * (u[d] - u[h]) - j * (e[d] - e[h]), nt = C * (w[d] - u[h]) - j * (f[d] - e[h]);
        if (D > 0 == nt > 0) continue;
        const rt = r[m[d]], ft = r[m[h]], vt = D / (D - nt), ut = e[d] + vt * g, R = u[d] + vt * M, ht = /* @__PURE__ */ x((gt, Mt, wt) => (X[d] & Mt) !== 0 && (X[h] & wt) !== 0 || Math.abs(ut - t[gt].x) < t[gt].w / 2 + Ue && Math.abs(R - t[gt].y) < t[gt].h / 2 + Ue || T(m[d], Mt, ut, R) && T(m[h], wt, ut, R), "fan");
        rt.src === ft.src && ht(rt.src, 1, 1) || rt.src === ft.dst && ht(rt.src, 1, 2) || rt.dst === ft.src && ht(rt.dst, 2, 1) || rt.dst === ft.dst && ht(rt.dst, 2, 2) || B++;
      }
    }
  }
  return B;
}
x(Vt, "routeCrossings");
function on(t, r) {
  const n = /* @__PURE__ */ x((a) => {
    const e = /* @__PURE__ */ new Set();
    for (let u = t[a].parent; u >= 0 && !e.has(u); u = t[u].parent) e.add(u);
    return e;
  }, "ancestors");
  for (const [a, e] of r) {
    if (a < 0 || e < 0 || a === e) continue;
    const u = n(a), f = n(e);
    for (const w of u) f.has(w) || (t[w].dir = void 0);
    for (const w of f) u.has(w) || (t[w].dir = void 0);
  }
}
x(on, "inheritCrossedDirections");
function we(t, r, n = -1) {
  return {
    w: t,
    h: r,
    parent: n,
    isGroup: !1,
    dir: void 0,
    padX: 0,
    padTop: 0,
    padBottom: 0,
    minW: 0,
    seq: 0,
    span: 0,
    x: 0,
    y: 0
  };
}
x(we, "cnode");
var lr = {
  TB: St.Top,
  BT: St.Bottom,
  LR: St.Left,
  RL: St.Right
};
function Qt(t) {
  return lr[t];
}
x(Qt, "startSide");
function Jt(t) {
  return t + 2 & 3;
}
x(Jt, "opposite");
function sn(t, r, n, a) {
  const e = t.length, u = /* @__PURE__ */ new Map(), f = [], w = /* @__PURE__ */ x((l, s) => {
    const d = {
      id: l,
      dir: s,
      items: [],
      edges: [],
      ports: [],
      portOf: /* @__PURE__ */ new Map(),
      routes: /* @__PURE__ */ new Map(),
      x: 0,
      y: 0
    };
    return u.set(l, d), d;
  }, "makeLevel"), S = w(-1, n), A = [];
  for (let l = 0; l < e; l++) A.push([]);
  const m = [];
  for (let l = 0; l < e; l++) {
    const s = t[l].parent;
    s >= 0 && s < e && s !== l && t[s].isGroup ? A[s].push(l) : (t[l].parent = -1, m.push(l));
  }
  S.items = m, f.push(S);
  const X = new Int32Array(e), E = new Uint8Array(e), U = /* @__PURE__ */ x((l) => {
    for (let s = l; s < f.length; s++) {
      const d = f[s];
      for (const g of d.items)
        if (E[g] = 1, X[g] = d.id < 0 ? 0 : X[d.id] + 1, t[g].isGroup) {
          const M = w(g, t[g].dir ?? d.dir);
          M.items = A[g], f.push(M);
        }
    }
  }, "descend");
  U(0);
  for (let l = 0; l < e; l++) {
    if (E[l]) continue;
    const s = t[l].parent;
    if (A[s] = A[s].filter((d) => d !== l), t[l].parent = -1, S.items.push(l), E[l] = 1, X[l] = 0, t[l].isGroup) {
      const d = f.length, g = w(l, t[l].dir ?? n);
      g.items = A[l], f.push(g), U(d);
    }
  }
  for (let l = f.length - 1; l > 0; l--) {
    const s = f[l];
    let d = 1 / 0;
    for (const g of s.items) t[g].seq < d && (d = t[g].seq);
    d !== 1 / 0 && (t[s.id].seq = d);
  }
  for (const l of f) l.items.sort((s, d) => t[s].seq - t[d].seq || s - d);
  let b = 0;
  for (const l of r) {
    let s = l.src, d = l.dst, g = 0;
    for (; X[s] > X[d]; g++) s = t[s].parent;
    for (; X[d] > X[s]; g++) d = t[d].parent;
    for (; s !== d && t[s].parent !== t[d].parent; g += 2)
      s = t[s].parent, d = t[d].parent;
    s !== d && (b + g > er ? (l.src = s, l.dst = d) : b += g);
  }
  const H = [], z = [];
  for (let l = 0; l < r.length; l++) {
    const s = r[l];
    if (s.route = [], s.src === s.dst) {
      H.push(l);
      continue;
    }
    let d = s.src, g = s.dst;
    const M = [], L = [];
    for (; X[d] > X[g]; )
      M.push(d), d = t[d].parent;
    for (; X[g] > X[d]; )
      L.push(g), g = t[g].parent;
    if (d === g) {
      z.push(l);
      continue;
    }
    for (; t[d].parent !== t[g].parent; )
      M.push(d), L.push(g), d = t[d].parent, g = t[g].parent;
    u.get(t[d].parent).edges.push({
      e: l,
      a: d,
      b: g
    });
    for (const [k, h] of [[M, !0], [L, !1]]) for (const Q of k) {
      const p = u.get(t[Q].parent), C = {
        e: l,
        inner: Q,
        out: h,
        side: St.Top,
        hint: NaN,
        px: 0,
        py: 0,
        route: []
      };
      p.ports.push(C), p.portOf.set(l * 2 + (h ? 0 : 1), C);
    }
  }
  const q = new Int32Array(e), ot = /* @__PURE__ */ x((l, s, d) => (d ? s.src : s.dst) !== l, "endpointBelow"), I = /* @__PURE__ */ x((l, s) => {
    const d = l.dir === "TB" || l.dir === "BT", g = Qt(l.dir), M = [], L = [];
    l.items.forEach((p, C) => {
      q[p] = C;
      const j = t[p], D = s ? _t(d ? j.w : j.h, d ? j.h : j.w) : _t(0, 0);
      D.span = j.isGroup ? Math.min(j.span, D.w - 2 * j.padX) : j.span, D.key = W ? J[p] : NaN, M.push(D);
    });
    const k = /* @__PURE__ */ x((p, C, j) => t[p].isGroup && ot(p, r[C], j), "held"), h = /* @__PURE__ */ x((p, C, j) => {
      if (!s || !t[p].isGroup || !ot(p, r[C], j)) return 0;
      const D = u.get(p).portOf.get(C * 2 + (j ? 0 : 1));
      return d ? D.px - t[p].w / 2 : D.py - t[p].h / 2;
    }, "offset");
    for (const p of l.edges) {
      const C = r[p.e], j = qt(q[p.a], q[p.b], C.minlen);
      s && (j.labelW = d ? C.labelW : C.labelH, j.labelH = d ? C.labelH : C.labelW, j.tailDx = h(p.a, p.e, !0), j.headDx = h(p.b, p.e, !1), j.tailFixed = k(p.a, p.e, !0), j.headFixed = k(p.b, p.e, !1)), L.push(j);
    }
    const Q = new Int32Array(l.ports.length).fill(-1);
    return l.ports.forEach((p, C) => {
      if (p.side === g || p.side === Jt(g)) {
        const j = M.length, D = _t(0, 0, p.side === g ? yt.StartPort : yt.EndPort);
        D.key = W ? J[p.out ? r[p.e].dst : r[p.e].src] : NaN, D.hint = Number.isNaN(p.hint) && W && _ ? _(l, p) : p.hint, M.push(D), Q[C] = j;
        const nt = p.out ? qt(q[p.inner], j) : qt(j, q[p.inner]);
        p.out ? (nt.tailDx = h(p.inner, p.e, !0), nt.tailFixed = k(p.inner, p.e, !0)) : (nt.headDx = h(p.inner, p.e, !1), nt.headFixed = k(p.inner, p.e, !1)), L.push(nt);
      } else M[q[p.inner]].pin = p.side === St.Top || p.side === St.Left ? -1 : 1;
    }), {
      lnodes: M,
      ledges: L,
      dummies: Q
    };
  }, "build"), O = b > 1 && b <= nr && r.length <= rr, J = new Float64Array(e).fill(NaN);
  let W = !1, V = 0, _, F = f.length > 1 && O;
  for (const l of f) l.dir !== n && (F = !1);
  if (F) {
    const l = n === "TB" || n === "BT", s = new Int32Array(e).fill(-1), d = new Int32Array(e).fill(-1), g = [], M = [], L = [];
    for (let D = 0; D < e; D++)
      t[D].isGroup && (d[D] = L.length, L.push(-1));
    for (let D = 0; D < e; D++) {
      const nt = t[D].parent;
      t[D].isGroup ? L[d[D]] = nt >= 0 ? d[nt] : -1 : (s[D] = g.length, g.push(_t(l ? t[D].w : t[D].h, l ? t[D].h : t[D].w)), M.push(nt >= 0 ? d[nt] : -1));
    }
    const k = [], h = new Int32Array(r.length).fill(-1);
    r.forEach((D, nt) => {
      D.src === D.dst || s[D.src] < 0 || s[D.dst] < 0 || (h[nt] = k.length, k.push(qt(s[D.src], s[D.dst], D.minlen, l ? D.labelW : D.labelH, l ? D.labelH : D.labelW)));
    });
    const Q = ne(g, k, {
      ...a,
      groups: {
        of: Int32Array.from(M),
        parent: Int32Array.from(L)
      },
      orderOnly: !0
    });
    V = Math.min(Q.crossings ?? 0, Q.declared ?? 0);
    const p = new Float64Array(e), C = new Int32Array(e), j = new Int32Array(e).fill(-1);
    for (let D = 0; D < e; D++)
      if (!(s[D] < 0)) {
        J[D] = g[s[D]].x;
        for (let nt = t[D].parent; nt >= 0; nt = t[nt].parent)
          p[nt] += J[D], C[nt]++, j[nt] = Math.max(j[nt], g[s[D]].rank);
      }
    for (let D = 0; D < e; D++) C[D] > 0 && (J[D] = p[D] / C[D]);
    _ = /* @__PURE__ */ x((D, nt) => {
      const rt = h[nt.e];
      if (rt < 0 || D.id < 0 || !nt.out || nt.side !== Jt(Qt(D.dir))) return NaN;
      const ft = k[rt].points;
      let vt = J[r[nt.e].src], ut = 0;
      for (let R = 0; R < ft.length; R += 2)
        ft[R] === j[D.id] && (vt = ft[R + 1]), ft[R] === j[D.id] + 1 && (ut = ft[R + 1]);
      return vt + ut * 1e-6;
    }, "farHint");
  }
  const o = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ x((l, s, d) => {
    if (!O) return {
      lnodes: s,
      ledges: d,
      size: ne(s, d, a)
    };
    const g = Ye(s, d);
    let M = o.get(l.id);
    M || o.set(l.id, M = []);
    for (const k of M) {
      let h = k.given.length === g.length;
      for (let Q = 0; h && Q < g.length; Q++) h = Object.is(k.given[Q], g[Q]);
      if (h) return k;
    }
    const L = {
      given: g,
      lnodes: s,
      ledges: d,
      size: ne(s, d, a)
    };
    return M.push(L), L;
  }, "layOut");
  let N = {
    width: 0,
    height: 0
  };
  const T = /* @__PURE__ */ x(() => {
    for (const s of f) {
      for (const k of s.ports) t[k.inner].isGroup && ot(k.inner, r[k.e], k.out) && (u.get(k.inner).portOf.get(k.e * 2 + (k.out ? 0 : 1)).side = k.side);
      if (s.edges.length === 0) continue;
      let d = !1;
      for (const k of s.edges) {
        const h = r[k.e];
        (t[k.a].isGroup && h.src !== k.a || t[k.b].isGroup && h.dst !== k.b) && (d = !0);
      }
      if (!d) continue;
      const { lnodes: g, ledges: M } = I(s, !1);
      ke(g, M), Ie(g, M, 1);
      const L = Qt(s.dir);
      s.edges.forEach((k, h) => {
        const Q = r[k.e], p = !M[h].reversed;
        t[k.a].isGroup && Q.src !== k.a && (u.get(k.a).portOf.get(k.e * 2).side = p ? Jt(L) : L), t[k.b].isGroup && Q.dst !== k.b && (u.get(k.b).portOf.get(k.e * 2 + 1).side = p ? L : Jt(L));
      });
    }
    for (let s = f.length - 1; s >= 0; s--) {
      const d = f[s], g = d.id >= 0 ? t[d.id] : void 0, M = d.dir === "TB" || d.dir === "BT", L = d.dir === "BT" || d.dir === "RL", k = I(d, !0), { lnodes: h, ledges: Q, size: p } = c(d, k.lnodes, k.ledges), C = k.dummies, j = M ? p.width : p.height, D = M ? p.height : p.width, nt = g ? g.padX : 0, rt = g ? g.padTop : 0, ft = Math.max(j + 2 * nt, g ? g.minW : 0), vt = D + rt + (g ? g.padBottom : 0), ut = (ft - j) / 2, R = rt, ht = /* @__PURE__ */ x((G) => L ? p.height - G : G, "across"), gt = /* @__PURE__ */ x((G, $) => ut + (M ? G : ht($)), "tx"), Mt = /* @__PURE__ */ x((G, $) => R + (M ? ht($) : G), "ty"), wt = M ? 0 : 1, P = /* @__PURE__ */ x((G) => {
        const $ = [];
        for (let tt = 0; tt < G.length; tt += 2) $.push(gt(G[tt], G[tt + 1]), Mt(G[tt], G[tt + 1]), wt);
        return $;
      }, "convert");
      d.items.forEach((G, $) => {
        t[G].x = gt(h[$].x, h[$].y), t[G].y = Mt(h[$].x, h[$].y);
      }), d.edges.forEach((G, $) => {
        const tt = Q[$];
        d.routes.set(G.e, P(tt.points));
        const st = r[G.e];
        st.labelW > 0 && (st.labelX = gt(tt.labelX, tt.labelY), st.labelY = Mt(tt.labelX, tt.labelY));
      });
      let Z = d.edges.length;
      d.ports.forEach((G, $) => {
        const tt = t[G.inner];
        if (C[$] >= 0) {
          const ct = P(Q[Z++].points), pt = G.out ? ct.length - 3 : 0;
          let xt = ct[pt], bt = ct[pt + 1];
          G.side === St.Top ? bt = 0 : G.side === St.Bottom ? bt = vt : G.side === St.Left ? xt = 0 : xt = ft, G.out ? ct.push(xt, bt, wt) : ct.unshift(xt, bt, wt), G.px = xt, G.py = bt, G.route = ct;
          return;
        }
        let st = tt.x, lt = tt.y;
        if (tt.isGroup && ot(G.inner, r[G.e], G.out)) {
          const ct = u.get(G.inner).portOf.get(G.e * 2 + (G.out ? 0 : 1));
          st += ct.px - tt.w / 2, lt += ct.py - tt.h / 2;
        } else G.side === St.Top ? lt -= tt.h / 2 : G.side === St.Bottom ? lt += tt.h / 2 : G.side === St.Left ? st -= tt.w / 2 : st += tt.w / 2;
        let Et = st, at = lt;
        G.side === St.Top ? at = 0 : G.side === St.Bottom ? at = vt : G.side === St.Left ? Et = 0 : Et = ft;
        const mt = G.side === St.Top || G.side === St.Bottom ? 0 : 1;
        G.px = Et, G.py = at, G.route = G.out ? [
          st,
          lt,
          mt,
          Et,
          at,
          mt
        ] : [
          Et,
          at,
          mt,
          st,
          lt,
          mt
        ];
      }), g ? (g.w = ft, g.h = vt) : N = {
        width: ft,
        height: vt
      };
    }
    for (const s of f) {
      const d = s.x, g = s.y;
      for (const M of s.items) {
        const L = t[M];
        if (L.x += d, L.y += g, L.isGroup) {
          const k = u.get(M);
          k.x = L.x - L.w / 2, k.y = L.y - L.h / 2;
        }
      }
    }
    const l = /* @__PURE__ */ x((s, d, g, M) => {
      for (let L = 0; L < d.length; L += 3) {
        const k = d[L] + g, h = d[L + 1] + M, Q = s.length;
        Q >= 3 && Math.abs(s[Q - 3] - k) < 0.01 && Math.abs(s[Q - 2] - h) < 0.01 || s.push(k, h, d[L + 2]);
      }
    }, "append");
    for (const s of f) for (const d of s.edges) {
      const g = r[d.e], M = [], L = [];
      for (let h = g.src; t[h].parent !== s.id; h = t[h].parent) L.push(u.get(t[h].parent));
      for (const h of L) l(M, h.portOf.get(d.e * 2).route, h.x, h.y);
      l(M, s.routes.get(d.e), s.x, s.y);
      const k = [];
      for (let h = g.dst; t[h].parent !== s.id; h = t[h].parent) k.push(u.get(t[h].parent));
      for (let h = k.length - 1; h >= 0; h--) l(M, k[h].portOf.get(d.e * 2 + 1).route, k[h].x, k[h].y);
      g.route = M, g.labelW > 0 && (g.labelX += s.x, g.labelY += s.y);
    }
  }, "place"), B = rn(a);
  W = F, T();
  let y = -1;
  if (F && (y = Vt(t, r, B), y > V * or + sr)) {
    const l = ue(t, r, f, N);
    W = !1, T();
    const s = Vt(t, r, B);
    s >= y ? (W = !0, N = pe(l, t, r, f)) : y = s;
  }
  if (W === F && O) {
    let l = !1;
    for (const s of f) {
      if (s.id < 0) continue;
      const d = t[s.id], g = s.dir === "TB" || s.dir === "BT", M = Jt(Qt(s.dir)), L = [];
      for (const k of s.ports) {
        if (k.side !== M) continue;
        const h = r[k.e].route, Q = s.x + k.px, p = s.y + k.py;
        let C = -1;
        for (let nt = 0; nt < h.length && (C < 0 || k.out); nt += 3) Math.abs(h[nt] - Q) < 0.01 && Math.abs(h[nt + 1] - p) < 0.01 && (C = nt);
        if (C < 0) continue;
        const j = g ? 0 : 1;
        let D = k.out ? C + 3 : C - 3;
        for (; D >= 0 && D < h.length && Math.abs(h[D + j] - h[C + j]) < Yt; ) D += k.out ? 3 : -3;
        D < 0 || D >= h.length || (k.hint = h[D + j] - (g ? d.x - d.w / 2 : d.y - d.h / 2), L.push([g ? k.px : k.py, k.hint]));
      }
      L.sort((k, h) => k[0] - h[0]);
      for (let k = 1; k < L.length; k++) L[k - 1][1] > L[k][1] && (l = !0);
    }
    if (l) {
      const s = y >= 0 ? y : Vt(t, r, B), d = s > 0 ? ue(t, r, f, N) : void 0;
      d && (T(), Vt(t, r, B) >= s && (N = pe(d, t, r, f)));
    }
  }
  for (const l of z) {
    const s = r[l], d = t[s.src], g = t[s.dst];
    s.route = [
      d.x,
      d.y,
      0,
      g.x,
      g.y,
      0
    ], s.labelX = (d.x + g.x) / 2, s.labelY = (d.y + g.y) / 2;
  }
  for (const l of H) {
    const s = r[l], d = t[s.src];
    s.labelX = d.x + d.w / 2 + 28 + s.labelW / 2, s.labelY = d.y;
  }
  return N;
}
x(sn, "compoundLayout");
var Kt = 20, me = 26, xe = 6, an = 12, cr = 4, fr = 4, dr = 640, hr = 0.5, ur = 0.75, pr = 0.6, gr = 1e3, te = {
  nodeSpacing: 50,
  rankSpacing: 50,
  edgeSpacing: 20,
  diagramPadding: 8
};
function ln(t = {}) {
  return {
    spacing: {
      node: t.nodeSpacing ?? te.nodeSpacing,
      rank: t.rankSpacing ?? te.rankSpacing,
      edge: te.edgeSpacing
    },
    diagramPadding: t.diagramPadding ?? te.diagramPadding
  };
}
x(ln, "layoutSettings");
var yr = /* @__PURE__ */ x((t, r) => {
  cn(t);
  const n = t.availableWidth, a = be(t, t.direction);
  if (n === void 0 || !(n > 0) || a.width <= n || !Ot(t.direction) || n >= dr) return a;
  const e = be(t, "TB");
  return e.width < a.width ? e : a;
}, "layered");
function Ot(t) {
  return t === "LR" || t === "RL";
}
x(Ot, "runsAcross");
function be(t, r) {
  const n = Me(t, r, !1), a = t.availableWidth;
  if (a === void 0 || !(a > 0) || n.width <= a) return n;
  const e = Me(t, r, !0);
  return e.width < n.width ? e : n;
}
x(be, "tighten");
function Nt(t, r) {
  if (!Number.isFinite(t) || t < 0) throw new RangeError(`layout: ${r} must be a finite number >= 0, got ${t}`);
}
x(Nt, "finite");
function cn(t) {
  const r = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ x((w, S) => {
    if (r.has(w)) throw new Error(`layout: duplicate ${S} id '${w}'`);
    r.add(w);
  }, "add");
  for (const w of t.nodes)
    n(w.id, "node"), Nt(w.width, `width of node '${w.id}'`), Nt(w.height, `height of node '${w.id}'`), w.span !== void 0 && Nt(w.span, `span of node '${w.id}'`);
  for (const w of t.groups) {
    n(w.id, "group");
    const { top: S, right: A, bottom: m, left: X } = w.padding;
    for (const E of [
      S,
      A,
      m,
      X
    ]) Nt(E, `padding of group '${w.id}'`);
    w.title && (Nt(w.title.width, `title width of group '${w.id}'`), Nt(w.title.height, `title height of group '${w.id}'`));
  }
  const a = /* @__PURE__ */ new Set();
  for (const w of t.edges) {
    if (a.has(w.id)) throw new Error(`layout: duplicate edge id '${w.id}'`);
    if (a.add(w.id), !r.has(w.source)) throw new Error(`layout: edge '${w.id}' has unknown source '${w.source}'`);
    if (!r.has(w.target)) throw new Error(`layout: edge '${w.id}' has unknown target '${w.target}'`);
    Nt(w.minLen, `minLen of edge '${w.id}'`), w.label && (Nt(w.label.width, `label width of edge '${w.id}'`), Nt(w.label.height, `label height of edge '${w.id}'`));
  }
  const { node: e, rank: u, edge: f } = t.spacing;
  Nt(e, "spacing.node"), Nt(u, "spacing.rank"), Nt(f, "spacing.edge"), t.diagramPadding !== void 0 && Nt(t.diagramPadding, "diagramPadding"), t.headRoom !== void 0 && Nt(t.headRoom, "headRoom");
}
x(cn, "check");
function Me(t, r, n) {
  const a = n ? pr : 1, e = t.nodes.length, u = /* @__PURE__ */ new Map(), f = [];
  t.nodes.forEach((F, o) => {
    u.set(F.id, o);
    const c = we(F.width, F.height);
    c.seq = o, f.push(c);
  });
  const w = [];
  t.groups.forEach((F, o) => {
    u.set(F.id, e + o);
    const c = we(0, 0);
    c.isGroup = !0, c.dir = F.direction, c.padX = Math.max(F.padding.left, F.padding.right) * a;
    const N = F.padding.top * a;
    w.push(N), c.padTop = N + (F.title?.height ?? 0), c.padBottom = F.padding.bottom * a, c.minW = (F.title?.width ?? 0) + 2 * c.padX, c.seq = e + o, c.span = 1 / 0, f.push(c);
  });
  const S = /* @__PURE__ */ x((F) => {
    if (F === void 0) return -1;
    const o = u.get(F);
    return o !== void 0 && o >= e ? o : -1;
  }, "parentOf");
  t.nodes.forEach((F, o) => f[o].parent = S(F.parent)), t.groups.forEach((F, o) => f[e + o].parent = S(F.parent));
  const A = t.edges.map((F) => [u.get(F.source), u.get(F.target)]);
  on(f, A);
  const m = A.map(([F, o], c) => {
    const N = Ae(f, F, o);
    if (!N && !Ae(f, o, F)) return;
    const T = N ? F : o, B = fn(f, T, r), y = !Ot(B), l = t.edges[c].label, s = l ? y ? l.height : l.width : 0, d = f[T], g = y && N === (B === "TB"), M = y ? g ? d.padTop : d.padBottom : d.padX, L = T - e, k = g ? t.groups[L].title : void 0, h = k ? w[L] / 2 + k.height : 0, Q = k ? k.width : 0;
    return {
      group: T,
      member: N ? o : F,
      out: N,
      dir: B,
      band: M,
      skip: h,
      titleW: Q,
      labelLen: s
    };
  });
  for (const F of m) {
    if (!F || F.labelLen === 0 && F.skip === 0) continue;
    const o = f[F.group], c = F.band + F.labelLen + (t.headRoom ?? 0);
    Ot(F.dir) ? (o.minW += 2 * Math.max(0, c - o.padX), o.padX = Math.max(o.padX, c)) : F.out === (F.dir === "TB") ? o.padTop = Math.max(o.padTop, c) : o.padBottom = Math.max(o.padBottom, c);
  }
  const X = /* @__PURE__ */ x((F) => {
    let o;
    const c = /* @__PURE__ */ new Set();
    for (let N = f[F].parent; N >= 0 && o === void 0 && !c.has(N); N = f[N].parent)
      c.add(N), o = f[N].dir;
    return Ot(o ?? r);
  }, "sideways");
  t.nodes.forEach((F, o) => {
    const c = X(o) ? F.height : F.width;
    f[o].span = F.span ?? Math.max(0, c - 2 * an);
  });
  const E = new Uint8Array(f.length), U = new Uint16Array(f.length), b = new Float64Array(f.length), H = [], z = t.edges.map((F, o) => {
    const [c, N] = A[o], T = F.label?.width ?? 0, B = F.label?.height ?? 0;
    if (c === N && c < e) {
      const y = f[c], l = X(c) ? B : T, s = me + (l > 0 ? l + xe : 0);
      H[o] = {
        index: U[c],
        reach: b[c]
      }, U[c]++, b[c] += s, X(c) ? (y.h += 2 * s, E[c] = 2) : (y.w += 2 * s, E[c] = 1);
    }
    return {
      src: c,
      dst: N,
      minlen: Math.min(gr, Math.max(1, Math.round(F.minLen))),
      labelW: T,
      labelH: B,
      route: [],
      labelX: 0,
      labelY: 0
    };
  }), q = t.routing ?? "curved", ot = sn(f, z, r, {
    nodeSep: t.spacing.node * (n ? hr : 1),
    edgeSep: t.spacing.edge,
    rankSep: t.spacing.rank * (n ? ur : 1),
    portSep: Kt,
    tracks: q === "stepped",
    straight: q === "straight",
    headRoom: t.headRoom ?? 0
  }), I = t.diagramPadding ?? 0, O = /* @__PURE__ */ new Map();
  t.nodes.forEach((F, o) => {
    const c = f[o];
    O.set(F.id, {
      x: c.x + I,
      y: c.y + I,
      width: F.width,
      height: F.height
    });
  });
  const J = /* @__PURE__ */ new Map();
  t.groups.forEach((F, o) => {
    const c = f[e + o], N = c.x + I, T = c.y + I, B = T - c.h / 2 + w[o] / 2 + (F.title?.height ?? 0) / 2;
    J.set(F.id, {
      x: N,
      y: T,
      width: c.w,
      height: c.h,
      title: {
        x: N,
        y: B
      }
    });
  });
  const W = /* @__PURE__ */ x((F) => {
    const o = f[F], c = F < e ? t.nodes[F] : {
      width: o.w,
      height: o.h
    };
    return {
      x: o.x + I,
      y: o.y + I,
      width: c.width,
      height: c.height
    };
  }, "box"), V = /* @__PURE__ */ new Map(), _ = [];
  t.edges.forEach((F, o) => {
    const c = z[o], [N, T] = A[o];
    if (N === T) {
      const l = H[o] ?? {
        index: 0,
        reach: 0
      };
      V.set(F.id, yn(W(N), E[N] === 2, F.label, l.reach, l.index, U[N] || 1));
      return;
    }
    if (m[o]) {
      _.push(o);
      return;
    }
    const B = [];
    for (let l = 0; l + 2 < c.route.length; l += 3) B.push({
      x: c.route[l] + I,
      y: c.route[l + 1] + I,
      axis: c.route[l + 2] === 1 ? "h" : "v"
    });
    const y = {
      points: B,
      ports: {
        source: ve(W(N), B[0], se(r)),
        target: ve(W(T), B[B.length - 1], oe(r))
      }
    };
    (c.labelW > 0 || c.labelH > 0) && (y.label = {
      x: c.labelX + I,
      y: c.labelY + I
    }), V.set(F.id, y);
  });
  for (const F of _) {
    const o = m[F], c = W(o.member), N = W(o.group), T = t.edges[F].label, B = hn(c, o, V.values()), y = pn(c, o, B), l = T ? gn(N, o, T, y, B) : y;
    V.set(t.edges[F].id, dn(N, c, o, T, y, l));
  }
  return {
    width: ot.width + 2 * I,
    height: ot.height + 2 * I,
    nodes: O,
    edges: V,
    groups: J,
    direction: r
  };
}
x(Me, "run");
function Ae(t, r, n) {
  if (r === n || !t[r].isGroup) return !1;
  const a = /* @__PURE__ */ new Set();
  for (let e = t[n].parent; e >= 0 && !a.has(e); e = t[e].parent) {
    if (e === r) return !0;
    a.add(e);
  }
  return !1;
}
x(Ae, "holds");
function fn(t, r, n) {
  const a = /* @__PURE__ */ new Set();
  for (let e = r; e >= 0 && !a.has(e); e = t[e].parent) {
    a.add(e);
    const u = t[e].dir;
    if (u) return u;
  }
  return n;
}
x(fn, "flowIn");
function dn(t, r, { out: n, dir: a, band: e, skip: u, titleW: f, labelLen: w }, S, A, m) {
  const { down: X, side: E, face: U } = Ne(r, n, a), b = (X ? t.y : t.x) + E * (X ? t.height : t.width) / 2, H = /* @__PURE__ */ x((O) => X ? {
    x: A,
    y: O,
    axis: "v"
  } : {
    x: O,
    y: A,
    axis: "h"
  }, "at"), z = X && Math.abs(A - t.x) < f / 2 ? b - E * u : b, [q, ot] = n ? [z, U] : [U, z], I = {
    points: [H(q), H(ot)],
    ports: {
      source: n ? oe(a) : se(a),
      target: n ? oe(a) : se(a)
    }
  };
  if (S) {
    const O = b - E * (e + w / 2);
    I.label = X ? {
      x: m,
      y: O
    } : {
      x: O,
      y: m
    };
  }
  return I;
}
x(dn, "innerEdge");
function Ne(t, r, n) {
  const a = !Ot(n), e = n === "TB" || n === "LR" ? 1 : -1, u = r ? -e : e;
  return {
    down: a,
    side: u,
    face: (a ? t.y : t.x) + u * (a ? t.height : t.width) / 2
  };
}
x(Ne, "innerFace");
function hn(t, { out: r, dir: n }, a) {
  const { down: e, face: u } = Ne(t, r, n), f = e ? t.x : t.y, w = (e ? t.width : t.height) / 2, S = /* @__PURE__ */ x((X) => e ? X.y : X.x, "along"), A = /* @__PURE__ */ x((X) => e ? X.x : X.y, "acrossOf"), m = [];
  for (const X of a) for (const E of [X.points[0], X.points[X.points.length - 1]])
    !E || Math.abs(S(E) - u) > 1 || Math.abs(A(E) - f) > w + 1 || m.push(A(E));
  return m;
}
x(hn, "endsAt");
var un = /* @__PURE__ */ x((t, r) => r.reduce((n, a) => Math.min(n, Math.abs(t - a)), 1 / 0), "gapTo");
function pn(t, { dir: r }, n) {
  const a = !Ot(r), e = a ? t.x : t.y, u = (a ? t.width : t.height) / 2, f = /* @__PURE__ */ x((A) => un(A, n), "gap");
  if (f(e) >= Kt) return e;
  const w = Math.max(0, u - Math.min(an, u / 2));
  let S = e;
  for (let A = 1; A * Kt <= w + 1e-6; A++) for (const m of [e + A * Kt, e - A * Kt]) {
    if (f(m) >= Kt) return m;
    f(m) > f(S) && (S = m);
  }
  for (const A of [e + w, e - w]) f(A) > f(S) && (S = A);
  return S;
}
x(pn, "freeAcross");
function gn(t, { dir: r }, n, a, e) {
  const u = !Ot(r), f = (u ? n.width : n.height) / 2, w = f + cr, S = (u ? t.width : t.height) / 2 - f, A = u ? t.x : t.y, [m, X] = S >= 0 ? [A - S, A + S] : [A, A], E = Math.max(0, f - fr), U = /* @__PURE__ */ x((q) => q >= m - 1e-6 && q <= X + 1e-6 && Math.abs(q - a) <= E + 1e-6, "fits"), b = /* @__PURE__ */ x((q) => un(q, e), "gap");
  if (e.length === 0 || b(a) >= w && U(a)) return a;
  const H = [a, ...e.flatMap((q) => [q - w, q + w])].filter(U);
  H.sort((q, ot) => Math.abs(q - a) - Math.abs(ot - a));
  const z = H.find((q) => b(q) >= w);
  return z !== void 0 ? z : [(/* @__PURE__ */ x((q) => Math.min(X, Math.max(m, q)), "clamp"))(a), ...H].reduce((q, ot) => b(ot) > b(q) ? ot : q);
}
x(gn, "labelAcross");
var wr = {
  TB: "top",
  BT: "bottom",
  LR: "left",
  RL: "right"
}, mr = {
  TB: "bottom",
  BT: "top",
  LR: "right",
  RL: "left"
};
function oe(t) {
  return wr[t];
}
x(oe, "flowStart");
function se(t) {
  return mr[t];
}
x(se, "flowEnd");
function ve(t, r, n) {
  if (!r) return n;
  const a = r.x - t.x, e = r.y - t.y, u = t.width > 0 ? Math.abs(a) / (t.width / 2) : Math.abs(a), f = t.height > 0 ? Math.abs(e) / (t.height / 2) : Math.abs(e);
  return u < 1e-6 && f < 1e-6 ? n : f >= u ? e < 0 ? "top" : "bottom" : a < 0 ? "left" : "right";
}
x(ve, "sideOf");
function yn(t, r, n, a = 0, e = 0, u = 1) {
  const f = (e + 1) / (u + 1) / 2;
  if (r) {
    const X = t.y + t.height / 2, E = X + a + me, U = t.x - t.width * f, b = t.x + t.width * f;
    return {
      points: [
        {
          x: U,
          y: X,
          axis: "v"
        },
        {
          x: U,
          y: E,
          axis: "v"
        },
        {
          x: b,
          y: E,
          axis: "h"
        },
        {
          x: b,
          y: X,
          axis: "v"
        }
      ],
      ...n ? { label: {
        x: t.x,
        y: E + xe + n.height / 2
      } } : {},
      ports: {
        source: "bottom",
        target: "bottom"
      }
    };
  }
  const w = t.x + t.width / 2, S = w + a + me, A = t.y - t.height * f, m = t.y + t.height * f;
  return {
    points: [
      {
        x: w,
        y: A,
        axis: "h"
      },
      {
        x: S,
        y: A,
        axis: "h"
      },
      {
        x: S,
        y: m,
        axis: "v"
      },
      {
        x: w,
        y: m,
        axis: "h"
      }
    ],
    ...n ? { label: {
      x: S + xe + n.width / 2,
      y: t.y
    } } : {},
    ports: {
      source: "right",
      target: "right"
    }
  };
}
x(yn, "selfLoop");
var xr = 12, br = 4, Mr = 7, ee = 20, Ar = 12, wn = {
  TB: "TB",
  TD: "TB",
  BT: "BT",
  LR: "LR",
  RL: "RL"
};
function mn(t) {
  return wn[String(t.direction ?? "").toUpperCase()] ?? "TB";
}
x(mn, "direction");
var vr = /* @__PURE__ */ x((t) => t === "LR" || t === "RL", "sideways"), Er = /* @__PURE__ */ x((t, r, n) => (n ? r : t) * 0.6, "roundSpan"), kr = new Map([
  ...[
    "circle",
    "circ",
    "doublecircle",
    "double-circle",
    "dbl-circ",
    "ellipse",
    "diamond",
    "diam",
    "decision",
    "question",
    "sm-circ",
    "small-circle",
    "start",
    "fr-circ",
    "framed-circle",
    "stop",
    "f-circ",
    "filled-circle",
    "junction",
    "cross-circ",
    "crossed-circle",
    "summary",
    "stateStart",
    "stateEnd",
    "choice",
    "cloud",
    "bang"
  ].map((t) => [t, Er]),
  ...[
    "stadium",
    "terminal",
    "pill"
  ].map((t) => [t, ((r, n, a) => a ? n * 0.6 : r - n)]),
  ...[
    "hexagon",
    "hex",
    "prepare"
  ].map((t) => [t, ((r, n, a) => a ? n * 0.5 : r - n / 2 - 12)])
]), Ft = /* @__PURE__ */ x((t) => typeof t == "number" && Number.isFinite(t) && t > 0 ? t : 0, "size"), Ir = /* @__PURE__ */ new Set([
  "rounded",
  "curved",
  "stepped",
  "straight"
]);
function Te(t) {
  const r = t.config?.layered?.edgeRouting;
  return r && Ir.has(r) ? r : "rounded";
}
x(Te, "routing");
var Sr = /* @__PURE__ */ new Set([
  "step",
  "stepBefore",
  "stepAfter"
]);
function xn(t, r) {
  return t === "rounded" ? "rounded" : t === "straight" ? "linear" : t === "stepped" ? r && Sr.has(r) ? r : "step" : r;
}
x(xn, "drawnCurve");
function bn(t, r, n) {
  const a = r.config?.flowchart?.subGraphTitleMargin, e = Ft(t.labelBBox?.width), u = Ft(t.labelBBox?.height), f = e > 0 && u > 0, w = {
    id: t.id,
    padding: {
      top: f ? Ft(a?.top) + Ft(a?.bottom) + Ar : ee,
      right: ee,
      bottom: ee,
      left: ee
    }
  };
  t.parentId && n.has(t.parentId) && (w.parent = t.parentId);
  const S = t.dir ? wn[String(t.dir).toUpperCase()] : void 0;
  return S && (w.direction = S), f && (w.title = {
    width: e,
    height: u
  }), w;
}
x(bn, "toLayoutGroup");
function Mn(t) {
  const r = new Map(t.map((n) => [n.id, n.parent]));
  for (const { id: n } of t) {
    const a = /* @__PURE__ */ new Set([n]);
    for (let e = r.get(n); e !== void 0; e = r.get(e)) {
      if (a.has(e)) throw new Error(`layered: subgraph '${e}' is nested inside itself`);
      a.add(e);
    }
  }
}
x(Mn, "checkNesting");
function An(t) {
  return typeof t.label == "string" ? t.label.trim().length > 0 : !!t.label;
}
x(An, "hasLabel");
function vn(t) {
  const r = mn(t), n = t.config?.flowchart, { spacing: a } = ln({
    nodeSpacing: Ft(t.nodeSpacing) || Ft(n?.nodeSpacing) || void 0,
    rankSpacing: Ft(t.rankSpacing) || Ft(n?.rankSpacing) || void 0
  }), e = new Set(t.nodes.filter((m) => m.isGroup).map((m) => m.id)), u = t.nodes.filter((m) => m.isGroup).map((m) => bn(m, t, e));
  Mn(u);
  const f = [], w = new Set(e);
  for (const m of t.nodes) {
    if (m.isGroup) continue;
    w.add(m.id);
    const X = Ft(m.width), E = Ft(m.height), U = {
      id: m.id,
      width: X,
      height: E
    };
    m.parentId && e.has(m.parentId) && (U.parent = m.parentId);
    const b = m.shape ? kr.get(m.shape) : void 0;
    b && (U.span = Math.max(0, b(X, E, vr(r)))), f.push(U);
  }
  const S = [];
  for (const m of t.edges) {
    if (m.isLayoutOnly || !m.start || !m.end || !w.has(m.start) || !w.has(m.end)) continue;
    const X = {
      id: m.id,
      source: m.start,
      target: m.end,
      minLen: Math.max(1, Math.round(Ft(m.minlen) || 1))
    }, E = Ft(m.width);
    An(m) && E > 0 && (X.label = {
      width: E + xr,
      height: Ft(m.height) + br
    }), S.push(X);
  }
  const A = Te(t);
  return {
    direction: r,
    nodes: f,
    edges: S,
    groups: u,
    spacing: a,
    diagramPadding: 0,
    routing: A === "rounded" ? "stepped" : A,
    headRoom: Mr
  };
}
x(vn, "toLayoutGraph");
function En(t, r) {
  const n = Te(t);
  for (const a of t.nodes) {
    const e = r.nodes.get(a.id);
    if (e) {
      a.x = e.x, a.y = e.y;
      continue;
    }
    const u = a.isGroup ? r.groups.get(a.id) : void 0;
    u && (a.x = u.x, a.y = u.y, a.width = u.width, a.height = u.height);
  }
  for (const a of t.edges) {
    const e = r.edges.get(a.id);
    e && (a.points = e.points.map((u) => ({
      x: u.x,
      y: u.y,
      axis: u.axis
    })), a.curve = xn(n, a.curve), e.label && (a.x = e.label.x, a.y = e.label.y));
  }
}
x(En, "applyLayoutModel");
var He = /* @__PURE__ */ x((t) => t !== void 0 && !t.isGroup && typeof t.intersect == "function" && Number.isFinite(t.x) && Number.isFinite(t.y), "hasOutline");
function re(t, r) {
  const n = Math.hypot(r.x - t.x, r.y - t.y);
  if (n < 1e-6) return !0;
  const a = t.intersect(r), e = Math.hypot(a.x - t.x, a.y - t.y);
  return Number.isFinite(e) && n <= e + 1e-6;
}
x(re, "inside");
function Ee(t, r) {
  const n = Math.abs(Math.abs(r.y - t.y) - Ft(t.height) / 2) < 0.5, a = Math.abs(Math.abs(r.x - t.x) - Ft(t.width) / 2) < 0.5;
  if (!n && !a) return r;
  const e = kn(t, r, n);
  if (e) return e;
  if (re(t, r)) return r;
  const u = n ? {
    x: r.x,
    y: t.y
  } : {
    x: t.x,
    y: r.y
  };
  if (!re(t, u)) {
    const S = t.intersect(r);
    return Number.isFinite(S.x) && Number.isFinite(S.y) ? {
      ...r,
      x: S.x,
      y: S.y
    } : r;
  }
  let f = 0, w = 1;
  for (let S = 0; S < 40; S++) {
    const A = (f + w) / 2;
    re(t, {
      x: r.x + (u.x - r.x) * A,
      y: r.y + (u.y - r.y) * A
    }) ? w = A : f = A;
  }
  return {
    ...r,
    x: r.x + (u.x - r.x) * w,
    y: r.y + (u.y - r.y) * w
  };
}
x(Ee, "onOutline");
function kn(t, r, n) {
  const a = n ? {
    x: r.x,
    y: 2 * t.y - r.y
  } : {
    x: 2 * t.x - r.x,
    y: r.y
  }, e = t.intersect(Un(r, a));
  if (!e || !Number.isFinite(e.x) || !Number.isFinite(e.y) || e === t || e.x === t.x && e.y === t.y) return;
  const u = n ? Math.abs(e.x - r.x) < 0.5 : Math.abs(e.y - r.y) < 0.5, f = Math.abs(e.x - t.x) <= Ft(t.width) / 2 + 0.5 && Math.abs(e.y - t.y) <= Ft(t.height) / 2 + 0.5;
  if (!(!u || !f))
    return n ? {
      ...r,
      y: e.y
    } : {
      ...r,
      x: e.x
    };
}
x(kn, "firstMet");
function In(t) {
  const r = new Map(t.nodes.map((n) => [n.id, n]));
  for (const n of t.edges) {
    const a = n.points;
    if (!On(a)) continue;
    const e = r.get(n.start ?? ""), u = r.get(n.end ?? ""), f = [...a];
    He(e) && (f[0] = Ee(e, f[0])), He(u) && (f[f.length - 1] = Ee(u, f[f.length - 1])), n.points = f;
  }
}
x(In, "clipRouteEnds");
function Sn(t) {
  const r = yr(vn(t));
  return En(t, r), In(t), r;
}
x(Sn, "runLayeredLayoutCore");
var Fr = Ln({
  measureLayout: /* @__PURE__ */ x((t, r) => Gn(t, r, { unwrapGroupLabels: !0 }), "measureLayout"),
  runLayoutCore: Sn,
  paintOptions: { getNodes: /* @__PURE__ */ x((t) => Fn(t.nodes), "getNodes") },
  afterPaint: Ce
});
function Fn(t) {
  const r = new Map(t.filter((a) => a.isGroup).map((a) => [a.id, a.parentId])), n = /* @__PURE__ */ x((a) => {
    const e = /* @__PURE__ */ new Set([a]);
    let u = 0;
    for (let f = r.get(a); f !== void 0 && r.has(f) && !e.has(f); )
      e.add(f), u++, f = r.get(f);
    return u;
  }, "depth");
  return [...t.map((a, e) => ({
    n: a,
    i: e,
    d: a.isGroup ? n(a.id) : 0
  })).filter(({ n: a }) => a.isGroup).sort((a, e) => a.d - e.d || a.i - e.i).map(({ n: a }) => a), ...t.filter((a) => !a.isGroup)];
}
x(Fn, "paintOrder");
function Zt(t) {
  if (Array.isArray(t)) return t.map(Zt);
  if (t !== null && typeof t == "object") {
    const r = Object.getPrototypeOf(t);
    if (r === Object.prototype || r === null) {
      const n = {};
      for (const [a, e] of Object.entries(t))
        a !== "__proto__" && (n[a] = Zt(e));
      return n;
    }
  }
  return t;
}
x(Zt, "copyPlain");
function Nn(t) {
  const r = /* @__PURE__ */ new Map();
  for (const n of [...t.nodes, ...t.edges]) r.set(n, Zt({ ...n }));
  return {
    nodes: [...t.nodes],
    edges: [...t.edges],
    copies: r
  };
}
x(Nn, "snapshot");
function Tn(t, { nodes: r, edges: n, copies: a }) {
  for (const [e, u] of a) {
    const f = e;
    for (const w of Object.keys(f)) w in u || delete f[w];
    Object.assign(f, Zt(u));
  }
  t.nodes = r, t.edges = n;
}
x(Tn, "restore");
async function Nr(t, r, n, a) {
  const e = Nn(t);
  try {
    await Fr(t, r, n, a);
  } catch (u) {
    if (je()) throw u;
    const f = u instanceof Error ? u.message : String(u);
    Wn.warn(`Layered layout failed (${f}); falling back to dagre.`), Tn(t, e), Bn(), r.select("g").selectAll("*").remove(), r.attr("data-layout-fallback", "dagre"), t.layoutAlgorithm = "dagre", await (await import("./dagre-KIHZ2IZ3-2fBNCJg0-qe9HPOiO.js")).render(t, r, n, a);
  }
}
x(Nr, "render");
export {
  Nr as render,
  Hn as setLayeredThrowsOnFailure
};
