import { s as ae } from "./chunk-XXDRQBXY-_Ed8-pl1-rW8HmjJD.js";
import { l as ce } from "./chunk-CNRTWJTD-q1yVEUJc-DKM2rqC-.js";
import { n as c, R as T, x as le, U as he, E as de, J as U, ay as ge, az as ue, aA as pe, u as w, H as M, aD as ye } from "./engine-Cqwba5Lg.js";
var z, J = (function() {
  var e = /* @__PURE__ */ c(function(t, l, r, o) {
    for (r = r || {}, o = t.length; o--; r[t[o]] = l) ;
    return r;
  }, "o"), s = [1, 4], d = [1, 13], a = [1, 12], n = [1, 15], h = [1, 16], u = [1, 20], y = [1, 19], N = [
    6,
    7,
    8
  ], O = [1, 26], I = [1, 24], m = [1, 25], _ = [
    6,
    7,
    11
  ], Y = [
    1,
    6,
    13,
    15,
    16,
    19,
    22
  ], q = [1, 33], K = [1, 34], C = [
    1,
    6,
    7,
    11,
    13,
    15,
    16,
    19,
    22
  ], F = {
    trace: /* @__PURE__ */ c(function() {
    }, "trace"),
    yy: {},
    symbols_: {
      error: 2,
      start: 3,
      mindMap: 4,
      spaceLines: 5,
      SPACELINE: 6,
      NL: 7,
      MINDMAP: 8,
      document: 9,
      stop: 10,
      EOF: 11,
      statement: 12,
      SPACELIST: 13,
      node: 14,
      ICON: 15,
      CLASS: 16,
      nodeWithId: 17,
      nodeWithoutId: 18,
      NODE_DSTART: 19,
      NODE_DESCR: 20,
      NODE_DEND: 21,
      NODE_ID: 22,
      $accept: 0,
      $end: 1
    },
    terminals_: {
      2: "error",
      6: "SPACELINE",
      7: "NL",
      8: "MINDMAP",
      11: "EOF",
      13: "SPACELIST",
      15: "ICON",
      16: "CLASS",
      19: "NODE_DSTART",
      20: "NODE_DESCR",
      21: "NODE_DEND",
      22: "NODE_ID"
    },
    productions_: [
      0,
      [3, 1],
      [3, 2],
      [5, 1],
      [5, 2],
      [5, 2],
      [4, 2],
      [4, 3],
      [10, 1],
      [10, 1],
      [10, 1],
      [10, 2],
      [10, 2],
      [9, 3],
      [9, 2],
      [12, 2],
      [12, 2],
      [12, 2],
      [12, 1],
      [12, 1],
      [12, 1],
      [12, 1],
      [12, 1],
      [14, 1],
      [14, 1],
      [18, 3],
      [17, 1],
      [17, 4]
    ],
    performAction: /* @__PURE__ */ c(function(t, l, r, o, p, i, v) {
      var g = i.length - 1;
      switch (p) {
        case 6:
        case 7:
          return o;
        case 8:
          o.getLogger().trace("Stop NL ");
          break;
        case 9:
          o.getLogger().trace("Stop EOF ");
          break;
        case 11:
          o.getLogger().trace("Stop NL2 ");
          break;
        case 12:
          o.getLogger().trace("Stop EOF2 ");
          break;
        case 15:
          o.getLogger().info("Node: ", i[g].id), o.addNode(i[g - 1].length, i[g].id, i[g].descr, i[g].type);
          break;
        case 16:
          o.getLogger().trace("Icon: ", i[g]), o.decorateNode({ icon: i[g] });
          break;
        case 17:
        case 21:
          o.decorateNode({ class: i[g] });
          break;
        case 18:
          o.getLogger().trace("SPACELIST");
          break;
        case 19:
          o.getLogger().trace("Node: ", i[g].id), o.addNode(0, i[g].id, i[g].descr, i[g].type);
          break;
        case 20:
          o.decorateNode({ icon: i[g] });
          break;
        case 25:
          o.getLogger().trace("node found ..", i[g - 2]), this.$ = {
            id: i[g - 1],
            descr: i[g - 1],
            type: o.getType(i[g - 2], i[g])
          };
          break;
        case 26:
          this.$ = {
            id: i[g],
            descr: i[g],
            type: o.nodeType.DEFAULT
          };
          break;
        case 27:
          o.getLogger().trace("node found ..", i[g - 3]), this.$ = {
            id: i[g - 3],
            descr: i[g - 1],
            type: o.getType(i[g - 2], i[g])
          };
      }
    }, "anonymous"),
    table: [
      {
        3: 1,
        4: 2,
        5: 3,
        6: [1, 5],
        8: s
      },
      { 1: [3] },
      { 1: [2, 1] },
      {
        4: 6,
        6: [1, 7],
        7: [1, 8],
        8: s
      },
      {
        6: d,
        7: [1, 10],
        9: 9,
        12: 11,
        13: a,
        14: 14,
        15: n,
        16: h,
        17: 17,
        18: 18,
        19: u,
        22: y
      },
      e(N, [2, 3]),
      { 1: [2, 2] },
      e(N, [2, 4]),
      e(N, [2, 5]),
      {
        1: [2, 6],
        6: d,
        12: 21,
        13: a,
        14: 14,
        15: n,
        16: h,
        17: 17,
        18: 18,
        19: u,
        22: y
      },
      {
        6: d,
        9: 22,
        12: 11,
        13: a,
        14: 14,
        15: n,
        16: h,
        17: 17,
        18: 18,
        19: u,
        22: y
      },
      {
        6: O,
        7: I,
        10: 23,
        11: m
      },
      e(_, [2, 22], {
        17: 17,
        18: 18,
        14: 27,
        15: [1, 28],
        16: [1, 29],
        19: u,
        22: y
      }),
      e(_, [2, 18]),
      e(_, [2, 19]),
      e(_, [2, 20]),
      e(_, [2, 21]),
      e(_, [2, 23]),
      e(_, [2, 24]),
      e(_, [2, 26], { 19: [1, 30] }),
      { 20: [1, 31] },
      {
        6: O,
        7: I,
        10: 32,
        11: m
      },
      {
        1: [2, 7],
        6: d,
        12: 21,
        13: a,
        14: 14,
        15: n,
        16: h,
        17: 17,
        18: 18,
        19: u,
        22: y
      },
      e(Y, [2, 14], {
        7: q,
        11: K
      }),
      e(C, [2, 8]),
      e(C, [2, 9]),
      e(C, [2, 10]),
      e(_, [2, 15]),
      e(_, [2, 16]),
      e(_, [2, 17]),
      { 20: [1, 35] },
      { 21: [1, 36] },
      e(Y, [2, 13], {
        7: q,
        11: K
      }),
      e(C, [2, 11]),
      e(C, [2, 12]),
      { 21: [1, 37] },
      e(_, [2, 25]),
      e(_, [2, 27])
    ],
    defaultActions: {
      2: [2, 1],
      6: [2, 2]
    },
    parseError: /* @__PURE__ */ c(function(t, l) {
      if (l.recoverable) this.trace(t);
      else {
        var r = new Error(t);
        throw r.hash = l, r;
      }
    }, "parseError"),
    parse: /* @__PURE__ */ c(function(t) {
      var l = this, r = [0], o = [], p = [null], i = [], v = this.table, g = "", A = 0, Q = 0, ne = 0, ie = 2, V = 1, se = i.slice.call(arguments, 1), f = Object.create(this.lexer), D = { yy: {} };
      for (var j in this.yy) Object.prototype.hasOwnProperty.call(this.yy, j) && (D.yy[j] = this.yy[j]);
      f.setInput(t, D.yy), D.yy.lexer = f, D.yy.parser = this, typeof f.yylloc > "u" && (f.yylloc = {});
      var G = f.yylloc;
      i.push(G);
      var oe = f.options && f.options.ranges;
      typeof D.yy.parseError == "function" ? this.parseError = D.yy.parseError : this.parseError = Object.getPrototypeOf(this).parseError;
      function re(b) {
        r.length = r.length - 2 * b, p.length = p.length - b, i.length = i.length - b;
      }
      c(re, "popStack");
      function Z() {
        var b = o.pop() || f.lex() || V;
        return typeof b != "number" && (b instanceof Array && (o = b, b = o.pop()), b = l.symbols_[b] || b), b;
      }
      c(Z, "lex");
      for (var k, H, x, E, X, $ = {}, B, L, ee, P; ; ) {
        if (x = r[r.length - 1], this.defaultActions[x] ? E = this.defaultActions[x] : ((k === null || typeof k > "u") && (k = Z()), E = v[x] && v[x][k]), typeof E > "u" || !E.length || !E[0]) {
          var W = "";
          P = [];
          for (B in v[x]) this.terminals_[B] && B > ie && P.push("'" + this.terminals_[B] + "'");
          f.showPosition ? W = "Parse error on line " + (A + 1) + `:
` + f.showPosition() + `
Expecting ` + P.join(", ") + ", got '" + (this.terminals_[k] || k) + "'" : W = "Parse error on line " + (A + 1) + ": Unexpected " + (k == V ? "end of input" : "'" + (this.terminals_[k] || k) + "'"), this.parseError(W, {
            text: f.match,
            token: this.terminals_[k] || k,
            line: f.yylineno,
            loc: G,
            expected: P
          });
        }
        if (E[0] instanceof Array && E.length > 1) throw new Error("Parse Error: multiple actions possible at state: " + x + ", token: " + k);
        switch (E[0]) {
          case 1:
            r.push(k), p.push(f.yytext), i.push(f.yylloc), r.push(E[1]), k = null, H ? (k = H, H = null) : (Q = f.yyleng, g = f.yytext, A = f.yylineno, G = f.yylloc, ne > 0);
            break;
          case 2:
            if (L = this.productions_[E[1]][1], $.$ = p[p.length - L], $._$ = {
              first_line: i[i.length - (L || 1)].first_line,
              last_line: i[i.length - 1].last_line,
              first_column: i[i.length - (L || 1)].first_column,
              last_column: i[i.length - 1].last_column
            }, oe && ($._$.range = [i[i.length - (L || 1)].range[0], i[i.length - 1].range[1]]), X = this.performAction.apply($, [
              g,
              Q,
              A,
              D.yy,
              E[1],
              p,
              i
            ].concat(se)), typeof X < "u") return X;
            L && (r = r.slice(0, -1 * L * 2), p = p.slice(0, -1 * L), i = i.slice(0, -1 * L)), r.push(this.productions_[E[1]][0]), p.push($.$), i.push($._$), ee = v[r[r.length - 2]][r[r.length - 1]], r.push(ee);
            break;
          case 3:
            return !0;
        }
      }
      return !0;
    }, "parse")
  };
  F.lexer = /* @__PURE__ */ (function() {
    return {
      EOF: 1,
      parseError: /* @__PURE__ */ c(function(t, l) {
        if (this.yy.parser) this.yy.parser.parseError(t, l);
        else throw new Error(t);
      }, "parseError"),
      setInput: /* @__PURE__ */ c(function(t, l) {
        return this.yy = l || this.yy || {}, this._input = t, this._more = this._backtrack = this.done = !1, this.yylineno = this.yyleng = 0, this.yytext = this.matched = this.match = "", this.conditionStack = ["INITIAL"], this.yylloc = {
          first_line: 1,
          first_column: 0,
          last_line: 1,
          last_column: 0
        }, this.options.ranges && (this.yylloc.range = [0, 0]), this.offset = 0, this;
      }, "setInput"),
      input: /* @__PURE__ */ c(function() {
        var t = this._input[0];
        return this.yytext += t, this.yyleng++, this.offset++, this.match += t, this.matched += t, t.match(/(?:\r\n?|\n).*/g) ? (this.yylineno++, this.yylloc.last_line++) : this.yylloc.last_column++, this.options.ranges && this.yylloc.range[1]++, this._input = this._input.slice(1), t;
      }, "input"),
      unput: /* @__PURE__ */ c(function(t) {
        var l = t.length, r = t.split(/(?:\r\n?|\n)/g);
        this._input = t + this._input, this.yytext = this.yytext.substr(0, this.yytext.length - l), this.offset -= l;
        var o = this.match.split(/(?:\r\n?|\n)/g);
        this.match = this.match.substr(0, this.match.length - 1), this.matched = this.matched.substr(0, this.matched.length - 1), r.length - 1 && (this.yylineno -= r.length - 1);
        var p = this.yylloc.range;
        return this.yylloc = {
          first_line: this.yylloc.first_line,
          last_line: this.yylineno + 1,
          first_column: this.yylloc.first_column,
          last_column: r ? (r.length === o.length ? this.yylloc.first_column : 0) + o[o.length - r.length].length - r[0].length : this.yylloc.first_column - l
        }, this.options.ranges && (this.yylloc.range = [p[0], p[0] + this.yyleng - l]), this.yyleng = this.yytext.length, this;
      }, "unput"),
      more: /* @__PURE__ */ c(function() {
        return this._more = !0, this;
      }, "more"),
      reject: /* @__PURE__ */ c(function() {
        if (this.options.backtrack_lexer) this._backtrack = !0;
        else return this.parseError("Lexical error on line " + (this.yylineno + 1) + `. You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).
` + this.showPosition(), {
          text: "",
          token: null,
          line: this.yylineno
        });
        return this;
      }, "reject"),
      less: /* @__PURE__ */ c(function(t) {
        this.unput(this.match.slice(t));
      }, "less"),
      pastInput: /* @__PURE__ */ c(function() {
        var t = this.matched.substr(0, this.matched.length - this.match.length);
        return (t.length > 20 ? "..." : "") + t.substr(-20).replace(/\n/g, "");
      }, "pastInput"),
      upcomingInput: /* @__PURE__ */ c(function() {
        var t = this.match;
        return t.length < 20 && (t += this._input.substr(0, 20 - t.length)), (t.substr(0, 20) + (t.length > 20 ? "..." : "")).replace(/\n/g, "");
      }, "upcomingInput"),
      showPosition: /* @__PURE__ */ c(function() {
        var t = this.pastInput(), l = new Array(t.length + 1).join("-");
        return t + this.upcomingInput() + `
` + l + "^";
      }, "showPosition"),
      test_match: /* @__PURE__ */ c(function(t, l) {
        var r, o, p;
        if (this.options.backtrack_lexer && (p = {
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
        }, this.options.ranges && (p.yylloc.range = this.yylloc.range.slice(0))), o = t[0].match(/(?:\r\n?|\n).*/g), o && (this.yylineno += o.length), this.yylloc = {
          first_line: this.yylloc.last_line,
          last_line: this.yylineno + 1,
          first_column: this.yylloc.last_column,
          last_column: o ? o[o.length - 1].length - o[o.length - 1].match(/\r?\n?/)[0].length : this.yylloc.last_column + t[0].length
        }, this.yytext += t[0], this.match += t[0], this.matches = t, this.yyleng = this.yytext.length, this.options.ranges && (this.yylloc.range = [this.offset, this.offset += this.yyleng]), this._more = !1, this._backtrack = !1, this._input = this._input.slice(t[0].length), this.matched += t[0], r = this.performAction.call(this, this.yy, this, l, this.conditionStack[this.conditionStack.length - 1]), this.done && this._input && (this.done = !1), r) return r;
        if (this._backtrack) {
          for (var i in p) this[i] = p[i];
          return !1;
        }
        return !1;
      }, "test_match"),
      next: /* @__PURE__ */ c(function() {
        if (this.done) return this.EOF;
        this._input || (this.done = !0);
        var t, l, r, o;
        this._more || (this.yytext = "", this.match = "");
        for (var p = this._currentRules(), i = 0; i < p.length; i++)
          if (r = this._input.match(this.rules[p[i]]), r && (!l || r[0].length > l[0].length)) {
            if (l = r, o = i, this.options.backtrack_lexer) {
              if (t = this.test_match(r, p[i]), t !== !1) return t;
              if (this._backtrack) {
                l = !1;
                continue;
              } else return !1;
            } else if (!this.options.flex) break;
          }
        return l ? (t = this.test_match(l, p[o]), t !== !1 ? t : !1) : this._input === "" ? this.EOF : this.parseError("Lexical error on line " + (this.yylineno + 1) + `. Unrecognized text.
` + this.showPosition(), {
          text: "",
          token: null,
          line: this.yylineno
        });
      }, "next"),
      lex: /* @__PURE__ */ c(function() {
        var t = this.next();
        return t || this.lex();
      }, "lex"),
      begin: /* @__PURE__ */ c(function(t) {
        this.conditionStack.push(t);
      }, "begin"),
      popState: /* @__PURE__ */ c(function() {
        return this.conditionStack.length - 1 > 0 ? this.conditionStack.pop() : this.conditionStack[0];
      }, "popState"),
      _currentRules: /* @__PURE__ */ c(function() {
        return this.conditionStack.length && this.conditionStack[this.conditionStack.length - 1] ? this.conditions[this.conditionStack[this.conditionStack.length - 1]].rules : this.conditions.INITIAL.rules;
      }, "_currentRules"),
      topState: /* @__PURE__ */ c(function(t) {
        return t = this.conditionStack.length - 1 - Math.abs(t || 0), t >= 0 ? this.conditionStack[t] : "INITIAL";
      }, "topState"),
      pushState: /* @__PURE__ */ c(function(t) {
        this.begin(t);
      }, "pushState"),
      stateStackSize: /* @__PURE__ */ c(function() {
        return this.conditionStack.length;
      }, "stateStackSize"),
      options: { "case-insensitive": !0 },
      performAction: /* @__PURE__ */ c(function(t, l, r, o) {
        switch (r) {
          case 0:
            return t.getLogger().trace("Found comment", l.yytext), 6;
          case 1:
            return 8;
          case 2:
            this.begin("CLASS");
            break;
          case 3:
            return this.popState(), 16;
          case 4:
            this.popState();
            break;
          case 5:
            t.getLogger().trace("Begin icon"), this.begin("ICON");
            break;
          case 6:
            return t.getLogger().trace("SPACELINE"), 6;
          case 7:
            return 7;
          case 8:
            return 15;
          case 9:
            t.getLogger().trace("end icon"), this.popState();
            break;
          case 10:
            return t.getLogger().trace("Exploding node"), this.begin("NODE"), 19;
          case 11:
            return t.getLogger().trace("Cloud"), this.begin("NODE"), 19;
          case 12:
            return t.getLogger().trace("Explosion Bang"), this.begin("NODE"), 19;
          case 13:
            return t.getLogger().trace("Cloud Bang"), this.begin("NODE"), 19;
          case 14:
            return this.begin("NODE"), 19;
          case 15:
            return this.begin("NODE"), 19;
          case 16:
            return this.begin("NODE"), 19;
          case 17:
            return this.begin("NODE"), 19;
          case 18:
            return 13;
          case 19:
            return 22;
          case 20:
            return 11;
          case 21:
            this.begin("NSTR2");
            break;
          case 22:
            return "NODE_DESCR";
          case 23:
            this.popState();
            break;
          case 24:
            t.getLogger().trace("Starting NSTR"), this.begin("NSTR");
            break;
          case 25:
            return t.getLogger().trace("description:", l.yytext), "NODE_DESCR";
          case 26:
            this.popState();
            break;
          case 27:
            return this.popState(), t.getLogger().trace("node end ))"), "NODE_DEND";
          case 28:
            return this.popState(), t.getLogger().trace("node end )"), "NODE_DEND";
          case 29:
            return this.popState(), t.getLogger().trace("node end ...", l.yytext), "NODE_DEND";
          case 30:
            return this.popState(), t.getLogger().trace("node end (("), "NODE_DEND";
          case 31:
            return this.popState(), t.getLogger().trace("node end (-"), "NODE_DEND";
          case 32:
            return this.popState(), t.getLogger().trace("node end (-"), "NODE_DEND";
          case 33:
            return this.popState(), t.getLogger().trace("node end (("), "NODE_DEND";
          case 34:
            return this.popState(), t.getLogger().trace("node end (("), "NODE_DEND";
          case 35:
            return t.getLogger().trace("Long description:", l.yytext), 20;
          case 36:
            return t.getLogger().trace("Long description:", l.yytext), 20;
        }
      }, "anonymous"),
      rules: [
        /^(?:\s*%%.*)/i,
        /^(?:mindmap\b)/i,
        /^(?::::)/i,
        /^(?:.+)/i,
        /^(?:\n)/i,
        /^(?:::icon\()/i,
        /^(?:[\s]+[\n])/i,
        /^(?:[\n]+)/i,
        /^(?:[^\)]+)/i,
        /^(?:\))/i,
        /^(?:-\))/i,
        /^(?:\(-)/i,
        /^(?:\)\))/i,
        /^(?:\))/i,
        /^(?:\(\()/i,
        /^(?:\{\{)/i,
        /^(?:\()/i,
        /^(?:\[)/i,
        /^(?:[\s]+)/i,
        /^(?:[^\(\[\n\)\{\}]+)/i,
        /^(?:$)/i,
        /^(?:["][`])/i,
        /^(?:[^`"]+)/i,
        /^(?:[`]["])/i,
        /^(?:["])/i,
        /^(?:[^"]+)/i,
        /^(?:["])/i,
        /^(?:[\)]\))/i,
        /^(?:[\)])/i,
        /^(?:[\]])/i,
        /^(?:\}\})/i,
        /^(?:\(-)/i,
        /^(?:-\))/i,
        /^(?:\(\()/i,
        /^(?:\()/i,
        /^(?:[^\)\]\(\}]+)/i,
        /^(?:.+(?!\(\())/i
      ],
      conditions: {
        CLASS: {
          rules: [3, 4],
          inclusive: !1
        },
        ICON: {
          rules: [8, 9],
          inclusive: !1
        },
        NSTR2: {
          rules: [22, 23],
          inclusive: !1
        },
        NSTR: {
          rules: [25, 26],
          inclusive: !1
        },
        NODE: {
          rules: [
            21,
            24,
            27,
            28,
            29,
            30,
            31,
            32,
            33,
            34,
            35,
            36
          ],
          inclusive: !1
        },
        INITIAL: {
          rules: [
            0,
            1,
            2,
            5,
            6,
            7,
            10,
            11,
            12,
            13,
            14,
            15,
            16,
            17,
            18,
            19,
            20
          ],
          inclusive: !0
        }
      }
    };
  })();
  function R() {
    this.yy = {};
  }
  return c(R, "Parser"), R.prototype = F, F.Parser = R, new R();
})();
J.parser = J;
var me = J, te = 12, S = {
  DEFAULT: 0,
  NO_BORDER: 0,
  ROUNDED_RECT: 1,
  RECT: 2,
  CIRCLE: 3,
  CLOUD: 4,
  BANG: 5,
  HEXAGON: 6
}, fe = (z = class {
  constructor() {
    this.nodes = [], this.count = 0, this.elements = {}, this.getLogger = this.getLogger.bind(this), this.nodeType = S, this.clear(), this.getType = this.getType.bind(this), this.getElementById = this.getElementById.bind(this), this.getParent = this.getParent.bind(this), this.getMindmap = this.getMindmap.bind(this), this.addNode = this.addNode.bind(this), this.decorateNode = this.decorateNode.bind(this);
  }
  clear() {
    this.nodes = [], this.count = 0, this.elements = {}, this.baseLevel = void 0;
  }
  getParent(e) {
    for (let s = this.nodes.length - 1; s >= 0; s--) if (this.nodes[s].level < e) return this.nodes[s];
    return null;
  }
  getMindmap() {
    return this.nodes.length > 0 ? this.nodes[0] : null;
  }
  addNode(e, s, d, a) {
    T.info("addNode", e, s, d, a);
    let n = !1;
    this.nodes.length === 0 ? (this.baseLevel = e, e = 0, n = !0) : this.baseLevel !== void 0 && (e = e - this.baseLevel, n = !1);
    const h = w();
    let u = h.mindmap?.padding ?? U.mindmap.padding;
    switch (a) {
      case this.nodeType.ROUNDED_RECT:
      case this.nodeType.RECT:
      case this.nodeType.HEXAGON:
        u *= 2;
    }
    const y = {
      id: this.count++,
      nodeId: M(s, h),
      level: e,
      descr: M(d, h),
      type: a,
      children: [],
      width: h.mindmap?.maxNodeWidth ?? U.mindmap.maxNodeWidth,
      padding: u,
      isRoot: n
    }, N = this.getParent(e);
    if (N)
      N.children.push(y), this.nodes.push(y);
    else if (n) this.nodes.push(y);
    else throw new Error(`There can be only one root. No parent could be found for ("${y.descr}")`);
  }
  getType(e, s) {
    switch (T.debug("In get type", e, s), e) {
      case "[":
        return this.nodeType.RECT;
      case "(":
        return s === ")" ? this.nodeType.ROUNDED_RECT : this.nodeType.CLOUD;
      case "((":
        return this.nodeType.CIRCLE;
      case ")":
        return this.nodeType.CLOUD;
      case "))":
        return this.nodeType.BANG;
      case "{{":
        return this.nodeType.HEXAGON;
      default:
        return this.nodeType.DEFAULT;
    }
  }
  setElementForId(e, s) {
    this.elements[e] = s;
  }
  getElementById(e) {
    return this.elements[e];
  }
  decorateNode(e) {
    if (!e) return;
    const s = w(), d = this.nodes[this.nodes.length - 1];
    e.icon && (d.icon = M(e.icon, s)), e.class && (d.class = M(e.class, s));
  }
  type2Str(e) {
    switch (e) {
      case this.nodeType.DEFAULT:
        return "no-border";
      case this.nodeType.RECT:
        return "rect";
      case this.nodeType.ROUNDED_RECT:
        return "rounded-rect";
      case this.nodeType.CIRCLE:
        return "circle";
      case this.nodeType.CLOUD:
        return "cloud";
      case this.nodeType.BANG:
        return "bang";
      case this.nodeType.HEXAGON:
        return "hexgon";
      default:
        return "no-border";
    }
  }
  assignSections(e, s, d = 0, a = !1) {
    if (e.level === 0 ? e.section = void 0 : e.section = a ? (d - 1) % (te - 1) : s, e.children) for (const [n, h] of e.children.entries()) {
      const u = e.level === 0 ? n % (te - 1) : s;
      this.assignSections(h, u, d + 1, a);
    }
  }
  flattenNodes(e, s) {
    const d = w(), a = ["mindmap-node"];
    e.isRoot === !0 ? a.push("section-root", "section--1") : e.section !== void 0 && a.push(`section-${e.section}`), e.class && a.push(e.class);
    const n = a.join(" "), h = /* @__PURE__ */ c((y) => {
      const N = (d.theme?.toLowerCase() ?? "").includes("redux");
      switch (y) {
        case S.CIRCLE:
          return "mindmapCircle";
        case S.RECT:
          return "rect";
        case S.ROUNDED_RECT:
          return "rounded";
        case S.CLOUD:
          return "cloud";
        case S.BANG:
          return "bang";
        case S.HEXAGON:
          return "hexagon";
        case S.DEFAULT:
          return N ? "rounded" : "defaultMindmapNode";
        case S.NO_BORDER:
        default:
          return "rect";
      }
    }, "getShapeFromType"), u = {
      id: e.id.toString(),
      placementId: e.nodeId,
      domId: "node_" + e.id.toString(),
      label: e.descr,
      labelType: "markdown",
      isGroup: !1,
      shape: h(e.type),
      width: e.width,
      height: e.height ?? 0,
      padding: e.padding,
      cssClasses: n,
      cssStyles: [],
      centerLabel: !0,
      look: d.look,
      icon: e.icon,
      x: e.x,
      y: e.y,
      level: e.level,
      nodeId: e.nodeId,
      type: e.type,
      section: e.section
    };
    if (s.push(u), e.children) for (const y of e.children) this.flattenNodes(y, s);
  }
  generateEdges(e, s) {
    if (!e.children) return;
    const d = w();
    for (const a of e.children) {
      let n = "edge";
      a.section !== void 0 && (n += ` section-edge-${a.section}`);
      const h = e.level + 1;
      n += ` edge-depth-${h}`;
      const u = {
        id: `edge_${e.id}_${a.id}`,
        start: e.id.toString(),
        end: a.id.toString(),
        type: "normal",
        curve: "basis",
        thickness: "normal",
        look: d.look,
        classes: n,
        depth: e.level,
        section: a.section
      };
      s.push(u), this.generateEdges(a, s);
    }
  }
  getData() {
    const e = this.getMindmap(), s = w(), d = ye().layout !== void 0, a = s;
    if (d || (a.layout = "cose-bilkent"), !e) return {
      nodes: [],
      edges: [],
      config: a
    };
    T.debug("getData: mindmapRoot", e, s), this.assignSections(e, void 0, 0, s.mindmap?.colorBy === "depth");
    const n = [], h = [];
    this.flattenNodes(e, n), this.generateEdges(e, h), T.debug(`getData: processed ${n.length} nodes and ${h.length} edges`);
    const u = /* @__PURE__ */ new Map();
    for (const y of n) u.set(y.id, {
      shape: y.shape,
      width: y.width,
      height: y.height,
      padding: y.padding
    });
    return {
      nodes: n,
      edges: h,
      config: a,
      rootNode: e,
      markers: ["point"],
      direction: "TB",
      nodeSpacing: 50,
      rankSpacing: 50,
      shapes: Object.fromEntries(u),
      type: "mindmap"
    };
  }
  getLogger() {
    return T;
  }
}, c(z, "MindmapDB"), z), _e = { draw: /* @__PURE__ */ c(async (e, s, d, a) => {
  T.debug(`Rendering mindmap diagram
` + e);
  const n = a.db, h = n.getData(), u = ae(s, h.config.securityLevel);
  if (h.type = a.type, h.layoutAlgorithm = le(h.config.layout, { fallback: "cose-bilkent" }), h.diagramId = s, !n.getMindmap()) return;
  h.nodes.forEach((m) => {
    m.shape === "rounded" ? (m.radius = 15, m.taper = 15, m.stroke = "none", m.width = 0, m.padding = 15) : m.shape === "circle" ? m.padding = 10 : m.shape === "rect" ? (m.width = 0, m.padding = 10) : m.shape === "hexagon" && (m.width = 0, m.height = 0);
  }), await he(h, u);
  const { themeVariables: y } = de(), { useGradient: N, gradientStart: O, gradientStop: I } = y;
  if (N && O && I) {
    const m = u.attr("id"), _ = u.append("defs").append("linearGradient").attr("id", `${m}-gradient`).attr("gradientUnits", "objectBoundingBox").attr("x1", "0%").attr("y1", "0%").attr("x2", "100%").attr("y2", "0%");
    _.append("stop").attr("offset", "0%").attr("stop-color", O).attr("stop-opacity", 1), _.append("stop").attr("offset", "100%").attr("stop-color", I).attr("stop-opacity", 1);
  }
  ce(u, h.config.mindmap?.padding ?? U.mindmap.padding, "mindmapDiagram", h.config.mindmap?.useMaxWidth ?? U.mindmap.useMaxWidth);
}, "draw") }, ke = /* @__PURE__ */ c((e) => {
  const { theme: s, look: d } = e;
  let a = "";
  for (let n = 0; n < e.THEME_COLOR_LIMIT; n++)
    e["lineColor" + n] = e["lineColor" + n] || e["cScaleInv" + n], ge(e["lineColor" + n]) ? e["lineColor" + n] = ue(e["lineColor" + n], 20) : e["lineColor" + n] = pe(e["lineColor" + n], 20);
  for (let n = 0; n < e.THEME_COLOR_LIMIT; n++) {
    const h = "" + (d === "neo" ? Math.max(10 - (n - 1) * 2, 2) : 17 - 3 * n), u = s === "redux" || s === "redux-dark" ? e.nodeBorder : e["cScaleLabel" + (s === "neutral" ? 1 : n)];
    a += `
    .section-${n - 1} rect, .section-${n - 1} path, .section-${n - 1} circle, .section-${n - 1} polygon, .section-${n - 1} path  {
      fill: ${e["cScale" + n]};
    }
    .section-${n - 1} text {
     fill: ${e["cScaleLabel" + n]};
    }
     .section-${n - 1} span {
     color: ${e["cScaleLabel" + n]};
    }
    .node-icon-${n - 1} {
      font-size: 40px;
      color: ${e["cScaleLabel" + n]};
    }
    .section-edge-${n - 1}{
      stroke: ${e["cScale" + n]};
    }
    .edge-depth-${n - 1}{
      stroke-width: ${h};
    }
    .section-${n - 1} line {
      stroke: ${e["cScaleInv" + n]} ;
      stroke-width: 3;
    }

    .disabled, .disabled circle, .disabled text {
      fill: lightgray;
    }
    .disabled text {
      fill: #efefef;
    }
    [data-look="neo"].mindmap-node.section-${n - 1} rect, [data-look="neo"].mindmap-node.section-${n - 1} path, [data-look="neo"].mindmap-node.section-${n - 1} circle, [data-look="neo"].mindmap-node.section-${n - 1} polygon {
      fill: ${s === "redux" || s === "redux-dark" || s === "neutral" ? e.mainBkg : e["cScale" + n]};
      stroke: ${s === "redux" || s === "redux-dark" ? e.nodeBorder : e["cScale" + n]};
      stroke-width: ${e.strokeWidth ?? 2}px;
    }
    [data-look="neo"].section-edge-${n - 1}{
      stroke: ${s?.includes("redux") || s === "neo-dark" ? e.nodeBorder : e["cScale" + n]};
    }
    [data-look="neo"].mindmap-node.section-${n - 1} text, [data-look="neo"].mindmap-node.section-${n - 1} span {
     fill: ${u};
     color: ${u};
    }
    `;
  }
  return a;
}, "genSections"), Ee = /* @__PURE__ */ c((e, s, d) => {
  let a = "";
  for (let n = 0; n < e; n++) a += `
    [data-look="neo"].mindmap-node.section-${n - 1} rect, [data-look="neo"].mindmap-node.section-${n - 1} path, [data-look="neo"].mindmap-node.section-${n - 1} circle, [data-look="neo"].mindmap-node.section-${n - 1} polygon {
      stroke: url(${s}-gradient);
      fill: ${d};
    }
    .section-${n - 1} line {
      stroke-width: 0;
    }`;
  return a;
}, "genGradient"), Se = {
  get db() {
    return new fe();
  },
  renderer: _e,
  parser: me,
  styles: /* @__PURE__ */ c((e) => {
    const { theme: s } = e, d = e.svgId, a = s?.includes("redux") ? e.nodeBorder : e["cScaleLabel" + (s === "neutral" ? 1 : 0)], n = e.dropShadow ? e.dropShadow.replace("url(#drop-shadow)", `url(${d}-drop-shadow)`) : "none";
    return `
  .edge {
    stroke-width: 3;
  }
  ${ke(e)}
  .section-root rect, .section-root path, .section-root circle, .section-root polygon  {
    fill: ${e.git0};
  }
  .section-root text {
    fill: ${e.gitBranchLabel0};
  }
  .section-root span {
    color: ${s?.includes("redux") ? e.nodeBorder : e.gitBranchLabel0};
  }
  .icon-container {
    height:100%;
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .edge {
    fill: none;
  }
  .mindmap-node-label {
    dy: 1em;
    alignment-baseline: middle;
    text-anchor: middle;
    dominant-baseline: middle;
    text-align: center;
  }
  [data-look="neo"].mindmap-node  {
    filter: ${n};
  }
  [data-look="neo"].mindmap-node.section-root rect, [data-look="neo"].mindmap-node.section-root path, [data-look="neo"].mindmap-node.section-root circle, [data-look="neo"].mindmap-node.section-root polygon  {
    fill: ${s?.includes("redux") ? e.mainBkg : e.git0};
  }
  [data-look="neo"].mindmap-node.section-root .text-inner-tspan, [data-look="neo"].mindmap-node.section-root span {
    fill: ${a};
    color: ${a};
  }
  ${e.useGradient && d && e.mainBkg ? Ee(e.THEME_COLOR_LIMIT, d, e.mainBkg) : ""}
`;
  }, "getStyles")
};
export {
  Se as diagram
};
