import { y as y1 } from "./chunk-KTR4FSNJ-Vz-W5lQO-CwJNNPnA.js";
import { t as k1 } from "./chunk-5VM5RSS4-Cni2Ogq2-C2MPKAjG.js";
import { s as A1 } from "./chunk-XXDRQBXY-_Ed8-pl1-rW8HmjJD.js";
import { l as E1 } from "./chunk-CNRTWJTD-q1yVEUJc-DKM2rqC-.js";
import { n as b, e as e1, R as ne, u as ue, x as x1, U as C1, h as Vt, O as S1, f as T1, s as _1, i as D1, j as v1, P as $1, T as F1, b as L1, S as B1, k as w1, B as M1, F as I1, o as N1, l as t1, t as s1, p as R1, q as It, g as Nt, r as O1, v as V1, W as P1, w as G1 } from "./engine-Cqwba5Lg.js";
import { T as U1 } from "./chunk-D5HYT7QG-D4J4fudT-CJXtG_wj.js";
var Rt, Je = {
  SHAPE_UNSUPPORTED: "SHAPE_UNSUPPORTED",
  SHAPE_REMOVED: "SHAPE_REMOVED",
  EDGE_OPERATOR_UNSUPPORTED: "EDGE_OPERATOR_UNSUPPORTED",
  REFERENCE_EDGE_LABEL_REJECTED: "REFERENCE_EDGE_LABEL_REJECTED",
  CONNECTOR_REF_UNRESOLVED: "CONNECTOR_REF_UNRESOLVED",
  CONNECTOR_REF_NOT_A_CONNECTOR: "CONNECTOR_REF_NOT_A_CONNECTOR",
  METADATA_KEY_MISAPPLIED: "METADATA_KEY_MISAPPLIED",
  DUPLICATE_ID_NODE: "DUPLICATE_ID_NODE",
  RESERVED_SYNTHETIC_ID: "RESERVED_SYNTHETIC_ID",
  CONTAINMENT_VIOLATION: "CONTAINMENT_VIOLATION",
  EDGE_SEMANTIC_CONTRADICTION: "EDGE_SEMANTIC_CONTRADICTION",
  FLOW_NO_INPUT: "FLOW_NO_INPUT"
}, j1 = /* @__PURE__ */ new Set([
  Je.SHAPE_UNSUPPORTED,
  Je.SHAPE_REMOVED,
  Je.CONTAINMENT_VIOLATION
]);
new Set(Object.values(Je).filter((e) => !j1.has(e)));
var z1 = /* @__PURE__ */ new Map([
  ["task", "roundedRect"],
  ["tool", "subroutine"],
  ["input", "lean-right"],
  ["lean_right", "lean-right"],
  ["decision", "diamond"],
  ["refdoc", "lin-doc"],
  ["action", "hexagon"],
  ["round", "rect"]
]), W1 = /* @__PURE__ */ new Set([
  "doc",
  "stadium",
  "terminal",
  "circle",
  "trapezoid",
  "inv_trapezoid",
  "inv-trapezoid",
  "doublecircle",
  "double-circle",
  "typeDeclaration",
  "procs",
  "lean_left",
  "lean-left",
  "in-out",
  "cylinder",
  "ellipse",
  "odd",
  "tag-rect",
  "tagged-rectangle",
  "delay",
  "half-rounded-rectangle",
  "lin-rect",
  "lined-rectangle",
  "win-pane",
  "window-pane",
  "curv-trap",
  "curved-trapezoid"
]), K1 = /* @__PURE__ */ new Set([
  "roundedRect",
  "subroutine",
  "subprocess",
  "subproc",
  "framed-rectangle",
  "lean-right",
  "diamond",
  "lin-doc",
  "lined-document",
  "hexagon",
  "hex",
  "connector",
  "collapsedGroup"
]), Qe = "roundedRect";
function Ze(e) {
  return e && (z1.get(e) ?? e);
}
b(Ze, "resolveShapeAlias");
function n1(e, n) {
  for (const a of e)
    if (!a.isGroup) {
      if ((!a.shape || a.shape === "squareRect" || a.shape === "rect") && (a.shape = Qe), W1.has(a.shape)) {
        const r = `shape "${a.shape}" was removed in v0.8.1, using "${Qe}"`;
        n?.emitError ? n.emitError("SHAPE_REMOVED", r, { nodeId: a.id }) : ne.warn(`agentflow: ${r}`), a.shape = Qe;
        continue;
      }
      if (!K1.has(a.shape)) {
        const r = `shape "${a.shape}" is not supported, using "${Qe}"`;
        n?.emitWarning ? n.emitWarning("SHAPE_UNSUPPORTED", r, { nodeId: a.id }) : ne.warn(`agentflow: ${r}`), a.shape = Qe;
      }
    }
}
b(n1, "normaliseNodeShapes");
var vt = /* @__PURE__ */ new Map([
  ["tool", 0],
  ["task", 1],
  ["decision", 2],
  ["input", 3],
  ["refdoc", 4],
  ["connector", 5],
  ["action", 6]
]), a1 = vt.size, r1 = /* @__PURE__ */ b((e) => `af-kind-${e}`, "kindClass"), H1 = [...vt.keys()], o1 = /* @__PURE__ */ b((e) => Math.max(1, e - a1), "containerSlotCount"), l1 = /* @__PURE__ */ b((e, n) => {
  const a = a1 + e % o1(n);
  return n > 0 ? a % n : a;
}, "containerSlot");
function u1(e, n, a) {
  const r = ue().themeVariables?.borderColorArray, i = Array.isArray(r) ? r.length : 0;
  let l = a.size;
  for (const d of e ?? []) {
    if (d.isGroup || d.shape === "collapsedGroup") {
      d.colorIndex = l1(a.get(String(d.id)) ?? l++, i);
      continue;
    }
    const c = n(String(d.id));
    c && vt.has(c) && (d.cssClasses = `${d.cssClasses ?? ""} ${r1(c)}`.replace(/\s+/g, " ").trim());
  }
}
b(u1, "assignColorSlots");
var i1 = "agentflow-", Ot = /* @__PURE__ */ new Set([
  "shape",
  "view",
  "icon",
  "img",
  "form",
  "pos",
  "w",
  "h",
  "class",
  "style",
  "labelType"
]), Y1 = /* @__PURE__ */ new Set([
  "subroutine",
  "subprocess",
  "subproc",
  "framed-rectangle",
  "tool"
]), q1 = { flow: "flowGroup" };
function d1(e) {
  let n = !1, a = !1, r = 0, i;
  const l = [];
  for (const d of e.split(`
`)) {
    if (i !== void 0) {
      const p = d.length - d.trimStart().length;
      if (d.trim() === "" || p > i) {
        l.push(d);
        continue;
      }
      i = void 0;
    }
    let c = -1;
    for (let p = 0; p < d.length; p++) {
      const E = d[p];
      if (a)
        E === "\\" ? p++ : E === '"' && (a = !1);
      else if (n)
        E === "'" && (n = !1);
      else if (E === '"') a = !0;
      else if (E === "'") n = !0;
      else if (E === "#" && (p === 0 || d[p - 1] === " " || d[p - 1] === "	")) {
        c = p;
        break;
      } else E === "[" || E === "{" ? r++ : (E === "]" || E === "}") && (r = Math.max(0, r - 1));
    }
    if (n || a || r > 0) {
      l.push(d);
      continue;
    }
    const m = c >= 0 ? d.slice(0, c) : d, f = c >= 0 ? d.slice(c) : "";
    if (/:\s*[>|][\d+-]*\s*$/.test(m)) {
      i = d.length - d.trimStart().length, l.push(d);
      continue;
    }
    l.push(m.replace(/,([\t ]*)$/, "$1") + f);
  }
  return l.join(`
`);
}
b(d1, "stripLineTrailingCommas");
var X1 = (Rt = class {
  constructor() {
    this.vertexCounter = 0, this.config = ue(), this.vertices = /* @__PURE__ */ new Map(), this.edges = [], this.classes = /* @__PURE__ */ new Map(), this.subGraphs = [], this.subGraphLookup = /* @__PURE__ */ new Map(), this.globalNodes = /* @__PURE__ */ new Set(), this.connectors = /* @__PURE__ */ new Map(), this.tooltips = /* @__PURE__ */ new Map(), this.subCount = 0, this.firstGraphFlag = !0, this.secCount = -1, this.posCrossRef = [], this.diagramId = "", this.preserveCommentsWhenParsing = !0, this.frontmatterLineOffset = 0, this.elementMappings = [], this.bareVertexMappings = /* @__PURE__ */ new WeakSet(), this.diagnostics = [], this.postParseValidationRun = !1, this.funs = [], this.setAccTitle = F1, this.setAccDescription = L1, this.setDiagramTitle = B1, this.getAccTitle = w1, this.getAccDescription = M1, this.getDiagramTitle = I1, this.funs.push(this.setupToolTips.bind(this)), this.addVertex = this.addVertex.bind(this), this.firstGraph = this.firstGraph.bind(this), this.setDirection = this.setDirection.bind(this), this.addSubGraph = this.addSubGraph.bind(this), this.addGlobal = this.addGlobal.bind(this), this.addConnector = this.addConnector.bind(this), this.addConnectorMapping = this.addConnectorMapping.bind(this), this.addLink = this.addLink.bind(this), this.setLink = this.setLink.bind(this), this.updateLink = this.updateLink.bind(this), this.addClass = this.addClass.bind(this), this.setClass = this.setClass.bind(this), this.destructLink = this.destructLink.bind(this), this.setClickEvent = this.setClickEvent.bind(this), this.setTooltip = this.setTooltip.bind(this), this.updateLinkInterpolate = this.updateLinkInterpolate.bind(this), this.setClickFun = this.setClickFun.bind(this), this.bindFunctions = this.bindFunctions.bind(this), this.setFrontmatterLineOffset = this.setFrontmatterLineOffset.bind(this), this.addVertexMapping = this.addVertexMapping.bind(this), this.extendVertexMapping = this.extendVertexMapping.bind(this), this.addEdgeMapping = this.addEdgeMapping.bind(this), this.addSubgraphMapping = this.addSubgraphMapping.bind(this), this.emitWarning = this.emitWarning.bind(this), this.emitError = this.emitError.bind(this), this.getDiagnostics = this.getDiagnostics.bind(this), this.lex = { firstGraph: this.firstGraph.bind(this) }, this.clear(), this.setGen("gen-2");
  }
  sanitizeText(e) {
    return N1.sanitizeText(e, this.config);
  }
  sanitizeNodeLabelType(e) {
    switch (e) {
      case "markdown":
      case "string":
      case "text":
        return e;
      default:
        return "markdown";
    }
  }
  setDiagramId(e) {
    this.diagramId = e;
  }
  lookUpDomId(e) {
    for (const n of this.vertices.values()) if (n.id === e) return this.diagramId ? `${this.diagramId}-${n.domId}` : n.domId;
    return this.diagramId ? `${this.diagramId}-${e}` : e;
  }
  addVertex(e, n, a, r, i, l, d = {}, c, m) {
    if (!e || e.trim().length === 0) return;
    let f;
    if (c !== void 0) {
      let u;
      c.includes(`
`) ? u = c + `
` : u = `{
` + c + `
}`;
      try {
        f = t1(u, { schema: s1 }) ?? {};
      } catch (h) {
        const y = c.includes(`
`) ? d1(c) : c;
        if (y !== c) try {
          f = t1(y + `
`, { schema: s1 }) ?? {};
        } catch {
          this.rethrowMetadataYamlError(h, c, m);
        }
        else this.rethrowMetadataYamlError(h, c, m);
      }
      f = y1(f);
    }
    let p;
    if (f && typeof f.shape == "string") {
      const u = f;
      p = u.shape;
      const h = Ze(p);
      h && h !== p && (u.shape = h);
    }
    const E = this.subGraphLookup.get(e);
    if (E && f) {
      E.metadata = {
        ...E.metadata,
        ...f
      };
      return;
    }
    const k = this.connectors.get(e);
    if (k && f) {
      k.metadata = {
        ...k.metadata,
        ...f
      };
      return;
    }
    if (e === "connectors") return;
    const L = this.edges.find((u) => u.id === e);
    if (L) {
      const u = f;
      u?.animate !== void 0 && (L.animate = u.animate), u?.animation !== void 0 && (L.animation = u.animation), u?.curve !== void 0 && (L.interpolate = u.curve), f && (L.metadata = {
        ...L.metadata,
        ...f
      });
      return;
    }
    let w, x = this.vertices.get(e);
    if (x === void 0 && (x = {
      id: e,
      labelType: "text",
      domId: i1 + e + "-" + this.vertexCounter,
      styles: [],
      classes: []
    }, this.vertices.set(e, x)), this.vertexCounter++, n !== void 0 ? (this.config = ue(), w = this.sanitizeText(n.text.trim()), x.labelType = n.type, w.startsWith('"') && w.endsWith('"') && (w = w.substring(1, w.length - 1)), x.text = w) : x.text === void 0 && (x.text = e), a !== void 0 && (x.type = a), r?.forEach((u) => {
      x.styles.push(u);
    }), i?.forEach((u) => {
      x.classes.push(u);
    }), l !== void 0 && (x.dir = l), x.props === void 0 ? x.props = d : d !== void 0 && Object.assign(x.props, d), f) {
      if (x.metadata = {
        ...x.metadata,
        ...f
      }, f.shape) {
        const u = p ?? f.shape;
        if (typeof u != "string") throw this.positionedShapeError(`No such shape: ${JSON.stringify(u)}.`, m);
        if (u !== u.toLowerCase() || u.includes("_")) throw this.positionedShapeError(`No such shape: ${u}. Shape names should be lowercase.`, m);
        if (!R1(f.shape)) throw this.positionedShapeError(`No such shape: ${f.shape}.`, m);
        x.type = f?.shape;
      }
      f?.label && (x.text = this.sanitizeText(f.label), x.labelType = this.sanitizeNodeLabelType(f?.labelType));
    }
  }
  positionedShapeError(e, n) {
    const a = new Error(e);
    if (!n) return a;
    const r = n.first_line + this.frontmatterLineOffset;
    return Object.assign(a, { hash: {
      text: "",
      token: null,
      line: r - 1,
      loc: {
        first_line: r,
        last_line: n.last_line + this.frontmatterLineOffset,
        first_column: n.first_column,
        last_column: n.last_column
      },
      expected: []
    } }), a;
  }
  rethrowMetadataYamlError(e, n, a) {
    const r = e;
    if (!r || r.name !== "YAMLException" || !r.mark || !a) throw e;
    let i;
    try {
      const l = !n.includes(`
`), d = l ? `{
` + n + `
}` : n + `
`, c = a.first_line + this.frontmatterLineOffset, m = a.first_column + 2, f = /* @__PURE__ */ b((u, h) => l ? {
        line: c,
        column: m + (u === 1 ? h : 0)
      } : {
        line: c + u,
        column: u === 0 ? m + h : h
      }, "toSource"), p = f(r.mark.line, r.mark.column), E = r.reason ?? (r.message ?? "").split(`
`)[0].replace(/\s*\(\d+:\d+\)\s*$/, ""), k = d.split(`
`), L = [];
      if (l) L.push(1);
      else for (let u = r.mark.line - 1; u <= r.mark.line + 1; u++)
        u < 0 || u >= k.length || u === k.length - 1 && k[u] === "" && u !== r.mark.line || L.push(u);
      const w = Math.max(...L.map((u) => String(f(u, 0).line).length)), x = [];
      for (const u of L) {
        const h = f(u, 0).line, y = ` ${String(h).padStart(w)} | `;
        x.push(y + k[u].replace(/\t/g, "→")), u === r.mark.line && x.push("-".repeat(y.length + r.mark.column) + "^");
      }
      i = {
        message: `${E} (${p.line}:${p.column + 1})

${x.join(`
`)}`,
        markLine: p.line - 1,
        markColumn: p.column,
        hash: {
          text: "",
          token: null,
          line: p.line - 1,
          loc: {
            first_line: p.line,
            last_line: p.line,
            first_column: p.column,
            last_column: p.column + 1
          },
          expected: []
        }
      };
    } catch {
    }
    throw i && (r.message = i.message, r.mark.line = i.markLine, r.mark.column = i.markColumn, r.hash = i.hash), r;
  }
  addSingleLink(e, n, a, r) {
    const i = {
      start: e,
      end: n,
      type: void 0,
      text: "",
      labelType: "text",
      classes: [],
      isUserDefinedId: !1,
      interpolate: this.edges.defaultInterpolate
    };
    ne.info("abc78 Got edge...", i);
    const l = a.text;
    if (l !== void 0 && (i.text = this.sanitizeText(l.text.trim()), i.text.startsWith('"') && i.text.endsWith('"') && (i.text = i.text.substring(1, i.text.length - 1)), i.labelType = this.sanitizeNodeLabelType(l.type)), a !== void 0 && (i.type = a.type, i.stroke = a.stroke, i.length = a.length > 10 ? 10 : a.length, a.edgeSemantic && (i.edgeSemantic = a.edgeSemantic)), r && !this.edges.some((d) => d.id === r))
      i.id = r, i.isUserDefinedId = !0;
    else {
      const d = this.edges.filter((c) => c.start === i.start && c.end === i.end);
      d.length === 0 ? i.id = It(i.start, i.end, {
        counter: 0,
        prefix: "L"
      }) : i.id = It(i.start, i.end, {
        counter: d.length + 1,
        prefix: "L"
      });
    }
    if (this.edges.length < (this.config.maxEdges ?? 500))
      ne.info("Pushing edge..."), this.edges.push(i);
    else throw new Error(`Edge limit exceeded. ${this.edges.length} edges found, but the limit is ${this.config.maxEdges}.

Initialize mermaid with maxEdges set to a higher number to allow more edges.
You cannot set this config via configuration inside the diagram as it is a secure config.
You have to call mermaid.initialize.`);
  }
  isLinkData(e) {
    return e !== null && typeof e == "object" && "id" in e && typeof e.id == "string";
  }
  addLink(e, n, a) {
    const r = this.isLinkData(a) ? a.id.replace("@", "") : void 0;
    ne.info("addLink", e, n, r);
    for (const i of e) for (const l of n) {
      const d = i === e[e.length - 1], c = l === n[0];
      d && c ? this.addSingleLink(i, l, a, r) : this.addSingleLink(i, l, a, void 0);
    }
  }
  updateLinkInterpolate(e, n) {
    e.forEach((a) => {
      if (a === "default") {
        this.edges.defaultInterpolate = n;
        return;
      }
      if (typeof a == "number" && a >= this.edges.length) throw new Error(`The index ${a} for linkStyle is out of bounds. Valid indices for linkStyle are between 0 and ${this.edges.length - 1}. (Help: Ensure that the index is within the range of existing edges.)`);
      this.edges[a].interpolate = n;
    });
  }
  updateLink(e, n) {
    e.forEach((a) => {
      if (typeof a == "number" && a >= this.edges.length) throw new Error(`The index ${a} for linkStyle is out of bounds. Valid indices for linkStyle are between 0 and ${this.edges.length - 1}. (Help: Ensure that the index is within the range of existing edges.)`);
      a === "default" ? this.edges.defaultStyle = n : (this.edges[a].style = n, (this.edges[a]?.style?.length ?? 0) > 0 && !this.edges[a]?.style?.some((r) => r?.startsWith("fill")) && this.edges[a]?.style?.push("fill:none"));
    });
  }
  addClass(e, n) {
    const a = n.join().replace(/\\,/g, "§§§").replace(/,/g, ";").replace(/§§§/g, ",").split(";");
    e.split(",").forEach((r) => {
      let i = this.classes.get(r);
      i === void 0 && (i = {
        id: r,
        styles: [],
        textStyles: []
      }, this.classes.set(r, i)), a?.forEach((l) => {
        if (/color/.exec(l)) {
          const d = l.replace("fill", "bgFill");
          i.textStyles.push(d);
        }
        i.styles.push(l);
      });
    });
  }
  setDirection(e) {
    this.direction = e.trim(), /.*</.exec(this.direction) && (this.direction = "RL"), /.*\^/.exec(this.direction) && (this.direction = "BT"), /.*>/.exec(this.direction) && (this.direction = "LR"), /.*v/.exec(this.direction) && (this.direction = "TB"), this.direction === "TD" && (this.direction = "TB");
  }
  setClass(e, n) {
    for (const a of e.split(",")) {
      const r = this.vertices.get(a);
      r && r.classes.push(n);
      const i = this.edges.find((d) => d.id === a);
      i && i.classes.push(n);
      const l = this.subGraphLookup.get(a);
      l && l.classes.push(n);
    }
  }
  setTooltip(e, n) {
    if (n !== void 0) {
      n = this.sanitizeText(n);
      for (const a of e.split(",")) this.tooltips.set(this.version === "gen-1" ? this.lookUpDomId(a) : a, n);
    }
  }
  setClickFun(e, n, a) {
    if (ue().securityLevel !== "loose" || n === void 0) return;
    let r = [];
    if (typeof a == "string") {
      r = a.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/);
      for (let l = 0; l < r.length; l++) {
        let d = r[l].trim();
        d.startsWith('"') && d.endsWith('"') && (d = d.substr(1, d.length - 2)), r[l] = d;
      }
    }
    r.length === 0 && r.push(e);
    const i = this.vertices.get(e);
    i && (i.haveCallback = !0, this.funs.push(() => {
      const l = this.lookUpDomId(e), d = document.querySelector(`[id="${l}"]`);
      d !== null && d.addEventListener("click", () => {
        Vt.runFunc(n, ...r);
      }, !1);
    }));
  }
  setLink(e, n, a) {
    e.split(",").forEach((r) => {
      const i = this.vertices.get(r);
      i !== void 0 && (i.link = Vt.formatUrl(n, this.config), i.linkTarget = a);
    }), this.setClass(e, "clickable");
  }
  getTooltip(e) {
    return this.tooltips.get(e);
  }
  setClickEvent(e, n, a) {
    e.split(",").forEach((r) => {
      this.setClickFun(r, n, a);
    }), this.setClass(e, "clickable");
  }
  bindFunctions(e) {
    this.funs.forEach((n) => {
      n(e);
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
  isToolDefinition(e) {
    return Y1.has(e.type);
  }
  getTools() {
    const e = [];
    for (const n of this.vertices.values()) this.isToolDefinition(n) && e.push(n);
    return e;
  }
  getClasses() {
    return this.classes;
  }
  setupToolTips(e) {
    const n = U1();
    Nt(e).select("svg").selectAll("g.node").on("mouseover", (a) => {
      const r = Nt(a.currentTarget), i = r.attr("title");
      if (i === null) return;
      const l = a.currentTarget?.getBoundingClientRect();
      n.transition().duration(200).style("opacity", ".9"), n.text(r.attr("title")).style("left", window.scrollX + l.left + (l.right - l.left) / 2 + "px").style("top", window.scrollY + l.bottom + "px"), n.html(O1.sanitize(i)), r.classed("hover", !0);
    }).on("mouseout", (a) => {
      n.transition().duration(500).style("opacity", 0), Nt(a.currentTarget).classed("hover", !1);
    });
  }
  clear(e = "gen-2") {
    this.vertices = /* @__PURE__ */ new Map(), this.classes = /* @__PURE__ */ new Map(), this.edges = [], this.funs = [this.setupToolTips.bind(this)], this.subGraphs = [], this.subGraphLookup = /* @__PURE__ */ new Map(), this.globalNodes = /* @__PURE__ */ new Set(), this.connectors = /* @__PURE__ */ new Map(), this.subCount = 0, this.tooltips = /* @__PURE__ */ new Map(), this.firstGraphFlag = !0, this.version = e, this.config = ue(), this.diagramId = "", this.vertexCounter = 0, this.direction = void 0, this.secCount = -1, this.posCrossRef = [], this.frontmatterLineOffset = 0, this.elementMappings = [], this.bareVertexMappings = /* @__PURE__ */ new WeakSet(), this.diagnostics = [], this.postParseValidationRun = !1, V1();
  }
  setGen(e) {
    this.version = e || "gen-2";
  }
  defaultStyle() {
    return "fill:#ffa;stroke: #f66; stroke-width: 3px; stroke-dasharray: 5, 5;fill:#ffa;stroke: #666;";
  }
  addSubGraph(e, n, a, r) {
    let i = e?.text?.trim(), l = a?.text;
    e === a && a?.text && /\s/.exec(a.text) && (i = void 0);
    const d = (/* @__PURE__ */ b((k) => {
      const L = {
        boolean: {},
        number: {},
        string: {}
      }, w = [];
      let x;
      return {
        nodeList: k.filter(function(u) {
          const h = typeof u;
          return u.stmt && u.stmt === "dir" ? (x = u.value, !1) : u.trim() === "" ? !1 : h in L ? L[h].hasOwnProperty(u) ? !1 : L[h][u] = !0 : w.includes(u) ? !1 : w.push(u);
        }),
        dir: x
      };
    }, "uniq"))(n.flat()), c = d.nodeList;
    let m = d.dir;
    const f = ue().flowchart ?? {};
    if (m = m ?? (f.inheritDir ? this.getDirection() ?? ue().direction ?? void 0 : void 0), this.version === "gen-1") for (let k = 0; k < c.length; k++) c[k] = this.lookUpDomId(c[k]);
    i = i ?? "subGraph" + this.subCount, l = l || "", l = this.sanitizeText(l), this.subCount = this.subCount + 1;
    const p = {
      id: i,
      nodes: c.filter((k) => k !== i && !this.globalNodes.has(k)),
      title: l.trim(),
      classes: [],
      dir: m,
      labelType: this.sanitizeNodeLabelType(a?.type),
      type: r ?? "flow"
    };
    ne.info("Adding", p.id, p.nodes, p.dir), p.nodes = this.makeUniq(p, this.subGraphs).nodes;
    const E = this.getPosForId(i);
    if (E !== -1) {
      const k = this.subGraphs[E];
      for (const L of p.nodes) k.nodes.includes(L) || k.nodes.push(L);
      p.title && (k.title = p.title), p.dir && (k.dir = p.dir), p.type && (k.type = p.type), this.subGraphLookup.set(i, k);
    } else
      this.subGraphs.push(p), this.subGraphLookup.set(i, p);
    return i;
  }
  addGlobal(e) {
    for (const n of e.flat()) {
      if (typeof n != "string") continue;
      const a = n.trim();
      a !== "" && this.globalNodes.add(a);
    }
    for (const n of this.subGraphs) n.nodes = n.nodes.filter((a) => !this.globalNodes.has(a));
  }
  getPosForId(e) {
    for (const [n, a] of this.subGraphs.entries()) if (a.id === e) return n;
    return -1;
  }
  indexNodes2(e, n) {
    const a = this.subGraphs[n].nodes;
    if (this.secCount = this.secCount + 1, this.secCount > 2e3) return {
      result: !1,
      count: 0
    };
    if (this.posCrossRef[this.secCount] = n, this.subGraphs[n].id === e) return {
      result: !0,
      count: 0
    };
    let r = 0, i = 1;
    for (; r < a.length; ) {
      const l = this.getPosForId(a[r]);
      if (l >= 0) {
        const d = this.indexNodes2(e, l);
        if (d.result) return {
          result: !0,
          count: i + d.count
        };
        i = i + d.count;
      }
      r = r + 1;
    }
    return {
      result: !1,
      count: i
    };
  }
  getDepthFirstPos(e) {
    return this.posCrossRef[e];
  }
  indexNodes() {
    this.secCount = -1, this.subGraphs.length > 0 && this.indexNodes2("none", this.subGraphs.length - 1);
  }
  addConnector(e, n) {
    const a = e?.text?.trim();
    if (!a) return "";
    const r = n?.text?.trim() ?? "", i = r.length > 0 ? this.sanitizeText(r) : a;
    let l = this.connectors.get(a);
    return l ? r.length > 0 && (l.text = i) : (l = {
      id: a,
      labelType: "text",
      domId: i1 + a + "-" + this.vertexCounter,
      styles: [],
      classes: [],
      isConnector: !0,
      text: i
    }, this.connectors.set(a, l), this.vertices.set(a, l), this.vertexCounter++), a;
  }
  getSubGraphs() {
    return this.subGraphs;
  }
  getConnectors() {
    return [...this.connectors.values()];
  }
  firstGraph() {
    return this.firstGraphFlag ? (this.firstGraphFlag = !1, !0) : !1;
  }
  computeEdgeSemantic(e, n) {
    if (e === "arrow_point" && n === "normal") return "sequence";
    if (e === "arrow_cross" && n === "normal") return "failure";
    if (e === "arrow_open" && n === "dotted") return "reference";
  }
  destructStartLink(e) {
    const n = e.trim(), a = "arrow_open";
    let r = "normal";
    return n.includes(".") && (r = "dotted"), {
      type: a,
      stroke: r
    };
  }
  countChar(e, n) {
    const a = n.length;
    let r = 0;
    for (let i = 0; i < a; ++i) n[i] === e && ++r;
    return r;
  }
  destructEndLink(e) {
    const n = e.trim();
    let a = n.slice(0, -1), r = "arrow_open";
    switch (n.slice(-1)) {
      case "x":
        r = "arrow_cross";
        break;
      case ">":
        r = "arrow_point";
        break;
      case "-":
      case ".":
        r = "arrow_open", a = n;
    }
    let i = "normal", l = a.length - 1;
    const d = this.countChar(".", a);
    return d > 0 && (i = "dotted", l = d), {
      type: r,
      stroke: i,
      length: l
    };
  }
  destructLink(e, n) {
    const a = this.destructEndLink(e);
    let r;
    return n ? (r = this.destructStartLink(n), r.stroke !== a.stroke ? {
      type: "INVALID",
      stroke: "INVALID"
    } : (r.type = a.type, r.length = a.length, {
      ...r,
      edgeSemantic: this.computeEdgeSemantic(r.type, r.stroke)
    })) : {
      ...a,
      edgeSemantic: this.computeEdgeSemantic(a.type, a.stroke)
    };
  }
  exists(e, n) {
    for (const a of e) if (a.nodes.includes(n)) return !0;
    return !1;
  }
  makeUniq(e, n) {
    const a = [];
    return e.nodes.forEach((r, i) => {
      this.exists(n, r) || a.push(e.nodes[i]);
    }), { nodes: a };
  }
  getTypeFromVertex(e) {
    const n = typeof e.type == "string" ? Ze(e.type) : e.type;
    switch (n) {
      case "square":
      case void 0:
        return "squareRect";
      case "round":
        return "roundedRect";
      case "ellipse":
        return "ellipse";
      default:
        return n;
    }
  }
  findNode(e, n) {
    return e.find((a) => a.id === n);
  }
  destructEdgeType(e) {
    let n = "none", a = "arrow_point";
    switch (e) {
      case "arrow_point":
      case "arrow_circle":
      case "arrow_cross":
      case "arrow_hierarchy":
        a = e;
        break;
      case "double_arrow_point":
      case "double_arrow_circle":
      case "double_arrow_cross":
        n = e.replace("double_", ""), a = n;
    }
    return {
      arrowTypeStart: n,
      arrowTypeEnd: a
    };
  }
  addNodeFromVertex(e, n, a, r, i, l) {
    const d = a.get(e.id), c = r.get(e.id) ?? !1, m = this.findNode(n, e.id);
    if (m)
      m.cssStyles = e.styles, m.cssCompiledStyles = this.getCompiledStyles(e.classes), m.cssClasses = e.classes.join(" ");
    else {
      const f = {
        id: e.id,
        label: e.text,
        labelType: e.labelType,
        labelStyle: "",
        parentId: d,
        padding: i.flowchart?.padding || 8,
        cssStyles: e.styles,
        cssCompiledStyles: this.getCompiledStyles([
          "default",
          "node",
          ...e.classes
        ]),
        cssClasses: "default " + e.classes.join(" "),
        dir: e.dir,
        domId: e.domId,
        look: l,
        link: e.link,
        linkTarget: e.linkTarget,
        tooltip: this.getTooltip(e.id),
        metadata: e.metadata
      };
      c ? n.push({
        ...f,
        isGroup: !0,
        shape: "rect"
      }) : n.push({
        ...f,
        isGroup: !1,
        shape: this.getTypeFromVertex(e),
        wrappingWidth: i.agentflow?.wrappingWidth,
        minWidth: i.agentflow?.minNodeWidth
      });
    }
  }
  getCompiledStyles(e) {
    let n = [];
    for (const a of e) {
      const r = this.classes.get(a);
      r?.styles && (n = [...n, ...r.styles ?? []].map((i) => i.trim())), r?.textStyles && (n = [...n, ...r.textStyles ?? []].map((i) => i.trim()));
    }
    return n;
  }
  runPostParseValidators() {
    this.postParseValidationRun || (this.postParseValidationRun = !0);
  }
  getData() {
    this.runPostParseValidators();
    const e = ue(), n = [], a = [], r = this.getSubGraphs(), i = /* @__PURE__ */ new Map(), l = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set(), c = /* @__PURE__ */ new Map(), m = /* @__PURE__ */ b((u, h, y = /* @__PURE__ */ new Set()) => {
      if (y.has(u)) return;
      y.add(u);
      const S = this.subGraphLookup.get(u);
      if (S)
        for (const ee of S.nodes)
          ee === h || y.has(ee) || (d.add(ee), c.set(ee, h), m(ee, h, y));
    }, "collectDescendants");
    for (const u of r) u.metadata?.view === "collapsed" && !d.has(u.id) && m(u.id, u.id);
    const f = /* @__PURE__ */ b((u, h) => {
      const y = /* @__PURE__ */ new Set();
      let S = h;
      for (; S !== void 0 && !y.has(S); ) {
        if (S === u) return !0;
        y.add(S), S = i.get(S);
      }
      return !1;
    }, "wouldCloseContainmentCycle");
    for (let u = r.length - 1; u >= 0; u--) {
      const h = r[u];
      if (!d.has(h.id)) {
        h.nodes.length > 0 && l.set(h.id, !0);
        for (const y of h.nodes) {
          if (f(y, h.id)) {
            this.emitWarning(Je.CONTAINMENT_VIOLATION, `Container "${h.id}" cannot contain "${y}" because "${y}" already contains it. The nesting that would close the loop is dropped.`, { nodeId: y });
            continue;
          }
          i.set(y, h.id);
        }
      }
    }
    for (let u = r.length - 1; u >= 0; u--) {
      const h = r[u];
      if (!d.has(h.id))
        if (h.metadata?.view === "collapsed") {
          const y = {
            ...h.metadata,
            containerType: h.type
          };
          n.push({
            id: h.id,
            label: h.title,
            labelStyle: "",
            labelType: h.labelType,
            parentId: i.get(h.id),
            padding: 8,
            cssCompiledStyles: this.getCompiledStyles(h.classes),
            cssClasses: h.classes.join(" "),
            shape: "collapsedGroup",
            dir: h.dir,
            isGroup: !1,
            look: e.look,
            metadata: y
          });
        } else n.push({
          id: h.id,
          label: h.title,
          labelStyle: "",
          labelType: h.labelType,
          parentId: i.get(h.id),
          padding: 8,
          cssCompiledStyles: this.getCompiledStyles(h.classes),
          cssClasses: h.classes.join(" "),
          shape: q1[h.type ?? "flow"],
          dir: h.dir,
          isGroup: !0,
          look: e.look,
          metadata: h.metadata
        });
    }
    this.getVertices().forEach((u) => {
      d.has(u.id) || this.addNodeFromVertex(u, n, i, l, e, e.look || "classic");
    });
    const p = this.getEdges();
    p.forEach((u, h) => {
      const y = c.get(u.start) ?? u.start, S = c.get(u.end) ?? u.end;
      if (y === S && u.start !== u.end) return;
      const { arrowTypeStart: ee, arrowTypeEnd: de } = this.destructEdgeType(u.type), oe = [...p.defaultStyle ?? []];
      u.style && oe.push(...u.style);
      const ce = {
        id: It(y, S, {
          counter: h,
          prefix: "L"
        }, u.id),
        isUserDefinedId: u.isUserDefinedId,
        start: y,
        end: S,
        type: u.type ?? "normal",
        label: u.text,
        labelType: u.labelType,
        labelpos: "c",
        thickness: u.stroke,
        minlen: u.length,
        classes: u?.stroke === "invisible" ? "" : "edge-thickness-normal edge-pattern-solid flowchart-link",
        arrowTypeStart: u?.stroke === "invisible" || u?.type === "arrow_open" ? "none" : ee,
        arrowTypeEnd: u?.stroke === "invisible" || u?.type === "arrow_open" ? "none" : de,
        arrowheadStyle: "fill: #333",
        cssCompiledStyles: this.getCompiledStyles(u.classes),
        labelStyle: oe,
        style: oe,
        pattern: u.stroke,
        look: e.look,
        animate: u.animate,
        animation: u.animation,
        curve: u.interpolate || this.edges.defaultInterpolate || e.flowchart?.curve,
        metadata: u.metadata
      };
      a.push(ce);
    }), n1(n, this);
    const E = /* @__PURE__ */ new Map(), k = /* @__PURE__ */ new Map();
    for (const u of r) {
      const h = i.get(u.id);
      h !== void 0 && k.set(h, [...k.get(h) ?? [], u.id]);
    }
    let L = 0;
    const w = /* @__PURE__ */ b((u) => {
      if (!E.has(u)) {
        E.set(u, L++);
        for (const h of k.get(u) ?? []) w(h);
      }
    }, "walkContainers");
    for (const u of r) i.get(u.id) === void 0 && w(u.id);
    const x = new Set(this.getConnectors().map((u) => u.id));
    return u1(n, (u) => {
      if (x.has(u)) return "connector";
      const h = this.vertices.get(u);
      return h ? this.deriveVertexKind(h, Ze(h.type)) : void 0;
    }, E), {
      nodes: n,
      edges: a,
      other: {},
      config: e,
      connectors: this.getConnectors()
    };
  }
  validate() {
    ue().layout === "grid" && P1(void 0, [...this.vertices.values(), ...this.subGraphs]);
  }
  defaultConfig() {
    return G1.flowchart;
  }
  deriveVertexKind(e, n) {
    return this.isToolDefinition(e) ? "tool" : n === "hexagon" || n === "hex" ? "action" : n === "lean-right" || n === "lean_right" ? "input" : n === "lin-doc" || n === "lined-document" ? "refdoc" : n === "diamond" ? "decision" : "task";
  }
  getSemanticModel() {
    this.runPostParseValidators();
    const e = new Set(this.subGraphs.map((i) => i.id)), n = [], a = [];
    for (const [i, l] of this.vertices) {
      if (e.has(i)) continue;
      if (l.isConnector) {
        const m = { id: i };
        if (l.text !== void 0 && l.text !== i && (m.title = l.text), l.metadata && Object.keys(l.metadata).length > 0) {
          const f = {};
          for (const [p, E] of Object.entries(l.metadata))
            Ot.has(p) || (f[p] = E);
          Object.keys(f).length > 0 && (m.metadata = f);
        }
        a.push(m);
        continue;
      }
      const d = { id: i };
      l.text !== void 0 && (d.label = l.text);
      const c = typeof l.type == "string" ? Ze(l.type) : l.type;
      if (c !== void 0 && (d.shape = c), d.vertexKind = this.deriveVertexKind(l, c), l.metadata && Object.keys(l.metadata).length > 0) {
        const m = {};
        for (const [f, p] of Object.entries(l.metadata))
          Ot.has(f) || (m[f] = p);
        Object.keys(m).length > 0 && (d.metadata = m);
      }
      n.push(d);
    }
    const r = {
      vertices: n,
      edges: this.edges.map((i) => {
        const l = {
          start: i.start,
          end: i.end
        };
        return i.id !== void 0 && (l.id = i.id), typeof i.text == "string" && i.text.length > 0 && (l.label = i.text), i.type !== void 0 && (l.type = i.type), i.stroke !== void 0 && (l.stroke = i.stroke), i.edgeSemantic !== void 0 && (l.edgeSemantic = i.edgeSemantic), i.length !== void 0 && (l.length = i.length), i.metadata && Object.keys(i.metadata).length > 0 && (l.metadata = { ...i.metadata }), l;
      }),
      subGraphs: this.subGraphs.map((i) => {
        const l = {
          id: i.id,
          nodes: [...i.nodes]
        };
        if (i.type !== void 0 && (l.type = i.type), i.title !== void 0 && (l.title = i.title), i.dir !== void 0 && (l.direction = i.dir), i.metadata && Object.keys(i.metadata).length > 0) {
          const d = {};
          for (const [c, m] of Object.entries(i.metadata))
            Ot.has(c) || (d[c] = m);
          Object.keys(d).length > 0 && (l.metadata = d);
        }
        return l;
      }),
      connectors: a,
      diagnostics: this.diagnostics
    };
    return this.direction !== void 0 && (r.direction = this.direction), r;
  }
  setFrontmatterLineOffset(e) {
    this.frontmatterLineOffset = e ?? 0;
  }
  toElementPosition(e) {
    const n = e?.first_line ?? 0, a = e?.first_column ?? 0, r = e?.last_line ?? n, i = e?.last_column ?? a, [l, d] = e?.range ?? [0, 0];
    return {
      startLine: n + this.frontmatterLineOffset,
      startColumn: a,
      endLine: r + this.frontmatterLineOffset,
      endColumn: i,
      startIndex: l,
      endIndex: d
    };
  }
  pushMapping(e, n, a) {
    if (!e) return;
    const r = {
      id: e,
      type: n,
      position: this.toElementPosition(a)
    };
    return this.elementMappings.push(r), r;
  }
  addVertexMapping(e, n, a, r) {
    const i = this.pushMapping(e, "vertex", r);
    i && a == null && this.bareVertexMappings.add(i);
  }
  extendVertexMapping(e, n) {
    if (!e || !n) return;
    const a = this.toElementPosition(n);
    for (let r = this.elementMappings.length - 1; r >= 0; r--) {
      const i = this.elementMappings[r];
      if (i.type === "vertex" && i.id === e) {
        this.bareVertexMappings.has(i) && (i.type = "attachment", this.bareVertexMappings.delete(i)), (a.endLine > i.position.endLine || a.endLine === i.position.endLine && a.endColumn > i.position.endColumn) && (i.position.endLine = a.endLine, i.position.endColumn = a.endColumn, i.position.endIndex = a.endIndex);
        return;
      }
    }
    this.pushMapping(e, "attachment", n);
  }
  addEdgeMapping(e, n, a, r) {
    const i = Array.isArray(n) ? n.map((d) => typeof d == "string" ? d : d?.id ?? "").filter(Boolean) : [], l = i.length > 0 ? i.join(">") : "edge";
    this.pushMapping(l, "edge", r);
  }
  addSubgraphMapping(e, n, a, r) {
    const i = (typeof e == "string" ? e : e?.text) ?? "", l = this.toElementPosition(a), d = r ? this.toElementPosition(r) : l;
    i && this.elementMappings.push({
      id: i,
      type: "subgraph",
      position: {
        startLine: l.startLine,
        startColumn: l.startColumn,
        endLine: d.endLine,
        endColumn: d.endColumn,
        startIndex: l.startIndex,
        endIndex: d.endIndex
      }
    });
  }
  addConnectorMapping(e, n, a, r) {
    const i = e?.text?.trim() ?? "";
    if (!i) return;
    const l = this.toElementPosition(a), d = r ? this.toElementPosition(r) : l;
    this.elementMappings.push({
      id: i,
      type: "connector",
      position: {
        startLine: l.startLine,
        startColumn: l.startColumn,
        endLine: d.endLine,
        endColumn: d.endColumn,
        startIndex: l.startIndex,
        endIndex: d.endIndex
      }
    });
  }
  getElementMappings() {
    return [...this.elementMappings];
  }
  getElementById(e) {
    return this.elementMappings.find((n) => n.id === e);
  }
  getElementsOnLine(e) {
    return this.elementMappings.filter((n) => e >= n.position.startLine && e <= n.position.endLine);
  }
  getElementAtPosition(e, n) {
    const a = this.elementMappings.filter((i) => {
      const { startLine: l, startColumn: d, endLine: c, endColumn: m } = i.position;
      return !(e < l || e > c || e === l && n < d || e === c && n > m);
    });
    if (a.length === 0) return;
    const r = /* @__PURE__ */ b(({ position: i }) => [i.endLine - i.startLine, i.endColumn - i.startColumn], "span");
    return a.reduce((i, l) => {
      const [d, c] = r(i), [m, f] = r(l);
      return m !== d ? m < d ? l : i : f < c ? l : i;
    });
  }
  getMappingStats() {
    let e = 0, n = 0, a = 0, r = 0, i = 0;
    for (const l of this.elementMappings) l.type === "vertex" ? e++ : l.type === "edge" ? n++ : l.type === "subgraph" ? a++ : l.type === "connector" ? r++ : l.type === "attachment" && i++;
    return {
      vertices: e,
      edges: n,
      subgraphs: a,
      connectors: r,
      attachments: i,
      totalElements: this.elementMappings.length
    };
  }
  emitDiagnostic(e, n, a, r) {
    const i = r?.nodeId ?? r?.edgeId, l = i ? this.getElementById(i) : void 0, d = {
      id: e,
      severity: n,
      message: a,
      ...r?.nodeId ? { nodeId: r.nodeId } : {},
      ...r?.edgeId && !r?.nodeId ? { edgeId: r.edgeId } : {},
      ...l ? { position: l.position } : {}
    };
    if (this.diagnostics.some((m) => m.id === d.id && m.severity === d.severity && m.message === d.message && m.nodeId === d.nodeId && m.edgeId === d.edgeId)) return;
    this.diagnostics.push(d);
    const c = `agentflow[${e}]: ${a}`;
    n === "error" ? ne.error(c) : ne.warn(c);
  }
  emitWarning(e, n, a) {
    this.emitDiagnostic(e, "warning", n, a);
  }
  emitError(e, n, a) {
    this.emitDiagnostic(e, "error", n, a);
  }
  getDiagnostics() {
    return [...this.diagnostics];
  }
}, b(Rt, "AgentFlowDB"), Rt), Q1 = {
  getClasses: /* @__PURE__ */ b(function(e, n) {
    return n.db.getClasses();
  }, "getClasses"),
  draw: /* @__PURE__ */ b(async function(e, n, a, r) {
    ne.debug("Drawing agentflow diagram", n);
    const { securityLevel: i, agentflow: l, layout: d } = ue();
    r.db.setDiagramId(n), ne.debug("Before getData: ");
    const c = r.db.getData();
    ne.debug("Data: ", c);
    const m = A1(n, i), f = r.db.getDirection();
    c.type = r.type, c.layoutAlgorithm = x1(d), c.layoutAlgorithm === "dagre" && d === "elk" && ne.warn("flowchart-elk was moved to an external package in Mermaid v11. Please refer [release notes](https://github.com/mermaid-js/mermaid/releases/tag/v11.0.0) for more details. This diagram will be rendered using `dagre` layout as a fallback."), c.direction = f, c.nodeSpacing = l?.nodeSpacing || 50, c.rankSpacing = l?.rankSpacing || 50, c.markers = [
      "point",
      "circle",
      "cross",
      "hierarchy"
    ], c.diagramId = n, ne.debug("REF1:", c), await C1(c, m);
    const p = l?.diagramPadding ?? 8;
    Vt.insertTitle(m, "agentflowTitleText", l?.titleTopMargin ?? 0, r.db.getDiagramTitle()), E1(m, p, "agentflow", l?.useMaxWidth ?? !0);
  }, "draw")
}, Pt = (function() {
  var e = /* @__PURE__ */ b(function(g, F, A, o) {
    for (A = A || {}, o = g.length; o--; A[g[o]] = F) ;
    return A;
  }, "o"), n = [1, 5], a = [1, 4], r = [1, 3], i = [1, 6], l = [
    1,
    8,
    9,
    10,
    11,
    12,
    28,
    35,
    36,
    38,
    40,
    42,
    47,
    63,
    87,
    88,
    89,
    90,
    91,
    92,
    105,
    108,
    109,
    112,
    114,
    117,
    118,
    119,
    124,
    125,
    126,
    127,
    128
  ], d = [2, 2], c = [1, 15], m = [1, 16], f = [1, 17], p = [1, 18], E = [1, 19], k = [1, 26], L = [1, 27], w = [1, 28], x = [1, 30], u = [1, 31], h = [1, 32], y = [1, 55], S = [1, 54], ee = [1, 34], de = [1, 35], oe = [1, 36], ce = [1, 37], Ce = [1, 38], R = [1, 50], O = [1, 52], V = [1, 48], P = [1, 53], G = [1, 49], U = [1, 56], j = [1, 51], z = [1, 57], W = [1, 58], Se = [1, 39], Te = [1, 40], _e = [1, 41], De = [1, 42], ve = [1, 43], Ee = [1, 64], C = [
    1,
    8,
    9,
    10,
    11,
    12,
    28,
    33,
    35,
    36,
    38,
    40,
    42,
    47,
    63,
    87,
    88,
    89,
    90,
    91,
    92,
    105,
    108,
    109,
    112,
    114,
    117,
    118,
    119,
    124,
    125,
    126,
    127,
    128
  ], X = [1, 70], Q = [1, 68], Z = [1, 67], J = [1, 69], Be = [
    8,
    9,
    10,
    12,
    78,
    80,
    81
  ], we = [1, 88], Me = [1, 101], Ie = [1, 106], Ne = [1, 105], Re = [1, 102], Oe = [1, 98], Ve = [1, 104], Pe = [1, 100], Ge = [1, 107], Ue = [1, 103], je = [1, 108], ze = [1, 99], $e = [
    8,
    9,
    10,
    11,
    12,
    43,
    78,
    80,
    81
  ], H = [
    8,
    9,
    10,
    11,
    12,
    43,
    49,
    78,
    80,
    81
  ], se = [
    8,
    9,
    10,
    11,
    12,
    30,
    43,
    47,
    49,
    51,
    53,
    55,
    57,
    59,
    61,
    63,
    66,
    68,
    70,
    71,
    73,
    78,
    80,
    81,
    92,
    105,
    108,
    109,
    112,
    114,
    117,
    118,
    119
  ], Gt = [
    8,
    9,
    10,
    12,
    47,
    63,
    78,
    80,
    81,
    92,
    105,
    108,
    109,
    112,
    114,
    117,
    118,
    119
  ], We = [
    47,
    63,
    92,
    105,
    108,
    109,
    112,
    114,
    117,
    118,
    119
  ], Ut = [1, 131], jt = [1, 132], et = [1, 134], tt = [1, 133], zt = [
    47,
    63,
    65,
    77,
    92,
    105,
    108,
    109,
    112,
    114,
    117,
    118,
    119
  ], st = [1, 143], it = [1, 157], nt = [1, 158], at = [1, 159], rt = [1, 162], ot = [1, 161], lt = [1, 160], ut = [1, 145], dt = [1, 147], ct = [1, 151], Wt = [1, 139], Kt = [1, 140], ht = [1, 152], pt = [1, 153], gt = [1, 154], ft = [1, 155], mt = [1, 156], bt = [1, 163], yt = [1, 164], kt = [1, 141], At = [1, 142], Et = [1, 149], xt = [1, 144], Ct = [1, 148], St = [1, 146], Ke = [
    8,
    9,
    10,
    11,
    12,
    28,
    33,
    35,
    36,
    38,
    40,
    42,
    47,
    63,
    87,
    88,
    89,
    90,
    91,
    92,
    105,
    108,
    109,
    112,
    114,
    117,
    118,
    119,
    124,
    125,
    126,
    127,
    128
  ], Ht = [1, 168], He = [1, 170], N = [
    8,
    9,
    10,
    12
  ], ie = [
    8,
    9,
    10,
    11,
    12,
    15,
    47,
    63,
    92,
    108,
    109,
    112,
    114,
    117,
    118,
    119
  ], T = [1, 190], Y = [1, 186], q = [1, 187], _ = [1, 191], D = [1, 188], v = [1, 189], Ye = [
    80,
    119,
    122
  ], B = [
    8,
    9,
    10,
    11,
    12,
    13,
    15,
    28,
    30,
    33,
    35,
    36,
    43,
    47,
    63,
    78,
    87,
    88,
    89,
    90,
    91,
    92,
    93,
    108,
    112,
    114,
    117,
    118,
    119
  ], Yt = [11, 109], xe = [
    32,
    52,
    54,
    56,
    58,
    60,
    65,
    67,
    69,
    70,
    72,
    74,
    119,
    120,
    121
  ], he = [1, 269], pe = [1, 267], ge = [1, 271], fe = [1, 265], me = [1, 266], be = [1, 268], ye = [1, 270], ke = [1, 272], qe = [1, 292], qt = [
    8,
    9,
    10,
    12,
    109
  ], le = [
    8,
    9,
    10,
    11,
    12,
    63,
    87,
    108,
    109,
    112,
    113,
    114,
    115
  ], $t = {
    trace: /* @__PURE__ */ b(function() {
    }, "trace"),
    yy: {},
    symbols_: {
      error: 2,
      start: 3,
      graphConfig: 4,
      document: 5,
      line: 6,
      statement: 7,
      COMMENT: 8,
      SEMI: 9,
      NEWLINE: 10,
      SPACE: 11,
      EOF: 12,
      GRAPH: 13,
      NODIR: 14,
      DIR: 15,
      FirstStmtSeparator: 16,
      ending: 17,
      endToken: 18,
      spaceList: 19,
      spaceListNewline: 20,
      vertexStatement: 21,
      separator: 22,
      styleStatement: 23,
      linkStyleStatement: 24,
      classDefStatement: 25,
      classStatement: 26,
      clickStatement: 27,
      flow: 28,
      textNoTags: 29,
      SQS: 30,
      text: 31,
      SQE: 32,
      end: 33,
      shapeData: 34,
      global: 35,
      connector: 36,
      direction: 37,
      acc_title: 38,
      acc_title_value: 39,
      acc_descr: 40,
      acc_descr_value: 41,
      acc_descr_multiline_value: 42,
      SHAPE_DATA: 43,
      link: 44,
      node: 45,
      styledVertex: 46,
      AMP: 47,
      vertex: 48,
      STYLE_SEPARATOR: 49,
      idString: 50,
      DOUBLECIRCLESTART: 51,
      DOUBLECIRCLEEND: 52,
      PS: 53,
      PE: 54,
      "(-": 55,
      "-)": 56,
      STADIUMSTART: 57,
      STADIUMEND: 58,
      SUBROUTINESTART: 59,
      SUBROUTINEEND: 60,
      VERTEX_WITH_PROPS_START: 61,
      "NODE_STRING[field]": 62,
      COLON: 63,
      "NODE_STRING[value]": 64,
      PIPE: 65,
      CYLINDERSTART: 66,
      CYLINDEREND: 67,
      DIAMOND_START: 68,
      DIAMOND_STOP: 69,
      TAGEND: 70,
      TRAPSTART: 71,
      TRAPEND: 72,
      INVTRAPSTART: 73,
      INVTRAPEND: 74,
      linkStatement: 75,
      arrowText: 76,
      TESTSTR: 77,
      START_LINK: 78,
      edgeText: 79,
      LINK: 80,
      LINK_ID: 81,
      edgeTextToken: 82,
      STR: 83,
      MD_STR: 84,
      textToken: 85,
      keywords: 86,
      STYLE: 87,
      LINKSTYLE: 88,
      CLASSDEF: 89,
      CLASS: 90,
      CLICK: 91,
      DOWN: 92,
      UP: 93,
      textNoTagsToken: 94,
      stylesOpt: 95,
      "idString[vertex]": 96,
      "idString[class]": 97,
      CALLBACKNAME: 98,
      CALLBACKARGS: 99,
      HREF: 100,
      LINK_TARGET: 101,
      "STR[link]": 102,
      "STR[tooltip]": 103,
      alphaNum: 104,
      DEFAULT: 105,
      numList: 106,
      INTERPOLATE: 107,
      NUM: 108,
      COMMA: 109,
      style: 110,
      styleComponent: 111,
      NODE_STRING: 112,
      UNIT: 113,
      BRKT: 114,
      PCT: 115,
      idStringToken: 116,
      MINUS: 117,
      MULT: 118,
      UNICODE_TEXT: 119,
      TEXT: 120,
      TAGSTART: 121,
      EDGE_TEXT: 122,
      alphaNumToken: 123,
      direction_tb: 124,
      direction_bt: 125,
      direction_rl: 126,
      direction_lr: 127,
      direction_td: 128,
      $accept: 0,
      $end: 1
    },
    terminals_: {
      2: "error",
      8: "COMMENT",
      9: "SEMI",
      10: "NEWLINE",
      11: "SPACE",
      12: "EOF",
      13: "GRAPH",
      14: "NODIR",
      15: "DIR",
      28: "flow",
      30: "SQS",
      32: "SQE",
      33: "end",
      35: "global",
      36: "connector",
      38: "acc_title",
      39: "acc_title_value",
      40: "acc_descr",
      41: "acc_descr_value",
      42: "acc_descr_multiline_value",
      43: "SHAPE_DATA",
      47: "AMP",
      49: "STYLE_SEPARATOR",
      51: "DOUBLECIRCLESTART",
      52: "DOUBLECIRCLEEND",
      53: "PS",
      54: "PE",
      55: "(-",
      56: "-)",
      57: "STADIUMSTART",
      58: "STADIUMEND",
      59: "SUBROUTINESTART",
      60: "SUBROUTINEEND",
      61: "VERTEX_WITH_PROPS_START",
      62: "NODE_STRING[field]",
      63: "COLON",
      64: "NODE_STRING[value]",
      65: "PIPE",
      66: "CYLINDERSTART",
      67: "CYLINDEREND",
      68: "DIAMOND_START",
      69: "DIAMOND_STOP",
      70: "TAGEND",
      71: "TRAPSTART",
      72: "TRAPEND",
      73: "INVTRAPSTART",
      74: "INVTRAPEND",
      77: "TESTSTR",
      78: "START_LINK",
      80: "LINK",
      81: "LINK_ID",
      83: "STR",
      84: "MD_STR",
      87: "STYLE",
      88: "LINKSTYLE",
      89: "CLASSDEF",
      90: "CLASS",
      91: "CLICK",
      92: "DOWN",
      93: "UP",
      96: "idString[vertex]",
      97: "idString[class]",
      98: "CALLBACKNAME",
      99: "CALLBACKARGS",
      100: "HREF",
      101: "LINK_TARGET",
      102: "STR[link]",
      103: "STR[tooltip]",
      105: "DEFAULT",
      107: "INTERPOLATE",
      108: "NUM",
      109: "COMMA",
      112: "NODE_STRING",
      113: "UNIT",
      114: "BRKT",
      115: "PCT",
      117: "MINUS",
      118: "MULT",
      119: "UNICODE_TEXT",
      120: "TEXT",
      121: "TAGSTART",
      122: "EDGE_TEXT",
      124: "direction_tb",
      125: "direction_bt",
      126: "direction_rl",
      127: "direction_lr",
      128: "direction_td"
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
      [6, 1],
      [4, 2],
      [4, 2],
      [4, 2],
      [4, 2],
      [4, 3],
      [17, 2],
      [17, 1],
      [18, 1],
      [18, 1],
      [18, 1],
      [16, 1],
      [16, 1],
      [16, 2],
      [16, 1],
      [20, 2],
      [20, 2],
      [20, 2],
      [20, 1],
      [20, 1],
      [20, 1],
      [19, 2],
      [19, 1],
      [7, 2],
      [7, 2],
      [7, 2],
      [7, 2],
      [7, 2],
      [7, 2],
      [7, 9],
      [7, 10],
      [7, 6],
      [7, 7],
      [7, 4],
      [7, 4],
      [7, 7],
      [7, 8],
      [7, 4],
      [7, 5],
      [7, 1],
      [7, 2],
      [7, 2],
      [7, 1],
      [22, 1],
      [22, 1],
      [22, 1],
      [22, 1],
      [34, 2],
      [34, 1],
      [21, 4],
      [21, 3],
      [21, 4],
      [21, 2],
      [21, 2],
      [21, 1],
      [45, 1],
      [45, 6],
      [45, 5],
      [46, 1],
      [46, 3],
      [48, 4],
      [48, 4],
      [48, 6],
      [48, 4],
      [48, 4],
      [48, 4],
      [48, 8],
      [48, 4],
      [48, 4],
      [48, 4],
      [48, 6],
      [48, 4],
      [48, 4],
      [48, 4],
      [48, 4],
      [48, 4],
      [48, 1],
      [44, 2],
      [44, 3],
      [44, 3],
      [44, 1],
      [44, 3],
      [44, 4],
      [79, 1],
      [79, 2],
      [79, 1],
      [79, 1],
      [75, 1],
      [75, 2],
      [76, 3],
      [31, 1],
      [31, 2],
      [31, 1],
      [31, 1],
      [86, 1],
      [86, 1],
      [86, 1],
      [86, 1],
      [86, 1],
      [86, 1],
      [86, 1],
      [86, 1],
      [86, 1],
      [86, 1],
      [86, 1],
      [86, 1],
      [86, 1],
      [29, 1],
      [29, 2],
      [29, 1],
      [29, 1],
      [25, 5],
      [26, 5],
      [27, 2],
      [27, 4],
      [27, 3],
      [27, 5],
      [27, 3],
      [27, 5],
      [27, 5],
      [27, 7],
      [27, 2],
      [27, 4],
      [27, 2],
      [27, 4],
      [27, 4],
      [27, 6],
      [23, 5],
      [24, 5],
      [24, 5],
      [24, 9],
      [24, 9],
      [24, 7],
      [24, 7],
      [106, 1],
      [106, 3],
      [95, 1],
      [95, 3],
      [110, 1],
      [110, 2],
      [111, 1],
      [111, 1],
      [111, 1],
      [111, 1],
      [111, 1],
      [111, 1],
      [111, 1],
      [111, 1],
      [116, 1],
      [116, 1],
      [116, 1],
      [116, 1],
      [116, 1],
      [116, 1],
      [116, 1],
      [116, 1],
      [116, 1],
      [116, 1],
      [116, 1],
      [85, 1],
      [85, 1],
      [85, 1],
      [85, 1],
      [94, 1],
      [94, 1],
      [94, 1],
      [94, 1],
      [94, 1],
      [94, 1],
      [94, 1],
      [94, 1],
      [94, 1],
      [94, 1],
      [94, 1],
      [82, 1],
      [82, 1],
      [123, 1],
      [123, 1],
      [123, 1],
      [123, 1],
      [123, 1],
      [123, 1],
      [123, 1],
      [123, 1],
      [123, 1],
      [123, 1],
      [123, 1],
      [50, 1],
      [50, 2],
      [104, 1],
      [104, 2],
      [37, 1],
      [37, 1],
      [37, 1],
      [37, 1],
      [37, 1]
    ],
    performAction: /* @__PURE__ */ b(function(g, F, A, o, M, t, $) {
      var s = t.length - 1;
      switch (M) {
        case 2:
          this.$ = [];
          break;
        case 3:
          (!Array.isArray(t[s]) || t[s].length > 0) && t[s - 1].push(t[s]), this.$ = t[s - 1];
          break;
        case 4:
        case 198:
          this.$ = t[s];
          break;
        case 5:
        case 33:
        case 34:
        case 35:
        case 36:
        case 37:
          this.$ = [];
          break;
        case 13:
          o.setDirection("TB"), this.$ = "TB";
          break;
        case 14:
          o.setDirection(t[s - 1]), this.$ = t[s - 1];
          break;
        case 32:
          this.$ = t[s - 1].nodes;
          break;
        case 38:
          this.$ = o.addSubGraph(t[s - 6], t[s - 1], t[s - 4], "flow"), o.addSubgraphMapping && o.addSubgraphMapping(t[s - 6], t[s - 4], $[s - 8], $[s]);
          break;
        case 39:
          this.$ = o.addSubGraph(t[s - 7], t[s - 1], t[s - 5], "flow"), o.addVertex(this.$, void 0, void 0, void 0, void 0, void 0, void 0, t[s - 3], $[s - 3]), o.addSubgraphMapping && o.addSubgraphMapping(t[s - 7], t[s - 5], $[s - 9], $[s]);
          break;
        case 40:
          this.$ = o.addSubGraph(t[s - 3], t[s - 1], {
            text: "",
            type: "text"
          }, "flow"), o.addSubgraphMapping && o.addSubgraphMapping(t[s - 3], {
            text: "",
            type: "text"
          }, $[s - 5], $[s]);
          break;
        case 41:
          this.$ = o.addSubGraph(t[s - 4], t[s - 1], {
            text: "",
            type: "text"
          }, "flow"), o.addVertex(this.$, void 0, void 0, void 0, void 0, void 0, void 0, t[s - 3], $[s - 3]), o.addSubgraphMapping && o.addSubgraphMapping(t[s - 4], {
            text: "",
            type: "text"
          }, $[s - 6], $[s]);
          break;
        case 42:
          this.$ = o.addSubGraph(void 0, t[s - 1], void 0, "flow"), o.addSubgraphMapping && o.addSubgraphMapping(void 0, void 0, $[s - 3], $[s]);
          break;
        case 43:
          o.addGlobal(t[s - 1]), this.$ = [];
          break;
        case 44:
          this.$ = o.addConnector(t[s - 4], t[s - 2]), o.addConnectorMapping && o.addConnectorMapping(t[s - 4], t[s - 2], $[s - 6], $[s]);
          break;
        case 45:
          this.$ = o.addConnector(t[s - 5], t[s - 3]), o.addVertex(this.$, void 0, void 0, void 0, void 0, void 0, void 0, t[s - 1], $[s - 1]), o.addConnectorMapping && o.addConnectorMapping(t[s - 5], t[s - 3], $[s - 7], $[s]);
          break;
        case 46:
          this.$ = o.addConnector(t[s - 1], {
            text: "",
            type: "text"
          }), o.addConnectorMapping && o.addConnectorMapping(t[s - 1], {
            text: "",
            type: "text"
          }, $[s - 3], $[s]);
          break;
        case 47:
          this.$ = o.addConnector(t[s - 2], {
            text: "",
            type: "text"
          }), o.addVertex(this.$, void 0, void 0, void 0, void 0, void 0, void 0, t[s - 1], $[s - 1]), o.addConnectorMapping && o.addConnectorMapping(t[s - 2], {
            text: "",
            type: "text"
          }, $[s - 4], $[s]);
          break;
        case 49:
          this.$ = t[s].trim(), o.setAccTitle(this.$);
          break;
        case 50:
        case 51:
          this.$ = t[s].trim(), o.setAccDescription(this.$);
          break;
        case 56:
          this.$ = t[s - 1] + t[s];
          break;
        case 57:
          this.$ = t[s];
          break;
        case 58:
          o.addVertex(t[s - 1][t[s - 1].length - 1], void 0, void 0, void 0, void 0, void 0, void 0, t[s], $[s]), o.extendVertexMapping && o.extendVertexMapping(t[s - 1][t[s - 1].length - 1], $[s]), o.addLink(t[s - 3].stmt, t[s - 1], t[s - 2]), o.addEdgeMapping && o.addEdgeMapping(t[s - 3].stmt, t[s - 1], t[s - 2], this._$), this.$ = {
            stmt: t[s - 1],
            nodes: t[s - 1].concat(t[s - 3].nodes)
          };
          break;
        case 59:
          o.addLink(t[s - 2].stmt, t[s], t[s - 1]), o.addEdgeMapping && o.addEdgeMapping(t[s - 2].stmt, t[s], t[s - 1], this._$), this.$ = {
            stmt: t[s],
            nodes: t[s].concat(t[s - 2].nodes)
          };
          break;
        case 60:
          o.addLink(t[s - 3].stmt, t[s - 1], t[s - 2]), o.addEdgeMapping && o.addEdgeMapping(t[s - 3].stmt, t[s - 1], t[s - 2], this._$), this.$ = {
            stmt: t[s - 1],
            nodes: t[s - 1].concat(t[s - 3].nodes)
          };
          break;
        case 61:
          this.$ = {
            stmt: t[s - 1],
            nodes: t[s - 1]
          };
          break;
        case 62:
          o.addVertex(t[s - 1][t[s - 1].length - 1], void 0, void 0, void 0, void 0, void 0, void 0, t[s], $[s]), o.extendVertexMapping && o.extendVertexMapping(t[s - 1][t[s - 1].length - 1], $[s]), this.$ = {
            stmt: t[s - 1],
            nodes: t[s - 1],
            shapeData: t[s]
          };
          break;
        case 63:
          this.$ = {
            stmt: t[s],
            nodes: t[s]
          };
          break;
        case 64:
          this.$ = [t[s]];
          break;
        case 65:
          o.addVertex(t[s - 5][t[s - 5].length - 1], void 0, void 0, void 0, void 0, void 0, void 0, t[s - 4], $[s - 4]), o.extendVertexMapping && o.extendVertexMapping(t[s - 5][t[s - 5].length - 1], $[s - 4]), this.$ = t[s - 5].concat(t[s]);
          break;
        case 66:
          this.$ = t[s - 4].concat(t[s]);
          break;
        case 67:
          this.$ = t[s];
          break;
        case 68:
          this.$ = t[s - 2], o.setClass(t[s - 2], t[s]);
          break;
        case 69:
          this.$ = t[s - 3], o.addVertex(t[s - 3], t[s - 1], "square"), o.addVertexMapping && o.addVertexMapping(t[s - 3], t[s - 1], "square", this._$);
          break;
        case 70:
          this.$ = t[s - 3], o.addVertex(t[s - 3], t[s - 1], "doublecircle"), o.addVertexMapping && o.addVertexMapping(t[s - 3], t[s - 1], "doublecircle", this._$);
          break;
        case 71:
          this.$ = t[s - 5], o.addVertex(t[s - 5], t[s - 2], "circle"), o.addVertexMapping && o.addVertexMapping(t[s - 5], t[s - 2], "circle", this._$);
          break;
        case 72:
          this.$ = t[s - 3], o.addVertex(t[s - 3], t[s - 1], "ellipse"), o.addVertexMapping && o.addVertexMapping(t[s - 3], t[s - 1], "ellipse", this._$);
          break;
        case 73:
          this.$ = t[s - 3], o.addVertex(t[s - 3], t[s - 1], "stadium"), o.addVertexMapping && o.addVertexMapping(t[s - 3], t[s - 1], "stadium", this._$);
          break;
        case 74:
          this.$ = t[s - 3], o.addVertex(t[s - 3], t[s - 1], "subroutine"), o.addVertexMapping && o.addVertexMapping(t[s - 3], t[s - 1], "subroutine", this._$);
          break;
        case 75:
          this.$ = t[s - 7], o.addVertex(t[s - 7], t[s - 1], "rect", void 0, void 0, void 0, Object.fromEntries([[t[s - 5], t[s - 3]]])), o.addVertexMapping && o.addVertexMapping(t[s - 7], t[s - 1], "rect", this._$);
          break;
        case 76:
          this.$ = t[s - 3], o.addVertex(t[s - 3], t[s - 1], "cylinder"), o.addVertexMapping && o.addVertexMapping(t[s - 3], t[s - 1], "cylinder", this._$);
          break;
        case 77:
          this.$ = t[s - 3], o.addVertex(t[s - 3], t[s - 1], "round"), o.addVertexMapping && o.addVertexMapping(t[s - 3], t[s - 1], "round", this._$);
          break;
        case 78:
          this.$ = t[s - 3], o.addVertex(t[s - 3], t[s - 1], "diamond"), o.addVertexMapping && o.addVertexMapping(t[s - 3], t[s - 1], "diamond", this._$);
          break;
        case 79:
          this.$ = t[s - 5], o.addVertex(t[s - 5], t[s - 2], "hexagon"), o.addVertexMapping && o.addVertexMapping(t[s - 5], t[s - 2], "hexagon", this._$);
          break;
        case 80:
          this.$ = t[s - 3], o.addVertex(t[s - 3], t[s - 1], "odd"), o.addVertexMapping && o.addVertexMapping(t[s - 3], t[s - 1], "odd", this._$);
          break;
        case 81:
          this.$ = t[s - 3], o.addVertex(t[s - 3], t[s - 1], "trapezoid"), o.addVertexMapping && o.addVertexMapping(t[s - 3], t[s - 1], "trapezoid", this._$);
          break;
        case 82:
          this.$ = t[s - 3], o.addVertex(t[s - 3], t[s - 1], "inv_trapezoid"), o.addVertexMapping && o.addVertexMapping(t[s - 3], t[s - 1], "inv_trapezoid", this._$);
          break;
        case 83:
          this.$ = t[s - 3], o.addVertex(t[s - 3], t[s - 1], "lean_right"), o.addVertexMapping && o.addVertexMapping(t[s - 3], t[s - 1], "lean_right", this._$);
          break;
        case 84:
          this.$ = t[s - 3], o.addVertex(t[s - 3], t[s - 1], "lean_left"), o.addVertexMapping && o.addVertexMapping(t[s - 3], t[s - 1], "lean_left", this._$);
          break;
        case 85:
          this.$ = t[s], o.addVertex(t[s]), o.addVertexMapping && o.addVertexMapping(t[s], void 0, void 0, this._$);
          break;
        case 86:
          t[s - 1].text = t[s], this.$ = t[s - 1];
          break;
        case 87:
        case 88:
          t[s - 2].text = t[s - 1], this.$ = t[s - 2];
          break;
        case 89:
          this.$ = t[s];
          break;
        case 90:
          var I = o.destructLink(t[s], t[s - 2]);
          this.$ = {
            type: I.type,
            stroke: I.stroke,
            length: I.length,
            edgeSemantic: I.edgeSemantic,
            text: t[s - 1]
          };
          break;
        case 91:
          var I = o.destructLink(t[s], t[s - 2]);
          this.$ = {
            type: I.type,
            stroke: I.stroke,
            length: I.length,
            edgeSemantic: I.edgeSemantic,
            text: t[s - 1],
            id: t[s - 3]
          };
          break;
        case 92:
          this.$ = {
            text: t[s],
            type: "text"
          };
          break;
        case 93:
          this.$ = {
            text: t[s - 1].text + "" + t[s],
            type: t[s - 1].type
          };
          break;
        case 94:
          this.$ = {
            text: t[s],
            type: "string"
          };
          break;
        case 95:
          this.$ = {
            text: t[s],
            type: "markdown"
          };
          break;
        case 96:
          var I = o.destructLink(t[s]);
          this.$ = {
            type: I.type,
            stroke: I.stroke,
            length: I.length,
            edgeSemantic: I.edgeSemantic
          };
          break;
        case 97:
          var I = o.destructLink(t[s]);
          this.$ = {
            type: I.type,
            stroke: I.stroke,
            length: I.length,
            edgeSemantic: I.edgeSemantic,
            id: t[s - 1]
          };
          break;
        case 98:
          this.$ = t[s - 1];
          break;
        case 99:
          this.$ = {
            text: t[s],
            type: "text"
          };
          break;
        case 100:
          this.$ = {
            text: t[s - 1].text + "" + t[s],
            type: t[s - 1].type
          };
          break;
        case 101:
          this.$ = {
            text: t[s],
            type: "string"
          };
          break;
        case 102:
        case 119:
          this.$ = {
            text: t[s],
            type: "markdown"
          };
          break;
        case 116:
          this.$ = {
            text: t[s],
            type: "text"
          };
          break;
        case 117:
          this.$ = {
            text: t[s - 1].text + "" + t[s],
            type: t[s - 1].type
          };
          break;
        case 118:
          this.$ = {
            text: t[s],
            type: "text"
          };
          break;
        case 120:
          this.$ = t[s - 4], o.addClass(t[s - 2], t[s]);
          break;
        case 121:
          this.$ = t[s - 4], o.setClass(t[s - 2], t[s]);
          break;
        case 122:
        case 130:
          this.$ = t[s - 1], o.setClickEvent(t[s - 1], t[s]);
          break;
        case 123:
        case 131:
          this.$ = t[s - 3], o.setClickEvent(t[s - 3], t[s - 2]), o.setTooltip(t[s - 3], t[s]);
          break;
        case 124:
          this.$ = t[s - 2], o.setClickEvent(t[s - 2], t[s - 1], t[s]);
          break;
        case 125:
          this.$ = t[s - 4], o.setClickEvent(t[s - 4], t[s - 3], t[s - 2]), o.setTooltip(t[s - 4], t[s]);
          break;
        case 126:
          this.$ = t[s - 2], o.setLink(t[s - 2], t[s]);
          break;
        case 127:
          this.$ = t[s - 4], o.setLink(t[s - 4], t[s - 2]), o.setTooltip(t[s - 4], t[s]);
          break;
        case 128:
          this.$ = t[s - 4], o.setLink(t[s - 4], t[s - 2], t[s]);
          break;
        case 129:
          this.$ = t[s - 6], o.setLink(t[s - 6], t[s - 4], t[s]), o.setTooltip(t[s - 6], t[s - 2]);
          break;
        case 132:
          this.$ = t[s - 1], o.setLink(t[s - 1], t[s]);
          break;
        case 133:
          this.$ = t[s - 3], o.setLink(t[s - 3], t[s - 2]), o.setTooltip(t[s - 3], t[s]);
          break;
        case 134:
          this.$ = t[s - 3], o.setLink(t[s - 3], t[s - 2], t[s]);
          break;
        case 135:
          this.$ = t[s - 5], o.setLink(t[s - 5], t[s - 4], t[s]), o.setTooltip(t[s - 5], t[s - 2]);
          break;
        case 136:
          this.$ = t[s - 4], o.addVertex(t[s - 2], void 0, void 0, t[s]);
          break;
        case 137:
          this.$ = t[s - 4], o.updateLink([t[s - 2]], t[s]);
          break;
        case 138:
          this.$ = t[s - 4], o.updateLink(t[s - 2], t[s]);
          break;
        case 139:
          this.$ = t[s - 8], o.updateLinkInterpolate([t[s - 6]], t[s - 2]), o.updateLink([t[s - 6]], t[s]);
          break;
        case 140:
          this.$ = t[s - 8], o.updateLinkInterpolate(t[s - 6], t[s - 2]), o.updateLink(t[s - 6], t[s]);
          break;
        case 141:
          this.$ = t[s - 6], o.updateLinkInterpolate([t[s - 4]], t[s]);
          break;
        case 142:
          this.$ = t[s - 6], o.updateLinkInterpolate(t[s - 4], t[s]);
          break;
        case 143:
        case 145:
          this.$ = [t[s]];
          break;
        case 144:
        case 146:
          t[s - 2].push(t[s]), this.$ = t[s - 2];
          break;
        case 148:
          this.$ = t[s - 1] + t[s];
          break;
        case 196:
          this.$ = t[s];
          break;
        case 197:
          this.$ = t[s - 1] + "" + t[s];
          break;
        case 199:
          this.$ = t[s - 1] + "" + t[s];
          break;
        case 200:
          this.$ = {
            stmt: "dir",
            value: "TB"
          };
          break;
        case 201:
          this.$ = {
            stmt: "dir",
            value: "BT"
          };
          break;
        case 202:
          this.$ = {
            stmt: "dir",
            value: "RL"
          };
          break;
        case 203:
          this.$ = {
            stmt: "dir",
            value: "LR"
          };
          break;
        case 204:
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
        8: n,
        10: a,
        11: r,
        13: i
      },
      { 1: [3] },
      e(l, d, { 5: 7 }),
      {
        4: 8,
        8: n,
        10: a,
        11: r,
        13: i
      },
      {
        4: 9,
        8: n,
        10: a,
        11: r,
        13: i
      },
      {
        4: 10,
        8: n,
        10: a,
        11: r,
        13: i
      },
      {
        14: [1, 11],
        15: [1, 12]
      },
      {
        1: [2, 1],
        6: 13,
        7: 14,
        8: c,
        9: m,
        10: f,
        11: p,
        12: E,
        21: 20,
        23: 21,
        24: 22,
        25: 23,
        26: 24,
        27: 25,
        28: k,
        35: L,
        36: w,
        37: 29,
        38: x,
        40: u,
        42: h,
        45: 33,
        46: 44,
        47: y,
        48: 45,
        50: 46,
        63: S,
        87: ee,
        88: de,
        89: oe,
        90: ce,
        91: Ce,
        92: R,
        105: O,
        108: V,
        109: P,
        112: G,
        114: U,
        116: 47,
        117: j,
        118: z,
        119: W,
        124: Se,
        125: Te,
        126: _e,
        127: De,
        128: ve
      },
      e(l, [2, 10]),
      e(l, [2, 11]),
      e(l, [2, 12]),
      e(l, [2, 13]),
      {
        8: [1, 63],
        9: [1, 60],
        10: [1, 61],
        11: Ee,
        16: 59,
        19: 62
      },
      e(C, [2, 3]),
      e(C, [2, 4]),
      e(C, [2, 5]),
      e(C, [2, 6]),
      e(C, [2, 7]),
      e(C, [2, 8]),
      e(C, [2, 9]),
      {
        8: X,
        9: Q,
        10: Z,
        12: J,
        22: 65,
        44: 66,
        75: 71,
        78: [1, 72],
        80: [1, 74],
        81: [1, 73]
      },
      {
        8: X,
        9: Q,
        10: Z,
        12: J,
        22: 75
      },
      {
        8: X,
        9: Q,
        10: Z,
        12: J,
        22: 76
      },
      {
        8: X,
        9: Q,
        10: Z,
        12: J,
        22: 77
      },
      {
        8: X,
        9: Q,
        10: Z,
        12: J,
        22: 78
      },
      {
        8: X,
        9: Q,
        10: Z,
        12: J,
        22: 79
      },
      {
        8: X,
        9: Q,
        10: Z,
        11: [1, 80],
        12: J,
        22: 81
      },
      {
        8: X,
        9: Q,
        10: Z,
        12: J,
        22: 82
      },
      { 11: [1, 83] },
      e(C, [2, 48]),
      { 39: [1, 84] },
      { 41: [1, 85] },
      e(C, [2, 51]),
      e(Be, [2, 63], {
        19: 86,
        34: 87,
        11: Ee,
        43: we
      }),
      { 11: [1, 89] },
      { 11: [1, 90] },
      { 11: [1, 91] },
      { 11: [1, 92] },
      {
        15: Me,
        47: Ie,
        63: Ne,
        83: [1, 96],
        92: Re,
        98: [1, 93],
        100: [1, 94],
        104: 95,
        108: Oe,
        109: Ve,
        112: Pe,
        114: Ge,
        117: Ue,
        118: je,
        119: ze,
        123: 97
      },
      e(C, [2, 200]),
      e(C, [2, 201]),
      e(C, [2, 202]),
      e(C, [2, 203]),
      e(C, [2, 204]),
      e($e, [2, 64]),
      e($e, [2, 67], { 49: [1, 109] }),
      e(H, [2, 85], {
        116: 122,
        30: [1, 110],
        47: y,
        51: [1, 111],
        53: [1, 112],
        55: [1, 113],
        57: [1, 114],
        59: [1, 115],
        61: [1, 116],
        63: S,
        66: [1, 117],
        68: [1, 118],
        70: [1, 119],
        71: [1, 120],
        73: [1, 121],
        92: R,
        105: O,
        108: V,
        109: P,
        112: G,
        114: U,
        117: j,
        118: z,
        119: W
      }),
      e(se, [2, 196]),
      e(se, [2, 157]),
      e(se, [2, 158]),
      e(se, [2, 159]),
      e(se, [2, 160]),
      e(se, [2, 161]),
      e(se, [2, 162]),
      e(se, [2, 163]),
      e(se, [2, 164]),
      e(se, [2, 165]),
      e(se, [2, 166]),
      e(se, [2, 167]),
      e(l, [2, 14]),
      e(l, [2, 20]),
      e(l, [2, 21]),
      { 10: [1, 123] },
      e(l, [2, 23]),
      e(Gt, [2, 31], {
        19: 124,
        11: Ee
      }),
      e(C, [2, 32]),
      {
        45: 125,
        46: 44,
        47: y,
        48: 45,
        50: 46,
        63: S,
        92: R,
        105: O,
        108: V,
        109: P,
        112: G,
        114: U,
        116: 47,
        117: j,
        118: z,
        119: W
      },
      e(C, [2, 52]),
      e(C, [2, 53]),
      e(C, [2, 54]),
      e(C, [2, 55]),
      e(We, [2, 89], {
        76: 126,
        65: [1, 128],
        77: [1, 127]
      }),
      {
        79: 129,
        82: 130,
        83: Ut,
        84: jt,
        119: et,
        122: tt
      },
      {
        78: [1, 135],
        80: [1, 136]
      },
      e(zt, [2, 96]),
      e(C, [2, 33]),
      e(C, [2, 34]),
      e(C, [2, 35]),
      e(C, [2, 36]),
      e(C, [2, 37]),
      {
        11: st,
        13: it,
        15: nt,
        28: at,
        29: 137,
        33: rt,
        35: ot,
        36: lt,
        47: ut,
        63: dt,
        78: ct,
        83: Wt,
        84: Kt,
        86: 150,
        87: ht,
        88: pt,
        89: gt,
        90: ft,
        91: mt,
        92: bt,
        93: yt,
        94: 138,
        108: kt,
        112: At,
        114: Et,
        117: xt,
        118: Ct,
        119: St
      },
      e(Ke, d, { 5: 165 }),
      e(Ke, d, { 5: 166 }),
      {
        11: st,
        13: it,
        15: nt,
        28: at,
        29: 167,
        33: rt,
        35: ot,
        36: lt,
        47: ut,
        63: dt,
        78: ct,
        83: Wt,
        84: Kt,
        86: 150,
        87: ht,
        88: pt,
        89: gt,
        90: ft,
        91: mt,
        92: bt,
        93: yt,
        94: 138,
        108: kt,
        112: At,
        114: Et,
        117: xt,
        118: Ct,
        119: St
      },
      e(C, [2, 49]),
      e(C, [2, 50]),
      e(Be, [2, 61], { 47: Ht }),
      e(Be, [2, 62], {
        19: 169,
        11: Ee,
        43: He
      }),
      e($e, [2, 57]),
      {
        47: y,
        50: 171,
        63: S,
        92: R,
        105: O,
        108: V,
        109: P,
        112: G,
        114: U,
        116: 47,
        117: j,
        118: z,
        119: W
      },
      {
        105: [1, 172],
        106: 173,
        108: [1, 174]
      },
      {
        47: y,
        50: 175,
        63: S,
        92: R,
        105: O,
        108: V,
        109: P,
        112: G,
        114: U,
        116: 47,
        117: j,
        118: z,
        119: W
      },
      {
        47: y,
        50: 176,
        63: S,
        92: R,
        105: O,
        108: V,
        109: P,
        112: G,
        114: U,
        116: 47,
        117: j,
        118: z,
        119: W
      },
      e(N, [2, 122], {
        11: [1, 177],
        99: [1, 178]
      }),
      { 83: [1, 179] },
      e(N, [2, 130], {
        123: 181,
        11: [1, 180],
        15: Me,
        47: Ie,
        63: Ne,
        92: Re,
        108: Oe,
        109: Ve,
        112: Pe,
        114: Ge,
        117: Ue,
        118: je,
        119: ze
      }),
      e(N, [2, 132], { 11: [1, 182] }),
      e(ie, [2, 198]),
      e(ie, [2, 185]),
      e(ie, [2, 186]),
      e(ie, [2, 187]),
      e(ie, [2, 188]),
      e(ie, [2, 189]),
      e(ie, [2, 190]),
      e(ie, [2, 191]),
      e(ie, [2, 192]),
      e(ie, [2, 193]),
      e(ie, [2, 194]),
      e(ie, [2, 195]),
      {
        47: y,
        50: 183,
        63: S,
        92: R,
        105: O,
        108: V,
        109: P,
        112: G,
        114: U,
        116: 47,
        117: j,
        118: z,
        119: W
      },
      {
        31: 184,
        70: T,
        83: Y,
        84: q,
        85: 185,
        119: _,
        120: D,
        121: v
      },
      {
        31: 192,
        70: T,
        83: Y,
        84: q,
        85: 185,
        119: _,
        120: D,
        121: v
      },
      {
        31: 194,
        53: [1, 193],
        70: T,
        83: Y,
        84: q,
        85: 185,
        119: _,
        120: D,
        121: v
      },
      {
        31: 195,
        70: T,
        83: Y,
        84: q,
        85: 185,
        119: _,
        120: D,
        121: v
      },
      {
        31: 196,
        70: T,
        83: Y,
        84: q,
        85: 185,
        119: _,
        120: D,
        121: v
      },
      {
        31: 197,
        70: T,
        83: Y,
        84: q,
        85: 185,
        119: _,
        120: D,
        121: v
      },
      { 112: [1, 198] },
      {
        31: 199,
        70: T,
        83: Y,
        84: q,
        85: 185,
        119: _,
        120: D,
        121: v
      },
      {
        31: 200,
        68: [1, 201],
        70: T,
        83: Y,
        84: q,
        85: 185,
        119: _,
        120: D,
        121: v
      },
      {
        31: 202,
        70: T,
        83: Y,
        84: q,
        85: 185,
        119: _,
        120: D,
        121: v
      },
      {
        31: 203,
        70: T,
        83: Y,
        84: q,
        85: 185,
        119: _,
        120: D,
        121: v
      },
      {
        31: 204,
        70: T,
        83: Y,
        84: q,
        85: 185,
        119: _,
        120: D,
        121: v
      },
      e(se, [2, 197]),
      e(l, [2, 22]),
      e(Gt, [2, 30]),
      e(Be, [2, 59], {
        34: 205,
        19: 206,
        11: Ee,
        43: we
      }),
      e(We, [2, 86], { 11: [1, 207] }),
      { 11: [1, 208] },
      {
        31: 209,
        70: T,
        83: Y,
        84: q,
        85: 185,
        119: _,
        120: D,
        121: v
      },
      {
        80: [1, 210],
        82: 211,
        119: et,
        122: tt
      },
      e(Ye, [2, 92]),
      e(Ye, [2, 94]),
      e(Ye, [2, 95]),
      e(Ye, [2, 183]),
      e(Ye, [2, 184]),
      {
        79: 212,
        82: 130,
        83: Ut,
        84: jt,
        119: et,
        122: tt
      },
      e(zt, [2, 97]),
      {
        8: X,
        9: Q,
        10: Z,
        11: st,
        12: J,
        13: it,
        15: nt,
        22: 214,
        28: at,
        30: [1, 213],
        33: rt,
        34: 215,
        35: ot,
        36: lt,
        43: we,
        47: ut,
        63: dt,
        78: ct,
        86: 150,
        87: ht,
        88: pt,
        89: gt,
        90: ft,
        91: mt,
        92: bt,
        93: yt,
        94: 216,
        108: kt,
        112: At,
        114: Et,
        117: xt,
        118: Ct,
        119: St
      },
      e(B, [2, 116]),
      e(B, [2, 118]),
      e(B, [2, 119]),
      e(B, [2, 172]),
      e(B, [2, 173]),
      e(B, [2, 174]),
      e(B, [2, 175]),
      e(B, [2, 176]),
      e(B, [2, 177]),
      e(B, [2, 178]),
      e(B, [2, 179]),
      e(B, [2, 180]),
      e(B, [2, 181]),
      e(B, [2, 182]),
      e(B, [2, 103]),
      e(B, [2, 104]),
      e(B, [2, 105]),
      e(B, [2, 106]),
      e(B, [2, 107]),
      e(B, [2, 108]),
      e(B, [2, 109]),
      e(B, [2, 110]),
      e(B, [2, 111]),
      e(B, [2, 112]),
      e(B, [2, 113]),
      e(B, [2, 114]),
      e(B, [2, 115]),
      {
        6: 13,
        7: 14,
        8: c,
        9: m,
        10: f,
        11: p,
        12: E,
        21: 20,
        23: 21,
        24: 22,
        25: 23,
        26: 24,
        27: 25,
        28: k,
        33: [1, 217],
        35: L,
        36: w,
        37: 29,
        38: x,
        40: u,
        42: h,
        45: 33,
        46: 44,
        47: y,
        48: 45,
        50: 46,
        63: S,
        87: ee,
        88: de,
        89: oe,
        90: ce,
        91: Ce,
        92: R,
        105: O,
        108: V,
        109: P,
        112: G,
        114: U,
        116: 47,
        117: j,
        118: z,
        119: W,
        124: Se,
        125: Te,
        126: _e,
        127: De,
        128: ve
      },
      {
        6: 13,
        7: 14,
        8: c,
        9: m,
        10: f,
        11: p,
        12: E,
        21: 20,
        23: 21,
        24: 22,
        25: 23,
        26: 24,
        27: 25,
        28: k,
        33: [1, 218],
        35: L,
        36: w,
        37: 29,
        38: x,
        40: u,
        42: h,
        45: 33,
        46: 44,
        47: y,
        48: 45,
        50: 46,
        63: S,
        87: ee,
        88: de,
        89: oe,
        90: ce,
        91: Ce,
        92: R,
        105: O,
        108: V,
        109: P,
        112: G,
        114: U,
        116: 47,
        117: j,
        118: z,
        119: W,
        124: Se,
        125: Te,
        126: _e,
        127: De,
        128: ve
      },
      {
        8: X,
        9: Q,
        10: Z,
        11: st,
        12: J,
        13: it,
        15: nt,
        22: 220,
        28: at,
        30: [1, 219],
        33: rt,
        34: 221,
        35: ot,
        36: lt,
        43: we,
        47: ut,
        63: dt,
        78: ct,
        86: 150,
        87: ht,
        88: pt,
        89: gt,
        90: ft,
        91: mt,
        92: bt,
        93: yt,
        94: 216,
        108: kt,
        112: At,
        114: Et,
        117: xt,
        118: Ct,
        119: St
      },
      {
        11: Ee,
        19: 222
      },
      { 47: [1, 223] },
      e($e, [2, 56]),
      {
        11: [1, 224],
        47: y,
        63: S,
        92: R,
        105: O,
        108: V,
        109: P,
        112: G,
        114: U,
        116: 122,
        117: j,
        118: z,
        119: W
      },
      { 11: [1, 225] },
      {
        11: [1, 226],
        109: [1, 227]
      },
      e(Yt, [2, 143]),
      {
        11: [1, 228],
        47: y,
        63: S,
        92: R,
        105: O,
        108: V,
        109: P,
        112: G,
        114: U,
        116: 122,
        117: j,
        118: z,
        119: W
      },
      {
        11: [1, 229],
        47: y,
        63: S,
        92: R,
        105: O,
        108: V,
        109: P,
        112: G,
        114: U,
        116: 122,
        117: j,
        118: z,
        119: W
      },
      { 83: [1, 230] },
      e(N, [2, 124], { 11: [1, 231] }),
      e(N, [2, 126], { 11: [1, 232] }),
      { 83: [1, 233] },
      e(ie, [2, 199]),
      {
        83: [1, 234],
        101: [1, 235]
      },
      e($e, [2, 68], {
        116: 122,
        47: y,
        63: S,
        92: R,
        105: O,
        108: V,
        109: P,
        112: G,
        114: U,
        117: j,
        118: z,
        119: W
      }),
      {
        32: [1, 236],
        70: T,
        85: 237,
        119: _,
        120: D,
        121: v
      },
      e(xe, [2, 99]),
      e(xe, [2, 101]),
      e(xe, [2, 102]),
      e(xe, [2, 168]),
      e(xe, [2, 169]),
      e(xe, [2, 170]),
      e(xe, [2, 171]),
      {
        52: [1, 238],
        70: T,
        85: 237,
        119: _,
        120: D,
        121: v
      },
      {
        31: 239,
        70: T,
        83: Y,
        84: q,
        85: 185,
        119: _,
        120: D,
        121: v
      },
      {
        54: [1, 240],
        70: T,
        85: 237,
        119: _,
        120: D,
        121: v
      },
      {
        56: [1, 241],
        70: T,
        85: 237,
        119: _,
        120: D,
        121: v
      },
      {
        58: [1, 242],
        70: T,
        85: 237,
        119: _,
        120: D,
        121: v
      },
      {
        60: [1, 243],
        70: T,
        85: 237,
        119: _,
        120: D,
        121: v
      },
      { 63: [1, 244] },
      {
        67: [1, 245],
        70: T,
        85: 237,
        119: _,
        120: D,
        121: v
      },
      {
        69: [1, 246],
        70: T,
        85: 237,
        119: _,
        120: D,
        121: v
      },
      {
        31: 247,
        70: T,
        83: Y,
        84: q,
        85: 185,
        119: _,
        120: D,
        121: v
      },
      {
        32: [1, 248],
        70: T,
        85: 237,
        119: _,
        120: D,
        121: v
      },
      {
        70: T,
        72: [1, 249],
        74: [1, 250],
        85: 237,
        119: _,
        120: D,
        121: v
      },
      {
        70: T,
        72: [1, 252],
        74: [1, 251],
        85: 237,
        119: _,
        120: D,
        121: v
      },
      e(Be, [2, 58], {
        19: 169,
        11: Ee,
        43: He
      }),
      e(Be, [2, 60], { 47: Ht }),
      e(We, [2, 88]),
      e(We, [2, 87]),
      {
        65: [1, 253],
        70: T,
        85: 237,
        119: _,
        120: D,
        121: v
      },
      e(We, [2, 90]),
      e(Ye, [2, 93]),
      {
        80: [1, 254],
        82: 211,
        119: et,
        122: tt
      },
      {
        31: 255,
        70: T,
        83: Y,
        84: q,
        85: 185,
        119: _,
        120: D,
        121: v
      },
      e(Ke, d, { 5: 256 }),
      {
        8: X,
        9: Q,
        10: Z,
        12: J,
        22: 257,
        43: He
      },
      e(B, [2, 117]),
      e(C, [2, 42]),
      e(C, [2, 43]),
      {
        31: 258,
        70: T,
        83: Y,
        84: q,
        85: 185,
        119: _,
        120: D,
        121: v
      },
      e(C, [2, 46]),
      {
        8: X,
        9: Q,
        10: Z,
        12: J,
        22: 259,
        43: He
      },
      {
        46: 260,
        47: y,
        48: 45,
        50: 46,
        63: S,
        92: R,
        105: O,
        108: V,
        109: P,
        112: G,
        114: U,
        116: 47,
        117: j,
        118: z,
        119: W
      },
      {
        11: Ee,
        19: 261
      },
      {
        11: he,
        63: pe,
        87: ge,
        95: 262,
        108: fe,
        110: 263,
        111: 264,
        112: me,
        113: be,
        114: ye,
        115: ke
      },
      {
        11: he,
        63: pe,
        87: ge,
        95: 273,
        107: [1, 274],
        108: fe,
        110: 263,
        111: 264,
        112: me,
        113: be,
        114: ye,
        115: ke
      },
      {
        11: he,
        63: pe,
        87: ge,
        95: 275,
        107: [1, 276],
        108: fe,
        110: 263,
        111: 264,
        112: me,
        113: be,
        114: ye,
        115: ke
      },
      { 108: [1, 277] },
      {
        11: he,
        63: pe,
        87: ge,
        95: 278,
        108: fe,
        110: 263,
        111: 264,
        112: me,
        113: be,
        114: ye,
        115: ke
      },
      {
        47: y,
        50: 279,
        63: S,
        92: R,
        105: O,
        108: V,
        109: P,
        112: G,
        114: U,
        116: 47,
        117: j,
        118: z,
        119: W
      },
      e(N, [2, 123]),
      { 83: [1, 280] },
      {
        83: [1, 281],
        101: [1, 282]
      },
      e(N, [2, 131]),
      e(N, [2, 133], { 11: [1, 283] }),
      e(N, [2, 134]),
      e(H, [2, 69]),
      e(xe, [2, 100]),
      e(H, [2, 70]),
      {
        54: [1, 284],
        70: T,
        85: 237,
        119: _,
        120: D,
        121: v
      },
      e(H, [2, 77]),
      e(H, [2, 72]),
      e(H, [2, 73]),
      e(H, [2, 74]),
      { 112: [1, 285] },
      e(H, [2, 76]),
      e(H, [2, 78]),
      {
        69: [1, 286],
        70: T,
        85: 237,
        119: _,
        120: D,
        121: v
      },
      e(H, [2, 80]),
      e(H, [2, 81]),
      e(H, [2, 83]),
      e(H, [2, 82]),
      e(H, [2, 84]),
      e([
        11,
        47,
        63,
        92,
        105,
        108,
        109,
        112,
        114,
        117,
        118,
        119
      ], [2, 98]),
      e(We, [2, 91]),
      {
        32: [1, 287],
        70: T,
        85: 237,
        119: _,
        120: D,
        121: v
      },
      {
        6: 13,
        7: 14,
        8: c,
        9: m,
        10: f,
        11: p,
        12: E,
        21: 20,
        23: 21,
        24: 22,
        25: 23,
        26: 24,
        27: 25,
        28: k,
        33: [1, 288],
        35: L,
        36: w,
        37: 29,
        38: x,
        40: u,
        42: h,
        45: 33,
        46: 44,
        47: y,
        48: 45,
        50: 46,
        63: S,
        87: ee,
        88: de,
        89: oe,
        90: ce,
        91: Ce,
        92: R,
        105: O,
        108: V,
        109: P,
        112: G,
        114: U,
        116: 47,
        117: j,
        118: z,
        119: W,
        124: Se,
        125: Te,
        126: _e,
        127: De,
        128: ve
      },
      e(Ke, d, { 5: 289 }),
      {
        32: [1, 290],
        70: T,
        85: 237,
        119: _,
        120: D,
        121: v
      },
      e(C, [2, 47]),
      e($e, [2, 66]),
      {
        46: 291,
        47: y,
        48: 45,
        50: 46,
        63: S,
        92: R,
        105: O,
        108: V,
        109: P,
        112: G,
        114: U,
        116: 47,
        117: j,
        118: z,
        119: W
      },
      e(N, [2, 136], { 109: qe }),
      e(qt, [2, 145], {
        111: 293,
        11: he,
        63: pe,
        87: ge,
        108: fe,
        112: me,
        113: be,
        114: ye,
        115: ke
      }),
      e(le, [2, 147]),
      e(le, [2, 149]),
      e(le, [2, 150]),
      e(le, [2, 151]),
      e(le, [2, 152]),
      e(le, [2, 153]),
      e(le, [2, 154]),
      e(le, [2, 155]),
      e(le, [2, 156]),
      e(N, [2, 137], { 109: qe }),
      { 11: [1, 294] },
      e(N, [2, 138], { 109: qe }),
      { 11: [1, 295] },
      e(Yt, [2, 144]),
      e(N, [2, 120], { 109: qe }),
      e(N, [2, 121], {
        116: 122,
        47: y,
        63: S,
        92: R,
        105: O,
        108: V,
        109: P,
        112: G,
        114: U,
        117: j,
        118: z,
        119: W
      }),
      e(N, [2, 125]),
      e(N, [2, 127], { 11: [1, 296] }),
      e(N, [2, 128]),
      { 101: [1, 297] },
      { 54: [1, 298] },
      { 65: [1, 299] },
      { 69: [1, 300] },
      {
        8: X,
        9: Q,
        10: Z,
        12: J,
        22: 301,
        34: 302,
        43: we
      },
      e(C, [2, 40]),
      {
        6: 13,
        7: 14,
        8: c,
        9: m,
        10: f,
        11: p,
        12: E,
        21: 20,
        23: 21,
        24: 22,
        25: 23,
        26: 24,
        27: 25,
        28: k,
        33: [1, 303],
        35: L,
        36: w,
        37: 29,
        38: x,
        40: u,
        42: h,
        45: 33,
        46: 44,
        47: y,
        48: 45,
        50: 46,
        63: S,
        87: ee,
        88: de,
        89: oe,
        90: ce,
        91: Ce,
        92: R,
        105: O,
        108: V,
        109: P,
        112: G,
        114: U,
        116: 47,
        117: j,
        118: z,
        119: W,
        124: Se,
        125: Te,
        126: _e,
        127: De,
        128: ve
      },
      {
        8: X,
        9: Q,
        10: Z,
        12: J,
        22: 304,
        34: 305,
        43: we
      },
      e($e, [2, 65]),
      {
        11: he,
        63: pe,
        87: ge,
        108: fe,
        110: 306,
        111: 264,
        112: me,
        113: be,
        114: ye,
        115: ke
      },
      e(le, [2, 148]),
      {
        15: Me,
        47: Ie,
        63: Ne,
        92: Re,
        104: 307,
        108: Oe,
        109: Ve,
        112: Pe,
        114: Ge,
        117: Ue,
        118: je,
        119: ze,
        123: 97
      },
      {
        15: Me,
        47: Ie,
        63: Ne,
        92: Re,
        104: 308,
        108: Oe,
        109: Ve,
        112: Pe,
        114: Ge,
        117: Ue,
        118: je,
        119: ze,
        123: 97
      },
      { 101: [1, 309] },
      e(N, [2, 135]),
      e(H, [2, 71]),
      {
        31: 310,
        70: T,
        83: Y,
        84: q,
        85: 185,
        119: _,
        120: D,
        121: v
      },
      e(H, [2, 79]),
      e(Ke, d, { 5: 311 }),
      {
        8: X,
        9: Q,
        10: Z,
        12: J,
        22: 312,
        43: He
      },
      e(C, [2, 41]),
      e(C, [2, 44]),
      {
        8: X,
        9: Q,
        10: Z,
        12: J,
        22: 313,
        43: He
      },
      e(qt, [2, 146], {
        111: 293,
        11: he,
        63: pe,
        87: ge,
        108: fe,
        112: me,
        113: be,
        114: ye,
        115: ke
      }),
      e(N, [2, 141], {
        123: 181,
        11: [1, 314],
        15: Me,
        47: Ie,
        63: Ne,
        92: Re,
        108: Oe,
        109: Ve,
        112: Pe,
        114: Ge,
        117: Ue,
        118: je,
        119: ze
      }),
      e(N, [2, 142], {
        123: 181,
        11: [1, 315],
        15: Me,
        47: Ie,
        63: Ne,
        92: Re,
        108: Oe,
        109: Ve,
        112: Pe,
        114: Ge,
        117: Ue,
        118: je,
        119: ze
      }),
      e(N, [2, 129]),
      {
        32: [1, 316],
        70: T,
        85: 237,
        119: _,
        120: D,
        121: v
      },
      {
        6: 13,
        7: 14,
        8: c,
        9: m,
        10: f,
        11: p,
        12: E,
        21: 20,
        23: 21,
        24: 22,
        25: 23,
        26: 24,
        27: 25,
        28: k,
        33: [1, 317],
        35: L,
        36: w,
        37: 29,
        38: x,
        40: u,
        42: h,
        45: 33,
        46: 44,
        47: y,
        48: 45,
        50: 46,
        63: S,
        87: ee,
        88: de,
        89: oe,
        90: ce,
        91: Ce,
        92: R,
        105: O,
        108: V,
        109: P,
        112: G,
        114: U,
        116: 47,
        117: j,
        118: z,
        119: W,
        124: Se,
        125: Te,
        126: _e,
        127: De,
        128: ve
      },
      e(Ke, d, { 5: 318 }),
      e(C, [2, 45]),
      {
        11: he,
        63: pe,
        87: ge,
        95: 319,
        108: fe,
        110: 263,
        111: 264,
        112: me,
        113: be,
        114: ye,
        115: ke
      },
      {
        11: he,
        63: pe,
        87: ge,
        95: 320,
        108: fe,
        110: 263,
        111: 264,
        112: me,
        113: be,
        114: ye,
        115: ke
      },
      e(H, [2, 75]),
      e(C, [2, 38]),
      {
        6: 13,
        7: 14,
        8: c,
        9: m,
        10: f,
        11: p,
        12: E,
        21: 20,
        23: 21,
        24: 22,
        25: 23,
        26: 24,
        27: 25,
        28: k,
        33: [1, 321],
        35: L,
        36: w,
        37: 29,
        38: x,
        40: u,
        42: h,
        45: 33,
        46: 44,
        47: y,
        48: 45,
        50: 46,
        63: S,
        87: ee,
        88: de,
        89: oe,
        90: ce,
        91: Ce,
        92: R,
        105: O,
        108: V,
        109: P,
        112: G,
        114: U,
        116: 47,
        117: j,
        118: z,
        119: W,
        124: Se,
        125: Te,
        126: _e,
        127: De,
        128: ve
      },
      e(N, [2, 139], { 109: qe }),
      e(N, [2, 140], { 109: qe }),
      e(C, [2, 39])
    ],
    defaultActions: {},
    parseError: /* @__PURE__ */ b(function(g, F) {
      if (F.recoverable) this.trace(g);
      else {
        var A = new Error(g);
        throw A.hash = F, A;
      }
    }, "parseError"),
    parse: /* @__PURE__ */ b(function(g) {
      var F = this, A = [0], o = [], M = [null], t = [], $ = this.table, s = "", I = 0, Xt = 0, p1 = 0, g1 = 2, Qt = 1, f1 = t.slice.call(arguments, 1), K = Object.create(this.lexer), Fe = { yy: {} };
      for (var Ft in this.yy) Object.prototype.hasOwnProperty.call(this.yy, Ft) && (Fe.yy[Ft] = this.yy[Ft]);
      K.setInput(g, Fe.yy), Fe.yy.lexer = K, Fe.yy.parser = this, typeof K.yylloc > "u" && (K.yylloc = {});
      var Lt = K.yylloc;
      t.push(Lt);
      var m1 = K.options && K.options.ranges;
      typeof Fe.yy.parseError == "function" ? this.parseError = Fe.yy.parseError : this.parseError = Object.getPrototypeOf(this).parseError;
      function b1(re) {
        A.length = A.length - 2 * re, M.length = M.length - re, t.length = t.length - re;
      }
      b(b1, "popStack");
      function Zt() {
        var re = o.pop() || K.lex() || Qt;
        return typeof re != "number" && (re instanceof Array && (o = re, re = o.pop()), re = F.symbols_[re] || re), re;
      }
      b(Zt, "lex");
      for (var te, Bt, Le, ae, wt, Xe = {}, _t, Ae, Jt, Dt; ; ) {
        if (Le = A[A.length - 1], this.defaultActions[Le] ? ae = this.defaultActions[Le] : ((te === null || typeof te > "u") && (te = Zt()), ae = $[Le] && $[Le][te]), typeof ae > "u" || !ae.length || !ae[0]) {
          var Mt = "";
          Dt = [];
          for (_t in $[Le]) this.terminals_[_t] && _t > g1 && Dt.push("'" + this.terminals_[_t] + "'");
          K.showPosition ? Mt = "Parse error on line " + (I + 1) + `:
` + K.showPosition() + `
Expecting ` + Dt.join(", ") + ", got '" + (this.terminals_[te] || te) + "'" : Mt = "Parse error on line " + (I + 1) + ": Unexpected " + (te == Qt ? "end of input" : "'" + (this.terminals_[te] || te) + "'"), this.parseError(Mt, {
            text: K.match,
            token: this.terminals_[te] || te,
            line: K.yylineno,
            loc: Lt,
            expected: Dt
          });
        }
        if (ae[0] instanceof Array && ae.length > 1) throw new Error("Parse Error: multiple actions possible at state: " + Le + ", token: " + te);
        switch (ae[0]) {
          case 1:
            A.push(te), M.push(K.yytext), t.push(K.yylloc), A.push(ae[1]), te = null, Bt ? (te = Bt, Bt = null) : (Xt = K.yyleng, s = K.yytext, I = K.yylineno, Lt = K.yylloc, p1 > 0);
            break;
          case 2:
            if (Ae = this.productions_[ae[1]][1], Xe.$ = M[M.length - Ae], Xe._$ = {
              first_line: t[t.length - (Ae || 1)].first_line,
              last_line: t[t.length - 1].last_line,
              first_column: t[t.length - (Ae || 1)].first_column,
              last_column: t[t.length - 1].last_column
            }, m1 && (Xe._$.range = [t[t.length - (Ae || 1)].range[0], t[t.length - 1].range[1]]), wt = this.performAction.apply(Xe, [
              s,
              Xt,
              I,
              Fe.yy,
              ae[1],
              M,
              t
            ].concat(f1)), typeof wt < "u") return wt;
            Ae && (A = A.slice(0, -1 * Ae * 2), M = M.slice(0, -1 * Ae), t = t.slice(0, -1 * Ae)), A.push(this.productions_[ae[1]][0]), M.push(Xe.$), t.push(Xe._$), Jt = $[A[A.length - 2]][A[A.length - 1]], A.push(Jt);
            break;
          case 3:
            return !0;
        }
      }
      return !0;
    }, "parse")
  };
  $t.lexer = /* @__PURE__ */ (function() {
    return {
      EOF: 1,
      parseError: /* @__PURE__ */ b(function(g, F) {
        if (this.yy.parser) this.yy.parser.parseError(g, F);
        else throw new Error(g);
      }, "parseError"),
      setInput: /* @__PURE__ */ b(function(g, F) {
        return this.yy = F || this.yy || {}, this._input = g, this._more = this._backtrack = this.done = !1, this.yylineno = this.yyleng = 0, this.yytext = this.matched = this.match = "", this.conditionStack = ["INITIAL"], this.yylloc = {
          first_line: 1,
          first_column: 0,
          last_line: 1,
          last_column: 0
        }, this.options.ranges && (this.yylloc.range = [0, 0]), this.offset = 0, this;
      }, "setInput"),
      input: /* @__PURE__ */ b(function() {
        var g = this._input[0];
        return this.yytext += g, this.yyleng++, this.offset++, this.match += g, this.matched += g, g.match(/(?:\r\n?|\n).*/g) ? (this.yylineno++, this.yylloc.last_line++) : this.yylloc.last_column++, this.options.ranges && this.yylloc.range[1]++, this._input = this._input.slice(1), g;
      }, "input"),
      unput: /* @__PURE__ */ b(function(g) {
        var F = g.length, A = g.split(/(?:\r\n?|\n)/g);
        this._input = g + this._input, this.yytext = this.yytext.substr(0, this.yytext.length - F), this.offset -= F;
        var o = this.match.split(/(?:\r\n?|\n)/g);
        this.match = this.match.substr(0, this.match.length - 1), this.matched = this.matched.substr(0, this.matched.length - 1), A.length - 1 && (this.yylineno -= A.length - 1);
        var M = this.yylloc.range;
        return this.yylloc = {
          first_line: this.yylloc.first_line,
          last_line: this.yylineno + 1,
          first_column: this.yylloc.first_column,
          last_column: A ? (A.length === o.length ? this.yylloc.first_column : 0) + o[o.length - A.length].length - A[0].length : this.yylloc.first_column - F
        }, this.options.ranges && (this.yylloc.range = [M[0], M[0] + this.yyleng - F]), this.yyleng = this.yytext.length, this;
      }, "unput"),
      more: /* @__PURE__ */ b(function() {
        return this._more = !0, this;
      }, "more"),
      reject: /* @__PURE__ */ b(function() {
        if (this.options.backtrack_lexer) this._backtrack = !0;
        else return this.parseError("Lexical error on line " + (this.yylineno + 1) + `. You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).
` + this.showPosition(), {
          text: "",
          token: null,
          line: this.yylineno
        });
        return this;
      }, "reject"),
      less: /* @__PURE__ */ b(function(g) {
        this.unput(this.match.slice(g));
      }, "less"),
      pastInput: /* @__PURE__ */ b(function() {
        var g = this.matched.substr(0, this.matched.length - this.match.length);
        return (g.length > 20 ? "..." : "") + g.substr(-20).replace(/\n/g, "");
      }, "pastInput"),
      upcomingInput: /* @__PURE__ */ b(function() {
        var g = this.match;
        return g.length < 20 && (g += this._input.substr(0, 20 - g.length)), (g.substr(0, 20) + (g.length > 20 ? "..." : "")).replace(/\n/g, "");
      }, "upcomingInput"),
      showPosition: /* @__PURE__ */ b(function() {
        var g = this.pastInput(), F = new Array(g.length + 1).join("-");
        return g + this.upcomingInput() + `
` + F + "^";
      }, "showPosition"),
      test_match: /* @__PURE__ */ b(function(g, F) {
        var A, o, M;
        if (this.options.backtrack_lexer && (M = {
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
        }, this.options.ranges && (M.yylloc.range = this.yylloc.range.slice(0))), o = g[0].match(/(?:\r\n?|\n).*/g), o && (this.yylineno += o.length), this.yylloc = {
          first_line: this.yylloc.last_line,
          last_line: this.yylineno + 1,
          first_column: this.yylloc.last_column,
          last_column: o ? o[o.length - 1].length - o[o.length - 1].match(/\r?\n?/)[0].length : this.yylloc.last_column + g[0].length
        }, this.yytext += g[0], this.match += g[0], this.matches = g, this.yyleng = this.yytext.length, this.options.ranges && (this.yylloc.range = [this.offset, this.offset += this.yyleng]), this._more = !1, this._backtrack = !1, this._input = this._input.slice(g[0].length), this.matched += g[0], A = this.performAction.call(this, this.yy, this, F, this.conditionStack[this.conditionStack.length - 1]), this.done && this._input && (this.done = !1), A) return A;
        if (this._backtrack) {
          for (var t in M) this[t] = M[t];
          return !1;
        }
        return !1;
      }, "test_match"),
      next: /* @__PURE__ */ b(function() {
        if (this.done) return this.EOF;
        this._input || (this.done = !0);
        var g, F, A, o;
        this._more || (this.yytext = "", this.match = "");
        for (var M = this._currentRules(), t = 0; t < M.length; t++)
          if (A = this._input.match(this.rules[M[t]]), A && (!F || A[0].length > F[0].length)) {
            if (F = A, o = t, this.options.backtrack_lexer) {
              if (g = this.test_match(A, M[t]), g !== !1) return g;
              if (this._backtrack) {
                F = !1;
                continue;
              } else return !1;
            } else if (!this.options.flex) break;
          }
        return F ? (g = this.test_match(F, M[o]), g !== !1 ? g : !1) : this._input === "" ? this.EOF : this.parseError("Lexical error on line " + (this.yylineno + 1) + `. Unrecognized text.
` + this.showPosition(), {
          text: "",
          token: null,
          line: this.yylineno
        });
      }, "next"),
      lex: /* @__PURE__ */ b(function() {
        var g = this.next();
        return g || this.lex();
      }, "lex"),
      begin: /* @__PURE__ */ b(function(g) {
        this.conditionStack.push(g);
      }, "begin"),
      popState: /* @__PURE__ */ b(function() {
        return this.conditionStack.length - 1 > 0 ? this.conditionStack.pop() : this.conditionStack[0];
      }, "popState"),
      _currentRules: /* @__PURE__ */ b(function() {
        return this.conditionStack.length && this.conditionStack[this.conditionStack.length - 1] ? this.conditions[this.conditionStack[this.conditionStack.length - 1]].rules : this.conditions.INITIAL.rules;
      }, "_currentRules"),
      topState: /* @__PURE__ */ b(function(g) {
        return g = this.conditionStack.length - 1 - Math.abs(g || 0), g >= 0 ? this.conditionStack[g] : "INITIAL";
      }, "topState"),
      pushState: /* @__PURE__ */ b(function(g) {
        this.begin(g);
      }, "pushState"),
      stateStackSize: /* @__PURE__ */ b(function() {
        return this.conditionStack.length;
      }, "stateStackSize"),
      options: {},
      performAction: /* @__PURE__ */ b(function(g, F, A, o) {
        switch (A) {
          case 0:
            return this.begin("acc_title"), 38;
          case 1:
            return this.popState(), "acc_title_value";
          case 2:
            return this.begin("acc_descr"), 40;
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
            return this.pushState("shapeData"), F.yytext = "", 43;
          case 8:
            return this.pushState("shapeDataStr"), 43;
          case 9:
            return this.popState(), 43;
          case 10:
            return F.yytext = F.yytext.replace(/\n\s*/g, "<br/>"), 43;
          case 11:
            return 43;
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
            return 98;
          case 17:
            this.popState();
            break;
          case 18:
            return 99;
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
            return 87;
          case 26:
            return 105;
          case 27:
            return 88;
          case 28:
            return 107;
          case 29:
            return 89;
          case 30:
            return 90;
          case 31:
            return 100;
          case 32:
            this.begin("click");
            break;
          case 33:
            this.popState();
            break;
          case 34:
            return 91;
          case 35:
            return g.lex.firstGraph() && this.begin("dir"), 13;
          case 36:
            return g.lex.firstGraph() ? (this.begin("dir"), 13) : 112;
          case 37:
            return 28;
          case 38:
            return 36;
          case 39:
            return 35;
          case 40:
            return 33;
          case 41:
            return 101;
          case 42:
            return 101;
          case 43:
            return 101;
          case 44:
            return 101;
          case 45:
            return this.popState(), 14;
          case 46:
            return this.popState(), 15;
          case 47:
            return this.popState(), 15;
          case 48:
            return this.popState(), 15;
          case 49:
            return this.popState(), 15;
          case 50:
            return this.popState(), 15;
          case 51:
            return this.popState(), 15;
          case 52:
            return this.popState(), 15;
          case 53:
            return this.popState(), 15;
          case 54:
            return this.popState(), 15;
          case 55:
            return this.popState(), 15;
          case 56:
            return 124;
          case 57:
            return 125;
          case 58:
            return 126;
          case 59:
            return 127;
          case 60:
            return 128;
          case 61:
            return 81;
          case 62:
            return 108;
          case 63:
            return 114;
          case 64:
            return 49;
          case 65:
            return 63;
          case 66:
            return 47;
          case 67:
            return 9;
          case 68:
            return 109;
          case 69:
            return 118;
          case 70:
            return this.popState(), 80;
          case 71:
            return this.pushState("edgeText"), 78;
          case 72:
            return 122;
          case 73:
            return 80;
          case 74:
            break;
          case 75:
            return this.popState(), 56;
          case 76:
            return "TEXT";
          case 77:
            return this.pushState("ellipseText"), 55;
          case 78:
            return this.popState(), 58;
          case 79:
            return this.pushState("text"), 57;
          case 80:
            return this.popState(), 60;
          case 81:
            return this.pushState("text"), 59;
          case 82:
            return 61;
          case 83:
            return this.pushState("text"), 70;
          case 84:
            return this.popState(), 67;
          case 85:
            return this.pushState("text"), 66;
          case 86:
            return this.popState(), 52;
          case 87:
            return this.pushState("text"), 51;
          case 88:
            break;
          case 89:
            return this.popState(), 72;
          case 90:
            return this.popState(), 74;
          case 91:
            return 120;
          case 92:
            return this.pushState("trapText"), 71;
          case 93:
            return this.pushState("trapText"), 73;
          case 94:
            return 121;
          case 95:
            return 70;
          case 96:
            return 93;
          case 97:
            return "SEP";
          case 98:
            return 92;
          case 99:
            return 118;
          case 100:
            return 114;
          case 101:
            return 47;
          case 102:
            return 8;
          case 103:
            return 112;
          case 104:
            return 117;
          case 105:
            return 119;
          case 106:
            return this.popState(), 65;
          case 107:
            return this.pushState("text"), 65;
          case 108:
            return this.popState(), 54;
          case 109:
            return this.pushState("text"), 53;
          case 110:
            return this.popState(), 32;
          case 111:
            return this.pushState("text"), 30;
          case 112:
            return this.popState(), 69;
          case 113:
            return this.pushState("text"), 68;
          case 114:
            break;
          case 115:
            return "TEXT";
          case 116:
            return "QUOTE";
          case 117:
            return 10;
          case 118:
            return 11;
          case 119:
            return 12;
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
        /^(?:agentflow-beta\b)/,
        /^(?:agentflow(?=[\s;]|$))/,
        /^(?:flow\b)/,
        /^(?:connector\b)/,
        /^(?:global\b[ \t]*)/,
        /^(?:end\b[ \t]*)/,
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
        /^(?:[^\s\"]+@(?=[^\{\"]))/,
        /^(?:[0-9]+)/,
        /^(?:#)/,
        /^(?::::)/,
        /^(?::)/,
        /^(?:&)/,
        /^(?:;)/,
        /^(?:,)/,
        /^(?:\*)/,
        /^(?:\s*--+[x>]\s*)/,
        /^(?:\s*--\s*)/,
        /^(?:[^-]|-(?!-)+)/,
        /^(?:\s*-\.+-\s*)/,
        /^(?:%%(?!\{)[^\n]*)/,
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
        /^(?:%%(?!\{)[^\n]*)/,
        /^(?:[\\(?=\])][\]])/,
        /^(?:\/(?=\])\])/,
        /^(?:\/(?!\])|\\(?!\])|(?:[^\\\[\]\(\)\{\}\/%]+|(?!))+)/,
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
        /^(?:[ \t]*%%(?!\{)[^\n]*)/,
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
        /^(?:%%(?!\{)[^\n]*)/,
        /^(?:(?:[^\[\]\(\)\{\}\|\"%]+|(?!))+)/,
        /^(?:")/,
        /^(?:(\r?\n)+)/,
        /^(?:\s)/,
        /^(?:$)/
      ],
      conditions: {
        shapeDataEndBracket: {
          rules: [
            21,
            24,
            77,
            79,
            81,
            85,
            87,
            92,
            93,
            107,
            109,
            111,
            113
          ],
          inclusive: !1
        },
        shapeDataStr: {
          rules: [
            9,
            10,
            21,
            24,
            77,
            79,
            81,
            85,
            87,
            92,
            93,
            107,
            109,
            111,
            113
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
            77,
            79,
            81,
            85,
            87,
            92,
            93,
            107,
            109,
            111,
            113
          ],
          inclusive: !1
        },
        callbackargs: {
          rules: [
            17,
            18,
            21,
            24,
            77,
            79,
            81,
            85,
            87,
            92,
            93,
            107,
            109,
            111,
            113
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
            77,
            79,
            81,
            85,
            87,
            92,
            93,
            107,
            109,
            111,
            113
          ],
          inclusive: !1
        },
        href: {
          rules: [
            21,
            24,
            77,
            79,
            81,
            85,
            87,
            92,
            93,
            107,
            109,
            111,
            113
          ],
          inclusive: !1
        },
        click: {
          rules: [
            21,
            24,
            33,
            34,
            77,
            79,
            81,
            85,
            87,
            92,
            93,
            107,
            109,
            111,
            113
          ],
          inclusive: !1
        },
        edgeText: {
          rules: [
            21,
            24,
            70,
            72,
            77,
            79,
            81,
            85,
            87,
            92,
            93,
            107,
            109,
            111,
            113
          ],
          inclusive: !1
        },
        trapText: {
          rules: [
            21,
            24,
            77,
            79,
            81,
            85,
            87,
            88,
            89,
            90,
            91,
            92,
            93,
            107,
            109,
            111,
            113
          ],
          inclusive: !1
        },
        ellipseText: {
          rules: [
            21,
            24,
            74,
            75,
            76,
            77,
            79,
            81,
            85,
            87,
            92,
            93,
            107,
            109,
            111,
            113
          ],
          inclusive: !1
        },
        text: {
          rules: [
            21,
            24,
            77,
            78,
            79,
            80,
            81,
            84,
            85,
            86,
            87,
            92,
            93,
            106,
            107,
            108,
            109,
            110,
            111,
            112,
            113,
            114,
            115
          ],
          inclusive: !1
        },
        vertex: {
          rules: [
            21,
            24,
            77,
            79,
            81,
            85,
            87,
            92,
            93,
            107,
            109,
            111,
            113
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
            77,
            79,
            81,
            85,
            87,
            92,
            93,
            107,
            109,
            111,
            113
          ],
          inclusive: !1
        },
        acc_descr_multiline: {
          rules: [
            5,
            6,
            21,
            24,
            77,
            79,
            81,
            85,
            87,
            92,
            93,
            107,
            109,
            111,
            113
          ],
          inclusive: !1
        },
        acc_descr: {
          rules: [
            3,
            21,
            24,
            77,
            79,
            81,
            85,
            87,
            92,
            93,
            107,
            109,
            111,
            113
          ],
          inclusive: !1
        },
        acc_title: {
          rules: [
            1,
            21,
            24,
            77,
            79,
            81,
            85,
            87,
            92,
            93,
            107,
            109,
            111,
            113
          ],
          inclusive: !1
        },
        md_string: {
          rules: [
            19,
            20,
            21,
            24,
            77,
            79,
            81,
            85,
            87,
            92,
            93,
            107,
            109,
            111,
            113
          ],
          inclusive: !1
        },
        string: {
          rules: [
            21,
            22,
            23,
            24,
            77,
            79,
            81,
            85,
            87,
            92,
            93,
            107,
            109,
            111,
            113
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
            77,
            79,
            81,
            82,
            83,
            85,
            87,
            92,
            93,
            94,
            95,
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
            107,
            109,
            111,
            113,
            116,
            117,
            118,
            119
          ],
          inclusive: !0
        }
      }
    };
  })();
  function Tt() {
    this.yy = {};
  }
  return b(Tt, "Parser"), Tt.prototype = $t, $t.Parser = Tt, new Tt();
})();
Pt.parser = Pt;
var c1 = Pt, h1 = Object.assign({}, c1);
h1.parse = (e) => {
  const n = e.replace(/}[^\S\n]*\n/g, `}
`);
  return c1.parse(n);
};
var Z1 = h1, J1 = /* @__PURE__ */ b((e) => {
  const { theme: n, bkgColorArray: a, borderColorArray: r } = e;
  if (!S1(n, r)) return "";
  const i = T1(e.look), l = _1(a), d = D1(e.THEME_COLOR_LIMIT, r), c = /* @__PURE__ */ b((p) => r[p % r.length], "border"), m = /* @__PURE__ */ b((p) => l ? `fill: ${a[p % a.length]};` : "", "fill");
  let f = "";
  for (const p of H1) {
    const E = vt.get(p), k = `[data-look="${i}"].node.${r1(p)}`;
    f += `

    ${k} rect,
    ${k} path,
    ${k} polygon {
      stroke: ${c(E)};
      ${m(E)}
    }
`;
  }
  for (let p = 0; p < o1(d); p++) {
    const E = l1(p, d), k = `[data-look="${i}"][data-color-id="color-${E}"].cluster`, L = `[data-look="${i}"][data-color-id="color-${E}"].node`, w = /* @__PURE__ */ b((x) => `${k} ${x}, ${L} ${x}`, "rule");
    f += `

    ${w("rect")},
    ${w("path")} {
      stroke: ${c(E)};
      ${m(E)}
    }
`;
  }
  return f;
}, "genColor"), es = /* @__PURE__ */ b((e, n) => {
  const a = $1, r = a(e, "r"), i = a(e, "g"), l = a(e, "b");
  return v1(r, i, l, n);
}, "fade"), os = {
  parser: Z1,
  get db() {
    return new X1();
  },
  renderer: Q1,
  styles: /* @__PURE__ */ b((e) => `${J1(e)}
  .label {
    font-family: ${e.fontFamily};
    color: ${e.nodeTextColor || e.textColor};
  }
  .cluster-label text {
    fill: ${e.titleColor};
  }
  .cluster-label span {
    color: ${e.titleColor};
  }
  .cluster-label span p {
    background-color: transparent;
  }

  .label text,span {
    fill: ${e.nodeTextColor || e.textColor};
    color: ${e.nodeTextColor || e.textColor};
  }

  .node rect,
  .node circle,
  .node ellipse,
  .node polygon,
  .node path {
    fill: ${e.mainBkg};
    stroke: ${e.nodeBorder};
    stroke-width: ${e.strokeWidth ?? 1}px;
  }
  .rough-node .label text , .node .label text, .image-shape .label, .icon-shape .label {
    text-anchor: middle;
  }
  .node .katex path {
    fill: ${e.nodeTextColor || e.textColor};
    stroke: ${e.nodeTextColor || e.textColor};
    stroke-width: 1px;
  }

  .rough-node .label,.node .label, .image-shape .label, .icon-shape .label {
    text-align: center;
  }
  .node.clickable {
    cursor: pointer;
  }


  .root .anchor path {
    fill: ${e.lineColor} !important;
    stroke-width: 0;
    stroke: ${e.lineColor};
  }

  .arrowheadPath {
    fill: ${e.arrowheadColor};
  }

  .edgePaths .path {
    stroke: ${e.lineColor};
    stroke-width: ${e.strokeWidth ?? 2}px;
  }

  .flowchart-link {
    stroke: ${e.lineColor};
    fill: none;
  }

  .edgeLabel {
    background-color: ${e.edgeLabelBackground};
    p {
      background-color: ${e.edgeLabelBackground};
    }
    rect {
      opacity: 0.5;
      background-color: ${e.edgeLabelBackground};
      fill: ${e.edgeLabelBackground};
    }
    text-align: center;
  }

  /* For html labels only */
  .labelBkg {
    background-color: ${es(e.edgeLabelBackground, 0.5)};
  }

  .cluster rect {
    fill: ${e.clusterBkg};
    stroke: ${e.clusterBorder};
    stroke-width: 1px;
  }

  .flow-cluster rect {
    fill: none;
    stroke: ${e.clusterBorder};
    stroke-width: 0.75px;
  }

  .node .collapsed-indicator {
    fill: ${e.nodeBorder};
    stroke: none;
    stroke-width: 0;
    opacity: 0.5;
  }

  .node .collapsed-separator {
    stroke-width: 0.75px;
  }

  .cluster text {
    fill: ${e.titleColor};
  }

  .cluster span {
    color: ${e.titleColor};
  }
  /* .cluster div {
    color: ${e.titleColor};
  } */

  div.mermaidTooltip {
    position: absolute;
    text-align: center;
    max-width: 200px;
    padding: 2px;
    font-family: ${e.fontFamily};
    font-size: 12px;
    background: ${e.tertiaryColor};
    border: 1px solid ${e.border2};
    border-radius: 2px;
    pointer-events: none;
    z-index: 100;
  }

  .agentflowTitleText {
    text-anchor: middle;
    font-size: 18px;
    fill: ${e.textColor};
  }

  rect.text {
    fill: none;
    stroke-width: 0;
  }

  .icon-shape, .image-shape {
    background-color: ${e.edgeLabelBackground};
    p {
      background-color: ${e.edgeLabelBackground};
      padding: 2px;
    }
    .label rect {
      opacity: 0.5;
      background-color: ${e.edgeLabelBackground};
      fill: ${e.edgeLabelBackground};
    }
    text-align: center;
  }
  ${k1()}
`, "getStyles"),
  init: /* @__PURE__ */ b((e) => {
    e.agentflow ?? (e.agentflow = {}), e.layout && e1({ layout: e.layout }), e.flowchart ?? (e.flowchart = {}), e.flowchart.arrowMarkerAbsolute = e.arrowMarkerAbsolute, e1({ flowchart: { arrowMarkerAbsolute: e.arrowMarkerAbsolute } });
  }, "init")
};
export {
  os as diagram
};
