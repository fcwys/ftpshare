var r = () => import("./core-BOS3WJLZ.js"), e = { native: () => import("./native-BLgHpyYj.js"), managed: () => import("./managed-TtTtRS6G.js"), web: () => import("./web-Emwjz2T8.js"), scripting: () => import("./scripting-BeaamUCu.js"), tooling: () => import("./tooling-BK-5A0o4.js"), data: () => import("./data-BWzFt8Hb.js"), php: () => import("./php-Dsiemex-.js"), documents: () => import("./documents-Cn6N7NIW.js") };
const l = {
  xhtml: "xml",
  rss: "xml",
  atom: "xml",
  xjb: "xml",
  xsd: "xml",
  xsl: "xml",
  plist: "xml",
  wsf: "xml",
  svg: "xml",
  zsh: "bash",
  "c++": "cpp",
  "h++": "cpp",
  hh: "cpp",
  hxx: "cpp",
  cxx: "cpp",
  "c#": "csharp",
  mkdown: "markdown",
  mkd: "markdown",
  gemspec: "ruby",
  podspec: "ruby",
  thor: "ruby",
  irb: "ruby",
  golang: "go",
  jsp: "java",
  kts: "kotlin",
  ktm: "kotlin",
  ktx: "kotlin",
  pluto: "lua",
  mk: "makefile",
  mak: "makefile",
  make: "makefile",
  pl: "perl",
  pm: "perl",
  mm: "objectivec",
  objc: "objectivec",
  "obj-c": "objectivec",
  "obj-c++": "objectivec",
  "objective-c++": "objectivec",
  text: "plaintext",
  gyp: "python",
  ipython: "python",
  pycon: "python-repl",
  console: "shell",
  shellsession: "shell",
  mts: "typescript",
  cts: "typescript",
  vb: "vbnet",
  bash: "bash",
  c: "c",
  cc: "cpp",
  cjs: "javascript",
  cpp: "cpp",
  cs: "csharp",
  css: "css",
  diff: "diff",
  patch: "diff",
  bundle: "plaintext",
  bdl: "plaintext",
  gv: "plaintext",
  go: "go",
  graphql: "graphql",
  gql: "graphql",
  h: "c",
  hcl: "plaintext",
  hpp: "cpp",
  html: "xml",
  htm: "xml",
  http: "http",
  ini: "ini",
  ipynb: "json",
  java: "java",
  js: "javascript",
  json: "json",
  json5: "json",
  jsonc: "json",
  jsx: "javascript",
  kt: "kotlin",
  log: "plaintext",
  md: "markdown",
  markdown: "markdown",
  mjs: "javascript",
  php: "php",
  proto: "protobuf",
  py: "python",
  rb: "ruby",
  react: "javascript",
  rs: "rust",
  sh: "bash",
  sql: "sql",
  swift: "swift",
  tex: "latex",
  toml: "ini",
  ts: "typescript",
  tsx: "typescript",
  txt: "plaintext",
  vue: "xml",
  xml: "xml",
  yaml: "yaml",
  yml: "yaml"
}, i = [
  {
    names: ["c", "cpp", "objectivec", "rust", "swift", "go", "wasm"],
    load: e.native
  },
  {
    names: ["java", "kotlin", "csharp", "vbnet"],
    load: e.managed
  },
  {
    names: ["javascript", "typescript", "css", "less", "scss"],
    load: e.web
  },
  {
    names: ["python", "python-repl", "ruby", "perl", "lua", "r"],
    load: e.scripting
  },
  {
    names: ["bash", "shell", "makefile", "ini", "diff"],
    load: e.tooling
  },
  {
    names: ["json", "yaml", "xml", "http", "protobuf", "graphql", "sql"],
    load: e.data
  },
  { names: ["php", "php-template"], load: e.php },
  { names: ["markdown", "latex"], load: e.documents }
], o = new Map(i.flatMap(({ names: a, load: t }) => a.map((p) => [p, t])));
let s;
const c = (a) => {
  const t = a.trim().toLowerCase();
  return Object.prototype.hasOwnProperty.call(l, t) ? l[t] : o.has(t) ? t : "plaintext";
}, m = (a) => a.replace(/[&<>"']/g, (t) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
})[t]), h = () => s ?? (s = r().then(({ default: a }) => a.newInstance()).catch((a) => {
  throw s = void 0, a;
})), g = async (a, t) => {
  const p = o.get(t);
  if (!p)
    return !1;
  if (a.getLanguage(t))
    return !0;
  const { default: n } = await p();
  return a.getLanguage(t) || a.registerLanguage(t, n[t]), !0;
};
export {
  g as a,
  m as e,
  h as l,
  c as r
};
