import { t as Pe } from "./chunk-5VM5RSS4-Cni2Ogq2-C2MPKAjG.js";
import { n as g, E as R, g as W, aH as Me, aI as Fe, a as Ye, R as k, v as Ke, u as xe, aJ as je, aK as We, aL as Xe, O as Ue, f as Ge, s as Ve, i as He, j as Ze, P as qe, o as Je, aM as Qe, aN as Se, aO as et, aP as tt, aQ as st, aR as it, aS as rt, aT as nt, aU as at, aV as ot, aW as ct, aX as lt, aY as ht, aZ as gt, a_ as ut, a$ as dt, b0 as yt, b1 as pt, b2 as bt, b3 as ft, b4 as xt, b5 as St, b6 as mt, b7 as Lt, b8 as kt, b9 as _t, aF as me, ba as wt, aG as Et } from "./engine-Cqwba5Lg.js";
import { g as Dt } from "./graphlib-tr3-rGjP-Drc8Vffe.js";
function $t(e) {
  return Array.isArray(e);
}
function Tt(e) {
  if (Qe(e)) return e;
  const r = Se(e);
  if (!Nt(e)) return {};
  if ($t(e)) {
    const s = Array.from(e);
    return e.length > 0 && typeof e[0] == "string" && Object.hasOwn(e, "index") && (s.index = e.index, s.input = e.input), s;
  }
  if (et(e)) {
    const s = e;
    return new s.constructor(s.buffer, s.byteOffset, s.length);
  }
  if (r === "[object ArrayBuffer]") return new ArrayBuffer(e.byteLength);
  if (r === "[object DataView]") {
    const s = e, c = s.buffer, n = s.byteOffset, l = s.byteLength, u = new ArrayBuffer(l), b = new Uint8Array(c, n, l);
    return new Uint8Array(u).set(b), new DataView(u);
  }
  if (r === "[object Boolean]" || r === "[object Number]" || r === "[object String]") {
    const s = new e.constructor(e.valueOf());
    return r === "[object String]" ? It(s, e) : se(s, e), s;
  }
  if (r === "[object Date]") return new Date(Number(e));
  if (r === "[object RegExp]") {
    const s = e, c = new RegExp(s.source, s.flags);
    return c.lastIndex = s.lastIndex, c;
  }
  if (r === "[object Symbol]") return Object(Symbol.prototype.valueOf.call(e));
  if (r === "[object Map]") {
    const s = e, c = /* @__PURE__ */ new Map();
    return s.forEach((n, l) => {
      c.set(l, n);
    }), c;
  }
  if (r === "[object Set]") {
    const s = e, c = /* @__PURE__ */ new Set();
    return s.forEach((n) => {
      c.add(n);
    }), c;
  }
  if (r === "[object Arguments]") {
    const s = e, c = {};
    return se(c, s), c.length = s.length, c[Symbol.iterator] = s[Symbol.iterator], c;
  }
  const o = {};
  return Ct(o, e), se(o, e), Ot(o, e), o;
}
function Nt(e) {
  switch (Se(e)) {
    case kt:
    case Lt:
    case mt:
    case St:
    case xt:
    case ft:
    case bt:
    case pt:
    case yt:
    case dt:
    case ut:
    case gt:
    case ht:
    case lt:
    case ct:
    case ot:
    case at:
    case nt:
    case rt:
    case it:
    case st:
    case tt:
      return !0;
    default:
      return !1;
  }
}
function se(e, r) {
  for (const o in r) Object.hasOwn(r, o) && (e[o] = r[o]);
}
function Ot(e, r) {
  const o = Object.getOwnPropertySymbols(r);
  for (let s = 0; s < o.length; s++) {
    const c = o[s];
    Object.prototype.propertyIsEnumerable.call(r, c) && (e[c] = r[c]);
  }
}
function It(e, r) {
  const o = r.valueOf().length;
  for (const s in r) Object.hasOwn(r, s) && (Number.isNaN(Number(s)) || Number(s) >= o) && (e[s] = r[s]);
}
function Ct(e, r) {
  const o = Object.getPrototypeOf(r);
  o !== null && typeof r.constructor == "function" && Object.setPrototypeOf(e, o);
}
var re = (function() {
  var e = /* @__PURE__ */ g(function(t, h, p, d) {
    for (p = p || {}, d = t.length; d--; p[t[d]] = h) ;
    return p;
  }, "o"), r = [1, 15], o = [1, 7], s = [1, 13], c = [1, 14], n = [1, 19], l = [1, 16], u = [1, 17], b = [1, 18], S = [8, 30], f = [
    8,
    10,
    21,
    28,
    29,
    30,
    31,
    39,
    43,
    46
  ], y = [1, 23], m = [1, 24], L = [
    8,
    10,
    15,
    16,
    21,
    28,
    29,
    30,
    31,
    39,
    43,
    46
  ], x = [
    8,
    10,
    15,
    16,
    21,
    27,
    28,
    29,
    30,
    31,
    39,
    43,
    46
  ], D = [1, 49], _ = {
    trace: /* @__PURE__ */ g(function() {
    }, "trace"),
    yy: {},
    symbols_: {
      error: 2,
      spaceLines: 3,
      SPACELINE: 4,
      NL: 5,
      separator: 6,
      SPACE: 7,
      EOF: 8,
      start: 9,
      BLOCK_DIAGRAM_KEY: 10,
      document: 11,
      stop: 12,
      statement: 13,
      link: 14,
      LINK: 15,
      START_LINK: 16,
      LINK_LABEL: 17,
      STR: 18,
      nodeStatement: 19,
      columnsStatement: 20,
      SPACE_BLOCK: 21,
      blockStatement: 22,
      classDefStatement: 23,
      cssClassStatement: 24,
      styleStatement: 25,
      node: 26,
      SIZE: 27,
      COLUMNS: 28,
      "id-block": 29,
      end: 30,
      NODE_ID: 31,
      nodeShapeNLabel: 32,
      dirList: 33,
      DIR: 34,
      NODE_DSTART: 35,
      NODE_DEND: 36,
      BLOCK_ARROW_START: 37,
      BLOCK_ARROW_END: 38,
      classDef: 39,
      CLASSDEF_ID: 40,
      CLASSDEF_STYLEOPTS: 41,
      DEFAULT: 42,
      class: 43,
      CLASSENTITY_IDS: 44,
      STYLECLASS: 45,
      style: 46,
      STYLE_ENTITY_IDS: 47,
      STYLE_DEFINITION_DATA: 48,
      $accept: 0,
      $end: 1
    },
    terminals_: {
      2: "error",
      4: "SPACELINE",
      5: "NL",
      7: "SPACE",
      8: "EOF",
      10: "BLOCK_DIAGRAM_KEY",
      15: "LINK",
      16: "START_LINK",
      17: "LINK_LABEL",
      18: "STR",
      21: "SPACE_BLOCK",
      27: "SIZE",
      28: "COLUMNS",
      29: "id-block",
      30: "end",
      31: "NODE_ID",
      34: "DIR",
      35: "NODE_DSTART",
      36: "NODE_DEND",
      37: "BLOCK_ARROW_START",
      38: "BLOCK_ARROW_END",
      39: "classDef",
      40: "CLASSDEF_ID",
      41: "CLASSDEF_STYLEOPTS",
      42: "DEFAULT",
      43: "class",
      44: "CLASSENTITY_IDS",
      45: "STYLECLASS",
      46: "style",
      47: "STYLE_ENTITY_IDS",
      48: "STYLE_DEFINITION_DATA"
    },
    productions_: [
      0,
      [3, 1],
      [3, 2],
      [3, 2],
      [6, 1],
      [6, 1],
      [6, 1],
      [9, 3],
      [12, 1],
      [12, 1],
      [12, 2],
      [12, 2],
      [11, 1],
      [11, 2],
      [14, 1],
      [14, 4],
      [13, 1],
      [13, 1],
      [13, 1],
      [13, 1],
      [13, 1],
      [13, 1],
      [13, 1],
      [19, 3],
      [19, 2],
      [19, 1],
      [20, 1],
      [22, 4],
      [22, 3],
      [26, 1],
      [26, 2],
      [33, 1],
      [33, 2],
      [32, 3],
      [32, 4],
      [23, 3],
      [23, 3],
      [24, 3],
      [25, 3]
    ],
    performAction: /* @__PURE__ */ g(function(t, h, p, d, w, i, P) {
      var a = i.length - 1;
      switch (w) {
        case 4:
          d.getLogger().debug("Rule: separator (NL) ");
          break;
        case 5:
          d.getLogger().debug("Rule: separator (Space) ");
          break;
        case 6:
          d.getLogger().debug("Rule: separator (EOF) ");
          break;
        case 7:
          d.getLogger().debug("Rule: hierarchy: ", i[a - 1]), d.setHierarchy(i[a - 1]);
          break;
        case 8:
          d.getLogger().debug("Stop NL ");
          break;
        case 9:
          d.getLogger().debug("Stop EOF ");
          break;
        case 10:
          d.getLogger().debug("Stop NL2 ");
          break;
        case 11:
          d.getLogger().debug("Stop EOF2 ");
          break;
        case 12:
          d.getLogger().debug("Rule: statement: ", i[a]), typeof i[a].length == "number" ? this.$ = i[a] : this.$ = [i[a]];
          break;
        case 13:
          d.getLogger().debug("Rule: statement #2: ", i[a - 1]), this.$ = [i[a - 1]].concat(i[a]);
          break;
        case 14:
          d.getLogger().debug("Rule: link: ", i[a], t), this.$ = {
            edgeTypeStr: i[a],
            label: ""
          };
          break;
        case 15:
          d.getLogger().debug("Rule: LABEL link: ", i[a - 3], i[a - 1], i[a]), this.$ = {
            edgeTypeStr: i[a],
            label: i[a - 1]
          };
          break;
        case 18:
          const v = parseInt(i[a]), F = d.generateId();
          this.$ = {
            id: F,
            type: "space",
            label: "",
            width: v,
            children: []
          };
          break;
        case 23:
          d.getLogger().debug("Rule: (nodeStatement link node) ", i[a - 2], i[a - 1], i[a], " typestr: ", i[a - 1].edgeTypeStr);
          const V = d.edgeStrToEdgeData(i[a - 1].edgeTypeStr), H = d.edgeStrToEdgeStartData(i[a - 1].edgeTypeStr), Y = d.edgeStrToThickness(i[a - 1].edgeTypeStr), Z = d.edgeStrToPattern(i[a - 1].edgeTypeStr);
          this.$ = [
            {
              id: i[a - 2].id,
              label: i[a - 2].label,
              type: i[a - 2].type,
              directions: i[a - 2].directions
            },
            {
              id: i[a - 2].id + "-" + i[a].id,
              start: i[a - 2].id,
              end: i[a].id,
              label: i[a - 1].label,
              type: "edge",
              thickness: Y,
              pattern: Z,
              directions: i[a].directions,
              arrowTypeEnd: V,
              arrowTypeStart: H
            },
            {
              id: i[a].id,
              label: i[a].label,
              type: d.typeStr2Type(i[a].typeStr),
              directions: i[a].directions
            }
          ];
          break;
        case 24:
          d.getLogger().debug("Rule: nodeStatement (abc88 node size) ", i[a - 1], i[a]), this.$ = {
            id: i[a - 1].id,
            label: i[a - 1].label,
            type: d.typeStr2Type(i[a - 1].typeStr),
            directions: i[a - 1].directions,
            widthInColumns: parseInt(i[a], 10)
          };
          break;
        case 25:
          d.getLogger().debug("Rule: nodeStatement (node) ", i[a]), this.$ = {
            id: i[a].id,
            label: i[a].label,
            type: d.typeStr2Type(i[a].typeStr),
            directions: i[a].directions,
            widthInColumns: 1
          };
          break;
        case 26:
          d.getLogger().debug("APA123", this ? this : "na"), d.getLogger().debug("COLUMNS: ", i[a]), this.$ = {
            type: "column-setting",
            columns: i[a] === "auto" ? -1 : parseInt(i[a])
          };
          break;
        case 27:
          d.getLogger().debug("Rule: id-block statement : ", i[a - 2], i[a - 1]), d.generateId(), this.$ = {
            ...i[a - 2],
            type: "composite",
            children: i[a - 1]
          };
          break;
        case 28:
          d.getLogger().debug("Rule: blockStatement : ", i[a - 2], i[a - 1], i[a]);
          const E = d.generateId();
          this.$ = {
            id: E,
            type: "composite",
            label: "",
            children: i[a - 1]
          };
          break;
        case 29:
          d.getLogger().debug("Rule: node (NODE_ID separator): ", i[a]), this.$ = { id: i[a] };
          break;
        case 30:
          d.getLogger().debug("Rule: node (NODE_ID nodeShapeNLabel separator): ", i[a - 1], i[a]), this.$ = {
            id: i[a - 1],
            label: i[a].label,
            typeStr: i[a].typeStr,
            directions: i[a].directions
          };
          break;
        case 31:
          d.getLogger().debug("Rule: dirList: ", i[a]), this.$ = [i[a]];
          break;
        case 32:
          d.getLogger().debug("Rule: dirList: ", i[a - 1], i[a]), this.$ = [i[a - 1]].concat(i[a]);
          break;
        case 33:
          d.getLogger().debug("Rule: nodeShapeNLabel: ", i[a - 2], i[a - 1], i[a]), this.$ = {
            typeStr: i[a - 2] + i[a],
            label: i[a - 1]
          };
          break;
        case 34:
          d.getLogger().debug("Rule: BLOCK_ARROW nodeShapeNLabel: ", i[a - 3], i[a - 2], " #3:", i[a - 1], i[a]), this.$ = {
            typeStr: i[a - 3] + i[a],
            label: i[a - 2],
            directions: i[a - 1]
          };
          break;
        case 35:
        case 36:
          this.$ = {
            type: "classDef",
            id: i[a - 1].trim(),
            css: i[a].trim()
          };
          break;
        case 37:
          this.$ = {
            type: "applyClass",
            id: i[a - 1].trim(),
            styleClass: i[a].trim()
          };
          break;
        case 38:
          this.$ = {
            type: "applyStyles",
            id: i[a - 1].trim(),
            stylesStr: i[a].trim()
          };
      }
    }, "anonymous"),
    table: [
      {
        9: 1,
        10: [1, 2]
      },
      { 1: [3] },
      {
        10: r,
        11: 3,
        13: 4,
        19: 5,
        20: 6,
        21: o,
        22: 8,
        23: 9,
        24: 10,
        25: 11,
        26: 12,
        28: s,
        29: c,
        31: n,
        39: l,
        43: u,
        46: b
      },
      { 8: [1, 20] },
      e(S, [2, 12], {
        13: 4,
        19: 5,
        20: 6,
        22: 8,
        23: 9,
        24: 10,
        25: 11,
        26: 12,
        11: 21,
        10: r,
        21: o,
        28: s,
        29: c,
        31: n,
        39: l,
        43: u,
        46: b
      }),
      e(f, [2, 16], {
        14: 22,
        15: y,
        16: m
      }),
      e(f, [2, 17]),
      e(f, [2, 18]),
      e(f, [2, 19]),
      e(f, [2, 20]),
      e(f, [2, 21]),
      e(f, [2, 22]),
      e(L, [2, 25], { 27: [1, 25] }),
      e(f, [2, 26]),
      {
        19: 26,
        26: 12,
        31: n
      },
      {
        10: r,
        11: 27,
        13: 4,
        19: 5,
        20: 6,
        21: o,
        22: 8,
        23: 9,
        24: 10,
        25: 11,
        26: 12,
        28: s,
        29: c,
        31: n,
        39: l,
        43: u,
        46: b
      },
      {
        40: [1, 28],
        42: [1, 29]
      },
      { 44: [1, 30] },
      { 47: [1, 31] },
      e(x, [2, 29], {
        32: 32,
        35: [1, 33],
        37: [1, 34]
      }),
      { 1: [2, 7] },
      e(S, [2, 13]),
      {
        26: 35,
        31: n
      },
      { 31: [2, 14] },
      { 17: [1, 36] },
      e(L, [2, 24]),
      {
        10: r,
        11: 37,
        13: 4,
        14: 22,
        15: y,
        16: m,
        19: 5,
        20: 6,
        21: o,
        22: 8,
        23: 9,
        24: 10,
        25: 11,
        26: 12,
        28: s,
        29: c,
        31: n,
        39: l,
        43: u,
        46: b
      },
      { 30: [1, 38] },
      { 41: [1, 39] },
      { 41: [1, 40] },
      { 45: [1, 41] },
      { 48: [1, 42] },
      e(x, [2, 30]),
      { 18: [1, 43] },
      { 18: [1, 44] },
      e(L, [2, 23]),
      { 18: [1, 45] },
      { 30: [1, 46] },
      e(f, [2, 28]),
      e(f, [2, 35]),
      e(f, [2, 36]),
      e(f, [2, 37]),
      e(f, [2, 38]),
      { 36: [1, 47] },
      {
        33: 48,
        34: D
      },
      { 15: [1, 50] },
      e(f, [2, 27]),
      e(x, [2, 33]),
      { 38: [1, 51] },
      {
        33: 52,
        34: D,
        38: [2, 31]
      },
      { 31: [2, 15] },
      e(x, [2, 34]),
      { 38: [2, 32] }
    ],
    defaultActions: {
      20: [2, 7],
      23: [2, 14],
      50: [2, 15],
      52: [2, 32]
    },
    parseError: /* @__PURE__ */ g(function(t, h) {
      if (h.recoverable) this.trace(t);
      else {
        var p = new Error(t);
        throw p.hash = h, p;
      }
    }, "parseError"),
    parse: /* @__PURE__ */ g(function(t) {
      var h = this, p = [0], d = [], w = [null], i = [], P = this.table, a = "", v = 0, F = 0, V = 0, H = 2, Y = 1, Z = i.slice.call(arguments, 1), E = Object.create(this.lexer), z = { yy: {} };
      for (var q in this.yy) Object.prototype.hasOwnProperty.call(this.yy, q) && (z.yy[q] = this.yy[q]);
      E.setInput(t, z.yy), z.yy.lexer = E, z.yy.parser = this, typeof E.yylloc > "u" && (E.yylloc = {});
      var J = E.yylloc;
      i.push(J);
      var ve = E.options && E.options.ranges;
      typeof z.yy.parseError == "function" ? this.parseError = z.yy.parseError : this.parseError = Object.getPrototypeOf(this).parseError;
      function Be(N) {
        p.length = p.length - 2 * N, w.length = w.length - N, i.length = i.length - N;
      }
      g(Be, "popStack");
      function de() {
        var N = d.pop() || E.lex() || Y;
        return typeof N != "number" && (N instanceof Array && (d = N, N = d.pop()), N = h.symbols_[N] || N), N;
      }
      g(de, "lex");
      for (var $, Q, A, T, ee, B = {}, K, C, ye, j; ; ) {
        if (A = p[p.length - 1], this.defaultActions[A] ? T = this.defaultActions[A] : (($ === null || typeof $ > "u") && ($ = de()), T = P[A] && P[A][$]), typeof T > "u" || !T.length || !T[0]) {
          var te = "";
          j = [];
          for (K in P[A]) this.terminals_[K] && K > H && j.push("'" + this.terminals_[K] + "'");
          E.showPosition ? te = "Parse error on line " + (v + 1) + `:
` + E.showPosition() + `
Expecting ` + j.join(", ") + ", got '" + (this.terminals_[$] || $) + "'" : te = "Parse error on line " + (v + 1) + ": Unexpected " + ($ == Y ? "end of input" : "'" + (this.terminals_[$] || $) + "'"), this.parseError(te, {
            text: E.match,
            token: this.terminals_[$] || $,
            line: E.yylineno,
            loc: J,
            expected: j
          });
        }
        if (T[0] instanceof Array && T.length > 1) throw new Error("Parse Error: multiple actions possible at state: " + A + ", token: " + $);
        switch (T[0]) {
          case 1:
            p.push($), w.push(E.yytext), i.push(E.yylloc), p.push(T[1]), $ = null, Q ? ($ = Q, Q = null) : (F = E.yyleng, a = E.yytext, v = E.yylineno, J = E.yylloc, V > 0);
            break;
          case 2:
            if (C = this.productions_[T[1]][1], B.$ = w[w.length - C], B._$ = {
              first_line: i[i.length - (C || 1)].first_line,
              last_line: i[i.length - 1].last_line,
              first_column: i[i.length - (C || 1)].first_column,
              last_column: i[i.length - 1].last_column
            }, ve && (B._$.range = [i[i.length - (C || 1)].range[0], i[i.length - 1].range[1]]), ee = this.performAction.apply(B, [
              a,
              F,
              v,
              z.yy,
              T[1],
              w,
              i
            ].concat(Z)), typeof ee < "u") return ee;
            C && (p = p.slice(0, -1 * C * 2), w = w.slice(0, -1 * C), i = i.slice(0, -1 * C)), p.push(this.productions_[T[1]][0]), w.push(B.$), i.push(B._$), ye = P[p[p.length - 2]][p[p.length - 1]], p.push(ye);
            break;
          case 3:
            return !0;
        }
      }
      return !0;
    }, "parse")
  };
  _.lexer = /* @__PURE__ */ (function() {
    return {
      EOF: 1,
      parseError: /* @__PURE__ */ g(function(t, h) {
        if (this.yy.parser) this.yy.parser.parseError(t, h);
        else throw new Error(t);
      }, "parseError"),
      setInput: /* @__PURE__ */ g(function(t, h) {
        return this.yy = h || this.yy || {}, this._input = t, this._more = this._backtrack = this.done = !1, this.yylineno = this.yyleng = 0, this.yytext = this.matched = this.match = "", this.conditionStack = ["INITIAL"], this.yylloc = {
          first_line: 1,
          first_column: 0,
          last_line: 1,
          last_column: 0
        }, this.options.ranges && (this.yylloc.range = [0, 0]), this.offset = 0, this;
      }, "setInput"),
      input: /* @__PURE__ */ g(function() {
        var t = this._input[0];
        return this.yytext += t, this.yyleng++, this.offset++, this.match += t, this.matched += t, t.match(/(?:\r\n?|\n).*/g) ? (this.yylineno++, this.yylloc.last_line++) : this.yylloc.last_column++, this.options.ranges && this.yylloc.range[1]++, this._input = this._input.slice(1), t;
      }, "input"),
      unput: /* @__PURE__ */ g(function(t) {
        var h = t.length, p = t.split(/(?:\r\n?|\n)/g);
        this._input = t + this._input, this.yytext = this.yytext.substr(0, this.yytext.length - h), this.offset -= h;
        var d = this.match.split(/(?:\r\n?|\n)/g);
        this.match = this.match.substr(0, this.match.length - 1), this.matched = this.matched.substr(0, this.matched.length - 1), p.length - 1 && (this.yylineno -= p.length - 1);
        var w = this.yylloc.range;
        return this.yylloc = {
          first_line: this.yylloc.first_line,
          last_line: this.yylineno + 1,
          first_column: this.yylloc.first_column,
          last_column: p ? (p.length === d.length ? this.yylloc.first_column : 0) + d[d.length - p.length].length - p[0].length : this.yylloc.first_column - h
        }, this.options.ranges && (this.yylloc.range = [w[0], w[0] + this.yyleng - h]), this.yyleng = this.yytext.length, this;
      }, "unput"),
      more: /* @__PURE__ */ g(function() {
        return this._more = !0, this;
      }, "more"),
      reject: /* @__PURE__ */ g(function() {
        if (this.options.backtrack_lexer) this._backtrack = !0;
        else return this.parseError("Lexical error on line " + (this.yylineno + 1) + `. You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).
` + this.showPosition(), {
          text: "",
          token: null,
          line: this.yylineno
        });
        return this;
      }, "reject"),
      less: /* @__PURE__ */ g(function(t) {
        this.unput(this.match.slice(t));
      }, "less"),
      pastInput: /* @__PURE__ */ g(function() {
        var t = this.matched.substr(0, this.matched.length - this.match.length);
        return (t.length > 20 ? "..." : "") + t.substr(-20).replace(/\n/g, "");
      }, "pastInput"),
      upcomingInput: /* @__PURE__ */ g(function() {
        var t = this.match;
        return t.length < 20 && (t += this._input.substr(0, 20 - t.length)), (t.substr(0, 20) + (t.length > 20 ? "..." : "")).replace(/\n/g, "");
      }, "upcomingInput"),
      showPosition: /* @__PURE__ */ g(function() {
        var t = this.pastInput(), h = new Array(t.length + 1).join("-");
        return t + this.upcomingInput() + `
` + h + "^";
      }, "showPosition"),
      test_match: /* @__PURE__ */ g(function(t, h) {
        var p, d, w;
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
        }, this.options.ranges && (w.yylloc.range = this.yylloc.range.slice(0))), d = t[0].match(/(?:\r\n?|\n).*/g), d && (this.yylineno += d.length), this.yylloc = {
          first_line: this.yylloc.last_line,
          last_line: this.yylineno + 1,
          first_column: this.yylloc.last_column,
          last_column: d ? d[d.length - 1].length - d[d.length - 1].match(/\r?\n?/)[0].length : this.yylloc.last_column + t[0].length
        }, this.yytext += t[0], this.match += t[0], this.matches = t, this.yyleng = this.yytext.length, this.options.ranges && (this.yylloc.range = [this.offset, this.offset += this.yyleng]), this._more = !1, this._backtrack = !1, this._input = this._input.slice(t[0].length), this.matched += t[0], p = this.performAction.call(this, this.yy, this, h, this.conditionStack[this.conditionStack.length - 1]), this.done && this._input && (this.done = !1), p) return p;
        if (this._backtrack) {
          for (var i in w) this[i] = w[i];
          return !1;
        }
        return !1;
      }, "test_match"),
      next: /* @__PURE__ */ g(function() {
        if (this.done) return this.EOF;
        this._input || (this.done = !0);
        var t, h, p, d;
        this._more || (this.yytext = "", this.match = "");
        for (var w = this._currentRules(), i = 0; i < w.length; i++)
          if (p = this._input.match(this.rules[w[i]]), p && (!h || p[0].length > h[0].length)) {
            if (h = p, d = i, this.options.backtrack_lexer) {
              if (t = this.test_match(p, w[i]), t !== !1) return t;
              if (this._backtrack) {
                h = !1;
                continue;
              } else return !1;
            } else if (!this.options.flex) break;
          }
        return h ? (t = this.test_match(h, w[d]), t !== !1 ? t : !1) : this._input === "" ? this.EOF : this.parseError("Lexical error on line " + (this.yylineno + 1) + `. Unrecognized text.
` + this.showPosition(), {
          text: "",
          token: null,
          line: this.yylineno
        });
      }, "next"),
      lex: /* @__PURE__ */ g(function() {
        var t = this.next();
        return t || this.lex();
      }, "lex"),
      begin: /* @__PURE__ */ g(function(t) {
        this.conditionStack.push(t);
      }, "begin"),
      popState: /* @__PURE__ */ g(function() {
        return this.conditionStack.length - 1 > 0 ? this.conditionStack.pop() : this.conditionStack[0];
      }, "popState"),
      _currentRules: /* @__PURE__ */ g(function() {
        return this.conditionStack.length && this.conditionStack[this.conditionStack.length - 1] ? this.conditions[this.conditionStack[this.conditionStack.length - 1]].rules : this.conditions.INITIAL.rules;
      }, "_currentRules"),
      topState: /* @__PURE__ */ g(function(t) {
        return t = this.conditionStack.length - 1 - Math.abs(t || 0), t >= 0 ? this.conditionStack[t] : "INITIAL";
      }, "topState"),
      pushState: /* @__PURE__ */ g(function(t) {
        this.begin(t);
      }, "pushState"),
      stateStackSize: /* @__PURE__ */ g(function() {
        return this.conditionStack.length;
      }, "stateStackSize"),
      options: {},
      performAction: /* @__PURE__ */ g(function(t, h, p, d) {
        switch (p) {
          case 0:
            return t.getLogger().debug("Found block-beta"), 10;
          case 1:
            return t.getLogger().debug("Found id-block"), 29;
          case 2:
            return t.getLogger().debug("Found block"), 10;
          case 3:
            t.getLogger().debug(".", h.yytext);
            break;
          case 4:
            t.getLogger().debug("_", h.yytext);
            break;
          case 5:
            return 5;
          case 6:
            return h.yytext = -1, 28;
          case 7:
            return h.yytext = h.yytext.replace(/columns\s+/, ""), t.getLogger().debug("COLUMNS (LEX)", h.yytext), 28;
          case 8:
            this.pushState("md_string");
            break;
          case 9:
            return "MD_STR";
          case 10:
            this.popState();
            break;
          case 11:
            this.pushState("string");
            break;
          case 12:
            t.getLogger().debug("LEX: POPPING STR:", h.yytext), this.popState();
            break;
          case 13:
            return t.getLogger().debug("LEX: STR end:", h.yytext), "STR";
          case 14:
            return h.yytext = h.yytext.replace(/space\:/, ""), t.getLogger().debug("SPACE NUM (LEX)", h.yytext), 21;
          case 15:
            return h.yytext = "1", t.getLogger().debug("COLUMNS (LEX)", h.yytext), 21;
          case 16:
            return 42;
          case 17:
            return "LINKSTYLE";
          case 18:
            return "INTERPOLATE";
          case 19:
            return this.pushState("CLASSDEF"), 39;
          case 20:
            return this.popState(), this.pushState("CLASSDEFID"), "DEFAULT_CLASSDEF_ID";
          case 21:
            return this.popState(), this.pushState("CLASSDEFID"), 40;
          case 22:
            return this.popState(), 41;
          case 23:
            return this.pushState("CLASS"), 43;
          case 24:
            return this.popState(), this.pushState("CLASS_STYLE"), 44;
          case 25:
            return this.popState(), 45;
          case 26:
            return this.pushState("STYLE_STMNT"), 46;
          case 27:
            return this.popState(), this.pushState("STYLE_DEFINITION"), 47;
          case 28:
            return this.popState(), 48;
          case 29:
            return this.pushState("acc_title"), "acc_title";
          case 30:
            return this.popState(), "acc_title_value";
          case 31:
            return this.pushState("acc_descr"), "acc_descr";
          case 32:
            return this.popState(), "acc_descr_value";
          case 33:
            this.pushState("acc_descr_multiline");
            break;
          case 34:
            this.popState();
            break;
          case 35:
            return "acc_descr_multiline_value";
          case 36:
            return 30;
          case 37:
            return this.popState(), t.getLogger().debug("Lex: (("), "NODE_DEND";
          case 38:
            return this.popState(), t.getLogger().debug("Lex: (("), "NODE_DEND";
          case 39:
            return this.popState(), t.getLogger().debug("Lex: ))"), "NODE_DEND";
          case 40:
            return this.popState(), t.getLogger().debug("Lex: (("), "NODE_DEND";
          case 41:
            return this.popState(), t.getLogger().debug("Lex: (("), "NODE_DEND";
          case 42:
            return this.popState(), t.getLogger().debug("Lex: (-"), "NODE_DEND";
          case 43:
            return this.popState(), t.getLogger().debug("Lex: -)"), "NODE_DEND";
          case 44:
            return this.popState(), t.getLogger().debug("Lex: (("), "NODE_DEND";
          case 45:
            return this.popState(), t.getLogger().debug("Lex: ]]"), "NODE_DEND";
          case 46:
            return this.popState(), t.getLogger().debug("Lex: ("), "NODE_DEND";
          case 47:
            return this.popState(), t.getLogger().debug("Lex: ])"), "NODE_DEND";
          case 48:
            return this.popState(), t.getLogger().debug("Lex: /]"), "NODE_DEND";
          case 49:
            return this.popState(), t.getLogger().debug("Lex: /]"), "NODE_DEND";
          case 50:
            return this.popState(), t.getLogger().debug("Lex: )]"), "NODE_DEND";
          case 51:
            return this.popState(), t.getLogger().debug("Lex: )"), "NODE_DEND";
          case 52:
            return this.popState(), t.getLogger().debug("Lex: ]>"), "NODE_DEND";
          case 53:
            return this.popState(), t.getLogger().debug("Lex: ]"), "NODE_DEND";
          case 54:
            return t.getLogger().debug("Lexa: -)"), this.pushState("NODE"), 35;
          case 55:
            return t.getLogger().debug("Lexa: (-"), this.pushState("NODE"), 35;
          case 56:
            return t.getLogger().debug("Lexa: ))"), this.pushState("NODE"), 35;
          case 57:
            return t.getLogger().debug("Lexa: )"), this.pushState("NODE"), 35;
          case 58:
            return t.getLogger().debug("Lex: ((("), this.pushState("NODE"), 35;
          case 59:
            return t.getLogger().debug("Lexa: )"), this.pushState("NODE"), 35;
          case 60:
            return t.getLogger().debug("Lexa: )"), this.pushState("NODE"), 35;
          case 61:
            return t.getLogger().debug("Lexa: )"), this.pushState("NODE"), 35;
          case 62:
            return t.getLogger().debug("Lexc: >"), this.pushState("NODE"), 35;
          case 63:
            return t.getLogger().debug("Lexa: (["), this.pushState("NODE"), 35;
          case 64:
            return t.getLogger().debug("Lexa: )"), this.pushState("NODE"), 35;
          case 65:
            return this.pushState("NODE"), 35;
          case 66:
            return this.pushState("NODE"), 35;
          case 67:
            return this.pushState("NODE"), 35;
          case 68:
            return this.pushState("NODE"), 35;
          case 69:
            return this.pushState("NODE"), 35;
          case 70:
            return this.pushState("NODE"), 35;
          case 71:
            return this.pushState("NODE"), 35;
          case 72:
            return t.getLogger().debug("Lexa: ["), this.pushState("NODE"), 35;
          case 73:
            return this.pushState("BLOCK_ARROW"), t.getLogger().debug("LEX ARR START"), 37;
          case 74:
            return t.getLogger().debug("Lex: NODE_ID", h.yytext), 31;
          case 75:
            return t.getLogger().debug("Lex: EOF", h.yytext), 8;
          case 76:
            this.pushState("md_string");
            break;
          case 77:
            this.pushState("md_string");
            break;
          case 78:
            return "NODE_DESCR";
          case 79:
            this.popState();
            break;
          case 80:
            t.getLogger().debug("Lex: Starting string"), this.pushState("string");
            break;
          case 81:
            t.getLogger().debug("LEX ARR: Starting string"), this.pushState("string");
            break;
          case 82:
            return t.getLogger().debug("LEX: NODE_DESCR:", h.yytext), "NODE_DESCR";
          case 83:
            t.getLogger().debug("LEX POPPING"), this.popState();
            break;
          case 84:
            t.getLogger().debug("Lex: =>BAE"), this.pushState("ARROW_DIR");
            break;
          case 85:
            return h.yytext = h.yytext.replace(/^,\s*/, ""), t.getLogger().debug("Lex (right): dir:", h.yytext), "DIR";
          case 86:
            return h.yytext = h.yytext.replace(/^,\s*/, ""), t.getLogger().debug("Lex (left):", h.yytext), "DIR";
          case 87:
            return h.yytext = h.yytext.replace(/^,\s*/, ""), t.getLogger().debug("Lex (x):", h.yytext), "DIR";
          case 88:
            return h.yytext = h.yytext.replace(/^,\s*/, ""), t.getLogger().debug("Lex (y):", h.yytext), "DIR";
          case 89:
            return h.yytext = h.yytext.replace(/^,\s*/, ""), t.getLogger().debug("Lex (up):", h.yytext), "DIR";
          case 90:
            return h.yytext = h.yytext.replace(/^,\s*/, ""), t.getLogger().debug("Lex (down):", h.yytext), "DIR";
          case 91:
            return h.yytext = "]>", t.getLogger().debug("Lex (ARROW_DIR end):", h.yytext), this.popState(), this.popState(), "BLOCK_ARROW_END";
          case 92:
            return t.getLogger().debug("Lex: LINK", "#" + h.yytext + "#"), 15;
          case 93:
            return t.getLogger().debug("Lex: LINK", h.yytext), 15;
          case 94:
            return t.getLogger().debug("Lex: LINK", h.yytext), 15;
          case 95:
            return t.getLogger().debug("Lex: LINK", h.yytext), 15;
          case 96:
            return t.getLogger().debug("Lex: START_LINK", h.yytext), this.pushState("LLABEL"), 16;
          case 97:
            return t.getLogger().debug("Lex: START_LINK", h.yytext), this.pushState("LLABEL"), 16;
          case 98:
            return t.getLogger().debug("Lex: START_LINK", h.yytext), this.pushState("LLABEL"), 16;
          case 99:
            this.pushState("md_string");
            break;
          case 100:
            return t.getLogger().debug("Lex: Starting string"), this.pushState("string"), "LINK_LABEL";
          case 101:
            return this.popState(), t.getLogger().debug("Lex: LINK", "#" + h.yytext + "#"), 15;
          case 102:
            return this.popState(), t.getLogger().debug("Lex: LINK", h.yytext), 15;
          case 103:
            return this.popState(), t.getLogger().debug("Lex: LINK", h.yytext), 15;
          case 104:
            return t.getLogger().debug("Lex: COLON", h.yytext), h.yytext = h.yytext.slice(1), 27;
        }
      }, "anonymous"),
      rules: [
        /^(?:block-beta\b)/,
        /^(?:block:)/,
        /^(?:block\b)/,
        /^(?:[\s]+)/,
        /^(?:[\n]+)/,
        /^(?:((\u000D\u000A)|(\u000A)))/,
        /^(?:columns\s+auto\b)/,
        /^(?:columns\s+[\d]+)/,
        /^(?:["][`])/,
        /^(?:[^`"]+)/,
        /^(?:[`]["])/,
        /^(?:["])/,
        /^(?:["])/,
        /^(?:[^"]*)/,
        /^(?:space[:]\d+)/,
        /^(?:space\b)/,
        /^(?:default\b)/,
        /^(?:linkStyle\b)/,
        /^(?:interpolate\b)/,
        /^(?:classDef\s+)/,
        /^(?:DEFAULT\s+)/,
        /^(?:\w+\s+)/,
        /^(?:[^\n]*)/,
        /^(?:class\s+)/,
        /^(?:(\w+)+((,\s*\w+)*))/,
        /^(?:[^\n]*)/,
        /^(?:style\s+)/,
        /^(?:(\w+)+((,\s*\w+)*))/,
        /^(?:[^\n]*)/,
        /^(?:accTitle\s*:\s*)/,
        /^(?:(?!\n||)*[^\n]*)/,
        /^(?:accDescr\s*:\s*)/,
        /^(?:(?!\n||)*[^\n]*)/,
        /^(?:accDescr\s*\{\s*)/,
        /^(?:[\}])/,
        /^(?:[^\}]*)/,
        /^(?:end\b\s*)/,
        /^(?:\(\(\()/,
        /^(?:\)\)\))/,
        /^(?:[\)]\))/,
        /^(?:\}\})/,
        /^(?:\})/,
        /^(?:\(-)/,
        /^(?:-\))/,
        /^(?:\(\()/,
        /^(?:\]\])/,
        /^(?:\()/,
        /^(?:\]\))/,
        /^(?:\\\])/,
        /^(?:\/\])/,
        /^(?:\)\])/,
        /^(?:[\)])/,
        /^(?:\]>)/,
        /^(?:[\]])/,
        /^(?:-\))/,
        /^(?:\(-)/,
        /^(?:\)\))/,
        /^(?:\))/,
        /^(?:\(\(\()/,
        /^(?:\(\()/,
        /^(?:\{\{)/,
        /^(?:\{)/,
        /^(?:>)/,
        /^(?:\(\[)/,
        /^(?:\()/,
        /^(?:\[\[)/,
        /^(?:\[\|)/,
        /^(?:\[\()/,
        /^(?:\)\)\))/,
        /^(?:\[\\)/,
        /^(?:\[\/)/,
        /^(?:\[\\)/,
        /^(?:\[)/,
        /^(?:<\[)/,
        /^(?:[^\(\[\n\-\)\{\}\s\<\>:=]+)/,
        /^(?:$)/,
        /^(?:["][`])/,
        /^(?:["][`])/,
        /^(?:[^`"]+)/,
        /^(?:[`]["])/,
        /^(?:["])/,
        /^(?:["])/,
        /^(?:[^"]+)/,
        /^(?:["])/,
        /^(?:\]>\s*\()/,
        /^(?:,?\s*right\s*)/,
        /^(?:,?\s*left\s*)/,
        /^(?:,?\s*x\s*)/,
        /^(?:,?\s*y\s*)/,
        /^(?:,?\s*up\s*)/,
        /^(?:,?\s*down\s*)/,
        /^(?:\)\s*)/,
        /^(?:\s*[xo<]?--+[-xo>]\s*)/,
        /^(?:\s*[xo<]?==+[=xo>]\s*)/,
        /^(?:\s*[xo<]?-?\.+-[xo>]?\s*)/,
        /^(?:\s*~~[\~]+\s*)/,
        /^(?:\s*[xo<]?--\s*)/,
        /^(?:\s*[xo<]?==\s*)/,
        /^(?:\s*[xo<]?-\.\s*)/,
        /^(?:["][`])/,
        /^(?:["])/,
        /^(?:\s*[xo<]?--+[-xo>]\s*)/,
        /^(?:\s*[xo<]?==+[=xo>]\s*)/,
        /^(?:\s*[xo<]?-?\.+-[xo>]?\s*)/,
        /^(?::\d+)/
      ],
      conditions: {
        STYLE_DEFINITION: {
          rules: [28],
          inclusive: !1
        },
        STYLE_STMNT: {
          rules: [27],
          inclusive: !1
        },
        CLASSDEFID: {
          rules: [22],
          inclusive: !1
        },
        CLASSDEF: {
          rules: [20, 21],
          inclusive: !1
        },
        CLASS_STYLE: {
          rules: [25],
          inclusive: !1
        },
        CLASS: {
          rules: [24],
          inclusive: !1
        },
        LLABEL: {
          rules: [
            99,
            100,
            101,
            102,
            103
          ],
          inclusive: !1
        },
        ARROW_DIR: {
          rules: [
            85,
            86,
            87,
            88,
            89,
            90,
            91
          ],
          inclusive: !1
        },
        BLOCK_ARROW: {
          rules: [
            76,
            81,
            84
          ],
          inclusive: !1
        },
        NODE: {
          rules: [
            37,
            38,
            39,
            40,
            41,
            42,
            43,
            44,
            45,
            46,
            47,
            48,
            49,
            50,
            51,
            52,
            53,
            77,
            80
          ],
          inclusive: !1
        },
        md_string: {
          rules: [
            9,
            10,
            78,
            79
          ],
          inclusive: !1
        },
        space: {
          rules: [],
          inclusive: !1
        },
        string: {
          rules: [
            12,
            13,
            82,
            83
          ],
          inclusive: !1
        },
        acc_descr_multiline: {
          rules: [34, 35],
          inclusive: !1
        },
        acc_descr: {
          rules: [32],
          inclusive: !1
        },
        acc_title: {
          rules: [30],
          inclusive: !1
        },
        INITIAL: {
          rules: [
            0,
            1,
            2,
            3,
            4,
            5,
            6,
            7,
            8,
            11,
            14,
            15,
            16,
            17,
            18,
            19,
            23,
            26,
            29,
            31,
            33,
            36,
            54,
            55,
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
            72,
            73,
            74,
            75,
            92,
            93,
            94,
            95,
            96,
            97,
            98,
            104
          ],
          inclusive: !0
        }
      }
    };
  })();
  function I() {
    this.yy = {};
  }
  return g(I, "Parser"), I.prototype = _, _.Parser = I, new I();
})();
re.parser = re;
var zt = re, O = /* @__PURE__ */ new Map(), le = [], ne = /* @__PURE__ */ new Map(), pe = "color", be = "fill", At = "bgFill", Le = ",", X = /* @__PURE__ */ new Map(), ae = "", Rt = /* @__PURE__ */ g((e) => Je.sanitizeText(e, xe()), "sanitizeText"), vt = /* @__PURE__ */ g(function(e, r = "") {
  let o = X.get(e);
  o || (o = {
    id: e,
    styles: [],
    textStyles: []
  }, X.set(e, o)), r?.split(Le).forEach((s) => {
    const c = s.replace(/([^;]*);/, "$1").trim();
    if (RegExp(pe).exec(s)) {
      const n = c.replace(be, At).replace(pe, be);
      o.textStyles.push(n);
    }
    o.styles.push(c);
  });
}, "addStyleClass"), Bt = /* @__PURE__ */ g(function(e, r = "") {
  const o = O.get(e);
  r != null && (o.styles = r.split(Le));
}, "addStyle2Node"), Pt = /* @__PURE__ */ g(function(e, r) {
  e.split(",").forEach(function(o) {
    let s = O.get(o);
    if (s === void 0) {
      const c = o.trim();
      s = {
        id: c,
        type: "na",
        children: []
      }, O.set(c, s);
    }
    s.classes || (s.classes = []), s.classes.push(r);
  });
}, "setCssClass"), ke = 0, _e = /* @__PURE__ */ g((e, r) => {
  const o = e.flat(), s = [], c = o.find((n) => n?.type === "column-setting")?.columns ?? -1;
  for (const n of o) {
    if (typeof c == "number" && c > 0 && n.type !== "column-setting" && typeof n.widthInColumns == "number" && n.widthInColumns > c && k.warn(`Block ${n.id} width ${n.widthInColumns} exceeds configured column width ${c}`), n.label && (n.label = Rt(n.label)), n.type === "classDef") {
      vt(n.id, n.css);
      continue;
    }
    if (n.type === "applyClass") {
      Pt(n.id, n?.styleClass ?? "");
      continue;
    }
    if (n.type === "applyStyles") {
      n?.stylesStr && Bt(n.id, n?.stylesStr);
      continue;
    }
    if (n.type === "column-setting") r.columns = n.columns ?? -1;
    else if (n.type === "edge") {
      const l = (ne.get(n.id) ?? 0) + 1;
      ne.set(n.id, l), n.id = l + "-" + n.id, le.push(n);
    } else {
      n.label || (n.type === "composite" ? n.label = "" : n.label = n.id);
      const l = O.get(n.id);
      if (l === void 0 ? (n.type === "composite" && (n.colorIndex = ke++), O.set(n.id, n)) : (n.type !== "na" && (l.type = n.type), n.label !== n.id && (l.label = n.label)), n.children && _e(n.children, n), n.type === "space") {
        const u = n.width ?? 1;
        for (let b = 0; b < u; b++) {
          const S = Tt(n);
          S.id = S.id + "-" + b, O.set(S.id, S), s.push(S);
        }
      } else l === void 0 && s.push(n);
    }
  }
  r.children = s;
}, "populateBlockDatabase"), oe = [], M = {
  id: "root",
  type: "composite",
  children: [],
  columns: -1
}, Mt = /* @__PURE__ */ g(() => {
  k.debug("Clear called"), Ke(), M = {
    id: "root",
    type: "composite",
    children: [],
    columns: -1
  }, O = /* @__PURE__ */ new Map([["root", M]]), oe = [], X = /* @__PURE__ */ new Map(), le = [], ne = /* @__PURE__ */ new Map(), ae = "", ke = 0;
}, "clear");
function we(e) {
  switch (k.debug("typeStr2Type", e), e) {
    case "[]":
      return "square";
    case "()":
      return k.debug("we have a round"), "round";
    case "(())":
      return "circle";
    case ">]":
      return "rect_left_inv_arrow";
    case "{}":
      return "diamond";
    case "{{}}":
      return "hexagon";
    case "([])":
      return "stadium";
    case "[[]]":
      return "subroutine";
    case "[()]":
      return "cylinder";
    case "((()))":
      return "doublecircle";
    case "[//]":
      return "lean_right";
    case "[\\\\]":
      return "lean_left";
    case "[/\\]":
      return "trapezoid";
    case "[\\/]":
      return "inv_trapezoid";
    case "<[]>":
      return "block_arrow";
    default:
      return "na";
  }
}
g(we, "typeStr2Type");
function Ee(e) {
  return k.debug("typeStr2Type", e), e === "==" ? "thick" : "normal";
}
g(Ee, "edgeTypeStr2Type");
function De(e) {
  switch (e.trim().slice(-1)) {
    case "x":
      return "arrow_cross";
    case "o":
      return "arrow_circle";
    case ">":
      return "arrow_point";
    default:
      return "";
  }
}
g(De, "edgeStrToEdgeData");
function $e(e) {
  switch (e.trim().charAt(0)) {
    case "x":
      return "arrow_cross";
    case "o":
      return "arrow_circle";
    case "<":
      return "arrow_point";
    default:
      return "arrow_open";
  }
}
g($e, "edgeStrToEdgeStartData");
function Te(e) {
  return e.includes("==") ? "thick" : "normal";
}
g(Te, "edgeStrToThickness");
function Ne(e) {
  return e.includes(".-") ? "dotted" : "solid";
}
g(Ne, "edgeStrToPattern");
var fe = 0, Ft = {
  getConfig: /* @__PURE__ */ g(() => R().block, "getConfig"),
  typeStr2Type: we,
  edgeTypeStr2Type: Ee,
  edgeStrToEdgeData: De,
  edgeStrToEdgeStartData: $e,
  edgeStrToThickness: Te,
  edgeStrToPattern: Ne,
  getLogger: /* @__PURE__ */ g(() => k, "getLogger"),
  getBlocksFlat: /* @__PURE__ */ g(() => [...O.values()], "getBlocksFlat"),
  getBlocks: /* @__PURE__ */ g(() => oe || [], "getBlocks"),
  getEdges: /* @__PURE__ */ g(() => le, "getEdges"),
  setHierarchy: /* @__PURE__ */ g((e) => {
    M.children = e, _e(e, M), oe = M.children;
  }, "setHierarchy"),
  getBlock: /* @__PURE__ */ g((e) => O.get(e), "getBlock"),
  setBlock: /* @__PURE__ */ g((e) => {
    O.set(e.id, e);
  }, "setBlock"),
  getColumns: /* @__PURE__ */ g((e) => {
    const r = O.get(e);
    return r ? r.columns ? r.columns : r.children ? r.children.length : -1 : -1;
  }, "getColumns"),
  getClasses: /* @__PURE__ */ g(function() {
    return X;
  }, "getClasses"),
  clear: Mt,
  generateId: /* @__PURE__ */ g(() => (fe++, "id-" + Math.random().toString(36).substr(2, 12) + "-" + fe), "generateId"),
  setDiagramId: /* @__PURE__ */ g((e) => {
    ae = e;
  }, "setDiagramId"),
  getDiagramId: /* @__PURE__ */ g(() => ae, "getDiagramId")
}, Yt = /* @__PURE__ */ g((e) => {
  const { theme: r, bkgColorArray: o, borderColorArray: s } = e;
  if (!Ue(r, s)) return "";
  const c = Ge(e.look), n = Ve(o);
  let l = "";
  for (let u = 0; u < He(e.THEME_COLOR_LIMIT, s); u++) {
    const b = s[u % s.length], S = n ? `fill: ${o[u % o.length]};` : "", f = `[data-look="${c}"][data-color-id="color-${u}"]`;
    l += `

    ${f}.node rect.composite {
      stroke: ${b};
      ${S}
    }
`;
  }
  return l;
}, "genColor"), ie = /* @__PURE__ */ g((e, r) => {
  const o = qe, s = o(e, "r"), c = o(e, "g"), n = o(e, "b");
  return Ze(s, c, n, r);
}, "fade"), Kt = /* @__PURE__ */ g((e) => `${Yt(e)}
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
    /* From the theme, as every other diagram does. Pinned at 1px here, so block drew a
       thinner border than an identical flowchart node under any theme asking for more --
       the neo theme asks for 2. Nothing downstream corrected it: the neo rules set stroke
       and filter, never stroke-width. */
    stroke-width: ${e.strokeWidth ?? 1}px;
  }
  .flowchart-label text {
    text-anchor: middle;
  }
  // .flowchart-label .text-outer-tspan {
  //   text-anchor: middle;
  // }
  // .flowchart-label .text-inner-tspan {
  //   text-anchor: start;
  // }

  .node .label {
    text-align: center;
  }
  .node.clickable {
    cursor: pointer;
  }

  .arrowheadPath {
    fill: ${e.arrowheadColor};
  }

  .edgePaths .path {
    stroke: ${e.lineColor};
    stroke-width: 2.0px;
  }

  .flowchart-link {
    stroke: ${e.lineColor};
    fill: none;
  }

  .edgeLabel {
    background-color: ${e.edgeLabelBackground};
    /*
     * This is for backward compatibility with existing code that didn't
     * add a \`<p>\` around edge labels.
     *
     * TODO: We should probably remove this in a future release.
     */
    p {
      margin: 0;
      padding: 0;
      display: inline;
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
    background-color: ${e.edgeLabelBackground};
  }

  .node .cluster {
    // fill: ${ie(e.mainBkg, 0.5)};
    fill: ${ie(e.clusterBkg, 0.5)};
    stroke: ${ie(e.clusterBorder, 0.2)};
    box-shadow: rgba(50, 50, 93, 0.25) 0px 13px 27px -5px, rgba(0, 0, 0, 0.3) 0px 8px 16px -8px;
    stroke-width: 1px;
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

  .flowchartTitleText {
    text-anchor: middle;
    font-size: 18px;
    fill: ${e.textColor};
  }
  ${Pe()}
`, "getStyles");
function ce(e, r) {
  if (e === 0 || !Number.isInteger(e)) throw new Error("Columns must be an integer !== 0.");
  if (r < 0 || !Number.isInteger(r)) throw new Error("Position must be a non-negative integer." + r);
  return e < 0 ? {
    px: r,
    py: 0
  } : e === 1 ? {
    px: 0,
    py: r
  } : {
    px: r % e,
    py: Math.floor(r / e)
  };
}
g(ce, "calculateBlockPosition");
var jt = /* @__PURE__ */ g((e) => {
  let r = 0, o = 0;
  for (const s of e.children) {
    const { width: c, height: n, x: l, y: u } = s.size ?? {
      width: 0,
      height: 0,
      x: 0,
      y: 0
    };
    if (k.debug("getMaxChildSize abc95 child:", s.id, "width:", c, "height:", n, "x:", l, "y:", u, s.type), s.type === "space") continue;
    const b = c / (s.widthInColumns ?? 1);
    b > r && (r = b), n > o && (o = n);
  }
  return {
    width: r,
    height: o
  };
}, "getMaxChildSize");
function U(e, r, o = 0, s = 0, c = 8) {
  k.debug("setBlockSizes abc95 (start)", e.id, e?.size?.x, "block width =", e?.size, "siblingWidth", o), e?.size?.width || (e.size = {
    width: o,
    height: s,
    x: 0,
    y: 0
  });
  let n = 0, l = 0;
  if (e.children?.length > 0) {
    for (const x of e.children) U(x, r, 0, 0, c);
    const u = jt(e);
    n = u.width, l = u.height, k.debug("setBlockSizes abc95 maxWidth of", e.id, ":s children is ", n, l);
    for (const x of e.children) x.size && (k.debug(`abc95 Setting size of children of ${e.id} id=${x.id} ${n} ${l} ${JSON.stringify(x.size)}`), x.size.width = n * (x.widthInColumns ?? 1) + c * ((x.widthInColumns ?? 1) - 1), x.size.height = l, x.size.x = 0, x.size.y = 0, k.debug(`abc95 updating size of ${e.id} children child:${x.id} maxWidth:${n} maxHeight:${l}`));
    for (const x of e.children) U(x, r, n, l, c);
    const b = e.columns ?? -1;
    let S = 0;
    for (const x of e.children) S += x.widthInColumns ?? 1;
    let f = e.children.length;
    b > 0 && b < S && (f = b);
    const y = Math.ceil(S / f);
    let m = f * (n + c) + c, L = y * (l + c) + c;
    if (m < o) {
      k.debug(`Detected to small sibling: abc95 ${e.id} siblingWidth ${o} siblingHeight ${s} width ${m}`), m = o, L = s;
      const x = (o - f * c - c) / f, D = (s - y * c - c) / y;
      k.debug("Size indata abc88", e.id, "childWidth", x, "maxWidth", n), k.debug("Size indata abc88", e.id, "childHeight", D, "maxHeight", l), k.debug("Size indata abc88 xSize", f, "padding", c);
      for (const _ of e.children) _.size && (_.size.width = x, _.size.height = D, _.size.x = 0, _.size.y = 0);
    }
    if (k.debug(`abc95 (finale calc) ${e.id} xSize ${f} ySize ${y} columns ${b}${e.children.length} width=${Math.max(m, e.size?.width || 0)}`), m < (e?.size?.width || 0)) {
      m = e?.size?.width || 0;
      const x = b > 0 ? Math.min(e.children.length, b) : e.children.length;
      if (x > 0) {
        const D = (m - x * c - c) / x;
        k.debug("abc95 (growing to fit) width", e.id, m, e.size?.width, D);
        for (const _ of e.children) _.size && (_.size.width = D);
      }
    }
    e.size = {
      width: m,
      height: L,
      x: 0,
      y: 0
    };
  }
  k.debug("setBlockSizes abc94 (done)", e.id, e?.size?.x, e?.size?.width, e?.size?.y, e?.size?.height);
}
g(U, "setBlockSizes");
function he(e, r, o = 8) {
  k.debug(`abc85 layout blocks (=>layoutBlocks) ${e.id} x: ${e?.size?.x} y: ${e?.size?.y} width: ${e?.size?.width}`);
  const s = e.columns ?? -1;
  if (k.debug("layoutBlocks columns abc95", e.id, "=>", s, e), e.children && e.children.length > 0) {
    const c = e?.children[0]?.size?.width ?? 0, n = e.children.length * c + (e.children.length - 1) * o;
    k.debug("widthOfChildren 88", n, "posX");
    const l = /* @__PURE__ */ new Map();
    {
      let y = 0;
      for (const m of e.children) {
        if (!m.size) continue;
        const { py: L } = ce(s, y), x = l.get(L) ?? 0;
        m.size.height > x && l.set(L, m.size.height);
        let D = m?.widthInColumns ?? 1;
        s > 0 && (D = Math.min(D, s - y % s)), y += D;
      }
    }
    const u = /* @__PURE__ */ new Map();
    {
      let y = 0;
      const m = [...l.keys()].sort((L, x) => L - x);
      for (const L of m)
        u.set(L, y), y += (l.get(L) ?? 0) + o;
    }
    let b = 0;
    k.debug("abc91 block?.size?.x", e.id, e?.size?.x);
    let S = e?.size?.x ? e?.size?.x + (-e?.size?.width / 2 || 0) : -o, f = 0;
    for (const y of e.children) {
      const m = e;
      if (!y.size) continue;
      const { width: L, height: x } = y.size, { px: D, py: _ } = ce(s, b);
      if (_ != f && (f = _, S = e?.size?.x ? e?.size?.x + (-e?.size?.width / 2 || 0) : -o, k.debug("New row in layout for block", e.id, " and child ", y.id, f)), k.debug(`abc89 layout blocks (child) id: ${y.id} Pos: ${b} (px, py) ${D},${_} (${m?.size?.x},${m?.size?.y}) parent: ${m.id} width: ${L}${o}`), m.size) {
        const t = L / 2;
        y.size.x = S + o + t, k.debug(`abc91 layout blocks (calc) px, pyid:${y.id} startingPos=X${S} new startingPosX${y.size.x} ${t} padding=${o} width=${L} halfWidth=${t} => x:${y.size.x} y:${y.size.y} ${y.widthInColumns} (width * (child?.w || 1)) / 2 ${L * (y?.widthInColumns ?? 1) / 2}`), S = y.size.x + t;
        const h = u.get(_) ?? 0, p = l.get(_) ?? x;
        y.size.y = m.size.y - m.size.height / 2 + h + p / 2 + o, k.debug(`abc88 layout blocks (calc) px, pyid:${y.id}startingPosX${S}${o}${t}=>x:${y.size.x}y:${y.size.y}${y.widthInColumns}(width * (child?.w || 1)) / 2${L * (y?.widthInColumns ?? 1) / 2}`);
      }
      y.children && he(y, r, o);
      let I = y?.widthInColumns ?? 1;
      s > 0 && (I = Math.min(I, s - b % s)), b += I, k.debug("abc88 columnsPos", y, b);
    }
  }
  k.debug(`layout blocks (<==layoutBlocks) ${e.id} x: ${e?.size?.x} y: ${e?.size?.y} width: ${e?.size?.width}`);
}
g(he, "layoutBlocks");
function ge(e, { minX: r, minY: o, maxX: s, maxY: c } = {
  minX: 0,
  minY: 0,
  maxX: 0,
  maxY: 0
}) {
  if (e.size && e.id !== "root") {
    const { x: n, y: l, width: u, height: b } = e.size;
    n - u / 2 < r && (r = n - u / 2), l - b / 2 < o && (o = l - b / 2), n + u / 2 > s && (s = n + u / 2), l + b / 2 > c && (c = l + b / 2);
  }
  if (e.children) for (const n of e.children) ({ minX: r, minY: o, maxX: s, maxY: c } = ge(n, {
    minX: r,
    minY: o,
    maxX: s,
    maxY: c
  }));
  return {
    minX: r,
    minY: o,
    maxX: s,
    maxY: c
  };
}
g(ge, "findBounds");
function Oe(e) {
  const r = e.getBlock("root");
  if (!r) return;
  const o = xe()?.block?.padding ?? 8;
  U(r, e, 0, 0, o), he(r, e, o), k.debug("getBlocks", JSON.stringify(r, null, 2));
  const { minX: s, minY: c, maxX: n, maxY: l } = ge(r), u = l - c;
  return {
    x: s,
    y: c,
    width: n - s,
    height: u
  };
}
g(Oe, "layout");
function ue(e, r, o = !1) {
  const s = e;
  let c = "default";
  (s?.classes?.length || 0) > 0 && (c = (s?.classes ?? []).join(" ")), c = c + " flowchart-label";
  const n = (s?.classes ?? []).flatMap((L) => r.getClasses().get(L)?.styles ?? []);
  let l = 0, u = "rect", b;
  switch (s.type) {
    case "round":
      l = 5, u = "rect";
      break;
    case "composite":
      l = 0, u = "composite", b = 0;
      break;
    case "square":
      u = "rect";
      break;
    case "diamond":
      u = "question";
      break;
    case "hexagon":
      u = "hexagon";
      break;
    case "block_arrow":
      u = "block_arrow";
      break;
    case "odd":
      u = "rect_left_inv_arrow";
      break;
    case "lean_right":
      u = "lean_right";
      break;
    case "lean_left":
      u = "lean_left";
      break;
    case "trapezoid":
      u = "trapezoid";
      break;
    case "inv_trapezoid":
      u = "inv_trapezoid";
      break;
    case "rect_left_inv_arrow":
      u = "rect_left_inv_arrow";
      break;
    case "circle":
      u = "circle";
      break;
    case "ellipse":
      u = "ellipse";
      break;
    case "stadium":
      u = "stadium";
      break;
    case "subroutine":
      u = "subroutine";
      break;
    case "cylinder":
      u = "cylinder";
      break;
    case "group":
      u = "rect";
      break;
    case "doublecircle":
      u = "doublecircle";
      break;
    default:
      u = "rect";
  }
  const S = _t(s?.styles ?? []), f = s.label, y = s.size ?? {
    width: 0,
    height: 0,
    x: 0,
    y: 0
  }, m = r.getDiagramId();
  return {
    labelStyle: S.labelStyle,
    shape: u,
    label: f,
    labelText: f,
    rx: l,
    ry: l,
    class: c,
    cssClasses: c,
    cssStyles: s?.styles ?? [],
    cssCompiledStyles: n,
    style: S.style,
    id: s.id,
    domId: m ? `${m}-${s.id}` : s.id,
    isGroup: !1,
    directions: s.directions,
    width: y.width || void 0,
    height: y.height || void 0,
    wrappingWidth: y.width || Number.POSITIVE_INFINITY,
    x: y.x,
    y: y.y,
    positioned: o,
    intersect: void 0,
    padding: b ?? R()?.block?.padding ?? 0,
    widthInColumns: s.widthInColumns ?? 1,
    colorIndex: s.colorIndex,
    look: R().look
  };
}
g(ue, "getNodeFromBlock");
async function Ie(e, r, o) {
  const s = ue(r, o, !1);
  if (r.type === "group") return;
  const c = R(), n = await me(e, s, { config: c }), l = n.node()?.getBBox() ?? {
    width: 0,
    height: 0
  }, u = o.getBlock(s.id);
  u.size = {
    width: l.width,
    height: l.height,
    x: 0,
    y: 0,
    node: n
  }, o.setBlock(u), n.remove();
}
g(Ie, "calculateBlockSize");
async function Ce(e, r, o) {
  const s = ue(r, o, !0);
  if (o.getBlock(s.id).type !== "space") {
    const c = R(), n = await me(e, s, { config: c });
    s.colorIndex !== void 0 && wt(n, s.colorIndex, c.theme, c.themeVariables?.borderColorArray), r.intersect = s?.intersect, Et(s);
  }
}
g(Ce, "insertBlockPositioned");
async function G(e, r, o, s) {
  for (const c of r)
    await s(e, c, o), c.children && await G(e, c.children, o, s);
}
g(G, "performOperations");
async function ze(e, r, o) {
  await G(e, r, o, Ie);
}
g(ze, "calculateBlockSizes");
async function Ae(e, r, o) {
  await G(e, r, o, Ce);
}
g(Ae, "insertBlocks");
async function Re(e, r, o, s, c) {
  const n = new Dt({
    multigraph: !0,
    compound: !0
  });
  n.setGraph({
    rankdir: "TB",
    nodesep: 10,
    ranksep: 10,
    marginx: 8,
    marginy: 8
  });
  for (const l of o) l.size && n.setNode(l.id, {
    width: l.size.width,
    height: l.size.height,
    intersect: l.intersect
  });
  for (const l of r) if (l.start && l.end) {
    const u = s.getBlock(l.start), b = s.getBlock(l.end);
    if (u?.size && b?.size) {
      const S = u.size, f = b.size, y = [
        {
          x: S.x,
          y: S.y
        },
        {
          x: S.x + (f.x - S.x) / 2,
          y: S.y + (f.y - S.y) / 2
        },
        {
          x: f.x,
          y: f.y
        }
      ], m = c ? `${c}-${l.id}` : l.id, L = `${l.thickness === "thick" ? "edge-thickness-thick" : "edge-thickness-normal"} ${l.pattern === "dotted" ? "edge-pattern-dotted" : "edge-pattern-solid"} flowchart-link LS-a1 LE-b1`;
      je(e, {
        ...l,
        id: m,
        arrowTypeEnd: l.arrowTypeEnd,
        arrowTypeStart: l.arrowTypeStart,
        points: y,
        classes: L
      }, {}, "block", n.node(l.start), n.node(l.end), c), l.label && (await We(e, {
        ...l,
        label: l.label,
        labelStyle: "stroke: #333; stroke-width: 1.5px;fill:none;",
        arrowTypeEnd: l.arrowTypeEnd,
        arrowTypeStart: l.arrowTypeStart,
        points: y,
        classes: L
      }), Xe({
        ...l,
        x: y[1].x,
        y: y[1].y
      }, { originalPath: y }));
    }
  }
}
g(Re, "insertEdges");
var Gt = {
  parser: zt,
  db: Ft,
  renderer: {
    draw: /* @__PURE__ */ g(async function(e, r, o, s) {
      const { securityLevel: c, block: n } = R(), l = s.db;
      l.setDiagramId(r);
      let u;
      c === "sandbox" && (u = W("#i" + r));
      const b = c === "sandbox" ? W(u.nodes()[0].contentDocument.body) : W("body"), S = c === "sandbox" ? b.select(`[id="${r}"]`) : W(`[id="${r}"]`);
      Me(S, R()), Fe(S, [
        "point",
        "circle",
        "cross"
      ], s.type, r);
      const f = l.getBlocks(), y = l.getBlocksFlat(), m = l.getEdges(), L = S.insert("g").attr("class", "block");
      await ze(L, f, l);
      const x = Oe(l);
      await Ae(L, f, l), await Re(L, m, y, l, r);
      const D = L.node()?.getBBox(), _ = D && Number.isFinite(D.width) && Number.isFinite(D.height) ? D : x;
      if (_) {
        const I = Math.max(1, Math.round(0.125 * (_.width / _.height))), t = _.height + I + 10, h = _.width + 10, { useMaxWidth: p } = n;
        Ye(S, t, h, !!p), k.debug("Here Bounds", x, _), S.attr("viewBox", `${_.x - 5} ${_.y - 5} ${_.width + 10} ${_.height + 10}`);
      }
    }, "draw"),
    getClasses: /* @__PURE__ */ g(function(e, r) {
      return r.db.getClasses();
    }, "getClasses")
  },
  styles: Kt
};
export {
  Gt as diagram
};
