import { y as se } from "./chunk-KTR4FSNJ-Vz-W5lQO-CwJNNPnA.js";
import { t as ie } from "./chunk-5VM5RSS4-Cni2Ogq2-C2MPKAjG.js";
import { d as Y1 } from "./chunk-3BJB4PZV-BmAmT2cI-CG9ID8nS.js";
import { s as re } from "./chunk-XXDRQBXY-_Ed8-pl1-rW8HmjJD.js";
import { l as ae } from "./chunk-CNRTWJTD-q1yVEUJc-DKM2rqC-.js";
import { n as f, e as ne, R as J, u as gt, x as oe, U as ue, h as n1, T as le, b as ce, S as he, k as de, B as pe, F as ge, o as fe, l as be, t as ke, bJ as s1, p as ye, q as i1, g as r1, r as Ae, v as me, bK as Ee, W as Se, w as Ce, O as De, f as xe, s as Te, i as Fe, j as _e, P as ve } from "./engine-Cqwba5Lg.js";
import { T as $e } from "./chunk-D5HYT7QG-D4J4fudT-CJXtG_wj.js";
var a1, Be = "flowchart-", K1 = [
  "row",
  "column",
  "horizontalAlign",
  "verticalAlign"
], we = /* @__PURE__ */ new Set([
  "shape",
  "label",
  "icon",
  "form",
  "pos",
  "img",
  "w",
  "h",
  "constraint",
  "priority",
  "assigned",
  "ticket",
  "labelType",
  "view",
  ...K1
]);
function o1(t, i = !1) {
  if (!t) return;
  const a = t, r = {};
  for (const n of K1) Object.hasOwn(a, n) && (r[n] = a[n]);
  return i && Object.hasOwn(a, "algorithm") && (r.algorithm = a.algorithm), Object.keys(r).length > 0 ? r : void 0;
}
f(o1, "pickFlowchartLayoutMetadata");
var Le = [
  "laneRole",
  "laneIndex",
  "drawnExtent"
];
function X1(t) {
  if (!t || typeof t != "object") return t;
  const i = { ...t };
  for (const a of Le) Reflect.deleteProperty(i, a);
  return i;
}
f(X1, "withoutInternalKeys");
var Ie = (a1 = class {
  constructor() {
    this.vertexCounter = 0, this.config = gt(), this.diagramId = "", this.vertices = /* @__PURE__ */ new Map(), this.edges = [], this.classes = /* @__PURE__ */ new Map(), this.subGraphs = [], this.subGraphLookup = /* @__PURE__ */ new Map(), this.droppedSubGraphMembers = [], this.tooltips = /* @__PURE__ */ new Map(), this.subCount = 0, this.firstGraphFlag = !0, this.secCount = -1, this.posCrossRef = [], this.funs = [], this.setAccTitle = le, this.setAccDescription = ce, this.setDiagramTitle = he, this.getAccTitle = de, this.getAccDescription = pe, this.getDiagramTitle = ge, this.funs.push(this.setupToolTips.bind(this)), this.addVertex = this.addVertex.bind(this), this.firstGraph = this.firstGraph.bind(this), this.setDirection = this.setDirection.bind(this), this.addSubGraph = this.addSubGraph.bind(this), this.addLink = this.addLink.bind(this), this.setLink = this.setLink.bind(this), this.updateLink = this.updateLink.bind(this), this.addClass = this.addClass.bind(this), this.setClass = this.setClass.bind(this), this.destructLink = this.destructLink.bind(this), this.setClickEvent = this.setClickEvent.bind(this), this.setTooltip = this.setTooltip.bind(this), this.updateLinkInterpolate = this.updateLinkInterpolate.bind(this), this.setClickFun = this.setClickFun.bind(this), this.bindFunctions = this.bindFunctions.bind(this), this.lex = { firstGraph: this.firstGraph.bind(this) }, this.clear(), this.setGen("gen-2");
  }
  sanitizeText(t) {
    return fe.sanitizeText(t, this.config);
  }
  sanitizeNodeLabelType(t) {
    switch (t) {
      case "markdown":
      case "string":
      case "text":
        return t;
      default:
        return "markdown";
    }
  }
  setDiagramId(t) {
    this.diagramId = t;
  }
  lookUpDomId(t) {
    for (const i of this.vertices.values()) if (i.id === t) return this.diagramId ? `${this.diagramId}-${i.domId}` : i.domId;
    return this.diagramId ? `${this.diagramId}-${t}` : t;
  }
  addVertex(t, i, a, r, n, c, d = {}, b) {
    if (!t || t.trim().length === 0) return;
    let h;
    if (b !== void 0) {
      let y;
      b.includes(`
`) ? y = b + `
` : y = `{
` + b + `
}`, h = X1(se(be(y, { schema: ke })));
    }
    const T = this.subGraphLookup.get(t);
    if (T && h) {
      Object.keys(h).length > 0 && (T.metadata = {
        ...T.metadata,
        ...h
      });
      return;
    }
    const _ = this.edges.find((y) => y.id === t);
    if (_) {
      const y = h;
      y?.animate !== void 0 && (_.animate = y.animate), y?.animation !== void 0 && (_.animation = y.animation), y?.curve !== void 0 && (_.interpolate = y.curve), y?.step !== void 0 && (s1(y) ? _.step = y.step : J.warn(`Ignoring step on edge ${t}: expected a positive integer`, y.step));
      return;
    }
    let L, g = this.vertices.get(t);
    if (g === void 0 && (i === void 0 && a === void 0 && r !== void 0 && r !== null && J.warn(`Style applied to unknown node "${t}". This may indicate a typo. The node will be created automatically.`), g = {
      id: t,
      labelType: "text",
      domId: Be + t + "-" + this.vertexCounter,
      styles: [],
      classes: []
    }, this.vertices.set(t, g)), this.vertexCounter++, i !== void 0 ? (this.config = gt(), L = this.sanitizeText(i.text.trim()), g.labelType = i.type, L.startsWith('"') && L.endsWith('"') && (L = L.substring(1, L.length - 1)), g.text = L) : g.text === void 0 && (g.text = t), a !== void 0 && (g.type = a), r?.forEach((y) => {
      g.styles.push(y);
    }), n?.forEach((y) => {
      g.classes.push(y);
    }), c !== void 0 && (g.dir = c), g.props === void 0 ? g.props = d : d !== void 0 && Object.assign(g.props, d), h !== void 0) {
      if (g.metadata = {
        ...g.metadata,
        ...h
      }, h.shape) {
        if (h.shape !== h.shape.toLowerCase() || h.shape.includes("_")) throw new Error(`No such shape: ${h.shape}. Shape names should be lowercase.`);
        if (!ye(h.shape)) throw new Error(`No such shape: ${h.shape}.`);
        g.type = h?.shape;
      }
      h?.label && (g.text = h?.label, g.labelType = this.sanitizeNodeLabelType(h?.labelType)), h?.icon && (g.icon = h?.icon, !h.label?.trim() && g.text === t && (g.text = "")), h?.form && (g.form = h?.form), h?.pos && (g.pos = h?.pos), h?.img && (g.img = h?.img, !h.label?.trim() && g.text === t && (g.text = "")), h?.constraint && (g.constraint = h.constraint), h.w && (g.assetWidth = Number(h.w)), h.h && (g.assetHeight = Number(h.h));
    }
  }
  addSingleLink(t, i, a, r) {
    const n = {
      start: t,
      end: i,
      type: void 0,
      text: "",
      labelType: "text",
      classes: [],
      isUserDefinedId: !1,
      interpolate: this.edges.defaultInterpolate
    };
    J.info("abc78 Got edge...", n);
    const c = a.text;
    if (c !== void 0 && (n.text = this.sanitizeText(c.text.trim()), n.text.startsWith('"') && n.text.endsWith('"') && (n.text = n.text.substring(1, n.text.length - 1)), n.labelType = this.sanitizeNodeLabelType(c.type)), a !== void 0 && (n.type = a.type, n.stroke = a.stroke, n.length = a.length > 10 ? 10 : a.length), r && !this.edges.some((d) => d.id === r))
      n.id = r, n.isUserDefinedId = !0;
    else {
      const d = this.edges.filter((b) => b.start === n.start && b.end === n.end);
      d.length === 0 ? n.id = i1(n.start, n.end, {
        counter: 0,
        prefix: "L"
      }) : n.id = i1(n.start, n.end, {
        counter: d.length + 1,
        prefix: "L"
      });
    }
    if (this.edges.length < (this.config.maxEdges ?? 500))
      J.info("Pushing edge..."), this.edges.push(n);
    else throw new Error(`Edge limit exceeded. ${this.edges.length} edges found, but the limit is ${this.config.maxEdges}.

Initialize mermaid with maxEdges set to a higher number to allow more edges.
You cannot set this config via configuration inside the diagram as it is a secure config.
You have to call mermaid.initialize.`);
  }
  isLinkData(t) {
    return t !== null && typeof t == "object" && "id" in t && typeof t.id == "string";
  }
  addLink(t, i, a) {
    const r = this.isLinkData(a) ? a.id.replace("@", "") : void 0;
    J.info("addLink", t, i, r);
    for (const n of t) for (const c of i) {
      const d = n === t[t.length - 1], b = c === i[0];
      d && b ? this.addSingleLink(n, c, a, r) : this.addSingleLink(n, c, a, void 0);
    }
  }
  updateLinkInterpolate(t, i) {
    t.forEach((a) => {
      a === "default" ? this.edges.defaultInterpolate = i : this.edges[a].interpolate = i;
    });
  }
  updateLink(t, i) {
    t.forEach((a) => {
      if (typeof a == "number" && a >= this.edges.length) throw new Error(`The index ${a} for linkStyle is out of bounds. Valid indices for linkStyle are between 0 and ${this.edges.length - 1}. (Help: Ensure that the index is within the range of existing edges.)`);
      a === "default" ? this.edges.defaultStyle = i : (this.edges[a].style = i, (this.edges[a]?.style?.length ?? 0) > 0 && !this.edges[a]?.style?.some((r) => r?.startsWith("fill")) && this.edges[a]?.style?.push("fill:none"));
    });
  }
  addClass(t, i) {
    const a = i.join().replace(/\\,/g, "§§§").replace(/,/g, ";").replace(/§§§/g, ",").split(";");
    t.split(",").forEach((r) => {
      let n = this.classes.get(r);
      n === void 0 && (n = {
        id: r,
        styles: [],
        textStyles: []
      }, this.classes.set(r, n)), a?.forEach((c) => {
        if (/color/.exec(c)) {
          const d = c.replace("fill", "bgFill");
          n.textStyles.push(d);
        }
        n.styles.push(c);
      });
    });
  }
  setDirection(t) {
    this.direction = t.trim(), /.*</.exec(this.direction) && (this.direction = "RL"), /.*\^/.exec(this.direction) && (this.direction = "BT"), /.*>/.exec(this.direction) && (this.direction = "LR"), /.*v/.exec(this.direction) && (this.direction = "TB"), this.direction === "TD" && (this.direction = "TB");
  }
  setClass(t, i) {
    for (const a of t.split(",")) {
      const r = this.vertices.get(a);
      r && r.classes.push(i);
      const n = this.edges.find((d) => d.id === a);
      n && n.classes.push(i);
      const c = this.subGraphLookup.get(a);
      c && c.classes.push(i);
    }
  }
  setTooltip(t, i) {
    if (i !== void 0) {
      i = this.sanitizeText(i);
      for (const a of t.split(",")) this.tooltips.set(this.version === "gen-1" ? this.lookUpDomId(a) : a, i);
    }
  }
  setClickFun(t, i, a) {
    if (gt().securityLevel !== "loose" || i === void 0) return;
    let r = [];
    if (typeof a == "string") {
      r = a.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);
      for (let c = 0; c < r.length; c++) {
        let d = r[c].trim();
        d.startsWith('"') && d.endsWith('"') && (d = d.substr(1, d.length - 2)), r[c] = d;
      }
    }
    r.length === 0 && r.push(t);
    const n = this.vertices.get(t);
    n && (n.haveCallback = !0, this.funs.push(() => {
      const c = this.lookUpDomId(t), d = document.querySelector(`[id="${c}"]`);
      d !== null && d.addEventListener("click", () => {
        n1.runFunc(i, ...r);
      }, !1);
    }));
  }
  setLink(t, i, a) {
    t.split(",").forEach((r) => {
      const n = this.vertices.get(r);
      n !== void 0 && (n.link = n1.formatUrl(i, this.config), n.linkTarget = a);
    }), this.setClass(t, "clickable");
  }
  getTooltip(t) {
    return this.tooltips.get(t);
  }
  setClickEvent(t, i, a) {
    t.split(",").forEach((r) => {
      this.setClickFun(r, i, a);
    }), this.setClass(t, "clickable");
  }
  bindFunctions(t) {
    this.funs.forEach((i) => {
      i(t);
    });
  }
  getDirection() {
    return this.direction?.trim();
  }
  getVertices() {
    return this.vertices;
  }
  getEdges() {
    return this.edges;
  }
  getClasses() {
    return this.classes;
  }
  setupToolTips(t) {
    const i = $e();
    r1(t).select("svg").selectAll("g.node").on("mouseover", (a) => {
      const r = r1(a.currentTarget), n = r.attr("title");
      if (n === null) return;
      const c = a.currentTarget?.getBoundingClientRect();
      i.transition().duration(200).style("opacity", ".9"), i.text(r.attr("title")).style("left", window.scrollX + c.left + (c.right - c.left) / 2 + "px").style("top", window.scrollY + c.bottom + "px"), i.html(Ae.sanitize(n)), r.classed("hover", !0);
    }).on("mouseout", (a) => {
      i.transition().duration(500).style("opacity", 0), r1(a.currentTarget).classed("hover", !1);
    });
  }
  clear(t = "gen-2") {
    this.vertices = /* @__PURE__ */ new Map(), this.classes = /* @__PURE__ */ new Map(), this.edges = [], this.funs = [this.setupToolTips.bind(this)], this.diagramId = "", this.subGraphs = [], this.subGraphLookup = /* @__PURE__ */ new Map(), this.droppedSubGraphMembers = [], this.subCount = 0, this.tooltips = /* @__PURE__ */ new Map(), this.firstGraphFlag = !0, this.version = t, this.config = gt(), me();
  }
  setGen(t) {
    this.version = t || "gen-2";
  }
  defaultStyle() {
    return "fill:#ffa;stroke: #f66; stroke-width: 3px; stroke-dasharray: 5, 5;fill:#ffa;stroke: #666;";
  }
  addSubGraph(t, i, a) {
    let r = t.text.trim(), n = a.text;
    t === a && /\s/.exec(a.text) && (r = void 0);
    const c = (/* @__PURE__ */ f((g) => {
      const y = {
        boolean: {},
        number: {},
        string: {}
      }, F = [];
      let B;
      return {
        nodeList: g.filter(function(z) {
          const tt = typeof z;
          return z.stmt && z.stmt === "dir" ? (B = z.value, !1) : z.trim() === "" ? !1 : tt in y ? y[tt].hasOwnProperty(z) ? !1 : y[tt][z] = !0 : F.includes(z) ? !1 : F.push(z);
        }),
        dir: B
      };
    }, "uniq"))(i.flat()), d = c.nodeList;
    let b = c.dir;
    const h = gt().flowchart ?? {};
    if (b = b ?? (h.inheritDir ? this.getDirection() ?? gt().direction ?? void 0 : void 0), this.version === "gen-1") for (let g = 0; g < d.length; g++) d[g] = this.lookUpDomId(d[g]);
    r = r ?? "subGraph" + this.subCount, n = n || "", n = this.sanitizeText(n), this.subCount = this.subCount + 1;
    const T = {
      id: r,
      nodes: d,
      title: n.trim(),
      classes: [],
      dir: b,
      labelType: this.sanitizeNodeLabelType(a?.type)
    };
    J.info("Adding", T.id, T.nodes, T.dir);
    const _ = this.makeUniq(T, this.subGraphs).nodes;
    this.recordDroppedMembers(T, _), T.nodes = _.filter((g) => g !== r);
    const L = this.subGraphs.find((g) => g.id === r);
    return L ? L.nodes.push(...T.nodes) : this.subGraphs.push(T), this.subGraphLookup.set(r, L ?? T), r;
  }
  recordDroppedMembers(t, i) {
    const a = new Set(i);
    for (const r of t.nodes) {
      if (a.has(r) || r === t.id) continue;
      const n = this.subGraphs.find((c) => c.nodes.includes(r));
      n && n.id !== t.id && !this.isNestedIn(n.id, t) && this.droppedSubGraphMembers.push({
        node: r,
        keptBy: n.id,
        droppedFrom: t.id
      });
    }
  }
  isNestedIn(t, i) {
    const a = /* @__PURE__ */ new Set();
    let r = t;
    for (; r !== void 0 && !a.has(r); ) {
      if (i.nodes.includes(r)) return !0;
      a.add(r);
      const n = r;
      r = this.subGraphs.find((c) => c.nodes.includes(n))?.id;
    }
    return !1;
  }
  getPosForId(t) {
    for (const [i, a] of this.subGraphs.entries()) if (a.id === t) return i;
    return -1;
  }
  indexNodes2(t, i) {
    const a = this.subGraphs[i].nodes;
    if (this.secCount = this.secCount + 1, this.secCount > 2e3) return {
      result: !1,
      count: 0
    };
    if (this.posCrossRef[this.secCount] = i, this.subGraphs[i].id === t) return {
      result: !0,
      count: 0
    };
    let r = 0, n = 1;
    for (; r < a.length; ) {
      const c = this.getPosForId(a[r]);
      if (c >= 0) {
        const d = this.indexNodes2(t, c);
        if (d.result) return {
          result: !0,
          count: n + d.count
        };
        n = n + d.count;
      }
      r = r + 1;
    }
    return {
      result: !1,
      count: n
    };
  }
  getDepthFirstPos(t) {
    return this.posCrossRef[t];
  }
  indexNodes() {
    this.secCount = -1, this.subGraphs.length > 0 && this.indexNodes2("none", this.subGraphs.length - 1);
  }
  getSubGraphs() {
    return this.subGraphs;
  }
  firstGraph() {
    return this.firstGraphFlag ? (this.firstGraphFlag = !1, !0) : !1;
  }
  destructStartLink(t) {
    let i = t.trim(), a = "arrow_open";
    switch (i[0]) {
      case "<":
        a = "arrow_point", i = i.slice(1);
        break;
      case "x":
        a = "arrow_cross", i = i.slice(1);
        break;
      case "o":
        a = "arrow_circle", i = i.slice(1);
    }
    let r = "normal";
    return i.includes("=") && (r = "thick"), i.includes(".") && (r = "dotted"), {
      type: a,
      stroke: r
    };
  }
  countChar(t, i) {
    const a = i.length;
    let r = 0;
    for (let n = 0; n < a; ++n) i[n] === t && ++r;
    return r;
  }
  destructEndLink(t) {
    const i = t.trim();
    let a = i.slice(0, -1), r = "arrow_open";
    switch (i.slice(-1)) {
      case "x":
        r = "arrow_cross", i.startsWith("x") && (r = "double_" + r, a = a.slice(1));
        break;
      case ">":
        r = "arrow_point", i.startsWith("<") && (r = "double_" + r, a = a.slice(1));
        break;
      case "o":
        r = "arrow_circle", i.startsWith("o") && (r = "double_" + r, a = a.slice(1));
    }
    let n = "normal", c = a.length - 1;
    a.startsWith("=") && (n = "thick"), a.startsWith("~") && (n = "invisible");
    const d = this.countChar(".", a);
    return d && (n = "dotted", c = d), {
      type: r,
      stroke: n,
      length: c
    };
  }
  destructLink(t, i) {
    const a = this.destructEndLink(t);
    let r;
    if (i) {
      if (r = this.destructStartLink(i), r.stroke !== a.stroke) return {
        type: "INVALID",
        stroke: "INVALID"
      };
      if (r.type === "arrow_open") r.type = a.type;
      else {
        if (r.type !== a.type) return {
          type: "INVALID",
          stroke: "INVALID"
        };
        r.type = "double_" + r.type;
      }
      return r.type === "double_arrow" && (r.type = "double_arrow_point"), r.length = a.length, r;
    }
    return a;
  }
  exists(t, i) {
    for (const a of t) if (a.nodes.includes(i)) return !0;
    return !1;
  }
  makeUniq(t, i) {
    const a = [];
    return t.nodes.forEach((r, n) => {
      this.exists(i, r) || a.push(t.nodes[n]);
    }), { nodes: a };
  }
  getTypeFromVertex(t) {
    if (t.img) return "imageSquare";
    if (t.icon)
      return t.form === "circle" ? "iconCircle" : t.form === "square" ? "iconSquare" : t.form === "rounded" ? "iconRounded" : "icon";
    switch (t.type) {
      case "square":
      case void 0:
        return "squareRect";
      case "round":
        return "roundedRect";
      case "ellipse":
        return "ellipse";
      default:
        return t.type;
    }
  }
  findNode(t, i) {
    return t.find((a) => a.id === i);
  }
  destructEdgeType(t) {
    let i = "none", a = "arrow_point";
    switch (t) {
      case "arrow_point":
      case "arrow_circle":
      case "arrow_cross":
        a = t;
        break;
      case "double_arrow_point":
      case "double_arrow_circle":
      case "double_arrow_cross":
        i = t.replace("double_", ""), a = i;
    }
    return {
      arrowTypeStart: i,
      arrowTypeEnd: a
    };
  }
  addNodeFromVertex(t, i, a, r, n, c) {
    const d = a.get(t.id), b = r.get(t.id) ?? !1, h = this.findNode(i, t.id);
    if (h)
      h.cssStyles = t.styles, h.cssCompiledStyles = this.getCompiledStyles(t.classes), h.cssClasses = t.classes.join(" ");
    else {
      const T = {
        id: t.id,
        label: t.text,
        labelType: t.labelType,
        labelStyle: "",
        parentId: d,
        padding: n.flowchart?.padding || 8,
        cssStyles: t.styles,
        cssCompiledStyles: this.getCompiledStyles([
          "default",
          "node",
          ...t.classes
        ]),
        cssClasses: "default " + t.classes.join(" "),
        dir: t.dir,
        domId: t.domId,
        look: c,
        link: t.link,
        linkTarget: t.linkTarget,
        tooltip: this.getTooltip(t.id),
        icon: t.icon,
        pos: t.pos,
        img: t.img,
        assetWidth: t.assetWidth,
        assetHeight: t.assetHeight,
        constraint: t.constraint,
        metadata: o1(t.metadata)
      };
      b ? i.push({
        ...T,
        isGroup: !0,
        shape: "rect"
      }) : i.push({
        ...T,
        isGroup: !1,
        shape: this.getTypeFromVertex(t),
        minWidth: n.flowchart?.minNodeWidth
      });
    }
  }
  getCompiledStyles(t) {
    let i = [];
    for (const a of t) {
      const r = this.classes.get(a);
      r?.styles && (i = [...i, ...r.styles ?? []].map((n) => n.trim())), r?.textStyles && (i = [...i, ...r.textStyles ?? []].map((n) => n.trim()));
    }
    return i;
  }
  getData() {
    const t = gt(), i = [], a = [], r = this.getSubGraphs(), n = /* @__PURE__ */ new Map(), c = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Map();
    for (let u = r.length - 1; u >= 0; u--) {
      const p = r[u];
      for (const A of p.nodes) this.subGraphLookup.has(A) && !Y1(A, p.id, (m) => d.get(m)) && d.set(A, p.id);
    }
    const b = /* @__PURE__ */ new Map(), h = /* @__PURE__ */ new Map();
    for (const u of r) {
      const p = d.get(u.id);
      p !== void 0 && h.set(p, [...h.get(p) ?? [], u.id]);
    }
    let T = 0;
    const _ = /* @__PURE__ */ f((u) => {
      b.set(u, T++);
      for (const p of h.get(u) ?? []) _(p);
    }, "walk");
    for (const u of r) d.has(u.id) || _(u.id);
    const L = /* @__PURE__ */ f((u) => this.subGraphLookup.get(u)?.metadata?.view === "collapsed", "isCollapsed"), g = /* @__PURE__ */ f((u) => {
      let p;
      const A = /* @__PURE__ */ new Set();
      let m = u;
      for (; m !== void 0 && !A.has(m); )
        A.add(m), L(m) && (p = m), m = d.get(m);
      return p;
    }, "outermostCollapsed"), y = /* @__PURE__ */ new Set(), F = /* @__PURE__ */ new Map();
    for (const u of r) {
      const p = g(u.id);
      if (p !== void 0) {
        u.id !== p && (y.add(u.id), F.set(u.id, p));
        for (const A of u.nodes)
          A !== p && (this.subGraphLookup.has(A) && d.get(A) !== u.id || (y.add(A), F.set(A, p)));
      }
    }
    for (let u = r.length - 1; u >= 0; u--) {
      const p = r[u];
      if (!y.has(p.id)) {
        p.nodes.length > 0 && c.set(p.id, !0);
        for (const A of p.nodes) Y1(A, p.id, (m) => n.get(m)) || n.set(A, p.id);
      }
    }
    for (let u = r.length - 1; u >= 0; u--) {
      const p = r[u];
      y.has(p.id) || (p.metadata?.view === "collapsed" ? i.push({
        id: p.id,
        label: p.title,
        labelStyle: "",
        labelType: p.labelType,
        parentId: n.get(p.id),
        padding: 8,
        cssCompiledStyles: this.getCompiledStyles(p.classes),
        cssClasses: p.classes.join(" "),
        shape: "collapsedGroup",
        dir: p.dir,
        isGroup: !1,
        look: t.look,
        colorIndex: b.get(p.id)
      }) : i.push({
        id: p.id,
        label: p.title,
        labelStyle: "",
        labelType: p.labelType,
        parentId: n.get(p.id),
        padding: 8,
        cssCompiledStyles: this.getCompiledStyles(p.classes),
        cssClasses: p.classes.join(" "),
        shape: "rect",
        dir: p.dir,
        isGroup: !0,
        look: t.look,
        colorIndex: b.get(p.id),
        metadata: o1(p.metadata, !0)
      }));
    }
    this.getVertices().forEach((u) => {
      y.has(u.id) || this.addNodeFromVertex(u, i, n, c, t, t.look || "classic");
    });
    const B = this.getEdges(), z = B.reduce((u, p) => s1(p) ? Math.max(u, p.step) : u, 0), tt = Ee(t.flowchart?.stepDuration), Et = t.flowchart?.stepNumbers === !0 ? { showStepNumber: !0 } : {};
    return B.forEach((u, p) => {
      const { arrowTypeStart: A, arrowTypeEnd: m } = this.destructEdgeType(u.type), N = [...B.defaultStyle ?? []], R = F.get(u.start) ?? u.start, G = F.get(u.end) ?? u.end;
      if (R === G && (F.has(u.start) || F.has(u.end))) return;
      u.style && N.push(...u.style);
      const M = {
        id: i1(R, G, {
          counter: p,
          prefix: "L"
        }, u.id),
        isUserDefinedId: u.isUserDefinedId,
        start: R,
        end: G,
        type: u.type ?? "normal",
        label: u.text,
        labelType: u.labelType,
        labelpos: "c",
        thickness: u.stroke,
        minlen: u.length,
        classes: u?.stroke === "invisible" ? "" : "edge-thickness-normal edge-pattern-solid flowchart-link",
        arrowTypeStart: u?.stroke === "invisible" || u?.type === "arrow_open" ? "none" : A,
        arrowTypeEnd: u?.stroke === "invisible" || u?.type === "arrow_open" ? "none" : m,
        arrowheadStyle: "fill: #333",
        cssCompiledStyles: this.getCompiledStyles(u.classes),
        labelStyle: N,
        style: N,
        pattern: u.stroke,
        look: t.look,
        animate: u.animate,
        animation: u.animation,
        ...s1(u) ? {
          step: u.step,
          stepCount: z,
          stepDuration: tt,
          ...Et
        } : {},
        curve: u.interpolate || this.edges.defaultInterpolate || t.flowchart?.curve
      };
      a.push(M);
    }), {
      nodes: i,
      edges: a,
      other: this.droppedSubGraphMembers.length > 0 ? { droppedSubGraphMembers: [...this.droppedSubGraphMembers] } : {},
      config: t
    };
  }
  validate() {
    if (gt().layout !== "grid") return;
    const t = [...this.vertices.values(), ...this.subGraphs];
    Se(void 0, t);
    for (const i of t) {
      const a = this.subGraphLookup.has(i.id);
      for (const r of Object.keys(i.metadata ?? {}))
        we.has(r) || a && r === "algorithm" || J.warn(`Unknown metadata key "${r}" on ${a ? "subgraph" : "node"} "${i.id}" with grid layout.`);
    }
  }
  defaultConfig() {
    return Ce.flowchart;
  }
}, f(a1, "FlowDB"), a1), Ne = {
  getClasses: /* @__PURE__ */ f(function(t, i) {
    return i.db.getClasses();
  }, "getClasses"),
  draw: /* @__PURE__ */ f(async function(t, i, a, r) {
    J.info("REF0:"), J.info("Drawing state diagram (v2)", i);
    const { securityLevel: n, flowchart: c, layout: d } = gt();
    r.db.setDiagramId(i), J.debug("Before getData: ");
    const b = r.db.getData();
    J.debug("Data: ", b);
    const h = re(i, n), T = r.db.getDirection();
    b.type = r.type, b.layoutAlgorithm = oe(d), b.direction = T, b.nodeSpacing = c?.nodeSpacing || 50, b.rankSpacing = c?.rankSpacing || 50, b.markers = [
      "point",
      "circle",
      "cross"
    ], b.diagramId = i, J.debug("REF1:", b), await ue(b, h);
    const _ = b.config.flowchart?.diagramPadding ?? 8;
    n1.insertTitle(h, "flowchartTitleText", c?.titleTopMargin || 0, r.db.getDiagramTitle()), ae(h, _, "flowchart", c?.useMaxWidth || !1);
  }, "draw")
}, u1 = (function() {
  var t = /* @__PURE__ */ f(function(l, x, k, o) {
    for (k = k || {}, o = l.length; o--; k[l[o]] = x) ;
    return k;
  }, "o"), i = [1, 4], a = [1, 3], r = [1, 5], n = [
    1,
    8,
    9,
    10,
    11,
    27,
    34,
    36,
    38,
    45,
    61,
    85,
    86,
    87,
    88,
    89,
    90,
    103,
    106,
    107,
    110,
    112,
    115,
    116,
    117,
    122,
    123,
    124,
    125,
    126
  ], c = [2, 2], d = [1, 13], b = [1, 14], h = [1, 15], T = [1, 16], _ = [1, 23], L = [1, 25], g = [1, 26], y = [1, 27], F = [1, 51], B = [1, 50], z = [1, 30], tt = [1, 31], Et = [1, 32], u = [1, 33], p = [1, 34], A = [1, 46], m = [1, 48], N = [1, 44], R = [1, 49], G = [1, 45], M = [1, 52], P = [1, 47], U = [1, 53], V = [1, 54], Mt = [1, 35], Ot = [1, 36], Pt = [1, 37], Ut = [1, 38], Vt = [1, 39], kt = [1, 59], v = [
    1,
    8,
    9,
    10,
    11,
    27,
    32,
    34,
    36,
    38,
    45,
    61,
    85,
    86,
    87,
    88,
    89,
    90,
    103,
    106,
    107,
    110,
    112,
    115,
    116,
    117,
    122,
    123,
    124,
    125,
    126
  ], st = [1, 63], it = [1, 62], rt = [1, 64], ft = [
    8,
    9,
    11,
    76,
    78,
    79
  ], l1 = [1, 80], Xt = [1, 81], St = [1, 95], Ct = [1, 100], Dt = [1, 99], xt = [1, 96], Tt = [1, 92], Ft = [1, 98], _t = [1, 94], vt = [1, 101], $t = [1, 97], Bt = [1, 102], wt = [1, 93], yt = [
    8,
    9,
    10,
    11,
    40,
    76,
    78,
    79
  ], j = [
    8,
    9,
    10,
    11,
    40,
    47,
    76,
    78,
    79
  ], H = [
    8,
    9,
    10,
    11,
    29,
    40,
    45,
    47,
    49,
    51,
    53,
    55,
    57,
    59,
    61,
    64,
    66,
    68,
    69,
    71,
    76,
    78,
    79,
    90,
    103,
    106,
    107,
    110,
    112,
    115,
    116,
    117
  ], c1 = [
    8,
    9,
    11,
    45,
    61,
    76,
    78,
    79,
    90,
    103,
    106,
    107,
    110,
    112,
    115,
    116,
    117
  ], h1 = [2, 26], Lt = [
    45,
    61,
    90,
    103,
    106,
    107,
    110,
    112,
    115,
    116,
    117
  ], d1 = [1, 126], p1 = [1, 127], Wt = [1, 129], jt = [1, 128], g1 = [
    45,
    61,
    63,
    75,
    90,
    103,
    106,
    107,
    110,
    112,
    115,
    116,
    117
  ], f1 = [1, 138], b1 = [1, 152], k1 = [1, 153], y1 = [1, 154], A1 = [1, 155], m1 = [1, 140], E1 = [1, 142], S1 = [1, 146], C1 = [1, 147], D1 = [1, 148], x1 = [1, 149], T1 = [1, 150], F1 = [1, 151], _1 = [1, 156], v1 = [1, 157], $1 = [1, 136], B1 = [1, 137], w1 = [1, 144], L1 = [1, 139], I1 = [1, 143], N1 = [1, 141], Ht = [
    8,
    9,
    10,
    11,
    27,
    32,
    34,
    36,
    38,
    45,
    61,
    85,
    86,
    87,
    88,
    89,
    90,
    103,
    106,
    107,
    110,
    112,
    115,
    116,
    117,
    122,
    123,
    124,
    125,
    126
  ], R1 = [1, 159], G1 = [
    8,
    9,
    10,
    11,
    76,
    78,
    79
  ], M1 = [1, 160], O1 = [1, 162], I = [
    8,
    9,
    11
  ], Q = [
    8,
    9,
    10,
    11,
    14,
    45,
    61,
    90,
    106,
    107,
    110,
    112,
    115,
    116,
    117
  ], E = [1, 182], Y = [1, 178], K = [1, 179], S = [1, 183], C = [1, 180], D = [1, 181], It = [
    78,
    117,
    120
  ], $ = [
    8,
    9,
    10,
    11,
    12,
    14,
    27,
    29,
    32,
    45,
    61,
    76,
    85,
    86,
    87,
    88,
    89,
    90,
    91,
    106,
    110,
    112,
    115,
    116,
    117
  ], P1 = [10, 107], bt = [
    31,
    50,
    52,
    54,
    56,
    58,
    63,
    65,
    67,
    68,
    70,
    72,
    117,
    118,
    119
  ], at = [1, 253], nt = [1, 251], ot = [1, 255], ut = [1, 249], lt = [1, 250], ct = [1, 252], ht = [1, 254], dt = [1, 256], Nt = [1, 273], U1 = [
    8,
    9,
    11,
    107
  ], et = [
    8,
    9,
    10,
    11,
    61,
    85,
    106,
    107,
    110,
    111,
    112,
    113
  ], Qt = {
    trace: /* @__PURE__ */ f(function() {
    }, "trace"),
    yy: {},
    symbols_: {
      error: 2,
      start: 3,
      graphConfig: 4,
      document: 5,
      line: 6,
      statement: 7,
      SEMI: 8,
      NEWLINE: 9,
      SPACE: 10,
      EOF: 11,
      GRAPH: 12,
      NODIR: 13,
      DIR: 14,
      FirstStmtSeparator: 15,
      ending: 16,
      endToken: 17,
      spaceList: 18,
      spaceListNewline: 19,
      vertexStatement: 20,
      separator: 21,
      styleStatement: 22,
      linkStyleStatement: 23,
      classDefStatement: 24,
      classStatement: 25,
      clickStatement: 26,
      subgraph: 27,
      textNoTags: 28,
      SQS: 29,
      text: 30,
      SQE: 31,
      end: 32,
      direction: 33,
      acc_title: 34,
      acc_title_value: 35,
      acc_descr: 36,
      acc_descr_value: 37,
      acc_descr_multiline_value: 38,
      shapeData: 39,
      SHAPE_DATA: 40,
      withShape: 41,
      node: 42,
      link: 43,
      styledVertex: 44,
      AMP: 45,
      vertex: 46,
      STYLE_SEPARATOR: 47,
      idString: 48,
      DOUBLECIRCLESTART: 49,
      DOUBLECIRCLEEND: 50,
      PS: 51,
      PE: 52,
      "(-": 53,
      "-)": 54,
      STADIUMSTART: 55,
      STADIUMEND: 56,
      SUBROUTINESTART: 57,
      SUBROUTINEEND: 58,
      VERTEX_WITH_PROPS_START: 59,
      "NODE_STRING[field]": 60,
      COLON: 61,
      "NODE_STRING[value]": 62,
      PIPE: 63,
      CYLINDERSTART: 64,
      CYLINDEREND: 65,
      DIAMOND_START: 66,
      DIAMOND_STOP: 67,
      TAGEND: 68,
      TRAPSTART: 69,
      TRAPEND: 70,
      INVTRAPSTART: 71,
      INVTRAPEND: 72,
      linkStatement: 73,
      arrowText: 74,
      TESTSTR: 75,
      START_LINK: 76,
      edgeText: 77,
      LINK: 78,
      LINK_ID: 79,
      edgeTextToken: 80,
      STR: 81,
      MD_STR: 82,
      textToken: 83,
      keywords: 84,
      STYLE: 85,
      LINKSTYLE: 86,
      CLASSDEF: 87,
      CLASS: 88,
      CLICK: 89,
      DOWN: 90,
      UP: 91,
      textNoTagsToken: 92,
      stylesOpt: 93,
      "idString[vertex]": 94,
      "idString[class]": 95,
      CALLBACKNAME: 96,
      CALLBACKARGS: 97,
      HREF: 98,
      LINK_TARGET: 99,
      "STR[link]": 100,
      "STR[tooltip]": 101,
      alphaNum: 102,
      DEFAULT: 103,
      numList: 104,
      INTERPOLATE: 105,
      NUM: 106,
      COMMA: 107,
      style: 108,
      styleComponent: 109,
      NODE_STRING: 110,
      UNIT: 111,
      BRKT: 112,
      PCT: 113,
      idStringToken: 114,
      MINUS: 115,
      MULT: 116,
      UNICODE_TEXT: 117,
      TEXT: 118,
      TAGSTART: 119,
      EDGE_TEXT: 120,
      alphaNumToken: 121,
      direction_tb: 122,
      direction_bt: 123,
      direction_rl: 124,
      direction_lr: 125,
      direction_td: 126,
      $accept: 0,
      $end: 1
    },
    terminals_: {
      2: "error",
      8: "SEMI",
      9: "NEWLINE",
      10: "SPACE",
      11: "EOF",
      12: "GRAPH",
      13: "NODIR",
      14: "DIR",
      27: "subgraph",
      29: "SQS",
      31: "SQE",
      32: "end",
      34: "acc_title",
      35: "acc_title_value",
      36: "acc_descr",
      37: "acc_descr_value",
      38: "acc_descr_multiline_value",
      40: "SHAPE_DATA",
      45: "AMP",
      47: "STYLE_SEPARATOR",
      49: "DOUBLECIRCLESTART",
      50: "DOUBLECIRCLEEND",
      51: "PS",
      52: "PE",
      53: "(-",
      54: "-)",
      55: "STADIUMSTART",
      56: "STADIUMEND",
      57: "SUBROUTINESTART",
      58: "SUBROUTINEEND",
      59: "VERTEX_WITH_PROPS_START",
      60: "NODE_STRING[field]",
      61: "COLON",
      62: "NODE_STRING[value]",
      63: "PIPE",
      64: "CYLINDERSTART",
      65: "CYLINDEREND",
      66: "DIAMOND_START",
      67: "DIAMOND_STOP",
      68: "TAGEND",
      69: "TRAPSTART",
      70: "TRAPEND",
      71: "INVTRAPSTART",
      72: "INVTRAPEND",
      75: "TESTSTR",
      76: "START_LINK",
      78: "LINK",
      79: "LINK_ID",
      81: "STR",
      82: "MD_STR",
      85: "STYLE",
      86: "LINKSTYLE",
      87: "CLASSDEF",
      88: "CLASS",
      89: "CLICK",
      90: "DOWN",
      91: "UP",
      94: "idString[vertex]",
      95: "idString[class]",
      96: "CALLBACKNAME",
      97: "CALLBACKARGS",
      98: "HREF",
      99: "LINK_TARGET",
      100: "STR[link]",
      101: "STR[tooltip]",
      103: "DEFAULT",
      105: "INTERPOLATE",
      106: "NUM",
      107: "COMMA",
      110: "NODE_STRING",
      111: "UNIT",
      112: "BRKT",
      113: "PCT",
      115: "MINUS",
      116: "MULT",
      117: "UNICODE_TEXT",
      118: "TEXT",
      119: "TAGSTART",
      120: "EDGE_TEXT",
      122: "direction_tb",
      123: "direction_bt",
      124: "direction_rl",
      125: "direction_lr",
      126: "direction_td"
    },
    productions_: [
      0,
      [3, 2],
      [5, 0],
      [5, 2],
      [6, 1],
      [6, 1],
      [6, 1],
      [6, 1],
      [6, 1],
      [4, 2],
      [4, 2],
      [4, 2],
      [4, 3],
      [16, 2],
      [16, 1],
      [17, 1],
      [17, 1],
      [17, 1],
      [15, 1],
      [15, 1],
      [15, 2],
      [19, 2],
      [19, 2],
      [19, 1],
      [19, 1],
      [18, 2],
      [18, 1],
      [7, 2],
      [7, 2],
      [7, 2],
      [7, 2],
      [7, 2],
      [7, 2],
      [7, 9],
      [7, 6],
      [7, 4],
      [7, 1],
      [7, 2],
      [7, 2],
      [7, 1],
      [21, 1],
      [21, 1],
      [21, 1],
      [39, 2],
      [39, 1],
      [41, 2],
      [41, 3],
      [20, 3],
      [20, 4],
      [20, 3],
      [20, 4],
      [20, 2],
      [20, 1],
      [20, 2],
      [20, 1],
      [42, 1],
      [42, 5],
      [42, 5],
      [44, 1],
      [44, 3],
      [46, 4],
      [46, 4],
      [46, 6],
      [46, 4],
      [46, 4],
      [46, 4],
      [46, 8],
      [46, 4],
      [46, 4],
      [46, 4],
      [46, 6],
      [46, 4],
      [46, 4],
      [46, 4],
      [46, 4],
      [46, 4],
      [46, 1],
      [43, 2],
      [43, 3],
      [43, 3],
      [43, 1],
      [43, 3],
      [43, 4],
      [77, 1],
      [77, 2],
      [77, 1],
      [77, 1],
      [73, 1],
      [73, 2],
      [74, 3],
      [30, 1],
      [30, 2],
      [30, 1],
      [30, 1],
      [84, 1],
      [84, 1],
      [84, 1],
      [84, 1],
      [84, 1],
      [84, 1],
      [84, 1],
      [84, 1],
      [84, 1],
      [84, 1],
      [84, 1],
      [28, 1],
      [28, 2],
      [28, 1],
      [28, 1],
      [24, 5],
      [25, 5],
      [26, 2],
      [26, 4],
      [26, 3],
      [26, 5],
      [26, 3],
      [26, 5],
      [26, 5],
      [26, 7],
      [26, 2],
      [26, 4],
      [26, 2],
      [26, 4],
      [26, 4],
      [26, 6],
      [22, 5],
      [23, 5],
      [23, 5],
      [23, 9],
      [23, 9],
      [23, 7],
      [23, 7],
      [104, 1],
      [104, 3],
      [93, 1],
      [93, 3],
      [108, 1],
      [108, 2],
      [109, 1],
      [109, 1],
      [109, 1],
      [109, 1],
      [109, 1],
      [109, 1],
      [109, 1],
      [109, 1],
      [114, 1],
      [114, 1],
      [114, 1],
      [114, 1],
      [114, 1],
      [114, 1],
      [114, 1],
      [114, 1],
      [114, 1],
      [114, 1],
      [114, 1],
      [83, 1],
      [83, 1],
      [83, 1],
      [83, 1],
      [92, 1],
      [92, 1],
      [92, 1],
      [92, 1],
      [92, 1],
      [92, 1],
      [92, 1],
      [92, 1],
      [92, 1],
      [92, 1],
      [92, 1],
      [80, 1],
      [80, 1],
      [121, 1],
      [121, 1],
      [121, 1],
      [121, 1],
      [121, 1],
      [121, 1],
      [121, 1],
      [121, 1],
      [121, 1],
      [121, 1],
      [121, 1],
      [48, 1],
      [48, 2],
      [102, 1],
      [102, 2],
      [33, 1],
      [33, 1],
      [33, 1],
      [33, 1],
      [33, 1]
    ],
    performAction: /* @__PURE__ */ f(function(l, x, k, o, w, e, Gt) {
      var s = e.length - 1;
      switch (w) {
        case 2:
          this.$ = [];
          break;
        case 3:
          (!Array.isArray(e[s]) || e[s].length > 0) && e[s - 1].push(e[s]), this.$ = e[s - 1];
          break;
        case 4:
        case 187:
          this.$ = e[s];
          break;
        case 11:
          o.setDirection("TB"), this.$ = "TB";
          break;
        case 12:
          o.setDirection(e[s - 1]), this.$ = e[s - 1];
          break;
        case 27:
          this.$ = e[s - 1].nodes;
          break;
        case 28:
        case 29:
        case 30:
        case 31:
        case 32:
          this.$ = [];
          break;
        case 33:
          this.$ = o.addSubGraph(e[s - 6], e[s - 1], e[s - 4]);
          break;
        case 34:
          this.$ = o.addSubGraph(e[s - 3], e[s - 1], e[s - 3]);
          break;
        case 35:
          this.$ = o.addSubGraph(void 0, e[s - 1], void 0);
          break;
        case 37:
          this.$ = e[s].trim(), o.setAccTitle(this.$);
          break;
        case 38:
        case 39:
          this.$ = e[s].trim(), o.setAccDescription(this.$);
          break;
        case 43:
          this.$ = e[s - 1] + e[s];
          break;
        case 44:
          this.$ = e[s];
          break;
        case 45:
          this.$ = {
            nodes: e[s - 1],
            shapeData: e[s]
          };
          break;
        case 46:
          this.$ = {
            nodes: e[s - 2],
            shapeData: e[s]
          };
          break;
        case 47:
          o.addVertex(e[s].nodes[e[s].nodes.length - 1], void 0, void 0, void 0, void 0, void 0, void 0, e[s].shapeData), o.addLink(e[s - 2].stmt, e[s].nodes, e[s - 1]), this.$ = {
            stmt: e[s].nodes,
            nodes: e[s].nodes.concat(e[s - 2].nodes)
          };
          break;
        case 48:
          o.addVertex(e[s - 1].nodes[e[s - 1].nodes.length - 1], void 0, void 0, void 0, void 0, void 0, void 0, e[s - 1].shapeData), o.addLink(e[s - 3].stmt, e[s - 1].nodes, e[s - 2]), this.$ = {
            stmt: e[s - 1].nodes,
            nodes: e[s - 1].nodes.concat(e[s - 3].nodes)
          };
          break;
        case 49:
          o.addLink(e[s - 2].stmt, e[s], e[s - 1]), this.$ = {
            stmt: e[s],
            nodes: e[s].concat(e[s - 2].nodes)
          };
          break;
        case 50:
          o.addLink(e[s - 3].stmt, e[s - 1], e[s - 2]), this.$ = {
            stmt: e[s - 1],
            nodes: e[s - 1].concat(e[s - 3].nodes)
          };
          break;
        case 51:
          this.$ = {
            stmt: e[s - 1],
            nodes: e[s - 1]
          };
          break;
        case 52:
          o.addVertex(e[s].nodes[e[s].nodes.length - 1], void 0, void 0, void 0, void 0, void 0, void 0, e[s].shapeData), this.$ = {
            stmt: e[s].nodes,
            nodes: e[s].nodes,
            shapeData: e[s].shapeData
          };
          break;
        case 53:
          o.addVertex(e[s - 1].nodes[e[s - 1].nodes.length - 1], void 0, void 0, void 0, void 0, void 0, void 0, e[s - 1].shapeData), this.$ = {
            stmt: e[s - 1].nodes,
            nodes: e[s - 1].nodes,
            shapeData: e[s - 1].shapeData
          };
          break;
        case 54:
          this.$ = {
            stmt: e[s],
            nodes: e[s]
          };
          break;
        case 55:
          this.$ = [e[s]];
          break;
        case 56:
          o.addVertex(e[s - 4].nodes[e[s - 4].nodes.length - 1], void 0, void 0, void 0, void 0, void 0, void 0, e[s - 4].shapeData), this.$ = e[s - 4].nodes.concat(e[s]);
          break;
        case 57:
          this.$ = e[s - 4].concat(e[s]);
          break;
        case 58:
          this.$ = e[s];
          break;
        case 59:
          this.$ = e[s - 2], o.setClass(e[s - 2], e[s]);
          break;
        case 60:
          this.$ = e[s - 3], o.addVertex(e[s - 3], e[s - 1], "square");
          break;
        case 61:
          this.$ = e[s - 3], o.addVertex(e[s - 3], e[s - 1], "doublecircle");
          break;
        case 62:
          this.$ = e[s - 5], o.addVertex(e[s - 5], e[s - 2], "circle");
          break;
        case 63:
          this.$ = e[s - 3], o.addVertex(e[s - 3], e[s - 1], "ellipse");
          break;
        case 64:
          this.$ = e[s - 3], o.addVertex(e[s - 3], e[s - 1], "stadium");
          break;
        case 65:
          this.$ = e[s - 3], o.addVertex(e[s - 3], e[s - 1], "subroutine");
          break;
        case 66:
          this.$ = e[s - 7], o.addVertex(e[s - 7], e[s - 1], "rect", void 0, void 0, void 0, Object.fromEntries([[e[s - 5], e[s - 3]]]));
          break;
        case 67:
          this.$ = e[s - 3], o.addVertex(e[s - 3], e[s - 1], "cylinder");
          break;
        case 68:
          this.$ = e[s - 3], o.addVertex(e[s - 3], e[s - 1], "round");
          break;
        case 69:
          this.$ = e[s - 3], o.addVertex(e[s - 3], e[s - 1], "diamond");
          break;
        case 70:
          this.$ = e[s - 5], o.addVertex(e[s - 5], e[s - 2], "hexagon");
          break;
        case 71:
          this.$ = e[s - 3], o.addVertex(e[s - 3], e[s - 1], "odd");
          break;
        case 72:
          this.$ = e[s - 3], o.addVertex(e[s - 3], e[s - 1], "trapezoid");
          break;
        case 73:
          this.$ = e[s - 3], o.addVertex(e[s - 3], e[s - 1], "inv_trapezoid");
          break;
        case 74:
          this.$ = e[s - 3], o.addVertex(e[s - 3], e[s - 1], "lean_right");
          break;
        case 75:
          this.$ = e[s - 3], o.addVertex(e[s - 3], e[s - 1], "lean_left");
          break;
        case 76:
          this.$ = e[s], o.addVertex(e[s]);
          break;
        case 77:
          e[s - 1].text = e[s], this.$ = e[s - 1];
          break;
        case 78:
        case 79:
          e[s - 2].text = e[s - 1], this.$ = e[s - 2];
          break;
        case 80:
          this.$ = e[s];
          break;
        case 81:
          var O = o.destructLink(e[s], e[s - 2]);
          this.$ = {
            type: O.type,
            stroke: O.stroke,
            length: O.length,
            text: e[s - 1]
          };
          break;
        case 82:
          var O = o.destructLink(e[s], e[s - 2]);
          this.$ = {
            type: O.type,
            stroke: O.stroke,
            length: O.length,
            text: e[s - 1],
            id: e[s - 3]
          };
          break;
        case 83:
          this.$ = {
            text: e[s],
            type: "text"
          };
          break;
        case 84:
          this.$ = {
            text: e[s - 1].text + "" + e[s],
            type: e[s - 1].type
          };
          break;
        case 85:
          this.$ = {
            text: e[s],
            type: "string"
          };
          break;
        case 86:
          this.$ = {
            text: e[s],
            type: "markdown"
          };
          break;
        case 87:
          var O = o.destructLink(e[s]);
          this.$ = {
            type: O.type,
            stroke: O.stroke,
            length: O.length
          };
          break;
        case 88:
          var O = o.destructLink(e[s]);
          this.$ = {
            type: O.type,
            stroke: O.stroke,
            length: O.length,
            id: e[s - 1]
          };
          break;
        case 89:
          this.$ = e[s - 1];
          break;
        case 90:
          this.$ = {
            text: e[s],
            type: "text"
          };
          break;
        case 91:
          this.$ = {
            text: e[s - 1].text + "" + e[s],
            type: e[s - 1].type
          };
          break;
        case 92:
          this.$ = {
            text: e[s],
            type: "string"
          };
          break;
        case 93:
        case 108:
          this.$ = {
            text: e[s],
            type: "markdown"
          };
          break;
        case 105:
          this.$ = {
            text: e[s],
            type: "text"
          };
          break;
        case 106:
          this.$ = {
            text: e[s - 1].text + "" + e[s],
            type: e[s - 1].type
          };
          break;
        case 107:
          this.$ = {
            text: e[s],
            type: "text"
          };
          break;
        case 109:
          this.$ = e[s - 4], o.addClass(e[s - 2], e[s]);
          break;
        case 110:
          this.$ = e[s - 4], o.setClass(e[s - 2], e[s]);
          break;
        case 111:
        case 119:
          this.$ = e[s - 1], o.setClickEvent(e[s - 1], e[s]);
          break;
        case 112:
        case 120:
          this.$ = e[s - 3], o.setClickEvent(e[s - 3], e[s - 2]), o.setTooltip(e[s - 3], e[s]);
          break;
        case 113:
          this.$ = e[s - 2], o.setClickEvent(e[s - 2], e[s - 1], e[s]);
          break;
        case 114:
          this.$ = e[s - 4], o.setClickEvent(e[s - 4], e[s - 3], e[s - 2]), o.setTooltip(e[s - 4], e[s]);
          break;
        case 115:
          this.$ = e[s - 2], o.setLink(e[s - 2], e[s]);
          break;
        case 116:
          this.$ = e[s - 4], o.setLink(e[s - 4], e[s - 2]), o.setTooltip(e[s - 4], e[s]);
          break;
        case 117:
          this.$ = e[s - 4], o.setLink(e[s - 4], e[s - 2], e[s]);
          break;
        case 118:
          this.$ = e[s - 6], o.setLink(e[s - 6], e[s - 4], e[s]), o.setTooltip(e[s - 6], e[s - 2]);
          break;
        case 121:
          this.$ = e[s - 1], o.setLink(e[s - 1], e[s]);
          break;
        case 122:
          this.$ = e[s - 3], o.setLink(e[s - 3], e[s - 2]), o.setTooltip(e[s - 3], e[s]);
          break;
        case 123:
          this.$ = e[s - 3], o.setLink(e[s - 3], e[s - 2], e[s]);
          break;
        case 124:
          this.$ = e[s - 5], o.setLink(e[s - 5], e[s - 4], e[s]), o.setTooltip(e[s - 5], e[s - 2]);
          break;
        case 125:
          this.$ = e[s - 4], o.addVertex(e[s - 2], void 0, void 0, e[s]);
          break;
        case 126:
          this.$ = e[s - 4], o.updateLink([e[s - 2]], e[s]);
          break;
        case 127:
          this.$ = e[s - 4], o.updateLink(e[s - 2], e[s]);
          break;
        case 128:
          this.$ = e[s - 8], o.updateLinkInterpolate([e[s - 6]], e[s - 2]), o.updateLink([e[s - 6]], e[s]);
          break;
        case 129:
          this.$ = e[s - 8], o.updateLinkInterpolate(e[s - 6], e[s - 2]), o.updateLink(e[s - 6], e[s]);
          break;
        case 130:
          this.$ = e[s - 6], o.updateLinkInterpolate([e[s - 4]], e[s]);
          break;
        case 131:
          this.$ = e[s - 6], o.updateLinkInterpolate(e[s - 4], e[s]);
          break;
        case 132:
        case 134:
          this.$ = [e[s]];
          break;
        case 133:
        case 135:
          e[s - 2].push(e[s]), this.$ = e[s - 2];
          break;
        case 137:
          this.$ = e[s - 1] + e[s];
          break;
        case 185:
          this.$ = e[s];
          break;
        case 186:
          this.$ = e[s - 1] + "" + e[s];
          break;
        case 188:
          this.$ = e[s - 1] + "" + e[s];
          break;
        case 189:
          this.$ = {
            stmt: "dir",
            value: "TB"
          };
          break;
        case 190:
          this.$ = {
            stmt: "dir",
            value: "BT"
          };
          break;
        case 191:
          this.$ = {
            stmt: "dir",
            value: "RL"
          };
          break;
        case 192:
          this.$ = {
            stmt: "dir",
            value: "LR"
          };
          break;
        case 193:
          this.$ = {
            stmt: "dir",
            value: "TD"
          };
      }
    }, "anonymous"),
    table: [
      {
        3: 1,
        4: 2,
        9: i,
        10: a,
        12: r
      },
      { 1: [3] },
      t(n, c, { 5: 6 }),
      {
        4: 7,
        9: i,
        10: a,
        12: r
      },
      {
        4: 8,
        9: i,
        10: a,
        12: r
      },
      {
        13: [1, 9],
        14: [1, 10]
      },
      {
        1: [2, 1],
        6: 11,
        7: 12,
        8: d,
        9: b,
        10: h,
        11: T,
        20: 17,
        22: 18,
        23: 19,
        24: 20,
        25: 21,
        26: 22,
        27: _,
        33: 24,
        34: L,
        36: g,
        38: y,
        41: 29,
        42: 28,
        44: 40,
        45: F,
        46: 41,
        48: 42,
        61: B,
        85: z,
        86: tt,
        87: Et,
        88: u,
        89: p,
        90: A,
        103: m,
        106: N,
        107: R,
        110: G,
        112: M,
        114: 43,
        115: P,
        116: U,
        117: V,
        122: Mt,
        123: Ot,
        124: Pt,
        125: Ut,
        126: Vt
      },
      t(n, [2, 9]),
      t(n, [2, 10]),
      t(n, [2, 11]),
      {
        8: [1, 56],
        9: [1, 57],
        10: kt,
        15: 55,
        18: 58
      },
      t(v, [2, 3]),
      t(v, [2, 4]),
      t(v, [2, 5]),
      t(v, [2, 6]),
      t(v, [2, 7]),
      t(v, [2, 8]),
      {
        8: st,
        9: it,
        11: rt,
        21: 60,
        43: 61,
        73: 65,
        76: [1, 66],
        78: [1, 68],
        79: [1, 67]
      },
      {
        8: st,
        9: it,
        11: rt,
        21: 69
      },
      {
        8: st,
        9: it,
        11: rt,
        21: 70
      },
      {
        8: st,
        9: it,
        11: rt,
        21: 71
      },
      {
        8: st,
        9: it,
        11: rt,
        21: 72
      },
      {
        8: st,
        9: it,
        11: rt,
        21: 73
      },
      {
        8: st,
        9: it,
        10: [1, 74],
        11: rt,
        21: 75
      },
      t(v, [2, 36]),
      { 35: [1, 76] },
      { 37: [1, 77] },
      t(v, [2, 39]),
      t(ft, [2, 54], {
        18: 78,
        39: 79,
        10: l1,
        40: Xt
      }),
      t(ft, [2, 52], {
        18: 82,
        10: kt
      }),
      { 10: [1, 83] },
      { 10: [1, 84] },
      { 10: [1, 85] },
      { 10: [1, 86] },
      {
        14: St,
        45: Ct,
        61: Dt,
        81: [1, 90],
        90: xt,
        96: [1, 87],
        98: [1, 88],
        102: 89,
        106: Tt,
        107: Ft,
        110: _t,
        112: vt,
        115: $t,
        116: Bt,
        117: wt,
        121: 91
      },
      t(v, [2, 189]),
      t(v, [2, 190]),
      t(v, [2, 191]),
      t(v, [2, 192]),
      t(v, [2, 193]),
      t(yt, [2, 55]),
      t(yt, [2, 58], { 47: [1, 103] }),
      t(j, [2, 76], {
        114: 116,
        29: [1, 104],
        45: F,
        49: [1, 105],
        51: [1, 106],
        53: [1, 107],
        55: [1, 108],
        57: [1, 109],
        59: [1, 110],
        61: B,
        64: [1, 111],
        66: [1, 112],
        68: [1, 113],
        69: [1, 114],
        71: [1, 115],
        90: A,
        103: m,
        106: N,
        107: R,
        110: G,
        112: M,
        115: P,
        116: U,
        117: V
      }),
      t(H, [2, 185]),
      t(H, [2, 146]),
      t(H, [2, 147]),
      t(H, [2, 148]),
      t(H, [2, 149]),
      t(H, [2, 150]),
      t(H, [2, 151]),
      t(H, [2, 152]),
      t(H, [2, 153]),
      t(H, [2, 154]),
      t(H, [2, 155]),
      t(H, [2, 156]),
      t(n, [2, 12]),
      t(n, [2, 18]),
      t(n, [2, 19]),
      { 9: [1, 117] },
      t(c1, h1, {
        18: 118,
        10: kt
      }),
      t(v, [2, 27]),
      {
        41: 119,
        42: 120,
        44: 40,
        45: F,
        46: 41,
        48: 42,
        61: B,
        90: A,
        103: m,
        106: N,
        107: R,
        110: G,
        112: M,
        114: 43,
        115: P,
        116: U,
        117: V
      },
      t(v, [2, 40]),
      t(v, [2, 41]),
      t(v, [2, 42]),
      t(Lt, [2, 80], {
        74: 121,
        63: [1, 123],
        75: [1, 122]
      }),
      {
        77: 124,
        80: 125,
        81: d1,
        82: p1,
        117: Wt,
        120: jt
      },
      {
        76: [1, 130],
        78: [1, 131]
      },
      t(g1, [2, 87]),
      t(v, [2, 28]),
      t(v, [2, 29]),
      t(v, [2, 30]),
      t(v, [2, 31]),
      t(v, [2, 32]),
      {
        10: f1,
        12: b1,
        14: k1,
        27: y1,
        28: 132,
        32: A1,
        45: m1,
        61: E1,
        76: S1,
        81: [1, 134],
        82: [1, 135],
        84: 145,
        85: C1,
        86: D1,
        87: x1,
        88: T1,
        89: F1,
        90: _1,
        91: v1,
        92: 133,
        106: $1,
        110: B1,
        112: w1,
        115: L1,
        116: I1,
        117: N1
      },
      t(Ht, c, { 5: 158 }),
      t(v, [2, 37]),
      t(v, [2, 38]),
      t(ft, [2, 51], { 45: R1 }),
      t(G1, [2, 45], { 40: M1 }),
      t([
        8,
        9,
        11,
        45,
        76,
        78,
        79
      ], h1, {
        18: 118,
        39: 161,
        10: kt,
        40: Xt
      }),
      t(yt, [2, 44]),
      t(ft, [2, 53], { 45: O1 }),
      {
        45: F,
        48: 163,
        61: B,
        90: A,
        103: m,
        106: N,
        107: R,
        110: G,
        112: M,
        114: 43,
        115: P,
        116: U,
        117: V
      },
      {
        103: [1, 164],
        104: 165,
        106: [1, 166]
      },
      {
        45: F,
        48: 167,
        61: B,
        90: A,
        103: m,
        106: N,
        107: R,
        110: G,
        112: M,
        114: 43,
        115: P,
        116: U,
        117: V
      },
      {
        45: F,
        48: 168,
        61: B,
        90: A,
        103: m,
        106: N,
        107: R,
        110: G,
        112: M,
        114: 43,
        115: P,
        116: U,
        117: V
      },
      t(I, [2, 111], {
        10: [1, 169],
        97: [1, 170]
      }),
      { 81: [1, 171] },
      t(I, [2, 119], {
        121: 173,
        10: [1, 172],
        14: St,
        45: Ct,
        61: Dt,
        90: xt,
        106: Tt,
        107: Ft,
        110: _t,
        112: vt,
        115: $t,
        116: Bt,
        117: wt
      }),
      t(I, [2, 121], { 10: [1, 174] }),
      t(Q, [2, 187]),
      t(Q, [2, 174]),
      t(Q, [2, 175]),
      t(Q, [2, 176]),
      t(Q, [2, 177]),
      t(Q, [2, 178]),
      t(Q, [2, 179]),
      t(Q, [2, 180]),
      t(Q, [2, 181]),
      t(Q, [2, 182]),
      t(Q, [2, 183]),
      t(Q, [2, 184]),
      {
        45: F,
        48: 175,
        61: B,
        90: A,
        103: m,
        106: N,
        107: R,
        110: G,
        112: M,
        114: 43,
        115: P,
        116: U,
        117: V
      },
      {
        30: 176,
        68: E,
        81: Y,
        82: K,
        83: 177,
        117: S,
        118: C,
        119: D
      },
      {
        30: 184,
        68: E,
        81: Y,
        82: K,
        83: 177,
        117: S,
        118: C,
        119: D
      },
      {
        30: 186,
        51: [1, 185],
        68: E,
        81: Y,
        82: K,
        83: 177,
        117: S,
        118: C,
        119: D
      },
      {
        30: 187,
        68: E,
        81: Y,
        82: K,
        83: 177,
        117: S,
        118: C,
        119: D
      },
      {
        30: 188,
        68: E,
        81: Y,
        82: K,
        83: 177,
        117: S,
        118: C,
        119: D
      },
      {
        30: 189,
        68: E,
        81: Y,
        82: K,
        83: 177,
        117: S,
        118: C,
        119: D
      },
      { 110: [1, 190] },
      {
        30: 191,
        68: E,
        81: Y,
        82: K,
        83: 177,
        117: S,
        118: C,
        119: D
      },
      {
        30: 192,
        66: [1, 193],
        68: E,
        81: Y,
        82: K,
        83: 177,
        117: S,
        118: C,
        119: D
      },
      {
        30: 194,
        68: E,
        81: Y,
        82: K,
        83: 177,
        117: S,
        118: C,
        119: D
      },
      {
        30: 195,
        68: E,
        81: Y,
        82: K,
        83: 177,
        117: S,
        118: C,
        119: D
      },
      {
        30: 196,
        68: E,
        81: Y,
        82: K,
        83: 177,
        117: S,
        118: C,
        119: D
      },
      t(H, [2, 186]),
      t(n, [2, 20]),
      t(c1, [2, 25]),
      t(ft, [2, 47], {
        18: 197,
        10: kt
      }),
      t(ft, [2, 49], {
        39: 79,
        18: 198,
        10: l1,
        40: Xt
      }),
      t(Lt, [2, 77], { 10: [1, 199] }),
      { 10: [1, 200] },
      {
        30: 201,
        68: E,
        81: Y,
        82: K,
        83: 177,
        117: S,
        118: C,
        119: D
      },
      {
        78: [1, 202],
        80: 203,
        117: Wt,
        120: jt
      },
      t(It, [2, 83]),
      t(It, [2, 85]),
      t(It, [2, 86]),
      t(It, [2, 172]),
      t(It, [2, 173]),
      {
        77: 204,
        80: 125,
        81: d1,
        82: p1,
        117: Wt,
        120: jt
      },
      t(g1, [2, 88]),
      {
        8: st,
        9: it,
        10: f1,
        11: rt,
        12: b1,
        14: k1,
        21: 206,
        27: y1,
        29: [1, 205],
        32: A1,
        45: m1,
        61: E1,
        76: S1,
        84: 145,
        85: C1,
        86: D1,
        87: x1,
        88: T1,
        89: F1,
        90: _1,
        91: v1,
        92: 207,
        106: $1,
        110: B1,
        112: w1,
        115: L1,
        116: I1,
        117: N1
      },
      t($, [2, 105]),
      t($, [2, 107]),
      t($, [2, 108]),
      t($, [2, 161]),
      t($, [2, 162]),
      t($, [2, 163]),
      t($, [2, 164]),
      t($, [2, 165]),
      t($, [2, 166]),
      t($, [2, 167]),
      t($, [2, 168]),
      t($, [2, 169]),
      t($, [2, 170]),
      t($, [2, 171]),
      t($, [2, 94]),
      t($, [2, 95]),
      t($, [2, 96]),
      t($, [2, 97]),
      t($, [2, 98]),
      t($, [2, 99]),
      t($, [2, 100]),
      t($, [2, 101]),
      t($, [2, 102]),
      t($, [2, 103]),
      t($, [2, 104]),
      {
        6: 11,
        7: 12,
        8: d,
        9: b,
        10: h,
        11: T,
        20: 17,
        22: 18,
        23: 19,
        24: 20,
        25: 21,
        26: 22,
        27: _,
        32: [1, 208],
        33: 24,
        34: L,
        36: g,
        38: y,
        41: 29,
        42: 28,
        44: 40,
        45: F,
        46: 41,
        48: 42,
        61: B,
        85: z,
        86: tt,
        87: Et,
        88: u,
        89: p,
        90: A,
        103: m,
        106: N,
        107: R,
        110: G,
        112: M,
        114: 43,
        115: P,
        116: U,
        117: V,
        122: Mt,
        123: Ot,
        124: Pt,
        125: Ut,
        126: Vt
      },
      {
        10: kt,
        18: 209
      },
      t(yt, [2, 43]),
      t(G1, [2, 46], { 40: M1 }),
      {
        10: kt,
        18: 210
      },
      {
        10: [1, 211],
        45: F,
        61: B,
        90: A,
        103: m,
        106: N,
        107: R,
        110: G,
        112: M,
        114: 116,
        115: P,
        116: U,
        117: V
      },
      { 10: [1, 212] },
      {
        10: [1, 213],
        107: [1, 214]
      },
      t(P1, [2, 132]),
      {
        10: [1, 215],
        45: F,
        61: B,
        90: A,
        103: m,
        106: N,
        107: R,
        110: G,
        112: M,
        114: 116,
        115: P,
        116: U,
        117: V
      },
      {
        10: [1, 216],
        45: F,
        61: B,
        90: A,
        103: m,
        106: N,
        107: R,
        110: G,
        112: M,
        114: 116,
        115: P,
        116: U,
        117: V
      },
      { 81: [1, 217] },
      t(I, [2, 113], { 10: [1, 218] }),
      t(I, [2, 115], { 10: [1, 219] }),
      { 81: [1, 220] },
      t(Q, [2, 188]),
      {
        81: [1, 221],
        99: [1, 222]
      },
      t(yt, [2, 59], {
        114: 116,
        45: F,
        61: B,
        90: A,
        103: m,
        106: N,
        107: R,
        110: G,
        112: M,
        115: P,
        116: U,
        117: V
      }),
      {
        31: [1, 223],
        68: E,
        83: 224,
        117: S,
        118: C,
        119: D
      },
      t(bt, [2, 90]),
      t(bt, [2, 92]),
      t(bt, [2, 93]),
      t(bt, [2, 157]),
      t(bt, [2, 158]),
      t(bt, [2, 159]),
      t(bt, [2, 160]),
      {
        50: [1, 225],
        68: E,
        83: 224,
        117: S,
        118: C,
        119: D
      },
      {
        30: 226,
        68: E,
        81: Y,
        82: K,
        83: 177,
        117: S,
        118: C,
        119: D
      },
      {
        52: [1, 227],
        68: E,
        83: 224,
        117: S,
        118: C,
        119: D
      },
      {
        54: [1, 228],
        68: E,
        83: 224,
        117: S,
        118: C,
        119: D
      },
      {
        56: [1, 229],
        68: E,
        83: 224,
        117: S,
        118: C,
        119: D
      },
      {
        58: [1, 230],
        68: E,
        83: 224,
        117: S,
        118: C,
        119: D
      },
      { 61: [1, 231] },
      {
        65: [1, 232],
        68: E,
        83: 224,
        117: S,
        118: C,
        119: D
      },
      {
        67: [1, 233],
        68: E,
        83: 224,
        117: S,
        118: C,
        119: D
      },
      {
        30: 234,
        68: E,
        81: Y,
        82: K,
        83: 177,
        117: S,
        118: C,
        119: D
      },
      {
        31: [1, 235],
        68: E,
        83: 224,
        117: S,
        118: C,
        119: D
      },
      {
        68: E,
        70: [1, 236],
        72: [1, 237],
        83: 224,
        117: S,
        118: C,
        119: D
      },
      {
        68: E,
        70: [1, 239],
        72: [1, 238],
        83: 224,
        117: S,
        118: C,
        119: D
      },
      t(ft, [2, 48], { 45: O1 }),
      t(ft, [2, 50], { 45: R1 }),
      t(Lt, [2, 79]),
      t(Lt, [2, 78]),
      {
        63: [1, 240],
        68: E,
        83: 224,
        117: S,
        118: C,
        119: D
      },
      t(Lt, [2, 81]),
      t(It, [2, 84]),
      {
        78: [1, 241],
        80: 203,
        117: Wt,
        120: jt
      },
      {
        30: 242,
        68: E,
        81: Y,
        82: K,
        83: 177,
        117: S,
        118: C,
        119: D
      },
      t(Ht, c, { 5: 243 }),
      t($, [2, 106]),
      t(v, [2, 35]),
      {
        44: 244,
        45: F,
        46: 41,
        48: 42,
        61: B,
        90: A,
        103: m,
        106: N,
        107: R,
        110: G,
        112: M,
        114: 43,
        115: P,
        116: U,
        117: V
      },
      {
        44: 245,
        45: F,
        46: 41,
        48: 42,
        61: B,
        90: A,
        103: m,
        106: N,
        107: R,
        110: G,
        112: M,
        114: 43,
        115: P,
        116: U,
        117: V
      },
      {
        10: at,
        61: nt,
        85: ot,
        93: 246,
        106: ut,
        108: 247,
        109: 248,
        110: lt,
        111: ct,
        112: ht,
        113: dt
      },
      {
        10: at,
        61: nt,
        85: ot,
        93: 257,
        105: [1, 258],
        106: ut,
        108: 247,
        109: 248,
        110: lt,
        111: ct,
        112: ht,
        113: dt
      },
      {
        10: at,
        61: nt,
        85: ot,
        93: 259,
        105: [1, 260],
        106: ut,
        108: 247,
        109: 248,
        110: lt,
        111: ct,
        112: ht,
        113: dt
      },
      { 106: [1, 261] },
      {
        10: at,
        61: nt,
        85: ot,
        93: 262,
        106: ut,
        108: 247,
        109: 248,
        110: lt,
        111: ct,
        112: ht,
        113: dt
      },
      {
        45: F,
        48: 263,
        61: B,
        90: A,
        103: m,
        106: N,
        107: R,
        110: G,
        112: M,
        114: 43,
        115: P,
        116: U,
        117: V
      },
      t(I, [2, 112]),
      { 81: [1, 264] },
      {
        81: [1, 265],
        99: [1, 266]
      },
      t(I, [2, 120]),
      t(I, [2, 122], { 10: [1, 267] }),
      t(I, [2, 123]),
      t(j, [2, 60]),
      t(bt, [2, 91]),
      t(j, [2, 61]),
      {
        52: [1, 268],
        68: E,
        83: 224,
        117: S,
        118: C,
        119: D
      },
      t(j, [2, 68]),
      t(j, [2, 63]),
      t(j, [2, 64]),
      t(j, [2, 65]),
      { 110: [1, 269] },
      t(j, [2, 67]),
      t(j, [2, 69]),
      {
        67: [1, 270],
        68: E,
        83: 224,
        117: S,
        118: C,
        119: D
      },
      t(j, [2, 71]),
      t(j, [2, 72]),
      t(j, [2, 74]),
      t(j, [2, 73]),
      t(j, [2, 75]),
      t([
        10,
        45,
        61,
        90,
        103,
        106,
        107,
        110,
        112,
        115,
        116,
        117
      ], [2, 89]),
      t(Lt, [2, 82]),
      {
        31: [1, 271],
        68: E,
        83: 224,
        117: S,
        118: C,
        119: D
      },
      {
        6: 11,
        7: 12,
        8: d,
        9: b,
        10: h,
        11: T,
        20: 17,
        22: 18,
        23: 19,
        24: 20,
        25: 21,
        26: 22,
        27: _,
        32: [1, 272],
        33: 24,
        34: L,
        36: g,
        38: y,
        41: 29,
        42: 28,
        44: 40,
        45: F,
        46: 41,
        48: 42,
        61: B,
        85: z,
        86: tt,
        87: Et,
        88: u,
        89: p,
        90: A,
        103: m,
        106: N,
        107: R,
        110: G,
        112: M,
        114: 43,
        115: P,
        116: U,
        117: V,
        122: Mt,
        123: Ot,
        124: Pt,
        125: Ut,
        126: Vt
      },
      t(yt, [2, 57]),
      t(yt, [2, 56]),
      t(I, [2, 125], { 107: Nt }),
      t(U1, [2, 134], {
        109: 274,
        10: at,
        61: nt,
        85: ot,
        106: ut,
        110: lt,
        111: ct,
        112: ht,
        113: dt
      }),
      t(et, [2, 136]),
      t(et, [2, 138]),
      t(et, [2, 139]),
      t(et, [2, 140]),
      t(et, [2, 141]),
      t(et, [2, 142]),
      t(et, [2, 143]),
      t(et, [2, 144]),
      t(et, [2, 145]),
      t(I, [2, 126], { 107: Nt }),
      { 10: [1, 275] },
      t(I, [2, 127], { 107: Nt }),
      { 10: [1, 276] },
      t(P1, [2, 133]),
      t(I, [2, 109], { 107: Nt }),
      t(I, [2, 110], {
        114: 116,
        45: F,
        61: B,
        90: A,
        103: m,
        106: N,
        107: R,
        110: G,
        112: M,
        115: P,
        116: U,
        117: V
      }),
      t(I, [2, 114]),
      t(I, [2, 116], { 10: [1, 277] }),
      t(I, [2, 117]),
      { 99: [1, 278] },
      { 52: [1, 279] },
      { 63: [1, 280] },
      { 67: [1, 281] },
      {
        8: st,
        9: it,
        11: rt,
        21: 282
      },
      t(v, [2, 34]),
      {
        10: at,
        61: nt,
        85: ot,
        106: ut,
        108: 283,
        109: 248,
        110: lt,
        111: ct,
        112: ht,
        113: dt
      },
      t(et, [2, 137]),
      {
        14: St,
        45: Ct,
        61: Dt,
        90: xt,
        102: 284,
        106: Tt,
        107: Ft,
        110: _t,
        112: vt,
        115: $t,
        116: Bt,
        117: wt,
        121: 91
      },
      {
        14: St,
        45: Ct,
        61: Dt,
        90: xt,
        102: 285,
        106: Tt,
        107: Ft,
        110: _t,
        112: vt,
        115: $t,
        116: Bt,
        117: wt,
        121: 91
      },
      { 99: [1, 286] },
      t(I, [2, 124]),
      t(j, [2, 62]),
      {
        30: 287,
        68: E,
        81: Y,
        82: K,
        83: 177,
        117: S,
        118: C,
        119: D
      },
      t(j, [2, 70]),
      t(Ht, c, { 5: 288 }),
      t(U1, [2, 135], {
        109: 274,
        10: at,
        61: nt,
        85: ot,
        106: ut,
        110: lt,
        111: ct,
        112: ht,
        113: dt
      }),
      t(I, [2, 130], {
        121: 173,
        10: [1, 289],
        14: St,
        45: Ct,
        61: Dt,
        90: xt,
        106: Tt,
        107: Ft,
        110: _t,
        112: vt,
        115: $t,
        116: Bt,
        117: wt
      }),
      t(I, [2, 131], {
        121: 173,
        10: [1, 290],
        14: St,
        45: Ct,
        61: Dt,
        90: xt,
        106: Tt,
        107: Ft,
        110: _t,
        112: vt,
        115: $t,
        116: Bt,
        117: wt
      }),
      t(I, [2, 118]),
      {
        31: [1, 291],
        68: E,
        83: 224,
        117: S,
        118: C,
        119: D
      },
      {
        6: 11,
        7: 12,
        8: d,
        9: b,
        10: h,
        11: T,
        20: 17,
        22: 18,
        23: 19,
        24: 20,
        25: 21,
        26: 22,
        27: _,
        32: [1, 292],
        33: 24,
        34: L,
        36: g,
        38: y,
        41: 29,
        42: 28,
        44: 40,
        45: F,
        46: 41,
        48: 42,
        61: B,
        85: z,
        86: tt,
        87: Et,
        88: u,
        89: p,
        90: A,
        103: m,
        106: N,
        107: R,
        110: G,
        112: M,
        114: 43,
        115: P,
        116: U,
        117: V,
        122: Mt,
        123: Ot,
        124: Pt,
        125: Ut,
        126: Vt
      },
      {
        10: at,
        61: nt,
        85: ot,
        93: 293,
        106: ut,
        108: 247,
        109: 248,
        110: lt,
        111: ct,
        112: ht,
        113: dt
      },
      {
        10: at,
        61: nt,
        85: ot,
        93: 294,
        106: ut,
        108: 247,
        109: 248,
        110: lt,
        111: ct,
        112: ht,
        113: dt
      },
      t(j, [2, 66]),
      t(v, [2, 33]),
      t(I, [2, 128], { 107: Nt }),
      t(I, [2, 129], { 107: Nt })
    ],
    defaultActions: {},
    parseError: /* @__PURE__ */ f(function(l, x) {
      if (x.recoverable) this.trace(l);
      else {
        var k = new Error(l);
        throw k.hash = x, k;
      }
    }, "parseError"),
    parse: /* @__PURE__ */ f(function(l) {
      var x = this, k = [0], o = [], w = [null], e = [], Gt = this.table, s = "", O = 0, V1 = 0, Z1 = 0, q1 = 2, W1 = 1, J1 = e.slice.call(arguments, 1), W = Object.create(this.lexer), At = { yy: {} };
      for (var Zt in this.yy) Object.prototype.hasOwnProperty.call(this.yy, Zt) && (At.yy[Zt] = this.yy[Zt]);
      W.setInput(l, At.yy), At.yy.lexer = W, At.yy.parser = this, typeof W.yylloc > "u" && (W.yylloc = {});
      var qt = W.yylloc;
      e.push(qt);
      var te = W.options && W.options.ranges;
      typeof At.yy.parseError == "function" ? this.parseError = At.yy.parseError : this.parseError = Object.getPrototypeOf(this).parseError;
      function ee(q) {
        k.length = k.length - 2 * q, w.length = w.length - q, e.length = e.length - q;
      }
      f(ee, "popStack");
      function j1() {
        var q = o.pop() || W.lex() || W1;
        return typeof q != "number" && (q instanceof Array && (o = q, q = o.pop()), q = x.symbols_[q] || q), q;
      }
      f(j1, "lex");
      for (var X, Jt, mt, Z, t1, Rt = {}, Yt, pt, z1, Kt; ; ) {
        if (mt = k[k.length - 1], this.defaultActions[mt] ? Z = this.defaultActions[mt] : ((X === null || typeof X > "u") && (X = j1()), Z = Gt[mt] && Gt[mt][X]), typeof Z > "u" || !Z.length || !Z[0]) {
          var e1 = "";
          Kt = [];
          for (Yt in Gt[mt]) this.terminals_[Yt] && Yt > q1 && Kt.push("'" + this.terminals_[Yt] + "'");
          W.showPosition ? e1 = "Parse error on line " + (O + 1) + `:
` + W.showPosition() + `
Expecting ` + Kt.join(", ") + ", got '" + (this.terminals_[X] || X) + "'" : e1 = "Parse error on line " + (O + 1) + ": Unexpected " + (X == W1 ? "end of input" : "'" + (this.terminals_[X] || X) + "'"), this.parseError(e1, {
            text: W.match,
            token: this.terminals_[X] || X,
            line: W.yylineno,
            loc: qt,
            expected: Kt
          });
        }
        if (Z[0] instanceof Array && Z.length > 1) throw new Error("Parse Error: multiple actions possible at state: " + mt + ", token: " + X);
        switch (Z[0]) {
          case 1:
            k.push(X), w.push(W.yytext), e.push(W.yylloc), k.push(Z[1]), X = null, Jt ? (X = Jt, Jt = null) : (V1 = W.yyleng, s = W.yytext, O = W.yylineno, qt = W.yylloc, Z1 > 0);
            break;
          case 2:
            if (pt = this.productions_[Z[1]][1], Rt.$ = w[w.length - pt], Rt._$ = {
              first_line: e[e.length - (pt || 1)].first_line,
              last_line: e[e.length - 1].last_line,
              first_column: e[e.length - (pt || 1)].first_column,
              last_column: e[e.length - 1].last_column
            }, te && (Rt._$.range = [e[e.length - (pt || 1)].range[0], e[e.length - 1].range[1]]), t1 = this.performAction.apply(Rt, [
              s,
              V1,
              O,
              At.yy,
              Z[1],
              w,
              e
            ].concat(J1)), typeof t1 < "u") return t1;
            pt && (k = k.slice(0, -1 * pt * 2), w = w.slice(0, -1 * pt), e = e.slice(0, -1 * pt)), k.push(this.productions_[Z[1]][0]), w.push(Rt.$), e.push(Rt._$), z1 = Gt[k[k.length - 2]][k[k.length - 1]], k.push(z1);
            break;
          case 3:
            return !0;
        }
      }
      return !0;
    }, "parse")
  };
  Qt.lexer = /* @__PURE__ */ (function() {
    return {
      EOF: 1,
      parseError: /* @__PURE__ */ f(function(l, x) {
        if (this.yy.parser) this.yy.parser.parseError(l, x);
        else throw new Error(l);
      }, "parseError"),
      setInput: /* @__PURE__ */ f(function(l, x) {
        return this.yy = x || this.yy || {}, this._input = l, this._more = this._backtrack = this.done = !1, this.yylineno = this.yyleng = 0, this.yytext = this.matched = this.match = "", this.conditionStack = ["INITIAL"], this.yylloc = {
          first_line: 1,
          first_column: 0,
          last_line: 1,
          last_column: 0
        }, this.options.ranges && (this.yylloc.range = [0, 0]), this.offset = 0, this;
      }, "setInput"),
      input: /* @__PURE__ */ f(function() {
        var l = this._input[0];
        return this.yytext += l, this.yyleng++, this.offset++, this.match += l, this.matched += l, l.match(/(?:\r\n?|\n).*/g) ? (this.yylineno++, this.yylloc.last_line++) : this.yylloc.last_column++, this.options.ranges && this.yylloc.range[1]++, this._input = this._input.slice(1), l;
      }, "input"),
      unput: /* @__PURE__ */ f(function(l) {
        var x = l.length, k = l.split(/(?:\r\n?|\n)/g);
        this._input = l + this._input, this.yytext = this.yytext.substr(0, this.yytext.length - x), this.offset -= x;
        var o = this.match.split(/(?:\r\n?|\n)/g);
        this.match = this.match.substr(0, this.match.length - 1), this.matched = this.matched.substr(0, this.matched.length - 1), k.length - 1 && (this.yylineno -= k.length - 1);
        var w = this.yylloc.range;
        return this.yylloc = {
          first_line: this.yylloc.first_line,
          last_line: this.yylineno + 1,
          first_column: this.yylloc.first_column,
          last_column: k ? (k.length === o.length ? this.yylloc.first_column : 0) + o[o.length - k.length].length - k[0].length : this.yylloc.first_column - x
        }, this.options.ranges && (this.yylloc.range = [w[0], w[0] + this.yyleng - x]), this.yyleng = this.yytext.length, this;
      }, "unput"),
      more: /* @__PURE__ */ f(function() {
        return this._more = !0, this;
      }, "more"),
      reject: /* @__PURE__ */ f(function() {
        if (this.options.backtrack_lexer) this._backtrack = !0;
        else return this.parseError("Lexical error on line " + (this.yylineno + 1) + `. You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).
` + this.showPosition(), {
          text: "",
          token: null,
          line: this.yylineno
        });
        return this;
      }, "reject"),
      less: /* @__PURE__ */ f(function(l) {
        this.unput(this.match.slice(l));
      }, "less"),
      pastInput: /* @__PURE__ */ f(function() {
        var l = this.matched.substr(0, this.matched.length - this.match.length);
        return (l.length > 20 ? "..." : "") + l.substr(-20).replace(/\n/g, "");
      }, "pastInput"),
      upcomingInput: /* @__PURE__ */ f(function() {
        var l = this.match;
        return l.length < 20 && (l += this._input.substr(0, 20 - l.length)), (l.substr(0, 20) + (l.length > 20 ? "..." : "")).replace(/\n/g, "");
      }, "upcomingInput"),
      showPosition: /* @__PURE__ */ f(function() {
        var l = this.pastInput(), x = new Array(l.length + 1).join("-");
        return l + this.upcomingInput() + `
` + x + "^";
      }, "showPosition"),
      test_match: /* @__PURE__ */ f(function(l, x) {
        var k, o, w;
        if (this.options.backtrack_lexer && (w = {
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
        }, this.options.ranges && (w.yylloc.range = this.yylloc.range.slice(0))), o = l[0].match(/(?:\r\n?|\n).*/g), o && (this.yylineno += o.length), this.yylloc = {
          first_line: this.yylloc.last_line,
          last_line: this.yylineno + 1,
          first_column: this.yylloc.last_column,
          last_column: o ? o[o.length - 1].length - o[o.length - 1].match(/\r?\n?/)[0].length : this.yylloc.last_column + l[0].length
        }, this.yytext += l[0], this.match += l[0], this.matches = l, this.yyleng = this.yytext.length, this.options.ranges && (this.yylloc.range = [this.offset, this.offset += this.yyleng]), this._more = !1, this._backtrack = !1, this._input = this._input.slice(l[0].length), this.matched += l[0], k = this.performAction.call(this, this.yy, this, x, this.conditionStack[this.conditionStack.length - 1]), this.done && this._input && (this.done = !1), k) return k;
        if (this._backtrack) {
          for (var e in w) this[e] = w[e];
          return !1;
        }
        return !1;
      }, "test_match"),
      next: /* @__PURE__ */ f(function() {
        if (this.done) return this.EOF;
        this._input || (this.done = !0);
        var l, x, k, o;
        this._more || (this.yytext = "", this.match = "");
        for (var w = this._currentRules(), e = 0; e < w.length; e++)
          if (k = this._input.match(this.rules[w[e]]), k && (!x || k[0].length > x[0].length)) {
            if (x = k, o = e, this.options.backtrack_lexer) {
              if (l = this.test_match(k, w[e]), l !== !1) return l;
              if (this._backtrack) {
                x = !1;
                continue;
              } else return !1;
            } else if (!this.options.flex) break;
          }
        return x ? (l = this.test_match(x, w[o]), l !== !1 ? l : !1) : this._input === "" ? this.EOF : this.parseError("Lexical error on line " + (this.yylineno + 1) + `. Unrecognized text.
` + this.showPosition(), {
          text: "",
          token: null,
          line: this.yylineno
        });
      }, "next"),
      lex: /* @__PURE__ */ f(function() {
        var l = this.next();
        return l || this.lex();
      }, "lex"),
      begin: /* @__PURE__ */ f(function(l) {
        this.conditionStack.push(l);
      }, "begin"),
      popState: /* @__PURE__ */ f(function() {
        return this.conditionStack.length - 1 > 0 ? this.conditionStack.pop() : this.conditionStack[0];
      }, "popState"),
      _currentRules: /* @__PURE__ */ f(function() {
        return this.conditionStack.length && this.conditionStack[this.conditionStack.length - 1] ? this.conditions[this.conditionStack[this.conditionStack.length - 1]].rules : this.conditions.INITIAL.rules;
      }, "_currentRules"),
      topState: /* @__PURE__ */ f(function(l) {
        return l = this.conditionStack.length - 1 - Math.abs(l || 0), l >= 0 ? this.conditionStack[l] : "INITIAL";
      }, "topState"),
      pushState: /* @__PURE__ */ f(function(l) {
        this.begin(l);
      }, "pushState"),
      stateStackSize: /* @__PURE__ */ f(function() {
        return this.conditionStack.length;
      }, "stateStackSize"),
      options: {},
      performAction: /* @__PURE__ */ f(function(l, x, k, o) {
        switch (k) {
          case 0:
            return this.begin("acc_title"), 34;
          case 1:
            return this.popState(), "acc_title_value";
          case 2:
            return this.begin("acc_descr"), 36;
          case 3:
            return this.popState(), "acc_descr_value";
          case 4:
            this.begin("acc_descr_multiline");
            break;
          case 5:
            this.popState();
            break;
          case 6:
            return "acc_descr_multiline_value";
          case 7:
            return this.pushState("shapeData"), x.yytext = "", 40;
          case 8:
            return this.pushState("shapeDataStr"), 40;
          case 9:
            return this.popState(), 40;
          case 10:
            return x.yytext = x.yytext.replace(/\n\s*/g, "<br/>"), 40;
          case 11:
            return 40;
          case 12:
            this.popState();
            break;
          case 13:
            this.begin("callbackname");
            break;
          case 14:
            this.popState();
            break;
          case 15:
            this.popState(), this.begin("callbackargs");
            break;
          case 16:
            return 96;
          case 17:
            this.popState();
            break;
          case 18:
            return 97;
          case 19:
            return "MD_STR";
          case 20:
            this.popState();
            break;
          case 21:
            this.begin("md_string");
            break;
          case 22:
            return "STR";
          case 23:
            this.popState();
            break;
          case 24:
            this.pushState("string");
            break;
          case 25:
            return 85;
          case 26:
            return 103;
          case 27:
            return 86;
          case 28:
            return 105;
          case 29:
            return 87;
          case 30:
            return 88;
          case 31:
            return 98;
          case 32:
            this.begin("click");
            break;
          case 33:
            this.popState();
            break;
          case 34:
            return 89;
          case 35:
            return l.lex.firstGraph() && this.begin("dir"), 12;
          case 36:
            return l.lex.firstGraph() && this.begin("dir"), 12;
          case 37:
            return l.lex.firstGraph() && this.begin("dir"), 12;
          case 38:
            return l.lex.firstGraph() && this.begin("dir"), 12;
          case 39:
            return 27;
          case 40:
            return 32;
          case 41:
            return 99;
          case 42:
            return 99;
          case 43:
            return 99;
          case 44:
            return 99;
          case 45:
            return this.popState(), 13;
          case 46:
            return this.popState(), 14;
          case 47:
            return this.popState(), 14;
          case 48:
            return this.popState(), 14;
          case 49:
            return this.popState(), 14;
          case 50:
            return this.popState(), 14;
          case 51:
            return this.popState(), 14;
          case 52:
            return this.popState(), 14;
          case 53:
            return this.popState(), 14;
          case 54:
            return this.popState(), 14;
          case 55:
            return this.popState(), 14;
          case 56:
            return 122;
          case 57:
            return 123;
          case 58:
            return 124;
          case 59:
            return 125;
          case 60:
            return 126;
          case 61:
            return 79;
          case 62:
            return 106;
          case 63:
            return 112;
          case 64:
            return 47;
          case 65:
            return 61;
          case 66:
            return 45;
          case 67:
            return 8;
          case 68:
            return 107;
          case 69:
            return 116;
          case 70:
            return this.popState(), 78;
          case 71:
            return this.pushState("edgeText"), 76;
          case 72:
            return 120;
          case 73:
            return this.popState(), 78;
          case 74:
            return this.pushState("thickEdgeText"), 76;
          case 75:
            return 120;
          case 76:
            return this.popState(), 78;
          case 77:
            return this.pushState("dottedEdgeText"), 76;
          case 78:
            return 120;
          case 79:
            return 78;
          case 80:
            return this.popState(), 54;
          case 81:
            return "TEXT";
          case 82:
            return this.pushState("ellipseText"), 53;
          case 83:
            return this.popState(), 56;
          case 84:
            return this.pushState("text"), 55;
          case 85:
            return this.popState(), 58;
          case 86:
            return this.pushState("text"), 57;
          case 87:
            return 59;
          case 88:
            return this.pushState("text"), 68;
          case 89:
            return this.popState(), 65;
          case 90:
            return this.pushState("text"), 64;
          case 91:
            return this.popState(), 50;
          case 92:
            return this.pushState("text"), 49;
          case 93:
            return this.popState(), 70;
          case 94:
            return this.popState(), 72;
          case 95:
            return 118;
          case 96:
            return this.pushState("trapText"), 69;
          case 97:
            return this.pushState("trapText"), 71;
          case 98:
            return 119;
          case 99:
            return 68;
          case 100:
            return 91;
          case 101:
            return "SEP";
          case 102:
            return 90;
          case 103:
            return 116;
          case 104:
            return 112;
          case 105:
            return 45;
          case 106:
            return 110;
          case 107:
            return 115;
          case 108:
            return 117;
          case 109:
            return this.popState(), 63;
          case 110:
            return this.pushState("text"), 63;
          case 111:
            return this.popState(), 52;
          case 112:
            return this.pushState("text"), 51;
          case 113:
            return this.popState(), 31;
          case 114:
            return this.pushState("text"), 29;
          case 115:
            return this.popState(), 67;
          case 116:
            return this.pushState("text"), 66;
          case 117:
            return "TEXT";
          case 118:
            return "QUOTE";
          case 119:
            return 9;
          case 120:
            return 10;
          case 121:
            return 11;
        }
      }, "anonymous"),
      rules: [
        /^(?:accTitle\s*:\s*)/,
        /^(?:(?!\n||)*[^\n]*)/,
        /^(?:accDescr\s*:\s*)/,
        /^(?:(?!\n||)*[^\n]*)/,
        /^(?:accDescr\s*\{\s*)/,
        /^(?:[\}])/,
        /^(?:[^\}]*)/,
        /^(?:@\{)/,
        /^(?:["])/,
        /^(?:["])/,
        /^(?:[^\"]+)/,
        /^(?:[^}^"]+)/,
        /^(?:\})/,
        /^(?:call[\s]+)/,
        /^(?:\([\s]*\))/,
        /^(?:\()/,
        /^(?:[^(]*)/,
        /^(?:\))/,
        /^(?:[^)]*)/,
        /^(?:[^`"]+)/,
        /^(?:[`]["])/,
        /^(?:["][`])/,
        /^(?:[^"]+)/,
        /^(?:["])/,
        /^(?:["])/,
        /^(?:style\b)/,
        /^(?:default\b)/,
        /^(?:linkStyle\b)/,
        /^(?:interpolate\b)/,
        /^(?:classDef\b)/,
        /^(?:class\b)/,
        /^(?:href[\s])/,
        /^(?:click[\s]+)/,
        /^(?:[\s\n])/,
        /^(?:[^\s\n]*)/,
        /^(?:flowchart-elk\b)/,
        /^(?:swimlane-beta\b)/,
        /^(?:graph\b)/,
        /^(?:flowchart\b)/,
        /^(?:subgraph\b)/,
        /^(?:end\b\s*)/,
        /^(?:_self\b)/,
        /^(?:_blank\b)/,
        /^(?:_parent\b)/,
        /^(?:_top\b)/,
        /^(?:(\r?\n)*\s*\n)/,
        /^(?:\s*LR\b)/,
        /^(?:\s*RL\b)/,
        /^(?:\s*TB\b)/,
        /^(?:\s*BT\b)/,
        /^(?:\s*TD\b)/,
        /^(?:\s*BR\b)/,
        /^(?:\s*<)/,
        /^(?:\s*>)/,
        /^(?:\s*\^)/,
        /^(?:\s*v\b)/,
        /^(?:.*direction\s+TB[^\n]*)/,
        /^(?:.*direction\s+BT[^\n]*)/,
        /^(?:.*direction\s+RL[^\n]*)/,
        /^(?:.*direction\s+LR[^\n]*)/,
        /^(?:.*direction\s+TD[^\n]*)/,
        /^(?:[^\s\"\[\]\(\)\{\}\|]+@(?=[^\{\"]))/,
        /^(?:[0-9]+)/,
        /^(?:#)/,
        /^(?::::)/,
        /^(?::)/,
        /^(?:&)/,
        /^(?:;)/,
        /^(?:,)/,
        /^(?:\*)/,
        /^(?:\s*[xo<]?--+[-xo>]\s*)/,
        /^(?:\s*[xo<]?--\s*)/,
        /^(?:[^-]|-(?!-)+)/,
        /^(?:\s*[xo<]?==+[=xo>]\s*)/,
        /^(?:\s*[xo<]?==\s*)/,
        /^(?:[^=]|=(?!))/,
        /^(?:\s*[xo<]?-?\.+-[xo>]?\s*)/,
        /^(?:\s*[xo<]?-\.\s*)/,
        /^(?:[^\.]|\.(?!))/,
        /^(?:\s*~~[\~]+\s*)/,
        /^(?:[-/\)][\)])/,
        /^(?:[^\(\)\[\]\{\}]|!\)+)/,
        /^(?:\(-)/,
        /^(?:\]\))/,
        /^(?:\(\[)/,
        /^(?:\]\])/,
        /^(?:\[\[)/,
        /^(?:\[\|)/,
        /^(?:>)/,
        /^(?:\)\])/,
        /^(?:\[\()/,
        /^(?:\)\)\))/,
        /^(?:\(\(\()/,
        /^(?:[\\(?=\])][\]])/,
        /^(?:\/(?=\])\])/,
        /^(?:\/(?!\])|\\(?!\])|[^\\\[\]\(\)\{\}\/]+)/,
        /^(?:\[\/)/,
        /^(?:\[\\)/,
        /^(?:<)/,
        /^(?:>)/,
        /^(?:\^)/,
        /^(?:\\\|)/,
        /^(?:v\b)/,
        /^(?:\*)/,
        /^(?:#)/,
        /^(?:&)/,
        /^(?:([A-Za-z0-9!"\#$%&'*+\.`?\\_\/]|-(?=[^\>\-\.])|(?!))+)/,
        /^(?:-)/,
        /^(?:[\u00AA\u00B5\u00BA\u00C0-\u00D6\u00D8-\u00F6]|[\u00F8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0370-\u0374\u0376\u0377]|[\u037A-\u037D\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5]|[\u03F7-\u0481\u048A-\u0527\u0531-\u0556\u0559\u0561-\u0587\u05D0-\u05EA]|[\u05F0-\u05F2\u0620-\u064A\u066E\u066F\u0671-\u06D3\u06D5\u06E5\u06E6\u06EE]|[\u06EF\u06FA-\u06FC\u06FF\u0710\u0712-\u072F\u074D-\u07A5\u07B1\u07CA-\u07EA]|[\u07F4\u07F5\u07FA\u0800-\u0815\u081A\u0824\u0828\u0840-\u0858\u08A0]|[\u08A2-\u08AC\u0904-\u0939\u093D\u0950\u0958-\u0961\u0971-\u0977]|[\u0979-\u097F\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2]|[\u09B6-\u09B9\u09BD\u09CE\u09DC\u09DD\u09DF-\u09E1\u09F0\u09F1\u0A05-\u0A0A]|[\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39]|[\u0A59-\u0A5C\u0A5E\u0A72-\u0A74\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8]|[\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABD\u0AD0\u0AE0\u0AE1\u0B05-\u0B0C]|[\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3D\u0B5C]|[\u0B5D\u0B5F-\u0B61\u0B71\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99]|[\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BD0]|[\u0C05-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C33\u0C35-\u0C39\u0C3D]|[\u0C58\u0C59\u0C60\u0C61\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3]|[\u0CB5-\u0CB9\u0CBD\u0CDE\u0CE0\u0CE1\u0CF1\u0CF2\u0D05-\u0D0C\u0D0E-\u0D10]|[\u0D12-\u0D3A\u0D3D\u0D4E\u0D60\u0D61\u0D7A-\u0D7F\u0D85-\u0D96\u0D9A-\u0DB1]|[\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0E01-\u0E30\u0E32\u0E33\u0E40-\u0E46\u0E81]|[\u0E82\u0E84\u0E87\u0E88\u0E8A\u0E8D\u0E94-\u0E97\u0E99-\u0E9F\u0EA1-\u0EA3]|[\u0EA5\u0EA7\u0EAA\u0EAB\u0EAD-\u0EB0\u0EB2\u0EB3\u0EBD\u0EC0-\u0EC4\u0EC6]|[\u0EDC-\u0EDF\u0F00\u0F40-\u0F47\u0F49-\u0F6C\u0F88-\u0F8C\u1000-\u102A]|[\u103F\u1050-\u1055\u105A-\u105D\u1061\u1065\u1066\u106E-\u1070\u1075-\u1081]|[\u108E\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D]|[\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0]|[\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310]|[\u1312-\u1315\u1318-\u135A\u1380-\u138F\u13A0-\u13F4\u1401-\u166C]|[\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u1700-\u170C\u170E-\u1711]|[\u1720-\u1731\u1740-\u1751\u1760-\u176C\u176E-\u1770\u1780-\u17B3\u17D7]|[\u17DC\u1820-\u1877\u1880-\u18A8\u18AA\u18B0-\u18F5\u1900-\u191C]|[\u1950-\u196D\u1970-\u1974\u1980-\u19AB\u19C1-\u19C7\u1A00-\u1A16]|[\u1A20-\u1A54\u1AA7\u1B05-\u1B33\u1B45-\u1B4B\u1B83-\u1BA0\u1BAE\u1BAF]|[\u1BBA-\u1BE5\u1C00-\u1C23\u1C4D-\u1C4F\u1C5A-\u1C7D\u1CE9-\u1CEC]|[\u1CEE-\u1CF1\u1CF5\u1CF6\u1D00-\u1DBF\u1E00-\u1F15\u1F18-\u1F1D]|[\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D]|[\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3]|[\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2071\u207F]|[\u2090-\u209C\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128]|[\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2183\u2184]|[\u2C00-\u2C2E\u2C30-\u2C5E\u2C60-\u2CE4\u2CEB-\u2CEE\u2CF2\u2CF3]|[\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D80-\u2D96\u2DA0-\u2DA6]|[\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE]|[\u2DD0-\u2DD6\u2DD8-\u2DDE\u2E2F\u3005\u3006\u3031-\u3035\u303B\u303C]|[\u3041-\u3096\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312D]|[\u3131-\u318E\u31A0-\u31BA\u31F0-\u31FF\u3400-\u4DB5\u4E00-\u9FCC]|[\uA000-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA61F\uA62A\uA62B]|[\uA640-\uA66E\uA67F-\uA697\uA6A0-\uA6E5\uA717-\uA71F\uA722-\uA788]|[\uA78B-\uA78E\uA790-\uA793\uA7A0-\uA7AA\uA7F8-\uA801\uA803-\uA805]|[\uA807-\uA80A\uA80C-\uA822\uA840-\uA873\uA882-\uA8B3\uA8F2-\uA8F7\uA8FB]|[\uA90A-\uA925\uA930-\uA946\uA960-\uA97C\uA984-\uA9B2\uA9CF\uAA00-\uAA28]|[\uAA40-\uAA42\uAA44-\uAA4B\uAA60-\uAA76\uAA7A\uAA80-\uAAAF\uAAB1\uAAB5]|[\uAAB6\uAAB9-\uAABD\uAAC0\uAAC2\uAADB-\uAADD\uAAE0-\uAAEA\uAAF2-\uAAF4]|[\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E]|[\uABC0-\uABE2\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D]|[\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D\uFB1F-\uFB28\uFB2A-\uFB36]|[\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D]|[\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE70-\uFE74\uFE76-\uFEFC]|[\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF]|[\uFFD2-\uFFD7\uFFDA-\uFFDC])/,
        /^(?:\|)/,
        /^(?:\|)/,
        /^(?:\))/,
        /^(?:\()/,
        /^(?:\])/,
        /^(?:\[)/,
        /^(?:(\}))/,
        /^(?:\{)/,
        /^(?:[^\[\]\(\)\{\}\|\"]+)/,
        /^(?:")/,
        /^(?:(\r?\n)+)/,
        /^(?:[^\S\n\r]+)/,
        /^(?:$)/
      ],
      conditions: {
        shapeDataEndBracket: {
          rules: [
            21,
            24,
            79,
            82,
            84,
            86,
            90,
            92,
            96,
            97,
            110,
            112,
            114,
            116
          ],
          inclusive: !1
        },
        shapeDataStr: {
          rules: [
            9,
            10,
            21,
            24,
            79,
            82,
            84,
            86,
            90,
            92,
            96,
            97,
            110,
            112,
            114,
            116
          ],
          inclusive: !1
        },
        shapeData: {
          rules: [
            8,
            11,
            12,
            21,
            24,
            79,
            82,
            84,
            86,
            90,
            92,
            96,
            97,
            110,
            112,
            114,
            116
          ],
          inclusive: !1
        },
        callbackargs: {
          rules: [
            17,
            18,
            21,
            24,
            79,
            82,
            84,
            86,
            90,
            92,
            96,
            97,
            110,
            112,
            114,
            116
          ],
          inclusive: !1
        },
        callbackname: {
          rules: [
            14,
            15,
            16,
            21,
            24,
            79,
            82,
            84,
            86,
            90,
            92,
            96,
            97,
            110,
            112,
            114,
            116
          ],
          inclusive: !1
        },
        href: {
          rules: [
            21,
            24,
            79,
            82,
            84,
            86,
            90,
            92,
            96,
            97,
            110,
            112,
            114,
            116
          ],
          inclusive: !1
        },
        click: {
          rules: [
            21,
            24,
            33,
            34,
            79,
            82,
            84,
            86,
            90,
            92,
            96,
            97,
            110,
            112,
            114,
            116
          ],
          inclusive: !1
        },
        dottedEdgeText: {
          rules: [
            21,
            24,
            76,
            78,
            79,
            82,
            84,
            86,
            90,
            92,
            96,
            97,
            110,
            112,
            114,
            116
          ],
          inclusive: !1
        },
        thickEdgeText: {
          rules: [
            21,
            24,
            73,
            75,
            79,
            82,
            84,
            86,
            90,
            92,
            96,
            97,
            110,
            112,
            114,
            116
          ],
          inclusive: !1
        },
        edgeText: {
          rules: [
            21,
            24,
            70,
            72,
            79,
            82,
            84,
            86,
            90,
            92,
            96,
            97,
            110,
            112,
            114,
            116
          ],
          inclusive: !1
        },
        trapText: {
          rules: [
            21,
            24,
            79,
            82,
            84,
            86,
            90,
            92,
            93,
            94,
            95,
            96,
            97,
            110,
            112,
            114,
            116
          ],
          inclusive: !1
        },
        ellipseText: {
          rules: [
            21,
            24,
            79,
            80,
            81,
            82,
            84,
            86,
            90,
            92,
            96,
            97,
            110,
            112,
            114,
            116
          ],
          inclusive: !1
        },
        text: {
          rules: [
            21,
            24,
            79,
            82,
            83,
            84,
            85,
            86,
            89,
            90,
            91,
            92,
            96,
            97,
            109,
            110,
            111,
            112,
            113,
            114,
            115,
            116,
            117
          ],
          inclusive: !1
        },
        vertex: {
          rules: [
            21,
            24,
            79,
            82,
            84,
            86,
            90,
            92,
            96,
            97,
            110,
            112,
            114,
            116
          ],
          inclusive: !1
        },
        dir: {
          rules: [
            21,
            24,
            45,
            46,
            47,
            48,
            49,
            50,
            51,
            52,
            53,
            54,
            55,
            79,
            82,
            84,
            86,
            90,
            92,
            96,
            97,
            110,
            112,
            114,
            116
          ],
          inclusive: !1
        },
        acc_descr_multiline: {
          rules: [
            5,
            6,
            21,
            24,
            79,
            82,
            84,
            86,
            90,
            92,
            96,
            97,
            110,
            112,
            114,
            116
          ],
          inclusive: !1
        },
        acc_descr: {
          rules: [
            3,
            21,
            24,
            79,
            82,
            84,
            86,
            90,
            92,
            96,
            97,
            110,
            112,
            114,
            116
          ],
          inclusive: !1
        },
        acc_title: {
          rules: [
            1,
            21,
            24,
            79,
            82,
            84,
            86,
            90,
            92,
            96,
            97,
            110,
            112,
            114,
            116
          ],
          inclusive: !1
        },
        md_string: {
          rules: [
            19,
            20,
            21,
            24,
            79,
            82,
            84,
            86,
            90,
            92,
            96,
            97,
            110,
            112,
            114,
            116
          ],
          inclusive: !1
        },
        string: {
          rules: [
            21,
            22,
            23,
            24,
            79,
            82,
            84,
            86,
            90,
            92,
            96,
            97,
            110,
            112,
            114,
            116
          ],
          inclusive: !1
        },
        INITIAL: {
          rules: [
            0,
            2,
            4,
            7,
            13,
            21,
            24,
            25,
            26,
            27,
            28,
            29,
            30,
            31,
            32,
            35,
            36,
            37,
            38,
            39,
            40,
            41,
            42,
            43,
            44,
            56,
            57,
            58,
            59,
            60,
            61,
            62,
            63,
            64,
            65,
            66,
            67,
            68,
            69,
            70,
            71,
            73,
            74,
            76,
            77,
            79,
            82,
            84,
            86,
            87,
            88,
            90,
            92,
            96,
            97,
            98,
            99,
            100,
            101,
            102,
            103,
            104,
            105,
            106,
            107,
            108,
            110,
            112,
            114,
            116,
            118,
            119,
            120,
            121
          ],
          inclusive: !0
        }
      }
    };
  })();
  function zt() {
    this.yy = {};
  }
  return f(zt, "Parser"), zt.prototype = Qt, Qt.Parser = zt, new zt();
})();
u1.parser = u1;
var H1 = u1, Q1 = Object.assign({}, H1);
Q1.parse = (t) => {
  const i = t.replace(/}\s*\n/g, `}
`);
  return H1.parse(i);
};
var Re = Q1, Ge = /* @__PURE__ */ f((t) => {
  const { theme: i, bkgColorArray: a, borderColorArray: r } = t;
  if (!De(i, r)) return "";
  const n = xe(t.look), c = Te(a);
  let d = "";
  for (let b = 0; b < Fe(t.THEME_COLOR_LIMIT, r); b++) {
    const h = r[b % r.length], T = c ? `fill: ${a[b % a.length]};` : "", _ = `[data-look="${n}"][data-color-id="color-${b}"]`, L = /* @__PURE__ */ f((y) => `${_}.node ${y}, ${_}.rough-node ${y}`, "collapsedRule"), g = /* @__PURE__ */ f((y) => `${_}.swimlane.cluster .swimlane-title${y}, ${_}.swimlane.cluster .swimlane-body${y}`, "laneRule");
    d += `

    ${_}.cluster:not(.swimlane) rect {
      stroke: ${h};
      ${T}
    }

    ${_}.cluster:not(.swimlane) path {
      stroke: ${h};
      ${T}
    }

    /* Lane, classic and neo. */
    ${_}.swimlane.cluster rect.swimlane-title,
    ${_}.swimlane.cluster rect.swimlane-body {
      stroke: ${h};
      ${T}
    }

    /* Lane, handDrawn: roughjs emits the hachure fill first, then the outline. */
    ${g(" path:nth-of-type(2)")} {
      stroke: ${h};
    }
${c ? `
    /* A roughjs fill is drawn as lines, so the lane fill is a stroke here. */
    ${g(" path:first-of-type")} {
      stroke: ${a[b % a.length]};
    }
` : ""}
    ${L(".collapsed-group")},
    ${L(".collapsed-group path")} {
      stroke: ${h};
      ${T}
    }

    /* The ellipsis dots and the separator take clusterBorder further down, so without
       these the container is palette-coloured while its own markers are not. */
    ${L(".collapsed-indicator")} {
      fill: ${h};
    }

    ${L(".collapsed-separator")} {
      stroke: ${h};
    }
    `;
  }
  return d;
}, "genColor"), Me = /* @__PURE__ */ f((t, i) => {
  const a = ve, r = a(t, "r"), n = a(t, "g"), c = a(t, "b");
  return _e(r, n, c, i);
}, "fade"), Oe = /* @__PURE__ */ f((t) => `${Ge(t)}
  .label {
    font-family: ${t.fontFamily};
    color: ${t.nodeTextColor || t.textColor};
  }
  .cluster-label text {
    fill: ${t.titleColor};
  }
  .cluster-label span {
    color: ${t.titleColor};
  }
  .cluster-label span p {
    background-color: transparent;
  }

  .label text,span {
    fill: ${t.nodeTextColor || t.textColor};
    color: ${t.nodeTextColor || t.textColor};
  }

  .node rect,
  .node circle,
  .node ellipse,
  .node polygon,
  .node path {
    fill: ${t.mainBkg};
    stroke: ${t.nodeBorder};
    stroke-width: ${t.strokeWidth ?? 1}px;
  }
  .rough-node .label text , .node .label text, .image-shape .label, .icon-shape .label {
    text-anchor: middle;
  }

  .node .katex path {
    fill: #000;
    stroke: #000;
    stroke-width: 1px;
  }

  .rough-node .label,.node .label, .image-shape .label, .icon-shape .label {
    text-align: center;
  }
  .node.clickable {
    cursor: pointer;
  }


  .root .anchor path {
    fill: ${t.lineColor} !important;
    stroke-width: 0;
    stroke: ${t.lineColor};
  }

  .arrowheadPath {
    fill: ${t.arrowheadColor};
  }

  .edgePaths .path {
    stroke: ${t.lineColor};
    stroke-width: ${t.strokeWidth ?? 2}px;
  }

  .flowchart-link {
    stroke: ${t.lineColor};
    fill: none;
  }

  .edgeLabel {
    background-color: ${t.edgeLabelBackground};
    p {
      background-color: ${t.edgeLabelBackground};
    }
    rect {
      opacity: 0.5;
      background-color: ${t.edgeLabelBackground};
      fill: ${t.edgeLabelBackground};
    }
    text-align: center;
  }

  /* For html labels only */
  .labelBkg {
    background-color: ${Me(t.edgeLabelBackground, 0.5)};
    // background-color:
  }

  .cluster rect {
    fill: ${t.clusterBkg};
    stroke: ${t.clusterBorder};
    stroke-width: 1px;
  }

  .cluster text {
    fill: ${t.titleColor};
  }

  .cluster span {
    color: ${t.titleColor};
  }
  /* .cluster div {
    color: ${t.titleColor};
  } */

  /* Collapsed subgraph node (@{ view: collapsed }) */
  .node .collapsed-indicator {
    fill: ${t.clusterBorder};
    stroke: none;
    opacity: 0.6;
  }

  .node .collapsed-separator {
    stroke: ${t.clusterBorder};
    stroke-width: 0.75px;
  }

  div.mermaidTooltip {
    position: absolute;
    text-align: center;
    max-width: 200px;
    padding: 2px;
    font-family: ${t.fontFamily};
    font-size: 12px;
    background: ${t.tertiaryColor};
    border: 1px solid ${t.border2};
    border-radius: 2px;
    pointer-events: none;
    z-index: 100;
  }

  .flowchartTitleText {
    text-anchor: middle;
    font-size: 18px;
    fill: ${t.textColor};
  }

  rect.text {
    fill: none;
    stroke-width: 0;
  }

  .icon-shape, .image-shape {
    background-color: ${t.edgeLabelBackground};
    p {
      background-color: ${t.edgeLabelBackground};
      padding: 2px;
    }
    .label rect {
      opacity: 0.5;
      background-color: ${t.edgeLabelBackground};
      fill: ${t.edgeLabelBackground};
    }
    text-align: center;
  }
  ${ie()}
`, "getStyles"), Pe = /* @__PURE__ */ f(({ styles: t = Oe } = {}) => ({
  parser: Re,
  get db() {
    return new Ie();
  },
  renderer: Ne,
  styles: t,
  init: /* @__PURE__ */ f((i) => {
    i.flowchart || (i.flowchart = {}), i.flowchart.arrowMarkerAbsolute = i.arrowMarkerAbsolute, ne({ flowchart: { arrowMarkerAbsolute: i.arrowMarkerAbsolute } });
  }, "init")
}), "createFlowDiagram"), Ue = Pe();
const He = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  diagram: Ue
}, Symbol.toStringTag, { value: "Module" }));
export {
  Oe as O,
  Pe as U,
  He as f
};
