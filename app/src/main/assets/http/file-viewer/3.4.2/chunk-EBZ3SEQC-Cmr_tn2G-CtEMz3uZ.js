import { n as l, R as o, aI as Q, bs as U, bt as Z, bu as ee, aF as te, aG as C, aE as ne, aJ as re, bv as x, bw as I, aK as D, u as ae, E as se, bx as oe, by as ie, bz as de, bA as ce, h as le } from "./engine-Cqwba5Lg.js";
import { g as S } from "./graphlib-tr3-rGjP-Drc8Vffe.js";
function k(e, { edgePathsClass: n = "edges edgePaths" } = {}) {
  const t = e.insert("g").attr("class", "root");
  return {
    clusters: t.insert("g").attr("class", "clusters"),
    edgePaths: t.insert("g").attr("class", n),
    edgeLabels: t.insert("g").attr("class", "edgeLabels"),
    nodes: t.insert("g").attr("class", "nodes"),
    rootGroups: t
  };
}
l(k, "createLayoutElementGroups");
async function P(e, n, t) {
  if (n.label) {
    const { shapeSvg: a, bbox: r } = await ce(e, t === void 0 ? n : {
      ...n,
      width: t
    });
    n.labelBBox = {
      width: r.width,
      height: r.height
    }, a.remove();
  } else n.labelBBox = {
    width: 0,
    height: 0
  };
}
l(P, "measureGroupLabel");
async function T(e, n, t) {
  const a = await te(e, n, t), r = a.node()?.getBBox() ?? {
    width: 0,
    height: 0
  };
  return n.width = r.width, n.height = r.height, a;
}
l(T, "insertMeasuredNode");
function R(e, n, t) {
  let a = e;
  const r = /* @__PURE__ */ new Set();
  for (; a; ) {
    if (a.dir) return a.dir;
    if (!a.parentId || r.has(a.parentId)) break;
    r.add(a.parentId), a = n.get(a.parentId);
  }
  return t;
}
l(R, "resolveNodeDir");
async function G(e, n, t = {}) {
  const a = new S({
    multigraph: !0,
    compound: !0
  }), r = [...n.edges], s = ae(), i = k(e), { edgeLabels: d, nodes: u } = i, f = /* @__PURE__ */ new Map(), b = new Map(n.nodes.map((g) => [g.id, g])), y = n.direction, h = e.node() != null;
  await Promise.all(n.nodes.map(async (g) => {
    if (g.isGroup) {
      if (h) {
        const p = t.unwrapGroupLabels && g.labelType !== "markdown";
        await P(u, g, p ? Number.POSITIVE_INFINITY : void 0);
      }
      a.setNode(g.id, { ...g });
    } else {
      if (h) {
        const p = await T(u, g, {
          config: s,
          dir: R(g, b, y)
        });
        f.set(g.id, p);
      }
      a.setNode(g.id, { ...g });
    }
  }));
  for (const g of r)
    h && x(g) && await D(d, g), a.setEdge(g.start, g.end, { ...g }, g.id), n.edges.some((p) => p.id === g.id) || n.edges.push(g);
  if (globalThis.mermaidCaptureSizes) {
    const { captureNodeSizes: g } = await import("./sizeCapture-2Q2CQKSF-BQWrZpQH-ky31wpqx.js");
    g(e, n);
  }
  return {
    graph: a,
    groups: i,
    nodeElements: f
  };
}
l(G, "createGraphWithElements");
var c = /* @__PURE__ */ new Map(), w = /* @__PURE__ */ new Map(), X = /* @__PURE__ */ new Map(), ge = /* @__PURE__ */ l(() => {
  w.clear(), X.clear(), c.clear();
}, "clear"), m = /* @__PURE__ */ l((e, n) => {
  const t = w.get(n) || [];
  return o.trace("In isDescendant", n, " ", e, " = ", t.includes(e)), t.includes(e);
}, "isDescendant"), ue = /* @__PURE__ */ l((e, n) => {
  const t = w.get(n) || [];
  return o.info("Descendants of ", n, " is ", t), o.info("Edge is ", e), e.v === n || e.w === n ? !1 : t ? t.includes(e.v) || m(e.v, n) || m(e.w, n) || t.includes(e.w) : (o.debug("Tilt, ", n, ",not in descendants"), !1);
}, "edgeInCluster"), M = /* @__PURE__ */ l((e, n, t, a) => {
  o.debug("Copying children of ", e, "root", a, "data", n.node(e), a);
  const r = n.children(e) || [];
  e !== a && r.push(e), o.debug("Copying (nodes) clusterId", e, "nodes", r), r.forEach((s) => {
    if (n.children(s).length > 0) M(s, n, t, a);
    else {
      const i = n.node(s);
      o.info("cp ", s, " to ", a, " with parent ", e), t.setNode(s, i), a !== n.parent(s) && (o.debug("Setting parent", s, n.parent(s)), t.setParent(s, n.parent(s))), e !== a && s !== e ? (o.debug("Setting parent", s, e), t.setParent(s, e)) : (o.info("In copy ", e, "root", a, "data", n.node(e), a), o.debug("Not Setting parent for node=", s, "cluster!==rootId", e !== a, "node!==clusterId", s !== e));
      const d = n.edges(s);
      o.debug("Copying Edges", d), d.forEach((u) => {
        o.info("Edge", u);
        const f = n.edge(u.v, u.w, u.name);
        o.info("Edge data", f, a);
        try {
          ue(u, a) ? (o.info("Copying as ", u.v, u.w, f, u.name), t.setEdge(u.v, u.w, f, u.name), o.info("newGraph edges ", t.edges(), t.edge(t.edges()[0]))) : o.info("Skipping copy of edge ", u.v, "-->", u.w, " rootId: ", a, " clusterId:", e);
        } catch (b) {
          o.error(b);
        }
      });
    }
    o.debug("Removing node", s), n.removeNode(s);
  });
}, "copy"), B = /* @__PURE__ */ l((e, n) => {
  const t = n.children(e);
  let a = [...t];
  for (const r of t)
    X.set(r, e), a = [...a, ...B(r, n)];
  return a;
}, "extractDescendants"), fe = /* @__PURE__ */ l((e, n, t) => {
  const a = e.edges().filter((d) => d.v === n || d.w === n), r = e.edges().filter((d) => d.v === t || d.w === t), s = a.map((d) => ({
    v: d.v === n ? t : d.v,
    w: d.w === n ? n : d.w
  })), i = r.map((d) => ({
    v: d.v,
    w: d.w
  }));
  return s.filter((d) => i.some((u) => d.v === u.v && d.w === u.w));
}, "findCommonEdges"), v = /* @__PURE__ */ l((e, n, t) => {
  const a = n.children(e);
  if (o.trace("Searching children of id ", e, a), a.length < 1) return e;
  let r;
  for (const s of a) {
    const i = v(s, n, t), d = fe(n, t, i);
    if (i)
      if (d.length > 0) r = i;
      else return i;
  }
  return r;
}, "findNonClusterChild"), N = /* @__PURE__ */ l((e) => !c.has(e) || !c.get(e).externalConnections ? e : c.has(e) ? c.get(e).id : e, "getAnchorId"), ye = /* @__PURE__ */ l((e, n) => {
  if (!e || n > 10) {
    o.debug("Opting out, no graph ");
    return;
  } else o.debug("Opting in, graph ");
  e.nodes().forEach(function(t) {
    e.children(t).length > 0 && (o.debug("Cluster identified", t, " Replacement id in edges: ", v(t, e, t)), w.set(t, B(t, e)), c.set(t, {
      id: v(t, e, t),
      clusterData: e.node(t)
    }));
  }), e.nodes().forEach(function(t) {
    const a = e.children(t), r = e.edges();
    a.length > 0 ? (o.debug("Cluster identified", t, w), r.forEach((s) => {
      m(s.v, t) ^ m(s.w, t) && (o.debug("Edge: ", s, " leaves cluster ", t), o.debug("Descendants of XXX ", t, ": ", w.get(t)), c.get(t).externalConnections = !0);
    })) : o.debug("Not a cluster ", t, w);
  });
  for (let t of c.keys()) {
    const a = c.get(t).id, r = e.parent(a);
    r !== t && c.has(r) && !c.get(r).externalConnections && (c.get(t).id = r);
    const s = e.edges().some((i) => i.v === t);
    if (a && c.get(t)?.externalConnections && s && A(e, a, t)) {
      const i = he(e, t, e.parent(a));
      i && (c.get(t).id = i);
    }
  }
  e.edges().forEach(function(t) {
    const a = e.edge(t);
    o.debug("Edge " + t.v + " -> " + t.w + ": " + JSON.stringify(t)), o.debug("Edge " + t.v + " -> " + t.w + ": " + JSON.stringify(e.edge(t)));
    let r = t.v, s = t.w;
    if (o.debug("Fix XXX", c, "ids:", t.v, t.w, "Translating: ", c.get(t.v), " --- ", c.get(t.w)), c.get(t.v) || c.get(t.w)) {
      if (o.debug("Fixing and trying - removing XXX", t.v, t.w, t.name), r = N(t.v), s = N(t.w), e.removeEdge(t.v, t.w, t.name), r !== t.v) {
        const i = e.parent(r);
        c.get(i).externalConnections = !0, a.fromCluster = t.v;
      }
      if (s !== t.w) {
        const i = e.parent(s);
        c.get(i).externalConnections = !0, a.toCluster = t.w;
      }
      o.debug("Fix Replacing with XXX", r, s, t.name), e.setEdge(r, s, a, t.name);
    }
  }), $(e, 0), o.trace(c);
}, "adjustClustersAndEdges"), $ = /* @__PURE__ */ l((e, n) => {
  if (n > 10) {
    o.error("Bailing out");
    return;
  }
  let t = e.nodes(), a = !1;
  for (const r of t) {
    const s = e.children(r);
    a = a || s.length > 0;
  }
  if (!a) {
    o.debug("Done, no node has children", e.nodes());
    return;
  }
  o.debug("Nodes = ", t, n);
  for (const r of t)
    if (o.debug("Extracting node", r, c, c.has(r) && !c.get(r).externalConnections, !e.parent(r), e.node(r), e.children("D"), " Depth ", n), !c.has(r)) o.debug("Not a cluster", r, n);
    else if (!c.get(r).externalConnections && e.children(r) && e.children(r).length > 0) {
      o.debug("Cluster without external connections, without a parent and with children", r, n);
      let s = e.graph().rankdir === "TB" ? "LR" : "TB";
      c.get(r)?.clusterData?.dir && (s = c.get(r).clusterData.dir, o.debug("Fixing dir", c.get(r).clusterData.dir, s));
      const i = new S({
        multigraph: !0,
        compound: !0
      }).setGraph({
        rankdir: s,
        nodesep: 50,
        ranksep: 50,
        marginx: 8,
        marginy: 8
      }).setDefaultEdgeLabel(function() {
        return {};
      });
      M(r, e, i, r), e.setNode(r, {
        clusterNode: !0,
        id: r,
        clusterData: c.get(r).clusterData,
        label: c.get(r).label,
        graph: i
      });
    } else
      o.debug("Cluster ** ", r, " **not meeting the criteria !externalConnections:", !c.get(r).externalConnections, " no parent: ", !e.parent(r), " children ", e.children(r) && e.children(r).length > 0, e.children("D"), n), o.debug(c);
  t = e.nodes(), o.debug("New list of nodes", t);
  for (const r of t) {
    const s = e.node(r);
    o.debug(" Now next level", r, s), s?.clusterNode && $(s.graph, n + 1);
  }
}, "extractor"), O = /* @__PURE__ */ l((e, n) => {
  if (n.length === 0) return [];
  let t = Object.assign([], n);
  return n.forEach((a) => {
    const r = O(e, e.children(a));
    t = [...t, ...r];
  }), t;
}, "sorter"), ve = /* @__PURE__ */ l((e) => O(e, e.children()), "sortNodesByHierarchy"), A = /* @__PURE__ */ l((e, n, t) => {
  let a = e.parent(n);
  for (; a && a !== t; ) {
    const r = c.get(a);
    if (r && !r.externalConnections) return !0;
    a = e.parent(a);
  }
  return !1;
}, "isNodeInExtractableCluster"), he = /* @__PURE__ */ l((e, n, t) => {
  const a = e.children(n) ?? [];
  for (const r of a) {
    if (r === t || m(r, t)) continue;
    const s = v(r, e, n);
    if (s && !A(e, s, n))
      return s;
  }
  return null;
}, "findSafeAnchorNode");
function pe({ prepareLayout: e, measureLayout: n, runLayoutCore: t, paintLayout: a, afterPaint: r, paintOptions: s }) {
  const i = n ?? _;
  return /* @__PURE__ */ l(async function(d, u, f, b) {
    const y = u.select("g");
    (f?.insertMarkers ?? Q)(y, d.markers, d.type, d.diagramId), F();
    const h = {
      element: y,
      helpers: f,
      options: b
    };
    h.preparedLayout = await e?.(d, h);
    const g = await i(d, h), p = await t(d, h), L = {
      ...h,
      measure: g
    };
    a ? await a(d, L, p) : await z(d, L, s), await r?.(d, L, p);
  }, "render");
}
l(pe, "createCommonLayoutRenderer");
function F() {
  U(), Z(), ee(), ge();
}
l(F, "clearLayoutRenderState");
async function _(e, { element: n }, t) {
  return await G(n, e, t);
}
l(_, "defaultMeasureLayout");
async function z(e, n, t = {}) {
  const { measure: a } = n, { groups: r } = a;
  for (const i of t.getNodes?.(e, n) ?? e.nodes)
    t.skipNode?.(i, n) || await J(r, i, n, t);
  const s = W(e.nodes);
  for (const i of e.edges)
    q(i, t) || await H(r, i, s, e, t, n);
}
l(z, "paintLayoutData");
async function J(e, n, t, a) {
  n.clusterNode ? C(n) : j(n, t, a) ? await ne(e.clusters, n) : C(n);
}
l(J, "paintLayoutNode");
function j(e, n, t) {
  return e.isGroup === !0 && (t.isCluster?.(e, n) ?? !0);
}
l(j, "shouldPaintAsCluster");
function W(e) {
  const n = /* @__PURE__ */ new Map();
  for (const t of e) t?.id && n.set(t.id, t);
  return n;
}
l(W, "buildNodeLookup");
function q(e, n) {
  return e.isLayoutOnly || !!n.skipEdge?.(e);
}
l(q, "shouldSkipPaintEdge");
async function H(e, n, t, a, r, s) {
  const i = re(e.edgePaths, { ...n }, r.clusterDb ?? /* @__PURE__ */ new Map(), a.type, E(n.start, n, t, s, r), E(n.end, n, t, s, r), a.diagramId, K(n, r), a.layoutAlgorithm);
  x(n) && (I.has(n.id) || await D(e.edgeLabels, n), V(n, i));
}
l(H, "paintLayoutEdge");
function E(e, n, t, a, r) {
  return r.getEdgeNode?.(e, n, a) ?? (e ? t.get(e) ?? {} : {});
}
l(E, "getRenderedNode");
function K(e, n) {
  return typeof n.skipIntersect == "function" ? n.skipIntersect(e) : n.skipIntersect ?? !1;
}
l(K, "shouldSkipIntersect");
function V(e, n) {
  const t = n?.updatedPath ?? n?.originalPath, a = se(), { subGraphTitleTotalMargin: r } = oe({ flowchart: a.flowchart ?? {} });
  if (e.label) {
    const s = I.get(e.id), { x: i, y: d } = ie(e, n);
    s.attr("transform", `translate(${i}, ${d + r / 2})`);
  }
  for (const [s, i] of [
    ["startLeft", e.startLabelLeft],
    ["startRight", e.startLabelRight],
    ["endLeft", e.endLabelLeft],
    ["endRight", e.endLabelRight]
  ]) if (i) {
    const { x: d, y: u } = Y(e, s, t);
    de.get(e.id)[s].attr("transform", `translate(${d}, ${u})`);
  }
}
l(V, "positionRenderedEdgeLabel");
var we = {
  startLeft: "start_left",
  startRight: "start_right",
  endLeft: "end_left",
  endRight: "end_right"
};
function Y(e, n, t) {
  const a = e.terminalLabelCenters?.[n];
  if (a) return { ...a };
  if (!t) return {
    x: e.x,
    y: e.y
  };
  const r = n.startsWith("start") ? e.arrowTypeStart : e.arrowTypeEnd;
  return le.calcTerminalLabelPosition(r ? 10 : 0, we[n], t);
}
l(Y, "terminalLabelTranslate");
export {
  T as B,
  v as E,
  _ as H,
  ye as S,
  k as T,
  c,
  F as j,
  ve as k,
  pe as w
};
