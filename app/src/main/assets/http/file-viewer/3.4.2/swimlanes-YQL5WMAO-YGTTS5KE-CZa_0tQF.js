import { j as hi, V as gi } from "./chunk-3GCGMST5-CMieh930-Cv90c7Q4.js";
import { w as pi } from "./chunk-EBZ3SEQC-Cmr_tn2G-CtEMz3uZ.js";
import { n as a, R as De } from "./engine-Cqwba5Lg.js";
function Qo(t, { measure: e }) {
  const n = hi(t.config?.swimlane?.lineHops);
  if (n === !1) return;
  const o = t.edges.filter((r) => Array.isArray(r.points) && r.points.length >= 2).map((r) => ({
    id: r.id,
    points: r.points,
    curve: r.curve,
    cornerRadius: r.cornerRadius,
    arrowTypeStart: r.arrowTypeStart,
    arrowTypeEnd: r.arrowTypeEnd
  }));
  gi(e.groups.edgePaths, o, {
    enabled: !0,
    jumpRadius: 6,
    jumpStyle: n
  });
}
a(Qo, "applySwimlaneLineJumps");
function qo(t) {
  const e = t?.metadata?.laneRole;
  return e === "pool" || e === "lane" ? e : void 0;
}
a(qo, "readLaneRole");
function nn(t) {
  const e = t?.metadata?.laneIndex;
  return typeof e == "number" && Number.isFinite(e) ? e : void 0;
}
a(nn, "readLaneIndex");
function xe(t) {
  const e = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map();
  for (const d of t)
    e.set(d.id, d), d.isGroup && d.parentId && n.set(d.parentId, (n.get(d.parentId) ?? 0) + 1);
  const o = /* @__PURE__ */ new Set();
  for (const d of t) d.isGroup && qo(d) === "pool" && (n.get(d.id) ?? 0) > 0 && o.add(d.id);
  const r = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map();
  for (const d of t)
    if (!(!d.isGroup || o.has(d.id)))
      if (d.parentId && o.has(d.parentId)) {
        r.add(d.id);
        const u = s.get(d.parentId) ?? [];
        u.push(d.id), s.set(d.parentId, u);
      } else d.parentId || r.add(d.id);
  const i = /* @__PURE__ */ a((d, u) => {
    const l = /* @__PURE__ */ new Set([d]);
    let y = e.get(d)?.parentId;
    for (; y && !l.has(y); ) {
      if (u.has(y)) return y;
      l.add(y), y = e.get(y)?.parentId;
    }
    return null;
  }, "walk"), f = /* @__PURE__ */ new Map();
  return {
    isPool: /* @__PURE__ */ a((d) => o.has(d), "isPool"),
    isLane: /* @__PURE__ */ a((d) => r.has(d), "isLane"),
    laneIdOf: /* @__PURE__ */ a((d) => {
      const u = f.get(d);
      if (u !== void 0) return u;
      const l = i(d, r);
      return f.set(d, l), l;
    }, "laneIdOf"),
    poolIdOf: /* @__PURE__ */ a((d) => o.has(d) ? d : i(d, o), "poolIdOf"),
    lanesByPool: s,
    hasPools: o.size > 0
  };
}
a(xe, "buildLaneModel");
var mi = /* @__PURE__ */ new Set([
  "top",
  "right",
  "bottom",
  "left"
]), kn = 8, xi = 1e4;
function He(t) {
  const e = t?.metadata?.anchorTo;
  if (!e || typeof e != "object") return;
  const { hostId: n, side: o, slot: r, gap: s } = e;
  if (!(typeof n != "string" || n.length === 0 || n === t?.id))
    return {
      hostId: n,
      ...typeof o == "string" && mi.has(o) ? { side: o } : {},
      ...typeof r == "number" && Number.isFinite(r) ? { slot: r } : {},
      ...typeof s == "number" && Number.isFinite(s) && s > 0 ? { gap: Math.min(s, xi) } : {}
    };
}
a(He, "readAnchor");
function yn(t, e) {
  const n = /* @__PURE__ */ new Set([t]);
  let o = He(e.get(t))?.hostId;
  for (; o && !n.has(o); ) {
    const r = e.get(o);
    if (!r) return;
    const s = He(r)?.hostId;
    if (!s) return o;
    n.add(o), o = s;
  }
}
a(yn, "resolveAnchorHostId");
function ze(t) {
  const e = new Map(t.map((o) => [o.id, o])), n = /* @__PURE__ */ new Set();
  for (const o of t) He(o) && yn(o.id, e) && n.add(o.id);
  return n;
}
a(ze, "collectAnchoredIds");
function tr(t, e) {
  return t === "canonical" ? "right" : e === "LR" || e === "RL" ? "bottom" : "right";
}
a(tr, "defaultAnchorSide");
function er(t, e) {
  const n = t.anchor.slot, o = e.anchor.slot;
  return n !== void 0 && o !== void 0 && n !== o ? n - o : n !== void 0 && o === void 0 ? -1 : n === void 0 && o !== void 0 ? 1 : t.index - e.index;
}
a(er, "compareBucketEntries");
function nr(t) {
  const e = t.reduce((r, s) => r + s, 0) + kn * Math.max(0, t.length - 1), n = [];
  let o = -e / 2;
  for (const r of t)
    n.push(o + r / 2), o += r + kn;
  return {
    offsets: n,
    total: e
  };
}
a(nr, "packAlongBorder");
var yi = /* @__PURE__ */ a((t) => [t.width, t.height].every((e) => e === void 0 || Number.isFinite(e)), "hasUsableSize");
function or(t, e) {
  const n = new Map(t.map((r) => [r.id, r])), o = /* @__PURE__ */ new Map();
  t.forEach((r, s) => {
    const i = He(r);
    if (!i || !yi(r)) return;
    const f = yn(r.id, n);
    if (!f) return;
    const d = e(i), u = `${d}:${f}`, l = o.get(u) ?? [];
    l.push({
      node: r,
      anchor: i,
      index: s,
      side: d,
      hostId: f
    }), o.set(u, l);
  });
  for (const r of o.values()) r.sort(er);
  return o;
}
a(or, "bucketByHostAndSide");
function rr(t, e, n, o) {
  return t + (!e && n > 0 ? -(o + kn) : 0);
}
a(rr, "centreAlongBorder");
function sr(t, e) {
  const n = e === "top" || e === "bottom", o = /* @__PURE__ */ a((u) => n ? u.width ?? 0 : u.height ?? 0, "alongBorder"), r = /* @__PURE__ */ a((u) => n ? u.height ?? 0 : u.width ?? 0, "reach"), { offsets: s } = nr(t.map((u) => o(u.node)));
  let i = 0, f = 0, d = 0;
  return t.forEach((u, l) => {
    const y = u.anchor.gap ?? 0, m = o(u.node) / 2, b = rr(s[l], n, y, m);
    i = Math.max(i, m - b), f = Math.max(f, b + m), d = Math.max(d, y > 0 ? y + r(u.node) : 0);
  }), {
    before: i,
    after: f,
    beyond: d
  };
}
a(sr, "footprintOf");
function ir(t, e) {
  const n = tr("final", e ?? "TB"), o = /* @__PURE__ */ new Map();
  for (const r of or(t, (s) => s.side ?? n).values()) {
    if (!r.some((f) => f.anchor.gap)) continue;
    const { hostId: s, side: i } = r[0];
    o.set(s, {
      ...o.get(s),
      [i]: sr(r, i)
    });
  }
  return o;
}
a(ir, "anchorFootprints");
var Tn = "__swimlane_default__", bi = 21, Wo = 20;
function $n(t) {
  return Math.max(t.padding ?? Wo, Wo);
}
a($n, "topLaneHorizontalPadding");
function ar(t) {
  const { x: e, y: n, width: o, height: r } = t, s = t.swimlaneContentTop;
  if (typeof e != "number" || typeof n != "number" || typeof o != "number" || typeof r != "number" || typeof s != "number" || !Number.isFinite(e) || !Number.isFinite(n) || !Number.isFinite(o) || !Number.isFinite(r) || !Number.isFinite(s) || o <= 0 || r <= 0) {
    delete t.groupTitleRect;
    return;
  }
  const i = n - r / 2, f = Math.min(s, n + r / 2), d = i + Math.min(bi, Math.max(0, f - i));
  if (d <= i) {
    delete t.groupTitleRect;
    return;
  }
  t.groupTitleRect = {
    left: e - o / 2,
    right: e + o / 2,
    top: i,
    bottom: d
  };
}
a(ar, "assignTopLaneTitleRect");
function cr(t) {
  const e = t.other?.droppedSubGraphMembers;
  return Array.isArray(e) ? e : [];
}
a(cr, "sharedMembers");
var Mi = /* @__PURE__ */ a((t, e, n) => !e.some((o) => o.parentId === n) && !(t.edges ?? []).some((o) => o.start === n || o.end === n), "isEmptyLane");
function fr(t, e) {
  return t.isLane(e) ? e : t.laneIdOf(e) ?? void 0;
}
a(fr, "laneIdOrSelf");
function dr(t, e, n) {
  for (const o of n) {
    const r = e.findIndex((s) => s.id === o);
    r >= 0 && Mi(t, e, o) && e.splice(r, 1);
  }
}
a(dr, "removeEmptyLanes");
function lr(t, e) {
  const n = xe(e), o = new Set(e.filter((s) => n.isLane(s.id)).map((s) => s.id)), r = /* @__PURE__ */ new Set();
  for (const { node: s, keptBy: i, droppedFrom: f } of cr(t)) {
    const d = fr(n, i);
    d && d !== f && o.has(f) && (De.warn(`Swimlane node "${s}" is listed in lanes "${d}" and "${f}"; it is drawn in "${d}" only.`), r.add(f));
  }
  dr(t, e, r);
}
a(lr, "dropLanesEmptiedBySharedNodes");
function ur(t, e) {
  for (const n of t) n.isGroup && !e.isLane(n.id) && !e.isPool(n.id) && De.warn(`Swimlane subgraph "${n.id}" is nested in "${n.parentId}"; only top-level subgraphs are lanes, so it is drawn as a plain box.`);
}
a(ur, "warnAboutNestedGroups");
function hr(t) {
  const e = t.direction, n = t.nodes ?? (t.nodes = []);
  lr(t, n);
  const o = xe(n);
  ur(n, o);
  for (const i of n) {
    const f = o.isLane(i.id);
    !f && !o.isPool(i.id) || (i.shape = f ? "swimlane" : "pool", e && (i.direction = e));
  }
  const r = n.filter((i) => !i.isGroup && !i.parentId);
  if (r.length === 0) return;
  let s = n.find((i) => i.id === Tn);
  s ? s.isGroup && (s.shape = "swimlane", e && (s.direction = e)) : (s = {
    id: Tn,
    label: "",
    isGroup: !0,
    shape: "swimlane",
    padding: 20,
    look: t.config?.look,
    colorIndex: n.reduce((i, f) => Math.max(i, f.colorIndex ?? -1), -1) + 1,
    ...e ? { direction: e } : {}
  }, n.push(s));
  for (const i of r) i.parentId = Tn;
}
a(hr, "prepareLayoutForSwimlanes");
function gr(t) {
  const e = (t.nodes ?? []).filter((u) => !u.isEdgeLabel), n = new Map(e.map((u) => [u.id, u])), o = ze(e), r = /* @__PURE__ */ a((u) => o.has(u) ? yn(u, n) ?? u : u, "hostOf"), s = /* @__PURE__ */ new Map();
  for (const u of e) o.has(u.id) || s.set(u.id, u);
  const i = [];
  for (const u of t.edges ?? []) {
    const l = typeof u.start == "string" ? u.start : void 0, y = typeof u.end == "string" ? u.end : void 0;
    if (!l || !y || u.isLayoutOnly) continue;
    const m = r(l), b = r(y);
    m !== b && i.push({
      id: u.id,
      src: m,
      dst: b,
      ref: u
    });
  }
  const f = e.filter((u) => u.isGroup && !o.has(u.id)), d = e.filter((u) => !u.isGroup && !o.has(u.id));
  return {
    nodes: [...[...f].reverse(), ...d].map((u) => u.id),
    edges: i,
    layout: t,
    nodeById: s
  };
}
a(gr, "toGraphView");
function pr(t) {
  const e = new Map(t.map((o) => [o.id, o])), n = /* @__PURE__ */ a((o) => {
    let r = 0, s = o.parentId;
    const i = /* @__PURE__ */ new Set([o.id]);
    for (; s != null && !i.has(s); )
      i.add(s), r++, s = e.get(s)?.parentId;
    return r;
  }, "depthOf");
  return t.filter((o) => o?.isGroup).map((o) => ({
    node: o,
    depth: n(o)
  })).sort((o, r) => r.depth - o.depth).map((o) => o.node);
}
a(pr, "groupsDeepestFirst");
function mr(t, e, n, o) {
  const { layout: r } = t, s = t.nodeById, i = o?.layerGap ?? 100, f = o?.nodeGap ?? 40;
  let d = 0;
  for (const M of e.layers) {
    let c = 0;
    for (const h of M) {
      const g = s.get(h);
      if (!g) {
        c++;
        continue;
      }
      g.layer = d, g.order = c;
      const x = n.x[h] ?? c * f, I = n.y[h] ?? d * i;
      g.x = x, g.y = I, c++;
    }
    d++;
  }
  const u = r.nodes ?? [], l = ze(u);
  for (const M of u) M.isEdgeLabel && n.x[M.id] != null && n.y[M.id] != null && (M.x = n.x[M.id], M.y = n.y[M.id]);
  const y = /* @__PURE__ */ new Map(), m = xe(u), b = [];
  for (const M of pr(u)) {
    m.isLane(M.id) && b.push(M);
    const c = u.filter((C) => C.parentId === M.id && !l.has(C.id));
    let h = 1 / 0, g = -1 / 0, x = 1 / 0, I = -1 / 0;
    for (const C of c) {
      const S = C.x ?? n.x[C.id], E = C.y ?? n.y[C.id], v = C.width ?? 0, O = C.height ?? 0;
      S != null && E != null && (C.isEdgeLabel || (h = Math.min(h, S - v / 2), g = Math.max(g, S + v / 2)), x = Math.min(x, E - O / 2), I = Math.max(I, E + O / 2));
    }
    if (h === 1 / 0 || x === 1 / 0)
      M.x = M.x ?? 0, M.y = M.y ?? 0, M.width = M.width ?? 0, M.height = M.height ?? 0;
    else {
      const C = M.padding ?? 20, S = M.parentId ? C : 2 * $n(M), E = C, v = Math.max(0, g - h) + S, O = Math.max(0, I - x) + E, k = (h + g) / 2, X = (x + I) / 2;
      M.x = k, M.y = X, M.width = v, M.height = O, y.set(M.id, {
        minX: h,
        maxX: g,
        minY: x,
        maxY: I
      });
    }
  }
  if (b.length > 0 && y.size > 0) {
    let M = 1 / 0, c = -1 / 0, h = 0;
    for (const g of b) {
      const x = g.padding ?? 20;
      x > h && (h = x);
      const I = y.get(g.id);
      I && (M = Math.min(M, I.minY), c = Math.max(c, I.maxY));
    }
    if (M !== 1 / 0 && c !== -1 / 0) {
      const g = Math.max(0, c - M) + 2 * Math.max(h, 36), x = (M + c) / 2;
      for (const O of b)
        O.y = x, O.height = g, O.swimlaneContentTop = M;
      const I = [...b].sort((O, k) => (O.x ?? 0) - (k.x ?? 0)), C = [], S = [], E = [];
      for (const O of I) {
        const k = y.get(O.id);
        if (!k) continue;
        const X = Math.max(0, k.maxX - k.minX) + 2 * $n(O), K = (k.minX + k.maxX) / 2;
        C.push(O.id), S.push(K), E.push(X);
      }
      const v = C.length;
      if (v > 0) {
        const O = /* @__PURE__ */ new Map();
        if (v === 1) O.set(C[0], E[0]);
        else {
          const k = [];
          for (let q = 0; q < v - 1; q++) k.push(S[q + 1] - S[q]);
          const X = new Array(v);
          X[0] = 0;
          for (let q = 0; q < v - 1; q++) X[q + 1] = 2 * k[q] - X[q];
          let K = 0, tt = Number.POSITIVE_INFINITY;
          for (let q = 0; q < v; q++) {
            const ot = E[q];
            q % 2 === 0 ? K = Math.max(K, ot - X[q]) : tt = Math.min(tt, X[q] - ot);
          }
          let ct = K;
          K <= tt ? ct = (K + tt) / 2 : ct = K;
          for (let q = 0; q < v; q++) {
            const ot = X[q] + (q % 2 === 0 ? ct : -ct), lt = Math.max(E[q], ot);
            O.set(C[q], lt);
          }
        }
        for (const k of b) {
          const X = O.get(k.id);
          X != null && (k.width = X), ar(k);
        }
      }
    }
  }
}
a(mr, "writeBackToLayoutData");
var Ii = "[EdgeLabelNodes]";
function xr(t) {
  const e = [], n = [], o = /* @__PURE__ */ new Map();
  for (const i of t.nodes) o.set(i.id, i);
  for (const i of t.edges) {
    if (!i.label || i.label.length === 0 || i.isLayoutOnly || i.labelNodeId) continue;
    const f = i.start ? o.get(i.start) : void 0, d = i.end ? o.get(i.end) : void 0;
    if (!f || !d) {
      De.warn(Ii, `Edge ${i.id} has missing source or target node`);
      continue;
    }
    const u = `edge-label-${i.start}-${i.end}-${i.id}`, l = f.parentId !== d.parentId ? d.parentId : f.parentId, y = {
      id: u,
      label: i.label,
      edgeStart: i.start ?? "",
      edgeEnd: i.end ?? "",
      shape: "labelRect",
      width: 0,
      height: 0,
      isEdgeLabel: !0,
      isDummy: !0,
      parentId: l,
      isGroup: !1,
      labelStyle: Array.isArray(i.labelStyle) ? i.labelStyle[0] : i.labelStyle ?? "",
      ...f.dir ? { dir: f.dir } : {}
    };
    e.push(y), i.labelNodeId = u, i.label = void 0, i.text = void 0;
    const m = {
      id: `${i.id}-to-label`,
      start: i.start,
      end: u,
      type: "normal",
      isLayoutOnly: !0
    }, b = {
      id: `${i.id}-from-label`,
      start: u,
      end: i.end,
      type: "normal",
      isLayoutOnly: !0
    };
    n.push(m, b);
  }
  const r = [...t.nodes, ...e], s = [...t.edges, ...n];
  return {
    ...t,
    nodes: r,
    edges: s
  };
}
a(xr, "createEdgeLabelNodes");
var Zt = 1e-3;
function yo(t) {
  const e = t.x ?? 0, n = t.y ?? 0, o = t.width ?? 0, r = t.height ?? 0;
  return o > 0 && r > 0 ? {
    cx: e,
    cy: n,
    rect: Ye(e, n, o, r)
  } : void 0;
}
a(yo, "measuredNodeRect");
function bo(t) {
  if (t.isGroup) return;
  const e = yo(t);
  if (e)
    return {
      id: String(t.id ?? ""),
      cx: e.cx,
      cy: e.cy,
      rect: e.rect
    };
}
a(bo, "nodeBoundsInfoFor");
function ge(t, e, n = Zt) {
  return Math.abs(t.x - e.x) < n && Math.abs(t.y - e.y) < n;
}
a(ge, "samePoint");
function St(t, e, n = Zt) {
  return Math.abs(t.x - e.x) < n;
}
a(St, "sameX");
function wt(t, e, n = Zt) {
  return Math.abs(t.y - e.y) < n;
}
a(wt, "sameY");
function _t(t, e, n = Zt) {
  return wt(t, e, n) && Math.abs(t.x - e.x) > n;
}
a(_t, "isHorizontalSegment");
function zt(t, e, n = Zt) {
  return St(t, e, n) && Math.abs(t.y - e.y) > n;
}
a(zt, "isVerticalSegment");
function se(t, e, n, o) {
  return Math.max(0, Math.min(Math.max(t, e), Math.max(n, o)) - Math.max(Math.min(t, e), Math.min(n, o)));
}
a(se, "overlapLength");
function be(t, e, n = Zt) {
  return t.horizontal && e.horizontal && wt(t.a, e.a, n) ? se(t.a.x, t.b.x, e.a.x, e.b.x) : t.vertical && e.vertical && St(t.a, e.a, n) ? se(t.a.y, t.b.y, e.a.y, e.b.y) : 0;
}
a(be, "sameAxisSegmentOverlapLength");
function le(t, e = Zt) {
  const n = [];
  for (let o = 0; o < t.length - 1; o++) {
    const r = t[o], s = t[o + 1], i = _t(r, s, e), f = zt(r, s, e);
    (i || f) && n.push({
      index: o,
      a: r,
      b: s,
      horizontal: i,
      vertical: f
    });
  }
  return n;
}
a(le, "orthogonalSegmentsForPoints");
function de(t, e = Zt) {
  const n = le(t, e);
  let o = 0;
  for (let r = 1; r < n.length; r++) n[r - 1].horizontal !== n[r].horizontal && o++;
  return o;
}
a(de, "countOrthogonalBends");
function yr(t) {
  const e = le(It(t));
  return e.slice(1).flatMap((n, o) => e[o].horizontal === n.horizontal ? [] : [n.a]);
}
a(yr, "bendPoints");
function br(t, e) {
  const n = Math.max(Math.min(e.a.x, e.b.x) - t.x, 0, t.x - Math.max(e.a.x, e.b.x)), o = Math.max(Math.min(e.a.y, e.b.y) - t.y, 0, t.y - Math.max(e.a.y, e.b.y));
  return Math.hypot(n, o);
}
a(br, "distanceToSegment");
function sn(t, e, n) {
  const o = /* @__PURE__ */ a((r, s) => {
    const i = le(It(s));
    return yr(r).some((f) => i.some((d) => br(f, d) < n));
  }, "touches");
  return o(t, e) || o(e, t);
}
a(sn, "routesTouchAtBend");
function It(t, e = Zt) {
  const n = [];
  for (const o of t) {
    const r = n.length > 0 ? n[n.length - 1] : void 0;
    (!r || !ge(r, o, e)) && n.push({
      x: o.x,
      y: o.y
    });
  }
  return n;
}
a(It, "dedupeConsecutivePoints");
function Mo(t, e = Zt) {
  if (!t || t.length !== 4) return;
  const [n, o, r, s] = t;
  return _t(n, o, e) && zt(o, r, e) && _t(r, s, e) ? {
    kind: "HVH",
    p0: n,
    p1: o,
    p2: r,
    p3: s
  } : zt(n, o, e) && _t(o, r, e) && zt(r, s, e) ? {
    kind: "VHV",
    p0: n,
    p1: o,
    p2: r,
    p3: s
  } : void 0;
}
a(Mo, "classifyThreeSegmentRoute");
function bn(t, e, n, o = 0) {
  const r = Math.min(t.x, e.x), s = Math.max(t.x, e.x), i = Math.min(t.y, e.y), f = Math.max(t.y, e.y);
  return s > n.left - o && r < n.right + o && f > n.top - o && i < n.bottom + o;
}
a(bn, "segmentBoundsOverlapRect");
function Io(t, e, n = 0) {
  return t.x > e.left + n && t.x < e.right - n && t.y > e.top + n && t.y < e.bottom - n;
}
a(Io, "pointInsideRect");
function Mr(t, e) {
  return t.left <= e.left && t.right >= e.right && t.top <= e.top && t.bottom >= e.bottom;
}
a(Mr, "rectContainsRect");
function an(t, e) {
  return t.left < e.right && t.right > e.left && t.top < e.bottom && t.bottom > e.top;
}
a(an, "rectsOverlap");
function Xn(t, e) {
  return {
    left: t.left - e,
    right: t.right + e,
    top: t.top - e,
    bottom: t.bottom + e
  };
}
a(Xn, "inflateRect");
function Ye(t, e, n, o) {
  return {
    left: t - n / 2,
    right: t + n / 2,
    top: e - o / 2,
    bottom: e + o / 2
  };
}
a(Ye, "rectFromCenterSize");
function ne(t) {
  return yo(t)?.rect;
}
a(ne, "rectOfNodeBounds");
function Ae(t, e) {
  switch (e) {
    case "top":
      return {
        x: t.cx,
        y: t.rect.top
      };
    case "bottom":
      return {
        x: t.cx,
        y: t.rect.bottom
      };
    case "left":
      return {
        x: t.rect.left,
        y: t.cy
      };
    case "right":
      return {
        x: t.rect.right,
        y: t.cy
      };
  }
}
a(Ae, "portForRectSide");
function So(t, e, n, o, r, s = Zt) {
  const i = e === "left" || e === "right", f = o === "left" || o === "right";
  if (i && f) {
    if (e === "right" && o === "left" && t.x < n.x || e === "left" && o === "right" && t.x > n.x) {
      if (wt(t, n, s)) return [t, n];
      const l = (t.x + n.x) / 2;
      return [
        t,
        {
          x: l,
          y: t.y
        },
        {
          x: l,
          y: n.y
        },
        n
      ];
    }
    if (e === o) {
      if (wt(t, n, s)) return;
      const l = e === "left" ? Math.min(t.x, n.x) - r : Math.max(t.x, n.x) + r;
      return [
        t,
        {
          x: l,
          y: t.y
        },
        {
          x: l,
          y: n.y
        },
        n
      ];
    }
    return;
  }
  if (!i && !f) {
    if (e === o) {
      if (St(t, n, s)) return;
      const y = e === "top" ? Math.min(t.y, n.y) - r : Math.max(t.y, n.y) + r;
      return [
        t,
        {
          x: t.x,
          y
        },
        {
          x: n.x,
          y
        },
        n
      ];
    }
    if (!(e === "bottom" && o === "top" && t.y < n.y || e === "top" && o === "bottom" && t.y > n.y)) return;
    if (St(t, n, s)) return [t, n];
    const l = (t.y + n.y) / 2;
    return [
      t,
      {
        x: t.x,
        y: l
      },
      {
        x: n.x,
        y: l
      },
      n
    ];
  }
  if (i && !f) {
    const l = e === "right" && n.x > t.x || e === "left" && n.x < t.x, y = o === "top" && t.y < n.y || o === "bottom" && t.y > n.y;
    return l && y ? [
      t,
      {
        x: n.x,
        y: t.y
      },
      n
    ] : void 0;
  }
  const d = e === "bottom" && n.y > t.y || e === "top" && n.y < t.y, u = o === "left" && t.x < n.x || o === "right" && t.x > n.x;
  return d && u ? [
    t,
    {
      x: t.x,
      y: n.y
    },
    n
  ] : void 0;
}
a(So, "buildOrthogonalPortPath");
function vo(t, e, n, o) {
  return e === "left" || e === "right" ? [
    t,
    {
      x: o,
      y: t.y
    },
    {
      x: o,
      y: n.y
    },
    n
  ] : [
    t,
    {
      x: t.x,
      y: o
    },
    {
      x: n.x,
      y: o
    },
    n
  ];
}
a(vo, "buildSameSideTrackPath");
function Mn(t) {
  const e = /* @__PURE__ */ new Map(), n = [];
  for (const o of t) {
    if (o.isEdgeLabel) continue;
    const r = bo(o);
    r && (e.set(r.id, r), n.push({
      id: r.id,
      rect: r.rect
    }));
  }
  return {
    nodeInfoById: e,
    realNodeRects: n
  };
}
a(Mn, "collectRealNodeBounds");
function Me(t) {
  const e = [], n = [];
  for (const o of t) {
    const r = bo(o);
    if (!r) continue;
    const s = {
      id: r.id,
      rect: r.rect
    };
    o.isEdgeLabel ? n.push(s) : e.push(s);
  }
  return {
    realNodeRects: e,
    labelNodeRects: n
  };
}
a(Me, "collectNodeRectEntries");
function Ir(t, { includeEdgeLabels: e = !0 } = {}) {
  const n = [];
  for (const o of t) {
    if (o.isGroup || !e && o.isEdgeLabel) continue;
    const r = o.x ?? 0, s = o.y ?? 0, i = o.width ?? 0, f = o.height ?? 0;
    n.push({
      nodeId: o.id,
      ...Ye(r, s, i, f)
    });
  }
  return n;
}
a(Ir, "collectLayoutNodeRects");
function wo(t, e, n = Zt) {
  const o = t.start, r = t.end;
  if (!o || !r) return;
  const s = e.get(o), i = e.get(r);
  if (!(!s || !i))
    return {
      srcId: o,
      dstId: r,
      srcInfo: s,
      dstInfo: i,
      collinearX: Math.abs(s.cx - i.cx) < n,
      collinearY: Math.abs(s.cy - i.cy) < n
    };
}
a(wo, "getNodePairGeometry");
function $t(t, e, n, o = [], r = 0) {
  for (const s of n)
    if (!o.includes(s.id) && bn(t, e, s.rect, -r))
      return !0;
  return !1;
}
a($t, "segmentHitsAnyRect");
function Co(t, e, n, o, r = Zt, s = 1e-6) {
  const i = wt(t, e, r), f = St(t, e, r), d = wt(n, o, r), u = St(n, o, r);
  if (i && d || f && u || !(i || f) || !(d || u)) return !1;
  const l = i ? {
    a: t,
    b: e
  } : {
    a: n,
    b: o
  }, y = f ? {
    a: t,
    b: e
  } : {
    a: n,
    b: o
  }, m = l.a.y, b = Math.min(l.a.x, l.b.x), M = Math.max(l.a.x, l.b.x), c = y.a.x, h = Math.min(y.a.y, y.b.y), g = Math.max(y.a.y, y.b.y);
  if (c < b || c > M || m < h || m > g) return !1;
  const x = Math.abs(c - l.a.x) < s && Math.abs(m - l.a.y) < s || Math.abs(c - l.b.x) < s && Math.abs(m - l.b.y) < s, I = Math.abs(c - y.a.x) < s && Math.abs(m - y.a.y) < s || Math.abs(c - y.b.x) < s && Math.abs(m - y.b.y) < s;
  return !(x && I);
}
a(Co, "orthogonalSegmentsCross");
function Eo(t, e, n, o, r = Zt) {
  const s = wt(t, e, r), i = St(t, e, r), f = wt(n, o, r), d = St(n, o, r);
  return i && d && St(t, n, r) ? se(t.y, e.y, n.y, o.y) > r : s && f && wt(t, n, r) ? se(t.x, e.x, n.x, o.x) > r : !1;
}
a(Eo, "sameAxisSegmentsOverlap");
function cn(t, e, n, o, { epsilon: r = Zt, skipDegenerateOther: s = !1 } = {}) {
  for (const i of n) {
    if (i === o || i.isLayoutOnly) continue;
    const f = i.points;
    if (!(!f || f.length < 2))
      for (let d = 0; d < f.length - 1; d++) {
        const u = f[d], l = f[d + 1];
        if (!(s && ge(u, l, r)) && (Co(t, e, u, l, r) || Eo(t, e, u, l, r)))
          return !0;
      }
  }
  return !1;
}
a(cn, "segmentConflictsWithAnyEdge");
function Ie(t, e, n, o, r = Zt) {
  const s = wt(t, e, r), i = St(t, e, r), f = wt(n, o, r), d = St(n, o, r);
  if (!(s && d || i && f)) return !1;
  const u = s ? {
    a: t,
    b: e
  } : {
    a: n,
    b: o
  }, l = s ? {
    a: n,
    b: o
  } : {
    a: t,
    b: e
  }, y = u.a.y, m = Math.min(u.a.x, u.b.x), b = Math.max(u.a.x, u.b.x), M = l.a.x, c = Math.min(l.a.y, l.b.y), h = Math.max(l.a.y, l.b.y);
  return M > m + r && M < b - r && y > c + r && y < h - r;
}
a(Ie, "orthogonalSegmentsStrictlyCross");
function Nn(t, e, n) {
  const o = Math.min(e, n), r = Math.max(e, n);
  return t > o + Zt && t < r - Zt;
}
a(Nn, "strictlyBetween");
function Sr(t, e, n) {
  return St(t, e) && St(e, n) ? Nn(e.y, t.y, n.y) : wt(t, e) && wt(e, n) ? Nn(e.x, t.x, n.x) : !1;
}
a(Sr, "isCollinearIntermediate");
function vr(t) {
  let e = !1;
  const n = [];
  for (let o = 0; o < t.length; o++) {
    const r = n[n.length - 1], s = t[o], i = o + 1 < t.length ? t[o + 1] : void 0;
    if (r && i) {
      if (ge(r, i)) {
        o++, e = !0;
        continue;
      }
      if (Sr(r, s, i)) {
        e = !0;
        continue;
      }
    }
    n.push(s);
  }
  return {
    points: n,
    changed: e
  };
}
a(vr, "simplifyPolylineOnce");
function fn(t) {
  const e = [t[0]];
  for (let o = 1; o < t.length; o++) {
    const r = e[e.length - 1], s = t[o];
    if (!St(r, s) && !wt(r, s)) {
      const i = e.length >= 2 ? e[e.length - 2] : void 0, f = i && St(i, r) ? {
        x: r.x,
        y: s.y
      } : {
        x: s.x,
        y: r.y
      };
      e.push(f);
    }
    e.push(s);
  }
  const n = [];
  for (const o of e) {
    const r = n[n.length - 1];
    (!r || !ge(r, o)) && n.push(o);
  }
  return n;
}
a(fn, "orthogonalizePolyline");
function me(t) {
  if (t.length < 3) return t;
  let e = [...t];
  for (let n = 0; n < 32; n++) {
    const o = vr(e);
    if (e = o.points, !o.changed) break;
  }
  return e;
}
a(me, "simplifyPolyline");
var dt = 1e-3, Si = 0.5, Yn = 4;
function Oo(t, e, n) {
  const o = t;
  if (o.isLayoutOnly || !o.points || o.points.length < n) return;
  const r = o.start ? e.get(o.start) : void 0, s = o.end ? e.get(o.end) : void 0;
  return {
    edge: o,
    points: o.points,
    srcRect: r ? ne(r) : void 0,
    dstRect: s ? ne(s) : void 0
  };
}
a(Oo, "endpointContextFor");
function wr(t, e, n) {
  if (wt(t, e, dt)) return {
    x: t.x < n.left ? n.left : n.right,
    y: t.y
  };
  if (St(t, e, dt)) {
    const o = t.y < n.top ? n.top : n.bottom;
    return {
      x: t.x,
      y: o
    };
  }
  return {
    x: Math.min(n.right, Math.max(n.left, t.x)),
    y: Math.min(n.bottom, Math.max(n.top, t.y))
  };
}
a(wr, "segmentEnterPoint");
function _n(t, e, n) {
  const o = n ? 1 : -1;
  let r = n ? 0 : t.length - 1;
  for (; r >= 0 && r < t.length && Io(t[r], e, Si); ) r += o;
  if (r < 0 || r >= t.length) return t;
  const s = r - o;
  if (s < 0 || s >= t.length) return t;
  const i = wr(t[r], t[s], e);
  return n ? [i, ...t.slice(r)] : [...t.slice(0, r + 1), i];
}
a(_n, "clipEndpoint");
function Cr(t, e) {
  for (const n of t) {
    const o = Oo(n, e, 2);
    if (!o) continue;
    let r = [...o.points];
    o.srcRect && (r = _n(r, o.srcRect, !0)), o.dstRect && (r = _n(r, o.dstRect, !1)), r = me(fn(r)), r = Lo(r, o.srcRect, o.dstRect), o.edge.points = me(fn(r));
  }
}
a(Cr, "clipEdgeEndpointsToNodeBoundaries");
function zn(t, e, n, o = !1) {
  if (wt(t, e, dt)) {
    if (e.y < n.top - dt || e.y > n.bottom + dt) return e;
    if (o) {
      if (t.x < n.left - dt) return {
        x: n.left,
        y: t.y
      };
      if (t.x > n.right + dt) return {
        x: n.right,
        y: t.y
      };
    }
    return {
      x: Math.abs(e.x - n.left) <= Math.abs(e.x - n.right) ? n.left : n.right,
      y: t.y
    };
  }
  if (St(t, e, dt)) {
    if (e.x < n.left - dt || e.x > n.right + dt) return e;
    if (o) {
      if (t.y < n.top - dt) return {
        x: t.x,
        y: n.top
      };
      if (t.y > n.bottom + dt) return {
        x: t.x,
        y: n.bottom
      };
    }
    const r = Math.abs(e.y - n.top) <= Math.abs(e.y - n.bottom);
    return {
      x: t.x,
      y: r ? n.top : n.bottom
    };
  }
  return e;
}
a(zn, "snapEndpointToBoundary");
function dn(t, e, n) {
  const o = t[e];
  for (let r = e + n; r >= 0 && r < t.length; r += n) {
    const s = t[r];
    if (!ge(s, o, dt)) return s;
  }
  return t[e + n];
}
a(dn, "firstDistinctAdjacent");
function ln(t, e) {
  const n = t + Yn, o = e - Yn;
  return n <= o ? {
    lo: n,
    hi: o
  } : {
    lo: (t + e) / 2,
    hi: (t + e) / 2
  };
}
a(ln, "cornerClearanceRange");
function Gn(t, e, n) {
  const { lo: o, hi: r } = ln(e, n);
  return Math.min(r, Math.max(o, t));
}
a(Gn, "clampToCornerClearance");
function Er(t) {
  const e = Math.max(...t.map((o) => o.lo)), n = Math.min(...t.map((o) => o.hi));
  if (!(e > n))
    return {
      lo: e,
      hi: n
    };
}
a(Er, "intersectRanges");
function Dn(t, e) {
  return e === "left" || e === "right" ? ln(t.top, t.bottom) : ln(t.left, t.right);
}
a(Dn, "clearanceRangeForSide");
function un(t, e, n) {
  const o = t.y >= n.top - dt && t.y <= n.bottom + dt, r = t.x >= n.left - dt && t.x <= n.right + dt;
  if (wt(t, e, dt) && o) {
    if (Math.abs(t.x - n.left) < dt) return "left";
    if (Math.abs(t.x - n.right) < dt) return "right";
  }
  if (St(t, e, dt) && r) {
    if (Math.abs(t.y - n.top) < dt) return "top";
    if (Math.abs(t.y - n.bottom) < dt) return "bottom";
  }
}
a(un, "terminalSideForSegment");
function Ve(t) {
  return t === "left" || t === "right";
}
a(Ve, "isHorizontalSide");
function Or(t, e, n, o, r) {
  const s = [], i = n ? un(t, e, n) : void 0, f = o ? un(e, t, o) : void 0;
  return n && i && Ve(i) === r && s.push(Dn(n, i)), o && f && Ve(f) === r && s.push(Dn(o, f)), s.length > 0 ? Er(s) : void 0;
}
a(Or, "straightClearanceRange");
function Hn(t, e, n, o, r) {
  const s = Or(t, e, n, o, r);
  if (!s) return;
  const i = r ? t.y : t.x, f = Math.min(s.hi, Math.max(s.lo, i));
  if (!(Math.abs(f - i) < dt))
    return r ? [{
      x: t.x,
      y: f
    }, {
      x: e.x,
      y: f
    }] : [{
      x: f,
      y: t.y
    }, {
      x: f,
      y: e.y
    }];
}
a(Hn, "clearStraightEndpointCornerAxis");
function Lo(t, e, n) {
  if (t.length !== 2) return t;
  const [o, r] = t;
  return wt(o, r, dt) ? Hn(o, r, e, n, !0) ?? t : St(o, r, dt) ? Hn(o, r, e, n, !1) ?? t : t;
}
a(Lo, "clearStraightEndpointCornerConnections");
function Lr(t, e, n) {
  return Ve(n) ? {
    x: t.x,
    y: Gn(t.y, e.top, e.bottom)
  } : {
    x: Gn(t.x, e.left, e.right),
    y: t.y
  };
}
a(Lr, "cornerClearedEndpoint");
function Rr(t, e, n, o, r, s) {
  const i = t.map((f) => ({ ...f }));
  for (let f = e; f >= 0 && f < t.length; f += n) {
    const d = t[f];
    if (s && !wt(d, o, dt) || !s && !St(d, o, dt)) break;
    s ? i[f].y = r.y : i[f].x = r.x;
  }
  return i;
}
a(Rr, "moveCollinearEndpointRun");
function Vn(t, e, n) {
  if (t.length < 2) return t;
  const o = n ? 0 : t.length - 1, r = n ? 1 : -1, s = t[o], i = dn(t, o, r);
  if (!i) return t;
  const f = un(s, i, e);
  if (!f) return t;
  const d = Ve(f), u = Lr(s, e, f);
  return ge(s, u, dt) ? t : Rr(t, o, r, s, u, d);
}
a(Vn, "clearEndpointCornerConnection");
function Wn(t, e, n) {
  const o = Math.min(t.x, e.x) >= n.left - dt && Math.max(t.x, e.x) <= n.right + dt, r = Math.min(t.y, e.y) >= n.top - dt && Math.max(t.y, e.y) <= n.bottom + dt;
  if (Math.abs(t.y - n.top) < dt && Math.abs(e.y - n.top) < dt && o) return "top";
  if (Math.abs(t.y - n.bottom) < dt && Math.abs(e.y - n.bottom) < dt && o) return "bottom";
  if (Math.abs(t.x - n.left) < dt && Math.abs(e.x - n.left) < dt && r) return "left";
  if (Math.abs(t.x - n.right) < dt && Math.abs(e.x - n.right) < dt && r) return "right";
}
a(Wn, "borderSideForSegment");
function Un(t, e, n, o) {
  switch (t) {
    case "top":
      return St(e, n, dt) && n.y < o.top - dt;
    case "bottom":
      return St(e, n, dt) && n.y > o.bottom + dt;
    case "left":
      return wt(e, n, dt) && n.x < o.left - dt;
    case "right":
      return wt(e, n, dt) && n.x > o.right + dt;
  }
}
a(Un, "leavesOutward");
function jn(t, e, n) {
  if (t.length < 3) return t;
  if (n) {
    const s = Wn(t[0], t[1], e);
    return s && Un(s, t[1], t[2], e) ? t.slice(1) : t;
  }
  const o = t.length - 1, r = Wn(t[o - 1], t[o], e);
  return r && Un(r, t[o - 1], t[o - 2], e) ? t.slice(0, o) : t;
}
a(jn, "collapseOwnBorderStub");
function Tr(t, e, n) {
  let o = t;
  if (e) {
    const s = dn(o, 0, 1);
    if (s) {
      const i = zn(s, o[0], e);
      i !== o[0] && (o = [i, ...o.slice(1)]);
    }
    o = jn(o, e, !0);
  }
  if (n) {
    const s = o.length - 1, i = dn(o, s, -1);
    if (i) {
      const f = zn(i, o[s], n, !0);
      f !== o[s] && (o = [...o.slice(0, s), f]);
    }
    o = jn(o, n, !1);
  }
  const r = Lo(o, e, n);
  return r !== o || o.length === 2 ? r : (e && (o = Vn(o, e, !0)), n && (o = Vn(o, n, !1)), o);
}
a(Tr, "snapAndCollapseEndpoints");
function hn(t, e) {
  for (const n of t) {
    const o = Oo(n, e, 2);
    if (!o) continue;
    const r = Tr(It(o.points, dt), o.srcRect, o.dstRect);
    if (r.length < 3) {
      o.edge.points = r;
      continue;
    }
    const s = [
      r[0],
      { ...r[0] },
      ...r.slice(1, -1),
      r[r.length - 1],
      { ...r[r.length - 1] }
    ];
    o.edge.points = s;
  }
}
a(hn, "prepareEdgeEndpointsForRenderer");
function Fr(t) {
  return new Map(t.map((e) => [e.id, e]));
}
a(Fr, "buildNodeMap");
function Kn(t, e) {
  const n = /* @__PURE__ */ new Set([t.id]);
  let o = 0, r = t.parentId;
  for (; r && !n.has(r); ) {
    const s = e.get(r);
    if (!s?.isGroup) break;
    n.add(r), o++, r = s.parentId;
  }
  return o;
}
a(Kn, "groupDepth");
function Ro(t) {
  let e = 1 / 0, n = -1 / 0, o = 1 / 0, r = -1 / 0;
  for (const s of t) {
    const i = s.x, f = s.y;
    if (typeof i != "number" || typeof f != "number") continue;
    const d = s.width ?? 0, u = s.height ?? 0;
    e = Math.min(e, i - d / 2), n = Math.max(n, i + d / 2), o = Math.min(o, f - u / 2), r = Math.max(r, f + u / 2);
  }
  return e === 1 / 0 || o === 1 / 0 ? null : {
    minX: e,
    maxX: n,
    minY: o,
    maxY: r
  };
}
a(Ro, "boundsForChildren");
function Br(t, e) {
  const n = t.padding ?? 20;
  t.x = (e.minX + e.maxX) / 2, t.y = (e.minY + e.maxY) / 2, t.width = Math.max(0, e.maxX - e.minX) + n, t.height = Math.max(0, e.maxY - e.minY) + n;
}
a(Br, "applyGroupBounds");
function Pr(t) {
  const e = Fr(t), n = t.filter((o) => o.isGroup && o.parentId).sort((o, r) => Kn(r, e) - Kn(o, e));
  for (const o of n) {
    const r = Ro(t.filter((s) => s.parentId === o.id));
    r && Br(o, r);
  }
}
a(Pr, "recomputeNestedGroupBounds");
function gn(t, e) {
  const n = t.nodes ?? [], o = t.edges ?? [], r = n.filter((d) => !d.isGroup);
  let s = 1 / 0, i = -1 / 0;
  for (const d of r) {
    const u = d[e];
    typeof u == "number" && (s = Math.min(s, u), i = Math.max(i, u));
  }
  if (!Number.isFinite(s) || !Number.isFinite(i)) return !1;
  const f = /* @__PURE__ */ a((d) => s + i - d, "mirror");
  for (const d of n) {
    const u = d[e];
    typeof u == "number" && (d[e] = f(u));
    const l = d.groupTitleRect;
    l && (d.groupTitleRect = e === "x" ? {
      ...l,
      left: f(l.right),
      right: f(l.left)
    } : {
      ...l,
      top: f(l.bottom),
      bottom: f(l.top)
    });
  }
  for (const d of o) for (const u of d.points ?? []) u[e] = f(u[e]);
  return !0;
}
a(gn, "mirrorAxis");
function Ar(t) {
  return (t.nodes ?? []).some((e) => !e.isGroup) ? gn(t, "y") : !0;
}
a(Ar, "applyBtDirectionTransform");
function To(t) {
  const e = ze(t), n = t.filter((f) => !f.isGroup && !f.isEdgeLabel && !e.has(f.id));
  if (n.length === 0) return 1;
  let o = 0, r = 0;
  for (const f of n)
    o += f.width ?? 0, r += f.height ?? 0;
  const s = o / n.length, i = r / n.length;
  return i > 0 ? Math.max(1, s / i) : 1;
}
a(To, "flowAxisStretch");
var vi = 36, wi = [
  "top",
  "right",
  "bottom",
  "left"
];
function kr(t) {
  return t === "left" ? "right" : t === "right" ? "left" : t;
}
a(kr, "mirroredSide");
function $r(t, e, n, o, r) {
  if (n === "top" || n === "bottom") {
    const i = (e.left + e.right) / 2, [f, d] = r ? [o.after, o.before] : [o.before, o.after];
    t.left = Math.min(t.left, i - f), t.right = Math.max(t.right, i + d);
    return;
  }
  const s = (e.top + e.bottom) / 2;
  t.top = Math.min(t.top, s - o.before), t.bottom = Math.max(t.bottom, s + o.after);
}
a($r, "growAlongBorder");
var Ci = {
  top: /* @__PURE__ */ a((t, e, n) => {
    t.top = Math.min(t.top, e.top - n);
  }, "top"),
  bottom: /* @__PURE__ */ a((t, e, n) => {
    t.bottom = Math.max(t.bottom, e.bottom + n);
  }, "bottom"),
  left: /* @__PURE__ */ a((t, e, n) => {
    t.left = Math.min(t.left, e.left - n);
  }, "left"),
  right: /* @__PURE__ */ a((t, e, n) => {
    t.right = Math.max(t.right, e.right + n);
  }, "right")
};
function Xr(t, e, n, o, r) {
  $r(t, e, n, o, r), Ci[n](t, e, o.beyond);
}
a(Xr, "reserveOnSide");
function Nr(t, e, n) {
  const o = t.x ?? 0, r = t.y ?? 0, s = (t.width ?? 0) / 2, i = (t.height ?? 0) / 2, f = {
    left: o - s,
    right: o + s,
    top: r - i,
    bottom: r + i
  }, d = { ...f }, u = n === "RL";
  for (const l of wi) {
    const y = e[l];
    y && Xr(d, f, u ? kr(l) : l, y, u);
  }
  return {
    ...t,
    x: (d.left + d.right) / 2,
    y: (d.top + d.bottom) / 2,
    width: d.right - d.left,
    height: d.bottom - d.top
  };
}
a(Nr, "withAnchorFootprints");
function Yr(t, e = "LR") {
  const n = t.nodes ?? [], o = t.edges ?? [], r = ze(n), s = n.filter((v) => !v.isGroup && !r.has(v.id));
  let i = 1 / 0, f = 1 / 0;
  for (const v of s) {
    const O = v.x ?? 0, k = v.y ?? 0;
    O < i && (i = O), k < f && (f = k);
  }
  if (!Number.isFinite(i) || !Number.isFinite(f)) return !1;
  const d = vi, u = To(n);
  for (const v of s) {
    const O = v.x ?? 0, k = ((v.y ?? 0) - f) * u + d, X = O - i;
    v.x = k, v.y = X;
  }
  for (const v of o)
    if (v.points)
      for (const O of v.points) {
        const k = O.x, X = (O.y - f) * u + d, K = k - i;
        O.x = X, O.y = K;
      }
  Pr(n);
  const l = xe(n), y = n.filter((v) => l.isLane(v.id));
  if (y.length === 0)
    return e === "RL" && gn(t, "x"), !0;
  const m = /* @__PURE__ */ new Map(), b = ir(n, e);
  for (const v of n) {
    if (l.isLane(v.id) || l.isPool(v.id) || r.has(v.id)) continue;
    const O = l.laneIdOf(v.id);
    if (!O) continue;
    const k = m.get(O) ?? [], X = b.get(v.id);
    k.push(X ? Nr(v, X, e) : v), m.set(O, k);
  }
  let M = 0;
  for (const v of y) {
    const O = v.padding ?? 0;
    O > M && (M = O);
  }
  const c = [];
  let h = 1 / 0, g = -1 / 0;
  for (const v of y) {
    const O = Ro(m.get(v.id) ?? []);
    O && (h = Math.min(h, O.minX), g = Math.max(g, O.maxX), c.push({
      lane: v,
      contentTop: O.minY,
      contentBottom: O.maxY,
      centerY: (O.minY + O.maxY) / 2
    }));
  }
  if (h === 1 / 0 || g === -1 / 0) return !0;
  const x = Math.max(0, g - h) + 2 * Math.max(M, 10), I = d + x, C = (h + g) / 2 - x / 2 - d, S = C + I / 2, E = Math.max(M, d);
  c.sort((v, O) => v.centerY - O.centerY);
  for (let v = 0; v < c.length; v++) {
    const O = c[v];
    let k, X;
    if (v === 0 ? k = O.contentTop - E : k = (c[v - 1].contentBottom + O.contentTop) / 2, v === c.length - 1) X = O.contentBottom + E;
    else {
      const ct = c[v + 1];
      X = (O.contentBottom + ct.contentTop) / 2;
    }
    const K = Math.max(0, X - k), tt = (k + X) / 2;
    O.lane.x = S, O.lane.y = tt, O.lane.width = I, O.lane.height = K, O.lane.swimlaneContentTop = O.contentTop, O.lane.groupTitleRect = {
      left: C,
      right: C + d,
      top: k,
      bottom: X
    };
  }
  return e === "RL" && gn(t, "x"), !0;
}
a(Yr, "applyLrDirectionTransform");
var pe = 1e-6, qe = 8, Ei = [
  0,
  qe,
  -qe,
  2 * qe,
  -2 * qe
];
function _r(t, e) {
  const { nodeInfoById: n, realNodeRects: o } = Mn(e);
  for (const r of t) {
    if (r.isLayoutOnly) continue;
    const s = r.points;
    if (!s || s.length < 4) continue;
    const i = Mo(It(s, pe), pe);
    if (!i) continue;
    const { p3: f } = i, d = i.kind === "HVH", u = wo(r, n, pe);
    if (!u) continue;
    const { srcId: l, dstId: y, srcInfo: m, dstInfo: b, collinearX: M, collinearY: c } = u;
    if (M || c) continue;
    let h;
    const g = m.rect;
    for (const x of Ei) {
      let I, C, S;
      if (d) {
        const X = b.cy > m.cy ? g.bottom : g.top, K = m.cx + x;
        if (K <= g.left + pe || K >= g.right - pe) continue;
        I = {
          x: K,
          y: X
        }, C = {
          x: K,
          y: f.y
        }, S = {
          x: f.x,
          y: f.y
        };
      } else {
        const X = b.cx > m.cx ? g.right : g.left, K = m.cy + x;
        if (K <= g.top + pe || K >= g.bottom - pe) continue;
        I = {
          x: X,
          y: K
        }, C = {
          x: f.x,
          y: K
        }, S = {
          x: f.x,
          y: f.y
        };
      }
      const E = ge(I, C, pe), v = ge(C, S, pe);
      if (E && v || !E && $t(I, C, o, [l], 1) || !v && $t(C, S, o, [y], 1)) continue;
      const O = !E && cn(I, C, t, r, {
        epsilon: pe,
        skipDegenerateOther: !0
      }), k = !v && cn(C, S, t, r, {
        epsilon: pe,
        skipDegenerateOther: !0
      });
      if (!(O || k)) {
        E ? h = [C, S] : v ? h = [I, C] : h = [
          I,
          C,
          S
        ];
        break;
      }
    }
    h && (r.points = h);
  }
}
a(_r, "portSwapToLShape");
function zr(t, e) {
  const { realNodeRects: n, labelNodeRects: o } = Me(e.values());
  for (const r of t) {
    if (r.isLayoutOnly) continue;
    const s = r.points;
    if (!s || s.length < 4) continue;
    const i = It(s, 1e-3);
    if (i.length < 4) continue;
    const f = i.length - 1, d = i[f], u = i[f - 1], l = i[f - 2], y = d.x - u.x, m = d.y - u.y, b = Math.hypot(y, m);
    if (b >= 10 || b < 1e-3) continue;
    const M = u.x - l.x, c = u.y - l.y;
    if (Math.hypot(M, c) < 1e-3) continue;
    const h = _t(u, d, 1e-3), g = zt(u, d, 1e-3), x = _t(l, u, 1e-3), I = zt(l, u, 1e-3);
    if (!(h && I || g && x)) continue;
    const C = r.end, S = r.start, E = C ? e.get(C) : void 0;
    if (!E) continue;
    const v = E.x ?? 0, O = E.y ?? 0, k = ne(E);
    if (!k) continue;
    let X, K;
    if (I) {
      const pt = c < 0;
      X = {
        x: v,
        y: l.y
      }, K = {
        x: v,
        y: pt ? k.bottom : k.top
      };
    } else {
      const pt = M > 0;
      X = {
        x: l.x,
        y: O
      }, K = {
        x: pt ? k.right : k.left,
        y: O
      };
    }
    if ($t(X, K, n, C ? [C] : [], -2) || $t(X, K, o, [], -2)) continue;
    if (S) {
      const pt = e.get(S), Ot = pt ? ne(pt) : void 0;
      if (Ot && Io(X, Ot, 2)) continue;
    }
    const tt = /* @__PURE__ */ a((pt, Ot) => `${pt.x.toFixed(3)},${pt.y.toFixed(3)}|${Ot.x.toFixed(3)},${Ot.y.toFixed(3)}`, "ownSegmentKey"), ct = /* @__PURE__ */ new Set();
    for (let pt = 0; pt < i.length - 1; pt++) ct.add(tt(i[pt], i[pt + 1]));
    const q = /* @__PURE__ */ a((pt, Ot) => {
      for (const Kt of t) {
        if (Kt === r || Kt.isLayoutOnly) continue;
        const kt = Kt.points;
        if (!(!kt || kt.length < 2))
          for (let Bt = 0; Bt < kt.length - 1; Bt++) {
            const nt = kt[Bt], it = kt[Bt + 1];
            if (!ct.has(tt(nt, it)) && Ie(pt, Ot, nt, it, 1e-3))
              return !0;
          }
      }
      return !1;
    }, "segmentCrossesOtherEdge");
    if (q(X, K)) continue;
    if (f - 3 >= 0) {
      const pt = i[f - 3], Ot = [S, C].filter((Kt) => !!Kt);
      if ($t(pt, X, n, Ot, -2) || q(pt, X)) continue;
    }
    const ot = [
      ...i.slice(0, f - 2),
      X,
      K
    ];
    r.points = ot;
    const lt = r.labelNodeId;
    if (lt) {
      const pt = e.get(lt);
      if (pt) {
        const Ot = pt.width ?? 0, Kt = pt.height ?? 0;
        if (Ot > 0 && Kt > 0) {
          let kt, Bt, nt = -1;
          for (let it = 0; it < ot.length - 1; it++) {
            const P = ot[it], Y = ot[it + 1], j = Math.hypot(Y.x - P.x, Y.y - P.y), J = wt(P, Y, 1e-3), rt = St(P, Y, 1e-3);
            (J && j >= Ot + 2 || rt && j >= Kt + 2) && j > nt && (nt = j, kt = (P.x + Y.x) / 2, Bt = (P.y + Y.y) / 2);
          }
          kt !== void 0 && Bt !== void 0 && (pt.x = kt, pt.y = Bt);
        }
      }
    }
  }
}
a(zr, "collapseShortTerminalStub");
var Oi = 4, Li = 2, Fo = {
  MIN_ARROWHEAD_SPACING: 12,
  ROUTE_TOUCH_TOLERANCE: Oi + Li
}, Ri = { EPSILON: 1e-6 }, pn = {
  GRAVITY_ITERATIONS: 8,
  MAX_CROSSING_OPTIMIZATION_PASSES: 4,
  DEFAULT_COMPACT_SINGLE_INPUT: !0
}, Fn = {
  DEFAULT_LAYER_GAP: 100,
  DEFAULT_NODE_GAP: 40,
  EDGE_LABEL_CLEARANCE: 16
}, et = 1e-3, jt = 8, Gr = /* @__PURE__ */ a((t) => typeof t == "string" ? t.toUpperCase() : "", "upperCaseDirection"), yt = le, Bn = /* @__PURE__ */ a((t, e) => St(t, e, et) || wt(t, e, et), "orthogonallyAligned");
function Zn(t, e) {
  const n = /* @__PURE__ */ a((c, h) => {
    const g = Math.min(8, (h - c) / 4);
    return {
      low: c + g,
      high: h - g
    };
  }, "usableFace"), o = /* @__PURE__ */ a((c, h) => {
    const g = c.x ?? 0, x = c.y ?? 0, I = h.x - g, C = h.y - x;
    let S = (c.width ?? 0) / 2, E = (c.height ?? 0) / 2;
    return Math.abs(C) * S > Math.abs(I) * E ? (C < 0 && (E = -E), {
      x: g + (C === 0 ? 0 : E * I / C),
      y: x + E
    }) : (I < 0 && (S = -S), {
      x: g + S,
      y: x + (I === 0 ? 0 : S * C / I)
    });
  }, "rectIntersect"), r = /* @__PURE__ */ a((c, h) => {
    const g = It(c.points ?? []);
    if (g.length < 2) return;
    const x = h ? c.start : c.end, I = x ? e.get(x) : void 0, C = I ? ne(I) : void 0;
    if (!I || !x || !C) return;
    const S = h ? g[0] : g[g.length - 1], E = h ? g[1] : g[g.length - 2], v = o(I, S);
    let O = S;
    if (Bn(E, v) && (O = E), St(v, O, et)) return {
      edge: c,
      edgeId: String(c.id ?? ""),
      nodeId: x,
      atStart: h,
      orientation: "V",
      coord: v.x,
      min: Math.min(v.y, O.y),
      max: Math.max(v.y, O.y),
      boundary: v,
      railEnd: O,
      rect: C
    };
    if (wt(v, O, et)) return {
      edge: c,
      edgeId: String(c.id ?? ""),
      nodeId: x,
      atStart: h,
      orientation: "H",
      coord: v.y,
      min: Math.min(v.x, O.x),
      max: Math.max(v.x, O.x),
      boundary: v,
      railEnd: O,
      rect: C
    };
  }, "terminalLaneFor"), s = /* @__PURE__ */ a((c, h) => Math.max(0, Math.min(c.max, h.max) - Math.max(c.min, h.min)), "projectedOverlapLength"), i = /* @__PURE__ */ a((c, h) => c.nodeId !== h.nodeId || c.orientation !== h.orientation ? !1 : c.orientation === "H" ? (Math.abs(c.boundary.x - c.rect.left) < 1 || Math.abs(c.boundary.x - c.rect.right) < 1) && St(c.boundary, h.boundary, 1) : (Math.abs(c.boundary.y - c.rect.top) < 1 || Math.abs(c.boundary.y - c.rect.bottom) < 1) && wt(c.boundary, h.boundary, 1), "sameTerminalFace"), f = /* @__PURE__ */ a((c, h) => c.nodeId !== h.nodeId || c.orientation !== h.orientation ? !1 : s(c, h) >= jt && Math.abs(c.coord - h.coord) < 0.5, "exactTerminalLaneConflict"), d = /* @__PURE__ */ a((c, h) => {
    if (c.nodeId !== h.nodeId || c.orientation !== h.orientation || c.orientation !== "H" || c.atStart === h.atStart) return !1;
    const g = s(c, h);
    if (g < jt) return !1;
    const x = c.rect.bottom - c.rect.top;
    return g < x || g > 2 * x ? !1 : i(c, h) && Math.abs(c.coord - h.coord) < 16;
  }, "nearTerminalLaneConflict"), u = /* @__PURE__ */ a((c, h) => {
    const g = It(c.edge.points ?? []);
    if (g.length < 2) return;
    const x = c.orientation === "V" ? {
      x: c.boundary.x + h,
      y: c.boundary.y
    } : {
      x: c.boundary.x,
      y: c.boundary.y + h
    }, I = c.orientation === "V" ? {
      x: c.railEnd.x + h,
      y: c.railEnd.y
    } : {
      x: c.railEnd.x,
      y: c.railEnd.y + h
    };
    if (!(/* @__PURE__ */ a(() => {
      if (Math.abs(c.boundary.y - c.rect.top) < 1 || Math.abs(c.boundary.y - c.rect.bottom) < 1) {
        const v = n(c.rect.left, c.rect.right);
        return wt(x, c.boundary, et) && x.x >= v.low && x.x <= v.high;
      }
      if (Math.abs(c.boundary.x - c.rect.left) < 1 || Math.abs(c.boundary.x - c.rect.right) < 1) {
        const v = n(c.rect.top, c.rect.bottom);
        return St(x, c.boundary, et) && x.y >= v.low && x.y <= v.high;
      }
      return !1;
    }, "boundaryStaysOnSameFace"))()) return;
    if (c.atStart) {
      const v = g.length > 1 && ge(g[1], c.railEnd, et), O = g.slice(v ? 2 : 1), k = O[0];
      return k && !Bn(k, I) ? void 0 : [
        x,
        I,
        ...O
      ];
    }
    const C = g.length > 1 && ge(g[g.length - 2], c.railEnd, et), S = g.slice(0, C ? -2 : -1), E = S[S.length - 1];
    if (!(E && !Bn(E, I)))
      return [
        ...S,
        I,
        x
      ];
  }, "shiftedCandidate"), l = /* @__PURE__ */ a((c) => {
    const h = c.edge, g = It(h.points ?? []);
    if (g.length !== 2) return !1;
    const x = h.start, I = h.end, C = x ? e.get(x) : void 0, S = I ? e.get(I) : void 0;
    if (!C || !S) return !1;
    const E = C.x ?? 0, v = C.y ?? 0, O = S.x ?? 0, k = S.y ?? 0, [X, K] = g;
    return wt(X, K, et) && Math.abs(v - k) < 1 && Math.abs(E - O) > 1 || St(X, K, et) && Math.abs(E - O) < 1 && Math.abs(v - k) > 1;
  }, "laneIsStraightCollinearConnector"), y = /* @__PURE__ */ a((c) => c.orientation === "H" ? n(c.rect.top, c.rect.bottom) : n(c.rect.left, c.rect.right), "usableSpanOf"), m = /* @__PURE__ */ a((c, h) => {
    const g = y(c), x = c.coord < h.coord ? g.low - c.coord : g.high - c.coord;
    return Math.sign(x) === Math.sign(c.coord - h.coord) ? x : 0;
  }, "shiftToFaceLimit"), b = /* @__PURE__ */ a((c) => {
    const h = y(c);
    return [h.low - c.coord, h.high - c.coord];
  }, "shiftsToFaceEnds"), M = [
    -7,
    7,
    -14,
    14,
    -21,
    21
  ];
  for (let c = 0; c < 8; c++) {
    const h = t.filter((x) => !x.isLayoutOnly).flatMap((x) => [r(x, !0), r(x, !1)]).filter((x) => !!x);
    let g = !1;
    for (let x = 0; x < h.length && !g; x++) for (let I = x + 1; I < h.length && !g; I++) {
      const C = h[x], S = h[I];
      if (C.edge === S.edge || !(f(C, S) || d(C, S))) continue;
      const E = !f(C, S), v = [C, S].sort((tt, ct) => {
        const q = l(tt), ot = l(ct);
        return q !== ot ? Number(q) - Number(ot) : +!ct.atStart - +!tt.atStart;
      }), O = /* @__PURE__ */ a((tt, ct, q) => h.some((ot) => ot.edge !== tt.edge && (f(ct, ot) || q && d(ct, ot))), "conflictsWith"), k = /* @__PURE__ */ a((tt, ct) => Math.min(...h.filter((q) => q.edge !== tt.edge && q.nodeId === ct.nodeId && q.orientation === ct.orientation && s(ct, q) >= jt).map((q) => Math.abs(ct.coord - q.coord))), "closestTrackGap"), X = /* @__PURE__ */ a((tt, ct, q, ot = !1) => {
        const lt = ct ? r({
          ...tt.edge,
          points: ct
        }, tt.atStart) : void 0;
        return !ct || !lt || O(tt, lt, q) || ot && k(tt, lt) < k(tt, tt) ? !1 : (tt.edge.points = ct, !0);
      }, "accept"), K = E ? v.filter((tt) => !l(tt)) : v;
      for (const tt of K)
        if (g = M.some((ct) => X(tt, u(tt, ct), E)), g) break;
      if (!g) {
        for (const tt of K)
          if (g = (E ? [m(tt, tt === C ? S : C)] : b(tt)).some((ct) => Math.abs(ct) > et && X(tt, u(tt, ct), !1, !0)), g) break;
      }
    }
    if (!g) return;
  }
}
a(Zn, "separateSharedRenderedTerminalLanes");
function Dr(t, e) {
  const { realNodeRects: n, labelNodeRects: o } = Me(e.values()), r = /* @__PURE__ */ a((i, f) => {
    const d = i.start, u = i.end, l = yt(f);
    if (l.length !== f.length - 1) return !1;
    const y = [d, u].filter((m) => !!m);
    for (const m of l)
      if ($t(m.a, m.b, n, y, -2) || $t(m.a, m.b, o, [], -2)) return !1;
    for (const m of t) {
      if (m === i || m.isLayoutOnly) continue;
      const b = m.points;
      if (!(!b || b.length < 2)) {
        for (const M of l) for (const c of yt(It(b)))
          if (be(M, c, 0.5) >= jt || Ie(M.a, M.b, c.a, c.b, et)) return !1;
      }
    }
    return !0;
  }, "candidateIsSafe"), s = /* @__PURE__ */ a((i, f) => {
    if (f + 4 >= i.length) return;
    const d = i[f], u = i[f + 1], l = i[f + 2], y = i[f + 3], m = i[f + 4], b = _t(d, u) && zt(u, l) && _t(l, y) && zt(y, m) && St(d, y, et) && St(d, m, et) && St(u, l, et) && (u.x - d.x) * (y.x - l.x) < 0, M = zt(d, u) && _t(u, l) && zt(l, y) && _t(y, m) && wt(d, y, et) && wt(d, m, et) && wt(u, l, et) && (u.y - d.y) * (y.y - l.y) < 0;
    if (b || M) return It([
      ...i.slice(0, f + 1),
      m,
      ...i.slice(f + 5)
    ]);
    if (f + 5 >= i.length) return;
    const c = i[f + 5], h = zt(d, u) && _t(u, l) && zt(l, y) && _t(y, m) && zt(m, c) && St(d, m, et) && St(d, c, et) && St(l, y, et) && (l.x - u.x) * (m.x - y.x) < 0, g = _t(d, u) && zt(u, l) && _t(l, y) && zt(y, m) && _t(m, c) && wt(d, m, et) && wt(d, c, et) && wt(l, y, et) && (l.y - u.y) * (m.y - y.y) < 0;
    if (!(!h && !g))
      return It([
        ...i.slice(0, f + 1),
        c,
        ...i.slice(f + 6)
      ]);
  }, "withoutDogleg");
  for (let i = 0; i < 8; i++) {
    let f = !1;
    for (const d of t) {
      if (d.isLayoutOnly) continue;
      const u = It(d.points ?? []);
      for (let l = 0; l <= u.length - 5; l++) {
        const y = s(u, l);
        if (!(!y || !r(d, y))) {
          d.points = y, f = !0;
          break;
        }
      }
      if (f) break;
    }
    if (!f) return;
  }
}
a(Dr, "collapseRedundantRectangularDoglegs");
function Jn(t, e) {
  const { realNodeRects: n, labelNodeRects: o } = Me(e.values()), r = t.filter((y) => !y.isLayoutOnly), s = /* @__PURE__ */ a((y, m, b) => It(y === m ? b ?? [] : y.points ?? []), "pointsFor"), i = /* @__PURE__ */ a((y, m) => {
    let b = 0;
    for (let M = 0; M < r.length; M++) {
      const c = yt(s(r[M], y, m));
      for (let h = M + 1; h < r.length; h++) {
        const g = yt(s(r[h], y, m));
        for (const x of c) for (const I of g) Ie(x.a, x.b, I.a, I.b, et) && b++;
      }
    }
    return b;
  }, "strictCrossingCount"), f = /* @__PURE__ */ a((y) => {
    const m = yt(y);
    if (m.length !== 3) return;
    const b = m[1];
    if (!(m[0].horizontal === b.horizontal || m[2].horizontal === b.horizontal))
      return {
        index: b.index,
        horizontal: b.horizontal,
        vertical: b.vertical,
        segment: b
      };
  }, "middleRail"), d = /* @__PURE__ */ a((y, m) => {
    const b = [y.start, y.end].filter((M) => !!M);
    return n.filter((M) => {
      if (b.includes(M.id)) return !1;
      const c = M.rect;
      return m.horizontal ? se(m.a.x, m.b.x, c.left, c.right) >= jt && m.a.y >= c.top - 2 && m.a.y <= c.bottom + 2 : se(m.a.y, m.b.y, c.top, c.bottom) >= jt && m.a.x >= c.left - 2 && m.a.x <= c.right + 2;
    });
  }, "blockingRectsFor"), u = /* @__PURE__ */ a((y, m, b) => {
    const M = y.map((h) => ({ ...h }));
    if (m.horizontal)
      M[m.index].y = b, M[m.index + 1].y = b;
    else if (m.vertical)
      M[m.index].x = b, M[m.index + 1].x = b;
    else return;
    const c = me(It(M));
    return yt(c).length === c.length - 1 ? c : void 0;
  }, "candidateByMovingRail"), l = /* @__PURE__ */ a((y, m, b) => {
    const M = [y.start, y.end].filter((h) => !!h), c = yt(m);
    if (c.length !== m.length - 1) return !1;
    for (const h of c)
      if ($t(h.a, h.b, n, M, -2) || $t(h.a, h.b, o, [], -2)) return !1;
    for (const h of r)
      if (h !== y) {
        for (const g of c) for (const x of yt(s(h))) if (be(g, x, 0.5) >= jt) return !1;
      }
    return i(y, m) <= b;
  }, "candidateIsSafe");
  for (let y = 0; y < 8; y++) {
    const m = i();
    let b = !1;
    for (const M of r) {
      const c = s(M), h = f(c);
      if (!h) continue;
      const g = d(M, h.segment);
      if (g.length === 0) continue;
      const x = h.horizontal ? [Math.min(...g.map((I) => I.rect.top)) - 20, Math.max(...g.map((I) => I.rect.bottom)) + 20] : [Math.min(...g.map((I) => I.rect.left)) - 20, Math.max(...g.map((I) => I.rect.right)) + 20];
      for (const I of x) {
        const C = u(c, h.segment, I);
        if (!(!C || !l(M, C, m))) {
          M.points = C, b = !0;
          break;
        }
      }
      if (b) break;
    }
    if (!b) return;
  }
}
a(Jn, "liftObstacleHuggingSameSideRails");
function Qn(t, e, n) {
  const o = /* @__PURE__ */ a((u) => {
    const l = u.groupTitleRect;
    if (!(!l || typeof l.left != "number" || typeof l.right != "number" || typeof l.top != "number" || typeof l.bottom != "number" || !Number.isFinite(l.left) || !Number.isFinite(l.right) || !Number.isFinite(l.top) || !Number.isFinite(l.bottom) || l.right <= l.left || l.bottom <= l.top))
      return {
        left: l.left,
        right: l.right,
        top: l.top,
        bottom: l.bottom
      };
  }, "validTitleRect"), r = xe([...e.values()]), s = /* @__PURE__ */ a((u) => {
    if (!r.isLane(u.id)) return;
    const l = Gr(u.direction ?? n);
    if (l === "LR" || l === "RL" || l === "BT") return;
    const y = o(u), m = u.y, b = u.height;
    if (!y || typeof m != "number" || typeof b != "number" || !Number.isFinite(m) || !Number.isFinite(b) || b <= 0) return;
    const M = y.right - y.left, c = y.bottom - y.top;
    if (!(c <= 0 || M < c))
      return {
        node: u,
        rect: y
      };
  }, "topLaneTitleFor"), i = /* @__PURE__ */ a((u, l) => {
    if (!u.horizontal) return !1;
    const y = u.a.y;
    return y < l.top - et || y > l.bottom + et ? !1 : se(u.a.x, u.b.x, l.left, l.right) >= jt;
  }, "horizontalSegmentIntersectsTitle"), f = [...e.values()].map(s).filter((u) => !!u);
  if (f.length === 0) return;
  let d = 0;
  for (const u of t) {
    if (u.isLayoutOnly) continue;
    const l = It(u.points ?? []);
    for (const y of yt(l)) for (const m of f)
      i(y, m.rect) && (d = Math.max(d, m.rect.bottom - y.a.y + 4));
  }
  if (!(d <= et))
    for (const u of f) {
      const l = u.node.y, y = u.node.height;
      typeof l != "number" || typeof y != "number" || !Number.isFinite(l) || !Number.isFinite(y) || y <= 0 || (u.node.y = l - d / 2, u.node.height = y + d, u.node.groupTitleRect = {
        ...u.rect,
        top: u.rect.top - d,
        bottom: u.rect.bottom - d
      });
    }
}
a(Qn, "liftTopLaneTitleBandsAboveRails");
function qn(t, e, n) {
  const o = /* @__PURE__ */ a((l) => {
    const y = l.groupTitleRect;
    if (!(!y || typeof y.left != "number" || typeof y.right != "number" || typeof y.top != "number" || typeof y.bottom != "number" || !Number.isFinite(y.left) || !Number.isFinite(y.right) || !Number.isFinite(y.top) || !Number.isFinite(y.bottom) || y.right <= y.left || y.bottom <= y.top))
      return {
        left: y.left,
        right: y.right,
        top: y.top,
        bottom: y.bottom
      };
  }, "validTitleRect"), r = xe([...e.values()]), s = /* @__PURE__ */ a((l) => {
    if (!r.isLane(l.id) || Gr(l.direction ?? n) !== "LR") return;
    const y = o(l), m = l.x, b = l.width;
    if (!y || typeof m != "number" || typeof b != "number" || !Number.isFinite(m) || !Number.isFinite(b) || b <= 0) return;
    const M = y.right - y.left, c = y.bottom - y.top;
    if (!(M <= 0 || c < M))
      return {
        node: l,
        rect: y
      };
  }, "leftLaneTitleFor"), i = /* @__PURE__ */ a((l, y) => {
    if (!l.vertical) return !1;
    const m = l.a.x;
    return m < y.left - et || m > y.right + et ? !1 : se(l.a.y, l.b.y, y.top, y.bottom) >= jt;
  }, "verticalSegmentIntersectsTitle"), f = /* @__PURE__ */ a((l, y) => {
    if (!l.horizontal) return !1;
    const m = l.a.y;
    return m < y.top - et || m > y.bottom + et ? !1 : se(l.a.x, l.b.x, y.left, y.right) >= jt;
  }, "horizontalSegmentIntersectsTitle"), d = [...e.values()].map(s).filter((l) => !!l);
  if (d.length === 0) return;
  let u = 0;
  for (const l of t) {
    if (l.isLayoutOnly) continue;
    const y = It(l.points ?? []);
    for (const m of yt(y)) for (const b of d) if (i(m, b.rect)) u = Math.max(u, b.rect.right - m.a.x + 4);
    else if (f(m, b.rect)) {
      const M = Math.min(m.a.x, m.b.x);
      u = Math.max(u, b.rect.right - M + 4);
    }
  }
  if (!(u <= et))
    for (const l of d) {
      const y = l.node.x, m = l.node.width;
      typeof y != "number" || typeof m != "number" || !Number.isFinite(y) || !Number.isFinite(m) || m <= 0 || (l.node.x = y - u / 2, l.node.width = m + u, l.node.groupTitleRect = {
        ...l.rect,
        left: l.rect.left - u,
        right: l.rect.right - u
      });
    }
}
a(qn, "shiftLeftLaneTitleBandsLeftOfRails");
function Hr(t, e) {
  const { realNodeRects: n } = Me(e.values()), o = t.filter((b) => !b.isLayoutOnly), r = /* @__PURE__ */ a((b, M = /* @__PURE__ */ new Map()) => It(M.get(b) ?? b.points ?? []), "replacementPointsFor"), s = /* @__PURE__ */ a((b = /* @__PURE__ */ new Map()) => {
    let M = 0;
    for (let c = 0; c < o.length; c++) {
      const h = yt(r(o[c], b));
      for (let g = c + 1; g < o.length; g++) {
        const x = yt(r(o[g], b));
        for (const I of h) for (const C of x) Ie(I.a, I.b, C.a, C.b, et) && M++;
      }
    }
    return M;
  }, "crossingCount"), i = /* @__PURE__ */ a((b = /* @__PURE__ */ new Map()) => o.reduce((M, c) => M + de(r(c, b)), 0), "totalBends"), f = /* @__PURE__ */ a((b) => {
    const M = r(b);
    if (M.length < 4) return;
    const c = M[M.length - 2], h = M[M.length - 1];
    if (!(!_t(c, h, et) && !zt(c, h, et)))
      return {
        tailStart: c,
        terminal: h
      };
  }, "terminalTailFor"), d = /* @__PURE__ */ a((b, M) => {
    const c = r(b);
    if (c.length < 3) return;
    const h = c[0], g = c[1];
    let x;
    if (_t(h, g, et)) x = {
      x: g.x,
      y: M.tailStart.y
    };
    else if (zt(h, g, et)) x = {
      x: M.tailStart.x,
      y: g.y
    };
    else return;
    const I = me(It([
      h,
      g,
      x,
      M.tailStart,
      M.terminal
    ]));
    return yt(I).length === I.length - 1 ? I : void 0;
  }, "candidateWithDestinationTail"), u = /* @__PURE__ */ a((b, M) => {
    const c = [b.start, b.end].filter((h) => !!h);
    for (const h of yt(M)) if ($t(h.a, h.b, n, c, -2)) return !0;
    return !1;
  }, "pathHasNodeHit"), l = /* @__PURE__ */ a((b, M, c) => {
    for (const h of o)
      if (h !== b) {
        for (const g of yt(M)) for (const x of yt(r(h, c))) if (be(g, x, 0.5) >= jt) return !0;
      }
    return !1;
  }, "pathHasSharedTrack"), y = /* @__PURE__ */ a((b, M, c) => !u(b, M) && !l(b, M, c), "candidateIsSafe"), m = /* @__PURE__ */ a(() => {
    const b = /* @__PURE__ */ new Map();
    for (const M of o) {
      const c = M.end;
      if (!c || !e.has(c) || r(M).length < 4) continue;
      const h = b.get(c) ?? [];
      h.push(M), b.set(c, h);
    }
    return b;
  }, "edgesByDestination");
  for (let b = 0; b < 4; b++) {
    const M = s();
    if (M === 0) return;
    const c = i();
    let h, g = M, x = c;
    for (const I of m().values()) for (let C = 0; C < I.length; C++) for (let S = C + 1; S < I.length; S++) {
      const E = I[C], v = I[S], O = f(E), k = f(v);
      if (!O || !k) continue;
      const X = d(E, k), K = d(v, O);
      if (!X || !K) continue;
      const tt = /* @__PURE__ */ new Map([[E, X], [v, K]]);
      if (!y(E, X, tt) || !y(v, K, tt)) continue;
      const ct = s(tt), q = i(tt);
      ct >= M || ct > g || ct === g && q >= x || (h = tt, g = ct, x = q);
    }
    if (!h) return;
    for (const [I, C] of h) I.points = C;
  }
}
a(Hr, "swapDestinationTerminalTailsToReduceCrossings");
function Vr(t, e) {
  const { realNodeRects: n, labelNodeRects: o } = Me(e.values()), r = t.filter((g) => !g.isLayoutOnly), s = /* @__PURE__ */ a((g, x = /* @__PURE__ */ new Map()) => It(x.get(g) ?? g.points ?? []), "replacementPointsFor"), i = /* @__PURE__ */ a((g = /* @__PURE__ */ new Map()) => {
    let x = 0;
    for (let I = 0; I < r.length; I++) {
      const C = yt(s(r[I], g));
      for (let S = I + 1; S < r.length; S++) {
        const E = yt(s(r[S], g));
        for (const v of C) for (const O of E) Ie(v.a, v.b, O.a, O.b, et) && x++;
      }
    }
    return x;
  }, "strictCrossingCount"), f = /* @__PURE__ */ a((g = /* @__PURE__ */ new Map()) => r.reduce((x, I) => x + de(s(I, g)), 0), "totalBends"), d = /* @__PURE__ */ a((g) => {
    const x = g.start, I = g.end, C = x ? e.get(x) : void 0, S = I ? e.get(I) : void 0, E = C ? ne(C) : void 0, v = S ? ne(S) : void 0;
    return E && v ? {
      src: E,
      dst: v
    } : void 0;
  }, "endpointRectsFor"), u = /* @__PURE__ */ a((g, x, I) => {
    if (I.index <= 0 || I.index + 1 >= x.length - 1) return;
    const C = d(g);
    if (C) {
      if (I.vertical) {
        const S = I.a.x, E = Math.min(C.src.left, C.dst.left), v = Math.max(C.src.right, C.dst.right), O = S < E - et ? "left" : S > v + et ? "right" : void 0;
        return O ? {
          edge: g,
          points: x,
          segmentIndex: I.index,
          axis: "vertical",
          side: O,
          coord: S,
          min: Math.min(I.a.y, I.b.y),
          max: Math.max(I.a.y, I.b.y)
        } : void 0;
      }
      if (I.horizontal) {
        const S = I.a.y, E = Math.min(C.src.top, C.dst.top), v = Math.max(C.src.bottom, C.dst.bottom), O = S < E - et ? "top" : S > v + et ? "bottom" : void 0;
        return O ? {
          edge: g,
          points: x,
          segmentIndex: I.index,
          axis: "horizontal",
          side: O,
          coord: S,
          min: Math.min(I.a.x, I.b.x),
          max: Math.max(I.a.x, I.b.x)
        } : void 0;
      }
    }
  }, "externalRailForSegment"), l = /* @__PURE__ */ a(() => {
    const g = [];
    for (const x of r) {
      const I = s(x);
      for (const C of yt(I)) {
        const S = u(x, I, C);
        S && g.push(S);
      }
    }
    return g;
  }, "collectExternalRails"), y = /* @__PURE__ */ a((g, x) => g.edge !== x.edge && g.axis === x.axis && g.side === x.side && se(g.min, g.max, x.min, x.max) >= jt, "railsInteract"), m = /* @__PURE__ */ a((g) => {
    const x = [], I = /* @__PURE__ */ new Set();
    for (const C of g) {
      if (I.has(C)) continue;
      const S = [C], E = [];
      for (I.add(C); S.length > 0; ) {
        const v = S.pop();
        E.push(v);
        for (const O of g) !I.has(O) && y(v, O) && (I.add(O), S.push(O));
      }
      E.length > 1 && x.push(E);
    }
    return x;
  }, "connectedComponents"), b = /* @__PURE__ */ a((g) => {
    const x = [];
    for (const I of g) x.some((C) => Math.abs(C - I.coord) < et) || x.push(I.coord);
    for (; x.length < g.length; ) {
      const I = Math.min(...x), C = Math.max(...x), S = g[0].side;
      x.push(S === "left" || S === "top" ? I - 12 * (g.length - x.length) : C + 12 * (g.length - x.length));
    }
    return x;
  }, "uniqueCoordsFor"), M = /* @__PURE__ */ a((g) => {
    const x = g.map((S) => S.coord), I = b(g), C = [];
    if (g.length <= 6) {
      const S = new Array(I.length).fill(!1), E = [], v = /* @__PURE__ */ a(() => {
        if (E.length === g.length) {
          E.some((O, k) => Math.abs(O - x[k]) >= et) && C.push([...E]);
          return;
        }
        for (const [O, k] of I.entries())
          S[O] || (S[O] = !0, E.push(k), v(), E.pop(), S[O] = !1);
      }, "visit");
      return v(), C;
    }
    for (let S = 0; S < x.length; S++) for (let E = S + 1; E < x.length; E++) {
      const v = [...x];
      [v[S], v[E]] = [v[E], v[S]], C.push(v);
    }
    return C;
  }, "coordinateAssignmentsFor"), c = /* @__PURE__ */ a((g, x) => {
    const I = /* @__PURE__ */ new Map();
    for (const [S, E] of g.entries()) {
      const v = x[S], O = I.get(E.edge) ?? E.points.map((k) => ({
        x: k.x,
        y: k.y
      }));
      E.axis === "vertical" ? (O[E.segmentIndex].x = v, O[E.segmentIndex + 1].x = v) : (O[E.segmentIndex].y = v, O[E.segmentIndex + 1].y = v), I.set(E.edge, O);
    }
    const C = /* @__PURE__ */ new Map();
    for (const [S, E] of I) {
      const v = me(It(E));
      if (yt(v).length !== v.length - 1) return;
      C.set(S, v);
    }
    return C;
  }, "replacementsForAssignment"), h = /* @__PURE__ */ a((g) => {
    for (const [x, I] of g) {
      const C = [x.start, x.end].filter((S) => !!S);
      for (const S of yt(I))
        if ($t(S.a, S.b, n, C, -2) || $t(S.a, S.b, o, [], -2)) return !1;
    }
    for (let x = 0; x < r.length; x++) {
      const I = r[x], C = g.has(I), S = yt(s(I, g));
      for (let E = x + 1; E < r.length; E++) {
        const v = r[E];
        if (!C && !g.has(v)) continue;
        const O = yt(s(v, g));
        for (const k of S) for (const X of O) if (be(k, X, 0.5) >= jt) return !1;
      }
    }
    return !0;
  }, "candidateIsSafe");
  for (let g = 0; g < 4; g++) {
    const x = i();
    if (x === 0) return;
    let I, C = x, S = f(), E = Number.POSITIVE_INFINITY;
    for (const v of m(l())) for (const O of M(v)) {
      const k = c(v, O);
      if (!k || !h(k)) continue;
      const X = i(k);
      if (X >= x) continue;
      const K = f(k), tt = v.reduce((ct, q, ot) => ct + Math.abs(O[ot] - q.coord), 0);
      X > C || X === C && (K > S || K === S && tt >= E) || (I = k, C = X, S = K, E = tt);
    }
    if (!I) return;
    for (const [v, O] of I) v.points = O;
  }
}
a(Vr, "reassignCrossingExternalRailChannels");
function Wr(t, e) {
  const { realNodeRects: n, labelNodeRects: o } = Me(e.values()), r = t.filter((m) => !m.isLayoutOnly), s = /* @__PURE__ */ a((m, b, M) => It(m === b ? M ?? [] : m.points ?? []), "pointsFor"), i = /* @__PURE__ */ a((m) => yt(m).reduce((b, M) => {
    const c = M.a.x - M.b.x, h = M.a.y - M.b.y;
    return b + Math.hypot(c, h);
  }, 0), "pathLength"), f = /* @__PURE__ */ a((m, b) => {
    let M = 0;
    for (let c = 0; c < r.length; c++) {
      const h = yt(s(r[c], m, b));
      for (let g = c + 1; g < r.length; g++) {
        const x = yt(s(r[g], m, b));
        for (const I of h) for (const C of x) Ie(I.a, I.b, C.a, C.b, et) && M++;
      }
    }
    return M;
  }, "strictCrossingCount"), d = /* @__PURE__ */ a((m, b) => {
    if (m.horizontal) {
      const M = m.a.y;
      return (Math.abs(M - b.top) < 1 || Math.abs(M - b.bottom) < 1) && se(m.a.x, m.b.x, b.left, b.right) >= jt;
    }
    if (m.vertical) {
      const M = m.a.x;
      return (Math.abs(M - b.left) < 1 || Math.abs(M - b.right) < 1) && se(m.a.y, m.b.y, b.top, b.bottom) >= jt;
    }
    return !1;
  }, "segmentRunsAlongRectBorder"), u = /* @__PURE__ */ a((m) => {
    const b = [m.start, m.end].filter((c) => !!c), M = [];
    for (const c of b) {
      const h = e.get(c), g = h ? ne(h) : void 0;
      g && M.push(g);
    }
    return M;
  }, "endpointRectsFor"), l = /* @__PURE__ */ a((m, b) => {
    if (b + 3 >= m.length) return [];
    const M = m[b], c = m[b + 1], h = m[b + 2], g = m[b + 3], x = _t(M, c, et) && zt(c, h, et) && _t(h, g, et), I = zt(M, c, et) && _t(c, h, et) && zt(h, g, et);
    if (!x && !I) return [];
    if (!(x ? Math.sign(c.x - M.x) !== Math.sign(g.x - h.x) : Math.sign(c.y - M.y) !== Math.sign(g.y - h.y))) return [];
    const C = St(M, g, et) || wt(M, g, et) ? [] : [{
      x: M.x,
      y: g.y
    }, {
      x: g.x,
      y: M.y
    }], S = C.length === 0 ? [[...m.slice(0, b + 1), ...m.slice(b + 3)]] : C.map((v) => [
      ...m.slice(0, b + 1),
      v,
      ...m.slice(b + 3)
    ]), E = /* @__PURE__ */ new Set();
    return S.map((v) => me(It(v))).filter((v) => {
      if (yt(v).length !== v.length - 1 || !v.some((k) => ge(k, g, et))) return !1;
      const O = v.map((k) => `${k.x.toFixed(3)},${k.y.toFixed(3)}`).join("|");
      return E.has(O) ? !1 : (E.add(O), !0);
    });
  }, "shortcutCandidatesAt"), y = /* @__PURE__ */ a((m, b, M) => {
    const c = [m.start, m.end].filter((g) => !!g), h = u(m);
    for (const g of yt(b))
      if ($t(g.a, g.b, n, c, -2) || $t(g.a, g.b, o, [], -2) || h.some((x) => d(g, x))) return !1;
    for (const g of r)
      if (g !== m) {
        for (const x of yt(b)) for (const I of yt(s(g))) if (be(x, I, 0.5) >= jt) return !1;
      }
    return f(m, b) <= M;
  }, "candidateIsSafe");
  for (let m = 0; m < 8; m++) {
    const b = f();
    let M, c, h = b, g = Number.POSITIVE_INFINITY, x = Number.POSITIVE_INFINITY;
    for (const I of r) {
      const C = s(I), S = de(C, et), E = i(C);
      for (let v = 0; v <= C.length - 4; v++) for (const O of l(C, v)) {
        const k = de(O, et), X = i(O);
        if (!(k < S || k === S && X < E - et) || !y(I, O, b)) continue;
        const K = f(I, O);
        K > h || K === h && (k > g || k === g && X >= x) || (M = I, c = O, h = K, g = k, x = X);
      }
    }
    if (!M || !c) return;
    M.points = c;
  }
}
a(Wr, "shortcutRedundantOrthogonalJogs");
function Ur(t, e) {
  const n = [];
  for (const L of e.values()) {
    if (L.isGroup || L.isEdgeLabel) continue;
    const B = L.x ?? 0, A = L.y ?? 0, G = ne(L);
    G && n.push({
      id: String(L.id ?? ""),
      cx: B,
      cy: A,
      rect: G
    });
  }
  if (n.length === 0) return;
  const o = new Map(n.map((L) => [L.id, L])), r = n.map((L) => ({
    id: L.id,
    rect: L.rect
  })), s = [
    "top",
    "bottom",
    "left",
    "right"
  ], i = {
    top: Math.min(...n.map((L) => L.rect.top)) - 20,
    bottom: Math.max(...n.map((L) => L.rect.bottom)) + 20,
    left: Math.min(...n.map((L) => L.rect.left)) - 20,
    right: Math.max(...n.map((L) => L.rect.right)) + 20
  }, f = t.filter((L) => !L.isLayoutOnly), d = new Map(f.map((L, B) => [L, B])), u = /* @__PURE__ */ a((L) => {
    const B = L === "left" || L === "top" ? -1 : 1, A = [];
    for (let G = 0; G <= 2; G++) A.push(i[L] + B * 20 * G);
    return A;
  }, "outwardTracksForSide"), l = /* @__PURE__ */ a((L, B = /* @__PURE__ */ new Map()) => It(B.get(L) ?? L.points ?? []), "replacementPointsFor"), y = /* @__PURE__ */ a((L, B) => {
    let A = 0;
    for (const G of L) for (const W of B) Ie(G.a, G.b, W.a, W.b, et) && A++;
    return A;
  }, "crossingCountBetweenSegments"), m = /* @__PURE__ */ a((L, B) => y(yt(L), yt(B)), "crossingCountBetweenPaths"), b = /* @__PURE__ */ a((L = /* @__PURE__ */ new Map()) => {
    let B = 0;
    const A = [], G = /* @__PURE__ */ new Set(), W = [], z = /* @__PURE__ */ a((H) => {
      G.has(H) || (G.add(H), W.push(H));
    }, "addEdge");
    for (let H = 0; H < f.length; H++) {
      const Q = f[H], at = l(Q, L);
      for (let Et = H + 1; Et < f.length; Et++) {
        const Nt = f[Et], Gt = m(at, l(Nt, L));
        Gt > 0 && (B += Gt, A.push({
          first: Q,
          second: Nt,
          count: Gt
        }), z(Q), z(Nt));
      }
    }
    return W.sort((H, Q) => (d.get(H) ?? 0) - (d.get(Q) ?? 0)), {
      count: B,
      pairs: A,
      edgeSet: G,
      edges: W
    };
  }, "crossingSnapshot"), M = /* @__PURE__ */ a((L, B) => {
    const A = new Set(B.keys());
    if (A.size === 0) return L.count;
    let G = 0;
    for (const z of L.pairs) (A.has(z.first) || A.has(z.second)) && (G += z.count);
    let W = 0;
    for (let z = 0; z < f.length; z++) {
      const H = f[z], Q = A.has(H), at = l(H, B);
      for (let Et = z + 1; Et < f.length; Et++) {
        const Nt = f[Et];
        !Q && !A.has(Nt) || (W += m(at, l(Nt, B)));
      }
    }
    return L.count - G + W;
  }, "crossingCountWithReplacements"), c = /* @__PURE__ */ a((L) => {
    const B = /* @__PURE__ */ new Map();
    for (const W of L.pairs) {
      const z = B.get(W.first) ?? /* @__PURE__ */ new Set();
      z.add(W.second), B.set(W.first, z);
      const H = B.get(W.second) ?? /* @__PURE__ */ new Set();
      H.add(W.first), B.set(W.second, H);
    }
    const A = [], G = /* @__PURE__ */ new Set();
    for (const W of L.edges) {
      if (G.has(W)) continue;
      const z = [W], H = [];
      for (G.add(W); z.length > 0; ) {
        const Q = z.pop();
        H.push(Q);
        for (const at of B.get(Q) ?? []) G.has(at) || (G.add(at), z.push(at));
      }
      H.sort((Q, at) => (d.get(Q) ?? 0) - (d.get(at) ?? 0)), H.length > 1 && A.push(H);
    }
    return A;
  }, "crossingComponents"), h = /* @__PURE__ */ a((L) => [L.start, L.end].filter((B) => !!B), "endpointIdsFor"), g = /* @__PURE__ */ a((L) => {
    const B = [];
    for (const A of c(L)) {
      const G = new Set(A), W = new Set(A.flatMap((H) => h(H))), z = [...A];
      for (const H of f)
        G.has(H) || h(H).some((Q) => W.has(Q)) && z.push(H);
      z.sort((H, Q) => (d.get(H) ?? 0) - (d.get(Q) ?? 0)), B.push(z);
    }
    return B;
  }, "pairSearchGroups"), x = /* @__PURE__ */ a((L, B, A) => M(L, /* @__PURE__ */ new Map([[B, A]])), "crossingCountWithSingleReplacement"), I = /* @__PURE__ */ a((L) => {
    const B = /* @__PURE__ */ new Map();
    for (const A of L.pairs)
      B.set(A.first, (B.get(A.first) ?? 0) + A.count), B.set(A.second, (B.get(A.second) ?? 0) + A.count);
    return B;
  }, "currentCrossingsByEdge"), C = /* @__PURE__ */ a((L) => L.slice(1).reduce((B, A, G) => {
    const W = L[G];
    return B + Math.abs(A.x - W.x) + Math.abs(A.y - W.y);
  }, 0), "pathLength"), S = /* @__PURE__ */ a((L = /* @__PURE__ */ new Map()) => f.reduce((B, A) => B + de(l(A, L)), 0), "totalBends"), E = /* @__PURE__ */ a((L = /* @__PURE__ */ new Map()) => f.reduce((B, A) => B + C(l(A, L)), 0), "totalLength"), v = /* @__PURE__ */ a((L, B) => sn(L, B, Fo.ROUTE_TOUCH_TOLERANCE), "touchesAtBend"), O = /* @__PURE__ */ a((L, B, A = /* @__PURE__ */ new Map()) => {
    const G = yt(B);
    for (const W of f)
      if (W !== L) {
        for (const z of G) for (const H of yt(l(W, A))) if (be(z, H, 0.5) >= jt) return !0;
        if (v(B, l(W, A))) return !0;
      }
    return !1;
  }, "pathHasSegmentConflict"), k = /* @__PURE__ */ a((L, B) => {
    const A = [L.start, L.end].filter((G) => !!G);
    for (const G of yt(B)) if ($t(G.a, G.b, r, A, -2)) return !0;
    return !1;
  }, "pathHitsNode"), X = /* @__PURE__ */ a((L, B) => {
    const A = me(It(B));
    yt(A).length === A.length - 1 && L.push(A);
  }, "pushOrthogonalCandidate"), K = /* @__PURE__ */ a((L) => L === "left" || L === "right", "sideIsHorizontal"), tt = /* @__PURE__ */ a((L, B, A) => {
    switch (B) {
      case "left":
        return Math.min(L.x, A.x) - 20;
      case "right":
        return Math.max(L.x, A.x) + 20;
      case "top":
        return Math.min(L.y, A.y) - 20;
      case "bottom":
        return Math.max(L.y, A.y) + 20;
    }
  }, "localTrackForSameSide"), ct = /* @__PURE__ */ a((L, B, A, G) => {
    const W = A === "left" || A === "top" ? -1 : 1, z = [tt(B, A, G), i[A]];
    for (const H of z) for (let Q = 0; Q <= 2; Q++) X(L, vo(B, A, G, H + W * 20 * Q));
  }, "addSameSideCandidates"), q = /* @__PURE__ */ a((L, B, A, G, W) => {
    for (const z of u(A)) for (const H of u(W)) X(L, [
      B,
      {
        x: z,
        y: B.y
      },
      {
        x: z,
        y: H
      },
      {
        x: G.x,
        y: H
      },
      G
    ]);
  }, "addHorizontalToVerticalCandidates"), ot = /* @__PURE__ */ a((L, B, A, G, W) => {
    for (const z of u(A)) for (const H of u(W)) X(L, [
      B,
      {
        x: B.x,
        y: z
      },
      {
        x: H,
        y: z
      },
      {
        x: H,
        y: G.y
      },
      G
    ]);
  }, "addVerticalToHorizontalCandidates"), lt = /* @__PURE__ */ a((L, B, A, G, W) => {
    const z = [...u("top"), ...u("bottom")];
    for (const H of u(A)) for (const Q of u(W)) for (const at of z) X(L, [
      B,
      {
        x: H,
        y: B.y
      },
      {
        x: H,
        y: at
      },
      {
        x: Q,
        y: at
      },
      {
        x: Q,
        y: G.y
      },
      G
    ]);
  }, "addHorizontalPairCandidates"), pt = /* @__PURE__ */ a((L, B, A, G, W) => {
    const z = [...u("left"), ...u("right")];
    for (const H of u(A)) for (const Q of u(W)) for (const at of z) X(L, [
      B,
      {
        x: B.x,
        y: H
      },
      {
        x: at,
        y: H
      },
      {
        x: at,
        y: Q
      },
      {
        x: G.x,
        y: Q
      },
      G
    ]);
  }, "addVerticalPairCandidates"), Ot = /* @__PURE__ */ a((L) => {
    const B = /* @__PURE__ */ new Set();
    return L.map((A) => It(A)).filter((A) => {
      const G = A.map((W) => `${W.x.toFixed(3)},${W.y.toFixed(3)}`).join("|");
      return B.has(G) || A.length < 2 ? !1 : (B.add(G), !0);
    });
  }, "dedupeCandidatePaths"), Kt = /* @__PURE__ */ a((L, B, A, G) => {
    const W = [], z = So(L, B, A, G, 20, et);
    z && X(W, z), B === G && ct(W, L, B, A);
    const H = K(B), Q = K(G);
    return H && !Q ? q(W, L, B, A, G) : !H && Q ? ot(W, L, B, A, G) : H ? lt(W, L, B, A, G) : pt(W, L, B, A, G), Ot(W);
  }, "buildCandidatesForSides"), kt = /* @__PURE__ */ a((L, B, A, G) => {
    const W = [...u("left"), ...u("right")], z = [...u("top"), ...u("bottom")];
    for (const H of s) {
      const Q = Ae(G, H), at = H === "top" || H === "bottom" ? u(H) : z;
      for (const Et of W) {
        K(H) && X(L, [
          B,
          A,
          {
            x: Et,
            y: A.y
          },
          {
            x: Et,
            y: Q.y
          },
          Q
        ]);
        for (const Nt of at) X(L, [
          B,
          A,
          {
            x: Et,
            y: A.y
          },
          {
            x: Et,
            y: Nt
          },
          {
            x: Q.x,
            y: Nt
          },
          Q
        ]);
      }
    }
  }, "addVerticalDepartureOuterTrackCandidates"), Bt = /* @__PURE__ */ a((L, B, A, G) => {
    const W = [...u("left"), ...u("right")], z = [...u("top"), ...u("bottom")];
    for (const H of s) {
      const Q = Ae(G, H), at = H === "left" || H === "right" ? u(H) : W;
      for (const Et of z) {
        K(H) || X(L, [
          B,
          A,
          {
            x: A.x,
            y: Et
          },
          {
            x: Q.x,
            y: Et
          },
          Q
        ]);
        for (const Nt of at) X(L, [
          B,
          A,
          {
            x: A.x,
            y: Et
          },
          {
            x: Nt,
            y: Et
          },
          {
            x: Nt,
            y: Q.y
          },
          Q
        ]);
      }
    }
  }, "addHorizontalDepartureOuterTrackCandidates"), nt = /* @__PURE__ */ a((L) => {
    const B = L.start, A = L.end, G = A ? o.get(A) : void 0;
    if (!B || !G) return [];
    const W = It(L.points ?? []);
    if (W.length < 4) return [];
    const z = W[0], H = W[1], Q = [];
    return zt(z, H, et) ? kt(Q, z, H, G) : _t(z, H, et) && Bt(Q, z, H, G), Q;
  }, "terminalPreservingOuterTrackCandidates"), it = /* @__PURE__ */ a((L) => {
    const B = L.start, A = L.end, G = B ? o.get(B) : void 0, W = A ? o.get(A) : void 0;
    if (!G || !W) return [];
    const z = [];
    for (const H of s) {
      const Q = Ae(G, H);
      for (const at of s) z.push(...Kt(Q, H, Ae(W, at), at));
    }
    return z.push(...nt(L)), z;
  }, "candidatePathsFor"), P = /* @__PURE__ */ a(() => new Map(f.map((L) => [L, yt(l(L))])), "currentSegmentsByEdge"), Y = /* @__PURE__ */ a((L, B, A, G) => {
    const W = /* @__PURE__ */ new Set();
    for (const z of f) {
      if (z === L) continue;
      const H = G.get(z) ?? yt(l(z));
      (A.some((Q) => H.some((at) => be(Q, at, 0.5) >= jt)) || v(B, l(z))) && W.add(z);
    }
    return W;
  }, "sharedTrackConflictsFor"), j = /* @__PURE__ */ a((L, B, A, G) => {
    const W = /* @__PURE__ */ new Set();
    return it(L).map((z) => me(It(z))).filter((z) => {
      if (k(L, z)) return !1;
      const H = z.map((Q) => `${Q.x.toFixed(3)},${Q.y.toFixed(3)}`).join("|");
      return W.has(H) || z.length < 2 ? !1 : (W.add(H), !0);
    }).map((z) => {
      const H = yt(z);
      let Q = 0;
      for (const at of f)
        at !== L && (Q += y(H, A.get(at) ?? yt(l(at))));
      return {
        candidate: z,
        candidateSegments: H,
        crossings: B.count - (G.get(L) ?? 0) + Q,
        bends: de(z, et),
        totalBends: de(z),
        length: C(z)
      };
    }).filter(({ crossings: z }) => z <= B.count).sort((z, H) => z.crossings - H.crossings || z.bends - H.bends || z.length - H.length).slice(0, 48).map((z) => ({
      path: z.candidate,
      segments: z.candidateSegments,
      sharedTrackConflicts: Y(L, z.candidate, z.candidateSegments, A),
      totalBends: z.totalBends,
      length: z.length
    }));
  }, "pairCandidatesFor"), J = /* @__PURE__ */ a((L, B, A, G, W, z) => {
    let H = 0;
    for (const at of L.pairs) (at.first === B || at.second === B || at.first === G || at.second === G) && (H += at.count);
    let Q = y(A.segments, W.segments);
    for (const at of f) {
      if (at === B || at === G) continue;
      const Et = z.get(at) ?? yt(l(at));
      Q += y(A.segments, Et) + y(W.segments, Et);
    }
    return L.count - H + Q;
  }, "pairCrossingCount"), rt = /* @__PURE__ */ a((L, B) => {
    for (const A of L.sharedTrackConflicts) if (A !== B) return !1;
    return !0;
  }, "conflictsOnlyWith"), gt = /* @__PURE__ */ a((L, B) => L.segments.some((A) => B.segments.some((G) => be(A, G, 0.5) >= jt)) || v(L.path, B.path), "candidatesShareTrack"), bt = /* @__PURE__ */ a((L, B, A, G) => rt(B, A.edge) && rt(G, L.edge) && !gt(B, G), "pairCandidatesAreCompatible"), ht = /* @__PURE__ */ a((L, B, A, G, W) => {
    const z = J(L.current, B.edge, A, G.edge, W, L.baseSegments);
    if (!(z >= L.current.count))
      return {
        replacements: /* @__PURE__ */ new Map([[B.edge, A.path], [G.edge, W.path]]),
        crossings: z,
        bends: L.currentBends - (L.baseBendsByEdge.get(B.edge) ?? 0) - (L.baseBendsByEdge.get(G.edge) ?? 0) + A.totalBends + W.totalBends,
        length: L.currentLength - (L.baseLengthByEdge.get(B.edge) ?? 0) - (L.baseLengthByEdge.get(G.edge) ?? 0) + A.length + W.length
      };
  }, "scorePairReplacement"), mt = /* @__PURE__ */ a((L, B) => L.crossings < B.crossings || L.crossings === B.crossings && (L.bends < B.bends || L.bends === B.bends && L.length < B.length), "pairScoreIsBetter"), oe = /* @__PURE__ */ a((L, B, A, G) => {
    let W = G;
    for (const z of B.candidates) for (const H of A.candidates) {
      if (!bt(B, z, A, H)) continue;
      const Q = ht(L, B, z, A, H);
      Q && mt(Q, W) && (W = Q);
    }
    return W;
  }, "bestScoreForOptionPair"), Se = /* @__PURE__ */ a((L) => {
    const B = S(), A = E(), G = P(), W = I(L), z = new Map(f.map((Gt) => [Gt, de(l(Gt))])), H = new Map(f.map((Gt) => [Gt, C(l(Gt))])), Q = /* @__PURE__ */ new Map(), at = g(L);
    for (const Gt of at) for (const ue of Gt) {
      if (Q.has(ue)) continue;
      const p = j(ue, L, G, W);
      p.length > 0 && Q.set(ue, {
        edge: ue,
        candidates: p
      });
    }
    let Et = {
      replacements: /* @__PURE__ */ new Map(),
      crossings: L.count,
      bends: B,
      length: A
    };
    const Nt = {
      current: L,
      currentBends: B,
      currentLength: A,
      baseBendsByEdge: z,
      baseLengthByEdge: H,
      baseSegments: G
    };
    for (const Gt of at) {
      const ue = new Set(Gt.filter((w) => L.edgeSet.has(w))), p = Gt.map((w) => Q.get(w)).filter((w) => !!w);
      for (let w = 0; w < p.length; w++) {
        const R = p[w];
        for (let T = w + 1; T < p.length; T++) {
          const F = p[T];
          !ue.has(R.edge) && !ue.has(F.edge) || (Et = oe(Nt, R, F, Et));
        }
      }
    }
    return Et.replacements.size > 0 ? Et.replacements : void 0;
  }, "bestPairedReplacement");
  for (let L = 0; L < 4; L++) {
    const B = b(), A = B.count;
    if (A === 0) return;
    let G, W, z = A, H = Number.POSITIVE_INFINITY;
    for (const at of B.edges) {
      const Et = de(l(at), et);
      for (const Nt of it(at)) {
        const Gt = k(at, Nt), ue = !Gt && O(at, Nt), p = x(B, at, Nt), w = de(Nt, et);
        Gt || ue || (p < A || p === A && w < Et) && (p > z || p === z && w >= H || (G = at, W = Nt, z = p, H = w));
      }
    }
    if (G && W) {
      G.points = W;
      continue;
    }
    const Q = Se(B);
    if (!Q) return;
    for (const [at, Et] of Q) at.points = Et;
  }
}
a(Ur, "resolveRenderedOrthogonalCrossings");
var Re = 1e-3, Ti = 8;
function jr(t, e) {
  const { nodeInfoById: n, realNodeRects: o } = Mn(e), r = [
    "top",
    "bottom",
    "left",
    "right"
  ], s = 20, i = {
    top: Math.min(...o.map((c) => c.rect.top)) - s,
    bottom: Math.max(...o.map((c) => c.rect.bottom)) + s,
    left: Math.min(...o.map((c) => c.rect.left)) - s,
    right: Math.max(...o.map((c) => c.rect.right)) + s
  }, f = /* @__PURE__ */ a((c, h, g, x) => {
    const I = [], C = So(c, h, g, x, s, Re);
    return C && I.push(C), h === x && I.push(vo(c, h, g, i[h])), I;
  }, "buildOrthogonalPathCandidates"), d = /* @__PURE__ */ a((c, h) => {
    for (let g = 0; g < c.length - 1; g++) if ($t(c[g], c[g + 1], o, h, 1)) return !0;
    return !1;
  }, "pathHitsNode"), u = /* @__PURE__ */ a((c, h, g = !1) => {
    let x = 0;
    const I = le(c, Re), C = h.start, S = h.end;
    for (const E of t) {
      if (E === h || E.isLayoutOnly) continue;
      const v = E.start, O = E.end;
      if (!g && C && S && (v === C || v === S || O === C || O === S)) continue;
      const k = E.points;
      if (!(!k || k.length < 2))
        for (const X of I) for (const K of le(k, Re)) {
          if (Co(X.a, X.b, K.a, K.b, Re, Re)) {
            x++;
            continue;
          }
          be(X, K, Re) >= Ti && x++;
        }
    }
    return x;
  }, "pathConflictCount"), l = 4, y = /* @__PURE__ */ a((c, h) => {
    const g = Math.abs(c.y - h.rect.top), x = Math.abs(c.y - h.rect.bottom), I = Math.abs(c.x - h.rect.left), C = Math.abs(c.x - h.rect.right);
    let S = "top", E = g;
    return x < E && (S = "bottom", E = x), I < E && (S = "left", E = I), C < E && (S = "right", E = C), S;
  }, "nearestSideOfRect"), m = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ a((c, h, g) => {
    const x = m.get(c) ?? [];
    x.push({
      side: h,
      edgeId: g
    }), m.set(c, x);
  }, "addFaceClaim");
  for (const c of t) {
    if (c.isLayoutOnly) continue;
    const h = c.points ?? [];
    if (h.length < 1) continue;
    const g = c.id ?? "", x = c.start, I = c.end;
    if (x) {
      const C = n.get(x);
      C && b(x, y(h[0], C), g);
    }
    if (I) {
      const C = n.get(I);
      C && b(I, y(h[h.length - 1], C), g);
    }
  }
  const M = /* @__PURE__ */ a((c, h, g) => m.get(c)?.some((x) => x.edgeId !== g && x.side === h) ?? !1, "faceIsClaimed");
  for (const c of t) {
    if (c.isLayoutOnly) continue;
    const h = c.points;
    if (!h || h.length < 2) continue;
    const g = de(h, Re);
    if (g < l) continue;
    const x = c.start, I = c.end;
    if (!x || !I) continue;
    const C = n.get(x), S = n.get(I);
    if (!C || !S) continue;
    const E = c.id ?? "", v = u(h, c, !0), O = u(h, c);
    let k, X = v, K = g;
    for (const tt of r) {
      if (M(x, tt, E)) continue;
      const ct = Ae(C, tt);
      for (const q of r) {
        if (M(I, q, E)) continue;
        const ot = Ae(S, q);
        for (const lt of f(ct, tt, ot, q)) {
          if (d(lt, [x, I])) continue;
          const pt = de(lt, Re);
          if (v > 0) {
            const Ot = u(lt, c, !0);
            if (Ot > X || Ot === X && pt >= K) continue;
            X = Ot, K = pt, k = lt;
            continue;
          }
          u(lt, c) > O || pt < K && (K = pt, k = lt);
        }
      }
    }
    if (k) {
      c.points = k;
      const tt = m.get(x);
      tt && m.set(x, tt.filter((q) => q.edgeId !== E));
      const ct = m.get(I);
      ct && m.set(I, ct.filter((q) => q.edgeId !== E)), b(x, y(k[0], C), E), b(I, y(k[k.length - 1], S), E);
    }
  }
}
a(jr, "simplifyDetouredEdges");
var ae = 1e-3, Uo = 10, tn = 7;
function to(t, e) {
  const n = e ? 0 : t.length - 1, o = e ? 1 : -1, r = t[n], s = t[n + o];
  if (!r || !s) return;
  const i = s.x - r.x, f = s.y - r.y;
  if (!(Math.abs(i) + Math.abs(f) < ae)) {
    if (Math.abs(f) <= ae) {
      const d = r.x + Math.sign(i) * Uo;
      return {
        left: Math.min(r.x, d),
        right: Math.max(r.x, d),
        top: r.y - tn,
        bottom: r.y + tn
      };
    }
    if (Math.abs(i) <= ae) {
      const d = r.y + Math.sign(f) * Uo;
      return {
        left: r.x - tn,
        right: r.x + tn,
        top: Math.min(r.y, d),
        bottom: Math.max(r.y, d)
      };
    }
    return {
      left: Math.min(r.x, s.x),
      right: Math.max(r.x, s.x),
      top: Math.min(r.y, s.y),
      bottom: Math.max(r.y, s.y)
    };
  }
}
a(to, "markerClearanceRectFor");
function Kr(t) {
  return {
    left: Math.min(t.left, t.right),
    right: Math.max(t.left, t.right),
    top: Math.min(t.top, t.bottom),
    bottom: Math.max(t.top, t.bottom)
  };
}
a(Kr, "normalizeRect");
function eo(t, e) {
  const n = It(e);
  return [to(n, !0), to(n, !1)].some((o) => o && an(t, Kr(o)));
}
a(eo, "labelOverlapsOwnMarker");
function Ge(t, e) {
  const n = [];
  for (const c of t) {
    if (c.isLayoutOnly) continue;
    const h = c.points;
    if (!(!h || h.length < 2))
      for (let g = 0; g < h.length - 1; g++) n.push({
        edgeId: c.id,
        p1: h[g],
        p2: h[g + 1]
      });
  }
  const o = [], r = [], s = xe([...e.values()]);
  for (const c of e.values()) {
    const h = c.isGroup;
    if (s.isLane(c.id)) {
      const x = ne(c);
      x && r.push({
        id: c.id,
        rect: x
      });
      continue;
    }
    if (h || c.isEdgeLabel) continue;
    const g = ne(c);
    g && o.push({
      nodeId: c.id,
      rect: g
    });
  }
  const i = 3, f = 1, d = 12, u = /* @__PURE__ */ a((c, h) => {
    const g = Xn(h, i);
    for (const { nodeId: x, rect: I } of o)
      if (x !== c && an(g, I))
        return !0;
    return !1;
  }, "labelOverlapsForeignNode"), l = /* @__PURE__ */ a((c, h) => {
    const g = Xn(h, i);
    for (const x of n)
      if (x.edgeId !== c && bn(x.p1, x.p2, g))
        return !0;
    return !1;
  }, "labelOverlapsForeignEdge"), y = /* @__PURE__ */ a((c, h, g) => u(c, g) || l(h, g), "labelOverlapsAnything"), m = [], b = /* @__PURE__ */ a((c) => {
    for (const { id: h, rect: g } of r) if (Mr(g, c)) return h;
  }, "findContainingLane"), M = /* @__PURE__ */ a((c, h) => m.some((g) => g.labelId !== c && an(h, g.rect)), "overlapsPlacedLabel");
  for (const c of t) {
    if (c.isLayoutOnly) continue;
    const h = c.labelNodeId;
    if (!h) continue;
    const g = e.get(h);
    if (!g) continue;
    const x = c.points;
    if (!x || x.length < 2) continue;
    const I = g.width ?? 0, C = g.height ?? 0;
    if (I <= 0 || C <= 0) continue;
    const S = [];
    for (let nt = 0; nt < x.length - 1; nt++) {
      const it = x[nt], P = x[nt + 1], Y = Math.abs(it.x - P.x), j = Math.abs(it.y - P.y);
      Y < ae && j < ae || Y >= ae && j >= ae || S.push({
        idx: nt,
        length: Y + j,
        orientation: Y >= ae ? "horizontal" : "vertical",
        midX: (it.x + P.x) / 2,
        midY: (it.y + P.y) / 2
      });
    }
    if (S.length === 0) continue;
    const E = S.length >= 3 ? S.filter((nt) => nt.idx > 0 && nt.idx < S.length - 1) : S, v = E.length > 0 ? E : S, O = I >= C ? "horizontal" : "vertical", k = /* @__PURE__ */ a((nt) => [...nt].sort((it, P) => {
      const Y = it.orientation === O;
      if (Y !== (P.orientation === O)) return Y ? -1 : 1;
      const j = it.length >= (it.orientation === "horizontal" ? I : C) + 2;
      return j !== P.length >= (P.orientation === "horizontal" ? I : C) + 2 ? j ? -1 : 1 : P.length - it.length;
    }), "rankSegments"), X = S[0], K = S[S.length - 1], tt = [
      0.5,
      0.25,
      0.75,
      0.05,
      0.95,
      0.15,
      0.85,
      0.1,
      0.9
    ], ct = /* @__PURE__ */ a((nt, it) => {
      const P = x[nt.idx], Y = x[nt.idx + 1];
      return {
        midX: P.x + (Y.x - P.x) * it,
        midY: P.y + (Y.y - P.y) * it
      };
    }, "anchorAtT"), q = /* @__PURE__ */ a((nt, it, P) => Math.min(P, Math.max(it, nt)), "clamp"), ot = /* @__PURE__ */ a((nt, it) => nt.midX >= it.left - ae && nt.midX <= it.right + ae && nt.midY >= it.top - ae && nt.midY <= it.bottom + ae, "pointInsideRectInclusive"), lt = /* @__PURE__ */ a((nt) => {
      const it = Ye(nt.midX, nt.midY, I, C), P = b(it);
      if (P) return {
        laneId: P,
        anchor: nt,
        rect: it
      };
      const Y = r.find(({ rect: mt }) => ot(nt, mt));
      if (!Y) return;
      const j = Y.rect.left + I / 2 + f, J = Y.rect.right - I / 2 - f, rt = Y.rect.top + C / 2 + f, gt = Y.rect.bottom - C / 2 - f;
      if (j > J || rt > gt) return;
      const bt = {
        midX: q(nt.midX, j, J),
        midY: q(nt.midY, rt, gt)
      }, ht = Ye(bt.midX, bt.midY, I, C);
      return ot(nt, ht) ? {
        laneId: Y.id,
        anchor: bt,
        rect: ht
      } : void 0;
    }, "placementForAnchor"), pt = /* @__PURE__ */ a((nt, it, P) => nt.orientation === "horizontal" ? Math.abs(it.midX - P.x) : Math.abs(it.midY - P.y), "distanceAlongSegment"), Ot = /* @__PURE__ */ a((nt, it) => {
      const P = (nt.orientation === "horizontal" ? I / 2 : C / 2) + d;
      if (nt === X) {
        const Y = x[nt.idx];
        if (pt(nt, it, Y) + ae < P) return !1;
      }
      if (nt === K) {
        const Y = x[nt.idx + 1];
        if (pt(nt, it, Y) + ae < P) return !1;
      }
      return !0;
    }, "labelClearsTerminalEndpoints"), Kt = /* @__PURE__ */ a((nt) => {
      const it = k(nt);
      for (const P of it) for (const Y of tt) {
        const j = ct(P, Y);
        if (!Ot(P, j)) continue;
        const J = lt(j);
        if (J && !eo(J.rect, x) && !M(h, J.rect) && !y(h, c.id, J.rect))
          return {
            laneId: J.laneId,
            anchor: J.anchor
          };
      }
    }, "tryPool"), kt = /* @__PURE__ */ a((nt, it, P = !1) => {
      const Y = k(nt);
      for (const j of Y) {
        const J = {
          midX: j.midX,
          midY: j.midY
        };
        if (it && !Ot(j, J)) continue;
        const rt = lt(J);
        if (rt && !eo(rt.rect, x) && !M(h, rt.rect) && !u(h, rt.rect) && (P || !l(c.id, rt.rect))) return {
          laneId: rt.laneId,
          anchor: rt.anchor
        };
      }
    }, "findLaneContainingFallback"), Bt = Kt(v) ?? (v.length < S.length ? Kt(S) : void 0) ?? kt(S, !0) ?? kt(S, !1) ?? kt(S, !1, !0);
    if (Bt) {
      g.x = Bt.anchor.midX, g.y = Bt.anchor.midY, g.parentId = Bt.laneId;
      const nt = Ye(Bt.anchor.midX, Bt.anchor.midY, I, C), it = m.findIndex((P) => P.labelId === h);
      it >= 0 ? m[it] = {
        labelId: h,
        rect: nt
      } : m.push({
        labelId: h,
        rect: nt
      });
    }
  }
}
a(Ge, "anchorLabelsToPolyline");
var Pn = 1e-6, jo = 4, Fi = 3;
function no(t, e, n, { cx: o, cy: r }, s, i) {
  const f = {
    x: o,
    y: r
  }, d = i === "x" ? "y" : "x", u = Math.sign(s[d] - f[d]);
  for (const l of t)
    if (!(l === e || l.isLayoutOnly || !l.points?.length) && [...l.end === n ? [l.points.at(-1)] : [], ...l.start === n ? [l.points[0]] : []].some((y) => Math.sign(y[d] - f[d]) === u && Math.abs(y[i] - s[i]) < Fo.MIN_ARROWHEAD_SPACING))
      return !0;
  return !1;
}
a(no, "crowdsFaceNeighbour");
function oo(t, e) {
  return t < e ? `${t}::${e}` : `${e}::${t}`;
}
a(oo, "pairKey");
function Zr(t, e) {
  const { nodeInfoById: n, realNodeRects: o } = Mn(e), r = /* @__PURE__ */ new Map();
  for (const i of e) {
    const f = i.id;
    if (!i.isGroup && i.isEdgeLabel) {
      r.set(f, {
        w: i.width ?? 0,
        h: i.height ?? 0
      });
      continue;
    }
  }
  const s = /* @__PURE__ */ a((i, f, d, u) => {
    const l = oo(f, d);
    let y = 0;
    const m = /* @__PURE__ */ a((b) => {
      if (!b) return;
      const M = r.get(b);
      if (!M) return;
      const c = u === "x" ? M.w / 2 : M.h / 2;
      c > y && (y = c);
    }, "consider");
    m(i.labelNodeId);
    for (const b of t) {
      if (b === i || b.isLayoutOnly) continue;
      const M = b.start, c = b.end;
      !M || !c || oo(M, c) === l && m(b.labelNodeId);
    }
    return y > 0 ? y + Fi : 0;
  }, "labelClearanceFor");
  for (const i of t) {
    if (i.isLayoutOnly || !Mo(i.points, Pn)) continue;
    const f = wo(i, n, Pn);
    if (!f) continue;
    const { srcId: d, dstId: u, srcInfo: l, dstInfo: y, collinearX: m, collinearY: b } = f;
    if (m === b) continue;
    let M, c;
    if (m) {
      const S = y.cy > l.cy;
      M = {
        x: l.cx,
        y: S ? l.rect.bottom : l.rect.top
      }, c = {
        x: y.cx,
        y: S ? y.rect.top : y.rect.bottom
      };
    } else {
      const S = y.cx > l.cx;
      M = {
        x: S ? l.rect.right : l.rect.left,
        y: l.cy
      }, c = {
        x: S ? y.rect.left : y.rect.right,
        y: y.cy
      };
    }
    if ($t(M, c, o, [d, u], 1)) continue;
    const h = m ? "x" : "y", g = s(i, d, u, h), x = g > jo ? g : jo, I = [
      0,
      x,
      -x
    ];
    let C;
    for (const S of I) {
      const E = { ...M }, v = { ...c };
      if (m) {
        if (E.x += S, v.x += S, E.x <= l.rect.left || E.x >= l.rect.right || v.x <= y.rect.left || v.x >= y.rect.right) continue;
      } else if (E.y += S, v.y += S, E.y <= l.rect.top || E.y >= l.rect.bottom || v.y <= y.rect.top || v.y >= y.rect.bottom) continue;
      if ($t(E, v, o, [d, u], 1) || cn(E, v, t, i, { epsilon: Pn })) continue;
      const O = [E, v];
      if (no(t, i, d, l, E, h) || no(t, i, u, y, v, h)) {
        C ?? (C = O);
        continue;
      }
      i.points = O, C = void 0;
      break;
    }
    C && (i.points = C);
  }
}
a(Zr, "straightenCollinearSiblingDetours");
function ro(t, e) {
  const { realNodeRects: n, labelNodeRects: o } = Me(e.values()), r = /* @__PURE__ */ a((c, h) => le(h, 1e-3).map((g) => ({
    ...g,
    edge: c,
    interior: g.index >= 1 && g.index <= h.length - 3
  })), "segmentsFor"), s = /* @__PURE__ */ a(() => {
    const c = [];
    for (const h of t) {
      if (h.isLayoutOnly) continue;
      const g = h.points;
      !g || g.length < 2 || c.push(...r(h, It(g)));
    }
    return c;
  }, "allSegments"), i = /* @__PURE__ */ a((c, h) => c.horizontal && h.horizontal ? se(c.a.x, c.b.x, h.a.x, h.b.x) >= 8 && Math.abs(c.a.y - h.a.y) < 7 : c.vertical && h.vertical ? se(c.a.y, c.b.y, h.a.y, h.b.y) >= 8 && Math.abs(c.a.x - h.a.x) < 7 : !1, "hasCrowdedParallelTrack"), f = /* @__PURE__ */ a((c, h) => {
    const g = c.start, x = c.end, I = r(c, h);
    if (I.length !== h.length - 1) return !1;
    const C = [g, x].filter((E) => !!E), S = c.labelNodeId ? [c.labelNodeId] : [];
    for (const E of I)
      if ($t(E.a, E.b, n, C, -2) || $t(E.a, E.b, o, S, -2)) return !1;
    for (const E of t) {
      if (E === c || E.isLayoutOnly) continue;
      const v = E.points;
      if (!(!v || v.length < 2)) {
        for (const O of I) for (const k of r(E, It(v)))
          if (i(O, k) || Ie(O.a, O.b, k.a, k.b, 1e-3)) return !1;
      }
    }
    return !0;
  }, "candidateIsSafe"), d = /* @__PURE__ */ a((c, h) => {
    const g = It(c.edge.points ?? []);
    if (g.length < 4 || c.index >= g.length - 1) return;
    const x = g.map((I) => ({ ...I }));
    if (c.horizontal)
      x[c.index].y += h, x[c.index + 1].y += h;
    else if (c.vertical)
      x[c.index].x += h, x[c.index + 1].x += h;
    else return;
    return r(c.edge, x).length === x.length - 1 ? x : void 0;
  }, "shiftedCandidate"), u = /* @__PURE__ */ a((c, h) => ({
    x: c.x ?? (h.left + h.right) / 2,
    y: c.y ?? (h.top + h.bottom) / 2
  }), "nodeCenter"), l = /* @__PURE__ */ a((c) => {
    const h = c.edge, g = It(h.points ?? []);
    if (g.length !== 4 || c.index !== 1) return;
    const x = h.start ? e.get(h.start) : void 0, I = h.end ? e.get(h.end) : void 0, C = x ? ne(x) : void 0, S = I ? ne(I) : void 0, E = g.slice(c.index + 2);
    if (!(!x || !I || !C || !S || E.length === 0))
      return {
        sourceCenter: u(x, C),
        targetCenter: u(I, S),
        sourceRect: C,
        tail: E
      };
  }, "sourceDetourContextFor"), y = /* @__PURE__ */ a((c, h, g, x, I, C) => {
    const S = x.y >= g.y, E = S ? I.bottom : I.top, v = E + (S ? 20 : -20);
    if (S && c.b.y <= v + 1e-3 || !S && c.b.y >= v - 1e-3) return;
    const O = c.a.x + h;
    return It([
      {
        x: g.x,
        y: E
      },
      {
        x: g.x,
        y: v
      },
      {
        x: O,
        y: v
      },
      {
        x: O,
        y: c.b.y
      },
      ...C
    ], 1e-3);
  }, "verticalSourceDetour"), m = /* @__PURE__ */ a((c, h, g, x, I, C) => {
    const S = x.x >= g.x, E = S ? I.right : I.left, v = E + (S ? 20 : -20);
    if (S && c.b.x <= v + 1e-3 || !S && c.b.x >= v - 1e-3) return;
    const O = c.a.y + h;
    return It([
      {
        x: E,
        y: g.y
      },
      {
        x: v,
        y: g.y
      },
      {
        x: v,
        y: O
      },
      {
        x: c.b.x,
        y: O
      },
      ...C
    ], 1e-3);
  }, "horizontalSourceDetour"), b = /* @__PURE__ */ a((c, h) => {
    const g = l(c);
    if (g) {
      if (c.vertical) return y(c, h, g.sourceCenter, g.targetCenter, g.sourceRect, g.tail);
      if (c.horizontal) return m(c, h, g.sourceCenter, g.targetCenter, g.sourceRect, g.tail);
    }
  }, "sourceDetourCandidate"), M = [
    -7,
    7,
    -14,
    14,
    -21,
    21
  ];
  for (let c = 0; c < 12; c++) {
    const h = s();
    let g = !1;
    for (let x = 0; x < h.length && !g; x++) for (let I = x + 1; I < h.length && !g; I++) {
      const C = h[x], S = h[I];
      if (C.edge === S.edge || !i(C, S)) continue;
      const E = [C, S].filter((v) => v.interior);
      for (const v of E) {
        for (const O of M) {
          const k = d(v, O);
          if (k && f(v.edge, k)) {
            v.edge.points = k, g = !0;
            break;
          }
          const X = b(v, O);
          if (X && f(v.edge, X)) {
            v.edge.points = X, g = !0;
            break;
          }
        }
        if (g) break;
      }
    }
    if (!g) return;
  }
}
a(ro, "nudgeSharedInteriorSubpaths");
var Xt = 1e-3, Ko = 2, In = /* @__PURE__ */ a((t) => t === "top" || t === "bottom" ? "x" : "y", "runsAlongFace");
function Jr(t, e, n) {
  const o = In(n), [r, s] = o === "x" ? [e.left, e.right] : [e.top, e.bottom];
  return {
    top: e.top - t.y,
    bottom: t.y - e.bottom,
    left: e.left - t.x,
    right: t.x - e.right
  }[n] > -Xt && t[o] >= r - Xt && t[o] <= s + Xt;
}
a(Jr, "endpointThroughFace");
function mn(t, e, n) {
  const o = t.node.id;
  return n.every((r) => {
    if (r === e || r.isLayoutOnly) return !0;
    const s = r.points ?? [];
    return [[r.start, s.at(0)], [r.end, s.at(-1)]].every(([i, f]) => i !== o || !f || !Jr(f, t.rect, t.side));
  });
}
a(mn, "faceIsOwn");
function so(t, e) {
  const n = le(e, Xt);
  return le(t, Xt).reduce((o, r) => o + n.filter((s) => Ie(r.a, r.b, s.a, s.b, Xt)).length, 0);
}
a(so, "strictCrossings");
function Qr(t, e) {
  const n = le(e, Xt);
  return le(t, Xt).some((o) => n.some((r) => Eo(o.a, o.b, r.a, r.b, Xt)));
}
a(Qr, "overlapsAny");
function Bo(t, e, n, o) {
  const r = Fo.ROUTE_TOUCH_TOLERANCE;
  return o.every((s) => {
    const i = It(s.points ?? [], Xt);
    return s === t || s.isLayoutOnly || i.length < 2 ? !0 : !Qr(n, i) && so(n, i) <= so(e, i) && (!sn(n, i, r) || sn(e, i, r));
  });
}
a(Bo, "clearOfOtherEdges");
function Po(t, e, n) {
  const o = t.labelNodeId, r = [t.start, t.end].filter((i) => !!i), s = le(e, Xt);
  return s.every((i) => {
    const f = i.index === 0 || i.index === s.length - 1 ? r : [];
    return !$t(i.a, i.b, n.realNodeRects, f, Ko) && !$t(i.a, i.b, n.labelNodeRects, o ? [o] : [], Ko);
  });
}
a(Po, "clearOfNodes");
var Zo = 1;
function io(t) {
  const e = t && !t.isGroup ? ne(t) : void 0;
  return t && e ? {
    node: t,
    rect: e,
    cx: t.x ?? 0,
    cy: t.y ?? 0
  } : void 0;
}
a(io, "placed");
function qr(t, e) {
  const n = e.rect.top > t.rect.bottom;
  if (!n && e.rect.bottom >= t.rect.top) return;
  const [o, r] = n ? ["bottom", "top"] : ["top", "bottom"];
  return {
    from: {
      node: t.node,
      rect: t.rect,
      side: o
    },
    to: {
      node: e.node,
      rect: e.rect,
      side: r
    },
    points: [{
      x: t.cx,
      y: n ? t.rect.bottom : t.rect.top
    }, {
      x: t.cx,
      y: n ? e.rect.top : e.rect.bottom
    }]
  };
}
a(qr, "verticalLine");
function ts(t, e) {
  const n = e.rect.left > t.rect.right;
  if (!n && e.rect.right >= t.rect.left) return;
  const [o, r] = n ? ["right", "left"] : ["left", "right"];
  return {
    from: {
      node: t.node,
      rect: t.rect,
      side: o
    },
    to: {
      node: e.node,
      rect: e.rect,
      side: r
    },
    points: [{
      x: n ? t.rect.right : t.rect.left,
      y: t.cy
    }, {
      x: n ? e.rect.left : e.rect.right,
      y: t.cy
    }]
  };
}
a(ts, "horizontalLine");
function es(t, e) {
  const n = io(e.get(t.start ?? "")), o = io(e.get(t.end ?? ""));
  if (!(!n || !o || n.node === o.node))
    return n.node.parentId === o.node.parentId ? void 0 : [n, o];
}
a(es, "crossGroupPair");
function ns(t, e) {
  const n = es(t, e);
  if (!n) return;
  const [o, r] = n;
  return Math.abs(o.cx - r.cx) <= Zo ? qr(o, r) : Math.abs(o.cy - r.cy) <= Zo ? ts(o, r) : void 0;
}
a(ns, "straightLineFor");
var Bi = /* @__PURE__ */ a((t, e) => t.length === e.length && t.every((n, o) => Math.abs(n.x - e[o].x) < Xt && Math.abs(n.y - e[o].y) < Xt), "isAlready");
function os(t, e, n, o, r) {
  return mn(e.from, t, o) && mn(e.to, t, o) && Po(t, e.points, r) && Bo(t, n, e.points, o);
}
a(os, "lineIsClear");
function rs(t, e, n, o) {
  const r = ns(t, n), s = It(t.points ?? [], Xt);
  return !r || s.length < 2 || Bi(s, r.points) || !os(t, r, s, e, o) ? !1 : (t.points = r.points, !0);
}
a(rs, "straighten");
function ss(t, e) {
  const n = Me(e.values());
  let o = !1;
  for (const r of t) !r.isLayoutOnly && rs(r, t, e, n) && (o = !0);
  return o;
}
a(ss, "straightenAlignedCrossLaneEdges");
var Pi = /* @__PURE__ */ new Set([
  "question",
  "diamond",
  "diam",
  "decision"
]), Ai = /* @__PURE__ */ a((t) => Pi.has(t.shape ?? ""), "isDiamond"), We = /* @__PURE__ */ a((t, e) => Math.abs(t - e) < Xt, "near"), is = /* @__PURE__ */ a((t, e, n) => t >= e - Xt && t <= n + Xt, "within");
function as(t, e, n) {
  if (!(!St(t, e, Xt) || !is(t.x, n.left, n.right)))
    return We(t.y, n.bottom) && e.y > t.y ? "bottom" : We(t.y, n.top) && e.y < t.y ? "top" : void 0;
}
a(as, "verticalLegFace");
function cs(t, e, n) {
  if (!(!wt(t, e, Xt) || !is(t.y, n.top, n.bottom)))
    return We(t.x, n.right) && e.x > t.x ? "right" : We(t.x, n.left) && e.x < t.x ? "left" : void 0;
}
a(cs, "horizontalLegFace");
var ki = /* @__PURE__ */ a((t, e, n) => as(t, e, n) ?? cs(t, e, n), "faceOfLeg");
function fs(t, e, n, o) {
  const r = ki(o[0], o[1], n);
  if (!r) return;
  const s = In(r);
  return We(o[1][s], o[2][s]) ? void 0 : {
    edge: t,
    node: e,
    rect: n,
    side: r,
    route: o
  };
}
a(fs, "terminalFrom");
var $i = /* @__PURE__ */ a((t, e) => (e ? t.start : t.end) ?? "", "endpointId");
function ds(t, e, n) {
  const o = It(t.points ?? [], Xt), r = n.get($i(t, e)), s = r ? ne(r) : void 0;
  if (!(!r || !s || o.length < 3))
    return fs(t, r, s, e ? o : o.reverse());
}
a(ds, "terminalAt");
function ls({ node: t, rect: e, side: n, route: o }) {
  const r = In(n), s = (r === "x" ? t.x : t.y) ?? 0, i = o[0][r];
  if (Math.abs(i - s) < Xt) return;
  if (Ai(t)) return s;
  const [f, d] = r === "x" ? [e.left, e.right] : [e.top, e.bottom];
  return Math.min(i - f, d - i) <= Yn + Xt ? s : void 0;
}
a(ls, "alignedCoord");
function us(t, e, n, o) {
  const r = ls(t);
  if (r === void 0 || !mn(t, t.edge, e)) return !1;
  const s = In(t.side), [i, f, ...d] = t.route, u = me(It([
    {
      ...i,
      [s]: r
    },
    {
      ...f,
      [s]: r
    },
    ...d
  ], Xt)), l = o ? t.route : [...t.route].reverse(), y = o ? u : [...u].reverse();
  return !Po(t.edge, y, n) || !Bo(t.edge, l, y, e) ? !1 : (t.edge.points = y, !0);
}
a(us, "alignTerminal");
function hs(t, e) {
  const n = Me(e.values());
  let o = !1;
  for (const r of t)
    if (!r.isLayoutOnly)
      for (const s of [!0, !1]) {
        const i = ds(r, s, e);
        i && us(i, t, n, s) && (o = !0);
      }
  return o;
}
a(hs, "alignTerminalLegsToPorts");
function gs(t, e, n, o) {
  const r = e.x - t.x, s = e.y - t.y, i = o.x - n.x, f = o.y - n.y, d = r * f - s * i;
  if (Math.abs(d) < 1e-10) return !1;
  const u = n.x - t.x, l = n.y - t.y, y = (u * f - l * i) / d, m = (u * s - l * r) / d, b = 0.01;
  return y > b && y < 0.99 && m > b && m < 0.99;
}
a(gs, "segmentsIntersect");
function ps(t) {
  const e = t.nodes ?? [], n = t.edges ?? [], o = [];
  if (!n.length || !e.length) return o;
  const r = Ir(e), s = [];
  for (const f of n) {
    if (f.isLayoutOnly) continue;
    const d = f.points;
    if (!d || d.length < 2) continue;
    const u = f.start, l = f.end, y = f.labelNodeId, m = f.id ?? `${u}->${l}`;
    for (const b of r)
      if (!(b.nodeId === u || b.nodeId === l) && !(y && b.nodeId === y)) {
        for (let M = 0; M < d.length - 1; M++) if (bn(d[M], d[M + 1], b, -1)) {
          o.push({
            type: "edge-node-overlap",
            edgeId: m,
            targetId: b.nodeId,
            detail: `segment ${M} passes through node "${b.nodeId}"`
          });
          break;
        }
      }
    for (let b = 0; b < d.length - 1; b++) s.push({
      edgeId: m,
      start: u,
      end: l,
      p1: d[b],
      p2: d[b + 1]
    });
  }
  const i = /* @__PURE__ */ new Set();
  for (let f = 0; f < s.length; f++) for (let d = f + 1; d < s.length; d++) {
    const u = s[f], l = s[d];
    if (u.edgeId !== l.edgeId && !(u.start === l.start || u.start === l.end || u.end === l.start || u.end === l.end) && gs(u.p1, u.p2, l.p1, l.p2)) {
      const y = u.edgeId < l.edgeId ? `${u.edgeId}|${l.edgeId}` : `${l.edgeId}|${u.edgeId}`;
      i.has(y) || (i.add(y), o.push({
        type: "edge-edge-crossing",
        edgeId: u.edgeId,
        targetId: l.edgeId,
        detail: `edges "${u.edgeId}" and "${l.edgeId}" cross`
      }));
    }
  }
  if (o.length > 0) {
    const f = o.filter((u) => u.type === "edge-node-overlap").length, d = o.filter((u) => u.type === "edge-edge-crossing").length;
    De.warn(`[SWIMLANE_VALIDATE] ${o.length} issue(s) detected: ${f} edge-node overlap(s), ${d} edge crossing(s)`);
    for (const u of o) De.warn(`[SWIMLANE_VALIDATE]   ${u.type}: ${u.detail}`);
  }
  return o;
}
a(ps, "validateSwimlanesLayout");
function ms(t, e) {
  const n = ss(t, e);
  (hs(t, e) || n) && (Ge(t, e), hn(t, e));
}
a(ms, "alignTerminalLegsAndRefresh");
function xs(t, e) {
  const n = t.nodes ?? [], o = t.edges ?? [], r = n.filter((f) => !f.isGroup);
  if ((e === "LR" || e === "RL") && r.length > 0 && !Yr(t, e) || e === "BT" && r.length > 0 && !Ar(t)) return;
  for (const f of o) {
    if (f.isLayoutOnly) continue;
    const d = f.points;
    !d || d.length < 2 || (f.points = me(fn(d)));
  }
  jr(o, n), Zr(o, n), _r(o, n);
  const s = /* @__PURE__ */ new Map();
  for (const f of n) s.set(String(f.id), f);
  Ge(o, s), Cr(o, s), zr(o, s), ro(o, s), Zn(o, s), Dr(o, s), Jn(o, s), Hr(o, s);
  const i = /* @__PURE__ */ a(() => {
    Ur(o, s), Zn(o, s), Vr(o, s), Wr(o, s), Ge(o, s), hn(o, s), Jn(o, s), Ge(o, s), hn(o, s);
  }, "finalizeRenderedEdges");
  i(), ro(o, s), i(), ms(o, s), Qn(o, s, e), qn(o, s, e), Qn(o, s, e), qn(o, s, e);
}
a(xs, "postProcessSwimlaneLayout");
function Te(t) {
  const e = new Map(t.nodeById), n = /* @__PURE__ */ new Set(), o = [];
  for (const r of t.edges) {
    if (!e.has(r.src) || !e.has(r.dst)) continue;
    const s = `${r.id}:${r.src}->${r.dst}`;
    n.has(s) || (n.add(s), o.push(r));
  }
  return {
    nodes: [...e.keys()],
    edges: o,
    layout: t.layout,
    nodeById: e
  };
}
a(Te, "normalizeGraph");
function Ao(t, e) {
  return t.edges.filter((n) => n.dst === e);
}
a(Ao, "incoming");
function ys(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t.nodes) e.set(n, []);
  for (const n of t.edges) e.get(n.src).push(n.dst);
  return e;
}
a(ys, "buildSuccessorMap");
function ko(t) {
  const e = ys(t);
  for (const n of e.values()) n.sort((o, r) => o.localeCompare(r));
  return e;
}
a(ko, "buildSortedSuccessorMap");
function Sn(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t.nodes) e.set(n, 0);
  for (const n of t.edges) e.set(n.dst, (e.get(n.dst) ?? 0) + 1);
  return e;
}
a(Sn, "buildInDegreeMap");
function $o(t, e) {
  const n = [...e.entries()].filter(([, f]) => f === 0).map(([f]) => f).sort((f, d) => f.localeCompare(d)), o = new Set(t.edges.flatMap((f) => [f.src, f.dst])), r = /* @__PURE__ */ a((f) => !o.has(f) && !t.nodeById.get(f)?.isGroup, "isUnconnected"), s = [...e.keys()].filter((f) => e.get(f) === 0 && r(f));
  let i = 0;
  return n.map((f) => r(f) ? s[i++] : f);
}
a($o, "sortedZeroInDegreeNodes");
function vn(t, e = () => !0) {
  const n = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  for (const r of t.nodes)
    n.set(r, []), o.set(r, []);
  for (const r of t.edges)
    e(r) && (o.get(r.src).push(r.dst), n.get(r.dst).push(r.src));
  return {
    preds: n,
    succs: o
  };
}
a(vn, "buildPredecessorSuccessorMaps");
function Xo(t, e, n, o) {
  let r = 0;
  for (const i of t.nodes)
    o?.skipGroups && t.nodeById.get(i)?.isGroup || (r = Math.max(r, n[i] ?? 0));
  const s = Array.from({ length: r + 1 }, () => []);
  for (const i of e)
    o?.skipGroups && t.nodeById.get(i)?.isGroup || s[Math.max(0, n[i] ?? 0)].push(i);
  return s;
}
a(Xo, "buildLayersFromRanks");
function Ue(t) {
  const e = Sn(t), n = $o(t, e), o = [], r = ko(t);
  for (; n.length; ) {
    const s = n.shift();
    o.push(s);
    for (const i of r.get(s) ?? [])
      if (e.set(i, (e.get(i) ?? 0) - 1), (e.get(i) ?? 0) === 0) {
        let f = 0;
        for (; f < n.length && n[f] < i; ) f++;
        n.splice(f, 0, i);
      }
  }
  return o.length === t.nodes.length ? o : null;
}
a(Ue, "topoSortIfAcyclic");
function _e(t) {
  const e = /* @__PURE__ */ new Map();
  let n = 0;
  for (const o of t)
    e.set(o, n), n++;
  return e;
}
a(_e, "buildLayerIndex");
function No(t) {
  const e = new Array(t.length), n = /* @__PURE__ */ a((o, r) => {
    if (r - o <= 1) return 0;
    const s = o + r >> 1;
    let i = n(o, s) + n(s, r), f = o, d = s, u = o;
    for (; f < s || d < r; ) d >= r || f < s && t[f] <= t[d] ? e[u++] = t[f++] : (e[u++] = t[d++], i += s - f);
    for (let l = o; l < r; l++) t[l] = e[l];
    return i;
  }, "count");
  return n(0, t.length);
}
a(No, "countInversions");
function bs(t) {
  const e = Te(t), n = /* @__PURE__ */ new Map();
  for (const l of e.nodes) n.set(l, []);
  for (const l of e.edges) n.get(l.src).push(l);
  for (const l of n.values()) l.sort((y, m) => y.dst === m.dst ? y.id.localeCompare(m.id) : y.dst.localeCompare(m.dst));
  const o = /* @__PURE__ */ Object.create(null);
  for (const l of e.nodes) o[l] = 0;
  const r = [], s = /* @__PURE__ */ a((l) => {
    o[l] = 1;
    for (const y of n.get(l) ?? []) {
      const m = y.dst;
      o[m] === 0 ? s(m) : o[m] === 1 && r.push(y);
    }
    o[l] = 2;
  }, "dfs"), i = Sn(e), f = [...e.nodes.filter((l) => (i.get(l) ?? 0) === 0), ...e.nodes.filter((l) => (i.get(l) ?? 0) !== 0)];
  for (const l of f) o[l] === 0 && s(l);
  const d = new Set(r.map((l) => `${l.id}:${l.src}->${l.dst}`)), u = e.edges.map((l) => d.has(`${l.id}:${l.src}->${l.dst}`) ? {
    id: l.id,
    src: l.dst,
    dst: l.src,
    weight: l.weight,
    ref: l.ref
  } : l);
  return {
    acyclic: {
      nodes: [...e.nodes],
      edges: u,
      layout: e.layout,
      nodeById: new Map(e.nodeById)
    },
    reversed: r
  };
}
a(bs, "removeCycles_DFS");
function Ms(t) {
  const e = xe(t.layout.nodes ?? []), n = /* @__PURE__ */ new Map();
  for (const o of t.nodes) n.set(o, e.laneIdOf(o));
  return n;
}
a(Ms, "buildTopLaneMap");
function ve(t) {
  const e = Ms(t);
  return (n) => e.get(n) ?? null;
}
a(ve, "createTopLaneResolver");
function wn(t) {
  const e = t.layout.nodes ?? [], n = xe(e), o = e.filter((i) => n.isLane(i.id)), r = o.filter((i) => nn(i) !== void 0);
  if (r.length > 0 && r.length === o.length) return [...r].sort((i, f) => (nn(i) ?? 0) - (nn(f) ?? 0)).map((i) => i.id);
  if (!n.hasPools) return [...new Set(o.map((i) => i.id))].reverse();
  const s = [];
  for (const i of e)
    i.parentId || (n.isPool(i.id) ? s.push(...n.lanesByPool.get(i.id) ?? []) : n.isLane(i.id) && s.push(i.id));
  return [...new Set(s)].reverse();
}
a(wn, "buildTopLaneOrder");
function Yo(t, e) {
  const n = wn(t);
  if (!e || e.length === 0) return n;
  const o = new Set(n), r = /* @__PURE__ */ new Set(), s = [];
  for (const i of e)
    !o.has(i) || r.has(i) || (r.add(i), s.push(i));
  for (const i of n)
    r.has(i) || s.push(i);
  return s;
}
a(Yo, "resolveTopLaneOrder");
function Is(t, e) {
  const n = Te(t), o = e?.laneOf ?? (() => null), r = e?.rankHint, { preds: s } = vn(n);
  for (const S of s.values()) S.sort((E, v) => E.localeCompare(v));
  const i = Ue(n) ?? [...n.nodes].sort((S, E) => S.localeCompare(E)), f = /* @__PURE__ */ new Map();
  for (const [S, E] of i.entries()) f.set(E, S);
  const d = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map();
  for (const S of n.nodes) u.set(S, []);
  for (const S of i) {
    const E = (s.get(S) ?? []).filter((v) => d.has(v));
    if (E.length > 0) {
      const v = Ss(S, E, {
        laneOf: o,
        rankHint: r,
        topoIndex: f
      });
      d.set(S, v), u.get(v).push(S);
    } else d.has(S) || d.set(S, null);
  }
  for (const S of n.nodes) d.has(S) || d.set(S, null);
  const l = /* @__PURE__ */ new Set();
  for (const S of n.nodes) (d.get(S) ?? null) === null && l.add(S);
  const y = [...l].sort((S, E) => {
    const v = f.get(S) ?? 0, O = f.get(E) ?? 0;
    return v === O ? S.localeCompare(E) : v - O;
  }), m = vs(n), b = /* @__PURE__ */ new Map();
  for (const [S, E] of m.entries()) b.set(S, [...E].sort((v, O) => v.localeCompare(O)));
  const M = ws(b), c = Cs(b), h = /* @__PURE__ */ new Map();
  for (const S of n.nodes) h.set(S, []);
  for (const S of c) for (const E of S.nodes) {
    const v = h.get(E);
    v ? v.push(S.id) : h.set(E, [S.id]);
  }
  const g = [], x = [], I = /* @__PURE__ */ new Set(), C = /* @__PURE__ */ a((S) => {
    if (!I.has(S)) {
      I.add(S), g.push(S);
      for (const E of u.get(S) ?? []) C(E);
      x.push(S);
    }
  }, "walk");
  for (const S of y) C(S);
  for (const S of i) C(S);
  return {
    parent: d,
    children: u,
    roots: y,
    componentOf: M,
    blocks: c,
    nodeBlocks: h,
    adjacency: b,
    preorder: g,
    postorder: x,
    topologicalOrder: i
  };
}
a(Is, "buildDrivingTree");
function Ss(t, e, n) {
  const o = n.laneOf(t);
  return [...e].sort((r, s) => {
    const i = n.laneOf(r), f = n.laneOf(s), d = i != null && i === o;
    if (d !== (f != null && f === o)) return d ? -1 : 1;
    const u = n.rankHint?.[r], l = n.rankHint?.[s];
    if (u != null && l != null && u !== l) return l - u;
    const y = n.topoIndex.get(r) ?? 0, m = n.topoIndex.get(s) ?? 0;
    return y !== m ? y - m : r.localeCompare(s);
  })[0];
}
a(Ss, "chooseParent");
function vs(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t.nodes) e.set(n, /* @__PURE__ */ new Set());
  for (const n of t.edges)
    e.get(n.src).add(n.dst), e.get(n.dst).add(n.src);
  return e;
}
a(vs, "buildAdjacency");
function ws(t) {
  const e = /* @__PURE__ */ new Map();
  let n = 0;
  for (const o of t.keys()) {
    if (e.has(o)) continue;
    const r = [o];
    for (; r.length > 0; ) {
      const s = r.pop();
      if (!e.has(s)) {
        e.set(s, n);
        for (const i of t.get(s) ?? []) e.has(i) || r.push(i);
      }
    }
    n++;
  }
  return e;
}
a(ws, "assignComponents");
function Cs(t) {
  const e = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), o = [], r = [];
  let s = 0;
  const i = /* @__PURE__ */ a((f, d) => {
    e.set(f, ++s), n.set(f, s);
    for (const u of t.get(f) ?? [])
      u !== d && (e.has(u) ? (e.get(u) ?? 0) < (e.get(f) ?? 0) && (o.push([f, u]), n.set(f, Math.min(n.get(f) ?? s, e.get(u) ?? s))) : (o.push([f, u]), i(u, f), n.set(f, Math.min(n.get(f) ?? s, n.get(u) ?? s)), (n.get(u) ?? 0) >= (e.get(f) ?? 0) && r.push(Es(f, u, o, r.length))));
  }, "visit");
  for (const f of t.keys()) e.has(f) || i(f, null);
  return r;
}
a(Cs, "computeBlocks");
function Es(t, e, n, o) {
  const r = [], s = /* @__PURE__ */ new Set();
  for (; n.length > 0; ) {
    const i = n.pop();
    if (r.push(i), s.add(i[0]), s.add(i[1]), i[0] === t && i[1] === e || i[0] === e && i[1] === t) break;
  }
  return {
    id: o,
    edges: r,
    nodes: [...s]
  };
}
a(Es, "popBlock");
function Os(t, e, n) {
  const o = [...t.nodes], r = /* @__PURE__ */ new Map();
  for (const [x, I] of o.entries()) r.set(I, x);
  const s = o.length, i = new Array(s).fill(-1), f = new Array(s).fill(0), d = [], u = /* @__PURE__ */ new Set();
  for (const x of o) {
    const I = n.parent.get(x) ?? null, C = r.get(x);
    C != null && I == null && (i[C] = -1, f[C] = 0, u.has(x) || (u.add(x), d.push(x)));
  }
  for (; d.length > 0; ) {
    const x = d.shift(), I = r.get(x);
    if (I == null) continue;
    const C = n.children.get(x) ?? [];
    for (const S of C) {
      if (u.has(S)) continue;
      const E = r.get(S);
      E != null && (i[E] = I, f[E] = f[I] + 1, u.add(S), d.push(S));
    }
  }
  for (const x of o) {
    if (u.has(x)) continue;
    const I = r.get(x);
    I != null && (i[I] = -1, f[I] = 0, u.add(x));
  }
  const l = Math.max(1, Math.ceil(Math.log2(Math.max(1, s))) + 1), y = Array.from({ length: l }, () => new Array(s).fill(-1));
  for (let x = 0; x < s; x++) y[0][x] = i[x];
  for (let x = 1; x < l; x++) for (let I = 0; I < s; I++) {
    const C = y[x - 1][I];
    y[x][I] = C === -1 ? -1 : y[x - 1][C];
  }
  const m = /* @__PURE__ */ a((x, I) => {
    if (x === -1 || I === -1) return -1;
    f[x] < f[I] && ([x, I] = [I, x]);
    const C = f[x] - f[I];
    for (let S = 0; S < l; S++) if (C >> S & 1 && (x = y[S][x], x === -1))
      return -1;
    if (x === I) return x;
    for (let S = l - 1; S >= 0; S--) {
      const E = y[S][x], v = y[S][I];
      E === -1 || v === -1 || E !== v && (x = E, I = v);
    }
    return y[0][x];
  }, "lcaIndex"), b = Array.from({ length: s }, () => /* @__PURE__ */ new Map());
  for (const x of t.edges) {
    let I = x.src, C = x.dst, S = e[I], E = e[C];
    if (S == null || E == null || (S > E && ([I, C] = [C, I], [S, E] = [E, S]), S == null || E == null || S === E)) continue;
    const v = r.get(I), O = r.get(C);
    if (v == null || O == null) continue;
    const k = m(v, O);
    if (k === -1) continue;
    const X = b[k];
    for (let K = S; K < E; K++) X.set(K, (X.get(K) ?? 0) + 1);
  }
  const M = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ a((x, I) => {
    if (I.size !== 0)
      for (const [C, S] of I) x.set(C, (x.get(C) ?? 0) + S);
  }, "mergeInto"), h = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ a((x) => {
    const I = r.get(x);
    h.add(x);
    const C = I == null ? void 0 : b[I], S = C ? new Map(C) : /* @__PURE__ */ new Map(), E = n.children.get(x) ?? [];
    for (const v of E) {
      const O = g(v), k = e[x];
      if (k != null) {
        let X = M.get(x);
        X || (X = /* @__PURE__ */ new Map(), M.set(x, X));
        let K = O.get(k) ?? 0;
        const tt = e[v];
        tt != null && tt > k && (K += 1), X.set(v, K);
      }
      c(S, O);
    }
    return S;
  }, "dfs");
  for (const x of n.roots) h.has(x) || g(x);
  for (const x of o) h.has(x) || g(x);
  return M;
}
a(Os, "computeSubtreeCrossCounts");
function Ls(t, e, n) {
  const o = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ a((s) => {
    let i = n[s] ?? 0;
    const f = [...e.get(s) ?? []];
    f.sort(_o(n));
    for (const d of f) {
      r(d);
      const u = o.get(d);
      u != null && (i = Math.min(i, u));
    }
    o.set(s, i);
  }, "annotate");
  for (const s of t) r(s);
  return o;
}
a(Ls, "annotateMinimumLayers");
function _o(t) {
  return (e, n) => {
    const o = t[e] ?? 0, r = t[n] ?? 0;
    return o === r ? e.localeCompare(n) : o - r;
  };
}
a(_o, "compareByRankThenId");
function Rs(t, e, n, o) {
  let r = 0;
  for (const d of e) {
    const u = n[d] ?? 0;
    u > r && (r = u);
  }
  const s = Array.from({ length: r + 1 }, () => []), i = /* @__PURE__ */ new Set(), f = /* @__PURE__ */ a((d) => {
    if (i.has(d)) return;
    i.add(d);
    const u = n[d] ?? 0;
    s[u] || (s[u] = []), s[u].push(d);
    for (const l of o(d)) f(l);
  }, "emit");
  for (const d of t) f(d);
  for (const d of e) if (!i.has(d)) {
    const u = n[d] ?? 0;
    s[u] || (s[u] = []), s[u].push(d), i.add(d);
  }
  return s;
}
a(Rs, "emitNodesInTreeOrder");
function Ts(t) {
  const e = [];
  for (const n of t) {
    const o = /* @__PURE__ */ new Set(), r = [];
    for (const s of n)
      o.has(s) || (o.add(s), r.push(s));
    e.push(r);
  }
  return e;
}
a(Ts, "deduplicateLayers");
function Fs(t, e, n, o) {
  return (r) => {
    const s = t.get(r) ?? [];
    if (s.length === 0) return [];
    const i = e[r] ?? 0, f = [], d = [], u = n.get(r);
    for (const l of s) {
      const y = o.get(l) ?? i;
      y > i ? f.push({
        child: l,
        min: y
      }) : d.push(l);
    }
    return f.sort((l, y) => l.min === y.min ? l.child.localeCompare(y.child) : l.min - y.min), d.sort((l, y) => {
      const m = u?.get(l) ?? 0, b = u?.get(y) ?? 0;
      if (m !== b) return m - b;
      const M = o.get(l) ?? i, c = o.get(y) ?? i;
      return M !== c ? M - c : l.localeCompare(y);
    }), [...f.map((l) => l.child), ...d];
  };
}
a(Fs, "createChildOrderer");
function xn(t, e, n) {
  const o = Is(t, {
    rankHint: e,
    laneOf: n
  }), { children: r, roots: s } = o;
  for (const l of t.nodes) r.has(l) || r.set(l, []);
  const i = Os(t, e, o), f = [...s].sort(_o(e)), d = Fs(r, e, i, Ls(f, r, e));
  let u = Rs(f, t.nodes, e, d);
  return u = Ts(u), u;
}
a(xn, "buildMultitreeLayerOrder");
function Bs(t, e, n) {
  const o = new Set(t), r = new Set(e), s = _e(e), i = [];
  for (const f of n) o.has(f.src) && r.has(f.dst) && i.push(s.get(f.dst));
  return No(i);
}
a(Bs, "countCrossingsBetweenAdjacent");
function ao(t, e, n) {
  const o = [];
  for (const s of e) {
    const i = n[s.src], f = n[s.dst];
    if (i == null || f == null || i === f) continue;
    let d = s.src, u = s.dst, l = i, y = f;
    i > f && (d = s.dst, u = s.src, l = f, y = i);
    for (let m = l; m < y; m++) o.push({
      id: `${s.id}@${m}`,
      src: d,
      dst: u,
      ref: s.ref
    });
  }
  let r = 0;
  for (let s = 0; s + 1 < t.length; s++) r += Bs(t[s], t[s + 1], o);
  return r;
}
a(ao, "totalCrossings");
function Ps(t, e) {
  const n = { ...e }, { preds: o } = vn(t), r = ve(t);
  let s = ao(xn(t, n, r), t.edges, n);
  const i = pn.MAX_CROSSING_OPTIMIZATION_PASSES;
  for (let f = 0; f < i; f++) {
    let d = !1;
    const u = [...t.nodes].sort((l, y) => (n[y] ?? 0) - (n[l] ?? 0));
    for (const l of u) {
      const y = n[l] ?? 0;
      if (y === 0) continue;
      let m = 0;
      for (const c of o.get(l) ?? []) m = Math.max(m, (n[c] ?? 0) + 1);
      if (m >= y) continue;
      const b = y;
      n[l] = m;
      const M = ao(xn(t, n, r), t.edges, n);
      M < s ? (s = M, d = !0) : n[l] = b;
    }
    if (!d) break;
  }
  return n;
}
a(Ps, "optimizeRanksByCrossings");
function As(t, e) {
  const n = ve(t), o = [...t.nodes].sort((r, s) => (e[r] ?? 0) - (e[s] ?? 0) || r.localeCompare(s));
  for (const r of o) {
    const s = n(r);
    if (!s) continue;
    const i = t.edges.filter((c) => c.src === r);
    if (i.length === 0) continue;
    let f = !1, d = 0;
    for (const c of i) {
      const h = n(c.dst);
      h == null || h === s ? f = !0 : d++;
    }
    if (d === 0 || f) continue;
    let u = 0, l = !1;
    for (const c of t.edges) {
      if (c.dst !== r) continue;
      const h = n(c.src);
      h && (h === s ? l = !0 : u++);
    }
    if (u > 0 || !l) continue;
    const y = e[r] ?? 0, m = y + d;
    let b = 0;
    for (const c of t.edges) c.dst === r && (b = Math.max(b, (e[c.src] ?? 0) + 1));
    const M = Math.max(y, b, m);
    M !== y && (e[r] = M);
  }
}
a(As, "adjustCrossLaneSources");
function ks(t, e) {
  const n = Te(t), o = Ue(n) ?? [...n.nodes].sort(), r = e?.compactSingleInput ?? !1, s = ve(n);
  let i = /* @__PURE__ */ Object.create(null);
  for (const f of o) {
    const d = Ao(n, f), u = e?.ignoreCrossLaneEdges ? d.filter((l) => {
      const y = s(l.src), m = s(f);
      return !y || !m ? !0 : y === m;
    }) : d;
    if (u.length === 0) i[f] = 0;
    else if (r && u.length === 1) {
      const l = u[0].src;
      s(l) !== s(f) ? i[f] = i[l] ?? 0 : i[f] = (i[l] ?? 0) + 1;
    } else {
      let l = -1 / 0;
      for (const y of u) l = Math.max(l, (i[y.src] ?? 0) + 1);
      i[f] = l === -1 / 0 ? 0 : l;
    }
  }
  return (e?.optimizeRanksByCrossings ?? !1) && (i = Ps(n, i)), e?.ignoreCrossLaneEdges && As(n, i), {
    layers: xn(n, i, s),
    rankOf: i,
    dummy: /* @__PURE__ */ new Set()
  };
}
a(ks, "assignLayers_LongestPath");
function $s(t, e) {
  const n = Te(t), o = { ...ks(n, {
    compactSingleInput: e?.compactSingleInput,
    ignoreCrossLaneEdges: e?.ignoreCrossLaneEdges,
    optimizeRanksByCrossings: e?.optimizeRanksByCrossings
  }).rankOf }, r = ve(n), { preds: s, succs: i } = vn(n, (m) => {
    if (e?.ignoreCrossLaneEdges) {
      const b = r(m.src), M = r(m.dst);
      if (b && M && b !== M) return !1;
    }
    return !0;
  }), f = Ue(n) ?? [...n.nodes], d = [...f].reverse(), u = /* @__PURE__ */ a((m, b) => {
    let M = 0;
    for (const g of s.get(m) ?? []) M = Math.max(M, (o[g] ?? 0) + 1);
    let c = Number.POSITIVE_INFINITY;
    const h = i.get(m) ?? [];
    return h.length > 0 && (c = Math.min(...h.map((g) => (o[g] ?? 0) - 1))), Number.isFinite(c) || (c = Math.max(M, b)), Math.min(Math.max(b, M), c);
  }, "clampFeasible"), l = pn.GRAVITY_ITERATIONS, y = /* @__PURE__ */ a((m) => {
    let b = !1;
    for (const M of m) {
      const c = s.get(M) ?? [], h = i.get(M) ?? [];
      if (c.length === 0 && h.length === 0) continue;
      const g = c.length > 0 ? c.reduce((S, E) => S + (o[E] ?? 0) + 1, 0) / c.length : o[M] ?? 0, x = h.length > 0 ? h.reduce((S, E) => S + (o[E] ?? 0) - 1, 0) / h.length : o[M] ?? 0, I = Math.round((g + x) / 2), C = u(M, I);
      C !== o[M] && (o[M] = C, b = !0);
    }
    return b;
  }, "relaxOrder");
  for (let m = 0; m < l; m++) {
    const b = y(f), M = y(d);
    if (!b && !M) break;
  }
  for (const m of f) {
    let b = 0;
    for (const M of s.get(m) ?? []) b = Math.max(b, (o[M] ?? 0) + 1);
    (o[m] ?? 0) < b && (o[m] = b);
  }
  for (const m of d) {
    const b = i.get(m) ?? [];
    if (b.length > 0) {
      const M = Math.min(...b.map((c) => (o[c] ?? 0) - 1));
      (o[m] ?? 0) > M && (o[m] = M);
    }
  }
  return {
    layers: Xo(n, f, o),
    rankOf: o,
    dummy: /* @__PURE__ */ new Set()
  };
}
a($s, "assignLayers_Gravity");
function Xs(t) {
  const e = Sn(t), n = ko(t);
  let o = $o(t, e);
  const r = [];
  for (; o.length > 0; ) {
    const s = [];
    for (const i of o) {
      r.push(i);
      for (const f of n.get(i) ?? [])
        e.set(f, (e.get(f) ?? 0) - 1), (e.get(f) ?? 0) === 0 && s.push(f);
    }
    o = s.sort((i, f) => i.localeCompare(f));
  }
  return r.length === t.nodes.length ? r : null;
}
a(Xs, "topoSortByGenerationIfAcyclic");
function Ns(t, e) {
  const n = Te(t), o = e?.direction === "LR" ? Xs(n) ?? [...n.nodes].sort() : Ue(n) ?? [...n.nodes].sort(), r = ve(n), s = /* @__PURE__ */ a((u) => r(u) ?? u, "laneOf"), i = /* @__PURE__ */ Object.create(null), f = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ a((u, l) => e?.ignoreCrossLaneEdges ?? !0 ? s(u) === s(l) ? 1 : 0 : 1, "edgeWeight");
  for (const u of o) {
    if (n.nodeById.get(u)?.isGroup) continue;
    const l = Ao(n, u);
    let y = 0;
    if (l.length > 0) for (const c of l) {
      const h = c.src, g = i[h] ?? 0;
      y = Math.max(y, g + d(h, u));
    }
    const m = s(u), b = f.get(m) ?? 0, M = Math.max(y, b);
    i[u] = M, f.set(m, M + 1);
  }
  return {
    layers: Xo(n, o, i, { skipGroups: !0 }),
    rankOf: i,
    dummy: /* @__PURE__ */ new Set()
  };
}
a(Ns, "assignLayers_LaneAwareCompact");
function Ys(t, e) {
  const n = Te(e), { rankOf: o } = t, r = t.layers.map((m) => [...m]), s = new Set(t.dummy ? [...t.dummy] : []);
  let i = 0;
  const f = new Map(n.nodeById), d = /* @__PURE__ */ a((m) => {
    const b = `placeholder-${i++}`, M = {
      id: b,
      isGroup: !1,
      isDummy: !0,
      width: 0,
      height: 0
    };
    for (f.set(b, M), s.add(b); r.length <= m; ) r.push([]);
    return r[m].push(b), o[b] = m, b;
  }, "addDummyAt"), u = [...n.edges].sort((m, b) => m.id === b.id ? m.src === b.src ? m.dst.localeCompare(b.dst) : m.src.localeCompare(b.src) : m.id.localeCompare(b.id)), l = [];
  for (const m of u) {
    const b = o[m.src] ?? 0, M = o[m.dst] ?? 0;
    if (M - b <= 1) {
      l.push(m);
      continue;
    }
    let c = m.src;
    for (let g = b + 1, x = 0; g < M; g++, x++) {
      const I = d(g);
      l.push({
        id: `${m.id}#${x}`,
        src: c,
        dst: I,
        weight: m.weight,
        ref: m.ref
      }), c = I;
    }
    const h = M - b - 2;
    l.push({
      id: `${m.id}#${Math.max(h + 1, 0)}`,
      src: c,
      dst: m.dst,
      weight: m.weight,
      ref: m.ref
    });
  }
  const y = {
    nodes: [...n.nodes, ...[...s].filter((m) => !n.nodes.includes(m))],
    edges: l,
    layout: n.layout,
    nodeById: f
  };
  return {
    layering: {
      layers: r,
      rankOf: o,
      dummy: s
    },
    graphWithDummies: y
  };
}
a(Ys, "makeProperLayering");
function co(t) {
  const e = t.length;
  if (e === 0) return Number.POSITIVE_INFINITY;
  const n = [...t].sort((o, r) => o - r);
  return e % 2 === 1 ? n[(e - 1) / 2] : 0.5 * (n[e / 2 - 1] + n[e / 2]);
}
a(co, "median");
function fo(t) {
  return t.length === 0 ? Number.POSITIVE_INFINITY : t.reduce((e, n) => e + n, 0) / t.length;
}
a(fo, "barycenter");
function _s(t, e, n, o) {
  const r = /* @__PURE__ */ new Map();
  for (const s of t) r.set(s, []);
  for (const s of n) o === "down" ? e.has(s.src) && r.has(s.dst) && r.get(s.dst).push(e.get(s.src)) : e.has(s.dst) && r.has(s.src) && r.get(s.src).push(e.get(s.dst));
  return r;
}
a(_s, "neighborPositionsFor");
function zs(t, e, n) {
  const o = n.get(t) ?? 0, r = n.get(e) ?? 0;
  return o !== r ? o - r : t.localeCompare(e);
}
a(zs, "currentOrderTieBreak");
function lo(t, e, n) {
  const o = new Set(t), r = new Set(e), s = _e(t), i = _e(e), f = [];
  for (const d of n) o.has(d.src) && r.has(d.dst) && f.push({
    u: s.get(d.src),
    v: i.get(d.dst)
  });
  return f.sort((d, u) => d.u === u.u ? d.v - u.v : d.u - u.u), No(f.map((d) => d.v));
}
a(lo, "countCrossingsBetweenAdjacent");
function on(t, e, n) {
  return [...t].sort((o, r) => {
    const s = co(e.get(o) ?? []), i = co(e.get(r) ?? []);
    return s === i ? zs(o, r, n) : isFinite(s) ? isFinite(i) ? s - i : -1 : 1;
  });
}
a(on, "sortByHeuristic");
function uo(t, e, n, o, r, s) {
  const i = _e(t), f = _e(e), d = _s(e, i, n, o);
  if (!r || !s || s.length === 0) return on(e, d, f);
  const u = /* @__PURE__ */ new Map();
  for (const m of e) {
    const b = r(m), M = u.get(b) ?? [];
    M.push(m), u.set(b, M);
  }
  const l = [];
  for (const m of s) {
    const b = u.get(m);
    if (!b || b.length === 0) continue;
    const M = on(b, d, f);
    l.push(...M);
  }
  const y = u.get(null);
  if (y && y.length > 0) {
    const m = on(y, d, f);
    for (const b of m) {
      const M = fo(d.get(b) ?? []);
      let c = l.length;
      if (isFinite(M)) {
        for (const [h, g] of l.entries()) if (M < fo(d.get(g) ?? [])) {
          c = h;
          break;
        }
      }
      l.splice(c, 0, b);
    }
  }
  return l;
}
a(uo, "reorderLayer");
function ho(t, e, n, o, r) {
  const s = [...e], i = new Set(t), f = new Set(e), d = o ? new Set(o) : null, u = n.filter((c) => i.has(c.src) && f.has(c.dst)), l = d ? n.filter((c) => f.has(c.src) && d.has(c.dst)) : void 0, y = /* @__PURE__ */ a((c) => {
    let h = lo(t, c, u);
    return l && o && (h += lo(c, o, l)), h;
  }, "crossingScore"), m = r ? /* @__PURE__ */ new Map() : null;
  if (r && m) for (const c of e) m.set(c, r(c));
  let b = !0, M = y(s);
  for (; b; ) {
    b = !1;
    for (let c = 0; c + 1 < s.length; c++) {
      if (m && m.get(s[c]) !== m.get(s[c + 1]))
        continue;
      const h = M;
      [s[c], s[c + 1]] = [s[c + 1], s[c]];
      const g = y(s);
      g < h ? (M = g, b = !0) : [s[c], s[c + 1]] = [s[c + 1], s[c]];
    }
  }
  return s;
}
a(ho, "transposeImprove");
function Gs(t, e, n) {
  const o = t.layers.map((f) => [...f]), r = e.edges, s = ve(e), i = Yo(e, n?.laneOrder);
  for (let f = 0; f < 3; f++) {
    for (let d = 1; d < o.length; d++)
      o[d] = uo(o[d - 1], o[d], r, "down", s, i), o[d] = ho(o[d - 1], o[d], r, o[d + 1], s);
    for (let d = o.length - 2; d >= 0; d--)
      o[d] = uo(o[d + 1], o[d], r, "up", s, i), o[d] = ho(o[d + 1], o[d], r, o[d - 1], s);
  }
  return { layers: o };
}
a(Gs, "orderLayers");
function Ds(t, e, n) {
  const o = n?.layerGap ?? Fn.DEFAULT_LAYER_GAP, r = n?.nodeGap ?? Fn.DEFAULT_NODE_GAP, s = n?.laneGap ?? r * 2, i = n?.direction ?? "TB", f = i === "LR" || i === "RL", d = /* @__PURE__ */ Object.create(null), u = /* @__PURE__ */ Object.create(null), l = new Map((e.layout?.nodes ?? []).filter((P) => P.isEdgeLabel).map((P) => [P.id, P])), y = /* @__PURE__ */ a((P) => l.get(P) ?? e.nodeById.get(P), "getNode"), m = /* @__PURE__ */ a((P) => y(P)?.width ?? 0, "getWidth"), b = /* @__PURE__ */ a((P) => y(P)?.height ?? 0, "getHeight"), M = ve(e), c = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ a((P) => c.has(P) ? c.get(P) ?? null : M(P), "topLaneOf"), g = Yo(e, n?.laneOrder), x = /* @__PURE__ */ new Set();
  for (const P of t.layers) for (const Y of P) x.add(M(Y));
  const I = x.has(null), C = g.filter((P) => x.has(P)), S = [...I ? [null] : [], ...C], E = t.layers, v = /* @__PURE__ */ new Map();
  for (const [P, Y] of E.entries()) for (const j of Y) v.set(j, P);
  const O = [], k = [], X = [];
  for (const P of e.layout?.edges ?? []) {
    const Y = P.labelNodeId, j = P.start, J = P.end;
    if (!Y || !l.has(Y) || j == null || J == null) continue;
    const rt = v.get(j), gt = v.get(J);
    if (rt == null || gt == null) {
      X.push({
        labelId: Y,
        near: rt == null ? J : j
      });
      continue;
    }
    if (c.set(Y, M(J)), rt === gt) {
      const mt = /* @__PURE__ */ a((oe) => S.indexOf(M(oe)), "column");
      O.push({
        labelId: Y,
        rank: gt,
        lane: M(J),
        side: j !== J && mt(j) < mt(J) ? "before" : "after"
      });
      continue;
    }
    const bt = Math.min(rt, gt), ht = Math.max(rt, gt);
    k.push({
      labelId: Y,
      start: j,
      end: J,
      gap: bt + Math.floor((ht - bt - 1) / 2),
      crossesLanes: M(j) !== M(J)
    });
  }
  const K = E.map((P) => P.reduce((Y, j) => Math.max(Y, b(j)), 0));
  for (const { labelId: P, rank: Y } of O) K[Y] = Math.max(K[Y], b(P));
  const tt = E.map(() => 0);
  if (f) for (let P = 0; P + 1 < E.length; P++) {
    const Y = E[P].reduce((ht, mt) => Math.max(ht, m(mt)), 0), j = E[P + 1].reduce((ht, mt) => Math.max(ht, m(mt)), 0), J = K[P], rt = K[P + 1], gt = J / 2 + rt / 2, bt = (Y + j) / 2;
    tt[P] = Math.max(0, bt - gt - o);
  }
  const ct = f ? To(e.layout?.nodes ?? []) : 1, q = E.map(() => 0);
  for (const { labelId: P, gap: Y } of k) {
    const j = ((f ? m(P) : b(P)) + 2 * Fn.EDGE_LABEL_CLEARANCE) / ct;
    q[Y] = Math.max(q[Y], j);
  }
  for (const [P, Y] of q.entries()) tt[P] += Y;
  const ot = /* @__PURE__ */ Object.create(null);
  for (const P of C) ot[P] = 0;
  I && (ot.null = 0);
  for (const P of E) {
    const Y = /* @__PURE__ */ Object.create(null), j = [];
    for (const J of P) {
      const rt = h(J);
      rt === null ? j.push(J) : (Y[rt] || (Y[rt] = [])).push(J);
    }
    for (const [J, rt] of Object.entries(Y)) {
      const gt = rt.reduce((bt, ht) => bt + m(ht), 0) + r * Math.max(0, rt.length - 1);
      ot[J] = Math.max(ot[J] ?? 0, gt);
    }
    if (I && j.length) {
      const J = j.reduce((rt, gt) => rt + m(gt), 0) + r * Math.max(0, j.length - 1);
      ot.null = Math.max(ot.null ?? 0, J);
    }
  }
  const lt = /* @__PURE__ */ new Map();
  for (const P of k) {
    const Y = `${P.gap}:${h(P.labelId)}`, j = lt.get(Y);
    j ? j.push(P) : lt.set(Y, [P]);
  }
  for (const P of lt.values()) {
    const Y = h(P[0].labelId);
    if (Y !== null) {
      const j = P.reduce((J, rt, gt) => J + m(rt.labelId) + (gt > 0 ? r : 0), 0);
      ot[Y] = Math.max(ot[Y] ?? 0, j);
    }
  }
  const pt = /* @__PURE__ */ new Map();
  for (const { labelId: P, rank: Y, lane: j, side: J } of O) {
    const rt = `${Y}:${j}:${J}`;
    pt.set(rt, (pt.get(rt) ?? 0) + r + m(P));
  }
  const Ot = /* @__PURE__ */ a((P, Y, j) => pt.get(`${P}:${Y}:${j}`) ?? 0, "rowLabelSpan");
  for (const { rank: P, lane: Y } of O) {
    const j = E[P].filter((gt) => h(gt) === Y).reduce((gt, bt, ht) => gt + m(bt) + (ht > 0 ? r : 0), 0), J = Math.max(Ot(P, Y, "before"), Ot(P, Y, "after")), rt = Y ?? "null";
    ot[rt] = Math.max(ot[rt] ?? 0, j + 2 * J);
  }
  const Kt = /* @__PURE__ */ new Map();
  {
    const P = S.map((j) => (j === null ? ot.null : ot[j]) ?? 0);
    let Y = -(P.reduce((j, J) => j + J, 0) + s * Math.max(0, S.length - 1)) / 2;
    for (let j = 0; j < S.length; j++) {
      const J = S[j], rt = P[j] ?? 0, gt = Y + rt / 2;
      Kt.set(J, gt), Y += rt, j < S.length - 1 && (Y += s);
    }
  }
  const kt = [];
  let Bt = 0;
  for (const [P, Y] of E.entries()) {
    const j = K[P] ?? 0, J = /* @__PURE__ */ new Map();
    for (const gt of Y) {
      const bt = h(gt), ht = J.get(bt) ?? [];
      ht.push(gt), J.set(bt, ht);
    }
    for (const gt of S) {
      const bt = J.get(gt) ?? [];
      if (bt.length === 0) continue;
      const ht = Kt.get(gt);
      if (bt.length === 1) {
        const mt = bt[0];
        d[mt] = ht, u[mt] = Bt + j / 2;
      } else {
        const mt = bt.map((Se) => m(Se));
        let oe = ht - (mt.reduce((Se, L) => Se + L, 0) + r * (bt.length - 1)) / 2;
        for (const [Se, L] of bt.entries()) {
          const B = mt[Se];
          d[L] = oe + B / 2, u[L] = Bt + j / 2, oe += B + r;
        }
      }
    }
    const rt = o + (tt[P] ?? 0);
    kt[P] = Bt + j + rt / 2, Bt += j + rt;
  }
  const nt = /* @__PURE__ */ new Map();
  for (const { labelId: P, rank: Y, lane: j, side: J } of O) {
    const rt = `${Y}:${j}:${J}`;
    if (!nt.has(rt)) {
      const ht = E[Y].filter((mt) => h(mt) === j).map((mt) => J === "before" ? d[mt] - m(mt) / 2 : d[mt] + m(mt) / 2);
      nt.set(rt, J === "before" ? Math.min(...ht) : Math.max(...ht));
    }
    const gt = m(P), bt = nt.get(rt) + (J === "before" ? -1 : 1) * (r + gt / 2);
    d[P] = bt, u[P] = u[E[Y].find((ht) => h(ht) === j)], nt.set(rt, bt + (J === "before" ? -1 : 1) * (gt / 2));
  }
  for (const P of lt.values()) {
    const Y = P.map(({ start: ht, end: mt, crossesLanes: oe }) => oe ? d[mt] : ((d[ht] ?? 0) + (d[mt] ?? 0)) / 2), j = P.map((ht, mt) => mt).sort((ht, mt) => Y[ht] - Y[mt] || ht - mt), J = [];
    let rt = -1 / 0;
    for (const ht of j) {
      const mt = m(P[ht].labelId);
      J[ht] = Math.max(Y[ht], rt + r + mt / 2), rt = J[ht] + mt / 2;
    }
    const gt = /* @__PURE__ */ a((ht) => ht.reduce((mt, oe) => mt + oe, 0) / ht.length, "mean"), bt = gt(Y) - gt(J);
    for (const [ht, { labelId: mt, gap: oe }] of P.entries())
      d[mt] = J[ht] + bt, u[mt] = kt[oe];
  }
  for (const { labelId: P, near: Y } of X)
    d[P] = d[Y] ?? 0, u[P] = u[Y] ?? 0;
  const it = /* @__PURE__ */ new Map();
  for (const P of e.edges) {
    const Y = P.ref.id;
    it.has(Y) || it.set(Y, []), it.get(Y).push(P);
  }
  for (const [, P] of it) {
    if (P.length === 0) continue;
    const Y = P[0].ref, j = Y.start, J = Y.end;
    if (j == null || J == null) continue;
    const rt = Math.round(((d[j] ?? 0) + (d[J] ?? 0)) / 2), gt = /* @__PURE__ */ new Set();
    for (const bt of P)
      gt.add(bt.src), gt.add(bt.dst);
    for (const bt of gt)
      bt === j || bt === J || e.nodeById.get(bt)?.isDummy && (d[bt] = rt);
  }
  return {
    x: d,
    y: u
  };
}
a(Ds, "assignCoordinates");
var Hs = 8;
function Vs(t) {
  let e = 2166136261;
  for (let n = 0; n < t.length; n++)
    e ^= t.charCodeAt(n), e = Math.imul(e, 16777619);
  return e >>> 0;
}
a(Vs, "hashString");
function Ws(t) {
  let e = t >>> 0;
  return () => {
    e += 1831565813;
    let n = e;
    return n = Math.imul(n ^ n >>> 15, n | 1), n ^= n + Math.imul(n ^ n >>> 7, n | 61), ((n ^ n >>> 14) >>> 0) / 4294967296;
  };
}
a(Ws, "mulberry32");
function Us(t, e) {
  const n = [...t], o = Ws(e);
  for (let r = n.length - 1; r > 0; r--) {
    const s = Math.floor(o() * (r + 1));
    [n[r], n[s]] = [n[s], n[r]];
  }
  return n;
}
a(Us, "deterministicShuffle");
function js(t, e) {
  let n = 0;
  for (const [o, r] of t.entries()) n += Math.abs(o - (e.get(r) ?? o));
  return n;
}
a(js, "sourceDistance");
function go(t, e) {
  const n = /* @__PURE__ */ new Map();
  for (const [r, s] of t.entries()) n.set(s, r);
  let o = 0;
  for (const { a: r, b: s, weight: i } of e) {
    const f = n.get(r), d = n.get(s);
    f == null || d == null || (o += i * Math.abs(f - d));
  }
  return o;
}
a(go, "laneArrangementCost");
function Ks(t) {
  const e = wn(t);
  if (e.length < 2) return [];
  const n = new Map(e.map((s, i) => [s, i])), o = ve(t), r = /* @__PURE__ */ new Map();
  for (const s of t.layout.edges ?? []) {
    if (s.isLayoutOnly) continue;
    const i = typeof s.start == "string" ? s.start : void 0, f = typeof s.end == "string" ? s.end : void 0;
    if (!i || !f || !t.nodeById.has(i) || !t.nodeById.has(f)) continue;
    const d = o(i), u = o(f);
    if (!d || !u || d === u) continue;
    const l = n.get(d), y = n.get(u);
    if (l == null || y == null) continue;
    const [m, b] = l <= y ? [d, u] : [u, d], M = `${m}\0${b}`, c = r.get(M);
    c ? c.weight++ : r.set(M, {
      a: m,
      b,
      weight: 1
    });
  }
  return [...r.values()];
}
a(Ks, "buildWeightedLaneEdges");
function po(t, e, n) {
  const o = [...t];
  let r = go(o, e), s = !0, i = 0;
  const f = Math.max(1, o.length);
  for (; s && i < f; ) {
    s = !1, i++;
    for (let d = 0; d + 1 < o.length; d++) {
      [o[d], o[d + 1]] = [o[d + 1], o[d]];
      const u = go(o, e);
      u < r ? (r = u, s = !0) : [o[d], o[d + 1]] = [o[d + 1], o[d]];
    }
  }
  return {
    order: o,
    cost: r,
    sourceDistance: js(o, n)
  };
}
a(po, "greedySwitch");
function Zs(t, e) {
  return t.cost !== e.cost ? t.cost < e.cost : t.sourceDistance < e.sourceDistance;
}
a(Zs, "isBetterCandidate");
function Js(t, e, n) {
  const o = [...e].sort((r, s) => r.a === s.a ? r.b.localeCompare(s.b) : r.a.localeCompare(s.a)).map(({ a: r, b: s, weight: i }) => `${r}:${s}:${i}`).join("|");
  return Vs(`${t.join("|")}#${o}#${n}`);
}
a(Js, "seedForRestart");
function Qs(t, e = {}) {
  const n = wn(t);
  if (n.length < 2) return n;
  const o = Ks(t);
  if (o.length === 0) return n;
  const r = new Map(n.map((f, d) => [f, d]));
  let s = po(n, o, r);
  const i = Math.max(0, e.restarts ?? Hs);
  for (let f = 0; f < i; f++) {
    const d = po(Us(n, Js(n, o, f)), o, r);
    Zs(d, s) && (s = d);
  }
  return s.order;
}
a(Qs, "optimizeTopLaneOrder");
function qs(t, e) {
  const n = e?.ignoreCrossLaneEdges ?? !0, o = e?.optimizeRanksByCrossings ?? !0, r = Te(t), s = e?.automaticLaneOrdering ? Qs(r, { restarts: Hs }) : void 0, i = bs(r), f = i.acyclic, { layering: d, graphWithDummies: u } = Ys(n ? Ns(f, {
    compactSingleInput: e?.compactSingleInput ?? pn.DEFAULT_COMPACT_SINGLE_INPUT,
    ignoreCrossLaneEdges: !0,
    direction: e?.direction
  }) : $s(f, {
    compactSingleInput: e?.compactSingleInput ?? pn.DEFAULT_COMPACT_SINGLE_INPUT,
    ignoreCrossLaneEdges: !1,
    optimizeRanksByCrossings: o
  }), f), l = Gs(d, u, { laneOrder: s }), y = Ds(l, u, {
    layerGap: e?.layerGap,
    nodeGap: e?.nodeGap,
    direction: e?.direction,
    laneOrder: s
  });
  return {
    acyclic: f,
    reversed: i.reversed,
    layering: d,
    ordered: l,
    coordinates: y
  };
}
a(qs, "sugiyamaLayout");
var xt = Ri.EPSILON, Xi = 8, Be = 15, Ne = 15, en = 25, he = 20, An = 10;
function mo(t, e, n) {
  const o = t.x ?? 0, r = t.y ?? 0, s = e.x - o, i = e.y - r, f = Math.abs(s), d = Math.abs(i);
  return f < xt && d < xt ? n : d > xt && d * 3 >= f ? i > 0 ? "bottom" : "top" : f > xt ? s > 0 ? "right" : "left" : n;
}
a(mo, "chooseOrthogonalSide");
var Jo = /* @__PURE__ */ a((t) => typeof t == "number" && Number.isFinite(t) && t > 0, "isDrawableSize");
function rn(t, e) {
  const n = t.metadata?.drawnExtent;
  return {
    w: Jo(n?.width) ? n.width : t.width ?? e,
    h: Jo(n?.height) ? n.height : t.height ?? e
  };
}
a(rn, "drawnSize");
function xo(t, e) {
  return Math.abs(t.to - e.from) < xt || Math.abs(t.to - e.to) < xt ? t.to : t.from;
}
a(xo, "sharedLineEndpointCoord");
function Pe(t, e) {
  return t.orient === "vertical" ? {
    x: t.coord,
    y: e
  } : {
    x: e,
    y: t.coord
  };
}
a(Pe, "pointOnLine");
function ti(t, e) {
  const n = t.nodes ?? [], o = t.edges ?? [], r = [];
  for (const p of o)
    p.isLayoutOnly || r.push({
      ...p,
      __originalEdge: p
    });
  const s = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), f = [], d = e === "LR";
  for (const p of n) s.set(p.id, p);
  const u = xe(n), l = n.filter((p) => u.isLane(p.id));
  for (const p of l) {
    const w = { id: p.id }, R = /* @__PURE__ */ a((T) => {
      i.set(T.id, w), n.filter((F) => F.parentId === T.id).forEach(R);
    }, "assignLane");
    R(p);
  }
  const y = ze(n), m = n.filter((p) => !p.isGroup && !p.isEdgeLabel && !y.has(p.id)).map((p) => {
    const w = p.width ?? 10, R = p.height ?? 10, T = p.x ?? 0, F = p.y ?? 0, $ = Xi;
    return {
      nodeId: p.id,
      minX: T - w / 2 - $,
      maxX: T + w / 2 + $,
      minY: F - R / 2 - $,
      maxY: F + R / 2 + $,
      visualXHalfExtent: d ? R / 2 + $ : w / 2 + $
    };
  }), b = /* @__PURE__ */ a((p, w, R, T) => {
    let F = f.find(($) => $.orientation === p && Math.abs($.coord - w) < 1);
    return F || (F = {
      id: `pipe-${p}-${w.toFixed(0)}`,
      orientation: p,
      coord: w,
      spanMin: R,
      spanMax: T,
      tracks: []
    }, f.push(F)), F.spanMin = Math.min(F.spanMin, R), F.spanMax = Math.max(F.spanMax, T), F;
  }, "getOrAddPipe"), M = /* @__PURE__ */ a((p, w) => {
    const { w: R, h: T } = rn(p, 10), F = p.x ?? 0, $ = p.y ?? 0;
    switch (w) {
      case "top":
        return {
          x: F,
          y: $ - T / 2
        };
      case "bottom":
        return {
          x: F,
          y: $ + T / 2
        };
      case "left":
        return {
          x: F - R / 2,
          y: $
        };
      case "right":
        return {
          x: F + R / 2,
          y: $
        };
    }
  }, "portForSide"), c = /* @__PURE__ */ a((p, w, R) => M(p, mo(p, w, R ? "bottom" : "top")), "getOrthogonalPort"), h = [], g = [], x = /* @__PURE__ */ new Set(), I = 1e3, C = /* @__PURE__ */ a((p, w, R) => {
    if (h.length === 0) return 0;
    const T = Math.abs(w.y - R.y) < xt, F = Math.abs(w.x - R.x) < xt;
    if (!T && !F) return 0;
    let $ = 0;
    if (T) {
      const U = w.y, ft = Math.min(w.x, R.x) - xt, D = Math.max(w.x, R.x) + xt;
      if (D <= ft) return 0;
      for (const V of h)
        V.edgeIndex === p || V.orientation !== "vertical" || V.pipe.coord < ft || V.pipe.coord > D || V.from - xt <= U && V.to + xt >= U && ($ += I);
    } else if (F) {
      const U = w.x, ft = Math.min(w.y, R.y) - xt, D = Math.max(w.y, R.y) + xt;
      if (D <= ft) return 0;
      for (const V of h)
        V.edgeIndex === p || V.orientation !== "horizontal" || V.pipe.coord < ft || V.pipe.coord > D || V.from - xt <= U && V.to + xt >= U && ($ += I);
    }
    return $;
  }, "crossingPenalty"), S = r.map((p, w) => {
    if (!p.start || !p.end) return {
      idx: w,
      crossLane: 0,
      dx: 0,
      dy: 0
    };
    const R = s.get(p.start), T = s.get(p.end), F = i.get(p.start), $ = i.get(p.end);
    return {
      idx: w,
      crossLane: F && $ && F.id !== $.id ? 1 : 0,
      dx: R && T ? Math.abs((T.x ?? 0) - (R.x ?? 0)) : 0,
      dy: R && T ? Math.abs((T.y ?? 0) - (R.y ?? 0)) : 0
    };
  }).sort((p, w) => {
    if (p.crossLane !== w.crossLane) return w.crossLane - p.crossLane;
    const R = p.dx + p.dy, T = w.dx + w.dy;
    return Math.abs(R - T) > 1 ? R - T : p.idx - w.idx;
  }).map((p) => p.idx), E = /* @__PURE__ */ a((p, w, R, T) => {
    const F = Math.min(p.x, w.x), $ = Math.max(p.x, w.x), U = Math.min(p.y, w.y), ft = Math.max(p.y, w.y);
    return !!m.find((D) => R && D.nodeId === R || T && D.nodeId === T ? !1 : Math.abs(p.x - w.x) > xt ? D.minY < p.y && D.maxY > p.y && D.maxX > F && D.minX < $ : D.minX < p.x && D.maxX > p.x && D.maxY > U && D.minY < ft);
  }, "isSegmentBlocked"), v = /* @__PURE__ */ new Map(), O = /* @__PURE__ */ new Map();
  for (const p of r)
    !p.start || !p.end || p.start === p.end || (O.set(p.start, (O.get(p.start) ?? 0) + 1), O.set(p.end, (O.get(p.end) ?? 0) + 1));
  const k = /* @__PURE__ */ a((p, w) => mo(p, w, "bottom"), "determineSide"), X = /* @__PURE__ */ new Map();
  for (const [p, w] of r.entries()) {
    if (!w.start || !w.end || w.start === w.end || w.points && w.points.length > 0) continue;
    const R = s.get(w.start), T = s.get(w.end);
    if (!R || !T) continue;
    const F = (T.x ?? 0) - (R.x ?? 0), $ = (T.y ?? 0) - (R.y ?? 0);
    X.set(p, {
      edgeIdx: p,
      srcId: w.start,
      dstId: w.end,
      srcSide: k(R, {
        x: T.x ?? 0,
        y: T.y ?? 0
      }),
      dstSide: k(T, {
        x: R.x ?? 0,
        y: R.y ?? 0
      }),
      absDx: Math.abs(F),
      absDy: Math.abs($),
      dxSign: Math.sign(F),
      dySign: Math.sign($)
    });
  }
  const K = /* @__PURE__ */ a((p) => p.srcSide === "top" || p.srcSide === "bottom" ? p.absDx === 0 ? 1 / 0 : p.absDy / p.absDx : p.absDy === 0 ? 1 / 0 : p.absDx / p.absDy, "preferenceStrength"), tt = /* @__PURE__ */ a((p) => p.srcSide === "top" || p.srcSide === "bottom" ? p.dxSign === 0 ? ["right", "left"] : [p.dxSign > 0 ? "right" : "left"] : p.dySign === 0 ? ["bottom", "top"] : [p.dySign > 0 ? "bottom" : "top"], "secondarySides"), ct = /* @__PURE__ */ a((p) => tt(p)[0], "secondarySide"), q = /* @__PURE__ */ new Map();
  for (const p of X.values()) {
    const w = `${p.srcId}:${p.srcSide}`;
    q.has(w) || q.set(w, []), q.get(w).push(p);
  }
  const ot = /* @__PURE__ */ new Map(), lt = /* @__PURE__ */ a((p, w) => `${p}:${w}`, "loadKey");
  for (const p of X.values())
    ot.set(lt(p.srcId, p.srcSide), (ot.get(lt(p.srcId, p.srcSide)) ?? 0) + 1), ot.set(lt(p.dstId, p.dstSide), (ot.get(lt(p.dstId, p.dstSide)) ?? 0) + 1);
  for (const p of q.values())
    if (!(p.length < 2)) {
      p.sort((w, R) => {
        const T = K(w), F = K(R);
        return Math.abs(T - F) > 1e-9 ? F - T : w.edgeIdx - R.edgeIdx;
      });
      for (let w = 1; w < p.length; w++) {
        const R = p[w], T = ot.get(lt(R.srcId, R.srcSide)) ?? 0, F = tt(R).reduce((U, ft) => (ot.get(lt(R.srcId, ft)) ?? 0) < (ot.get(lt(R.srcId, U)) ?? 0) ? ft : U), $ = ot.get(lt(R.srcId, F)) ?? 0;
        $ >= T || (ot.set(lt(R.srcId, R.srcSide), T - 1), ot.set(lt(R.srcId, F), $ + 1), R.srcSide = F);
      }
    }
  const pt = /* @__PURE__ */ a((p) => {
    const w = p?.shape;
    return w === "question" || w === "diamond";
  }, "isDiamondNode"), Ot = /* @__PURE__ */ new Map();
  for (const p of X.values())
    Ot.has(p.dstId) || Ot.set(p.dstId, /* @__PURE__ */ new Set()), Ot.get(p.dstId).add(p.dstSide);
  for (const p of X.values()) {
    if (!pt(s.get(p.srcId))) continue;
    const w = Ot.get(p.srcId);
    if (!w?.has(p.srcSide)) continue;
    const R = ct(p);
    if (w.has(R) || (ot.get(lt(p.srcId, R)) ?? 0) > 0) continue;
    const T = ot.get(lt(p.srcId, p.srcSide)) ?? 0;
    ot.set(lt(p.srcId, p.srcSide), Math.max(0, T - 1)), ot.set(lt(p.srcId, R), 1), p.srcSide = R;
  }
  const Kt = /* @__PURE__ */ a((p) => {
    const w = p?.shape;
    return w === "hexagon" || w === "notch-pent";
  }, "hasVertexFaces"), kt = /* @__PURE__ */ new Map();
  for (const p of X.values())
    kt.has(p.srcId) || kt.set(p.srcId, /* @__PURE__ */ new Set()), kt.get(p.srcId).add(p.srcSide);
  const Bt = /* @__PURE__ */ a((p) => p.dstSide === "top" || p.dstSide === "bottom" ? p.dxSign >= 0 ? "left" : "right" : p.dySign >= 0 ? "top" : "bottom", "secondaryDstSide");
  for (const p of X.values()) {
    if (!Kt(s.get(p.dstId))) continue;
    const w = kt.get(p.dstId);
    if (!w?.has(p.dstSide)) continue;
    const R = Bt(p);
    if (w.has(R) || (ot.get(lt(p.dstId, R)) ?? 0) > 0) continue;
    const T = ot.get(lt(p.dstId, p.dstSide)) ?? 0;
    ot.set(lt(p.dstId, p.dstSide), Math.max(0, T - 1)), ot.set(lt(p.dstId, R), 1), p.dstSide = R;
    const F = p.dySign >= 0 ? "bottom" : "top";
    if ((R === "top" || R === "bottom") && Ot.get(p.srcId)?.has(p.srcSide) && !Ot.get(p.srcId)?.has(F) && (ot.get(lt(p.srcId, F)) ?? 0) === 0) {
      const $ = ot.get(lt(p.srcId, p.srcSide)) ?? 0;
      ot.set(lt(p.srcId, p.srcSide), Math.max(0, $ - 1)), ot.set(lt(p.srcId, F), 1), p.srcSide = F;
    }
  }
  for (const p of X.values()) {
    const { edgeIdx: w, srcId: R, dstId: T, srcSide: F, dstSide: $ } = p, U = s.get(R), ft = s.get(T), D = `${R}:${F}:src`, V = F === "top" || F === "bottom" ? ft.x ?? 0 : ft.y ?? 0;
    v.has(D) || v.set(D, []), v.get(D).push({
      edgeIdx: w,
      oppositeCoord: V
    });
    const Mt = `${T}:${$}:dst`, st = $ === "top" || $ === "bottom" ? U.x ?? 0 : U.y ?? 0;
    v.has(Mt) || v.set(Mt, []), v.get(Mt).push({
      edgeIdx: w,
      oppositeCoord: st
    });
  }
  const nt = /* @__PURE__ */ new Map(), it = 8;
  for (const [p, w] of v) {
    if (w.length < 2) continue;
    w.sort((Lt, Ft) => Lt.oppositeCoord - Ft.oppositeCoord);
    const R = p.split(":"), T = R.slice(0, -2).join(":"), F = R[R.length - 2], $ = R[R.length - 1], U = s.get(T);
    if (!U) continue;
    const ft = F === "left" || F === "right", D = rn(U, 10), V = ft ? D.h : D.w, Mt = U.shape, st = Mt === "question" || Mt === "diamond" ? V * 0.3 : V, Pt = Math.min(20, st / (w.length - 1), Math.max(it, st / (w.length + 1))), ut = -(Pt * (w.length - 1)) / 2;
    for (const [Lt, Ft] of w.entries()) {
      const re = ut + Lt * Pt, Qt = `${Ft.edgeIdx}:${$}`;
      nt.set(Qt, re);
    }
  }
  const P = /* @__PURE__ */ a((p) => !!r[p]?.labelNodeId, "edgeHasLabelNode"), Y = /* @__PURE__ */ a((p, w) => p ? (v.get(`${p}:${w}:src`) ?? []).some(({ edgeIdx: R }) => P(R)) || (v.get(`${p}:${w}:dst`) ?? []).some(({ edgeIdx: R }) => P(R)) : !1, "faceHasLabelNode"), j = /* @__PURE__ */ a((p, w, R) => w === "top" || w === "bottom" ? {
    x: p.x + R,
    y: p.y
  } : {
    x: p.x,
    y: p.y + R
  }, "applyPortOffset"), J = /* @__PURE__ */ a((p, w, R) => {
    const T = X.get(p), F = {
      x: R.x ?? 0,
      y: R.y ?? 0
    }, $ = {
      x: w.x ?? 0,
      y: w.y ?? 0
    }, U = T?.srcSide ?? k(w, F), ft = T?.dstSide ?? k(R, $);
    let D = T ? M(w, T.srcSide) : c(w, F, !0), V = T ? M(R, T.dstSide) : c(R, $, !1);
    const Mt = nt.get(`${p}:src`), st = nt.get(`${p}:dst`);
    return Mt !== void 0 && (D = j(D, U, Mt)), st !== void 0 && (V = j(V, ft, st)), {
      pSrcPort: D,
      pDstPort: V,
      srcSide: U,
      dstSide: ft
    };
  }, "portsForEdge");
  for (const p of S) {
    const w = r[p];
    if (g[p] = [], !w.start || !w.end || w.points && w.points.length > 0 || w.start === w.end) continue;
    const R = s.get(w.start), T = s.get(w.end);
    if (!R || !T) continue;
    const { pSrcPort: F, pDstPort: $, srcSide: U, dstSide: ft } = J(p, R, T), D = { ...F }, V = { ...$ }, Mt = U === "top" || U === "bottom", st = ft === "top" || ft === "bottom";
    Mt ? D.y = F.y > (R.y ?? 0) ? F.y + he : F.y - he : D.x = F.x > (R.x ?? 0) ? F.x + he : F.x - he, st ? V.y = $.y > (T.y ?? 0) ? $.y + he : $.y - he : V.x = $.x > (T.x ?? 0) ? $.x + he : $.x - he;
    const Pt = /* @__PURE__ */ a((N, _) => {
      for (const Z of m)
        if (!_.includes(Z.nodeId) && N.x > Z.minX && N.x < Z.maxX && N.y > Z.minY && N.y < Z.maxY)
          return {
            inside: !0,
            obstacle: Z
          };
      return { inside: !1 };
    }, "isPointInObstacle"), ut = /* @__PURE__ */ a((N, _, Z, vt, Dt) => {
      if (Dt) {
        const Ht = N.y > (_.y ?? 0);
        return {
          x: (Z.x ?? 0) >= N.x ? vt.maxX + Be : vt.minX - Be,
          y: Ht ? vt.maxY + Ne : vt.minY - Ne,
          leavesPositiveSide: Ht
        };
      }
      const At = N.x > (_.x ?? 0), Yt = (Z.y ?? 0) >= N.y;
      return {
        x: At ? vt.maxX + Be : vt.minX - Be,
        y: Yt ? vt.maxY + Ne : vt.minY - Ne,
        leavesPositiveSide: At
      };
    }, "obstacleDetour");
    let Lt = [];
    const Ft = [w.start, w.end], re = Pt(D, Ft);
    if (re.inside && re.obstacle) {
      const N = re.obstacle;
      if (Mt) {
        const _ = ut(F, R, T, N, !0);
        D.x = _.x, D.y = _.y;
        const Z = _.leavesPositiveSide ? Math.min(N.minY - 2, F.y + he) : Math.max(N.maxY + 2, F.y - he);
        Lt = [
          {
            x: F.x,
            y: Z
          },
          {
            x: _.x,
            y: Z
          },
          {
            x: _.x,
            y: _.y
          }
        ];
      } else {
        const _ = ut(F, R, T, N, !1), Z = _.leavesPositiveSide ? Math.min(N.minX - 2, F.x + he) : Math.max(N.maxX + 2, F.x - he);
        D.x = _.x, D.y = _.y, Lt = [
          {
            x: Z,
            y: F.y
          },
          {
            x: Z,
            y: _.y
          },
          {
            x: _.x,
            y: _.y
          }
        ];
      }
    }
    let Qt = [];
    const ke = Pt(V, Ft);
    if (ke.inside && ke.obstacle) {
      const N = ke.obstacle;
      if (st) {
        const _ = ut($, T, R, N, !0);
        V.x = _.x, V.y = _.y, Qt = [{
          x: _.x,
          y: _.y
        }, {
          x: $.x,
          y: _.y
        }];
      } else {
        const _ = ut($, T, R, N, !1);
        V.x = _.x, V.y = _.y, Qt = [{
          x: _.x,
          y: _.y
        }, {
          x: _.x,
          y: $.y
        }];
      }
    }
    if (Lt.length === 0 && Qt.length === 0) {
      const N = Be, _ = Math.abs(D.x - V.x) < N, Z = Math.abs(D.y - V.y) < N, vt = nt.get(`${p}:src`) !== void 0 || nt.get(`${p}:dst`) !== void 0, Dt = (v.get(`${w.start ?? ""}:${U}:src`)?.length ?? 0) + (v.get(`${w.start ?? ""}:${U}:dst`)?.length ?? 0), At = (v.get(`${w.end ?? ""}:${ft}:src`)?.length ?? 0) + (v.get(`${w.end ?? ""}:${ft}:dst`)?.length ?? 0), Yt = Dt > 1 || At > 1, Ht = O.get(w.start ?? "") ?? 0, Ct = O.get(w.end ?? "") ?? 0, ee = Dt > 1 && Y(w.start, U) || At > 1 && Y(w.end, ft);
      if ((_ || Z) && !vt && (!Yt || Yt && !ee && (Dt <= 1 || Ht <= 2) && (At <= 1 || Ct <= 2)) && !E(F, $, w.start, w.end)) {
        w.points = [
          { ...F },
          { ...D },
          { ...V },
          { ...$ }
        ], x.add(p);
        const ie = Z ? "horizontal" : "vertical", Vt = Z ? F.y : F.x, Jt = Z ? Math.min(F.x, $.x) : Math.min(F.y, $.y), Rt = Z ? Math.max(F.x, $.x) : Math.max(F.y, $.y), Wt = {
          id: `fast-path-${ie}-${Vt.toFixed(0)}-${p}`,
          orientation: ie,
          coord: Vt,
          spanMin: Jt,
          spanMax: Rt,
          tracks: []
        };
        h.push({
          edgeIndex: p,
          segmentIndex: 0,
          orientation: ie,
          pipe: Wt,
          trackIndex: 0,
          from: Jt,
          to: Rt
        });
        continue;
      }
    }
    D.x = b("vertical", D.x, D.y, D.y).coord, V.x = b("vertical", V.x, V.y, V.y).coord;
    let we = Math.min(D.x, V.x) - 50, Ce = Math.max(D.x, V.x) + 50, $e = Math.min(D.y, V.y) - 50, Xe = Math.max(D.y, V.y) + 50;
    for (const N of m) {
      const _ = Math.min(D.x, V.x), Z = Math.max(D.x, V.x), vt = Math.min(D.y, V.y), Dt = Math.max(D.y, V.y);
      N.minX < Z && N.maxX > _ && N.minY < Dt && N.maxY > vt && (we = Math.min(we, N.minX - en), Ce = Math.max(Ce, N.maxX + en), $e = Math.min($e, N.minY - en), Xe = Math.max(Xe, N.maxY + en));
    }
    for (const N of m) {
      if (N.maxX < we || N.minX > Ce || N.maxY < $e || N.minY > Xe) continue;
      const _ = Be;
      b("horizontal", N.minY - _, we, Ce), b("horizontal", N.maxY + _, we, Ce);
      const Z = Ne;
      b("vertical", N.minX - Z, $e, Xe), b("vertical", N.maxX + Z, $e, Xe);
    }
    b("horizontal", D.y, we, Ce), b("horizontal", V.y, we, Ce);
    const ri = f.filter((N) => N.orientation === "horizontal" && N.coord >= $e && N.coord <= Xe), si = f.filter((N) => N.orientation === "vertical" && N.coord >= we && N.coord <= Ce), je = /* @__PURE__ */ a((N, _) => `${N.toFixed(1)},${_.toFixed(1)}`, "getKey"), Ke = je(D.x, D.y), zo = je(V.x, V.y), Ze = /* @__PURE__ */ new Map(), Cn = /* @__PURE__ */ new Map(), En = /* @__PURE__ */ new Map(), Je = /* @__PURE__ */ new Set(), Fe = [];
    Ze.set(Ke, 0), En.set(Ke, "n"), Fe.push({
      key: Ke,
      f: Math.hypot(V.x - D.x, V.y - D.y),
      pt: D
    }), Je.add(Ke);
    let qt = [];
    const Ee = /* @__PURE__ */ a((N, _) => E(N, _, w.start, w.end), "checkSegmentBlocked"), On = {
      x: V.x,
      y: D.y
    }, ii = Ee(D, On), ai = Ee(On, V), ci = ii || ai, Ln = {
      x: D.x,
      y: V.y
    }, fi = Ee(D, Ln), di = Ee(Ln, V);
    if (ci ? fi || di || (Math.abs(D.x - V.x) < xt ? qt = [D, V] : qt = [
      D,
      Ln,
      V
    ]) : Math.abs(D.y - V.y) < xt || Math.abs(D.x - V.x) < xt ? qt = [D, V] : qt = [
      D,
      On,
      V
    ], qt.length === 0) for (; Fe.length > 0; ) {
      Fe.sort((Ct, ee) => Ct.f - ee.f);
      const N = Fe.shift();
      if (Je.delete(N.key), N.key === zo) {
        let Ct = zo, ee = V;
        for (qt = [ee]; Cn.has(Ct); ) {
          const ie = Cn.get(Ct);
          qt.unshift(ie), ee = ie, Ct = je(ie.x, ie.y);
        }
        break;
      }
      const _ = N.pt.x, Z = N.pt.y, vt = si.sort((Ct, ee) => Ct.coord - ee.coord), Dt = vt.findIndex((Ct) => Math.abs(Ct.coord - _) < 1), At = ri.sort((Ct, ee) => Ct.coord - ee.coord), Yt = At.findIndex((Ct) => Math.abs(Ct.coord - Z) < 1), Ht = [];
      Dt > 0 && Ht.push({
        x: vt[Dt - 1].coord,
        y: Z
      }), Dt >= 0 && Dt < vt.length - 1 && Ht.push({
        x: vt[Dt + 1].coord,
        y: Z
      }), Yt > 0 && Ht.push({
        x: _,
        y: At[Yt - 1].coord
      }), Yt >= 0 && Yt < At.length - 1 && Ht.push({
        x: _,
        y: At[Yt + 1].coord
      });
      for (const Ct of Ht) {
        const ee = Math.min(_, Ct.x), ie = Math.max(_, Ct.x), Vt = Math.min(Z, Ct.y), Jt = Math.max(Z, Ct.y);
        if (m.some((fe) => fe.nodeId === w.start || fe.nodeId === w.end ? !1 : ee !== ie ? fe.minY < Z && fe.maxY > Z && fe.maxX > ee && fe.minX < ie : fe.minX < _ && fe.maxX > _ && fe.maxY > Vt && fe.minY < Jt)) continue;
        const Rt = je(Ct.x, Ct.y), Wt = Math.abs(Ct.x - _) + Math.abs(Ct.y - Z), ce = C(p, N.pt, Ct);
        let Tt = 0;
        const Ut = V.x - D.x, Oe = V.y - D.y, Le = Ct.x - _, Rn = Ct.y - Z;
        (Oe > 10 && Rn < -5 || Oe < -10 && Rn > 5) && (Tt = Math.abs(Rn) * 100), (Ut > 10 && Le < -5 || Ut < -10 && Le > 5) && (Tt += Math.abs(Le) * 50);
        let Go = 0;
        const Do = En.get(N.key) ?? "n", Ho = Math.abs(Le) > xt ? "h" : "v";
        Do !== "n" && Do !== Ho && (Go = 50);
        const li = Wt + ce + Tt + Go, Qe = (Ze.get(N.key) ?? 1 / 0) + li, Vo = Math.abs(V.x - Ct.x) + Math.abs(V.y - Ct.y);
        if (Qe < (Ze.get(Rt) ?? 1 / 0))
          if (Cn.set(Rt, N.pt), Ze.set(Rt, Qe), En.set(Rt, Ho), !Je.has(Rt))
            Fe.push({
              key: Rt,
              f: Qe + Vo,
              pt: Ct
            }), Je.add(Rt);
          else {
            const fe = Fe.findIndex((ui) => ui.key === Rt);
            fe !== -1 && (Fe[fe].f = Qe + Vo);
          }
      }
    }
    if (qt.length === 0 && (qt = [
      D,
      {
        x: D.x,
        y: V.y
      },
      V
    ]), qt.length > 4) {
      const N = qt[0], _ = qt[qt.length - 1];
      let Z = Math.min(N.x, _.x), vt = Math.max(N.x, _.x), Dt = Math.min(N.y, _.y), At = Math.max(N.y, _.y);
      for (const Vt of qt)
        Z = Math.min(Z, Vt.x), vt = Math.max(vt, Vt.x), Dt = Math.min(Dt, Vt.y), At = Math.max(At, Vt.y);
      const Yt = vt > Math.max(N.x, _.x), Ht = Z < Math.min(N.x, _.x);
      if (d) {
        const Vt = Ne;
        if (Yt) {
          const Jt = Math.max(N.x, _.x), Rt = Math.min(N.y, _.y), Wt = Math.max(N.y, _.y), ce = m.filter((Tt) => Tt.minX < Jt && Tt.maxX > Jt && Tt.minY < Wt && Tt.maxY > Rt);
          if (ce.length > 0) {
            let Tt = Math.max(N.x, _.x);
            for (const Ut of ce) {
              const Oe = (Ut.minX + Ut.maxX) / 2;
              if (Ut.visualXHalfExtent === void 0 || isNaN(Ut.visualXHalfExtent)) continue;
              const Le = Oe + Ut.visualXHalfExtent + Vt;
              Tt = Math.max(Tt, Le);
            }
            isNaN(Tt) || (vt = Tt);
          }
        }
        if (Ht) {
          const Jt = m.filter((Rt) => Rt.minX < Math.min(N.x, _.x) + Vt && Rt.minY < Math.max(N.y, _.y) && Rt.maxY > Math.min(N.y, _.y));
          if (Jt.length > 0) {
            let Rt = Math.min(N.x, _.x);
            for (const Wt of Jt) {
              const ce = (Wt.minX + Wt.maxX) / 2 - Wt.visualXHalfExtent - Vt;
              Rt = Math.min(Rt, ce);
            }
            Z = Rt;
          }
        }
      }
      const Ct = /* @__PURE__ */ a((Vt) => {
        const Jt = _.y > N.y, Rt = m.filter((Tt) => {
          const Ut = Math.min(N.x, _.x) < Tt.maxX && Math.max(N.x, _.x) > Tt.minX, Oe = Math.min(N.y, _.y) < Tt.maxY && Math.max(N.y, _.y) > Tt.minY;
          return Ut && Oe;
        });
        let Wt = Rt;
        if (d && Rt.length > 0) {
          const Tt = Rt.filter((Ut) => Ut.minX < Vt && Ut.maxX > Vt);
          Tt.length > 0 && (Wt = Tt);
        }
        if (Wt.length === 0) return _.y;
        const ce = Be;
        if (Jt) {
          const Tt = Math.max(...Wt.map((Ut) => Ut.maxY)) + ce;
          if (Tt < _.y - xt) return Tt;
        } else {
          const Tt = Math.min(...Wt.map((Ut) => Ut.minY)) - ce;
          if (Tt > _.y + xt) return Tt;
        }
        return _.y;
      }, "findBestReturnY"), ee = /* @__PURE__ */ a((Vt) => {
        const Jt = Ct(Vt), Rt = {
          x: Vt,
          y: N.y
        }, Wt = {
          x: Vt,
          y: Jt
        }, ce = {
          x: _.x,
          y: Jt
        }, Tt = Ee(N, Rt), Ut = Ee(Rt, Wt), Oe = Ee(Wt, ce), Le = Jt !== _.y ? Ee(ce, _) : !1;
        return !Tt && !Ut && !Oe && !Le ? Math.abs(Jt - _.y) < xt ? [
          N,
          Rt,
          Wt,
          _
        ] : [
          N,
          Rt,
          Wt,
          ce,
          _
        ] : null;
      }, "trySimplifyWithDetourX"), ie = Yt && !Ht ? ee(vt) : Ht && !Yt ? ee(Z) : null;
      ie && (qt = ie);
    }
    const te = [
      F,
      ...Lt,
      ...qt,
      ...Qt.reverse(),
      $
    ];
    if (te.length >= 3) {
      const N = te[te.length - 1], _ = te[te.length - 2], Z = te[te.length - 3], vt = Math.abs(Z.y - _.y) < xt && Math.abs(_.y - N.y) < xt, Dt = Math.abs(Z.x - _.x) < xt && Math.abs(_.x - N.x) < xt;
      if (vt) {
        const At = Math.sign(_.x - Z.x), Yt = Math.sign(N.x - Z.x);
        At !== 0 && At === Yt && Math.abs(_.x - Z.x) > Math.abs(N.x - Z.x) && te.splice(-2, 1);
      } else if (Dt) {
        const At = Math.sign(_.y - Z.y), Yt = Math.sign(N.y - Z.y);
        At !== 0 && At === Yt && Math.abs(_.y - Z.y) > Math.abs(N.y - Z.y) && te.splice(-2, 1);
      }
    }
    const ye = [te[0]];
    for (let N = 1; N < te.length - 1; N++) {
      if (N === 1) {
        ye.push(te[N]);
        continue;
      }
      const _ = ye[ye.length - 1], Z = te[N], vt = te[N + 1];
      if (Math.abs(_.y - Z.y) < xt && Math.abs(Z.y - vt.y) < xt) {
        if (Z.x > _.x != vt.x > Z.x) {
          ye.push(Z);
          continue;
        }
        continue;
      }
      if (Math.abs(_.x - Z.x) < xt && Math.abs(Z.x - vt.x) < xt) {
        if (Z.y > _.y != vt.y > Z.y) {
          ye.push(Z);
          continue;
        }
        continue;
      }
      ye.push(Z);
    }
    ye.push(te[te.length - 1]);
    for (let N = 0; N < ye.length - 1; N++) {
      const _ = ye[N], Z = ye[N + 1], vt = Math.abs(_.x - Z.x) < xt ? "vertical" : "horizontal", Dt = vt === "vertical" ? _.x : _.y, At = vt === "vertical" ? Math.min(_.y, Z.y) : Math.min(_.x, Z.x), Yt = vt === "vertical" ? Math.max(_.y, Z.y) : Math.max(_.x, Z.x), Ht = b(vt, Dt, At, Yt), Ct = {
        edgeIndex: p,
        segmentIndex: N,
        orientation: vt,
        pipe: Ht,
        trackIndex: 0,
        from: At,
        to: Yt
      };
      h.push(Ct), g[p].push(h.length - 1), Ht.tracks[0] || (Ht.tracks[0] = {
        index: 0,
        coord: Ht.coord,
        segments: []
      }), Ht.tracks[0].segments.push({
        edgeIndex: p,
        segmentIndex: N,
        from: At,
        to: Yt
      });
    }
  }
  const rt = /* @__PURE__ */ a((p, w) => p.from < w.to && w.from < p.to, "segmentsOverlap"), gt = /* @__PURE__ */ a((p, w, R, T) => {
    const F = !T.segments.some((U) => (U.edgeIndex !== w.edgeIndex || U.segmentIndex !== w.segmentIndex) && rt(U, p)), $ = !R.segments.some((U) => (U.edgeIndex !== p.edgeIndex || U.segmentIndex !== p.segmentIndex) && rt(U, w));
    return F && $ ? (p.trackIndex = T.index, w.trackIndex = R.index, R.segments = [...R.segments.filter((U) => U.edgeIndex !== p.edgeIndex || U.segmentIndex !== p.segmentIndex), {
      edgeIndex: w.edgeIndex,
      segmentIndex: w.segmentIndex,
      from: w.from,
      to: w.to
    }], T.segments = [...T.segments.filter((U) => U.edgeIndex !== w.edgeIndex || U.segmentIndex !== w.segmentIndex), {
      edgeIndex: p.edgeIndex,
      segmentIndex: p.segmentIndex,
      from: p.from,
      to: p.to
    }], !0) : !1;
  }, "trySwapSegmentsAcrossTracks"), bt = /* @__PURE__ */ a((p) => {
    const w = p.tracks.length;
    return p.tracks[w] = {
      index: w,
      coord: p.coord,
      segments: []
    }, w;
  }, "createNewTrack"), ht = /* @__PURE__ */ a((p, w) => {
    const R = p.pipe.tracks[p.trackIndex];
    R.segments = R.segments.filter((T) => T.edgeIndex !== p.edgeIndex || T.segmentIndex !== p.segmentIndex), p.trackIndex = w, p.pipe.tracks[w].segments.push({
      edgeIndex: p.edgeIndex,
      segmentIndex: p.segmentIndex,
      from: p.from,
      to: p.to
    });
  }, "moveSegmentToTrack"), mt = /* @__PURE__ */ a((p, w) => {
    const R = g[p.edgeIndex];
    for (const T of R) {
      const F = h[T];
      F.pipe === p.pipe && ht(F, w);
    }
  }, "moveSegmentChainToTrack"), oe = /* @__PURE__ */ a((p) => {
    const w = g[p.edgeIndex], R = w.indexOf(h.indexOf(p)), T = [];
    return R > 0 && T.push(h[w[R - 1]]), R < w.length - 1 && T.push(h[w[R + 1]]), T;
  }, "getAdjacentSegmentsAlongEdge"), Se = /* @__PURE__ */ a((p, w) => {
    if (p.orientation === w.orientation) return !1;
    const R = p.orientation === "horizontal" ? p : w, T = p.orientation === "horizontal" ? w : p;
    return T.pipe.coord > R.from && T.pipe.coord < R.to && R.pipe.coord > T.from && R.pipe.coord < T.to;
  }, "haveAnyCrossing"), L = /* @__PURE__ */ a((p, w) => {
    for (const R of p.tracks) if (!R.segments.some((T) => (T.edgeIndex !== w.edgeIndex || T.segmentIndex !== w.segmentIndex) && rt(T, w))) return R.index;
    return -1;
  }, "findAvailableTrack"), B = /* @__PURE__ */ a((p, w) => {
    if (p.trackIndex === w.trackIndex) return rt(p, w);
    const R = oe(p), T = oe(w);
    return R.some((F) => T.some(($) => Se(F, $)));
  }, "segmentsConflict"), A = /* @__PURE__ */ a((p, w, R) => {
    if (gt(p, w, p.pipe.tracks[p.trackIndex], w.pipe.tracks[w.trackIndex])) return;
    const T = L(p.pipe, w);
    R(w, T !== -1 ? T : bt(p.pipe));
  }, "resolveTrackConflict"), G = /* @__PURE__ */ a((p) => {
    let w = 0;
    for (let R = 0; R < p.length; R++) for (let T = R + 1; T < p.length; T++) {
      const F = p[R], $ = p[T];
      F.pipe === $.pipe && B(F, $) && (w++, A(F, $, mt));
    }
    return w;
  }, "resolveHandleConflicts"), W = /* @__PURE__ */ new Map(), z = /* @__PURE__ */ a((p) => {
    if (W.has(p)) return W.get(p);
    const w = g[p];
    if (w.length === 0) {
      const U = {
        dest: 0,
        deviation: 0,
        base: 0,
        delta: 0
      };
      return W.set(p, U), U;
    }
    const R = h[w[0]].pipe.coord;
    let T = R;
    for (let U = 1; U < w.length; U++) {
      const ft = h[w[U]];
      if (ft.orientation === "horizontal") {
        const D = ft.from, V = ft.to;
        T = Math.abs(D - R) > Math.abs(V - R) ? D : V;
        break;
      }
    }
    const F = Math.abs(T - R), $ = {
      dest: T,
      deviation: F,
      base: R,
      delta: T - R
    };
    return W.set(p, $), $;
  }, "getDestInfo"), H = /* @__PURE__ */ a(() => {
    let p = 0;
    const w = /* @__PURE__ */ new Map();
    for (const [T, F] of r.entries())
      g[T].length !== 0 && F.start && (w.has(F.start) || w.set(F.start, []), w.get(F.start).push(T));
    const R = /* @__PURE__ */ a((T) => {
      const F = r[T];
      if (!F.start || !F.end) return 0;
      const $ = s.get(F.start), U = s.get(F.end);
      if (!$ || !U) return 0;
      const ft = (U.x ?? 0) - ($.x ?? 0), D = (U.y ?? 0) - ($.y ?? 0);
      return Math.abs(ft) + Math.abs(D);
    }, "getEdgeDistance");
    for (const T of w.values()) {
      T.sort(($, U) => {
        const ft = z($), D = z(U);
        if (Math.abs(ft.deviation - D.deviation) > 1) return ft.deviation - D.deviation;
        if (Math.abs(ft.dest - D.dest) > 1) return ft.dest - D.dest;
        const V = R($), Mt = R(U);
        if (Math.abs(V - Mt) > 1) return Mt - V;
        const st = g[$].length, Pt = g[U].length;
        if (st !== Pt) return st - Pt;
        if (st === 1) {
          const ut = g[$][0], Lt = g[U][0];
          if (h[ut] && h[Lt]) {
            const Ft = h[ut], re = h[Lt], Qt = Math.abs(Ft.to - Ft.from), ke = Math.abs(re.to - re.from);
            if (Math.abs(Qt - ke) > 1) return Qt - ke;
          }
        }
        return 0;
      });
      const F = T.map(($) => h[g[$][0]]);
      p += G(F);
    }
    return p;
  }, "fixSourceHandleCrossings"), Q = /* @__PURE__ */ a(() => {
    let p = 0;
    const w = /* @__PURE__ */ new Map();
    for (const [R, T] of r.entries())
      g[R].length !== 0 && T.end && (w.has(T.end) || w.set(T.end, []), w.get(T.end).push(R));
    for (const R of w.values()) {
      R.sort((F, $) => {
        const U = /* @__PURE__ */ a((V) => {
          const Mt = g[V];
          if (Mt.length < 2) return 0;
          const st = h[Mt[Mt.length - 2]];
          return Math.abs(st.to - st.from);
        }, "getDist"), ft = U(F), D = U($);
        return Math.abs(ft - D) > 0.1 ? ft - D : F - $;
      });
      const T = R.map((F) => h[g[F][g[F].length - 1]]);
      p += G(T);
    }
    return p;
  }, "fixTargetHandleCrossings"), at = /* @__PURE__ */ a(() => {
    let p = 0;
    for (const w of f) {
      const R = [];
      for (const T of w.tracks) for (const F of T.segments) {
        const $ = g[F.edgeIndex].find((U) => h[U].segmentIndex === F.segmentIndex);
        $ !== void 0 && R.push(h[$]);
      }
      R.sort((T, F) => T.edgeIndex - F.edgeIndex || T.segmentIndex - F.segmentIndex);
      for (let T = 0; T < R.length; T++) for (let F = T + 1; F < R.length; F++) {
        const $ = R[T], U = R[F];
        B($, U) && (p++, A($, U, ht));
      }
    }
    return p;
  }, "fixPipeCrossings");
  let Et = 0;
  const Nt = 10;
  for (; Et < Nt; ) {
    let p = 0;
    if (p += H(), p += Q(), p += at(), p === 0) break;
    Et++;
  }
  const Gt = /* @__PURE__ */ new Map();
  for (const p of f) {
    const w = [];
    p.tracks.forEach((T) => {
      T.segments.forEach((F) => {
        w.push({
          edgeIndex: F.edgeIndex,
          segmentIndex: F.segmentIndex,
          trackIndex: T.index,
          from: F.from,
          to: F.to
        });
      });
    }), w.sort((T, F) => T.from - F.from);
    const R = [];
    if (w.length > 0) {
      let T = [w[0]], F = w[0].to;
      for (let $ = 1; $ < w.length; $++) {
        const U = w[$];
        U.from < F ? (T.push(U), F = Math.max(F, U.to)) : (R.push(T), T = [U], F = U.to);
      }
      R.push(T);
    }
    for (const T of R) {
      const F = /* @__PURE__ */ new Set();
      T.forEach((ut) => F.add(ut.trackIndex));
      const $ = /* @__PURE__ */ new Map();
      T.forEach((ut) => {
        const Lt = z(ut.edgeIndex);
        $.set(ut.trackIndex, ($.get(ut.trackIndex) ?? 0) + Lt.delta);
      });
      const U = [...F].filter((ut) => ($.get(ut) ?? 0) < -1), ft = [...F].filter((ut) => ($.get(ut) ?? 0) > 1), D = [...F].filter((ut) => Math.abs($.get(ut) ?? 0) <= 1);
      U.sort((ut, Lt) => ($.get(Lt) ?? 0) - ($.get(ut) ?? 0)), ft.sort((ut, Lt) => ($.get(ut) ?? 0) - ($.get(Lt) ?? 0));
      const V = /* @__PURE__ */ a((ut, Lt) => {
        T.filter((Ft) => Ft.trackIndex === ut).forEach((Ft) => {
          const re = x.has(Ft.edgeIndex) ? p.coord : Lt;
          Gt.set(`${Ft.edgeIndex}-${Ft.segmentIndex}`, re);
        });
      }, "assignCoord");
      let Mt = 0;
      for (const ut of U)
        Mt++, V(ut, p.coord - Mt * An);
      if (D.length === 0 && F.size > 0) {
        const ut = [...F].sort((re, Qt) => Math.abs($.get(re) ?? 0) - Math.abs($.get(Qt) ?? 0))[0], Lt = U.indexOf(ut);
        Lt !== -1 && U.splice(Lt, 1);
        const Ft = ft.indexOf(ut);
        Ft !== -1 && ft.splice(Ft, 1), D.push(ut);
      }
      let st = 0;
      for (const ut of D) {
        if (st === 0) V(ut, p.coord);
        else {
          const Lt = st % 2 === 1 ? 1 : -1, Ft = Math.ceil(st / 2);
          V(ut, p.coord + Lt * Ft * An * 0.5);
        }
        st++;
      }
      let Pt = 0;
      for (const ut of ft)
        Pt++, V(ut, p.coord + Pt * An);
    }
  }
  for (const [p, w] of r.entries()) {
    const R = g[p] ?? [];
    if (R.length === 0) continue;
    const T = [], { pSrcPort: F, pDstPort: $ } = J(p, s.get(w.start), s.get(w.end)), U = R.map((Mt) => {
      const st = h[Mt], Pt = Gt.get(`${st.edgeIndex}-${st.segmentIndex}`) ?? st.pipe.coord;
      return {
        orient: st.orientation,
        coord: Pt,
        from: st.from,
        to: st.to
      };
    });
    T.push(F);
    for (let Mt = 0; Mt < U.length; Mt++) {
      const st = U[Mt], Pt = T[T.length - 1], ut = st.orient === "vertical" ? Pt.y : Pt.x, Lt = st.orient === "vertical" ? Pt.x : Pt.y, Ft = U[Mt + 1], re = Mt < U.length - 1;
      if (Math.abs(Lt - st.coord) > xt && T.push(Pe(st, ut)), re && Ft.orient === st.orient)
        if (Math.abs(st.coord - Ft.coord) > xt) {
          const Qt = st.orient === "vertical" ? (ut + Ft.from) / 2 : xo(st, Ft);
          T.push(Pe(st, Qt), Pe(Ft, Qt));
        } else (Mt === 0 || Mt === U.length - 2) && T.push(Pe(st, xo(st, Ft)));
      else if (re) T.push(Pe(st, Ft.coord));
      else {
        const Qt = Math.abs(st.from - ut) < Math.abs(st.to - ut) ? st.to : st.from;
        T.push(Pe(st, Qt));
      }
    }
    const ft = T[T.length - 1];
    (Math.abs(ft.x - $.x) > xt || Math.abs(ft.y - $.y) > xt) && T.push($);
    const D = T[0];
    D && (Math.abs(D.x - F.x) > xt || Math.abs(D.y - F.y) > xt) && T.unshift(F);
    const V = [];
    T.length > 0 && V.push(T[0]);
    for (let Mt = 1; Mt < T.length; Mt++) {
      const st = T[Mt], Pt = V[V.length - 1];
      (Math.abs(st.x - Pt.x) > xt || Math.abs(st.y - Pt.y) > xt) && V.push(st);
    }
    w.points = V;
  }
  for (const p of r) {
    const w = p.__originalEdge;
    w && p.points && (w.points = p.points);
  }
  t.edges = (t.edges ?? []).filter((p) => !p.isLayoutOnly);
  const ue = /* @__PURE__ */ a((p, w) => {
    const R = w.x ?? 0, T = w.y ?? 0, { w: F, h: $ } = rn(w, 0);
    if (F <= 0 || $ <= 0) return p;
    const U = R - F / 2, ft = R + F / 2, D = T - $ / 2, V = T + $ / 2;
    if (p.x < U || p.x > ft || p.y < D || p.y > V) return p;
    const Mt = p.x - U, st = ft - p.x, Pt = p.y - D, ut = V - p.y, Lt = Math.min(Mt, st, Pt, ut);
    return Lt === Mt ? {
      x: U,
      y: p.y
    } : Lt === st ? {
      x: ft,
      y: p.y
    } : Lt === Pt ? {
      x: p.x,
      y: D
    } : {
      x: p.x,
      y: V
    };
  }, "nodeBoundaryClamp");
  for (const p of t.edges) {
    const w = p.points;
    if (!w || w.length < 2) continue;
    const R = p.start, T = p.end, F = R ? s.get(R) : void 0, $ = T ? s.get(T) : void 0;
    F && (w[0] = ue(w[0], F)), $ && (w[w.length - 1] = ue(w[w.length - 1], $));
  }
  return t;
}
a(ti, "routeEdgesOrthogonal");
function ei(t) {
  return t.direction ?? "TB";
}
a(ei, "getSwimlaneDirection");
function ni(t) {
  const e = gr(t), n = t.config.flowchart?.nodeSpacing ?? 40, o = t.config.flowchart?.rankSpacing ?? 100, r = t.config.swimlane?.ignoreCrossLaneEdges ?? !0, s = t.config.swimlane?.optimizeRanksByCrossings ?? !0, i = t.config.swimlane?.automaticLaneOrdering ?? !1, f = ei(t), { ordered: d, coordinates: u } = qs(e, {
    nodeGap: n,
    layerGap: o,
    ignoreCrossLaneEdges: r,
    optimizeRanksByCrossings: s,
    automaticLaneOrdering: i,
    direction: f
  });
  mr(e, d, u, {
    nodeGap: n,
    layerGap: o
  });
  for (const l of t.edges ?? []) delete l.points;
  ti(t, f);
  for (const l of t.edges ?? []) (!l.curve || l.curve === "basis") && (l.curve = "rounded");
  return xs(t, f), ps(t), f;
}
a(ni, "runSwimlaneLayoutCore");
function oi(t) {
  hr(t);
  const e = xr(t);
  t.nodes = e.nodes, t.edges = e.edges;
}
a(oi, "prepareSwimlaneLayout");
var zi = pi({
  prepareLayout: oi,
  runLayoutCore: ni,
  afterPaint: Qo
});
export {
  zi as render
};
