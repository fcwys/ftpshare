import { n as m, R as x, a8 as I, E as V, v as L, ap as j, a as G, H as J, u as K } from "./engine-Cqwba5Lg.js";
var b, v, A = "", z = "", N = "", M = [], R = /* @__PURE__ */ new Map(), C = /* @__PURE__ */ m((e) => J(e, K()), "sanitizeText"), $ = /* @__PURE__ */ m((e) => {
  switch (e.type) {
    case "terminal":
      return {
        ...e,
        value: C(e.value)
      };
    case "nonterminal":
      return {
        ...e,
        name: C(e.name)
      };
    case "sequence":
      return {
        ...e,
        elements: e.elements.map($)
      };
    case "choice":
      return {
        ...e,
        alternatives: e.alternatives.map($)
      };
    case "optional":
      return {
        ...e,
        element: $(e.element)
      };
    case "repetition":
      return {
        ...e,
        element: $(e.element),
        separator: e.separator ? $(e.separator) : void 0
      };
    case "special":
      return {
        ...e,
        text: C(e.text)
      };
  }
}, "sanitizeAstNode"), Q = /* @__PURE__ */ m(() => {
  A = "", z = "", N = "", M.length = 0, R.clear(), L(), x.debug("[Railroad] Database cleared");
}, "clear"), D = /* @__PURE__ */ m((e) => {
  A = C(e), x.debug("[Railroad] Title set:", e);
}, "setTitle"), O = /* @__PURE__ */ m(() => A, "getTitle"), U = {
  clear: Q,
  setTitle: D,
  getTitle: O,
  addRule: /* @__PURE__ */ m((e) => {
    const a = {
      ...e,
      name: C(e.name),
      definition: $(e.definition),
      comment: e.comment ? C(e.comment) : void 0
    };
    x.debug("[Railroad] Adding rule:", a.name), R.has(a.name) && x.warn(`[Railroad] Rule '${a.name}' is already defined. Overwriting.`), M.push(a), R.set(a.name, a);
  }, "addRule"),
  getRules: /* @__PURE__ */ m(() => M, "getRules"),
  getRule: /* @__PURE__ */ m((e) => R.get(e), "getRule"),
  setAccTitle: /* @__PURE__ */ m((e) => {
    z = C(e).replace(/^\s+/g, ""), x.debug("[Railroad] Accessibility title set:", e);
  }, "setAccTitle"),
  getAccTitle: /* @__PURE__ */ m(() => z, "getAccTitle"),
  setAccDescription: /* @__PURE__ */ m((e) => {
    N = C(e).replace(/\n\s+/g, `
`), x.debug("[Railroad] Accessibility description set:", e);
  }, "setAccDescription"),
  getAccDescription: /* @__PURE__ */ m(() => N, "getAccDescription"),
  setDiagramTitle: D,
  getDiagramTitle: O
}, f = {
  compactMode: !1,
  padding: 10,
  verticalSeparation: 8,
  horizontalSeparation: 10,
  arcRadius: 10,
  fontSize: 14,
  fontFamily: "monospace",
  terminalFill: "#FFFFC0",
  terminalStroke: "#000000",
  terminalTextColor: "#000000",
  nonTerminalFill: "#FFFFFF",
  nonTerminalStroke: "#000000",
  nonTerminalTextColor: "#000000",
  lineColor: "#000000",
  strokeWidth: 2,
  markerFill: "#000000",
  commentFill: "#E8E8E8",
  commentStroke: "#888888",
  commentTextColor: "#666666",
  specialFill: "#F0E0FF",
  specialStroke: "#8800CC",
  ruleNameColor: "#000066",
  showMarkers: !0,
  markerRadius: 5
}, Z = /^#(?:[\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$|^(?:rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch)\([\d\s%+,./-]+\)$|^[a-z]+$/i, _ = /^[\w "',.-]+$/, X = /* @__PURE__ */ new Set([
  "compactMode",
  "padding",
  "verticalSeparation",
  "horizontalSeparation",
  "arcRadius",
  "fontSize",
  "fontFamily",
  "terminalFill",
  "terminalStroke",
  "terminalTextColor",
  "nonTerminalFill",
  "nonTerminalStroke",
  "nonTerminalTextColor",
  "lineColor",
  "strokeWidth",
  "markerFill",
  "commentFill",
  "commentStroke",
  "commentTextColor",
  "specialFill",
  "specialStroke",
  "ruleNameColor",
  "showMarkers",
  "markerRadius"
]), q = /* @__PURE__ */ m((e) => e ? Object.keys(e).every((a) => a === "railroad" || X.has(a)) : !1, "isRailroadStyleOptions"), Y = /* @__PURE__ */ m((e) => e ? "railroad" in e && e.railroad ? e.railroad : q(e) ? e : {} : {}, "extractRailroadOverrides"), ee = /* @__PURE__ */ m((e) => {
  if (!e || q(e)) return {};
  const { railroad: a, svgId: r, theme: t, look: i, ...n } = e;
  return n;
}, "extractThemeOverrides"), d = /* @__PURE__ */ m((e, a) => {
  if (typeof e != "string") return a;
  const r = e.trim();
  return Z.test(r) ? r : a;
}, "sanitizeColorValue"), H = /* @__PURE__ */ m((e, a) => {
  if (typeof e != "string") return a;
  const r = e.trim();
  return _.test(r) ? r : a;
}, "sanitizeFontFamilyValue"), S = /* @__PURE__ */ m((e, a) => {
  const r = typeof e == "number" ? e : typeof e == "string" ? Number.parseFloat(e) : NaN;
  return Number.isFinite(r) && r >= 0 ? r : a;
}, "sanitizeNumberValue"), te = /* @__PURE__ */ m((e) => {
  const a = typeof e == "number" ? e : typeof e == "string" ? Number.parseFloat(e) : NaN;
  return Number.isFinite(a) && a > 0 ? a : void 0;
}, "parseThemeFontSize"), re = /* @__PURE__ */ m((e) => {
  const a = H(e.fontFamily, f.fontFamily), r = te(e.fontSize) ?? f.fontSize;
  return {
    ...f,
    fontFamily: a,
    fontSize: r,
    terminalFill: d(e.secondBkg ?? e.secondaryColor, f.terminalFill),
    terminalStroke: d(e.secondaryBorderColor ?? e.lineColor, f.terminalStroke),
    terminalTextColor: d(e.secondaryTextColor ?? e.textColor, f.terminalTextColor),
    nonTerminalFill: d(e.mainBkg ?? e.background, f.nonTerminalFill),
    nonTerminalStroke: d(e.primaryBorderColor ?? e.lineColor, f.nonTerminalStroke),
    nonTerminalTextColor: d(e.primaryTextColor ?? e.textColor, f.nonTerminalTextColor),
    lineColor: d(e.lineColor, f.lineColor),
    markerFill: d(e.lineColor, f.markerFill),
    commentFill: d(e.labelBackground ?? e.tertiaryColor, f.commentFill),
    commentStroke: d(e.tertiaryBorderColor ?? e.lineColor, f.commentStroke),
    commentTextColor: d(e.tertiaryTextColor ?? e.textColor, f.commentTextColor),
    specialFill: d(e.tertiaryColor ?? e.secondaryColor, f.specialFill),
    specialStroke: d(e.tertiaryBorderColor ?? e.secondaryBorderColor, f.specialStroke),
    ruleNameColor: d(e.titleColor ?? e.textColor, f.ruleNameColor)
  };
}, "buildThemeDefaults"), B = /* @__PURE__ */ m((e) => {
  const a = V(), r = re({
    ...j(),
    ...a.themeVariables ?? {},
    ...ee(e)
  }), t = {
    ...a.railroad ?? {},
    ...Y(e)
  };
  return {
    compactMode: t.compactMode ?? r.compactMode,
    padding: S(t.padding, r.padding),
    verticalSeparation: S(t.verticalSeparation, r.verticalSeparation),
    horizontalSeparation: S(t.horizontalSeparation, r.horizontalSeparation),
    arcRadius: S(t.arcRadius, r.arcRadius),
    fontSize: S(t.fontSize, r.fontSize),
    fontFamily: H(t.fontFamily, r.fontFamily),
    terminalFill: d(t.terminalFill, r.terminalFill),
    terminalStroke: d(t.terminalStroke, r.terminalStroke),
    terminalTextColor: d(t.terminalTextColor, r.terminalTextColor),
    nonTerminalFill: d(t.nonTerminalFill, r.nonTerminalFill),
    nonTerminalStroke: d(t.nonTerminalStroke, r.nonTerminalStroke),
    nonTerminalTextColor: d(t.nonTerminalTextColor, r.nonTerminalTextColor),
    lineColor: d(t.lineColor, r.lineColor),
    strokeWidth: S(t.strokeWidth, r.strokeWidth),
    markerFill: d(t.markerFill, r.markerFill),
    commentFill: d(t.commentFill, r.commentFill),
    commentStroke: d(t.commentStroke, r.commentStroke),
    commentTextColor: d(t.commentTextColor, r.commentTextColor),
    specialFill: d(t.specialFill, r.specialFill),
    specialStroke: d(t.specialStroke, r.specialStroke),
    ruleNameColor: d(t.ruleNameColor, r.ruleNameColor),
    showMarkers: t.showMarkers ?? r.showMarkers,
    markerRadius: S(t.markerRadius, r.markerRadius)
  };
}, "buildRailroadStyleOptions"), ne = /* @__PURE__ */ m((e) => {
  const { fontFamily: a, fontSize: r, terminalFill: t, terminalStroke: i, terminalTextColor: n, nonTerminalFill: p, nonTerminalStroke: s, nonTerminalTextColor: l, lineColor: u, strokeWidth: o, markerFill: g, commentFill: c, commentStroke: h, commentTextColor: k, specialFill: F, specialStroke: w, ruleNameColor: y } = B(e);
  return `
  .railroad-diagram {
    font-family: ${a};
    font-size: ${r}px;
  }

  .railroad-terminal rect {
    fill: ${t};
    stroke: ${i};
    stroke-width: ${o}px;
  }

  .railroad-terminal text {
    fill: ${n};
    font-family: ${a};
    font-size: ${r}px;
    text-anchor: middle;
    dominant-baseline: middle;
  }

  .railroad-nonterminal rect {
    fill: ${p};
    stroke: ${s};
    stroke-width: ${o}px;
  }

  .railroad-nonterminal text {
    fill: ${l};
    font-family: ${a};
    font-size: ${r}px;
    text-anchor: middle;
    dominant-baseline: middle;
  }

  .railroad-line {
    stroke: ${u};
    stroke-width: ${o}px;
    fill: none;
  }

  .railroad-start circle,
  .railroad-end circle {
    fill: ${g};
  }

  .railroad-comment ellipse {
    fill: ${c};
    stroke: ${h};
    stroke-width: ${o}px;
  }

  .railroad-comment text {
    fill: ${k};
    font-style: italic;
    font-family: ${a};
    font-size: ${r}px;
    text-anchor: middle;
    dominant-baseline: middle;
  }

  .railroad-special rect {
    fill: ${F};
    stroke: ${w};
    stroke-width: ${o}px;
    stroke-dasharray: 5,3;
  }

  .railroad-special text {
    fill: ${l};
    font-family: ${a};
    font-size: ${r}px;
    text-anchor: middle;
    dominant-baseline: middle;
  }

  .railroad-rule-name {
    font-weight: bold;
    fill: ${y};
    font-family: ${a};
    font-size: ${r}px;
  }

  .railroad-group {
    /* Grouping container, no specific styles */
  }
`;
}, "getStyles"), T = (b = class {
  constructor() {
    this.d = "";
  }
  moveTo(e, a) {
    return this.d += `M ${e} ${a} `, this;
  }
  lineTo(e, a) {
    return this.d += `L ${e} ${a} `, this;
  }
  horizontalTo(e) {
    return this.d += `H ${e} `, this;
  }
  verticalTo(e) {
    return this.d += `V ${e} `, this;
  }
  arcTo(e, a, r, t, i, n, p) {
    return this.d += `A ${e} ${a} ${r} ${t ? 1 : 0} ${i ? 1 : 0} ${n} ${p} `, this;
  }
  build() {
    return this.d.trim();
  }
}, m(b, "PathBuilder"), b), ie = (v = class {
  constructor(e, a = B()) {
    this.textCache = /* @__PURE__ */ new Map(), this.svg = e, this.config = a;
  }
  measureText(e) {
    if (this.textCache.has(e)) return this.textCache.get(e);
    const a = this.svg.append("text").attr("font-family", this.config.fontFamily).attr("font-size", this.config.fontSize).text(e), r = a.node().getBBox(), t = {
      width: r.width,
      height: r.height
    };
    return a.remove(), this.textCache.set(e, t), t;
  }
  renderTerminal(e, a) {
    const r = this.measureText(a), t = r.width + this.config.padding * 2, i = r.height + this.config.padding * 2, n = e.append("g").attr("class", "railroad-terminal");
    return n.append("rect").attr("x", 0).attr("y", 0).attr("width", t).attr("height", i).attr("rx", 10).attr("ry", 10), n.append("text").attr("x", t / 2).attr("y", i / 2).text(a), {
      element: n.node(),
      dimensions: {
        width: t,
        height: i,
        up: i / 2,
        down: i / 2
      }
    };
  }
  renderNonTerminal(e, a) {
    const r = this.measureText(a), t = r.width + this.config.padding * 2, i = r.height + this.config.padding * 2, n = e.append("g").attr("class", "railroad-nonterminal");
    return n.append("rect").attr("x", 0).attr("y", 0).attr("width", t).attr("height", i), n.append("text").attr("x", t / 2).attr("y", i / 2).text(a), {
      element: n.node(),
      dimensions: {
        width: t,
        height: i,
        up: i / 2,
        down: i / 2
      }
    };
  }
  renderSequence(e, a) {
    const r = a.map((l) => this.renderExpression(e, l));
    let t = 0, i = 0, n = 0;
    for (const l of r)
      t += l.dimensions.width, i = Math.max(i, l.dimensions.up), n = Math.max(n, l.dimensions.down);
    t += (r.length - 1) * this.config.horizontalSeparation;
    const p = e.append("g").attr("class", "railroad-sequence");
    let s = 0;
    for (let l = 0; l < r.length; l++) {
      const u = r[l], o = i - u.dimensions.up;
      if (p.node().appendChild(u.element).setAttribute("transform", `translate(${s}, ${o})`), l < r.length - 1) {
        const g = s + u.dimensions.width, c = g + this.config.horizontalSeparation, h = i;
        p.append("path").attr("class", "railroad-line").attr("d", new T().moveTo(g, h).lineTo(c, h).build());
      }
      s += u.dimensions.width + this.config.horizontalSeparation;
    }
    return {
      element: p.node(),
      dimensions: {
        width: t,
        height: i + n,
        up: i,
        down: n
      }
    };
  }
  renderChoice(e, a) {
    const r = a.map((g) => this.renderExpression(e, g));
    let t = 0, i = 0;
    for (const g of r)
      t = Math.max(t, g.dimensions.width), i += g.dimensions.height;
    i += (r.length - 1) * this.config.verticalSeparation;
    const n = this.config.arcRadius, p = n * 4, s = t + p, l = e.append("g").attr("class", "railroad-choice");
    let u = 0;
    const o = i / 2;
    for (const g of r) {
      const c = u, h = c + g.dimensions.up, k = n * 2 + (t - g.dimensions.width) / 2;
      l.node().appendChild(g.element).setAttribute("transform", `translate(${k}, ${c})`);
      const F = new T(), w = h > o;
      h === o ? F.moveTo(0, o).lineTo(k, h) : F.moveTo(0, o).arcTo(n, n, 0, !1, w, n, o + (w ? n : -n)).lineTo(n, h - (w ? n : -n)).arcTo(n, n, 0, !1, !w, n * 2, h).lineTo(k, h), l.append("path").attr("class", "railroad-line").attr("d", F.build());
      const y = new T(), E = k + g.dimensions.width, P = s - n * 2;
      h === o ? y.moveTo(E, h).lineTo(s, o) : y.moveTo(E, h).lineTo(P, h).arcTo(n, n, 0, !1, !w, s - n, h + (w ? -n : n)).lineTo(s - n, o + (w ? n : -n)).arcTo(n, n, 0, !1, w, s, o), l.append("path").attr("class", "railroad-line").attr("d", y.build()), u += g.dimensions.height + this.config.verticalSeparation;
    }
    return {
      element: l.node(),
      dimensions: {
        width: s,
        height: i,
        up: o,
        down: i - o
      }
    };
  }
  renderOptional(e, a) {
    const r = this.renderExpression(e, a), t = this.config.arcRadius, i = t * 2, n = r.dimensions.width + t * 4, p = r.dimensions.height + i, s = e.append("g").attr("class", "railroad-optional"), l = t * 2, u = i;
    s.node().appendChild(r.element).setAttribute("transform", `translate(${l}, ${u})`);
    const o = u + r.dimensions.up, g = new T().moveTo(0, o).lineTo(t * 2, o);
    s.append("path").attr("class", "railroad-line").attr("d", g.build());
    const c = new T().moveTo(l + r.dimensions.width, o).lineTo(n, o);
    s.append("path").attr("class", "railroad-line").attr("d", c.build());
    const h = new T().moveTo(0, o).arcTo(t, t, 0, !1, !1, t, o - t).lineTo(t, t).arcTo(t, t, 0, !1, !0, t * 2, 0).lineTo(n - t * 2, 0).arcTo(t, t, 0, !1, !0, n - t, t).lineTo(n - t, o - t).arcTo(t, t, 0, !1, !1, n, o);
    return s.append("path").attr("class", "railroad-line").attr("d", h.build()), {
      element: s.node(),
      dimensions: {
        width: n,
        height: p,
        up: o,
        down: p - o
      }
    };
  }
  renderRepetition(e, a, r) {
    const t = this.renderExpression(e, a), i = this.config.arcRadius, n = i * 2, p = t.dimensions.width + i * 4, s = r === 0, l = t.dimensions.height + n + (s ? n : 0), u = e.append("g").attr("class", "railroad-repetition"), o = i * 2, g = s ? n : 0;
    u.node().appendChild(t.element).setAttribute("transform", `translate(${o}, ${g})`);
    const c = g + t.dimensions.up;
    u.append("path").attr("class", "railroad-line").attr("d", new T().moveTo(0, c).lineTo(i * 2, c).build()), u.append("path").attr("class", "railroad-line").attr("d", new T().moveTo(o + t.dimensions.width, c).lineTo(p, c).build());
    const h = g + t.dimensions.height + i, k = new T().moveTo(o + t.dimensions.width, c).arcTo(i, i, 0, !1, !0, o + t.dimensions.width + i, c + i).lineTo(o + t.dimensions.width + i, h).arcTo(i, i, 0, !1, !0, o + t.dimensions.width, h + i).lineTo(i * 2, h + i).arcTo(i, i, 0, !1, !0, i, h).lineTo(i, c + i).arcTo(i, i, 0, !1, !0, i * 2, c);
    if (u.append("path").attr("class", "railroad-line").attr("d", k.build()), s) {
      const F = new T().moveTo(0, c).arcTo(i, i, 0, !1, !1, i, c - i).lineTo(i, i).arcTo(i, i, 0, !1, !0, i * 2, 0).lineTo(p - i * 2, 0).arcTo(i, i, 0, !1, !0, p - i, i).lineTo(p - i, c - i).arcTo(i, i, 0, !1, !1, p, c);
      u.append("path").attr("class", "railroad-line").attr("d", F.build());
    }
    return {
      element: u.node(),
      dimensions: {
        width: p,
        height: l,
        up: c,
        down: l - c
      }
    };
  }
  renderSpecial(e, a) {
    const r = this.measureText("? " + a + " ?"), t = r.width + this.config.padding * 2, i = r.height + this.config.padding * 2, n = e.append("g").attr("class", "railroad-special");
    return n.append("rect").attr("x", 0).attr("y", 0).attr("width", t).attr("height", i), n.append("text").attr("x", t / 2).attr("y", i / 2).text("? " + a + " ?"), {
      element: n.node(),
      dimensions: {
        width: t,
        height: i,
        up: i / 2,
        down: i / 2
      }
    };
  }
  renderExpression(e, a) {
    switch (a.type) {
      case "terminal":
        return this.renderTerminal(e, a.value);
      case "nonterminal":
        return this.renderNonTerminal(e, a.name);
      case "sequence":
        return this.renderSequence(e, a.elements);
      case "choice":
        return this.renderChoice(e, a.alternatives);
      case "optional":
        return this.renderOptional(e, a.element);
      case "repetition":
        return this.renderRepetition(e, a.element, a.min);
      case "special":
        return this.renderSpecial(e, a.text);
      default:
        throw new Error(`Unknown node type: ${a.type}`);
    }
  }
  renderRule(e, a) {
    const r = this.svg.append("g").attr("class", "railroad-rule").attr("transform", `translate(0, ${a})`), t = e.name + " =", i = this.measureText(t).width + 20, n = i + 20, p = r.append("g"), s = this.renderExpression(p, e.definition), l = Math.max(20, s.dimensions.up), u = l - s.dimensions.up;
    return p.attr("transform", `translate(${n}, ${u})`), r.append("g").attr("class", "railroad-rule-name-group").append("text").attr("class", "railroad-rule-name").attr("x", 0).attr("y", l).text(t), r.append("g").attr("class", "railroad-start").append("circle").attr("cx", i).attr("cy", l).attr("r", this.config.markerRadius), r.append("g").attr("class", "railroad-end").append("circle").attr("cx", n + s.dimensions.width + 10).attr("cy", l).attr("r", this.config.markerRadius), r.append("path").attr("class", "railroad-line").attr("d", new T().moveTo(i + this.config.markerRadius, l).lineTo(n, l).build()), r.append("path").attr("class", "railroad-line").attr("d", new T().moveTo(n + s.dimensions.width, l).lineTo(n + s.dimensions.width + 10 - this.config.markerRadius, l).build()), {
      height: Math.max(40, u + s.dimensions.height + this.config.padding * 2),
      width: n + s.dimensions.width + 10 + this.config.markerRadius
    };
  }
  renderDiagram(e) {
    let a = this.config.padding, r = 0;
    for (const t of e) {
      const i = this.renderRule(t, a);
      a += i.height + this.config.verticalSeparation, r = Math.max(r, i.width);
    }
    return {
      width: r + this.config.padding * 2,
      height: a + this.config.padding
    };
  }
}, m(v, "RailroadRenderer"), v), W = /* @__PURE__ */ m((e, a, r) => {
  G(e, a.height, a.width, r), e.attr("viewBox", `0 0 ${a.width} ${a.height}`);
}, "configureRailroadSvgSize"), oe = { draw: /* @__PURE__ */ m((e, a, r) => {
  x.debug(`[Railroad] Rendering diagram
` + e);
  try {
    const t = I(a);
    t.attr("class", "railroad-diagram");
    const i = V().railroad?.useMaxWidth ?? !0, n = U.getRules();
    if (x.debug(`[Railroad] Rendering ${n.length} rules`), n.length === 0) {
      x.warn("[Railroad] No rules to render"), W(t, {
        height: 100,
        width: 200
      }, i);
      return;
    }
    W(t, new ie(t, B()).renderDiagram(n), i), x.debug("[Railroad] Render complete");
  } catch (t) {
    throw x.error("[Railroad] Render error:", t), t;
  }
}, "draw") };
export {
  U as J,
  ne as d,
  oe as h
};
