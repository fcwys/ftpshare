import { t as yt } from "./chunk-5VM5RSS4-Cni2Ogq2-C2MPKAjG.js";
import { n as a, R as Q, u as H, a8 as ft, aE as mt, aF as bt, aG as _t, aB as kt, J as X, H as U, l as St, t as Et, ay as Dt, az as at, aA as ct } from "./engine-Cqwba5Lg.js";
var Z = (function() {
  var e = /* @__PURE__ */ a(function(t, r, o, n) {
    for (o = o || {}, n = t.length; n--; o[t[n]] = r) ;
    return o;
  }, "o"), u = [1, 4], p = [1, 13], i = [1, 12], g = [1, 15], m = [1, 16], k = [1, 20], l = [1, 19], N = [
    6,
    7,
    8
  ], O = [1, 26], h = [1, 24], R = [1, 25], S = [
    6,
    7,
    11
  ], A = [1, 31], x = [
    6,
    7,
    11,
    24
  ], y = [
    1,
    6,
    13,
    16,
    17,
    20,
    23
  ], v = [1, 35], w = [1, 36], I = [
    1,
    6,
    7,
    11,
    13,
    16,
    17,
    20,
    23
  ], B = [1, 38], M = {
    trace: /* @__PURE__ */ a(function() {
    }, "trace"),
    yy: {},
    symbols_: {
      error: 2,
      start: 3,
      mindMap: 4,
      spaceLines: 5,
      SPACELINE: 6,
      NL: 7,
      KANBAN: 8,
      document: 9,
      stop: 10,
      EOF: 11,
      statement: 12,
      SPACELIST: 13,
      node: 14,
      shapeData: 15,
      ICON: 16,
      CLASS: 17,
      nodeWithId: 18,
      nodeWithoutId: 19,
      NODE_DSTART: 20,
      NODE_DESCR: 21,
      NODE_DEND: 22,
      NODE_ID: 23,
      SHAPE_DATA: 24,
      $accept: 0,
      $end: 1
    },
    terminals_: {
      2: "error",
      6: "SPACELINE",
      7: "NL",
      8: "KANBAN",
      11: "EOF",
      13: "SPACELIST",
      16: "ICON",
      17: "CLASS",
      20: "NODE_DSTART",
      21: "NODE_DESCR",
      22: "NODE_DEND",
      23: "NODE_ID",
      24: "SHAPE_DATA"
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
      [12, 3],
      [12, 2],
      [12, 2],
      [12, 2],
      [12, 1],
      [12, 2],
      [12, 1],
      [12, 1],
      [12, 1],
      [12, 1],
      [14, 1],
      [14, 1],
      [19, 3],
      [18, 1],
      [18, 4],
      [15, 2],
      [15, 1]
    ],
    performAction: /* @__PURE__ */ a(function(t, r, o, n, d, s, j) {
      var c = s.length - 1;
      switch (d) {
        case 6:
        case 7:
          return n;
        case 8:
          n.getLogger().trace("Stop NL ");
          break;
        case 9:
          n.getLogger().trace("Stop EOF ");
          break;
        case 11:
          n.getLogger().trace("Stop NL2 ");
          break;
        case 12:
          n.getLogger().trace("Stop EOF2 ");
          break;
        case 15:
          n.getLogger().info("Node: ", s[c - 1].id), n.addNode(s[c - 2].length, s[c - 1].id, s[c - 1].descr, s[c - 1].type, s[c]);
          break;
        case 16:
          n.getLogger().info("Node: ", s[c].id), n.addNode(s[c - 1].length, s[c].id, s[c].descr, s[c].type);
          break;
        case 17:
          n.getLogger().trace("Icon: ", s[c]), n.decorateNode({ icon: s[c] });
          break;
        case 18:
        case 23:
          n.decorateNode({ class: s[c] });
          break;
        case 19:
          n.getLogger().trace("SPACELIST");
          break;
        case 20:
          n.getLogger().trace("Node: ", s[c - 1].id), n.addNode(0, s[c - 1].id, s[c - 1].descr, s[c - 1].type, s[c]);
          break;
        case 21:
          n.getLogger().trace("Node: ", s[c].id), n.addNode(0, s[c].id, s[c].descr, s[c].type);
          break;
        case 22:
          n.decorateNode({ icon: s[c] });
          break;
        case 27:
          n.getLogger().trace("node found ..", s[c - 2]), this.$ = {
            id: s[c - 1],
            descr: s[c - 1],
            type: n.getType(s[c - 2], s[c])
          };
          break;
        case 28:
          this.$ = {
            id: s[c],
            descr: s[c],
            type: 0
          };
          break;
        case 29:
          n.getLogger().trace("node found ..", s[c - 3]), this.$ = {
            id: s[c - 3],
            descr: s[c - 1],
            type: n.getType(s[c - 2], s[c])
          };
          break;
        case 30:
          this.$ = s[c - 1] + s[c];
          break;
        case 31:
          this.$ = s[c];
      }
    }, "anonymous"),
    table: [
      {
        3: 1,
        4: 2,
        5: 3,
        6: [1, 5],
        8: u
      },
      { 1: [3] },
      { 1: [2, 1] },
      {
        4: 6,
        6: [1, 7],
        7: [1, 8],
        8: u
      },
      {
        6: p,
        7: [1, 10],
        9: 9,
        12: 11,
        13: i,
        14: 14,
        16: g,
        17: m,
        18: 17,
        19: 18,
        20: k,
        23: l
      },
      e(N, [2, 3]),
      { 1: [2, 2] },
      e(N, [2, 4]),
      e(N, [2, 5]),
      {
        1: [2, 6],
        6: p,
        12: 21,
        13: i,
        14: 14,
        16: g,
        17: m,
        18: 17,
        19: 18,
        20: k,
        23: l
      },
      {
        6: p,
        9: 22,
        12: 11,
        13: i,
        14: 14,
        16: g,
        17: m,
        18: 17,
        19: 18,
        20: k,
        23: l
      },
      {
        6: O,
        7: h,
        10: 23,
        11: R
      },
      e(S, [2, 24], {
        18: 17,
        19: 18,
        14: 27,
        16: [1, 28],
        17: [1, 29],
        20: k,
        23: l
      }),
      e(S, [2, 19]),
      e(S, [2, 21], {
        15: 30,
        24: A
      }),
      e(S, [2, 22]),
      e(S, [2, 23]),
      e(x, [2, 25]),
      e(x, [2, 26]),
      e(x, [2, 28], { 20: [1, 32] }),
      { 21: [1, 33] },
      {
        6: O,
        7: h,
        10: 34,
        11: R
      },
      {
        1: [2, 7],
        6: p,
        12: 21,
        13: i,
        14: 14,
        16: g,
        17: m,
        18: 17,
        19: 18,
        20: k,
        23: l
      },
      e(y, [2, 14], {
        7: v,
        11: w
      }),
      e(I, [2, 8]),
      e(I, [2, 9]),
      e(I, [2, 10]),
      e(S, [2, 16], {
        15: 37,
        24: A
      }),
      e(S, [2, 17]),
      e(S, [2, 18]),
      e(S, [2, 20], { 24: B }),
      e(x, [2, 31]),
      { 21: [1, 39] },
      { 22: [1, 40] },
      e(y, [2, 13], {
        7: v,
        11: w
      }),
      e(I, [2, 11]),
      e(I, [2, 12]),
      e(S, [2, 15], { 24: B }),
      e(x, [2, 30]),
      { 22: [1, 41] },
      e(x, [2, 27]),
      e(x, [2, 29])
    ],
    defaultActions: {
      2: [2, 1],
      6: [2, 2]
    },
    parseError: /* @__PURE__ */ a(function(t, r) {
      if (r.recoverable) this.trace(t);
      else {
        var o = new Error(t);
        throw o.hash = r, o;
      }
    }, "parseError"),
    parse: /* @__PURE__ */ a(function(t) {
      var r = this, o = [0], n = [], d = [null], s = [], j = this.table, c = "", F = 0, it = 0, ht = 0, ut = 2, nt = 1, gt = s.slice.call(arguments, 1), b = Object.create(this.lexer), $ = { yy: {} };
      for (var z in this.yy) Object.prototype.hasOwnProperty.call(this.yy, z) && ($.yy[z] = this.yy[z]);
      b.setInput(t, $.yy), $.yy.lexer = b, $.yy.parser = this, typeof b.yylloc > "u" && (b.yylloc = {});
      var J = b.yylloc;
      s.push(J);
      var dt = b.options && b.options.ranges;
      typeof $.yy.parseError == "function" ? this.parseError = $.yy.parseError : this.parseError = Object.getPrototypeOf(this).parseError;
      function pt(D) {
        o.length = o.length - 2 * D, d.length = d.length - D, s.length = s.length - D;
      }
      a(pt, "popStack");
      function rt() {
        var D = n.pop() || b.lex() || nt;
        return typeof D != "number" && (D instanceof Array && (n = D, D = n.pop()), D = r.symbols_[D] || D), D;
      }
      a(rt, "lex");
      for (var _, V, T, E, Y, P = {}, W, C, ot, K; ; ) {
        if (T = o[o.length - 1], this.defaultActions[T] ? E = this.defaultActions[T] : ((_ === null || typeof _ > "u") && (_ = rt()), E = j[T] && j[T][_]), typeof E > "u" || !E.length || !E[0]) {
          var q = "";
          K = [];
          for (W in j[T]) this.terminals_[W] && W > ut && K.push("'" + this.terminals_[W] + "'");
          b.showPosition ? q = "Parse error on line " + (F + 1) + `:
` + b.showPosition() + `
Expecting ` + K.join(", ") + ", got '" + (this.terminals_[_] || _) + "'" : q = "Parse error on line " + (F + 1) + ": Unexpected " + (_ == nt ? "end of input" : "'" + (this.terminals_[_] || _) + "'"), this.parseError(q, {
            text: b.match,
            token: this.terminals_[_] || _,
            line: b.yylineno,
            loc: J,
            expected: K
          });
        }
        if (E[0] instanceof Array && E.length > 1) throw new Error("Parse Error: multiple actions possible at state: " + T + ", token: " + _);
        switch (E[0]) {
          case 1:
            o.push(_), d.push(b.yytext), s.push(b.yylloc), o.push(E[1]), _ = null, V ? (_ = V, V = null) : (it = b.yyleng, c = b.yytext, F = b.yylineno, J = b.yylloc, ht > 0);
            break;
          case 2:
            if (C = this.productions_[E[1]][1], P.$ = d[d.length - C], P._$ = {
              first_line: s[s.length - (C || 1)].first_line,
              last_line: s[s.length - 1].last_line,
              first_column: s[s.length - (C || 1)].first_column,
              last_column: s[s.length - 1].last_column
            }, dt && (P._$.range = [s[s.length - (C || 1)].range[0], s[s.length - 1].range[1]]), Y = this.performAction.apply(P, [
              c,
              it,
              F,
              $.yy,
              E[1],
              d,
              s
            ].concat(gt)), typeof Y < "u") return Y;
            C && (o = o.slice(0, -1 * C * 2), d = d.slice(0, -1 * C), s = s.slice(0, -1 * C)), o.push(this.productions_[E[1]][0]), d.push(P.$), s.push(P._$), ot = j[o[o.length - 2]][o[o.length - 1]], o.push(ot);
            break;
          case 3:
            return !0;
        }
      }
      return !0;
    }, "parse")
  };
  M.lexer = /* @__PURE__ */ (function() {
    return {
      EOF: 1,
      parseError: /* @__PURE__ */ a(function(t, r) {
        if (this.yy.parser) this.yy.parser.parseError(t, r);
        else throw new Error(t);
      }, "parseError"),
      setInput: /* @__PURE__ */ a(function(t, r) {
        return this.yy = r || this.yy || {}, this._input = t, this._more = this._backtrack = this.done = !1, this.yylineno = this.yyleng = 0, this.yytext = this.matched = this.match = "", this.conditionStack = ["INITIAL"], this.yylloc = {
          first_line: 1,
          first_column: 0,
          last_line: 1,
          last_column: 0
        }, this.options.ranges && (this.yylloc.range = [0, 0]), this.offset = 0, this;
      }, "setInput"),
      input: /* @__PURE__ */ a(function() {
        var t = this._input[0];
        return this.yytext += t, this.yyleng++, this.offset++, this.match += t, this.matched += t, t.match(/(?:\r\n?|\n).*/g) ? (this.yylineno++, this.yylloc.last_line++) : this.yylloc.last_column++, this.options.ranges && this.yylloc.range[1]++, this._input = this._input.slice(1), t;
      }, "input"),
      unput: /* @__PURE__ */ a(function(t) {
        var r = t.length, o = t.split(/(?:\r\n?|\n)/g);
        this._input = t + this._input, this.yytext = this.yytext.substr(0, this.yytext.length - r), this.offset -= r;
        var n = this.match.split(/(?:\r\n?|\n)/g);
        this.match = this.match.substr(0, this.match.length - 1), this.matched = this.matched.substr(0, this.matched.length - 1), o.length - 1 && (this.yylineno -= o.length - 1);
        var d = this.yylloc.range;
        return this.yylloc = {
          first_line: this.yylloc.first_line,
          last_line: this.yylineno + 1,
          first_column: this.yylloc.first_column,
          last_column: o ? (o.length === n.length ? this.yylloc.first_column : 0) + n[n.length - o.length].length - o[0].length : this.yylloc.first_column - r
        }, this.options.ranges && (this.yylloc.range = [d[0], d[0] + this.yyleng - r]), this.yyleng = this.yytext.length, this;
      }, "unput"),
      more: /* @__PURE__ */ a(function() {
        return this._more = !0, this;
      }, "more"),
      reject: /* @__PURE__ */ a(function() {
        if (this.options.backtrack_lexer) this._backtrack = !0;
        else return this.parseError("Lexical error on line " + (this.yylineno + 1) + `. You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).
` + this.showPosition(), {
          text: "",
          token: null,
          line: this.yylineno
        });
        return this;
      }, "reject"),
      less: /* @__PURE__ */ a(function(t) {
        this.unput(this.match.slice(t));
      }, "less"),
      pastInput: /* @__PURE__ */ a(function() {
        var t = this.matched.substr(0, this.matched.length - this.match.length);
        return (t.length > 20 ? "..." : "") + t.substr(-20).replace(/\n/g, "");
      }, "pastInput"),
      upcomingInput: /* @__PURE__ */ a(function() {
        var t = this.match;
        return t.length < 20 && (t += this._input.substr(0, 20 - t.length)), (t.substr(0, 20) + (t.length > 20 ? "..." : "")).replace(/\n/g, "");
      }, "upcomingInput"),
      showPosition: /* @__PURE__ */ a(function() {
        var t = this.pastInput(), r = new Array(t.length + 1).join("-");
        return t + this.upcomingInput() + `
` + r + "^";
      }, "showPosition"),
      test_match: /* @__PURE__ */ a(function(t, r) {
        var o, n, d;
        if (this.options.backtrack_lexer && (d = {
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
        }, this.options.ranges && (d.yylloc.range = this.yylloc.range.slice(0))), n = t[0].match(/(?:\r\n?|\n).*/g), n && (this.yylineno += n.length), this.yylloc = {
          first_line: this.yylloc.last_line,
          last_line: this.yylineno + 1,
          first_column: this.yylloc.last_column,
          last_column: n ? n[n.length - 1].length - n[n.length - 1].match(/\r?\n?/)[0].length : this.yylloc.last_column + t[0].length
        }, this.yytext += t[0], this.match += t[0], this.matches = t, this.yyleng = this.yytext.length, this.options.ranges && (this.yylloc.range = [this.offset, this.offset += this.yyleng]), this._more = !1, this._backtrack = !1, this._input = this._input.slice(t[0].length), this.matched += t[0], o = this.performAction.call(this, this.yy, this, r, this.conditionStack[this.conditionStack.length - 1]), this.done && this._input && (this.done = !1), o) return o;
        if (this._backtrack) {
          for (var s in d) this[s] = d[s];
          return !1;
        }
        return !1;
      }, "test_match"),
      next: /* @__PURE__ */ a(function() {
        if (this.done) return this.EOF;
        this._input || (this.done = !0);
        var t, r, o, n;
        this._more || (this.yytext = "", this.match = "");
        for (var d = this._currentRules(), s = 0; s < d.length; s++)
          if (o = this._input.match(this.rules[d[s]]), o && (!r || o[0].length > r[0].length)) {
            if (r = o, n = s, this.options.backtrack_lexer) {
              if (t = this.test_match(o, d[s]), t !== !1) return t;
              if (this._backtrack) {
                r = !1;
                continue;
              } else return !1;
            } else if (!this.options.flex) break;
          }
        return r ? (t = this.test_match(r, d[n]), t !== !1 ? t : !1) : this._input === "" ? this.EOF : this.parseError("Lexical error on line " + (this.yylineno + 1) + `. Unrecognized text.
` + this.showPosition(), {
          text: "",
          token: null,
          line: this.yylineno
        });
      }, "next"),
      lex: /* @__PURE__ */ a(function() {
        var t = this.next();
        return t || this.lex();
      }, "lex"),
      begin: /* @__PURE__ */ a(function(t) {
        this.conditionStack.push(t);
      }, "begin"),
      popState: /* @__PURE__ */ a(function() {
        return this.conditionStack.length - 1 > 0 ? this.conditionStack.pop() : this.conditionStack[0];
      }, "popState"),
      _currentRules: /* @__PURE__ */ a(function() {
        return this.conditionStack.length && this.conditionStack[this.conditionStack.length - 1] ? this.conditions[this.conditionStack[this.conditionStack.length - 1]].rules : this.conditions.INITIAL.rules;
      }, "_currentRules"),
      topState: /* @__PURE__ */ a(function(t) {
        return t = this.conditionStack.length - 1 - Math.abs(t || 0), t >= 0 ? this.conditionStack[t] : "INITIAL";
      }, "topState"),
      pushState: /* @__PURE__ */ a(function(t) {
        this.begin(t);
      }, "pushState"),
      stateStackSize: /* @__PURE__ */ a(function() {
        return this.conditionStack.length;
      }, "stateStackSize"),
      options: { "case-insensitive": !0 },
      performAction: /* @__PURE__ */ a(function(t, r, o, n) {
        switch (o) {
          case 0:
            return this.pushState("shapeData"), r.yytext = "", 24;
          case 1:
            return this.pushState("shapeDataStr"), 24;
          case 2:
            return this.popState(), 24;
          case 3:
            return r.yytext = r.yytext.replace(/\n\s*/g, "<br/>"), 24;
          case 4:
            return 24;
          case 5:
            this.popState();
            break;
          case 6:
            return t.getLogger().trace("Found comment", r.yytext), 6;
          case 7:
            return 8;
          case 8:
            this.begin("CLASS");
            break;
          case 9:
            return this.popState(), 17;
          case 10:
            this.popState();
            break;
          case 11:
            t.getLogger().trace("Begin icon"), this.begin("ICON");
            break;
          case 12:
            return t.getLogger().trace("SPACELINE"), 6;
          case 13:
            return 7;
          case 14:
            return 16;
          case 15:
            t.getLogger().trace("end icon"), this.popState();
            break;
          case 16:
            return t.getLogger().trace("Exploding node"), this.begin("NODE"), 20;
          case 17:
            return t.getLogger().trace("Cloud"), this.begin("NODE"), 20;
          case 18:
            return t.getLogger().trace("Explosion Bang"), this.begin("NODE"), 20;
          case 19:
            return t.getLogger().trace("Cloud Bang"), this.begin("NODE"), 20;
          case 20:
            return this.begin("NODE"), 20;
          case 21:
            return this.begin("NODE"), 20;
          case 22:
            return this.begin("NODE"), 20;
          case 23:
            return this.begin("NODE"), 20;
          case 24:
            return 13;
          case 25:
            return 23;
          case 26:
            return 11;
          case 27:
            this.begin("NSTR2");
            break;
          case 28:
            return "NODE_DESCR";
          case 29:
            this.popState();
            break;
          case 30:
            t.getLogger().trace("Starting NSTR"), this.begin("NSTR");
            break;
          case 31:
            return t.getLogger().trace("description:", r.yytext), "NODE_DESCR";
          case 32:
            this.popState();
            break;
          case 33:
            return this.popState(), t.getLogger().trace("node end ))"), "NODE_DEND";
          case 34:
            return this.popState(), t.getLogger().trace("node end )"), "NODE_DEND";
          case 35:
            return this.popState(), t.getLogger().trace("node end ...", r.yytext), "NODE_DEND";
          case 36:
            return this.popState(), t.getLogger().trace("node end (("), "NODE_DEND";
          case 37:
            return this.popState(), t.getLogger().trace("node end (-"), "NODE_DEND";
          case 38:
            return this.popState(), t.getLogger().trace("node end (-"), "NODE_DEND";
          case 39:
            return this.popState(), t.getLogger().trace("node end (("), "NODE_DEND";
          case 40:
            return this.popState(), t.getLogger().trace("node end (("), "NODE_DEND";
          case 41:
            return t.getLogger().trace("Long description:", r.yytext), 21;
          case 42:
            return t.getLogger().trace("Long description:", r.yytext), 21;
        }
      }, "anonymous"),
      rules: [
        /^(?:@\{)/i,
        /^(?:["])/i,
        /^(?:["])/i,
        /^(?:[^\"]+)/i,
        /^(?:[^}^"]+)/i,
        /^(?:\})/i,
        /^(?:\s*%%.*)/i,
        /^(?:kanban\b)/i,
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
        /^(?:[^\(\[\n\)\{\}@]+)/i,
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
        shapeDataEndBracket: {
          rules: [],
          inclusive: !1
        },
        shapeDataStr: {
          rules: [2, 3],
          inclusive: !1
        },
        shapeData: {
          rules: [
            1,
            4,
            5
          ],
          inclusive: !1
        },
        CLASS: {
          rules: [9, 10],
          inclusive: !1
        },
        ICON: {
          rules: [14, 15],
          inclusive: !1
        },
        NSTR2: {
          rules: [28, 29],
          inclusive: !1
        },
        NSTR: {
          rules: [31, 32],
          inclusive: !1
        },
        NODE: {
          rules: [
            27,
            30,
            33,
            34,
            35,
            36,
            37,
            38,
            39,
            40,
            41,
            42
          ],
          inclusive: !1
        },
        INITIAL: {
          rules: [
            0,
            6,
            7,
            8,
            11,
            12,
            13,
            16,
            17,
            18,
            19,
            20,
            21,
            22,
            23,
            24,
            25,
            26
          ],
          inclusive: !0
        }
      }
    };
  })();
  function G() {
    this.yy = {};
  }
  return a(G, "Parser"), G.prototype = M, M.Parser = G, new G();
})();
Z.parser = Z;
var Lt = Z, L = [], st = [], tt = 0, et = {}, Nt = /* @__PURE__ */ a(() => {
  L = [], st = [], tt = 0, et = {};
}, "clear"), xt = /* @__PURE__ */ a((e) => {
  if (L.length === 0) return null;
  const u = L[0].level;
  let p = null;
  for (let i = L.length - 1; i >= 0; i--)
    if (L[i].level === u && !p && (p = L[i]), L[i].level < u) throw new Error('Items without section detected, found section ("' + L[i].label + '")');
  return e === p?.level ? null : p;
}, "getSection"), lt = /* @__PURE__ */ a(function() {
  return st;
}, "getSections"), Ot = /* @__PURE__ */ a(function() {
  const e = [], u = [], p = lt(), i = H();
  for (const g of p) {
    const m = {
      id: g.id,
      label: U(g.label ?? "", i),
      labelType: "markdown",
      isGroup: !0,
      ticket: g.ticket,
      shape: "kanbanSection",
      level: g.level,
      look: i.look
    };
    u.push(m);
    const k = L.filter((l) => l.parentId === g.id);
    for (const l of k) {
      const N = {
        id: l.id,
        parentId: g.id,
        label: U(l.label ?? "", i),
        labelType: "markdown",
        isGroup: !1,
        ticket: l?.ticket,
        priority: l?.priority,
        assigned: l?.assigned,
        icon: l?.icon,
        shape: "kanbanItem",
        level: l.level,
        rx: 5,
        ry: 5,
        cssStyles: ["text-align: left"]
      };
      u.push(N);
    }
  }
  return {
    nodes: u,
    edges: e,
    other: {},
    config: H()
  };
}, "getData"), Ct = /* @__PURE__ */ a((e, u, p, i, g) => {
  const m = H();
  let k = m.mindmap?.padding ?? X.mindmap.padding;
  switch (i) {
    case f.ROUNDED_RECT:
    case f.RECT:
    case f.HEXAGON:
      k *= 2;
  }
  const l = {
    id: U(u, m) || "kbn" + tt++,
    level: e,
    label: U(p, m),
    width: m.mindmap?.maxNodeWidth ?? X.mindmap.maxNodeWidth,
    padding: k,
    isGroup: !1
  };
  if (g !== void 0) {
    let O;
    g.includes(`
`) ? O = g + `
` : O = `{
` + g + `
}`;
    const h = St(O, { schema: Et });
    if (h.shape && (h.shape !== h.shape.toLowerCase() || h.shape.includes("_"))) throw new Error(`No such shape: ${h.shape}. Shape names should be lowercase.`);
    h?.shape && h.shape === "kanbanItem" && (l.shape = h?.shape), h?.label && (l.label = h?.label), h?.icon && (l.icon = h?.icon.toString()), h?.assigned && (l.assigned = h?.assigned.toString()), h?.ticket && (l.ticket = h?.ticket.toString()), h?.priority && (l.priority = h?.priority);
  }
  const N = xt(e);
  N ? l.parentId = N.id || "kbn" + tt++ : st.push(l), L.push(l);
}, "addNode"), f = {
  DEFAULT: 0,
  NO_BORDER: 0,
  ROUNDED_RECT: 1,
  RECT: 2,
  CIRCLE: 3,
  CLOUD: 4,
  BANG: 5,
  HEXAGON: 6
}, vt = {
  clear: Nt,
  addNode: Ct,
  getSections: lt,
  getData: Ot,
  nodeType: f,
  getType: /* @__PURE__ */ a((e, u) => {
    switch (Q.debug("In get type", e, u), e) {
      case "[":
        return f.RECT;
      case "(":
        return u === ")" ? f.ROUNDED_RECT : f.CLOUD;
      case "((":
        return f.CIRCLE;
      case ")":
        return f.CLOUD;
      case "))":
        return f.BANG;
      case "{{":
        return f.HEXAGON;
      default:
        return f.DEFAULT;
    }
  }, "getType"),
  setElementForId: /* @__PURE__ */ a((e, u) => {
    et[e] = u;
  }, "setElementForId"),
  decorateNode: /* @__PURE__ */ a((e) => {
    if (!e) return;
    const u = H(), p = L[L.length - 1];
    e.icon && (p.icon = U(e.icon, u)), e.class && (p.cssClasses = U(e.class, u));
  }, "decorateNode"),
  type2Str: /* @__PURE__ */ a((e) => {
    switch (e) {
      case f.DEFAULT:
        return "no-border";
      case f.RECT:
        return "rect";
      case f.ROUNDED_RECT:
        return "rounded-rect";
      case f.CIRCLE:
        return "circle";
      case f.CLOUD:
        return "cloud";
      case f.BANG:
        return "bang";
      case f.HEXAGON:
        return "hexgon";
      default:
        return "no-border";
    }
  }, "type2Str"),
  getLogger: /* @__PURE__ */ a(() => Q, "getLogger"),
  getElementById: /* @__PURE__ */ a((e) => et[e], "getElementById")
}, wt = { draw: /* @__PURE__ */ a(async (e, u, p, i) => {
  Q.debug(`Rendering kanban diagram
` + e);
  const g = i.db.getData(), m = H();
  m.htmlLabels = !1;
  const k = ft(u);
  for (const y of g.nodes) y.domId = `${u}-${y.id}`;
  const l = k.append("g");
  l.attr("class", "sections");
  const N = k.append("g");
  N.attr("class", "items");
  const O = g.nodes.filter((y) => y.isGroup);
  let h = 0;
  const R = 10, S = [];
  let A = 25;
  for (const y of O) {
    const v = m?.kanban?.sectionWidth || 200;
    h = h + 1, y.x = v * h + (h - 1) * R / 2, y.width = v, y.y = 0, y.height = v * 3, y.rx = 5, y.ry = 5, y.cssClasses = y.cssClasses + " section-" + h;
    const w = await mt(l, y);
    A = Math.max(A, w?.labelBBox?.height), S.push(w);
  }
  let x = 0;
  for (const y of O) {
    const v = S[x];
    x = x + 1;
    const w = m?.kanban?.sectionWidth || 200, I = -w * 3 / 2 + A;
    let B = I;
    const M = g.nodes.filter((r) => r.parentId === y.id);
    for (const r of M) {
      if (r.isGroup) throw new Error("Groups within groups are not allowed in Kanban diagrams");
      r.x = y.x, r.width = w - 1.5 * R;
      const o = (await bt(N, r, { config: m })).node().getBBox();
      r.y = B + o.height / 2, await _t(r), B = r.y + o.height / 2 + R / 2;
    }
    const G = v.cluster.select("rect"), t = Math.max(B - I + 30, 50) + (A - 25);
    G.attr("height", t);
  }
  kt(void 0, k, m.mindmap?.padding ?? X.kanban.padding, m.mindmap?.useMaxWidth ?? X.kanban.useMaxWidth);
}, "draw") }, It = /* @__PURE__ */ a((e) => {
  let u = "";
  for (let i = 0; i < e.THEME_COLOR_LIMIT; i++)
    e["lineColor" + i] = e["lineColor" + i] || e["cScaleInv" + i], Dt(e["lineColor" + i]) ? e["lineColor" + i] = at(e["lineColor" + i], 20) : e["lineColor" + i] = ct(e["lineColor" + i], 20);
  const p = /* @__PURE__ */ a((i, g) => e.darkMode ? ct(i, g) : at(i, g), "adjuster");
  for (let i = 0; i < e.THEME_COLOR_LIMIT; i++) {
    const g = "" + (17 - 3 * i);
    u += `
    .section-${i - 1} rect, .section-${i - 1} path, .section-${i - 1} circle, .section-${i - 1} polygon, .section-${i - 1} path  {
      fill: ${p(e["cScale" + i], 10)};
      stroke: ${p(e["cScale" + i], 10)};

    }
    .section-${i - 1} text {
     fill: ${e["cScaleLabel" + i]};
    }
    .node-icon-${i - 1} {
      font-size: 40px;
      color: ${e["cScaleLabel" + i]};
    }
    .section-edge-${i - 1}{
      stroke: ${e["cScale" + i]};
    }
    .edge-depth-${i - 1}{
      stroke-width: ${g};
    }
    .section-${i - 1} line {
      stroke: ${e["cScaleInv" + i]} ;
      stroke-width: 3;
    }

    .disabled, .disabled circle, .disabled text {
      fill: lightgray;
    }
    .disabled text {
      fill: #efefef;
    }

  .node rect,
  .node circle,
  .node ellipse,
  .node polygon,
  .node path {
    fill: ${e.background};
    stroke: ${e.nodeBorder};
    stroke-width: 1px;
  }

  .kanban-ticket-link {
    fill: ${e.background};
    stroke: ${e.nodeBorder};
    text-decoration: underline;
  }
    `;
  }
  return u;
}, "genSections"), Tt = {
  db: vt,
  renderer: wt,
  parser: Lt,
  styles: /* @__PURE__ */ a((e) => `
  .edge {
    stroke-width: 3;
  }
  ${It(e)}
  .section-root rect, .section-root path, .section-root circle, .section-root polygon  {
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
  .cluster-label, .label {
    color: ${e.textColor};
    fill: ${e.textColor};
    }
  .kanban-label {
    dy: 1em;
    alignment-baseline: middle;
    text-anchor: middle;
    dominant-baseline: middle;
    text-align: center;
  }
    ${yt()}
`, "getStyles")
};
export {
  Tt as diagram
};
