import { b as fi, B as mi, F as Nt, S as yi, k as bi, T as Si, n, R as Vt, a8 as wi, a as Ci, v as Ai, E as _t, I as Ut, J as ki, ap as Ri, H as Ti, aq as _i, ar as Wt } from "./engine-Cqwba5Lg.js";
import { f as Xt } from "./linear-C3v5RQBr-CTGWCL-c.js";
import { a as Di } from "./init-Duxce5aI-BbrMxh3X.js";
import { h as Pi } from "./ordinal-eSEgEyfm-C1v7dl7W.js";
function Li(t, i, s) {
  t = +t, i = +i, s = (a = arguments.length) < 2 ? (i = t, t = 0, 1) : a < 3 ? 1 : +s;
  for (var e = -1, a = Math.max(0, Math.ceil((i - t) / s)) | 0, c = new Array(a); ++e < a; ) c[e] = t + e * s;
  return c;
}
function Ct() {
  var t = Pi().unknown(void 0), i = t.domain, s = t.range, e = 0, a = 1, c, r, u = !1, g = 0, w = 0, k = 0.5;
  delete t.unknown;
  function A() {
    var y = i().length, I = a < e, L = I ? a : e, v = I ? e : a;
    c = (v - L) / Math.max(1, y - g + w * 2), u && (c = Math.floor(c)), L += (v - L - c * (y - g)) * k, r = c * (1 - g), u && (L = Math.round(L), r = Math.round(r));
    var z = Li(y).map(function(f) {
      return L + c * f;
    });
    return s(I ? z.reverse() : z);
  }
  return t.domain = function(y) {
    return arguments.length ? (i(y), A()) : i();
  }, t.range = function(y) {
    return arguments.length ? ([e, a] = y, e = +e, a = +a, A()) : [e, a];
  }, t.rangeRound = function(y) {
    return [e, a] = y, e = +e, a = +a, u = !0, A();
  }, t.bandwidth = function() {
    return r;
  }, t.step = function() {
    return c;
  }, t.round = function(y) {
    return arguments.length ? (u = !!y, A()) : u;
  }, t.padding = function(y) {
    return arguments.length ? (g = Math.min(1, w = +y), A()) : g;
  }, t.paddingInner = function(y) {
    return arguments.length ? (g = Math.min(1, y), A()) : g;
  }, t.paddingOuter = function(y) {
    return arguments.length ? (w = +y, A()) : w;
  }, t.align = function(y) {
    return arguments.length ? (k = Math.max(0, Math.min(1, y)), A()) : k;
  }, t.copy = function() {
    return Ct(i(), [e, a]).round(u).paddingInner(g).paddingOuter(w).align(k);
  }, Di.apply(A(), arguments);
}
var gt, ut, dt, xt, pt, ft, mt, yt, bt, St, wt, At = (function() {
  var t = /* @__PURE__ */ n(function(o, S, d, x) {
    for (d = d || {}, x = o.length; x--; d[o[x]] = S) ;
    return d;
  }, "o"), i = [
    1,
    10,
    12,
    14,
    16,
    18,
    19,
    21,
    23
  ], s = [2, 6], e = [1, 3], a = [1, 5], c = [1, 6], r = [1, 7], u = [
    1,
    5,
    10,
    12,
    14,
    16,
    18,
    19,
    21,
    23,
    36,
    37,
    38
  ], g = [1, 25], w = [1, 26], k = [1, 28], A = [1, 29], y = [1, 30], I = [1, 31], L = [1, 32], v = [1, 33], z = [1, 34], f = [1, 35], D = [1, 36], l = [1, 37], $ = [1, 43], O = [1, 42], W = [1, 47], X = [1, 50], R = [
    1,
    10,
    12,
    14,
    16,
    18,
    19,
    21,
    23,
    36,
    37,
    38
  ], N = [
    1,
    10,
    12,
    14,
    16,
    18,
    19,
    21,
    23,
    24,
    26,
    28,
    29,
    36,
    37,
    38
  ], b = [
    1,
    10,
    12,
    14,
    16,
    18,
    19,
    21,
    23,
    24,
    26,
    28,
    29,
    36,
    37,
    38,
    42,
    43,
    44,
    45,
    46,
    47,
    48,
    49,
    50,
    51
  ], C = [1, 65], M = [26, 28], _ = {
    trace: /* @__PURE__ */ n(function() {
    }, "trace"),
    yy: {},
    symbols_: {
      error: 2,
      start: 3,
      eol: 4,
      XYCHART: 5,
      chartConfig: 6,
      document: 7,
      CHART_ORIENTATION: 8,
      statement: 9,
      title: 10,
      text: 11,
      X_AXIS: 12,
      parseXAxis: 13,
      Y_AXIS: 14,
      parseYAxis: 15,
      LINE: 16,
      plotData: 17,
      BAR: 18,
      acc_title: 19,
      acc_title_value: 20,
      acc_descr: 21,
      acc_descr_value: 22,
      acc_descr_multiline_value: 23,
      SQUARE_BRACES_START: 24,
      dataPoints: 25,
      SQUARE_BRACES_END: 26,
      dataPoint: 27,
      COMMA: 28,
      NUMBER_WITH_DECIMAL: 29,
      STR: 30,
      xAxisData: 31,
      bandData: 32,
      ARROW_DELIMITER: 33,
      commaSeparatedTexts: 34,
      yAxisData: 35,
      NEWLINE: 36,
      SEMI: 37,
      EOF: 38,
      alphaNum: 39,
      MD_STR: 40,
      alphaNumToken: 41,
      AMP: 42,
      NUM: 43,
      ALPHA: 44,
      PLUS: 45,
      EQUALS: 46,
      MULT: 47,
      DOT: 48,
      BRKT: 49,
      MINUS: 50,
      UNDERSCORE: 51,
      $accept: 0,
      $end: 1
    },
    terminals_: {
      2: "error",
      5: "XYCHART",
      8: "CHART_ORIENTATION",
      10: "title",
      12: "X_AXIS",
      14: "Y_AXIS",
      16: "LINE",
      18: "BAR",
      19: "acc_title",
      20: "acc_title_value",
      21: "acc_descr",
      22: "acc_descr_value",
      23: "acc_descr_multiline_value",
      24: "SQUARE_BRACES_START",
      26: "SQUARE_BRACES_END",
      28: "COMMA",
      29: "NUMBER_WITH_DECIMAL",
      30: "STR",
      33: "ARROW_DELIMITER",
      36: "NEWLINE",
      37: "SEMI",
      38: "EOF",
      40: "MD_STR",
      42: "AMP",
      43: "NUM",
      44: "ALPHA",
      45: "PLUS",
      46: "EQUALS",
      47: "MULT",
      48: "DOT",
      49: "BRKT",
      50: "MINUS",
      51: "UNDERSCORE"
    },
    productions_: [
      0,
      [3, 2],
      [3, 3],
      [3, 2],
      [3, 1],
      [6, 1],
      [7, 0],
      [7, 2],
      [9, 2],
      [9, 2],
      [9, 2],
      [9, 2],
      [9, 2],
      [9, 3],
      [9, 2],
      [9, 3],
      [9, 2],
      [9, 2],
      [9, 1],
      [17, 3],
      [25, 3],
      [25, 1],
      [27, 2],
      [27, 1],
      [13, 1],
      [13, 2],
      [13, 1],
      [31, 1],
      [31, 3],
      [32, 3],
      [34, 3],
      [34, 1],
      [15, 1],
      [15, 2],
      [15, 1],
      [35, 3],
      [4, 1],
      [4, 1],
      [4, 1],
      [11, 1],
      [11, 1],
      [11, 1],
      [39, 1],
      [39, 2],
      [41, 1],
      [41, 1],
      [41, 1],
      [41, 1],
      [41, 1],
      [41, 1],
      [41, 1],
      [41, 1],
      [41, 1],
      [41, 1]
    ],
    performAction: /* @__PURE__ */ n(function(o, S, d, x, T, h, G) {
      var p = h.length - 1;
      switch (T) {
        case 5:
          x.setOrientation(h[p]);
          break;
        case 9:
          x.setDiagramTitle(h[p].text.trim());
          break;
        case 12:
          x.setLineData({
            text: "",
            type: "text"
          }, h[p]);
          break;
        case 13:
          x.setLineData(h[p - 1], h[p]);
          break;
        case 14:
          x.setBarData({
            text: "",
            type: "text"
          }, h[p]);
          break;
        case 15:
          x.setBarData(h[p - 1], h[p]);
          break;
        case 16:
          this.$ = h[p].trim(), x.setAccTitle(this.$);
          break;
        case 17:
        case 18:
          this.$ = h[p].trim(), x.setAccDescription(this.$);
          break;
        case 19:
          this.$ = h[p - 1];
          break;
        case 20:
        case 30:
          this.$ = [h[p - 2], ...h[p]];
          break;
        case 21:
        case 31:
          this.$ = [h[p]];
          break;
        case 22:
          this.$ = {
            value: Number(h[p - 1]),
            label: h[p]
          };
          break;
        case 23:
          this.$ = {
            value: Number(h[p]),
            label: ""
          };
          break;
        case 24:
          x.setXAxisTitle(h[p]);
          break;
        case 25:
          x.setXAxisTitle(h[p - 1]);
          break;
        case 26:
          x.setXAxisTitle({
            type: "text",
            text: ""
          });
          break;
        case 27:
          x.setXAxisBand(h[p]);
          break;
        case 28:
          x.setXAxisRangeData(Number(h[p - 2]), Number(h[p]));
          break;
        case 29:
          this.$ = h[p - 1];
          break;
        case 32:
          x.setYAxisTitle(h[p]);
          break;
        case 33:
          x.setYAxisTitle(h[p - 1]);
          break;
        case 34:
          x.setYAxisTitle({
            type: "text",
            text: ""
          });
          break;
        case 35:
          x.setYAxisRangeData(Number(h[p - 2]), Number(h[p]));
          break;
        case 39:
          this.$ = {
            text: h[p],
            type: "text"
          };
          break;
        case 40:
          this.$ = {
            text: h[p],
            type: "text"
          };
          break;
        case 41:
          this.$ = {
            text: h[p],
            type: "markdown"
          };
          break;
        case 42:
          this.$ = h[p];
          break;
        case 43:
          this.$ = h[p - 1] + "" + h[p];
      }
    }, "anonymous"),
    table: [
      t(i, s, {
        3: 1,
        4: 2,
        7: 4,
        5: e,
        36: a,
        37: c,
        38: r
      }),
      { 1: [3] },
      t(i, s, {
        4: 2,
        7: 4,
        3: 8,
        5: e,
        36: a,
        37: c,
        38: r
      }),
      t(i, s, {
        4: 2,
        7: 4,
        6: 9,
        3: 10,
        5: e,
        8: [1, 11],
        36: a,
        37: c,
        38: r
      }),
      {
        1: [2, 4],
        9: 12,
        10: [1, 13],
        12: [1, 14],
        14: [1, 15],
        16: [1, 16],
        18: [1, 17],
        19: [1, 18],
        21: [1, 19],
        23: [1, 20]
      },
      t(u, [2, 36]),
      t(u, [2, 37]),
      t(u, [2, 38]),
      { 1: [2, 1] },
      t(i, s, {
        4: 2,
        7: 4,
        3: 21,
        5: e,
        36: a,
        37: c,
        38: r
      }),
      { 1: [2, 3] },
      t(u, [2, 5]),
      t(i, [2, 7], {
        4: 22,
        36: a,
        37: c,
        38: r
      }),
      {
        11: 23,
        30: g,
        39: 24,
        40: w,
        41: 27,
        42: k,
        43: A,
        44: y,
        45: I,
        46: L,
        47: v,
        48: z,
        49: f,
        50: D,
        51: l
      },
      {
        11: 39,
        13: 38,
        24: $,
        29: O,
        30: g,
        31: 40,
        32: 41,
        39: 24,
        40: w,
        41: 27,
        42: k,
        43: A,
        44: y,
        45: I,
        46: L,
        47: v,
        48: z,
        49: f,
        50: D,
        51: l
      },
      {
        11: 45,
        15: 44,
        29: W,
        30: g,
        35: 46,
        39: 24,
        40: w,
        41: 27,
        42: k,
        43: A,
        44: y,
        45: I,
        46: L,
        47: v,
        48: z,
        49: f,
        50: D,
        51: l
      },
      {
        11: 49,
        17: 48,
        24: X,
        30: g,
        39: 24,
        40: w,
        41: 27,
        42: k,
        43: A,
        44: y,
        45: I,
        46: L,
        47: v,
        48: z,
        49: f,
        50: D,
        51: l
      },
      {
        11: 52,
        17: 51,
        24: X,
        30: g,
        39: 24,
        40: w,
        41: 27,
        42: k,
        43: A,
        44: y,
        45: I,
        46: L,
        47: v,
        48: z,
        49: f,
        50: D,
        51: l
      },
      { 20: [1, 53] },
      { 22: [1, 54] },
      t(R, [2, 18]),
      { 1: [2, 2] },
      t(R, [2, 8]),
      t(R, [2, 9]),
      t(N, [2, 39], {
        41: 55,
        42: k,
        43: A,
        44: y,
        45: I,
        46: L,
        47: v,
        48: z,
        49: f,
        50: D,
        51: l
      }),
      t(N, [2, 40]),
      t(N, [2, 41]),
      t(b, [2, 42]),
      t(b, [2, 44]),
      t(b, [2, 45]),
      t(b, [2, 46]),
      t(b, [2, 47]),
      t(b, [2, 48]),
      t(b, [2, 49]),
      t(b, [2, 50]),
      t(b, [2, 51]),
      t(b, [2, 52]),
      t(b, [2, 53]),
      t(R, [2, 10]),
      t(R, [2, 24], {
        32: 41,
        31: 56,
        24: $,
        29: O
      }),
      t(R, [2, 26]),
      t(R, [2, 27]),
      { 33: [1, 57] },
      {
        11: 59,
        30: g,
        34: 58,
        39: 24,
        40: w,
        41: 27,
        42: k,
        43: A,
        44: y,
        45: I,
        46: L,
        47: v,
        48: z,
        49: f,
        50: D,
        51: l
      },
      t(R, [2, 11]),
      t(R, [2, 32], {
        35: 60,
        29: W
      }),
      t(R, [2, 34]),
      { 33: [1, 61] },
      t(R, [2, 12]),
      {
        17: 62,
        24: X
      },
      {
        25: 63,
        27: 64,
        29: C
      },
      t(R, [2, 14]),
      {
        17: 66,
        24: X
      },
      t(R, [2, 16]),
      t(R, [2, 17]),
      t(b, [2, 43]),
      t(R, [2, 25]),
      { 29: [1, 67] },
      { 26: [1, 68] },
      {
        26: [2, 31],
        28: [1, 69]
      },
      t(R, [2, 33]),
      { 29: [1, 70] },
      t(R, [2, 13]),
      { 26: [1, 71] },
      {
        26: [2, 21],
        28: [1, 72]
      },
      t(M, [2, 23], { 30: [1, 73] }),
      t(R, [2, 15]),
      t(R, [2, 28]),
      t(R, [2, 29]),
      {
        11: 59,
        30: g,
        34: 74,
        39: 24,
        40: w,
        41: 27,
        42: k,
        43: A,
        44: y,
        45: I,
        46: L,
        47: v,
        48: z,
        49: f,
        50: D,
        51: l
      },
      t(R, [2, 35]),
      t(R, [2, 19]),
      {
        25: 75,
        27: 64,
        29: C
      },
      t(M, [2, 22]),
      { 26: [2, 30] },
      { 26: [2, 20] }
    ],
    defaultActions: {
      8: [2, 1],
      10: [2, 3],
      21: [2, 2],
      74: [2, 30],
      75: [2, 20]
    },
    parseError: /* @__PURE__ */ n(function(o, S) {
      if (S.recoverable) this.trace(o);
      else {
        var d = new Error(o);
        throw d.hash = S, d;
      }
    }, "parseError"),
    parse: /* @__PURE__ */ n(function(o) {
      var S = this, d = [0], x = [], T = [null], h = [], G = this.table, p = "", tt = 0, Mt = 0, gi = 0, ui = 2, Bt = 1, di = h.slice.call(arguments, 1), P = Object.create(this.lexer), V = { yy: {} };
      for (var ot in this.yy) Object.prototype.hasOwnProperty.call(this.yy, ot) && (V.yy[ot] = this.yy[ot]);
      P.setInput(o, V.yy), V.yy.lexer = P, V.yy.parser = this, typeof P.yylloc > "u" && (P.yylloc = {});
      var ht = P.yylloc;
      h.push(ht);
      var xi = P.options && P.options.ranges;
      typeof V.yy.parseError == "function" ? this.parseError = V.yy.parseError : this.parseError = Object.getPrototypeOf(this).parseError;
      function pi(F) {
        d.length = d.length - 2 * F, T.length = T.length - F, h.length = h.length - F;
      }
      n(pi, "popStack");
      function Ft() {
        var F = x.pop() || P.lex() || Bt;
        return typeof F != "number" && (F instanceof Array && (x = F, F = x.pop()), F = S.symbols_[F] || F), F;
      }
      n(Ft, "lex");
      for (var E, rt, U, B, lt, j = {}, it, Y, Ot, et; ; ) {
        if (U = d[d.length - 1], this.defaultActions[U] ? B = this.defaultActions[U] : ((E === null || typeof E > "u") && (E = Ft()), B = G[U] && G[U][E]), typeof B > "u" || !B.length || !B[0]) {
          var ct = "";
          et = [];
          for (it in G[U]) this.terminals_[it] && it > ui && et.push("'" + this.terminals_[it] + "'");
          P.showPosition ? ct = "Parse error on line " + (tt + 1) + `:
` + P.showPosition() + `
Expecting ` + et.join(", ") + ", got '" + (this.terminals_[E] || E) + "'" : ct = "Parse error on line " + (tt + 1) + ": Unexpected " + (E == Bt ? "end of input" : "'" + (this.terminals_[E] || E) + "'"), this.parseError(ct, {
            text: P.match,
            token: this.terminals_[E] || E,
            line: P.yylineno,
            loc: ht,
            expected: et
          });
        }
        if (B[0] instanceof Array && B.length > 1) throw new Error("Parse Error: multiple actions possible at state: " + U + ", token: " + E);
        switch (B[0]) {
          case 1:
            d.push(E), T.push(P.yytext), h.push(P.yylloc), d.push(B[1]), E = null, rt ? (E = rt, rt = null) : (Mt = P.yyleng, p = P.yytext, tt = P.yylineno, ht = P.yylloc, gi > 0);
            break;
          case 2:
            if (Y = this.productions_[B[1]][1], j.$ = T[T.length - Y], j._$ = {
              first_line: h[h.length - (Y || 1)].first_line,
              last_line: h[h.length - 1].last_line,
              first_column: h[h.length - (Y || 1)].first_column,
              last_column: h[h.length - 1].last_column
            }, xi && (j._$.range = [h[h.length - (Y || 1)].range[0], h[h.length - 1].range[1]]), lt = this.performAction.apply(j, [
              p,
              Mt,
              tt,
              V.yy,
              B[1],
              T,
              h
            ].concat(di)), typeof lt < "u") return lt;
            Y && (d = d.slice(0, -1 * Y * 2), T = T.slice(0, -1 * Y), h = h.slice(0, -1 * Y)), d.push(this.productions_[B[1]][0]), T.push(j.$), h.push(j._$), Ot = G[d[d.length - 2]][d[d.length - 1]], d.push(Ot);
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
      parseError: /* @__PURE__ */ n(function(o, S) {
        if (this.yy.parser) this.yy.parser.parseError(o, S);
        else throw new Error(o);
      }, "parseError"),
      setInput: /* @__PURE__ */ n(function(o, S) {
        return this.yy = S || this.yy || {}, this._input = o, this._more = this._backtrack = this.done = !1, this.yylineno = this.yyleng = 0, this.yytext = this.matched = this.match = "", this.conditionStack = ["INITIAL"], this.yylloc = {
          first_line: 1,
          first_column: 0,
          last_line: 1,
          last_column: 0
        }, this.options.ranges && (this.yylloc.range = [0, 0]), this.offset = 0, this;
      }, "setInput"),
      input: /* @__PURE__ */ n(function() {
        var o = this._input[0];
        return this.yytext += o, this.yyleng++, this.offset++, this.match += o, this.matched += o, o.match(/(?:\r\n?|\n).*/g) ? (this.yylineno++, this.yylloc.last_line++) : this.yylloc.last_column++, this.options.ranges && this.yylloc.range[1]++, this._input = this._input.slice(1), o;
      }, "input"),
      unput: /* @__PURE__ */ n(function(o) {
        var S = o.length, d = o.split(/(?:\r\n?|\n)/g);
        this._input = o + this._input, this.yytext = this.yytext.substr(0, this.yytext.length - S), this.offset -= S;
        var x = this.match.split(/(?:\r\n?|\n)/g);
        this.match = this.match.substr(0, this.match.length - 1), this.matched = this.matched.substr(0, this.matched.length - 1), d.length - 1 && (this.yylineno -= d.length - 1);
        var T = this.yylloc.range;
        return this.yylloc = {
          first_line: this.yylloc.first_line,
          last_line: this.yylineno + 1,
          first_column: this.yylloc.first_column,
          last_column: d ? (d.length === x.length ? this.yylloc.first_column : 0) + x[x.length - d.length].length - d[0].length : this.yylloc.first_column - S
        }, this.options.ranges && (this.yylloc.range = [T[0], T[0] + this.yyleng - S]), this.yyleng = this.yytext.length, this;
      }, "unput"),
      more: /* @__PURE__ */ n(function() {
        return this._more = !0, this;
      }, "more"),
      reject: /* @__PURE__ */ n(function() {
        if (this.options.backtrack_lexer) this._backtrack = !0;
        else return this.parseError("Lexical error on line " + (this.yylineno + 1) + `. You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).
` + this.showPosition(), {
          text: "",
          token: null,
          line: this.yylineno
        });
        return this;
      }, "reject"),
      less: /* @__PURE__ */ n(function(o) {
        this.unput(this.match.slice(o));
      }, "less"),
      pastInput: /* @__PURE__ */ n(function() {
        var o = this.matched.substr(0, this.matched.length - this.match.length);
        return (o.length > 20 ? "..." : "") + o.substr(-20).replace(/\n/g, "");
      }, "pastInput"),
      upcomingInput: /* @__PURE__ */ n(function() {
        var o = this.match;
        return o.length < 20 && (o += this._input.substr(0, 20 - o.length)), (o.substr(0, 20) + (o.length > 20 ? "..." : "")).replace(/\n/g, "");
      }, "upcomingInput"),
      showPosition: /* @__PURE__ */ n(function() {
        var o = this.pastInput(), S = new Array(o.length + 1).join("-");
        return o + this.upcomingInput() + `
` + S + "^";
      }, "showPosition"),
      test_match: /* @__PURE__ */ n(function(o, S) {
        var d, x, T;
        if (this.options.backtrack_lexer && (T = {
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
        }, this.options.ranges && (T.yylloc.range = this.yylloc.range.slice(0))), x = o[0].match(/(?:\r\n?|\n).*/g), x && (this.yylineno += x.length), this.yylloc = {
          first_line: this.yylloc.last_line,
          last_line: this.yylineno + 1,
          first_column: this.yylloc.last_column,
          last_column: x ? x[x.length - 1].length - x[x.length - 1].match(/\r?\n?/)[0].length : this.yylloc.last_column + o[0].length
        }, this.yytext += o[0], this.match += o[0], this.matches = o, this.yyleng = this.yytext.length, this.options.ranges && (this.yylloc.range = [this.offset, this.offset += this.yyleng]), this._more = !1, this._backtrack = !1, this._input = this._input.slice(o[0].length), this.matched += o[0], d = this.performAction.call(this, this.yy, this, S, this.conditionStack[this.conditionStack.length - 1]), this.done && this._input && (this.done = !1), d) return d;
        if (this._backtrack) {
          for (var h in T) this[h] = T[h];
          return !1;
        }
        return !1;
      }, "test_match"),
      next: /* @__PURE__ */ n(function() {
        if (this.done) return this.EOF;
        this._input || (this.done = !0);
        var o, S, d, x;
        this._more || (this.yytext = "", this.match = "");
        for (var T = this._currentRules(), h = 0; h < T.length; h++)
          if (d = this._input.match(this.rules[T[h]]), d && (!S || d[0].length > S[0].length)) {
            if (S = d, x = h, this.options.backtrack_lexer) {
              if (o = this.test_match(d, T[h]), o !== !1) return o;
              if (this._backtrack) {
                S = !1;
                continue;
              } else return !1;
            } else if (!this.options.flex) break;
          }
        return S ? (o = this.test_match(S, T[x]), o !== !1 ? o : !1) : this._input === "" ? this.EOF : this.parseError("Lexical error on line " + (this.yylineno + 1) + `. Unrecognized text.
` + this.showPosition(), {
          text: "",
          token: null,
          line: this.yylineno
        });
      }, "next"),
      lex: /* @__PURE__ */ n(function() {
        var o = this.next();
        return o || this.lex();
      }, "lex"),
      begin: /* @__PURE__ */ n(function(o) {
        this.conditionStack.push(o);
      }, "begin"),
      popState: /* @__PURE__ */ n(function() {
        return this.conditionStack.length - 1 > 0 ? this.conditionStack.pop() : this.conditionStack[0];
      }, "popState"),
      _currentRules: /* @__PURE__ */ n(function() {
        return this.conditionStack.length && this.conditionStack[this.conditionStack.length - 1] ? this.conditions[this.conditionStack[this.conditionStack.length - 1]].rules : this.conditions.INITIAL.rules;
      }, "_currentRules"),
      topState: /* @__PURE__ */ n(function(o) {
        return o = this.conditionStack.length - 1 - Math.abs(o || 0), o >= 0 ? this.conditionStack[o] : "INITIAL";
      }, "topState"),
      pushState: /* @__PURE__ */ n(function(o) {
        this.begin(o);
      }, "pushState"),
      stateStackSize: /* @__PURE__ */ n(function() {
        return this.conditionStack.length;
      }, "stateStackSize"),
      options: { "case-insensitive": !0 },
      performAction: /* @__PURE__ */ n(function(o, S, d, x) {
        switch (d) {
          case 0:
            break;
          case 1:
            break;
          case 2:
            return this.popState(), 36;
          case 3:
            return this.popState(), 36;
          case 4:
            return 36;
          case 5:
            break;
          case 6:
            return 10;
          case 7:
            return this.pushState("acc_title"), 19;
          case 8:
            return this.popState(), "acc_title_value";
          case 9:
            return this.pushState("acc_descr"), 21;
          case 10:
            return this.popState(), "acc_descr_value";
          case 11:
            this.pushState("acc_descr_multiline");
            break;
          case 12:
            this.popState();
            break;
          case 13:
            return "acc_descr_multiline_value";
          case 14:
            return 5;
          case 15:
            return 5;
          case 16:
            return 8;
          case 17:
            return this.pushState("axis_data"), "X_AXIS";
          case 18:
            return this.pushState("axis_data"), "Y_AXIS";
          case 19:
            return this.pushState("axis_band_data"), 24;
          case 20:
            return 33;
          case 21:
            return this.pushState("data"), 16;
          case 22:
            return this.pushState("data"), 18;
          case 23:
            return this.pushState("data_inner"), 24;
          case 24:
            return 29;
          case 25:
            return this.popState(), 26;
          case 26:
            this.popState();
            break;
          case 27:
            this.pushState("string");
            break;
          case 28:
            this.popState();
            break;
          case 29:
            return "STR";
          case 30:
            return 24;
          case 31:
            return 26;
          case 32:
            return 44;
          case 33:
            return "COLON";
          case 34:
            return 45;
          case 35:
            return 28;
          case 36:
            return 46;
          case 37:
            return 47;
          case 38:
            return 49;
          case 39:
            return 51;
          case 40:
            return 48;
          case 41:
            return 42;
          case 42:
            return 50;
          case 43:
            return 43;
          case 44:
            break;
          case 45:
            return 37;
          case 46:
            return 38;
        }
      }, "anonymous"),
      rules: [
        /^(?:%%(?!\{)[^\n]*)/i,
        /^(?:[^\}]%%[^\n]*)/i,
        /^(?:(\r?\n))/i,
        /^(?:(\r?\n))/i,
        /^(?:[\n\r]+)/i,
        /^(?:%%[^\n]*)/i,
        /^(?:title\b)/i,
        /^(?:accTitle\s*:\s*)/i,
        /^(?:(?!\n||)*[^\n]*)/i,
        /^(?:accDescr\s*:\s*)/i,
        /^(?:(?!\n||)*[^\n]*)/i,
        /^(?:accDescr\s*\{\s*)/i,
        /^(?:\})/i,
        /^(?:[^\}]*)/i,
        /^(?:xychart-beta\b)/i,
        /^(?:xychart\b)/i,
        /^(?:(?:vertical|horizontal))/i,
        /^(?:x-axis\b)/i,
        /^(?:y-axis\b)/i,
        /^(?:\[)/i,
        /^(?:-->)/i,
        /^(?:line\b)/i,
        /^(?:bar\b)/i,
        /^(?:\[)/i,
        /^(?:[+-]?(?:\d+(?:\.\d+)?|\.\d+))/i,
        /^(?:\])/i,
        /^(?:(?:`\)                                    \{ this\.pushState\(md_string\); \}\n<md_string>\(\?:\(\?!`"\)\.\)\+                  \{ return MD_STR; \}\n<md_string>\(\?:`))/i,
        /^(?:["])/i,
        /^(?:["])/i,
        /^(?:[^"]*)/i,
        /^(?:\[)/i,
        /^(?:\])/i,
        /^(?:[A-Za-z]+)/i,
        /^(?::)/i,
        /^(?:\+)/i,
        /^(?:,)/i,
        /^(?:=)/i,
        /^(?:\*)/i,
        /^(?:#)/i,
        /^(?:[\_])/i,
        /^(?:\.)/i,
        /^(?:&)/i,
        /^(?:-)/i,
        /^(?:[0-9]+)/i,
        /^(?:\s+)/i,
        /^(?:;)/i,
        /^(?:$)/i
      ],
      conditions: {
        data_inner: {
          rules: [
            0,
            1,
            4,
            5,
            6,
            7,
            9,
            11,
            14,
            15,
            16,
            17,
            18,
            21,
            22,
            24,
            25,
            26,
            27,
            30,
            31,
            32,
            33,
            34,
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
            45,
            46
          ],
          inclusive: !0
        },
        data: {
          rules: [
            0,
            1,
            3,
            4,
            5,
            6,
            7,
            9,
            11,
            14,
            15,
            16,
            17,
            18,
            21,
            22,
            23,
            26,
            27,
            30,
            31,
            32,
            33,
            34,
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
            45,
            46
          ],
          inclusive: !0
        },
        axis_band_data: {
          rules: [
            0,
            1,
            4,
            5,
            6,
            7,
            9,
            11,
            14,
            15,
            16,
            17,
            18,
            21,
            22,
            25,
            26,
            27,
            30,
            31,
            32,
            33,
            34,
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
            45,
            46
          ],
          inclusive: !0
        },
        axis_data: {
          rules: [
            0,
            1,
            2,
            4,
            5,
            6,
            7,
            9,
            11,
            14,
            15,
            16,
            17,
            18,
            19,
            20,
            21,
            22,
            24,
            26,
            27,
            30,
            31,
            32,
            33,
            34,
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
            45,
            46
          ],
          inclusive: !0
        },
        acc_descr_multiline: {
          rules: [12, 13],
          inclusive: !1
        },
        acc_descr: {
          rules: [10],
          inclusive: !1
        },
        acc_title: {
          rules: [8],
          inclusive: !1
        },
        title: {
          rules: [],
          inclusive: !1
        },
        md_string: {
          rules: [],
          inclusive: !1
        },
        string: {
          rules: [28, 29],
          inclusive: !1
        },
        INITIAL: {
          rules: [
            0,
            1,
            4,
            5,
            6,
            7,
            9,
            11,
            14,
            15,
            16,
            17,
            18,
            21,
            22,
            26,
            27,
            30,
            31,
            32,
            33,
            34,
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
            45,
            46
          ],
          inclusive: !0
        }
      }
    };
  })();
  function H() {
    this.yy = {};
  }
  return n(H, "Parser"), H.prototype = _, _.Parser = H, new H();
})();
At.parser = At;
var vi = At;
function st(t) {
  return t.type === "bar";
}
n(st, "isBarPlot");
function nt(t) {
  return t.type === "band";
}
n(nt, "isBandAxisData");
function K(t) {
  return t.type === "linear";
}
n(K, "isLinearAxisData");
var Dt = (gt = class {
  constructor(t) {
    this.parentGroup = t;
  }
  getMaxDimension(t, i) {
    if (!this.parentGroup) return {
      width: t.reduce((g, w) => Math.max(w.length, g), 0) * i,
      height: i
    };
    const s = {
      width: 0,
      height: 0
    }, e = this.parentGroup.append("g").attr("visibility", "hidden").attr("font-size", i), a = e.node()?.getScreenCTM?.(), c = /* @__PURE__ */ n((g) => g && g > 0 ? g : 1, "toScale"), r = c(a?.a), u = c(a?.d);
    for (const g of t) {
      const w = _i(e, 1, g), k = w ? w.width / r : g.length * i, A = w ? w.height / u : i;
      s.width = Math.max(s.width, k), s.height = Math.max(s.height, A);
    }
    return e.remove(), s;
  }
}, n(gt, "TextDimensionCalculatorWithFont"), gt), Yt = 0.7, Ht = 0.2, Qt = (ut = class {
  constructor(t, i, s, e) {
    this.axisConfig = t, this.title = i, this.textDimensionCalculator = s, this.axisThemeConfig = e, this.boundingRect = {
      x: 0,
      y: 0,
      width: 0,
      height: 0
    }, this.axisPosition = "left", this.showTitle = !1, this.showLabel = !1, this.showTick = !1, this.showAxisLine = !1, this.outerPadding = 0, this.titleTextHeight = 0, this.labelTextHeight = 0, this.normalizedLabelRotationInRad = 0, this.range = [0, 10], this.boundingRect = {
      x: 0,
      y: 0,
      width: 0,
      height: 0
    }, this.axisPosition = "left", this.normalizedLabelRotationInRad = this.axisConfig.labelRotation >= -90 && this.axisConfig.labelRotation <= 90 ? this.axisConfig.labelRotation * Math.PI / 180 : 0;
  }
  setRange(t) {
    this.range = t, this.axisPosition === "left" || this.axisPosition === "right" ? this.boundingRect.height = t[1] - t[0] : this.boundingRect.width = t[1] - t[0], this.recalculateScale();
  }
  getRange() {
    return [this.range[0] + this.outerPadding, this.range[1] - this.outerPadding];
  }
  setAxisPosition(t) {
    this.axisPosition = t, this.setRange(this.range);
  }
  getTickDistance() {
    const t = this.getRange();
    return Math.abs(t[0] - t[1]) / this.getTickValues().length;
  }
  getAxisOuterPadding() {
    return this.outerPadding;
  }
  getLabelDimension() {
    return this.textDimensionCalculator.getMaxDimension(this.getTickValues().map((t) => t.toString()), this.axisConfig.labelFontSize);
  }
  recalculateOuterPaddingToDrawBar() {
    Yt * this.getTickDistance() > this.outerPadding * 2 && (this.outerPadding = Math.floor(Yt * this.getTickDistance() / 2)), this.recalculateScale();
  }
  calculateSpaceIfDrawnHorizontally(t) {
    let i = t.height;
    if (this.axisConfig.showAxisLine && i > this.axisConfig.axisLineWidth && (i -= this.axisConfig.axisLineWidth, this.showAxisLine = !0), this.axisConfig.showLabel) {
      const s = this.getLabelDimension(), e = Ht * t.width;
      this.outerPadding = Math.min(s.width / 2, e);
      let a = s.height;
      this.axisPosition === "bottom" && this.normalizedLabelRotationInRad !== 0 && (a = Math.max(a, Math.abs(Math.sin(this.normalizedLabelRotationInRad) * s.width) + Math.abs(Math.cos(this.normalizedLabelRotationInRad) * s.height))), a += this.axisConfig.labelPadding * 2, this.labelTextHeight = s.height, a <= i && (i -= a, this.showLabel = !0);
    }
    if (this.axisConfig.showTick && i >= this.axisConfig.tickLength && (this.showTick = !0, i -= this.axisConfig.tickLength), this.axisConfig.showTitle && this.title) {
      const s = this.textDimensionCalculator.getMaxDimension([this.title], this.axisConfig.titleFontSize), e = s.height + this.axisConfig.titlePadding * 2;
      this.titleTextHeight = s.height, e <= i && (i -= e, this.showTitle = !0);
    }
    this.boundingRect.width = t.width, this.boundingRect.height = t.height - i;
  }
  calculateSpaceIfDrawnVertical(t) {
    let i = t.width;
    if (this.axisConfig.showAxisLine && i > this.axisConfig.axisLineWidth && (i -= this.axisConfig.axisLineWidth, this.showAxisLine = !0), this.axisConfig.showLabel) {
      const s = this.getLabelDimension(), e = Ht * t.height;
      this.outerPadding = Math.min(s.height / 2, e);
      const a = s.width + this.axisConfig.labelPadding * 2;
      a <= i && (i -= a, this.showLabel = !0);
    }
    if (this.axisConfig.showTick && i >= this.axisConfig.tickLength && (this.showTick = !0, i -= this.axisConfig.tickLength), this.axisConfig.showTitle && this.title) {
      const s = this.textDimensionCalculator.getMaxDimension([this.title], this.axisConfig.titleFontSize), e = s.height + this.axisConfig.titlePadding * 2;
      this.titleTextHeight = s.height, e <= i && (i -= e, this.showTitle = !0);
    }
    this.boundingRect.width = t.width - i, this.boundingRect.height = t.height;
  }
  calculateSpace(t) {
    return this.axisPosition === "left" || this.axisPosition === "right" ? this.calculateSpaceIfDrawnVertical(t) : this.calculateSpaceIfDrawnHorizontally(t), this.recalculateScale(), {
      width: this.boundingRect.width,
      height: this.boundingRect.height
    };
  }
  setBoundingBoxXY(t) {
    this.boundingRect.x = t.x, this.boundingRect.y = t.y;
  }
  calculateOffsetByRotation(t) {
    const i = this.normalizedLabelRotationInRad;
    return i === 0 ? 0 : Math.sin(i) * this.getLabelDimension()[t] / 2;
  }
  getDrawableElementsForLeftAxis() {
    const t = [];
    if (this.showAxisLine) {
      const i = this.boundingRect.x + this.boundingRect.width - this.axisConfig.axisLineWidth / 2;
      t.push({
        type: "path",
        groupTexts: ["left-axis", "axisl-line"],
        data: [{
          path: `M ${i},${this.boundingRect.y} L ${i},${this.boundingRect.y + this.boundingRect.height} `,
          strokeFill: this.axisThemeConfig.axisLineColor,
          strokeWidth: this.axisConfig.axisLineWidth
        }]
      });
    }
    if (this.showLabel && t.push({
      type: "text",
      groupTexts: ["left-axis", "label"],
      data: this.getTickValues().map((i) => ({
        text: i.toString(),
        x: this.boundingRect.x + this.boundingRect.width - (this.showLabel ? this.axisConfig.labelPadding : 0) - (this.showTick ? this.axisConfig.tickLength : 0) - (this.showAxisLine ? this.axisConfig.axisLineWidth : 0),
        y: this.getScaleValue(i),
        fill: this.axisThemeConfig.labelColor,
        fontSize: this.axisConfig.labelFontSize,
        rotation: 0,
        verticalPos: "middle",
        horizontalPos: "right"
      }))
    }), this.showTick) {
      const i = this.boundingRect.x + this.boundingRect.width - (this.showAxisLine ? this.axisConfig.axisLineWidth : 0);
      t.push({
        type: "path",
        groupTexts: ["left-axis", "ticks"],
        data: this.getTickValues().map((s) => ({
          path: `M ${i},${this.getScaleValue(s)} L ${i - this.axisConfig.tickLength},${this.getScaleValue(s)}`,
          strokeFill: this.axisThemeConfig.tickColor,
          strokeWidth: this.axisConfig.tickWidth
        }))
      });
    }
    return this.showTitle && t.push({
      type: "text",
      groupTexts: ["left-axis", "title"],
      data: [{
        text: this.title,
        x: this.boundingRect.x + this.axisConfig.titlePadding,
        y: this.boundingRect.y + this.boundingRect.height / 2,
        fill: this.axisThemeConfig.titleColor,
        fontSize: this.axisConfig.titleFontSize,
        rotation: 270,
        verticalPos: "top",
        horizontalPos: "center"
      }]
    }), t;
  }
  getDrawableElementsForBottomAxis() {
    const t = [];
    if (this.showAxisLine) {
      const i = this.boundingRect.y + this.axisConfig.axisLineWidth / 2;
      t.push({
        type: "path",
        groupTexts: ["bottom-axis", "axis-line"],
        data: [{
          path: `M ${this.boundingRect.x},${i} L ${this.boundingRect.x + this.boundingRect.width},${i}`,
          strokeFill: this.axisThemeConfig.axisLineColor,
          strokeWidth: this.axisConfig.axisLineWidth
        }]
      });
    }
    if (this.showLabel && t.push({
      type: "text",
      groupTexts: ["bottom-axis", "label"],
      data: this.getTickValues().map((i) => ({
        text: i.toString(),
        x: this.getScaleValue(i) + this.calculateOffsetByRotation("height"),
        y: this.boundingRect.y + this.axisConfig.labelPadding + (this.showTick ? this.axisConfig.tickLength : 0) + (this.showAxisLine ? this.axisConfig.axisLineWidth : 0) + Math.abs(this.calculateOffsetByRotation("width")),
        fill: this.axisThemeConfig.labelColor,
        fontSize: this.axisConfig.labelFontSize,
        rotation: this.normalizedLabelRotationInRad * 180 / Math.PI,
        verticalPos: "top",
        horizontalPos: "center"
      }))
    }), this.showTick) {
      const i = this.boundingRect.y + (this.showAxisLine ? this.axisConfig.axisLineWidth : 0);
      t.push({
        type: "path",
        groupTexts: ["bottom-axis", "ticks"],
        data: this.getTickValues().map((s) => ({
          path: `M ${this.getScaleValue(s)},${i} L ${this.getScaleValue(s)},${i + this.axisConfig.tickLength}`,
          strokeFill: this.axisThemeConfig.tickColor,
          strokeWidth: this.axisConfig.tickWidth
        }))
      });
    }
    return this.showTitle && t.push({
      type: "text",
      groupTexts: ["bottom-axis", "title"],
      data: [{
        text: this.title,
        x: this.range[0] + (this.range[1] - this.range[0]) / 2,
        y: this.boundingRect.y + this.boundingRect.height - this.axisConfig.titlePadding - this.titleTextHeight,
        fill: this.axisThemeConfig.titleColor,
        fontSize: this.axisConfig.titleFontSize,
        rotation: 0,
        verticalPos: "top",
        horizontalPos: "center"
      }]
    }), t;
  }
  getDrawableElementsForTopAxis() {
    const t = [];
    if (this.showAxisLine) {
      const i = this.boundingRect.y + this.boundingRect.height - this.axisConfig.axisLineWidth / 2;
      t.push({
        type: "path",
        groupTexts: ["top-axis", "axis-line"],
        data: [{
          path: `M ${this.boundingRect.x},${i} L ${this.boundingRect.x + this.boundingRect.width},${i}`,
          strokeFill: this.axisThemeConfig.axisLineColor,
          strokeWidth: this.axisConfig.axisLineWidth
        }]
      });
    }
    if (this.showLabel && t.push({
      type: "text",
      groupTexts: ["top-axis", "label"],
      data: this.getTickValues().map((i) => ({
        text: i.toString(),
        x: this.getScaleValue(i),
        y: this.boundingRect.y + (this.showTitle ? this.titleTextHeight + this.axisConfig.titlePadding * 2 : 0) + this.axisConfig.labelPadding,
        fill: this.axisThemeConfig.labelColor,
        fontSize: this.axisConfig.labelFontSize,
        rotation: 0,
        verticalPos: "top",
        horizontalPos: "center"
      }))
    }), this.showTick) {
      const i = this.boundingRect.y;
      t.push({
        type: "path",
        groupTexts: ["top-axis", "ticks"],
        data: this.getTickValues().map((s) => ({
          path: `M ${this.getScaleValue(s)},${i + this.boundingRect.height - (this.showAxisLine ? this.axisConfig.axisLineWidth : 0)} L ${this.getScaleValue(s)},${i + this.boundingRect.height - this.axisConfig.tickLength - (this.showAxisLine ? this.axisConfig.axisLineWidth : 0)}`,
          strokeFill: this.axisThemeConfig.tickColor,
          strokeWidth: this.axisConfig.tickWidth
        }))
      });
    }
    return this.showTitle && t.push({
      type: "text",
      groupTexts: ["top-axis", "title"],
      data: [{
        text: this.title,
        x: this.boundingRect.x + this.boundingRect.width / 2,
        y: this.boundingRect.y + this.axisConfig.titlePadding,
        fill: this.axisThemeConfig.titleColor,
        fontSize: this.axisConfig.titleFontSize,
        rotation: 0,
        verticalPos: "top",
        horizontalPos: "center"
      }]
    }), t;
  }
  getDrawableElements() {
    if (this.axisPosition === "left") return this.getDrawableElementsForLeftAxis();
    if (this.axisPosition === "right") throw Error("Drawing of right axis is not implemented");
    return this.axisPosition === "bottom" ? this.getDrawableElementsForBottomAxis() : this.axisPosition === "top" ? this.getDrawableElementsForTopAxis() : [];
  }
}, n(ut, "BaseAxis"), ut), Ei = (dt = class extends Qt {
  constructor(t, i, s, e, a) {
    super(t, e, a, i), this.categories = s, this.scale = Ct().domain(this.categories).range(this.getRange());
  }
  setRange(t) {
    super.setRange(t);
  }
  recalculateScale() {
    this.scale = Ct().domain(this.categories).range(this.getRange()).paddingInner(1).paddingOuter(0).align(0.5), Vt.trace("BandAxis axis final categories, range: ", this.categories, this.getRange());
  }
  getTickValues() {
    return this.categories;
  }
  getScaleValue(t) {
    return this.scale(t) ?? this.getRange()[0];
  }
}, n(dt, "BandAxis"), dt), Ii = (xt = class extends Qt {
  constructor(t, i, s, e, a) {
    super(t, e, a, i), this.domain = s, this.scale = Xt().domain(this.domain).range(this.getRange());
  }
  getTickValues() {
    return this.scale.ticks();
  }
  recalculateScale() {
    const t = [...this.domain];
    this.axisPosition === "left" && t.reverse(), this.scale = Xt().domain(t).range(this.getRange());
  }
  getScaleValue(t) {
    return this.scale(t);
  }
}, n(xt, "LinearAxis"), xt);
function kt(t, i, s, e) {
  const a = new Dt(e);
  return nt(t) ? new Ei(i, s, t.categories, t.title, a) : new Ii(i, s, [t.min, t.max], t.title, a);
}
n(kt, "getAxis");
var zi = (pt = class {
  constructor(t, i, s, e) {
    this.textDimensionCalculator = t, this.chartConfig = i, this.chartData = s, this.chartThemeConfig = e, this.titleWidth = 0, this.boundingRect = {
      x: 0,
      y: 0,
      width: 0,
      height: 0
    }, this.showChartTitle = !1;
  }
  setBoundingBoxXY(t) {
    this.boundingRect.x = t.x, this.boundingRect.y = t.y;
  }
  calculateSpace(t) {
    const i = this.textDimensionCalculator.getMaxDimension([this.chartData.title], this.chartConfig.titleFontSize), s = Math.max(i.width, t.width), e = i.height + 2 * this.chartConfig.titlePadding;
    return e <= t.height && this.chartConfig.showTitle && this.chartData.title && (this.boundingRect.width = s, this.boundingRect.height = e, this.titleWidth = i.width, this.showChartTitle = !0), {
      width: this.boundingRect.width,
      height: this.boundingRect.height
    };
  }
  alignTo(t, i) {
    const s = Math.min(this.titleWidth, this.chartConfig.width) / 2, e = Math.min(Math.max((t + i) / 2, s), this.chartConfig.width - s);
    this.boundingRect.x = e - s, this.boundingRect.width = s * 2;
  }
  getDrawableElements() {
    const t = [];
    return this.showChartTitle && t.push({
      groupTexts: ["chart-title"],
      type: "text",
      data: [{
        fontSize: this.chartConfig.titleFontSize,
        text: this.chartData.title,
        verticalPos: "middle",
        horizontalPos: "center",
        x: this.boundingRect.x + this.boundingRect.width / 2,
        y: this.boundingRect.y + this.boundingRect.height / 2,
        fill: this.chartThemeConfig.titleColor,
        rotation: 0
      }]
    }), t;
  }
}, n(pt, "ChartTitle"), pt);
function jt(t, i, s, e) {
  return new zi(new Dt(e), t, i, s);
}
n(jt, "getChartTitleComponent");
var $i = 0.75, Mi = 0.5, Bi = 0.35;
function Rt(t) {
  return {
    fontSize: t,
    markerSize: t * $i,
    markerSpacing: t * Bi,
    itemSpacing: t * Mi
  };
}
n(Rt, "getLegendLayout");
var Fi = (ft = class {
  constructor(t, i, s, e) {
    this.textDimensionCalculator = t, this.chartConfig = i, this.chartData = s, this.chartThemeConfig = e, this.boundingRect = {
      x: 0,
      y: 0,
      width: 0,
      height: 0
    }, this.visiblePlots = [];
  }
  setBoundingBoxXY(t) {
    this.boundingRect.x = t.x, this.boundingRect.y = t.y;
  }
  calculateSpace(t) {
    if (this.visiblePlots = this.chartConfig.showLegend ? this.chartData.plots.filter((g) => g.title) : [], this.visiblePlots.length === 0)
      return this.boundingRect.width = 0, this.boundingRect.height = 0, {
        width: 0,
        height: 0
      };
    const { fontSize: i, markerSize: s, markerSpacing: e, itemSpacing: a } = Rt(this.chartConfig.legendFontSize), c = this.textDimensionCalculator.getMaxDimension(this.visiblePlots.map((g) => g.title), i), r = this.chartConfig.legendPadding * 2 + s + e + c.width, u = this.chartConfig.legendPadding * 2 + this.visiblePlots.length * i + (this.visiblePlots.length - 1) * a;
    return r <= t.width && u <= t.height ? (this.boundingRect.width = r, this.boundingRect.height = u) : (this.visiblePlots = [], this.boundingRect.width = 0, this.boundingRect.height = 0), {
      width: this.boundingRect.width,
      height: this.boundingRect.height
    };
  }
  getDrawableElements() {
    if (this.visiblePlots.length === 0) return [];
    const { fontSize: t, markerSize: i, markerSpacing: s, itemSpacing: e } = Rt(this.chartConfig.legendFontSize), a = t + e, c = this.boundingRect.x + this.chartConfig.legendPadding, r = this.boundingRect.y + this.chartConfig.legendPadding, u = [], g = [];
    for (const [w, k] of this.visiblePlots.entries()) if (st(k)) u.push({
      x: c,
      y: r + w * a,
      width: i,
      height: i,
      fill: k.fill,
      strokeFill: k.fill,
      strokeWidth: 0
    });
    else {
      const A = r + w * a + i / 2;
      g.push({
        path: `M ${c},${A} L ${c + i},${A}`,
        strokeFill: k.strokeFill,
        strokeWidth: k.strokeWidth
      });
    }
    return [
      {
        groupTexts: ["legend", "markers"],
        type: "rect",
        data: u
      },
      {
        groupTexts: ["legend", "markers"],
        type: "path",
        data: g
      },
      {
        groupTexts: ["legend", "label"],
        type: "text",
        data: this.visiblePlots.map((w, k) => ({
          text: w.title,
          x: c + i + s,
          y: r + k * a + i / 2,
          fill: this.chartThemeConfig.legendTextColor,
          fontSize: t,
          rotation: 0,
          verticalPos: "middle",
          horizontalPos: "left"
        }))
      }
    ];
  }
}, n(ft, "ChartLegend"), ft);
function Kt(t, i, s, e) {
  return new Fi(new Dt(e), t, i, s);
}
n(Kt, "getChartLegendComponent");
var Oi = (mt = class {
  constructor(t, i, s, e, a) {
    this.plotData = t, this.xAxis = i, this.yAxis = s, this.orientation = e, this.plotIndex = a;
  }
  getDrawableElement() {
    const t = this.plotData.data.map((e) => [this.xAxis.getScaleValue(e[0]), this.yAxis.getScaleValue(e[1])]);
    let i;
    if (this.orientation === "horizontal" ? i = Wt().y((e) => e[0]).x((e) => e[1])(t) : i = Wt().x((e) => e[0]).y((e) => e[1])(t), !i) return [];
    const s = [{
      groupTexts: ["plot", `line-plot-${this.plotIndex}`],
      type: "path",
      data: [{
        path: i,
        strokeFill: this.plotData.strokeFill,
        strokeWidth: this.plotData.strokeWidth
      }]
    }];
    if (this.plotData.pointLabels && this.plotData.pointLabels.length > 0) {
      const e = [];
      for (const [a, [c, r]] of t.entries()) {
        const u = this.plotData.pointLabels[a];
        u && (this.orientation === "horizontal" ? e.push({
          x: r + 10,
          y: c,
          text: u,
          fill: this.plotData.strokeFill,
          verticalPos: "middle",
          horizontalPos: "left",
          fontSize: 12,
          rotation: 0
        }) : e.push({
          x: c,
          y: r - 10,
          text: u,
          fill: this.plotData.strokeFill,
          verticalPos: "middle",
          horizontalPos: "center",
          fontSize: 12,
          rotation: 0
        }));
      }
      e.length > 0 && s.push({
        groupTexts: [
          "plot",
          `line-plot-${this.plotIndex}`,
          "labels"
        ],
        type: "text",
        data: e
      });
    }
    return s;
  }
}, n(mt, "LinePlot"), mt), Wi = (yt = class {
  constructor(t, i, s, e, a, c) {
    this.barData = t, this.boundingRect = i, this.xAxis = s, this.yAxis = e, this.orientation = a, this.plotIndex = c;
  }
  getDrawableElement() {
    const t = this.barData.data.map((e) => [this.xAxis.getScaleValue(e[0]), this.yAxis.getScaleValue(e[1])]), i = Math.min(this.xAxis.getAxisOuterPadding() * 2, this.xAxis.getTickDistance()) * 0.95, s = i / 2;
    return this.orientation === "horizontal" ? [{
      groupTexts: ["plot", `bar-plot-${this.plotIndex}`],
      type: "rect",
      data: t.map((e) => ({
        x: this.boundingRect.x,
        y: e[0] - s,
        height: i,
        width: e[1] - this.boundingRect.x,
        fill: this.barData.fill,
        strokeWidth: 0,
        strokeFill: this.barData.fill
      }))
    }] : [{
      groupTexts: ["plot", `bar-plot-${this.plotIndex}`],
      type: "rect",
      data: t.map((e) => ({
        x: e[0] - s,
        y: e[1],
        width: i,
        height: this.boundingRect.y + this.boundingRect.height - e[1],
        fill: this.barData.fill,
        strokeWidth: 0,
        strokeFill: this.barData.fill
      }))
    }];
  }
}, n(yt, "BarPlot"), yt), Xi = (bt = class {
  constructor(t, i, s) {
    this.chartConfig = t, this.chartData = i, this.chartThemeConfig = s, this.boundingRect = {
      x: 0,
      y: 0,
      width: 0,
      height: 0
    };
  }
  setAxes(t, i) {
    this.xAxis = t, this.yAxis = i;
  }
  setBoundingBoxXY(t) {
    this.boundingRect.x = t.x, this.boundingRect.y = t.y;
  }
  calculateSpace(t) {
    return this.boundingRect.width = t.width, this.boundingRect.height = t.height, {
      width: this.boundingRect.width,
      height: this.boundingRect.height
    };
  }
  getDrawableElements() {
    if (!(this.xAxis && this.yAxis)) throw Error("Axes must be passed to render Plots");
    const t = [];
    for (const [i, s] of this.chartData.plots.entries()) switch (s.type) {
      case "line":
        {
          const e = new Oi(s, this.xAxis, this.yAxis, this.chartConfig.chartOrientation, i);
          t.push(...e.getDrawableElement());
        }
        break;
      case "bar": {
        const e = new Wi(s, this.boundingRect, this.xAxis, this.yAxis, this.chartConfig.chartOrientation, i);
        t.push(...e.getDrawableElement());
      }
    }
    return t;
  }
}, n(bt, "BasePlot"), bt);
function Gt(t, i, s) {
  return new Xi(t, i, s);
}
n(Gt, "getPlotComponent");
var Yi = (St = class {
  constructor(t, i, s, e) {
    this.chartConfig = t, this.chartData = i, this.componentStore = {
      title: jt(t, i, s, e),
      plot: Gt(t, i, s),
      legend: Kt(t, i, s, e),
      xAxis: kt(i.xAxis, t.xAxis, {
        titleColor: s.xAxisTitleColor,
        labelColor: s.xAxisLabelColor,
        tickColor: s.xAxisTickColor,
        axisLineColor: s.xAxisLineColor
      }, e),
      yAxis: kt(i.yAxis, t.yAxis, {
        titleColor: s.yAxisTitleColor,
        labelColor: s.yAxisLabelColor,
        tickColor: s.yAxisTickColor,
        axisLineColor: s.yAxisLineColor
      }, e)
    };
  }
  calculateVerticalSpace() {
    let t = this.chartConfig.width, i = this.chartConfig.height, s = 0, e = 0, a = {
      width: 0,
      height: 0
    }, c = Math.floor(t * this.chartConfig.plotReservedSpacePercent / 100), r = Math.floor(i * this.chartConfig.plotReservedSpacePercent / 100), u = this.componentStore.plot.calculateSpace({
      width: c,
      height: r
    });
    t -= u.width, i -= u.height, u = this.componentStore.title.calculateSpace({
      width: this.chartConfig.width,
      height: i
    }), e = u.height, i -= u.height, this.componentStore.xAxis.setAxisPosition("bottom"), u = this.componentStore.xAxis.calculateSpace({
      width: t,
      height: i
    }), i -= u.height, this.componentStore.yAxis.setAxisPosition("left"), u = this.componentStore.yAxis.calculateSpace({
      width: t,
      height: i
    }), s = u.width, t -= u.width, a = this.componentStore.legend.calculateSpace({
      width: t,
      height: r
    }), t -= a.width, t > 0 && (c += t, t = 0), i > 0 && (r += i, i = 0), this.componentStore.plot.calculateSpace({
      width: c,
      height: r
    }), this.componentStore.plot.setBoundingBoxXY({
      x: s,
      y: e
    }), this.componentStore.title.alignTo(s, s + c), this.componentStore.legend.setBoundingBoxXY({
      x: s + c,
      y: e + Math.max((r - a.height) / 2, 0)
    }), this.componentStore.xAxis.setRange([s, s + c]), this.componentStore.xAxis.setBoundingBoxXY({
      x: s,
      y: e + r
    }), this.componentStore.yAxis.setRange([e, e + r]), this.componentStore.yAxis.setBoundingBoxXY({
      x: 0,
      y: e
    }), this.chartData.plots.some((g) => st(g)) && this.componentStore.xAxis.recalculateOuterPaddingToDrawBar();
  }
  calculateHorizontalSpace() {
    let t = this.chartConfig.width, i = this.chartConfig.height, s = 0, e = 0, a = 0, c = {
      width: 0,
      height: 0
    }, r = Math.floor(t * this.chartConfig.plotReservedSpacePercent / 100), u = Math.floor(i * this.chartConfig.plotReservedSpacePercent / 100), g = this.componentStore.plot.calculateSpace({
      width: r,
      height: u
    });
    t -= g.width, i -= g.height, g = this.componentStore.title.calculateSpace({
      width: this.chartConfig.width,
      height: i
    }), s = g.height, i -= g.height, this.componentStore.xAxis.setAxisPosition("left"), g = this.componentStore.xAxis.calculateSpace({
      width: t,
      height: i
    }), t -= g.width, e = g.width, this.componentStore.yAxis.setAxisPosition("top"), g = this.componentStore.yAxis.calculateSpace({
      width: t,
      height: i
    }), i -= g.height, a = s + g.height, c = this.componentStore.legend.calculateSpace({
      width: t,
      height: u
    }), t -= c.width, t > 0 && (r += t, t = 0), i > 0 && (u += i, i = 0), this.componentStore.plot.calculateSpace({
      width: r,
      height: u
    }), this.componentStore.plot.setBoundingBoxXY({
      x: e,
      y: a
    }), this.componentStore.title.alignTo(e, e + r), this.componentStore.legend.setBoundingBoxXY({
      x: e + r,
      y: a + Math.max((u - c.height) / 2, 0)
    }), this.componentStore.yAxis.setRange([e, e + r]), this.componentStore.yAxis.setBoundingBoxXY({
      x: e,
      y: s
    }), this.componentStore.xAxis.setRange([a, a + u]), this.componentStore.xAxis.setBoundingBoxXY({
      x: 0,
      y: a
    }), this.chartData.plots.some((w) => st(w)) && this.componentStore.xAxis.recalculateOuterPaddingToDrawBar();
  }
  calculateSpace() {
    this.chartConfig.chartOrientation === "horizontal" ? this.calculateHorizontalSpace() : this.calculateVerticalSpace();
  }
  getDrawableElement() {
    this.calculateSpace();
    const t = [];
    this.componentStore.plot.setAxes(this.componentStore.xAxis, this.componentStore.yAxis);
    for (const i of Object.values(this.componentStore)) t.push(...i.getDrawableElements());
    return t;
  }
}, n(St, "Orchestrator"), St), Hi = (wt = class {
  static build(t, i, s, e) {
    return new Yi(t, i, s, e).getDrawableElement();
  }
}, n(wt, "XYChartBuilder"), wt), J = 0, Jt, Z = vt(), q = Lt(), m = Et(), Tt = q.plotColorPalette.split(",").map((t) => t.trim()), at = !1, Pt = !1;
function Lt() {
  const t = Ri(), i = _t();
  return Ut(t.xyChart, i.themeVariables.xyChart);
}
n(Lt, "getChartDefaultThemeConfig");
function vt() {
  const t = _t();
  return Ut(ki.xyChart, t.xyChart);
}
n(vt, "getChartDefaultConfig");
function Et() {
  return {
    yAxis: {
      type: "linear",
      title: "",
      min: 1 / 0,
      max: -1 / 0
    },
    xAxis: {
      type: "band",
      title: "",
      categories: []
    },
    title: "",
    plots: []
  };
}
n(Et, "getChartDefaultData");
function Q(t) {
  const i = _t();
  return Ti(t.trim(), i);
}
n(Q, "textSanitizer");
function Zt(t) {
  Jt = t;
}
n(Zt, "setTmpSVGG");
function qt(t) {
  t === "horizontal" ? Z.chartOrientation = "horizontal" : Z.chartOrientation = "vertical";
}
n(qt, "setOrientation");
function ti(t) {
  m.xAxis.title = Q(t.text);
}
n(ti, "setXAxisTitle");
function It(t, i) {
  m.xAxis = {
    type: "linear",
    title: m.xAxis.title,
    min: t,
    max: i
  }, at = !0;
}
n(It, "setXAxisRangeData");
function ii(t) {
  m.xAxis = {
    type: "band",
    title: m.xAxis.title,
    categories: t.map((i) => Q(i.text))
  }, at = !0;
}
n(ii, "setXAxisBand");
function ei(t) {
  m.yAxis.title = Q(t.text);
}
n(ei, "setYAxisTitle");
function si(t, i) {
  m.yAxis = {
    type: "linear",
    title: m.yAxis.title,
    min: t,
    max: i
  }, Pt = !0;
}
n(si, "setYAxisRangeData");
function ni(t) {
  const i = Math.min(...t), s = Math.max(...t), e = K(m.yAxis) ? m.yAxis.min : 1 / 0, a = K(m.yAxis) ? m.yAxis.max : -1 / 0;
  m.yAxis = {
    type: "linear",
    title: m.yAxis.title,
    min: Math.min(e, i),
    max: Math.max(a, s)
  };
}
n(ni, "setYAxisRangeFromPlotData");
function zt(t) {
  let i = [];
  if (t.length === 0) return i;
  if (!at) {
    const s = K(m.xAxis) ? m.xAxis.min : 1 / 0, e = K(m.xAxis) ? m.xAxis.max : -1 / 0;
    It(Math.min(s, 1), Math.max(e, t.length));
  }
  if (nt(m.xAxis) && t.length > m.xAxis.categories.length && (t = t.slice(0, m.xAxis.categories.length)), Pt || ni(t), nt(m.xAxis) && (i = m.xAxis.categories.map((s, e) => [s, t[e]])), K(m.xAxis)) {
    const s = m.xAxis.min, e = m.xAxis.max;
    if (t.length === 1) i = [[`${s}`, t[0]]];
    else {
      const a = (e - s) / (t.length - 1);
      i = t.map((c, r) => [`${s + r * a}`, c]);
    }
  }
  return i;
}
n(zt, "transformDataWithoutCategory");
function $t(t) {
  return Tt[t === 0 ? 0 : t % Tt.length];
}
n($t, "getPlotColorFromPalette");
function ai(t, i) {
  const s = i.map((r) => r.value), e = i.map((r) => r.label ? Q(r.label) : ""), a = zt(s), c = e.some((r) => r !== "");
  m.plots.push({
    type: "line",
    title: Q(t.text),
    strokeFill: $t(J),
    strokeWidth: 2,
    data: a,
    ...c ? { pointLabels: e } : {}
  }), J++;
}
n(ai, "setLineData");
function oi(t, i) {
  const s = zt(i.map((e) => e.value));
  m.plots.push({
    type: "bar",
    title: Q(t.text),
    fill: $t(J),
    data: s
  }), J++;
}
n(oi, "setBarData");
function hi() {
  if (m.plots.length === 0) throw Error("No Plot to render, please provide a plot with some data");
  return m.title = Nt(), Hi.build(Z, m, q, Jt);
}
n(hi, "getDrawableElem");
function ri() {
  return q;
}
n(ri, "getChartThemeConfig");
function li() {
  return Z;
}
n(li, "getChartConfig");
function ci() {
  return m;
}
n(ci, "getXYChartData");
var ji = {
  parser: vi,
  db: {
    getDrawableElem: hi,
    clear: /* @__PURE__ */ n(function() {
      Ai(), J = 0, Z = vt(), m = Et(), q = Lt(), Tt = q.plotColorPalette.split(",").map((t) => t.trim()), at = !1, Pt = !1;
    }, "clear"),
    setAccTitle: Si,
    getAccTitle: bi,
    setDiagramTitle: yi,
    getDiagramTitle: Nt,
    getAccDescription: mi,
    setAccDescription: fi,
    setOrientation: qt,
    setXAxisTitle: ti,
    setXAxisRangeData: It,
    setXAxisBand: ii,
    setYAxisTitle: ei,
    setYAxisRangeData: si,
    setLineData: ai,
    setBarData: oi,
    setTmpSVGG: Zt,
    getChartThemeConfig: ri,
    getChartConfig: li,
    getXYChartData: ci
  },
  renderer: { draw: /* @__PURE__ */ n((t, i, s, e) => {
    const a = e.db, c = a.getChartThemeConfig(), r = a.getChartConfig(), u = a.getXYChartData().plots[0].data.map((f) => f[1]);
    function g(f) {
      return f === "top" ? "text-before-edge" : "middle";
    }
    n(g, "getDominantBaseLine");
    function w(f) {
      return f === "left" ? "start" : f === "right" ? "end" : "middle";
    }
    n(w, "getTextAnchor");
    function k(f) {
      return `translate(${f.x}, ${f.y}) rotate(${f.rotation || 0})`;
    }
    n(k, "getTextTransformation"), Vt.debug(`Rendering xychart chart
` + t);
    const A = wi(i), y = A.append("g").attr("class", "main"), I = y.append("rect").attr("width", r.width).attr("height", r.height).attr("class", "background");
    Ci(A, r.height, r.width, !0), A.attr("viewBox", `0 0 ${r.width} ${r.height}`), I.attr("fill", c.backgroundColor), a.setTmpSVGG(A.append("g").attr("class", "mermaid-tmp-group"));
    const L = a.getDrawableElem(), v = {};
    function z(f) {
      let D = y, l = "";
      for (const [$] of f.entries()) {
        let O = y;
        $ > 0 && v[l] && (O = v[l]), l += f[$], D = v[l], D || (D = v[l] = O.append("g").attr("class", f[$]));
      }
      return D;
    }
    n(z, "getGroup");
    for (const f of L) {
      if (f.data.length === 0) continue;
      const D = z(f.groupTexts);
      switch (f.type) {
        case "rect":
          if (D.selectAll("rect").data(f.data).enter().append("rect").attr("x", (l) => l.x).attr("y", (l) => l.y).attr("width", (l) => l.width).attr("height", (l) => l.height).attr("fill", (l) => l.fill).attr("stroke", (l) => l.strokeFill).attr("stroke-width", (l) => l.strokeWidth), r.showDataLabel) {
            const l = r.showDataLabelOutsideBar;
            if (r.chartOrientation === "horizontal") {
              let $ = function(C, M) {
                const { data: _, label: H } = C;
                return M * H.length * O <= _.width - W;
              };
              n($, "fitsHorizontally");
              const O = 0.7, W = 10, X = f.data.map((C, M) => ({
                data: C,
                label: u[M].toString()
              })).filter((C) => C.data.width > 0 && C.data.height > 0), R = X.map((C) => {
                const { data: M } = C;
                let _ = M.height * 0.7;
                for (; !$(C, _) && _ > 0; ) _ -= 1;
                return _;
              }), N = Math.floor(Math.min(...R)), b = /* @__PURE__ */ n((C) => l ? C.data.x + C.data.width + W : C.data.x + C.data.width - W, "determineLabelXPosition");
              D.selectAll("text").data(X).enter().append("text").attr("x", b).attr("y", (C) => C.data.y + C.data.height / 2).attr("text-anchor", l ? "start" : "end").attr("dominant-baseline", "middle").attr("fill", c.dataLabelColor).attr("font-size", `${N}px`).text((C) => C.label);
            } else {
              let $ = function(b, C, M) {
                const { data: _, label: H } = b, o = C * H.length * 0.7, S = _.x + _.width / 2, d = S - o / 2, x = S + o / 2, T = d >= _.x && x <= _.x + _.width, h = _.y + M + C <= _.y + _.height;
                return T && h;
              };
              n($, "fitsInBar");
              const O = 10, W = f.data.map((b, C) => ({
                data: b,
                label: u[C].toString()
              })).filter((b) => b.data.width > 0 && b.data.height > 0), X = W.map((b) => {
                const { data: C, label: M } = b;
                let _ = C.width / (M.length * 0.7);
                for (; !$(b, _, O) && _ > 0; ) _ -= 1;
                return _;
              }), R = Math.floor(Math.min(...X)), N = /* @__PURE__ */ n((b) => l ? b.data.y - O : b.data.y + O, "determineLabelYPosition");
              D.selectAll("text").data(W).enter().append("text").attr("x", (b) => b.data.x + b.data.width / 2).attr("y", N).attr("text-anchor", "middle").attr("dominant-baseline", l ? "auto" : "hanging").attr("fill", c.dataLabelColor).attr("font-size", `${R}px`).text((b) => b.label);
            }
          }
          break;
        case "text":
          D.selectAll("text").data(f.data).enter().append("text").attr("x", 0).attr("y", 0).attr("fill", (l) => l.fill).attr("font-size", (l) => l.fontSize).attr("dominant-baseline", (l) => g(l.verticalPos)).attr("text-anchor", (l) => w(l.horizontalPos)).attr("transform", (l) => k(l)).text((l) => l.text);
          break;
        case "path":
          D.selectAll("path").data(f.data).enter().append("path").attr("d", (l) => l.path).attr("fill", (l) => l.fill ? l.fill : "none").attr("stroke", (l) => l.strokeFill).attr("stroke-width", (l) => l.strokeWidth);
      }
    }
  }, "draw") }
};
export {
  ji as diagram
};
