import { t as Pt } from "./chunk-JWPE2WC7-CGEmUMMZ-DoW39wIs.js";
import { b as Nt, B as zt, F as Tt, S as At, k as Lt, T as It, n as g, ap as Et, E as Rt, I as U, R as Q, a8 as Bt, a as Ft, v as Xt, u as V } from "./engine-Cqwba5Lg.js";
import { j as Yt } from "./cynefin-EF2NZ3EQ-BAFKjCgt-PW8CTvkX.js";
var H, W = /* @__PURE__ */ g((e, o) => {
  const r = e <= 1 ? e * 100 : e;
  if (r < 0 || r > 100) throw new Error(`${o} must be between 0-1 (decimal) or 0-100 (percentage). Received: ${e}`);
  return r;
}, "toPercent"), A = /* @__PURE__ */ g((e, o, r) => ({
  x: W(o, `${r} evolution`),
  y: W(e, `${r} visibility`)
}), "toCoordinates"), J = /* @__PURE__ */ g((e) => {
  if (e) {
    if (e === "+<>") return "bidirectional";
    if (e === "+<") return "backward";
    if (e === "+>") return "forward";
  }
}, "getFlowFromPort"), Ot = /* @__PURE__ */ g((e) => {
  if (!e?.startsWith("+")) return {};
  const o = /^\+'([^']*)'/.exec(e)?.[1];
  return e.includes("<>") ? {
    flow: "bidirectional",
    label: o
  } : e.includes("<") ? {
    flow: "backward",
    label: o
  } : e.includes(">") ? {
    flow: "forward",
    label: o
  } : { label: o };
}, "extractFlowFromArrow"), Dt = /* @__PURE__ */ g((e, o) => {
  if (Pt(e, o), e.size && o.setSize(e.size.width, e.size.height), e.evolution) {
    const r = e.evolution.stages.map((a) => a.secondName ? `${a.name.trim()} / ${a.secondName.trim()}` : a.name.trim()), x = e.evolution.stages.filter((a) => a.boundary !== void 0).map((a) => a.boundary);
    o.updateAxes({
      stages: r,
      stageBoundaries: x
    });
  }
  if (e.anchors.forEach((r) => {
    const x = A(r.visibility, r.evolution, `Anchor "${r.name}"`);
    o.addNode(r.name, r.name, x.x, x.y, "anchor");
  }), e.components.forEach((r) => {
    const x = A(r.visibility, r.evolution, `Component "${r.name}"`), a = r.label ? (r.label.negX ? -1 : 1) * r.label.offsetX : void 0, d = r.label ? (r.label.negY ? -1 : 1) * r.label.offsetY : void 0, u = r.decorator?.strategy;
    o.addNode(r.name, r.name, x.x, x.y, "component", a, d, r.inertia, u);
  }), e.notes.forEach((r) => {
    const x = A(r.visibility, r.evolution, `Note "${r.text}"`);
    o.addNote(r.text, x.x, x.y);
  }), e.pipelines.forEach((r) => {
    const x = o.getNode(r.parent);
    if (!x || typeof x.y != "number") throw new Error(`Pipeline "${r.parent}" must reference an existing component with coordinates.`);
    const a = x.y;
    o.startPipeline(r.parent), r.components.forEach((d) => {
      const u = `${r.parent}_${d.name}`, C = d.label ? (d.label.negX ? -1 : 1) * d.label.offsetX : void 0, f = d.label ? (d.label.negY ? -1 : 1) * d.label.offsetY : void 0, X = W(d.evolution, `Pipeline component "${d.name}" evolution`);
      o.addNode(u, d.name, X, a, "pipeline-component", C, f), o.addPipelineComponent(r.parent, u);
    });
  }), e.links.forEach((r) => {
    const x = !!r.arrow && (r.arrow.includes("-.->") || r.arrow.includes(".-."));
    let a = J(r.fromPort) ?? J(r.toPort);
    const { flow: d, label: u } = Ot(r.arrow);
    !a && d && (a = d);
    const C = r.linkLabel, f = u ?? C;
    o.addLink(o.resolveNodeId(r.from), o.resolveNodeId(r.to), x, f, a);
  }), e.evolves.forEach((r) => {
    const x = o.getNode(r.component);
    if (x?.y !== void 0) {
      const a = W(r.target, `Evolve target for "${r.component}"`);
      o.addTrend(r.component, a, x.y);
    }
  }), e.annotations.length > 0) {
    const r = e.annotations[0], x = A(r.x, r.y, "Annotations box");
    o.setAnnotationsBox(x.x, x.y);
  }
  e.annotation.forEach((r) => {
    const x = A(r.x, r.y, `Annotation ${r.number}`);
    o.addAnnotation(r.number, [{
      x: x.x,
      y: x.y
    }], r.text);
  }), e.accelerators.forEach((r) => {
    const x = A(r.x, r.y, `Accelerator "${r.name}"`);
    o.addAccelerator(r.name, x.x, x.y);
  }), e.deaccelerators.forEach((r) => {
    const x = A(r.x, r.y, `Deaccelerator "${r.name}"`);
    o.addDeaccelerator(r.name, x.x, x.y);
  });
}, "populateDb"), tt = {
  parser: { yy: void 0 },
  parse: /* @__PURE__ */ g(async (e) => {
    const o = await Yt("wardley", e);
    Q.debug(o);
    const r = tt.parser?.yy;
    if (!r || typeof r.addNode != "function") throw new Error("parser.parser?.yy was not a WardleyDB. This is due to a bug within Mermaid, please report this issue at https://github.com/mermaid-js/mermaid/issues.");
    Dt(o, r);
  }, "parse")
}, k = new (H = class {
  constructor() {
    this.nodes = /* @__PURE__ */ new Map(), this.links = [], this.trends = /* @__PURE__ */ new Map(), this.pipelines = /* @__PURE__ */ new Map(), this.annotations = [], this.notes = [], this.accelerators = [], this.deaccelerators = [], this.axes = {};
  }
  addNode(e) {
    const o = this.nodes.get(e.id) ?? {
      id: e.id,
      label: e.label
    }, r = {
      ...o,
      ...e,
      className: e.className ?? o.className,
      labelOffsetX: e.labelOffsetX ?? o.labelOffsetX,
      labelOffsetY: e.labelOffsetY ?? o.labelOffsetY
    };
    this.nodes.set(e.id, r);
  }
  addLink(e) {
    this.links.push(e);
  }
  addTrend(e) {
    this.trends.set(e.nodeId, e);
  }
  startPipeline(e) {
    this.pipelines.set(e, {
      nodeId: e,
      componentIds: []
    });
    const o = this.nodes.get(e);
    o && (o.isPipelineParent = !0);
  }
  addPipelineComponent(e, o) {
    const r = this.pipelines.get(e);
    r && r.componentIds.push(o);
    const x = this.nodes.get(o);
    x && (x.inPipeline = !0);
  }
  addAnnotation(e) {
    this.annotations.push(e);
  }
  addNote(e) {
    this.notes.push(e);
  }
  addAccelerator(e) {
    this.accelerators.push(e);
  }
  addDeaccelerator(e) {
    this.deaccelerators.push(e);
  }
  setAnnotationsBox(e, o) {
    this.annotationsBox = {
      x: e,
      y: o
    };
  }
  setAxes(e) {
    this.axes = {
      ...this.axes,
      ...e
    };
  }
  setSize(e, o) {
    this.size = {
      width: e,
      height: o
    };
  }
  getNode(e) {
    return this.nodes.get(e);
  }
  resolveNodeId(e) {
    if (this.nodes.has(e)) return e;
    for (const [o, r] of this.nodes) if (r.label === e) return o;
    return e;
  }
  build() {
    const e = [];
    for (const o of this.nodes.values()) {
      if (typeof o.x != "number" || typeof o.y != "number") throw new Error(`Node "${o.label}" is missing coordinates`);
      e.push(o);
    }
    return {
      nodes: e,
      links: [...this.links],
      trends: [...this.trends.values()],
      pipelines: [...this.pipelines.values()],
      annotations: [...this.annotations],
      notes: [...this.notes],
      accelerators: [...this.accelerators],
      deaccelerators: [...this.deaccelerators],
      annotationsBox: this.annotationsBox,
      axes: { ...this.axes },
      size: this.size
    };
  }
  clear() {
    this.nodes.clear(), this.links = [], this.trends.clear(), this.pipelines.clear(), this.annotations = [], this.notes = [], this.accelerators = [], this.deaccelerators = [], this.annotationsBox = void 0, this.axes = {}, this.size = void 0;
  }
}, g(H, "WardleyBuilder"), H)();
function et() {
  return V()["wardley-beta"];
}
g(et, "getConfig");
function at(e, o, r, x, a, d, u, C, f) {
  k.addNode({
    id: e,
    label: o,
    x: r,
    y: x,
    className: a,
    labelOffsetX: d,
    labelOffsetY: u,
    inertia: C,
    sourceStrategy: f
  });
}
g(at, "addNode");
function rt(e, o, r = !1, x, a) {
  k.addLink({
    source: e,
    target: o,
    dashed: r,
    label: x,
    flow: a
  });
}
g(rt, "addLink");
function nt(e, o, r) {
  k.addTrend({
    nodeId: e,
    targetX: o,
    targetY: r
  });
}
g(nt, "addTrend");
function ot(e, o, r) {
  k.addAnnotation({
    number: e,
    coordinates: o,
    text: r
  });
}
g(ot, "addAnnotation");
function it(e, o, r) {
  k.addNote({
    text: e,
    x: o,
    y: r
  });
}
g(it, "addNote");
function st(e, o, r) {
  k.addAccelerator({
    name: e,
    x: o,
    y: r
  });
}
g(st, "addAccelerator");
function dt(e, o, r) {
  k.addDeaccelerator({
    name: e,
    x: o,
    y: r
  });
}
g(dt, "addDeaccelerator");
function lt(e, o) {
  k.setAnnotationsBox(e, o);
}
g(lt, "setAnnotationsBox");
function ct(e, o) {
  k.setSize(e, o);
}
g(ct, "setSize");
function pt(e) {
  k.startPipeline(e);
}
g(pt, "startPipeline");
function ht(e, o) {
  k.addPipelineComponent(e, o);
}
g(ht, "addPipelineComponent");
function xt(e) {
  k.setAxes(e);
}
g(xt, "updateAxes");
function yt(e) {
  return k.getNode(e);
}
g(yt, "getNode");
function ft(e) {
  return k.resolveNodeId(e);
}
g(ft, "resolveNodeId");
function gt() {
  return k.build();
}
g(gt, "getWardleyData");
function ut() {
  k.clear(), Xt();
}
g(ut, "clear");
var Wt = {
  getConfig: et,
  addNode: at,
  addLink: rt,
  addTrend: nt,
  addAnnotation: ot,
  addNote: it,
  addAccelerator: st,
  addDeaccelerator: dt,
  setAnnotationsBox: lt,
  setSize: ct,
  startPipeline: pt,
  addPipelineComponent: ht,
  updateAxes: xt,
  getNode: yt,
  resolveNodeId: ft,
  getWardleyData: gt,
  clear: ut,
  setAccTitle: It,
  getAccTitle: Lt,
  setDiagramTitle: At,
  getDiagramTitle: Tt,
  getAccDescription: zt,
  setAccDescription: Nt
}, qt = [
  "Genesis",
  "Custom Built",
  "Product",
  "Commodity"
], jt = /* @__PURE__ */ g(() => {
  const { themeVariables: e } = V();
  return {
    backgroundColor: e.wardley?.backgroundColor ?? e.background ?? "#fff",
    axisColor: e.wardley?.axisColor ?? "#000",
    axisTextColor: e.wardley?.axisTextColor ?? e.primaryTextColor ?? "#222",
    gridColor: e.wardley?.gridColor ?? "rgba(100, 100, 100, 0.2)",
    componentFill: e.wardley?.componentFill ?? "#fff",
    componentStroke: e.wardley?.componentStroke ?? "#000",
    componentLabelColor: e.wardley?.componentLabelColor ?? e.primaryTextColor ?? "#222",
    linkStroke: e.wardley?.linkStroke ?? "#000",
    evolutionStroke: e.wardley?.evolutionStroke ?? "#dc3545",
    annotationStroke: e.wardley?.annotationStroke ?? "#000",
    annotationTextColor: e.wardley?.annotationTextColor ?? e.primaryTextColor ?? "#222",
    annotationFill: e.wardley?.annotationFill ?? e.background ?? "#fff"
  };
}, "getTheme"), Gt = /* @__PURE__ */ g(() => {
  const e = V()["wardley-beta"];
  return {
    width: e?.width ?? 900,
    height: e?.height ?? 600,
    padding: e?.padding ?? 48,
    nodeRadius: e?.nodeRadius ?? 6,
    nodeLabelOffset: e?.nodeLabelOffset ?? 8,
    axisFontSize: e?.axisFontSize ?? 12,
    labelFontSize: e?.labelFontSize ?? 10,
    showGrid: e?.showGrid ?? !1,
    useMaxWidth: e?.useMaxWidth ?? !0
  };
}, "getConfigValues"), _t = {
  parser: tt,
  db: Wt,
  renderer: { draw: /* @__PURE__ */ g((e, o, r, x) => {
    Q.debug(`Rendering Wardley map
` + e);
    const a = Gt(), d = jt(), u = a.nodeRadius * 1.6, C = x.db, f = C.getWardleyData(), X = C.getDiagramTitle(), M = f.size?.width ?? a.width, b = f.size?.height ?? a.height, E = Bt(o);
    E.selectAll("*").remove(), Ft(E, b, M, a.useMaxWidth), E.attr("viewBox", `0 0 ${M} ${b}`);
    const v = E.append("g").attr("class", "wardley-map"), q = E.append("defs");
    q.append("marker").attr("id", `arrow-${o}`).attr("viewBox", "0 0 10 10").attr("refX", 9).attr("refY", 5).attr("markerWidth", 6).attr("markerHeight", 6).attr("orient", "auto-start-reverse").append("path").attr("d", "M 0 0 L 10 5 L 0 10 z").attr("fill", d.evolutionStroke).attr("stroke", "none"), q.append("marker").attr("id", `link-arrow-end-${o}`).attr("viewBox", "0 0 10 10").attr("refX", 9).attr("refY", 5).attr("markerWidth", 5).attr("markerHeight", 5).attr("orient", "auto").append("path").attr("d", "M 0 0 L 10 5 L 0 10 z").attr("fill", d.linkStroke).attr("stroke", "none"), q.append("marker").attr("id", `link-arrow-start-${o}`).attr("viewBox", "0 0 10 10").attr("refX", 1).attr("refY", 5).attr("markerWidth", 5).attr("markerHeight", 5).attr("orient", "auto").append("path").attr("d", "M 10 0 L 0 5 L 10 10 z").attr("fill", d.linkStroke).attr("stroke", "none"), v.append("rect").attr("class", "wardley-background").attr("width", M).attr("height", b).attr("fill", d.backgroundColor);
    const R = M - a.padding * 2, B = b - a.padding * 2;
    X && v.append("text").attr("class", "wardley-title").attr("x", M / 2).attr("y", a.padding / 2).attr("fill", d.axisTextColor).attr("font-size", a.axisFontSize * 1.05).attr("font-weight", "bold").attr("text-anchor", "middle").attr("dominant-baseline", "middle").text(X);
    const N = /* @__PURE__ */ g((t) => a.padding + t / 100 * R, "projectX"), z = /* @__PURE__ */ g((t) => b - a.padding - t / 100 * B, "projectY"), Y = v.append("g").attr("class", "wardley-axes");
    Y.append("line").attr("x1", a.padding).attr("x2", M - a.padding).attr("y1", b - a.padding).attr("y2", b - a.padding).attr("stroke", d.axisColor).attr("stroke-width", 1), Y.append("line").attr("x1", a.padding).attr("x2", a.padding).attr("y1", a.padding).attr("y2", b - a.padding).attr("stroke", d.axisColor).attr("stroke-width", 1);
    const mt = f.axes.xLabel ?? "Evolution", wt = f.axes.yLabel ?? "Visibility";
    Y.append("text").attr("class", "wardley-axis-label wardley-axis-label-x").attr("x", a.padding + R / 2).attr("y", b - a.padding / 4).attr("fill", d.axisTextColor).attr("font-size", a.axisFontSize).attr("font-weight", "bold").attr("text-anchor", "middle").text(mt), Y.append("text").attr("class", "wardley-axis-label wardley-axis-label-y").attr("x", a.padding / 3).attr("y", a.padding + B / 2).attr("fill", d.axisTextColor).attr("font-size", a.axisFontSize).attr("font-weight", "bold").attr("text-anchor", "middle").attr("transform", `rotate(-90 ${a.padding / 3} ${a.padding + B / 2})`).text(wt);
    const F = f.axes.stages && f.axes.stages.length > 0 ? f.axes.stages : qt;
    if (F.length > 0) {
      const t = v.append("g").attr("class", "wardley-stages"), i = f.axes.stageBoundaries, n = [];
      if (i && i.length === F.length) {
        let s = 0;
        i.forEach((l) => {
          n.push({
            start: s,
            end: l
          }), s = l;
        });
      } else {
        const s = 1 / F.length;
        F.forEach((l, c) => {
          n.push({
            start: c * s,
            end: (c + 1) * s
          });
        });
      }
      F.forEach((s, l) => {
        const c = n[l], y = a.padding + c.start * R, h = (y + (a.padding + c.end * R)) / 2;
        l > 0 && t.append("line").attr("x1", y).attr("x2", y).attr("y1", a.padding).attr("y2", b - a.padding).attr("stroke", "#000").attr("stroke-width", 1).attr("stroke-dasharray", "5 5").attr("opacity", 0.8), t.append("text").attr("class", "wardley-stage-label").attr("x", h).attr("y", b - a.padding / 1.5).attr("fill", d.axisTextColor).attr("font-size", a.axisFontSize - 2).attr("text-anchor", "middle").text(s);
      });
    }
    if (a.showGrid) {
      const t = v.append("g").attr("class", "wardley-grid");
      for (let i = 1; i < 4; i++) {
        const n = i / 4, s = a.padding + R * n;
        t.append("line").attr("x1", s).attr("x2", s).attr("y1", a.padding).attr("y2", b - a.padding).attr("stroke", d.gridColor).attr("stroke-dasharray", "2 6"), t.append("line").attr("x1", a.padding).attr("x2", M - a.padding).attr("y1", b - a.padding - B * n).attr("y2", b - a.padding - B * n).attr("stroke", d.gridColor).attr("stroke-dasharray", "2 6");
      }
    }
    const p = /* @__PURE__ */ new Map();
    if (f.nodes.forEach((t) => {
      p.set(t.id, {
        x: N(t.x),
        y: z(t.y),
        node: t
      });
    }), f.pipelines.length > 0) {
      const t = v.append("g").attr("class", "wardley-pipelines"), i = v.append("g").attr("class", "wardley-pipeline-links");
      f.pipelines.forEach((n) => {
        if (n.componentIds.length === 0) return;
        const s = n.componentIds.map((h) => ({
          id: h,
          pos: p.get(h),
          node: f.nodes.find((m) => m.id === h)
        })).filter((h) => h.pos && h.node).sort((h, m) => h.node.x - m.node.x);
        for (let h = 0; h < s.length - 1; h++) {
          const m = s[h], w = s[h + 1];
          i.append("line").attr("class", "wardley-pipeline-evolution-link").attr("x1", m.pos.x).attr("y1", m.pos.y).attr("x2", w.pos.x).attr("y2", w.pos.y).attr("stroke", d.linkStroke).attr("stroke-width", 1).attr("stroke-dasharray", "4 4");
        }
        let l = 1 / 0, c = -1 / 0, y = 0;
        if (n.componentIds.forEach((h) => {
          const m = p.get(h);
          m && (l = Math.min(l, m.x), c = Math.max(c, m.x), y = m.y);
        }), l !== 1 / 0 && c !== -1 / 0) {
          const h = a.nodeRadius * 4, m = y - h / 2, w = p.get(n.nodeId);
          w && (w.x = (l + c) / 2, w.y = m - u / 6), t.append("rect").attr("class", "wardley-pipeline-box").attr("x", l - 15).attr("y", m).attr("width", c - l + 30).attr("height", h).attr("fill", "none").attr("stroke", d.axisColor).attr("stroke-width", 1.5).attr("rx", 4).attr("ry", 4);
        }
      });
    }
    const Z = v.append("g").attr("class", "wardley-links"), _ = /* @__PURE__ */ new Map();
    f.pipelines.forEach((t) => {
      _.set(t.nodeId, new Set(t.componentIds));
    });
    const K = f.links.filter((t) => !(!p.has(t.source) || !p.has(t.target) || _.get(t.target)?.has(t.source)));
    Z.selectAll("line").data(K).enter().append("line").attr("class", (t) => `wardley-link${t.dashed ? " wardley-link--dashed" : ""}`).attr("x1", (t) => {
      const i = p.get(t.source), n = p.get(t.target), s = f.nodes.find((h) => h.id === t.source).isPipelineParent ? u / Math.sqrt(2) : a.nodeRadius, l = n.x - i.x, c = n.y - i.y, y = Math.sqrt(l * l + c * c);
      return i.x + l / y * s;
    }).attr("y1", (t) => {
      const i = p.get(t.source), n = p.get(t.target), s = f.nodes.find((h) => h.id === t.source).isPipelineParent ? u / Math.sqrt(2) : a.nodeRadius, l = n.x - i.x, c = n.y - i.y, y = Math.sqrt(l * l + c * c);
      return i.y + c / y * s;
    }).attr("x2", (t) => {
      const i = p.get(t.source), n = p.get(t.target), s = f.nodes.find((h) => h.id === t.target).isPipelineParent ? u / Math.sqrt(2) : a.nodeRadius, l = i.x - n.x, c = i.y - n.y, y = Math.sqrt(l * l + c * c);
      return n.x + l / y * s;
    }).attr("y2", (t) => {
      const i = p.get(t.source), n = p.get(t.target), s = f.nodes.find((h) => h.id === t.target).isPipelineParent ? u / Math.sqrt(2) : a.nodeRadius, l = i.x - n.x, c = i.y - n.y, y = Math.sqrt(l * l + c * c);
      return n.y + c / y * s;
    }).attr("stroke", d.linkStroke).attr("stroke-width", 1).attr("stroke-dasharray", (t) => t.dashed ? "6 6" : null).attr("marker-end", (t) => t.flow === "forward" || t.flow === "bidirectional" ? `url(#link-arrow-end-${o})` : null).attr("marker-start", (t) => t.flow === "backward" || t.flow === "bidirectional" ? `url(#link-arrow-start-${o})` : null), Z.selectAll("text").data(K.filter((t) => t.label)).enter().append("text").attr("class", "wardley-link-label").attr("x", (t) => {
      const i = p.get(t.source), n = p.get(t.target), s = (i.x + n.x) / 2, l = n.y - i.y, c = n.x - i.x;
      return s + l / Math.sqrt(c * c + l * l) * 8;
    }).attr("y", (t) => {
      const i = p.get(t.source), n = p.get(t.target), s = (i.y + n.y) / 2, l = n.x - i.x, c = n.y - i.y, y = Math.sqrt(l * l + c * c);
      return s + -l / y * 8;
    }).attr("fill", d.axisTextColor).attr("font-size", a.labelFontSize).attr("text-anchor", "middle").attr("dominant-baseline", "middle").attr("transform", (t) => {
      const i = p.get(t.source), n = p.get(t.target), s = (i.x + n.x) / 2, l = (i.y + n.y) / 2, c = n.x - i.x, y = n.y - i.y, h = Math.sqrt(c * c + y * y), m = 8, w = y / h, S = -c / h, L = s + w * m, O = l + S * m;
      let I = Math.atan2(y, c) * 180 / Math.PI;
      return (I > 90 || I < -90) && (I += 180), `rotate(${I} ${L} ${O})`;
    }).text((t) => t.label);
    const kt = v.append("g").attr("class", "wardley-trends"), bt = f.trends.map((t) => {
      const i = p.get(t.nodeId);
      if (!i) return null;
      const n = N(t.targetX), s = z(t.targetY), l = n - i.x, c = s - i.y, y = Math.sqrt(l * l + c * c), h = a.nodeRadius + 2;
      return {
        origin: i,
        targetX: n,
        targetY: s,
        adjustedX2: y > h ? n - l / y * h : n,
        adjustedY2: y > h ? s - c / y * h : s
      };
    }).filter((t) => t !== null);
    kt.selectAll("line").data(bt).enter().append("line").attr("class", "wardley-trend").attr("x1", (t) => t.origin.x).attr("y1", (t) => t.origin.y).attr("x2", (t) => t.adjustedX2).attr("y2", (t) => t.adjustedY2).attr("stroke", d.evolutionStroke).attr("stroke-width", 1).attr("stroke-dasharray", "4 4").attr("marker-end", `url(#arrow-${o})`);
    const P = v.append("g").attr("class", "wardley-nodes").selectAll("g").data(f.nodes).enter().append("g").attr("class", (t) => ["wardley-node", t.className ? `wardley-node--${t.className}` : ""].filter(Boolean).join(" "));
    P.filter((t) => t.sourceStrategy === "outsource").append("circle").attr("class", "wardley-outsource-overlay").attr("cx", (t) => p.get(t.id).x).attr("cy", (t) => p.get(t.id).y).attr("r", a.nodeRadius * 2).attr("fill", "#666").attr("stroke", d.componentStroke).attr("stroke-width", 1), P.filter((t) => t.sourceStrategy === "buy").append("circle").attr("class", "wardley-buy-overlay").attr("cx", (t) => p.get(t.id).x).attr("cy", (t) => p.get(t.id).y).attr("r", a.nodeRadius * 2).attr("fill", "#ccc").attr("stroke", d.componentStroke).attr("stroke-width", 1), P.filter((t) => t.sourceStrategy === "build").append("circle").attr("class", "wardley-build-overlay").attr("cx", (t) => p.get(t.id).x).attr("cy", (t) => p.get(t.id).y).attr("r", a.nodeRadius * 2).attr("fill", "#eee").attr("stroke", "#000").attr("stroke-width", 1);
    const T = P.filter((t) => t.sourceStrategy === "market");
    T.append("circle").attr("class", "wardley-market-overlay").attr("cx", (t) => p.get(t.id).x).attr("cy", (t) => p.get(t.id).y).attr("r", a.nodeRadius * 2).attr("fill", "white").attr("stroke", d.componentStroke).attr("stroke-width", 1), P.filter((t) => !t.isPipelineParent && t.sourceStrategy !== "market" && t.className !== "anchor").append("circle").attr("cx", (t) => p.get(t.id).x).attr("cy", (t) => p.get(t.id).y).attr("r", a.nodeRadius).attr("fill", d.componentFill).attr("stroke", d.componentStroke).attr("stroke-width", 1);
    const j = a.nodeRadius * 0.7, $ = a.nodeRadius * 1.2;
    if (T.append("line").attr("class", "wardley-market-line").attr("x1", (t) => p.get(t.id).x).attr("y1", (t) => p.get(t.id).y - $).attr("x2", (t) => p.get(t.id).x - $ * Math.cos(Math.PI / 6)).attr("y2", (t) => p.get(t.id).y + $ * Math.sin(Math.PI / 6)).attr("stroke", d.componentStroke).attr("stroke-width", 1), T.append("line").attr("class", "wardley-market-line").attr("x1", (t) => p.get(t.id).x - $ * Math.cos(Math.PI / 6)).attr("y1", (t) => p.get(t.id).y + $ * Math.sin(Math.PI / 6)).attr("x2", (t) => p.get(t.id).x + $ * Math.cos(Math.PI / 6)).attr("y2", (t) => p.get(t.id).y + $ * Math.sin(Math.PI / 6)).attr("stroke", d.componentStroke).attr("stroke-width", 1), T.append("line").attr("class", "wardley-market-line").attr("x1", (t) => p.get(t.id).x + $ * Math.cos(Math.PI / 6)).attr("y1", (t) => p.get(t.id).y + $ * Math.sin(Math.PI / 6)).attr("x2", (t) => p.get(t.id).x).attr("y2", (t) => p.get(t.id).y - $).attr("stroke", d.componentStroke).attr("stroke-width", 1), T.append("circle").attr("class", "wardley-market-dot").attr("cx", (t) => p.get(t.id).x).attr("cy", (t) => p.get(t.id).y - $).attr("r", j).attr("fill", "white").attr("stroke", d.componentStroke).attr("stroke-width", 2), T.append("circle").attr("class", "wardley-market-dot").attr("cx", (t) => p.get(t.id).x - $ * Math.cos(Math.PI / 6)).attr("cy", (t) => p.get(t.id).y + $ * Math.sin(Math.PI / 6)).attr("r", j).attr("fill", "white").attr("stroke", d.componentStroke).attr("stroke-width", 2), T.append("circle").attr("class", "wardley-market-dot").attr("cx", (t) => p.get(t.id).x + $ * Math.cos(Math.PI / 6)).attr("cy", (t) => p.get(t.id).y + $ * Math.sin(Math.PI / 6)).attr("r", j).attr("fill", "white").attr("stroke", d.componentStroke).attr("stroke-width", 2), P.filter((t) => t.isPipelineParent === !0).append("rect").attr("x", (t) => p.get(t.id).x - u / 2).attr("y", (t) => p.get(t.id).y - u / 2).attr("width", u).attr("height", u).attr("fill", d.componentFill).attr("stroke", d.componentStroke).attr("stroke-width", 1), P.filter((t) => t.inertia === !0).append("line").attr("class", "wardley-inertia").attr("x1", (t) => {
      const i = p.get(t.id);
      let n = t.isPipelineParent ? u / 2 + 15 : a.nodeRadius + 15;
      return t.sourceStrategy && (n += a.nodeRadius + 10), i.x + n;
    }).attr("y1", (t) => {
      const i = p.get(t.id), n = t.isPipelineParent ? u : a.nodeRadius * 2;
      return i.y - n / 2;
    }).attr("x2", (t) => {
      const i = p.get(t.id);
      let n = t.isPipelineParent ? u / 2 + 15 : a.nodeRadius + 15;
      return t.sourceStrategy && (n += a.nodeRadius + 10), i.x + n;
    }).attr("y2", (t) => {
      const i = p.get(t.id), n = t.isPipelineParent ? u : a.nodeRadius * 2;
      return i.y + n / 2;
    }).attr("stroke", d.componentStroke).attr("stroke-width", 6), P.append("text").attr("x", (t) => {
      const i = p.get(t.id);
      if (t.className === "anchor") return t.labelOffsetX !== void 0 ? i.x + t.labelOffsetX : i.x;
      let n = a.nodeLabelOffset;
      t.sourceStrategy && t.labelOffsetX === void 0 && (n += 10);
      const s = t.labelOffsetX ?? n;
      return i.x + s;
    }).attr("y", (t) => {
      const i = p.get(t.id);
      if (t.className === "anchor") return t.labelOffsetY !== void 0 ? i.y + t.labelOffsetY : i.y - 3;
      let n = -a.nodeLabelOffset;
      t.sourceStrategy && t.labelOffsetY === void 0 && (n -= 10);
      const s = t.labelOffsetY ?? n;
      return i.y + s;
    }).attr("class", "wardley-node-label").attr("fill", (t) => t.className === "evolved" ? d.evolutionStroke : t.className === "anchor" ? "#000" : d.componentLabelColor).attr("font-size", a.labelFontSize).attr("font-weight", (t) => t.className === "anchor" ? "bold" : "normal").attr("text-anchor", (t) => t.className === "anchor" ? "middle" : "start").attr("dominant-baseline", (t) => t.className === "anchor" ? "middle" : "auto").text((t) => t.label), f.annotations.length > 0) {
      const t = v.append("g").attr("class", "wardley-annotations");
      if (f.annotations.forEach((i) => {
        const n = i.coordinates.map((s) => ({
          x: N(s.x),
          y: z(s.y)
        }));
        if (n.length > 1) for (let s = 0; s < n.length - 1; s++) t.append("line").attr("class", "wardley-annotation-line").attr("x1", n[s].x).attr("y1", n[s].y).attr("x2", n[s + 1].x).attr("y2", n[s + 1].y).attr("stroke", d.axisColor).attr("stroke-width", 1.5).attr("stroke-dasharray", "4 4");
        n.forEach((s) => {
          const l = t.append("g").attr("class", "wardley-annotation");
          l.append("circle").attr("cx", s.x).attr("cy", s.y).attr("r", 10).attr("fill", "white").attr("stroke", d.axisColor).attr("stroke-width", 1.5), l.append("text").attr("x", s.x).attr("y", s.y).attr("text-anchor", "middle").attr("dominant-baseline", "central").attr("font-size", 10).attr("fill", d.axisTextColor).attr("font-weight", "bold").text(i.number);
        });
      }), f.annotationsBox) {
        let i = N(f.annotationsBox.x), n = z(f.annotationsBox.y);
        const s = 10, l = 16, c = 11, y = t.append("g").attr("class", "wardley-annotations-box"), h = [...f.annotations].filter((w) => w.text).sort((w, S) => w.number - S.number), m = [];
        if (h.forEach((w, S) => {
          const L = y.append("text").attr("x", i + s).attr("y", n + s + (S + 1) * l).attr("font-size", c).attr("fill", d.axisTextColor).attr("text-anchor", "start").attr("dominant-baseline", "middle").text(`${w.number}. ${w.text}`);
          m.push(L);
        }), m.length > 0) {
          let w = 0, S = 0;
          m.forEach((G) => {
            const D = G.node(), Ct = D.getComputedTextLength();
            w = Math.max(w, Ct);
            const Mt = D.getBBox();
            S = Math.max(S, Mt.height);
          });
          const L = w + 20 + 105, O = h.length * l + 20 + S / 2, I = a.padding, $t = M - a.padding - L, vt = a.padding, St = b - a.padding - O;
          i = Math.max(I, Math.min(i, $t)), n = Math.max(vt, Math.min(n, St)), m.forEach((G, D) => {
            G.attr("x", i + s).attr("y", n + s + (D + 1) * l);
          }), y.insert("rect", "text").attr("x", i).attr("y", n).attr("width", L).attr("height", O).attr("fill", "white").attr("stroke", d.axisColor).attr("stroke-width", 1.5).attr("rx", 4).attr("ry", 4);
        }
      }
    }
    if (f.notes.length > 0) {
      const t = v.append("g").attr("class", "wardley-notes");
      f.notes.forEach((i) => {
        const n = N(i.x), s = z(i.y);
        t.append("text").attr("x", n).attr("y", s).attr("text-anchor", "start").attr("font-size", 11).attr("fill", d.axisTextColor).attr("font-weight", "bold").text(i.text);
      });
    }
    if (f.accelerators.length > 0) {
      const t = v.append("g").attr("class", "wardley-accelerators");
      f.accelerators.forEach((i) => {
        const n = N(i.x), s = z(i.y), l = 60, c = 30, y = 20, h = `
        M ${n} ${s - c / 2}
        L ${n + l - y} ${s - c / 2}
        L ${n + l - y} ${s - c / 2 - 8}
        L ${n + l} ${s}
        L ${n + l - y} ${s + c / 2 + 8}
        L ${n + l - y} ${s + c / 2}
        L ${n} ${s + c / 2}
        Z
      `;
        t.append("path").attr("d", h).attr("fill", "white").attr("stroke", d.componentStroke).attr("stroke-width", 1), t.append("text").attr("x", n + l / 2).attr("y", s + c / 2 + 15).attr("text-anchor", "middle").attr("font-size", 10).attr("fill", d.axisTextColor).attr("font-weight", "bold").text(i.name);
      });
    }
    if (f.deaccelerators.length > 0) {
      const t = v.append("g").attr("class", "wardley-deaccelerators");
      f.deaccelerators.forEach((i) => {
        const n = N(i.x), s = z(i.y), l = 60, c = 30, y = 20, h = `
        M ${n + l} ${s - c / 2}
        L ${n + y} ${s - c / 2}
        L ${n + y} ${s - c / 2 - 8}
        L ${n} ${s}
        L ${n + y} ${s + c / 2 + 8}
        L ${n + y} ${s + c / 2}
        L ${n + l} ${s + c / 2}
        Z
      `;
        t.append("path").attr("d", h).attr("fill", "white").attr("stroke", d.componentStroke).attr("stroke-width", 1), t.append("text").attr("x", n + l / 2).attr("y", s + c / 2 + 15).attr("text-anchor", "middle").attr("font-size", 10).attr("fill", d.axisTextColor).attr("font-weight", "bold").text(i.name);
      });
    }
  }, "draw") },
  styles: /* @__PURE__ */ g(({ wardley: e } = {}) => {
    const o = Et(), r = Rt(), x = U(o, r.themeVariables), a = U(x.wardley, e);
    return `
  .wardley-background {
    fill: ${a.backgroundColor};
  }
  .wardley-axes line, .wardley-axes path {
    stroke: ${a.axisColor};
  }
  .wardley-axis-label {
    fill: ${a.axisTextColor};
  }
  .wardley-stage-label {
    fill: ${a.axisTextColor};
  }
  .wardley-grid line {
    stroke: ${a.gridColor};
  }
  .wardley-node circle {
    fill: ${a.componentFill};
    stroke: ${a.componentStroke};
  }
  .wardley-node-label {
    fill: ${a.componentLabelColor};
  }
  .wardley-link {
    stroke: ${a.linkStroke};
  }
  .wardley-link--dashed {
    stroke-dasharray: 4 4;
  }
  .wardley-link-label {
    fill: ${a.axisTextColor};
  }
  .wardley-trend line {
    stroke: ${a.evolutionStroke};
  }
  .wardley-annotation-line {
    stroke: ${a.annotationStroke};
  }
  .wardley-annotation circle {
    fill: ${a.annotationFill};
    stroke: ${a.annotationStroke};
  }
  .wardley-annotation text {
    fill: ${a.annotationTextColor};
  }
  .wardley-annotations-box rect {
    fill: ${a.annotationFill};
    stroke: ${a.annotationStroke};
  }
  .wardley-annotations-box text {
    fill: ${a.annotationTextColor};
  }
  .wardley-pipeline-box {
    stroke: ${a.componentStroke};
  }
  .wardley-notes text {
    fill: ${a.axisTextColor};
  }
  `;
  }, "styles")
};
export {
  _t as diagram
};
