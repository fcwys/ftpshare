import { d as o, h as p, J as a } from "./chunk-7U7NFRK5-CcLHEis8-DRsuIA-w.js";
import { t as i } from "./chunk-JWPE2WC7-CGEmUMMZ-DoW39wIs.js";
import { n, R as m } from "./engine-Cqwba5Lg.js";
import { z as u, g as c } from "./cynefin-EF2NZ3EQ-BAFKjCgt-PW8CTvkX.js";
var f = c().RailroadAbnf.parser.LangiumParser, l = /* @__PURE__ */ n((e) => {
  const r = e.alternatives.map(d);
  return r.length === 1 ? r[0] : {
    type: "choice",
    alternatives: r
  };
}, "transformAlternation"), d = /* @__PURE__ */ n((e) => {
  const r = e.elements.map(g);
  return r.length === 1 ? r[0] : {
    type: "sequence",
    elements: r
  };
}, "transformConcatenation"), y = /* @__PURE__ */ n((e) => {
  if (e.includes("*")) {
    const [t, s] = e.split("*");
    return {
      min: t ? parseInt(t, 10) : 0,
      max: s ? parseInt(s, 10) : 1 / 0
    };
  }
  const r = parseInt(e, 10);
  return {
    min: r,
    max: r
  };
}, "parseRepeat"), g = /* @__PURE__ */ n((e) => {
  const r = b(e.primary);
  if (!e.repeat) return r;
  const { min: t, max: s } = y(e.repeat);
  return t === 0 && s === 1 ? {
    type: "optional",
    element: r
  } : {
    type: "repetition",
    element: r,
    min: t,
    max: s
  };
}, "transformElement"), b = /* @__PURE__ */ n((e) => {
  switch (e.$type) {
    case "AbnfStringLiteral":
      return {
        type: "terminal",
        value: e.value
      };
    case "AbnfNumVal":
      return {
        type: "terminal",
        value: e.value
      };
    case "AbnfRuleName":
      return {
        type: "nonterminal",
        name: e.name
      };
    case "AbnfGroup":
      return l(e.element);
    case "AbnfOptionalGroup":
      return {
        type: "optional",
        element: l(e.element)
      };
    default:
      throw new Error(`Unsupported ABNF primary node: ${e.$type}`);
  }
}, "transformPrimary"), A = /* @__PURE__ */ n((e) => ({
  name: e.name,
  definition: l(e.definition)
}), "transformRule"), h = /* @__PURE__ */ n((e) => {
  i(e, a), e.title && a.setTitle(e.title), e.rules.map((r) => a.addRule(A(r)));
}, "populateDb"), x = {
  parser: {
    parse: /* @__PURE__ */ n((e) => {
      a.clear(), m.debug("[ABNF Parser] Starting Langium parse");
      const r = f.parse(e);
      if (r.lexerErrors.length > 0 || r.parserErrors.length > 0) throw new u(r);
      const t = r.value;
      m.debug("[ABNF Parser] Parsed rules:", t.rules.length), h(t), m.debug("[ABNF Parser] Parse complete");
    }, "parse"),
    parser: { yy: a }
  },
  db: a,
  renderer: p,
  styles: o
};
export {
  x as diagram
};
