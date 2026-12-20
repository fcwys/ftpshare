import { d as i, h as o, J as t } from "./chunk-7U7NFRK5-CcLHEis8-DRsuIA-w.js";
import { t as p } from "./chunk-JWPE2WC7-CGEmUMMZ-DoW39wIs.js";
import { n, R as s } from "./engine-Cqwba5Lg.js";
import { z as m, d } from "./cynefin-EF2NZ3EQ-BAFKjCgt-PW8CTvkX.js";
var u = d().Railroad.parser.LangiumParser, a = /* @__PURE__ */ n((e) => {
  switch (e.$type) {
    case "RailroadTerminalExpr":
      return {
        type: "terminal",
        value: e.value
      };
    case "RailroadNonTerminalExpr":
      return {
        type: "nonterminal",
        name: e.name
      };
    case "RailroadSpecialExpr":
      return {
        type: "special",
        text: e.text
      };
    case "RailroadSequenceExpr": {
      const r = e.elements.map(a);
      return r.length === 1 ? r[0] : {
        type: "sequence",
        elements: r
      };
    }
    case "RailroadChoiceExpr": {
      const r = e.alternatives.map(a);
      return r.length === 1 ? r[0] : {
        type: "choice",
        alternatives: r
      };
    }
    case "RailroadOptionalExpr":
      return {
        type: "optional",
        element: a(e.element)
      };
    case "RailroadOneOrMoreExpr":
      return {
        type: "repetition",
        element: a(e.element),
        min: 1,
        max: 1 / 0
      };
    case "RailroadZeroOrMoreExpr":
      return {
        type: "repetition",
        element: a(e.element),
        min: 0,
        max: 1 / 0
      };
    default:
      throw new Error(`Unsupported railroad expression: ${e.$type}`);
  }
}, "transformExpression"), c = /* @__PURE__ */ n((e) => ({
  name: e.name,
  definition: a(e.definition)
}), "transformRule"), x = /* @__PURE__ */ n((e) => {
  p(e, t), e.title && t.setTitle(e.title), e.rules.map((r) => t.addRule(c(r)));
}, "populateDb"), E = {
  parser: {
    parse: /* @__PURE__ */ n((e) => {
      t.clear(), s.debug("[Railroad Parser] Starting Langium parse");
      const r = u.parse(e);
      if (r.lexerErrors.length > 0 || r.parserErrors.length > 0) throw new m(r);
      const l = r.value;
      s.debug("[Railroad Parser] Parsed rules:", l.rules.length), x(l), s.debug("[Railroad Parser] Parse complete");
    }, "parse"),
    parser: { yy: t }
  },
  db: t,
  renderer: o,
  styles: i
};
export {
  E as diagram
};
