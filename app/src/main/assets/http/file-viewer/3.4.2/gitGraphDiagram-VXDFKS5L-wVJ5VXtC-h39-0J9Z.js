import { t as ct } from "./chunk-JWPE2WC7-CGEmUMMZ-DoW39wIs.js";
import { o as dt } from "./chunk-2Q5K7J3B-CpzVY2yd-Y5xXc9KQ.js";
import { F as ht, S as $t, b as mt, B as lt, k as gt, T as ft, n as h, E as J, R as w, g as pt, u as D, h as yt, G as xt, v as ut, o as T, I as bt, J as wt, K as kt } from "./engine-Cqwba5Lg.js";
import { j as Bt } from "./cynefin-EF2NZ3EQ-BAFKjCgt-PW8CTvkX.js";
var x = {
  NORMAL: 0,
  REVERSE: 1,
  HIGHLIGHT: 2,
  MERGE: 3,
  CHERRY_PICK: 4
}, Et = wt.gitGraph, S = /* @__PURE__ */ h(() => bt({
  ...Et,
  ...J().gitGraph
}), "getConfig"), d = new dt(() => {
  const t = S(), r = t.mainBranchName, e = t.mainBranchOrder;
  return {
    mainBranchName: r,
    commits: /* @__PURE__ */ new Map(),
    head: null,
    branchConfig: /* @__PURE__ */ new Map([[r, {
      name: r,
      order: e
    }]]),
    branches: /* @__PURE__ */ new Map([[r, null]]),
    currBranch: r,
    direction: "LR",
    seq: 0,
    options: {}
  };
});
function K() {
  return kt({ length: 7 });
}
h(K, "getID");
function tt(t, r) {
  const e = /* @__PURE__ */ Object.create(null);
  return t.reduce((n, i) => {
    const s = r(i);
    return e[s] || (e[s] = !0, n.push(i)), n;
  }, []);
}
h(tt, "uniqBy");
var Ct = /* @__PURE__ */ h(function(t) {
  d.records.direction = t;
}, "setDirection"), Tt = /* @__PURE__ */ h(function(t) {
  w.debug("options str", t), t = t?.trim(), t = t || "{}";
  try {
    d.records.options = JSON.parse(t);
  } catch (r) {
    w.error("error while parsing gitGraph options", r.message);
  }
}, "setOptions"), Lt = /* @__PURE__ */ h(function() {
  return d.records.options;
}, "getOptions"), Mt = /* @__PURE__ */ h(function(t) {
  let r = t.msg, e = t.id;
  const n = t.type;
  let i = t.tags;
  w.info("commit", r, e, n, i), w.debug("Entering commit:", r, e, n, i);
  const s = S();
  e = T.sanitizeText(e, s), r = T.sanitizeText(r, s), i = i?.map((a) => T.sanitizeText(a, s));
  const o = {
    id: e || d.records.seq + "-" + K(),
    message: r,
    seq: d.records.seq++,
    type: n ?? x.NORMAL,
    tags: i ?? [],
    parents: d.records.head == null ? [] : [d.records.head.id],
    branch: d.records.currBranch
  };
  d.records.head = o, w.info("main branch", s.mainBranchName), d.records.commits.has(o.id) && w.warn(`Commit ID ${o.id} already exists`), d.records.commits.set(o.id, o), d.records.branches.set(d.records.currBranch, o.id), w.debug("in pushCommit " + o.id);
}, "commit"), vt = /* @__PURE__ */ h(function(t) {
  let r = t.name;
  const e = t.order;
  if (r = T.sanitizeText(r, S()), d.records.branches.has(r)) throw new Error(`Trying to create an existing branch. (Help: Either use a new name if you want create a new branch or try using "checkout ${r}")`);
  d.records.branches.set(r, d.records.head != null ? d.records.head.id : null), d.records.branchConfig.set(r, {
    name: r,
    order: e
  }), rt(r), w.debug("in createBranch");
}, "branch"), It = /* @__PURE__ */ h((t) => {
  let r = t.branch, e = t.id;
  const n = t.type, i = t.tags, s = S();
  r = T.sanitizeText(r, s), e && (e = T.sanitizeText(e, s));
  const o = d.records.branches.get(d.records.currBranch), a = d.records.branches.get(r), m = o ? d.records.commits.get(o) : void 0, l = a ? d.records.commits.get(a) : void 0;
  if (m && l && m.branch === r) throw new Error(`Cannot merge branch '${r}' into itself.`);
  if (d.records.currBranch === r) {
    const c = /* @__PURE__ */ new Error('Incorrect usage of "merge". Cannot merge a branch to itself');
    throw c.hash = {
      text: `merge ${r}`,
      token: `merge ${r}`,
      expected: ["branch abc"]
    }, c;
  }
  if (m === void 0 || !m) {
    const c = /* @__PURE__ */ new Error(`Incorrect usage of "merge". Current branch (${d.records.currBranch})has no commits`);
    throw c.hash = {
      text: `merge ${r}`,
      token: `merge ${r}`,
      expected: ["commit"]
    }, c;
  }
  if (!d.records.branches.has(r)) {
    const c = /* @__PURE__ */ new Error('Incorrect usage of "merge". Branch to be merged (' + r + ") does not exist");
    throw c.hash = {
      text: `merge ${r}`,
      token: `merge ${r}`,
      expected: [`branch ${r}`]
    }, c;
  }
  if (l === void 0 || !l) {
    const c = /* @__PURE__ */ new Error('Incorrect usage of "merge". Branch to be merged (' + r + ") has no commits");
    throw c.hash = {
      text: `merge ${r}`,
      token: `merge ${r}`,
      expected: ['"commit"']
    }, c;
  }
  if (m === l) {
    const c = /* @__PURE__ */ new Error('Incorrect usage of "merge". Both branches have same head');
    throw c.hash = {
      text: `merge ${r}`,
      token: `merge ${r}`,
      expected: ["branch abc"]
    }, c;
  }
  if (e && d.records.commits.has(e)) {
    const c = /* @__PURE__ */ new Error('Incorrect usage of "merge". Commit with id:' + e + " already exists, use different custom id");
    throw c.hash = {
      text: `merge ${r} ${e} ${n} ${i?.join(" ")}`,
      token: `merge ${r} ${e} ${n} ${i?.join(" ")}`,
      expected: [`merge ${r} ${e}_UNIQUE ${n} ${i?.join(" ")}`]
    }, c;
  }
  const g = a || "", $ = {
    id: e || `${d.records.seq}-${K()}`,
    message: `merged branch ${r} into ${d.records.currBranch}`,
    seq: d.records.seq++,
    parents: d.records.head == null ? [] : [d.records.head.id, g],
    branch: d.records.currBranch,
    type: x.MERGE,
    customType: n,
    customId: !!e,
    tags: i ?? []
  };
  d.records.head = $, d.records.commits.set($.id, $), d.records.branches.set(d.records.currBranch, $.id), w.debug(d.records.branches), w.debug("in mergeBranch");
}, "merge"), Rt = /* @__PURE__ */ h(function(t) {
  let r = t.id, e = t.targetId, n = t.tags, i = t.parent;
  w.debug("Entering cherryPick:", r, e, n);
  const s = S();
  if (r = T.sanitizeText(r, s), e = T.sanitizeText(e, s), n = n?.map((m) => T.sanitizeText(m, s)), i = T.sanitizeText(i, s), !r || !d.records.commits.has(r)) {
    const m = /* @__PURE__ */ new Error('Incorrect usage of "cherryPick". Source commit id should exist and provided');
    throw m.hash = {
      text: `cherryPick ${r} ${e}`,
      token: `cherryPick ${r} ${e}`,
      expected: ["cherry-pick abc"]
    }, m;
  }
  const o = d.records.commits.get(r);
  if (o === void 0 || !o) throw new Error('Incorrect usage of "cherryPick". Source commit id should exist and provided');
  if (i && !(Array.isArray(o.parents) && o.parents.includes(i))) throw /* @__PURE__ */ new Error("Invalid operation: The specified parent commit is not an immediate parent of the cherry-picked commit.");
  const a = o.branch;
  if (o.type === x.MERGE && !i) throw /* @__PURE__ */ new Error("Incorrect usage of cherry-pick: If the source commit is a merge commit, an immediate parent commit must be specified.");
  if (!e || !d.records.commits.has(e)) {
    if (a === d.records.currBranch) {
      const $ = /* @__PURE__ */ new Error('Incorrect usage of "cherryPick". Source commit is already on current branch');
      throw $.hash = {
        text: `cherryPick ${r} ${e}`,
        token: `cherryPick ${r} ${e}`,
        expected: ["cherry-pick abc"]
      }, $;
    }
    const m = d.records.branches.get(d.records.currBranch);
    if (m === void 0 || !m) {
      const $ = /* @__PURE__ */ new Error(`Incorrect usage of "cherry-pick". Current branch (${d.records.currBranch})has no commits`);
      throw $.hash = {
        text: `cherryPick ${r} ${e}`,
        token: `cherryPick ${r} ${e}`,
        expected: ["cherry-pick abc"]
      }, $;
    }
    const l = d.records.commits.get(m);
    if (l === void 0 || !l) {
      const $ = /* @__PURE__ */ new Error(`Incorrect usage of "cherry-pick". Current branch (${d.records.currBranch})has no commits`);
      throw $.hash = {
        text: `cherryPick ${r} ${e}`,
        token: `cherryPick ${r} ${e}`,
        expected: ["cherry-pick abc"]
      }, $;
    }
    const g = {
      id: d.records.seq + "-" + K(),
      message: `cherry-picked ${o?.message} into ${d.records.currBranch}`,
      seq: d.records.seq++,
      parents: d.records.head == null ? [] : [d.records.head.id, o.id],
      branch: d.records.currBranch,
      type: x.CHERRY_PICK,
      tags: n ? n.filter(Boolean) : [`cherry-pick:${o.id}${o.type === x.MERGE ? `|parent:${i}` : ""}`]
    };
    d.records.head = g, d.records.commits.set(g.id, g), d.records.branches.set(d.records.currBranch, g.id), w.debug(d.records.branches), w.debug("in cherryPick");
  }
}, "cherryPick"), rt = /* @__PURE__ */ h(function(t) {
  if (t = T.sanitizeText(t, S()), d.records.branches.has(t)) {
    d.records.currBranch = t;
    const r = d.records.branches.get(d.records.currBranch);
    r === void 0 || !r ? d.records.head = null : d.records.head = d.records.commits.get(r) ?? null;
  } else {
    const r = /* @__PURE__ */ new Error(`Trying to checkout branch which is not yet created. (Help try using "branch ${t}")`);
    throw r.hash = {
      text: `checkout ${t}`,
      token: `checkout ${t}`,
      expected: [`branch ${t}`]
    }, r;
  }
}, "checkout");
function Y(t, r, e) {
  const n = t.indexOf(r);
  n === -1 ? t.push(e) : t.splice(n, 1, e);
}
h(Y, "upsert");
function Q(t) {
  const r = t.reduce((i, s) => i.seq > s.seq ? i : s, t[0]);
  let e = "";
  t.forEach(function(i) {
    i === r ? e += "	*" : e += "	|";
  });
  const n = [
    e,
    r.id,
    r.seq
  ];
  for (const i in d.records.branches) d.records.branches.get(i) === r.id && n.push(i);
  if (w.debug(n.join(" ")), r.parents && r.parents.length == 2 && r.parents[0] && r.parents[1]) {
    const i = d.records.commits.get(r.parents[0]);
    Y(t, r, i), r.parents[1] && t.push(d.records.commits.get(r.parents[1]));
  } else {
    if (r.parents.length == 0) return;
    if (r.parents[0]) {
      const i = d.records.commits.get(r.parents[0]);
      Y(t, r, i);
    }
  }
  t = tt(t, (i) => i.id), Q(t);
}
h(Q, "prettyPrintCommitHistory");
var Pt = /* @__PURE__ */ h(function() {
  w.debug(d.records.commits), Q([et()[0]]);
}, "prettyPrint"), Ot = /* @__PURE__ */ h(function() {
  d.reset(), ut();
}, "clear"), At = /* @__PURE__ */ h(function() {
  return [...d.records.branchConfig.values()].map((t, r) => t.order !== null && t.order !== void 0 ? t : {
    ...t,
    order: parseFloat(`0.${r}`)
  }).sort((t, r) => (t.order ?? 0) - (r.order ?? 0)).map(({ name: t }) => ({ name: t }));
}, "getBranchesAsObjArray"), Gt = /* @__PURE__ */ h(function() {
  return d.records.branches;
}, "getBranches"), St = /* @__PURE__ */ h(function() {
  return d.records.commits;
}, "getCommits"), et = /* @__PURE__ */ h(function() {
  const t = [...d.records.commits.values()];
  return t.forEach(function(r) {
    w.debug(r.id);
  }), t.sort((r, e) => r.seq - e.seq), t;
}, "getCommitsArray"), ot = {
  commitType: x,
  getConfig: S,
  setDirection: Ct,
  setOptions: Tt,
  getOptions: Lt,
  commit: Mt,
  branch: vt,
  merge: It,
  cherryPick: Rt,
  checkout: rt,
  prettyPrint: Pt,
  clear: Ot,
  getBranchesAsObjArray: At,
  getBranches: Gt,
  getCommits: St,
  getCommitsArray: et,
  getCurrentBranch: /* @__PURE__ */ h(function() {
    return d.records.currBranch;
  }, "getCurrentBranch"),
  getDirection: /* @__PURE__ */ h(function() {
    return d.records.direction;
  }, "getDirection"),
  getHead: /* @__PURE__ */ h(function() {
    return d.records.head;
  }, "getHead"),
  setAccTitle: ft,
  getAccTitle: gt,
  getAccDescription: lt,
  setAccDescription: mt,
  setDiagramTitle: $t,
  getDiagramTitle: ht
}, Ht = /* @__PURE__ */ h((t, r) => {
  ct(t, r), t.dir && r.setDirection(t.dir);
  for (const e of t.statements) Wt(e, r);
}, "populate"), Wt = /* @__PURE__ */ h((t, r) => {
  const e = {
    Commit: /* @__PURE__ */ h((n) => r.commit(qt(n)), "Commit"),
    Branch: /* @__PURE__ */ h((n) => r.branch(_t(n)), "Branch"),
    Merge: /* @__PURE__ */ h((n) => r.merge(zt(n)), "Merge"),
    Checkout: /* @__PURE__ */ h((n) => r.checkout(Dt(n)), "Checkout"),
    CherryPicking: /* @__PURE__ */ h((n) => r.cherryPick(Ft(n)), "CherryPicking")
  }[t.$type];
  e ? e(t) : w.error(`Unknown statement type: ${t.$type}`);
}, "parseStatement"), qt = /* @__PURE__ */ h((t) => ({
  id: t.id,
  msg: t.message ?? "",
  type: t.type !== void 0 ? x[t.type] : x.NORMAL,
  tags: t.tags ?? void 0
}), "parseCommit"), _t = /* @__PURE__ */ h((t) => ({
  name: t.name,
  order: t.order ?? 0
}), "parseBranch"), zt = /* @__PURE__ */ h((t) => ({
  branch: t.branch,
  id: t.id ?? "",
  type: t.type !== void 0 ? x[t.type] : void 0,
  tags: t.tags ?? void 0
}), "parseMerge"), Dt = /* @__PURE__ */ h((t) => t.branch, "parseCheckout"), Ft = /* @__PURE__ */ h((t) => ({
  id: t.id,
  targetId: "",
  tags: t.tags?.length === 0 ? void 0 : t.tags,
  parent: t.parent
}), "parseCherryPicking"), Nt = { parse: /* @__PURE__ */ h(async (t) => {
  const r = await Bt("gitGraph", t);
  w.debug(r), Ht(r, ot);
}, "parse") }, P = 10, O = 40, M = 4, I = 2, A = 8, V = /* @__PURE__ */ new Set([
  "redux",
  "redux-dark",
  "redux-color",
  "redux-dark-color"
]), U = 12, X = /* @__PURE__ */ new Set(["redux-color", "redux-dark-color"]), jt = /* @__PURE__ */ new Set([
  "dark",
  "redux-dark",
  "redux-dark-color",
  "neo-dark"
]), G = /* @__PURE__ */ h((t, r, e = !1) => e && t > 0 ? (t - 1) % (r - 1) + 1 : t % r, "calcColorIndex"), E = /* @__PURE__ */ new Map(), C = /* @__PURE__ */ new Map(), N = 30, _ = /* @__PURE__ */ new Map(), j = [], R = 0, p = "LR", Kt = /* @__PURE__ */ h(() => {
  E.clear(), C.clear(), _.clear(), R = 0, j = [], p = "LR";
}, "clear"), at = /* @__PURE__ */ h((t) => {
  const r = document.createElementNS("http://www.w3.org/2000/svg", "text");
  return (typeof t == "string" ? t.split(/\\n|\n|<br\s*\/?>/gi) : t).forEach((e) => {
    const n = document.createElementNS("http://www.w3.org/2000/svg", "tspan");
    n.setAttributeNS("http://www.w3.org/XML/1998/namespace", "xml:space", "preserve"), n.setAttribute("dy", "1em"), n.setAttribute("x", "0"), n.setAttribute("class", "row"), n.textContent = e.trim(), r.appendChild(n);
  }), r;
}, "drawText"), nt = /* @__PURE__ */ h((t) => {
  let r, e, n;
  return p === "BT" ? (e = /* @__PURE__ */ h((i, s) => i <= s, "comparisonFunc"), n = 1 / 0) : (e = /* @__PURE__ */ h((i, s) => i >= s, "comparisonFunc"), n = 0), t.forEach((i) => {
    const s = p === "TB" || p == "BT" ? C.get(i)?.y : C.get(i)?.x;
    s !== void 0 && e(s, n) && (r = i, n = s);
  }), r;
}, "findClosestParent"), Vt = /* @__PURE__ */ h((t) => {
  let r = "", e = 1 / 0;
  return t.forEach((n) => {
    const i = C.get(n).y;
    i <= e && (r = n, e = i);
  }), r || void 0;
}, "findClosestParentBT"), Yt = /* @__PURE__ */ h((t, r, e) => {
  let n = e, i = e;
  const s = [];
  t.forEach((o) => {
    const a = r.get(o);
    if (!a) throw new Error(`Commit not found for key ${o}`);
    a.parents.length ? (n = Jt(a), i = Math.max(n, i)) : s.push(a), Qt(a, n);
  }), n = i, s.forEach((o) => {
    Xt(o, n, e);
  }), t.forEach((o) => {
    const a = r.get(o);
    if (a?.parents.length) {
      const m = Vt(a.parents);
      n = C.get(m).y - O, n <= i && (i = n);
      const l = E.get(a.branch).pos, g = n - P;
      C.set(a.id, {
        x: l,
        y: g
      });
    }
  });
}, "setParallelBTPos"), Ut = /* @__PURE__ */ h((t) => {
  const r = nt(t.parents.filter((n) => n !== null));
  if (!r) throw new Error(`Closest parent not found for commit ${t.id}`);
  const e = C.get(r)?.y;
  if (e === void 0) throw new Error(`Closest parent position not found for commit ${t.id}`);
  return e;
}, "findClosestParentPos"), Jt = /* @__PURE__ */ h((t) => Ut(t) + O, "calculateCommitPosition"), Qt = /* @__PURE__ */ h((t, r) => {
  const e = E.get(t.branch);
  if (!e) throw new Error(`Branch not found for commit ${t.id}`);
  const n = e.pos, i = r + P;
  return C.set(t.id, {
    x: n,
    y: i
  }), {
    x: n,
    y: i
  };
}, "setCommitPosition"), Xt = /* @__PURE__ */ h((t, r, e) => {
  const n = E.get(t.branch);
  if (!n) throw new Error(`Branch not found for commit ${t.id}`);
  const i = r + e, s = n.pos;
  C.set(t.id, {
    x: s,
    y: i
  });
}, "setRootPosition"), Zt = /* @__PURE__ */ h((t, r, e, n, i, s) => {
  const { theme: o } = D(), a = V.has(o ?? ""), m = X.has(o ?? ""), l = jt.has(o ?? "");
  if (s === x.HIGHLIGHT)
    t.append("rect").attr("x", e.x - 10 + (a ? 3 : 0)).attr("y", e.y - 10 + (a ? 3 : 0)).attr("width", a ? 14 : 20).attr("height", a ? 14 : 20).attr("class", `commit ${r.id} commit-highlight${G(i, A, m)} ${n}-outer`), t.append("rect").attr("x", e.x - 6 + (a ? 2 : 0)).attr("y", e.y - 6 + (a ? 2 : 0)).attr("width", a ? 8 : 12).attr("height", a ? 8 : 12).attr("class", `commit ${r.id} commit${G(i, A, m)} ${n}-inner`);
  else if (s === x.CHERRY_PICK)
    t.append("circle").attr("cx", e.x).attr("cy", e.y).attr("r", a ? 7 : 10).attr("class", `commit ${r.id} ${n}`), t.append("circle").attr("cx", e.x - 3).attr("cy", e.y + 2).attr("r", a ? 2.5 : 2.75).attr("fill", l ? "#000000" : "#fff").attr("class", `commit ${r.id} ${n}`), t.append("circle").attr("cx", e.x + 3).attr("cy", e.y + 2).attr("r", a ? 2.5 : 2.75).attr("fill", l ? "#000000" : "#fff").attr("class", `commit ${r.id} ${n}`), t.append("line").attr("x1", e.x + 3).attr("y1", e.y + 1).attr("x2", e.x).attr("y2", e.y - 5).attr("stroke", l ? "#000000" : "#fff").attr("class", `commit ${r.id} ${n}`), t.append("line").attr("x1", e.x - 3).attr("y1", e.y + 1).attr("x2", e.x).attr("y2", e.y - 5).attr("stroke", l ? "#000000" : "#fff").attr("class", `commit ${r.id} ${n}`);
  else {
    const g = t.append("circle");
    if (g.attr("cx", e.x), g.attr("cy", e.y), g.attr("r", a ? 7 : 10), g.attr("class", `commit ${r.id} commit${G(i, A, m)}`), s === x.MERGE) {
      const $ = t.append("circle");
      $.attr("cx", e.x), $.attr("cy", e.y), $.attr("r", a ? 5 : 6), $.attr("class", `commit ${n} ${r.id} commit${G(i, A, m)}`);
    }
    if (s === x.REVERSE) {
      const $ = t.append("path"), c = a ? 4 : 5;
      $.attr("d", `M ${e.x - c},${e.y - c}L${e.x + c},${e.y + c}M${e.x - c},${e.y + c}L${e.x + c},${e.y - c}`).attr("class", `commit ${n} ${r.id} commit${G(i, A, m)}`);
    }
  }
}, "drawCommitBullet"), tr = /* @__PURE__ */ h((t, r, e, n, i) => {
  if (r.type !== x.CHERRY_PICK && (r.customId && r.type === x.MERGE || r.type !== x.MERGE) && i.showCommitLabel) {
    const s = t.append("g"), o = s.insert("rect").attr("class", "commit-label-bkg"), a = s.append("text").attr("x", n).attr("y", e.y + 25).attr("class", "commit-label").text(r.id), m = a.node()?.getBBox();
    if (m && (o.attr("x", e.posWithOffset - m.width / 2 - I).attr("y", e.y + 13.5).attr("width", m.width + 2 * I).attr("height", m.height + 2 * I), p === "TB" || p === "BT" ? (o.attr("x", e.x - (m.width + 4 * M + 5)).attr("y", e.y - 12), a.attr("x", e.x - (m.width + 4 * M)).attr("y", e.y + m.height - 12)) : a.attr("x", e.posWithOffset - m.width / 2), i.rotateCommitLabel))
      if (p === "TB" || p === "BT")
        a.attr("transform", "rotate(-45, " + e.x + ", " + e.y + ")"), o.attr("transform", "rotate(-45, " + e.x + ", " + e.y + ")");
      else {
        const l = -7.5 - (m.width + 10) / 25 * 9.5, g = 10 + m.width / 25 * 8.5;
        s.attr("transform", "translate(" + l + ", " + g + ") rotate(-45, " + n + ", " + e.y + ")");
      }
  }
}, "drawCommitLabel"), rr = /* @__PURE__ */ h((t, r, e, n) => {
  if (r.tags.length > 0) {
    let i = 0, s = 0, o = 0;
    const a = [];
    for (const m of r.tags.reverse()) {
      const l = t.insert("polygon"), g = t.append("circle"), $ = t.append("text").attr("y", e.y - 16 - i).attr("class", "tag-label").text(m), c = $.node()?.getBBox();
      if (!c) throw new Error("Tag bbox not found");
      s = Math.max(s, c.width), o = Math.max(o, c.height), $.attr("x", e.posWithOffset - c.width / 2), a.push({
        tag: $,
        hole: g,
        rect: l,
        yOffset: i
      }), i += 20;
    }
    for (const { tag: m, hole: l, rect: g, yOffset: $ } of a) {
      const c = o / 2, y = e.y - 19.2 - $;
      if (g.attr("class", "tag-label-bkg").attr("points", `
      ${n - s / 2 - M / 2},${y + I}  
      ${n - s / 2 - M / 2},${y - I}
      ${e.posWithOffset - s / 2 - M},${y - c - I}
      ${e.posWithOffset + s / 2 + M},${y - c - I}
      ${e.posWithOffset + s / 2 + M},${y + c + I}
      ${e.posWithOffset - s / 2 - M},${y + c + I}`), l.attr("cy", y).attr("cx", n - s / 2 + M / 2).attr("r", 1.5).attr("class", "tag-hole"), p === "TB" || p === "BT") {
        const f = n + $;
        g.attr("class", "tag-label-bkg").attr("points", `
        ${e.x},${f + 2}
        ${e.x},${f - 2}
        ${e.x + P},${f - c - 2}
        ${e.x + P + s + 4},${f - c - 2}
        ${e.x + P + s + 4},${f + c + 2}
        ${e.x + P},${f + c + 2}`).attr("transform", "translate(12,12) rotate(45, " + e.x + "," + n + ")"), l.attr("cx", e.x + M / 2).attr("cy", f).attr("transform", "translate(12,12) rotate(45, " + e.x + "," + n + ")"), m.attr("x", e.x + 5).attr("y", f + 3).attr("transform", "translate(14,14) rotate(45, " + e.x + "," + n + ")");
      }
    }
  }
}, "drawCommitTags"), er = /* @__PURE__ */ h((t) => {
  switch (t.customType ?? t.type) {
    case x.NORMAL:
      return "commit-normal";
    case x.REVERSE:
      return "commit-reverse";
    case x.HIGHLIGHT:
      return "commit-highlight";
    case x.MERGE:
      return "commit-merge";
    case x.CHERRY_PICK:
      return "commit-cherry-pick";
    default:
      return "commit-normal";
  }
}, "getCommitClassType"), or = /* @__PURE__ */ h((t, r, e, n) => {
  const i = {
    x: 0,
    y: 0
  };
  if (t.parents.length > 0) {
    const s = nt(t.parents);
    if (s) {
      const o = n.get(s) ?? i;
      return r === "TB" ? o.y + O : r === "BT" ? (n.get(t.id) ?? i).y - O : o.x + O;
    }
  } else return r === "TB" ? N : r === "BT" ? (n.get(t.id) ?? i).y - O : 0;
  return 0;
}, "calculatePosition"), ar = /* @__PURE__ */ h((t, r, e) => {
  const n = p === "BT" && e ? r : r + P, i = E.get(t.branch)?.pos, s = p === "TB" || p === "BT" ? E.get(t.branch)?.pos : n;
  if (s === void 0 || i === void 0) throw new Error(`Position were undefined for commit ${t.id}`);
  const o = V.has(D().theme ?? "");
  return {
    x: s,
    y: p === "TB" || p === "BT" ? n : i + (o ? U / 2 + 1 : -2),
    posWithOffset: n
  };
}, "getCommitPosition"), Z = /* @__PURE__ */ h((t, r, e, n) => {
  const i = t.append("g").attr("class", "commit-bullets"), s = t.append("g").attr("class", "commit-labels");
  let o = p === "TB" || p === "BT" ? N : 0;
  const a = [...r.keys()], m = n.parallelCommits ?? !1, l = /* @__PURE__ */ h(($, c) => {
    const y = r.get($)?.seq, f = r.get(c)?.seq;
    return y !== void 0 && f !== void 0 ? y - f : 0;
  }, "sortKeys");
  let g = a.sort(l);
  p === "BT" && (m && Yt(g, r, o), g = g.reverse()), g.forEach(($) => {
    const c = r.get($);
    if (!c) throw new Error(`Commit not found for key ${$}`);
    m && (o = or(c, p, o, C));
    const y = ar(c, o, m);
    if (e) {
      const f = er(c), u = c.customType ?? c.type, b = E.get(c.branch)?.index ?? 0;
      Zt(i, c, y, f, b, u), tr(s, c, y, o, n), rr(s, c, y, o);
    }
    p === "TB" || p === "BT" ? C.set(c.id, {
      x: y.x,
      y: y.posWithOffset
    }) : C.set(c.id, {
      x: y.posWithOffset,
      y: y.y
    }), o = p === "BT" && m ? o + O : o + O + P, o > R && (R = o);
  });
}, "drawCommits"), nr = /* @__PURE__ */ h((t, r, e, n, i) => {
  const s = (p === "TB" || p === "BT" ? e.x < n.x : e.y < n.y) ? r.branch : t.branch, o = /* @__PURE__ */ h((m) => m.branch === s, "isOnBranchToGetCurve"), a = /* @__PURE__ */ h((m) => m.seq > t.seq && m.seq < r.seq, "isBetweenCommits");
  return [...i.values()].some((m) => a(m) && o(m));
}, "shouldRerouteArrow"), z = /* @__PURE__ */ h((t, r, e = 0) => {
  const n = t + Math.abs(t - r) / 2;
  return e > 5 ? n : j.every((i) => Math.abs(i - n) >= 10) ? (j.push(n), n) : z(t, r - Math.abs(t - r) / 5, e + 1);
}, "findLane"), ir = /* @__PURE__ */ h((t, r, e, n) => {
  const { theme: i } = D(), s = X.has(i ?? ""), o = C.get(r.id), a = C.get(e.id);
  if (o === void 0 || a === void 0) throw new Error(`Commit positions not found for commits ${r.id} and ${e.id}`);
  const m = nr(r, e, o, a, n);
  let l = "", g = "", $ = 0, c = 0, y = E.get(e.branch)?.index;
  e.type === x.MERGE && r.id !== e.parents[0] && (y = E.get(r.branch)?.index);
  let f;
  if (m) {
    l = "A 10 10, 0, 0, 0,", g = "A 10 10, 0, 0, 1,", $ = 10, c = 10;
    const u = o.y < a.y ? z(o.y, a.y) : z(a.y, o.y), b = o.x < a.x ? z(o.x, a.x) : z(a.x, o.x);
    p === "TB" ? o.x < a.x ? f = `M ${o.x} ${o.y} L ${b - $} ${o.y} ${g} ${b} ${o.y + c} L ${b} ${a.y - $} ${l} ${b + c} ${a.y} L ${a.x} ${a.y}` : (y = E.get(r.branch)?.index, f = `M ${o.x} ${o.y} L ${b + $} ${o.y} ${l} ${b} ${o.y + c} L ${b} ${a.y - $} ${g} ${b - c} ${a.y} L ${a.x} ${a.y}`) : p === "BT" ? o.x < a.x ? f = `M ${o.x} ${o.y} L ${b - $} ${o.y} ${l} ${b} ${o.y - c} L ${b} ${a.y + $} ${g} ${b + c} ${a.y} L ${a.x} ${a.y}` : (y = E.get(r.branch)?.index, f = `M ${o.x} ${o.y} L ${b + $} ${o.y} ${g} ${b} ${o.y - c} L ${b} ${a.y + $} ${l} ${b - c} ${a.y} L ${a.x} ${a.y}`) : o.y < a.y ? f = `M ${o.x} ${o.y} L ${o.x} ${u - $} ${l} ${o.x + c} ${u} L ${a.x - $} ${u} ${g} ${a.x} ${u + c} L ${a.x} ${a.y}` : (y = E.get(r.branch)?.index, f = `M ${o.x} ${o.y} L ${o.x} ${u + $} ${g} ${o.x + c} ${u} L ${a.x - $} ${u} ${l} ${a.x} ${u - c} L ${a.x} ${a.y}`);
  } else
    l = "A 20 20, 0, 0, 0,", g = "A 20 20, 0, 0, 1,", $ = 20, c = 20, p === "TB" ? (o.x < a.x && (e.type === x.MERGE && r.id !== e.parents[0] ? f = `M ${o.x} ${o.y} L ${o.x} ${a.y - $} ${l} ${o.x + c} ${a.y} L ${a.x} ${a.y}` : f = `M ${o.x} ${o.y} L ${a.x - $} ${o.y} ${g} ${a.x} ${o.y + c} L ${a.x} ${a.y}`), o.x > a.x && (l = "A 20 20, 0, 0, 0,", g = "A 20 20, 0, 0, 1,", $ = 20, c = 20, e.type === x.MERGE && r.id !== e.parents[0] ? f = `M ${o.x} ${o.y} L ${o.x} ${a.y - $} ${g} ${o.x - c} ${a.y} L ${a.x} ${a.y}` : f = `M ${o.x} ${o.y} L ${a.x + $} ${o.y} ${l} ${a.x} ${o.y + c} L ${a.x} ${a.y}`), o.x === a.x && (f = `M ${o.x} ${o.y} L ${a.x} ${a.y}`)) : p === "BT" ? (o.x < a.x && (e.type === x.MERGE && r.id !== e.parents[0] ? f = `M ${o.x} ${o.y} L ${o.x} ${a.y + $} ${g} ${o.x + c} ${a.y} L ${a.x} ${a.y}` : f = `M ${o.x} ${o.y} L ${a.x - $} ${o.y} ${l} ${a.x} ${o.y - c} L ${a.x} ${a.y}`), o.x > a.x && (l = "A 20 20, 0, 0, 0,", g = "A 20 20, 0, 0, 1,", $ = 20, c = 20, e.type === x.MERGE && r.id !== e.parents[0] ? f = `M ${o.x} ${o.y} L ${o.x} ${a.y + $} ${l} ${o.x - c} ${a.y} L ${a.x} ${a.y}` : f = `M ${o.x} ${o.y} L ${a.x + $} ${o.y} ${g} ${a.x} ${o.y - c} L ${a.x} ${a.y}`), o.x === a.x && (f = `M ${o.x} ${o.y} L ${a.x} ${a.y}`)) : (o.y < a.y && (e.type === x.MERGE && r.id !== e.parents[0] ? f = `M ${o.x} ${o.y} L ${a.x - $} ${o.y} ${g} ${a.x} ${o.y + c} L ${a.x} ${a.y}` : f = `M ${o.x} ${o.y} L ${o.x} ${a.y - $} ${l} ${o.x + c} ${a.y} L ${a.x} ${a.y}`), o.y > a.y && (e.type === x.MERGE && r.id !== e.parents[0] ? f = `M ${o.x} ${o.y} L ${a.x - $} ${o.y} ${l} ${a.x} ${o.y - c} L ${a.x} ${a.y}` : f = `M ${o.x} ${o.y} L ${o.x} ${a.y + $} ${g} ${o.x + c} ${a.y} L ${a.x} ${a.y}`), o.y === a.y && (f = `M ${o.x} ${o.y} L ${a.x} ${a.y}`));
  if (f === void 0) throw new Error("Line definition not found");
  t.append("path").attr("d", f).attr("class", "arrow arrow" + G(y, A, s));
}, "drawArrow"), sr = /* @__PURE__ */ h((t, r) => {
  const e = t.append("g").attr("class", "commit-arrows");
  [...r.keys()].forEach((n) => {
    const i = r.get(n);
    i.parents && i.parents.length > 0 && i.parents.forEach((s) => {
      ir(e, r.get(s), i, r);
    });
  });
}, "drawArrows"), cr = /* @__PURE__ */ h((t, r, e, n) => {
  const { look: i, theme: s, themeVariables: o } = D(), { dropShadow: a, THEME_COLOR_LIMIT: m } = o, l = V.has(s ?? ""), g = X.has(s ?? ""), $ = t.append("g");
  r.forEach((c, y) => {
    const f = G(y, l ? m : A, g), u = E.get(c.name)?.pos;
    if (u === void 0) throw new Error(`Position not found for branch ${c.name}`);
    const b = p === "TB" || p === "BT" ? u : l ? u + U / 2 + 1 : u - 2, k = $.append("line");
    k.attr("x1", 0), k.attr("y1", b), k.attr("x2", R), k.attr("y2", b), k.attr("class", "branch branch" + f), p === "TB" ? (k.attr("y1", N), k.attr("x1", u), k.attr("y2", R), k.attr("x2", u)) : p === "BT" && (k.attr("y1", R), k.attr("x1", u), k.attr("y2", N), k.attr("x2", u)), j.push(b);
    const F = at(c.name), L = $.insert("rect"), v = $.insert("g").attr("class", "branchLabel").insert("g").attr("class", "label branch-label" + f);
    v.node().appendChild(F);
    const B = F.getBBox(), q = l ? 0 : 4, H = l ? 16 : 0, W = l ? U : 0;
    i === "neo" && L.attr("data-look", "neo"), L.attr("class", "branchLabelBkg label" + f).attr("style", i === "neo" ? `filter:${l ? `url(#${n}-drop-shadow)` : a}` : "").attr("rx", q).attr("ry", q).attr("x", -B.width - 4 - (e.rotateCommitLabel === !0 ? 30 : 0)).attr("y", -B.height / 2 + 10).attr("width", B.width + 18 + H).attr("height", B.height + 4 + W), v.attr("transform", "translate(" + (-B.width - 14 - (e.rotateCommitLabel === !0 ? 30 : 0) + H / 2) + ", " + (b - B.height / 2 - 2) + ")"), p === "TB" ? (L.attr("x", u - B.width / 2 - 10).attr("y", 0), v.attr("transform", "translate(" + (u - B.width / 2 - 5) + ", 0)"), l && (L.attr("transform", `translate(${-H / 2 - 3}, ${-W - 10})`), v.attr("transform", "translate(" + (u - B.width / 2 - 5) + ", " + (-W * 2 + 7) + ")"))) : p === "BT" ? (L.attr("x", u - B.width / 2 - 10).attr("y", R), v.attr("transform", "translate(" + (u - B.width / 2 - 5) + ", " + R + ")"), l && (L.attr("transform", `translate(${-H / 2 - 3}, ${W + 10})`), v.attr("transform", "translate(" + (u - B.width / 2 - 5) + ", " + (R + W * 2 + 4) + ")"))) : L.attr("transform", "translate(-19, " + (b - 12 - W / 2) + ")");
  });
}, "drawBranches"), dr = /* @__PURE__ */ h(function(t, r, e, n, i) {
  return E.set(t, {
    pos: r,
    index: e
  }), r += 50 + (i ? 40 : 0) + (p === "TB" || p === "BT" ? n.width / 2 : 0), r;
}, "setBranchPosition"), hr = { draw: /* @__PURE__ */ h(function(t, r, e, n) {
  Kt(), w.debug("in gitgraph renderer", t + `
`, "id:", r, e);
  const i = n.db;
  if (!i.getConfig) {
    w.error("getConfig method is not available on db");
    return;
  }
  const s = i.getConfig(), o = s.rotateCommitLabel ?? !1;
  _ = i.getCommits();
  const a = i.getBranchesAsObjArray();
  p = i.getDirection();
  const m = pt(`[id="${r}"]`), { look: l, theme: g, themeVariables: $ } = D(), { useGradient: c, gradientStart: y, gradientStop: f, filterColor: u } = $;
  if (c) {
    const k = m.append("defs").append("linearGradient").attr("id", r + "-gradient").attr("gradientUnits", "objectBoundingBox").attr("x1", "0%").attr("y1", "0%").attr("x2", "100%").attr("y2", "0%");
    k.append("stop").attr("offset", "0%").attr("stop-color", y).attr("stop-opacity", 1), k.append("stop").attr("offset", "100%").attr("stop-color", f).attr("stop-opacity", 1);
  }
  l === "neo" && V.has(g ?? "") && m.append("defs").append("filter").attr("id", r + "-drop-shadow").attr("height", "130%").attr("width", "130%").append("feDropShadow").attr("dx", "4").attr("dy", "4").attr("stdDeviation", 0).attr("flood-opacity", "0.06").attr("flood-color", u);
  let b = 0;
  a.forEach((k, F) => {
    const L = at(k.name), v = m.append("g"), B = v.insert("g").attr("class", "branchLabel"), q = B.insert("g").attr("class", "label branch-label");
    q.node()?.appendChild(L);
    const H = L.getBBox();
    b = dr(k.name, b, F, H, o), q.remove(), B.remove(), v.remove();
  }), Z(m, _, !1, s), s.showBranches && cr(m, a, s, r), sr(m, _), Z(m, _, !0, s), yt.insertTitle(m, "gitTitleText", s.titleTopMargin ?? 0, i.getDiagramTitle()), xt(void 0, m, s.diagramPadding, s.useMaxWidth);
}, "draw") }, it = 8, st = /* @__PURE__ */ new Set([
  "redux",
  "redux-dark",
  "redux-color",
  "redux-dark-color"
]), $r = /* @__PURE__ */ new Set(["redux-color", "redux-dark-color"]), mr = /* @__PURE__ */ new Set(["neo", "neo-dark"]), lr = /* @__PURE__ */ new Set([
  "dark",
  "redux-dark",
  "redux-dark-color",
  "neo-dark"
]), gr = /* @__PURE__ */ new Set([
  "redux",
  "redux-dark",
  "redux-color",
  "redux-dark-color",
  "neo",
  "neo-dark"
]), fr = /* @__PURE__ */ h((t) => {
  const { svgId: r } = t;
  let e = "";
  if (t.useGradient && r) for (let n = 0; n < t.THEME_COLOR_LIMIT; n++) e += `
      .label${n}  { fill: ${t.mainBkg}; stroke: url(${r}-gradient); stroke-width: ${t.strokeWidth};}
             `;
  return e;
}, "genGitGraphGradient"), pr = /* @__PURE__ */ h((t) => {
  const { theme: r, themeVariables: e } = J(), { borderColorArray: n } = e, i = st.has(r);
  if (mr.has(r)) {
    let s = "";
    for (let o = 0; o < t.THEME_COLOR_LIMIT; o++) if (o === 0) s += `
        .branch-label${o} { fill: ${t.nodeBorder};}
        .commit${o} { stroke: ${t.nodeBorder};   }
        .commit-highlight${o} { stroke: ${t.nodeBorder}; fill: ${t.nodeBorder}; }
        .arrow${o} { stroke: ${t.nodeBorder}; }
        .commit-bullets { fill: ${t.nodeBorder}; }
        .commit-cherry-pick${o} { stroke: ${t.nodeBorder}; }
        ${fr(t)}`;
    else {
      const a = o % it;
      s += `
        .branch-label${o} { fill: ${t["gitBranchLabel" + a]}; }
        .commit${o} { stroke: ${t["git" + a]}; fill: ${t["git" + a]}; }
        .commit-highlight${o} { stroke: ${t["gitInv" + a]}; fill: ${t["gitInv" + a]}; }
        .arrow${o} { stroke: ${t["git" + a]}; }
        `;
    }
    return s;
  } else if ($r.has(r)) {
    let s = "";
    for (let o = 0; o < t.THEME_COLOR_LIMIT; o++) if (o === 0) s += `
        .branch-label${o} { fill: ${t.nodeBorder}; ${i ? `font-weight:${t.noteFontWeight}` : ""} }
        .commit${o} { stroke: ${t.nodeBorder}; }
        .commit-highlight${o} { stroke: ${t.nodeBorder}; fill: ${t.mainBkg}; }
        .label${o}  { fill: ${t.mainBkg}; stroke: ${t.nodeBorder}; stroke-width: ${t.strokeWidth}; ${i ? `font-weight:${t.noteFontWeight}` : ""} }
        .arrow${o} { stroke: ${t.nodeBorder}; }
        .commit-bullets { fill: ${t.nodeBorder}; }
        `;
    else {
      const a = o % n.length;
      s += `
        .branch-label${o} { fill: ${t.nodeBorder}; ${i ? `font-weight:${t.noteFontWeight}` : ""} }
        .commit${o} { stroke: ${n[a]}; fill: ${n[a]}; }
        .commit-highlight${o} { stroke: ${n[a]}; fill: ${n[a]}; }
        .label${o}  { fill: ${lr.has(r) ? t.mainBkg : n[a]}; stroke: ${n[a]};  stroke-width: ${t.strokeWidth}; }
        .arrow${o} { stroke: ${n[a]}; }
        `;
    }
    return s;
  } else {
    let s = "";
    for (let o = 0; o < t.THEME_COLOR_LIMIT; o++) s += `
        .branch-label${o} { fill: ${t.nodeBorder}; ${i ? `font-weight:${t.noteFontWeight}` : ""} }
        .commit${o} { stroke: ${t.nodeBorder};   }
        .commit-highlight${o} { stroke: ${t.nodeBorder}; fill: ${t.nodeBorder}; }
        .label${o}  { fill: ${t.mainBkg}; stroke: ${t.nodeBorder}; stroke-width: ${t.strokeWidth}; ${i ? `font-weight:${t.noteFontWeight}` : ""}}
        .arrow${o} { stroke: ${t.nodeBorder}; }
        .commit-bullets { fill: ${t.nodeBorder}; }
        .commit-cherry-pick${o} { stroke: ${t.nodeBorder}; }
        `;
    return s;
  }
}, "genColor"), yr = /* @__PURE__ */ h((t) => `${Array.from({ length: t.THEME_COLOR_LIMIT }, (r, e) => e).map((r) => {
  const e = r % it;
  return `
        .branch-label${r} { fill: ${t["gitBranchLabel" + e]}; }
        .commit${r} { stroke: ${t["git" + e]}; fill: ${t["git" + e]}; }
        .commit-highlight${r} { stroke: ${t["gitInv" + e]}; fill: ${t["gitInv" + e]}; }
        .label${r}  { fill: ${t["git" + e]}; }
        .arrow${r} { stroke: ${t["git" + e]}; }
        `;
}).join(`
`)}`, "normalTheme"), kr = {
  parser: Nt,
  db: ot,
  renderer: hr,
  styles: /* @__PURE__ */ h((t) => {
    const { theme: r } = J(), e = gr.has(r);
    return `
  .commit-id,
  .commit-msg,
  .branch-label {
    fill: lightgrey;
    color: lightgrey;
    font-family: 'trebuchet ms', verdana, arial, sans-serif;
    font-family: var(--mermaid-font-family);
  }
  
  ${e ? pr(t) : yr(t)}

  .branch {
    stroke-width: ${t.strokeWidth};
    stroke: ${t.commitLineColor ?? t.lineColor};
    stroke-dasharray:  ${e ? "4 2" : "2"};
  }
  .commit-label { font-size: ${t.commitLabelFontSize}; fill: ${e ? t.nodeBorder : t.commitLabelColor}; ${e ? `font-weight:${t.noteFontWeight};` : ""}}
  .commit-label-bkg { font-size: ${t.commitLabelFontSize}; fill: ${e ? "transparent" : t.commitLabelBackground}; opacity: ${e ? "" : 0.5};  }
  .tag-label { font-size: ${t.tagLabelFontSize}; fill: ${t.tagLabelColor};}
  .tag-label-bkg { fill: ${e ? t.mainBkg : t.tagLabelBackground}; stroke: ${e ? t.nodeBorder : t.tagLabelBorder}; ${e ? `filter:${t.dropShadow}` : ""}  }
  .tag-hole { fill: ${t.textColor}; }

  .commit-merge {
    stroke: ${e ? t.mainBkg : t.primaryColor};
    fill: ${e ? t.mainBkg : t.primaryColor};
  }
  .commit-reverse {
    stroke: ${e ? t.mainBkg : t.primaryColor};
    fill: ${e ? t.mainBkg : t.primaryColor};
    stroke-width: ${e ? t.strokeWidth : 3};
  }
  .commit-highlight-outer {
  }
  .commit-highlight-inner {
    stroke: ${e ? t.mainBkg : t.primaryColor};
    fill: ${e ? t.mainBkg : t.primaryColor};
  }

  .arrow {
    /* Intentional: neo themes keep the bold 8px arrow (like classic themes); only redux-geometry themes use the thinner options.strokeWidth. */
    stroke-width: ${st.has(r) ? t.strokeWidth : 8};
    stroke-linecap: round;
    fill: none
  }
  .gitTitleText {
    text-anchor: middle;
    font-size: 18px;
    fill: ${t.textColor};
  }
`;
  }, "getStyles")
};
export {
  kr as diagram
};
