import { d as p, h as l, J as a } from "./chunk-7U7NFRK5-CcLHEis8-DRsuIA-w.js";
import { t as m } from "./chunk-JWPE2WC7-CGEmUMMZ-DoW39wIs.js";
import { n as t, R as n } from "./engine-Cqwba5Lg.js";
import { z as u, _ as c } from "./cynefin-EF2NZ3EQ-BAFKjCgt-PW8CTvkX.js";
var d = c().RailroadPeg.parser.LangiumParser, i = /* @__PURE__ */ t((e) => {
  const r = e.alternatives.map(f);
  return r.length === 1 ? r[0] : {
    type: "choice",
    alternatives: r
  };
}, "transformOrderedChoice"), f = /* @__PURE__ */ t((e) => {
  const r = e.elements.map(y);
  return r.length === 1 ? r[0] : {
    type: "sequence",
    elements: r
  };
}, "transformSequence"), y = /* @__PURE__ */ t((e) => {
  const r = P(e.suffix);
  return e.operator ? {
    type: "special",
    text: e.operator === "&" ? `&${o(r)}` : `!${o(r)}`
  } : r;
}, "transformPrefix"), o = /* @__PURE__ */ t((e) => {
  switch (e.type) {
    case "terminal":
      return `"${e.value}"`;
    case "nonterminal":
      return e.name;
    case "special":
      return e.text;
    default:
      return "(...)";
  }
}, "nodeToLabel"), P = /* @__PURE__ */ t((e) => {
  const r = g(e.primary);
  if (!e.operator) return r;
  switch (e.operator) {
    case "?":
      return {
        type: "optional",
        element: r
      };
    case "*":
      return {
        type: "repetition",
        element: r,
        min: 0,
        max: 1 / 0
      };
    case "+":
      return {
        type: "repetition",
        element: r,
        min: 1,
        max: 1 / 0
      };
    default:
      throw new Error(`Unsupported PEG suffix operator: ${e.operator}`);
  }
}, "transformSuffix"), g = /* @__PURE__ */ t((e) => {
  switch (e.$type) {
    case "PegLiteral":
      return {
        type: "terminal",
        value: e.value
      };
    case "PegIdentifier":
      return {
        type: "nonterminal",
        name: e.name
      };
    case "PegGroup":
      return i(e.element);
    case "PegAny":
      return {
        type: "special",
        text: e.dot
      };
    default:
      throw new Error(`Unsupported PEG primary node: ${e.$type}`);
  }
}, "transformPrimary"), h = /* @__PURE__ */ t((e) => ({
  name: e.name,
  definition: i(e.definition)
}), "transformRule"), x = /* @__PURE__ */ t((e) => {
  m(e, a), e.title && a.setTitle(e.title), e.rules.map((r) => a.addRule(h(r)));
}, "populateDb"), b = {
  parser: {
    parse: /* @__PURE__ */ t((e) => {
      a.clear(), n.debug("[PEG Parser] Starting Langium parse");
      const r = d.parse(e);
      if (r.lexerErrors.length > 0 || r.parserErrors.length > 0) throw new u(r);
      const s = r.value;
      n.debug("[PEG Parser] Parsed rules:", s.rules.length), x(s), n.debug("[PEG Parser] Parse complete");
    }, "parse"),
    parser: { yy: a }
  },
  db: a,
  renderer: l,
  styles: p
};
export {
  b as diagram
};
