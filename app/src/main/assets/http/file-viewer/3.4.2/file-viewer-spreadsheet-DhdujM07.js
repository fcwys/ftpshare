import { D as n } from "./file-viewer-word-D95NKsky.js";
const t = n.find((e) => e.id === "spreadsheet-openxml"), s = n.find((e) => e.id === "spreadsheet-dbf");
if (!t || !s)
  throw new Error("@file-viewer/renderer-spreadsheet could not locate the shared Spreadsheet format definition.");
const d = t, i = s, h = (e, o, a, f) => import("./spreadsheet-BuG1kYKf.js").then((r) => r.d).then(({ default: r }) => r(e, o, a, f)), l = {
  id: "file-viewer-renderer-spreadsheet",
  label: "Flyfish File Viewer Spreadsheet renderer",
  definitions: [d, i],
  handlers: [d, i].map((e) => ({
    rendererId: e.id,
    handler: h
  }))
};
export {
  l as s
};
