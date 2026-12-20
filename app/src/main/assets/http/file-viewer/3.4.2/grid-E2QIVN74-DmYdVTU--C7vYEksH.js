import { j as Yr, V as Qr } from "./chunk-3GCGMST5-CMieh930-Cv90c7Q4.js";
import { w as Zr } from "./chunk-EBZ3SEQC-Cmr_tn2G-CtEMz3uZ.js";
import { br as Jr, bD as ko, bE as Lo, R as ne, n as l, bF as So } from "./engine-Cqwba5Lg.js";
var Ye, Qe, Ze, Je, tn, en, nn, on, rn, sn, an, cn, Bo, Ro, tt = 1;
function Vo(t, e, o = tt) {
  const n = Math.abs(e.x - t.x), i = Math.abs(e.y - t.y);
  return n <= o && i <= o ? "Z" : i <= o ? "H" : "V";
}
l(Vo, "segmentOrientation");
function zo(t, e = tt) {
  const o = [];
  for (let n = 0; n < t.length - 1; n++) {
    const i = t[n], r = t[n + 1];
    o.push({
      a: i,
      b: r,
      orientation: Vo(i, r, e)
    });
  }
  return o;
}
l(zo, "segmentsFromPoints");
function Fo(t, e = tt) {
  if (t.length === 0) return [];
  const o = [];
  let n = { ...t[0] };
  for (let i = 1; i < t.length; i++) {
    const r = t[i];
    if (r.orientation !== "Z") {
      if (n.orientation === "Z") {
        n = { ...r };
        continue;
      }
      if (n.orientation === r.orientation) {
        if (n.orientation === "H" && Math.abs(n.b.y - r.a.y) <= e && Math.abs(n.a.y - r.a.y) <= e) {
          n.b = r.b;
          continue;
        }
        if (n.orientation === "V" && Math.abs(n.b.x - r.a.x) <= e && Math.abs(n.a.x - r.a.x) <= e) {
          n.b = r.b;
          continue;
        }
      }
      n.orientation !== "Z" && o.push(n), n = { ...r };
    }
  }
  return n.orientation !== "Z" && o.push(n), o;
}
l(Fo, "mergeCollinear");
function z(t, e = tt) {
  if (t.length < 2) return {
    points: [...t],
    segments: [],
    bends: 0
  };
  const o = Fo(zo(t, e).filter((r) => r.orientation !== "Z"), e), n = [];
  for (const [r, s] of o.entries())
    r === 0 && n.push(s.a), n.push(s.b);
  let i = 0;
  for (let r = 1; r < o.length; r++) o[r - 1].orientation !== o[r].orientation && i++;
  return {
    points: n.length > 0 ? n : [...t],
    segments: o,
    bends: i
  };
}
l(z, "normalizePolyline");
function Fn(t, e) {
  if (t.orientation === "Z" || e.orientation === "Z" || t.orientation === e.orientation) return !1;
  const o = t.orientation === "H" ? t : e, n = t.orientation === "V" ? t : e, i = o.a.y, r = Math.min(o.a.x, o.b.x), s = Math.max(o.a.x, o.b.x), a = n.a.x, c = Math.min(n.a.y, n.b.y), d = Math.max(n.a.y, n.b.y);
  if (a >= r && a <= s && i >= c && i <= d) {
    const u = a, h = i, g = Math.abs(u - o.a.x) < 1e-6 && Math.abs(h - o.a.y) < 1e-6 || Math.abs(u - o.b.x) < 1e-6 && Math.abs(h - o.b.y) < 1e-6, x = Math.abs(u - n.a.x) < 1e-6 && Math.abs(h - n.a.y) < 1e-6 || Math.abs(u - n.b.x) < 1e-6 && Math.abs(h - n.b.y) < 1e-6;
    return !(g && x);
  }
  return !1;
}
l(Fn, "segmentsCross");
function K(t, e) {
  return t < e ? -1 : t > e ? 1 : 0;
}
l(K, "compareCodeUnits");
function V(t) {
  const e = t.x ?? 0, o = t.y ?? 0, n = t.width ?? 40, i = t.height ?? 40;
  return {
    cx: e,
    cy: o,
    left: e - n / 2,
    right: e + n / 2,
    top: o - i / 2,
    bottom: o + i / 2
  };
}
l(V, "rectForNode");
function Ho(t, e, o, n, i = 0) {
  if (t.length < 2) return null;
  const r = e === "end" ? t[t.length - 1] : t[0], s = e === "end" ? t[t.length - 2] : t[1], a = s.x - r.x, c = s.y - r.y;
  if (Math.abs(a) <= i && Math.abs(c) <= i) return null;
  if (Math.abs(c) <= i) {
    const d = r.x + Math.sign(a) * o, u = Math.min(r.x, d), h = Math.max(r.x, d);
    return {
      cx: (u + h) / 2,
      cy: r.y,
      left: u,
      right: h,
      top: r.y - n,
      bottom: r.y + n
    };
  }
  if (Math.abs(a) <= i) {
    const d = r.y + Math.sign(c) * o, u = Math.min(r.y, d), h = Math.max(r.y, d);
    return {
      cx: r.x,
      cy: (u + h) / 2,
      left: r.x - n,
      right: r.x + n,
      top: u,
      bottom: h
    };
  }
  return null;
}
l(Ho, "terminalMarkerClearanceRect");
function jo(t, e) {
  const o = e === "start" ? t.arrowTypeStart : t.arrowTypeEnd;
  if (typeof o == "string") {
    const n = o.trim();
    if (n.length > 0) return n !== "none" && n !== "arrow_open";
  }
  return typeof t.type != "string" ? !1 : e === "start" && t.type.startsWith("double_") ? !0 : e === "end" && /arrow_(point|cross|circle|barb)|double_arrow/.test(t.type);
}
l(jo, "hasTerminalMarker");
function jt(t, e, o = 1e-6) {
  return Math.abs(t - e) <= o;
}
l(jt, "approxEqual");
function $o(t, e, o = 1e-6) {
  for (let n = 1; n < t.length; n++) {
    const i = t[n - 1], r = t[n];
    if (jt(i.y, r.y, o) && !jt(i.x, r.x, o)) {
      if (jt(e.y, i.y, o) && e.x >= Math.min(i.x, r.x) - o && e.x <= Math.max(i.x, r.x) + o) return !0;
    } else if (jt(i.x, r.x, o) && !jt(i.y, r.y, o) && jt(e.x, i.x, o) && e.y >= Math.min(i.y, r.y) - o && e.y <= Math.max(i.y, r.y) + o)
      return !0;
  }
  return !1;
}
l($o, "orthogonalPolylineContainsPoint");
function oe(t) {
  let e = 0;
  for (let o = 1; o < t.length; o++) {
    const n = t[o - 1], i = t[o];
    e += Math.abs(i.x - n.x) + Math.abs(i.y - n.y);
  }
  return e;
}
l(oe, "manhattanLength");
function Tt(t, e, o) {
  if (t.x === e.x && t.y === e.y) return !1;
  if (t.y === e.y) {
    const n = t.y, i = Math.min(t.x, e.x), r = Math.max(t.x, e.x), s = n >= o.top && n <= o.bottom, a = Math.max(i, o.left) < Math.min(r, o.right);
    return s && a;
  }
  if (t.x === e.x) {
    const n = t.x, i = Math.min(t.y, e.y), r = Math.max(t.y, e.y), s = n >= o.left && n <= o.right, a = Math.max(i, o.top) < Math.min(r, o.bottom);
    return s && a;
  }
  return !1;
}
l(Tt, "segmentIntersectsRectInterior");
function bt(t, e) {
  for (let o = 1; o < t.length; o++) if (Tt(t[o - 1], t[o], e)) return !0;
  return !1;
}
l(bt, "polylineIntersectsRect");
function Ot(t, e, o) {
  return Math.max(e, Math.min(o, t));
}
l(Ot, "clamp");
var D = "__grid_root__", ts = "edge-label-";
function F(t, e, o) {
  const n = /* @__PURE__ */ new Error(`${t}: ${e}`);
  return n.code = t, n.details = o, n;
}
l(F, "gridError");
var xt = {
  columns: 0,
  rowGap: 50,
  columnGap: 50,
  cellGap: 20,
  containerPadding: 20,
  titleGap: 8,
  horizontalAlign: "center",
  verticalAlign: "center",
  curve: "rounded"
};
function mt(t) {
  return !!t.isEdgeLabel;
}
l(mt, "isEdgeLabelNode");
function Z(t) {
  return typeof t == "number" && Number.isFinite(t) && t > 0;
}
l(Z, "isFinitePositiveNumber");
var $t = 6, dn = 12, Do = 2;
function Hn(t, e) {
  if (!Z(t.width) || !Z(t.height)) return null;
  const o = e === "H" ? t.width : t.height, n = e === "H" ? t.height : t.width, i = Math.max($t, dn), r = Math.max($t, dn);
  return {
    along: o,
    cross: n,
    startInset: i,
    endInset: r,
    requiredAlongSpan: o + i + r + Do
  };
}
l(Hn, "gridLabelSpanRequirement");
function Ko(t, e) {
  const o = e === "H" ? t.width : t.height;
  return Z(o) ? o + $t * 2 : 0;
}
l(Ko, "gridLabelRequiredSegmentLength");
var ht = $t, rt = 14, es = 18, ns = 16, Uo = 128, os = 64, Oo = 2e6, jn = dn, J = 1e-6, is = 7, rs = 8, ct = /* @__PURE__ */ l((t) => z(t, J), "normalizePolyline");
function ln(t, e, o, n) {
  return Math.max(0, Math.min(Math.max(t, e), Math.max(o, n)) - Math.max(Math.min(t, e), Math.min(o, n)));
}
l(ln, "rangeOverlapLength");
function $n(t) {
  const e = ct([...t]).segments;
  for (let o = 0; o < e.length; o++) {
    const n = e[o];
    for (let i = o + 2; i < e.length; i++) {
      const r = e[i];
      if (Fn(n, r)) return !0;
      if (n.orientation !== r.orientation || n.orientation === "Z") continue;
      const s = n.orientation === "H" ? Math.abs(n.a.y - r.a.y) <= J : Math.abs(n.a.x - r.a.x) <= J, a = n.orientation === "H" ? ln(n.a.x, n.b.x, r.a.x, r.b.x) : ln(n.a.y, n.b.y, r.a.y, r.b.y);
      if (s && a > J) return !0;
      const c = n.orientation === "H" ? Math.abs(n.a.y - r.a.y) : Math.abs(n.a.x - r.a.x);
      if (!s && c < is && a >= rs) return !0;
    }
  }
  return !1;
}
l($n, "polylineHasSelfConflict");
var Ao = (Ye = class extends Error {
  constructor(t) {
    super(`Could not place label for edge "${t.edgeId}"`), this.details = t, this.name = "LabelPlacementSearchExhaustedError";
  }
}, l(Ye, "LabelPlacementSearchExhaustedError"), Ye), Wo = (Qe = class extends Error {
  constructor() {
    super("Grid label index work cap exceeded"), this.name = "LabelIndexWorkLimitError";
  }
}, l(Qe, "LabelIndexWorkLimitError"), Qe), ss = (Ze = class {
  constructor(t, e) {
    this.limit = t, this.metrics = e, this.used = 0;
  }
  charge(t) {
    if (!(t <= 0)) {
      if (this.used + t > this.limit) throw new Wo();
      this.used += t, $(this.metrics, "indexWorkUnits", t);
    }
  }
}, l(Ze, "LabelIndexWorkBudget"), Ze), Ce = (Je = class {
  constructor(t, e) {
    this.workBudget = t, this.metrics = e, this.entriesById = /* @__PURE__ */ new Map(), this.sortedByLeft = [], this.dirty = !1;
  }
  upsert(t) {
    const e = !this.entriesById.has(t.id);
    this.entriesById.set(t.id, t), this.dirty = !0, e && this.metrics && (this.metrics.indexCoordinateCount += 4);
  }
  remove(t) {
    this.entriesById.delete(t) && (this.dirty = !0);
  }
  query(t) {
    if (this.dirty) {
      const o = this.entriesById.size;
      this.workBudget.charge(o * Math.max(1, Math.ceil(Math.log2(o + 1)))), this.sortedByLeft = [...this.entriesById.values()].sort((n, i) => n.bounds.left - i.bounds.left || K(n.id, i.id)), this.dirty = !1;
    }
    const e = [];
    for (const o of this.sortedByLeft) {
      if (this.workBudget.charge(1), o.bounds.left > t.right) break;
      Dn(o.bounds, t) && e.push(o);
    }
    return e;
  }
}, l(Je, "CompressedBoundsIndex"), Je);
function un(t, e) {
  return t.left < e.right && t.right > e.left && t.top < e.bottom && t.bottom > e.top;
}
l(un, "rectOverlap");
function ce(t, e) {
  const o = t.width ?? 0, n = t.height ?? 0;
  return {
    cx: e.x,
    cy: e.y,
    left: e.x - o / 2,
    right: e.x + o / 2,
    top: e.y - n / 2,
    bottom: e.y + n / 2
  };
}
l(ce, "labelRectAt");
function qo(t) {
  const e = t.groupTitleRect;
  return e ? {
    cx: (e.left + e.right) / 2,
    cy: (e.top + e.bottom) / 2,
    left: e.left,
    right: e.right,
    top: e.top,
    bottom: e.bottom
  } : null;
}
l(qo, "groupTitleRect");
function $(t, e, o = 1) {
  t && (t[e] += o);
}
l($, "incrementMetric");
function he(t) {
  return { ...t };
}
l(he, "clonePoint");
function Pt(t) {
  return {
    left: t.left,
    right: t.right,
    top: t.top,
    bottom: t.bottom
  };
}
l(Pt, "boundsForRect");
function Te(t) {
  return {
    left: Math.min(t.a.x, t.b.x),
    right: Math.max(t.a.x, t.b.x),
    top: Math.min(t.a.y, t.b.y),
    bottom: Math.max(t.a.y, t.b.y)
  };
}
l(Te, "boundsForSegment");
function Xo(t) {
  if (t.length === 0) return null;
  let e = t[0].x, o = t[0].x, n = t[0].y, i = t[0].y;
  for (const r of t.slice(1))
    e = Math.min(e, r.x), o = Math.max(o, r.x), n = Math.min(n, r.y), i = Math.max(i, r.y);
  return {
    left: e,
    right: o,
    top: n,
    bottom: i
  };
}
l(Xo, "boundsForPoints");
function Yo(t, e) {
  return {
    left: Math.min(t.left, e.left),
    right: Math.max(t.right, e.right),
    top: Math.min(t.top, e.top),
    bottom: Math.max(t.bottom, e.bottom)
  };
}
l(Yo, "mergeBounds");
function Qo(t, e) {
  return {
    left: t.left - e,
    right: t.right + e,
    top: t.top - e,
    bottom: t.bottom + e
  };
}
l(Qo, "expandBounds");
function Dn(t, e) {
  return t.left <= e.right && t.right >= e.left && t.top <= e.bottom && t.bottom >= e.top;
}
l(Dn, "boundsOverlap");
function Kn(t) {
  return (t.length <= 2 ? t.map((e, o) => o) : [
    ...t.slice(1, -1).map((e, o) => o + 1),
    0,
    t.length - 1
  ]).map((e, o) => ({
    segment: t[e],
    segmentIndex: e,
    order: o
  }));
}
l(Kn, "candidateSegmentsFromSegments");
function Un(t, e) {
  return ["start", "end"].filter((o) => jo(t, o)).map((o) => Ho(e, o, jn, 7, J)).filter((o) => o !== null);
}
l(Un, "markerClearanceRectsFromPoints");
function ke(t, e) {
  const o = ct(e);
  return {
    points: o.points,
    segments: o.segments,
    candidateSegments: Kn(o.segments),
    markerRects: Un(t, o.points)
  };
}
l(ke, "buildEdgeGeometry");
function Dt(t) {
  return t.orientation === "H" ? Math.abs(t.b.x - t.a.x) : Math.abs(t.b.y - t.a.y);
}
l(Dt, "segmentLength");
function Zo(t, e) {
  const o = [
    {
      x: e.left,
      y: e.top
    },
    {
      x: e.right,
      y: e.top
    },
    {
      x: e.right,
      y: e.bottom
    },
    {
      x: e.left,
      y: e.bottom
    }
  ];
  for (let n = 0; n < o.length; n++) if (Tt(o[n], o[(n + 1) % o.length], t)) return !0;
  return !1;
}
l(Zo, "borderCutsRect");
function Wn(t) {
  return Number.isFinite(t.x) && Number.isFinite(t.y);
}
l(Wn, "hasFinitePosition");
function Ct(t, e, o) {
  const n = e?.get(t.id);
  if (n) return ct(n).points;
  const i = o?.edgeGeometryById.get(t.id);
  return i ? i.points : ct(t.points ?? []).points;
}
l(Ct, "pointsForEdge");
function Le(t, e, o) {
  if (!e?.has(t.id)) {
    const n = o?.edgeGeometryById.get(t.id);
    if (n) return n.markerRects;
  }
  return Un(t, Ct(t, e, o));
}
l(Le, "markerClearanceRectsForEdge");
function ue(t, e, o, n) {
  return Math.max(Math.min(t, e), Math.min(o, n)) < Math.min(Math.max(t, e), Math.max(o, n)) - J;
}
l(ue, "rangeOverlaps");
function Jo(t, e, o) {
  const n = Ot(Math.min(t.start, t.end), e, o), i = Ot(Math.max(t.start, t.end), e, o);
  return i - n > J ? {
    start: n,
    end: i
  } : null;
}
l(Jo, "clampInterval");
function ti(t, e, o) {
  const n = t.map((r) => Jo(r, e, o)).filter((r) => r !== null).sort((r, s) => r.start - s.start || r.end - s.end);
  if (n.length === 0) return [];
  const i = [n[0]];
  for (let r = 1; r < n.length; r++) {
    const s = n[r], a = i[i.length - 1];
    s.start <= a.end + J ? a.end = Math.max(a.end, s.end) : i.push(s);
  }
  return i;
}
l(ti, "mergeBlockedLabelIntervals");
function Ve(t, e, o, n) {
  if (e - t <= J) return [];
  const i = [];
  let r = t;
  for (const d of ti(o, t, e))
    d.start - r > J && i.push({
      start: r,
      end: d.start
    }), r = Math.max(r, d.end);
  e - r > J && i.push({
    start: r,
    end: e
  });
  const s = i.map((d) => ({
    value: Ot(n, d.start, d.end),
    start: d.start,
    end: d.end
  }));
  s.sort((d, u) => {
    const h = Math.abs(d.value - n) - Math.abs(u.value - n);
    if (Math.abs(h) > J) return h;
    const g = u.end - u.start - (d.end - d.start);
    return Math.abs(g) > J ? g : d.value - u.value;
  });
  const a = /* @__PURE__ */ new Set(), c = [];
  for (const d of s) {
    const u = Math.round(d.value * 1e6) / 1e6;
    a.has(u) || (a.add(u), c.push(d.value));
  }
  return c;
}
l(Ve, "centerCandidatesFromIntervals");
function ei(t) {
  return t.isGroup || mt(t) && !Wn(t) ? null : V(t);
}
l(ei, "obstacleRectForNode");
function ni(t, e) {
  const o = e?.edgeGeometryById.get(t.id);
  return o ? o.candidateSegments : Kn(ct(t.points ?? []).segments);
}
l(ni, "candidateSegments");
function qn(t, e, o) {
  const n = t.edgeGeometryById.get(e);
  n && n.segments.forEach((i, r) => t.segmentIndex.remove(`${e}:${r}`)), t.edgeGeometryById.set(e, o), o.segments.forEach((i, r) => {
    t.segmentIndex.upsert({
      id: `${e}:${r}`,
      edgeId: e,
      segment: i,
      bounds: Te(i)
    });
  });
}
l(qn, "storeEdgeGeometry");
function _t(t, e, o) {
  const n = ke(e, o);
  e.points = n.points.map(he), qn(t, e.id, n);
}
l(_t, "setEdgePoints");
function oi(t, e) {
  t.placedLabelIndex.upsert({
    id: `label:${e.nodeId}`,
    nodeId: e.nodeId,
    rect: e.rect,
    bounds: Pt(e.rect)
  });
}
l(oi, "upsertPlacedLabelObstacle");
function ii(t, e, o) {
  const n = {
    edgeById: /* @__PURE__ */ new Map(),
    edgeGeometryById: /* @__PURE__ */ new Map(),
    obstacleIndex: new Ce(e, o),
    placedLabelIndex: new Ce(e, o),
    groupBorderIndex: new Ce(e, o),
    segmentIndex: new Ce(e, o),
    searchBounds: {
      left: 0,
      right: 0,
      top: 0,
      bottom: 0
    },
    metrics: o
  };
  let i = null;
  const r = /* @__PURE__ */ l((s) => {
    i = i ? Yo(i, s) : { ...s };
  }, "rememberBounds");
  for (const s of t.nodes) {
    if (s.isGroup) {
      const d = V(s), u = Pt(d);
      n.groupBorderIndex.upsert({
        id: `border:${s.id}`,
        rect: d,
        bounds: u
      }), r(u);
      const h = qo(s);
      if (h) {
        const g = Pt(h);
        n.obstacleIndex.upsert({
          id: `title:${s.id}`,
          rect: h,
          bounds: g
        }), r(g);
      }
      continue;
    }
    const a = ei(s);
    if (!a) continue;
    const c = {
      id: `${mt(s) ? "label" : "node"}:${s.id}`,
      rect: a,
      bounds: Pt(a),
      nodeId: s.id
    };
    mt(s) ? n.placedLabelIndex.upsert(c) : n.obstacleIndex.upsert(c), r(c.bounds);
  }
  for (const s of t.edges) {
    n.edgeById.set(s.id, s);
    const a = ke(s, s.points ?? []);
    qn(n, s.id, a);
    const c = Xo(a.points);
    c && r(c);
  }
  return n.searchBounds = Qo(i ?? {
    left: 0,
    right: 0,
    top: 0,
    bottom: 0
  }, 128), n;
}
l(ii, "createEdgeLabelContext");
function Wt(t, e, o, n = {}) {
  $(t.metrics, o);
  const i = [], r = /* @__PURE__ */ l((s) => {
    for (const a of s)
      a.nodeId && (a.nodeId === n.excludeNodeId || n.skipNodeIds?.has(a.nodeId)) || i.push(a);
  }, "appendEntries");
  return r(t.obstacleIndex.query(e)), r(t.placedLabelIndex.query(e)), $(t.metrics, "obstacleCandidatesVisited", i.length), i;
}
l(Wt, "queryObstacleEntries");
function ze(t, e, o, n, i) {
  $(t.metrics, i);
  const r = n ? new Set(n.keys()) : void 0, s = [], a = t.segmentIndex.query(e);
  for (const d of a)
    d.edgeId === o || r?.has(d.edgeId) || s.push(d);
  let c = a.length;
  if (n) for (const [d, u] of n) {
    if (d === o) continue;
    const h = t.edgeById.get(d);
    h && ke(h, u).segments.forEach((g, x) => {
      const p = Te(g);
      Dn(p, e) && (c += 1, s.push({
        id: `override:${d}:${x}`,
        edgeId: d,
        segment: g,
        bounds: p
      }));
    });
  }
  return $(t.metrics, "segmentCandidatesVisited", c), s;
}
l(ze, "queryForeignSegments");
function Fe(t, e, o, n) {
  $(t.metrics, "foreignEdgeLookups");
  const i = /* @__PURE__ */ new Set();
  for (const r of ze(t, Pt(e), o, n, "segmentRectQueries")) Tt(r.segment.a, r.segment.b, e) && i.add(r.edgeId);
  return [...i].sort(K);
}
l(Fe, "foreignEdgeIdsIntersectingRect");
function Xn(t, e) {
  return !Z(e.width) || !Z(e.height) ? null : t.orientation === "H" ? {
    left: Math.min(t.a.x, t.b.x) - e.width / 2,
    right: Math.max(t.a.x, t.b.x) + e.width / 2,
    top: t.a.y - e.height / 2,
    bottom: t.a.y + e.height / 2
  } : {
    left: t.a.x - e.width / 2,
    right: t.a.x + e.width / 2,
    top: Math.min(t.a.y, t.b.y) - e.height / 2,
    bottom: Math.max(t.a.y, t.b.y) + e.height / 2
  };
}
l(Xn, "obstacleBandQueryBounds");
function ri(t, e, o) {
  if (t.orientation === "H") {
    const i = (e.width ?? 0) + ht * 2 + rt;
    return {
      left: Math.min(t.a.x, t.b.x) - i,
      right: Math.max(t.a.x, t.b.x) + i,
      top: o.top,
      bottom: o.bottom
    };
  }
  const n = (e.height ?? 0) + ht * 2 + rt;
  return {
    left: o.left,
    right: o.right,
    top: Math.min(t.a.y, t.b.y) - n,
    bottom: Math.max(t.a.y, t.b.y) + n
  };
}
l(ri, "detourLineQueryBounds");
function si(t, e) {
  return t.orientation === "H" ? {
    left: Math.min(t.a.x, t.b.x) - ht,
    right: Math.max(t.a.x, t.b.x) + ht,
    top: e.top,
    bottom: e.bottom
  } : {
    left: e.left,
    right: e.right,
    top: Math.min(t.a.y, t.b.y) - ht,
    bottom: Math.max(t.a.y, t.b.y) + ht
  };
}
l(si, "rerouteLineQueryBounds");
function de(t, e, o, n, i, r) {
  for (const s of Wt(n, Pt(t), "obstacleRectQueries", { excludeNodeId: o })) if (un(t, s.rect)) return !1;
  for (const s of n.groupBorderIndex.query(Pt(t))) if (Zo(t, s.rect)) return !1;
  for (const s of Le(e, i, n)) if (un(t, s)) return !1;
  for (const s of ze(n, Pt(t), e.id, i, "segmentRectQueries"))
    if (!r?.has(s.edgeId) && Tt(s.segment.a, s.segment.b, t))
      return !1;
  return !0;
}
l(de, "rectSafeForLabel");
function ai(t, e) {
  return e.orientation === "Z" ? 0 : Ko(t, e.orientation);
}
l(ai, "requiredSegmentLength");
function He(t, e, o, n, i, r) {
  if (!Z(e.width) || !Z(e.height)) return null;
  const s = e.width, a = e.height, c = o.orientation === "H" ? s / 2 + ht : a / 2 + ht, d = o.orientation === "H" ? Math.min(o.a.x, o.b.x) + c : Math.min(o.a.y, o.b.y) + c, u = o.orientation === "H" ? Math.max(o.a.x, o.b.x) - c : Math.max(o.a.y, o.b.y) - c;
  if (u - d <= J) return null;
  const h = [], g = Xn(o, e);
  if (!g) return null;
  const x = /* @__PURE__ */ l((p) => {
    if (o.orientation === "H") {
      ue(o.a.y - a / 2, o.a.y + a / 2, p.top, p.bottom) && h.push({
        start: p.left - s / 2,
        end: p.right + s / 2
      });
      return;
    }
    ue(o.a.x - s / 2, o.a.x + s / 2, p.left, p.right) && h.push({
      start: p.top - a / 2,
      end: p.bottom + a / 2
    });
  }, "addRect");
  for (const p of Wt(n, g, "obstacleBandQueries", { excludeNodeId: e.id })) x(p.rect);
  for (const p of Le(t, i, n)) x(p);
  if (r) for (const p of ze(n, g, t.id, i, "segmentBandQueries")) {
    const m = p.segment;
    if (o.orientation === "H") {
      const w = o.a.y - e.height / 2, I = o.a.y + e.height / 2;
      m.orientation === "H" ? w < m.a.y && I > m.a.y && h.push({
        start: Math.min(m.a.x, m.b.x) - e.width / 2,
        end: Math.max(m.a.x, m.b.x) + e.width / 2
      }) : ue(w, I, Math.min(m.a.y, m.b.y), Math.max(m.a.y, m.b.y)) && h.push({
        start: m.a.x - e.width / 2,
        end: m.a.x + e.width / 2
      });
      continue;
    }
    const f = o.a.x - e.width / 2, b = o.a.x + e.width / 2;
    m.orientation === "V" ? f < m.a.x && b > m.a.x && h.push({
      start: Math.min(m.a.y, m.b.y) - e.height / 2,
      end: Math.max(m.a.y, m.b.y) + e.height / 2
    }) : ue(f, b, Math.min(m.a.x, m.b.x), Math.max(m.a.x, m.b.x)) && h.push({
      start: m.a.y - e.height / 2,
      end: m.a.y + e.height / 2
    });
  }
  return {
    low: d,
    high: u,
    blocked: h
  };
}
l(He, "blockedCenterIntervals");
function ci(t, e, o, n) {
  if (Dt(o) < ai(e, o)) return null;
  const i = He(t, e, o, n, void 0, !0);
  if (!i) return null;
  const r = o.orientation === "H" ? (Math.min(o.a.x, o.b.x) + Math.max(o.a.x, o.b.x)) / 2 : (Math.min(o.a.y, o.b.y) + Math.max(o.a.y, o.b.y)) / 2, s = Ve(i.low, i.high, i.blocked, r);
  for (const a of s) {
    const c = o.orientation === "H" ? {
      x: a,
      y: o.a.y
    } : {
      x: o.a.x,
      y: a
    };
    if (de(ce(e, c), t, e.id, n)) return c;
  }
  return null;
}
l(ci, "placementOnExistingSegment");
function di(t, e, o, n, i) {
  const r = He(t, e, o, n, void 0, !1);
  if (!r) return null;
  const s = o.orientation === "H" ? (Math.min(o.a.x, o.b.x) + Math.max(o.a.x, o.b.x)) / 2 : (Math.min(o.a.y, o.b.y) + Math.max(o.a.y, o.b.y)) / 2, a = Ve(r.low, r.high, r.blocked, s);
  for (const c of a) {
    const d = o.orientation === "H" ? {
      x: c,
      y: o.a.y
    } : {
      x: o.a.x,
      y: c
    }, u = ce(e, d), h = /* @__PURE__ */ new Map(), g = Fe(n, u, t.id).map((p) => n.edgeById.get(p)).filter((p) => p !== void 0);
    let x = !0;
    for (const p of g) {
      const m = le(p, u, n, i, h);
      if (!m) {
        x = !1;
        break;
      }
      h.set(p.id, m);
    }
    if (x && de(u, t, e.id, n, h)) {
      for (const [p, m] of h) {
        const f = n.edgeById.get(p);
        f && _t(n, f, m);
      }
      return d;
    }
  }
  return null;
}
l(di, "placementOnExistingSegmentWithReroutes");
function ge(t, e, o) {
  for (const n of ct(t).segments) for (const i of Wt(e, Te(n), "obstaclePolylineQueries", { skipNodeIds: o })) if (Tt(n.a, n.b, i.rect)) return !0;
  return !1;
}
l(ge, "polylineHitsProtectedObstacles");
function Qt(t, e, o) {
  const n = o.get(t);
  return !n || $o(e, n.center, J);
}
l(Qt, "labelStillAnchored");
function Yn(t) {
  const e = [];
  for (let o = 0; o < ns; o++) {
    const n = t + rt + o * es;
    e.push(-n, n);
  }
  return e;
}
l(Yn, "detourOffsets");
function Ie(t, e) {
  const o = /* @__PURE__ */ new Map();
  for (const n of t) {
    const i = Math.round(n * 1e6) / 1e6;
    o.has(i) || o.set(i, n);
  }
  return [...o.values()].sort((n, i) => {
    const r = Math.abs(n - e) - Math.abs(i - e);
    return Math.abs(r) > J ? r : n - i;
  });
}
l(Ie, "uniqueSortedCandidates");
function Qn(t, e, o, n) {
  if (!Z(e.width) || !Z(e.height)) return [];
  const i = e.width, r = e.height, s = o.orientation === "H" ? o.a.y : o.a.x, a = o.orientation === "H" ? r / 2 : i / 2, c = Yn(a).map((u) => s + u), d = /* @__PURE__ */ l((u) => {
    if (o.orientation === "H") {
      c.push(u.top - a - rt), c.push(u.bottom + a + rt);
      return;
    }
    c.push(u.left - a - rt), c.push(u.right + a + rt);
  }, "addRect");
  for (const u of Wt(n, ri(o, e, n.searchBounds), "obstacleBandQueries", { excludeNodeId: e.id })) d(u.rect);
  for (const u of Le(t, void 0, n)) d(u);
  return Ie(c, s).slice(0, Uo);
}
l(Qn, "detourLineCandidates");
function hn(t, e, o, n, i) {
  const r = t.orientation === "H" ? t.a.y : t.a.x, s = [];
  for (const d of Yn(0)) t.orientation === "H" ? s.push(d < 0 ? e.top + d : e.bottom + d) : s.push(d < 0 ? e.left + d : e.right + d);
  const a = /* @__PURE__ */ l((d) => {
    if (t.orientation === "H") {
      s.push(d.top - rt), s.push(d.bottom + rt);
      return;
    }
    s.push(d.left - rt), s.push(d.right + rt);
  }, "addRect");
  for (const d of Wt(o, si(t, o.searchBounds), "obstacleBandQueries", { skipNodeIds: n })) a(d.rect);
  const c = Ie(s, r);
  return (i?.orientation === t.orientation ? c.filter((d) => i.side === "top" ? d < e.top : i.side === "bottom" ? d > e.bottom : i.side === "left" ? d < e.left : d > e.right) : c).slice(0, Uo);
}
l(hn, "rerouteLineCandidates");
function li(t, e, o, n, i) {
  if (!Z(e.width) || !Z(e.height)) return [];
  const r = e.width, s = e.height, a = o.orientation === "H" ? {
    orientation: "H",
    a: {
      x: o.a.x,
      y: n
    },
    b: {
      x: o.b.x,
      y: n
    }
  } : {
    orientation: "V",
    a: {
      x: n,
      y: o.a.y
    },
    b: {
      x: n,
      y: o.b.y
    }
  }, c = He(t, e, a, i, void 0, !1);
  if (!c) {
    const u = o.orientation === "H" ? (Math.min(o.a.x, o.b.x) + Math.max(o.a.x, o.b.x)) / 2 : (Math.min(o.a.y, o.b.y) + Math.max(o.a.y, o.b.y)) / 2, h = [u], g = Xn(a, e), x = /* @__PURE__ */ l((p) => {
      if (o.orientation === "H") {
        h.push(p.left - rt - r / 2), h.push(p.right + rt + r / 2);
        return;
      }
      h.push(p.top - rt - s / 2), h.push(p.bottom + rt + s / 2);
    }, "addRect");
    if (g) for (const p of Wt(i, g, "obstacleBandQueries", { excludeNodeId: e.id })) x(p.rect);
    return Ie(h, u).slice(0, os);
  }
  const d = o.orientation === "H" ? (Math.min(o.a.x, o.b.x) + Math.max(o.a.x, o.b.x)) / 2 : (Math.min(o.a.y, o.b.y) + Math.max(o.a.y, o.b.y)) / 2;
  return Ve(c.low, c.high, c.blocked, d);
}
l(li, "detourCenterCandidates");
function Zn(t, e, o) {
  return e + (e >= t ? 1 : -1) * (o + ht);
}
l(Zn, "detourReturnCoordinate");
var as = {
  along: /* @__PURE__ */ l((t) => t.x, "along"),
  cross: /* @__PURE__ */ l((t) => t.y, "cross"),
  point: /* @__PURE__ */ l((t, e) => ({
    x: t,
    y: e
  }), "point"),
  labelAlongSize: /* @__PURE__ */ l((t) => t.width ?? 0, "labelAlongSize"),
  labelCrossSize: /* @__PURE__ */ l((t) => t.height ?? 0, "labelCrossSize")
}, cs = {
  along: /* @__PURE__ */ l((t) => t.y, "along"),
  cross: /* @__PURE__ */ l((t) => t.x, "cross"),
  point: /* @__PURE__ */ l((t, e) => ({
    x: e,
    y: t
  }), "point"),
  labelAlongSize: /* @__PURE__ */ l((t) => t.height ?? 0, "labelAlongSize"),
  labelCrossSize: /* @__PURE__ */ l((t) => t.width ?? 0, "labelCrossSize")
};
function Jn(t) {
  return t.orientation === "H" ? as : cs;
}
l(Jn, "detourAxis");
function ui(t, e, o, n, i, r) {
  if (!Z(n.width) || !Z(n.height)) return null;
  const s = t[e], a = t[e + 1], c = Jn(o), d = c.cross(o.a), u = c.along(s), h = c.along(a), g = c.labelAlongSize(n) + ht * 2, x = i - g / 2, p = i + g / 2, m = x < Math.min(u, h) - J, f = p > Math.max(u, h) + J, b = h >= u ? 1 : -1, w = Math.max(0, Math.min(jn, Math.abs(h - u) / 2 - J)), I = u + b * w, C = h - b * w;
  if (!m && !f) return ct([
    ...t.slice(0, e),
    s,
    c.point(x, d),
    c.point(x, r),
    c.point(p, r),
    c.point(p, d),
    a,
    ...t.slice(e + 2)
  ]).points;
  const R = Zn(d, r, c.labelCrossSize(n) / 2), y = [...t.slice(0, e), s];
  return m ? y.push(c.point(I, d), c.point(I, R), c.point(x, R), c.point(x, r)) : y.push(c.point(x, d), c.point(x, r)), y.push(c.point(p, r)), f ? y.push(c.point(p, R), c.point(C, R), c.point(C, d)) : y.push(c.point(p, d)), y.push(a, ...t.slice(e + 2)), ct(y).points;
}
l(ui, "buildLabelDetourPoints");
function hi(t, e, o, n, i, r, s) {
  if (!Z(n.width) || !Z(n.height)) return null;
  const a = t[e], c = t[e + 1], d = s ? 4 : 2, u = Jn(o), h = u.cross(o.a), g = u.along(a), x = u.along(c), p = u.labelAlongSize(n) + ht * 2, m = i - p / 2, f = i + p / 2, b = x >= g ? 1 : -1, w = Math.max(0, Math.min(jn, Math.abs(x - g) / d - J)), I = g + b * w, C = x - b * w, R = Zn(h, r, u.labelCrossSize(n) / 2);
  return ct([
    ...t.slice(0, e),
    a,
    u.point(I, h),
    u.point(I, r),
    u.point(m, r),
    u.point(f, r),
    u.point(f, R),
    u.point(C, R),
    u.point(C, h),
    c,
    ...t.slice(e + 2)
  ]).points;
}
l(hi, "buildExtendedLabelDetourPoints");
function fi(t, e) {
  if (!Z(e.width) || !Z(e.height)) return [];
  if (t.orientation === "H") {
    const i = Math.min(t.a.x, t.b.x), r = Math.max(t.a.x, t.b.x);
    return [i - e.width / 2 - rt, r + e.width / 2 + rt];
  }
  const o = Math.min(t.a.y, t.b.y), n = Math.max(t.a.y, t.b.y);
  return [o - e.height / 2 - rt, n + e.height / 2 + rt];
}
l(fi, "externalDetourCenterCandidates");
function to(t, e) {
  let o = 0, n = 0;
  for (const i of ct([...t]).segments)
    Tt(i.a, i.b, e) && (o++, i.orientation === "H" ? n += Math.max(0, Math.min(Math.max(i.a.x, i.b.x), e.right) - Math.max(Math.min(i.a.x, i.b.x), e.left)) : i.orientation === "V" && (n += Math.max(0, Math.min(Math.max(i.a.y, i.b.y), e.bottom) - Math.max(Math.min(i.a.y, i.b.y), e.top))));
  return {
    count: o,
    length: n
  };
}
l(to, "blockedIntersectionScore");
function fn(t, e, o) {
  const n = to(t, e);
  return n.count < o.count || n.count === o.count && n.length < o.length - J;
}
l(fn, "reducesBlockedIntersections");
function gi(t, e, o) {
  const n = ct([...t]).segments.find((s) => Tt(s.a, s.b, e));
  if (!n || n.orientation === "Z") return null;
  const i = n.orientation === "H" ? Math.abs(n.a.y - e.top) <= Math.abs(e.bottom - n.a.y) ? "top" : "bottom" : Math.abs(n.a.x - e.left) <= Math.abs(e.right - n.a.x) ? "left" : "right", r = o.map((s) => s.edgeId).sort(K);
  return {
    key: JSON.stringify([
      r,
      n.orientation,
      i
    ]),
    orientation: n.orientation,
    side: i
  };
}
l(gi, "rerouteLane");
function pi(t, e, o, n, i, r, s) {
  const a = ct(e), c = to(a.points, n), d = a.segments[o];
  if (!d || d.orientation === "Z") return null;
  const u = a.points[o], h = a.points[o + 1], g = r.get(t.id)?.nodeId, x = /* @__PURE__ */ new Set();
  if (g && x.add(g), d.orientation === "H") {
    const w = Math.min(u.x, h.x), I = Math.max(u.x, h.x), C = Math.max(w, n.left - ht), R = Math.min(I, n.right + ht);
    if (R - C <= J)
      return $(i.metrics, "rerouteRejectedDegenerateSpan"), null;
    for (const y of hn(d, n, i, x, s)) {
      $(i.metrics, "rerouteCandidatesEvaluated");
      const v = ct([
        ...a.points.slice(0, o),
        u,
        {
          x: C,
          y: d.a.y
        },
        {
          x: C,
          y
        },
        {
          x: R,
          y
        },
        {
          x: R,
          y: d.a.y
        },
        h,
        ...a.points.slice(o + 2)
      ]).points;
      if (bt(v, n) && !fn(v, n, c)) {
        $(i.metrics, "rerouteRejectedBlockedRect");
        continue;
      }
      if (bt(v, n) && $(i.metrics, "reroutePartialProgressCandidates"), ge(v, i, x)) {
        $(i.metrics, "rerouteRejectedProtectedObstacle");
        continue;
      }
      if (!Qt(t.id, v, r)) {
        $(i.metrics, "rerouteRejectedLabelAnchor");
        continue;
      }
      return v;
    }
    return null;
  }
  const p = Math.min(u.y, h.y), m = Math.max(u.y, h.y), f = Math.max(p, n.top - ht), b = Math.min(m, n.bottom + ht);
  if (b - f <= J)
    return $(i.metrics, "rerouteRejectedDegenerateSpan"), null;
  for (const w of hn(d, n, i, x, s)) {
    $(i.metrics, "rerouteCandidatesEvaluated");
    const I = ct([
      ...a.points.slice(0, o),
      u,
      {
        x: d.a.x,
        y: f
      },
      {
        x: w,
        y: f
      },
      {
        x: w,
        y: b
      },
      {
        x: d.a.x,
        y: b
      },
      h,
      ...a.points.slice(o + 2)
    ]).points;
    if (bt(I, n) && !fn(I, n, c)) {
      $(i.metrics, "rerouteRejectedBlockedRect");
      continue;
    }
    if (bt(I, n) && $(i.metrics, "reroutePartialProgressCandidates"), ge(I, i, x)) {
      $(i.metrics, "rerouteRejectedProtectedObstacle");
      continue;
    }
    if (!Qt(t.id, I, r)) {
      $(i.metrics, "rerouteRejectedLabelAnchor");
      continue;
    }
    return I;
  }
  return null;
}
l(pi, "rerouteSegmentAroundRect");
function le(t, e, o, n, i, r) {
  let s = Ct(t, i, o);
  for (let a = 0; a < 8; a++) {
    if (!bt(s, e)) return s;
    const c = ct(s), d = c.points.findIndex((h, g) => g === c.points.length - 1 ? !1 : Tt(h, c.points[g + 1], e));
    if (d < 0) return s;
    const u = pi(t, c.points, d, e, o, n, r);
    if (!u) return null;
    s = u;
  }
  return bt(s, e) ? null : s;
}
l(le, "rerouteForeignEdgeAroundRect");
function mi(t, e, o, n, i) {
  const r = Ct(t, i, o);
  let s = r;
  for (let a = 0; a < 2; a++) {
    let c = !1;
    for (const d of e) {
      if (!bt(s, d.rect)) continue;
      $(o.metrics, "individualLabelRerouteAttempts"), i.set(t.id, s);
      const u = le(t, d.rect, o, n, i);
      if (!u)
        return i.set(t.id, r), null;
      $(o.metrics, "individualLabelRerouteSuccesses"), s = u, c = !0;
    }
    if (e.every((d) => !bt(s, d.rect))) return s;
    if (!c) break;
  }
  return i.set(t.id, r), null;
}
l(mi, "rerouteForeignEdgeAroundLabels");
function yi(t, e, o, n, i) {
  if (!Z(e.width) || !Z(e.height)) return null;
  const r = Ct(t, void 0, n), s = o.segment;
  for (const a of Qn(t, e, s, n)) {
    const c = Ie(fi(s, e), s.orientation === "H" ? (Math.min(s.a.x, s.b.x) + Math.max(s.a.x, s.b.x)) / 2 : (Math.min(s.a.y, s.b.y) + Math.max(s.a.y, s.b.y)) / 2);
    for (const d of c) {
      const u = hi(r, o.segmentIndex, s, e, d, a, t.start === t.end);
      if (!u || t.start === t.end && $n(u) || ge(u, n, /* @__PURE__ */ new Set([e.id]))) continue;
      const h = s.orientation === "H" ? {
        x: d,
        y: a
      } : {
        x: a,
        y: d
      }, g = ce(e, h), x = /* @__PURE__ */ new Map([[t.id, u]]), p = Fe(n, g, t.id, x).map((f) => n.edgeById.get(f)).filter((f) => f !== void 0);
      let m = !0;
      for (const f of p) {
        const b = le(f, g, n, i, x);
        if (!b) {
          m = !1;
          break;
        }
        x.set(f.id, b);
      }
      if (m && de(g, t, e.id, n, x)) {
        _t(n, t, u);
        for (const [f, b] of x) {
          if (f === t.id) continue;
          const w = n.edgeById.get(f);
          w && _t(n, w, b);
        }
        return h;
      }
    }
  }
  return null;
}
l(yi, "labelPlacementWithExtendedDetour");
function xi(t, e, o, n, i) {
  if (!Z(e.width) || !Z(e.height)) return null;
  const r = Ct(t, void 0, n), s = o.segment;
  for (const a of Qn(t, e, s, n)) {
    const c = li(t, e, s, a, n);
    for (const d of c) {
      const u = ui(r, o.segmentIndex, s, e, d, a);
      if (!u || t.start === t.end && $n(u) || ge(u, n, /* @__PURE__ */ new Set([e.id]))) continue;
      const h = s.orientation === "H" ? {
        x: d,
        y: a
      } : {
        x: a,
        y: d
      }, g = ce(e, h), x = /* @__PURE__ */ new Map([[t.id, u]]), p = Fe(n, g, t.id, x).map((f) => n.edgeById.get(f)).filter((f) => f !== void 0);
      let m = !0;
      for (const f of p) {
        const b = le(f, g, n, i, x);
        if (!b) {
          m = !1;
          break;
        }
        x.set(f.id, b);
      }
      if (m && de(g, t, e.id, n, x)) {
        _t(n, t, u);
        for (const [f, b] of x) {
          if (f === t.id) continue;
          const w = n.edgeById.get(f);
          w && _t(n, w, b);
        }
        return h;
      }
    }
  }
  return null;
}
l(xi, "labelPlacementWithDetour");
function bi(t) {
  return !!(t && mt(t));
}
l(bi, "isPreparedLabelNode");
function eo(t, e, o) {
  const n = t.points?.find((a) => Number.isFinite(a.x) && Number.isFinite(a.y)), i = t.start ? o.get(t.start) : void 0, r = t.end ? o.get(t.end) : void 0, s = n ?? (i && Wn(i) ? i : void 0) ?? r;
  if (s && Number.isFinite(s.x) && Number.isFinite(s.y)) {
    e.x = s.x, e.y = s.y;
    return;
  }
  delete e.x, delete e.y;
}
l(eo, "parkDegenerateLabel");
function wi(t, e, o) {
  let n;
  for (const i of ct(t.points ?? []).segments)
    i.orientation !== "Z" && (!n || Dt(i) > Dt(n)) && (n = i);
  if (!n) {
    eo(t, e, o);
    return;
  }
  e.x = (n.a.x + n.b.x) / 2, e.y = (n.a.y + n.b.y) / 2;
}
l(wi, "placeLabelAtRouteMidpoint");
function Ii(t) {
  return `${ts}${t.start ?? ""}-${t.end ?? ""}-${t.id}`;
}
l(Ii, "preferredGridLabelNodeId");
function Mi(t, e) {
  const o = t.labelNodeId ?? Ii(t);
  let n = o, i = 1;
  for (; ; ) {
    if (!e.has(n)) return n;
    n = `${o}-${i}`, i += 1;
  }
}
l(Mi, "ensureUniqueGridLabelNodeId");
function vi(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t.nodes) e.set(n.id, n);
  const o = [];
  for (const n of t.edges) {
    if (!n.label || n.label.length === 0) continue;
    const i = n.start ? e.get(n.start) : void 0, r = n.labelNodeId ? e.get(n.labelNodeId) : void 0;
    if (bi(r)) {
      r.label = n.label, r.labelStyle = Array.isArray(n.labelStyle) ? n.labelStyle[0] : n.labelStyle ?? "", r.edgeStart = n.start ?? "", r.edgeEnd = n.end ?? "", i?.dir && (r.dir = i.dir), n.label = void 0, n.text = void 0;
      continue;
    }
    const s = Mi(n, e), a = {
      id: s,
      label: n.label,
      edgeStart: n.start ?? "",
      edgeEnd: n.end ?? "",
      shape: "labelRect",
      width: 0,
      height: 0,
      isEdgeLabel: !0,
      isDummy: !0,
      isGroup: !1,
      parentId: void 0,
      labelStyle: Array.isArray(n.labelStyle) ? n.labelStyle[0] : n.labelStyle ?? "",
      ...i?.dir ? { dir: i.dir } : {}
    };
    o.push(a), e.set(s, a), n.labelNodeId = s, n.label = void 0, n.text = void 0;
  }
  t.nodes.push(...o);
}
l(vi, "prepareGridLayout");
function Ci(t, e, o, n = {}) {
  const i = /* @__PURE__ */ new Map();
  for (const f of t.nodes) i.set(f.id, f);
  const r = t.nodes.filter(mt), s = new Map(r.map((f) => [f.id, {
    x: f.x,
    y: f.y
  }]));
  for (const f of r)
    delete f.x, delete f.y;
  const a = t.edges.map((f, b) => {
    if (!f.labelNodeId) return null;
    const w = i.get(f.labelNodeId);
    return w ? !Z(w.width) || !Z(w.height) ? ($(e, "unmeasuredLabelsSkipped"), null) : {
      edge: f,
      labelNode: w,
      sourceIndex: b
    } : null;
  }).filter((f) => f !== null);
  if (a.length === 0) return;
  const c = new Map(t.edges.map((f) => [f.id, f.points?.map((b) => ({ ...b }))])), d = /* @__PURE__ */ l(() => {
    for (const f of t.edges) {
      const b = c.get(f.id);
      b ? f.points = b.map((w) => ({ ...w })) : delete f.points;
    }
  }, "restoreBaseEdgePoints"), u = /* @__PURE__ */ l(() => {
    d();
    for (const f of r) {
      const b = s.get(f.id);
      b && Number.isFinite(b.x) && Number.isFinite(b.y) ? (f.x = b.x, f.y = b.y) : (delete f.x, delete f.y);
    }
  }, "restoreBaseState"), h = a.filter(({ edge: f, labelNode: b }) => ct(f.points ?? []).segments.length > 0 ? !0 : (eo(f, b, i), $(e, "degenerateLabelRoutesSkipped"), !1)).sort((f, b) => f.sourceIndex - b.sourceIndex || K(f.edge.id, b.edge.id));
  if (h.length === 0) return;
  const g = /* @__PURE__ */ l(() => {
    d();
    for (const { edge: f, labelNode: b } of h) wi(f, b, i);
  }, "placeLabelsAtRouteMidpoints"), x = n.maxIndexWork ?? Oo, p = new ss(Number.isFinite(x) && x >= 0 ? Math.floor(x) : Oo, e), m = [];
  for (let f = 1; f <= 2; f++) {
    $(e, "labelPasses");
    const b = ii(t, p, e), w = /* @__PURE__ */ new Map(), I = /* @__PURE__ */ new Map(), C = new Map(t.edges.map((y) => [y.id, Ct(y, void 0, b).map(he)])), R = /* @__PURE__ */ new Map();
    try {
      for (const { edge: M, labelNode: S } of h) {
        const O = [...ni(M, b)].sort((P, k) => {
          const X = Dt(k.segment) - Dt(P.segment);
          return Math.abs(X) > J ? X : P.order - k.order;
        });
        let A = null;
        for (const P of O)
          if (A = ci(M, S, P.segment, b), A) break;
        if (!A) {
          for (const P of O)
            if (A = di(M, S, P.segment, b, w), A) break;
        }
        if (f === 2 && !A) {
          for (const P of O)
            if (A = xi(M, S, P, b, w), A) break;
        }
        if (f === 2 && !A) {
          for (const P of O)
            if (A = yi(M, S, P, b, w), A) break;
        }
        if (!A) throw new Ao({
          edgeId: M.id,
          labelNodeId: S.id,
          labelWidth: S.width,
          labelHeight: S.height,
          pointCount: M.points?.length ?? 0,
          points: M.points?.map((P) => ({ ...P })) ?? [],
          segments: O.map(({ segment: P }) => ({
            orientation: P.orientation,
            length: Dt(P),
            a: { ...P.a },
            b: { ...P.b }
          }))
        });
        S.x = A.x, S.y = A.y;
        const G = {
          edgeId: M.id,
          nodeId: S.id,
          center: A,
          rect: ce(S, A)
        };
        w.set(M.id, G), oi(b, G);
      }
      const y = [...w.values()];
      $(e, "frozenReservations", y.length), o && (o.labelOverlayBuilds++, o.labelOverlayVertices += y.length * 4);
      for (const M of t.edges) {
        const S = C.get(M.id) ?? [], O = Ct(M, void 0, b);
        JSON.stringify(O) !== JSON.stringify(S) && R.set(M.id, O.map(he)), _t(b, M, S.map(he));
      }
      for (const [M, S] of R) {
        if (!w.has(M)) continue;
        const O = b.edgeById.get(M);
        O && _t(b, O, S);
      }
      const v = new Set(R.keys());
      for (const M of t.edges) {
        const S = w.get(M.id), O = Ct(M, void 0, b);
        for (const A of y) A.edgeId !== M.id && bt(O, A.rect) && v.add(M.id);
        S && !Qt(M.id, O, w) && v.add(M.id);
      }
      const B = /* @__PURE__ */ new Map();
      for (const M of t.edges) {
        if (!v.has(M.id)) continue;
        let S = Ct(M, void 0, b);
        const O = /* @__PURE__ */ new Map([[M.id, S]]), A = y.filter((G) => G.edgeId !== M.id && bt(S, G.rect));
        if (A.length > 0) {
          const G = A.slice(1).reduce((Y, U) => ({
            cx: (Math.min(Y.left, U.rect.left) + Math.max(Y.right, U.rect.right)) / 2,
            cy: (Math.min(Y.top, U.rect.top) + Math.max(Y.bottom, U.rect.bottom)) / 2,
            left: Math.min(Y.left, U.rect.left),
            right: Math.max(Y.right, U.rect.right),
            top: Math.min(Y.top, U.rect.top),
            bottom: Math.max(Y.bottom, U.rect.bottom)
          }), { ...A[0].rect }), P = gi(S, G, A), k = P ? B.get(P.key) ?? 0 : 0, X = (k + 2) * 12;
          let j = le(M, {
            cx: G.cx,
            cy: G.cy,
            left: G.left - X,
            right: G.right + X,
            top: G.top - X,
            bottom: G.bottom + X
          }, b, w, O, P ?? void 0);
          const L = j !== null;
          if (j ?? (j = mi(M, A, b, w, O)), j)
            S = j, O.set(M.id, S), P && L && B.set(P.key, k + 1);
          else {
            $(e, "labelOverlapFallbacks");
            for (const Y of A) {
              if (!bt(S, Y.rect)) continue;
              const U = I.get(Y.edgeId) ?? /* @__PURE__ */ new Set();
              U.has(M.id) || $(e, "labelOverlapReservations"), U.add(M.id), I.set(Y.edgeId, U);
            }
          }
        }
        if (!Qt(M.id, S, w)) throw F("GRID_ROUTE_NOT_FOUND", `Label anchor was lost for edge "${M.id}"`, {
          edgeId: M.id,
          pass: f
        });
        w.has(M.id) && $(e, "preservedAnchors"), _t(b, M, S), $(e, "impactedEdgeReroutes");
      }
      for (const { edge: M, labelNode: S } of h) {
        const O = w.get(M.id);
        if (!O || !Qt(M.id, Ct(M, void 0, b), w) || !de(O.rect, M, S.id, b, void 0, I.get(M.id))) throw F("GRID_ROUTE_NOT_FOUND", `Label pass ${f} did not validate`, {
          edgeId: M.id,
          pass: f
        });
      }
      return;
    } catch (y) {
      if (y instanceof Wo) {
        g(), $(e, "indexWorkLimitFallbacks"), o && (o.resourceLimitFallbacks++, o.fallbackReasons.label_index_work_cap++);
        return;
      }
      if (!(y instanceof Ao))
        throw u(), $(e, "rollbacks"), y;
      m.push(y), d();
      for (const { labelNode: v } of h)
        delete v.x, delete v.y;
    }
  }
  g(), $(e, "placementSearchFallbacks"), o && o.fallbackReasons.label_placement_exhausted++, ne.warn("[grid]", "Label placement search exhausted; using route midpoints. Labels may overlap.", {
    reason: "label_placement_exhausted",
    edgeIds: h.map(({ edge: f }) => f.id),
    failures: m.map(({ details: f }) => f)
  });
}
l(Ci, "positionGridEdgeLabels");
function Be(t) {
  return t.isGroup ? t : void 0;
}
l(Be, "asGroup");
function Si(t) {
  const e = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Set();
  for (const d of t) {
    if (d.id === D) throw F("GRID_INVALID_CONTAINMENT", `Node id "${D}" is reserved for the grid layout root`, { traversedIds: [d.id] });
    if (e.has(d.id)) throw F("GRID_INVALID_CONTAINMENT", `Duplicate node id "${d.id}"`, { traversedIds: [d.id] });
    if (e.set(d.id, d), mt(d)) {
      n.add(d.id);
      continue;
    }
    const u = Be(d);
    u && o.set(u.id, u);
  }
  const i = /* @__PURE__ */ new Map();
  i.set(D, []);
  for (const d of t) {
    if (n.has(d.id)) continue;
    const u = d.parentId ?? D;
    if (u !== D && !o.get(u))
      throw F("GRID_INVALID_CONTAINMENT", `Missing parent "${u}" for "${d.id}"`, { traversedIds: [d.id, u] });
    i.has(u) || i.set(u, []), i.get(u).push(d);
  }
  const r = /* @__PURE__ */ new Map(), s = [], a = /* @__PURE__ */ l((d) => (i.get(d) ?? []).map((u) => Be(u)).filter((u) => u !== void 0), "directChildGroups"), c = /* @__PURE__ */ l((d) => {
    const u = r.get(d) ?? 0;
    if (u === 1) throw F("GRID_INVALID_CONTAINMENT", `Containment cycle at "${d}"`, { traversedIds: [d] });
    if (u === 2) return;
    r.set(d, 1);
    const h = [{
      groupId: d,
      childGroups: a(d),
      nextChildIndex: 0
    }];
    for (; h.length > 0; ) {
      const g = h[h.length - 1], x = g.childGroups[g.nextChildIndex];
      if (x) {
        g.nextChildIndex += 1;
        const m = r.get(x.id) ?? 0;
        if (m === 1) throw F("GRID_INVALID_CONTAINMENT", `Containment cycle at "${x.id}"`, { traversedIds: [...h.map((f) => f.groupId), x.id] });
        if (m === 2) continue;
        r.set(x.id, 1), h.push({
          groupId: x.id,
          childGroups: a(x.id),
          nextChildIndex: 0
        });
        continue;
      }
      h.pop(), r.set(g.groupId, 2);
      const p = o.get(g.groupId);
      p && s.push(p);
    }
  }, "visit");
  for (const d of i.get(D) ?? []) {
    const u = Be(d);
    u && c(u.id);
  }
  for (const d of o.keys()) (r.get(d) ?? 0) === 0 && c(d);
  return {
    nodeById: e,
    groupById: o,
    childrenByParent: i,
    rootChildren: i.get(D) ?? [],
    postOrderGroups: s,
    helperNodeIds: n
  };
}
l(Si, "buildGridForest");
function zt(t, e, o) {
  let n = e;
  const i = /* @__PURE__ */ new Set();
  for (; n?.parentId; ) {
    if (n.parentId === t) return !0;
    if (i.has(n.parentId)) return !1;
    i.add(n.parentId), n = o.get(n.parentId);
  }
  return !1;
}
l(zt, "isAncestorGroup");
function Bi(t, e, o) {
  const n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
  for (const r of t.edges) {
    if (!r.start || !r.end || !r.labelNodeId) continue;
    o && o.labelSpacingEdgesExamined++;
    const s = e.nodeById.get(r.labelNodeId), a = e.nodeById.get(r.start), c = e.nodeById.get(r.end);
    if (!s || !a || !c) continue;
    if (r.start === r.end) {
      const h = Hn(s, "H");
      h && i.set(r.id, h);
      continue;
    }
    const d = a.parentId ?? D;
    if (d !== (c.parentId ?? D)) continue;
    const u = n.get(d);
    u ? u.push({
      edge: r,
      labelNode: s
    }) : n.set(d, [{
      edge: r,
      labelNode: s
    }]);
  }
  return {
    byContainer: n,
    selfLoops: i
  };
}
l(Bi, "buildGridLabelRequirements");
function Ri(t, e, o) {
  const n = /* @__PURE__ */ new Map();
  let i = 0;
  for (const r of t)
    n.set(r, i), i += (e.get(r) ?? 0) + o;
  return n;
}
l(Ri, "trackOrigins");
function gn(t, e, o, n, i) {
  const r = Ri(o, n, i), s = r.get(t), a = n.get(t);
  if (s === void 0 || a === void 0) return !1;
  const c = s + a / 2, d = c - e / 2, u = c + e / 2;
  return o.every((h) => {
    if (h === t) return !0;
    const g = r.get(h), x = g + (n.get(h) ?? 0);
    return u <= g || d >= x;
  });
}
l(gn, "crossAxisFits");
function Oi(t) {
  const e = /* @__PURE__ */ new Map();
  for (const o of t.values()) for (const n of o.items) e.set(n.item.id, n);
  return e;
}
l(Oi, "placementByNodeId");
function pn(t, e, o) {
  const n = Math.min(t, e), i = Math.max(t, e), r = o.indexOf(n);
  return r >= 0 && o[r + 1] === i;
}
l(pn, "areConsecutive");
function mn(t, e, o) {
  t.set(e, Math.max(t.get(e) ?? 0, o));
}
l(mn, "addGapRequirement");
function Ai(t, e, o, n, i, r, s, a, c) {
  const d = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ new Map(), h = Oi(e), g = /* @__PURE__ */ l((x, p) => Hn(x.labelNode, p), "requirementFor");
  for (const x of t) {
    const p = x.edge.start ? h.get(x.edge.start) : void 0, m = x.edge.end ? h.get(x.edge.end) : void 0;
    if (!(!p || !m)) {
      if (p.row === m.row && pn(p.column, m.column, r)) {
        const f = g(x, "H");
        f && gn(p.row, f.cross, i, o, s) && (c && c.labelSpacingEligibleEdges++, mn(u, Math.min(p.column, m.column), f.requiredAlongSpan));
        continue;
      }
      if (p.column === m.column && pn(p.row, m.row, i)) {
        const f = g(x, "V");
        f && gn(p.column, f.cross, r, n, a) && (c && c.labelSpacingEligibleEdges++, mn(d, Math.min(p.row, m.row), f.requiredAlongSpan));
      }
    }
  }
  return {
    rowGapAfter: d,
    columnGapAfter: u
  };
}
l(Ai, "deriveGridContainerLabelGaps");
var yn = "[grid]", ds = /* @__PURE__ */ new Set([
  "basis",
  "bumpX",
  "bumpY",
  "cardinal",
  "catmullRom",
  "linear",
  "monotoneX",
  "monotoneY",
  "natural",
  "step",
  "stepAfter",
  "stepBefore",
  "rounded"
]);
function Oe(t) {
  return t !== null && typeof t == "object" && !Array.isArray(t);
}
l(Oe, "isObjectRecord");
function no(t) {
  if (!Oe(t)) return {};
  const e = {};
  return Object.hasOwn(t, "row") && (e.row = t.row), Object.hasOwn(t, "column") && (e.column = t.column), Lo(t.horizontalAlign) && (e.horizontalAlign = t.horizontalAlign), ko(t.verticalAlign) && (e.verticalAlign = t.verticalAlign), e;
}
l(no, "ownPlacementFrom");
function Ei(t) {
  const e = /* @__PURE__ */ new Map();
  let o = 0;
  for (const n of t) e.has(n.id) || e.set(n.id, o++);
  return e;
}
l(Ei, "buildGridSourceOrder");
function Ni(t) {
  const e = Oe(t.config?.grid) ? t.config.grid : {}, o = Oe(e.placements) ? e.placements : {}, n = /* @__PURE__ */ new Map();
  for (const i of Object.keys(o)) {
    const r = o[i], s = Array.isArray(r) ? r : [r];
    n.set(i, s.map((a) => no(a)));
  }
  return {
    placements: n,
    columns: typeof e.columns == "number" && Number.isFinite(e.columns) && e.columns >= 0 ? Math.trunc(e.columns) : xt.columns,
    rowGap: typeof e.rowGap == "number" && Number.isFinite(e.rowGap) && e.rowGap >= 0 ? e.rowGap : xt.rowGap,
    columnGap: typeof e.columnGap == "number" && Number.isFinite(e.columnGap) && e.columnGap >= 0 ? e.columnGap : xt.columnGap,
    cellGap: typeof e.cellGap == "number" && Number.isFinite(e.cellGap) && e.cellGap >= 0 ? e.cellGap : xt.cellGap,
    containerPadding: typeof e.containerPadding == "number" && Number.isFinite(e.containerPadding) && e.containerPadding >= 0 ? e.containerPadding : xt.containerPadding,
    titleGap: typeof e.titleGap == "number" && Number.isFinite(e.titleGap) && e.titleGap >= 0 ? e.titleGap : xt.titleGap,
    horizontalAlign: Lo(e.horizontalAlign) ? e.horizontalAlign : xt.horizontalAlign,
    verticalAlign: ko(e.verticalAlign) ? e.verticalAlign : xt.verticalAlign,
    curve: typeof e.curve == "string" && ds.has(e.curve) ? e.curve : xt.curve,
    edgeCornerRadius: Jr(e.edgeCornerRadius)
  };
}
l(Ni, "readGridConfig");
function Gi(t, e) {
  const o = /* @__PURE__ */ new Map();
  for (const n of t) {
    const i = n.placementId ?? n.id;
    o.set(i, (o.get(i) ?? 0) + 1);
  }
  for (const [n, i] of e.placements) {
    const r = o.get(n) ?? 0;
    if (r === 0) {
      ne.warn(yn, `Ignoring grid placement for unknown target "${n}"`);
      continue;
    }
    i.length > r && ne.warn(yn, `Ignoring ${i.length - r} extra grid placement occurrence(s) for target "${n}"; found ${r} matching node(s)`);
  }
}
l(Gi, "validateGridPlacementMap");
function Pi(t) {
  return (e, o) => {
    const n = t.get(e.id) ?? Number.MAX_SAFE_INTEGER, i = t.get(o.id) ?? Number.MAX_SAFE_INTEGER;
    return n !== i ? n - i : K(e.id, o.id);
  };
}
l(Pi, "itemComparator");
function _i(t, e, o, n) {
  const i = t.placementId ?? t.id, r = o.placements.get(i)?.[n] ?? {}, s = no(t.metadata);
  for (const d of [
    "row",
    "column",
    "horizontalAlign",
    "verticalAlign"
  ]) Object.hasOwn(r, d) && Object.hasOwn(s, d) && r[d] !== s[d] && ne.debug(yn, "metadata overrides placement map", {
    nodeId: t.id,
    field: d,
    metadata: s[d],
    config: r[d]
  });
  const a = Object.hasOwn(s, "row") ? s.row : r.row, c = Object.hasOwn(s, "column") ? s.column : r.column;
  return So(i, "row", a, t.id), So(i, "column", c, t.id), {
    item: t,
    row: a ?? 0,
    column: c ?? 0,
    horizontalAlign: s.horizontalAlign ?? r.horizontalAlign ?? o.horizontalAlign,
    verticalAlign: s.verticalAlign ?? r.verticalAlign ?? o.verticalAlign,
    sourceOrder: e.get(t.id) ?? Number.MAX_SAFE_INTEGER,
    explicitRow: a !== void 0,
    explicitColumn: c !== void 0,
    explicitCell: a !== void 0 && c !== void 0
  };
}
l(_i, "resolveItemPlacement");
function Ti(t, e, o) {
  let n = o;
  for (; e.has(`${t}:${n}`); ) n++;
  return n;
}
l(Ti, "nextFreeColumn");
function ki(t, e, o) {
  let n = o;
  for (; e.has(`${n}:${t}`); ) n++;
  return n;
}
l(ki, "nextFreeRow");
function Li(t, e, o) {
  let n = o;
  for (; ; ) {
    const i = Math.floor(n / e) + 1, r = n % e + 1;
    if (n++, !t.has(`${i}:${r}`)) return {
      row: i,
      column: r,
      nextIndex: n
    };
  }
}
l(Li, "nextAutoCell");
function Vi(t, e, o) {
  const n = [...t].sort(Pi(e)), i = /* @__PURE__ */ new Map(), r = n.map((g) => {
    const x = g.placementId ?? g.id, p = i.get(x) ?? 0;
    return i.set(x, p + 1), _i(g, e, o, p);
  }), s = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set();
  for (const g of r) {
    if (!g.explicitCell) continue;
    const x = `${g.row}:${g.column}`;
    a.add(x);
    const p = s.get(x);
    if (p) {
      if (p.verticalAlign !== g.verticalAlign) throw F("GRID_CELL_ALIGNMENT_CONFLICT", `Conflicting vertical alignment in cell (${g.row}, ${g.column})`, {
        containerId: g.item.parentId ?? "root",
        row: g.row,
        column: g.column,
        itemIds: [...p.items.map((m) => m.item.id), g.item.id],
        values: [...p.items.map((m) => m.verticalAlign), g.verticalAlign]
      });
      p.items.push(g);
    } else s.set(x, {
      row: g.row,
      column: g.column,
      items: [g],
      width: 0,
      height: 0,
      verticalAlign: g.verticalAlign
    });
  }
  const c = o.columns > 0 ? o.columns : Math.max(1, Math.ceil(Math.sqrt(n.length)));
  let d = 0;
  const u = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const g of r) {
    if (g.explicitCell) continue;
    if (g.explicitRow) {
      const p = Ti(g.row, a, u.get(g.row) ?? 1);
      g.column = p, u.set(g.row, p + 1);
    } else if (g.explicitColumn) {
      const p = ki(g.column, a, h.get(g.column) ?? 1);
      g.row = p, h.set(g.column, p + 1);
    } else {
      const p = Li(a, c, d);
      g.row = p.row, g.column = p.column, d = p.nextIndex;
    }
    const x = `${g.row}:${g.column}`;
    a.add(x), s.set(x, {
      row: g.row,
      column: g.column,
      items: [g],
      width: 0,
      height: 0,
      verticalAlign: g.verticalAlign
    });
  }
  return {
    placements: r,
    cells: s
  };
}
l(Vi, "resolveGridPlacements");
var At = (tn = class extends Error {
  constructor(t, e, o) {
    super(e), this.reason = t, this.searchStateScope = o, this.name = "GridRoutingResourceLimitError";
  }
}, l(tn, "GridRoutingResourceLimitError"), tn), H = 6, Zt = 24, ls = 5e4, us = 4, Ft = 67108864, hs = (en = class {
  constructor(t, e) {
    this.bands = t, this.strictBoundaryIntervals = e, this.byLow = /* @__PURE__ */ new Map(), this.byHigh = /* @__PURE__ */ new Map(), this.coordinateCount = new Set(t.flatMap(({ low: n, high: i }) => [n, i])).size;
    let o = t.reduce((n, i) => n + i.intervals.length, 0);
    for (const n of e.values()) o += n.length;
    this.intervalCount = o;
    for (const n of t)
      this.byLow.set(n.low, n), this.byHigh.set(n.high, n);
    Object.freeze(this.bands), Object.freeze(this);
  }
  containingBand(t) {
    let e = 0, o = this.bands.length - 1;
    for (; e <= o; ) {
      const n = e + o >>> 1, i = this.bands[n];
      if (t <= i.low) o = n - 1;
      else if (t >= i.high) e = n + 1;
      else return i;
    }
  }
  overlaps(t, e, o) {
    let n = 0, i = t.length;
    for (; n < i; ) {
      const r = n + i >>> 1;
      t[r][1] <= e ? n = r + 1 : i = r;
    }
    return n < t.length && t[n][0] < o;
  }
  intersects(t, e, o) {
    const n = Math.min(e, o), i = Math.max(e, o), r = this.byHigh.get(t), s = this.byLow.get(t), a = r || s ? void 0 : this.containingBand(t);
    if (a) return this.overlaps(a.intervals, n, i);
    if (!r || !s) return !1;
    let c = 0, d = 0;
    for (; c < r.intervals.length && d < s.intervals.length; ) {
      if (Math.max(n, r.intervals[c][0], s.intervals[d][0]) < Math.min(i, r.intervals[c][1], s.intervals[d][1])) return !0;
      r.intervals[c][1] < s.intervals[d][1] ? c++ : d++;
    }
    return !1;
  }
  contains(t, e) {
    const o = this.strictBoundaryIntervals.get(t) ?? this.containingBand(t)?.intervals;
    if (!o) return !1;
    let n = 0, i = o.length;
    for (; n < i; ) {
      const r = n + i >>> 1;
      o[r][0] < e ? n = r + 1 : i = r;
    }
    return n > 0 && e < o[n - 1][1];
  }
  nearestBoundary(t, e, o) {
    const n = this.strictBoundaryIntervals.get(t) ?? this.containingBand(t)?.intervals;
    if (!n) return;
    if (o < 0) {
      let s = 0, a = n.length;
      for (; s < a; ) {
        const c = s + a >>> 1;
        n[c][1] <= e ? s = c + 1 : a = c;
      }
      return s > 0 ? n[s - 1][1] : void 0;
    }
    let i = 0, r = n.length;
    for (; i < r; ) {
      const s = i + r >>> 1;
      n[s][0] < e ? i = s + 1 : r = s;
    }
    return i < n.length ? n[i][0] : void 0;
  }
}, l(en, "CompressedIntervalIndex"), en), Eo, je = (Bo = (Eo = Symbol.toStringTag, Symbol.iterator), nn = class {
  constructor(t) {
    this.backing = t, this[Eo] = "ImmutableMap", Object.freeze(this);
  }
  get size() {
    return this.backing.size;
  }
  entries() {
    return this.backing.entries();
  }
  forEach(t, e) {
    for (const [o, n] of this.backing) t.call(e, n, o, this);
  }
  get(t) {
    return this.backing.get(t);
  }
  has(t) {
    return this.backing.has(t);
  }
  keys() {
    return this.backing.keys();
  }
  values() {
    return this.backing.values();
  }
  [Bo]() {
    return this.entries();
  }
}, l(nn, "ImmutableMap"), nn), No, Go = (Ro = (No = Symbol.toStringTag, Symbol.iterator), on = class {
  constructor(t, e) {
    this.base = t, this.overrides = e, this[No] = "OverlayMap";
  }
  get size() {
    let t = 0;
    for (const e of this.overrides.keys()) this.base.has(e) || t++;
    return this.base.size + t;
  }
  materialize() {
    return new Map([...this.base, ...this.overrides]);
  }
  entries() {
    return this.materialize().entries();
  }
  forEach(t, e) {
    for (const [o, n] of this) t.call(e, n, o, this);
  }
  get(t) {
    return this.overrides.get(t) ?? this.base.get(t);
  }
  has(t) {
    return this.overrides.has(t) || this.base.has(t);
  }
  keys() {
    return this.materialize().keys();
  }
  values() {
    return this.materialize().values();
  }
  [Ro]() {
    return this.entries();
  }
}, l(on, "OverlayMap"), on);
function zi(t, e) {
  return new Proxy([], { get(o, n) {
    if (n === "length") return t.length + e.length;
    if (n === Symbol.iterator) return function* () {
      yield* t, yield* e;
    };
    if (typeof n == "string" && /^\d+$/.test(n)) {
      const i = Number(n);
      return i < t.length ? t[i] : e[i - t.length];
    }
    return Reflect.get(Array.prototype, n);
  } });
}
l(zi, "overlayArray");
function xn(t, e, o) {
  return new Proxy([], { get(n, i) {
    if (i === "length") return o;
    if (i === Symbol.iterator) return function* () {
      for (let r = 0; r < o; r++) yield e.get(r) ?? t[r];
    };
    if (typeof i == "string" && /^\d+$/.test(i)) {
      const r = Number(i);
      return e.get(r) ?? t[r];
    }
    return Reflect.get(Array.prototype, i);
  } });
}
l(xn, "overrideArray");
var Fi = (rn = class {
  constructor(t) {
    this.base = t, this.addedVertices = [], this.adjacencyOverrides = /* @__PURE__ */ new Map(), this.searchAdjacencyOverrides = /* @__PURE__ */ new Map(), this.pointOverrides = /* @__PURE__ */ new Map(), this.undoLog = [], this.resetCount = 0;
  }
  reset(t) {
    if (t !== this.base) throw new Error("Endpoint overlay scratch cannot be shared across base topologies");
    for (const e of this.undoLog)
      this.adjacencyOverrides.delete(e), this.searchAdjacencyOverrides.delete(e);
    this.undoLog.length = 0, this.addedVertices.length = 0, this.pointOverrides.clear(), this.resetCount++;
  }
  setArcs(t, e) {
    this.adjacencyOverrides.has(t) || this.undoLog.push(t), this.adjacencyOverrides.set(t, e), this.searchAdjacencyOverrides.set(t, ro(e));
  }
}, l(rn, "EndpointOverlayScratch"), rn);
function Nt(t) {
  return Object.is(t, -0) ? 0 : t;
}
l(Nt, "normalizeCoordinate");
function pe(t) {
  if (![
    t.left,
    t.right,
    t.top,
    t.bottom
  ].every(Number.isFinite)) throw new Error("Grid routing geometry must contain only finite coordinates");
  const e = Nt(Math.min(t.left, t.right)), o = Nt(Math.max(t.left, t.right)), n = Nt(Math.min(t.top, t.bottom)), i = Nt(Math.max(t.top, t.bottom));
  if (e === o || n === i) throw new Error("Grid routing rectangles must have positive area");
  return {
    left: e,
    right: o,
    top: n,
    bottom: i
  };
}
l(pe, "normalizeRect");
function Hi(t, e) {
  const o = pe(t.bounds), n = {
    id: t.id,
    left: Math.max(e.left, o.left - H),
    right: Math.min(e.right, o.right + H),
    top: Math.max(e.top, o.top - H),
    bottom: Math.min(e.bottom, o.bottom + H)
  };
  return n.left < n.right && n.top < n.bottom ? n : void 0;
}
l(Hi, "inflateAndClip");
function oo(t) {
  const e = [...t].sort((n, i) => n.low - i.low || n.high - i.high || K(n.id, i.id)), o = [];
  for (const n of e) {
    const i = o.at(-1);
    if (!i || n.low > i.high) {
      o.push({ ...n });
      continue;
    }
    i.high = Math.max(i.high, n.high), K(n.id, i.id) < 0 && (i.id = n.id);
  }
  return o;
}
l(oo, "mergeObstacleIntervals");
function ji(t) {
  const e = /* @__PURE__ */ new Map();
  for (const s of t) {
    const a = e.get(s.left) ?? {
      starts: [],
      ends: []
    };
    a.starts.push(s), e.set(s.left, a);
    const c = e.get(s.right) ?? {
      starts: [],
      ends: []
    };
    c.ends.push(s), e.set(s.right, c);
  }
  const o = [...e.keys()].sort((s, a) => s - a), n = /* @__PURE__ */ new Set(), i = [];
  let r = /* @__PURE__ */ new Map();
  for (let s = 0; s < o.length - 1; s++) {
    const a = o[s], c = o[s + 1], d = e.get(a);
    for (const h of d.ends) n.delete(h);
    for (const h of d.starts) n.add(h);
    const u = /* @__PURE__ */ new Map();
    for (const h of oo([...n].map((g) => ({
      low: g.top,
      high: g.bottom,
      id: g.id
    })))) {
      const g = `${h.low}:${h.high}`, x = r.get(g);
      if (x)
        x.right = c, K(h.id, x.id) < 0 && (x.id = h.id);
      else {
        const p = {
          id: h.id,
          left: a,
          right: c,
          top: h.low,
          bottom: h.high
        };
        i.push(p), u.set(g, p);
        continue;
      }
      u.set(g, x);
    }
    r = u;
  }
  return i.sort((s, a) => s.top - a.top || s.left - a.left || s.bottom - a.bottom || s.right - a.right || K(s.id, a.id));
}
l(ji, "unionObstacles");
function pt(t) {
  return `${Nt(t.x)}:${Nt(t.y)}`;
}
l(pt, "routingPointKey");
function me(t) {
  return t === "left" ? 0 : t === "right" ? 1 : t === "top" ? 2 : t === "bottom" ? 3 : 4;
}
l(me, "topologySideOrdinal");
function $e(t, e) {
  return K(t.kind, e.kind) || me(t.side) - me(e.side) || t.point.x - e.point.x || t.point.y - e.point.y || K(t.ownerId ?? "", e.ownerId ?? "");
}
l($e, "vertexRecordOrder");
function De(t) {
  const e = /* @__PURE__ */ new Map();
  for (const o of [...t].sort($e)) {
    const n = {
      ...o,
      point: {
        x: Nt(o.point.x),
        y: Nt(o.point.y)
      }
    }, i = pt(n.point);
    e.has(i) || e.set(i, n);
  }
  return [...e.values()];
}
l(De, "canonicalRecords");
function bn(t, e, o = "corner") {
  return [
    {
      point: {
        x: t.left,
        y: t.top
      },
      kind: o,
      ownerId: e
    },
    {
      point: {
        x: t.right,
        y: t.top
      },
      kind: o,
      ownerId: e
    },
    {
      point: {
        x: t.left,
        y: t.bottom
      },
      kind: o,
      ownerId: e
    },
    {
      point: {
        x: t.right,
        y: t.bottom
      },
      kind: o,
      ownerId: e
    }
  ];
}
l(bn, "cornerRecords");
function $i(t, e) {
  const o = t.coordinate ?? (t.side === "left" ? e.left : t.side === "right" ? e.right : t.side === "top" ? e.top : e.bottom);
  return (t.side === "left" || t.side === "right" ? [{
    x: o,
    y: t.low
  }, {
    x: o,
    y: t.high
  }] : [{
    x: t.low,
    y: o
  }, {
    x: t.high,
    y: o
  }]).map((n) => ({
    point: n,
    kind: "portal",
    ownerId: t.ownerId,
    side: t.side
  }));
}
l($i, "portalRecords");
function io(t, e, o, n, i) {
  if (e === "left" || e === "right") return {
    x: n.nearestBoundary(t.y, t.x, e === "left" ? -1 : 1) ?? (e === "left" ? o.left : o.right),
    y: t.y
  };
  const r = i.nearestBoundary(t.x, t.y, e === "top" ? -1 : 1) ?? (e === "top" ? o.top : o.bottom);
  return {
    x: t.x,
    y: r
  };
}
l(io, "rayHit");
function wn(t, e, o) {
  const n = [...new Set(t.flatMap((h) => e === "H" ? [h.top, h.bottom] : [h.left, h.right]))].sort((h, g) => h - g), i = [], r = /* @__PURE__ */ new Map(), s = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
  for (const h of t) {
    const g = e === "H" ? h.top : h.left, x = e === "H" ? h.bottom : h.right, p = s.get(g) ?? [];
    p.push(h), s.set(g, p);
    const m = a.get(x) ?? [];
    m.push(h), a.set(x, m);
  }
  const c = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ l(() => oo([...c].map((h) => e === "H" ? {
    low: h.left,
    high: h.right,
    id: h.id
  } : {
    low: h.top,
    high: h.bottom,
    id: h.id
  })), "activeIntervals"), u = /* @__PURE__ */ l((h) => {
    const g = o.intervalCount + h.length;
    return Ht(Ae(0, 0, t.length, g), o.maxEstimatedBytes, "estimated_memory_cap"), o.intervalCount = g, Object.freeze(h.map((x) => Object.freeze([x.low, x.high])));
  }, "freezeIntervals");
  for (let h = 0; h < n.length; h++) {
    const g = n[h];
    for (const m of a.get(g) ?? []) c.delete(m);
    r.set(g, u(d()));
    for (const m of s.get(g) ?? []) c.add(m);
    const x = n[h + 1];
    if (x === void 0) continue;
    const p = d();
    p.length > 0 && i.push({
      low: g,
      high: x,
      intervals: u(p)
    });
  }
  return new hs(Object.freeze(i), new je(r));
}
l(wn, "createIntervalIndex");
function Ae(t, e, o, n) {
  return t * 64 + e * 56 + o * 48 + n * 24;
}
l(Ae, "estimatedTopologyBytes");
function Ht(t, e, o) {
  if (t > e) throw new At(o, `Grid routing ${o} exceeded: ${t} > ${e}`);
}
l(Ht, "enforceCap");
function In(t, e) {
  const o = /* @__PURE__ */ new Map();
  for (const n of t) {
    const i = e === "H" ? n.point.y : n.point.x, r = o.get(i) ?? [];
    r.push(n), o.set(i, r);
  }
  for (const n of o.values())
    n.sort((i, r) => e === "H" ? i.point.x - r.point.x || i.id - r.id : i.point.y - r.point.y || i.id - r.id), Object.freeze(n);
  return new je(o);
}
l(In, "indexVertexLines");
function ro(t) {
  return Object.freeze(t.map((e) => Object.freeze({
    to: e.to,
    orientationOrdinal: e.orientation === "H" ? 1 : 2,
    length: e.length,
    boundaryTransitions: e.kind === "portal" ? 1 : 0
  })));
}
l(ro, "searchArcs");
function Di(t, e, o, n) {
  const i = De(t).sort($e), r = n.maxVertices ?? ls;
  Ht(i.length, r, "vertex_cap");
  const s = i.map((g, x) => Object.freeze({
    id: x,
    ...g,
    point: Object.freeze({ ...g.point })
  })), a = new Map(s.map((g) => [g.id, []])), c = /* @__PURE__ */ l((g, x, p) => {
    const m = Math.abs(g.point.x - x.point.x) + Math.abs(g.point.y - x.point.y);
    if (m === 0) return;
    const f = p === "H" ? Math.min(g.point.x, x.point.x) : Math.min(g.point.y, x.point.y), b = f + m;
    for (const [w, I] of [[g, x], [x, g]]) a.get(w.id).push({
      from: w.id,
      to: I.id,
      orientation: p,
      length: m,
      kind: "visibility",
      intervalStart: f,
      intervalEnd: b
    });
  }, "addArcPair");
  for (const g of ["H", "V"]) {
    const x = /* @__PURE__ */ new Map();
    for (const p of s) {
      const m = g === "H" ? p.point.y : p.point.x, f = x.get(m) ?? [];
      f.push(p), x.set(m, f);
    }
    for (const [p, m] of x) {
      m.sort((f, b) => g === "H" ? f.point.x - b.point.x || f.id - b.id : f.point.y - b.point.y || f.id - b.id);
      for (let f = 1; f < m.length; f++) {
        const b = m[f - 1], w = m[f], I = g === "H" ? b.point.x : b.point.y, C = g === "H" ? w.point.x : w.point.y;
        (g === "H" ? e : o).intersects(p, I, C) || c(b, w, g);
      }
    }
  }
  const d = {
    visibility: 0,
    terminal: 1,
    portal: 2,
    lane: 3
  };
  let u = 0;
  const h = /* @__PURE__ */ new Map();
  for (const g of s) {
    const x = a.get(g.id);
    x.sort((m, f) => d[m.kind] - d[f.kind] || K(m.orientation, f.orientation) || s[m.to].point.x - s[f.to].point.x || s[m.to].point.y - s[f.to].point.y || m.to - f.to);
    const p = x.filter((m, f) => f === 0 || m.to !== x[f - 1].to || m.orientation !== x[f - 1].orientation || m.kind !== x[f - 1].kind);
    u += p.length, h.set(g.id, Object.freeze(p.map((m) => Object.freeze(m))));
  }
  return Ht(u, n.maxAdjacencyEntries ?? r * us, "adjacency_cap"), {
    vertices: Object.freeze(s),
    adjacency: new je(h),
    adjacencyEntries: u
  };
}
l(Di, "buildVisibilityGraph");
function ie(t, e, o) {
  const n = pe(e), i = o ? pe(o) : void 0, r = Math.max(n.top + H, (i?.bottom ?? -1 / 0) + H), s = n.bottom - H, a = n.left + H, c = n.right - H, d = [];
  return r <= s && d.push({
    ownerId: t,
    side: "left",
    low: r,
    high: s
  }, {
    ownerId: t,
    side: "right",
    low: r,
    high: s
  }), a <= c && (d.push({
    ownerId: t,
    side: "bottom",
    low: a,
    high: c
  }), (!i || i.bottom + H <= n.top) && d.push({
    ownerId: t,
    side: "top",
    low: a,
    high: c
  })), d;
}
l(ie, "derivePortalRanges");
function Mn(t, e, o, n, i) {
  const r = ie(t, e, o).find((h) => h.side === n);
  if (!r || i < r.low || i > r.high) throw new Error(`Illegal ${n} portal for "${t}" at ${i}`);
  const s = n === "left" ? e.left : n === "right" ? e.right : n === "top" ? e.top : e.bottom, a = n === "left" || n === "top" ? s + H : s - H, c = n === "left" || n === "top" ? s - H : s + H, d = n === "left" || n === "right" ? {
    x: a,
    y: i
  } : {
    x: i,
    y: a
  }, u = n === "left" || n === "right" ? {
    x: c,
    y: i
  } : {
    x: i,
    y: c
  };
  return {
    ownerId: t,
    side: n,
    tangentialCoordinate: i,
    interior: d,
    exterior: u,
    transition: {
      from: d,
      to: u,
      orientation: n === "left" || n === "right" ? "H" : "V",
      length: H * 2,
      kind: "portal"
    }
  };
}
l(Mn, "buildPairedPortal");
function Ki(t, e = {}) {
  const o = pe(t.bounds), n = ji([...t.obstacles, ...t.titleExclusions ?? []].map((m) => Hi(m, o)).filter((m) => !!m)), i = [...t.portalRanges ?? []].sort((m, f) => me(m.side) - me(f.side) || m.low - f.low || m.high - f.high || K(m.ownerId, f.ownerId)), r = De([
    ...bn(o, t.containerId),
    ...n.flatMap((m) => bn(m, m.id)),
    ...i.flatMap((m) => $i(m, o))
  ]), s = {
    intervalCount: 0,
    maxEstimatedBytes: e.caps?.maxEstimatedBytes ?? Ft
  };
  Ht(Ae(0, 0, n.length, 0), s.maxEstimatedBytes, "estimated_memory_cap");
  const a = wn(n, "H", s), c = wn(n, "V", s), d = [], u = [
    "left",
    "right",
    "top",
    "bottom"
  ];
  for (const m of r) for (const f of u) {
    const b = io(m.point, f, o, a, c);
    (b.x !== m.point.x || b.y !== m.point.y) && d.push({
      point: b,
      kind: "projection",
      side: f
    });
  }
  const { vertices: h, adjacency: g, adjacencyEntries: x } = Di([...r, ...d], a, c, e.caps ?? {}), p = Ae(h.length, x, n.length, a.intervalCount + c.intervalCount);
  return Ht(p, e.caps?.maxEstimatedBytes ?? Ft, "estimated_memory_cap"), e.metrics && (e.metrics.containersBuilt++, e.metrics.baseTopologyBuilds++, e.metrics.baseVertices += h.length, e.metrics.baseAdjacencyEntries += x, e.metrics.buildSweepEvents += r.length * 4 + n.length * 4, e.metrics.estimatedBytes += p), Object.freeze({
    containerId: t.containerId,
    bounds: Object.freeze(o),
    obstacles: Object.freeze(n.map((m) => Object.freeze(m))),
    vertices: Object.freeze(h),
    pointVertexIds: new je(new Map(h.map(({ id: m, point: f }) => [pt(f), m]))),
    horizontalVertexLines: In(h, "H"),
    verticalVertexLines: In(h, "V"),
    adjacency: g,
    adjacencyByVertex: Object.freeze(h.map(({ id: m }) => g.get(m) ?? [])),
    searchAdjacencyByVertex: Object.freeze(h.map(({ id: m }) => ro(g.get(m) ?? []))),
    adjacencyEntries: x,
    horizontalIntervals: a,
    verticalIntervals: c,
    portalRanges: Object.freeze(i.map((m) => Object.freeze(m))),
    seedCount: r.length,
    estimatedBytes: p
  });
}
l(Ki, "buildContainerRoutingTopology");
function vn(t, e) {
  return e.contains(t.y, t.x);
}
l(vn, "pointInsideObstacle");
function Ke(t, e, o, n, i, r = []) {
  const s = i ?? new Fi(t);
  s.reset(t);
  const a = [
    {
      point: e,
      kind: "endpoint",
      ownerId: "source"
    },
    {
      point: o,
      kind: "endpoint",
      ownerId: "target"
    },
    ...r.filter((y) => !vn(y, t.horizontalIntervals)).map((y) => ({
      point: y,
      kind: "lane"
    }))
  ];
  for (const y of [{
    x: e.x,
    y: o.y
  }, {
    x: o.x,
    y: e.y
  }]) vn(y, t.horizontalIntervals) || a.push({
    point: y,
    kind: "projection"
  });
  for (const y of a.slice(0, 2)) for (const v of [
    "left",
    "right",
    "top",
    "bottom"
  ]) {
    const B = io(y.point, v, t.bounds, t.horizontalIntervals, t.verticalIntervals);
    (B.x !== y.point.x || B.y !== y.point.y) && a.push({
      point: B,
      kind: "projection",
      side: v
    });
  }
  const c = De(a).filter(({ point: y }) => !t.pointVertexIds.has(pt(y))).sort($e);
  Ht(c.length, 32, "vertex_cap"), s.addedVertices.push(...c.map((y, v) => Object.freeze({
    id: t.vertices.length + v,
    ...y,
    point: Object.freeze({ ...y.point })
  })));
  const d = zi(t.vertices, s.addedVertices), u = /* @__PURE__ */ l((y) => y < t.vertices.length ? t.vertices[y] : s.addedVertices[y - t.vertices.length], "vertexAt"), h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ l((y) => {
    let v = h.get(y);
    return v || (v = [...t.adjacency.get(y) ?? []], h.set(y, v)), v;
  }, "mutableArcs");
  for (const y of s.addedVertices) h.set(y.id, []);
  const x = new Set(s.addedVertices.map(({ id: y }) => y)), p = /* @__PURE__ */ new Set(), m = /* @__PURE__ */ l((y, v, B) => {
    const M = Math.abs(y.point.x - v.point.x) + Math.abs(y.point.y - v.point.y);
    if (M === 0) return;
    const S = B === "H" ? Math.min(y.point.x, v.point.x) : Math.min(y.point.y, v.point.y), O = S + M;
    for (const [A, G] of [[y, v], [v, y]]) {
      const P = `${A.id}:${G.id}:${B}:visibility`;
      p.has(P) || (t.adjacency.get(A.id) ?? []).some((k) => k.to === G.id && k.orientation === B && k.kind === "visibility") || (p.add(P), g(A.id).push({
        from: A.id,
        to: G.id,
        orientation: B,
        length: M,
        kind: "visibility",
        intervalStart: S,
        intervalEnd: O
      }));
    }
  }, "connect");
  for (const y of ["H", "V"]) {
    const v = y === "H" ? t.horizontalVertexLines : t.verticalVertexLines, B = new Set(s.addedVertices.map(({ point: M }) => y === "H" ? M.y : M.x));
    for (const M of B) {
      const S = [...v.get(M) ?? [], ...s.addedVertices.filter(({ point: O }) => (y === "H" ? O.y : O.x) === M)];
      S.sort((O, A) => y === "H" ? O.point.x - A.point.x || O.id - A.id : O.point.y - A.point.y || O.id - A.id);
      for (let O = 1; O < S.length; O++) {
        const A = S[O - 1], G = S[O];
        if (!x.has(A.id) && !x.has(G.id)) continue;
        const P = y === "H" ? A.point.x : A.point.y, k = y === "H" ? G.point.x : G.point.y;
        (y === "H" ? t.horizontalIntervals : t.verticalIntervals).intersects(M, P, k) || m(A, G, y);
      }
    }
  }
  for (const [y, v] of h) {
    v.sort((M, S) => K(M.kind, S.kind) || K(M.orientation, S.orientation) || u(M.to).point.x - u(S.to).point.x || u(M.to).point.y - u(S.to).point.y || M.to - S.to);
    const B = Object.freeze(v.map((M) => Object.freeze(M)));
    s.setArcs(y, B);
  }
  const f = t.adjacencyEntries + p.size;
  Ht(f, t.adjacencyEntries + 64, "adjacency_cap");
  const b = c.length, w = t.estimatedBytes + b * 64 + (f - t.adjacencyEntries) * 56;
  n && (n.endpointOverlayBuilds++, n.endpointOverlayVertices += b, n.estimatedBytes = Math.max(n.estimatedBytes, w));
  const I = t.vertices.length + s.addedVertices.length, C = xn(t.adjacencyByVertex, s.adjacencyOverrides, I), R = xn(t.searchAdjacencyByVertex, s.searchAdjacencyOverrides, I);
  for (const y of s.addedVertices) s.pointOverrides.set(pt(y.point), y.id);
  return Object.freeze({
    ...t,
    vertices: d,
    pointVertexIds: new Go(t.pointVertexIds, s.pointOverrides),
    adjacency: new Go(t.adjacency, s.adjacencyOverrides),
    adjacencyByVertex: C,
    searchAdjacencyByVertex: R,
    adjacencyEntries: f,
    estimatedBytes: w,
    vertexCount: I,
    getVertex: u,
    getSearchArcs: /* @__PURE__ */ l((y) => s.searchAdjacencyOverrides.get(y) ?? t.searchAdjacencyByVertex[y] ?? [], "getSearchArcs")
  });
}
l(Ke, "buildEndpointRoutingOverlay");
var ye = 4, q = 20, Ee = 8;
function Ue(t) {
  return !!t.groupTitleRect;
}
l(Ue, "ownerGroupTitle");
function re(t, e) {
  return JSON.stringify([t, e]);
}
l(re, "ownerSideKey");
function We(t, e) {
  const o = V(t), n = e.x - o.cx, i = e.y - o.cy, r = t.isGroup && Ue(t);
  return Math.abs(n) >= Math.abs(i) ? n >= 0 ? "right" : "left" : i >= 0 ? "bottom" : r ? n >= 0 ? "right" : "left" : "top";
}
l(We, "preferredSide");
function Ne(t, e) {
  const o = [];
  let n = t.parentId ?? D;
  const i = /* @__PURE__ */ new Set();
  for (; o.push(n), !(n === D || i.has(n)); )
    i.add(n), n = e.get(n)?.parentId ?? D;
  return o;
}
l(Ne, "containerChain");
function Ui(t, e, o) {
  if (t.isGroup && zt(t.id, e, o)) return t.parentId ?? D;
  if (e.isGroup && zt(e.id, t, o)) return e.parentId ?? D;
  const n = new Set(Ne(e, o));
  for (const i of Ne(t, o)) if (n.has(i)) return i;
  return D;
}
l(Ui, "commonContainerId");
function Ge(t, e) {
  return e === "left" || e === "right" ? t.cy : t.cx;
}
l(Ge, "oppositeCoordFor");
function se(t, e) {
  return e === "left" || e === "right" ? {
    x: e === "left" ? t.left : t.right,
    y: t.cy
  } : {
    x: t.cx,
    y: e === "top" ? t.top : t.bottom
  };
}
l(se, "sideMidpoint");
function Pe(t, e) {
  return e === "left" || e === "right" ? t.y : t.x;
}
l(Pe, "tangentialCoordinate");
function Cn(t, e, o, n, i, r) {
  const s = [], a = V(t), c = V(e), d = {
    x: e.x ?? 0,
    y: e.y ?? 0
  };
  let u = t;
  for (; ; ) {
    const h = u.parentId ?? D, g = n.get(h), x = {
      x: u.x ?? 0,
      y: u.y ?? 0
    }, p = d.x - x.x, m = d.y - x.y, f = m < 0 && Math.abs(p) <= tt && !!((u.isGroup ? u.groupTitleRect : void 0) ?? g?.groupTitleRect), b = [];
    Math.abs(Math.abs(p) - Math.abs(m)) <= tt && Math.abs(p) > tt && b.push(p >= 0 ? "right" : "left", m >= 0 ? "bottom" : "top");
    const w = !!((u.isGroup ? u.groupTitleRect : void 0) ?? g?.groupTitleRect), I = (f ? ["left", "right"] : b).filter((R) => R !== "top" || !w);
    let C = We(u, d);
    if (C === "top" && g?.groupTitleRect && (C = p >= 0 ? "right" : "left"), s.push({
      ownerId: u.id,
      side: C,
      demandKey: JSON.stringify([
        i,
        r,
        u.id,
        C
      ]),
      oppositeCoord: Ge(c, C),
      preferredCoord: Ge(a, C),
      compactPortal: u.id !== t.id,
      ambiguousSides: I.length > 1 ? I : void 0,
      inner: s.length ? {
        demandKey: s[s.length - 1].demandKey,
        side: s[s.length - 1].side
      } : void 0
    }), u.isGroup && u.id === o && zt(u.id, e, n)) return {
      chain: s,
      finalKind: "boundary"
    };
    if (h === o) return {
      chain: s,
      finalKind: "item"
    };
    if (!g?.isGroup) throw F("GRID_INVALID_CONTAINMENT", `Missing parent group "${h}"`, { traversedIds: s.map((R) => R.ownerId) });
    u = g;
  }
}
l(Cn, "buildEndpointPlan");
function Wi(t) {
  const e = /* @__PURE__ */ new Map();
  for (const n of t) {
    if (!n.start || !n.end) continue;
    const i = n.start < n.end ? `${n.start}|${n.end}` : `${n.end}|${n.start}`;
    e.has(i) || e.set(i, []), e.get(i).push(n);
  }
  const o = /* @__PURE__ */ new Map();
  for (const [n, i] of e)
    i.sort((r, s) => K(`${r.start}|${r.end}`, `${s.start}|${s.end}`) || K(r.id, s.id)), i.forEach((r, s) => o.set(r.id, {
      index: s,
      size: i.length,
      offset: (s - (i.length - 1) / 2) * Ee,
      pairKey: n
    }));
  return o;
}
l(Wi, "buildPairLanes");
function qi(t, e) {
  const o = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ l((s, a) => re(s, a), "reservationKey");
  for (const s of t) for (const a of [...s.source.chain, ...s.target.chain]) if (!a.ambiguousSides) {
    const c = n(a.ownerId, a.side);
    o.set(c, (o.get(c) ?? 0) + 1);
  }
  const i = /* @__PURE__ */ l((s, a, c) => {
    const d = a.chain.filter(({ ambiguousSides: h }) => h);
    if (d.length === 0) return;
    const u = [
      "right",
      "bottom",
      "left",
      "top"
    ].filter((h) => d.every((g) => g.ambiguousSides?.includes(h)) && d.every((g) => {
      const x = e.forest.nodeById.get(g.ownerId);
      return x !== void 0 && Bt(x, h) !== void 0;
    })).sort((h, g) => d.reduce((x, p) => x + (o.get(n(p.ownerId, h)) ?? 0), 0) - d.reduce((x, p) => x + (o.get(n(p.ownerId, g)) ?? 0), 0) || +(h !== d[0].side) - +(g !== d[0].side))[0];
    if (u) {
      for (const h of d) {
        h.side = u;
        const g = n(h.ownerId, u);
        o.set(g, (o.get(g) ?? 0) + 1);
        const x = e.forest.nodeById.get(h.ownerId);
        x && (h.preferredCoord = Ge(V(x), u));
      }
      for (const [h, g] of a.chain.entries())
        g.demandKey = JSON.stringify([
          s.edge.id,
          c,
          g.ownerId,
          g.side
        ]), g.inner = h > 0 ? {
          demandKey: a.chain[h - 1].demandKey,
          side: a.chain[h - 1].side
        } : void 0;
    }
  }, "resolveEndpoint"), r = t.flatMap((s) => [{
    plan: s,
    endpoint: s.source,
    role: "source"
  }, {
    plan: s,
    endpoint: s.target,
    role: "target"
  }]).sort((s, a) => K(`${s.plan.edge.start ?? ""}|${s.plan.edge.end ?? ""}|${s.plan.edge.id}|${s.role}`, `${a.plan.edge.start ?? ""}|${a.plan.edge.end ?? ""}|${a.plan.edge.id}|${a.role}`));
  for (const { plan: s, endpoint: a, role: c } of r) i(s, a, c);
  for (const s of t) {
    const a = s.source.chain.at(-1), c = s.target.chain.at(-1), d = a ? e.forest.nodeById.get(a.ownerId) : void 0, u = c ? e.forest.nodeById.get(c.ownerId) : void 0;
    if (!a || !c || !d || !u) continue;
    const h = se(V(d), a.side), g = se(V(u), c.side);
    for (const x of s.source.chain) x.oppositeCoord = Pe(g, x.side);
    for (const x of s.target.chain) x.oppositeCoord = Pe(h, x.side);
  }
}
l(qi, "resolveAmbiguousEndpointSides");
function Xi(t, e) {
  const o = e.forest.nodeById, n = Wi(t.edges), i = t.edges.map((r) => {
    const s = r.start ? o.get(r.start) : void 0, a = r.end ? o.get(r.end) : void 0;
    if (!s || !a) throw F("GRID_MISSING_ENDPOINT", `Missing endpoint for edge "${r.id}"`, {
      edgeId: r.id,
      start: r.start,
      end: r.end
    });
    const c = Ui(s, a, o), d = n.get(r.id) ?? {
      index: 0,
      size: 1,
      offset: 0,
      pairKey: Rt(r)
    };
    return {
      edge: r,
      lcaContainerId: c,
      source: Cn(s, a, c, o, r.id, "source"),
      target: Cn(a, s, c, o, r.id, "target"),
      laneIndex: d.index,
      laneOffset: d.offset,
      bundleSize: d.size,
      pairKey: d.pairKey
    };
  });
  return qi(i, e), i;
}
l(Xi, "collectRoutePlans");
function so(t, e, o) {
  const n = [];
  for (const [d, u] of t.entries()) n.push(d === 0 ? u : Math.max(u, n[d - 1] + ye));
  for (let d = n.length - 1; d >= 0; d--) n[d] = Math.min(n[d], d === n.length - 1 ? o : n[d + 1] - ye);
  const i = t.reduce((d, u) => d + u, 0) / t.length, r = n.reduce((d, u) => d + u, 0) / n.length, s = e - n[0], a = o - n[n.length - 1], c = Ot(i - r, s, a);
  return n.map((d) => d + c);
}
l(so, "assignCompactPortalCoordinates");
function Yi(t, e, o) {
  const n = e.forest.nodeById, i = new Map(t.map((u) => [u.edge.id, u])), r = /* @__PURE__ */ new Map();
  for (const u of t)
    if (u.edge.start !== u.edge.end)
      for (const h of [...u.source.chain, ...u.target.chain]) r.has(h.demandKey) || r.set(h.demandKey, {
        ownerId: h.ownerId,
        side: h.side,
        edgeId: u.edge.id,
        demandKey: h.demandKey,
        oppositeCoord: h.oppositeCoord,
        preferredCoord: h.preferredCoord,
        compactPortal: h.compactPortal,
        inner: h.inner
      });
  const s = /* @__PURE__ */ new Map();
  for (const u of r.values()) {
    const h = re(u.ownerId, u.side), g = s.get(h) ?? {
      ownerId: u.ownerId,
      side: u.side,
      demands: []
    };
    g.demands.push(u), s.set(h, g);
  }
  const a = /* @__PURE__ */ l((u) => {
    const h = n.get(u);
    return h ? Ne(h, n).length : 0;
  }, "depthOf"), c = [...s.values()].sort((u, h) => Number(u.demands.every((g) => g.compactPortal)) - Number(h.demands.every((g) => g.compactPortal)) || a(h.ownerId) - a(u.ownerId)), d = /* @__PURE__ */ new Map();
  for (const { ownerId: u, side: h, demands: g } of c) {
    const x = n.get(u);
    if (!x) continue;
    const p = V(x);
    let m = h === "left" || h === "right" ? p.top + H : p.left + H;
    const f = h === "left" || h === "right" ? p.bottom - H : p.right - H;
    (h === "left" || h === "right") && x.groupTitleRect && (m = Math.max(m, x.groupTitleRect.bottom + H));
    const b = Math.max(0, f - m);
    g.sort((y, v) => y.oppositeCoord - v.oppositeCoord || K(y.edgeId, v.edgeId));
    const w = g.map((y) => i.get(y.edgeId)), I = new Set(w.map((y) => y?.pairKey)), C = x.isGroup && g.every(({ compactPortal: y }) => y);
    if (!(C && g.length === 1) && I.size === 1 && w.every((y) => y && y.bundleSize === g.length && o.get(y.edge.start) === y.bundleSize && o.get(y.edge.end) === y.bundleSize)) {
      const y = (m + f) / 2, v = w.map((B) => y + B.laneOffset);
      if (v.every((B) => B >= m && B <= f)) {
        g.forEach((B, M) => d.set(B.demandKey, v[M]));
        continue;
      }
    }
    if (C) {
      const y = e.containers.get(x.id), v = h === "left" || h === "right" ? y?.horizontalCorridors : y?.verticalCorridors, B = /* @__PURE__ */ l((S) => {
        const O = S.inner ? r.get(S.inner.demandKey) : void 0, A = O ? n.get(O.ownerId) : void 0, G = O ? d.get(O.demandKey) : void 0;
        if (!O || !A || G === void 0) return S.preferredCoord;
        const P = se(V(A), O.side);
        return O.side === "left" || O.side === "right" ? P.y = G : P.x = G, Pe(P, h);
      }, "innerCoordinate"), M = /* @__PURE__ */ l((S) => {
        const O = S.inner ? d.get(S.inner.demandKey) : void 0, A = Ot(S.inner !== void 0 && O !== void 0 && (S.inner.side === "left" || S.inner.side === "right") == (h === "left" || h === "right") ? O : S.preferredCoord, m, f), G = v?.reduce((P, k) => Math.abs(k - A) < Math.abs(P - A) ? k : P, v[0]);
        return G !== void 0 && Math.abs(G - A) <= tt ? G : A;
      }, "preferredCoordinate");
      if (g.length === 1) {
        d.set(g[0].demandKey, M(g[0]));
        continue;
      }
      if (b >= ye * (g.length - 1)) {
        g.sort((O, A) => B(O) - B(A) || O.oppositeCoord - A.oppositeCoord || K(O.edgeId, A.edgeId));
        const S = so(g.map(M), m, f);
        g.forEach((O, A) => d.set(O.demandKey, S[A]));
        continue;
      }
    }
    if (g.length === 1 || b <= 0) {
      d.set(g[0].demandKey, (m + f) / 2);
      continue;
    }
    const R = b / (g.length - 1);
    g.forEach((y, v) => {
      d.set(y.demandKey, m + R * v);
    });
  }
  for (const u of t) {
    if (u.bundleSize !== 1) continue;
    const h = u.source.chain.at(-1), g = u.target.chain.at(-1);
    if (!h || !g) continue;
    const x = /* @__PURE__ */ l((w) => w === "left" || w === "right", "verticalSide");
    if (x(h.side) !== x(g.side)) continue;
    const p = d.get(h.demandKey), m = d.get(g.demandKey);
    if (p === void 0 || m === void 0 || Math.abs(p - m) > tt) continue;
    const f = [...u.source.chain, ...u.target.chain];
    if (f.some((w) => x(w.side) !== x(h.side))) continue;
    const b = [p, m].find((w) => f.every((I) => {
      const C = n.get(I.ownerId), R = C ? Bt(C, I.side) : void 0;
      return R !== void 0 && w >= R.low - tt && w <= R.high + tt;
    }));
    b !== void 0 && f.forEach((w) => d.set(w.demandKey, b));
  }
  return d;
}
l(Yi, "assignDemandCoordinates");
function Gt(t) {
  return t === "right" ? 0 : t === "bottom" ? 1 : t === "left" ? 2 : 3;
}
l(Gt, "sideOrder");
function Bt(t, e) {
  const o = V(t);
  if (e === "top" && t.groupTitleRect) return;
  let n = e === "left" || e === "right" ? o.top + H : o.left + H;
  const i = e === "left" || e === "right" ? o.bottom - H : o.right - H;
  return (e === "left" || e === "right") && t.groupTitleRect && (n = Math.max(n, t.groupTitleRect.bottom + H)), n <= i ? {
    low: n,
    high: i
  } : void 0;
}
l(Bt, "sideInterval");
function Rt(t) {
  const e = t.start ?? "", o = t.end ?? "";
  return e < o ? `${e}|${o}` : `${o}|${e}`;
}
l(Rt, "endpointPairKey");
function ao(t, e, o) {
  const n = V(t.opposite), i = V(e.opposite);
  return (o === "left" || o === "right" ? n.cy : n.cx) - (o === "left" || o === "right" ? i.cy : i.cx) || K(Rt(t.plan.edge), Rt(e.plan.edge)) || K(`${t.plan.edge.start}|${t.plan.edge.end}`, `${e.plan.edge.start}|${e.plan.edge.end}`) || K(t.plan.edge.id, e.plan.edge.id) || K(t.role, e.role);
}
l(ao, "compareEndpointDemands");
function Qi(t) {
  return `${t.plan.edge.id}:${t.role}`;
}
l(Qi, "endpointDemandKey");
function Zi(t, e) {
  return K(Rt(t.plan.edge), Rt(e.plan.edge)) || K(`${t.plan.edge.start}|${t.plan.edge.end}`, `${e.plan.edge.start}|${e.plan.edge.end}`) || K(t.plan.edge.id, e.plan.edge.id) || K(t.role, e.role);
}
l(Zi, "compareEndpointDemandIdentity");
function _e(t, e, o) {
  const n = Bt(t, e);
  if (!n || o.length === 0) return /* @__PURE__ */ new Map();
  const i = [...o].sort((s, a) => ao(s, a, e));
  if (i.length === 1) {
    const s = V(t), a = e === "left" || e === "right" ? s.cy : s.cx;
    return /* @__PURE__ */ new Map([[i[0], Ot(a, n.low, n.high)]]);
  }
  if ((n.high - n.low) / (i.length - 1) < ye) return new Map(i.map((s, a) => [s, n.low + a * (n.high - n.low) / (i.length - 1)]));
  const r = so(i.map(({ opposite: s }) => {
    const a = V(s);
    return Ot(e === "left" || e === "right" ? a.cy : a.cx, n.low, n.high);
  }), n.low, n.high);
  return new Map(i.map((s, a) => [s, r[a]]));
}
l(_e, "preferredEndpointCoordinates");
function co(t, e) {
  const o = Bt(t, e);
  return o ? 1 + Math.floor((o.high - o.low) / ye) : 0;
}
l(co, "endpointSideCapacity");
function Sn(t, e) {
  const o = V(e.opposite), n = We(t, {
    x: o.cx,
    y: o.cy
  });
  return [
    "right",
    "bottom",
    "left",
    "top"
  ].filter((i) => co(t, i) > 0).sort((i, r) => {
    if (i === n) return -1;
    if (r === n) return 1;
    const s = V(t), a = se(s, i), c = se(s, r);
    return Math.abs(a.x - o.cx) + Math.abs(a.y - o.cy) - (Math.abs(c.x - o.cx) + Math.abs(c.y - o.cy)) || Gt(i) - Gt(r);
  });
}
l(Sn, "endpointSidePreferences");
function Jt(t, e) {
  const o = V(t), n = V(e.opposite);
  return Math.abs(o.cx - n.cx) <= tt || Math.abs(o.cy - n.cy) <= tt;
}
l(Jt, "isAxisAlignedDemand");
function Ji(t, e, o, n) {
  const i = Bt(t, e);
  if (!i) return;
  const r = [...o], s = /* @__PURE__ */ new Map();
  for (const a of n) {
    const c = V(a.opposite), d = Ot(e === "left" || e === "right" ? c.cy : c.cx, i.low, i.high), u = [
      d,
      i.low,
      i.high,
      ...r.flatMap((h) => [h - Zt, h + Zt])
    ].filter((h) => h >= i.low - tt && h <= i.high + tt && r.every((g) => Math.abs(h - g) >= Zt - tt)).sort((h, g) => Math.abs(h - d) - Math.abs(g - d) || h - g);
    if (u.length === 0) return;
    s.set(a, u[0]), r.push(u[0]);
  }
  return s;
}
l(Ji, "placePortsBesideFixed");
function tr(t, e) {
  const o = /* @__PURE__ */ new Map(), n = new Map([
    "right",
    "bottom",
    "left",
    "top"
  ].map((f) => [f, co(t, f)])), i = [...e].sort(Zi), r = i.filter((f) => Jt(t, f)), s = i.filter((f) => !Jt(t, f)), a = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map(), u = /* @__PURE__ */ l((f) => (o.get(f)?.length ?? 0) < (n.get(f) ?? 0), "hasCapacity"), h = /* @__PURE__ */ l((f, b) => {
    const w = o.get(b) ?? [];
    w.push(f), o.set(b, w);
  }, "record"), g = /* @__PURE__ */ l((f) => {
    const b = Sn(t, f).find(u);
    b && (h(f, b), a.add(b));
  }, "assignAligned"), x = /* @__PURE__ */ l((f, b) => {
    const w = d.get(b) ?? /* @__PURE__ */ new Map(), I = Ji(t, b, [...c.get(b) ?? [], ...w.values()], [f]);
    return I ? (w.set(f, I.get(f)), d.set(b, w), h(f, b), !0) : !1;
  }, "tryShareReservedSide"), p = /* @__PURE__ */ l((f) => {
    const b = Sn(t, f).filter(u), w = b.find((C) => !a.has(C));
    if (b.find((C) => (w === void 0 || b.indexOf(C) < b.indexOf(w)) && a.has(C) && x(f, C))) return;
    const I = w ?? b[0];
    I && h(f, I);
  }, "assignUnaligned");
  for (const f of r) g(f);
  for (const [f, b] of o) c.set(f, [..._e(t, f, b).values()]);
  for (const f of s) p(f);
  const m = /* @__PURE__ */ new Map();
  for (const [f, b] of o) {
    const w = Bt(t, f);
    if (!w) continue;
    const I = d.get(f), C = I ? b.filter((v) => !I.has(v)) : b, R = new Map([..._e(t, f, C), ...I ?? []]), y = [...b].sort((v, B) => ao(v, B, f));
    for (const [v, B] of y.entries()) {
      const M = R.get(B) ?? (y.length === 1 ? (w.low + w.high) / 2 : w.low + v * (w.high - w.low) / (y.length - 1));
      m.set(Qi(B), {
        side: f,
        coordinate: M
      });
    }
  }
  return m;
}
l(tr, "allocateEndpointSlots");
function Bn(t, e, o, n, i, r) {
  const s = e === "source" ? t.edge.start : t.edge.end, a = e === "source" ? t.edge.end : t.edge.start, c = r.forest.nodeById.get(s), d = r.forest.nodeById.get(a);
  if (!c || !d) throw F("GRID_MISSING_ENDPOINT", `Missing endpoint for edge "${t.edge.id}"`);
  const u = V(d), h = [], g = /* @__PURE__ */ new Set(), x = n.get(s)?.get(`${t.edge.id}:${e}`), p = i.has(s) && x !== void 0, m = /* @__PURE__ */ l((b, w, I) => {
    const C = Bt(c, b);
    if (!C || w < C.low || w > C.high) return;
    const R = V(c), y = b === "left" || b === "right" ? {
      x: b === "left" ? R.left : R.right,
      y: w
    } : {
      x: w,
      y: b === "top" ? R.top : R.bottom
    }, v = `${b}:${pt(y)}`;
    g.has(v) || (g.add(v), h.push({
      ownerId: s,
      side: b,
      port: y,
      connect: {
        x: y.x + (b === "left" ? -q : b === "right" ? q : 0),
        y: y.y + (b === "top" ? -q : b === "bottom" ? q : 0)
      },
      rank: I,
      onAssignedSide: p ? b === x.side : void 0
    }));
  }, "addCandidate");
  if (x && t.bundleSize === 1 && m(x.side, x.coordinate, -2), t.bundleSize > 1) {
    const b = We(c, {
      x: u.cx,
      y: u.cy
    }), w = V(c);
    m(b, (b === "left" || b === "right" ? w.cy : w.cx) + t.laneOffset, -1);
  }
  const f = [...o.get(s) ?? []];
  for (const b of [
    "right",
    "bottom",
    "left",
    "top"
  ]) {
    if (!Bt(c, b)) continue;
    const w = _e(c, b, f), I = f.find((v) => v.plan === t && v.role === e), C = I ? w.get(I) : void 0;
    if (C === void 0) continue;
    const R = V(c), y = b === "left" || b === "right" ? {
      x: b === "left" ? R.left : R.right,
      y: C
    } : {
      x: C,
      y: b === "top" ? R.top : R.bottom
    };
    m(b, C, Math.abs(y.x - u.cx) + Math.abs(y.y - u.cy));
  }
  return h.sort((b, w) => b.rank - w.rank || Gt(b.side) - Gt(w.side)), h.forEach((b, w) => {
    b.rank = w;
  }), h;
}
l(Bn, "endpointCandidates");
function er(t, e) {
  const o = Xi(t, e), n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map();
  for (const p of o) {
    const m = Rt(p.edge);
    n.set(m, (n.get(m) ?? 0) + 1), p.edge.start && i.set(p.edge.start, (i.get(p.edge.start) ?? 0) + 1), p.edge.end && p.edge.end !== p.edge.start && i.set(p.edge.end, (i.get(p.edge.end) ?? 0) + 1);
  }
  const r = o.filter((p) => p.edge.start !== p.edge.end && p.source.chain.length === 1 && p.target.chain.length === 1 && p.source.finalKind === "item" && p.target.finalKind === "item"), s = /* @__PURE__ */ new Map();
  for (const p of r) {
    const m = e.forest.nodeById.get(p.edge.start), f = e.forest.nodeById.get(p.edge.end);
    if (!m || !f) continue;
    const b = s.get(m.id) ?? [];
    b.push({
      plan: p,
      role: "source",
      opposite: f
    }), s.set(m.id, b);
    const w = s.get(f.id) ?? [];
    w.push({
      plan: p,
      role: "target",
      opposite: m
    }), s.set(f.id, w);
  }
  const a = new Map([...s].map(([p, m]) => {
    const f = e.forest.nodeById.get(p);
    return [p, f ? tr(f, m) : /* @__PURE__ */ new Map()];
  })), c = /* @__PURE__ */ new Set(), d = /* @__PURE__ */ new Set();
  for (const [p, m] of s) {
    const f = e.forest.nodeById.get(p);
    if (!f) continue;
    const b = m.some((I) => Jt(f, I)), w = m.some((I) => !Jt(f, I));
    if (b && w) {
      d.add(p);
      for (const I of m) Jt(f, I) || c.add(I.plan.edge.id);
    }
  }
  const u = new Map(r.map((p) => [p.edge.id, {
    sources: Bn(p, "source", s, a, d, e),
    targets: Bn(p, "target", s, a, d, e)
  }])), h = new Map([...u].map(([p, m]) => [p, m.sources.length * m.targets.length])), g = /* @__PURE__ */ l((p) => {
    const m = e.forest.nodeById.get(p.edge.start), f = e.forest.nodeById.get(p.edge.end);
    return p.edge.start === p.edge.end ? 0 : m?.isGroup && f && zt(m.id, f, e.forest.nodeById) || f?.isGroup && m && zt(f.id, m, e.forest.nodeById) ? 1 : (m?.parentId ?? D) !== (f?.parentId ?? D) ? 2 : n.get(Rt(p.edge)) > 1 ? 3 : 4;
  }, "routeClass"), x = [...o].sort((p, m) => {
    const f = Rt(p.edge), b = Rt(m.edge), w = `${p.edge.start ?? ""}|${p.edge.end ?? ""}`, I = `${m.edge.start ?? ""}|${m.edge.end ?? ""}`, C = p.source.chain.length + p.target.chain.length - 2, R = m.source.chain.length + m.target.chain.length - 2;
    return g(p) - g(m) || R - C || (h.get(p.edge.id) ?? 0) - (h.get(m.edge.id) ?? 0) || K(f, b) || K(w, I) || K(p.edge.id, m.edge.id);
  });
  return {
    plans: o,
    eligiblePlans: r,
    eligibleIds: new Set(r.map(({ edge: p }) => p.id)),
    orderedPlans: x,
    demandCoords: Yi(x, e, i),
    endpointCandidatesByEdge: u,
    endpointIncidentCounts: i,
    coordinatedEndpointIds: c
  };
}
l(er, "prepareEdgeRoutes");
function nr(t) {
  if (!(t instanceof Error) || !("details" in t)) return !1;
  const e = t.details;
  return typeof e == "object" && e !== null && "reason" in e && e.reason === "pair-separation";
}
l(nr, "isPairSeparationError");
function Et(t) {
  const e = V(t);
  return {
    left: e.left,
    right: e.right,
    top: e.top,
    bottom: e.bottom
  };
}
l(Et, "routerRect");
function lo(t) {
  if (t.length < 2 || t.some(({ x: i, y: r }) => !Number.isFinite(i) || !Number.isFinite(r))) return;
  const e = [{ ...t[0] }];
  for (let i = 1; i < t.length; i++) {
    const r = t[i], s = e.at(-1);
    if (!(Math.abs(r.x - s.x) <= tt && Math.abs(r.y - s.y) <= tt)) {
      e.push({ ...r });
      continue;
    }
    if (i === t.length - 1) {
      for (; e.length > 1; ) {
        const a = e.at(-2);
        if (Math.abs(r.x - a.x) > tt || Math.abs(r.y - a.y) > tt) break;
        e.pop();
      }
      if (e.length === 1) return;
      e[e.length - 1] = { ...r };
    }
  }
  if (e.length < 2) return;
  const o = [];
  for (let i = 0; i < e.length - 1; i++) {
    const r = e[i], s = e[i + 1], a = Math.abs(s.x - r.x);
    if (Math.abs(s.y - r.y) <= tt) o.push("H");
    else if (a <= tt) o.push("V");
    else return;
  }
  const n = e.map((i) => ({ ...i }));
  for (let i = 0; i < o.length; ) {
    const r = o[i];
    let s = i + 1;
    for (; s < o.length && o[s] === r; ) s++;
    const a = r === "H" ? "y" : "x";
    if (i === 0 && s === e.length - 1 && e[i][a] !== e[s][a]) return;
    const c = s === e.length - 1 ? e[s][a] : e[i][a];
    for (let d = i; d <= s; d++) {
      if (Math.abs(e[d][a] - c) > tt) return;
      n[d][a] = c;
    }
    i = s;
  }
  return n;
}
l(lo, "canonicalizeOrthogonalPolyline");
function xe(t, e, o) {
  return t.y === e.y ? t.y > o.top && t.y < o.bottom && Math.max(t.x, e.x) > o.left && Math.min(t.x, e.x) < o.right : t.x === e.x ? t.x > o.left && t.x < o.right && Math.max(t.y, e.y) > o.top && Math.min(t.y, e.y) < o.bottom : !0;
}
l(xe, "segmentEntersRect");
function uo(t) {
  const e = Et(t);
  return {
    left: e.left - H,
    right: e.right + H,
    top: e.top - H,
    bottom: e.bottom + H
  };
}
l(uo, "inflatedRect");
function St(t, e, o, n, i) {
  const r = lo(t);
  if (!r) return !1;
  const s = z(r);
  if (s.points.length < 2 || s.segments.length > 1 && (Math.abs(s.segments[0].a.x - s.segments[0].b.x) + Math.abs(s.segments[0].a.y - s.segments[0].b.y) < q || Math.abs(s.segments.at(-1).a.x - s.segments.at(-1).b.x) + Math.abs(s.segments.at(-1).a.y - s.segments.at(-1).b.y) < q)) return !1;
  const a = (i.forest.childrenByParent.get(n) ?? []).filter((c) => !mt(c));
  for (const c of a) {
    const d = uo(c);
    for (let u = 0; u < s.points.length - 1; u++) {
      if (c.id === e.id && u === 0 || c.id === o.id && u === s.points.length - 2) {
        if (xe(s.points[u], s.points[u + 1], Et(c))) return !1;
        continue;
      }
      if (xe(s.points[u], s.points[u + 1], d)) return !1;
    }
  }
  return !0;
}
l(St, "validateSameContainerRoute");
function Vt(t, e, o, n, i) {
  const r = lo(t);
  if (!r) return !1;
  const s = z(r);
  if (s.points.length < 2) return !1;
  const a = (i.forest.childrenByParent.get(n) ?? []).filter((c) => !mt(c));
  for (const c of a) {
    const d = uo(c);
    for (let u = 0; u < s.points.length - 1; u++) {
      if (c.id === e && u === 0 || c.id === o && u === s.points.length - 2) {
        if (xe(s.points[u], s.points[u + 1], Et(c))) return !1;
        continue;
      }
      if (xe(s.points[u], s.points[u + 1], d)) return !1;
    }
  }
  return !0;
}
l(Vt, "validateContainerSegment");
function Rn(t) {
  return t.orientation === "H" ? {
    low: Math.min(t.a.x, t.b.x),
    high: Math.max(t.a.x, t.b.x)
  } : {
    low: Math.min(t.a.y, t.b.y),
    high: Math.max(t.a.y, t.b.y)
  };
}
l(Rn, "segmentSpan");
function ae(t) {
  const e = z([...t]).segments.filter((n) => n.orientation !== "Z").map((n) => ({
    a: { ...n.a },
    b: { ...n.b },
    orientation: n.orientation
  }));
  if (e.length === 0) return [];
  if (e.length === 1 && Math.abs(e[0].a.x - e[0].b.x) + Math.abs(e[0].a.y - e[0].b.y) <= q * 2) return [];
  const o = /* @__PURE__ */ l((n, i) => {
    if (n.orientation === "H") {
      const r = Math.sign(n.b.x - n.a.x);
      i ? n.a.x += r * q : n.b.x -= r * q;
    } else {
      const r = Math.sign(n.b.y - n.a.y);
      i ? n.a.y += r * q : n.b.y -= r * q;
    }
  }, "trim");
  return o(e[0], !0), o(e[e.length - 1], !1), e.filter(({ a: n, b: i }) => n.x !== i.x || n.y !== i.y);
}
l(ae, "nonterminalSegments");
function ho(t, e) {
  if (t.orientation !== e.orientation) return !1;
  const o = Rn(t), n = Rn(e), i = Math.max(0, Math.min(o.high, n.high) - Math.max(o.low, n.low));
  if (i <= 0) return !1;
  const r = t.orientation === "H" ? Math.abs(t.a.y - e.a.y) : Math.abs(t.a.x - e.a.x);
  return r === 0 && i >= Ee || r > 0 && r < Ee;
}
l(ho, "pairSegmentsConflict");
function gt(t, e) {
  const o = z([...t]).points, n = [o[0], o.at(-1)], i = ae(o);
  return e.every((r) => {
    const s = z([...r]).points, a = [s[0], s.at(-1)];
    return n.some((c) => a.some((d) => c.x === d.x && c.y === d.y)) ? !1 : i.every((c) => ae(s).every((d) => !ho(c, d)));
  });
}
l(gt, "routeSatisfiesPairConstraints");
function fo(t, e) {
  const o = z([...t]).points, n = [o[0], o.at(-1)];
  return e.every((i) => {
    const r = z([...i]).points, s = [r[0], r.at(-1)];
    return !n.some((a) => s.some((c) => a.x === c.x && a.y === c.y));
  });
}
l(fo, "routeHasDistinctPairPorts");
function qe(t, e, o) {
  const n = {
    a: t,
    b: e,
    orientation: t.y === e.y ? "H" : "V"
  };
  return o.every((i) => ae(i).every((r) => !ho(n, r)));
}
l(qe, "pairArcAllowed");
function or(t, e) {
  const o = t.side === "left" || t.side === "right" ? "H" : "V", n = e.side === "left" || e.side === "right" ? "H" : "V", i = Math.abs(t.connect.x - e.connect.x), r = Math.abs(t.connect.y - e.connect.y);
  let s;
  if (i === 0 && r === 0) s = +(o !== n);
  else if (i === 0 || r === 0) {
    const a = i === 0 ? "V" : "H";
    s = +(o !== a) + +(n !== a);
  } else s = Math.min(+(o !== "H") + 1 + +(n !== "V"), +(o !== "V") + 1 + +(n !== "H"));
  return [q * 2 + i + r, s];
}
l(or, "endpointPairLowerBound");
function ir(t, e) {
  if (t.orientation !== e.orientation) return !1;
  const o = t.orientation === "H", n = /* @__PURE__ */ l((a) => o ? Math.min(a.a.x, a.b.x) : Math.min(a.a.y, a.b.y), "lowOf"), i = /* @__PURE__ */ l((a) => o ? Math.max(a.a.x, a.b.x) : Math.max(a.a.y, a.b.y), "highOf"), r = Math.min(i(t), i(e)) - Math.max(n(t), n(e)), s = Math.abs(o ? t.a.y - e.a.y : t.a.x - e.a.x);
  return r > 0 && s < Zt;
}
l(ir, "segmentsTooClose");
var On = (sn = class {
  constructor() {
    this.lines = {
      H: /* @__PURE__ */ new Map(),
      V: /* @__PURE__ */ new Map()
    }, this.sortedCoordinates = {
      H: void 0,
      V: void 0
    }, this.log = [];
  }
  get size() {
    return this.log.length;
  }
  add(t, e) {
    for (const o of ae(t)) {
      const n = o.orientation, i = n === "H" ? o.a.y : o.a.x, r = this.lines[n].get(i);
      r ? r.push({
        segment: o,
        pairKey: e
      }) : (this.lines[n].set(i, [{
        segment: o,
        pairKey: e
      }]), this.sortedCoordinates[n] = void 0), this.log.push({
        orientation: n,
        coordinate: i
      });
    }
  }
  truncate(t) {
    for (; this.log.length > t; ) {
      const { orientation: e, coordinate: o } = this.log.pop();
      this.lines[e].get(o)?.pop();
    }
  }
  conflictsWithRoute(t, e) {
    return ae(t).some((o) => this.conflicts(o, e));
  }
  conflictsWithArc(t, e, o) {
    const n = t.y === e.y ? "H" : "V";
    return this.conflicts({
      a: t,
      b: e,
      orientation: n
    }, o);
  }
  conflicts(t, e) {
    const o = t.orientation;
    if (o !== "H" && o !== "V") return !1;
    const n = o === "H" ? t.a.y : t.a.x, i = this.coordinatesFor(o);
    let r = 0, s = i.length;
    for (; r < s; ) {
      const a = r + s >> 1;
      i[a] <= n - Zt ? r = a + 1 : s = a;
    }
    for (let a = r; a < i.length; a++) {
      const c = i[a];
      if (c >= n + Zt) break;
      for (const d of this.lines[o].get(c)) if (d.pairKey !== e && ir(t, d.segment)) return !0;
    }
    return !1;
  }
  coordinatesFor(t) {
    var e;
    return (e = this.sortedCoordinates)[t] ?? (e[t] = [...this.lines[t].keys()].sort((o, n) => o - n));
  }
}, l(sn, "RouteOccupancyIndex"), sn), It = 24, ft = 18, vt = 14, Po = 4, rr = 18, go = 4, fs = 64, gs = 4;
function sr(t, e, o, n) {
  if (!e.conflictsWithRoute(t, o)) return [...t];
  const i = z([...t]).points;
  for (let r = 1; r <= gs; r++) for (const s of [1, -1]) {
    const a = s * r * Ee;
    for (let c = 1; c < i.length - 2; c++) {
      const d = i[c].x === i[c + 1].x, u = i.map((h, g) => g === c || g === c + 1 ? d ? {
        x: h.x + a,
        y: h.y
      } : {
        x: h.x,
        y: h.y + a
      } : h);
      if (!e.conflictsWithRoute(u, o) && n(u)) return u;
    }
  }
}
l(sr, "separateRouteFromOccupied");
function ar(t) {
  const e = /* @__PURE__ */ l((o, n) => Math.abs(o.x - n.x) + Math.abs(o.y - n.y), "stub");
  return e(t[0], t[1]) >= q && e(t.at(-1), t.at(-2)) >= q;
}
l(ar, "terminalStubsAreLongEnough");
function cr(t, e, o, n, i = 3) {
  const r = [
    ...n.filter((c) => c >= e && c <= o).sort((c, d) => Math.abs(c - t) - Math.abs(d - t) || c - d),
    (e + o) / 2,
    e,
    o
  ], s = /* @__PURE__ */ new Set([t]), a = [];
  for (const c of r)
    if (!s.has(c) && (s.add(c), a.push(c), a.length === i))
      break;
  return a;
}
l(cr, "boundedAlternativePortalCoordinates");
function te(t, e) {
  return Math.abs(t.x - e.x) <= 1e-6 && Math.abs(t.y - e.y) <= 1e-6;
}
l(te, "equalPoint");
function dr(t, e) {
  return t.x === e.x || t.y === e.y;
}
l(dr, "areExactlyAxisAligned");
function Re(t, e, o, n) {
  const i = [...t].sort((r, s) => Math.abs(r - e) + Math.abs(r - o) - (Math.abs(s - e) + Math.abs(s - o)) || r - s);
  return i[Math.min(n, Math.max(0, i.length - 1))] ?? (e + o) / 2;
}
l(Re, "chooseIntermediateCoordinate");
function lr(t) {
  const e = [];
  for (const o of t) (e.length === 0 || !te(e[e.length - 1], o)) && e.push(o);
  return e;
}
l(lr, "dedupeConsecutive");
function Kt(t, e, o, n, i) {
  const r = e.containers.get(t);
  if (!r) throw F("GRID_ROUTE_NOT_FOUND", `Missing container layout "${t}"`);
  const s = [o.port, o.connect];
  if (o.orientation === "V" && n.orientation === "V") {
    if (!te(o.connect, n.connect) && Math.abs(o.connect.x - n.connect.x) > 1e-6) {
      const a = Re(r.horizontalCorridors, o.connect.y, n.connect.y, i);
      s.push({
        x: o.connect.x,
        y: a
      }, {
        x: n.connect.x,
        y: a
      });
    } else if (!te(o.connect, n.connect) && Math.abs(o.connect.y - n.connect.y) > 1e-6 && i > 0) {
      const a = r.verticalCorridors.filter((d) => Math.abs(d - o.connect.x) > 1e-6), c = Re(a.length > 0 ? a : r.verticalCorridors, o.connect.x, n.connect.x, i - 1);
      s.push({
        x: c,
        y: o.connect.y
      }, {
        x: c,
        y: n.connect.y
      });
    }
  } else if (o.orientation === "H" && n.orientation === "H") {
    if (!te(o.connect, n.connect) && Math.abs(o.connect.y - n.connect.y) > 1e-6) {
      const a = Re(r.verticalCorridors, o.connect.x, n.connect.x, i);
      s.push({
        x: a,
        y: o.connect.y
      }, {
        x: a,
        y: n.connect.y
      });
    }
  } else o.orientation === "V" && n.orientation === "H" ? s.push({
    x: o.connect.x,
    y: n.connect.y
  }) : s.push({
    x: n.connect.x,
    y: o.connect.y
  });
  return s.push(n.connect, n.port), z(lr(s)).points;
}
l(Kt, "routeWithinContainer");
function be(t, e, o, n, i, r, s) {
  const a = i.forest.nodeById.get(t), c = i.itemMeta.get(t);
  if (!a || !c || c.containerId !== n) throw F("GRID_ROUTE_NOT_FOUND", `Missing item metadata for "${t}" in "${n}"`);
  const d = V(a), u = s ?? r.get(o) ?? (e === "left" || e === "right" ? d.cy : d.cx);
  switch (e) {
    case "left":
      return {
        port: {
          x: d.left,
          y: u
        },
        connect: {
          x: c.leftCorridorX,
          y: u
        },
        orientation: "V",
        side: e
      };
    case "right":
      return {
        port: {
          x: d.right,
          y: u
        },
        connect: {
          x: c.rightCorridorX,
          y: u
        },
        orientation: "V",
        side: e
      };
    case "top":
      return {
        port: {
          x: u,
          y: d.top
        },
        connect: {
          x: u,
          y: c.topCorridorY
        },
        orientation: "H",
        side: e
      };
    case "bottom":
      return {
        port: {
          x: u,
          y: d.bottom
        },
        connect: {
          x: u,
          y: c.bottomCorridorY
        },
        orientation: "H",
        side: e
      };
  }
}
l(be, "itemAttachment");
function po(t, e, o, n, i) {
  const r = n.forest.nodeById.get(t), s = n.containers.get(t);
  if (!r || !s) throw F("GRID_ROUTE_NOT_FOUND", `Missing boundary metadata for "${t}"`);
  const a = V(r), c = i.get(o) ?? (e === "left" || e === "right" ? a.cy : a.cx);
  switch (e) {
    case "left":
      return {
        port: {
          x: a.left,
          y: c
        },
        connect: {
          x: s.verticalCorridors[0],
          y: c
        },
        orientation: "V",
        side: e
      };
    case "right":
      return {
        port: {
          x: a.right,
          y: c
        },
        connect: {
          x: s.verticalCorridors[s.verticalCorridors.length - 1],
          y: c
        },
        orientation: "V",
        side: e
      };
    case "top":
      return {
        port: {
          x: c,
          y: a.top
        },
        connect: {
          x: c,
          y: s.horizontalCorridors[0]
        },
        orientation: "H",
        side: e
      };
    case "bottom":
      return {
        port: {
          x: c,
          y: a.bottom
        },
        connect: {
          x: c,
          y: s.horizontalCorridors[s.horizontalCorridors.length - 1]
        },
        orientation: "H",
        side: e
      };
  }
}
l(po, "boundaryAttachment");
function ur(t) {
  return {
    x: (t.interior.x + t.exterior.x) / 2,
    y: (t.interior.y + t.exterior.y) / 2
  };
}
l(ur, "portalBoundaryPoint");
function Yt(t, e) {
  return {
    ownerId: t.ownerId,
    port: ur(t),
    connect: e ? t.interior : t.exterior,
    orientation: t.side === "left" || t.side === "right" ? "V" : "H",
    side: t.side
  };
}
l(Yt, "portalAttachment");
function An(t, e, o, n, i) {
  const r = n.forest.nodeById.get(t);
  if (!r?.isGroup) throw F("GRID_ROUTE_NOT_FOUND", `Missing group endpoint "${t}"`);
  const s = V(r), a = i.get(o) ?? (e === "left" || e === "right" ? s.cy : s.cx), c = e === "left" || e === "right" ? {
    x: e === "left" ? s.left : s.right,
    y: a
  } : {
    x: a,
    y: e === "top" ? s.top : s.bottom
  };
  return {
    ownerId: t,
    port: c,
    connect: {
      x: c.x + (e === "left" ? q : e === "right" ? -q : 0),
      y: c.y + (e === "top" ? q : e === "bottom" ? -q : 0)
    },
    orientation: e === "left" || e === "right" ? "V" : "H",
    side: e
  };
}
l(An, "groupBoundaryEndpointAttachment");
function hr(t) {
  return [...t].reverse();
}
l(hr, "reversePoints");
function fr(t) {
  const e = [];
  for (const o of t) for (const n of o) (e.length === 0 || !te(e[e.length - 1], n)) && e.push(n);
  return z(e).points;
}
l(fr, "combinePointChains");
function gr(t, e, o, n) {
  const i = V(t), r = vt + (o + 1) * rr, s = o * go;
  switch (e) {
    case "right": {
      const a = n - ft / 2 - s, c = n + ft / 2 + s;
      return z([
        {
          x: i.right,
          y: a
        },
        {
          x: i.right + vt,
          y: a
        },
        {
          x: i.right + r,
          y: a
        },
        {
          x: i.right + r,
          y: c
        },
        {
          x: i.right + vt,
          y: c
        },
        {
          x: i.right,
          y: c
        }
      ]).points;
    }
    case "left": {
      const a = n - ft / 2 - s, c = n + ft / 2 + s;
      return z([
        {
          x: i.left,
          y: a
        },
        {
          x: i.left - vt,
          y: a
        },
        {
          x: i.left - r,
          y: a
        },
        {
          x: i.left - r,
          y: c
        },
        {
          x: i.left - vt,
          y: c
        },
        {
          x: i.left,
          y: c
        }
      ]).points;
    }
    case "top": {
      const a = n - ft / 2 - s, c = n + ft / 2 + s;
      return z([
        {
          x: a,
          y: i.top
        },
        {
          x: a,
          y: i.top - vt
        },
        {
          x: a,
          y: i.top - r
        },
        {
          x: c,
          y: i.top - r
        },
        {
          x: c,
          y: i.top - vt
        },
        {
          x: c,
          y: i.top
        }
      ]).points;
    }
    case "bottom": {
      const a = n - ft / 2 - s, c = n + ft / 2 + s;
      return z([
        {
          x: a,
          y: i.bottom
        },
        {
          x: a,
          y: i.bottom + vt
        },
        {
          x: a,
          y: i.bottom + r
        },
        {
          x: c,
          y: i.bottom + r
        },
        {
          x: c,
          y: i.bottom + vt
        },
        {
          x: c,
          y: i.bottom
        }
      ]).points;
    }
  }
}
l(gr, "routeSelfLoop");
function mo(t, e, o, n, i) {
  const r = V(t), s = vt + (o + 1) * rr, a = o * go, c = ft + a * 2, d = e === "left" || e === "right", u = Math.max(c, (d ? i.cross : i.along) + $t * 2 + Do), h = Math.max(s, (d ? i.along : i.cross) / 2 + $t), g = d ? [r.top, r.bottom] : [r.left, r.right], x = n - u / 2, p = n + u / 2;
  if (x - g[0] >= Po && g[1] - p >= Po) switch (e) {
    case "right":
      return [z([
        {
          x: r.right,
          y: x
        },
        {
          x: r.right + h,
          y: x
        },
        {
          x: r.right + h,
          y: p
        },
        {
          x: r.right,
          y: p
        }
      ]).points];
    case "left":
      return [z([
        {
          x: r.left,
          y: x
        },
        {
          x: r.left - h,
          y: x
        },
        {
          x: r.left - h,
          y: p
        },
        {
          x: r.left,
          y: p
        }
      ]).points];
    case "top":
      return [z([
        {
          x,
          y: r.top
        },
        {
          x,
          y: r.top - h
        },
        {
          x: p,
          y: r.top - h
        },
        {
          x: p,
          y: r.top
        }
      ]).points];
    case "bottom":
      return [z([
        {
          x,
          y: r.bottom
        },
        {
          x,
          y: r.bottom + h
        },
        {
          x: p,
          y: r.bottom + h
        },
        {
          x: p,
          y: r.bottom
        }
      ]).points];
  }
  const m = n - ft / 2 - a, f = n + ft / 2 + a;
  if (m < g[0] || f > g[1]) return [];
  const b = n - u / 2, w = n + u / 2, I = Math.max(vt, q), C = Math.max(h, I + (d ? i.along : i.cross) / 2 + $t);
  switch (e) {
    case "right":
      return [z([
        {
          x: r.right,
          y: m
        },
        {
          x: r.right + I,
          y: m
        },
        {
          x: r.right + I,
          y: b
        },
        {
          x: r.right + C,
          y: b
        },
        {
          x: r.right + C,
          y: w
        },
        {
          x: r.right + I,
          y: w
        },
        {
          x: r.right + I,
          y: f
        },
        {
          x: r.right,
          y: f
        }
      ]).points];
    case "left":
      return [z([
        {
          x: r.left,
          y: m
        },
        {
          x: r.left - I,
          y: m
        },
        {
          x: r.left - I,
          y: b
        },
        {
          x: r.left - C,
          y: b
        },
        {
          x: r.left - C,
          y: w
        },
        {
          x: r.left - I,
          y: w
        },
        {
          x: r.left - I,
          y: f
        },
        {
          x: r.left,
          y: f
        }
      ]).points];
    case "top":
      return [z([
        {
          x: m,
          y: r.top
        },
        {
          x: m,
          y: r.top - I
        },
        {
          x: b,
          y: r.top - I
        },
        {
          x: b,
          y: r.top - C
        },
        {
          x: w,
          y: r.top - C
        },
        {
          x: w,
          y: r.top - I
        },
        {
          x: f,
          y: r.top - I
        },
        {
          x: f,
          y: r.top
        }
      ]).points];
    case "bottom":
      return [z([
        {
          x: m,
          y: r.bottom
        },
        {
          x: m,
          y: r.bottom + I
        },
        {
          x: b,
          y: r.bottom + I
        },
        {
          x: b,
          y: r.bottom + C
        },
        {
          x: w,
          y: r.bottom + C
        },
        {
          x: w,
          y: r.bottom + I
        },
        {
          x: f,
          y: r.bottom + I
        },
        {
          x: f,
          y: r.bottom
        }
      ]).points];
  }
}
l(mo, "labelAwareSelfLoopCandidates");
function yo(t, e, o) {
  return (t.isGroup && Ue(t) ? [
    "left",
    "right",
    "bottom"
  ] : [
    "left",
    "right",
    "top",
    "bottom"
  ]).sort((n, i) => (e.get(re(t.id, n)) ?? 0) + (o.get(`${t.id}:${n}`) ?? 0) - ((e.get(re(t.id, i)) ?? 0) + (o.get(`${t.id}:${i}`) ?? 0)));
}
l(yo, "orderedSelfLoopSides");
function pr(t, e) {
  const o = [];
  for (const n of e.forest.nodeById.values())
    if (n.id !== t.id && !n.isGroup && n.x !== void 0 && n.y !== void 0 && o.push(V(n)), n.id !== t.id && n.groupTitleRect) {
      const { left: i, right: r, top: s, bottom: a } = n.groupTitleRect;
      o.push({
        cx: (i + r) / 2,
        cy: (s + a) / 2,
        left: i,
        right: r,
        top: s,
        bottom: a
      });
    }
  return o;
}
l(pr, "selfLoopObstacles");
function mr(t, e, o, n, i, r) {
  const s = V(t), a = pr(t, n);
  for (const c of yo(t, e, o)) {
    const d = `${t.id}:${c}`, u = o.get(d) ?? 0, h = c === "left" || c === "right" ? s.cy : s.cx, g = i ? mo(t, c, u, h, i) : [gr(t, c, u, h)];
    i && r && (r.labelAwareSelfLoopCandidates += g.length);
    for (const x of g) if (!a.some((p) => bt(x, p))) return {
      points: x,
      side: c,
      index: u
    };
  }
  throw F("GRID_ROUTE_NOT_FOUND", `No obstacle-clear self-loop route for "${t.id}"`, { nodeId: t.id });
}
l(mr, "routeObstacleClearSelfLoop");
function yr(t) {
  if (t.containers.has(D)) return;
  let e = 0, o = 0, n = 0, i = 0, r = !0;
  for (const c of t.itemMeta.values())
    c.containerId === D && (r ? (e = c.cellLeft, o = c.cellLeft + c.cellWidth, n = c.cellTop, i = c.cellTop + c.cellHeight, r = !1) : (e = Math.min(e, c.cellLeft), o = Math.max(o, c.cellLeft + c.cellWidth), n = Math.min(n, c.cellTop), i = Math.max(i, c.cellTop + c.cellHeight)));
  const s = /* @__PURE__ */ new Set([n - It, i + It]), a = /* @__PURE__ */ new Set([e - It, o + It]);
  for (const c of t.itemMeta.values())
    c.containerId === D && (s.add(c.topCorridorY), s.add(c.bottomCorridorY), a.add(c.leftCorridorX), a.add(c.rightCorridorX));
  t.containers.set(D, {
    id: D,
    left: e - It,
    top: n - It,
    width: o - e + It * 2,
    height: i - n + It * 2,
    contentLeft: e,
    contentTop: n,
    contentRight: o,
    contentBottom: i,
    verticalCorridors: [...a].sort((c, d) => c - d),
    horizontalCorridors: [...s].sort((c, d) => c - d)
  });
}
l(yr, "rootContainerMeta");
function xr(t, e) {
  const o = e.containers.get(t);
  if (!o) throw F("GRID_ROUTE_NOT_FOUND", `Missing container layout "${t}"`);
  if (t === D) {
    const r = [...e.itemMeta.values()].filter(({ containerId: s }) => s === D);
    return r.length > 0 ? {
      left: Math.min(...r.map(({ cellLeft: s }) => s)) - It,
      right: Math.max(...r.map(({ cellLeft: s, cellWidth: a }) => s + a)) + It,
      top: Math.min(...r.map(({ cellTop: s }) => s)) - It,
      bottom: Math.max(...r.map(({ cellTop: s, cellHeight: a }) => s + a)) + It
    } : {
      left: o.left,
      right: o.left + o.width,
      top: o.top,
      bottom: o.top + o.height
    };
  }
  const n = e.forest.nodeById.get(t);
  if (!n) throw F("GRID_ROUTE_NOT_FOUND", `Missing container owner "${t}"`);
  const i = Et(n);
  return {
    left: i.left + H,
    right: i.right - H,
    top: i.top + H,
    bottom: i.bottom - H
  };
}
l(xr, "containerBounds");
function En(t, e, o) {
  return (e === "left" ? t.left : e === "right" ? t.right : e === "top" ? t.top : t.bottom) + (e === "left" || e === "top" ? 1 : -1) * H * (o ? 1 : -1);
}
l(En, "portalCoordinate");
function br(t, e) {
  const o = [];
  if (t !== D) {
    const n = e.forest.nodeById.get(t);
    if (n) {
      const i = Et(n);
      o.push(...ie(t, i, n.groupTitleRect).map((r) => ({
        ...r,
        coordinate: En(i, r.side, !0)
      })));
    }
  }
  for (const n of e.forest.childrenByParent.get(t) ?? []) {
    if (!n.isGroup) continue;
    const i = Et(n);
    o.push(...ie(n.id, i, n.groupTitleRect).map((r) => ({
      ...r,
      coordinate: En(i, r.side, !1)
    })));
  }
  return o;
}
l(br, "containerPortalRanges");
function wr(t, e, o, n) {
  const i = {
    topologies: /* @__PURE__ */ new Map(),
    fallbackContainers: /* @__PURE__ */ new Map(),
    searchBudget: { expandedStates: 0 },
    searchBudgetWarningEmitted: !1,
    baseEstimatedBytes: 0,
    metrics: o
  };
  let r = 0;
  for (const s of [...new Set(t)].sort()) {
    const a = (e.forest.childrenByParent.get(s) ?? []).filter((d) => !mt(d)), c = e.forest.nodeById.get(s)?.groupTitleRect;
    try {
      const d = Ki({
        containerId: s,
        bounds: xr(s, e),
        obstacles: a.map((h) => ({
          id: h.id,
          bounds: Et(h)
        })),
        titleExclusions: c ? [{
          id: `${s}:title`,
          bounds: { ...c }
        }] : void 0,
        portalRanges: br(s, e)
      }, { caps: n.topologyCaps }), u = n.topologyCaps?.maxEstimatedBytes ?? Ft;
      if (r + d.estimatedBytes > u) {
        i.fallbackContainers.set(s, "estimated_memory_cap");
        continue;
      }
      r += d.estimatedBytes, i.baseEstimatedBytes = r, i.topologies.set(s, d), o && (o.containersBuilt++, o.baseTopologyBuilds++, o.baseVertices += d.vertices.length, o.baseAdjacencyEntries += d.adjacencyEntries, o.buildSweepEvents += d.seedCount * 4 + d.obstacles.length * 4, o.estimatedBytes = r);
    } catch (d) {
      if (!(d instanceof At)) throw d;
      i.fallbackContainers.set(s, d.reason);
    }
  }
  return i;
}
l(wr, "buildRoutingContext");
function Nn(t, e, o, n, i, r, s) {
  const a = i();
  if (s && s.compatibilitySegments++, Vt(a, o.ownerId, n.ownerId, e, r)) return a;
  throw s && (s.compatibilityValidationFailures++, s.routesImpossible++), F("GRID_ROUTE_NOT_FOUND", `Invalid compatibility route for "${t}"`, {
    edgeId: t,
    containerId: e
  });
}
l(Nn, "validatedCompatibilitySegment");
function we(t, e, o) {
  const n = t.source.chain.at(-1), i = t.target.chain.at(-1), r = /* @__PURE__ */ l((s, a) => ({
    ownerId: a.ownerId,
    ...s.finalKind === "boundary" ? po(t.lcaContainerId, a.side, a.demandKey, e, o) : be(a.ownerId, a.side, a.demandKey, t.lcaContainerId, e, o)
  }), "finalAttachment");
  return {
    start: r(t.source, n),
    end: r(t.target, i)
  };
}
l(we, "compatibilityLcaAttachments");
function xo(t, e, o) {
  return t.chain.slice(0, -1).map((n, i) => {
    const r = t.chain[i + 1];
    return {
      containerId: r.ownerId,
      start: {
        ownerId: n.ownerId,
        ...be(n.ownerId, n.side, n.demandKey, r.ownerId, e, o)
      },
      end: {
        ownerId: r.ownerId,
        ...po(r.ownerId, r.side, r.demandKey, e, o)
      }
    };
  });
}
l(xo, "compatibilityHierarchyAttachments");
function Ir(t, e, o) {
  const n = /* @__PURE__ */ l((r, s, a) => Vt(Kt(r, e, s, a, t.laneIndex), s.ownerId, a.ownerId, r, e), "segmentIsValid");
  for (const r of [t.source, t.target]) for (const { containerId: s, start: a, end: c } of xo(r, e, o)) if (!n(s, a, c)) return !1;
  const i = we(t, e, o);
  return n(t.lcaContainerId, i.start, i.end);
}
l(Ir, "compatibilityPlanIsValid");
function Mr(t, e, o, n) {
  const { plans: i, eligiblePlans: r, eligibleIds: s, demandCoords: a, endpointCandidatesByEdge: c, endpointIncidentCounts: d, coordinatedEndpointIds: u } = t, h = /* @__PURE__ */ l((y) => (d.get(y.edge.start) ?? 0) === y.bundleSize && (d.get(y.edge.end) ?? 0) === y.bundleSize, "hasIsolatedEndpoints"), g = /* @__PURE__ */ l((y) => {
    const v = e.forest.nodeById.get(y.edge.start), B = e.forest.nodeById.get(y.edge.end);
    return !!(v && B && (v.isGroup && zt(v.id, B, e.forest.nodeById) || B.isGroup && zt(B.id, v, e.forest.nodeById)));
  }, "hasAncestorEndpoint"), x = /* @__PURE__ */ new Map(), p = /* @__PURE__ */ new Map(), m = i.length <= fs, f = n.topologyCaps === void 0 && n.searchCaps === void 0 && n.onDualRouteComparison === void 0;
  for (const y of f ? r : []) {
    if (u.has(y.edge.id)) continue;
    const v = c.get(y.edge.id);
    if (y.bundleSize !== 1 || !v?.sources.length || !v.targets.length) continue;
    const B = e.forest.nodeById.get(y.edge.start), M = e.forest.nodeById.get(y.edge.end);
    if (!B || !M) continue;
    const S = we(y, e, a), O = Kt(y.lcaContainerId, e, S.start, S.end, y.laneIndex), A = z(O), G = A.points[0], P = A.points.at(-1);
    if (!G || !P) continue;
    const k = v.sources.find(({ port: U }) => U.x === G.x && U.y === G.y), X = v.targets.find(({ port: U }) => U.x === P.x && U.y === P.y);
    if (!k || !X) continue;
    o && o.compatibilityFastPathAttempts++;
    const j = Math.abs(G.x - P.x) + Math.abs(G.y - P.y);
    if (!St(O, B, M, y.lcaContainerId, e)) {
      o && o.compatibilityFastPathValidationFailures++;
      continue;
    }
    if (oe(A.points) !== j) {
      o && o.compatibilityFastPathNonMinimalRoutes++;
      continue;
    }
    let L = p.get(y.lcaContainerId);
    if (L || (L = new On(), p.set(y.lcaContainerId, L)), L.conflictsWithRoute(A.points, y.pairKey) && m) continue;
    const Y = sr(A.points, L, y.pairKey, (U) => ar(U) && oe(U) === j && St(U, B, M, y.lcaContainerId, e)) ?? O;
    L.add(Y, y.pairKey), x.set(y.edge.id, Y);
  }
  const b = /* @__PURE__ */ l((y) => !s.has(y.edge.id) && y.edge.start !== y.edge.end && (y.bundleSize > 1 || h(y) || !Ir(y, e, a)), "sparseCandidate"), w = /* @__PURE__ */ new Map(), I = /* @__PURE__ */ new Set();
  if (m) for (const y of t.orderedPlans) {
    if (s.has(y.edge.id) || y.edge.start === y.edge.end || g(y) || b(y)) continue;
    const v = we(y, e, a), B = Kt(y.lcaContainerId, e, v.start, v.end, y.laneIndex);
    let M = w.get(y.lcaContainerId);
    M || (M = new On(), w.set(y.lcaContainerId, M)), M.conflictsWithRoute(B, y.pairKey) ? I.add(y.edge.id) : M.add(B, y.pairKey);
  }
  const C = /* @__PURE__ */ new Set([...i.filter(b).map(({ edge: y }) => y.id), ...I]), R = /* @__PURE__ */ new Set([...C, ...i.filter(g).map(({ edge: y }) => y.id)]);
  return {
    overlapAvoidanceEnabled: m,
    compatibilityFastRoutes: x,
    sparseHierarchyIds: C,
    sparseLcaIds: R,
    routedContainerIds: i.filter((y) => s.has(y.edge.id) && !x.has(y.edge.id) || R.has(y.edge.id) || y.edge.start === y.edge.end).flatMap((y) => [
      y.lcaContainerId,
      ...y.source.chain.slice(1).map(({ ownerId: v }) => v),
      ...y.target.chain.slice(1).map(({ ownerId: v }) => v)
    ]),
    routeOccupancy: p
  };
}
l(Mr, "prepareRoutingModes");
var _o = {
  containersBuilt: "cumulative",
  baseTopologyBuilds: "cumulative",
  baseVertices: "cumulative",
  baseAdjacencyEntries: "cumulative",
  buildSweepEvents: "cumulative",
  endpointOverlayBuilds: "cumulative",
  endpointOverlayVertices: "cumulative",
  hierarchyPortalPairs: "transactional",
  hierarchyPortalTransitionLength: "transactional",
  hierarchyPortalAlternativeAttempts: "cumulative",
  hierarchyPortalAlternativeSelections: "transactional",
  hierarchyBoundaryTransitions: "transactional",
  labelOverlayBuilds: "cumulative",
  labelOverlayVertices: "cumulative",
  labelSpacingEdgesExamined: "cumulative",
  labelSpacingEligibleEdges: "cumulative",
  labelSpacingBoundariesExpanded: "cumulative",
  labelSpacingPixelsAdded: "cumulative",
  labelAwareSelfLoopCandidates: "cumulative",
  labelAwareSelfLoopsCommitted: "transactional",
  labelAwareSelfLoopFallbacks: "cumulative",
  searches: "cumulative",
  expandedStates: "cumulative",
  maxOpenSet: "cumulative",
  routesFound: "transactional",
  routesImpossible: "transactional",
  resourceLimitFallbacks: "cumulative",
  fallbackReasons: "cumulative",
  fallbackValidationFailures: "cumulative",
  compatibilitySegments: "transactional",
  compatibilityFastPathAttempts: "cumulative",
  compatibilityFastPaths: "cumulative",
  compatibilityFastPathValidationFailures: "cumulative",
  compatibilityFastPathNonMinimalRoutes: "cumulative",
  compatibilityRecoveries: "transactional",
  compatibilityValidationFailures: "cumulative",
  bundleSeparationRelaxations: "transactional",
  routeLength: "transactional",
  bendCount: "transactional",
  crossingCount: "transactional",
  sharedLength: "transactional",
  estimatedBytes: "cumulative",
  searchWorkspaceBytes: "cumulative",
  routeOrder: "transactional",
  routes: "transactional"
}, ps = Object.keys(_o).filter((t) => _o[t] === "transactional" && t !== "routeOrder" && t !== "routes");
function vr(t) {
  return {
    routeOrderLength: t.routeOrder.length,
    routesLength: t.routes.length,
    values: Object.fromEntries(ps.map((e) => [e, t[e]]))
  };
}
l(vr, "createGridRoutingInstrumentationCheckpoint");
function Cr(t, e) {
  t.routeOrder.length = e.routeOrderLength, t.routes.length = e.routesLength, Object.assign(t, e.values);
}
l(Cr, "restoreGridRoutingInstrumentationCheckpoint");
function Gn(t, e, o, n) {
  return Math.max(0, Math.min(Math.max(t, e), Math.max(o, n)) - Math.max(Math.min(t, e), Math.min(o, n)));
}
l(Gn, "intervalOverlap");
function Sr(t, e) {
  const o = z(t).segments, n = z(e).segments;
  let i = 0;
  for (const r of o) for (const s of n)
    r.orientation === s.orientation && (r.orientation === "H" && r.a.y === s.a.y ? i += Gn(r.a.x, r.b.x, s.a.x, s.b.x) : r.orientation === "V" && r.a.x === s.a.x && (i += Gn(r.a.y, r.b.y, s.a.y, s.b.y)));
  return i;
}
l(Sr, "sharedSegmentLength");
function Pn(t, e, o, n, i = 0, r = 0) {
  const s = z(o);
  let a = 0, c = 0;
  for (const u of n) {
    const h = z(u).segments;
    for (const g of s.segments) for (const x of h) Fn(g, x) && a++;
    c += Sr(s.points, u);
  }
  const d = {
    edgeId: e,
    routeOrder: t.routes.length,
    laneOffset: r,
    routeLength: oe(s.points),
    bendCount: s.bends,
    crossingCount: a,
    sharedLength: c,
    boundaryTransitionCount: i,
    routeSignature: JSON.stringify(s.points)
  };
  t.routeOrder.push(e), t.routes.push(d), t.routesFound++, t.routeLength += d.routeLength, t.bendCount += d.bendCount, t.crossingCount += d.crossingCount, t.sharedLength += d.sharedLength, t.hierarchyBoundaryTransitions += i;
}
l(Pn, "recordGridRoute");
var Br = 1e5, Rr = 2e6, Or = (an = class {
  constructor() {
    this.stateVertices = /* @__PURE__ */ new Int32Array(256), this.orientations = /* @__PURE__ */ new Uint8Array(256), this.gLengths = /* @__PURE__ */ new Float64Array(256), this.gBends = /* @__PURE__ */ new Float64Array(256), this.gBoundaryTransitions = /* @__PURE__ */ new Float64Array(256), this.fLengths = /* @__PURE__ */ new Float64Array(256), this.fBends = /* @__PURE__ */ new Float64Array(256), this.predecessors = /* @__PURE__ */ new Int32Array(256), this.depths = /* @__PURE__ */ new Int32Array(256), this.ancestor4 = /* @__PURE__ */ new Int32Array(256), this.best = /* @__PURE__ */ new Int32Array(256), this.heapChildren = /* @__PURE__ */ new Int32Array(256), this.heapSiblings = /* @__PURE__ */ new Int32Array(256), this.heapPairs = [], this.touchedBestIndices = [], this.best.fill(-1);
  }
  reset(t) {
    const e = t * 3;
    if (this.best.length < e)
      this.best = new Int32Array(e), this.best.fill(-1);
    else for (const o of this.touchedBestIndices) this.best[o] = -1;
    this.touchedBestIndices.length = 0, this.heapPairs.length = 0;
  }
  setBest(t, e) {
    this.best[t] < 0 && this.touchedBestIndices.push(t), this.best[t] = e;
  }
  ensureStateCapacity(t) {
    if (this.stateVertices.length >= t) return;
    const e = Math.max(t, this.stateVertices.length * 2);
    this.stateVertices = yt(this.stateVertices, e), this.orientations = yt(this.orientations, e), this.gLengths = yt(this.gLengths, e), this.gBends = yt(this.gBends, e), this.gBoundaryTransitions = yt(this.gBoundaryTransitions, e), this.fLengths = yt(this.fLengths, e), this.fBends = yt(this.fBends, e), this.predecessors = yt(this.predecessors, e), this.depths = yt(this.depths, e), this.ancestor4 = yt(this.ancestor4, e), this.heapChildren = yt(this.heapChildren, e), this.heapSiblings = yt(this.heapSiblings, e);
  }
  estimatedBytes() {
    return this.stateVertices.byteLength + this.orientations.byteLength + this.gLengths.byteLength + this.gBends.byteLength + this.gBoundaryTransitions.byteLength + this.fLengths.byteLength + this.fBends.byteLength + this.predecessors.byteLength + this.depths.byteLength + this.ancestor4.byteLength + this.best.byteLength + this.heapChildren.byteLength + this.heapSiblings.byteLength + (this.heapPairs.length + this.touchedBestIndices.length) * 8;
  }
}, l(an, "RouterSearchWorkspace"), an);
function Me(t) {
  const e = t.caps?.maxExpandedStates ?? Br, o = t.caps?.maxInvocationExpandedStates ?? Rr, n = t.budget?.expandedStates ?? t.metrics?.expandedStates ?? 0;
  if (!(e > 0 && n < o))
    throw new At("search_state_cap", "Grid routing search-state cap exceeded", n >= o ? "invocation" : "edge");
}
l(Me, "assertSearchBudgetAvailable");
function yt(t, e) {
  const o = new t.constructor(e);
  return o.set(t), o;
}
l(yt, "growTypedArray");
function ee(t, e) {
  for (let o = 0; o < 4; o++) {
    if (t[o] < e[o]) return -1;
    if (t[o] > e[o]) return 1;
  }
  return 0;
}
l(ee, "compareTupleCost");
function _n(t, e, o, n) {
  return t === 0 && e === 0 ? o && n ? +(o !== n) : 0 : t === 0 ? (o ? +(o !== "V") : 0) + (n ? +(n !== "V") : 0) : e === 0 ? (o ? +(o !== "H") : 0) + (n ? +(n !== "H") : 0) : Math.min((o ? +(o !== "H") : 0) + 1 + (n ? +(n !== "V") : 0), (o ? +(o !== "V") : 0) + 1 + (n ? +(n !== "H") : 0));
}
l(_n, "minimumBends");
function fe(t) {
  return t === void 0 ? 0 : t === "H" ? 1 : 2;
}
l(fe, "orientationOrdinal");
function Tn(t, e, o) {
  return o === "left" ? t.y === e.y && e.x > t.x : o === "right" ? t.y === e.y && e.x < t.x : o === "top" ? t.x === e.x && e.y > t.y : t.x === e.x && e.y < t.y;
}
l(Tn, "movesTowardOwner");
function Ar(t, e) {
  return t * 3 + fe(e);
}
l(Ar, "stateIndex");
function Er(t) {
  const e = [];
  for (const o of t) {
    const n = e.at(-1);
    if (n && n.x === o.x && n.y === o.y) continue;
    const i = e.at(-2);
    i && n && (i.x === n.x && n.x === o.x || i.y === n.y && n.y === o.y) ? e[e.length - 1] = { ...o } : e.push({ ...o });
  }
  return e;
}
l(Er, "normalizePoints");
function kn(t, e, o, n, i) {
  const r = [];
  let s = t;
  for (; s >= 0; )
    r.push(e[s]), s = o[s];
  return r.reverse(), {
    points: Er(r.map((a) => i(a).point)),
    vertexIds: r,
    cost: n
  };
}
l(kn, "reconstruct");
function Nr(t) {
  for (const e of t.vertices) {
    if (e.id < 0 || t.vertices[e.id] !== e || !Number.isFinite(e.point.x) || !Number.isFinite(e.point.y)) throw new Error("Malformed grid routing vertex");
    for (const o of t.adjacency.get(e.id) ?? []) {
      const n = t.vertices[o.to], i = n && (o.orientation === "H" ? e.point.y === n.point.y : e.point.x === n.point.x), r = n ? Math.abs(e.point.x - n.point.x) + Math.abs(e.point.y - n.point.y) : NaN;
      if (o.from !== e.id || !i || !Number.isFinite(o.length) || o.length <= 0 || o.length !== r) throw new Error("Malformed grid routing arc");
    }
  }
}
l(Nr, "validateSearchTopology");
function Gr(t, e, o, n) {
  const i = /* @__PURE__ */ l((N) => {
    const _ = t.getVertex?.(N) ?? t.vertices[N];
    if (!_) throw new Error(`Missing grid routing vertex ${N}`);
    return _;
  }, "vertexAt"), r = i(e), s = i(o);
  n.topologyValidated || Nr(t);
  const a = n.metrics;
  a && a.searches++, Me(n);
  const c = n.workspace ?? new Or();
  c.reset(t.vertexCount ?? t.vertices.length);
  let d = c.stateVertices, u = c.orientations, h = c.gLengths, g = c.gBends, x = c.gBoundaryTransitions, p = c.fLengths, m = c.fBends, f = c.predecessors, b = c.depths, w = c.ancestor4, I = c.heapChildren, C = c.heapSiblings;
  const R = c.best, y = c.heapPairs;
  let v = 1;
  const B = n.endpointCandidateRank ?? 0, M = n.heuristic !== "zero";
  function S(N, _) {
    return d[N] - d[_] || u[N] - u[_] || f[N] - f[_] || N - _;
  }
  l(S, "nonCostOrder");
  function O(N, _) {
    return p[N] - p[_] || m[N] - m[_] || x[N] - x[_] || (n.queueOrder === "reverse" ? -S(N, _) : S(N, _));
  }
  l(O, "compareStates");
  function A(N, _) {
    if (N === _) return 0;
    if (N < 0) return -1;
    if (_ < 0) return 1;
    const nt = b[N], et = b[_];
    let Q = N, W = _;
    for (; b[Q] > b[W]; ) Q = f[Q];
    for (; b[W] > b[Q]; ) W = f[W];
    if (Q === W) return nt - et;
    for (; w[Q] >= 0 && w[W] >= 0 && w[Q] !== w[W]; )
      Q = w[Q], W = w[W];
    for (; f[Q] !== f[W]; )
      Q = f[Q], W = f[W];
    return d[Q] - d[W] || u[Q] - u[W];
  }
  l(A, "compareChains");
  let G = -1, P = 0;
  function k(N, _) {
    return N < 0 ? _ : _ < 0 ? N : O(N, _) <= 0 ? (C[_] = I[N], I[N] = _, N) : (C[N] = I[_], I[_] = N, _);
  }
  l(k, "heapMeld");
  const X = /* @__PURE__ */ l((N) => {
    I[N] = -1, C[N] = -1, G = k(G, N), P++;
  }, "heapPush"), j = /* @__PURE__ */ l(() => {
    if (G < 0) return;
    const N = G;
    y.length = 0;
    let _ = I[N];
    for (; _ >= 0; ) {
      const et = C[_];
      C[_] = -1, y.push(_), _ = et;
    }
    for (let et = 0; et + 1 < y.length; et += 2) y[et >>> 1] = k(y[et], y[et + 1]);
    let nt = Math.ceil(y.length / 2);
    for (y.length % 2 !== 0 && (y[nt - 1] = y[y.length - 1]), G = -1; nt > 0; ) G = k(y[--nt], G);
    return P--, N;
  }, "heapPop");
  let L = 0;
  const Y = n.caps?.maxExpandedStates ?? Br, U = n.caps?.maxInvocationExpandedStates ?? Rr, Mt = n.budget?.expandedStates ?? a?.expandedStates ?? 0, ot = /* @__PURE__ */ l(() => {
    const N = c.estimatedBytes(), _ = (n.estimatedBytesBase ?? 0) + N;
    if (a && (a.searchWorkspaceBytes = Math.max(a.searchWorkspaceBytes, N), a.estimatedBytes = Math.max(a.estimatedBytes, _)), _ > (n.caps?.maxEstimatedBytes ?? Number.POSITIVE_INFINITY)) throw new At("estimated_memory_cap", "Grid routing search workspace memory cap exceeded");
  }, "recordWorkspaceBytes");
  ot();
  const dt = /* @__PURE__ */ l(() => {
    n.budget && (n.budget.expandedStates += L), a && (a.expandedStates += L);
  }, "commitExpandedStates"), st = n.initialLength ?? 0;
  d[0] = e, u[0] = fe(n.initialOrientation), h[0] = st, g[0] = 0, x[0] = 0;
  const lt = Math.abs(r.point.x - s.point.x), it = Math.abs(r.point.y - s.point.y);
  p[0] = st + (M ? lt + it : 0), m[0] = M ? _n(lt, it, n.initialOrientation, n.targetOrientation) : 0, f[0] = -1, b[0] = 1, w[0] = -1, c.setBest(Ar(e, n.initialOrientation), 0), X(0), a && (a.maxOpenSet = Math.max(a.maxOpenSet, P));
  let E = -1, T;
  const at = /* @__PURE__ */ l((N) => {
    const _ = [
      h[N] + (n.targetLength ?? 0),
      g[N] + (n.targetOrientation !== void 0 && u[N] !== 0 && fe(n.targetOrientation) !== u[N] ? 1 : 0),
      x[N],
      B
    ];
    (!T || ee(_, T) < 0 || ee(_, T) === 0 && A(N, E) < 0) && (E = N, T = _);
  }, "considerGoal"), ut = /* @__PURE__ */ l((N, _, nt, et, Q, W) => {
    const kt = i(nt).point;
    if (n.arcAllowed && !n.arcAllowed(_, kt) || n.initialSide && f[N] < 0 && Tn(_, kt, n.initialSide) || n.targetSide && nt === o && Tn(s.point, _, n.targetSide)) return;
    const ve = nt * 3 + et, Lt = R[ve], qt = h[N] + Q, Xt = g[N] + (u[N] !== 0 && u[N] !== et ? 1 : 0), bo = x[N] + W, wo = Lt >= 0 ? qt - h[Lt] || Xt - g[Lt] || bo - x[Lt] : -1;
    if (Lt >= 0 && (wo > 0 || wo === 0 && A(N, f[Lt]) >= 0)) return;
    const wt = v++;
    v > d.length && (c.ensureStateCapacity(v), d = c.stateVertices, u = c.orientations, h = c.gLengths, g = c.gBends, x = c.gBoundaryTransitions, p = c.fLengths, m = c.fBends, f = c.predecessors, b = c.depths, w = c.ancestor4, I = c.heapChildren, C = c.heapSiblings, ot()), d[wt] = nt, u[wt] = et, h[wt] = qt, g[wt] = Xt, x[wt] = bo;
    const Io = Math.abs(kt.x - s.point.x), Mo = Math.abs(kt.y - s.point.y);
    p[wt] = qt + (M ? Io + Mo : 0), m[wt] = Xt + (M ? _n(Io, Mo, et === 1 ? "H" : "V", n.targetOrientation) : 0), f[wt] = N, b[wt] = b[N] + 1;
    const vo = f[N], Co = vo >= 0 ? f[vo] : -1;
    w[wt] = Co >= 0 ? f[Co] : -1, c.setBest(ve, wt), X(wt);
  }, "relaxArc");
  for (; P > 0; ) {
    const N = G;
    if (T && (p[N] - T[0] || m[N] - T[1] || x[N] - T[2] || B - T[3]) > 0) break;
    const _ = j();
    if (R[d[_] * 3 + u[_]] !== _) continue;
    if (L >= Y || Mt + L >= U) {
      if (E >= 0 && T)
        return a && n.recordOutcome !== !1 && a.routesFound++, dt(), kn(E, d, f, T, i);
      throw dt(), new At("search_state_cap", "Grid routing search-state cap exceeded", Mt + L >= U ? "invocation" : "edge");
    }
    if (L++, d[_] === o) {
      at(_);
      continue;
    }
    const nt = d[_], et = i(nt).point, Q = t.getSearchArcs?.(nt) ?? t.searchAdjacencyByVertex?.[nt];
    if (Q) for (const W of Q) ut(_, et, W.to, W.orientationOrdinal, W.length, W.boundaryTransitions);
    else for (const W of t.adjacencyByVertex?.[nt] ?? t.adjacency.get(nt) ?? []) ut(_, et, W.to, fe(W.orientation), W.length, W.kind === "portal" ? 1 : 0);
    a && (a.maxOpenSet = Math.max(a.maxOpenSet, P));
  }
  if (E < 0 || !T) {
    dt(), a && n.recordOutcome !== !1 && a.routesImpossible++;
    return;
  }
  return a && n.recordOutcome !== !1 && a.routesFound++, dt(), kn(E, d, f, T, i);
}
l(Gr, "search");
function Xe(t, e, o, n = {}) {
  return Gr(t, e, o, n);
}
l(Xe, "findShortestRoute");
var To = "grid-router";
function Pr(t, e, o, n, i) {
  t.metrics && (t.metrics.resourceLimitFallbacks++, t.metrics.fallbackReasons[e]++), ne.debug(To, "GRID_ROUTING_RESOURCE_FALLBACK", {
    edgeId: o,
    containerId: n,
    reason: e
  }), e === "search_state_cap" && i === "invocation" && !t.searchBudgetWarningEmitted && (t.searchBudgetWarningEmitted = !0, ne.warn(To, "GRID_ROUTING_INVOCATION_SEARCH_BUDGET_EXHAUSTED", {
    edgeId: o,
    containerId: n,
    expandedStates: t.searchBudget.expandedStates
  }));
}
l(Pr, "recordFallback");
function Ut({ context: t, reason: e, edgeId: o, containerId: n, searchStateScope: i, route: r, isValid: s, includeContainerIdInError: a }) {
  const c = r();
  if (Pr(t, e, o, n, i), s(c)) return c;
  throw t.metrics && t.metrics.fallbackValidationFailures++, F("GRID_ROUTE_NOT_FOUND", `Invalid legacy fallback for "${o}"`, {
    edgeId: o,
    ...a ? { containerId: n } : {},
    reason: e
  });
}
l(Ut, "runValidatedFallback");
function _r(t, e, o, n, i, r, s, a, c, d, u, h, g) {
  const x = a.fallbackContainers.get(t.lcaContainerId);
  if (x) return Ut({
    context: a,
    reason: x,
    edgeId: t.edge.id,
    containerId: t.lcaContainerId,
    route: r,
    isValid: /* @__PURE__ */ l((C) => St(C, n, i, t.lcaContainerId, s) && (t.bundleSize <= 1 || gt(C, h)), "isValid")
  });
  const p = a.topologies.get(t.lcaContainerId);
  if (!p) throw F("GRID_ROUTE_NOT_FOUND", `Missing routing topology "${t.lcaContainerId}"`);
  if (e.length === 0 || o.length === 0)
    throw a.metrics && a.metrics.routesImpossible++, F("GRID_ROUTE_NOT_FOUND", t.bundleSize > 1 ? `No distinct lane route for "${t.edge.id}"` : `No legal endpoint candidates for "${t.edge.id}"`, { edgeId: t.edge.id });
  let m, f;
  const b = e.flatMap((C) => o.map((R) => {
    const y = C.rank * o.length + R.rank, [v, B] = or(C, R);
    return {
      sourceCandidate: C,
      targetCandidate: R,
      pairRank: y,
      lowerCost: [
        v,
        B,
        0,
        y
      ]
    };
  })).sort((C, R) => ee(C.lowerCost, R.lowerCost) || Gt(C.sourceCandidate.side) - Gt(R.sourceCandidate.side) || Gt(C.targetCandidate.side) - Gt(R.targetCandidate.side)), w = /* @__PURE__ */ l((C, R = "all") => {
    const y = t.bundleSize > 1 || C ? (v, B) => (t.bundleSize <= 1 || qe(v, B, h)) && !(C && g.index.conflictsWithArc(v, B, g.pairKey)) : void 0;
    for (const { sourceCandidate: v, targetCandidate: B, pairRank: M, lowerCost: S } of b)
      if (!(R === "preferred" && M !== 0) && !(R === "assigned-side" && (v.onAssignedSide === !1 || B.onAssignedSide === !1))) {
        if (m && ee(m.result.cost, S) <= 0) break;
        try {
          Me({
            metrics: a.metrics,
            caps: u.searchCaps,
            budget: a.searchBudget
          });
          const O = Ke(p, v.connect, B.connect, a.metrics, d, t.bundleSize > 1 && (v.connect.x === B.connect.x || v.connect.y === B.connect.y) ? [{
            x: (v.connect.x + B.connect.x) / 2,
            y: (v.connect.y + B.connect.y) / 2
          }] : []), A = a.baseEstimatedBytes + O.estimatedBytes - p.estimatedBytes;
          if (A > (u.topologyCaps?.maxEstimatedBytes ?? Ft)) throw new At("estimated_memory_cap", "Grid routing estimated_memory_cap exceeded");
          a.metrics && (a.metrics.estimatedBytes = Math.max(a.metrics.estimatedBytes, A));
          const G = O.pointVertexIds.get(pt(v.connect)), P = O.pointVertexIds.get(pt(B.connect));
          if (G === void 0 || P === void 0) throw F("GRID_ROUTE_NOT_FOUND", `Endpoint projection is missing from the routing overlay for "${t.edge.id}"`, {
            edgeId: t.edge.id,
            containerId: t.lcaContainerId,
            source: v.connect,
            target: B.connect
          });
          const k = v.side === "left" || v.side === "right" ? "H" : "V", X = B.side === "left" || B.side === "right" ? "H" : "V", j = Xe(O, G, P, {
            metrics: a.metrics,
            caps: {
              ...u.searchCaps,
              maxEstimatedBytes: u.searchCaps?.maxEstimatedBytes ?? u.topologyCaps?.maxEstimatedBytes ?? Ft
            },
            endpointCandidateRank: M,
            recordOutcome: !1,
            budget: a.searchBudget,
            initialOrientation: k,
            initialLength: q,
            targetOrientation: X,
            targetLength: q,
            topologyValidated: !0,
            workspace: c,
            estimatedBytesBase: A,
            arcAllowed: y
          });
          if (!j) continue;
          const L = z([
            v.port,
            ...j.points,
            B.port
          ]).points;
          if (!St(L, n, i, t.lcaContainerId, s) || t.bundleSize > 1 && !gt(L, h) || C && g.index.conflictsWithRoute(L, g.pairKey)) continue;
          (!m || ee(j.cost, m.result.cost) < 0) && (m = {
            result: j,
            points: L
          }, f = void 0);
        } catch (O) {
          if (!(O instanceof At)) throw O;
          if (m) break;
          f = O;
          break;
        }
      }
  }, "searchPairs"), I = g !== void 0 && g.index.size > 0;
  if (g?.prioritizeEndpointCandidates && (w(I, "preferred"), w(I, "assigned-side")), m || w(I), !m && !f && g !== void 0 && g.index.size > 0 && w(!1), f) return Ut({
    context: a,
    reason: f.reason,
    edgeId: t.edge.id,
    containerId: t.lcaContainerId,
    searchStateScope: f.searchStateScope,
    route: r,
    isValid: /* @__PURE__ */ l((C) => St(C, n, i, t.lcaContainerId, s) && (t.bundleSize <= 1 || gt(C, h)), "isValid")
  });
  if (!m)
    throw a.metrics && a.metrics.routesImpossible++, F("GRID_ROUTE_NOT_FOUND", t.bundleSize > 1 ? `No distinct lane route for "${t.edge.id}"` : `No cell-aware route for "${t.edge.id}"`, { edgeId: t.edge.id });
  if (u.onDualRouteComparison) {
    const C = r(), R = z(m.points), y = z(C);
    u.onDualRouteComparison({
      edgeId: t.edge.id,
      sparse: {
        valid: !0,
        length: oe(R.points),
        bends: R.bends
      },
      legacy: {
        valid: St(C, n, i, t.lcaContainerId, s),
        length: oe(y.points),
        bends: y.bends
      }
    });
  }
  return m.points;
}
l(_r, "sparseSameContainerRoute");
function Tr(t, e, o) {
  const n = Bt(t, e);
  if (!n || n.high - n.low < ft) return;
  const i = V(t), r = (n.low + n.high) / 2, s = o * go, a = [r - ft / 2 - s, r + ft / 2 + s];
  if (a[0] < n.low || a[1] > n.high) return;
  const c = /* @__PURE__ */ l((d) => {
    const u = e === "left" || e === "right" ? {
      x: e === "left" ? i.left : i.right,
      y: d
    } : {
      x: d,
      y: e === "top" ? i.top : i.bottom
    };
    return {
      ownerId: t.id,
      side: e,
      port: u,
      connect: {
        x: u.x + (e === "left" ? -q : e === "right" ? q : 0),
        y: u.y + (e === "top" ? -q : e === "bottom" ? q : 0)
      },
      rank: 0
    };
  }, "candidate");
  return {
    start: c(a[0]),
    target: c(a[1])
  };
}
l(Tr, "selfLoopAttachments");
function kr(t, e, o, n, i, r, s, a, c, d) {
  const u = e.parentId ?? D, h = o.labelRequirements.selfLoops.get(t.edge.id), g = n.fallbackContainers.get(u), x = /* @__PURE__ */ l(() => mr(e, s, a, o, h, n.metrics), "legacyRoute");
  if (g) {
    const f = Ut({
      context: n,
      reason: g,
      edgeId: t.edge.id,
      containerId: u,
      route: x,
      isValid: /* @__PURE__ */ l((b) => St(b.points, e, e, u, o) && gt(b.points, c), "isValid")
    });
    return h && n.metrics && n.metrics.labelAwareSelfLoopsCommitted++, f;
  }
  const p = n.topologies.get(u);
  if (!p || !r) throw F("GRID_ROUTE_NOT_FOUND", `Missing routing topology "${u}"`);
  const m = yo(e, s, a);
  if (h) {
    for (const f of m) {
      const b = a.get(`${e.id}:${f}`) ?? 0, w = V(e), I = mo(e, f, b, f === "left" || f === "right" ? w.cy : w.cx, h);
      n.metrics && (n.metrics.labelAwareSelfLoopCandidates += I.length);
      for (const C of I) if (St(C, e, e, u, o) && gt(C, c))
        return n.metrics && n.metrics.labelAwareSelfLoopsCommitted++, {
          points: C,
          side: f,
          index: b
        };
    }
    n.metrics && n.metrics.labelAwareSelfLoopFallbacks++;
  }
  for (const f of m) {
    const b = a.get(`${e.id}:${f}`) ?? 0, w = Tr(e, f, b);
    if (!w) continue;
    const { start: I, target: C } = w;
    try {
      Me({
        metrics: n.metrics,
        caps: d.searchCaps,
        budget: n.searchBudget
      });
      const R = Ke(p, I.connect, C.connect, n.metrics, r, [{
        x: (I.connect.x + C.connect.x) / 2,
        y: (I.connect.y + C.connect.y) / 2
      }]), y = R.pointVertexIds.get(pt(I.connect)), v = R.pointVertexIds.get(pt(C.connect));
      if (y === void 0 || v === void 0) throw F("GRID_ROUTE_NOT_FOUND", `Self-loop endpoint projection is missing from the routing overlay for "${t.edge.id}"`, {
        edgeId: t.edge.id,
        containerId: u,
        source: I.connect,
        target: C.connect,
        side: f
      });
      const B = f === "left" || f === "right" ? "H" : "V", M = Xe(R, y, v, {
        metrics: n.metrics,
        caps: {
          ...d.searchCaps,
          maxEstimatedBytes: d.searchCaps?.maxEstimatedBytes ?? d.topologyCaps?.maxEstimatedBytes ?? Ft
        },
        recordOutcome: !1,
        budget: n.searchBudget,
        initialOrientation: B,
        initialSide: f,
        initialLength: q,
        targetOrientation: B,
        targetSide: f,
        targetLength: q,
        topologyValidated: !0,
        workspace: i,
        estimatedBytesBase: n.baseEstimatedBytes + R.estimatedBytes - p.estimatedBytes,
        arcAllowed: /* @__PURE__ */ l((O, A) => qe(O, A, c), "arcAllowed")
      });
      if (!M) continue;
      const S = z([
        I.port,
        ...M.points,
        C.port
      ]).points;
      if (St(S, e, e, u, o) && gt(S, c)) return {
        points: S,
        side: f,
        index: b
      };
    } catch (R) {
      if (!(R instanceof At)) throw R;
      const y = Ut({
        context: n,
        reason: R.reason,
        edgeId: t.edge.id,
        containerId: u,
        searchStateScope: R.searchStateScope,
        route: x,
        isValid: /* @__PURE__ */ l((v) => St(v.points, e, e, u, o) && gt(v.points, c), "isValid")
      });
      return h && n.metrics && n.metrics.labelAwareSelfLoopsCommitted++, y;
    }
  }
  throw n.metrics && n.metrics.routesImpossible++, F("GRID_ROUTE_NOT_FOUND", `No distinct self-loop route for "${t.edge.id}"`, {
    edgeId: t.edge.id,
    nodeId: e.id
  });
}
l(kr, "sparseSelfLoopRoute");
function Ln(t, e, o, n, i, r, s, a, c, d, u = [], h = () => [], g = () => [], x = !1, p) {
  const m = s.fallbackContainers.get(e);
  if (m) return Ut({
    context: s,
    reason: m,
    edgeId: t,
    containerId: e,
    route: i,
    isValid: /* @__PURE__ */ l((y) => Vt(y, o.ownerId, n.ownerId, e, r) && gt(y, u), "isValid"),
    includeContainerIdInError: !0
  });
  const f = s.topologies.get(e);
  if (!f || !c) throw F("GRID_ROUTE_NOT_FOUND", `Missing routing topology "${e}"`);
  const b = [{
    start: o,
    end: n,
    select: []
  }];
  let w = !1;
  const I = /* @__PURE__ */ l(() => {
    if (w) return;
    w = !0;
    const y = g(), v = h();
    b.push(...v.map((B) => ({
      start: o,
      end: B.attachment,
      select: [B.select]
    })), ...y.map((B) => ({
      start: B.attachment,
      end: n,
      select: [B.select]
    })), ...y.flatMap((B) => v.map((M) => ({
      start: B.attachment,
      end: M.attachment,
      select: [B.select, M.select]
    }))));
  }, "appendAlternatives"), C = p !== void 0 && p.index.size > 0 ? [!0, !1] : [!1];
  try {
    for (const y of C) for (const [v, B] of b.entries()) {
      const M = B.start, S = B.end;
      if (v > 0 && s.metrics && s.metrics.hierarchyPortalAlternativeAttempts++, dr(M.connect, S.connect)) {
        const j = z([
          M.port,
          M.connect,
          S.connect,
          S.port
        ]).points;
        if (Vt(j, M.ownerId, S.ownerId, e, r) && gt(j, u) && !(y && p.index.conflictsWithRoute(j, p.pairKey))) {
          for (const L of B.select) L();
          return v > 0 && s.metrics && s.metrics.hierarchyPortalAlternativeSelections++, j;
        }
      }
      Me({
        metrics: s.metrics,
        caps: d.searchCaps,
        budget: s.searchBudget
      });
      const O = Ke(f, M.connect, S.connect, s.metrics, c), A = s.baseEstimatedBytes + O.estimatedBytes - f.estimatedBytes;
      if (A > (d.topologyCaps?.maxEstimatedBytes ?? Ft)) throw new At("estimated_memory_cap", "Grid routing estimated_memory_cap exceeded");
      const G = O.pointVertexIds.get(pt(M.connect)), P = O.pointVertexIds.get(pt(S.connect));
      if (G === void 0 || P === void 0) {
        v === 0 && I();
        continue;
      }
      const k = Xe(O, G, P, {
        metrics: s.metrics,
        caps: {
          ...d.searchCaps,
          maxEstimatedBytes: d.searchCaps?.maxEstimatedBytes ?? d.topologyCaps?.maxEstimatedBytes ?? Ft
        },
        recordOutcome: !1,
        budget: s.searchBudget,
        initialOrientation: M.side === "left" || M.side === "right" ? "H" : "V",
        initialSide: M.side,
        initialLength: Math.abs(M.port.x - M.connect.x) + Math.abs(M.port.y - M.connect.y),
        targetOrientation: S.side === "left" || S.side === "right" ? "H" : "V",
        targetSide: S.side,
        targetLength: Math.abs(S.port.x - S.connect.x) + Math.abs(S.port.y - S.connect.y),
        topologyValidated: !0,
        workspace: a,
        estimatedBytesBase: A,
        arcAllowed: u.length > 0 || y ? (j, L) => (u.length === 0 || qe(j, L, u)) && !(y && p.index.conflictsWithArc(j, L, p.pairKey)) : void 0
      });
      if (!k) {
        v === 0 && I();
        continue;
      }
      const X = z([
        M.port,
        ...k.points,
        S.port
      ]).points;
      if (!Vt(X, M.ownerId, S.ownerId, e, r) || !gt(X, u) || y && p.index.conflictsWithRoute(X, p.pairKey)) {
        v === 0 && I();
        continue;
      }
      for (const j of B.select) j();
      return v > 0 && s.metrics && s.metrics.hierarchyPortalAlternativeSelections++, X;
    }
  } catch (y) {
    if (!(y instanceof At)) throw y;
    return Ut({
      context: s,
      reason: y.reason,
      edgeId: t,
      containerId: e,
      searchStateScope: y.searchStateScope,
      route: i,
      isValid: /* @__PURE__ */ l((v) => Vt(v, o.ownerId, n.ownerId, e, r) && gt(v, u), "isValid"),
      includeContainerIdInError: !0
    });
  }
  const R = i();
  if (Vt(R, o.ownerId, n.ownerId, e, r) && (gt(R, u) || x && fo(R, u)))
    return s.metrics && (s.metrics.compatibilitySegments++, s.metrics.compatibilityRecoveries++), R;
  throw F("GRID_ROUTE_NOT_FOUND", `No hierarchy route for "${t}" in "${e}" from ${pt(o.connect)} to ${pt(n.connect)}`, {
    edgeId: t,
    containerId: e
  });
}
l(Ln, "sparseContainerSegment");
function Lr(t, e, o, n, i, r, s) {
  const a = t[0].pairKey, c = e.get(a), d = [...new Set(t.flatMap((x) => [...x.source.chain, ...x.target.chain].map(({ demandKey: p }) => p)))], u = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
  for (const x of d) {
    const p = o.get(x);
    p && u.set(x, p);
    const m = n.get(x);
    m !== void 0 && h.set(x, m);
  }
  const g = s.get(t[0].lcaContainerId);
  return {
    pairKey: a,
    occupancy: g ? {
      index: g,
      size: g.size
    } : void 0,
    pairRoutes: c ? [...c] : void 0,
    demandKeys: d,
    pairedPortals: u,
    demandCoords: h,
    edges: t.map(({ edge: x }) => ({
      edge: x,
      points: x.points,
      curve: x.curve,
      cornerRadius: x.cornerRadius
    })),
    instrumentedRoutesLength: i?.length,
    metrics: r ? vr(r) : void 0
  };
}
l(Lr, "createBundleCheckpoint");
function Vr(t, e, o, n, i, r) {
  t.occupancy?.index.truncate(t.occupancy.size), t.pairRoutes ? e.set(t.pairKey, [...t.pairRoutes]) : e.delete(t.pairKey);
  for (const s of t.demandKeys) {
    const a = t.pairedPortals.get(s);
    a ? o.set(s, a) : o.delete(s);
    const c = t.demandCoords.get(s);
    c !== void 0 ? n.set(s, c) : n.delete(s);
  }
  for (const s of t.edges)
    s.edge.points = s.points, s.edge.curve = s.curve, s.edge.cornerRadius = s.cornerRadius;
  i && t.instrumentedRoutesLength !== void 0 && (i.length = t.instrumentedRoutesLength), r && t.metrics && Cr(r, t.metrics);
}
l(Vr, "restoreBundleCheckpoint");
var ms = (cn = class {
  constructor(t, e, o, n) {
    this.layout = t, this.result = e, this.metrics = o, this.options = n, this.searchWorkspace = new Or(), this.pairedPortals = /* @__PURE__ */ new Map(), this.ownerSideCounts = /* @__PURE__ */ new Map(), this.selfLoopCounts = /* @__PURE__ */ new Map(), this.pairRoutes = /* @__PURE__ */ new Map(), this.routed = !1;
  }
  route() {
    if (this.routed) throw new Error("Grid edge routing session can only be run once");
    this.routed = !0, this.prepare();
    const t = /* @__PURE__ */ new Map();
    for (const e of this.prepared.orderedPlans) {
      const o = t.get(e.pairKey) ?? [];
      o.push(e), t.set(e.pairKey, o);
    }
    for (const e of t.values()) this.routeBundle(e);
  }
  prepare() {
    yr(this.result), this.prepared = er(this.layout, this.result), this.modes = Mr(this.prepared, this.result, this.metrics, this.options), this.routingContext = wr(this.modes.routedContainerIds, this.result, this.metrics, this.options), this.endpointOverlayScratch = new Map([...this.routingContext.topologies].map(([e, o]) => [e, new Fi(o)])), this.instrumentedRoutes = this.metrics ? [] : void 0;
    const t = /* @__PURE__ */ new Set();
    for (const e of this.prepared.orderedPlans)
      if (e.edge.start !== e.edge.end)
        for (const o of [...e.source.chain, ...e.target.chain]) {
          if (t.has(o.demandKey)) continue;
          t.add(o.demandKey);
          const n = re(o.ownerId, o.side);
          this.ownerSideCounts.set(n, (this.ownerSideCounts.get(n) ?? 0) + 1);
        }
  }
  pairedPortal(t) {
    const e = this.pairedPortals.get(t.demandKey);
    if (e) return e;
    const o = this.result.forest.nodeById.get(t.ownerId);
    if (!o?.isGroup) throw F("GRID_ROUTE_NOT_FOUND", `Missing portal owner "${t.ownerId}"`);
    const n = Et(o), i = this.prepared.demandCoords.get(t.demandKey) ?? (t.side === "left" || t.side === "right" ? (n.top + n.bottom) / 2 : (n.left + n.right) / 2), r = ie(t.ownerId, n, o.groupTitleRect).find(({ side: a }) => a === t.side);
    if (!r) throw F("GRID_ROUTE_NOT_FOUND", `No legal ${t.side} portal for "${t.ownerId}"`);
    const s = Mn(t.ownerId, n, o.groupTitleRect ? { ...o.groupTitleRect } : void 0, t.side, Ot(i, r.low, r.high));
    return this.pairedPortals.set(t.demandKey, s), this.metrics && (this.metrics.hierarchyPortalPairs++, this.metrics.hierarchyPortalTransitionLength += s.transition.length), s;
  }
  alternativePairedPortals(t, e = !0) {
    const o = this.pairedPortal(t), n = this.result.forest.nodeById.get(t.ownerId);
    if (!n?.isGroup) return [];
    const i = Et(n), r = ie(t.ownerId, i, n.groupTitleRect).find(({ side: c }) => c === t.side);
    if (!r) return [];
    const s = this.result.containers.get(n.id), a = t.side === "left" || t.side === "right" ? s?.horizontalCorridors : s?.verticalCorridors;
    return cr(o.tangentialCoordinate, r.low, r.high, a ?? []).map((c) => {
      const d = Mn(t.ownerId, i, n.groupTitleRect ? { ...n.groupTitleRect } : void 0, t.side, c);
      return {
        attachment: Yt(d, e),
        select: /* @__PURE__ */ l(() => {
          this.pairedPortals.set(t.demandKey, d), this.prepared.demandCoords.set(t.demandKey, c);
        }, "select")
      };
    });
  }
  itemSegmentAttachment(t, e) {
    return {
      ownerId: t.ownerId,
      ...be(t.ownerId, t.side, t.demandKey, e, this.result, this.prepared.demandCoords)
    };
  }
  alternativeItemAttachments(t, e, o) {
    const n = this.itemSegmentAttachment(e, o), i = this.result.forest.nodeById.get(e.ownerId);
    return i ? [
      "right",
      "bottom",
      "left",
      "top"
    ].filter((r) => r !== n.side && !(r === "top" && Ue(i))).map((r) => {
      const s = Bt(i, r);
      if (!s) return;
      const a = V(i), c = r === "left" || r === "right" ? a.cy : a.cx, d = Math.max(s.low, Math.min(s.high, c + t.laneOffset));
      return {
        ownerId: e.ownerId,
        ...be(e.ownerId, r, e.demandKey, o, this.result, this.prepared.demandCoords, d)
      };
    }).filter((r) => r !== void 0).slice(0, 3).map((r) => ({
      attachment: r,
      select: /* @__PURE__ */ l(() => {
      }, "select")
    })) : [];
  }
  routePlan(t, e = !0) {
    const o = this.result, n = this.routingContext, i = this.searchWorkspace, r = this.endpointOverlayScratch, s = this.prepared.demandCoords, a = this.ownerSideCounts, c = this.selfLoopCounts, d = this.pairRoutes, u = this.instrumentedRoutes, h = this.metrics, g = this.options, x = this.prepared.eligibleIds, p = this.prepared.endpointCandidatesByEdge, m = this.modes.compatibilityFastRoutes, f = this.modes.sparseHierarchyIds, b = this.modes.sparseLcaIds, w = t.edge, I = w.start ? o.forest.nodeById.get(w.start) : void 0, C = w.end ? o.forest.nodeById.get(w.end) : void 0;
    if (!I || !C) throw F("GRID_MISSING_ENDPOINT", `Missing endpoint for edge "${w.id}"`, { edgeId: w.id });
    if (I.id === C.id) {
      const ot = d.get(t.pairKey) ?? [], { points: dt, side: st, index: lt } = kr(t, I, o, n, i, r.get(I.parentId ?? D), a, c, ot, g), it = `${I.id}:${st}`;
      c.set(it, lt + 1), w.points = dt, w.curve = o.config.curve, w.cornerRadius = o.config.edgeCornerRadius, ot.push(dt), d.set(t.pairKey, ot), h && u && (Pn(h, w.id, dt, u, 0, t.laneOffset), u.push(dt));
      return;
    }
    const R = t.source.chain[t.source.chain.length - 1], y = t.target.chain[t.target.chain.length - 1], v = b.has(w.id), B = v ? void 0 : we(t, o, s), M = B ? B.start : t.source.finalKind === "boundary" ? An(R.ownerId, R.side, R.demandKey, o, s) : t.source.chain.length > 1 ? Yt(this.pairedPortal(R), !1) : this.itemSegmentAttachment(R, t.lcaContainerId), S = B ? B.end : t.target.finalKind === "boundary" ? An(y.ownerId, y.side, y.demandKey, o, s) : t.target.chain.length > 1 ? Yt(this.pairedPortal(y), !1) : this.itemSegmentAttachment(y, t.lcaContainerId);
    let O;
    const A = /* @__PURE__ */ l(() => O ?? (O = Kt(t.lcaContainerId, o, M, S, t.laneIndex)), "legacyRoute"), G = m.get(w.id), P = G ? (h && h.compatibilityFastPaths++, G) : x.has(w.id) ? _r(t, p.get(w.id).sources, p.get(w.id).targets, I, C, A, o, n, i, r.get(t.lcaContainerId), g, d.get(t.pairKey) ?? [], {
      index: this.occupancyFor(t.lcaContainerId),
      pairKey: t.pairKey,
      prioritizeEndpointCandidates: this.prepared.coordinatedEndpointIds.has(w.id)
    }) : v ? Ln(w.id, t.lcaContainerId, M, S, A, o, n, i, r.get(t.lcaContainerId), g, d.get(t.pairKey) ?? [], () => t.target.finalKind === "item" && t.target.chain.length > 1 ? this.alternativePairedPortals(y, !1) : [], () => t.source.finalKind === "item" && t.source.chain.length > 1 ? this.alternativePairedPortals(R, !1) : [], t.bundleSize > 1, this.modes.overlapAvoidanceEnabled ? {
      index: this.occupancyFor(t.lcaContainerId),
      pairKey: t.pairKey
    } : void 0) : Nn(w.id, t.lcaContainerId, M, S, A, o, h), k = /* @__PURE__ */ l((ot, dt) => {
      if (!f.has(w.id)) {
        for (const { containerId: st, start: lt, end: it } of xo(ot, o, s)) dt.push(Nn(w.id, st, lt, it, () => Kt(st, o, lt, it, t.laneIndex), o, h));
        return;
      }
      for (let st = 0; st < ot.chain.length - 1; st++) {
        const lt = ot.chain[st], it = ot.chain[st + 1], E = st === 0 ? this.itemSegmentAttachment(lt, it.ownerId) : Yt(this.pairedPortal(lt), !1), T = Yt(this.pairedPortal(it), !0);
        dt.push(Ln(w.id, it.ownerId, E, T, () => Kt(it.ownerId, o, E, T, t.laneIndex), o, n, i, r.get(it.ownerId), g, d.get(t.pairKey) ?? [], () => this.alternativePairedPortals(it), () => st === 0 ? this.alternativeItemAttachments(t, lt, it.ownerId) : [], t.bundleSize > 1));
      }
    }, "routeHierarchyChain"), X = [], j = [];
    k(t.source, X), k(t.target, j);
    const L = fr([
      ...X,
      P,
      ...j.reverse().map((ot) => hr(ot))
    ]), Y = d.get(t.pairKey) ?? [], U = gt(L, Y), Mt = !U && t.bundleSize > 1 && t.source.chain.length + t.target.chain.length > 2 && fo(L, Y);
    if (t.bundleSize > 1 && !U && (!Mt || !e))
      throw h && h.routesImpossible++, F("GRID_ROUTE_NOT_FOUND", `No distinct lane route for "${w.id}"`, {
        edgeId: w.id,
        reason: Mt ? "pair-separation" : "no-distinct-route"
      });
    if (Mt && h && h.bundleSeparationRelaxations++, w.points = L, w.curve = o.config.curve, w.cornerRadius = o.config.edgeCornerRadius, Y.push(L), d.set(t.pairKey, Y), G || this.occupancyFor(t.lcaContainerId).add(P, t.pairKey), h && u) {
      const ot = t.source.chain.length + t.target.chain.length - 2;
      Pn(h, w.id, L, u, ot, t.laneOffset), u.push(L);
    }
  }
  occupancyFor(t) {
    let e = this.modes.routeOccupancy.get(t);
    return e || (e = new On(), this.modes.routeOccupancy.set(t, e)), e;
  }
  createBundleCheckpoint(t) {
    return this.occupancyFor(t[0].lcaContainerId), Lr(t, this.pairRoutes, this.pairedPortals, this.prepared.demandCoords, this.instrumentedRoutes, this.metrics, this.modes.routeOccupancy);
  }
  restoreBundleCheckpoint(t) {
    Vr(t, this.pairRoutes, this.pairedPortals, this.prepared.demandCoords, this.instrumentedRoutes, this.metrics);
  }
  routeBundle(t) {
    if (!(t.length > 1 && t.length <= 8 && t.every(({ edge: n }) => n.start !== n.end))) {
      for (const n of t) this.routePlan(n);
      return;
    }
    const e = this.createBundleCheckpoint(t);
    let o;
    try {
      for (const n of t) this.routePlan(n, !1);
      return;
    } catch (n) {
      o = n, this.restoreBundleCheckpoint(e);
    }
    if (!nr(o)) throw o;
    for (const n of t) this.routePlan(n);
  }
}, l(cn, "GridEdgeRoutingSession"), cn);
function zr(t, e, o, n = {}) {
  new ms(t, e, o, n).route();
}
l(zr, "routeGridEdges");
var ys = 24, Se = 20;
function Fr(t, e) {
  return !t.label || !t.labelBBox || !(t.labelBBox.height > 0) ? 0 : t.labelBBox.height + e;
}
l(Fr, "titleBandFor");
function Hr(t) {
  if (!Z(t.width) || !Z(t.height)) throw F("GRID_MISSING_MEASUREMENT", `Node "${t.id}" must have width and height greater than 0 (width: ${t.width}, height: ${t.height})`, {
    nodeId: t.id,
    width: t.width,
    height: t.height
  });
}
l(Hr, "ensureMeasuredNode");
function Vn(t) {
  return Hr(t), {
    width: t.width,
    height: t.height
  };
}
l(Vn, "measureChild");
function zn(t, e, o, n, i) {
  const { forest: r, config: s, sourceOrder: a } = e, c = t === D ? void 0 : r.groupById.get(t), d = c ? Math.max(c.padding ?? 0, s.containerPadding) : 0, u = c ? Fr(c, s.titleGap) : 0, h = c ? ys : 0, g = c ? d + u + h : 0, { cells: x } = Vi((r.childrenByParent.get(t) ?? []).filter((E) => !mt(E)), a, s), p = [...x.values()].sort((E, T) => E.row - T.row || E.column - T.column), m = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Set(), w = /* @__PURE__ */ new Set();
  for (const E of p) {
    let T = 0, at = 0;
    for (const ut of E.items) {
      const N = Vn(ut.item);
      T = Math.max(T, N.width), at += N.height;
    }
    E.items.length > 1 && (at += s.cellGap * (E.items.length - 1)), E.width = T, E.height = at, b.add(E.row), w.add(E.column), m.set(E.column, Math.max(m.get(E.column) ?? 0, T)), f.set(E.row, Math.max(f.get(E.row) ?? 0, at));
  }
  const I = [...b].sort((E, T) => E - T), C = [...w].sort((E, T) => E - T), R = Ai(e.labelRequirements.byContainer.get(t) ?? [], x, f, m, I, C, s.rowGap, s.columnGap, i), y = /* @__PURE__ */ l((E) => Math.max(s.rowGap, R.rowGapAfter.get(E) ?? 0), "rowGapAfter"), v = /* @__PURE__ */ l((E) => Math.max(s.columnGap, R.columnGapAfter.get(E) ?? 0), "columnGapAfter");
  if (i) {
    for (const E of R.rowGapAfter.values()) E > s.rowGap && (i.labelSpacingBoundariesExpanded++, i.labelSpacingPixelsAdded += E - s.rowGap);
    for (const E of R.columnGapAfter.values()) E > s.columnGap && (i.labelSpacingBoundariesExpanded++, i.labelSpacingPixelsAdded += E - s.columnGap);
  }
  const B = C.reduce((E, T, at) => E + (m.get(T) ?? 0) + (at < C.length - 1 ? v(T) : 0), 0), M = c ? Math.max(B + (d + h) * 2, (c.labelBBox?.width ?? 0) + d * 2) : B, S = c ? (M - B) / 2 : 0, O = /* @__PURE__ */ new Map();
  let A = S;
  for (const [E, T] of C.entries())
    O.set(T, A), A += (m.get(T) ?? 0) + (E < C.length - 1 ? v(T) : 0);
  const G = /* @__PURE__ */ new Map();
  let P = g;
  for (const [E, T] of I.entries())
    G.set(T, P), P += (f.get(T) ?? 0) + (E < I.length - 1 ? y(T) : 0);
  const k = I.length ? P - g : 0, X = c ? S - Se : -Math.max(s.columnGap / 2, xt.containerPadding), j = c ? S + B + Se : S + B + Math.max(s.columnGap / 2, xt.containerPadding), L = c ? g - Se : -Math.max(s.rowGap / 2, xt.containerPadding), Y = c ? g + k + Se : g + k + Math.max(s.rowGap / 2, xt.containerPadding), U = /* @__PURE__ */ new Set([X, j]), Mt = /* @__PURE__ */ new Set([L, Y]), ot = /* @__PURE__ */ new Map(), dt = /* @__PURE__ */ new Map(), st = /* @__PURE__ */ new Map(), lt = /* @__PURE__ */ new Map();
  C.length > 0 && (ot.set(C[0], X), dt.set(C.at(-1), j));
  for (let E = 0; E < C.length - 1; E++) {
    const T = C[E], at = C[E + 1], ut = (O.get(T) + (m.get(T) ?? 0) + O.get(at)) / 2;
    U.add(ut), dt.set(T, ut), ot.set(at, ut);
  }
  I.length > 0 && (st.set(I[0], L), lt.set(I.at(-1), Y));
  for (let E = 0; E < I.length - 1; E++) {
    const T = I[E], at = I[E + 1], ut = (G.get(T) + (f.get(T) ?? 0) + G.get(at)) / 2;
    Mt.add(ut), lt.set(T, ut), st.set(at, ut);
  }
  for (const E of p) {
    const T = O.get(E.column) ?? S, at = G.get(E.row) ?? g, ut = m.get(E.column) ?? E.width, N = f.get(E.row) ?? E.height, _ = E.verticalAlign === "top" ? 0 : E.verticalAlign === "bottom" ? 1 : 0.5;
    let nt = at + (N - E.height) * _;
    for (const [et, Q] of E.items.entries()) {
      const { width: W, height: kt } = Vn(Q.item), ve = Q.horizontalAlign === "left" ? 0 : Q.horizontalAlign === "right" ? 1 : 0.5, Lt = T + (ut - W) * ve;
      Q.item.x = Lt + W / 2, Q.item.y = nt + kt / 2;
      const qt = et > 0 ? nt - s.cellGap / 2 : st.get(E.row) ?? L, Xt = et < E.items.length - 1 ? nt + kt + s.cellGap / 2 : lt.get(E.row) ?? Y;
      et > 0 && Mt.add(qt), et < E.items.length - 1 && Mt.add(Xt), n.set(Q.item.id, {
        containerId: t,
        row: E.row,
        column: E.column,
        cellLeft: T,
        cellTop: at,
        cellWidth: ut,
        cellHeight: N,
        leftCorridorX: ot.get(E.column) ?? X,
        rightCorridorX: dt.get(E.column) ?? j,
        topCorridorY: qt,
        bottomCorridorY: Xt
      }), nt += kt + s.cellGap;
    }
  }
  const it = c ? k + u + (d + h) * 2 : k;
  o.set(t, {
    id: t,
    left: 0,
    top: 0,
    width: M,
    height: it,
    contentLeft: S,
    contentTop: g,
    contentRight: c ? S + B : B,
    contentBottom: c ? g + k : k,
    verticalCorridors: [...U].sort((E, T) => E - T),
    horizontalCorridors: [...Mt].sort((E, T) => E - T)
  }), c && (c.width = M, c.height = it, c.x = M / 2, c.y = it / 2, u > 0 ? c.groupTitleRect = {
    left: 0,
    right: M,
    top: 0,
    bottom: d + u
  } : delete c.groupTitleRect);
}
l(zn, "layoutContainer");
function jr(t, e, o) {
  return {
    left: t.left + e,
    right: t.right + e,
    top: t.top + o,
    bottom: t.bottom + o
  };
}
l(jr, "translateRect");
function $r(t) {
  const { forest: e, containers: o, itemMeta: n } = t, i = [{
    containerId: D,
    offsetX: 0,
    offsetY: 0,
    children: e.childrenByParent.get(D) ?? [],
    nextChildIndex: 0,
    entered: !1
  }];
  for (; i.length > 0; ) {
    const r = i[i.length - 1];
    if (!r.entered) {
      r.entered = !0;
      const c = o.get(r.containerId);
      c && (c.left += r.offsetX, c.top += r.offsetY, c.contentLeft += r.offsetX, c.contentRight += r.offsetX, c.contentTop += r.offsetY, c.contentBottom += r.offsetY, c.verticalCorridors = c.verticalCorridors.map((d) => d + r.offsetX), c.horizontalCorridors = c.horizontalCorridors.map((d) => d + r.offsetY));
    }
    const s = r.children[r.nextChildIndex];
    if (!s) {
      i.pop();
      continue;
    }
    if (r.nextChildIndex += 1, mt(s)) continue;
    const a = n.get(s.id);
    a && (a.cellLeft += r.offsetX, a.cellTop += r.offsetY, a.leftCorridorX += r.offsetX, a.rightCorridorX += r.offsetX, a.topCorridorY += r.offsetY, a.bottomCorridorY += r.offsetY), s.x = (s.x ?? 0) + r.offsetX, s.y = (s.y ?? 0) + r.offsetY, s.isGroup && (s.groupTitleRect && (s.groupTitleRect = jr(s.groupTitleRect, s.x - (s.width ?? 0) / 2, s.y - (s.height ?? 0) / 2)), i.push({
      containerId: s.id,
      offsetX: s.x - (s.width ?? 0) / 2,
      offsetY: s.y - (s.height ?? 0) / 2,
      children: e.childrenByParent.get(s.id) ?? [],
      nextChildIndex: 0,
      entered: !1
    }));
  }
}
l($r, "materializeAbsoluteGeometry");
function Dr(t, e) {
  const o = new Map(t.nodes.map((i) => [i.id, i]));
  for (const i of e.nodes) {
    const r = o.get(i.id);
    r && (i.x = r.x, i.y = r.y, i.width = r.width, i.height = r.height, r.groupTitleRect ? i.groupTitleRect = { ...r.groupTitleRect } : delete i.groupTitleRect);
  }
  const n = new Map(t.edges.map((i) => [i.id, i]));
  for (const i of e.edges) {
    const r = n.get(i.id);
    r && (i.points = r.points?.map((s) => ({ ...s })), i.curve = r.curve, i.cornerRadius = r.cornerRadius, i.portClipping = "outline-orthogonal", i.skipCornerFix = r.curve === "linear");
  }
}
l(Dr, "commitGridGeometry");
function Kr(t) {
  return {
    ...t,
    nodes: t.nodes.map((e) => ({
      ...e,
      labelBBox: e.labelBBox ? { ...e.labelBBox } : e.labelBBox,
      groupTitleRect: e.groupTitleRect ? { ...e.groupTitleRect } : e.groupTitleRect
    })),
    edges: t.edges.map((e) => ({
      ...e,
      points: e.points?.map((o) => ({ ...o }))
    }))
  };
}
l(Kr, "cloneGridLayoutData");
function Ur(t, e) {
  const o = new Map(e.map((r) => [r.id, r])), n = /* @__PURE__ */ l((r) => {
    const s = o.get(r.id);
    if (!s) throw new Error(`Missing committed grid node "${r.id}"`);
    return s;
  }, "originalNode"), i = /* @__PURE__ */ l((r) => {
    const s = n(r);
    if (!s.isGroup) throw new Error(`Committed grid node "${r.id}" is no longer a group`);
    return s;
  }, "originalGroup");
  return {
    nodeById: o,
    groupById: new Map([...t.groupById].map(([r, s]) => [r, i(s)])),
    childrenByParent: new Map([...t.childrenByParent].map(([r, s]) => [r, s.map(n)])),
    rootChildren: t.rootChildren.map(n),
    postOrderGroups: t.postOrderGroups.map(i),
    helperNodeIds: new Set(t.helperNodeIds)
  };
}
l(Ur, "rebindGridForest");
function Wr(t, e) {
  const o = Si(t.nodes), n = Ni(t), i = Ei(t.nodes.filter((s) => !mt(s)));
  Gi(t.nodes.filter((s) => !mt(s)), n);
  const r = {
    forest: o,
    config: n,
    containers: /* @__PURE__ */ new Map(),
    itemMeta: /* @__PURE__ */ new Map(),
    sourceOrder: i,
    labelRequirements: Bi(t, o, e.metrics)
  };
  for (const s of o.postOrderGroups) zn(s.id, r, r.containers, r.itemMeta, e.metrics);
  return zn(D, r, r.containers, r.itemMeta, e.metrics), $r(r), zr(t, r, e.metrics, e.routing), Ci(t, void 0, e.metrics), r;
}
l(Wr, "runGridLayoutCoreInPlace");
function qr(t, e = {}) {
  const o = t, n = Kr(o), i = Wr(n, e);
  return Dr(n, o), {
    ...i,
    forest: Ur(i.forest, o.nodes)
  };
}
l(qr, "runGridLayoutCore");
function Xr(t, { measure: e }) {
  const o = Yr(t.config.grid?.lineHops);
  if (o === !1) return;
  const n = t.edges.filter((i) => Array.isArray(i.points) && i.points.length >= 2).map((i) => ({
    id: i.id,
    points: i.points,
    curve: i.curve,
    cornerRadius: i.cornerRadius,
    arrowTypeStart: i.arrowTypeStart,
    arrowTypeEnd: i.arrowTypeEnd
  }));
  Qr(e.groups.edgePaths, n, {
    enabled: !0,
    jumpRadius: 6,
    jumpStyle: o
  });
}
l(Xr, "applyGridLineJumps");
var Is = Zr({
  prepareLayout: vi,
  runLayoutCore: /* @__PURE__ */ l((t) => qr(t), "runLayoutCore"),
  afterPaint: Xr
});
export {
  vi as prepareGridLayout,
  Is as render,
  qr as runGridLayoutCore
};
