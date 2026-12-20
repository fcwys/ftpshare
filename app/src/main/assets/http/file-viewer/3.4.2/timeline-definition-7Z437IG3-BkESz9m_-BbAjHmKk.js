import { n as o, E as gt, i as et, O as Bt, ay as Ot, az as Nt, aA as Rt, u as ft, R as w, a8 as Pt, a9 as Wt, aB as yt, g as G, D as Ft, aC as Vt, v as jt } from "./engine-Cqwba5Lg.js";
import { v as ct } from "./arc-Cwuk88LN-DZXRiAdK.js";
var Z = (function() {
  var e = /* @__PURE__ */ o(function(a, p, l, u) {
    for (l = l || {}, u = a.length; u--; l[a[u]] = p) ;
    return l;
  }, "o"), t = [
    6,
    11,
    13,
    14,
    15,
    17,
    19,
    20,
    23,
    24
  ], i = [1, 12], r = [1, 13], n = [1, 14], h = [1, 15], s = [1, 16], c = [1, 19], m = [1, 20], f = {
    trace: /* @__PURE__ */ o(function() {
    }, "trace"),
    yy: {},
    symbols_: {
      error: 2,
      start: 3,
      timeline_header: 4,
      document: 5,
      EOF: 6,
      timeline: 7,
      timeline_lr: 8,
      timeline_td: 9,
      line: 10,
      SPACE: 11,
      statement: 12,
      NEWLINE: 13,
      title: 14,
      acc_title: 15,
      acc_title_value: 16,
      acc_descr: 17,
      acc_descr_value: 18,
      acc_descr_multiline_value: 19,
      section: 20,
      period_statement: 21,
      event_statement: 22,
      period: 23,
      event: 24,
      $accept: 0,
      $end: 1
    },
    terminals_: {
      2: "error",
      6: "EOF",
      7: "timeline",
      8: "timeline_lr",
      9: "timeline_td",
      11: "SPACE",
      13: "NEWLINE",
      14: "title",
      15: "acc_title",
      16: "acc_title_value",
      17: "acc_descr",
      18: "acc_descr_value",
      19: "acc_descr_multiline_value",
      20: "section",
      23: "period",
      24: "event"
    },
    productions_: [
      0,
      [3, 3],
      [4, 1],
      [4, 1],
      [4, 1],
      [5, 0],
      [5, 2],
      [10, 2],
      [10, 1],
      [10, 1],
      [10, 1],
      [12, 1],
      [12, 2],
      [12, 2],
      [12, 1],
      [12, 1],
      [12, 1],
      [12, 1],
      [21, 1],
      [22, 1]
    ],
    performAction: /* @__PURE__ */ o(function(a, p, l, u, g, d, S) {
      var x = d.length - 1;
      switch (g) {
        case 1:
          return d[x - 1];
        case 3:
          u.setDirection("LR");
          break;
        case 4:
          u.setDirection("TD");
          break;
        case 5:
          this.$ = [];
          break;
        case 6:
          d[x - 1].push(d[x]), this.$ = d[x - 1];
          break;
        case 7:
        case 8:
          this.$ = d[x];
          break;
        case 9:
        case 10:
          this.$ = [];
          break;
        case 11:
          u.getCommonDb().setDiagramTitle(d[x].substr(6)), this.$ = d[x].substr(6);
          break;
        case 12:
          this.$ = d[x].trim(), u.getCommonDb().setAccTitle(this.$);
          break;
        case 13:
        case 14:
          this.$ = d[x].trim(), u.getCommonDb().setAccDescription(this.$);
          break;
        case 15:
          u.addSection(d[x].substr(8)), this.$ = d[x].substr(8);
          break;
        case 18:
          u.addTask(d[x], 0, ""), this.$ = d[x];
          break;
        case 19:
          u.addEvent(d[x].substr(2)), this.$ = d[x];
      }
    }, "anonymous"),
    table: [
      {
        3: 1,
        4: 2,
        7: [1, 3],
        8: [1, 4],
        9: [1, 5]
      },
      { 1: [3] },
      e(t, [2, 5], { 5: 6 }),
      e(t, [2, 2]),
      e(t, [2, 3]),
      e(t, [2, 4]),
      {
        6: [1, 7],
        10: 8,
        11: [1, 9],
        12: 10,
        13: [1, 11],
        14: i,
        15: r,
        17: n,
        19: h,
        20: s,
        21: 17,
        22: 18,
        23: c,
        24: m
      },
      e(t, [2, 10], { 1: [2, 1] }),
      e(t, [2, 6]),
      {
        12: 21,
        14: i,
        15: r,
        17: n,
        19: h,
        20: s,
        21: 17,
        22: 18,
        23: c,
        24: m
      },
      e(t, [2, 8]),
      e(t, [2, 9]),
      e(t, [2, 11]),
      { 16: [1, 22] },
      { 18: [1, 23] },
      e(t, [2, 14]),
      e(t, [2, 15]),
      e(t, [2, 16]),
      e(t, [2, 17]),
      e(t, [2, 18]),
      e(t, [2, 19]),
      e(t, [2, 7]),
      e(t, [2, 12]),
      e(t, [2, 13])
    ],
    defaultActions: {},
    parseError: /* @__PURE__ */ o(function(a, p) {
      if (p.recoverable) this.trace(a);
      else {
        var l = new Error(a);
        throw l.hash = p, l;
      }
    }, "parseError"),
    parse: /* @__PURE__ */ o(function(a) {
      var p = this, l = [0], u = [], g = [null], d = [], S = this.table, x = "", $ = 0, A = 0, B = 0, W = 2, O = 1, C = d.slice.call(arguments, 1), b = Object.create(this.lexer), I = { yy: {} };
      for (var R in this.yy) Object.prototype.hasOwnProperty.call(this.yy, R) && (I.yy[R] = this.yy[R]);
      b.setInput(a, I.yy), I.yy.lexer = b, I.yy.parser = this, typeof b.yylloc > "u" && (b.yylloc = {});
      var P = b.yylloc;
      d.push(P);
      var H = b.options && b.options.ranges;
      typeof I.yy.parseError == "function" ? this.parseError = I.yy.parseError : this.parseError = Object.getPrototypeOf(this).parseError;
      function _(D) {
        l.length = l.length - 2 * D, g.length = g.length - D, d.length = d.length - D;
      }
      o(_, "popStack");
      function v() {
        var D = u.pop() || b.lex() || O;
        return typeof D != "number" && (D instanceof Array && (u = D, D = u.pop()), D = p.symbols_[D] || D), D;
      }
      o(v, "lex");
      for (var k, M, E, T, j, F = {}, z, N, ot, X; ; ) {
        if (E = l[l.length - 1], this.defaultActions[E] ? T = this.defaultActions[E] : ((k === null || typeof k > "u") && (k = v()), T = S[E] && S[E][k]), typeof T > "u" || !T.length || !T[0]) {
          var Y = "";
          X = [];
          for (z in S[E]) this.terminals_[z] && z > W && X.push("'" + this.terminals_[z] + "'");
          b.showPosition ? Y = "Parse error on line " + ($ + 1) + `:
` + b.showPosition() + `
Expecting ` + X.join(", ") + ", got '" + (this.terminals_[k] || k) + "'" : Y = "Parse error on line " + ($ + 1) + ": Unexpected " + (k == O ? "end of input" : "'" + (this.terminals_[k] || k) + "'"), this.parseError(Y, {
            text: b.match,
            token: this.terminals_[k] || k,
            line: b.yylineno,
            loc: P,
            expected: X
          });
        }
        if (T[0] instanceof Array && T.length > 1) throw new Error("Parse Error: multiple actions possible at state: " + E + ", token: " + k);
        switch (T[0]) {
          case 1:
            l.push(k), g.push(b.yytext), d.push(b.yylloc), l.push(T[1]), k = null, M ? (k = M, M = null) : (A = b.yyleng, x = b.yytext, $ = b.yylineno, P = b.yylloc, B > 0);
            break;
          case 2:
            if (N = this.productions_[T[1]][1], F.$ = g[g.length - N], F._$ = {
              first_line: d[d.length - (N || 1)].first_line,
              last_line: d[d.length - 1].last_line,
              first_column: d[d.length - (N || 1)].first_column,
              last_column: d[d.length - 1].last_column
            }, H && (F._$.range = [d[d.length - (N || 1)].range[0], d[d.length - 1].range[1]]), j = this.performAction.apply(F, [
              x,
              A,
              $,
              I.yy,
              T[1],
              g,
              d
            ].concat(C)), typeof j < "u") return j;
            N && (l = l.slice(0, -1 * N * 2), g = g.slice(0, -1 * N), d = d.slice(0, -1 * N)), l.push(this.productions_[T[1]][0]), g.push(F.$), d.push(F._$), ot = S[l[l.length - 2]][l[l.length - 1]], l.push(ot);
            break;
          case 3:
            return !0;
        }
      }
      return !0;
    }, "parse")
  };
  f.lexer = /* @__PURE__ */ (function() {
    return {
      EOF: 1,
      parseError: /* @__PURE__ */ o(function(a, p) {
        if (this.yy.parser) this.yy.parser.parseError(a, p);
        else throw new Error(a);
      }, "parseError"),
      setInput: /* @__PURE__ */ o(function(a, p) {
        return this.yy = p || this.yy || {}, this._input = a, this._more = this._backtrack = this.done = !1, this.yylineno = this.yyleng = 0, this.yytext = this.matched = this.match = "", this.conditionStack = ["INITIAL"], this.yylloc = {
          first_line: 1,
          first_column: 0,
          last_line: 1,
          last_column: 0
        }, this.options.ranges && (this.yylloc.range = [0, 0]), this.offset = 0, this;
      }, "setInput"),
      input: /* @__PURE__ */ o(function() {
        var a = this._input[0];
        return this.yytext += a, this.yyleng++, this.offset++, this.match += a, this.matched += a, a.match(/(?:\r\n?|\n).*/g) ? (this.yylineno++, this.yylloc.last_line++) : this.yylloc.last_column++, this.options.ranges && this.yylloc.range[1]++, this._input = this._input.slice(1), a;
      }, "input"),
      unput: /* @__PURE__ */ o(function(a) {
        var p = a.length, l = a.split(/(?:\r\n?|\n)/g);
        this._input = a + this._input, this.yytext = this.yytext.substr(0, this.yytext.length - p), this.offset -= p;
        var u = this.match.split(/(?:\r\n?|\n)/g);
        this.match = this.match.substr(0, this.match.length - 1), this.matched = this.matched.substr(0, this.matched.length - 1), l.length - 1 && (this.yylineno -= l.length - 1);
        var g = this.yylloc.range;
        return this.yylloc = {
          first_line: this.yylloc.first_line,
          last_line: this.yylineno + 1,
          first_column: this.yylloc.first_column,
          last_column: l ? (l.length === u.length ? this.yylloc.first_column : 0) + u[u.length - l.length].length - l[0].length : this.yylloc.first_column - p
        }, this.options.ranges && (this.yylloc.range = [g[0], g[0] + this.yyleng - p]), this.yyleng = this.yytext.length, this;
      }, "unput"),
      more: /* @__PURE__ */ o(function() {
        return this._more = !0, this;
      }, "more"),
      reject: /* @__PURE__ */ o(function() {
        if (this.options.backtrack_lexer) this._backtrack = !0;
        else return this.parseError("Lexical error on line " + (this.yylineno + 1) + `. You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).
` + this.showPosition(), {
          text: "",
          token: null,
          line: this.yylineno
        });
        return this;
      }, "reject"),
      less: /* @__PURE__ */ o(function(a) {
        this.unput(this.match.slice(a));
      }, "less"),
      pastInput: /* @__PURE__ */ o(function() {
        var a = this.matched.substr(0, this.matched.length - this.match.length);
        return (a.length > 20 ? "..." : "") + a.substr(-20).replace(/\n/g, "");
      }, "pastInput"),
      upcomingInput: /* @__PURE__ */ o(function() {
        var a = this.match;
        return a.length < 20 && (a += this._input.substr(0, 20 - a.length)), (a.substr(0, 20) + (a.length > 20 ? "..." : "")).replace(/\n/g, "");
      }, "upcomingInput"),
      showPosition: /* @__PURE__ */ o(function() {
        var a = this.pastInput(), p = new Array(a.length + 1).join("-");
        return a + this.upcomingInput() + `
` + p + "^";
      }, "showPosition"),
      test_match: /* @__PURE__ */ o(function(a, p) {
        var l, u, g;
        if (this.options.backtrack_lexer && (g = {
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
        }, this.options.ranges && (g.yylloc.range = this.yylloc.range.slice(0))), u = a[0].match(/(?:\r\n?|\n).*/g), u && (this.yylineno += u.length), this.yylloc = {
          first_line: this.yylloc.last_line,
          last_line: this.yylineno + 1,
          first_column: this.yylloc.last_column,
          last_column: u ? u[u.length - 1].length - u[u.length - 1].match(/\r?\n?/)[0].length : this.yylloc.last_column + a[0].length
        }, this.yytext += a[0], this.match += a[0], this.matches = a, this.yyleng = this.yytext.length, this.options.ranges && (this.yylloc.range = [this.offset, this.offset += this.yyleng]), this._more = !1, this._backtrack = !1, this._input = this._input.slice(a[0].length), this.matched += a[0], l = this.performAction.call(this, this.yy, this, p, this.conditionStack[this.conditionStack.length - 1]), this.done && this._input && (this.done = !1), l) return l;
        if (this._backtrack) {
          for (var d in g) this[d] = g[d];
          return !1;
        }
        return !1;
      }, "test_match"),
      next: /* @__PURE__ */ o(function() {
        if (this.done) return this.EOF;
        this._input || (this.done = !0);
        var a, p, l, u;
        this._more || (this.yytext = "", this.match = "");
        for (var g = this._currentRules(), d = 0; d < g.length; d++)
          if (l = this._input.match(this.rules[g[d]]), l && (!p || l[0].length > p[0].length)) {
            if (p = l, u = d, this.options.backtrack_lexer) {
              if (a = this.test_match(l, g[d]), a !== !1) return a;
              if (this._backtrack) {
                p = !1;
                continue;
              } else return !1;
            } else if (!this.options.flex) break;
          }
        return p ? (a = this.test_match(p, g[u]), a !== !1 ? a : !1) : this._input === "" ? this.EOF : this.parseError("Lexical error on line " + (this.yylineno + 1) + `. Unrecognized text.
` + this.showPosition(), {
          text: "",
          token: null,
          line: this.yylineno
        });
      }, "next"),
      lex: /* @__PURE__ */ o(function() {
        var a = this.next();
        return a || this.lex();
      }, "lex"),
      begin: /* @__PURE__ */ o(function(a) {
        this.conditionStack.push(a);
      }, "begin"),
      popState: /* @__PURE__ */ o(function() {
        return this.conditionStack.length - 1 > 0 ? this.conditionStack.pop() : this.conditionStack[0];
      }, "popState"),
      _currentRules: /* @__PURE__ */ o(function() {
        return this.conditionStack.length && this.conditionStack[this.conditionStack.length - 1] ? this.conditions[this.conditionStack[this.conditionStack.length - 1]].rules : this.conditions.INITIAL.rules;
      }, "_currentRules"),
      topState: /* @__PURE__ */ o(function(a) {
        return a = this.conditionStack.length - 1 - Math.abs(a || 0), a >= 0 ? this.conditionStack[a] : "INITIAL";
      }, "topState"),
      pushState: /* @__PURE__ */ o(function(a) {
        this.begin(a);
      }, "pushState"),
      stateStackSize: /* @__PURE__ */ o(function() {
        return this.conditionStack.length;
      }, "stateStackSize"),
      options: { "case-insensitive": !0 },
      performAction: /* @__PURE__ */ o(function(a, p, l, u) {
        switch (l) {
          case 0:
            break;
          case 1:
            break;
          case 2:
            return 13;
          case 3:
            break;
          case 4:
            break;
          case 5:
            return 8;
          case 6:
            return 9;
          case 7:
            return 7;
          case 8:
            return 14;
          case 9:
            return this.begin("acc_title"), 15;
          case 10:
            return this.popState(), "acc_title_value";
          case 11:
            return this.begin("acc_descr"), 17;
          case 12:
            return this.popState(), "acc_descr_value";
          case 13:
            this.begin("acc_descr_multiline");
            break;
          case 14:
            this.popState();
            break;
          case 15:
            return "acc_descr_multiline_value";
          case 16:
            return 20;
          case 17:
            return 24;
          case 18:
            return 23;
          case 19:
            return 6;
          case 20:
            return "INVALID";
        }
      }, "anonymous"),
      rules: [
        /^(?:%(?!\{)[^\n]*)/i,
        /^(?:[^\}]%%[^\n]*)/i,
        /^(?:[\n]+)/i,
        /^(?:\s+)/i,
        /^(?:#[^\n]*)/i,
        /^(?:timeline[ \t]+LR\b)/i,
        /^(?:timeline[ \t]+TD\b)/i,
        /^(?:timeline\b)/i,
        /^(?:title\s[^\n]+)/i,
        /^(?:accTitle\s*:\s*)/i,
        /^(?:(?!\n||)*[^\n]*)/i,
        /^(?:accDescr\s*:\s*)/i,
        /^(?:(?!\n||)*[^\n]*)/i,
        /^(?:accDescr\s*\{\s*)/i,
        /^(?:[\}])/i,
        /^(?:[^\}]*)/i,
        /^(?:section\s[^:\n]+)/i,
        /^(?::\s(?:[^:\n]|:(?!\s))+)/i,
        /^(?:[^#:\n]+)/i,
        /^(?:$)/i,
        /^(?:.)/i
      ],
      conditions: {
        acc_descr_multiline: {
          rules: [14, 15],
          inclusive: !1
        },
        acc_descr: {
          rules: [12],
          inclusive: !1
        },
        acc_title: {
          rules: [10],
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
            9,
            11,
            13,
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
  function y() {
    this.yy = {};
  }
  return o(y, "Parser"), y.prototype = f, f.Parser = y, new y();
})();
Z.parser = Z;
var zt = Z, mt = {};
Ft(mt, {
  addEvent: () => Tt,
  addSection: () => $t,
  addTask: () => Et,
  addTaskOrg: () => It,
  clear: () => kt,
  default: () => qt,
  getCommonDb: () => bt,
  getDirection: () => _t,
  getSections: () => vt,
  getTasks: () => St,
  setDirection: () => wt
});
var q = "", xt = 0, nt = "LR", rt = [], J = [], U = [], bt = /* @__PURE__ */ o(() => Vt, "getCommonDb"), kt = /* @__PURE__ */ o(function() {
  rt.length = 0, J.length = 0, q = "", U.length = 0, nt = "LR", jt();
}, "clear"), wt = /* @__PURE__ */ o(function(e) {
  nt = e;
}, "setDirection"), _t = /* @__PURE__ */ o(function() {
  return nt;
}, "getDirection"), $t = /* @__PURE__ */ o(function(e) {
  q = e, rt.push(e);
}, "addSection"), vt = /* @__PURE__ */ o(function() {
  return rt;
}, "getSections"), St = /* @__PURE__ */ o(function() {
  let e = lt();
  const t = 100;
  let i = 0;
  for (; !e && i < t; )
    e = lt(), i++;
  return J.push(...U), J;
}, "getTasks"), Et = /* @__PURE__ */ o(function(e, t, i) {
  const r = {
    id: xt++,
    section: q,
    type: q,
    task: e,
    score: t || 0,
    events: i ? [i] : []
  };
  U.push(r);
}, "addTask"), Tt = /* @__PURE__ */ o(function(e) {
  U.find((t) => t.id === xt - 1).events.push(e);
}, "addEvent"), It = /* @__PURE__ */ o(function(e) {
  const t = {
    section: q,
    type: q,
    description: e,
    task: e,
    classes: []
  };
  J.push(t);
}, "addTaskOrg"), lt = /* @__PURE__ */ o(function() {
  const e = /* @__PURE__ */ o(function(i) {
    return U[i].processed;
  }, "compileTask");
  let t = !0;
  for (const [i, r] of U.entries())
    e(i), t = t && r.processed;
  return t;
}, "compileTasks"), qt = {
  clear: kt,
  getCommonDb: bt,
  getDirection: _t,
  setDirection: wt,
  addSection: $t,
  getSections: vt,
  getTasks: St,
  addTask: Et,
  addTaskOrg: It,
  addEvent: Tt
}, Mt = 0, K = /* @__PURE__ */ o(function(e, t) {
  const i = e.append("rect");
  return i.attr("x", t.x), i.attr("y", t.y), i.attr("fill", t.fill), i.attr("stroke", t.stroke), i.attr("width", t.width), i.attr("height", t.height), i.attr("rx", t.rx), i.attr("ry", t.ry), t.class !== void 0 && i.attr("class", t.class), i;
}, "drawRect"), Ut = /* @__PURE__ */ o(function(e, t) {
  const i = e.append("circle").attr("cx", t.cx).attr("cy", t.cy).attr("class", "face").attr("r", 15).attr("stroke-width", 2).attr("overflow", "visible"), r = e.append("g");
  r.append("circle").attr("cx", t.cx - 15 / 3).attr("cy", t.cy - 15 / 3).attr("r", 1.5).attr("stroke-width", 2).attr("fill", "#666").attr("stroke", "#666"), r.append("circle").attr("cx", t.cx + 15 / 3).attr("cy", t.cy - 15 / 3).attr("r", 1.5).attr("stroke-width", 2).attr("fill", "#666").attr("stroke", "#666");
  function n(c) {
    const m = ct().startAngle(Math.PI / 2).endAngle(3 * (Math.PI / 2)).innerRadius(7.5).outerRadius(6.8181818181818175);
    c.append("path").attr("class", "mouth").attr("d", m).attr("transform", "translate(" + t.cx + "," + (t.cy + 2) + ")");
  }
  o(n, "smile");
  function h(c) {
    const m = ct().startAngle(3 * Math.PI / 2).endAngle(5 * (Math.PI / 2)).innerRadius(7.5).outerRadius(6.8181818181818175);
    c.append("path").attr("class", "mouth").attr("d", m).attr("transform", "translate(" + t.cx + "," + (t.cy + 7) + ")");
  }
  o(h, "sad");
  function s(c) {
    c.append("line").attr("class", "mouth").attr("stroke", 2).attr("x1", t.cx - 5).attr("y1", t.cy + 7).attr("x2", t.cx + 5).attr("y2", t.cy + 7).attr("class", "mouth").attr("stroke-width", "1px").attr("stroke", "#666");
  }
  return o(s, "ambivalent"), t.score > 3 ? n(r) : t.score < 3 ? h(r) : s(r), i;
}, "drawFace"), Gt = /* @__PURE__ */ o(function(e, t) {
  const i = e.append("circle");
  return i.attr("cx", t.cx), i.attr("cy", t.cy), i.attr("class", "actor-" + t.pos), i.attr("fill", t.fill), i.attr("stroke", t.stroke), i.attr("r", t.r), i.class !== void 0 && i.attr("class", i.class), t.title !== void 0 && i.append("title").text(t.title), i;
}, "drawCircle"), Ct = /* @__PURE__ */ o(function(e, t) {
  const i = t.text.replace(/<br\s*\/?>/gi, " "), r = e.append("text");
  r.attr("x", t.x), r.attr("y", t.y), r.attr("class", "legend"), r.style("text-anchor", t.anchor), t.class !== void 0 && r.attr("class", t.class);
  const n = r.append("tspan");
  return n.attr("x", t.x + t.textMargin * 2), n.text(i), r;
}, "drawText"), Xt = /* @__PURE__ */ o(function(e, t) {
  function i(n, h, s, c, m) {
    return n + "," + h + " " + (n + s) + "," + h + " " + (n + s) + "," + (h + c - m) + " " + (n + s - m * 1.2) + "," + (h + c) + " " + n + "," + (h + c);
  }
  o(i, "genPoints");
  const r = e.append("polygon");
  r.attr("points", i(t.x, t.y, 50, 20, 7)), r.attr("class", "labelBox"), t.y = t.y + t.labelMargin, t.x = t.x + 0.5 * t.labelMargin, Ct(e, t);
}, "drawLabel"), Jt = /* @__PURE__ */ o(function(e, t, i) {
  const r = e.append("g"), n = it();
  n.x = t.x, n.y = t.y, n.fill = t.fill, n.width = i.width, n.height = i.height, n.class = "journey-section section-type-" + t.num, n.rx = 3, n.ry = 3, K(r, n), Ht(i)(t.text, r, n.x, n.y, n.width, n.height, { class: "journey-section section-type-" + t.num }, i, t.colour);
}, "drawSection"), tt = -1, Kt = /* @__PURE__ */ o(function(e, t, i, r) {
  const n = t.x + i.width / 2, h = e.append("g");
  tt++, h.append("line").attr("id", r + "-task" + tt).attr("x1", n).attr("y1", t.y).attr("x2", n).attr("y2", 450).attr("class", "task-line").attr("stroke-width", "1px").attr("stroke-dasharray", "4 2").attr("stroke", "#666"), Ut(h, {
    cx: n,
    cy: 300 + (5 - t.score) * 30,
    score: t.score
  });
  const s = it();
  s.x = t.x, s.y = t.y, s.fill = t.fill, s.width = i.width, s.height = i.height, s.class = "task task-type-" + t.num, s.rx = 3, s.ry = 3, K(h, s), Ht(i)(t.task, h, s.x, s.y, s.width, s.height, { class: "task" }, i, t.colour);
}, "drawTask"), Qt = /* @__PURE__ */ o(function(e, t) {
  K(e, {
    x: t.startx,
    y: t.starty,
    width: t.stopx - t.startx,
    height: t.stopy - t.starty,
    fill: t.fill,
    class: "rect"
  }).lower();
}, "drawBackgroundRect"), Yt = /* @__PURE__ */ o(function() {
  return {
    x: 0,
    y: 0,
    fill: void 0,
    "text-anchor": "start",
    width: 100,
    height: 100,
    textMargin: 0,
    rx: 0,
    ry: 0
  };
}, "getTextObj"), it = /* @__PURE__ */ o(function() {
  return {
    x: 0,
    y: 0,
    width: 100,
    anchor: "start",
    height: 100,
    rx: 0,
    ry: 0
  };
}, "getNoteRect"), Ht = /* @__PURE__ */ (function() {
  function e(n, h, s, c, m, f, y, a) {
    r(h.append("text").attr("x", s + m / 2).attr("y", c + f / 2 + 5).style("font-color", a).style("text-anchor", "middle").text(n), y);
  }
  o(e, "byText");
  function t(n, h, s, c, m, f, y, a, p) {
    const { taskFontSize: l, taskFontFamily: u } = a, g = n.split(/<br\s*\/?>/gi);
    for (let d = 0; d < g.length; d++) {
      const S = d * l - l * (g.length - 1) / 2, x = h.append("text").attr("x", s + m / 2).attr("y", c).attr("fill", p).style("text-anchor", "middle").style("font-size", l).style("font-family", u);
      x.append("tspan").attr("x", s + m / 2).attr("dy", S).text(g[d]), x.attr("y", c + f / 2).attr("dominant-baseline", "central").attr("alignment-baseline", "central"), r(x, y);
    }
  }
  o(t, "byTspan");
  function i(n, h, s, c, m, f, y, a) {
    const p = h.append("switch"), l = p.append("foreignObject").attr("x", s).attr("y", c).attr("width", m).attr("height", f).attr("position", "fixed").append("xhtml:div").style("display", "table").style("height", "100%").style("width", "100%");
    l.append("div").attr("class", "label").style("display", "table-cell").style("text-align", "center").style("vertical-align", "middle").text(n), t(n, p, s, c, m, f, y, a), r(l, y);
  }
  o(i, "byFo");
  function r(n, h) {
    for (const s in h) s in h && n.attr(s, h[s]);
  }
  return o(r, "_setTextAttrs"), function(n) {
    return n.textPlacement === "fo" ? i : n.textPlacement === "old" ? e : t;
  };
})(), Zt = /* @__PURE__ */ o(function(e, t) {
  Mt = 0, tt = -1, e.append("defs").append("marker").attr("id", t + "-arrowhead").attr("refX", 5).attr("refY", 2).attr("markerWidth", 6).attr("markerHeight", 4).attr("orient", "auto").append("path").attr("d", "M 0,0 V 4 L6,2 Z");
}, "initGraphics");
function at(e, t) {
  e.each(function() {
    var i = G(this), r = i.text().split(/(\s+|<br>)/).reverse(), n, h = [], s = 1.1, c = i.attr("y"), m = parseFloat(i.attr("dy")), f = i.text(null).append("tspan").attr("x", 0).attr("y", c).attr("dy", m + "em");
    for (let y = 0; y < r.length; y++)
      n = r[r.length - 1 - y], h.push(n), f.text(h.join(" ").trim()), (f.node().getComputedTextLength() > t || n === "<br>") && (h.pop(), f.text(h.join(" ").trim()), n === "<br>" ? h = [""] : h = [n], f = i.append("tspan").attr("x", 0).attr("y", c).attr("dy", s + "em").text(n));
  });
}
o(at, "wrap");
var te = /* @__PURE__ */ o(function(e, t, i, r, n, h = !1) {
  const { theme: s, look: c } = r, m = s?.includes("redux"), f = i % (r?.themeVariables?.THEME_COLOR_LIMIT ?? 12) - 1, y = e.append("g");
  t.section = f, y.attr("class", (t.class ? t.class + " " : "") + "timeline-node " + ("section-" + f));
  const a = y.append("g"), p = y.append("g"), l = p.append("text").text(t.descr).attr("dy", "1em").attr("alignment-baseline", "middle").attr("dominant-baseline", "middle").attr("text-anchor", "middle").call(at, t.width).node().getBBox(), u = r.fontSize?.replace ? r.fontSize.replace("px", "") : r.fontSize;
  if (t.height = l.height + u * 1.1 * 0.5 + t.padding, t.height = Math.max(t.height, t.maxHeight), t.width = t.width + 2 * t.padding, p.attr("transform", "translate(" + t.width / 2 + ", " + t.padding / 2 + ")"), m && p.attr("transform", `translate(${t.width / 2}, ${h ? t.padding / 2 + 3 : t.padding})`), ne(a, t, f, n, r), c === "neo" && (y.attr("data-look", "neo"), m)) {
    const g = s.includes("dark"), d = e.node()?.ownerSVGElement ?? e.node(), S = G(d), x = S.attr("id") ?? "", $ = x ? `${x}-drop-shadow` : "drop-shadow";
    if (S.select(`#${$}`).empty()) {
      const A = S.select("defs");
      (A.empty() ? S.append("defs") : A).append("filter").attr("id", $).attr("height", "130%").attr("width", "130%").append("feDropShadow").attr("dx", "4").attr("dy", "4").attr("stdDeviation", 0).attr("flood-opacity", g ? "0.2" : "0.06").attr("flood-color", g ? "#FFFFFF" : "#000000");
    }
  }
  return t;
}, "drawNode"), ee = /* @__PURE__ */ o(function(e, t, i) {
  const r = e.append("g"), n = r.append("text").text(t.descr).attr("dy", "1em").attr("alignment-baseline", "middle").attr("dominant-baseline", "middle").attr("text-anchor", "middle").call(at, t.width).node().getBBox(), h = i.fontSize?.replace ? i.fontSize.replace("px", "") : i.fontSize;
  return r.remove(), n.height + h * 1.1 * 0.5 + t.padding;
}, "getVirtualNodeHeight"), ne = /* @__PURE__ */ o(function(e, t, i, r, n) {
  const { theme: h } = n, s = h?.includes("redux") ? 0 : 5, c = 5, m = s > 0 ? `M0 ${t.height - c} v${-t.height + 10} q0,-${s},${s},-${s} h${t.width - 10} q${s},0,${s},${s} v${t.height - c} H0 Z` : `M0 ${t.height - c} v${-(t.height - c)} h${t.width} v${t.height} H0 Z`;
  e.append("path").attr("id", r + "-node-" + Mt++).attr("class", "node-bkg node-" + t.type).attr("d", m), h?.includes("redux") || e.append("line").attr("class", "node-line-" + i).attr("x1", 0).attr("y1", t.height).attr("x2", t.width).attr("y2", t.height);
}, "defaultBkg"), L = {
  drawRect: K,
  drawCircle: Gt,
  drawSection: Jt,
  drawText: Ct,
  drawLabel: Xt,
  drawTask: Kt,
  drawBackgroundRect: Qt,
  getTextObj: Yt,
  getNoteRect: it,
  initGraphics: Zt,
  drawNode: te,
  getVirtualNodeHeight: ee
}, re = /* @__PURE__ */ o(function(e, t, i, r) {
  const n = ft(), { look: h, theme: s, themeVariables: c } = n, { useGradient: m, gradientStart: f, gradientStop: y } = c, a = n.timeline?.leftMargin ?? 50;
  w.debug("timeline", r.db);
  const p = n.securityLevel;
  let l;
  p === "sandbox" && (l = G("#i" + t));
  const u = (p === "sandbox" ? G(l.nodes()[0].contentDocument.body) : G("body")).select("#" + t);
  u.append("g");
  const g = r.db.getTasks(), d = r.db.getCommonDb().getDiagramTitle();
  w.debug("task", g), L.initGraphics(u, t);
  const S = r.db.getSections();
  w.debug("sections", S);
  let x = 0, $ = 0, A = 0, B = 0, W = 50 + a, O = 50;
  B = 50;
  let C = 0, b = !0;
  S.forEach(function(H) {
    const _ = {
      number: C,
      descr: H,
      section: C,
      width: 150,
      padding: 20,
      maxHeight: x
    }, v = L.getVirtualNodeHeight(u, _, n);
    w.debug("sectionHeight before draw", v), x = Math.max(x, v + 20);
  });
  let I = 0, R = 0;
  w.debug("tasks.length", g.length);
  for (const [H, _] of g.entries()) {
    const v = {
      number: H,
      descr: _,
      section: _.section,
      width: 150,
      padding: 20,
      maxHeight: $
    }, k = L.getVirtualNodeHeight(u, v, n);
    w.debug("taskHeight before draw", k), $ = Math.max($, k + 20), I = Math.max(I, _.events.length);
    let M = 0;
    for (const E of _.events) {
      const T = {
        descr: E,
        section: _.section,
        number: _.section,
        width: 150,
        padding: 20,
        maxHeight: 50
      };
      M += L.getVirtualNodeHeight(u, T, n);
    }
    _.events.length > 0 && (M += (_.events.length - 1) * 10), R = Math.max(R, M);
  }
  w.debug("maxSectionHeight before draw", x), w.debug("maxTaskHeight before draw", $), S && S.length > 0 ? S.forEach((H) => {
    const _ = g.filter((E) => E.section === H), v = {
      number: C,
      descr: H,
      section: C,
      width: 200 * Math.max(_.length, 1) - 50,
      padding: 20,
      maxHeight: x
    };
    w.debug("sectionNode", v);
    const k = u.append("g"), M = L.drawNode(k, v, C, n, t);
    w.debug("sectionNode output", M), k.attr("transform", `translate(${W}, ${B})`), O += x + 50, _.length > 0 && ht(u, _, C, W, O, $, n, I, R, x, !1, t), W += 200 * Math.max(_.length, 1), O = B, C++;
  }) : (b = !1, ht(u, g, C, W, O, $, n, I, R, x, !0, t));
  const P = u.node().getBBox();
  if (w.debug("bounds", P), d && u.append("text").text(d).attr("x", h === "neo" ? P.x * 2 + a : P.width / 2 - a).attr("font-size", "4ex").attr("font-weight", "bold").attr("y", 20), A = b ? x + $ + 150 : $ + 100, u.append("g").attr("class", "lineWrapper").append("line").attr("x1", a).attr("y1", A).attr("x2", P.width + 3 * a).attr("y2", A).attr("stroke-width", 4).attr("stroke", "black").attr("marker-end", `url(#${t}-arrowhead)`), h === "neo" && m && s !== "neutral") {
    const H = u.select("defs"), _ = (H.empty() ? u.append("defs") : H).append("linearGradient").attr("id", u.attr("id") + "-gradient").attr("gradientUnits", "objectBoundingBox").attr("x1", "0%").attr("y1", "0%").attr("x2", "100%").attr("y2", "0%");
    _.append("stop").attr("offset", "0%").attr("stop-color", f).attr("stop-opacity", 1), _.append("stop").attr("offset", "100%").attr("stop-color", y).attr("stop-opacity", 1);
  }
  yt(void 0, u, n.timeline?.padding ?? 50, n.timeline?.useMaxWidth ?? !1);
}, "draw"), ht = /* @__PURE__ */ o(function(e, t, i, r, n, h, s, c, m, f, y, a) {
  for (const p of t) {
    const l = {
      descr: p.task,
      section: i,
      number: i,
      width: 150,
      padding: 20,
      maxHeight: h
    };
    w.debug("taskNode", l);
    const u = e.append("g").attr("class", "taskWrapper"), g = L.drawNode(u, l, i, s, a).height;
    if (w.debug("taskHeight after draw", g), u.attr("transform", `translate(${r}, ${n})`), h = Math.max(h, g), p.events) {
      const d = e.append("g").attr("class", "lineWrapper");
      let S = h;
      n += 100, S = S + ie(e, p.events, i, r, n, s, a), n -= 100, d.append("line").attr("x1", r + 95).attr("y1", n + h).attr("x2", r + 95).attr("y2", n + h + 100 + m + 100).attr("stroke-width", 2).attr("stroke", "black").attr("marker-end", `url(#${a}-arrowhead)`).attr("stroke-dasharray", "5,5");
    }
    r = r + 200, y && !s.timeline?.disableMulticolor && i++;
  }
  n = n - 10;
}, "drawTasks"), ie = /* @__PURE__ */ o(function(e, t, i, r, n, h, s) {
  let c = 0;
  const m = n;
  n = n + 100;
  for (const f of t) {
    const y = {
      descr: f,
      section: i,
      number: i,
      width: 150,
      padding: 20,
      maxHeight: 50
    };
    w.debug("eventNode", y);
    const a = e.append("g").attr("class", "eventWrapper"), p = L.drawNode(a, y, i, h, s, !0).height;
    c = c + p, a.attr("transform", `translate(${r}, ${n})`), n = n + 10 + p;
  }
  return n = m, c;
}, "drawEvents"), ae = {
  setConf: /* @__PURE__ */ o(() => {
  }, "setConf"),
  draw: re
}, Q = 200, V = 5, se = Q + V * 2, st = Q + 100, oe = st + V * 2, Lt = 10, ce = 0, dt = 20, At = 20, ut = 30, Dt = 50, le = /* @__PURE__ */ o(function(e, t, i, r) {
  const n = ft(), h = n.timeline?.leftMargin ?? 50;
  w.debug("timeline", r.db);
  const s = Pt(t);
  s.append("g");
  const c = r.db.getTasks(), m = r.db.getCommonDb().getDiagramTitle();
  w.debug("task", c), L.initGraphics(s);
  const f = r.db.getSections();
  w.debug("sections", f);
  let y = 0, a = 0;
  const p = 50 + h;
  let l = 50;
  const u = l, g = p, d = se + At, S = oe + Dt, x = g + d;
  let $ = 0;
  const A = f && f.length > 0, B = A ? x : p + d, W = Math.max(50, d + S - V * 2);
  f.forEach(function(_) {
    const v = {
      number: $,
      descr: _,
      section: $,
      width: W,
      padding: V,
      maxHeight: y
    }, k = L.getVirtualNodeHeight(s, v, n);
    w.debug("sectionHeight before draw", k), y = Math.max(y, k);
  });
  let O = 0;
  w.debug("tasks.length", c.length);
  for (const [_, v] of c.entries()) {
    const k = {
      number: _,
      descr: v,
      section: v.section,
      width: Q,
      padding: V,
      maxHeight: a
    }, M = L.getVirtualNodeHeight(s, k, n);
    w.debug("taskHeight before draw", M), a = Math.max(a, M);
    let E = 0;
    for (const T of v.events) {
      const j = {
        descr: T,
        section: v.section,
        number: v.section,
        width: st,
        padding: V,
        maxHeight: 50
      };
      E += L.getVirtualNodeHeight(s, j, n);
    }
    v.events.length > 0 && (E += (v.events.length - 1) * Lt), O = Math.max(O, E) + ce;
  }
  w.debug("maxSectionHeight before draw", y), w.debug("maxTaskHeight before draw", a);
  const C = Math.max(a, O) + ut;
  A ? f.forEach((_) => {
    const v = c.filter((N) => N.section === _), k = {
      number: $,
      descr: _,
      section: $,
      width: W,
      padding: V,
      maxHeight: y
    };
    w.debug("sectionNode", k);
    const M = s.append("g"), E = L.drawNode(M, k, $, n);
    w.debug("sectionNode output", E);
    const T = B - d;
    M.attr("transform", `translate(${T}, ${l})`);
    const j = l + E.height + dt;
    v.length > 0 && pt(s, v, $, B, j, a, n, C, !1);
    const F = v.length, z = E.height + dt + C * Math.max(F, 1) - (F > 0 ? ut * 2 : 0);
    l += z, $++;
  }) : pt(s, c, $, B, l, a, n, C, !0);
  let b = s.node()?.getBBox();
  if (!b) throw new Error("bbox not found");
  if (w.debug("bounds", b), m) {
    if (s.append("text").text(m).attr("x", b.width / 2 - h).attr("font-size", "4ex").attr("font-weight", "bold").attr("y", 20), b = s.node()?.getBBox(), !b) throw new Error("bbox not found");
    w.debug("bounds after title", b);
  }
  const [I] = Wt(n.fontSize), R = (I ?? 16) * 2, P = (I ?? 16) * 0.5 + 20, H = s.append("g").attr("class", "lineWrapper");
  H.append("line").attr("x1", B).attr("y1", u - R).attr("x2", B).attr("y2", b.y + b.height + P).attr("stroke-width", 4).attr("stroke", "black").attr("marker-end", "url(#arrowhead)"), H.lower(), yt(void 0, s, n.timeline?.padding ?? 50, n.timeline?.useMaxWidth ?? !1);
}, "draw"), pt = /* @__PURE__ */ o(function(e, t, i, r, n, h, s, c, m) {
  for (const f of t) {
    const y = {
      descr: f.task,
      section: i,
      number: i,
      width: Q,
      padding: V,
      maxHeight: h
    };
    w.debug("taskNode", y);
    const a = e.append("g").attr("class", "taskWrapper"), p = L.drawNode(a, y, i, s), l = p.height;
    w.debug("taskHeight after draw", l);
    const u = r - At - p.width;
    if (a.attr("transform", `translate(${u}, ${n})`), h = Math.max(h, l), f.events && f.events.length > 0) {
      const g = n, d = r + Dt;
      he(e, f.events, i, r, d, g, s);
    }
    n = n + c, m && !s.timeline?.disableMulticolor && i++;
  }
}, "drawTasks"), he = /* @__PURE__ */ o(function(e, t, i, r, n, h, s) {
  let c = h;
  for (const m of t) {
    const f = {
      descr: m,
      section: i,
      number: i,
      width: st,
      padding: V,
      maxHeight: 0
    };
    w.debug("eventNode", f);
    const y = e.append("g").attr("class", "eventWrapper"), a = L.drawNode(y, f, i, s).height;
    y.attr("transform", `translate(${n}, ${c})`);
    const p = e.append("g").attr("class", "lineWrapper"), l = c + a / 2;
    p.append("line").attr("x1", r).attr("y1", l).attr("x2", n).attr("y2", l).attr("stroke-width", 2).attr("stroke", "black").attr("marker-end", "url(#arrowhead)").attr("stroke-dasharray", "5,5"), c = c + a + Lt;
  }
  return c - h;
}, "drawEvents"), de = {
  setConf: /* @__PURE__ */ o(() => {
  }, "setConf"),
  draw: le
}, ue = /* @__PURE__ */ o((e) => {
  const { theme: t } = gt(), i = t?.includes("dark"), r = Bt(t, e.borderColorArray), n = e.svgId?.replace(/^#/, "") ?? "", h = n ? `url(#${n}-drop-shadow)` : e.dropShadow ?? "none";
  let s = "";
  for (let c = 0; c < et(e.THEME_COLOR_LIMIT); c++) {
    const m = `${17 - 3 * c}`, f = r ? e.borderColorArray[c % e.borderColorArray.length] : void 0, y = f ?? e.mainBkg, a = f ?? e.nodeBorder;
    s += `
    .section-${c - 1} rect,
    .section-${c - 1} path,
    .section-${c - 1} circle {
      fill: ${i && r ? e.mainBkg : y};
      stroke: ${a};
      stroke-width: ${e.strokeWidth};
      filter: ${h};
    }

    .section-${c - 1} text {
      fill: ${e.nodeBorder};
      font-weight: ${e.fontWeight}
    }

    .node-icon-${c - 1} {
      font-size: 40px;
      color: ${e["cScaleLabel" + c]};
    }

    .section-edge-${c - 1} {
      stroke: ${e["cScale" + c]};
    }

    .edge-depth-${c - 1} {
      stroke-width: ${m};
    }

    .section-${c - 1} line {
      stroke: ${e["cScaleInv" + c]};
      stroke-width: 3;
    }

    .lineWrapper line {
      stroke: ${e.nodeBorder};
      stroke-width:${e.strokeWidth}
    }

    .disabled,
    .disabled circle,
    .disabled text {
      fill: ${e.tertiaryColor ?? "lightgray"};
    }

    .disabled text {
      fill: ${e.clusterBorder ?? "#efefef"};
    }
    `;
  }
  return s;
}, "genReduxSections"), pe = /* @__PURE__ */ o((e) => {
  let t = "";
  const i = et(e.THEME_COLOR_LIMIT);
  for (let r = 0; r < i; r++)
    e["lineColor" + r] = e["lineColor" + r] ?? e["cScaleInv" + r], Ot(e["lineColor" + r]) ? e["lineColor" + r] = Nt(e["lineColor" + r], 20) : e["lineColor" + r] = Rt(e["lineColor" + r], 20);
  for (let r = 0; r < i; r++) {
    const n = "" + (17 - 3 * r);
    t += `
    .section-${r - 1} rect, .section-${r - 1} path, .section-${r - 1} circle, .section-${r - 1} path  {
      fill: ${e["cScale" + r]};
    }
    .section-${r - 1} text {
     fill: ${e["cScaleLabel" + r]};
    }
    .node-icon-${r - 1} {
      font-size: 40px;
      color: ${e["cScaleLabel" + r]};
    }
    .section-edge-${r - 1}{
      stroke: ${e["cScale" + r]};
    }
    .edge-depth-${r - 1}{
      stroke-width: ${n};
    }
    .section-${r - 1} line {
      stroke: ${e["cScaleInv" + r]} ;
      stroke-width: 3;
    }

    .lineWrapper line{
      stroke: ${e["cScaleLabel" + r]} ;
    }

    .disabled, .disabled circle, .disabled text {
      fill: ${e.tertiaryColor ?? "lightgray"};
    }
    .disabled text {
      fill: ${e.clusterBorder ?? "#efefef"};
    }
    `;
  }
  return t;
}, "genSections"), ye = {
  db: mt,
  renderer: {
    setConf: /* @__PURE__ */ o(() => {
    }, "setConf"),
    draw: /* @__PURE__ */ o((e, t, i, r) => (r?.db?.getDirection?.() ?? "LR") === "TD" ? de.draw(e, t, i, r) : ae.draw(e, t, i, r), "draw")
  },
  parser: zt,
  styles: /* @__PURE__ */ o((e) => {
    const { theme: t } = gt(), i = t?.includes("redux"), r = t === "neutral", n = e.svgId?.replace(/^#/, "") ?? "";
    let h = "";
    if (e.useGradient && n && e.THEME_COLOR_LIMIT && !r) {
      const s = et(e.THEME_COLOR_LIMIT);
      for (let c = 0; c < s; c++) h += `
      .section-${c - 1}[data-look="neo"] rect,
      .section-${c - 1}[data-look="neo"] path,
      .section-${c - 1}[data-look="neo"] circle {
        fill: ${e.mainBkg};
        stroke: url(#${n}-gradient);
        stroke-width: 2;
      }
      .section-${c - 1}[data-look="neo"] line {
        stroke: url(#${n}-gradient);
        stroke-width: 2;
      }`;
    }
    return `
  .edge {
    stroke-width: 3;
  }
  ${i ? ue(e) : pe(e)}
  ${h}
  .section-root rect, .section-root path, .section-root circle  {
    fill: ${e.git0};
  }
  .section-root text {
    fill: ${e.gitBranchLabel0};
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
  .eventWrapper  {
   filter: brightness(120%);
  }
`;
  }, "getStyles")
};
export {
  ye as diagram
};
