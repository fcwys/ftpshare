const Kn = Object.freeze({
  "zh-CN": {
    label: "简体中文",
    shortLabel: "简",
    language: "zh",
    script: "Hans",
    direction: "ltr",
    aliases: ["zh", "zh-SG", "zh-Hans"],
    fallback: "en-US"
  },
  "en-US": {
    label: "English",
    shortLabel: "EN",
    language: "en",
    direction: "ltr",
    aliases: ["en"],
    fallback: "en-US"
  },
  "ja-JP": {
    label: "日本語",
    shortLabel: "日",
    language: "ja",
    direction: "ltr",
    aliases: ["ja"],
    fallback: "en-US"
  },
  "zh-TW": {
    label: "繁體中文（台灣）",
    shortLabel: "繁·台",
    language: "zh",
    script: "Hant",
    direction: "ltr",
    aliases: ["zh-Hant"],
    fallback: "en-US"
  },
  "zh-HK": {
    label: "繁體中文（香港）",
    shortLabel: "繁·港",
    language: "zh",
    script: "Hant",
    direction: "ltr",
    aliases: ["zh-MO", "zh-Hant-HK", "zh-Hant-MO"],
    fallback: "en-US"
  },
  "de-DE": {
    label: "Deutsch",
    shortLabel: "DE",
    language: "de",
    direction: "ltr",
    aliases: ["de"],
    fallback: "en-US"
  },
  "ru-RU": {
    label: "Русский",
    shortLabel: "RU",
    language: "ru",
    direction: "ltr",
    aliases: ["ru"],
    fallback: "en-US"
  }
}), Zn = Object.freeze(Object.keys(Kn));
Object.freeze(Zn.map((e) => Object.freeze({ value: e, ...Kn[e] })));
const Ks = (e) => {
  var t;
  const r = String(e || "").trim().replace(/_/g, "-");
  if (!r)
    return;
  let n;
  try {
    n = typeof Intl < "u" && typeof Intl.getCanonicalLocales == "function" ? Intl.getCanonicalLocales(r)[0].toLowerCase() : r.toLowerCase();
  } catch {
    return;
  }
  if (!/^[a-z]{2,3}(?:-[a-z0-9]{1,8})*$/.test(n))
    return;
  const i = n.split("-"), a = i.findIndex((c, l) => l > 0 && c.length === 1), o = a < 0 ? i : i.slice(0, a), s = o[0];
  if (s === "zh") {
    const c = ((t = o[1]) === null || t === void 0 ? void 0 : t.length) === 4 ? o[1] : void 0, l = o.find((d, u) => u > 0 && /^[a-z]{2}$/.test(d));
    return c === "hans" ? "zh-CN" : l === "hk" || l === "mo" ? "zh-HK" : c === "hant" || l === "tw" ? "zh-TW" : "zh-CN";
  }
  return Zn.find((c) => Kn[c].language === s);
}, Hi = /* @__PURE__ */ new Map(), Fd = /* @__PURE__ */ new Map(), $i = /* @__PURE__ */ new Map(), Cd = /* @__PURE__ */ new WeakMap(), Mn = /* @__PURE__ */ new Set(), Rd = Object.freeze({}), ga = (e) => $i.get(e);
function lr(e, t, r) {
  if (e.length !== t.length)
    throw new RangeError("Incomplete locale dictionary");
  const n = {};
  for (let i = 0; i < e.length; i++)
    n[e[i]] = t[i];
  return Md(Object.freeze(n), r);
}
function Md(e, t) {
  if (t) {
    const r = {};
    for (const [n, i] of Object.entries(t)) {
      if (!i || typeof i.other != "string")
        throw new TypeError("Plural forms require an other message: " + n);
      for (const [a, o] of Object.entries(i))
        if (!["zero", "one", "two", "few", "many", "other"].includes(a) || typeof o != "string")
          throw new TypeError("Invalid locale plural form: " + n);
      Object.defineProperty(r, n, { value: Object.freeze({ ...i }), enumerable: !0 });
    }
    Cd.set(e, Object.freeze(r));
  }
  return e;
}
const ro = Object.freeze(Object.defineProperties({}, Object.fromEntries(Zn.map((e) => [e, { enumerable: !0, get: () => {
  var t;
  return ((t = ga(e)) === null || t === void 0 ? void 0 : t.messages) || Rd;
} }])))), Od = (e) => {
  var t;
  const r = Hi.get(e), n = Fd.get(e) || [];
  let i = r;
  n.length && (i = {
    messages: Object.freeze(Object.assign({}, r?.messages, ...n.map((a) => a.messages))),
    plurals: ((t = [...n].reverse().find((a) => a.plurals)) === null || t === void 0 ? void 0 : t.plurals) || r?.plurals
  }), i ? $i.set(e, i) : $i.delete(e), i?.plurals && i.plurals;
  for (const a of [...Mn])
    Mn.has(a) && a(e);
}, Wd = (e, t) => {
  for (const r of Zn)
    Hi.has(r) || (Hi.set(r, { messages: e[r], plurals: t[r] }), Od(r));
}, ji = (e) => {
  var t;
  return (t = ga(e)) === null || t === void 0 ? void 0 : t.messages;
}, no = (e) => {
  var t;
  return (t = ga(e)) === null || t === void 0 ? void 0 : t.plurals;
}, Nd = (e) => (Mn.add(e), () => {
  Mn.delete(e);
}), cr = ["archive.empty.message", "archive.empty.title", "archive.error.candidateInitTimeout", "archive.error.candidateReadTimeout", "archive.error.encryptedCheckTimeout", "archive.error.encryptedRequiresWorker", "archive.error.entryTooLarge", "archive.error.indexedDbUnavailable", "archive.error.nestedUnsupported", "archive.error.passwordRequired", "archive.error.title", "archive.error.tooLarge", "archive.error.workerInitFailed", "archive.error.workerUnsupported", "archive.loading.directoryReadyHint", "archive.loading.exporting", "archive.loading.extracting", "archive.loading.initializingCandidate", "archive.loading.initializingCandidateHint", "archive.loading.initializingWorker", "archive.loading.initializingWorkerHint", "archive.loading.readingDirectory", "archive.loading.readingDirectoryHint", "archive.loading.rendering", "archive.loading.workerFallback", "archive.loading.workerFallbackHint", "archive.notice.workerFallback", "archive.password.cancel", "archive.password.confirm", "archive.password.description", "archive.password.invalid", "archive.password.placeholder", "archive.password.required", "archive.password.title", "archive.preview.chooseFile", "archive.preview.downloadFile", "archive.preview.title", "archive.search.placeholder", "archive.sidebar.hide", "archive.sidebar.show", "archive.stats.summary", "archive.warning.encrypted", "binary.ui.binary.inspector.a17d48", "binary.ui.byte.8ed6f4", "binary.ui.hexadecimal.54b1a9", "binary.ui.none.71f8e7", "binary.ui.offset.ce6677", "binary.ui.selection.d1f8e5", "binary.ui.typed.values.4e4cf0", "binary.ui.worker.parsed.82ab13", "cad.error.exportFailed", "cad.error.parseFailed", "cad.inspector.blocks", "cad.inspector.drawn", "cad.inspector.entities", "cad.inspector.pages", "cad.inspector.title", "cad.layers.count", "cad.layers.merged", "cad.layers.title", "cad.state.loadingViewer", "cad.state.parsing", "cad.toolbar.colorSource", "cad.toolbar.exportImage", "cad.toolbar.fit", "cad.toolbar.monochrome", "cad.toolbar.zoomIn", "cad.toolbar.zoomOut", "chm.binaryToc", "chm.contents", "chm.directory", "chm.error", "chm.fullText", "chm.index", "chm.loading", "chm.manifest", "chm.menu", "chm.noContents", "chm.noIndex", "chm.noResults", "chm.opening", "chm.ready", "chm.search", "chm.searchHint", "chm.searchPlaceholder", "chm.searching", "chm.topicCount", "chm.topics", "chm.truncated", "chm.unavailable", "chm.wasm", "data.error.fontFaceUnsupported", "data.font.sample", "data.image.alt", "data.label.columns", "data.label.container", "data.label.exports", "data.label.format", "data.label.imports", "data.label.magic", "data.label.note", "data.label.objects", "data.label.rendering", "data.label.rows", "data.label.sampleRows", "data.label.sampleTable", "data.label.size", "data.note.aiSummary", "data.note.postscriptSummary", "data.note.webarchive", "data.title.ai", "data.title.avro", "data.title.eps", "data.title.font", "data.title.parquet", "data.title.sqlite", "data.title.summary", "data.title.wasm", "data.title.webarchive", "data.value.schemaRead", "data.value.schemaUnread", "design.adobeBrushResources.abr", "design.adobeBrushResources.brushBoundary", "design.adobeBrushResources.brushes", "design.adobeBrushResources.csh", "design.adobeBrushResources.empty", "design.adobeBrushResources.engine", "design.adobeBrushResources.metadata", "design.adobeBrushResources.noPreview", "design.adobeBrushResources.patterns", "design.adobeBrushResources.samples", "design.adobeBrushResources.search", "design.adobeBrushResources.shapes", "design.adobeBrushResources.size", "design.adobeBrushResources.vectorBoundary", "design.adobeBrushResources.version", "design.adobePresets.asl", "design.adobePresets.embedded", "design.adobePresets.empty", "design.adobePresets.engine", "design.adobePresets.gradients", "design.adobePresets.grd", "design.adobePresets.pat", "design.adobePresets.patterns", "design.adobePresets.resources", "design.adobePresets.search", "design.adobePresets.size", "design.adobePresets.styles", "design.adobePresets.version", "design.artboard.fallback", "design.designResources.aco", "design.designResources.ase", "design.designResources.colors", "design.designResources.empty", "design.designResources.groups", "design.designResources.search", "design.designResources.size", "design.designResources.ungrouped", "design.designResources.version", "design.fidelity.exact", "design.fidelity.high", "design.fidelity.partial", "design.fidelity.structure-only", "design.fidelity.unsupported", "design.idml.fit", "design.idml.frames", "design.idml.loading", "design.idml.page", "design.idml.ready", "design.idml.title", "design.indesignExchange.bytes", "design.indesignExchange.capped", "design.indesignExchange.characters", "design.indesignExchange.colors", "design.indesignExchange.empty", "design.indesignExchange.items", "design.indesignExchange.noGeometry", "design.indesignExchange.noStories", "design.indesignExchange.nodes", "design.indesignExchange.preview", "design.indesignExchange.search", "design.indesignExchange.stories", "design.indesignExchange.storiesLabel", "design.indesignExchange.story", "design.indesignExchange.structure", "design.indesignExchange.styles", "design.indesignExchange.title.icml", "design.indesignExchange.title.idms", "design.indesignExchange.title.inx", "design.indesignExchange.unresolved", "design.layer.locked", "design.postscript.fit", "design.postscript.loading", "design.postscript.page", "design.postscript.ready", "design.status.metadata-only", "design.status.preview", "design.status.structure-only", "design.status.unsupported-structure", "design.ui.a.preview.exists.only.when.indesign.28cc31", "design.ui.active.master.292374", "design.ui.adobe.illustrator.native.pgf.606fad", "design.ui.adobe.illustrator.selecting.preview.representation.8f529c", "design.ui.adobe.indesign.c33112", "design.ui.artboard.73f0ba", "design.ui.artboard.layers.nodes.768ef9", "design.ui.artboards.0b7d30", "design.ui.artboards.d8d8a5", "design.ui.blend.options.e3dab3", "design.ui.bounded.first.frame.preview.609410", "design.ui.bytes.dda44a", "design.ui.contiguous.objects.b753e5", "design.ui.creator.817b79", "design.ui.database.boundary.f40789", "design.ui.dpi.036751", "design.ui.embedded.preview.08818c", "design.ui.embedded.preview.0a32a6", "design.ui.entries.78be25", "design.ui.entries.expanded.manifest.a4e5c5", "design.ui.first.frame.9ceee4", "design.ui.format.database.pages.5a4511", "design.ui.fps.xfl.9e44dd", "design.ui.frames.elements.a5a0b3", "design.ui.frames.layers.583824", "design.ui.idml.pages.bc51ac", "design.ui.indesign.embedded.by.preview.87f77a", "design.ui.interactive.layer.composite.cec553", "design.ui.layers.18f822", "design.ui.layers.7c3bc0", "design.ui.layout.fragment.1fe731", "design.ui.merged.0c4455", "design.ui.native.pgf.08229f", "design.ui.native.pgf.scene.layers.and.artboards.0b75eb", "design.ui.native.pgf.unavailable.2cd1f7", "design.ui.native.pgf.unavailable.falling.back.to.a6cb99", "design.ui.next.idml.page.fe7930", "design.ui.next.illustrator.artboard.97698a", "design.ui.no.additional.packaged.resources.6a5c47", "design.ui.no.artboard.metadata.was.present.in.3be5bb", "design.ui.no.saved.document.preview.is.embedded.50f51e", "design.ui.none.71f8e7", "design.ui.only.modern.zip.xfl.based.fla.ebd4b1", "design.ui.opening.native.illustrator.scene.51c513", "design.ui.opening.native.pgf.private.source.scene.5c8fb3", "design.ui.opening.the.saved.pdf.compatible.representation.c7cb26", "design.ui.package.7431e3", "design.ui.paths.eb5db6", "design.ui.pdf.compatible.illustrator.surface.9a601c", "design.ui.pdf.compatible.surface.switch.to.native.1268f5", "design.ui.pdf.surface.c1bf72", "design.ui.postscript.pages.8024cc", "design.ui.preview.boundary.8378f0", "design.ui.preview.f1fbb2", "design.ui.preview.raster.1b4dda", "design.ui.previous.idml.page.aee2a6", "design.ui.previous.illustrator.artboard.2dc9be", "design.ui.pt.081718", "design.ui.px.0898ab", "design.ui.px.unsupported.feature.group.s.9000e5", "design.ui.read.limits.5290ec", "design.ui.read.notes.fc2bee", "design.ui.rendered.omitted.9e59bb", "design.ui.rendering.in.worker.3311db", "design.ui.rendering.selected.layers.2a5de9", "design.ui.resources.df7fbd", "design.ui.resources.eabdb3", "design.ui.restore.the.embedded.merged.composite.e26241", "design.ui.sequence.ecfa60", "design.ui.show.photoshop.layer.a96960", "design.ui.structure.only.ba4f09", "design.ui.symbols.resources.a2d8fc", "design.ui.the.native.indd.indt.layout.database.c5380b", "design.ui.this.native.structure.is.not.safely.d55fbd", "design.ui.this.xd.package.has.no.valid.714d44", "design.ui.timelines.ff46e7", "design.ui.unnamed.brush.30bf19", "design.ui.unnamed.shape.1b3a1c", "design.ui.unnamed.tip.0813e8", "design.ui.verified.structure.1a23e4", "design.ui.verified.xfl.document.a2f5b8", "design.ui.verified.xmp.packets.7a2b4a", "design.ui.worker.utf.8.xml.max.depth.bdc9b9", "design.ui.xmp.bytes.89338f", "dicom.error.renderFailed", "dicom.fit", "dicom.frames", "dicom.loading", "dicom.next", "dicom.previous", "dicom.rotateLeft", "dicom.rotateRight", "dicom.windowCenter", "dicom.windowWidth", "dicom.zoomIn", "dicom.zoomOut", "drawing.error.drawioNoElements", "drawing.error.drawioNoModel", "drawing.error.drawioParseFailed", "drawing.error.drawioTimeout", "drawing.error.excalidrawEmpty", "drawing.error.excalidrawTimeout", "drawing.error.plantumlRenderFailed", "drawing.error.svgParseFailed", "drawing.error.viewerInitFailed", "drawing.error.viewerLoadFailed", "drawing.plantuml.configure", "drawing.state.loading", "drawing.title.drawio", "drawing.title.excalidraw", "drawing.title.mermaid", "drawing.title.plantuml", "drawing.toolbar.fit", "drawing.toolbar.fitWidth", "drawing.toolbar.zoomIn", "drawing.toolbar.zoomOut", "ebook.itemCount", "ebook.reading", "ebook.toc", "eda.parser.binaryFallback", "eda.parser.binaryIndex", "eda.parser.cfbContainer", "eda.parser.coverage", "eda.parser.gdsLayout", "eda.parser.layout", "eda.parser.layoutGdsName", "eda.parser.layoutOasisName", "eda.parser.maxStreams", "eda.parser.noFootprint", "eda.parser.noGds", "eda.parser.noOasis", "eda.parser.noSymbol", "eda.parser.oasisFixture", "eda.parser.titleDraBinaryDrawing", "eda.parser.titleLayoutStructure", "eda.parser.titleOlbBinaryLibrary", "eda.parser.titleOrcadDrawingLibrary", "eda.parser.titleOrcadSymbolLibrary", "eda.ui.confidence.high", "eda.ui.confidence.low", "eda.ui.confidence.medium", "eda.ui.detail.keywords", "eda.ui.detail.layers", "eda.ui.detail.pins", "eda.ui.empty.noGeometry.description", "eda.ui.empty.noGeometry.title", "eda.ui.empty.noObjects.description", "eda.ui.empty.noObjects.title", "eda.ui.group.drawing", "eda.ui.group.footprint", "eda.ui.group.symbol", "eda.ui.header.binaryViewer", "eda.ui.header.cfbViewer", "eda.ui.header.entries", "eda.ui.header.format", "eda.ui.header.size", "eda.ui.kind.binary", "eda.ui.kind.storage", "eda.ui.kind.text", "eda.ui.layout.aria", "eda.ui.layout.summary", "eda.ui.layout.webglSummary", "eda.ui.meta.dbUnit", "eda.ui.meta.library", "eda.ui.meta.renderer", "eda.ui.meta.userUnit", "eda.ui.panel.diagnostics", "eda.ui.panel.entryCount", "eda.ui.panel.itemCount", "eda.ui.panel.layout", "eda.ui.panel.nodeCount", "eda.ui.panel.objects", "eda.ui.panel.overview", "eda.ui.panel.strings", "eda.ui.panel.tree", "eda.ui.plot.board", "eda.ui.plot.boardFailed", "eda.ui.plot.bottom", "eda.ui.plot.partial", "eda.ui.plot.single", "eda.ui.plot.toolpath", "eda.ui.plot.top", "eda.ui.plot.travel", "eda.ui.role.drawing", "eda.ui.role.footprint", "eda.ui.role.geometry", "eda.ui.role.library", "eda.ui.role.metadata", "eda.ui.role.net", "eda.ui.role.padstack", "eda.ui.role.property", "eda.ui.role.root", "eda.ui.role.symbol", "eda.ui.role.unknown", "eda.ui.search.placeholder", "eda.ui.selection.localStrings", "eda.ui.selection.none", "eda.ui.selection.storageDescription", "eda.ui.selection.storageTitle", "eda.ui.selection.title", "eda.ui.state.errorTitle", "eda.ui.state.loading", "eda.ui.stats.binaryStreams", "eda.ui.stats.confidence", "eda.ui.stats.footprints", "eda.ui.stats.properties", "eda.ui.stats.storageEntries", "eda.ui.stats.symbols", "eda.ui.stats.textStreams", "eda.ui.summary.layoutReady", "eda.ui.summary.layoutSafe", "eda.ui.summary.orcadSafe", "email.attachments.download", "email.attachments.empty", "email.attachments.nestedUnavailable", "email.attachments.opening", "email.attachments.title", "email.error.title", "email.loading.parsing", "email.mbox.subject", "email.mbox.summary", "email.meta.cc", "email.meta.date", "email.meta.from", "email.meta.to", "email.msg.bcc", "email.msg.close", "email.msg.inlineUnavailable", "email.msg.noBody", "email.msg.protected", "email.msg.rtfUnavailable", "email.msg.sender", "email.tabs.headers", "email.tabs.text", "epub.chapterFallback", "epub.loading", "epub.nextPage", "epub.previousPage", "epub.renderIncomplete", "epub.title", "error.beforeOperation", "error.blobUnavailable", "error.download", "error.exportHtml", "error.fileReadArrayBuffer", "error.fileReadDataUrl", "error.fileReadText", "error.imageDataUrlRead", "error.load", "error.localRead", "error.noDownloadSource", "error.noExportContent", "error.print", "error.printUnavailable", "error.printWindowBlocked", "error.remoteDownload", "error.sourceUnsupported", "error.stream", "error.unknown", "geo.action.fit", "geo.aria", "geo.attribution", "geo.basemap", "geo.basemap.custom", "geo.basemap.offline", "geo.bounds", "geo.engine", "geo.engine.maplibre", "geo.engine.svg", "geo.error.projection", "geo.error.unrecognized", "geo.error.unsupported", "geo.error.xmlParseFailed", "geo.featureCount", "geo.geometryTypes", "geo.loading", "geo.map", "geo.projection", "geo.title", "gitBundle.error.invalid", "gitBundle.error.missingPack", "gitBundle.file.choose", "gitBundle.file.noTree", "gitBundle.file.none", "gitBundle.history.empty", "gitBundle.meta.bundle", "gitBundle.meta.commits", "gitBundle.meta.deltas", "gitBundle.meta.objectFormat", "gitBundle.meta.objectTypes", "gitBundle.meta.objects", "gitBundle.meta.refs", "gitBundle.notice.delta", "gitBundle.title.fileTree", "gitBundle.title.history", "gitBundle.toolbar.summary", "image.alt", "image.lightbox.alt", "image.lightbox.close", "image.toolbar.rotateLeft", "image.toolbar.rotateRight", "image.toolbar.rotation", "loading.archive.hint", "loading.archive.label", "loading.audio.hint", "loading.audio.label", "loading.cad.hint", "loading.cad.label", "loading.csv.hint", "loading.csv.label", "loading.drawio.hint", "loading.drawio.label", "loading.dwf.hint", "loading.dwfx.hint", "loading.dwg.hint", "loading.eda.hint", "loading.eda.label", "loading.email.hint", "loading.email.label", "loading.epub.hint", "loading.epub.label", "loading.excalidraw.hint", "loading.excalidraw.label", "loading.generic.hint", "loading.generic.label", "loading.image.hint", "loading.image.label", "loading.msg.hint", "loading.ofd.hint", "loading.ofd.label", "loading.pdf.hint", "loading.pdf.label", "loading.presentation.hint", "loading.presentation.label", "loading.sheet.hint", "loading.sheet.label", "loading.umd.hint", "loading.umd.label", "loading.video.hint", "loading.video.label", "loading.word.hint", "loading.word.label", "loading.wordWorker.hint", "loading.xps.hint", "media.audio.description", "media.audio.title", "media.audio.unsupported", "media.midi.channelHeader", "media.midi.durationHeader", "media.midi.durationStat", "media.midi.install", "media.midi.instrumentFallback", "media.midi.instrumentHeader", "media.midi.loading", "media.midi.noteCountHeader", "media.midi.noteStat", "media.midi.parseFailed", "media.midi.title", "media.midi.trackFallback", "media.midi.trackHeader", "media.midi.trackStat", "media.midi.unknownInstrument", "media.video.codecUnsupportedAction", "media.video.codecUnsupportedBadge", "media.video.codecUnsupportedDescription", "media.video.codecUnsupportedTitle", "media.video.fullscreen", "media.video.hlsHint", "media.video.mute", "media.video.pause", "media.video.play", "media.video.seek", "media.video.softwareBadge", "media.video.softwareLoading", "media.video.softwareWorkerFailed", "media.video.title", "media.video.unmute", "media.video.unsupported", "model.error.daeEmpty", "model.error.parseFailed", "model.error.unsupported", "model.notice.signature", "model.state.loaded", "model.state.loading", "model.state.loadingSummary", "model.state.parseFailed", "model.summary.meshes", "model.summary.points", "model.toolbar.axes", "model.toolbar.fit", "model.toolbar.grid", "model.toolbar.rotate", "model.toolbar.wireframe", "ofd.error.empty", "ofd.error.parseFailed", "ofd.state.loading", "ofd.toolbar.documentPages", "ofd.toolbar.nextPage", "ofd.toolbar.noPages", "ofd.toolbar.pageNavigation", "ofd.toolbar.pageStatus", "ofd.toolbar.previousPage", "operation.download", "operation.exportHtml", "operation.print", "operation.zoomIn", "operation.zoomOut", "operation.zoomReset", "pdf.error.browserWindow", "pdf.error.canvasUnavailable", "pdf.error.loadFailed", "pdf.error.missingSource", "pdf.error.notLoaded", "pdf.error.unloaded", "pdf.export.pageTitle", "pdf.nav.itemCount", "pdf.nav.outlineEmpty", "pdf.nav.outlineFallbackTitle", "pdf.nav.outlineTab", "pdf.nav.outlineTitle", "pdf.nav.pageCount", "pdf.nav.pageLabel", "pdf.nav.pagesTab", "pdf.nav.pagesTitle", "pdf.nav.typeLabel", "pdf.state.loading", "pdf.thumbnail.alt", "pdf.toolbar.fitWidth", "pdf.toolbar.nextPage", "pdf.toolbar.previousPage", "pdf.toolbar.rotateLeft", "pdf.toolbar.rotateRight", "pdf.toolbar.toggleNavigation", "pdf.toolbar.zoomIn", "pdf.toolbar.zoomOut", "presentation.diagnostic.detail", "presentation.diagnostic.hint", "presentation.diagnostic.hint.PPTX_INVALID_ZIP", "presentation.diagnostic.hint.PPTX_NO_SLIDES", "presentation.diagnostic.hint.PPTX_WORKER_FAILED", "presentation.diagnostic.reason.PPTX_FILE_EMPTY", "presentation.diagnostic.reason.PPTX_FILE_TOO_LARGE", "presentation.diagnostic.reason.PPTX_INVALID_ZIP", "presentation.diagnostic.reason.PPTX_MISSING_CONTENT_TYPES", "presentation.diagnostic.reason.PPTX_MISSING_PRESENTATION", "presentation.diagnostic.reason.PPTX_MISSING_SLIDE", "presentation.diagnostic.reason.PPTX_NO_SLIDES", "presentation.diagnostic.reason.PPTX_PARSE_FAILED", "presentation.diagnostic.reason.PPTX_SLIDE_RENDER_FAILED", "presentation.diagnostic.reason.PPTX_WORKER_FAILED", "presentation.diagnostic.stage", "presentation.error.parseFailed", "presentation.error.title", "presentation.ppt.error.assetHint", "presentation.ppt.error.parseFailed", "presentation.ppt.error.title", "presentation.ppt.state.loading", "presentation.slideshow.exit", "presentation.slideshow.hint", "presentation.slideshow.start", "presentation.state.loading", "preview.downloading", "preview.reading", "preview.streamingPdf", "psd.action.fit", "psd.action.hideAll", "psd.action.showAll", "psd.layers.empty", "psd.layers.hidden", "psd.layers.redrawable", "psd.layers.title", "psd.title", "signature.panel.checksFailed", "signature.panel.checksIncomplete", "signature.panel.close", "signature.panel.hide", "signature.panel.reviewValidation", "signature.panel.show", "signature.panel.title", "signature.panel.validationNotices", "signature.state.invalid", "signature.state.pending", "signature.state.valid", "signature.ui.accuracy.12a3a4", "signature.ui.aead.mode.0cdcf9", "signature.ui.algorithm.02f024", "signature.ui.archival.evidence.17b2e6", "signature.ui.archive.timestamp.chains.0bb476", "signature.ui.archive.timestamp.s.parsed.f400f9", "signature.ui.archive.timestamps.548a13", "signature.ui.armor.type.d90919", "signature.ui.ascii.armored.8275d0", "signature.ui.asic.package.edd529", "signature.ui.associated.signature.container.0599c5", "signature.ui.base64url.payload.5a6cdf", "signature.ui.cades.signingcertificatev2.125f12", "signature.ui.certificate.042c9a", "signature.ui.certificate.6ca9e8", "signature.ui.certificate.not.matched.4e6a84", "signature.ui.certificate.signature.974399", "signature.ui.certificates.b3e4eb", "signature.ui.chain.timestamp.838ded", "signature.ui.choose.evidencerecord.protected.content.ed2331", "signature.ui.choose.openpgp.public.verification.keys.1b4faf", "signature.ui.choose.original.content.9fefe9", "signature.ui.choose.original.openpgp.signed.content.25903f", "signature.ui.choose.the.original.file.to.compare.050ce0", "signature.ui.classification.94c2a3", "signature.ui.cms.content.type.496884", "signature.ui.cms.rfc.3161.rfc.5544.bounded.184403", "signature.ui.compressed.1238ea", "signature.ui.compressed.openpgp.data.did.not.expose.c7ecf7", "signature.ui.contained.document.d10a62", "signature.ui.contained.document.preview.610ff8", "signature.ui.contained.documents.1a4aed", "signature.ui.container.summary.bdd0e6", "signature.ui.content.digest.a3ab15", "signature.ui.content.unavailable.6886f1", "signature.ui.created.accf40", "signature.ui.crls.094cb8", "signature.ui.cryptographic.container.5168db", "signature.ui.cryptographic.signature.c5cee8", "signature.ui.cryptographic.signature.invalid.b99f60", "signature.ui.cryptographic.signature.valid.93aead", "signature.ui.data.uri.a46f09", "signature.ui.detached.bbbf4e", "signature.ui.detached.payload.d2448e", "signature.ui.detached.signature.verification.188470", "signature.ui.detected.format.0c8a72", "signature.ui.digest.algorithm.5b4cb2", "signature.ui.digest.algorithms.c099a5", "signature.ui.document.preview.2ee0ab", "signature.ui.documents.687c82", "signature.ui.does.not.match.3c0ba3", "signature.ui.encapsulated.content.a1dd6f", "signature.ui.encrypted.bde2fb", "signature.ui.encrypted.openpgp.data.is.inspection.only.e40345", "signature.ui.evidence.digest.vs.original.357896", "signature.ui.evidence.record.ad9cdf", "signature.ui.expires.a99be3", "signature.ui.extracted.literal.data.exceeds.the.nested.38a726", "signature.ui.failure.info.6c3ba0", "signature.ui.filename.a3cbb9", "signature.ui.fingerprint.fed4c9", "signature.ui.first.evidence.digest.97980c", "signature.ui.full.archival.validation.b7f535", "signature.ui.generation.time.8a9b2b", "signature.ui.hash.algorithm.917ccc", "signature.ui.included.certificates.5aa167", "signature.ui.inflated.total.e12e1a", "signature.ui.inspecting.signature.and.timestamp.structures.locally.7ce0cc", "signature.ui.inspection.failed.1fb1d0", "signature.ui.integrity.protected.781297", "signature.ui.invalid.54e07a", "signature.ui.issuer.2587e4", "signature.ui.issuer.fingerprints.5cc1ef", "signature.ui.issuer.key.ids.14896c", "signature.ui.jades.related.properties.24cc16", "signature.ui.json.web.signature.8d3b8d", "signature.ui.jws.parsed.verification.key.or.payload.fd738a", "signature.ui.jws.signature.invalid.d3137a", "signature.ui.jws.signatures.valid.45d54e", "signature.ui.jws.summary.5cd34c", "signature.ui.key.fingerprint.aaf1a9", "signature.ui.key.id.4ade01", "signature.ui.key.id.unavailable.386d2a", "signature.ui.key.metadata.13db5d", "signature.ui.keys.e5651c", "signature.ui.literal.data.preview.646f29", "signature.ui.literal.data.was.extracted.but.no.386863", "signature.ui.matched.document.0f3134", "signature.ui.matches.ee2dbd", "signature.ui.media.type.77e4c3", "signature.ui.message.imprint.5addc3", "signature.ui.message.imprint.algorithm.5c1dbc", "signature.ui.metadata.hash.protected.942921", "signature.ui.nested.preview.is.disabled.because.exceeds.9108b1", "signature.ui.no.816c52", "signature.ui.no.compatible.nested.renderer.is.installed.2c9897", "signature.ui.no.compatible.nested.renderer.is.installed.3d7e85", "signature.ui.no.contained.document.was.found.56328c", "signature.ui.no.safely.extractable.literal.data.is.891a41", "signature.ui.nonce.3aed2d", "signature.ui.not.checked.22705e", "signature.ui.not.detected.a5cb42", "signature.ui.not.extracted.cd7e24", "signature.ui.not.performed.0c6a89", "signature.ui.not.supplied.25fa1c", "signature.ui.not.verified.c75397", "signature.ui.only.public.metadata.is.exposed.secret.cc9299", "signature.ui.openpgp.05835a", "signature.ui.openpgp.parsing.runs.browser.local.inside.1623a8", "signature.ui.openpgp.rpgp.wasm.6cb1b1", "signature.ui.openpgp.summary.f9e7d1", "signature.ui.opt.in.bounded.zip.worker.6a02c6", "signature.ui.optional.lazy.worker.wasm.986d54", "signature.ui.ordering.d3ed86", "signature.ui.original.content.b9d592", "signature.ui.original.content.is.required.4e89df", "signature.ui.original.document.mapping.required.5578a3", "signature.ui.original.required.95cf87", "signature.ui.original.supplied.581ca6", "signature.ui.packet.count.308f5c", "signature.ui.packet.types.2a59ca", "signature.ui.parsed.metadata.only.f0ba09", "signature.ui.payload.preview.21beba", "signature.ui.payload.required.a32535", "signature.ui.payload.size.6e03ab", "signature.ui.payload.unavailable.ffcf3b", "signature.ui.policy.oid.3ad507", "signature.ui.present.4e9f7a", "signature.ui.protected.header.bab312", "signature.ui.protected.original.content.3ababd", "signature.ui.public.jwk.verification.keys.40f129", "signature.ui.public.key.affb45", "signature.ui.public.key.algorithm.69be1d", "signature.ui.public.key.curve.d05166", "signature.ui.public.key.or.original.required.204142", "signature.ui.public.key.required.4cdfc5", "signature.ui.recipients.78cbf8", "signature.ui.reduced.hash.tree.nodes.a0f158", "signature.ui.result.5faa59", "signature.ui.rfc.3161.timestamp.58248c", "signature.ui.rfc.4998.structural.bounded.41444f", "signature.ui.rfc.5544.timestampeddata.f1750c", "signature.ui.rfc.7515.public.key.verify.b4d206", "signature.ui.security.and.trust.boundary.0fc870", "signature.ui.security.and.validation.boundaries.de6c50", "signature.ui.security.boundaries.19ff5f", "signature.ui.serial.number.a5349d", "signature.ui.serialization.892823", "signature.ui.sha.256.fingerprint.b98c7c", "signature.ui.signature.2f32be", "signature.ui.signature.9556e5", "signature.ui.signature.algorithm.601824", "signature.ui.signature.bytes.8d4134", "signature.ui.signature.evidence.members.cb5f36", "signature.ui.signature.metadata.a35935", "signature.ui.signature.not.checked.98ef0a", "signature.ui.signature.s.5167b7", "signature.ui.signature.timestamp.tokens.1b9092", "signature.ui.signatures.and.evidence.10d85e", "signature.ui.signatures.e4cf03", "signature.ui.signed.content.type.c0f982", "signature.ui.signed.message.digest.84d8d2", "signature.ui.signer.58e1dd", "signature.ui.signer.identifier.6aa443", "signature.ui.signers.e01e92", "signature.ui.signing.time.f74d88", "signature.ui.source.size.b608b7", "signature.ui.status.bae7d5", "signature.ui.status.code.fcbb29", "signature.ui.status.text.b68390", "signature.ui.subject.8d183d", "signature.ui.subject.key.identifier.71af2c", "signature.ui.subkeys.d35a7c", "signature.ui.supply.one.or.more.public.keys.cfb238", "signature.ui.supply.the.detached.payload.to.preview.b0d906", "signature.ui.supply.the.original.content.to.compare.167006", "signature.ui.symmetric.algorithm.b57fe8", "signature.ui.temporal.evidence.entries.46c366", "signature.ui.the.container.does.not.include.previewable.d0b3f9", "signature.ui.the.content.was.extracted.but.no.baea5a", "signature.ui.this.contained.document.exceeds.the.configured.c1719c", "signature.ui.timestamp.authority.bc3c7b", "signature.ui.timestamp.response.da81cf", "signature.ui.timestamp.signature.check.0ddbeb", "signature.ui.timestamp.signatures.b20626", "signature.ui.timestamp.structure.parsed.b32961", "signature.ui.tsa.certificate.requested.1ba199", "signature.ui.type.3deb74", "signature.ui.unprotected.header.43bbaf", "signature.ui.user.ids.250639", "signature.ui.valid.a4aefa", "signature.ui.valid.from.160fde", "signature.ui.valid.until.c8214d", "signature.ui.validation.boundaries.f9e13b", "signature.ui.verification.key.file.s.supplied.a5f723", "signature.ui.verification.key.fingerprint.603ea8", "signature.ui.verification.key.id.5513a9", "signature.ui.verification.keys.e72433", "signature.ui.verification.note.a5d1f9", "signature.ui.xml.signature.metadata.parsed.canonicalization.not.b71f6e", "signature.ui.xml.signature.metadata.references.document.s.50933a", "signature.ui.yes.5397e0", "spreadsheet.comments.close", "spreadsheet.comments.count", "spreadsheet.comments.empty", "spreadsheet.comments.jump", "spreadsheet.comments.more", "spreadsheet.comments.note", "spreadsheet.comments.open", "spreadsheet.comments.resolved", "spreadsheet.comments.thread", "spreadsheet.comments.title", "spreadsheet.comments.unknown", "spreadsheet.comments.warning", "spreadsheet.error.parseFailed", "spreadsheet.error.workerFailed", "spreadsheet.loading.hint", "spreadsheet.loading.kicker", "spreadsheet.loading.streaming", "spreadsheet.loading.title", "spreadsheet.password.cancelled", "spreadsheet.password.decryptFailed", "spreadsheet.password.invalid", "spreadsheet.password.retry", "spreadsheet.password.title", "spreadsheet.password.unsupported", "spreadsheet.state.cachedRows", "spreadsheet.state.parsingWorkbook", "spreadsheet.state.preparingSheet", "spreadsheet.state.preparingSheetNamed", "spreadsheet.state.rows", "spreadsheet.state.rowsAndColumns", "spreadsheet.tabs.ariaLabel", "state.currentFile", "state.empty.message", "state.empty.title", "state.error.title", "state.ready.message", "state.ready.title", "state.unsupported.description", "state.unsupported.install.description", "state.unsupported.install.message", "state.unsupported.install.title", "state.unsupported.message", "state.unsupported.rendererTip", "state.unsupported.title", "text.code.firstSegment", "text.code.formattedPreview", "text.code.indexingLargeFile", "text.code.lastSegment", "text.code.lineCount", "text.code.loadingHighlight", "text.code.nextSegment", "text.code.previousSegment", "text.code.showFormatted", "text.code.showOriginal", "text.code.virtualized", "text.html.preview", "text.html.safePreview", "text.html.source", "text.lrc.annotated", "text.lrc.lyrics", "text.lrc.note", "text.lrc.source", "text.lrc.wrap", "text.patch.summary", "text.xml.diagnostics", "text.xml.renderedTitle", "text.xml.viewRendered", "text.xml.viewSource", "toolbar.download", "toolbar.downloadTitle", "toolbar.exportHtml", "toolbar.exportHtmlTitle", "toolbar.more", "toolbar.print", "toolbar.printDirect", "toolbar.printMask", "toolbar.printMaskAdd", "toolbar.printMaskCancel", "toolbar.printMaskClear", "toolbar.printMaskConfirm", "toolbar.printMaskHint", "toolbar.printMaskTitle", "toolbar.printStampRemove", "toolbar.printStampResize", "toolbar.printStampUpload", "toolbar.printTitle", "toolbar.search", "toolbar.searchClear", "toolbar.searchClose", "toolbar.searchNext", "toolbar.searchPlaceholder", "toolbar.searchPrevious", "toolbar.theme", "toolbar.themeToDark", "toolbar.themeToLight", "toolbar.zoomGroup", "toolbar.zoomIn", "toolbar.zoomOut", "toolbar.zoomReset", "typst.error.assetHint", "typst.error.svgParseFailed", "typst.error.timeout", "typst.error.timeoutHint", "typst.error.title", "typst.error.wasmLoadFailed", "typst.loading.hint", "typst.loading.title", "typst.pageSummary.empty", "typst.pageSummary.ready", "typst.status.compiling", "typst.status.failed", "typst.status.rendered", "typst.summaryRenderer", "ui.archive.ui.file.971c41", "ui.chm.ui.chm.topic.8e67cb", "ui.data.ui.x.layers.ag.psd.7900d0", "ui.dicom.ui.dicom.image.viewport.ee1ec0", "ui.drawing.ui.diagram.preview.e53a74", "ui.drawing.ui.diagrams.net.preview.2b1dc3", "ui.drawing.ui.draw.io.local.svg.preview.4eff7a", "ui.drawing.ui.excalidraw.rough.js.preview.899b17", "ui.drawing.ui.plantuml.source.preview.89583d", "ui.mindmap.ui.xmind.canvas.drag.to.pan.pinch.cd3061", "ui.presentation-ppt.ui.slide.18e030", "ui.text.ui.lines.24e137", "ui.typst.ui.page.2a4109", "ui.typst.ui.typst.document.b37fc0", "ui.typst.ui.typst.preview.pages.7e618f", "umd.chapterFallback", "umd.emptyContent", "umd.error.invalidFile", "umd.error.unexpectedEnd", "umd.galleryFallback", "umd.loading", "umd.nextChapter", "umd.previousChapter", "umd.title", "umd.warningBodyTooShort", "word.body", "word.body.empty", "word.error.invalidDocx", "word.error.missingOdfContent", "word.error.odfXmlParseFailed", "word.page.empty", "word.page.fallback", "word.title.openDocumentPresentation", "word.title.openDocumentText", "word.title.rtf", "xmind.badge.callout", "xmind.badge.collapsed", "xmind.badge.floating", "xmind.badge.paused", "xmind.badge.summary", "xmind.error.noCanvas", "xmind.error.unrecognized", "xmind.imageResource", "xmind.state.loading", "xmind.stats.depth", "xmind.stats.nodes", "xmind.stats.template", "xmind.stats.theme", "xmind.toolbar.fit", "xmind.toolbar.fitTitle", "xmind.toolbar.zoomIn", "xmind.toolbar.zoomOut", "xml.diagnostics", "xml.viewRendered", "xml.viewSource"], Bd = lr(cr, ["打开文件时才会解压所选内容。", "选择文件预览", "{label} 初始化超时", "{label} 读取目录超时", "{label} 加密检测超时", "该压缩包包含加密内容，需要发布 libarchive Worker/WASM 后才能在线解密预览。", "压缩包内文件 {name} 体积 {size} 超过预览上限 {limit}。", "IndexedDB 不可用", "不支持 .{type} 格式的在线预览，请下载后预览或转换为支持的格式", "已取消输入密码，无法预览加密压缩包。", "压缩包预览提示", "压缩包体积 {size} 超过安全上限 {limit}，请下载后在本地解压。", "压缩包 Worker 初始化失败", "当前浏览器不支持 Web Worker。", "目录读取完成后，点击内部文件才会按需解压。", "正在导出 {name}...", "正在按需解压 {name}...", "正在初始化 {label}...", "如果当前服务器没有正确发布 Worker/WASM，会自动切换兼容模式。", "正在初始化压缩包解析 Worker...", "大文件会在 Worker 中解析，避免阻塞主线程。", "正在读取压缩包目录...", "大文件会在 Worker 中解析，避免阻塞主线程。", "正在渲染 {name}...", "Worker 不可用，正在切换 ZIP/TAR 兼容模式...", "兼容模式无需额外静态 Worker，适合手机 WebView 或本地临时服务器。", "当前环境的 libarchive Worker 未能启动，已自动切换到 ZIP/TAR/GZIP 兼容模式。RAR、7z 等格式仍建议发布 vendor/libarchive/worker-bundle.js 与 libarchive.wasm。", "取消", "解锁预览", "该压缩包包含加密内容，需要密码才能继续读取目录或预览内部文件。", "密码不正确或无法解密，请重新输入。", "压缩包密码", "请输入密码后继续。", "请输入压缩包密码", "请选择一个文件", "下载文件", "压缩包内预览", "筛选压缩包内文件", "隐藏压缩包文件列表", "显示压缩包文件列表", "{count} 个文件 · {size} · {previewable} 个可直接预览", "检测到加密内容，输入正确密码后即可预览；密码仅在当前会话中传递给 libarchive Worker。", "二进制检查器", "字节 {p0}：{p1}", "十六进制", "无", "偏移量", "选区", "类型化数值", "{p0} · {p1} · 已由 Worker 解析", "图片导出失败：{message}", "CAD 文件解析失败", "块", "绘制", "实体", "页面", "结构", "{count} 项", "{name}（已合并 {count} 个同名图层）", "图层", "正在加载 CAD 预览器...", "正在解析 CAD...", "彩色", "下载 {format} 图片", "适配", "黑白", "放大", "缩小", "二进制目录", "目录", "正在读取 CHM 目录…", "CHM 预览失败", "全文索引", "索引", "正在打开 CHM…", "正在构建帮助目录…", "目录", "没有可显示的目录。", "没有可显示的关键词索引。", "没有找到匹配内容。", "正在打开主题…", "离线安全预览", "搜索", "输入至少两个字符搜索当前 CHM。", "搜索主题和正文", "正在搜索…", "主题数：{count}", "个主题", "结果已按安全与性能上限截断。", "没有找到可打开的主题。", "正在加载本地 WASM…", "当前浏览器不支持 FontFace API", "Flyfish Viewer 轻量预览 AaBbCc 1234567890", "资产预览", "列数", "容器", "导出", "格式", "导入", "Magic", "说明", "对象数", "渲染方式", "行数", "示例行", "示例表", "大小", "非 PDF-compatible AI 按摘要展示", "PostScript 摘要展示", "安全提取可读片段，不执行网页脚本", "Illustrator 文件摘要", "Avro 对象容器预览", "EPS 矢量文件摘要", "字体文件预览", "Parquet 列式数据预览", "SQLite 数据库预览", "数据资产摘要", "WebAssembly 模块预览", "WebArchive 摘要预览", "已读取", "未读取", "Photoshop 笔刷库", "展示文件中实际解码的笔尖/图案及预设参数，不模拟 Photoshop 笔触引擎。", "笔刷预设", "Photoshop 自定形状", "没有匹配的资源", "解析引擎", "元数据", "无像素预览", "图案", "笔尖像素", "筛选名称、ID 或类型", "形状", "文件大小", "路径几何已解析；减去、相交、排除等 Photoshop 布尔运算仅保留元数据，不冒充最终栅格效果。", "版本", "Photoshop 图层样式库", "内嵌图案", "没有匹配的预设", "解析引擎", "渐变", "Photoshop 渐变库", "Photoshop 图案库", "图案", "资源数", "筛选名称、ID 或效果", "文件大小", "图层样式", "版本", "画板 {index}", "Adobe Photoshop 色板", "Adobe 交换色板", "颜色", "没有匹配的颜色", "分组", "筛选名称、色值或模型", "文件大小", "未分组", "版本", "精确", "高", "部分支持", "仅结构", "不支持", "适合窗口", "个对象", "正在渲染页面", "页", "CPU WASM 页面渲染", "Adobe InDesign IDML", "文件", "该面板已达到安全 DOM 上限，仅显示前部内容；上方统计仍代表完整解析结果。", "字符", "颜色", "没有记录", "页面对象", "该文件没有可验证的页面对象几何；请查看内容和结构清单。", "该文件没有可显示的故事内容。", "XML 节点", "版面", "筛选故事、对象或样式", "内容", "故事", "故事", "结构", "样式", "Adobe InCopy 内容", "Adobe InDesign 片段", "Adobe InDesign 旧版交换", "未映射元素", "{label} · 已锁定", "适合窗口", "正在格式化页面", "页", "URW Base35 字体 · ICC CMYK", "仅 XMP", "内嵌预览", "仅结构", "不支持的结构", "仅当 InDesign 在已验证结构的 XMP 包中保存了 JPEG/PNG 缩略图时，才有预览。完整版面渲染仍需要 InDesign/IDML 转换。", "活动主页面", "Adobe Illustrator · 原生 PGF", "Adobe Illustrator · 正在选择预览表示", "Adobe InDesign {p0}", "画板 {p0}", "画板：{p0} · 图层：{p2} · 节点：{p3} · {p4}", "画板（{p0}）", "画板", "混合选项", "{p0} 有界首帧预览", "{p0} 字节", "连续对象", "创建工具", "数据库边界", "{p0}×{p1}，{p2} DPI", "{p0} 内嵌预览", "内嵌预览", "条目数：{p0} · {p1}", "条目数：{p0} · 解压后 {p1} · 清单 {p2}", "首帧", "格式 {p0} · {p1} · 数据库页数 {p2}", "{p0} × {p1} · {p2} fps · XFL {p3}", "{p0} · 帧数：{p1} · 元素数：{p2}{p3}", "帧数：{p0} · 图层数：{p1}", "IDML 页面", "InDesign 内嵌预览：{p0} × {p1}", "交互式图层合成", "图层（{p0}）", "{p0} · {p1} × {p2} · 图层数：{p3} · {p4} {p5}", "{p0} 版面片段", "合成图", "原生 PGF", "原生 PGF 场景 · 图层与画板来自 illustrator-pgf", "原生 PGF 不可用：{p0}", "原生 PGF 不可用：{p0}。改用 PDF 相容表面。", "下一页 IDML", "下一个 Illustrator 画板", "没有其他封装资源。", "有界读取的 AGC 结构中没有画板元数据。", "未内嵌已保存的文档预览。", "无", "仅接受现代 ZIP/XFL 格式的 FLA。静态舞台在限制范围内显示首帧形状、文本、符号和 PNG/JPEG 实例；省略效果时，以时间轴和资源清单为准。", "正在打开原生 Illustrator 场景…", "正在独立 Worker 中打开原生 PGF／私有来源场景…", "正在打开已保存的 PDF 相容表示…", "封装包", "{p0} × {p1} · 路径数：{p2}", "PDF 相容的 Illustrator 表面", "PDF 相容表面 · 切换到原生 PGF 可查看已解析的画板和图层", "PDF 表面", "PostScript 页面", "预览边界", "预览", "预览栅格", "上一页 IDML", "上一个 Illustrator 画板", "{p0} × {p1} pt", "{p0} · {p1} px · {p2}°", "{p0} · {p1} × {p2}px · {p3} · 不支持的功能组：{p4}", "读取限制", "读取说明", "已渲染：{p0} · 已省略：{p1}", "正在 Worker 中渲染 {p0}…", "正在渲染所选图层…", "资源（{p0}）", "资源数：{p0} · {p1} {p2}", "恢复内嵌合成图", "{p0}（序列 {p1}）", "显示 Photoshop 图层 {p0}", "仅结构", "符号数：{p0} · 资源数：{p1}", "原生 INDD/INDT 版面数据库属于专有格式。浏览器读取器仅跟随已声明的主页面和连续 XMP 对象，不扫描任意二进制字节来猜测 JPEG 或 PNG 签名。", "无法安全定位此原生结构。", "此 XD 包没有通过限制校验的 PNG/JPEG 预览图，仍可查看清单、画板结构和资源列表。", "时间轴（{p0}）", "（未命名笔刷）", "（未命名形状）", "（未命名笔尖）", "已验证的结构", "已验证的 XFL 文档", "已验证的 XMP 包", "Worker · UTF-8 XML · 最大深度 {p0} · 图层数 {p1}", "XMP 字节数", "无法渲染此 DICOM 文件。", "适合视图", "帧数：{count}", "正在加载 DICOM ...", "下一帧", "上一帧", "向左旋转", "向右旋转", "窗位", "窗宽", "放大", "缩小", "当前 Draw.io 文件没有可预览图元。", "当前 Draw.io 文件没有可直接渲染的 mxGraphModel。", "Draw.io XML 解析失败：{message}", "diagrams.net 官方 Viewer 加载超时，自动切换本地 SVG 预览", "Excalidraw 文件中没有可预览图元", "Excalidraw SVG 导出超时，自动切换 rough.js 兼容渲染", "PlantUML SVG 渲染失败：{status}", "SVG 解析失败", "diagrams.net viewer 未正确初始化", "diagrams.net viewer 加载失败", "源码预览。配置 options.drawing.plantumlServerUrl 可渲染 SVG。", "正在加载绘图预览...", "Draw.io 离线 SVG 预览", "Excalidraw SVG 预览", "Mermaid SVG 预览", "PlantUML SVG 预览", "适合", "适合宽度", "放大", "缩小", "{count} 项", "阅读中", "目录", "该文件不是标准 CFB 容器，已退化为安全的二进制字符串索引预览。", "未识别为 CFB 容器，已使用二进制字符串索引模式展示可读信息。", "已识别为 Microsoft Compound File / OLE2 复合文档容器，并在浏览器端解析目录与流。", "已索引 {streams} 个条目、{strings} 个可读字符串、{entities} 个 EDA 结构候选。", "已识别为标准 GDSII 二进制版图记录，并在浏览器端解析几何预览和结构索引。", "已解析 {layout}: {structures} 个 structure、{elements} 个几何/引用/文本元素，可在版图预览面板中拖动查看。", "GDSII 版图", "OASIS 文本结构", "仅展示前 {count} 个 CFB 项，完整文件仍可下载后在专业 EDA 工具中打开。", "未发现明确的封装、图形或 padstack 候选，文件可能使用了私有二进制数据库编码。", "未发现明确的 GDSII 版图结构候选。文件可能不是标准 GDSII 二进制或使用了专有封装。", "未发现明确的 OASIS 版图结构候选。OASIS 完整几何浏览通常需要专业版图库或独立 WASM/TS 内核，当前前端包会安全展示头部、字符串、属性和二进制结构线索。", "未发现明确的元件符号候选，文件可能使用了私有二进制编码或需要专业工具导出 ASCII/XML 后再检查。", "已识别为 OASIS 文本结构夹具，并在浏览器端解析几何预览和结构索引；真实 SEMI 二进制 OASIS 仍走安全索引与后续独立内核路线。", "DRA 二进制图纸", "{type} 版图结构", "OLB 二进制库", "OrCAD / Allegro 图纸库", "OrCAD Capture 元件符号库", "高", "低", "中", "关键词", "图层", "引脚", "已读取 {layout} 头部和 structure 信息，但未发现 boundary、path、text 或 reference 元素。", "没有可绘制几何", "仍可从结构树、属性和字符串索引中查看可读内容。", "没有明确对象候选", "图纸信息", "封装图形", "元件符号", "二进制结构预览器", "CFB 结构预览器", "条目", "格式", "大小", "二进制", "目录", "文本", "{layout} 版图预览", "{structures} 个结构 · {elements} 个元素", "WebGL · {elements} 个元素", "数据库单位", "库", "渲染器", "用户单位", "诊断", "{count} 条目", "{count} 项", "版图预览", "{count} 节点", "EDA 对象", "解析概览", "可读字符串", "结构树", "叠层预览", "无法合并图层，仍可查看单层", "底面", "部分指令无法还原，仅供预览", "当前层", "刀路", "顶面", "空移", "图纸", "封装", "几何", "库", "元数据", "网络", "Padstack", "属性", "根", "元件符号", "未知", "筛选路径、角色、属性或文本", "当前条目字符串", "未选择", "该节点用于组织下级流，没有可直接展示的文本或十六进制片段。", "目录条目", "当前条目", "EDA 预览提示", "正在解析 {type}...", "二进制流", "可信度", "封装", "属性", "目录", "符号", "文本流", "{layout} 属于芯片版图工程文件。预览器已在浏览器端解析可识别几何，小图生成 SVG，大图自动切换 WebGL canvas，同时保留结构、字符串和诊断索引。", "GDSII / OASIS 属于芯片版图工程文件。预览器优先索引结构、属性、可读字符串和二进制线索，并在纯前端安全退化。", "OLB / DRA 属于 OrCAD / Allegro 生态的私有设计数据。预览器优先解析 CFB 结构、对象候选、属性和可读文本，并在纯前端安全退化。", "下载附件", "暂无附件", "当前运行环境未提供附件嵌套预览入口，请下载 {name} 后查看。", "正在打开附件 {name}...", "附件", "邮件预览提示", "正在解析邮件...", "{filename} · 第 1 封", "MBOX 共识别 {count} 封邮件，当前展示第 1 封。", "抄送", "时间", "发件人", "收件人", "密送", "关闭附件预览", "部分内嵌图片无法显示，原始附件仍保留。", "此 Outlook 项目不含可读邮件正文，已展示元数据及内嵌附件。", "此邮件包含加密或签名内容，本预览器不进行解密或签名验证。", "富文本正文暂不可渲染，已尽可能显示纯文本正文。仅含 RTF 的邮件需要安装 RTF 预览能力。", "代发人", "头信息", "正文", "章节 {index}", "正在解析 EPUB...", "下一页", "上一页", "EPUB 正文渲染未完成，请刷新后重试", "EPUB 电子书", "操作前置校验失败", "当前运行环境不支持 Blob，无法读取文件内容。", "下载失败", "导出 HTML 失败", "读取文件二进制内容失败。", "读取文件 Data URL 失败。", "读取文件文本内容失败。", "读取图片数据失败。", "加载文件异常", "读取文件异常", "当前没有可下载的源文件", "当前没有可导出的预览内容", "打印失败", "当前文件类型不支持完整打印，请下载原文件后在本地应用中打印", "浏览器拦截了打印窗口", "文件下载失败", "不支持当前文件来源输入。", "加载 PDF 流式预览异常", "未知错误", "适配范围", "地理数据 SVG 预览", "地图来源", "底图", "自定义瓦片", "离线空底图", "范围", "渲染引擎", "MapLibre 矢量地图", "SVG 后备预览", "地理坐标转换失败：{reason}", "无法识别的 GeoJSON 数据", "不支持 .{type} 地理格式", "XML 解析失败", "要素数", "几何类型", "正在解析地理数据...", "地图", "坐标系", "地理数据预览", "当前文件不是标准 Git bundle。", "Git bundle header 后未找到 PACK 数据。", "选择文件查看内容", "当前 bundle 的 tree/blob 可能被 delta 压缩，暂未解析到可展开文件。", "未解析到文件", "当前 bundle 未解析到 commit 对象，仅展示 refs 和 pack 摘要。", "Bundle", "Commits", "Deltas", "Object format", "Object types", "Objects", "Refs", "当前 bundle 包含 delta 压缩对象。预览器已在浏览器端解析常规 OFS_DELTA / REF_DELTA；若仍有缺失文件，通常是包体过大、对象过多或依赖外部 prerequisite。", "文件树", "历史记录", "{commits} commits · {files} files", "图片", "图片预览", "关闭图片预览", "向左旋转图片", "向右旋转图片", "图片旋转", "正在启动 Worker 并读取压缩包目录。", "压缩包", "正在准备音频资源和播放控件。", "音频文件", "正在准备 CAD 图层、几何对象和画布视图。", "CAD 图纸", "正在准备行列数据和基础样式。", "表格数据", "正在解析图元、连线和 SVG 预览。", "draw.io 图纸", "正在加载 DWF native renderer 与 W2D/W3D 图形。", "正在加载 DWFx/XPS native renderer 与页面图形。", "正在通过 Worker 加载 DWG 几何和 LibreDWG WASM。", "正在读取 EDA 容器结构和可读属性。", "EDA 文件", "正在解析邮件头、正文和附件。", "邮件文件", "正在解析目录、章节资源和阅读分页。", "EPUB 电子书", "正在解析手绘图元并生成安全 SVG。", "Excalidraw 图纸", "正在整理内容结构并生成预览。", "文件内容", "正在解码像素数据并生成预览。", "图片文件", "正在解析 Outlook 邮件和附件。", "正在解析国产版式文档和页面对象。", "OFD 版式文件", "正在载入页面位图、文本层和缩放视图。", "PDF 文档", "正在构建幻灯片布局和媒体内容。", "PPT 演示文稿", "正在准备工作表、样式和可视区数据。", "Excel 表格", "正在解析移动电子书结构、目录和压缩正文。", "UMD 电子书", "正在准备媒体资源和播放组件。", "视频文件", "正在准备分页、文本样式和文档结构。", "Word 文档", "正在通过 Worker 准备文档结构、文本样式和分页结果。", "正在加载 XPS native renderer 与嵌入字体。", "使用浏览器原生播放器打开，兼容性取决于当前浏览器支持的音频编码。", "音频预览", "当前浏览器不支持音频播放。", "通道", "时长", "时长", "请先启用 MIDI 支持。运行 `npx file-viewer-cli add midi --write`，再运行 `npx file-viewer-cli install --yes`。", "未知", "乐器", "正在解析 MIDI 轨道...", "音符数", "音符", "MIDI 解析失败", "MIDI 文件", "轨道 {index}", "轨道", "轨道", "未知乐器", "轻量软件解码器未能启动，请将视频转换为 H.264/AVC、VP9 或 AV1 后再预览；File Viewer 不会上传或修改原文件。", "视频编码不兼容", "文件的视频轨使用 {codec}。浏览器能读取 MP4 容器，但没有解码出画面，因此原生播放器可能只播放音频或显示黑屏。", "当前浏览器无法解码这个视频轨", "全屏", "HLS 会优先使用原始 URL 加载分片；如果传入的是本地单文件清单，请确保分片地址可被浏览器访问。", "静音", "暂停", "播放", "视频进度", "MP4V · 轻量解码", "正在按需加载轻量 MP4V 解码器…", "MP4V 解码器 Worker 运行失败。", "视频预览", "取消静音", "当前浏览器不支持该视频格式。", "DAE 模型未解析出有效场景", "{type} 模型解析失败", "暂不支持 .{type} 模型格式", "检测到文件签名: {signature}。", "模型已加载", "正在解析 3D 模型...", "正在加载模型", "模型解析失败", "{count} 个网格", "{count} 个点云", "坐标", "适配", "网格", "旋转", "线框", "OFD 文件中没有可渲染的文档", "OFD 文件解析失败", "正在解析 OFD...", "OFD 文档页面", "下一页", "暂无可用页面", "OFD 分页导航", "第 {current} 页，共 {total} 页", "上一页", "下载原始文件", "导出渲染 HTML", "打印完整渲染内容", "放大预览", "缩小预览", "还原预览比例", "PDF 预览需要浏览器窗口", "当前浏览器无法创建 PDF 打印画布", "PDF 加载失败", "PDF 缺少可读取的数据源", "PDF 尚未加载完成，请稍后再试", "PDF 已卸载，无法继续打印", "{title} - 第 {page} 页", "{count} 项", "当前 PDF 没有可用目录", "目录 {index}", "目录", "目录导航", "{count} 页", "第 {page} 页", "页面", "页面导航", "PDF 导航类型", "正在加载 PDF...", "第 {page} 页缩略图", "适合宽度", "下一页", "上一页", "向左旋转", "向右旋转", "切换导航窗格", "放大", "缩小", "详情：{value}", "建议：{value}", "请确认接口返回的是原始 .pptx 二进制文件，而不是登录页、HTML/JSON 错误响应或被截断的内容。", "请重新保存演示文稿，或检查包内是否存在 ppt/slides/slide*.xml。", "请检查 presentation.workerUrl、Worker 文件路径、MIME 类型、CSP 和跨域策略。", "文件为空或过小，无法读取。", "文件超过浏览器安全预览体积限制。", "文件不是有效的 PowerPoint OpenXML 压缩包。", "文件缺少 [Content_Types].xml，无法识别内部结构。", "文件缺少 ppt/presentation.xml，无法读取幻灯片列表。", "文件缺少某一页幻灯片内容。", "文件中没有找到可预览的幻灯片。", "PPTX 文件解析失败。", "某一页幻灯片解析失败。", "PPTX Worker 启动或运行失败。", "阶段：{value}", "PPTX 解析失败", "PPTX 预览失败", "请检查 @file-viewer/ppt 模块、解析 Worker 的 JavaScript MIME 类型和 CSP 配置。", "无法解析这个 PPT 文件。", "PPT 预览失败", "正在解析 PowerPoint 97–2003...", "退出放映", "← → 翻页 · Esc 退出", "开始放映", "正在解析 PPTX...", "正在下载文件资源...", "正在解析文件内容...", "正在建立 PDF 流式预览...", "适合", "全隐", "全显", "未发现可展示图层，使用合成图预览。", "隐藏", "{count} 可重绘", "图层", "PSD 图层预览", "部分检查未通过", "部分检查尚未完成", "关闭签名详细信息", "收起签名详细信息", "查看验证详情", "展开签名详细信息", "签名详细信息", "验证提示（{count}）", "{label}：无效", "{label}：{state}", "{label}：有效", "精度", "AEAD 模式", "算法", "归档证据", "归档时间戳链", "已解析的归档时间戳：{p0}", "归档时间戳", "装甲类型", "ASCII 装甲", "ASiC 包", "关联签名容器", "Base64url 载荷", "CAdES signingCertificateV2", "证书 {p0}", "证书 {p0}", "未匹配证书", "证书签名", "证书", "链 {p0} · 时间戳 {p1}", "选择 EvidenceRecord 保护的内容", "选择 OpenPGP 公开验证密钥", "选择原始内容", "选择 OpenPGP 签名的原始内容", "选择原始文件，在本地比对摘要。", "分类", "CMS 内容类型", "CMS · RFC 3161 · RFC 5544 · 有界解析", "已压缩", "在配置的嵌套和输出限制内，未从压缩 OpenPGP 数据中取得字面内容。", "容器内文档 · {p0}", "容器内文档预览", "容器内文档", "容器摘要", "内容摘要", "内容不可用", "创建时间", "证书吊销列表（CRL）", "密码学容器", "密码学签名", "密码学签名无效", "密码学签名有效", "数据 URI", "分离式", "分离式载荷", "分离式签名验证", "识别到的格式", "摘要算法", "摘要算法", "文档预览 · {p0}", "文档", "不匹配", "封装内容", "已加密", "加密的 OpenPGP 数据仅供结构检查，不提供自动解密。", "证据摘要与原始文件比对", "证据记录", "到期时间", "提取的字面数据超过嵌套预览限制。", "失败信息", "文件名", "指纹", "首个证据摘要", "完整归档验证", "生成时间", "哈希算法", "包含的证书", "解压后总大小", "正在本地检查签名和时间戳结构…", "检查失败：{p0}", "完整性保护", "无效", "颁发者", "颁发者指纹", "颁发者密钥 ID", "JAdES 相关属性", "JSON Web 签名", "已解析 JWS；需要验证密钥或载荷", "JWS 签名无效", "JWS 签名有效", "JWS 摘要", "密钥指纹", "密钥 ID", "密钥 ID 不可用", "密钥元数据", "密钥", "字面数据预览 · {p0}", "已提取字面数据，但没有兼容的嵌套预览模块。", "匹配的文档", "匹配", "媒体类型", "消息印记", "消息印记算法", "元数据哈希保护", "{p0} 超过 {p1} 限制，已停用嵌套预览。", "否", "未安装适用于此文档的嵌套预览模块。", "未安装适用于此载荷的嵌套预览模块。", "容器内未找到文档。", "没有可安全提取的字面数据。", "随机数", "未检查", "未检测到", "未提取", "未执行", "未提供", "未验证", "仅展示公开元数据。秘密 MPI、私有标量和口令不会跨越 WASM 边界。", "OpenPGP", "OpenPGP 使用 rPGP WebAssembly 在浏览器本地的独立 Worker 中解析，不使用 OpenPGP.js 或 GnuPG。", "OpenPGP · rPGP / WASM", "OpenPGP 摘要", "按需启用 · 有界 ZIP Worker", "可选 · 按需 Worker / WASM", "排序标志", "原始内容", "需要原始内容。", "需要匹配原始文档", "需要原始文件", "已提供原始文件", "数据包数量", "数据包类型", "仅解析了元数据", "载荷预览 · {p0}", "需要载荷", "载荷大小", "载荷不可用", "策略 OID", "存在", "受保护头部", "受保护的原始内容", "公开 JWK 验证密钥", "公钥", "公钥算法", "公钥曲线", "需要公钥或原始文件", "需要公钥", "接收者", "缩减哈希树节点", "结果", "RFC 3161 时间戳", "RFC 4998 · 有界结构解析", "RFC 5544 TimeStampedData", "RFC 7515 · 公钥验证", "安全与信任边界", "安全与验证边界", "安全边界", "序列号", "序列化方式", "SHA-256 指纹", "签名", "签名 {p0}", "签名算法", "签名字节数", "签名／证据条目", "签名元数据", "未检查签名", "{p0} · 签名数：{p1}", "签名时间戳令牌", "签名与证据", "签名", "已签名内容类型", "已签名消息摘要", "签名者 {p0}", "签名者标识", "签名者", "签名时间", "原始大小", "状态", "状态代码", "状态文本", "主体", "主体密钥标识", "子密钥", "请提供一个或多个公钥；不会查询密钥环。", "请提供分离式载荷以预览并验证。", "请提供原始内容以比对摘要或时间戳消息印记，并通过嵌套预览模块打开。", "对称算法", "时间证据条目", "容器不含可预览的文档内容。", "已提取内容，但未安装适用于此文件类型的嵌套预览模块。", "此文档超过配置的嵌套预览限制。", "时间戳机构", "时间戳响应", "时间戳签名检查", "时间戳签名", "已解析时间戳结构", "请求 TSA 证书", "类型", "未受保护头部", "用户 ID", "有效", "有效期起始", "有效期结束", "验证边界", "已提供验证密钥文件：{p0}", "验证密钥指纹", "验证密钥 ID", "验证密钥", "验证说明", "已解析 XML 签名元数据；未验证规范化过程", "XML 签名元数据引用的文档数：{p0}", "是", "关闭批注", "批注与备注（{count}）", "没有批注或备注", "转到 {cell}", "显示更多", "备注", "显示 {cell} 的批注", "已解决", "批注", "批注与备注", "未知作者", "部分批注无法读取", "Excel 解析失败", "Excel Worker 运行失败", "正在准备工作表、样式和大数据视口，请稍候。", "Excel 表格", "正在平滑补充可视区数据", "正在解析 Excel 工作簿", "已取消输入密码。", "无法解密 Excel 文件。", "密码不正确，请重试。", "重新输入密码", "输入 Excel 密码", "此 Excel 加密方式或当前浏览器环境暂不支持预览。", "已缓存 {cached} / {total} 行", "正在解析 Excel 工作簿，请耐心等待...", "正在准备工作表内容...", "正在准备「{name}」...", "共 {rows} 行，按视口预取平滑加载", "共 {rows} 行，{cols} 列，按视口预取平滑加载", "工作表列表", "当前文件", "请选择文件或提供可访问的文件地址后开始预览。", "暂无文件", "预览失败", "文件内容已完成渲染。", "预览完成", "支持 Office、PDF、OFD、Typst、压缩包、邮件、OLB/DRA、CAD、地理数据、3D 模型、Excalidraw、draw.io、EPUB、UMD、Markdown、代码/文本、图片、音视频、字体和数据资产的在线预览", "推荐安装 {presetPackage}，通过 options.preset / options.renderers 注入对应能力{rendererTip}；Vite 项目也可以使用 @file-viewer/vite-plugin 自动发现已安装 preset。", "{extension} 格式已在支持矩阵中，但当前项目尚未装配 {rendererLabel} renderer。", "需要装配预览能力", "不支持{extension}格式的在线预览，请下载后预览或转换为支持的格式。", "；如果需要极致裁剪，也可以只安装 {package}", "暂不支持在线预览", "首段", "格式化预览", "正在建立大文件索引 {progress}%", "末段", "行数：{count}", "正在加载高亮...", "下一段", "上一段", "查看格式化预览", "查看原始源码", "大文件 · 虚拟滚动 · 已关闭高亮", "页面预览", "静态预览，不执行脚本或加载外部资源", "HTML 源码", "时间标注", "歌词", "静态歌词预览，不播放音频。", "原文", "自动换行", "文件数：{count} · 并排对比", "XML 配置诊断", "XML 渲染结果", "查看渲染结果", "查看源码", "下载", "下载原始文件", "HTML", "导出当前渲染后的 HTML", "更多操作", "打印", "直接打印", "遮罩/盖章打印", "添加掩膜", "取消", "清空", "确认打印", "绘制遮盖块，或上传印章后拖动和缩放", "遮盖敏感区域或上传印章后再打印", "删除印章", "缩放印章", "上传印章", "打印完整渲染内容", "搜索", "清除搜索", "收起搜索", "下一个匹配", "搜索文档", "上一个匹配", "主题", "切换为深色模式", "切换为浅色模式", "缩放控制", "放大预览", "缩小预览", "还原比例", "Typst 需要本地 compiler / renderer WASM 和字体目录。请运行 file-viewer-copy-assets，或配置 options.typst.compilerWasmUrl / options.typst.rendererWasmUrl / options.typst.fontAssetsUrl，并确认服务器以 application/wasm 返回 WASM。", "Typst SVG 解析失败", "Typst WASM / 字体加载或编译超过 {seconds} 秒", "请检查 Typst compiler WASM、renderer WASM、字体目录的下载速度和缓存策略；弱网或跨境部署可通过 options.typst.renderTimeoutMs 调大浏览器端加载/编译超时。", "Typst 渲染失败", "Typst WASM 加载失败", "加载编译器并生成页面预览...", "正在解析 Typst", "0 页", "{count} 页 / {width} x {height} pt", "正在编译", "编译失败", "已渲染", "Typst WASM 渲染器", "文件", "CHM 主题", "{p0} × {p1} · 图层：{p2} · ag-psd", "DICOM 图像视口", "{p0} 图表预览", "diagrams.net 预览", "Draw.io 本地 SVG 预览", "Excalidraw rough.js 预览", "PlantUML 源码预览", "XMind 画布。拖动平移，触屏双指缩放，双击适配。按住 Ctrl 或 Command 滚动鼠标滚轮缩放。", "幻灯片 {p0}", "行数：{p0}", "第 {p0} 页", "Typst 文档", "Typst 预览页面", "章节 {index}", "未解析到正文内容", "不是有效的 UMD 电子书文件", "UMD 文件结构不完整，读取时遇到意外结尾", "图集 {index}", "正在解析 UMD...", "下一章", "上一章", "UMD 电子书", "UMD 正文长度小于声明长度，文件可能不完整", "正文", "没有提取到可读文本", "文件不是有效的 DOCX/OOXML 压缩包，可能下载不完整或被服务端错误内容替换，请重新上传或检查文件源。", "ODF 文件缺少 content.xml。", "ODF XML 解析失败。", "该页没有可提取文本", "第 {page} 页", "OpenDocument 演示文稿预览", "OpenDocument 文档预览", "RTF 文档预览", "标注", "折叠", "浮动", "暂停", "概要", "XMind 文件中没有可预览的画布", "无法识别 XMind 文件: ZIP 中未找到 content.json 或 content.xml", "图片资源: {name}", "正在解析 XMind 脑图...", "层级", "节点", "模板", "主题", "适合", "适配画布", "放大", "缩小", "XML 诊断", "查看文档", "查看源码"], {}), Vd = lr(cr, ["Only the file you open will be extracted.", "Choose a file to preview", "{label} initialization timed out", "{label} directory read timed out", "{label} encryption check timed out", "This archive contains encrypted content and requires the libarchive Worker/WASM assets for online decryption.", "Entry {name} is {size}, exceeding the preview limit {limit}.", "IndexedDB is unavailable", ".{type} cannot be previewed online. Download it or convert it to a supported format.", "Password entry was cancelled, so the encrypted archive cannot be previewed.", "Archive preview notice", "Archive size {size} exceeds the safety limit {limit}. Download and extract it locally.", "Archive Worker initialization failed", "This browser does not support Web Workers.", "After the directory is ready, click an entry to extract it on demand.", "Exporting {name}...", "Extracting {name} on demand...", "Initializing {label}...", "If the server does not publish Worker/WASM assets correctly, the viewer falls back automatically.", "Initializing archive parsing Worker...", "Large files are parsed in a Worker to keep the main thread responsive.", "Reading archive directory...", "Large files are parsed in a Worker to keep the main thread responsive.", "Rendering {name}...", "Worker unavailable. Switching to ZIP/TAR compatibility mode...", "Compatibility mode needs no static Worker and works well in mobile WebViews or temporary local servers.", "The libarchive Worker could not start in this environment, so ZIP/TAR/GZIP compatibility mode is active. RAR, 7z, and similar formats should still publish vendor/libarchive/worker-bundle.js and libarchive.wasm.", "Cancel", "Unlock preview", "This archive contains encrypted content. A password is required to read the directory or preview entries.", "The password is incorrect or the entry could not be decrypted. Try again.", "Archive password", "Enter a password to continue.", "Enter archive password", "Choose a file", "Download file", "Archive entry preview", "Filter files inside the archive", "Hide archive file list", "Show archive file list", "Files: {count} · {size} · Direct previews: {previewable}", "Encrypted content was detected. Enter the correct password to preview it; the password is passed only to the libarchive Worker for this session.", "Binary inspector", "Byte {p0}: {p1}", "Hexadecimal", "none", "Offset", "Selection", "Typed values", "{p0} | {p1} | Worker parsed", "Image export failed: {message}", "Failed to parse CAD file", "Blocks", "Drawn", "Entities", "Pages", "Structure", "{count} items", "{name} ({count} merged layers)", "Layers", "Loading CAD viewer...", "Parsing CAD...", "Source colors", "Download {format} image", "Fit", "Monochrome", "Zoom in", "Zoom out", "Binary TOC", "Contents", "Reading the CHM directory…", "CHM preview failed", "Full-text index", "Index", "Opening CHM…", "Building help navigation…", "Menu", "No table of contents is available.", "No keyword index is available.", "No matching content was found.", "Opening topic…", "Safe offline preview", "Search", "Enter at least two characters to search this CHM.", "Search topics and text", "Searching…", "Topics: {count}", "topics", "Results were truncated at the configured safety limit.", "No readable topic was found.", "Loading local WASM…", "This browser does not support the FontFace API", "Flyfish Viewer preview AaBbCc 1234567890", "Asset preview", "Columns", "Container", "Exports", "Format", "Imports", "Magic", "Note", "Objects", "Renderer", "Rows", "Sample rows", "Sample table", "Size", "Non PDF-compatible AI is shown as a safe summary.", "PostScript summary preview", "Readable fragments are extracted safely. Web scripts are not executed.", "Illustrator file summary", "Avro object container preview", "EPS vector file summary", "Font file preview", "Parquet columnar data preview", "SQLite database preview", "Data asset summary", "WebAssembly module preview", "WebArchive summary preview", "Read", "Not read", "Photoshop Brush Library", "Decoded tip/pattern pixels and preset parameters are shown; Photoshop stroke simulation is outside this preview.", "Brush presets", "Photoshop Custom Shapes", "No matching resources", "Parser", "Metadata", "No pixel preview", "Patterns", "Decoded tips", "Filter names, IDs, or types", "Shapes", "File size", "Path geometry is decoded. Photoshop subtract/intersect/exclude composition is exposed as metadata, not presented as final raster output.", "Version", "Photoshop Layer Style Library", "Embedded patterns", "No matching presets", "Parser", "Gradients", "Photoshop Gradient Library", "Photoshop Pattern Library", "Patterns", "Resources", "Filter names, IDs, or effects", "File size", "Layer styles", "Version", "Artboard {index}", "Adobe Photoshop Color Swatch", "Adobe Swatch Exchange", "Colors", "No matching colors", "Groups", "Filter names, values, or models", "File size", "Ungrouped", "Version", "Exact", "High", "Partial", "Structure only", "Unsupported", "Fit", "frames", "Rendering page", "Page", "CPU WASM page render", "Adobe InDesign IDML", "File", "This panel reached its safe DOM budget and shows only the leading records; the summary still reports the complete parsed result.", "characters", "Colors", "No records", "Page items", "No verified page-item geometry is present; use the content and structure views.", "This file does not contain a displayable story.", "XML nodes", "Layout", "Filter stories, items, or styles", "Content", "Stories", "Story", "Structure", "Styles", "Adobe InCopy Content", "Adobe InDesign Snippet", "Adobe InDesign Legacy Interchange", "Unmapped elements", "{label} · locked", "Fit", "Rasterizing page", "Page", "URW Base35 fonts · ICC CMYK", "XMP only", "Embedded preview", "Structure only", "Unsupported structure", "A preview exists only when InDesign saved a JPEG/PNG thumbnail inside a structurally verified XMP packet. Full page layout rendering still requires InDesign/IDML conversion.", "Active master", "Adobe Illustrator · native PGF", "Adobe Illustrator · selecting preview representation", "Adobe InDesign {p0}", "Artboard {p0}", "Artboards: {p0} · layers: {p2} · nodes: {p3} · {p4}", "Artboards ({p0})", "Artboards", "blend options", "{p0} bounded first-frame preview", "{p0} bytes", "Contiguous objects", "Creator", "Database boundary", "{p0}×{p1} @ {p2} DPI", "{p0} embedded preview", "EMBEDDED PREVIEW", "{p0} entries · {p1}", "{p0} entries · {p1} expanded · manifest {p2}", "FIRST FRAME", "Format {p0} · {p1} · {p2} database pages", "{p0} × {p1} · {p2} fps · XFL {p3}", "{p0} · {p1} frames · {p2} elements{p3}", "{p0} frames · {p1} layers", "IDML pages", "InDesign embedded {p0} by {p1} preview", "Interactive layer composite", "Layers ({p0})", "{p0} · {p1} × {p2} · {p3} layers · {p4} {p5}", "{p0} layout fragment", "Merged", "Native PGF", "Native PGF scene · layers and artboards come from illustrator-pgf", "Native PGF unavailable: {p0}", "Native PGF unavailable: {p0}. Falling back to the PDF-compatible surface.", "Next IDML page", "Next Illustrator artboard", "No additional packaged resources.", "No artboard metadata was present in the bounded AGC structure.", "No saved document preview is embedded.", "none", "Only modern ZIP/XFL-based FLA is accepted. The static stage covers bounded first-frame shapes, text, symbols, and PNG/JPEG instances; the timeline and resource inventory remain authoritative when an effect is omitted.", "Opening native Illustrator scene…", "Opening native PGF/private-source scene in a Dedicated Worker…", "Opening the saved PDF-compatible representation…", "Package", "{p0} × {p1} · {p2} paths", "PDF-compatible Illustrator surface", "PDF-compatible surface · switch to Native PGF for parsed artboards and layers", "PDF surface", "PostScript pages", "Preview boundary", "Preview", "Preview raster", "Previous IDML page", "Previous Illustrator artboard", "{p0} × {p1} pt", "{p0} · {p1} px · {p2}°", "{p0} · {p1} × {p2}px · {p3} · {p4} unsupported feature group(s)", "Read limits", "Read notes", "{p0} rendered · {p1} omitted", "Rendering {p0} in Worker…", "Rendering selected layers…", "Resources ({p0})", "{p0} resources · {p1} {p2}", "Restore the embedded merged composite", "{p0} (sequence {p1})", "Show Photoshop layer {p0}", "STRUCTURE ONLY", "{p0} symbols · {p1} resources", "The native INDD/INDT layout database is proprietary. This browser reader only follows declared master pages and contiguous XMP objects; it never scans arbitrary binary bytes for coincidental JPEG or PNG signatures.", "This native structure is not safely addressable.", "This XD package has no valid bounded PNG/JPEG rendition. Its manifest, artboard structure, and resource inventory are still available.", "Timelines ({p0})", "(unnamed brush)", "(unnamed shape)", "(unnamed tip)", "Verified structure", "Verified XFL document", "Verified XMP packets", "Worker · UTF-8 XML · {p0} max depth · {p1} layers", "XMP bytes", "Unable to render this DICOM file.", "Fit to view", "Frames: {count}", "Loading DICOM ...", "Next frame", "Previous frame", "Rotate left", "Rotate right", "Window center", "Window width", "Zoom in", "Zoom out", "This Draw.io file has no previewable elements.", "This Draw.io file has no directly renderable mxGraphModel.", "Failed to parse Draw.io XML: {message}", "Official diagrams.net Viewer timed out. Falling back to the local SVG preview.", "This Excalidraw file has no previewable elements", "Excalidraw SVG export timed out. Falling back to the rough.js renderer.", "Failed to render PlantUML SVG: {status}", "Failed to parse SVG", "The diagrams.net viewer was not initialized correctly", "Failed to load the diagrams.net viewer", "Source preview. Set options.drawing.plantumlServerUrl for SVG rendering.", "Loading drawing preview...", "Draw.io offline SVG preview", "Excalidraw SVG preview", "Mermaid SVG preview", "PlantUML SVG preview", "Fit", "Fit width", "Zoom in", "Zoom out", "{count} items", "Reading", "Table of contents", "This file is not a standard CFB container, so it falls back to a safe binary string index preview.", "This file is not recognized as a CFB container, so readable information is shown through a safe binary string index.", "Detected a Microsoft Compound File / OLE2 container and parsed its directory and streams in the browser.", "Indexed {streams} entries, {strings} readable strings, and {entities} EDA structure candidates.", "Detected standard GDSII binary layout records and parsed geometry preview plus structure indexes in the browser.", "Parsed {layout}: {structures} structures and {elements} geometry/reference/text elements. Drag the layout preview panel to inspect it.", "GDSII layout", "OASIS text fixture", "Only the first {count} CFB entries are shown. Download the full file and open it in a professional EDA tool for complete inspection.", "No clear footprint, drawing, or padstack candidates were found. The file may use private binary database encoding.", "No clear GDSII layout structure candidates were found. The file may not be standard GDSII binary or may use a proprietary wrapper.", "No clear OASIS layout structure candidates were found. Full OASIS geometry browsing usually needs a professional layout library or dedicated WASM/TS kernel; this frontend package safely exposes headers, strings, properties, and binary clues.", "No clear component-symbol candidates were found. The file may use private binary encoding or need ASCII/XML export from a professional tool.", "Detected an OASIS text fixture and parsed geometry preview plus structure indexes in the browser. Full SEMI binary OASIS still follows the safe index and dedicated-kernel path.", "DRA Binary Drawing", "{type} Layout Structure", "OLB Binary Library", "OrCAD / Allegro Drawing Library", "OrCAD Capture Symbol Library", "High", "Low", "Medium", "Keywords", "Layers", "Pins", "{layout} headers and structure metadata were read, but no boundary, path, text, or reference elements were found.", "No drawable geometry", "Readable content is still available from the structure tree, properties, and string index.", "No clear object candidates", "Drawing information", "Footprint graphics", "Component symbols", "Binary structure viewer", "CFB structure viewer", "Entries", "Format", "Size", "Binary", "Directory", "Text", "{layout} layout preview", "{structures} structures · {elements} elements", "WebGL · {elements} elements", "DB unit", "Library", "Renderer", "User unit", "Diagnostics", "{count} entries", "{count} items", "Layout preview", "{count} nodes", "EDA objects", "Parse overview", "Readable strings", "Structure tree", "Board view", "Could not combine layers. Single layers are still available.", "Bottom", "Some commands could not be reproduced. Preview only.", "Single layer", "Toolpath", "Top", "Travel", "Drawing", "Footprint", "Geometry", "Library", "Metadata", "Net", "Padstack", "Property", "Root", "Symbol", "Unknown", "Filter paths, roles, properties, or text", "Current entry strings", "Not selected", "This node organizes child streams and has no directly displayable text or hex fragment.", "Directory entry", "Current entry", "EDA preview notice", "Parsing {type}...", "Binary streams", "Confidence", "Footprints", "Properties", "Directories", "Symbols", "Text streams", "{layout} is an IC layout engineering file. Recognizable geometry is parsed in the browser, small drawings use SVG, large drawings switch to WebGL canvas, and structure, strings, and diagnostics remain indexed.", "GDSII / OASIS are IC layout engineering files. The viewer prioritizes structure, properties, readable strings, and binary clues, then degrades safely in the frontend.", "OLB / DRA are private OrCAD / Allegro design assets. The viewer prioritizes CFB structure, object candidates, properties, and readable text with safe frontend degradation.", "Download attachment", "No attachments", "Nested attachment preview is not available in this environment. Download {name} to inspect it.", "Opening attachment {name}...", "Attachments", "Email preview notice", "Parsing email...", "{filename} · message 1", "Detected {count} messages in the MBOX archive. Showing message 1.", "Cc", "Date", "From", "To", "Bcc", "Close attachment preview", "An inline image could not be displayed. The original attachment remains available.", "This Outlook item has no readable email body. Its metadata and embedded attachments are shown.", "This message is protected or signed. Decryption and signature verification are not performed by this viewer.", "Rich-text rendering is unavailable. The readable plain-text body is shown when available. Install the RTF capability to render RTF-only messages.", "Sender", "Headers", "Body", "Chapter {index}", "Parsing EPUB...", "Next", "Previous", "EPUB content did not finish rendering. Refresh and try again.", "EPUB ebook", "Before-operation check failed", "Blob is not available in the current execution environment.", "Download failed", "HTML export failed", "Failed to read the file as an ArrayBuffer.", "Failed to read the file as a data URL.", "Failed to read the file as text.", "Unable to read image data URL.", "Failed to load file", "Failed to read local file", "There is no original file source to download.", "There is no rendered preview content to export.", "Print failed", "This file type does not support full-document printing. Download the original file and print it locally.", "The browser blocked the print window.", "File download failed", "Unsupported file source input.", "Failed to load streaming PDF preview", "Unknown error", "Fit bounds", "Geospatial SVG preview", "Map attribution", "Basemap", "Custom tiles", "Offline empty basemap", "Bounds", "Renderer", "MapLibre vector map", "SVG fallback", "Geospatial projection failed: {reason}", "Unrecognized GeoJSON data", ".{type} geospatial format is not supported", "Failed to parse XML", "Features", "Geometry types", "Parsing geospatial data...", "Map", "Projection", "Geospatial preview", "This file is not a valid Git bundle.", "No PACK data was found after the Git bundle header.", "Select a file to inspect", "The tree/blob objects in this bundle may be delta-compressed, and no expandable files were parsed.", "No files parsed", "No commit objects were parsed. Showing refs and pack summary only.", "Bundle", "Commits", "Deltas", "Object format", "Object types", "Objects", "Refs", "This bundle contains delta-compressed objects. The viewer resolves common OFS_DELTA / REF_DELTA objects in the browser. Missing files usually indicate a very large bundle, too many objects, or an external prerequisite.", "File tree", "History", "{commits} commits · {files} files", "Image", "Image preview", "Close image preview", "Rotate image left", "Rotate image right", "Image rotation", "Starting Worker and reading archive entries.", "Archive", "Preparing audio resource and playback controls.", "Audio file", "Preparing CAD layers, geometry, and canvas view.", "CAD drawing", "Preparing rows, columns, and basic styling.", "Tabular data", "Parsing shapes, connectors, and SVG preview.", "draw.io diagram", "Loading native DWF renderer and W2D/W3D graphics.", "Loading native DWFx/XPS renderer and page graphics.", "Loading DWG geometry and LibreDWG WASM in a Worker.", "Reading EDA container structure and properties.", "EDA file", "Parsing message headers, body, and attachments.", "Email file", "Parsing table of contents, chapter resources, and reading pages.", "EPUB ebook", "Parsing hand-drawn elements and generating safe SVG.", "Excalidraw scene", "Preparing content structure and preview.", "File content", "Decoding pixels and generating preview.", "Image file", "Parsing Outlook message and attachments.", "Parsing OFD pages and layout objects.", "OFD layout document", "Loading page bitmaps, text layers, and zoom view.", "PDF document", "Building slide layout and media content.", "PowerPoint deck", "Preparing worksheets, styles, and viewport data.", "Excel workbook", "Parsing mobile ebook metadata, table of contents, and compressed chapters.", "UMD ebook", "Preparing media resource and player.", "Video file", "Preparing document structure, text styles, and layout.", "Word document", "Preparing document structure, text styles, and layout in a Worker.", "Loading native XPS renderer and embedded fonts.", "Opened with the browser-native audio player. Codec support depends on the current browser.", "Audio preview", "This browser does not support audio playback.", "Channel", "Duration", "Duration", "Enable MIDI support first. Run `npx file-viewer-cli add midi --write`, then `npx file-viewer-cli install --yes`.", "Unknown", "Instrument", "Parsing MIDI tracks...", "Notes", "Notes", "Failed to parse MIDI", "MIDI file", "Track {index}", "Track", "Tracks", "Unknown instrument", "The lightweight software decoder could not start. Convert the video to H.264/AVC, VP9, or AV1 and open it again. File Viewer does not upload or modify the original file.", "Incompatible video codec", "The video track uses {codec}. The browser can read the MP4 container but cannot decode video frames, so the native player may play only audio or show a black screen.", "This browser cannot decode the video track", "Full screen", "HLS prefers the original URL for segment loading. If the input is a local single-file playlist, make sure segment URLs are reachable by the browser.", "Mute", "Pause", "Play", "Video progress", "MP4V · lightweight decode", "Loading the lightweight MP4V decoder on demand…", "The MP4V decoder Worker failed.", "Video preview", "Unmute", "This browser does not support this video format.", "The DAE model did not contain a valid scene.", "Failed to parse {type} model", ".{type} model format is not supported yet", "Detected file signature: {signature}.", "Model loaded", "Parsing 3D model...", "Loading model", "Failed to parse model", "{count} meshes", "{count} point clouds", "Axes", "Fit", "Grid", "Rotate", "Wireframe", "The OFD file has no renderable document.", "Failed to parse OFD file", "Parsing OFD...", "OFD document pages", "Next page", "No pages available", "OFD page navigation", "Page {current} of {total}", "Previous page", "Download original file", "Export rendered HTML", "Print complete rendered content", "Zoom in", "Zoom out", "Reset preview zoom", "PDF preview requires a browser window", "This browser cannot create a PDF print canvas.", "Failed to load PDF", "PDF has no readable data source", "The PDF is not loaded yet. Please try again later.", "The PDF has been unloaded and cannot continue printing.", "{title} - Page {page}", "{count} items", "This PDF has no available outline.", "Outline {index}", "Outline", "Outline navigation", "{count} pages", "Page {page}", "Pages", "Page navigation", "PDF navigation type", "Loading PDF...", "Page {page} thumbnail", "Fit to width", "Next page", "Previous page", "Rotate left", "Rotate right", "Toggle navigation pane", "Zoom in", "Zoom out", "Detail: {value}", "Hint: {value}", "Confirm that the response is the original .pptx binary, not a login page, HTML/JSON error response, or truncated download.", "Re-save the presentation, or check whether ppt/slides/slide*.xml exists inside the package.", "Check presentation.workerUrl, the Worker file path, MIME type, CSP, and cross-origin policy.", "The file is empty or too small to read.", "The file is larger than the browser-safe preview limit.", "The file is not a valid PowerPoint OpenXML package.", "The package is missing [Content_Types].xml, so its structure cannot be identified.", "The package is missing ppt/presentation.xml, so the slide list cannot be read.", "The package is missing one of the slide parts.", "No previewable slides were found in the file.", "The PPTX file could not be parsed.", "One slide failed to parse.", "The PPTX Worker failed to start or run.", "Stage: {value}", "Failed to parse PPTX", "PPTX preview failed", "Check the @file-viewer/ppt module, parsing Worker JavaScript MIME type, and CSP settings.", "This PPT file could not be parsed.", "PPT preview failed", "Parsing PowerPoint 97–2003...", "Exit slideshow", "← → navigate · Esc exit", "Start slideshow", "Parsing PPTX...", "Downloading file resources...", "Parsing file content...", "Preparing streaming PDF preview...", "Fit", "Hide all", "Show all", "No displayable layers were found. Showing the composite image.", "hidden", "{count} redrawable", "Layers", "PSD layer preview", "Some checks failed", "Some checks have not been completed", "Close signature details", "Hide signature details", "Review validation details", "Show signature details", "Signature details", "Validation notices ({count})", "{label}: invalid", "{label}: {state}", "{label}: valid", "Accuracy", "AEAD mode", "Algorithm", "ARCHIVAL EVIDENCE", "Archive timestamp chains", "Parsed archive timestamps: {p0}", "Archive timestamps", "Armor type", "ASCII armored", "ASiC package", "ASSOCIATED SIGNATURE CONTAINER", "Base64url payload", "CAdES signingCertificateV2", "Certificate {p0}", "certificate {p0}", "certificate not matched", "Certificate signature", "Certificates", "Chain {p0} · timestamp {p1}", "Choose EvidenceRecord protected content", "Choose OpenPGP public verification keys", "Choose original content", "Choose original OpenPGP signed content", "Choose the original file to compare its digest locally.", "Classification", "CMS content type", "CMS · RFC 3161 · RFC 5544 · BOUNDED", "Compressed", "Compressed OpenPGP data did not expose literal content within the configured nesting and output limits.", "Contained document · {p0}", "Contained document preview", "Contained documents", "Container summary", "Content digest", "content unavailable", "Created", "CRLs", "CRYPTOGRAPHIC CONTAINER", "Cryptographic signature", "Cryptographic signature invalid", "Cryptographic signature valid", "Data URI", "Detached", "Detached payload", "Detached signature verification", "Detected format", "Digest algorithm", "Digest algorithms", "Document preview · {p0}", "Documents", "Does not match", "Encapsulated content", "Encrypted", "Encrypted OpenPGP data is inspection-only; automatic decryption is not exposed.", "Evidence digest vs original", "Evidence record", "Expires", "Extracted literal data exceeds the nested-preview limit.", "Failure info", "Filename", "Fingerprint", "First evidence digest", "Full archival validation", "Generation time", "Hash algorithm", "Included certificates", "Inflated total", "Inspecting signature and timestamp structures locally…", "Inspection failed: {p0}", "Integrity protected", "Invalid", "Issuer", "Issuer fingerprints", "Issuer key IDs", "JAdES-related properties", "JSON WEB SIGNATURE", "JWS parsed; verification key or payload required", "JWS signature invalid", "JWS signatures valid", "JWS summary", "Key fingerprint", "Key ID", "key id unavailable", "Key metadata", "Keys", "Literal-data preview · {p0}", "Literal data was extracted, but no compatible nested renderer is available.", "Matched document", "Matches", "Media type", "Message imprint", "Message imprint algorithm", "Metadata hash protected", "Nested preview is disabled because {p0} exceeds the {p1} limit.", "No", "No compatible nested renderer is installed for this contained document.", "No compatible nested renderer is installed for this payload.", "No contained document was found.", "No safely extractable literal data is available.", "Nonce", "Not checked", "Not detected", "not extracted", "Not performed", "Not supplied", "not verified", "Only public metadata is exposed. Secret MPIs, private scalars and passphrases never cross the WASM boundary.", "OpenPGP", "OpenPGP parsing runs browser-local inside a dedicated Worker backed by rPGP WebAssembly. OpenPGP.js and GnuPG are not used.", "OPENPGP · rPGP / WASM", "OpenPGP summary", "OPT-IN · BOUNDED ZIP WORKER", "OPTIONAL · LAZY WORKER / WASM", "Ordering", "Original content", "Original content is required.", "Original document mapping required", "original required", "Original supplied", "Packet count", "Packet types", "Parsed metadata only", "Payload preview · {p0}", "payload required", "Payload size", "payload unavailable", "Policy OID", "Present", "Protected header", "Protected original content", "Public JWK verification keys", "Public key", "Public-key algorithm", "Public key curve", "public key or original required", "public key required", "Recipients", "Reduced hash-tree nodes", "Result", "RFC 3161 timestamp", "RFC 4998 · STRUCTURAL + BOUNDED", "RFC 5544 TimeStampedData", "RFC 7515 · PUBLIC-KEY VERIFY", "Security and trust boundary", "Security and validation boundaries", "Security boundaries", "Serial number", "Serialization", "SHA-256 fingerprint", "Signature", "Signature {p0}", "Signature algorithm", "Signature bytes", "Signature/evidence members", "Signature metadata", "Signature not checked", "{p0} · signatures: {p1}", "Signature timestamp tokens", "Signatures and evidence", "Signatures", "Signed content type", "Signed message digest", "Signer {p0}", "Signer identifier", "Signers", "Signing time", "Source size", "Status", "Status code", "Status text", "Subject", "Subject key identifier", "Subkeys", "Supply one or more public keys; no keyring lookup is performed.", "Supply the detached payload to preview and verify it.", "Supply the original content to compare its digest or timestamp message imprint and open it through the nested renderer.", "Symmetric algorithm", "Temporal evidence entries", "The container does not include previewable document content.", "The content was extracted, but no compatible nested renderer is available for this file type.", "This contained document exceeds the configured nested-preview boundary.", "Timestamp authority", "Timestamp response", "Timestamp signature check", "Timestamp signatures", "Timestamp structure parsed", "TSA certificate requested", "Type", "Unprotected header", "User IDs", "Valid", "Valid from", "Valid until", "Validation boundaries", "{p0} verification key file(s) supplied.", "Verification key fingerprint", "Verification key ID", "Verification keys", "Verification note", "XML signature metadata parsed; canonicalization not verified", "XML signature metadata references {p0} document(s)", "Yes", "Close comments", "Comments and notes ({count})", "No comments or notes", "Go to {cell}", "Show more", "Note", "Show comment at {cell}", "Resolved", "Comment", "Comments and notes", "Unknown author", "Some comments could not be read", "Failed to parse Excel", "Excel Worker failed", "Preparing worksheets, styles, and virtualized viewport data.", "Excel workbook", "Loading visible worksheet data", "Parsing Excel workbook", "Password entry cancelled.", "Could not decrypt the Excel file.", "Incorrect password. Try again.", "Enter password again", "Enter the Excel password", "This Excel encryption method or browser environment is unsupported.", "Cached {cached} / {total} rows", "Parsing the Excel workbook. Please wait...", "Preparing worksheet content...", "Preparing “{name}”...", "{rows} rows, loading smoothly by viewport", "{rows} rows, {cols} columns, loading smoothly by viewport", "Worksheet list", "current file", "Choose a file or provide an accessible URL to start previewing.", "No file selected", "Preview failed", "The file has been rendered.", "Preview ready", "Supports online preview for Office, PDF, OFD, Typst, archives, email, OLB/DRA, CAD, geospatial data, 3D models, Excalidraw, draw.io, EPUB, UMD, Markdown, code/text, images, audio/video, fonts, and structured data assets.", "Install {presetPackage} and pass the capability through options.preset / options.renderers{rendererTip}. Vite projects can also use @file-viewer/vite-plugin to auto-discover installed presets.", "{extension} is in the supported matrix, but {rendererLabel} renderer is not assembled in this project.", "Preview capability required", "{extension} cannot be previewed online. Download it or convert it to a supported format.", "; for a strictly minimal configuration, install only {package}", "Online preview is not supported yet", "First segment", "Formatted preview", "Indexing large file {progress}%", "Last segment", "Lines: {count}", "Loading syntax highlighting...", "Next segment", "Previous segment", "Show formatted preview", "Show original source", "Large file · virtual scrolling · highlighting off", "Page preview", "Static preview. Scripts and external resources are blocked.", "HTML source", "Annotated", "Lyrics", "Static lyrics preview; no audio playback.", "Source", "Wrap lines", "Files: {count} · Side by side", "XML profile diagnostics", "Rendered XML", "View rendered", "View source", "Download", "Download the original file", "HTML", "Export the rendered HTML", "More actions", "Print", "Print now", "Mask / stamp & print", "Add mask", "Cancel", "Clear", "Print", "Draw cover blocks, or upload a stamp and drag or resize it.", "Cover sensitive areas or add a stamp before printing", "Remove stamp", "Resize stamp", "Upload stamp", "Print the complete rendered document", "Search", "Clear search", "Close search", "Next match", "Search document", "Previous match", "Theme", "Switch to dark mode", "Switch to light mode", "Zoom controls", "Zoom in", "Zoom out", "Reset zoom", "Typst requires local compiler / renderer WASM files and a font directory. Run file-viewer-copy-assets, or configure options.typst.compilerWasmUrl / options.typst.rendererWasmUrl / options.typst.fontAssetsUrl, and make sure the server returns WASM with application/wasm.", "Failed to parse Typst SVG", "Typst WASM / font loading or compilation exceeded {seconds} seconds", "Check the download speed and cache strategy for the Typst compiler WASM, renderer WASM, and font directory. On weak networks or cross-region deployments, increase options.typst.renderTimeoutMs.", "Typst render failed", "Failed to load Typst WASM", "Loading the compiler and generating page previews...", "Parsing Typst", "0 pages", "{count} pages / {width} x {height} pt", "Compiling", "Compilation failed", "Rendered", "Typst WASM renderer", "file", "CHM topic", "{p0} x {p1} · {p2} layers · ag-psd", "DICOM image viewport", "{p0} diagram preview", "diagrams.net preview", "Draw.io local SVG preview", "Excalidraw rough.js preview", "PlantUML source preview", "XMind canvas. Drag to pan, pinch on touch screens to zoom, double click to fit, use Ctrl or Command with wheel to zoom.", "Slide {p0}", "Lines: {p0}", "Page {p0}", "Typst document", "Typst preview pages", "Chapter {index}", "No readable body content was parsed.", "This is not a valid UMD ebook file.", "The UMD structure is incomplete and ended unexpectedly.", "Gallery {index}", "Parsing UMD...", "Next chapter", "Previous chapter", "UMD ebook", "The UMD body is shorter than declared and may be incomplete.", "Body", "No readable text was extracted", "The file is not a valid DOCX/OOXML package. It may be incomplete or replaced by an error response from the server. Upload it again or check the file source.", "The ODF file is missing content.xml.", "Failed to parse ODF XML.", "No extractable text on this page", "Page {page}", "OpenDocument presentation preview", "OpenDocument document preview", "RTF document preview", "Callout", "Collapsed", "Floating", "Paused", "Summary", "This XMind file has no previewable canvas.", "Unrecognized XMind file: content.json or content.xml was not found in the ZIP package.", "Image resource: {name}", "Parsing XMind mind map...", "Depth", "Nodes", "Template", "Theme", "Fit", "Fit canvas", "Zoom in", "Zoom out", "XML diagnostics", "View document", "View source"], { "eda.ui.panel.nodeCount": { one: "{count} node", other: "{count} nodes" }, "eda.ui.panel.itemCount": { one: "{count} item", other: "{count} items" }, "eda.ui.panel.entryCount": { one: "{count} entry", other: "{count} entries" }, "eda.parser.maxStreams": { one: "Only the first {count} CFB entry is shown. Download the full file and open it in a professional EDA tool for complete inspection.", other: "Only the first {count} CFB entries are shown. Download the full file and open it in a professional EDA tool for complete inspection." }, "email.mbox.summary": { one: "Detected {count} message in the MBOX archive. Showing message 1.", other: "Detected {count} messages in the MBOX archive. Showing message 1." }, "typst.pageSummary.ready": { one: "{count} page / {width} × {height} pt", other: "{count} pages / {width} × {height} pt" }, "pdf.nav.pageCount": { one: "{count} page", other: "{count} pages" }, "pdf.nav.itemCount": { one: "{count} item", other: "{count} items" }, "ebook.itemCount": { one: "{count} item", other: "{count} items" }, "cad.layers.count": { one: "{count} item", other: "{count} items" }, "cad.layers.merged": { one: "{name} ({count} merged layer)", other: "{name} ({count} merged layers)" }, "model.summary.meshes": { one: "{count} mesh", other: "{count} meshes" }, "model.summary.points": { one: "{count} point cloud", other: "{count} point clouds" } }), Ud = lr(cr, ["開いたファイルだけが展開されます。", "プレビューするファイルを選択", "{label} の初期化がタイムアウトしました", "{label} のディレクトリ読み込みがタイムアウトしました", "{label} の暗号化チェックがタイムアウトしました", "この圧縮ファイルのオンライン復号プレビューには libarchive Worker/WASM の配布が必要です。", "圧縮ファイル内の {name} は {size} で、プレビュー上限 {limit} を超えています。", "IndexedDB を利用できません", ".{type} 形式はオンラインでプレビューできません。ダウンロードするか、対応形式へ変換してください。", "パスワード入力がキャンセルされたため、暗号化された圧縮ファイルをプレビューできません。", "圧縮ファイルプレビューのお知らせ", "圧縮ファイルのサイズ {size} が安全上限 {limit} を超えています。ダウンロードしてローカルで展開してください。", "圧縮ファイル Worker の初期化に失敗しました", "このブラウザーは Web Worker に対応していません。", "ディレクトリの読み込み後、内部ファイルをクリックするとオンデマンドで展開します。", "{name} を書き出しています...", "{name} をオンデマンドで展開しています...", "{label} を初期化しています...", "サーバーで Worker/WASM が正しく配布されていない場合は、自動的に互換モードへ切り替えます。", "圧縮ファイル解析 Worker を初期化しています...", "大きなファイルは Worker で解析し、メインスレッドのブロックを防ぎます。", "圧縮ファイルのディレクトリを読み込んでいます...", "大きなファイルは Worker で解析し、メインスレッドのブロックを防ぎます。", "{name} をレンダリングしています...", "Worker を利用できないため、ZIP/TAR 互換モードへ切り替えています...", "互換モードは追加の静的 Worker を必要とせず、モバイル WebView や一時的なローカルサーバーにも適しています。", "この環境では libarchive Worker を起動できなかったため、ZIP/TAR/GZIP 互換モードへ自動的に切り替えました。RAR、7z などでは vendor/libarchive/worker-bundle.js と libarchive.wasm の配布を推奨します。", "キャンセル", "ロックを解除してプレビュー", "この圧縮ファイルには暗号化された内容があります。ディレクトリの読み込みや内部ファイルのプレビューを続けるにはパスワードが必要です。", "パスワードが正しくないか、復号できませんでした。再入力してください。", "圧縮ファイルのパスワード", "続行するにはパスワードを入力してください。", "圧縮ファイルのパスワードを入力", "ファイルを選択してください", "ファイルをダウンロード", "圧縮ファイル内プレビュー", "圧縮ファイル内を絞り込み", "ファイル一覧を非表示", "ファイル一覧を表示", "{count} ファイル · {size} · 直接プレビュー可能 {previewable} 件", "暗号化された内容を検出しました。正しいパスワードを入力するとプレビューできます。パスワードはこのセッション中だけ libarchive Worker に渡されます。", "バイナリインスペクター", "バイト {p0}：{p1}", "16 進数", "なし", "オフセット", "選択範囲", "型付きの値", "{p0} · {p1} · Worker で解析済み", "画像を出力できませんでした: {message}", "CAD ファイルの解析に失敗しました", "ブロック", "描画済み", "エンティティ", "ページ", "構造", "{count} 件", "{name}（同名レイヤー {count} 件を統合）", "レイヤー", "CAD ビューアーを読み込んでいます...", "CAD を解析しています...", "元の色", "{format} 画像をダウンロード", "全体表示", "モノクロ", "拡大", "縮小", "バイナリ目次", "目次", "CHM のディレクトリを読み込んでいます…", "CHM のプレビューに失敗しました", "全文索引", "索引", "CHM を開いています…", "ヘルプのナビゲーションを準備しています…", "メニュー", "表示できる目次がありません。", "利用できるキーワード索引がありません。", "一致する内容がありません。", "トピックを開いています…", "安全なオフラインプレビュー", "検索", "CHM 内を検索するには 2 文字以上入力してください。", "トピックと本文を検索", "検索中…", "トピック数：{count}", "トピック", "安全性と性能の上限により結果を制限しました。", "表示できるトピックがありません。", "ローカル WASM を読み込んでいます…", "このブラウザーは FontFace API に対応していません", "Flyfish Viewer 日本語プレビュー AaBbCc 1234567890", "資産プレビュー", "列", "コンテナ", "エクスポート", "形式", "インポート", "マジック", "注記", "オブジェクト", "レンダラー", "行", "サンプル行", "サンプルテーブル", "サイズ", "PDF 互換でない AI は安全な概要として表示します。", "PostScript の概要プレビュー", "読み取り可能な断片を安全に抽出します。Web スクリプトは実行しません。", "Illustrator ファイル概要", "Avro オブジェクトコンテナプレビュー", "EPS ベクターファイル概要", "フォントファイルプレビュー", "Parquet 列指向データプレビュー", "SQLite データベースプレビュー", "データ資産概要", "WebAssembly モジュールプレビュー", "WebArchive 概要プレビュー", "読み込み済み", "未読み込み", "Photoshop ブラシライブラリ", "復元したブラシ先端・パターンのピクセルとプリセット設定を表示します。Photoshop のブラシストロークは再現しません。", "ブラシプリセット", "Photoshop カスタムシェイプ", "一致するリソースがありません", "解析エンジン", "メタデータ", "ピクセルプレビューなし", "パターン", "復元したブラシ先端", "名前、ID、種類で絞り込む", "シェイプ", "ファイルサイズ", "パスの形状は解析済みです。Photoshop の減算・交差・除外合成はメタデータとして表示し、最終的なラスター結果としては扱いません。", "バージョン", "Photoshop レイヤースタイルライブラリ", "埋め込みパターン", "一致するプリセットがありません", "解析エンジン", "グラデーション", "Photoshop グラデーションライブラリ", "Photoshop パターンライブラリ", "パターン", "リソース数", "名前、ID、効果で絞り込む", "ファイルサイズ", "レイヤースタイル", "バージョン", "アートボード {index}", "Adobe Photoshop カラースウォッチ", "Adobe 交換スウォッチ", "色", "一致する色がありません", "グループ", "名前、色値、モデルで絞り込む", "ファイルサイズ", "未分類", "バージョン", "正確", "高", "部分対応", "構造のみ", "未対応", "画面に合わせる", "オブジェクト", "ページを描画しています", "ページ", "CPU WASM ページ描画", "Adobe InDesign IDML", "ファイル", "安全な DOM 上限に達したため、先頭の記録だけを表示します。概要の統計は解析結果全体を表します。", "文字", "色", "記録がありません", "ページオブジェクト", "検証できるページ形状がありません。内容と構造の一覧を確認してください。", "表示できるストーリーがありません。", "XML ノード", "レイアウト", "ストーリー、オブジェクト、スタイルで絞り込む", "内容", "ストーリー", "ストーリー", "構造", "スタイル", "Adobe InCopy コンテンツ", "Adobe InDesign スニペット", "Adobe InDesign 旧形式の交換データ", "未対応の要素", "{label} · ロック済み", "画面に合わせる", "ページをラスタライズしています", "ページ", "URW Base35 フォント · ICC CMYK", "XMP のみ", "埋め込みプレビュー", "構造のみ", "未対応の構造", "検証済み XMP パケット内に InDesign が JPEG/PNG サムネイルを保存した場合のみプレビューできます。完全なページ描画には InDesign/IDML への変換が必要です。", "使用中のマスターページ", "Adobe Illustrator · ネイティブ PGF", "Adobe Illustrator · プレビュー形式を選択中", "Adobe InDesign {p0}", "アートボード {p0}", "アートボード：{p0} · レイヤー：{p2} · ノード：{p3} · {p4}", "アートボード（{p0}）", "アートボード", "描画オプション", "{p0} 制限付き最初のフレームのプレビュー", "{p0} バイト", "連続するオブジェクト", "作成ツール", "データベースの範囲", "{p0}×{p1}、{p2} DPI", "{p0} 埋め込みプレビュー", "埋め込みプレビュー", "項目数：{p0} · {p1}", "項目数：{p0} · 展開後 {p1} · マニフェスト {p2}", "最初のフレーム", "形式 {p0} · {p1} · データベースページ数 {p2}", "{p0} × {p1} · {p2} fps · XFL {p3}", "{p0} · フレーム数：{p1} · 要素数：{p2}{p3}", "フレーム数：{p0} · レイヤー数：{p1}", "IDML のページ", "InDesign 埋め込みプレビュー：{p0} × {p1}", "インタラクティブなレイヤー合成", "レイヤー（{p0}）", "{p0} · {p1} × {p2} · レイヤー数：{p3} · {p4} {p5}", "{p0} レイアウト断片", "合成画像", "ネイティブ PGF", "ネイティブ PGF シーン · レイヤーとアートボードは illustrator-pgf で解析", "ネイティブ PGF を利用できません：{p0}", "ネイティブ PGF を利用できません：{p0}。PDF 互換表示に切り替えます。", "次の IDML ページ", "次の Illustrator アートボード", "追加の格納リソースはありません。", "制限内で読み取った AGC 構造にアートボードのメタデータがありません。", "保存済みの文書プレビューが埋め込まれていません。", "なし", "現行の ZIP/XFL 形式の FLA のみ対応します。静的ステージは制限内で最初のフレームの形状、テキスト、シンボル、PNG/JPEG を表示します。省略された効果はタイムラインとリソース一覧で確認してください。", "ネイティブ Illustrator シーンを開いています…", "専用 Worker でネイティブ PGF・独自形式のシーンを開いています…", "保存済みの PDF 互換表示を開いています…", "パッケージ", "{p0} × {p1} · パス数：{p2}", "PDF 互換の Illustrator 表示", "PDF 互換表示 · 解析済みのアートボードとレイヤーはネイティブ PGF に切り替えて確認", "PDF 表示", "PostScript のページ", "プレビューの範囲", "プレビュー", "プレビューのラスター画像", "前の IDML ページ", "前の Illustrator アートボード", "{p0} × {p1} pt", "{p0} · {p1} px · {p2}°", "{p0} · {p1} × {p2}px · {p3} · 未対応の機能グループ：{p4}", "読み取り制限", "読み取りメモ", "描画済み：{p0} · 省略：{p1}", "Worker で {p0} を描画しています…", "選択したレイヤーを描画しています…", "リソース（{p0}）", "リソース数：{p0} · {p1} {p2}", "埋め込み合成画像を復元", "{p0}（シーケンス {p1}）", "Photoshop レイヤー {p0} を表示", "構造のみ", "シンボル数：{p0} · リソース数：{p1}", "ネイティブの INDD/INDT レイアウトデータベースは独自形式です。宣言されたマスターページと連続 XMP オブジェクトだけを読み取り、任意のバイト列から JPEG/PNG シグネチャを探しません。", "このネイティブ構造を安全に参照できません。", "この XD パッケージには上限内の有効な PNG/JPEG プレビューがありません。マニフェスト、アートボード構造、リソース一覧は確認できます。", "タイムライン（{p0}）", "（名前のないブラシ）", "（名前のないシェイプ）", "（名前のないブラシ先端）", "検証済みの構造", "検証済み XFL 文書", "検証済み XMP パケット", "Worker · UTF-8 XML · 最大深度 {p0} · レイヤー数 {p1}", "XMP バイト数", "この DICOM ファイルを描画できません。", "画面に合わせる", "フレーム数：{count}", "DICOM を読み込み中 ...", "次のフレーム", "前のフレーム", "左に回転", "右に回転", "ウィンドウ中心", "ウィンドウ幅", "拡大", "縮小", "この Draw.io ファイルにはプレビュー可能な要素がありません。", "この Draw.io ファイルには直接レンダリング可能な mxGraphModel がありません。", "Draw.io XML の解析に失敗しました：{message}", "diagrams.net 公式 Viewer がタイムアウトしたため、ローカル SVG プレビューへ切り替えます。", "この Excalidraw ファイルにはプレビュー可能な要素がありません", "Excalidraw の SVG 書き出しがタイムアウトしたため、rough.js レンダラーへ切り替えます。", "PlantUML SVG のレンダリングに失敗しました：{status}", "SVG の解析に失敗しました", "diagrams.net viewer が正しく初期化されませんでした", "diagrams.net viewer の読み込みに失敗しました", "ソースのプレビュー。SVG の描画には options.drawing.plantumlServerUrl を設定してください。", "図面プレビューを読み込んでいます...", "Draw.io オフライン SVG プレビュー", "Excalidraw SVG プレビュー", "Mermaid SVG プレビュー", "PlantUML SVG プレビュー", "全体表示", "幅に合わせる", "拡大", "縮小", "{count} 件", "読書中", "目次", "標準 CFB コンテナーではないため、安全なバイナリ文字列索引プレビューへ切り替えました。", "CFB コンテナーとして認識できなかったため、安全なバイナリ文字列索引で可読情報を表示します。", "Microsoft Compound File / OLE2 コンテナーを認識し、ブラウザー内でディレクトリとストリームを解析しました。", "{streams} 件の項目、{strings} 件の可読文字列、{entities} 件の EDA 構造候補を索引化しました。", "標準 GDSII バイナリレイアウトレコードを認識し、ブラウザー内で幾何プレビューと構造索引を解析しました。", "{layout} を解析しました：構造 {structures} 件、幾何・参照・テキスト要素 {elements} 件。レイアウトプレビューパネルをドラッグして確認できます。", "GDSII レイアウト", "OASIS テキスト構造", "安全上の理由から、先頭 {count} 件の CFB 項目だけを表示します。完全な確認にはファイルをダウンロードして専門 EDA ツールで開いてください。", "明確なフットプリント、図形、Padstack 候補を検出できませんでした。独自バイナリデータベース形式の可能性があります。", "明確な GDSII レイアウト構造候補を検出できませんでした。標準 GDSII バイナリではないか、独自ラッパーを使用している可能性があります。", "明確な OASIS レイアウト構造候補を検出できませんでした。完全な OASIS 幾何プレビューには専門ライブラリまたは専用 WASM/TS カーネルが必要です。このフロントエンドパッケージはヘッダー、文字列、プロパティ、バイナリ構造の手掛かりを安全に表示します。", "明確なコンポーネントシンボル候補を検出できませんでした。独自バイナリエンコーディングの可能性があるため、専門ツールから ASCII/XML を書き出して確認してください。", "OASIS テキスト fixture を認識し、ブラウザー内で幾何プレビューと構造索引を解析しました。完全な SEMI バイナリ OASIS は安全な索引と専用カーネルの経路を使用します。", "DRA バイナリ図面", "{type} レイアウト構造", "OLB バイナリライブラリ", "OrCAD / Allegro 図面ライブラリ", "OrCAD Capture シンボルライブラリ", "高", "低", "中", "キーワード", "レイヤー", "ピン", "{layout} のヘッダーと構造情報を読み込みましたが、boundary、path、text、reference 要素は見つかりませんでした。", "描画可能な幾何要素がありません", "構造ツリー、プロパティ、文字列索引から可読内容を確認できます。", "明確なオブジェクト候補がありません", "図面情報", "フットプリント図形", "コンポーネントシンボル", "バイナリ構造ビューアー", "CFB 構造ビューアー", "項目", "形式", "サイズ", "バイナリ", "ディレクトリ", "テキスト", "{layout} レイアウトプレビュー", "構造 {structures} 件 · 要素 {elements} 件", "WebGL · 要素 {elements} 件", "データベース単位", "ライブラリ", "レンダラー", "ユーザー単位", "診断", "{count} 項目", "{count} 件", "レイアウトプレビュー", "{count} ノード", "EDA オブジェクト", "解析概要", "可読文字列", "構造ツリー", "基板プレビュー", "レイヤーを重ねられません。単層で表示できます。", "裏面", "一部の命令を再現できません。プレビュー専用です。", "単層", "工具経路", "表面", "空移動", "図面", "フットプリント", "幾何", "ライブラリ", "メタデータ", "ネット", "Padstack", "プロパティ", "ルート", "シンボル", "不明", "パス、役割、プロパティ、テキストを絞り込み", "現在の項目の文字列", "未選択", "このノードは下位ストリームを整理するためのもので、直接表示できるテキストや 16 進断片はありません。", "ディレクトリ項目", "現在の項目", "EDA プレビューのお知らせ", "{type} を解析しています...", "バイナリストリーム", "信頼度", "フットプリント", "プロパティ", "ディレクトリ", "シンボル", "テキストストリーム", "{layout} は IC レイアウトの工学ファイルです。認識可能な幾何要素をブラウザー内で解析し、小規模図面は SVG、大規模図面は WebGL canvas で表示します。構造、文字列、診断索引も保持します。", "GDSII / OASIS は IC レイアウトの工学ファイルです。構造、プロパティ、可読文字列、バイナリ構造の手掛かりを優先的に索引化し、フロントエンド内で安全にフォールバックします。", "OLB / DRA は OrCAD / Allegro 系の独自設計データです。CFB 構造、オブジェクト候補、プロパティ、可読テキストを優先的に解析し、フロントエンド内で安全にフォールバックします。", "添付ファイルをダウンロード", "添付ファイルはありません", "この実行環境では添付ファイルの入れ子プレビューを利用できません。{name} をダウンロードして確認してください。", "添付ファイル {name} を開いています...", "添付ファイル", "メールプレビューのお知らせ", "メールを解析しています...", "{filename} · 1 通目", "MBOX から {count} 通のメールを検出しました。現在は 1 通目を表示しています。", "Cc", "日時", "差出人", "宛先", "Bcc", "添付ファイルのプレビューを閉じる", "一部の埋め込み画像を表示できません。元の添付ファイルは保持されています。", "この Outlook アイテムには表示可能なメール本文がありません。メタデータと添付ファイルを表示します。", "このメールには保護または署名が含まれます。復号と署名検証は行いません。", "リッチテキストを表示できません。可能な場合はプレーンテキストを表示します。RTF 形式の本文には RTF プレビュー機能が必要です。", "送信者", "ヘッダー", "本文", "第 {index} 章", "EPUB を解析しています...", "次へ", "前へ", "EPUB 本文のレンダリングが完了しませんでした。更新して再試行してください。", "EPUB 電子書籍", "操作前の検証に失敗しました", "現在の実行環境では Blob を利用できないため、ファイル内容を読み込めません。", "ダウンロードに失敗しました", "HTML の書き出しに失敗しました", "ファイルのバイナリ内容を読み込めませんでした。", "ファイルの Data URL を読み込めませんでした。", "ファイルのテキスト内容を読み込めませんでした。", "画像データを読み込めませんでした。", "ファイルの読み込みに失敗しました", "ローカルファイルの読み込みに失敗しました", "ダウンロード可能な元ファイルがありません", "書き出し可能なプレビュー内容がありません", "印刷に失敗しました", "このファイル形式は文書全体の印刷に対応していません。元ファイルをダウンロードし、ローカルアプリで印刷してください。", "ブラウザーによって印刷ウィンドウがブロックされました", "ファイルのダウンロードに失敗しました", "このファイル入力元には対応していません。", "PDF ストリーミングプレビューの読み込みに失敗しました", "不明なエラー", "範囲に合わせる", "地理空間 SVG プレビュー", "地図の出典", "ベースマップ", "カスタムタイル", "オフライン空ベースマップ", "範囲", "レンダラー", "MapLibre ベクターマップ", "SVG フォールバック", "地理座標の変換に失敗しました：{reason}", "GeoJSON データを認識できません", ".{type} 地理空間形式には対応していません", "XML の解析に失敗しました", "フィーチャー数", "ジオメトリ種類", "地理空間データを解析しています...", "地図", "座標系", "地理空間データプレビュー", "有効な Git bundle ファイルではありません。", "Git bundle ヘッダーの後に PACK データがありません。", "確認するファイルを選択", "この bundle の tree/blob オブジェクトは delta 圧縮されている可能性があり、展開可能なファイルを解析できませんでした。", "解析済みファイルはありません", "commit オブジェクトを解析できませんでした。refs と pack の概要のみ表示します。", "Bundle", "コミット", "Delta", "オブジェクト形式", "オブジェクト種類", "オブジェクト", "Refs", "この bundle には delta 圧縮オブジェクトが含まれています。ビューアーは一般的な OFS_DELTA / REF_DELTA をブラウザー内で解決します。ファイルが不足する場合は、bundle が非常に大きい、オブジェクト数が多い、または外部 prerequisite が必要な可能性があります。", "ファイルツリー", "履歴", "{commits} コミット · {files} ファイル", "画像", "画像プレビュー", "画像プレビューを閉じる", "画像を左に回転", "画像を右に回転", "画像の回転", "Worker を起動し、圧縮ファイル内の項目を読み込んでいます。", "圧縮ファイル", "音声リソースと再生コントロールを準備しています。", "音声ファイル", "CAD レイヤー、ジオメトリ、キャンバス表示を準備しています。", "CAD 図面", "行、列、基本スタイルを準備しています。", "表形式データ", "図形、コネクター、SVG プレビューを解析しています。", "draw.io ダイアグラム", "ネイティブ DWF レンダラーと W2D/W3D グラフィックスを読み込んでいます。", "ネイティブ DWFx/XPS レンダラーとページグラフィックスを読み込んでいます。", "Worker で DWG ジオメトリと LibreDWG WASM を読み込んでいます。", "EDA コンテナ構造とプロパティを読み込んでいます。", "EDA ファイル", "メールヘッダー、本文、添付ファイルを解析しています。", "メールファイル", "目次、章リソース、読書ページを解析しています。", "EPUB 電子書籍", "手描き要素を解析し、安全な SVG を生成しています。", "Excalidraw シーン", "内容構造とプレビューを準備しています。", "ファイル内容", "ピクセルをデコードしてプレビューを生成しています。", "画像ファイル", "Outlook メッセージと添付ファイルを解析しています。", "OFD ページとレイアウトオブジェクトを解析しています。", "OFD レイアウト文書", "ページ画像、テキストレイヤー、ズーム表示を読み込んでいます。", "PDF 文書", "スライドレイアウトとメディア内容を構築しています。", "PowerPoint プレゼンテーション", "ワークシート、スタイル、ビューポートデータを準備しています。", "Excel ワークブック", "モバイル電子書籍のメタデータ、目次、圧縮された章を解析しています。", "UMD 電子書籍", "メディアリソースとプレーヤーを準備しています。", "動画ファイル", "文書構造、テキストスタイル、レイアウトを準備しています。", "Word 文書", "Worker で文書構造、テキストスタイル、レイアウトを準備しています。", "ネイティブ XPS レンダラーと埋め込みフォントを読み込んでいます。", "ブラウザー標準プレーヤーで開きます。互換性は現在のブラウザーが対応する音声コーデックに依存します。", "音声プレビュー", "このブラウザーは音声再生に対応していません。", "チャンネル", "長さ", "長さ", "MIDI サポートを有効にしてください。`npx file-viewer-cli add midi --write`、次に `npx file-viewer-cli install --yes` を実行します。", "不明", "楽器", "MIDI トラックを解析しています...", "ノート数", "ノート", "MIDI の解析に失敗しました", "MIDI ファイル", "トラック {index}", "トラック", "トラック", "不明な楽器", "軽量ソフトウェアデコーダーを起動できませんでした。H.264/AVC、VP9、または AV1 に変換してから、もう一度開いてください。File Viewer が元のファイルをアップロードまたは変更することはありません。", "互換性のない動画コーデック", "動画トラックには {codec} が使われています。ブラウザーは MP4 コンテナーを読み取れますが映像フレームをデコードできないため、音声だけが再生されるか黒い画面が表示されることがあります。", "このブラウザーは動画トラックをデコードできません", "全画面", "HLS はセグメント読み込みに元の URL を優先します。ローカルの単一ファイルプレイリストを渡す場合は、セグメント URL にブラウザーからアクセスできることを確認してください。", "ミュート", "一時停止", "再生", "動画の進行位置", "MP4V · 軽量デコード", "軽量 MP4V デコーダーをオンデマンドで読み込んでいます…", "MP4V デコーダーの Worker が失敗しました。", "動画プレビュー", "ミュート解除", "このブラウザーはこの動画形式に対応していません。", "DAE モデルに有効なシーンがありません", "{type} モデルの解析に失敗しました", ".{type} モデル形式にはまだ対応していません", "ファイルシグネチャを検出しました：{signature}。", "モデルを読み込みました", "3D モデルを解析しています...", "モデルを読み込んでいます", "モデルの解析に失敗しました", "{count} メッシュ", "{count} 点群", "軸", "全体表示", "グリッド", "回転", "ワイヤーフレーム", "OFD ファイルにレンダリング可能な文書がありません", "OFD ファイルの解析に失敗しました", "OFD を解析しています...", "OFD 文書ページ", "次のページ", "表示可能なページはありません", "OFD ページナビゲーション", "{total} ページ中 {current} ページ", "前のページ", "元ファイルをダウンロード", "レンダリング結果を HTML として書き出す", "レンダリング済みの全内容を印刷", "プレビューを拡大", "プレビューを縮小", "プレビュー倍率をリセット", "PDF プレビューにはブラウザーウィンドウが必要です", "このブラウザーでは PDF 印刷用キャンバスを作成できません", "PDF の読み込みに失敗しました", "PDF に読み取り可能なデータソースがありません", "PDF の読み込みがまだ完了していません。しばらくしてから再試行してください。", "PDF はアンロードされているため、印刷を続行できません", "{title} - {page} ページ", "{count} 件", "この PDF には利用可能な目次がありません", "目次 {index}", "目次", "目次ナビゲーション", "{count} ページ", "{page} ページ", "ページ", "ページナビゲーション", "PDF ナビゲーションの種類", "PDF を読み込んでいます...", "{page} ページのサムネイル", "幅に合わせる", "次のページ", "前のページ", "左に回転", "右に回転", "ナビゲーションペインを切り替え", "拡大", "縮小", "詳細：{value}", "対処：{value}", "レスポンスがログインページや HTML/JSON エラー、途中で切れたデータではなく、元の .pptx バイナリであることを確認してください。", "プレゼンテーションを再保存するか、パッケージに ppt/slides/slide*.xml があるか確認してください。", "presentation.workerUrl、Worker のパス、MIME type、CSP、cross-origin policy を確認してください。", "ファイルが空であるか小さすぎるため、読み込めません。", "ファイルがブラウザーで安全にプレビューできるサイズ上限を超えています。", "有効な PowerPoint OpenXML パッケージではありません。", "[Content_Types].xml がないため、内部構造を識別できません。", "ppt/presentation.xml がないため、スライド一覧を読み込めません。", "スライド部品の一部がありません。", "プレビュー可能なスライドが見つかりませんでした。", "PPTX ファイルを解析できませんでした。ファイルを再保存するか、入力元を確認してください。", "スライドの解析に失敗しました。", "PPTX Worker の起動または実行に失敗しました。", "段階：{value}", "PPTX の解析に失敗しました", "PPTX プレビューに失敗しました", "@file-viewer/ppt モジュール、解析 Worker の JavaScript MIME タイプ、CSP 設定を確認してください。", "この PPT ファイルを解析できませんでした。", "PPT プレビューに失敗しました", "PowerPoint 97–2003 を解析しています...", "スライドショーを終了", "← → 移動 · Esc 終了", "スライドショーを開始", "PPTX を解析しています...", "ファイルをダウンロードしています...", "ファイル内容を解析しています...", "PDF ストリーミングプレビューを準備しています...", "全体表示", "すべて非表示", "すべて表示", "表示可能なレイヤーがありません。合成画像を表示します。", "非表示", "再描画可能 {count} 件", "レイヤー", "PSD レイヤープレビュー", "一部の検証に失敗しました", "一部の検証は未完了です", "署名の詳細を閉じる", "署名の詳細を非表示", "検証の詳細を確認", "署名の詳細を表示", "署名の詳細", "検証に関する注意事項（{count}）", "{label}：無効", "{label}：{state}", "{label}：有効", "精度", "AEAD モード", "アルゴリズム", "アーカイブ証拠", "アーカイブタイムスタンプの連鎖", "解析済みアーカイブタイムスタンプ：{p0}", "アーカイブタイムスタンプ", "Armor の種類", "ASCII Armor", "ASiC パッケージ", "関連署名コンテナー", "Base64url ペイロード", "CAdES signingCertificateV2", "証明書 {p0}", "証明書 {p0}", "対応する証明書なし", "証明書の署名", "証明書", "連鎖 {p0} · タイムスタンプ {p1}", "EvidenceRecord の保護対象を選択", "OpenPGP の公開検証鍵を選択", "元の内容を選択", "OpenPGP 署名対象の元の内容を選択", "元のファイルを選択してローカルでダイジェストを比較します。", "分類", "CMS コンテンツタイプ", "CMS · RFC 3161 · RFC 5544 · 制限付き解析", "圧縮済み", "設定された入れ子深度と出力上限の範囲では、圧縮 OpenPGP データからリテラル内容を取得できませんでした。", "格納された文書 · {p0}", "格納された文書のプレビュー", "格納された文書", "コンテナーの概要", "内容のダイジェスト", "内容を利用できません", "作成日時", "証明書失効リスト（CRL）", "暗号コンテナー", "暗号学的署名", "暗号学的署名は無効", "暗号学的署名は有効", "データ URI", "分離形式", "分離ペイロード", "分離署名の検証", "検出形式", "ダイジェストアルゴリズム", "ダイジェストアルゴリズム", "文書プレビュー · {p0}", "文書", "不一致", "カプセル化された内容", "暗号化済み", "暗号化された OpenPGP データは構造確認のみです。自動復号は提供しません。", "証拠ダイジェストと元のファイルの比較", "証拠レコード", "有効期限", "抽出したリテラルデータは入れ子プレビューの上限を超えています。", "失敗情報", "ファイル名", "フィンガープリント", "最初の証拠ダイジェスト", "アーカイブ全体の検証", "生成日時", "ハッシュアルゴリズム", "含まれる証明書", "展開後の合計サイズ", "署名とタイムスタンプの構造をローカルで確認しています…", "検査に失敗しました：{p0}", "完全性の保護", "無効", "発行者", "発行者のフィンガープリント", "発行者の鍵 ID", "JAdES 関連プロパティ", "JSON Web 署名", "JWS を解析済み。検証鍵またはペイロードが必要", "JWS 署名は無効", "JWS 署名は有効", "JWS の概要", "鍵のフィンガープリント", "鍵 ID", "鍵 ID を取得できません", "鍵のメタデータ", "鍵", "リテラルデータのプレビュー · {p0}", "リテラルデータを抽出しましたが、対応する入れ子プレビューモジュールがありません。", "対応する文書", "一致", "メディアタイプ", "メッセージインプリント", "メッセージインプリントのアルゴリズム", "メタデータのハッシュ保護", "{p0} が上限 {p1} を超えているため、入れ子プレビューは無効です。", "いいえ", "この文書に対応する入れ子プレビューモジュールがありません。", "このペイロードに対応する入れ子プレビューモジュールがありません。", "格納された文書が見つかりません。", "安全に抽出できるリテラルデータがありません。", "ノンス", "未確認", "未検出", "未抽出", "未実施", "未提供", "未検証", "公開メタデータのみ表示します。秘密 MPI、秘密スカラー、パスフレーズは WASM の境界を越えません。", "OpenPGP", "OpenPGP は rPGP WebAssembly を使い、ブラウザー内の専用 Worker で解析します。OpenPGP.js や GnuPG は使用しません。", "OpenPGP · rPGP / WASM", "OpenPGP の概要", "明示的に有効化 · 制限付き ZIP Worker", "任意 · オンデマンド Worker / WASM", "順序保証フラグ", "元の内容", "元の内容が必要です。", "元の文書の対応付けが必要", "元のファイルが必要", "元のファイルを提供済み", "パケット数", "パケットの種類", "メタデータのみ解析済み", "ペイロードのプレビュー · {p0}", "ペイロードが必要", "ペイロードのサイズ", "ペイロードを利用できません", "ポリシー OID", "あり", "保護されたヘッダー", "保護対象の元の内容", "JWK 形式の公開検証鍵", "公開鍵", "公開鍵アルゴリズム", "公開鍵の曲線", "公開鍵または元のファイルが必要", "公開鍵が必要", "受信者", "縮約ハッシュツリーのノード", "結果", "RFC 3161 タイムスタンプ", "RFC 4998 · 制限付き構造解析", "RFC 5544 TimeStampedData", "RFC 7515 · 公開鍵検証", "安全性と信頼の範囲", "安全性と検証の範囲", "安全性の範囲", "シリアル番号", "シリアライズ形式", "SHA-256 フィンガープリント", "署名", "署名 {p0}", "署名アルゴリズム", "署名のバイト数", "署名・証拠の項目", "署名のメタデータ", "署名は未確認", "{p0} · 署名数：{p1}", "署名タイムスタンプトークン", "署名と証拠", "署名", "署名対象のコンテンツタイプ", "署名済みメッセージダイジェスト", "署名者 {p0}", "署名者識別子", "署名者", "署名日時", "元のサイズ", "状態", "状態コード", "状態テキスト", "サブジェクト", "サブジェクト鍵識別子", "副鍵", "公開鍵を 1 つ以上指定してください。鍵リングの検索は行いません。", "プレビューと検証には分離ペイロードを指定してください。", "元の内容を指定してダイジェストやタイムスタンプのメッセージインプリントを比較し、入れ子プレビューで開いてください。", "対称暗号アルゴリズム", "時間的証拠の項目", "このコンテナーにはプレビュー可能な文書がありません。", "内容を抽出しましたが、このファイル形式に対応する入れ子プレビューモジュールがありません。", "この文書は設定された入れ子プレビューの上限を超えています。", "タイムスタンプ局", "タイムスタンプ応答", "タイムスタンプ署名の確認", "タイムスタンプの署名", "タイムスタンプ構造を解析済み", "TSA 証明書の要求", "種類", "保護されていないヘッダー", "ユーザー ID", "有効", "有効期間の開始", "有効期間の終了", "検証の範囲", "提供済みの検証鍵ファイル数：{p0}", "検証鍵のフィンガープリント", "検証鍵の ID", "検証鍵", "検証メモ", "XML 署名メタデータを解析済み。正規化は未検証", "XML 署名メタデータの参照文書数：{p0}", "はい", "コメントを閉じる", "コメントとメモ（{count}）", "コメントやメモはありません", "{cell} に移動", "さらに表示", "メモ", "{cell} のコメントを表示", "解決済み", "コメント", "コメントとメモ", "不明な作成者", "一部のコメントを読み取れませんでした", "Excel の解析に失敗しました", "Excel Worker の実行に失敗しました", "ワークシート、スタイル、大規模データ用ビューポートを準備しています。", "Excel ワークブック", "表示範囲のデータを順次読み込んでいます", "Excel ワークブックを解析しています", "パスワードの入力をキャンセルしました。", "Excel ファイルの復号に失敗しました。", "パスワードが正しくありません。もう一度入力してください。", "パスワードを再入力", "Excel のパスワードを入力", "この Excel の暗号化方式またはブラウザー環境ではプレビューできません。", "{cached} / {total} 行をキャッシュ済み", "Excel ワークブックを解析しています。しばらくお待ちください...", "ワークシート内容を準備しています...", "「{name}」を準備しています...", "全 {rows} 行をビューポートに応じて順次読み込みます", "全 {rows} 行、{cols} 列をビューポートに応じて順次読み込みます", "ワークシート一覧", "現在のファイル", "ファイルを選択するか、アクセス可能な URL を指定してプレビューを開始してください。", "ファイルがありません", "プレビューに失敗しました", "ファイルのレンダリングが完了しました。", "プレビュー完了", "Office、PDF、OFD、Typst、圧縮ファイル、メール、OLB/DRA、CAD、地理空間データ、3D モデル、Excalidraw、draw.io、EPUB、UMD、Markdown、コード/テキスト、画像、音声/動画、フォント、構造化データ資産のオンラインプレビューに対応しています。", "{presetPackage} をインストールし、options.preset / options.renderers から対応機能を渡してください{rendererTip}。Vite プロジェクトでは @file-viewer/vite-plugin によるインストール済み preset の自動検出も利用できます。", "{extension}は対応表に含まれていますが、このプロジェクトには {rendererLabel} renderer がまだ組み込まれていません。", "プレビュー機能の追加が必要です", "{extension}はオンラインでプレビューできません。ダウンロードするか、対応形式へ変換してください。", "。最小構成が必要な場合は {package} のみをインストールすることもできます", "オンラインプレビューには未対応です", "先頭セグメント", "整形済みプレビュー", "大きなファイルを索引化しています {progress}%", "末尾セグメント", "行数: {count}", "シンタックスハイライトを読み込んでいます...", "次のセグメント", "前のセグメント", "整形済みプレビューを表示", "元のソースを表示", "大きなファイル · 仮想スクロール · ハイライト無効", "ページプレビュー", "静的プレビュー。スクリプトと外部リソースは無効です。", "HTML ソース", "時間付き", "歌詞", "歌詞の静的プレビューです。音声は再生しません。", "原文", "折り返し", "ファイル数: {count} · 左右比較", "XML プロファイルの診断", "XML の表示結果", "表示結果を見る", "ソースを表示", "ダウンロード", "元のファイルをダウンロード", "HTML", "現在のレンダリング結果を HTML として書き出す", "その他の操作", "印刷", "直接印刷", "マスク・印章付き印刷", "マスクを追加", "キャンセル", "クリア", "印刷を確定", "マスクを描画するか、印章をアップロードして移動・サイズ変更します。", "機密領域を隠すか印章を追加してから印刷", "印章を削除", "印章のサイズ変更", "印章をアップロード", "レンダリング済みの全内容を印刷", "検索", "検索をクリア", "検索を閉じる", "次の一致", "ドキュメントを検索", "前の一致", "テーマ", "ダークモードに切り替え", "ライトモードに切り替え", "ズーム操作", "拡大", "縮小", "倍率をリセット", "Typst にはローカルの compiler / renderer WASM とフォントディレクトリが必要です。file-viewer-copy-assets を実行するか、options.typst.compilerWasmUrl / options.typst.rendererWasmUrl / options.typst.fontAssetsUrl を設定し、サーバーが WASM を application/wasm で返すことを確認してください。", "Typst SVG の解析に失敗しました", "Typst WASM / フォントの読み込みまたはコンパイルが {seconds} 秒を超えました", "Typst compiler WASM、renderer WASM、フォントディレクトリのダウンロード速度とキャッシュ戦略を確認してください。低速回線やリージョンをまたぐ配信では options.typst.renderTimeoutMs を増やしてください。", "Typst のレンダリングに失敗しました", "Typst WASM の読み込みに失敗しました", "コンパイラーを読み込み、ページプレビューを生成しています...", "Typst を解析しています", "0 ページ", "{count} ページ / {width} x {height} pt", "コンパイル中", "コンパイル失敗", "レンダリング済み", "Typst WASM レンダラー", "ファイル", "CHM トピック", "{p0} × {p1} · レイヤー数：{p2} · ag-psd", "DICOM 画像ビューポート", "{p0} 図のプレビュー", "diagrams.net プレビュー", "Draw.io ローカル SVG プレビュー", "Excalidraw rough.js プレビュー", "PlantUML ソースのプレビュー", "XMind キャンバス。ドラッグで移動、タッチ画面ではピンチで拡大縮小、ダブルクリックで全体表示。Ctrl または Command とホイールで拡大縮小。", "スライド {p0}", "行数：{p0}", "{p0} ページ", "Typst 文書", "Typst プレビューページ", "第 {index} 章", "読み取り可能な本文を解析できませんでした", "有効な UMD 電子書籍ファイルではありません", "UMD 構造が不完全で、予期せず終了しました", "ギャラリー {index}", "UMD を解析しています...", "次の章", "前の章", "UMD 電子書籍", "UMD 本文が宣言された長さより短く、不完全な可能性があります", "本文", "読み取り可能なテキストを抽出できませんでした", "有効な DOCX/OOXML パッケージではありません。ダウンロードが不完全か、サーバーのエラー応答に置き換わった可能性があります。再アップロードするかファイル元を確認してください。", "ODF ファイルに content.xml がありません。", "ODF XML の解析に失敗しました。", "このページから抽出できるテキストはありません", "{page} ページ", "OpenDocument プレゼンテーションプレビュー", "OpenDocument 文書プレビュー", "RTF 文書プレビュー", "吹き出し", "折りたたみ", "フローティング", "一時停止", "サマリー", "この XMind ファイルにはプレビュー可能なキャンバスがありません", "XMind ファイルを認識できません。ZIP パッケージ内に content.json または content.xml がありません。", "画像リソース：{name}", "XMind マインドマップを解析しています...", "深さ", "ノード", "テンプレート", "テーマ", "全体表示", "キャンバス全体を表示", "拡大", "縮小", "XML 診断", "文書を表示", "ソースを表示"], {}), zd = lr(cr, ["開啟檔案時才會解壓縮所選內容。", "選擇檔案預覽", "{label} 初始化超時", "{label} 讀取目錄超時", "{label} 加密檢測超時", "該壓縮包包含加密內容，需要釋出 libarchive Worker/WASM 後才能線上解密預覽。", "壓縮包內檔案 {name} 體積 {size} 超過預覽上限 {limit}。", "IndexedDB 不可用", "不支援 .{type} 格式的線上預覽，請下載後預覽或轉換為支援的格式", "已取消輸入密碼，無法預覽加密壓縮包。", "壓縮包預覽提示", "壓縮包體積 {size} 超過安全上限 {limit}，請下載後在本地解壓。", "壓縮包 Worker 初始化失敗", "當前瀏覽器不支援 Web Worker。", "目錄讀取完成後，點選內部檔案才會按需解壓。", "正在匯出 {name}...", "正在按需解壓 {name}...", "正在初始化 {label}...", "如果當前伺服器沒有正確釋出 Worker/WASM，會自動切換相容模式。", "正在初始化壓縮包解析 Worker...", "大檔案會在 Worker 中解析，避免阻塞主執行緒。", "正在讀取壓縮包目錄...", "大檔案會在 Worker 中解析，避免阻塞主執行緒。", "正在渲染 {name}...", "Worker 不可用，正在切換 ZIP/TAR 相容模式...", "相容模式無需額外靜態 Worker，適合手機 WebView 或本地臨時伺服器。", "當前環境的 libarchive Worker 未能啟動，已自動切換到 ZIP/TAR/GZIP 相容模式。RAR、7z 等格式仍建議釋出 vendor/libarchive/worker-bundle.js 與 libarchive.wasm。", "取消", "解鎖預覽", "該壓縮包包含加密內容，需要密碼才能繼續讀取目錄或預覽內部檔案。", "密碼不正確或無法解密，請重新輸入。", "壓縮包密碼", "請輸入密碼後繼續。", "請輸入壓縮包密碼", "請選擇一個檔案", "下載檔案", "壓縮包內預覽", "篩選壓縮包內檔案", "隱藏壓縮包檔案列表", "顯示壓縮包檔案列表", "{count} 個檔案 · {size} · {previewable} 個可直接預覽", "檢測到加密內容，輸入正確密碼後即可預覽；密碼僅在當前會話中傳遞給 libarchive Worker。", "二進位檢查器", "位元組 {p0}：{p1}", "十六進位", "無", "偏移量", "選區", "類型化數值", "{p0} · {p1} · 已由 Worker 解析", "圖片匯出失敗：{message}", "CAD 檔案解析失敗", "塊", "繪製", "實體", "頁面", "結構", "{count} 項", "{name}（已合併 {count} 個同名圖層）", "圖層", "正在載入 CAD 預覽器...", "正在解析 CAD...", "彩色", "下載 {format} 圖片", "適配", "黑白", "放大", "縮小", "二進位目錄", "目錄", "正在讀取 CHM 目錄…", "CHM 預覽失敗", "全文索引", "索引", "正在打開 CHM…", "正在構建幫助目錄…", "目錄", "沒有可顯示的目錄。", "沒有可顯示的關鍵詞索引。", "沒有找到匹配內容。", "正在打開主題…", "離線安全預覽", "搜尋", "輸入至少兩個字符搜尋目前 CHM。", "搜尋主題和正文", "正在搜尋…", "主題數：{count}", "個主題", "結果已按安全與性能上限截斷。", "沒有找到可打開的主題。", "正在載入本機 WASM…", "當前瀏覽器不支援 FontFace API", "Flyfish Viewer 輕量預覽 AaBbCc 1234567890", "資產預覽", "欄數", "容器", "匯出", "格式", "匯入", "Magic", "說明", "物件數", "渲染方式", "列數", "範例列", "示例表", "大小", "非 PDF-compatible AI 按摘要展示", "PostScript 摘要展示", "安全提取可讀片段，不執行網頁指令碼", "Illustrator 檔案摘要", "Avro 物件容器預覽", "EPS 向量檔案摘要", "字型檔案預覽", "Parquet 欄式資料預覽", "SQLite 資料庫預覽", "資料資產摘要", "WebAssembly 模組預覽", "WebArchive 摘要預覽", "已讀取", "未讀取", "Photoshop 筆刷庫", "展示檔案中實際解碼的筆尖/圖案及預設參數，不模擬 Photoshop 筆觸引擎。", "筆刷預設", "Photoshop 自定形狀", "沒有匹配的資源", "解析引擎", "中繼資料", "無像素預覽", "圖案", "筆尖像素", "篩選名稱、ID 或類型", "形狀", "檔案大小", "路徑幾何已解析；減去、相交、排除等 Photoshop 布爾運算僅保留中繼資料，不冒充最終柵格效果。", "版本", "Photoshop 圖層樣式庫", "內嵌圖案", "沒有匹配的預設", "解析引擎", "漸變", "Photoshop 漸變庫", "Photoshop 圖案庫", "圖案", "資源數", "篩選名稱、ID 或效果", "檔案大小", "圖層樣式", "版本", "工作區域 {index}", "Adobe Photoshop 色板", "Adobe 交換色板", "顏色", "沒有匹配的顏色", "分組", "篩選名稱、色值或模型", "檔案大小", "未分組", "版本", "精確", "高", "部分支援", "僅結構", "不支援", "適合窗口", "個物件", "正在呈現頁面", "頁", "CPU WASM 頁面呈現", "Adobe InDesign IDML", "檔案", "該面板已達到安全 DOM 上限，僅顯示前部內容；上方統計仍代表完整解析結果。", "字符", "顏色", "沒有記錄", "頁面物件", "該檔案沒有可驗證的頁面物件幾何；請查看內容和結構清單。", "該檔案沒有可顯示的故事內容。", "XML 節點", "版面", "篩選故事、物件或樣式", "內容", "故事", "故事", "結構", "樣式", "Adobe InCopy 內容", "Adobe InDesign 片段", "Adobe InDesign 舊版交換", "未映射元素", "{label} · 已鎖定", "適合窗口", "正在格式化頁面", "頁", "URW Base35 字型 · ICC CMYK", "僅 XMP", "內嵌預覽", "僅結構", "不支援的結構", "僅當 InDesign 在已驗證結構的 XMP 包中儲存了 JPEG/PNG 縮圖時，才有預覽。完整版面呈現仍需要 InDesign/IDML 轉換。", "活動主頁面", "Adobe Illustrator · 原生 PGF", "Adobe Illustrator · 正在選擇預覽表示", "Adobe InDesign {p0}", "畫板 {p0}", "畫板：{p0} · 圖層：{p2} · 節點：{p3} · {p4}", "畫板（{p0}）", "畫板", "混合選項", "{p0} 有界首幀預覽", "{p0} 位元組", "連續物件", "創建工具", "資料庫邊界", "{p0}×{p1}，{p2} DPI", "{p0} 內嵌預覽", "內嵌預覽", "條目數：{p0} · {p1}", "條目數：{p0} · 解壓後 {p1} · 清單 {p2}", "首幀", "格式 {p0} · {p1} · 資料庫頁數 {p2}", "{p0} × {p1} · {p2} fps · XFL {p3}", "{p0} · 幀數：{p1} · 元素數：{p2}{p3}", "幀數：{p0} · 圖層數：{p1}", "IDML 頁面", "InDesign 內嵌預覽：{p0} × {p1}", "交互式圖層合成", "圖層（{p0}）", "{p0} · {p1} × {p2} · 圖層數：{p3} · {p4} {p5}", "{p0} 版面片段", "合成圖", "原生 PGF", "原生 PGF 場景 · 圖層與畫板來自 illustrator-pgf", "原生 PGF 不可用：{p0}", "原生 PGF 不可用：{p0}。改用 PDF 相容表面。", "下一頁 IDML", "下一個 Illustrator 畫板", "沒有其他封裝資源。", "有界讀取的 AGC 結構中沒有畫板中繼資料。", "未內嵌已儲存的文件預覽。", "無", "僅接受現代 ZIP/XFL 格式的 FLA。靜態舞台在限制範圍內顯示首幀形狀、文字、符號和 PNG/JPEG 實例；省略效果時，以時間軸和資源清單為準。", "正在打開原生 Illustrator 場景…", "正在獨立 Worker 中打開原生 PGF／私有來源場景…", "正在打開已儲存的 PDF 相容表示…", "封裝包", "{p0} × {p1} · 路徑數：{p2}", "PDF 相容的 Illustrator 表面", "PDF 相容表面 · 切換到原生 PGF 可查看已解析的畫板和圖層", "PDF 表面", "PostScript 頁面", "預覽邊界", "預覽", "預覽柵格", "上一頁 IDML", "上一個 Illustrator 畫板", "{p0} × {p1} pt", "{p0} · {p1} px · {p2}°", "{p0} · {p1} × {p2}px · {p3} · 不支援的功能組：{p4}", "讀取限制", "讀取說明", "已呈現：{p0} · 已省略：{p1}", "正在 Worker 中呈現 {p0}…", "正在呈現所選圖層…", "資源（{p0}）", "資源數：{p0} · {p1} {p2}", "恢復內嵌合成圖", "{p0}（序列 {p1}）", "顯示 Photoshop 圖層 {p0}", "僅結構", "符號數：{p0} · 資源數：{p1}", "原生 INDD/INDT 版面資料庫屬於專有格式。瀏覽器讀取器僅跟隨已聲明的主頁面和連續 XMP 物件，不掃描任意二進位位元組來猜測 JPEG 或 PNG 簽名。", "無法安全定位此原生結構。", "此 XD 包沒有通過限制校驗的 PNG/JPEG 預覽圖，仍可查看清單、畫板結構和資源列表。", "時間軸（{p0}）", "（未命名筆刷）", "（未命名形狀）", "（未命名筆尖）", "已驗證的結構", "已驗證的 XFL 文件", "已驗證的 XMP 包", "Worker · UTF-8 XML · 最大深度 {p0} · 圖層數 {p1}", "XMP 位元組數", "無法呈現此 DICOM 檔案。", "適合視圖", "影格數：{count}", "正在載入 DICOM ...", "下一幀", "上一幀", "向左旋轉", "向右旋轉", "窗位", "窗寬", "放大", "縮小", "當前 Draw.io 檔案沒有可預覽圖元。", "當前 Draw.io 檔案沒有可直接渲染的 mxGraphModel。", "Draw.io XML 解析失敗：{message}", "diagrams.net 官方 Viewer 載入超時，自動切換本地 SVG 預覽", "Excalidraw 檔案中沒有可預覽圖元", "Excalidraw SVG 匯出超時，自動切換 rough.js 相容渲染", "PlantUML SVG 渲染失敗：{status}", "SVG 解析失敗", "diagrams.net viewer 未正確初始化", "diagrams.net viewer 載入失敗", "原始碼預覽。設定 options.drawing.plantumlServerUrl 可呈現 SVG。", "正在載入繪圖預覽...", "Draw.io 離線 SVG 預覽", "Excalidraw SVG 預覽", "Mermaid SVG 預覽", "PlantUML SVG 預覽", "適合", "適合寬度", "放大", "縮小", "{count} 項", "閱讀中", "目錄", "該檔案不是標準 CFB 容器，已退化為安全的二進位制字串索引預覽。", "未識別為 CFB 容器，已使用二進位制字串索引模式展示可讀資訊。", "已識別為 Microsoft Compound File / OLE2 複合文件容器，並在瀏覽器端解析目錄與流。", "已索引 {streams} 個條目、{strings} 個可讀字串、{entities} 個 EDA 結構候選。", "已識別為標準 GDSII 二進位制版圖記錄，並在瀏覽器端解析幾何預覽和結構索引。", "已解析 {layout}: {structures} 個 structure、{elements} 個幾何/引用/文字元素，可在版圖預覽面板中拖動檢視。", "GDSII 版圖", "OASIS 文字結構", "僅展示前 {count} 個 CFB 項，完整檔案仍可下載後在專業 EDA 工具中開啟。", "未發現明確的封裝、圖形或 padstack 候選，檔案可能使用了私有二進位制資料庫編碼。", "未發現明確的 GDSII 版圖結構候選。檔案可能不是標準 GDSII 二進位制或使用了專有封裝。", "未發現明確的 OASIS 版圖結構候選。OASIS 完整幾何瀏覽通常需要專業版圖處理函式庫或獨立 WASM/TS 核心，當前前端包會安全展示頭部、字串、屬性和二進位制結構線索。", "未發現明確的元件符號候選，檔案可能使用了私有二進位制編碼或需要專業工具匯出 ASCII/XML 後再檢查。", "已識別為 OASIS 文字結構夾具，並在瀏覽器端解析幾何預覽和結構索引；真實 SEMI 二進位制 OASIS 仍走安全索引與後續獨立核心路線。", "DRA 二進位制圖紙", "{type} 版圖結構", "OLB 二進位制庫", "OrCAD / Allegro 圖紙庫", "OrCAD Capture 元件符號庫", "高", "低", "中", "關鍵字", "圖層", "接腳", "已讀取 {layout} 頭部和 structure 資訊，但未發現 boundary、path、text 或 reference 元素。", "沒有可繪製幾何", "仍可從結構樹、屬性和字串索引中檢視可讀內容。", "沒有明確物件候選", "圖紙資訊", "封裝圖形", "元件符號", "二進位制結構預覽器", "CFB 結構預覽器", "條目", "格式", "大小", "二進位制", "目錄", "文字", "{layout} 版圖預覽", "{structures} 個結構 · {elements} 個元素", "WebGL · {elements} 個元素", "資料庫單位", "庫", "渲染器", "使用者單位", "診斷", "{count} 條目", "{count} 項", "版圖預覽", "{count} 節點", "EDA 物件", "解析概覽", "可讀字串", "結構樹", "疊層預覽", "無法合併圖層，仍可查看單層", "底面", "部分指令無法還原，僅供預覽", "目前圖層", "刀路", "頂面", "空移", "圖紙", "封裝", "幾何", "庫", "後設資料", "網路", "Padstack", "屬性", "根", "元件符號", "未知", "篩選路徑、角色、屬性或文字", "當前條目字串", "未選擇", "該節點用於組織下級流，沒有可直接展示的文字或十六進位制片段。", "目錄條目", "當前條目", "EDA 預覽提示", "正在解析 {type}...", "二進位制流", "可信度", "封裝", "屬性", "目錄", "符號", "文字流", "{layout} 屬於晶片版圖工程檔案。預覽器已在瀏覽器端解析可識別幾何，小圖生成 SVG，大圖自動切換 WebGL canvas，同時保留結構、字串和診斷索引。", "GDSII / OASIS 屬於晶片版圖工程檔案。預覽器優先索引結構、屬性、可讀字串和二進位制線索，並在純前端安全退化。", "OLB / DRA 屬於 OrCAD / Allegro 生態的私有設計資料。預覽器優先解析 CFB 結構、物件候選、屬性和可讀文字，並在純前端安全退化。", "下載附件", "暫無附件", "當前執行環境未提供附件巢狀預覽入口，請下載 {name} 後檢視。", "正在開啟附件 {name}...", "附件", "郵件預覽提示", "正在解析郵件...", "{filename} · 第 1 封", "MBOX 共識別 {count} 封郵件，當前展示第 1 封。", "抄送", "時間", "發件人", "收件人", "密件副本", "關閉附件預覽", "部分內嵌圖片無法顯示，原始附件仍予保留。", "此 Outlook 項目不含可讀取的郵件本文，已顯示中繼資料及內嵌附件。", "此郵件包含加密或簽章內容，本預覽器不會進行解密或簽章驗證。", "暫時無法呈現豐富文字本文，已盡可能顯示純文字本文。僅含 RTF 的郵件需要安裝 RTF 預覽功能。", "代寄者", "頭資訊", "正文", "章節 {index}", "正在解析 EPUB...", "下一頁", "上一頁", "EPUB 正文渲染未完成，請重新整理後重試", "EPUB 電子書", "操作前置校驗失敗", "當前執行環境不支援 Blob，無法讀取檔案內容。", "下載失敗", "匯出 HTML 失敗", "讀取檔案二進位制內容失敗。", "讀取檔案 Data URL 失敗。", "讀取檔案文字內容失敗。", "讀取圖片資料失敗。", "載入檔案異常", "讀取檔案異常", "當前沒有可下載的原始檔", "當前沒有可匯出的預覽內容", "列印失敗", "當前檔案型別不支援完整列印，請下載原檔案後在本地應用中列印", "瀏覽器攔截了列印視窗", "檔案下載失敗", "不支援當前檔案來源輸入。", "載入 PDF 流式預覽異常", "未知錯誤", "適配範圍", "地理資料 SVG 預覽", "地圖來源", "底圖", "自定義瓦片", "離線空底圖", "範圍", "渲染引擎", "MapLibre 向量地圖", "SVG 後備預覽", "地理座標轉換失敗：{reason}", "無法識別的 GeoJSON 資料", "不支援 .{type} 地理格式", "XML 解析失敗", "要素數", "幾何型別", "正在解析地理資料...", "地圖", "座標系", "地理資料預覽", "當前檔案不是標準 Git bundle。", "Git bundle header 後未找到 PACK 資料。", "選擇檔案檢視內容", "當前 bundle 的 tree/blob 可能被 delta 壓縮，暫未解析到可展開檔案。", "未解析到檔案", "當前 bundle 未解析到 commit 物件，僅展示 refs 和 pack 摘要。", "Bundle", "Commits", "Deltas", "Object format", "Object types", "Objects", "Refs", "當前 bundle 包含 delta 壓縮物件。預覽器已在瀏覽器端解析常規 OFS_DELTA / REF_DELTA；若仍有缺失檔案，通常是包體過大、物件過多或依賴外部 prerequisite。", "檔案樹", "歷史記錄", "{commits} commits · {files} files", "圖片", "圖片預覽", "關閉圖片預覽", "向左旋轉圖片", "向右旋轉圖片", "圖片旋轉", "正在啟動 Worker 並讀取壓縮包目錄。", "壓縮包", "正在準備音訊資源和播放控制元件。", "音訊檔案", "正在準備 CAD 圖層、幾何物件和畫布檢視。", "CAD 圖紙", "正在準備行列資料和基礎樣式。", "表格資料", "正在解析圖元、連線和 SVG 預覽。", "draw.io 圖紙", "正在載入 DWF native renderer 與 W2D/W3D 圖形。", "正在載入 DWFx/XPS native renderer 與頁面圖形。", "正在透過 Worker 載入 DWG 幾何和 LibreDWG WASM。", "正在讀取 EDA 容器結構和可讀屬性。", "EDA 檔案", "正在解析郵件頭、正文和附件。", "郵件檔案", "正在解析目錄、章節資源和閱讀分頁。", "EPUB 電子書", "正在解析手繪圖元並生成安全 SVG。", "Excalidraw 圖紙", "正在整理內容結構並生成預覽。", "檔案內容", "正在解碼畫素資料並生成預覽。", "圖片檔案", "正在解析 Outlook 郵件和附件。", "正在解析國產版式文件和頁面物件。", "OFD 版式檔案", "正在載入頁面點陣圖、文字層和縮放檢視。", "PDF 文件", "正在構建幻燈片佈局和媒體內容。", "PPT 簡報", "正在準備工作表、樣式和可視區資料。", "Excel 表格", "正在解析移動電子書結構、目錄和壓縮正文。", "UMD 電子書", "正在準備媒體資源和播放元件。", "影片檔案", "正在準備分頁、文字樣式和文件結構。", "Word 文件", "正在透過 Worker 準備文件結構、文字樣式和分頁結果。", "正在載入 XPS native renderer 與嵌入字型。", "使用瀏覽器原生播放器開啟，相容性取決於當前瀏覽器支援的音訊編碼。", "音訊預覽", "當前瀏覽器不支援音訊播放。", "通道", "時長", "時長", "請先啟用 MIDI 支援。執行 `npx file-viewer-cli add midi --write`，再執行 `npx file-viewer-cli install --yes`。", "未知", "樂器", "正在解析 MIDI 軌道...", "音符數", "音符", "MIDI 解析失敗", "MIDI 檔案", "音軌 {index}", "軌道", "軌道", "未知樂器", "輕量軟體解碼器未能啟動，請將影片轉換為 H.264/AVC、VP9 或 AV1 後再預覽；File Viewer 不會上傳或修改原檔案。", "影片編碼不相容", "檔案的影片軌使用 {codec}。瀏覽器能讀取 MP4 容器，但沒有解碼出畫面，因此原生播放器可能只播放音訊或顯示黑屏。", "當前瀏覽器無法解碼這個影片軌", "全屏", "HLS 會優先使用原始 URL 載入分片；如果傳入的是本地單檔案清單，請確保分片地址可被瀏覽器訪問。", "靜音", "暫停", "播放", "影片進度", "MP4V · 輕量解碼", "正在按需載入輕量 MP4V 解碼器…", "MP4V 解碼器 Worker 執行失敗。", "影片預覽", "取消靜音", "當前瀏覽器不支援該影片格式。", "DAE 模型未解析出有效場景", "{type} 模型解析失敗", "暫不支援 .{type} 模型格式", "檢測到檔案簽名: {signature}。", "模型已載入", "正在解析 3D 模型...", "正在載入模型", "模型解析失敗", "{count} 個網格", "{count} 個點雲", "座標", "適配", "網格", "旋轉", "線框", "OFD 檔案中沒有可渲染的文件", "OFD 檔案解析失敗", "正在解析 OFD...", "OFD 文件頁面", "下一頁", "暫無可用頁面", "OFD 分頁導航", "第 {current} 頁，共 {total} 頁", "上一頁", "下載原始檔案", "匯出渲染 HTML", "列印完整渲染內容", "放大預覽", "縮小預覽", "還原預覽比例", "PDF 預覽需要瀏覽器視窗", "當前瀏覽器無法建立 PDF 列印畫布", "PDF 載入失敗", "PDF 缺少可讀取的資料來源", "PDF 尚未載入完成，請稍後再試", "PDF 已解除安裝，無法繼續列印", "{title} - 第 {page} 頁", "{count} 項", "當前 PDF 沒有可用目錄", "目錄 {index}", "目錄", "目錄導航", "{count} 頁", "第 {page} 頁", "頁面", "頁面導航", "PDF 導航型別", "正在載入 PDF...", "第 {page} 頁縮圖", "適合寬度", "下一頁", "上一頁", "向左旋轉", "向右旋轉", "切換導航窗格", "放大", "縮小", "詳細資料：{value}", "建議：{value}", "請確認接口返回的是原始 .pptx 二進制檔案，而不是登錄頁、HTML/JSON 錯誤響應或被截斷的內容。", "請重新儲存演示文稿，或檢查包內是否存在 ppt/slides/slide*.xml。", "請檢查 presentation.workerUrl、Worker 檔案路徑、MIME 類型、CSP 和跨域策略。", "檔案為空或過小，無法讀取。", "檔案超過瀏覽器安全預覽體積限制。", "檔案不是有效的 PowerPoint OpenXML 壓縮包。", "檔案缺少 [Content_Types].xml，無法識別內部結構。", "檔案缺少 ppt/presentation.xml，無法讀取幻燈片列表。", "檔案缺少某一頁幻燈片內容。", "檔案中沒有找到可預覽的幻燈片。", "PPTX 檔案解析失敗。", "某一頁幻燈片解析失敗。", "PPTX Worker 啓動或運行失敗。", "階段：{value}", "PPTX 解析失敗", "PPTX 預覽失敗", "請檢查 @file-viewer/ppt 模組、解析 Worker 的 JavaScript MIME 型別和 CSP 配置。", "無法解析這個 PPT 檔案。", "PPT 預覽失敗", "正在解析 PowerPoint 97–2003...", "退出放映", "← → 翻頁 · Esc 退出", "開始放映", "正在解析 PPTX...", "正在下載檔案資源...", "正在解析檔案內容...", "正在建立 PDF 流式預覽...", "適合", "全隱", "全顯", "未發現可展示圖層，使用合成圖預覽。", "隱藏", "{count} 可重繪", "圖層", "PSD 圖層預覽", "部分檢查未通過", "部分檢查尚未完成", "關閉簽章詳細資訊", "收起簽章詳細資訊", "檢視驗證詳情", "展開簽章詳細資訊", "簽章詳細資訊", "驗證提示（{count}）", "{label}：無效", "{label}：{state}", "{label}：有效", "精度", "AEAD 模式", "算法", "歸檔證據", "歸檔時間戳鏈", "已解析的歸檔時間戳：{p0}", "歸檔時間戳", "裝甲類型", "ASCII 裝甲", "ASiC 包", "關聯簽名容器", "Base64url 載荷", "CAdES signingCertificateV2", "證書 {p0}", "證書 {p0}", "未匹配證書", "證書簽名", "證書", "鏈 {p0} · 時間戳 {p1}", "選擇 EvidenceRecord 保護的內容", "選擇 OpenPGP 公開驗證密鑰", "選擇原始內容", "選擇 OpenPGP 簽名的原始內容", "選擇原始檔案，在本機比對摘要。", "分類", "CMS 內容類型", "CMS · RFC 3161 · RFC 5544 · 有界解析", "已壓縮", "在配置的嵌套和輸出限制內，未從壓縮 OpenPGP 資料中取得字面內容。", "容器內文件 · {p0}", "容器內文件預覽", "容器內文件", "容器摘要", "內容摘要", "內容不可用", "創建時間", "證書吊銷列表（CRL）", "密碼學容器", "密碼學簽名", "密碼學簽名無效", "密碼學簽名有效", "資料 URI", "分離式", "分離式載荷", "分離式簽名驗證", "識別到的格式", "摘要算法", "摘要算法", "文件預覽 · {p0}", "文件", "不匹配", "封裝內容", "已加密", "加密的 OpenPGP 資料僅供結構檢查，不提供自動解密。", "證據摘要與原始檔案比對", "證據記錄", "到期時間", "提取的字面資料超過嵌套預覽限制。", "失敗資訊", "檔案名", "指紋", "首個證據摘要", "完整歸檔驗證", "生成時間", "哈希算法", "包含的證書", "解壓後總大小", "正在本機檢查簽名和時間戳結構…", "檢查失敗：{p0}", "完整性保護", "無效", "頒發者", "頒發者指紋", "頒發者密鑰 ID", "JAdES 相關屬性", "JSON Web 簽名", "已解析 JWS；需要驗證密鑰或載荷", "JWS 簽名無效", "JWS 簽名有效", "JWS 摘要", "密鑰指紋", "密鑰 ID", "密鑰 ID 不可用", "密鑰中繼資料", "密鑰", "字面資料預覽 · {p0}", "已提取字面資料，但沒有相容的嵌套預覽模組。", "匹配的文件", "匹配", "媒體類型", "消息印記", "消息印記算法", "中繼資料哈希保護", "{p0} 超過 {p1} 限制，已停用嵌套預覽。", "否", "未安裝適用於此文件的嵌套預覽模組。", "未安裝適用於此載荷的嵌套預覽模組。", "容器內未找到文件。", "沒有可安全提取的字面資料。", "隨機數", "未檢查", "未檢測到", "未提取", "未執行", "未提供", "未驗證", "僅展示公開中繼資料。秘密 MPI、私有標量和口令不會跨越 WASM 邊界。", "OpenPGP", "OpenPGP 使用 rPGP WebAssembly 在瀏覽器本機的獨立 Worker 中解析，不使用 OpenPGP.js 或 GnuPG。", "OpenPGP · rPGP / WASM", "OpenPGP 摘要", "按需啓用 · 有界 ZIP Worker", "可選 · 按需 Worker / WASM", "排序標誌", "原始內容", "需要原始內容。", "需要匹配原始文件", "需要原始檔案", "已提供原始檔案", "資料包數量", "資料包類型", "僅解析了中繼資料", "載荷預覽 · {p0}", "需要載荷", "載荷大小", "載荷不可用", "策略 OID", "存在", "受保護頭部", "受保護的原始內容", "公開 JWK 驗證密鑰", "公鑰", "公鑰算法", "公鑰曲線", "需要公鑰或原始檔案", "需要公鑰", "接收者", "縮減哈希樹節點", "結果", "RFC 3161 時間戳", "RFC 4998 · 有界結構解析", "RFC 5544 TimeStampedData", "RFC 7515 · 公鑰驗證", "安全與信任邊界", "安全與驗證邊界", "安全邊界", "序列號", "序列化方式", "SHA-256 指紋", "簽名", "簽名 {p0}", "簽名算法", "簽名位元組數", "簽名／證據條目", "簽名中繼資料", "未檢查簽名", "{p0} · 簽名數：{p1}", "簽名時間戳令牌", "簽名與證據", "簽名", "已簽名內容類型", "已簽名消息摘要", "簽名者 {p0}", "簽名者標識", "簽名者", "簽名時間", "原始大小", "狀態", "狀態程式碼", "狀態文字", "主體", "主體密鑰標識", "子密鑰", "請提供一個或多個公鑰；不會查詢密鑰環。", "請提供分離式載荷以預覽並驗證。", "請提供原始內容以比對摘要或時間戳消息印記，並通過嵌套預覽模組打開。", "對稱算法", "時間證據條目", "容器不含可預覽的文件內容。", "已提取內容，但未安裝適用於此檔案類型的嵌套預覽模組。", "此文件超過配置的嵌套預覽限制。", "時間戳機構", "時間戳響應", "時間戳簽名檢查", "時間戳簽名", "已解析時間戳結構", "請求 TSA 證書", "類型", "未受保護頭部", "使用者 ID", "有效", "有效期起始", "有效期結束", "驗證邊界", "已提供驗證密鑰檔案：{p0}", "驗證密鑰指紋", "驗證密鑰 ID", "驗證密鑰", "驗證說明", "已解析 XML 簽名中繼資料；未驗證規範化過程", "XML 簽名中繼資料引用的文件數：{p0}", "是", "關閉註解", "註解與備註（{count}）", "沒有註解或備註", "移至 {cell}", "顯示更多", "備註", "顯示 {cell} 的註解", "已解決", "註解", "註解與備註", "未知作者", "部分註解無法讀取", "Excel 解析失敗", "Excel Worker 執行失敗", "正在準備工作表、樣式和大資料視口，請稍候。", "Excel 表格", "正在平滑補充可視區資料", "正在解析 Excel 工作簿", "已取消輸入密碼。", "無法解密 Excel 檔案。", "密碼不正確，請重試。", "重新輸入密碼", "輸入 Excel 密碼", "此 Excel 加密方式或目前的瀏覽器環境暫不支援預覽。", "已快取 {cached} / {total} 列", "正在解析 Excel 工作簿，請耐心等待...", "正在準備工作表內容...", "正在準備「{name}」...", "共 {rows} 列，按視口預取平滑載入", "共 {rows} 列，{cols} 欄，按視口預取平滑載入", "工作表列表", "目前的檔案", "請選擇檔案或提供可訪問的檔案地址後開始預覽。", "暫無檔案", "預覽失敗", "檔案內容已完成渲染。", "預覽完成", "支援 Office、PDF、OFD、Typst、壓縮包、郵件、OLB/DRA、CAD、地理資料、3D 模型、Excalidraw、draw.io、EPUB、UMD、Markdown、程式碼/文字、圖片、音影片、字型和資料資產的線上預覽", "推薦安裝 {presetPackage}，透過 options.preset / options.renderers 注入對應能力{rendererTip}；Vite 專案也可以使用 @file-viewer/vite-plugin 自動發現已安裝 preset。", "{extension} 格式已在支援矩陣中，但當前專案尚未裝配 {rendererLabel} renderer。", "需要裝配預覽能力", "不支援{extension}格式的線上預覽，請下載後預覽或轉換為支援的格式。", "；如需最小化組態，也可以只安裝 {package}", "暫不支援線上預覽", "首段", "格式化預覽", "正在建立大檔案索引 {progress}%", "末段", "行數：{count}", "正在載入高亮...", "下一段", "上一段", "檢視格式化預覽", "檢視原始碼", "大檔案 · 虛擬滾動 · 已關閉高亮", "頁面預覽", "靜態預覽，不執行指令碼或載入外部資源", "HTML 原始碼", "時間標註", "歌詞", "靜態歌詞預覽，不播放音訊。", "原文", "自動換行", "檔案數：{count} · 並排比較", "XML 設定診斷", "XML 算繪結果", "檢視算繪結果", "檢視原始碼", "下載", "下載原始檔案", "HTML", "匯出當前渲染後的 HTML", "更多操作", "列印", "直接列印", "遮罩/蓋章列印", "新增掩膜", "取消", "清空", "確認列印", "繪製遮蓋塊，或上傳印章後拖動和縮放", "遮蓋敏感區域或上傳印章後再列印", "刪除印章", "縮放印章", "上傳印章", "列印完整渲染內容", "搜尋", "清除搜尋", "收起搜尋", "下一個匹配", "搜尋文件", "上一個匹配", "主題", "切換為深色模式", "切換為淺色模式", "縮放控制", "放大預覽", "縮小預覽", "還原比例", "Typst 需要本地 compiler / renderer WASM 和字型目錄。請執行 file-viewer-copy-assets，或配置 options.typst.compilerWasmUrl / options.typst.rendererWasmUrl / options.typst.fontAssetsUrl，並確認伺服器以 application/wasm 返回 WASM。", "Typst SVG 解析失敗", "Typst WASM / 字型載入或編譯超過 {seconds} 秒", "請檢查 Typst compiler WASM、renderer WASM、字型目錄的下載速度和快取策略；弱網或跨境部署可透過 options.typst.renderTimeoutMs 調大瀏覽器端載入/編譯超時。", "Typst 渲染失敗", "Typst WASM 載入失敗", "載入編譯器並生成頁面預覽...", "正在解析 Typst", "0 頁", "{count} 頁 / {width} x {height} pt", "正在編譯", "編譯失敗", "已渲染", "Typst WASM 渲染器", "檔案", "CHM 主題", "{p0} × {p1} · 圖層：{p2} · ag-psd", "DICOM 影像檢視區", "{p0} 圖表預覽", "diagrams.net 預覽", "Draw.io 本機 SVG 預覽", "Excalidraw rough.js 預覽", "PlantUML 原始碼預覽", "XMind 畫布。拖曳以平移，觸控螢幕雙指縮放，按兩下以符合視窗。按住 Ctrl 或 Command 並捲動滑鼠滾輪以縮放。", "投影片 {p0}", "行數：{p0}", "第 {p0} 頁", "Typst 文件", "Typst 預覽頁面", "章節 {index}", "未解析到正文內容", "不是有效的 UMD 電子書檔案", "UMD 檔案結構不完整，讀取時遇到意外結尾", "圖集 {index}", "正在解析 UMD...", "下一章", "上一章", "UMD 電子書", "UMD 正文長度小於宣告長度，檔案可能不完整", "正文", "沒有提取到可讀文字", "檔案不是有效的 DOCX/OOXML 壓縮包，可能下載不完整或被服務端錯誤內容替換，請重新上傳或檢查檔案源。", "ODF 檔案缺少 content.xml。", "ODF XML 解析失敗。", "該頁沒有可提取文字", "第 {page} 頁", "OpenDocument 簡報預覽", "OpenDocument 文件預覽", "RTF 文件預覽", "標註", "摺疊", "浮動", "暫停", "概要", "XMind 檔案中沒有可預覽的畫布", "無法識別 XMind 檔案: ZIP 中未找到 content.json 或 content.xml", "圖片資源: {name}", "正在解析 XMind 腦圖...", "層級", "節點", "模板", "主題", "適合", "適配畫布", "放大", "縮小", "XML 診斷", "檢視文件", "檢視原始碼"], {}), Gd = lr(cr, ["開啟文件時才會解壓所選內容。", "選擇文件預覽", "{label} 初始化超時", "{label} 讀取目錄超時", "{label} 加密檢測超時", "該壓縮包包含加密內容，需要發佈 libarchive Worker/WASM 後才能在線解密預覽。", "壓縮包內文件 {name} 體積 {size} 超過預覽上限 {limit}。", "IndexedDB 不可用", "不支持 .{type} 格式的在線預覽，請下載後預覽或轉換為支持的格式", "已取消輸入密碼，無法預覽加密壓縮包。", "壓縮包預覽提示", "壓縮包體積 {size} 超過安全上限 {limit}，請下載後在本地解壓。", "壓縮包 Worker 初始化失敗", "當前瀏覽器不支持 Web Worker。", "目錄讀取完成後，點擊內部文件才會按需解壓。", "正在導出 {name}...", "正在按需解壓 {name}...", "正在初始化 {label}...", "如果當前服務器沒有正確發佈 Worker/WASM，會自動切換兼容模式。", "正在初始化壓縮包解析 Worker...", "大文件會在 Worker 中解析，避免阻塞主線程。", "正在讀取壓縮包目錄...", "大文件會在 Worker 中解析，避免阻塞主線程。", "正在渲染 {name}...", "Worker 不可用，正在切換 ZIP/TAR 兼容模式...", "兼容模式無需額外靜態 Worker，適合手機 WebView 或本地臨時服務器。", "當前環境的 libarchive Worker 未能啓動，已自動切換到 ZIP/TAR/GZIP 兼容模式。RAR、7z 等格式仍建議發佈 vendor/libarchive/worker-bundle.js 與 libarchive.wasm。", "取消", "解鎖預覽", "該壓縮包包含加密內容，需要密碼才能繼續讀取目錄或預覽內部文件。", "密碼不正確或無法解密，請重新輸入。", "壓縮包密碼", "請輸入密碼後繼續。", "請輸入壓縮包密碼", "請選擇一個文件", "下載文件", "壓縮包內預覽", "篩選壓縮包內文件", "隱藏壓縮包文件列表", "顯示壓縮包文件列表", "{count} 個文件 · {size} · {previewable} 個可直接預覽", "檢測到加密內容，輸入正確密碼後即可預覽；密碼僅在當前會話中傳遞給 libarchive Worker。", "二進制檢查器", "字節 {p0}：{p1}", "十六進制", "無", "偏移量", "選區", "類型化數值", "{p0} · {p1} · 已由 Worker 解析", "圖片導出失敗：{message}", "CAD 文件解析失敗", "塊", "繪製", "實體", "頁面", "結構", "{count} 項", "{name}（已合併 {count} 個同名圖層）", "圖層", "正在加載 CAD 預覽器...", "正在解析 CAD...", "彩色", "下載 {format} 圖片", "適配", "黑白", "放大", "縮小", "二進制目錄", "目錄", "正在讀取 CHM 目錄…", "CHM 預覽失敗", "全文索引", "索引", "正在打開 CHM…", "正在構建幫助目錄…", "目錄", "沒有可顯示的目錄。", "沒有可顯示的關鍵詞索引。", "沒有找到匹配內容。", "正在打開主題…", "離線安全預覽", "搜尋", "輸入至少兩個字符搜尋目前 CHM。", "搜尋主題和正文", "正在搜尋…", "主題數：{count}", "個主題", "結果已按安全與性能上限截斷。", "沒有找到可打開的主題。", "正在載入本機 WASM…", "當前瀏覽器不支持 FontFace API", "Flyfish Viewer 輕量預覽 AaBbCc 1234567890", "資產預覽", "列數", "容器", "導出", "格式", "導入", "Magic", "說明", "對象數", "渲染方式", "行數", "示例行", "示例表", "大小", "非 PDF-compatible AI 按摘要展示", "PostScript 摘要展示", "安全提取可讀片段，不執行網頁腳本", "Illustrator 文件摘要", "Avro 對象容器預覽", "EPS 矢量文件摘要", "字體文件預覽", "Parquet 列式數據預覽", "SQLite 數據庫預覽", "數據資產摘要", "WebAssembly 模塊預覽", "WebArchive 摘要預覽", "已讀取", "未讀取", "Photoshop 筆刷庫", "展示檔案中實際解碼的筆尖/圖案及預設參數，不模擬 Photoshop 筆觸引擎。", "筆刷預設", "Photoshop 自定形狀", "沒有匹配的資源", "解析引擎", "元數據", "無像素預覽", "圖案", "筆尖像素", "篩選名稱、ID 或類型", "形狀", "檔案大小", "路徑幾何已解析；減去、相交、排除等 Photoshop 布爾運算僅保留元數據，不冒充最終柵格效果。", "版本", "Photoshop 圖層樣式庫", "內嵌圖案", "沒有匹配的預設", "解析引擎", "漸變", "Photoshop 漸變庫", "Photoshop 圖案庫", "圖案", "資源數", "篩選名稱、ID 或效果", "檔案大小", "圖層樣式", "版本", "工作區域 {index}", "Adobe Photoshop 色板", "Adobe 交換色板", "顏色", "沒有匹配的顏色", "分組", "篩選名稱、色值或模型", "檔案大小", "未分組", "版本", "精確", "高", "部分支援", "僅結構", "不支援", "適合窗口", "個物件", "正在呈現頁面", "頁", "CPU WASM 頁面呈現", "Adobe InDesign IDML", "檔案", "該面板已達到安全 DOM 上限，僅顯示前部內容；上方統計仍代表完整解析結果。", "字符", "顏色", "沒有記錄", "頁面物件", "該檔案沒有可驗證的頁面物件幾何；請查看內容和結構清單。", "該檔案沒有可顯示的故事內容。", "XML 節點", "版面", "篩選故事、物件或樣式", "內容", "故事", "故事", "結構", "樣式", "Adobe InCopy 內容", "Adobe InDesign 片段", "Adobe InDesign 舊版交換", "未映射元素", "{label} · 已鎖定", "適合窗口", "正在格式化頁面", "頁", "URW Base35 字體 · ICC CMYK", "僅 XMP", "內嵌預覽", "僅結構", "不支援的結構", "僅當 InDesign 在已驗證結構的 XMP 包中儲存了 JPEG/PNG 縮圖時，才有預覽。完整版面呈現仍需要 InDesign/IDML 轉換。", "活動主頁面", "Adobe Illustrator · 原生 PGF", "Adobe Illustrator · 正在選擇預覽表示", "Adobe InDesign {p0}", "畫板 {p0}", "畫板：{p0} · 圖層：{p2} · 節點：{p3} · {p4}", "畫板（{p0}）", "畫板", "混合選項", "{p0} 有界首幀預覽", "{p0} 字節", "連續物件", "創建工具", "數據庫邊界", "{p0}×{p1}，{p2} DPI", "{p0} 內嵌預覽", "內嵌預覽", "條目數：{p0} · {p1}", "條目數：{p0} · 解壓後 {p1} · 清單 {p2}", "首幀", "格式 {p0} · {p1} · 數據庫頁數 {p2}", "{p0} × {p1} · {p2} fps · XFL {p3}", "{p0} · 幀數：{p1} · 元素數：{p2}{p3}", "幀數：{p0} · 圖層數：{p1}", "IDML 頁面", "InDesign 內嵌預覽：{p0} × {p1}", "交互式圖層合成", "圖層（{p0}）", "{p0} · {p1} × {p2} · 圖層數：{p3} · {p4} {p5}", "{p0} 版面片段", "合成圖", "原生 PGF", "原生 PGF 場景 · 圖層與畫板來自 illustrator-pgf", "原生 PGF 不可用：{p0}", "原生 PGF 不可用：{p0}。改用 PDF 相容表面。", "下一頁 IDML", "下一個 Illustrator 畫板", "沒有其他封裝資源。", "有界讀取的 AGC 結構中沒有畫板元數據。", "未內嵌已儲存的文件預覽。", "無", "僅接受現代 ZIP/XFL 格式的 FLA。靜態舞台在限制範圍內顯示首幀形狀、文字、符號和 PNG/JPEG 實例；省略效果時，以時間軸和資源清單為準。", "正在打開原生 Illustrator 場景…", "正在獨立 Worker 中打開原生 PGF／私有來源場景…", "正在打開已儲存的 PDF 相容表示…", "封裝包", "{p0} × {p1} · 路徑數：{p2}", "PDF 相容的 Illustrator 表面", "PDF 相容表面 · 切換到原生 PGF 可查看已解析的畫板和圖層", "PDF 表面", "PostScript 頁面", "預覽邊界", "預覽", "預覽柵格", "上一頁 IDML", "上一個 Illustrator 畫板", "{p0} × {p1} pt", "{p0} · {p1} px · {p2}°", "{p0} · {p1} × {p2}px · {p3} · 不支援的功能組：{p4}", "讀取限制", "讀取說明", "已呈現：{p0} · 已省略：{p1}", "正在 Worker 中呈現 {p0}…", "正在呈現所選圖層…", "資源（{p0}）", "資源數：{p0} · {p1} {p2}", "恢復內嵌合成圖", "{p0}（序列 {p1}）", "顯示 Photoshop 圖層 {p0}", "僅結構", "符號數：{p0} · 資源數：{p1}", "原生 INDD/INDT 版面數據庫屬於專有格式。瀏覽器讀取器僅跟隨已聲明的主頁面和連續 XMP 物件，不掃描任意二進制字節來猜測 JPEG 或 PNG 簽名。", "無法安全定位此原生結構。", "此 XD 包沒有通過限制校驗的 PNG/JPEG 預覽圖，仍可查看清單、畫板結構和資源列表。", "時間軸（{p0}）", "（未命名筆刷）", "（未命名形狀）", "（未命名筆尖）", "已驗證的結構", "已驗證的 XFL 文件", "已驗證的 XMP 包", "Worker · UTF-8 XML · 最大深度 {p0} · 圖層數 {p1}", "XMP 字節數", "無法呈現此 DICOM 檔案。", "適合視圖", "影格數：{count}", "正在載入 DICOM ...", "下一幀", "上一幀", "向左旋轉", "向右旋轉", "窗位", "窗寬", "放大", "縮小", "當前 Draw.io 文件沒有可預覽圖元。", "當前 Draw.io 文件沒有可直接渲染的 mxGraphModel。", "Draw.io XML 解析失敗：{message}", "diagrams.net 官方 Viewer 加載超時，自動切換本地 SVG 預覽", "Excalidraw 文件中沒有可預覽圖元", "Excalidraw SVG 導出超時，自動切換 rough.js 兼容渲染", "PlantUML SVG 渲染失敗：{status}", "SVG 解析失敗", "diagrams.net viewer 未正確初始化", "diagrams.net viewer 加載失敗", "原始碼預覽。設定 options.drawing.plantumlServerUrl 可呈現 SVG。", "正在加載繪圖預覽...", "Draw.io 離線 SVG 預覽", "Excalidraw SVG 預覽", "Mermaid SVG 預覽", "PlantUML SVG 預覽", "適合", "適合寬度", "放大", "縮小", "{count} 項", "閱讀中", "目錄", "該文件不是標準 CFB 容器，已退化為安全的二進制字符串索引預覽。", "未識別為 CFB 容器，已使用二進制字符串索引模式展示可讀信息。", "已識別為 Microsoft Compound File / OLE2 複合文檔容器，並在瀏覽器端解析目錄與流。", "已索引 {streams} 個條目、{strings} 個可讀字符串、{entities} 個 EDA 結構候選。", "已識別為標準 GDSII 二進制版圖記錄，並在瀏覽器端解析幾何預覽和結構索引。", "已解析 {layout}: {structures} 個 structure、{elements} 個幾何/引用/文本元素，可在版圖預覽面板中拖動查看。", "GDSII 版圖", "OASIS 文本結構", "僅展示前 {count} 個 CFB 項，完整文件仍可下載後在專業 EDA 工具中打開。", "未發現明確的封裝、圖形或 padstack 候選，文件可能使用了私有二進制數據庫編碼。", "未發現明確的 GDSII 版圖結構候選。文件可能不是標準 GDSII 二進制或使用了專有封裝。", "未發現明確的 OASIS 版圖結構候選。OASIS 完整幾何瀏覽通常需要專業版圖庫或獨立 WASM/TS 內核，當前前端包會安全展示頭部、字符串、屬性和二進制結構線索。", "未發現明確的元件符號候選，文件可能使用了私有二進制編碼或需要專業工具導出 ASCII/XML 後再檢查。", "已識別為 OASIS 文本結構夾具，並在瀏覽器端解析幾何預覽和結構索引；真實 SEMI 二進制 OASIS 仍走安全索引與後續獨立內核路線。", "DRA 二進制圖紙", "{type} 版圖結構", "OLB 二進制庫", "OrCAD / Allegro 圖紙庫", "OrCAD Capture 元件符號庫", "高", "低", "中", "關鍵字", "圖層", "引腳", "已讀取 {layout} 頭部和 structure 信息，但未發現 boundary、path、text 或 reference 元素。", "沒有可繪製幾何", "仍可從結構樹、屬性和字符串索引中查看可讀內容。", "沒有明確對象候選", "圖紙信息", "封裝圖形", "元件符號", "二進制結構預覽器", "CFB 結構預覽器", "條目", "格式", "大小", "二進制", "目錄", "文本", "{layout} 版圖預覽", "{structures} 個結構 · {elements} 個元素", "WebGL · {elements} 個元素", "數據庫單位", "庫", "渲染器", "用戶單位", "診斷", "{count} 條目", "{count} 項", "版圖預覽", "{count} 節點", "EDA 對象", "解析概覽", "可讀字符串", "結構樹", "疊層預覽", "無法合併圖層，仍可查看單層", "底面", "部分指令無法還原，僅供預覽", "目前圖層", "刀路", "頂面", "空移", "圖紙", "封裝", "幾何", "庫", "元數據", "網絡", "Padstack", "屬性", "根", "元件符號", "未知", "篩選路徑、角色、屬性或文本", "當前條目字符串", "未選擇", "該節點用於組織下級流，沒有可直接展示的文本或十六進制片段。", "目錄條目", "當前條目", "EDA 預覽提示", "正在解析 {type}...", "二進制流", "可信度", "封裝", "屬性", "目錄", "符號", "文本流", "{layout} 屬於芯片版圖工程文件。預覽器已在瀏覽器端解析可識別幾何，小圖生成 SVG，大圖自動切換 WebGL canvas，同時保留結構、字符串和診斷索引。", "GDSII / OASIS 屬於芯片版圖工程文件。預覽器優先索引結構、屬性、可讀字符串和二進制線索，並在純前端安全退化。", "OLB / DRA 屬於 OrCAD / Allegro 生態的私有設計數據。預覽器優先解析 CFB 結構、對象候選、屬性和可讀文本，並在純前端安全退化。", "下載附件", "暫無附件", "當前運行環境未提供附件嵌套預覽入口，請下載 {name} 後查看。", "正在打開附件 {name}...", "附件", "郵件預覽提示", "正在解析郵件...", "{filename} · 第 1 封", "MBOX 共識別 {count} 封郵件，當前展示第 1 封。", "抄送", "時間", "發件人", "收件人", "密送", "關閉附件預覽", "部分內嵌圖片無法顯示，原始附件仍予保留。", "此 Outlook 項目不含可讀取的郵件正文，已顯示元數據及內嵌附件。", "此郵件包含加密或簽名內容，本預覽器不會進行解密或簽名驗證。", "暫時無法顯示富文本正文，已盡可能顯示純文本正文。僅含 RTF 的郵件需要安裝 RTF 預覽功能。", "代發人", "頭信息", "正文", "章節 {index}", "正在解析 EPUB...", "下一頁", "上一頁", "EPUB 正文渲染未完成，請刷新後重試", "EPUB 電子書", "操作前置校驗失敗", "當前運行環境不支持 Blob，無法讀取文件內容。", "下載失敗", "導出 HTML 失敗", "讀取文件二進制內容失敗。", "讀取文件 Data URL 失敗。", "讀取文件文本內容失敗。", "讀取圖片數據失敗。", "加載文件異常", "讀取文件異常", "當前沒有可下載的源文件", "當前沒有可導出的預覽內容", "打印失敗", "當前文件類型不支持完整打印，請下載原文件後在本地應用中打印", "瀏覽器攔截了打印窗口", "文件下載失敗", "不支持當前文件來源輸入。", "加載 PDF 流式預覽異常", "未知錯誤", "適配範圍", "地理數據 SVG 預覽", "地圖來源", "底圖", "自定義瓦片", "離線空底圖", "範圍", "渲染引擎", "MapLibre 矢量地圖", "SVG 後備預覽", "地理座標轉換失敗：{reason}", "無法識別的 GeoJSON 數據", "不支持 .{type} 地理格式", "XML 解析失敗", "要素數", "幾何類型", "正在解析地理數據...", "地圖", "座標系", "地理數據預覽", "當前文件不是標準 Git bundle。", "Git bundle header 後未找到 PACK 數據。", "選擇文件查看內容", "當前 bundle 的 tree/blob 可能被 delta 壓縮，暫未解析到可展開文件。", "未解析到文件", "當前 bundle 未解析到 commit 對象，僅展示 refs 和 pack 摘要。", "Bundle", "Commits", "Deltas", "Object format", "Object types", "Objects", "Refs", "當前 bundle 包含 delta 壓縮對象。預覽器已在瀏覽器端解析常規 OFS_DELTA / REF_DELTA；若仍有缺失文件，通常是包體過大、對象過多或依賴外部 prerequisite。", "文件樹", "歷史記錄", "{commits} commits · {files} files", "圖片", "圖片預覽", "關閉圖片預覽", "向左旋轉圖片", "向右旋轉圖片", "圖片旋轉", "正在啓動 Worker 並讀取壓縮包目錄。", "壓縮包", "正在準備音頻資源和播放控件。", "音頻文件", "正在準備 CAD 圖層、幾何對象和畫布視圖。", "CAD 圖紙", "正在準備行列數據和基礎樣式。", "表格數據", "正在解析圖元、連線和 SVG 預覽。", "draw.io 圖紙", "正在加載 DWF native renderer 與 W2D/W3D 圖形。", "正在加載 DWFx/XPS native renderer 與頁面圖形。", "正在通過 Worker 加載 DWG 幾何和 LibreDWG WASM。", "正在讀取 EDA 容器結構和可讀屬性。", "EDA 文件", "正在解析郵件頭、正文和附件。", "郵件文件", "正在解析目錄、章節資源和閱讀分頁。", "EPUB 電子書", "正在解析手繪圖元並生成安全 SVG。", "Excalidraw 圖紙", "正在整理內容結構並生成預覽。", "文件內容", "正在解碼像素數據並生成預覽。", "圖片文件", "正在解析 Outlook 郵件和附件。", "正在解析國產版式文檔和頁面對象。", "OFD 版式文件", "正在載入頁面位圖、文本層和縮放視圖。", "PDF 文檔", "正在構建幻燈片佈局和媒體內容。", "PPT 演示文稿", "正在準備工作表、樣式和可視區數據。", "Excel 表格", "正在解析移動電子書結構、目錄和壓縮正文。", "UMD 電子書", "正在準備媒體資源和播放組件。", "視頻文件", "正在準備分頁、文本樣式和文檔結構。", "Word 文檔", "正在通過 Worker 準備文檔結構、文本樣式和分頁結果。", "正在加載 XPS native renderer 與嵌入字體。", "使用瀏覽器原生播放器打開，兼容性取決於當前瀏覽器支持的音頻編碼。", "音頻預覽", "當前瀏覽器不支持音頻播放。", "通道", "時長", "時長", "請先啟用 MIDI 支援。執行 `npx file-viewer-cli add midi --write`，再執行 `npx file-viewer-cli install --yes`。", "未知", "樂器", "正在解析 MIDI 軌道...", "音符數", "音符", "MIDI 解析失敗", "MIDI 文件", "音軌 {index}", "軌道", "軌道", "未知樂器", "輕量軟件解碼器未能啓動，請將視頻轉換為 H.264/AVC、VP9 或 AV1 後再預覽；File Viewer 不會上傳或修改原文件。", "視頻編碼不兼容", "文件的視頻軌使用 {codec}。瀏覽器能讀取 MP4 容器，但沒有解碼出畫面，因此原生播放器可能只播放音頻或顯示黑屏。", "當前瀏覽器無法解碼這個視頻軌", "全屏", "HLS 會優先使用原始 URL 加載分片；如果傳入的是本地單文件清單，請確保分片地址可被瀏覽器訪問。", "靜音", "暫停", "播放", "視頻進度", "MP4V · 輕量解碼", "正在按需加載輕量 MP4V 解碼器…", "MP4V 解碼器 Worker 運行失敗。", "視頻預覽", "取消靜音", "當前瀏覽器不支持該視頻格式。", "DAE 模型未解析出有效場景", "{type} 模型解析失敗", "暫不支持 .{type} 模型格式", "檢測到文件簽名: {signature}。", "模型已加載", "正在解析 3D 模型...", "正在加載模型", "模型解析失敗", "{count} 個網格", "{count} 個點雲", "座標", "適配", "網格", "旋轉", "線框", "OFD 文件中沒有可渲染的文檔", "OFD 文件解析失敗", "正在解析 OFD...", "OFD 文檔頁面", "下一頁", "暫無可用頁面", "OFD 分頁導航", "第 {current} 頁，共 {total} 頁", "上一頁", "下載原始文件", "導出渲染 HTML", "打印完整渲染內容", "放大預覽", "縮小預覽", "還原預覽比例", "PDF 預覽需要瀏覽器窗口", "當前瀏覽器無法創建 PDF 打印畫布", "PDF 加載失敗", "PDF 缺少可讀取的數據源", "PDF 尚未加載完成，請稍後再試", "PDF 已卸載，無法繼續打印", "{title} - 第 {page} 頁", "{count} 項", "當前 PDF 沒有可用目錄", "目錄 {index}", "目錄", "目錄導航", "{count} 頁", "第 {page} 頁", "頁面", "頁面導航", "PDF 導航類型", "正在加載 PDF...", "第 {page} 頁縮略圖", "適合寬度", "下一頁", "上一頁", "向左旋轉", "向右旋轉", "切換導航窗格", "放大", "縮小", "詳情：{value}", "建議：{value}", "請確認接口返回的是原始 .pptx 二進制檔案，而不是登錄頁、HTML/JSON 錯誤響應或被截斷的內容。", "請重新儲存演示文稿，或檢查包內是否存在 ppt/slides/slide*.xml。", "請檢查 presentation.workerUrl、Worker 檔案路徑、MIME 類型、CSP 和跨域策略。", "檔案為空或過小，無法讀取。", "檔案超過瀏覽器安全預覽體積限制。", "檔案不是有效的 PowerPoint OpenXML 壓縮包。", "檔案缺少 [Content_Types].xml，無法識別內部結構。", "檔案缺少 ppt/presentation.xml，無法讀取幻燈片列表。", "檔案缺少某一頁幻燈片內容。", "檔案中沒有找到可預覽的幻燈片。", "PPTX 檔案解析失敗。", "某一頁幻燈片解析失敗。", "PPTX Worker 啓動或運行失敗。", "階段：{value}", "PPTX 解析失敗", "PPTX 預覽失敗", "請檢查 @file-viewer/ppt 模塊、解析 Worker 的 JavaScript MIME 類型和 CSP 配置。", "無法解析這個 PPT 文件。", "PPT 預覽失敗", "正在解析 PowerPoint 97–2003...", "退出放映", "← → 翻頁 · Esc 退出", "開始放映", "正在解析 PPTX...", "正在下載文件資源...", "正在解析文件內容...", "正在建立 PDF 流式預覽...", "適合", "全隱", "全顯", "未發現可展示圖層，使用合成圖預覽。", "隱藏", "{count} 可重繪", "圖層", "PSD 圖層預覽", "部分檢查未通過", "部分檢查尚未完成", "關閉簽署詳細資料", "收起簽署詳細資料", "查看驗證詳情", "展開簽署詳細資料", "簽署詳細資料", "驗證提示（{count}）", "{label}：無效", "{label}：{state}", "{label}：有效", "精度", "AEAD 模式", "算法", "歸檔證據", "歸檔時間戳鏈", "已解析的歸檔時間戳：{p0}", "歸檔時間戳", "裝甲類型", "ASCII 裝甲", "ASiC 包", "關聯簽名容器", "Base64url 載荷", "CAdES signingCertificateV2", "證書 {p0}", "證書 {p0}", "未匹配證書", "證書簽名", "證書", "鏈 {p0} · 時間戳 {p1}", "選擇 EvidenceRecord 保護的內容", "選擇 OpenPGP 公開驗證密鑰", "選擇原始內容", "選擇 OpenPGP 簽名的原始內容", "選擇原始檔案，在本機比對摘要。", "分類", "CMS 內容類型", "CMS · RFC 3161 · RFC 5544 · 有界解析", "已壓縮", "在配置的嵌套和輸出限制內，未從壓縮 OpenPGP 數據中取得字面內容。", "容器內文件 · {p0}", "容器內文件預覽", "容器內文件", "容器摘要", "內容摘要", "內容不可用", "創建時間", "證書吊銷列表（CRL）", "密碼學容器", "密碼學簽名", "密碼學簽名無效", "密碼學簽名有效", "數據 URI", "分離式", "分離式載荷", "分離式簽名驗證", "識別到的格式", "摘要算法", "摘要算法", "文件預覽 · {p0}", "文件", "不匹配", "封裝內容", "已加密", "加密的 OpenPGP 數據僅供結構檢查，不提供自動解密。", "證據摘要與原始檔案比對", "證據記錄", "到期時間", "提取的字面數據超過嵌套預覽限制。", "失敗資訊", "檔案名", "指紋", "首個證據摘要", "完整歸檔驗證", "生成時間", "哈希算法", "包含的證書", "解壓後總大小", "正在本機檢查簽名和時間戳結構…", "檢查失敗：{p0}", "完整性保護", "無效", "頒發者", "頒發者指紋", "頒發者密鑰 ID", "JAdES 相關屬性", "JSON Web 簽名", "已解析 JWS；需要驗證密鑰或載荷", "JWS 簽名無效", "JWS 簽名有效", "JWS 摘要", "密鑰指紋", "密鑰 ID", "密鑰 ID 不可用", "密鑰元數據", "密鑰", "字面數據預覽 · {p0}", "已提取字面數據，但沒有相容的嵌套預覽模組。", "匹配的文件", "匹配", "媒體類型", "消息印記", "消息印記算法", "元數據哈希保護", "{p0} 超過 {p1} 限制，已停用嵌套預覽。", "否", "未安裝適用於此文件的嵌套預覽模組。", "未安裝適用於此載荷的嵌套預覽模組。", "容器內未找到文件。", "沒有可安全提取的字面數據。", "隨機數", "未檢查", "未檢測到", "未提取", "未執行", "未提供", "未驗證", "僅展示公開元數據。秘密 MPI、私有標量和口令不會跨越 WASM 邊界。", "OpenPGP", "OpenPGP 使用 rPGP WebAssembly 在瀏覽器本機的獨立 Worker 中解析，不使用 OpenPGP.js 或 GnuPG。", "OpenPGP · rPGP / WASM", "OpenPGP 摘要", "按需啓用 · 有界 ZIP Worker", "可選 · 按需 Worker / WASM", "排序標誌", "原始內容", "需要原始內容。", "需要匹配原始文件", "需要原始檔案", "已提供原始檔案", "數據包數量", "數據包類型", "僅解析了元數據", "載荷預覽 · {p0}", "需要載荷", "載荷大小", "載荷不可用", "策略 OID", "存在", "受保護頭部", "受保護的原始內容", "公開 JWK 驗證密鑰", "公鑰", "公鑰算法", "公鑰曲線", "需要公鑰或原始檔案", "需要公鑰", "接收者", "縮減哈希樹節點", "結果", "RFC 3161 時間戳", "RFC 4998 · 有界結構解析", "RFC 5544 TimeStampedData", "RFC 7515 · 公鑰驗證", "安全與信任邊界", "安全與驗證邊界", "安全邊界", "序列號", "序列化方式", "SHA-256 指紋", "簽名", "簽名 {p0}", "簽名算法", "簽名字節數", "簽名／證據條目", "簽名元數據", "未檢查簽名", "{p0} · 簽名數：{p1}", "簽名時間戳令牌", "簽名與證據", "簽名", "已簽名內容類型", "已簽名消息摘要", "簽名者 {p0}", "簽名者標識", "簽名者", "簽名時間", "原始大小", "狀態", "狀態程式碼", "狀態文字", "主體", "主體密鑰標識", "子密鑰", "請提供一個或多個公鑰；不會查詢密鑰環。", "請提供分離式載荷以預覽並驗證。", "請提供原始內容以比對摘要或時間戳消息印記，並通過嵌套預覽模組打開。", "對稱算法", "時間證據條目", "容器不含可預覽的文件內容。", "已提取內容，但未安裝適用於此檔案類型的嵌套預覽模組。", "此文件超過配置的嵌套預覽限制。", "時間戳機構", "時間戳響應", "時間戳簽名檢查", "時間戳簽名", "已解析時間戳結構", "請求 TSA 證書", "類型", "未受保護頭部", "用戶 ID", "有效", "有效期起始", "有效期結束", "驗證邊界", "已提供驗證密鑰檔案：{p0}", "驗證密鑰指紋", "驗證密鑰 ID", "驗證密鑰", "驗證說明", "已解析 XML 簽名元數據；未驗證規範化過程", "XML 簽名元數據引用的文件數：{p0}", "是", "關閉批註", "批註與備註（{count}）", "沒有批註或備註", "前往 {cell}", "顯示更多", "備註", "顯示 {cell} 的批註", "已解決", "批註", "批註與備註", "未知作者", "部分批註無法讀取", "Excel 解析失敗", "Excel Worker 運行失敗", "正在準備工作表、樣式和大數據視口，請稍候。", "Excel 表格", "正在平滑補充可視區數據", "正在解析 Excel 工作簿", "已取消輸入密碼。", "無法解密 Excel 文件。", "密碼不正確，請重試。", "重新輸入密碼", "輸入 Excel 密碼", "此 Excel 加密方式或目前的瀏覽器環境暫不支援預覽。", "已緩存 {cached} / {total} 行", "正在解析 Excel 工作簿，請耐心等待...", "正在準備工作表內容...", "正在準備「{name}」...", "共 {rows} 行，按視口預取平滑加載", "共 {rows} 行，{cols} 列，按視口預取平滑加載", "工作表列表", "目前的檔案", "請選擇文件或提供可訪問的文件地址後開始預覽。", "暫無文件", "預覽失敗", "文件內容已完成渲染。", "預覽完成", "支持 Office、PDF、OFD、Typst、壓縮包、郵件、OLB/DRA、CAD、地理數據、3D 模型、Excalidraw、draw.io、EPUB、UMD、Markdown、代碼/文本、圖片、音視頻、字體和數據資產的在線預覽", "推薦安裝 {presetPackage}，通過 options.preset / options.renderers 注入對應能力{rendererTip}；Vite 項目也可以使用 @file-viewer/vite-plugin 自動發現已安裝 preset。", "{extension} 格式已在支持矩陣中，但當前項目尚未裝配 {rendererLabel} renderer。", "需要裝配預覽能力", "不支持{extension}格式的在線預覽，請下載後預覽或轉換為支持的格式。", "；如需最小化設定，也可以只安裝 {package}", "暫不支持在線預覽", "首段", "格式化預覽", "正在建立大文件索引 {progress}%", "末段", "行數：{count}", "正在加載高亮...", "下一段", "上一段", "查看格式化預覽", "查看原始源碼", "大文件 · 虛擬滾動 · 已關閉高亮", "頁面預覽", "靜態預覽，不執行腳本或加載外部資源", "HTML 源碼", "時間標註", "歌詞", "靜態歌詞預覽，不播放音頻。", "原文", "自動換行", "檔案數：{count} · 並排比較", "XML 設定診斷", "XML 渲染結果", "檢視渲染結果", "檢視原始碼", "下載", "下載原始文件", "HTML", "導出當前渲染後的 HTML", "更多操作", "打印", "直接打印", "遮罩/蓋章打印", "添加掩膜", "取消", "清空", "確認打印", "繪製遮蓋塊，或上傳印章後拖動和縮放", "遮蓋敏感區域或上傳印章後再打印", "刪除印章", "縮放印章", "上傳印章", "打印完整渲染內容", "搜索", "清除搜索", "收起搜索", "下一個匹配", "搜索文檔", "上一個匹配", "主題", "切換為深色模式", "切換為淺色模式", "縮放控制", "放大預覽", "縮小預覽", "還原比例", "Typst 需要本地 compiler / renderer WASM 和字體目錄。請運行 file-viewer-copy-assets，或配置 options.typst.compilerWasmUrl / options.typst.rendererWasmUrl / options.typst.fontAssetsUrl，並確認服務器以 application/wasm 返回 WASM。", "Typst SVG 解析失敗", "Typst WASM / 字體加載或編譯超過 {seconds} 秒", "請檢查 Typst compiler WASM、renderer WASM、字體目錄的下載速度和緩存策略；弱網或跨境部署可通過 options.typst.renderTimeoutMs 調大瀏覽器端加載/編譯超時。", "Typst 渲染失敗", "Typst WASM 加載失敗", "加載編譯器並生成頁面預覽...", "正在解析 Typst", "0 頁", "{count} 頁 / {width} x {height} pt", "正在編譯", "編譯失敗", "已渲染", "Typst WASM 渲染器", "檔案", "CHM 主題", "{p0} × {p1} · 圖層：{p2} · ag-psd", "DICOM 影像檢視區", "{p0} 圖表預覽", "diagrams.net 預覽", "Draw.io 本機 SVG 預覽", "Excalidraw rough.js 預覽", "PlantUML 原始碼預覽", "XMind 畫布。拖曳以平移，觸控螢幕雙指縮放，按兩下以符合視窗。按住 Ctrl 或 Command 並捲動滑鼠滾輪以縮放。", "投影片 {p0}", "行數：{p0}", "第 {p0} 頁", "Typst 文件", "Typst 預覽頁面", "章節 {index}", "未解析到正文內容", "不是有效的 UMD 電子書文件", "UMD 文件結構不完整，讀取時遇到意外結尾", "圖集 {index}", "正在解析 UMD...", "下一章", "上一章", "UMD 電子書", "UMD 正文長度小於聲明長度，文件可能不完整", "正文", "沒有提取到可讀文本", "文件不是有效的 DOCX/OOXML 壓縮包，可能下載不完整或被服務端錯誤內容替換，請重新上傳或檢查文件源。", "ODF 文件缺少 content.xml。", "ODF XML 解析失敗。", "該頁沒有可提取文本", "第 {page} 頁", "OpenDocument 演示文稿預覽", "OpenDocument 文檔預覽", "RTF 文檔預覽", "標註", "摺疊", "浮動", "暫停", "概要", "XMind 文件中沒有可預覽的畫布", "無法識別 XMind 文件: ZIP 中未找到 content.json 或 content.xml", "圖片資源: {name}", "正在解析 XMind 腦圖...", "層級", "節點", "模板", "主題", "適合", "適配畫布", "放大", "縮小", "XML 診斷", "檢視文件", "檢視原始碼"], {}), Hd = lr(cr, ["Nur die ausgewählte Datei wird beim Öffnen entpackt.", "Datei für die Vorschau auswählen", "Zeitüberschreitung bei der {label}-Initialisierung", "Zeitüberschreitung beim Lesen des Verzeichnisses {label}", "Zeitüberschreitung bei der {label}-Verschlüsselungsprüfung", "Dieses Archiv enthält verschlüsselte Inhalte und erfordert die libarchive Worker/WASM-Assets für die Online-Entschlüsselung.", "Der Eintrag {name} ist {size} und überschreitet das Vorschaulimit {limit}.", "IndexedDB ist nicht verfügbar", ".{type} kann nicht online in der Vorschau angezeigt werden. Laden Sie es herunter oder konvertieren Sie es in ein unterstütztes Format.", "Die Passworteingabe wurde abgebrochen, daher kann keine Vorschau des verschlüsselten Archivs angezeigt werden.", "Hinweis zur Archivvorschau", "Die Archivgröße {size} überschreitet den Sicherheitsgrenzwert {limit}. Laden Sie es herunter und extrahieren Sie es lokal.", "Die Initialisierung des Archive Workers ist fehlgeschlagen", "Dieser Browser unterstützt keine Web Worker.", "Wenn das Verzeichnis fertig ist, klicken Sie auf einen Eintrag, um ihn bei Bedarf zu extrahieren.", "Exportieren {name}...", "{name} bei Bedarf extrahieren...", "{label} wird initialisiert...", "Wenn der Server Worker-/WASM-Assets nicht korrekt veröffentlicht, greift der Viewer automatisch zurück.", "Der Archivparsing-Worker wird initialisiert ...", "Große Dateien werden in einem Worker analysiert, um die Reaktionsfähigkeit des Hauptthreads aufrechtzuerhalten.", "Archivverzeichnis wird gelesen...", "Große Dateien werden in einem Worker analysiert, um die Reaktionsfähigkeit des Hauptthreads aufrechtzuerhalten.", "Rendern {name}...", "Worker nicht verfügbar. Wechsel in den ZIP/TAR-Kompatibilitätsmodus...", "Der Kompatibilitätsmodus benötigt keinen statischen Worker und funktioniert gut in mobilen WebViews oder temporären lokalen Servern.", "Der libarchive Worker konnte in dieser Umgebung nicht gestartet werden, daher ist der ZIP/TAR/GZIP-Kompatibilitätsmodus aktiv. RAR, 7z und ähnliche Formate sollten weiterhin Vendor/libarchive/worker-bundle.js und libarchive.wasm veröffentlichen.", "Abbrechen", "Vorschau freischalten", "Dieses Archiv enthält verschlüsselte Inhalte. Zum Lesen des Verzeichnisses oder zur Vorschau von Einträgen ist ein Passwort erforderlich.", "Das Passwort ist falsch oder der Eintrag konnte nicht entschlüsselt werden. Versuchen Sie es erneut.", "Archivpasswort", "Geben Sie ein Passwort ein, um fortzufahren.", "Geben Sie das Archivpasswort ein", "Wählen Sie eine Datei", "Datei herunterladen", "Vorschau des Archiveintrags", "Filtern Sie Dateien im Archiv", "Liste der Archivdateien ausblenden", "Liste der Archivdateien anzeigen", "Dateien: {count} · {size} · Direkt darstellbar: {previewable}", "Verschlüsselter Inhalt wurde erkannt. Geben Sie das richtige Passwort ein, um eine Vorschau anzuzeigen. Das Passwort wird für diese Sitzung nur an den libarchive-Worker weitergegeben.", "Binäranalyse", "Byte {p0}: {p1}", "Hexadezimal", "Keine", "Offset", "Auswahl", "Typisierte Werte", "{p0} · {p1} · im Worker verarbeitet", "Bildexport fehlgeschlagen: {message}", "Die CAD-Datei konnte nicht analysiert werden", "Blöcke", "Gezogen", "Entitäten", "Seiten", "Struktur", "{count} Artikel", "{name} ({count} zusammengeführte Ebenen)", "Schichten", "CAD-Viewer wird geladen...", "CAD wird analysiert...", "Originalfarben", "{format}-Bild herunterladen", "Fit", "Monochrom", "Vergrößern", "Herauszoomen", "Binäres Inhaltsverzeichnis", "Inhalt", "CHM-Verzeichnis wird gelesen…", "CHM-Vorschau fehlgeschlagen", "Volltextindex", "Index", "CHM wird geöffnet…", "Hilfenavigation wird vorbereitet…", "Menü", "Kein Inhaltsverzeichnis verfügbar.", "Kein Stichwortverzeichnis verfügbar.", "Keine Treffer gefunden.", "Thema wird geöffnet…", "Sichere Offline-Vorschau", "Suchen", "Mindestens zwei Zeichen eingeben, um diese CHM-Datei zu durchsuchen.", "Themen und Text durchsuchen", "Suche läuft…", "Themen: {count}", "Themen", "Ergebnisse wurden aus Sicherheits- und Leistungsgründen begrenzt.", "Kein lesbares Thema gefunden.", "Lokales WASM wird geladen…", "Dieser Browser unterstützt FontFace API nicht", "Flyfish Viewer-Vorschau AaBbCc 1234567890", "Asset-Vorschau", "Spalten", "Container", "Exporte", "Format", "Importe", "Dateisignatur", "Notiz", "Objekte", "Renderer", "Reihen", "Beispielzeilen", "Beispieltisch", "Größe", "Nicht PDF--kompatibel. AI wird als sichere Zusammenfassung angezeigt.", "Vorschau der PostScript-Zusammenfassung", "Lesbare Fragmente werden sicher extrahiert. Webskripte werden nicht ausgeführt.", "Zusammenfassung der Illustrator-Datei", "Vorschau des Avro-Objektcontainers", "Zusammenfassung der EPS-Vektordatei", "Vorschau der Schriftartdatei", "Vorschau der Parquet-Spaltendaten", "Vorschau der SQLite-Datenbank", "Zusammenfassung der Datenbestände", "Vorschau des WebAssembly-Moduls", "Vorschau der WebArchive-Zusammenfassung", "Lesen", "Nicht gelesen", "Photoshop-Pinselbibliothek", "Dekodierte Pinselspitzen, Musterpixel und Vorgaben werden angezeigt. Photoshop-Pinselstriche werden nicht simuliert.", "Pinselvorgaben", "Eigene Photoshop-Formen", "Keine passenden Ressourcen", "Parser", "Metadaten", "Keine Pixelvorschau", "Muster", "Dekodierte Pinselspitzen", "Namen, IDs oder Typen filtern", "Formen", "Dateigröße", "Die Pfadgeometrie ist dekodiert. Photoshop-Operationen wie Subtraktion, Schnittmenge und Ausschluss werden als Metadaten angezeigt, nicht als fertiges Rasterbild.", "Version", "Photoshop-Ebenenstilbibliothek", "Eingebettete Muster", "Keine passenden Vorgaben", "Parser", "Verläufe", "Photoshop-Verlaufsbibliothek", "Photoshop-Musterbibliothek", "Muster", "Ressourcen", "Namen, IDs oder Effekte filtern", "Dateigröße", "Ebenenstile", "Version", "Zeichenfläche {index}", "Adobe-Photoshop-Farbfelder", "Adobe-Austauschfarbfelder", "Farben", "Keine passenden Farben", "Gruppen", "Namen, Werte oder Modelle filtern", "Dateigröße", "Ohne Gruppe", "Version", "Exakt", "Hoch", "Teilweise", "Nur Struktur", "Nicht unterstützt", "Einpassen", "Objekte", "Seite wird dargestellt", "Seite", "CPU-WASM-Seitendarstellung", "Adobe InDesign IDML", "Datei", "Das sichere DOM-Limit wurde erreicht. Nur die ersten Einträge werden angezeigt; die Zusammenfassung umfasst weiterhin das vollständige Ergebnis.", "Zeichen", "Farben", "Keine Einträge", "Seitenobjekte", "Keine verifizierte Seitengeometrie vorhanden. Nutzen Sie die Inhalts- und Strukturansicht.", "Diese Datei enthält keinen darstellbaren Textabschnitt.", "XML-Knoten", "Layout", "Textabschnitte, Objekte oder Stile filtern", "Inhalt", "Textabschnitte", "Textabschnitt", "Struktur", "Stile", "Adobe-InCopy-Inhalt", "Adobe-InDesign-Fragment", "Älteres Adobe-InDesign-Austauschformat", "Nicht zugeordnete Elemente", "{label} · gesperrt", "Einpassen", "Seite wird gerastert", "Seite", "URW-Base35-Schriften · ICC CMYK", "Nur XMP", "Eingebettete Vorschau", "Nur Struktur", "Nicht unterstützte Struktur", "Eine Vorschau ist nur verfügbar, wenn InDesign eine JPEG/PNG-Miniatur in einem strukturell geprüften XMP-Paket gespeichert hat. Für das vollständige Seitenlayout ist weiterhin eine InDesign-/IDML-Konvertierung erforderlich.", "Aktive Masterseite", "Adobe Illustrator · natives PGF", "Adobe Illustrator · Vorschauformat wird gewählt", "Adobe InDesign {p0}", "Zeichenfläche {p0}", "Zeichenflächen: {p0} · Ebenen: {p2} · Knoten: {p3} · {p4}", "Zeichenflächen ({p0})", "Zeichenflächen", "Fülloptionen", "Begrenzte Vorschau des ersten Bildes von {p0}", "{p0} Byte", "Zusammenhängende Objekte", "Erstellungsprogramm", "Datenbankgrenze", "{p0}×{p1} bei {p2} DPI", "Eingebettete {p0}-Vorschau", "Eingebettete Vorschau", "Einträge: {p0} · {p1}", "Einträge: {p0} · entpackt: {p1} · Manifest {p2}", "Erstes Bild", "Format {p0} · {p1} · Datenbankseiten: {p2}", "{p0} × {p1} · {p2} fps · XFL {p3}", "{p0} · Bilder: {p1} · Elemente: {p2}{p3}", "Bilder: {p0} · Ebenen: {p1}", "IDML-Seiten", "Eingebettete InDesign-Vorschau: {p0} × {p1}", "Interaktives Ebenengesamtbild", "Ebenen ({p0})", "{p0} · {p1} × {p2} · Ebenen: {p3} · {p4} {p5}", "{p0}-Layoutfragment", "Gesamtbild", "Natives PGF", "Native PGF-Szene · Ebenen und Zeichenflächen aus illustrator-pgf", "Natives PGF nicht verfügbar: {p0}", "Natives PGF nicht verfügbar: {p0}. Wechsel zur PDF-kompatiblen Darstellung.", "Nächste IDML-Seite", "Nächste Illustrator-Zeichenfläche", "Keine weiteren gepackten Ressourcen.", "Die begrenzt gelesene AGC-Struktur enthält keine Zeichenflächenmetadaten.", "Keine gespeicherte Dokumentvorschau eingebettet.", "Keine", "Unterstützt wird modernes ZIP/XFL-basiertes FLA. Die statische Bühne zeigt begrenzt Formen, Text, Symbole und PNG/JPEG-Instanzen des ersten Bildes. Bei ausgelassenen Effekten sind Zeitleiste und Ressourcenliste maßgeblich.", "Native Illustrator-Szene wird geöffnet…", "Native PGF-Szene aus proprietären Quelldaten wird im eigenen Worker geöffnet…", "Gespeicherte PDF-kompatible Darstellung wird geöffnet…", "Paket", "{p0} × {p1} · Pfade: {p2}", "PDF-kompatible Illustrator-Darstellung", "PDF-kompatible Darstellung · für verarbeitete Zeichenflächen und Ebenen zu nativem PGF wechseln", "PDF-Darstellung", "PostScript-Seiten", "Vorschaugrenzen", "Vorschau", "Vorschauraster", "Vorherige IDML-Seite", "Vorherige Illustrator-Zeichenfläche", "{p0} × {p1} pt", "{p0} · {p1} px · {p2}°", "{p0} · {p1} × {p2}px · {p3} · nicht unterstützte Funktionsgruppen: {p4}", "Lesegrenzen", "Lesehinweise", "Dargestellt: {p0} · ausgelassen: {p1}", "{p0} wird im Worker dargestellt…", "Ausgewählte Ebenen werden dargestellt…", "Ressourcen ({p0})", "Ressourcen: {p0} · {p1} {p2}", "Eingebettetes Gesamtbild wiederherstellen", "{p0} (Sequenz {p1})", "Photoshop-Ebene {p0} anzeigen", "Nur Struktur", "Symbole: {p0} · Ressourcen: {p1}", "Die native INDD/INDT-Layoutdatenbank ist proprietär. Der Browserleser folgt nur deklarierten Masterseiten und zusammenhängenden XMP-Objekten; er durchsucht keine beliebigen Binärdaten nach zufälligen JPEG-/PNG-Signaturen.", "Diese native Struktur kann nicht sicher adressiert werden.", "Dieses XD-Paket enthält keine gültige PNG/JPEG-Vorschau innerhalb der Grenzen. Manifest, Zeichenflächenstruktur und Ressourcenliste bleiben verfügbar.", "Zeitleisten ({p0})", "(Unbenannter Pinsel)", "(Unbenannte Form)", "(Unbenannte Pinselspitze)", "Geprüfte Struktur", "Geprüftes XFL-Dokument", "Geprüfte XMP-Pakete", "Worker · UTF-8 XML · maximale Tiefe {p0} · Ebenen: {p1}", "XMP-Bytes", "Diese DICOM-Datei kann nicht dargestellt werden.", "Ansicht einpassen", "Frames: {count}", "DICOM wird geladen ...", "Nächstes Bild", "Vorheriges Bild", "Nach links drehen", "Nach rechts drehen", "Fenstermitte", "Fensterbreite", "Vergrößern", "Verkleinern", "Diese Draw.io-Datei enthält keine vorschaubaren Elemente.", "Diese Draw.io-Datei verfügt über kein direkt renderbares mxGraphModel.", "Fehler beim Parsen von Draw.io XML: {message}", "Offizieller Diagramm-Viewer: Zeitüberschreitung. Zurückgreifen auf die lokale SVG-Vorschau.", "Diese Excalidraw-Datei enthält keine vorschaubaren Elemente", "Zeitüberschreitung beim Excalidraw SVG-Export. Zurückgreifen auf den Rough.js-Renderer.", "PlantUML SVG: {status} konnte nicht gerendert werden", "SVG konnte nicht analysiert werden", "Der Diagramms.net-Viewer wurde nicht korrekt initialisiert", "Der Diagramm-Viewer konnte nicht geladen werden", "Quelltextvorschau. Für SVG options.drawing.plantumlServerUrl konfigurieren.", "Zeichnungsvorschau wird geladen...", "Draw.io Offline-SVG-Vorschau", "Vorschau von Excalidraw SVG", "Mermaid-SVG-Vorschau", "PlantUML SVG Vorschau", "Fit", "Breite anpassen", "Vergrößern", "Herauszoomen", "{count} Artikel", "Lektüre", "Inhaltsverzeichnis", "Die Datei ist kein standardmäßiger CFB-Container. Deshalb wird eine sichere Vorschau des Binärzeichenfolgenindex angezeigt.", "Die Datei wurde nicht als CFB-Container erkannt. Lesbare Informationen werden über einen sicheren Binärzeichenfolgenindex angezeigt.", "Ein Microsoft-Compound-File-/OLE2-Container wurde erkannt; Verzeichnis und Datenströme wurden im Browser verarbeitet.", "{streams} Einträge, {strings} lesbare Zeichenfolgen und {entities} EDA-Strukturkandidaten wurden indiziert.", "Standardmäßige binäre GDSII-Layoutdatensätze wurden erkannt; Geometrievorschau und Strukturindex wurden im Browser verarbeitet.", "{layout} verarbeitet: {structures} Strukturen und {elements} Geometrie-, Referenz- oder Textelemente. Ziehen Sie die Layoutvorschau, um sie zu prüfen.", "GDSII-Layout", "OASIS-Textstruktur", "Nur die ersten {count} CFB-Einträge werden angezeigt. Laden Sie die vollständige Datei für die Prüfung in einem EDA-Fachwerkzeug herunter.", "Es wurden keine eindeutigen Footprint-, Zeichnungs- oder Padstack-Kandidaten gefunden. Die Datei verwendet möglicherweise eine private binäre Datenbankcodierung.", "Es wurden keine eindeutigen GDSII-Layoutstrukturen gefunden. Die Datei ist möglicherweise kein standardmäßiges GDSII-Binärformat oder verwendet einen proprietären Container.", "Es wurden keine eindeutigen OASIS-Layoutstrukturen gefunden. Für die vollständige OASIS-Geometrie ist üblicherweise eine Fachbibliothek oder ein eigener WASM/TS-Kernel erforderlich; dieses Frontend zeigt Header, Zeichenfolgen, Eigenschaften und binäre Hinweise sicher an.", "Es wurden keine eindeutigen Bauteilsymbole gefunden. Die Datei verwendet möglicherweise eine private Binärcodierung oder muss mit einem Fachwerkzeug als ASCII/XML exportiert werden.", "Eine OASIS-Textstruktur wurde erkannt; Geometrievorschau und Strukturindex wurden im Browser verarbeitet. Vollständiges binäres SEMI OASIS verwendet weiterhin den sicheren Index- und den eigenen Kernel-Pfad.", "Binäre DRA-Zeichnung", "{type}-Layoutstruktur", "Binäre OLB-Bibliothek", "OrCAD-/Allegro-Zeichnungsbibliothek", "OrCAD-Capture-Symbolbibliothek", "Hoch", "Niedrig", "Mittel", "Schlüsselwörter", "Ebenen", "Anschlüsse", "Header und Strukturinformationen von {layout} wurden gelesen, aber es wurden keine Boundary-, Path-, Text- oder Referenzelemente gefunden.", "Keine darstellbare Geometrie", "Lesbare Inhalte sind weiterhin im Strukturbaum, in den Eigenschaften und im Zeichenfolgenindex verfügbar.", "Keine eindeutigen Objektkandidaten", "Zeichnungsinformationen", "Footprint-Grafiken", "Bauteilsymbole", "Binärstrukturansicht", "CFB-Strukturansicht", "Einträge", "Format", "Größe", "Binär", "Verzeichnis", "Text", "{layout}-Layoutvorschau", "{structures} Strukturen · {elements} Elemente", "WebGL · {elements} Elemente", "Datenbankeinheit", "Bibliothek", "Renderer", "Benutzereinheit", "Diagnosen", "{count} Einträge", "{count} Elemente", "Layoutvorschau", "{count} Knoten", "EDA-Objekte", "Verarbeitungsübersicht", "Lesbare Zeichenfolgen", "Strukturbaum", "Platinenansicht", "Zusammenführen fehlgeschlagen. Einzellagen bleiben verfügbar.", "Unterseite", "Einige Befehle sind nicht darstellbar. Nur zur Vorschau.", "Einzellage", "Werkzeugweg", "Oberseite", "Leerfahrten", "Zeichnung", "Footprint", "Geometrie", "Bibliothek", "Metadaten", "Netz", "Padstack", "Eigenschaft", "Wurzel", "Symbol", "Unbekannt", "Pfade, Rollen, Eigenschaften oder Text filtern", "Zeichenfolgen des aktuellen Eintrags", "Nicht ausgewählt", "Dieser Knoten organisiert untergeordnete Datenströme und enthält keinen direkt darstellbaren Text- oder Hexadezimalabschnitt.", "Verzeichniseintrag", "Aktueller Eintrag", "Hinweis zur EDA-Vorschau", "{type} wird verarbeitet...", "Binärdatenströme", "Verlässlichkeit", "Footprints", "Eigenschaften", "Verzeichnisse", "Symbole", "Textdatenströme", "{layout} ist eine IC-Layoutdatei. Erkannte Geometrie wird im Browser verarbeitet; kleine Zeichnungen verwenden SVG, große WebGL. Struktur, Zeichenfolgen und Diagnosen bleiben indiziert.", "GDSII / OASIS sind IC-Layoutdateien. Der Viewer priorisiert Struktur, Eigenschaften, lesbare Zeichenfolgen und binäre Hinweise und fällt im Frontend sicher zurück.", "OLB / DRA sind private OrCAD-/Allegro-Designdaten. Der Viewer priorisiert CFB-Struktur, Objektkandidaten, Eigenschaften und lesbaren Text und fällt im Frontend sicher zurück.", "Anhang herunterladen", "Keine Anhänge", "Die Vorschau verschachtelter Anhänge ist in dieser Umgebung nicht verfügbar. Laden Sie {name} herunter, um es zu überprüfen.", "Öffnungsaufsatz {name}...", "Anhänge", "Vorschaubenachrichtigung per E-Mail", "E-Mail wird analysiert...", "{filename} · Nachricht 1", "Erkannte {count}-Nachrichten im MBOX-Archiv. Nachricht 1 wird angezeigt.", "CC", "Datum", "Aus", "An", "Bcc", "Anhangvorschau schließen", "Ein eingebettetes Bild konnte nicht angezeigt werden. Der Originalanhang bleibt verfügbar.", "Dieses Outlook-Element enthält keinen lesbaren Nachrichtentext. Metadaten und eingebettete Anhänge werden angezeigt.", "Diese Nachricht ist geschützt oder signiert. Entschlüsselung und Signaturprüfung werden nicht durchgeführt.", "Die Rich-Text-Darstellung ist nicht verfügbar. Wenn möglich, wird Klartext angezeigt. Für RTF-Nachrichten ist die RTF-Vorschaufunktion erforderlich.", "Absender", "Überschriften", "Körper", "Kapitel {index}", "EPUB wird analysiert...", "Nächste", "Vorherige", "EPUB-Inhalt wurde nicht vollständig gerendert. Aktualisieren Sie und versuchen Sie es erneut.", "EPUB E-Book", "Die Prüfung vor dem Betrieb ist fehlgeschlagen", "Blob ist in der aktuellen Ausführungsumgebung nicht verfügbar.", "Der Download ist fehlgeschlagen", "HTML-Export fehlgeschlagen", "Die Datei konnte nicht als ArrayBuffer gelesen werden.", "Die Datei konnte nicht als Daten-URL gelesen werden.", "Die Datei konnte nicht als Text gelesen werden.", "Die Bild-Daten-URL konnte nicht gelesen werden.", "Datei konnte nicht geladen werden", "Lokale Datei konnte nicht gelesen werden", "Es gibt keine Originaldateiquelle zum Herunterladen.", "Es gibt keinen gerenderten Vorschauinhalt zum Exportieren.", "Der Druck ist fehlgeschlagen", "Dieser Dateityp unterstützt nicht das vollständige Drucken von Dokumenten. Laden Sie die Originaldatei herunter und drucken Sie sie lokal aus.", "Der Browser hat das Druckfenster blockiert.", "Der Dateidownload ist fehlgeschlagen", "Nicht unterstützte Dateiquelleneingabe.", "Das Laden der PDF-Streaming-Vorschau ist fehlgeschlagen", "Unbekannter Fehler", "Grenzen anpassen", "Geodaten-SVG-Vorschau", "Kartenquellen", "Grundkarte", "Benutzerdefinierte Kacheln", "Offline leere Grundkarte", "Grenzen", "Renderer", "MapLibre-Vektorkarte", "SVG-Fallback", "Geodatenprojektion fehlgeschlagen: {reason}", "Nicht erkannte GeoJSON-Daten", "Das Geodatenformat .{type} wird nicht unterstützt", "XML konnte nicht analysiert werden", "Merkmale", "Geometrietypen", "Geodaten werden analysiert...", "Karte", "Projektion", "Geodatenvorschau", "Diese Datei ist kein gültiges Git-Bundle.", "Nach dem Git-Bundle-Header wurden keine PACK-Daten gefunden.", "Wählen Sie eine Datei zur Überprüfung aus", "Die Baum-/Blob-Objekte in diesem Bundle sind möglicherweise deltakomprimiert und es wurden keine erweiterbaren Dateien analysiert.", "Keine Dateien analysiert", "Es wurden keine Commit-Objekte analysiert. Es werden nur Referenzen und Paketzusammenfassung angezeigt.", "Bündeln", "Commits", "Deltas", "Objektformat", "Objekttypen", "Objekte", "Refs", "Dieses Bundle enthält deltakomprimierte Objekte. Der Viewer löst allgemeine OFS_DELTA-/REF_DELTA-Objekte im Browser auf. Fehlende Dateien weisen normalerweise auf ein sehr großes Bundle, zu viele Objekte oder eine externe Voraussetzung hin.", "Dateibaum", "Geschichte", "{commits}-Commits · {files}-Dateien", "Bild", "Bildvorschau", "Bildvorschau schließen", "Bild nach links drehen", "Bild nach rechts drehen", "Bilddrehung", "Worker starten und Archiveinträge lesen.", "Archiv", "Vorbereiten von Audioressourcen und Wiedergabesteuerungen.", "Audiodatei", "Vorbereiten von CAD-Ebenen, Geometrie und Leinwandansicht.", "CAD-Zeichnung", "Vorbereiten von Zeilen, Spalten und grundlegendem Stil.", "Tabellarische Daten", "Analysieren von Formen, Anschlüssen und SVG-Vorschau.", "draw.io-Diagramm", "Laden des nativen DWF-Renderers und der W2D/W3D-Grafiken.", "Laden des nativen DWFx/XPS-Renderers und der Seitengrafiken.", "Laden der DWG-Geometrie und LibreDWG WASM in einen Worker.", "Lesen der EDA-Containerstruktur und -Eigenschaften.", "EDA-Datei", "Analysieren von Nachrichtenkopfzeilen, -text und -anhängen.", "E-Mail-Datei", "Inhaltsverzeichnis, Kapitelressourcen und Leseseiten analysieren.", "EPUB E-Book", "Analysieren handgezeichneter Elemente und Generieren sicherer SVG.", "Excalidraw-Szene", "Vorbereiten der Inhaltsstruktur und Vorschau.", "Dateiinhalt", "Pixel dekodieren und Vorschau erstellen.", "Bilddatei", "Analysieren von Outlook-Nachrichten und -Anhängen.", "Parsen von OFD-Seiten und Layoutobjekten.", "OFD Layoutdokument", "Laden von Seitenbitmaps, Textebenen und Zoomansicht.", "PDF-Dokument", "Erstellen von Folienlayout und Medieninhalten.", "PowerPoint-Deck", "Vorbereiten von Arbeitsblättern, Stilen und Ansichtsfensterdaten.", "Excel-Arbeitsmappe", "Analysieren von Metadaten, Inhaltsverzeichnissen und komprimierten Kapiteln für mobile E-Books.", "UMD E-Book", "Medienressource und Player vorbereiten.", "Videodatei", "Vorbereiten von Dokumentstruktur, Textstilen und Layout.", "Word-Dokument", "Dokumentstruktur, Textstile und Layout in einem Worker vorbereiten.", "Laden des nativen XPS-Renderers und eingebetteter Schriftarten.", "Wird mit dem browsernativen Audioplayer geöffnet. Die Codec-Unterstützung hängt vom aktuellen Browser ab.", "Audiovorschau", "Dieser Browser unterstützt keine Audiowiedergabe.", "Kanal", "Dauer", "Dauer", "Aktivieren Sie zuerst MIDI. Führen Sie `npx file-viewer-cli add midi --write` und danach `npx file-viewer-cli install --yes` aus.", "Unbekannt", "Instrument", "MIDI-Tracks werden analysiert...", "Notizen", "Notizen", "MIDI konnte nicht analysiert werden", "MIDI-Datei", "Spur {index}", "Spur", "Spuren", "Unbekanntes Instrument", "Der Lightweight-Software-Decoder konnte nicht gestartet werden. Konvertieren Sie das Video in H.264/AVC, VP9 oder AV1 und öffnen Sie es erneut. File Viewer lädt die Originaldatei nicht hoch oder ändert sie nicht.", "Inkompatibler Videocodec", "Die Videospur verwendet {codec}. Der Browser kann den MP4-Container lesen, aber keine Videobilder dekodieren, sodass der native Player möglicherweise nur Audio abspielt oder einen schwarzen Bildschirm anzeigt.", "Dieser Browser kann die Videospur nicht dekodieren", "Vollbild", "HLS bevorzugt das ursprüngliche URL zum Laden von Segmenten. Wenn es sich bei der Eingabe um eine lokale Einzeldatei-Playlist handelt, stellen Sie sicher, dass die Segment-URLs für den Browser erreichbar sind.", "Stumm", "Pause", "Spielen", "Videofortschritt", "MP4V · leichte Dekodierung", "Laden des leichten MP4V-Decoders bei Bedarf…", "Der MP4V-Decoder-Worker ist fehlgeschlagen.", "Videovorschau", "Stummschaltung aufheben", "Dieser Browser unterstützt dieses Videoformat nicht.", "Das DAE-Modell enthielt keine gültige Szene.", "Das {type}-Modell konnte nicht analysiert werden", "Das Modellformat .{type} wird noch nicht unterstützt", "Erkannte Dateisignatur: {signature}.", "Modell geladen", "3D-Modell wird analysiert...", "Modell wird geladen", "Modell konnte nicht analysiert werden", "{count}-Maschen", "{count} Punktwolken", "Achsen", "Fit", "Raster", "Drehen", "Drahtmodell", "Die OFD-Datei enthält kein darstellbares Dokument.", "Die OFD-Datei konnte nicht analysiert werden", "OFD wird analysiert...", "OFD Dokumentseiten", "Nächste Seite", "Keine Seiten verfügbar", "OFD Seitennavigation", "Seite {current} von {total}", "Vorherige Seite", "Laden Sie die Originaldatei herunter", "Gerendertes HTML exportieren", "Drucken Sie vollständig gerenderte Inhalte", "Vergrößern", "Herauszoomen", "Vorschauzoom zurücksetzen", "Für die PDF-Vorschau ist ein Browserfenster erforderlich", "Dieser Browser kann keine PDF-Druckleinwand erstellen.", "PDF konnte nicht geladen werden", "PDF hat keine lesbare Datenquelle", "Die PDF-Datei ist noch nicht geladen. Bitte versuchen Sie es später erneut.", "Die PDF-Datei wurde entladen; der Druck kann nicht fortgesetzt werden.", "{title} - Seite {page}", "{count} Einträge", "Für diese PDF-Datei ist keine Gliederung verfügbar.", "Umriss {index}", "Gliederung", "Gliederungsnavigation", "{count} Seiten", "Seite {page}", "Seiten", "Seitennavigation", "PDF Navigationstyp", "PDF wird geladen...", "Miniaturansicht der Seite {page}", "Auf Breite anpassen", "Nächste Seite", "Vorherige Seite", "Nach links drehen", "Nach rechts drehen", "Navigationsbereich umschalten", "Vergrößern", "Herauszoomen", "Details: {value}", "Hinweis: {value}", "Prüfen Sie, ob die Antwort die ursprüngliche .pptx-Datei und keine Anmeldeseite, HTML/JSON-Fehlerantwort oder unvollständige Datei enthält.", "Speichern Sie die Präsentation erneut oder prüfen Sie, ob ppt/slides/slide*.xml im Paket vorhanden ist.", "Prüfen Sie presentation.workerUrl, den Worker-Pfad, den MIME-Typ, CSP und die Cross-Origin-Richtlinie.", "Die Datei ist leer oder zu klein zum Lesen.", "Die Datei überschreitet die sichere Vorschaugröße des Browsers.", "Die Datei ist kein gültiges PowerPoint-OpenXML-Paket.", "[Content_Types].xml fehlt; die Paketstruktur kann nicht erkannt werden.", "ppt/presentation.xml fehlt; die Folienliste kann nicht gelesen werden.", "Ein Folienbestandteil fehlt im Paket.", "Es wurden keine Folien für die Vorschau gefunden.", "Die PPTX-Datei konnte nicht verarbeitet werden.", "Eine Folie konnte nicht verarbeitet werden.", "Der PPTX-Worker konnte nicht gestartet oder ausgeführt werden.", "Phase: {value}", "PPTX konnte nicht analysiert werden", "PPTX-Vorschau fehlgeschlagen", "Überprüfen Sie das Modul @file-viewer/ppt, den JavaScript-MIME-Typ des Parsing-Workers und die CSP-Einstellungen.", "Diese PPT-Datei konnte nicht analysiert werden.", "PPT-Vorschau fehlgeschlagen", "Parsen von PowerPoint 97–2003...", "Diashow beenden", "← → navigieren · Esc beenden", "Diashow starten", "PPTX wird analysiert...", "Dateiressourcen werden heruntergeladen...", "Dateiinhalt wird geparst...", "Streaming-Vorschau PDF wird vorbereitet...", "Fit", "Alles ausblenden", "Alle anzeigen", "Es wurden keine anzeigbaren Layer gefunden. Zeigt das zusammengesetzte Bild.", "versteckt", "{count} darstellbar", "Schichten", "Vorschau der PSD-Ebene", "Einige Prüfungen sind fehlgeschlagen", "Einige Prüfungen sind noch nicht abgeschlossen", "Signaturdetails schließen", "Signaturdetails ausblenden", "Prüfdetails ansehen", "Signaturdetails anzeigen", "Signaturdetails", "Prüfhinweise ({count})", "{label}: ungültig", "{label}: {state}", "{label}: gültig", "Genauigkeit", "AEAD-Modus", "Algorithmus", "Archivierungsbeweise", "Archivzeitstempelketten", "Verarbeitete Archivzeitstempel: {p0}", "Archivzeitstempel", "Armor-Typ", "ASCII-Armor", "ASiC-Paket", "Zugehöriger Signaturcontainer", "Base64url-Nutzdaten", "CAdES signingCertificateV2", "Zertifikat {p0}", "Zertifikat {p0}", "Kein passendes Zertifikat", "Zertifikatssignatur", "Zertifikate", "Kette {p0} · Zeitstempel {p1}", "Durch EvidenceRecord geschützten Inhalt auswählen", "Öffentliche OpenPGP-Prüfschlüssel auswählen", "Originalinhalt auswählen", "Mit OpenPGP signierten Originalinhalt auswählen", "Wählen Sie die Originaldatei, um ihre Prüfsumme lokal zu vergleichen.", "Klassifizierung", "CMS-Inhaltstyp", "CMS · RFC 3161 · RFC 5544 · begrenzt", "Komprimiert", "Innerhalb der konfigurierten Verschachtelungs- und Ausgabegrenzen wurden aus den komprimierten OpenPGP-Daten keine Literaldaten gewonnen.", "Enthaltenes Dokument · {p0}", "Vorschau enthaltener Dokumente", "Enthaltene Dokumente", "Containerzusammenfassung", "Inhaltsprüfsumme", "Inhalt nicht verfügbar", "Erstellt", "Zertifikatsperrlisten (CRL)", "Kryptografischer Container", "Kryptografische Signatur", "Kryptografische Signatur ungültig", "Kryptografische Signatur gültig", "Daten-URI", "Abgetrennt", "Abgetrennte Nutzdaten", "Prüfung abgetrennter Signaturen", "Erkanntes Format", "Digest-Algorithmus", "Digest-Algorithmen", "Dokumentvorschau · {p0}", "Dokumente", "Stimmt nicht überein", "Eingekapselter Inhalt", "Verschlüsselt", "Verschlüsselte OpenPGP-Daten können nur untersucht werden. Automatische Entschlüsselung wird nicht angeboten.", "Beweisprüfsumme gegen Original", "Beweisdatensatz", "Läuft ab", "Die extrahierten Literaldaten überschreiten die Grenze der verschachtelten Vorschau.", "Fehlerinformationen", "Dateiname", "Fingerabdruck", "Erste Beweisprüfsumme", "Vollständige Archivierungsprüfung", "Erstellungszeitpunkt", "Hashalgorithmus", "Enthaltene Zertifikate", "Entpackte Gesamtgröße", "Signatur- und Zeitstempelstrukturen werden lokal geprüft…", "Prüfung fehlgeschlagen: {p0}", "Integritätsschutz", "Ungültig", "Aussteller", "Fingerabdrücke des Ausstellers", "Schlüsselkennungen des Ausstellers", "JAdES-bezogene Eigenschaften", "JSON-Web-Signatur", "JWS verarbeitet; Prüfschlüssel oder Nutzdaten erforderlich", "JWS-Signatur ungültig", "JWS-Signaturen gültig", "JWS-Zusammenfassung", "Schlüsselfingerabdruck", "Schlüssel-ID", "Schlüssel-ID nicht verfügbar", "Schlüsselmetadaten", "Schlüssel", "Vorschau der Literaldaten · {p0}", "Literaldaten wurden extrahiert, aber kein passender verschachtelter Renderer ist verfügbar.", "Zugeordnetes Dokument", "Stimmt überein", "Medientyp", "Nachrichtenabdruck", "Algorithmus des Nachrichtenabdrucks", "Hashschutz der Metadaten", "Die verschachtelte Vorschau ist deaktiviert, weil {p0} die Grenze {p1} überschreitet.", "Nein", "Für dieses Dokument ist kein passender verschachtelter Renderer installiert.", "Für diese Nutzdaten ist kein passender verschachtelter Renderer installiert.", "Kein enthaltenes Dokument gefunden.", "Keine sicher extrahierbaren Literaldaten vorhanden.", "Nonce", "Nicht geprüft", "Nicht erkannt", "Nicht extrahiert", "Nicht durchgeführt", "Nicht bereitgestellt", "Nicht geprüft", "Es werden nur öffentliche Metadaten angezeigt. Geheime MPI-Werte, private Skalare und Passphrasen verlassen die WASM-Grenze nicht.", "OpenPGP", "OpenPGP wird browserlokal in einem eigenen Worker mit rPGP WebAssembly verarbeitet. OpenPGP.js und GnuPG werden nicht verwendet.", "OpenPGP · rPGP / WASM", "OpenPGP-Zusammenfassung", "Optional · begrenzter ZIP-Worker", "Optional · Worker/WASM bei Bedarf", "Reihenfolgekennzeichen", "Originalinhalt", "Originalinhalt erforderlich.", "Zuordnung des Originaldokuments erforderlich", "Original erforderlich", "Original bereitgestellt", "Paketanzahl", "Pakettypen", "Nur Metadaten verarbeitet", "Nutzdatenvorschau · {p0}", "Nutzdaten erforderlich", "Nutzdatengröße", "Nutzdaten nicht verfügbar", "Richtlinien-OID", "Vorhanden", "Geschützter Header", "Geschützter Originalinhalt", "Öffentliche JWK-Prüfschlüssel", "Öffentlicher Schlüssel", "Public-Key-Algorithmus", "Kurve des öffentlichen Schlüssels", "Öffentlicher Schlüssel oder Original erforderlich", "Öffentlicher Schlüssel erforderlich", "Empfänger", "Knoten des reduzierten Hashbaums", "Ergebnis", "RFC-3161-Zeitstempel", "RFC 4998 · begrenzte Strukturprüfung", "RFC 5544 TimeStampedData", "RFC 7515 · Public-Key-Prüfung", "Sicherheits- und Vertrauensgrenzen", "Sicherheits- und Prüfgrenzen", "Sicherheitsgrenzen", "Seriennummer", "Serialisierung", "SHA-256-Fingerabdruck", "Signatur", "Signatur {p0}", "Signaturalgorithmus", "Signaturbytes", "Signatur-/Beweiseinträge", "Signaturmetadaten", "Signatur nicht geprüft", "{p0} · Signaturen: {p1}", "Signaturzeitstempel-Token", "Signaturen und Beweise", "Signaturen", "Signierter Inhaltstyp", "Signierte Nachrichtenprüfsumme", "Unterzeichner {p0}", "Kennung des Unterzeichners", "Unterzeichner", "Signaturzeit", "Originalgröße", "Status", "Statuscode", "Statustext", "Inhaber", "Schlüsselkennung des Inhabers", "Unterschlüssel", "Stellen Sie einen oder mehrere öffentliche Schlüssel bereit. Es erfolgt keine Schlüsselbundsuche.", "Stellen Sie die abgetrennten Nutzdaten zur Vorschau und Prüfung bereit.", "Stellen Sie den Originalinhalt bereit, um Prüfsumme oder Zeitstempelabdruck zu vergleichen und ihn im verschachtelten Renderer zu öffnen.", "Symmetrischer Algorithmus", "Zeitliche Beweiseinträge", "Der Container enthält keinen darstellbaren Dokumentinhalt.", "Der Inhalt wurde extrahiert, aber für diesen Dateityp ist kein passender verschachtelter Renderer verfügbar.", "Dieses Dokument überschreitet die konfigurierte Grenze für verschachtelte Vorschauen.", "Zeitstempelstelle", "Zeitstempelantwort", "Prüfung der Zeitstempelsignatur", "Zeitstempelsignaturen", "Zeitstempelstruktur verarbeitet", "TSA-Zertifikat angefordert", "Typ", "Ungeschützter Header", "Benutzerkennungen", "Gültig", "Gültig ab", "Gültig bis", "Prüfgrenzen", "Bereitgestellte Prüfschlüsseldateien: {p0}", "Fingerabdruck des Prüfschlüssels", "Kennung des Prüfschlüssels", "Prüfschlüssel", "Prüfhinweis", "XML-Signaturmetadaten verarbeitet; Kanonisierung nicht geprüft", "In XML-Signaturmetadaten referenzierte Dokumente: {p0}", "Ja", "Kommentare schließen", "Kommentare und Notizen ({count})", "Keine Kommentare oder Notizen", "Zu {cell} wechseln", "Mehr anzeigen", "Notiz", "Kommentar bei {cell} anzeigen", "Erledigt", "Kommentar", "Kommentare und Notizen", "Unbekannter Autor", "Einige Kommentare konnten nicht gelesen werden", "Excel konnte nicht analysiert werden", "Excel Worker ist fehlgeschlagen", "Vorbereiten von Arbeitsblättern, Stilen und virtualisierten Ansichtsfensterdaten.", "Excel-Arbeitsmappe", "Sichtbare Arbeitsblattdaten werden geladen", "Analysieren einer Excel-Arbeitsmappe", "Passworteingabe abgebrochen.", "Die Excel-Datei konnte nicht entschlüsselt werden.", "Falsches Passwort. Versuchen Sie es erneut.", "Passwort erneut eingeben", "Excel-Passwort eingeben", "Diese Excel-Verschlüsselung oder Browserumgebung wird nicht unterstützt.", "Zwischengespeicherte {cached}-/{total}-Zeilen", "Analysieren der Excel-Arbeitsmappe. Bitte warten...", "Arbeitsblattinhalt wird vorbereitet...", "„{name}“ wird vorbereitet...", "{rows}-Zeilen, reibungsloses Laden im Ansichtsfenster", "{rows}-Zeilen, {cols}-Spalten, reibungsloses Laden je Ansichtsfenster", "Arbeitsblattliste", "aktuelle Datei", "Wählen Sie eine Datei aus oder geben Sie eine erreichbare URL an, um die Vorschau zu starten.", "Keine Datei ausgewählt", "Vorschau fehlgeschlagen", "Die Datei wurde gerendert.", "Vorschau bereit", "Unterstützt die Online-Vorschau für Office, PDF, OFD, Typst, Archive, E-Mail, OLB/DRA, CAD, Geodaten, 3D-Modelle, Excalidraw, draw.io, EPUB, UMD, Markdown, Code/Text, Bilder, Audio/Video, Schriftarten und strukturierte Datenbestände.", "Installieren Sie {presetPackage} und übergeben Sie die Funktion über options.preset / options.renderers{rendererTip}. Vite-Projekte können @file-viewer/vite-plugin auch verwenden, um installierte Voreinstellungen automatisch zu erkennen.", "{extension} befindet sich in der unterstützten Matrix, aber der Renderer {rendererLabel} ist in diesem Projekt nicht assembliert.", "Vorschaufunktion erforderlich", "{extension} kann nicht online in der Vorschau angezeigt werden. Laden Sie es herunter oder konvertieren Sie es in ein unterstütztes Format.", "; für eine strikt minimale Konfiguration installieren Sie nur {package}", "Die Online-Vorschau wird noch nicht unterstützt", "Erster Abschnitt", "Formatierte Vorschau", "Indizieren großer Dateien {progress}%", "Letztes Segment", "Zeilen: {count}", "Syntaxhervorhebung wird geladen...", "Nächstes Segment", "Vorheriges Segment", "Formatierte Vorschau anzeigen", "Originalquelltext anzeigen", "Große Datei · virtuelles Scrollen · Hervorheben aus", "Seitenvorschau", "Statische Vorschau. Skripte und externe Ressourcen sind gesperrt.", "HTML-Quelltext", "Mit Zeitangaben", "Liedtext", "Statische Liedtextvorschau ohne Audiowiedergabe.", "Quelltext", "Zeilenumbruch", "Dateien: {count} · Nebeneinander", "XML-Profildiagnose", "Dargestelltes XML", "Darstellung anzeigen", "Quelltext anzeigen", "Herunterladen", "Laden Sie die Originaldatei herunter", "HTML", "Exportieren Sie das gerenderte HTML", "Weitere Aktionen", "Drucken", "Jetzt drucken", "Maske / Stempel & Druck", "Maske hinzufügen", "Abbrechen", "Leeren", "Drucken", "Zeichnen Sie Deckblätter oder laden Sie einen Stempel hoch und ziehen Sie ihn oder ändern Sie seine Größe.", "Decken Sie empfindliche Bereiche ab oder versehen Sie sie vor dem Drucken mit einem Stempel", "Stempel entfernen", "Stempelgröße ändern", "Stempel hochladen", "Drucken Sie das vollständig gerenderte Dokument aus", "Suchen", "Suche löschen", "Suche schließen", "Nächster Treffer", "Dokument durchsuchen", "Vorheriger Treffer", "Thema", "Wechseln Sie in den Dunkelmodus", "Wechseln Sie in den Lichtmodus", "Zoom-Steuerelemente", "Vergrößern", "Herauszoomen", "Zoom zurücksetzen", "Typst erfordert lokale Compiler-/Renderer-WASM-Dateien und ein Schriftartenverzeichnis. Führen Sie file-viewer-copy-assets aus oder konfigurieren Sie options.typst.compilerWasmUrl / options.typst.rendererWasmUrl / options.typst.fontAssetsUrl und stellen Sie sicher, dass der Server WASM mit application/wasm zurückgibt.", "Typst SVG konnte nicht analysiert werden", "Typst WASM / Das Laden oder Kompilieren der Schriftart hat {seconds} Sekunden überschritten", "Überprüfen Sie die Download-Geschwindigkeit und die Cache-Strategie für den Typst-Compiler WASM, den Renderer WASM und das Schriftartenverzeichnis. Erhöhen Sie bei schwachen Netzwerken oder regionsübergreifenden Bereitstellungen options.typst.renderTimeoutMs.", "Typst-Rendering ist fehlgeschlagen", "Typst WASM konnte nicht geladen werden", "Laden des Compilers und Generieren von Seitenvorschauen ...", "Parsen von Typst", "0 Seiten", "{count} Seiten / {width} x {height} Pkt", "Kompilieren", "Kompilierung fehlgeschlagen", "Gerendert", "Geben Sie den Renderer WASM ein", "Datei", "CHM-Thema", "{p0} × {p1} · Ebenen: {p2} · ag-psd", "DICOM-Bildansicht", "{p0}-Diagrammvorschau", "diagrams.net-Vorschau", "Lokale SVG-Vorschau von Draw.io", "Excalidraw-rough.js-Vorschau", "PlantUML-Quelltextvorschau", "XMind-Zeichenfläche. Zum Verschieben ziehen, auf Touchscreens mit zwei Fingern zoomen, zum Einpassen doppelklicken. Mit Strg oder Command und Mausrad zoomen.", "Folie {p0}", "Zeilen: {p0}", "Seite {p0}", "Typst-Dokument", "Typst-Vorschauseiten", "Kapitel {index}", "Es wurde kein lesbarer Textinhalt geparst.", "Dies ist keine gültige UMD E-Book-Datei.", "Die UMD-Struktur ist unvollständig und wurde unerwartet beendet.", "Galerie {index}", "UMD wird analysiert...", "Nächstes Kapitel", "Vorheriges Kapitel", "UMD E-Book", "Der UMD-Körper ist kürzer als angegeben und möglicherweise unvollständig.", "Inhalt", "Es wurde kein lesbarer Text extrahiert", "Die Datei ist kein gültiges DOCX/OOXML-Paket. Möglicherweise ist sie unvollständig oder wird durch eine Fehlerantwort des Servers ersetzt. Laden Sie es erneut hoch oder überprüfen Sie die Dateiquelle.", "In der Datei ODF fehlt content.xml.", "Fehler beim Parsen von ODF XML.", "Auf dieser Seite ist kein extrahierbarer Text vorhanden", "Seite {page}", "Vorschau der OpenDocument-Präsentation", "Vorschau des OpenDocument-Dokuments", "RTF Dokumentvorschau", "Aufbieten, ausrufen, zurufen", "Zusammengebrochen", "Schwebend", "Angehalten", "Zusammenfassung", "Diese XMind-Datei verfügt über keine vorschaubare Leinwand.", "Unbekannte XMind-Datei: content.json oder content.xml wurde im ZIP-Paket nicht gefunden.", "Bildressource: {name}", "XMind-Mindmap wird analysiert...", "Tiefe", "Knoten", "Vorlage", "Thema", "Fit", "Leinwand montieren", "Vergrößern", "Herauszoomen", "XML-Diagnose", "Dokument anzeigen", "Quelltext anzeigen"], { "eda.ui.panel.nodeCount": { one: "{count} Knoten", other: "{count} Knoten" }, "eda.ui.panel.itemCount": { one: "{count} Element", other: "{count} Elemente" }, "eda.ui.panel.entryCount": { one: "{count} Eintrag", other: "{count} Einträge" }, "eda.parser.maxStreams": { one: "Nur der erste {count} CFB-Eintrag wird angezeigt. Laden Sie die vollständige Datei für die Prüfung in einem EDA-Fachwerkzeug herunter.", other: "Nur die ersten {count} CFB-Einträge werden angezeigt. Laden Sie die vollständige Datei für die Prüfung in einem EDA-Fachwerkzeug herunter." }, "email.mbox.summary": { one: "Im MBOX-Archiv wurde {count} Nachricht erkannt. Nachricht 1 wird angezeigt.", other: "Im MBOX-Archiv wurden {count} Nachrichten erkannt. Nachricht 1 wird angezeigt." }, "typst.pageSummary.ready": { one: "{count} Seite / {width} × {height} pt", other: "{count} Seiten / {width} × {height} pt" }, "pdf.nav.pageCount": { one: "{count} Seite", other: "{count} Seiten" }, "pdf.nav.itemCount": { one: "{count} Eintrag", other: "{count} Einträge" }, "ebook.itemCount": { one: "{count} Eintrag", other: "{count} Einträge" }, "cad.layers.count": { one: "{count} Eintrag", other: "{count} Einträge" }, "cad.layers.merged": { one: "{name} ({count} zusammengeführte Ebene)", other: "{name} ({count} zusammengeführte Ebenen)" }, "model.summary.meshes": { one: "{count} Netz", other: "{count} Netze" }, "model.summary.points": { one: "{count} Punktwolke", other: "{count} Punktwolken" } }), $d = lr(cr, ["При открытии извлекается только выбранный файл.", "Выберите файл для предпросмотра", "Превышено время инициализации {label}", "Превышено время чтения каталога {label}", "Превышено время проверки шифрования {label}", "Для расшифровки этого архива требуются ресурсы libarchive Worker/WASM.", "Размер файла {name}: {size}, что превышает ограничение предпросмотра {limit}.", "IndexedDB недоступна", "Предпросмотр .{type} недоступен. Скачайте файл или преобразуйте его в поддерживаемый формат.", "Ввод пароля отменён. Предпросмотр зашифрованного архива недоступен.", "Сообщение предпросмотра архива", "Размер архива {size} превышает ограничение {limit}. Скачайте и распакуйте его локально.", "Не удалось инициализировать Worker для архивов", "Браузер не поддерживает Web Workers.", "После чтения каталога выберите файл для извлечения по запросу.", "Экспорт {name}…", "Извлечение {name} по запросу…", "Инициализация {label}…", "Если Worker/WASM недоступны на сервере, будет автоматически использован резервный режим.", "Инициализация Worker для архивов…", "Большие файлы обрабатываются в Worker, чтобы интерфейс оставался отзывчивым.", "Чтение каталога архива…", "Большие файлы обрабатываются в Worker, чтобы интерфейс оставался отзывчивым.", "Отображение {name}…", "Worker недоступен. Переход в режим совместимости ZIP/TAR…", "Режим совместимости не требует статического Worker и подходит для мобильных WebView и временных локальных серверов.", "Не удалось запустить libarchive Worker. Включён режим совместимости ZIP/TAR/GZIP. Для RAR, 7z и подобных форматов разместите vendor/libarchive/worker-bundle.js и libarchive.wasm.", "Отмена", "Открыть предпросмотр", "Архив содержит зашифрованные данные. Для чтения каталога или предпросмотра файлов требуется пароль.", "Неверный пароль или файл не удалось расшифровать. Повторите попытку.", "Пароль архива", "Введите пароль для продолжения.", "Введите пароль архива", "Выберите файл", "Скачать файл", "Предпросмотр файла из архива", "Фильтр файлов в архиве", "Скрыть список файлов архива", "Показать список файлов архива", "Файлов: {count} · {size} · доступно для предпросмотра: {previewable}", "Обнаружено зашифрованное содержимое. Введите пароль для предпросмотра. Пароль передаётся только в libarchive Worker на время этого сеанса.", "Анализ двоичных файлов", "Байт {p0}: {p1}", "Шестнадцатеричные данные", "нет", "Смещение", "Выделение", "Значения по типам", "{p0} · {p1} · обработано в Worker", "Не удалось экспортировать изображение: {message}", "Не удалось обработать файл CAD", "Блоки", "Отрисовано", "Объекты", "Страницы", "Структура", "{count} слоя", "{name} (объединено {count} слоя)", "Слои", "Загрузка просмотрщика CAD…", "Обработка CAD…", "Исходные цвета", "Скачать изображение {format}", "Вписать", "Монохромный режим", "Увеличить", "Уменьшить", "Двоичное оглавление", "Оглавление", "Чтение каталога CHM…", "Ошибка предпросмотра CHM", "Полнотекстовый индекс", "Указатель", "Открытие CHM…", "Подготовка навигации справки…", "Меню", "Нет доступного оглавления.", "Нет доступного указателя ключевых слов.", "Совпадений не найдено.", "Открытие темы…", "Безопасный офлайн-предпросмотр", "Поиск", "Введите не менее двух символов для поиска в CHM.", "Поиск по темам и тексту", "Поиск…", "Тем: {count}", "тем", "Результаты ограничены настройками безопасности и производительности.", "Доступные темы не найдены.", "Загрузка локального WASM…", "Браузер не поддерживает FontFace API", "Предпросмотр File Viewer AaBbCc АаБбВв 1234567890", "Предпросмотр ресурса", "Столбцы", "Контейнер", "Экспорт", "Формат", "Импорт", "Сигнатура", "Примечание", "Объекты", "Модуль отображения", "Строки", "Пример строк", "Пример таблицы", "Размер", "Для AI без совместимости с PDF отображается безопасная сводка.", "Сводка PostScript", "Читаемые фрагменты извлекаются безопасно. Веб-скрипты не выполняются.", "Сводка файла Illustrator", "Предпросмотр контейнера Avro", "Сводка векторного файла EPS", "Предпросмотр шрифта", "Предпросмотр данных Parquet", "Предпросмотр базы SQLite", "Сводка файла данных", "Предпросмотр модуля WebAssembly", "Сводка WebArchive", "Прочитано", "Не прочитано", "Библиотека кистей Photoshop", "Показаны декодированные пиксели наконечников и узоров, а также параметры наборов. Штрихи Photoshop не моделируются.", "Наборы кистей", "Пользовательские фигуры Photoshop", "Подходящие ресурсы не найдены", "Модуль обработки", "Метаданные", "Нет пиксельного предпросмотра", "Узоры", "Декодированные наконечники", "Фильтр имён, ID или типов", "Фигуры", "Размер файла", "Геометрия контуров декодирована. Вычитание, пересечение и исключение Photoshop показаны как метаданные, а не как итоговое растровое изображение.", "Версия", "Библиотека стилей слоёв Photoshop", "Встроенные узоры", "Подходящие наборы не найдены", "Модуль обработки", "Градиенты", "Библиотека градиентов Photoshop", "Библиотека узоров Photoshop", "Узоры", "Ресурсы", "Фильтр имён, ID или эффектов", "Размер файла", "Стили слоёв", "Версия", "Монтажная область {index}", "Цветовая палитра Adobe Photoshop", "Обменная палитра Adobe", "Цвета", "Подходящие цвета не найдены", "Группы", "Фильтр имён, значений или моделей", "Размер файла", "Без группы", "Версия", "Точное", "Высокое", "Частичное", "Только структура", "Не поддерживается", "Вписать", "Объекты", "Отображение страницы", "Страница", "Отображение страниц через CPU WASM", "Adobe InDesign IDML", "Файл", "Достигнут безопасный предел DOM. Показаны первые записи; сводка по-прежнему охватывает полный результат.", "символов", "Цвета", "Нет записей", "Объекты страницы", "Подтверждённая геометрия объектов страницы отсутствует. Используйте представления содержимого и структуры.", "В файле нет материала для отображения.", "Узлы XML", "Макет", "Фильтр материалов, объектов или стилей", "Содержимое", "Материалы", "Материал", "Структура", "Стили", "Содержимое Adobe InCopy", "Фрагмент Adobe InDesign", "Прежний обменный формат Adobe InDesign", "Несопоставленные элементы", "{label} · заблокирован", "Вписать", "Растеризация страницы", "Страница", "Шрифты URW Base35 · ICC CMYK", "Только XMP", "Встроенный предпросмотр", "Только структура", "Неподдерживаемая структура", "Предпросмотр доступен, только если InDesign сохранил миниатюру JPEG/PNG в структурно проверенном пакете XMP. Полное отображение макета по-прежнему требует преобразования через InDesign/IDML.", "Активная мастер-страница", "Adobe Illustrator · нативный PGF", "Adobe Illustrator · выбор представления предпросмотра", "Adobe InDesign {p0}", "Монтажная область {p0}", "Монтажные области: {p0} · слои: {p2} · узлы: {p3} · {p4}", "Монтажные области ({p0})", "Монтажные области", "параметры наложения", "Ограниченный предпросмотр первого кадра {p0}", "{p0} байт", "Непрерывные объекты", "Средство создания", "Граница базы данных", "{p0}×{p1}, {p2} DPI", "Встроенный предпросмотр {p0}", "Встроенный предпросмотр", "Записей: {p0} · {p1}", "Записей: {p0} · после распаковки: {p1} · манифест: {p2}", "Первый кадр", "Формат {p0} · {p1} · страниц базы данных: {p2}", "{p0} × {p1} · {p2} fps · XFL {p3}", "{p0} · кадров: {p1} · элементов: {p2}{p3}", "Кадров: {p0} · слоёв: {p1}", "Страницы IDML", "Встроенный предпросмотр InDesign: {p0} × {p1}", "Интерактивное сводное изображение слоёв", "Слои ({p0})", "{p0} · {p1} × {p2} · слоёв: {p3} · {p4} {p5}", "Фрагмент макета {p0}", "Сводное изображение", "Нативный PGF", "Нативная PGF-сцена · слои и монтажные области из illustrator-pgf", "Нативный PGF недоступен: {p0}", "Нативный PGF недоступен: {p0}. Переход к PDF-совместимому представлению.", "Следующая страница IDML", "Следующая монтажная область Illustrator", "Дополнительные ресурсы в пакете отсутствуют.", "В прочитанной с ограничениями структуре AGC нет метаданных монтажных областей.", "Сохранённый предпросмотр документа не встроен.", "нет", "Поддерживается современный FLA на основе ZIP/XFL. Статическая сцена в пределах ограничений показывает фигуры, текст, символы и PNG/JPEG первого кадра. Для пропущенных эффектов ориентируйтесь на временную шкалу и список ресурсов.", "Открытие нативной сцены Illustrator…", "Открытие нативной PGF-сцены из закрытого исходного формата в отдельном Worker…", "Открытие сохранённого PDF-совместимого представления…", "Пакет", "{p0} × {p1} · контуров: {p2}", "PDF-совместимое представление Illustrator", "PDF-совместимое представление · для обработанных монтажных областей и слоёв переключитесь на нативный PGF", "Представление PDF", "Страницы PostScript", "Границы предпросмотра", "Предпросмотр", "Растр предпросмотра", "Предыдущая страница IDML", "Предыдущая монтажная область Illustrator", "{p0} × {p1} pt", "{p0} · {p1} px · {p2}°", "{p0} · {p1} × {p2}px · {p3} · неподдерживаемых групп функций: {p4}", "Ограничения чтения", "Примечания чтения", "Отображено: {p0} · пропущено: {p1}", "Отображение {p0} в Worker…", "Отображение выбранных слоёв…", "Ресурсы ({p0})", "Ресурсов: {p0} · {p1} {p2}", "Восстановить встроенное сводное изображение", "{p0} (последовательность {p1})", "Показать слой Photoshop {p0}", "Только структура", "Символов: {p0} · ресурсов: {p1}", "Нативная база макета INDD/INDT имеет закрытый формат. Просмотрщик следует только объявленным мастер-страницам и непрерывным объектам XMP, не ищет случайные сигнатуры JPEG/PNG в произвольных байтах.", "Безопасная адресация этой нативной структуры невозможна.", "В пакете XD нет допустимого PNG/JPEG-предпросмотра в пределах ограничений. Манифест, структура монтажных областей и список ресурсов доступны.", "Временные шкалы ({p0})", "(кисть без имени)", "(фигура без имени)", "(наконечник без имени)", "Проверенная структура", "Проверенный документ XFL", "Проверенные пакеты XMP", "Worker · UTF-8 XML · максимальная глубина: {p0} · слоёв: {p1}", "Байты XMP", "Не удалось отобразить этот файл DICOM.", "Вписать в окно", "Кадров: {count}", "Загрузка DICOM…", "Следующий кадр", "Предыдущий кадр", "Повернуть влево", "Повернуть вправо", "Уровень окна", "Ширина окна", "Увеличить", "Уменьшить", "В файле Draw.io нет элементов для предпросмотра.", "В файле Draw.io нет mxGraphModel для прямого отображения.", "Не удалось обработать XML Draw.io: {message}", "Превышено время ожидания diagrams.net Viewer. Используется локальный SVG-предпросмотр.", "В файле Excalidraw нет элементов для предпросмотра", "Превышено время экспорта SVG Excalidraw. Используется rough.js.", "Не удалось отобразить SVG PlantUML: {status}", "Не удалось обработать SVG", "Просмотрщик diagrams.net инициализирован некорректно", "Не удалось загрузить просмотрщик diagrams.net", "Исходный код. Для SVG задайте options.drawing.plantumlServerUrl.", "Загрузка предпросмотра рисунка…", "Офлайн-предпросмотр Draw.io SVG", "Предпросмотр Excalidraw SVG", "Предпросмотр Mermaid SVG", "Предпросмотр PlantUML SVG", "Вписать", "По ширине", "Увеличить", "Уменьшить", "{count} элемента", "Чтение", "Оглавление", "Файл не является стандартным контейнером CFB. Используется безопасный предпросмотр индекса двоичных строк.", "Файл не распознан как CFB. Читаемые данные отображаются через безопасный индекс двоичных строк.", "Обнаружен контейнер Microsoft Compound File / OLE2. Каталог и потоки обработаны в браузере.", "Проиндексировано записей: {streams}, читаемых строк: {strings}, кандидатов структур EDA: {entities}.", "Обнаружены стандартные двоичные записи GDSII. Геометрия и индекс структуры обработаны в браузере.", "Обработан {layout}: структур — {structures}, элементов геометрии, ссылок и текста — {elements}. Перетаскивайте панель предпросмотра для просмотра.", "Топология GDSII", "Текстовый образец OASIS", "Показаны только первые {count} записей CFB. Для полной проверки скачайте файл и откройте его в специализированном инструменте EDA.", "Явные кандидаты посадочных мест, чертежей или стеков площадок не найдены. Возможно закрытое двоичное кодирование базы данных.", "Явные кандидаты структуры GDSII не найдены. Возможно, файл не является стандартным GDSII или использует закрытую оболочку.", "Явные кандидаты топологии OASIS не найдены. Для полной геометрии обычно требуется специализированная библиотека или отдельное ядро WASM/TS. Здесь безопасно показываются заголовки, строки, свойства и признаки двоичной структуры.", "Явные кандидаты символов компонентов не найдены. Возможно закрытое двоичное кодирование; для проверки экспортируйте ASCII/XML в специализированном инструменте.", "Обнаружен текстовый образец OASIS. Геометрия и индексы структуры обработаны в браузере. Для полного двоичного SEMI OASIS используются безопасный индекс и отдельное ядро.", "Двоичный чертёж DRA", "Структура топологии {type}", "Двоичная библиотека OLB", "Библиотека чертежей OrCAD / Allegro", "Библиотека символов OrCAD Capture", "Высокая", "Низкая", "Средняя", "Ключевые слова", "Слои", "Выводы", "Заголовки и структура {layout} прочитаны, но элементы boundary, path, text и reference не найдены.", "Нет геометрии для отрисовки", "Читаемое содержимое доступно в дереве структуры, свойствах и индексе строк.", "Явные кандидаты объектов не найдены", "Сведения о чертеже", "Графика посадочных мест", "Символы компонентов", "Просмотр двоичной структуры", "Просмотр структуры CFB", "Элементы", "Формат", "Размер", "Двоичные данные", "Каталог", "Текст", "Предпросмотр топологии {layout}", "Структур: {structures} · элементов: {elements}", "WebGL · элементов: {elements}", "Единица базы данных", "Библиотека", "Модуль отображения", "Пользовательская единица", "Диагностика", "Записей: {count}", "Элементов: {count}", "Предпросмотр топологии", "Узлов: {count}", "Объекты EDA", "Обзор обработки", "Читаемые строки", "Дерево структуры", "Плата", "Не удалось объединить слои. Доступен просмотр по одному.", "Снизу", "Некоторые команды не отображаются. Только для просмотра.", "Один слой", "Траектория", "Сверху", "Холостые ходы", "Чертёж", "Посадочное место", "Геометрия", "Библиотека", "Метаданные", "Цепь", "Стек контактных площадок", "Свойство", "Корень", "Символ", "Неизвестно", "Фильтр путей, ролей, свойств или текста", "Строки текущего элемента", "Не выбран", "Этот узел объединяет дочерние потоки и не содержит текста или шестнадцатеричного фрагмента для показа.", "Элемент каталога", "Текущий элемент", "Сообщение предпросмотра EDA", "Обработка {type}…", "Двоичные потоки", "Достоверность", "Посадочные места", "Свойства", "Каталоги", "Символы", "Текстовые потоки", "{layout} — инженерный файл топологии микросхемы. Геометрия обрабатывается в браузере: небольшие чертежи используют SVG, крупные — WebGL. Структура, строки и диагностика доступны в индексах.", "GDSII / OASIS — инженерные файлы топологии микросхем. Просмотрщик безопасно индексирует структуру, свойства, читаемые строки и двоичные признаки в браузере.", "OLB / DRA — закрытые форматы OrCAD / Allegro. Просмотрщик безопасно обрабатывает структуру CFB, кандидаты объектов, свойства и читаемый текст в браузере.", "Скачать вложение", "Нет вложений", "Вложенный предпросмотр недоступен в этой среде. Скачайте {name} для просмотра.", "Открытие вложения {name}…", "Вложения", "Сообщение предпросмотра письма", "Обработка письма…", "{filename} · письмо 1", "Писем в архиве MBOX: {count}. Отображается письмо 1.", "Копия", "Дата", "От", "Кому", "Скрытая копия", "Закрыть предпросмотр вложения", "Не удалось отобразить встроенное изображение. Исходное вложение доступно.", "В этом элементе Outlook нет читаемого текста письма. Показаны метаданные и вложения.", "Письмо защищено или подписано. Просмотрщик не выполняет расшифровку и проверку подписи.", "Форматированный текст недоступен. По возможности показан обычный текст письма. Для писем только с RTF установите модуль предпросмотра RTF.", "Отправитель", "Заголовки", "Текст письма", "Глава {index}", "Обработка EPUB…", "Далее", "Назад", "Содержимое EPUB отображено не полностью. Обновите и повторите попытку.", "Электронная книга EPUB", "Ошибка проверки перед операцией", "Blob недоступен в текущей среде выполнения.", "Не удалось скачать файл", "Не удалось экспортировать HTML", "Не удалось прочитать файл как ArrayBuffer.", "Не удалось прочитать файл как data URL.", "Не удалось прочитать файл как текст.", "Не удалось прочитать data URL изображения.", "Не удалось открыть файл", "Не удалось прочитать локальный файл", "Исходный файл для скачивания недоступен.", "Нет отображённого содержимого для экспорта.", "Не удалось напечатать документ", "Для этого формата печать всего документа недоступна. Скачайте исходный файл и напечатайте его в локальном приложении.", "Браузер заблокировал окно печати.", "Не удалось загрузить файл", "Неподдерживаемый источник файла.", "Не удалось загрузить потоковый предпросмотр PDF", "Неизвестная ошибка", "Показать все объекты", "Предпросмотр геоданных в SVG", "Источники карты", "Подложка", "Пользовательские тайлы", "Пустая офлайн-подложка", "Границы", "Модуль отображения", "Векторная карта MapLibre", "Резервный SVG", "Ошибка проекции геоданных: {reason}", "Данные GeoJSON не распознаны", "Геоформат .{type} не поддерживается", "Не удалось обработать XML", "Геообъекты", "Типы геометрии", "Обработка геоданных…", "Карта", "Проекция", "Предпросмотр геоданных", "Недопустимый файл Git bundle.", "После заголовка Git bundle отсутствуют данные PACK.", "Выберите файл для просмотра", "Объекты tree/blob могут быть сжаты дельтами. Раскрываемые файлы не найдены.", "Файлы не найдены", "Объекты коммитов не найдены. Отображаются только ссылки и сводка пакета.", "Пакет", "Коммиты", "Дельты", "Формат объектов", "Типы объектов", "Объекты", "Ссылки", "Пакет содержит объекты с дельта-сжатием. Стандартные OFS_DELTA / REF_DELTA обрабатываются в браузере. Отсутствующие файлы могут быть связаны с большим размером пакета, числом объектов или внешними зависимостями.", "Дерево файлов", "История", "Коммитов: {commits} · файлов: {files}", "Изображение", "Предпросмотр изображения", "Закрыть предпросмотр изображения", "Повернуть изображение влево", "Повернуть изображение вправо", "Поворот изображения", "Запуск Worker и чтение файлов архива.", "Архив", "Подготовка медиаресурса и элементов управления.", "Аудиофайл", "Подготовка слоёв, геометрии и холста CAD.", "Чертёж CAD", "Подготовка строк, столбцов и базового оформления.", "Табличные данные", "Обработка фигур, соединений и SVG-предпросмотра.", "Диаграмма draw.io", "Загрузка модуля DWF и графики W2D/W3D.", "Загрузка модуля DWFx/XPS и графики страниц.", "Загрузка геометрии DWG и LibreDWG WASM в Worker.", "Чтение структуры и свойств контейнера EDA.", "Файл EDA", "Обработка заголовков, текста письма и вложений.", "Электронное письмо", "Обработка оглавления, ресурсов глав и страниц.", "Электронная книга EPUB", "Обработка нарисованных элементов и создание безопасного SVG.", "Сцена Excalidraw", "Подготовка структуры и предпросмотра.", "Содержимое файла", "Декодирование пикселей и подготовка предпросмотра.", "Изображение", "Обработка письма Outlook и вложений.", "Обработка страниц OFD и объектов макета.", "Документ OFD", "Загрузка страниц, текстового слоя и масштаба.", "Документ PDF", "Подготовка макета слайдов и медиаресурсов.", "Презентация PowerPoint", "Подготовка листов, стилей и данных видимой области.", "Книга Excel", "Обработка метаданных, оглавления и сжатых глав.", "Электронная книга UMD", "Подготовка медиаресурса и плеера.", "Видеофайл", "Подготовка структуры документа, стилей текста и макета.", "Документ Word", "Подготовка структуры документа, стилей текста и макета в Worker.", "Загрузка модуля XPS и встроенных шрифтов.", "Используется встроенный аудиоплеер браузера. Поддержка кодеков зависит от браузера.", "Предпросмотр аудио", "Браузер не поддерживает воспроизведение аудио.", "Канал", "Длительность", "Длительность", "Сначала включите поддержку MIDI. Выполните `npx file-viewer-cli add midi --write`, затем `npx file-viewer-cli install --yes`.", "Неизвестно", "Инструмент", "Обработка дорожек MIDI…", "Ноты", "Ноты", "Не удалось обработать MIDI", "Файл MIDI", "Дорожка {index}", "Дорожка", "Дорожки", "Неизвестный инструмент", "Не удалось запустить программный декодер. Преобразуйте видео в H.264/AVC, VP9 или AV1 и откройте снова. File Viewer не загружает и не изменяет исходный файл.", "Неподдерживаемый видеокодек", "Видеодорожка использует {codec}. Браузер читает контейнер MP4, но не декодирует кадры. Встроенный плеер может воспроизводить только звук или показывать чёрный экран.", "Браузер не может декодировать видеодорожку", "На весь экран", "Для загрузки сегментов HLS предпочтителен исходный URL. Для локального плейлиста убедитесь, что URL сегментов доступны в браузере.", "Выключить звук", "Пауза", "Воспроизвести", "Позиция воспроизведения", "MP4V · программное декодирование", "Загрузка лёгкого декодера MP4V по запросу…", "Ошибка Worker декодера MP4V.", "Предпросмотр видео", "Включить звук", "Браузер не поддерживает этот формат видео.", "В модели DAE нет допустимой сцены.", "Не удалось обработать модель {type}", "Формат модели .{type} пока не поддерживается", "Обнаружена сигнатура файла: {signature}.", "Модель загружена", "Обработка 3D-модели…", "Загрузка модели", "Не удалось обработать модель", "{count} сетки", "{count} облака точек", "Оси", "Вписать", "Сетка", "Вращение", "Каркас", "В файле OFD нет документа для отображения.", "Не удалось обработать файл OFD", "Обработка OFD…", "Страницы документа OFD", "Следующая страница", "Нет доступных страниц", "Навигация по страницам OFD", "Страница {current} из {total}", "Предыдущая страница", "Скачать исходный файл", "Экспортировать отображаемый HTML", "Напечатать всё отображённое содержимое", "Увеличить", "Уменьшить", "Сбросить масштаб предпросмотра", "Для предпросмотра PDF требуется окно браузера", "Браузер не может создать холст для печати PDF.", "Не удалось загрузить PDF", "Нет доступного источника данных PDF", "PDF ещё не загружен. Повторите попытку позже.", "PDF уже выгружен, продолжить печать невозможно.", "{title} — страница {page}", "{count} элемента", "В этом PDF нет доступного оглавления.", "Раздел {index}", "Оглавление", "Навигация по оглавлению", "{count} страницы", "Страница {page}", "Страницы", "Навигация по страницам", "Тип навигации по PDF", "Загрузка PDF…", "Миниатюра страницы {page}", "По ширине", "Следующая страница", "Предыдущая страница", "Повернуть влево", "Повернуть вправо", "Показать или скрыть панель навигации", "Увеличить", "Уменьшить", "Подробности: {value}", "Рекомендация: {value}", "Убедитесь, что ответ содержит исходный двоичный .pptx, а не страницу входа, ошибку HTML/JSON или неполную загрузку.", "Сохраните презентацию повторно или проверьте наличие ppt/slides/slide*.xml в пакете.", "Проверьте presentation.workerUrl, путь к Worker, MIME-тип, CSP и политику междоменных запросов.", "Файл пуст или слишком мал для чтения.", "Размер файла превышает безопасный предел предпросмотра в браузере.", "Файл не является допустимым пакетом PowerPoint OpenXML.", "В пакете отсутствует [Content_Types].xml. Невозможно определить структуру.", "В пакете отсутствует ppt/presentation.xml. Невозможно прочитать список слайдов.", "В пакете отсутствует часть одного из слайдов.", "В файле нет слайдов для предпросмотра.", "Не удалось обработать файл PPTX.", "Не удалось обработать один из слайдов.", "Не удалось запустить или выполнить PPTX Worker.", "Этап: {value}", "Не удалось обработать PPTX", "Ошибка предпросмотра PPTX", "Проверьте модуль @file-viewer/ppt, MIME-тип JavaScript для Worker и настройки CSP.", "Не удалось обработать этот файл PPT.", "Ошибка предпросмотра PPT", "Обработка PowerPoint 97–2003…", "Завершить показ", "← → навигация · Esc выход", "Начать показ слайдов", "Обработка PPTX…", "Загрузка файла…", "Обработка содержимого файла…", "Подготовка потокового предпросмотра PDF…", "Вписать", "Скрыть все", "Показать все", "Отображаемые слои не найдены. Показано сводное изображение.", "скрыт", "Доступно для отрисовки: {count}", "Слои", "Предпросмотр слоёв PSD", "Некоторые проверки не пройдены", "Некоторые проверки ещё не завершены", "Закрыть сведения о подписи", "Скрыть сведения о подписи", "Просмотреть результаты проверки", "Показать сведения о подписи", "Сведения о подписи", "Уведомления о проверке ({count})", "Проверка «{label}»: не пройдена", "{label}: {state}", "Проверка «{label}»: пройдена", "Точность", "Режим AEAD", "Алгоритм", "Архивные доказательства", "Цепочки архивных меток времени", "Обработано архивных меток времени: {p0}", "Архивные метки времени", "Тип ASCII-оболочки", "ASCII-оболочка", "Пакет ASiC", "Контейнер связанных подписей", "Полезная нагрузка Base64url", "CAdES signingCertificateV2", "Сертификат {p0}", "сертификат {p0}", "Сертификат не сопоставлен", "Подпись сертификата", "Сертификаты", "Цепочка {p0} · метка времени {p1}", "Выбрать содержимое, защищённое EvidenceRecord", "Выбрать открытые ключи проверки OpenPGP", "Выбрать исходное содержимое", "Выбрать исходное содержимое, подписанное OpenPGP", "Выберите исходный файл для локального сравнения хеша.", "Классификация", "Тип содержимого CMS", "CMS · RFC 3161 · RFC 5544 · с ограничениями", "Сжато", "В пределах настроенных ограничений вложенности и объёма из сжатых данных OpenPGP не удалось получить буквальное содержимое.", "Документ контейнера · {p0}", "Предпросмотр документов контейнера", "Документы контейнера", "Сводка контейнера", "Хеш содержимого", "содержимое недоступно", "Создано", "Списки отзыва сертификатов (CRL)", "Криптографический контейнер", "Криптографическая подпись", "Криптографическая подпись недействительна", "Криптографическая подпись действительна", "URI данных", "Отделённое", "Отделённая полезная нагрузка", "Проверка отделённой подписи", "Обнаруженный формат", "Алгоритм хеширования", "Алгоритмы хеширования", "Предпросмотр документа · {p0}", "Документы", "Не совпадает", "Инкапсулированное содержимое", "Зашифровано", "Зашифрованные данные OpenPGP доступны только для анализа. Автоматическая расшифровка не предоставляется.", "Хеш доказательства и исходный файл", "Запись доказательств", "Истекает", "Извлечённые буквальные данные превышают предел вложенного предпросмотра.", "Сведения об ошибке", "Имя файла", "Отпечаток", "Первый хеш доказательства", "Полная архивная проверка", "Время создания", "Алгоритм хеширования", "Включённые сертификаты", "Общий размер после распаковки", "Локальная проверка структур подписей и меток времени…", "Ошибка проверки: {p0}", "Защита целостности", "Недействительно", "Издатель", "Отпечатки издателя", "ID ключей издателя", "Свойства JAdES", "Подпись JSON Web", "JWS обработан; требуется ключ проверки или полезная нагрузка", "Подпись JWS недействительна", "Подписи JWS действительны", "Сводка JWS", "Отпечаток ключа", "ID ключа", "ID ключа недоступен", "Метаданные ключей", "Ключи", "Предпросмотр буквальных данных · {p0}", "Буквальные данные извлечены, но совместимый модуль вложенного предпросмотра отсутствует.", "Сопоставленный документ", "Совпадает", "Тип содержимого", "Отпечаток сообщения", "Алгоритм отпечатка сообщения", "Хеш-защита метаданных", "Вложенный предпросмотр отключён: {p0} превышает предел {p1}.", "Нет", "Совместимый модуль вложенного предпросмотра для этого документа не установлен.", "Совместимый модуль вложенного предпросмотра для этой нагрузки не установлен.", "Документы в контейнере не найдены.", "Нет буквальных данных, которые можно безопасно извлечь.", "Одноразовое значение", "Не проверено", "Не обнаружено", "не извлечено", "Не выполнено", "Не предоставлено", "не проверено", "Показаны только открытые метаданные. Секретные MPI, закрытые скаляры и парольные фразы не выходят за границу WASM.", "OpenPGP", "OpenPGP обрабатывается локально в отдельном Worker на rPGP WebAssembly. OpenPGP.js и GnuPG не используются.", "OpenPGP · rPGP / WASM", "Сводка OpenPGP", "По выбору · ZIP Worker с ограничениями", "По выбору · Worker/WASM по запросу", "Признак упорядочения", "Исходное содержимое", "Требуется исходное содержимое.", "Требуется сопоставление исходного документа", "требуется исходный файл", "Исходный файл предоставлен", "Число пакетов", "Типы пакетов", "Обработаны только метаданные", "Предпросмотр полезной нагрузки · {p0}", "требуется полезная нагрузка", "Размер полезной нагрузки", "полезная нагрузка недоступна", "OID политики", "Присутствует", "Защищённый заголовок", "Защищённое исходное содержимое", "Открытые ключи проверки JWK", "Открытый ключ", "Алгоритм открытого ключа", "Кривая открытого ключа", "требуется открытый ключ или исходный файл", "требуется открытый ключ", "Получатели", "Узлы сокращённого хеш-дерева", "Результат", "Метка времени RFC 3161", "RFC 4998 · ограниченный структурный анализ", "RFC 5544 TimeStampedData", "RFC 7515 · проверка открытым ключом", "Границы безопасности и доверия", "Границы безопасности и проверки", "Границы безопасности", "Серийный номер", "Сериализация", "Отпечаток SHA-256", "Подпись", "Подпись {p0}", "Алгоритм подписи", "Байты подписи", "Элементы подписей и доказательств", "Метаданные подписей", "Подпись не проверена", "{p0} · подписей: {p1}", "Токены метки времени подписи", "Подписи и доказательства", "Подписи", "Тип подписанного содержимого", "Подписанный хеш сообщения", "Подписант {p0}", "Идентификатор подписанта", "Подписанты", "Время подписания", "Исходный размер", "Состояние", "Код состояния", "Текст состояния", "Субъект", "Идентификатор ключа субъекта", "Подключи", "Предоставьте один или несколько открытых ключей. Поиск в связке ключей не выполняется.", "Предоставьте отделённую полезную нагрузку для предпросмотра и проверки.", "Предоставьте исходное содержимое для сравнения хеша или отпечатка метки времени и открытия во вложенном просмотрщике.", "Симметричный алгоритм", "Элементы временных доказательств", "В контейнере нет содержимого документа для предпросмотра.", "Содержимое извлечено, но совместимый модуль вложенного предпросмотра для этого типа файла отсутствует.", "Документ превышает настроенный предел вложенного предпросмотра.", "Служба меток времени", "Ответ службы меток времени", "Проверка подписи метки времени", "Подписи меток времени", "Структура метки времени обработана", "Запрошен сертификат TSA", "Тип", "Незащищённый заголовок", "ID пользователей", "Действительно", "Действует с", "Действует до", "Границы проверки", "Предоставлено файлов ключей проверки: {p0}", "Отпечаток ключа проверки", "ID ключа проверки", "Ключи проверки", "Примечание проверки", "Метаданные XML-подписи обработаны; канонизация не проверена", "Документов в ссылках метаданных XML-подписи: {p0}", "Да", "Закрыть комментарии", "Комментарии и примечания ({count})", "Нет комментариев или примечаний", "Перейти к {cell}", "Показать ещё", "Примечание", "Показать комментарии к {cell}", "Решено", "Комментарий", "Комментарии и примечания", "Неизвестный автор", "Некоторые комментарии не удалось прочитать", "Не удалось обработать Excel", "Ошибка Worker для Excel", "Подготовка листов, стилей и данных видимой области.", "Книга Excel", "Загрузка данных видимой области листа", "Обработка книги Excel", "Ввод пароля отменён.", "Не удалось расшифровать файл Excel.", "Неверный пароль. Попробуйте ещё раз.", "Введите пароль ещё раз", "Введите пароль Excel", "Это шифрование Excel или среда браузера не поддерживается.", "Строк в кэше: {cached} из {total}", "Обработка книги Excel. Подождите…", "Подготовка содержимого листа…", "Подготовка «{name}»…", "Строк: {rows}. Данные загружаются по мере прокрутки", "Строк: {rows}, столбцов: {cols}. Данные загружаются по мере прокрутки", "Список листов", "текущий файл", "Выберите файл или укажите доступный URL для предпросмотра.", "Файл не выбран", "Ошибка предпросмотра", "Файл отображён.", "Предпросмотр готов", "Поддерживается предпросмотр Office, PDF, OFD, Typst, архивов, писем, OLB/DRA, CAD, геоданных, 3D-моделей, Excalidraw, draw.io, EPUB, UMD, Markdown, кода и текста, изображений, аудио и видео, шрифтов и структурированных данных.", "Установите {presetPackage} и подключите модуль через options.preset / options.renderers{rendererTip}. В проектах Vite доступно автоматическое обнаружение установленных наборов с помощью @file-viewer/vite-plugin.", "Формат {extension} есть в таблице поддержки, но модуль {rendererLabel} не подключён в этом проекте.", "Требуется модуль предпросмотра", "Предпросмотр {extension} недоступен. Скачайте файл или преобразуйте его в поддерживаемый формат.", "; для минимальной конфигурации установите только {package}", "Предпросмотр пока не поддерживается", "Первый фрагмент", "Форматированный предпросмотр", "Индексирование большого файла: {progress}%", "Последний фрагмент", "Строк: {count}", "Загрузка подсветки синтаксиса…", "Следующий фрагмент", "Предыдущий фрагмент", "Показать форматированный предпросмотр", "Показать исходный код", "Большой файл · виртуальная прокрутка · без подсветки", "Предпросмотр страницы", "Статический предпросмотр. Скрипты и внешние ресурсы заблокированы.", "Исходный HTML", "С отметками времени", "Текст песни", "Статический предпросмотр текста песни без воспроизведения аудио.", "Исходный текст", "Перенос строк", "Файлов: {count} · Сравнение рядом", "Диагностика настроек XML", "Результат отображения XML", "Показать результат", "Показать исходный код", "Скачать", "Скачать исходный файл", "HTML", "Экспортировать отображаемый HTML", "Другие действия", "Печать", "Напечатать", "Маска / штамп и печать", "Добавить маску", "Отмена", "Очистить", "Напечатать", "Нарисуйте закрывающие области или загрузите штамп, затем переместите его и настройте размер.", "Скрыть конфиденциальные области или добавить штамп перед печатью", "Удалить штамп", "Изменить размер штампа", "Загрузить штамп", "Напечатать весь документ", "Поиск", "Очистить поиск", "Закрыть поиск", "Следующее совпадение", "Поиск в документе", "Предыдущее совпадение", "Тема", "Включить тёмную тему", "Включить светлую тему", "Масштаб", "Увеличить", "Уменьшить", "Сбросить масштаб", "Для Typst требуются локальные WASM компилятора и модуля отображения, а также каталог шрифтов. Запустите file-viewer-copy-assets или задайте options.typst.compilerWasmUrl / options.typst.rendererWasmUrl / options.typst.fontAssetsUrl. WASM должен возвращаться с application/wasm.", "Не удалось обработать SVG Typst", "Загрузка Typst WASM, шрифтов или компиляция превысила {seconds} с", "Проверьте скорость загрузки и кэширование WASM компилятора и модуля отображения Typst, а также каталога шрифтов. При медленной сети увеличьте options.typst.renderTimeoutMs.", "Ошибка отображения Typst", "Не удалось загрузить Typst WASM", "Загрузка компилятора и подготовка предпросмотра страниц…", "Обработка Typst", "0 страниц", "Страниц: {count} / {width} × {height} пт", "Компиляция", "Ошибка компиляции", "Отображено", "Модуль отображения Typst WASM", "Файл", "Тема CHM", "{p0} × {p1} · слоёв: {p2} · ag-psd", "Область просмотра DICOM", "Предпросмотр диаграммы {p0}", "Предпросмотр diagrams.net", "Локальный предпросмотр SVG Draw.io", "Предпросмотр Excalidraw rough.js", "Предпросмотр исходного кода PlantUML", "Холст XMind. Перетаскивайте для перемещения, сведите или разведите пальцы для изменения масштаба, дважды нажмите для подгонки. Ctrl или Command с колёсиком мыши меняет масштаб.", "Слайд {p0}", "Строк: {p0}", "Страница {p0}", "Документ Typst", "Страницы предпросмотра Typst", "Глава {index}", "Читаемый текст не найден.", "Недопустимый файл электронной книги UMD.", "Структура UMD неполная: неожиданный конец файла.", "Галерея {index}", "Обработка UMD…", "Следующая глава", "Предыдущая глава", "Электронная книга UMD", "Текст UMD короче заявленного размера и может быть неполным.", "Содержимое", "Не удалось извлечь читаемый текст", "Файл не является допустимым пакетом DOCX/OOXML. Возможно, он загружен не полностью или заменён ответом сервера с ошибкой. Загрузите файл повторно или проверьте источник.", "В файле ODF отсутствует content.xml.", "Не удалось обработать XML в ODF.", "На этой странице нет извлекаемого текста", "Страница {page}", "Предпросмотр презентации OpenDocument", "Предпросмотр документа OpenDocument", "Предпросмотр документа RTF", "Выноска", "Свёрнуто", "Плавающий узел", "Приостановлено", "Обобщение", "В этом файле XMind нет холста для предпросмотра.", "Файл XMind не распознан: в ZIP отсутствуют content.json и content.xml.", "Изображение: {name}", "Обработка интеллект-карты XMind…", "Глубина", "Узлы", "Шаблон", "Тема", "Вписать", "Вписать холст", "Увеличить", "Уменьшить", "Диагностика XML", "Документ", "Исходный код"], { "pdf.nav.pageCount": { one: "{count} страница", few: "{count} страницы", many: "{count} страниц", other: "{count} страницы" }, "pdf.nav.itemCount": { one: "{count} элемент", few: "{count} элемента", many: "{count} элементов", other: "{count} элемента" }, "ebook.itemCount": { one: "{count} элемент", few: "{count} элемента", many: "{count} элементов", other: "{count} элемента" }, "cad.layers.count": { one: "{count} слой", few: "{count} слоя", many: "{count} слоёв", other: "{count} слоя" }, "cad.layers.merged": { one: "{name} (объединён {count} слой)", few: "{name} (объединено {count} слоя)", many: "{name} (объединено {count} слоёв)", other: "{name} (объединено {count} слоя)" }, "model.summary.meshes": { one: "{count} сетка", few: "{count} сетки", many: "{count} сеток", other: "{count} сетки" }, "model.summary.points": { one: "{count} облако точек", few: "{count} облака точек", many: "{count} облаков точек", other: "{count} облака точек" } }), jd = Object.freeze({ "zh-CN": Bd, "en-US": Vd, "ja-JP": Ud, "zh-TW": zd, "zh-HK": Gd, "de-DE": Hd, "ru-RU": $d }), Xd = {
  "en-US": {
    "eda.ui.panel.nodeCount": { one: "{count} node", other: "{count} nodes" },
    "eda.ui.panel.itemCount": { one: "{count} item", other: "{count} items" },
    "eda.ui.panel.entryCount": { one: "{count} entry", other: "{count} entries" },
    "eda.parser.maxStreams": {
      one: "Only the first {count} CFB entry is shown. Download the full file and open it in a professional EDA tool for complete inspection.",
      other: "Only the first {count} CFB entries are shown. Download the full file and open it in a professional EDA tool for complete inspection."
    },
    "email.mbox.summary": {
      one: "Detected {count} message in the MBOX archive. Showing message 1.",
      other: "Detected {count} messages in the MBOX archive. Showing message 1."
    },
    "typst.pageSummary.ready": { one: "{count} page / {width} × {height} pt", other: "{count} pages / {width} × {height} pt" },
    "pdf.nav.pageCount": { one: "{count} page", other: "{count} pages" },
    "pdf.nav.itemCount": { one: "{count} item", other: "{count} items" },
    "ebook.itemCount": { one: "{count} item", other: "{count} items" },
    "cad.layers.count": { one: "{count} item", other: "{count} items" },
    "cad.layers.merged": {
      one: "{name} ({count} merged layer)",
      other: "{name} ({count} merged layers)"
    },
    "model.summary.meshes": { one: "{count} mesh", other: "{count} meshes" },
    "model.summary.points": { one: "{count} point cloud", other: "{count} point clouds" }
  },
  "de-DE": {
    "eda.ui.panel.nodeCount": { one: "{count} Knoten", other: "{count} Knoten" },
    "eda.ui.panel.itemCount": { one: "{count} Element", other: "{count} Elemente" },
    "eda.ui.panel.entryCount": { one: "{count} Eintrag", other: "{count} Einträge" },
    "eda.parser.maxStreams": {
      one: "Nur der erste {count} CFB-Eintrag wird angezeigt. Laden Sie die vollständige Datei für die Prüfung in einem EDA-Fachwerkzeug herunter.",
      other: "Nur die ersten {count} CFB-Einträge werden angezeigt. Laden Sie die vollständige Datei für die Prüfung in einem EDA-Fachwerkzeug herunter."
    },
    "email.mbox.summary": {
      one: "Im MBOX-Archiv wurde {count} Nachricht erkannt. Nachricht 1 wird angezeigt.",
      other: "Im MBOX-Archiv wurden {count} Nachrichten erkannt. Nachricht 1 wird angezeigt."
    },
    "typst.pageSummary.ready": { one: "{count} Seite / {width} × {height} pt", other: "{count} Seiten / {width} × {height} pt" },
    "pdf.nav.pageCount": { one: "{count} Seite", other: "{count} Seiten" },
    "pdf.nav.itemCount": { one: "{count} Eintrag", other: "{count} Einträge" },
    "ebook.itemCount": { one: "{count} Eintrag", other: "{count} Einträge" },
    "cad.layers.count": { one: "{count} Eintrag", other: "{count} Einträge" },
    "cad.layers.merged": {
      one: "{name} ({count} zusammengeführte Ebene)",
      other: "{name} ({count} zusammengeführte Ebenen)"
    },
    "model.summary.meshes": { one: "{count} Netz", other: "{count} Netze" },
    "model.summary.points": { one: "{count} Punktwolke", other: "{count} Punktwolken" }
  },
  "ru-RU": {
    "pdf.nav.pageCount": {
      one: "{count} страница",
      few: "{count} страницы",
      many: "{count} страниц",
      other: "{count} страницы"
    },
    "pdf.nav.itemCount": {
      one: "{count} элемент",
      few: "{count} элемента",
      many: "{count} элементов",
      other: "{count} элемента"
    },
    "ebook.itemCount": {
      one: "{count} элемент",
      few: "{count} элемента",
      many: "{count} элементов",
      other: "{count} элемента"
    },
    "cad.layers.count": {
      one: "{count} слой",
      few: "{count} слоя",
      many: "{count} слоёв",
      other: "{count} слоя"
    },
    "cad.layers.merged": {
      one: "{name} (объединён {count} слой)",
      few: "{name} (объединено {count} слоя)",
      many: "{name} (объединено {count} слоёв)",
      other: "{name} (объединено {count} слоя)"
    },
    "model.summary.meshes": {
      one: "{count} сетка",
      few: "{count} сетки",
      many: "{count} сеток",
      other: "{count} сетки"
    },
    "model.summary.points": {
      one: "{count} облако точек",
      few: "{count} облака точек",
      many: "{count} облаков точек",
      other: "{count} облака точек"
    }
  }
};
Wd(jd, Xd);
const io = /* @__PURE__ */ Symbol.for("file-viewer.document-inspection.v1"), ao = globalThis, jt = ao[io] || (ao[io] = { inspectors: /* @__PURE__ */ new Map() }), Zs = jt.inspectors;
jt.inspectorRegistrations || (jt.inspectorRegistrations = new Map([...Zs].map(([e, t]) => [e, [{ value: t, active: !0 }]])));
jt.pdfReaderRegistrations || (jt.pdfReaderRegistrations = jt.pdfReader ? [{ value: jt.pdfReader, active: !0 }] : []);
const yy = async (e, t, r, n, i, a) => {
  var o, s, c, l, d, u;
  const f = [...Zs.values()];
  if (!f.length || ((s = (o = n?.options) === null || o === void 0 ? void 0 : o.signature) === null || s === void 0 ? void 0 : s.documentInspection) === !1)
    return i();
  let h = e.byteLength > 0 && e.byteLength <= 64 * 1024 * 1024 ? new Uint8Array(e.slice(0)) : new Uint8Array();
  const w = n?.sourceFile;
  if (!h.length && !e.byteLength && w?.size && w.size <= 64 * 1024 * 1024 && !(!((c = n?.signal) === null || c === void 0) && c.aborted))
    try {
      const v = await w.arrayBuffer();
      !(!((l = n?.signal) === null || l === void 0) && l.aborted) && v.byteLength <= 64 * 1024 * 1024 && (h = new Uint8Array(v.slice(0)));
    } catch {
    }
  const m = await i(), x = new AbortController(), T = () => x.abort();
  (d = n?.signal) === null || d === void 0 || d.addEventListener("abort", T, { once: !0 }), !((u = n?.signal) === null || u === void 0) && u.aborted && T();
  let b = !1;
  const I = [];
  (async () => {
    var v, F;
    try {
      for (const O of f) {
        if (x.signal.aborted)
          return;
        try {
          const W = await O({ originalBytes: h, target: t, type: r, context: n, signal: x.signal, readPdfSignatures: a || jt.pdfReader });
          W && (b ? W.dispose() : I.push(W));
        } catch (W) {
          if (!x.signal.aborted)
            try {
              (F = (v = n?.options) === null || v === void 0 ? void 0 : v.onDiagnostic) === null || F === void 0 || F.call(v, { code: "document-inspection-unavailable", level: "warning", message: W instanceof Error ? W.message : "Document inspection is unavailable." });
            } catch {
            }
        }
      }
    } finally {
      h = new Uint8Array();
    }
  })();
  const y = async () => {
    var v;
    if (!b) {
      b = !0, x.abort(), (v = n?.signal) === null || v === void 0 || v.removeEventListener("abort", T), h = new Uint8Array();
      try {
        let F;
        for (const O of I.splice(0))
          try {
            O.dispose();
          } catch (W) {
            F || (F = W);
          }
        if (F)
          throw F;
      } finally {
        "unmount" in m ? await m.unmount() : "$destroy" in m ? await m.$destroy() : "destroy" in m && await m.destroy();
      }
    }
  };
  return {
    ...m,
    unmount: y,
    ..."$destroy" in m ? { $destroy: y } : {},
    ..."destroy" in m ? { destroy: y } : {}
  };
}, Kd = "vendor/libarchive/worker-bundle.js", Zd = "vendor/libarchive/libarchive.wasm", qd = "vendor/chm/chm.worker.js", Yd = "@file-viewer/renderer-chm/worker/chm.worker.js", Jd = "vendor/chm/chm_wasm.js", Qd = "@file-viewer/renderer-chm/wasm/chm_wasm.js", eu = "vendor/chm/chm_wasm_bg.wasm", tu = "@file-viewer/renderer-chm/wasm/chm_wasm_bg.wasm", qs = "vendor/docx/docx.worker.js", Ys = "vendor/docx/jszip.min.js", Js = "0.3.45", Qs = "vendor/pptx/pptx.worker.js", Gt = "vendor/ppt", ru = `${Gt}/dist/pptjs.mjs`, nu = `${Gt}/dist/pptjs.worker.js`, el = "vendor/xlsx/sheet.worker.js", iu = "vendor/iwork/iwork.worker.js", au = "@file-viewer/renderer-iwork/worker/iwork.worker.js", ou = "vendor/hangul/hangul.worker.js", su = "@file-viewer/renderer-hangul/worker/hangul.worker.js", lu = "vendor/wordperfect/wordperfect.worker.js", cu = "@file-viewer/renderer-wordperfect/worker/wordperfect.worker.js", du = "vendor/wordperfect/libwpd.wasm", uu = "@file-viewer/renderer-wordperfect/worker/libwpd.wasm", pu = "vendor/wordperfect/libwpd.mjs", fu = "@file-viewer/renderer-wordperfect/worker/libwpd.mjs", tl = "vendor/pdf/pdf.worker.mjs", rl = "vendor/pdf/cmaps/", nl = "vendor/pdf/wasm/", il = "vendor/pdf/standard_fonts/", al = "vendor/pdf/fonts/", ol = "vendor/drawio/viewer-static.min.js", mu = "vendor/drawio/", sl = "0.8.5", Rr = "0.8.0", Zt = `wasm/cad/${sl}/`, ll = `${Zt}dwg-worker.js`, cl = `${Zt}dwfv-render.wasm`, hu = `${Zt}libredwg-web.js`, gu = `${Zt}libredwg-web.wasm`, bu = "wasm/typst/typst_ts_web_compiler_bg.wasm", wu = "wasm/typst/typst_ts_renderer_bg.wasm", vu = "wasm/typst/fonts/", yu = "@myriaddreamin/typst-ts-web-compiler/pkg/typst_ts_web_compiler_bg.wasm", Eu = "@myriaddreamin/typst-ts-renderer/pkg/typst_ts_renderer_bg.wasm", xu = "wasm/data/sql-wasm.wasm", Su = "@file-viewer/assets-data/viewer/wasm/data/sql-wasm.wasm", Pu = "vendor/design/illustrator-pgf.worker.js", Tu = "@file-viewer/renderer-design/worker/illustrator-pgf.worker.js", Iu = "vendor/design/LICENSE.illustrator-pgf-MIT.txt", Au = "@file-viewer/renderer-design/licenses/illustrator-pgf-MIT.txt", Du = "vendor/design/LICENSE.fzstd-MIT.txt", ku = "@file-viewer/renderer-design/licenses/fzstd-MIT.txt", _u = "vendor/design/photoshop.worker.js", Lu = "@file-viewer/renderer-design/worker/photoshop.worker.js", Mr = "vendor/design/adobe-container.worker.js", Or = "@file-viewer/renderer-design/worker/adobe-container.worker.js", Fu = "vendor/design/adobe-resource.worker.js", Cu = "@file-viewer/renderer-design/worker/adobe-resource.worker.js", Ru = "vendor/design/postscript.worker.js", Mu = "@file-viewer/renderer-design/worker/postscript.worker.js", Ou = "vendor/design/stet_wasm_bg.wasm", Wu = "@file-viewer/renderer-design/wasm/postscript.wasm", Nu = "vendor/design/LICENSE.stet-Apache-2.0.txt", Bu = "@file-viewer/renderer-design/licenses/Stet-Apache-2.0.txt", Vu = "vendor/design/LICENSE.stet-MIT.txt", Uu = "@file-viewer/renderer-design/licenses/Stet-MIT.txt", zu = "vendor/design/LICENSE.Stet-URW-Fonts-OFL-1.1.txt", Gu = "@file-viewer/renderer-design/licenses/Stet-URW-Fonts-OFL-1.1.txt", Hu = "vendor/design/LICENSE.Stet-CMYK-Profile.txt", $u = "@file-viewer/renderer-design/licenses/Stet-CMYK-Profile.txt", ju = "vendor/design/LICENSE.CC0-1.0.txt", Xu = "@file-viewer/renderer-design/licenses/CC0-1.0.txt", Ku = "vendor/design/Stet_NATIVE_THIRD_PARTY_LICENSES.json", Zu = "@file-viewer/renderer-design/licenses/Stet_NATIVE_THIRD_PARTY_LICENSES.json", qu = "vendor/design/LICENSE.Carlito-OFL-1.1.txt", Yu = "@file-viewer/renderer-design/licenses/Carlito-OFL-1.1.txt", Ju = "vendor/design/LICENSE.Tinos-OFL-1.1.txt", Qu = "@file-viewer/renderer-design/licenses/Tinos-OFL-1.1.txt", ep = "vendor/design/LICENSE.Cousine-OFL-1.1.txt", tp = "@file-viewer/renderer-design/licenses/Cousine-OFL-1.1.txt", rp = "vendor/design/LICENSE.NotoSansSymbols2-OFL-1.1.txt", np = "@file-viewer/renderer-design/licenses/NotoSansSymbols2-OFL-1.1.txt", ip = "vendor/design/idml.worker.js", ap = "@file-viewer/renderer-design/worker/idml.worker.js", op = "vendor/design/paged_introspect_wasm_bg.wasm", sp = "@paged-media/introspect-wasm/paged_introspect_wasm_bg.wasm", lp = "vendor/design/LICENSE.introspect-wasm-MPL-2.0.txt", cp = "@file-viewer/renderer-design/licenses/MPL-2.0.txt", dp = "vendor/design/THIRD_PARTY_NOTICES.md", up = "@file-viewer/renderer-design/third-party-notices", pp = "vendor/design/LICENSE.xmldom-MIT.txt", fp = "@file-viewer/renderer-design/licenses/xmldom-MIT.txt", mp = "vendor/design/LICENSE.saxes-ISC.txt", hp = "@file-viewer/renderer-design/licenses/saxes-ISC.txt", gp = "vendor/design/LICENSE.ag-psd-MIT.txt", bp = "@file-viewer/renderer-design/licenses/ag-psd-MIT.txt", wp = "vendor/design/LICENSE.webtoon-psd-MIT.txt", vp = "@file-viewer/renderer-design/licenses/webtoon-psd-MIT.txt", yp = "vendor/design/LICENSE.base64-js-MIT.txt", Ep = "@file-viewer/renderer-design/licenses/base64-js-MIT.txt", xp = "vendor/design/LICENSE.pako-MIT.txt", Sp = "@file-viewer/renderer-design/licenses/pako-MIT.txt", Pp = "vendor/design/LICENSE.xmlchars-MIT.txt", Tp = "@file-viewer/renderer-design/licenses/xmlchars-MIT.txt", Ip = "wasm/model/occt-worker.js", Ap = "wasm/model/occt-import-js.js", Dp = "wasm/model/occt-import-js.wasm", kp = "wasm/model/LICENSE.occt.txt", _p = "wasm/model/LICENSE.occt-import-js.txt", Lp = "occt-import-js/dist/occt-import-js.js", Fp = "occt-import-js/dist/occt-import-js.wasm", Cp = "occt-import-js/dist/license.occt.txt", Rp = "occt-import-js/dist/license.occt-import-js.txt", qn = /* @__PURE__ */ Symbol("automatic-file-viewer-asset-base");
let Ot = qn;
const Mp = (e) => {
  const t = String(e).trim();
  if (t)
    return t.endsWith("/") ? t : `${t}/`;
}, Ey = (e) => {
  Ot = Mp(e);
}, Op = (e) => e.split("/").filter(Boolean).length, Wp = (e, t) => {
  const r = e.split("/").filter(Boolean), n = t.split("/").filter(Boolean), i = [], a = Math.min(r.length, Math.max(0, n.length - 1));
  for (let o = 0; o < a && r[o] === n[o]; o += 1)
    i.push(r[o]);
  return i.length ? `/${i.join("/")}/` : "/";
}, Np = (e, t, r) => {
  try {
    const n = e.src || e.getAttribute("src") || "";
    if (!n)
      return [];
    const i = new URL(n, t), a = i.pathname.match(/^(.*\/)@vite\/client$/i), o = /\/(?:src|node_modules|@fs|@id|@vite)(?:\/|$)/i.test(i.pathname), s = new URL(t), c = s.pathname.endsWith("/") ? s.pathname : `${s.pathname}/`, l = i.pathname.slice(i.pathname.lastIndexOf("/") + 1), d = /^(?:app|index|main|runtime|umi)(?:[.-]|$)/i.test(l), u = /* @__PURE__ */ new Map(), f = (x, T) => {
      const b = new URL(x, i).href, I = new URL(b);
      let y = T + r / 1e4;
      I.origin === s.origin && (y += 8), c.startsWith(I.pathname) && (y += 16 + Op(I.pathname) / 4), e.type === "module" && (y += 2), d && (y += 2);
      const v = u.get(b);
      (!v || v.score < y) && u.set(b, { url: b, score: y });
    };
    if (a && f(a[1], 12), o)
      return [...u.values()];
    const w = i.pathname.split("/").filter(Boolean).slice(0, -1);
    if ([
      { segments: ["static", "js"], weight: 9 },
      { segments: ["assets", "js"], weight: 9 },
      { segments: ["assets", "chunks"], weight: 8 },
      { segments: ["assets"], weight: 6 },
      { segments: ["static"], weight: 6 },
      { segments: ["js"], weight: 4 }
    ].forEach(({ segments: x, weight: T }) => {
      for (let b = 0; b <= w.length - x.length; b += 1) {
        if (!x.every((v, F) => {
          var O;
          return ((O = w[b + F]) === null || O === void 0 ? void 0 : O.toLowerCase()) === v;
        }))
          continue;
        const y = w.slice(0, b).length ? `/${w.slice(0, b).join("/")}/` : "/";
        f(y, T + x.length);
      }
    }), d) {
      const x = i.pathname.slice(0, i.pathname.lastIndexOf("/") + 1);
      f(x, 3);
    }
    return i.origin === s.origin && f(Wp(s.pathname, i.pathname), 8), [...u.values()];
  } catch {
    return [];
  }
}, dl = (e) => {
  var t;
  const r = e.baseURI || e.URL || "file:///";
  if (Ot !== qn) {
    if (!Ot)
      return r;
    try {
      return new URL(Ot, r).href;
    } catch {
      return Ot;
    }
  }
  return e.querySelector("base[href]") ? r : ((t = Array.from(e.querySelectorAll("script[src]")).flatMap((i, a) => Np(i, r, a)).sort((i, a) => a.score - i.score)[0]) === null || t === void 0 ? void 0 : t.url) || r;
}, xy = (e) => Ot !== qn ? Ot : e ? dl(e) : void 0, Pt = (e, t = !1) => {
  const r = [
    {
      id: `${e}-third-party-notices`,
      rendererId: e,
      kind: "license",
      target: "public",
      required: !0,
      defaultPath: dp,
      packagePath: up,
      description: "Third-party notices for the bundled Adobe design Worker and WebAssembly dependency closure."
    }
  ];
  return t && r.push({
    id: `${e}-xmldom-license`,
    rendererId: e,
    kind: "license",
    target: "public",
    required: !0,
    defaultPath: pp,
    packagePath: fp,
    description: "@xmldom/xmldom MIT license text for the bundled Adobe container Worker."
  }, {
    id: `${e}-saxes-license`,
    rendererId: e,
    kind: "license",
    target: "public",
    required: !0,
    defaultPath: mp,
    packagePath: hp,
    description: "saxes ISC and inherited notice text for the bundled Adobe container Worker."
  }, {
    id: `${e}-xmlchars-license`,
    rendererId: e,
    kind: "license",
    target: "public",
    required: !0,
    defaultPath: Pp,
    packagePath: Tp,
    description: "xmlchars MIT license text for the dependency bundled through saxes."
  }), r;
}, oo = (e, t = !1) => {
  const r = [
    {
      id: `${e}-ag-psd-license`,
      rendererId: e,
      kind: "license",
      target: "public",
      required: !0,
      defaultPath: gp,
      packagePath: bp,
      description: "ag-psd MIT license and upstream image/brush ownership notice."
    },
    {
      id: `${e}-base64-js-license`,
      rendererId: e,
      kind: "license",
      target: "public",
      required: !0,
      defaultPath: yp,
      packagePath: Ep,
      description: "base64-js MIT license text for the dependency bundled through ag-psd."
    },
    {
      id: `${e}-pako-license`,
      rendererId: e,
      kind: "license",
      target: "public",
      required: !0,
      defaultPath: xp,
      packagePath: Sp,
      description: "pako MIT license text for the dependency bundled through ag-psd."
    }
  ];
  return t && r.push({
    id: `${e}-webtoon-psd-license`,
    rendererId: e,
    kind: "license",
    target: "public",
    required: !0,
    defaultPath: wp,
    packagePath: vp,
    description: "@webtoon/psd MIT license text for the bundled PSB parser."
  }), r;
}, Bp = [
  {
    rendererId: "chm",
    assets: [
      {
        id: "chm-worker",
        rendererId: "chm",
        kind: "worker",
        target: "public",
        required: !0,
        defaultPath: qd,
        packagePath: Yd,
        optionPath: "chm.workerUrl",
        description: "Module Worker that isolates Rust/WASM CHM parsing, LZX decompression, search and virtual-file access."
      },
      {
        id: "chm-wasm-module",
        rendererId: "chm",
        kind: "script",
        target: "public",
        required: !0,
        defaultPath: Jd,
        packagePath: Qd,
        optionPath: "chm.wasmModuleUrl",
        description: "wasm-bindgen ES module loader for the browser-local Rust CHM engine."
      },
      {
        id: "chm-wasm",
        rendererId: "chm",
        kind: "wasm",
        target: "public",
        required: !0,
        defaultPath: eu,
        packagePath: tu,
        optionPath: "chm.wasmUrl",
        description: "Rust WebAssembly engine for bounded ITSF/ITSP parsing and LZX decompression."
      }
    ]
  },
  {
    rendererId: "model",
    assets: [
      {
        id: "model-occt-worker",
        rendererId: "model",
        kind: "worker",
        target: "public",
        required: !0,
        defaultPath: Ip,
        optionPath: "model.workerUrl",
        description: "File Viewer worker that runs STEP, IGES, and BREP tessellation off the UI thread."
      },
      {
        id: "model-occt-runtime",
        rendererId: "model",
        kind: "script",
        target: "public",
        required: !0,
        defaultPath: Ap,
        packagePath: Lp,
        optionPath: "model.runtimeUrl",
        description: "Self-hosted occt-import-js runtime for browser-native STEP, IGES, and BREP preview."
      },
      {
        id: "model-occt-wasm",
        rendererId: "model",
        kind: "wasm",
        target: "public",
        required: !0,
        defaultPath: Dp,
        packagePath: Fp,
        optionPath: "model.wasmUrl",
        description: "OpenCascade WebAssembly geometry kernel used by the model renderer."
      },
      {
        id: "model-occt-license",
        rendererId: "model",
        kind: "license",
        target: "public",
        required: !0,
        defaultPath: kp,
        packagePath: Cp,
        description: "OpenCascade license notice distributed with the browser geometry kernel."
      },
      {
        id: "model-occt-import-license",
        rendererId: "model",
        kind: "license",
        target: "public",
        required: !0,
        defaultPath: _p,
        packagePath: Rp,
        description: "occt-import-js license notice distributed with the browser geometry kernel."
      }
    ]
  },
  {
    rendererId: "drawing",
    assets: [
      {
        id: "drawio-viewer-script",
        rendererId: "drawing",
        kind: "script",
        target: "public",
        required: !0,
        defaultPath: ol,
        optionPath: "drawing.viewerScriptUrl",
        description: "Official diagrams.net viewer-static.min.js self-hosted for offline Draw.io rendering."
      },
      {
        id: "drawio-offline-assets",
        rendererId: "drawing",
        kind: "directory",
        target: "public",
        required: !0,
        defaultPath: mu,
        description: "Official diagrams.net styles, shapes, stencils, images, mxGraph and math assets for offline rendering."
      }
    ]
  },
  {
    rendererId: "pdf",
    assets: [
      {
        id: "pdf-worker",
        rendererId: "pdf",
        kind: "worker",
        target: "public",
        required: !0,
        defaultPath: tl,
        optionPath: "pdf.workerUrl",
        description: "PDF.js module worker copied into viewer assets for offline PDF rendering."
      },
      {
        id: "pdf-cmaps",
        rendererId: "pdf",
        kind: "directory",
        target: "public",
        required: !0,
        defaultPath: rl,
        optionPath: "pdf.cMapUrl",
        description: "PDF.js packed CMaps used for CJK and embedded text decoding."
      },
      {
        id: "pdf-wasm",
        rendererId: "pdf",
        kind: "wasm-directory",
        target: "public",
        required: !0,
        defaultPath: nl,
        optionPath: "pdf.wasmUrl",
        description: "PDF.js WebAssembly helpers for image decoding and fully self-hosted PDF rendering."
      },
      {
        id: "pdf-standard-fonts",
        rendererId: "pdf",
        kind: "directory",
        target: "public",
        required: !0,
        defaultPath: il,
        optionPath: "pdf.standardFontDataUrl",
        description: "PDF.js standard font data used when PDF files reference base fonts."
      },
      {
        id: "pdf-cjk-font-fallback",
        rendererId: "pdf",
        kind: "directory",
        target: "public",
        required: !0,
        defaultPath: al,
        optionPath: "pdf.cjkFontFallbackPath",
        description: "Self-hosted Noto Sans SC variable font shards used for missing unembedded CJK fonts."
      }
    ]
  },
  {
    rendererId: "archive",
    assets: [
      {
        id: "libarchive-worker",
        rendererId: "archive",
        kind: "worker",
        target: "public",
        required: !0,
        defaultPath: Kd,
        optionPath: "archive.workerUrl",
        description: "libarchive.js module worker used for broad archive format parsing."
      },
      {
        id: "libarchive-wasm",
        rendererId: "archive",
        kind: "wasm",
        target: "public",
        required: !0,
        defaultPath: Zd,
        optionPath: "archive.wasmUrl",
        description: "libarchive.js WebAssembly module expected next to the public worker."
      }
    ]
  },
  {
    rendererId: "cad",
    assets: [
      {
        id: "cad-wasm-directory",
        rendererId: "cad",
        kind: "wasm-directory",
        target: "public",
        required: !0,
        defaultPath: Zt,
        optionPath: "cad.wasmPath",
        description: "@flyfish-dev/cad-viewer WebAssembly directory for DWG/DXF helpers."
      },
      {
        id: "cad-dwg-worker",
        rendererId: "cad",
        kind: "worker",
        target: "public",
        required: !0,
        defaultPath: ll,
        optionPath: "cad.workerUrl",
        description: "DWG worker entry used by @flyfish-dev/cad-viewer."
      },
      {
        id: "cad-dwf-wasm",
        rendererId: "cad",
        kind: "wasm",
        target: "public",
        required: !0,
        defaultPath: cl,
        optionPath: "cad.dwfWasmUrl",
        description: "DWF/DWFx/XPS raster WebAssembly module used by @flyfish-dev/cad-viewer."
      },
      {
        id: "cad-libredwg-script",
        rendererId: "cad",
        kind: "script",
        target: "public",
        required: !0,
        defaultPath: hu,
        description: "LibreDWG JavaScript runtime loaded by the CAD DWG worker for offline parsing."
      },
      {
        id: "cad-libredwg-wasm",
        rendererId: "cad",
        kind: "wasm",
        target: "public",
        required: !0,
        defaultPath: gu,
        description: "LibreDWG WebAssembly runtime loaded by the CAD DWG worker for offline parsing."
      },
      {
        id: "cad-license",
        rendererId: "cad",
        kind: "license",
        target: "public",
        required: !0,
        defaultPath: `${Zt}LICENSE`,
        description: "The installed CAD runtime redistribution license."
      },
      {
        id: "cad-notice",
        rendererId: "cad",
        kind: "license",
        target: "public",
        required: !0,
        defaultPath: `${Zt}NOTICE`,
        description: "The installed CAD runtime third-party attribution notice."
      },
      {
        id: "cad-compat-0-8-0-wasm-directory",
        rendererId: "cad",
        kind: "wasm-directory",
        target: "public",
        required: !0,
        defaultPath: `wasm/cad/${Rr}/`,
        description: "Legacy @flyfish-dev/cad-viewer 0.8.0 directory kept for full-package path compatibility."
      },
      {
        id: "cad-compat-0-8-0-dwg-worker",
        rendererId: "cad",
        kind: "worker",
        target: "public",
        required: !0,
        defaultPath: `wasm/cad/${Rr}/dwg-worker.js`,
        description: "Legacy CAD 0.8.0 DWG worker kept for full-package path compatibility."
      },
      {
        id: "cad-compat-0-8-0-dwf-wasm",
        rendererId: "cad",
        kind: "wasm",
        target: "public",
        required: !0,
        defaultPath: `wasm/cad/${Rr}/dwfv-render.wasm`,
        description: "Legacy CAD 0.8.0 DWF runtime kept for full-package path compatibility."
      },
      {
        id: "cad-compat-0-8-0-libredwg-script",
        rendererId: "cad",
        kind: "script",
        target: "public",
        required: !0,
        defaultPath: `wasm/cad/${Rr}/libredwg-web.js`,
        description: "Legacy CAD 0.8.0 LibreDWG script kept for full-package path compatibility."
      },
      {
        id: "cad-compat-0-8-0-libredwg-wasm",
        rendererId: "cad",
        kind: "wasm",
        target: "public",
        required: !0,
        defaultPath: `wasm/cad/${Rr}/libredwg-web.wasm`,
        description: "Legacy CAD 0.8.0 LibreDWG WebAssembly runtime kept for full-package path compatibility."
      },
      {
        id: "cad-legacy-dwg-worker",
        rendererId: "cad",
        kind: "worker",
        target: "public",
        required: !1,
        defaultPath: "wasm/cad/dwg-worker.js",
        description: "Unversioned compatibility alias for deployments that explicitly configured the former DWG worker path."
      },
      {
        id: "cad-legacy-dwf-wasm",
        rendererId: "cad",
        kind: "wasm",
        target: "public",
        required: !1,
        defaultPath: "wasm/cad/dwfv-render.wasm",
        description: "Unversioned compatibility alias for deployments that explicitly configured the former DWF runtime path."
      },
      {
        id: "cad-legacy-libredwg-script",
        rendererId: "cad",
        kind: "script",
        target: "public",
        required: !1,
        defaultPath: "wasm/cad/libredwg-web.js",
        description: "Unversioned compatibility alias for the former LibreDWG JavaScript runtime path."
      },
      {
        id: "cad-legacy-libredwg-wasm",
        rendererId: "cad",
        kind: "wasm",
        target: "public",
        required: !1,
        defaultPath: "wasm/cad/libredwg-web.wasm",
        description: "Unversioned compatibility alias for the former LibreDWG WebAssembly runtime path."
      }
    ]
  },
  {
    rendererId: "office-word-openxml",
    assets: [
      {
        id: "docx-worker",
        rendererId: "office-word-openxml",
        kind: "worker",
        target: "public",
        required: !1,
        defaultPath: qs,
        optionPath: "docx.workerUrl",
        description: "Optional @file-viewer/docx worker for off-main-thread DOCX ZIP/XML parsing."
      },
      {
        id: "docx-worker-jszip",
        rendererId: "office-word-openxml",
        kind: "script",
        target: "public",
        required: !1,
        defaultPath: Ys,
        optionPath: "docx.workerJsZipUrl",
        description: "JSZip runtime loaded by the @file-viewer/docx worker for fully offline DOCX parsing."
      }
    ]
  },
  {
    rendererId: "office-presentation-binary",
    assets: [
      {
        id: "ppt-module",
        rendererId: "office-presentation-binary",
        kind: "script",
        target: "public",
        required: !0,
        defaultPath: ru,
        optionPath: "presentation.pptModuleUrl",
        description: "Self-hosted TypeScript PPT standalone module for PowerPoint 97–2003 preview."
      },
      {
        id: "ppt-worker",
        rendererId: "office-presentation-binary",
        kind: "worker",
        target: "public",
        required: !0,
        defaultPath: nu,
        optionPath: "presentation.pptWorkerUrl",
        description: "TypeScript PPT parsing Worker; layout and Canvas rendering use the main thread."
      },
      {
        id: "ppt-runtime-dist",
        rendererId: "office-presentation-binary",
        kind: "directory",
        target: "public",
        required: !0,
        defaultPath: `${Gt}/dist`,
        description: "Unmodified compiled JavaScript and declarations from the installed PPT package."
      },
      {
        id: "ppt-runtime-manifest",
        rendererId: "office-presentation-binary",
        kind: "metadata",
        target: "public",
        required: !0,
        defaultPath: `${Gt}/dist/manifest.json`,
        description: "Integrity and edition metadata for the official binary-PPT runtime."
      },
      {
        id: "ppt-runtime-package",
        rendererId: "office-presentation-binary",
        kind: "metadata",
        target: "public",
        required: !0,
        defaultPath: `${Gt}/package.json`,
        description: "Package identity metadata for the official binary-PPT runtime."
      },
      {
        id: "ppt-runtime-readme",
        rendererId: "office-presentation-binary",
        kind: "metadata",
        target: "public",
        required: !0,
        defaultPath: `${Gt}/README.md`,
        description: "Usage and supported-format limits shipped with the PPT runtime."
      },
      {
        id: "ppt-runtime-license",
        rendererId: "office-presentation-binary",
        kind: "license",
        target: "public",
        required: !0,
        defaultPath: `${Gt}/LICENSE`,
        description: "License shipped by the independently versioned @file-viewer/ppt package."
      },
      {
        id: "ppt-runtime-notice",
        rendererId: "office-presentation-binary",
        kind: "license",
        target: "public",
        required: !0,
        defaultPath: `${Gt}/NOTICE.md`,
        description: "Notices shipped by the independently versioned @file-viewer/ppt package."
      }
    ]
  },
  {
    rendererId: "office-presentation",
    assets: [
      {
        id: "pptx-worker",
        rendererId: "office-presentation",
        kind: "worker",
        target: "public",
        required: !1,
        defaultPath: Qs,
        optionPath: "presentation.workerUrl",
        description: "Optional @file-viewer/pptx worker for stable PPTX parsing in IIFE, CDN, and offline deployments."
      }
    ]
  },
  {
    rendererId: "spreadsheet-openxml",
    assets: [
      {
        id: "spreadsheet-worker",
        rendererId: "spreadsheet-openxml",
        kind: "worker",
        target: "public",
        required: !1,
        defaultPath: el,
        optionPath: "spreadsheet.workerUrl",
        description: "Optional Spreadsheet worker for off-main-thread styled-exceljs workbook parsing."
      }
    ]
  },
  ...["apple-pages", "apple-numbers", "apple-keynote"].map((e) => ({
    rendererId: e,
    assets: [
      {
        id: `${e}-iwork-worker`,
        rendererId: e,
        kind: "worker",
        target: "public",
        required: !0,
        defaultPath: iu,
        packagePath: au,
        optionPath: "iwork.workerUrl",
        description: "Module Worker for bounded ZIP, Snappy, IWA/Protobuf and iWork 09 XML/APXL parsing."
      }
    ]
  })),
  {
    rendererId: "office-hangul",
    assets: [
      {
        id: "hangul-worker",
        rendererId: "office-hangul",
        kind: "worker",
        target: "public",
        required: !0,
        defaultPath: ou,
        packagePath: su,
        optionPath: "hangul.workerUrl",
        description: "Module Worker for bounded HWP v5 CFB and HWPX ZIP/XML parsing."
      }
    ]
  },
  {
    rendererId: "office-wordperfect",
    assets: [
      {
        id: "wordperfect-worker",
        rendererId: "office-wordperfect",
        kind: "worker",
        target: "public",
        required: !0,
        defaultPath: lu,
        packagePath: cu,
        optionPath: "wordPerfect.workerUrl",
        description: "Module Worker for bounded WordPerfect signature detection and parsing."
      },
      {
        id: "wordperfect-libwpd-wasm",
        rendererId: "office-wordperfect",
        kind: "wasm",
        target: "public",
        required: !0,
        defaultPath: du,
        packagePath: uu,
        optionPath: "wordPerfect.wasmUrl",
        description: "MPL-2.0 libwpd/librevenge WebAssembly parser lazy-loaded by the WordPerfect Worker."
      },
      {
        id: "wordperfect-libwpd-module",
        rendererId: "office-wordperfect",
        kind: "script",
        target: "public",
        required: !0,
        defaultPath: pu,
        packagePath: fu,
        description: "Emscripten ES module loader for the MPL-2.0 libwpd/librevenge WebAssembly runtime."
      },
      {
        id: "wordperfect-third-party-notices",
        rendererId: "office-wordperfect",
        kind: "license",
        target: "public",
        required: !0,
        defaultPath: "vendor/wordperfect/THIRD_PARTY_NOTICES.md",
        packagePath: "@file-viewer/renderer-wordperfect/third-party-notices",
        description: "Matching source availability and third-party notices for the WordPerfect native runtime."
      },
      {
        id: "wordperfect-native-licenses",
        rendererId: "office-wordperfect",
        kind: "directory",
        target: "public",
        required: !0,
        defaultPath: "vendor/wordperfect/licenses",
        description: "Complete parser and linked toolchain licenses and native provenance."
      }
    ]
  },
  {
    rendererId: "typst",
    assets: [
      {
        id: "typst-native-third-party-licenses",
        rendererId: "typst",
        kind: "license",
        target: "public",
        required: !0,
        defaultPath: "wasm/typst/NATIVE_THIRD_PARTY_LICENSES.json",
        packagePath: "@file-viewer/renderer-typst/native-third-party-licenses",
        description: "Complete collected native dependency license texts and matching Typst WASM provenance."
      },
      {
        id: "typst-compiler-wasm",
        rendererId: "typst",
        kind: "wasm",
        target: "public",
        required: !0,
        defaultPath: bu,
        packagePath: yu,
        optionPath: "typst.compilerWasmUrl",
        description: "Typst compiler WebAssembly module copied to the public assets directory."
      },
      {
        id: "typst-renderer-wasm",
        rendererId: "typst",
        kind: "wasm",
        target: "public",
        required: !0,
        defaultPath: wu,
        packagePath: Eu,
        optionPath: "typst.rendererWasmUrl",
        description: "Typst SVG renderer WebAssembly module copied to the public assets directory."
      },
      {
        id: "typst-font-assets",
        rendererId: "typst",
        kind: "directory",
        target: "public",
        required: !0,
        defaultPath: vu,
        optionPath: "typst.fontAssetsUrl",
        description: "Self-hosted default Typst text fonts used by typst.ts without public CDN requests."
      }
    ]
  },
  {
    rendererId: "illustrator-pdf-design",
    assets: [
      ...Pt("illustrator-pdf-design"),
      {
        id: "illustrator-pgf-license",
        rendererId: "illustrator-pdf-design",
        kind: "license",
        target: "public",
        required: !0,
        defaultPath: Iu,
        packagePath: Au,
        description: "illustrator-pgf MIT license text for the bundled native Illustrator Worker."
      },
      {
        id: "illustrator-pgf-worker",
        rendererId: "illustrator-pdf-design",
        kind: "worker",
        target: "public",
        required: !0,
        defaultPath: Pu,
        packagePath: Tu,
        optionPath: "design.illustratorWorkerUrl",
        description: "Terminable module Worker for bounded native Illustrator PGF/private-source parsing and Canvas rendering."
      },
      {
        id: "illustrator-zstd-license",
        rendererId: "illustrator-pdf-design",
        kind: "license",
        target: "public",
        required: !0,
        defaultPath: Du,
        packagePath: ku,
        description: "fzstd MIT license text for the bounded streaming zstd decoder bundled into the Illustrator Worker."
      }
    ]
  },
  {
    rendererId: "photoshop-design",
    assets: [
      ...Pt("photoshop-design"),
      ...oo("photoshop-design", !0),
      {
        id: "photoshop-design-worker",
        rendererId: "photoshop-design",
        kind: "worker",
        target: "public",
        required: !0,
        defaultPath: _u,
        packagePath: Lu,
        optionPath: "design.workerUrl",
        description: "Module Worker for bounded PSD/PSB parsing and composite/layer pixel synthesis."
      }
    ]
  },
  {
    rendererId: "photoshop-resource-design",
    assets: [
      ...Pt("photoshop-resource-design"),
      ...oo("photoshop-resource-design"),
      {
        id: "photoshop-resource-worker",
        rendererId: "photoshop-resource-design",
        kind: "worker",
        target: "public",
        required: !0,
        defaultPath: Fu,
        packagePath: Cu,
        optionPath: "design.adobeResourceWorkerUrl",
        description: "Module Worker for bounded Photoshop ABR, CSH, PAT, GRD, and ASL resource parsing."
      }
    ]
  },
  {
    rendererId: "adobe-palette-design",
    assets: [
      ...Pt("adobe-palette-design", !0),
      {
        id: "adobe-palette-container-worker",
        rendererId: "adobe-palette-design",
        kind: "worker",
        target: "public",
        required: !0,
        defaultPath: Mr,
        packagePath: Or,
        optionPath: "design.containerWorkerUrl",
        description: "Terminable module Worker for bounded ASE and ACO palette parsing."
      }
    ]
  },
  {
    rendererId: "indesign-exchange-design",
    assets: [
      ...Pt("indesign-exchange-design", !0),
      {
        id: "indesign-exchange-container-worker",
        rendererId: "indesign-exchange-design",
        kind: "worker",
        target: "public",
        required: !0,
        defaultPath: Mr,
        packagePath: Or,
        optionPath: "design.containerWorkerUrl",
        description: "Terminable module Worker for bounded ICML, IDMS, and legacy INX parsing and layout-fragment reconstruction."
      }
    ]
  },
  {
    rendererId: "adobe-animate-xfl-design",
    assets: [
      ...Pt("adobe-animate-xfl-design", !0),
      {
        id: "adobe-animate-xfl-container-worker",
        rendererId: "adobe-animate-xfl-design",
        kind: "worker",
        target: "public",
        required: !0,
        defaultPath: Mr,
        packagePath: Or,
        optionPath: "design.containerWorkerUrl",
        description: "Terminable module Worker for bounded modern ZIP/XFL-based Animate FLA parsing and first-frame reconstruction."
      }
    ]
  },
  {
    rendererId: "adobe-xd-design",
    assets: [
      ...Pt("adobe-xd-design", !0),
      {
        id: "adobe-xd-container-worker",
        rendererId: "adobe-xd-design",
        kind: "worker",
        target: "public",
        required: !0,
        defaultPath: Mr,
        packagePath: Or,
        optionPath: "design.containerWorkerUrl",
        description: "Terminable module Worker for bounded XD package parsing and saved-preview extraction."
      }
    ]
  },
  {
    rendererId: "indesign-native-design",
    assets: [
      ...Pt("indesign-native-design", !0),
      {
        id: "indesign-native-container-worker",
        rendererId: "indesign-native-design",
        kind: "worker",
        target: "public",
        required: !0,
        defaultPath: Mr,
        packagePath: Or,
        optionPath: "design.containerWorkerUrl",
        description: "Terminable module Worker for bounded native INDD and INDT parsing."
      }
    ]
  },
  {
    rendererId: "postscript-design",
    assets: [
      ...Pt("postscript-design"),
      {
        id: "postscript-design-worker",
        rendererId: "postscript-design",
        kind: "worker",
        target: "public",
        required: !0,
        defaultPath: Ru,
        packagePath: Mu,
        optionPath: "design.postscriptWorkerUrl",
        description: "Terminable module Worker for bounded EPS/PostScript execution and page rasterization."
      },
      {
        id: "postscript-design-wasm",
        rendererId: "postscript-design",
        kind: "wasm",
        target: "public",
        required: !0,
        defaultPath: Ou,
        packagePath: Wu,
        optionPath: "design.postscriptWasmUrl",
        description: "Unpatched Stet WebAssembly interpreter with URW Base35 OFL fonts and the CC0 Compact ICC CMYK profile."
      },
      {
        id: "postscript-design-license-stet-apache",
        rendererId: "postscript-design",
        kind: "license",
        target: "public",
        required: !0,
        defaultPath: Nu,
        packagePath: Bu,
        description: "Stet Apache-2.0 license text."
      },
      {
        id: "postscript-design-license-stet-mit",
        rendererId: "postscript-design",
        kind: "license",
        target: "public",
        required: !0,
        defaultPath: Vu,
        packagePath: Uu,
        description: "Stet MIT license text."
      },
      {
        id: "postscript-design-license-urw-ofl",
        rendererId: "postscript-design",
        kind: "license",
        target: "public",
        required: !0,
        defaultPath: zu,
        packagePath: Gu,
        description: "URW Base35 font provenance, copyright notices and complete SIL OFL 1.1 text."
      },
      {
        id: "postscript-design-license-cmyk-provenance",
        rendererId: "postscript-design",
        kind: "license",
        target: "public",
        required: !0,
        defaultPath: Hu,
        packagePath: $u,
        description: "Provenance of the CC0 Compact ICC CMYK profile embedded by Stet."
      },
      {
        id: "postscript-design-license-cc0",
        rendererId: "postscript-design",
        kind: "license",
        target: "public",
        required: !0,
        defaultPath: ju,
        packagePath: Xu,
        description: "Complete CC0 1.0 legal text for the embedded CMYK profile."
      },
      {
        id: "postscript-design-license-native-dependencies",
        rendererId: "postscript-design",
        kind: "license",
        target: "public",
        required: !0,
        defaultPath: Ku,
        packagePath: Zu,
        description: "Exact locked Rust dependency legal materials and original standard-library grants, bound to the Stet WASM hash."
      },
      {
        id: "postscript-design-license-carlito-ofl",
        rendererId: "postscript-design",
        kind: "license",
        target: "public",
        required: !0,
        defaultPath: qu,
        packagePath: Yu,
        description: "Carlito SIL Open Font License 1.1 text."
      },
      {
        id: "postscript-design-license-tinos-ofl",
        rendererId: "postscript-design",
        kind: "license",
        target: "public",
        required: !0,
        defaultPath: Ju,
        packagePath: Qu,
        description: "Tinos SIL Open Font License 1.1 text."
      },
      {
        id: "postscript-design-license-cousine-ofl",
        rendererId: "postscript-design",
        kind: "license",
        target: "public",
        required: !0,
        defaultPath: ep,
        packagePath: tp,
        description: "Cousine SIL Open Font License 1.1 text."
      },
      {
        id: "postscript-design-license-noto-symbols-ofl",
        rendererId: "postscript-design",
        kind: "license",
        target: "public",
        required: !0,
        defaultPath: rp,
        packagePath: np,
        description: "Noto Sans Symbols 2 SIL Open Font License 1.1 text."
      }
    ]
  },
  {
    rendererId: "indesign-idml-design",
    assets: [
      ...Pt("indesign-idml-design"),
      {
        id: "indesign-idml-native-third-party-licenses",
        rendererId: "indesign-idml-design",
        kind: "license",
        target: "public",
        required: !0,
        defaultPath: "vendor/design/Introspect_NATIVE_THIRD_PARTY_LICENSES.json",
        packagePath: "@file-viewer/renderer-design/licenses/Introspect_NATIVE_THIRD_PARTY_LICENSES.json",
        description: "Complete collected native dependency license texts and matching Introspect WASM provenance."
      },
      {
        id: "indesign-idml-worker",
        rendererId: "indesign-idml-design",
        kind: "worker",
        target: "public",
        required: !0,
        defaultPath: ip,
        packagePath: ap,
        optionPath: "design.idmlWorkerUrl",
        description: "Module Worker that validates IDML packages and renders pages outside the UI thread."
      },
      {
        id: "indesign-idml-wasm",
        rendererId: "indesign-idml-design",
        kind: "wasm",
        target: "public",
        required: !0,
        defaultPath: op,
        packagePath: sp,
        optionPath: "design.idmlWasmUrl",
        description: "Self-hosted @paged-media/introspect-wasm CPU renderer used by the IDML Worker."
      },
      {
        id: "indesign-idml-license",
        rendererId: "indesign-idml-design",
        kind: "license",
        target: "public",
        required: !0,
        defaultPath: lp,
        packagePath: cp,
        description: "MPL-2.0 license text distributed with the IDML WebAssembly engine."
      }
    ]
  },
  {
    rendererId: "data-asset",
    assets: [
      {
        id: "data-sql-wasm",
        rendererId: "data-asset",
        kind: "wasm",
        target: "public",
        required: !1,
        defaultPath: xu,
        packagePath: Su,
        optionPath: "data.sqlWasmUrl",
        description: "sql.js WebAssembly module copied to the public assets directory for SQLite previews."
      }
    ]
  }
], ul = "file:///", tt = (e, t, r = {}) => {
  const n = e ? String(e) : t, i = r.documentBaseUrl || ul, a = !e && Ot !== qn ? Ot : void 0, o = r.baseUrl || a, s = o ? o.endsWith("/") ? o : `${o}/` : i, c = o ? new URL(s, i).href : s, l = new URL(n, c).href;
  return r.trimTrailingSlash ? l.replace(/\/+$/, "") : l;
}, Sy = (e, t) => {
  const r = tt(e?.workerUrl, ll, { documentBaseUrl: t }), n = tt(e?.dwfWasmUrl, cl, { documentBaseUrl: t }), i = (a, o) => {
    if (o)
      return a;
    const s = a.includes("?") ? "&" : "?";
    return `${a}${s}file-viewer-cad=${encodeURIComponent(sl)}`;
  };
  return {
    wasmPath: tt(e?.wasmPath, Zt, {
      documentBaseUrl: t,
      trimTrailingSlash: !0
    }),
    workerUrl: i(r, !!e?.workerUrl),
    dwfWasmUrl: i(n, !!e?.dwfWasmUrl)
  };
}, Py = (e, t) => {
  const r = e?.assetBaseUrl ? String(e.assetBaseUrl) : "", n = r ? new URL(r.endsWith("/") ? r : `${r}/`, t || ul).href : t;
  return {
    workerUrl: tt(e?.workerUrl, tl, {
      documentBaseUrl: n
    }),
    cMapUrl: tt(e?.cMapUrl, rl, {
      documentBaseUrl: n
    }),
    wasmUrl: tt(e?.wasmUrl, nl, {
      documentBaseUrl: n
    }),
    standardFontDataUrl: tt(e?.standardFontDataUrl, il, { documentBaseUrl: n }),
    cjkFontFallbackPath: tt(e?.cjkFontFallbackPath, al, { documentBaseUrl: n })
  };
}, Ty = (e, t) => tt(e?.viewerScriptUrl, ol, { documentBaseUrl: t }), Iy = (e, t) => {
  const r = tt(e?.workerUrl, qs, {
    documentBaseUrl: t
  });
  if (e?.workerUrl)
    return r;
  const n = r.includes("?") ? "&" : "?";
  return `${r}${n}file-viewer-docx=${encodeURIComponent(Js)}`;
}, Ay = (e, t) => {
  const r = tt(e?.workerJsZipUrl, Ys, { documentBaseUrl: t });
  if (e?.workerJsZipUrl)
    return r;
  const n = r.includes("?") ? "&" : "?";
  return `${r}${n}file-viewer-docx=${encodeURIComponent(Js)}`;
}, Dy = (e, t) => {
  const r = tt(e?.workerUrl, el, {
    documentBaseUrl: t
  });
  if (e?.workerUrl)
    return r;
  const n = r.includes("?") ? "&" : "?";
  return `${r}${n}file-viewer-xlsx=2`;
}, ky = (e, t) => tt(e?.workerUrl, Qs, {
  documentBaseUrl: t
}), Vp = (e) => Bp.find((t) => t.rendererId === e) || null, wt = [
  {
    id: "office-word-openxml",
    label: "Word OpenXML",
    category: "office",
    extensions: [
      "docx",
      "docm",
      "dotx",
      "dotm"
    ],
    async: !0,
    supportLevel: "high-fidelity",
    status: "stable",
    packageName: "@file-viewer/renderer-word",
    presets: [
      "standard",
      "office",
      "all"
    ],
    containerVersions: [
      "OOXML Transitional",
      "OOXML Strict"
    ],
    knownLimits: [
      "VBA is never executed"
    ],
    capabilities: {
      download: !0,
      print: "adapter",
      exportHtml: "adapter",
      zoom: "provider",
      search: !0
    }
  },
  {
    id: "office-word-binary",
    label: "Word Binary",
    category: "office",
    extensions: [
      "doc",
      "dot"
    ],
    async: !0,
    supportLevel: "structured",
    status: "stable",
    packageName: "@file-viewer/renderer-word",
    presets: [
      "standard",
      "office",
      "all"
    ],
    containerVersions: [
      "Word 97-2003 Binary"
    ],
    knownLimits: [
      "Macros are never executed"
    ],
    capabilities: {
      download: !0,
      print: "adapter",
      exportHtml: "adapter",
      zoom: "provider",
      search: !0
    }
  },
  {
    id: "office-presentation-binary",
    label: "PowerPoint 97–2003",
    category: "office",
    extensions: [
      "ppt",
      "pot"
    ],
    async: !0,
    supportLevel: "structured",
    status: "stable",
    packageName: "@file-viewer/renderer-ppt",
    presets: [
      "office",
      "all"
    ],
    containerVersions: [
      "PowerPoint 97-2003 Binary"
    ],
    knownLimits: [
      "Host fonts and complex effects can differ from PowerPoint",
      "Macros are never executed"
    ],
    capabilities: {
      download: !0,
      print: "adapter",
      exportHtml: "adapter",
      zoom: "provider",
      search: !1
    }
  },
  {
    id: "office-presentation",
    label: "PowerPoint OpenXML",
    category: "office",
    extensions: [
      "pptx",
      "pptm",
      "potx",
      "potm",
      "ppsx",
      "ppsm"
    ],
    async: !0,
    supportLevel: "high-fidelity",
    status: "stable",
    packageName: "@file-viewer/renderer-pptx",
    presets: [
      "standard",
      "office",
      "all"
    ],
    containerVersions: [
      "OOXML Transitional",
      "OOXML Strict"
    ],
    knownLimits: [
      "Macros and external programs are never executed"
    ],
    capabilities: {
      download: !0,
      print: !0,
      exportHtml: !0,
      zoom: "provider",
      search: !0
    }
  },
  {
    id: "open-document",
    label: "Open Document",
    category: "office",
    extensions: [
      "rtf",
      "odt",
      "odp"
    ],
    async: !0,
    supportLevel: "structured",
    status: "stable",
    packageName: "@file-viewer/renderer-word",
    presets: [
      "standard",
      "office",
      "all"
    ],
    containerVersions: [
      "RTF",
      "OpenDocument"
    ],
    knownLimits: [],
    capabilities: {
      download: !0,
      print: !0,
      exportHtml: !0,
      zoom: "provider",
      search: !0
    }
  },
  {
    id: "spreadsheet-openxml",
    label: "Spreadsheet",
    category: "office",
    extensions: [
      "xlsx",
      "xltx",
      "xlsm",
      "xlsb",
      "xls",
      "xlt",
      "xla",
      "xlam",
      "xltm",
      "csv",
      "tsv",
      "ods",
      "fods"
    ],
    async: !0,
    supportLevel: "structured",
    status: "stable",
    packageName: "@file-viewer/renderer-spreadsheet",
    presets: [
      "standard",
      "office",
      "all"
    ],
    containerVersions: [
      "OOXML",
      "BIFF",
      "OpenDocument",
      "Delimited text"
    ],
    knownLimits: [
      "VBA and add-in code are never executed",
      "Formula results are read from the saved workbook cache",
      "Password preview supports OOXML Agile and Standard AES, BIFF8 RC4 CryptoAPI and ASCII-password XOR"
    ],
    capabilities: {
      download: !0,
      print: !1,
      exportHtml: !1,
      zoom: "provider",
      search: !0
    }
  },
  {
    id: "apple-pages",
    label: "Apple Pages",
    category: "office",
    extensions: [
      "pages"
    ],
    async: !0,
    supportLevel: "high-fidelity",
    status: "stable",
    packageName: "@file-viewer/renderer-iwork",
    presets: [
      "office",
      "all"
    ],
    containerVersions: [
      "iWork '09 index.xml(.gz)",
      "iWork 2013+ IWA"
    ],
    knownLimits: [
      "Static preview only",
      "Encrypted iwpv2 files are detected but not decrypted"
    ],
    capabilities: {
      download: !0,
      print: "adapter",
      exportHtml: "adapter",
      zoom: "provider",
      search: !0
    }
  },
  {
    id: "apple-numbers",
    label: "Apple Numbers",
    category: "office",
    extensions: [
      "numbers"
    ],
    async: !0,
    supportLevel: "high-fidelity",
    status: "stable",
    packageName: "@file-viewer/renderer-iwork",
    presets: [
      "office",
      "all"
    ],
    containerVersions: [
      "iWork '09 index.xml",
      "iWork 2013+ IWA"
    ],
    knownLimits: [
      "Formula results are read from the saved document cache",
      "Encrypted iwpv2 files are detected but not decrypted"
    ],
    capabilities: {
      download: !0,
      print: "adapter",
      exportHtml: "adapter",
      zoom: "provider",
      search: !0
    }
  },
  {
    id: "apple-keynote",
    label: "Apple Keynote",
    category: "office",
    extensions: [
      "key"
    ],
    async: !0,
    supportLevel: "high-fidelity",
    status: "stable",
    packageName: "@file-viewer/renderer-iwork",
    presets: [
      "office",
      "all"
    ],
    containerVersions: [
      "iWork '09 index.apxl",
      "iWork 2013+ IWA"
    ],
    knownLimits: [
      "Animations, transitions and video playback are not executed",
      "Encrypted iwpv2 files are detected but not decrypted"
    ],
    capabilities: {
      download: !0,
      print: "adapter",
      exportHtml: "adapter",
      zoom: "provider",
      search: !0
    }
  },
  {
    id: "office-wordperfect",
    label: "WordPerfect",
    category: "office",
    extensions: [
      "wpd",
      "wp",
      "wp5",
      "wp6"
    ],
    async: !0,
    supportLevel: "structured",
    status: "stable",
    packageName: "@file-viewer/renderer-wordperfect",
    presets: [
      "office",
      "all"
    ],
    containerVersions: [
      "WordPerfect 4.2",
      "WordPerfect 5.x",
      "WordPerfect 6+"
    ],
    knownLimits: [
      "Macros are never executed",
      ".wp5 and .wp6 are routing aliases for genuine WP5/WP6 payloads, not separate container formats",
      "Pagination and unsupported embedded objects are presented as structured static preview"
    ],
    capabilities: {
      download: !0,
      print: "adapter",
      exportHtml: "adapter",
      zoom: "provider",
      search: !0
    }
  },
  {
    id: "spreadsheet-dbf",
    label: "dBASE Table",
    category: "office",
    extensions: [
      "dbf"
    ],
    async: !0,
    supportLevel: "structured",
    status: "stable",
    packageName: "@file-viewer/renderer-spreadsheet",
    presets: [
      "standard",
      "office",
      "all"
    ],
    containerVersions: [
      "dBASE III/IV",
      "Visual FoxPro"
    ],
    knownLimits: [
      "Missing DBT/FPT memo sidecars are reported as incomplete"
    ],
    capabilities: {
      download: !0,
      print: !1,
      exportHtml: !1,
      zoom: "provider",
      search: !0
    }
  },
  {
    id: "pdf",
    label: "PDF",
    category: "document",
    extensions: [
      "pdf"
    ],
    async: !0,
    supportLevel: "high-fidelity",
    status: "stable",
    packageName: "@file-viewer/renderer-pdf",
    presets: [
      "standard",
      "office",
      "all"
    ],
    containerVersions: [
      "PDF"
    ],
    knownLimits: [],
    capabilities: {
      download: !0,
      print: "adapter",
      exportHtml: "adapter",
      zoom: "provider",
      search: "provider"
    }
  },
  {
    id: "ofd",
    label: "OFD",
    category: "document",
    extensions: [
      "ofd"
    ],
    async: !0,
    supportLevel: "structured",
    status: "stable",
    packageName: "@file-viewer/renderer-ofd",
    presets: [
      "standard",
      "office",
      "all"
    ],
    containerVersions: [
      "OFD"
    ],
    knownLimits: [],
    capabilities: {
      download: !0,
      print: !0,
      exportHtml: !0,
      zoom: "provider",
      search: !0
    }
  },
  {
    id: "office-hangul",
    label: "Hancom Hangul",
    category: "office",
    extensions: [
      "hwp",
      "hwpx"
    ],
    async: !0,
    supportLevel: "structured",
    status: "stable",
    packageName: "@file-viewer/renderer-hangul",
    presets: [
      "office",
      "all"
    ],
    containerVersions: [
      "HWP v5 CFB",
      "HWPX ZIP/XML"
    ],
    knownLimits: [
      "Encrypted, DRM-protected and distribution documents are detected but not decrypted",
      "Charts, OLE objects and advanced drawing effects remain limited in the static structured preview",
      "HWP v5 pagination is approximated when the binary producer omits usable page geometry"
    ],
    capabilities: {
      download: !0,
      print: "adapter",
      exportHtml: "adapter",
      zoom: "provider",
      search: !0
    }
  },
  {
    id: "typst",
    label: "Typst",
    category: "document",
    extensions: [
      "typ",
      "typst"
    ],
    async: !0,
    supportLevel: "high-fidelity",
    status: "stable",
    packageName: "@file-viewer/renderer-typst",
    presets: [
      "all"
    ],
    containerVersions: [
      "Typst source"
    ],
    knownLimits: [],
    capabilities: {
      download: !0,
      print: "adapter",
      exportHtml: "adapter",
      zoom: "provider",
      search: !0
    }
  },
  {
    id: "archive",
    label: "Archive",
    category: "archive",
    extensions: [
      "zip",
      "zipx",
      "7z",
      "rar",
      "tar",
      "gz",
      "gzip",
      "tgz",
      "bz2",
      "bzip2",
      "tbz",
      "tbz2",
      "xz",
      "txz",
      "lzma",
      "zst",
      "tzst",
      "cab",
      "ar",
      "cpio",
      "iso",
      "xar",
      "lha",
      "lzh",
      "jar",
      "war",
      "ear",
      "apk",
      "cbz",
      "cbr"
    ],
    async: !0,
    supportLevel: "structured",
    status: "stable",
    packageName: "@file-viewer/renderer-archive",
    presets: [
      "standard",
      "all"
    ],
    containerVersions: [
      "libarchive-supported containers"
    ],
    knownLimits: [],
    capabilities: {
      download: !0,
      print: !1,
      exportHtml: !1,
      zoom: !1,
      search: !0
    }
  },
  {
    id: "chm",
    label: "Compiled HTML Help",
    category: "ebook",
    extensions: [
      "chm"
    ],
    async: !0,
    supportLevel: "structured",
    status: "stable",
    packageName: "@file-viewer/renderer-chm",
    presets: [
      "all"
    ],
    containerVersions: [
      "Microsoft HTML Help ITSF v2/v3",
      "LZX MSCompressed and uncompressed content"
    ],
    knownLimits: [
      "ActiveX, Shortcut/WinHelp commands, scripts and external network resources are intentionally blocked",
      "Merged help collections require each referenced CHM file to be opened separately"
    ],
    capabilities: {
      download: !0,
      print: "adapter",
      exportHtml: "adapter",
      zoom: !1,
      search: !0
    }
  },
  {
    id: "email",
    label: "Email",
    category: "email",
    extensions: [
      "eml",
      "msg",
      "mbox"
    ],
    async: !0,
    supportLevel: "structured",
    status: "stable",
    packageName: "@file-viewer/renderer-email",
    presets: [
      "standard",
      "all"
    ],
    containerVersions: [
      "MIME",
      "Outlook MSG",
      "mbox"
    ],
    knownLimits: [],
    capabilities: {
      download: !0,
      print: !1,
      exportHtml: !0,
      zoom: !1,
      search: !0
    }
  },
  {
    id: "eda",
    label: "EDA",
    category: "eda",
    extensions: [
      "olb",
      "dra",
      "gds",
      "oas",
      "oasis",
      "gbr",
      "ger",
      "gerber",
      "gtl",
      "gbl",
      "gts",
      "gbs",
      "gto",
      "gbo",
      "gtp",
      "gbp",
      "gm1",
      "gml",
      "gko",
      "gta",
      "gba",
      "gdl",
      "gdd",
      "drl",
      "xln",
      "exc",
      "ncd",
      "xnc",
      "excellon",
      "gcode",
      "nc",
      "ngc",
      "tap",
      "cnc",
      "gco",
      "ncl"
    ],
    async: !0,
    supportLevel: "structured",
    status: "stable",
    packageName: "@file-viewer/renderer-eda",
    presets: [
      "engineering",
      "all"
    ],
    containerVersions: [
      "OrCAD",
      "GDSII",
      "OASIS",
      "Gerber RS-274X/X2",
      "Excellon/XNC",
      "G-code"
    ],
    knownLimits: [
      "Visual inspection only. No controller emulation or fabrication checks."
    ],
    capabilities: {
      download: !0,
      print: !0,
      exportHtml: !0,
      zoom: !1,
      search: !0
    }
  },
  {
    id: "cad",
    label: "CAD",
    category: "cad",
    extensions: [
      "dxf",
      "dwg",
      "dwf",
      "dwfx",
      "xps"
    ],
    async: !0,
    supportLevel: "high-fidelity",
    status: "stable",
    packageName: "@file-viewer/renderer-cad",
    presets: [
      "engineering",
      "all"
    ],
    containerVersions: [
      "DWG",
      "DXF",
      "DWF",
      "DWFX/XPS"
    ],
    knownLimits: [],
    capabilities: {
      download: !0,
      print: !0,
      exportHtml: !0,
      zoom: "provider",
      search: !1
    }
  },
  {
    id: "model",
    label: "3D Model",
    category: "model",
    extensions: [
      "glb",
      "gltf",
      "obj",
      "stl",
      "ply",
      "fbx",
      "dae",
      "3ds",
      "3mf",
      "amf",
      "usd",
      "usda",
      "usdc",
      "usdz",
      "kmz",
      "step",
      "stp",
      "iges",
      "igs",
      "ifc",
      "3dm",
      "brep",
      "pcd",
      "wrl",
      "vrml",
      "xyz",
      "vtk",
      "vtp"
    ],
    async: !0,
    supportLevel: "structured",
    status: "stable",
    packageName: "@file-viewer/renderer-3d",
    presets: [
      "engineering",
      "all"
    ],
    containerVersions: [
      "Mesh",
      "CAD exchange",
      "scene"
    ],
    knownLimits: [],
    capabilities: {
      download: !0,
      print: !1,
      exportHtml: !1,
      zoom: "provider",
      search: !1
    }
  },
  {
    id: "geo",
    label: "Geospatial",
    category: "geo",
    extensions: [
      "geojson",
      "kml",
      "gpx",
      "shp"
    ],
    async: !0,
    supportLevel: "structured",
    status: "stable",
    packageName: "@file-viewer/renderer-geo",
    presets: [
      "engineering",
      "all"
    ],
    containerVersions: [
      "GeoJSON",
      "KML",
      "GPX",
      "Shapefile"
    ],
    knownLimits: [],
    capabilities: {
      download: !0,
      print: !0,
      exportHtml: !0,
      zoom: "provider",
      search: !0
    }
  },
  {
    id: "drawing",
    label: "Drawing",
    category: "drawing",
    extensions: [
      "excalidraw",
      "drawio",
      "dio",
      "mermaid",
      "mmd",
      "plantuml",
      "puml"
    ],
    async: !0,
    supportLevel: "structured",
    status: "stable",
    packageName: "@file-viewer/renderer-drawing",
    presets: [
      "all"
    ],
    containerVersions: [
      "Draw.io",
      "Excalidraw",
      "Mermaid",
      "PlantUML"
    ],
    knownLimits: [],
    capabilities: {
      download: !0,
      print: !0,
      exportHtml: !0,
      zoom: "provider",
      search: !0
    }
  },
  {
    id: "bpmn",
    label: "BPMN 2.0",
    category: "drawing",
    extensions: [
      "bpmn"
    ],
    async: !0,
    supportLevel: "structured",
    status: "experimental",
    packageName: "@file-viewer/renderer-drawing",
    presets: [],
    containerVersions: [
      "BPMN 2.0 XML with BPMN DI"
    ],
    knownLimits: [
      "Explicit opt-in with bpmn-js",
      "Diagram preview requires BPMN DI layout; source remains available without it",
      "Read-only preview; process scripts are never executed",
      "The bpmn.io watermark is retained under the upstream license"
    ],
    capabilities: {
      download: !0,
      print: !1,
      exportHtml: !1,
      zoom: "provider",
      search: !1
    }
  },
  {
    id: "mindmap",
    label: "Mind Map",
    category: "mindmap",
    extensions: [
      "xmind"
    ],
    async: !0,
    supportLevel: "structured",
    status: "stable",
    packageName: "@file-viewer/renderer-mindmap",
    presets: [
      "all"
    ],
    containerVersions: [
      "XMind"
    ],
    knownLimits: [],
    capabilities: {
      download: !0,
      print: !0,
      exportHtml: !0,
      zoom: "provider",
      search: !0
    }
  },
  {
    id: "epub",
    label: "EPUB",
    category: "ebook",
    extensions: [
      "epub"
    ],
    async: !0,
    supportLevel: "high-fidelity",
    status: "stable",
    packageName: "@file-viewer/renderer-epub",
    presets: [
      "all"
    ],
    containerVersions: [
      "EPUB 2",
      "EPUB 3"
    ],
    knownLimits: [],
    capabilities: {
      download: !0,
      print: !1,
      exportHtml: !0,
      zoom: !1,
      search: "provider"
    }
  },
  {
    id: "ebook-fb2",
    label: "FictionBook",
    category: "ebook",
    extensions: [
      "fb2"
    ],
    async: !0,
    supportLevel: "structured",
    status: "stable",
    packageName: "@file-viewer/renderer-epub",
    presets: [
      "all"
    ],
    containerVersions: [
      "FictionBook 2 XML"
    ],
    knownLimits: [
      "External network resources are not loaded"
    ],
    capabilities: {
      download: !0,
      print: !0,
      exportHtml: !0,
      zoom: !1,
      search: !0
    }
  },
  {
    id: "umd",
    label: "UMD",
    category: "ebook",
    extensions: [
      "umd"
    ],
    async: !0,
    supportLevel: "structured",
    status: "stable",
    packageName: "@file-viewer/renderer-epub",
    presets: [
      "all"
    ],
    containerVersions: [
      "UMD"
    ],
    knownLimits: [],
    capabilities: {
      download: !0,
      print: !0,
      exportHtml: !0,
      zoom: "provider",
      search: !0
    }
  },
  {
    id: "image",
    label: "Image",
    category: "image",
    extensions: [
      "gif",
      "jpg",
      "jpeg",
      "bmp",
      "tiff",
      "tif",
      "png",
      "svg",
      "webp",
      "avif",
      "ico",
      "heic",
      "heif",
      "jxl"
    ],
    async: !0,
    supportLevel: "high-fidelity",
    status: "stable",
    packageName: "@file-viewer/renderer-image",
    presets: [
      "lite",
      "standard",
      "all"
    ],
    containerVersions: [
      "Raster",
      "SVG"
    ],
    knownLimits: [],
    capabilities: {
      download: !0,
      print: !0,
      exportHtml: !0,
      zoom: "provider",
      search: !1
    }
  },
  {
    id: "dicom",
    label: "DICOM",
    category: "medical-image",
    extensions: [
      "dcm",
      "dicom"
    ],
    async: !0,
    supportLevel: "basic",
    status: "experimental",
    packageName: "@file-viewer/renderer-dicom",
    presets: [],
    containerVersions: [
      "DICOM Part 10"
    ],
    knownLimits: [
      "Local single-file and multi-frame viewing only; series assembly, PACS/DICOMweb, MPR, segmentation, measurement tools, and diagnostic-use claims are not included",
      "Tested transfer syntaxes are Implicit/Explicit VR Little Endian, JPEG Lossless Process 14 SV1, JPEG-LS Lossless, and JPEG 2000 Lossless"
    ],
    capabilities: {
      download: !0,
      print: !1,
      exportHtml: !1,
      zoom: "provider",
      search: !1
    }
  },
  {
    id: "signature",
    label: "Digital signatures and evidence containers",
    category: "cryptographic-container",
    extensions: [
      "p7m",
      "p7s",
      "p7c",
      "p7b",
      "pkcs7",
      "cms",
      "cmsc",
      "tsd",
      "tst",
      "tsq",
      "tsr",
      "asics",
      "scs",
      "asice",
      "sce",
      "ers",
      "asc",
      "sig",
      "pgp",
      "gpg",
      "jws"
    ],
    async: !0,
    supportLevel: "structured",
    status: "experimental",
    packageName: "@file-viewer/renderer-signature",
    presets: [],
    containerVersions: [
      "CMS/PKCS#7",
      "CAdES attributes",
      "RFC 3161",
      "RFC 5544",
      "ASiC-S/E",
      "RFC 4998",
      "RFC 7515",
      "OpenPGP RFC 9580"
    ],
    knownLimits: [
      "Opt-in renderer; it is not added to the published preset-all/full compatibility closure",
      "Cryptographic checks are reported separately from certificate/key trust, policy, qualified-signature status and legal validity",
      "ASiC XML references and RFC 4998 renewal chains are structurally inspected; full XAdES and archival-policy validation are not claimed",
      "OpenPGP private-key operations and automatic decryption are intentionally excluded"
    ],
    capabilities: {
      download: !0,
      print: !1,
      exportHtml: !1,
      zoom: !1,
      search: !1
    }
  },
  {
    id: "markdown",
    label: "Markdown",
    category: "markdown",
    extensions: [
      "md",
      "markdown"
    ],
    async: !0,
    supportLevel: "structured",
    status: "stable",
    packageName: "@file-viewer/renderer-text",
    presets: [
      "lite",
      "standard",
      "all"
    ],
    containerVersions: [
      "CommonMark/GFM"
    ],
    knownLimits: [],
    capabilities: {
      download: !0,
      print: !0,
      exportHtml: !0,
      zoom: "provider",
      search: !0
    }
  },
  {
    id: "code",
    label: "Code and Text",
    category: "code",
    extensions: [
      "txt",
      "lrc",
      "json",
      "js",
      "mjs",
      "cjs",
      "css",
      "java",
      "py",
      "html",
      "htm",
      "jsx",
      "ts",
      "tsx",
      "xml",
      "log",
      "vue",
      "yaml",
      "yml",
      "ini",
      "sh",
      "bash",
      "sql",
      "go",
      "rs",
      "php",
      "c",
      "cpp",
      "cc",
      "h",
      "hpp",
      "cs",
      "diff",
      "patch",
      "bundle",
      "bdl",
      "jsonc",
      "json5",
      "ipynb",
      "toml",
      "proto",
      "hcl",
      "tex",
      "gv",
      "http",
      "react",
      "rb",
      "swift",
      "kt"
    ],
    async: !0,
    supportLevel: "structured",
    status: "stable",
    packageName: "@file-viewer/renderer-text",
    presets: [
      "lite",
      "standard",
      "all"
    ],
    containerVersions: [
      "Plain text",
      "source code",
      "Git bundle",
      "LRC lyrics"
    ],
    knownLimits: [
      "LRC is a static annotated/lyrics/source preview, not synchronized audio playback"
    ],
    capabilities: {
      download: !0,
      print: !0,
      exportHtml: !0,
      zoom: "provider",
      search: !0
    }
  },
  {
    id: "video",
    label: "Video",
    category: "media",
    extensions: [
      "mp4",
      "webm",
      "m3u8"
    ],
    async: !0,
    supportLevel: "high-fidelity",
    status: "stable",
    packageName: "@file-viewer/renderer-media",
    presets: [
      "lite",
      "standard",
      "all"
    ],
    containerVersions: [
      "Browser media"
    ],
    knownLimits: [
      "Codec support follows the browser"
    ],
    capabilities: {
      download: !0,
      print: !1,
      exportHtml: !1,
      zoom: !1,
      search: !1
    }
  },
  {
    id: "audio",
    label: "Audio",
    category: "media",
    extensions: [
      "mp3",
      "mpeg",
      "wav",
      "ogg",
      "oga",
      "opus",
      "m4a",
      "aac",
      "flac",
      "weba",
      "midi",
      "mid"
    ],
    async: !0,
    supportLevel: "high-fidelity",
    status: "stable",
    packageName: "@file-viewer/renderer-media",
    presets: [
      "lite",
      "standard",
      "all"
    ],
    containerVersions: [
      "Browser media",
      "MIDI"
    ],
    knownLimits: [
      "Codec support follows the browser"
    ],
    capabilities: {
      download: !0,
      print: !1,
      exportHtml: !1,
      zoom: !1,
      search: !1
    }
  },
  {
    id: "photoshop-design",
    label: "Adobe Photoshop",
    category: "asset",
    extensions: [
      "psb",
      "pdd",
      "psdt"
    ],
    async: !0,
    supportLevel: "experimental",
    status: "experimental",
    packageName: "@file-viewer/renderer-design",
    presets: [],
    enhancesRendererId: "data-asset",
    enhancesExtensions: [
      "psd"
    ],
    containerVersions: [
      "PSD v1",
      "PSB v2"
    ],
    knownLimits: [
      "Pixel rendering is enabled only for 8-bit RGB and grayscale documents; unsupported color modes and bit depths are rejected instead of decoded incorrectly",
      "The untouched merged composite is the fidelity reference and must have been saved with Maximize Compatibility using Raw or PackBits RLE compression; ZIP composites are rejected",
      "Auxiliary channels are accepted only when PSD layer-info declares one merged-transparency channel; PSB currently requires exactly the base RGB or grayscale channels",
      "Embedded ICC profiles are detected but not color-converted yet, so profiled color is not reference-verified",
      "The PSD/PSB container version is taken from the 8BPS header; a mismatched filename extension is diagnosed and never used as the format authority",
      "Legacy PhotoDeluxe PDD and Photoshop template PSDT inputs are accepted only when the bytes validate as a PSD v1 8BPS container; unrelated files sharing those extensions are rejected",
      "PSD layer visibility is interactive only for flat normal-blend 100%-opacity documents without masks, effects, clipping, adjustments, groups, or resource-limit violations",
      "PSB currently exposes the saved composite and a read-only layer tree; interactive PSB layer recomposition is not claimed, and PSB files containing ZIP-compressed layer channels are rejected"
    ],
    capabilities: {
      download: !0,
      print: !0,
      exportHtml: !1,
      zoom: !0,
      search: !1
    }
  },
  {
    id: "illustrator-pdf-design",
    label: "Adobe Illustrator AI/AIT",
    category: "asset",
    extensions: [
      "ait"
    ],
    async: !0,
    supportLevel: "experimental",
    status: "experimental",
    packageName: "@file-viewer/renderer-design",
    presets: [],
    enhancesRendererId: "data-asset",
    enhancesExtensions: [
      "ai"
    ],
    containerVersions: [
      "Illustrator PDF-compatible AI/AIT",
      "Illustrator native PGF/private source"
    ],
    knownLimits: [
      "Automatic mode prefers the verified PDF-compatible surface for the highest saved appearance fidelity, while Native PGF mode parses the editable private source in a dedicated bounded Worker and exposes native artboards and layer visibility",
      "A PDF header alone is insufficient: the renderer also requires Illustrator-origin XMP, MIME, creator, or AIPrivateData evidence so an ordinary renamed PDF is not advertised as an Illustrator document",
      "The packaged browser Worker decodes uncompressed, deflate, and Illustrator 24 zstd private source entirely offline; zstd output is streamed through the same decoded-byte ceiling and unsupported long-distance frames fail explicitly",
      "Native PGF rendering currently preserves and reports unknown operators but does not claim complete Illustrator gradients, text shaping, placed or embedded images, plugins, effects, masks, blending, overprint, spot-color management, or font substitution fidelity",
      "The PDF renderer is required only for the saved PDF surface; native-only AI/AIT can open without it, and PDF pages or optional-content groups are not presented as native artboards or layers"
    ],
    capabilities: {
      download: !0,
      print: !0,
      exportHtml: !1,
      zoom: !0,
      search: !0
    }
  },
  {
    id: "indesign-idml-design",
    label: "Adobe InDesign IDML",
    category: "asset",
    extensions: [
      "idml"
    ],
    async: !0,
    supportLevel: "experimental",
    status: "experimental",
    packageName: "@file-viewer/renderer-design",
    presets: [],
    containerVersions: [
      "IDML package",
      "@paged-media/introspect-wasm 0.73.4"
    ],
    knownLimits: [
      "Pages are rendered locally by the CPU WASM engine in a module Worker; the browser never uploads the IDML package",
      "ZIP64, encrypted, multi-disk, overlapping, unsafe-path, unsupported-compression, and configured expansion-limit packages are rejected before the WASM engine opens them",
      "The current engine page tree lists TextFrame and Rectangle objects only even though other supported objects may still appear in rendered page pixels",
      "Each page render rebuilds the upstream document internally; interactive requests are latest-wins, preview is lazy, and print-all is bounded by the configured total RGBA working-set limit"
    ],
    capabilities: {
      download: !0,
      print: !0,
      exportHtml: !1,
      zoom: !0,
      search: !1
    }
  },
  {
    id: "indesign-exchange-design",
    label: "Adobe InCopy and InDesign Exchange",
    category: "asset",
    extensions: [
      "icml",
      "idms",
      "inx"
    ],
    async: !0,
    supportLevel: "structured",
    status: "experimental",
    packageName: "@file-viewer/renderer-design",
    presets: [],
    containerVersions: [
      "ICML InCopyInterchange",
      "IDMS PageItem",
      "legacy INX"
    ],
    knownLimits: [
      "ICML is rendered as styled story content because the format does not carry a complete document page layout",
      "IDMS page-item paths, transforms, colors, stories, styles, layers, and linked-resource metadata are parsed in a terminable Worker and shown as a bounded layout-fragment preview; it is not advertised as a complete INDD page",
      "Legacy INX abbreviated records have no maintained browser layout engine; common page items and geometry are visualized while every unmapped element name remains visible in the structure inventory",
      "UTF-8, signature, DTD/entity, source size, node, depth, attribute, text, story, item, point, style, and color limits are enforced; linked resource paths are never fetched"
    ],
    capabilities: {
      download: !0,
      print: !0,
      exportHtml: !0,
      zoom: !1,
      search: !0
    }
  },
  {
    id: "adobe-animate-xfl-design",
    label: "Adobe Animate XFL",
    category: "asset",
    extensions: [
      "fla",
      "xfl"
    ],
    async: !0,
    supportLevel: "structured",
    status: "experimental",
    packageName: "@file-viewer/renderer-design",
    presets: [],
    containerVersions: [
      "Modern compressed XFL-based FLA (CS5+)",
      "single DOMDocument XML XFL"
    ],
    knownLimits: [
      "Modern ZIP/XFL-based FLA is parsed in a terminable Worker; legacy binary FLA (Flash CS4 and earlier) is explicitly rejected",
      "The bounded first-frame preview reconstructs solid shapes, static text, nested symbols, and direct PNG/JPEG instances; masks, filters, tweens, ActionScript, audio/video playback, and proprietary bitmap .dat payloads remain structure-only",
      "A standard uncompressed .xfl is only a marker beside DOMDocument.xml, LIBRARY, and media folders; a single browser File object cannot access those siblings, so it must be packaged as FLA or supplied through a future folder/multi-file API",
      "ZIP64, encryption, multi-disk archives, overlapping records, unsafe or ambiguous paths, CRC failures, unsupported compression, DTD/entity XML, external XML stylesheets, and configured size/node/depth/ratio limits are rejected"
    ],
    capabilities: {
      download: !0,
      print: !1,
      exportHtml: !1,
      zoom: !1,
      search: !1
    }
  },
  {
    id: "adobe-xd-design",
    label: "Adobe XD Package",
    category: "asset",
    extensions: [
      "xd"
    ],
    async: !0,
    supportLevel: "structured",
    status: "experimental",
    packageName: "@file-viewer/renderer-design",
    presets: [],
    containerVersions: [
      "XD UCF package",
      "AGC JSON inventory"
    ],
    knownLimits: [
      "A terminable module Worker shows the highest-resolution structurally referenced embedded PNG/JPEG rendition and a bounded manifest, artboard, layer, and resource inventory",
      "Native AGC vector scene reconstruction is not implemented; files without a saved preview remain structure-only",
      "ZIP64, encrypted, multi-disk, overlapping, unsafe-path, CRC-invalid, unsupported-compression, and configured expansion-limit packages are rejected"
    ],
    capabilities: {
      download: !0,
      print: !1,
      exportHtml: !1,
      zoom: !1,
      search: !1
    }
  },
  {
    id: "indesign-native-design",
    label: "Adobe InDesign Native",
    category: "asset",
    extensions: [
      "indd",
      "indt"
    ],
    async: !0,
    supportLevel: "structured",
    status: "experimental",
    packageName: "@file-viewer/renderer-design",
    presets: [],
    containerVersions: [
      "InDesign 2+ native database",
      "INDD",
      "INDT"
    ],
    knownLimits: [
      "A terminable module Worker shows a JPEG/PNG preview only when it is embedded in a structurally verified contiguous XMP object",
      "The proprietary native layout database is not reconstructed; files without a saved XMP thumbnail remain metadata- or structure-only and should be exported to IDML for full page rendering",
      "The reader follows declared master-page and object boundaries and never scans arbitrary binary bytes for coincidental image signatures; legacy InDesign 1.x is rejected"
    ],
    capabilities: {
      download: !0,
      print: !1,
      exportHtml: !1,
      zoom: !1,
      search: !1
    }
  },
  {
    id: "postscript-design",
    label: "Adobe EPS and PostScript",
    category: "asset",
    extensions: [
      "ps"
    ],
    async: !0,
    supportLevel: "experimental",
    status: "experimental",
    packageName: "@file-viewer/renderer-design",
    presets: [],
    enhancesRendererId: "data-asset",
    enhancesExtensions: [
      "eps"
    ],
    containerVersions: [
      "EPSF/DSC PostScript",
      "Adobe PostScript programs"
    ],
    knownLimits: [
      "Stet WASM renders pages in a terminable Worker with latest-wins interactive requests and bounded source size, VM memory, page count, dimensions, pixels, DPI, total print working set, and retained canvas cache",
      "The unpatched Stet runtime embeds URW Base35 fonts under OFL-1.1 and the Compact ICC Profiles CGATS001Compat-v2-micro CMYK profile under CC0; document-specific fonts and print conditions can still differ from Adobe applications",
      "This experimental path is not claimed to implement every Adobe PostScript Level 3 operator, font technology, color-management workflow, or printer device"
    ],
    capabilities: {
      download: !0,
      print: !0,
      exportHtml: !1,
      zoom: !0,
      search: !1
    }
  },
  {
    id: "adobe-palette-design",
    label: "Adobe Color Palettes",
    category: "asset",
    extensions: [
      "ase",
      "aco"
    ],
    async: !0,
    supportLevel: "structured",
    status: "stable",
    packageName: "@file-viewer/renderer-design",
    presets: [],
    containerVersions: [
      "ASE 1.x",
      "ACO v1/v2"
    ],
    knownLimits: [
      "ASE RGB, CMYK, Gray, and CIELAB colors and ACO RGB, HSB, CMYK, CIELAB, and Gray colors are parsed with strict bounds in a terminable module Worker",
      "Browser swatches convert CIELAB D50 and device CMYK to approximate sRGB; original model values remain visible for reference",
      "Unknown ASE blocks and bounded ACO trailing application data are skipped and reported rather than executed"
    ],
    capabilities: {
      download: !0,
      print: !0,
      exportHtml: !0,
      zoom: !1,
      search: !0
    }
  },
  {
    id: "photoshop-resource-design",
    label: "Adobe Photoshop Resources and Presets",
    category: "asset",
    extensions: [
      "abr",
      "csh",
      "pat",
      "grd",
      "asl"
    ],
    async: !0,
    supportLevel: "structured",
    status: "experimental",
    packageName: "@file-viewer/renderer-design",
    presets: [],
    containerVersions: [
      "Photoshop ABR 6.x",
      "Photoshop CSH v2",
      "PAT v1",
      "GRD v5",
      "ASL v2",
      "ag-psd 34.2.1"
    ],
    knownLimits: [
      "ABR previews decode saved brush-tip alpha, embedded patterns, and bounded preset metadata; they do not simulate Photoshop's stroke engine, dynamics, or paint blending",
      "CSH previews reconstruct bounded Bezier path geometry; subtract, intersect, and exclude composition is exposed as metadata rather than claimed as Photoshop-equivalent raster output",
      "PAT previews decode bounded RGB, grayscale, indexed-color, alpha, Raw, and PackBits pattern tiles; unsupported image modes and compression variants fail closed",
      "GRD previews render saved solid color stops and deterministic bounded noise samples from v5 descriptors; they do not claim Photoshop's complete interpolation and color-management pipeline",
      "ASL previews expose bounded layer-effect descriptors, blend metadata, and embedded pattern thumbnails as a structure view; they do not rasterize Photoshop's full effect stack",
      "Legacy ABR variants before 6.x and unknown CSH container versions are rejected instead of being scanned heuristically"
    ],
    capabilities: {
      download: !0,
      print: !0,
      exportHtml: !1,
      zoom: !1,
      search: !0
    }
  },
  {
    id: "data-asset",
    label: "Data Asset",
    category: "asset",
    extensions: [
      "ttf",
      "otf",
      "woff",
      "woff2",
      "psd",
      "ai",
      "eps",
      "sqlite",
      "wasm",
      "parquet",
      "avro",
      "webarchive"
    ],
    async: !0,
    supportLevel: "structured",
    status: "stable",
    packageName: "@file-viewer/renderer-data",
    presets: [
      "all"
    ],
    containerVersions: [
      "Font",
      "design",
      "database",
      "binary data"
    ],
    knownLimits: [],
    capabilities: {
      download: !0,
      print: !1,
      exportHtml: !0,
      zoom: !1,
      search: !0
    }
  },
  {
    id: "binary-inspector",
    label: "Binary Inspector",
    category: "asset",
    extensions: [
      "bin",
      "hex",
      "elf",
      "exe",
      "dll",
      "class",
      "macho"
    ],
    async: !0,
    supportLevel: "structured",
    status: "experimental",
    packageName: "@file-viewer/renderer-binary",
    presets: [],
    containerVersions: [
      "Raw bytes",
      "ELF",
      "PE/COFF",
      "Mach-O",
      "PNG",
      "ZIP",
      "WebAssembly",
      "Java class"
    ],
    knownLimits: [
      "The package is explicit opt-in and never claims application/octet-stream or extensions owned by dedicated renderers",
      "Only a reviewed built-in template catalog is parsed in a terminable module Worker; user-authored templates, dynamic imports, editing, and patching are out of scope",
      "Whole inputs, parse time, structure nodes, nesting, and decoded string bytes are capped before data reaches the DOM; large files are rejected instead of partially scanning arbitrary pages"
    ],
    capabilities: {
      download: !0,
      print: !1,
      exportHtml: !1,
      zoom: !1,
      search: !1
    }
  }
];
Object.freeze(Array.from(new Set(wt.flatMap((e) => e.extensions))).sort());
Object.freeze(Array.from(new Set(wt.filter((e) => e.status === "stable").flatMap((e) => e.extensions))).sort());
const Yn = (e) => {
  var t, r;
  return Object.freeze([...(r = (t = wt.find((n) => n.id === e)) === null || t === void 0 ? void 0 : t.extensions) !== null && r !== void 0 ? r : []]);
}, Up = Yn("archive"), zp = Yn("model"), Gp = Yn("code"), Hp = Yn("image"), ba = "gb18030", pl = /* @__PURE__ */ new Map([
  ["iso-8859-1", "iso-8859-1"],
  ["iso8859-1", "iso-8859-1"],
  ["iso88591", "iso-8859-1"],
  ["latin1", "iso-8859-1"],
  ["latin-1", "iso-8859-1"],
  ["l1", "iso-8859-1"],
  ["cp819", "iso-8859-1"],
  ["ibm819", "iso-8859-1"],
  ["iso-8859-2", "iso-8859-2"],
  ["iso8859-2", "iso-8859-2"],
  ["iso88592", "iso-8859-2"],
  ["latin2", "iso-8859-2"],
  ["latin-2", "iso-8859-2"],
  ["l2", "iso-8859-2"],
  ["iso-8859-15", "iso-8859-15"],
  ["iso8859-15", "iso-8859-15"],
  ["iso885915", "iso-8859-15"],
  ["latin9", "iso-8859-15"],
  ["latin-9", "iso-8859-15"],
  ["l9", "iso-8859-15"],
  ["windows-1250", "windows-1250"],
  ["windows1250", "windows-1250"],
  ["cp1250", "windows-1250"],
  ["x-cp1250", "windows-1250"],
  ["windows-1251", "windows-1251"],
  ["windows1251", "windows-1251"],
  ["cp1251", "windows-1251"],
  ["x-cp1251", "windows-1251"],
  ["windows-1252", "windows-1252"],
  ["windows1252", "windows-1252"],
  ["cp1252", "windows-1252"],
  ["x-cp1252", "windows-1252"]
]), $p = new Set(pl.values()), _y = (e) => e !== void 0 && $p.has(e), fl = (e) => {
  const t = String(e || "auto").trim().toLowerCase().replace(/_/g, "-");
  if (t === "utf8" || t === "utf-8")
    return "utf-8";
  if (t === "utf16" || t === "utf-16" || t === "utf16le" || t === "utf-16le")
    return "utf-16le";
  if (t === "utf16be" || t === "utf-16be")
    return "utf-16be";
  if (t === "gbk" || t === "cp936" || t === "gb2312")
    return "gbk";
  if (t === "gb18030")
    return "gb18030";
  const r = pl.get(t);
  return r || "auto";
}, ml = (e) => e === "gbk" ? "gb18030" : e, jp = (e) => {
  const t = fl(e);
  return t === "auto" ? ba : ml(t);
}, it = (e) => e !== void 0 && e >= 128 && e <= 191, Xp = (e) => {
  for (let t = 0; t < e.length; ) {
    const r = e[t];
    if (r === void 0)
      return !1;
    if (r <= 127) {
      t += 1;
      continue;
    }
    const n = e[t + 1], i = e[t + 2], a = e[t + 3];
    if (r >= 194 && r <= 223 && it(n)) {
      t += 2;
      continue;
    }
    if (r === 224 && n !== void 0 && n >= 160 && n <= 191 && it(i)) {
      t += 3;
      continue;
    }
    if ((r >= 225 && r <= 236 || r >= 238 && r <= 239) && it(n) && it(i)) {
      t += 3;
      continue;
    }
    if (r === 237 && n !== void 0 && n >= 128 && n <= 159 && it(i)) {
      t += 3;
      continue;
    }
    if (r === 240 && n !== void 0 && n >= 144 && n <= 191 && it(i) && it(a)) {
      t += 4;
      continue;
    }
    if (r >= 241 && r <= 243 && it(n) && it(i) && it(a)) {
      t += 4;
      continue;
    }
    if (r === 244 && n !== void 0 && n >= 128 && n <= 143 && it(i) && it(a)) {
      t += 4;
      continue;
    }
    return !1;
  }
  return !0;
}, Kp = (e) => {
  const t = Math.min(e.length - e.length % 2, 4096);
  if (t < 4)
    return null;
  let r = 0, n = 0;
  for (let a = 0; a < t; a += 2)
    r += e[a] === 0 ? 1 : 0, n += e[a + 1] === 0 ? 1 : 0;
  const i = t / 2;
  return n / i >= 0.3 && r / i <= 0.05 ? "utf-16le" : r / i >= 0.3 && n / i <= 0.05 ? "utf-16be" : null;
}, hl = (e, t = "auto", r = ba) => {
  const n = fl(t);
  if (n !== "auto")
    return {
      encoding: ml(n),
      bomLength: n === "utf-8" && e[0] === 239 && e[1] === 187 && e[2] === 191 ? 3 : n === "utf-16le" && e[0] === 255 && e[1] === 254 || n === "utf-16be" && e[0] === 254 && e[1] === 255 ? 2 : 0
    };
  if (e[0] === 239 && e[1] === 187 && e[2] === 191)
    return { encoding: "utf-8", bomLength: 3 };
  if (e[0] === 255 && e[1] === 254)
    return { encoding: "utf-16le", bomLength: 2 };
  if (e[0] === 254 && e[1] === 255)
    return { encoding: "utf-16be", bomLength: 2 };
  const i = Kp(e);
  return i ? { encoding: i, bomLength: 0 } : Xp(e) ? { encoding: "utf-8", bomLength: 0 } : { encoding: jp(r), bomLength: 0 };
}, Zp = (e) => {
  if (typeof TextDecoder > "u")
    throw new Error("Text decoding requires the browser TextDecoder API.");
  try {
    return new TextDecoder(e);
  } catch (t) {
    throw e === "gb18030" && t instanceof RangeError ? Object.assign(new Error("This browser does not provide GB18030 text decoding. Use a current browser or select UTF-8 explicitly."), { cause: t }) : t;
  }
}, qp = (e, t = "auto", r = ba) => {
  const n = new Uint8Array(e), i = hl(n, t, r);
  return {
    text: Zp(i.encoding).decode(n.subarray(i.bomLength)),
    encoding: i.encoding
  };
}, or = "preview.bin", ke = (e) => e.trim().replace(/^\./, "").toLowerCase(), Yp = (e) => {
  try {
    return decodeURIComponent(e);
  } catch {
    return e;
  }
}, Jn = (e) => {
  const t = Qn(e, ""), r = t.lastIndexOf(".");
  return r === -1 ? "" : ke(t.slice(r + 1));
}, wa = (e, t) => {
  const r = (e || "").trim();
  if (!r)
    return t;
  const n = Math.max(r.lastIndexOf("/"), r.lastIndexOf("\\"));
  return n === -1 ? r : r.slice(n + 1);
}, gl = (e, t) => {
  const r = e.split(/[?#]/)[0];
  return Yp(wa(r, t));
}, Qn = (e, t = or) => {
  const r = (e || "").trim();
  return r.includes("/") ? gl(r, t) : wa(r, t);
}, Jp = (e) => e.file ? "file" : e.buffer ? "buffer" : e.url ? "url" : "empty", Qp = (e) => e && "name" in e && typeof e.name == "string" ? e.name : void 0, va = ({ filename: e, file: t, url: r, fallback: n = "" }) => {
  if (e)
    return Qn(e, n);
  const i = Qp(t);
  return i ? wa(i, n) : r ? gl(r, n) : n;
}, so = (e) => {
  const t = Jp(e), r = va({
    filename: e.filename,
    file: e.file,
    url: e.url,
    fallback: e.type ? `preview.${ke(e.type)}` : or
  }), n = ke(e.type || Jn(r)), i = typeof e.size == "number" ? e.size : e.file ? e.file.size : e.buffer ? e.buffer.byteLength : void 0;
  return {
    kind: t,
    filename: r,
    extension: n,
    url: e.url,
    file: e.file,
    buffer: e.buffer,
    size: i
  };
}, Ly = (e, t = or) => {
  if (typeof File < "u" && e instanceof File)
    return e;
  const r = Qn(t || or);
  if (typeof Blob < "u" && e instanceof Blob)
    return new File([e], r, { type: e.type });
  if (e instanceof ArrayBuffer)
    return new File([e], r, {});
  throw new Error("Unsupported file source input.");
}, ef = async (e) => typeof e.arrayBuffer == "function" ? e.arrayBuffer() : new Promise((t, r) => {
  const n = new FileReader();
  n.onload = (i) => {
    var a;
    const o = (a = i.target) === null || a === void 0 ? void 0 : a.result;
    if (o instanceof ArrayBuffer) {
      t(o);
      return;
    }
    r(new Error("Failed to read file as ArrayBuffer."));
  }, n.onerror = (i) => r(i), n.readAsArrayBuffer(e);
}), tf = (e) => {
  if (typeof Blob < "u" && e instanceof Blob)
    return e;
  if (typeof Blob > "u")
    throw new Error("Blob is not available in the current execution environment.");
  return new Blob([e]);
}, Fy = async (e, t = "utf-8") => {
  const r = tf(e);
  return typeof r.text == "function" && t.toLowerCase() === "utf-8" ? r.text() : new Promise((n, i) => {
    const a = new FileReader();
    a.onload = (o) => {
      var s;
      const c = (s = o.target) === null || s === void 0 ? void 0 : s.result;
      if (typeof c == "string") {
        n(c);
        return;
      }
      i(new Error("Failed to read file as text."));
    }, a.onerror = (o) => i(o), a.readAsText(r, t);
  });
}, rf = {
  docx: ["[content_types].xml", "word/document.xml"],
  docm: ["[content_types].xml", "word/document.xml"],
  dotx: ["[content_types].xml", "word/document.xml"],
  dotm: ["[content_types].xml", "word/document.xml"],
  xlsx: ["[content_types].xml", "xl/workbook.xml"],
  xltx: ["[content_types].xml", "xl/workbook.xml"],
  xlsm: ["[content_types].xml", "xl/workbook.xml"],
  xltm: ["[content_types].xml", "xl/workbook.xml"],
  xlsb: ["[content_types].xml", "xl/workbook.bin"],
  pptx: ["[content_types].xml", "ppt/presentation.xml"],
  pptm: ["[content_types].xml", "ppt/presentation.xml"],
  potx: ["[content_types].xml", "ppt/presentation.xml"],
  potm: ["[content_types].xml", "ppt/presentation.xml"],
  ppsx: ["[content_types].xml", "ppt/presentation.xml"],
  ppsm: ["[content_types].xml", "ppt/presentation.xml"],
  odt: ["content.xml"],
  ods: ["content.xml"],
  odp: ["content.xml"],
  ofd: ["ofd.xml"],
  numbers: ["index/document.iwa"],
  epub: ["meta-inf/container.xml"],
  xps: ["[content_types].xml"],
  dwfx: ["[content_types].xml"]
};
[
  ...Object.keys(rf)
];
new TextDecoder("utf-8");
const nf = 1, af = 1200, of = 160, bl = (e = {}) => {
  var t, r, n;
  const i = Number.isFinite(e.scale) && e.scale ? Number(e.scale) : nf;
  return {
    scale: i,
    label: e.label || `${Math.round(i * 100)}%`,
    canZoomIn: (t = e.canZoomIn) !== null && t !== void 0 ? t : !1,
    canZoomOut: (r = e.canZoomOut) !== null && r !== void 0 ? r : !1,
    canReset: (n = e.canReset) !== null && n !== void 0 ? n : !1,
    minScale: e.minScale,
    maxScale: e.maxScale
  };
}, sf = (e) => e === !1 ? { enabled: !1 } : e === !0 || e === void 0 ? {} : e, Xi = (e = "") => ({
  query: e,
  total: 0,
  currentIndex: -1,
  current: null,
  matches: []
}), lf = (e) => e === !1 ? { enabled: !1, collectText: !1 } : e === !0 || e === void 0 ? {} : e, cf = (e, t) => {
  var r;
  const n = lf(t);
  if (n.enabled === !1 || n.collectText === !1)
    return [];
  const i = Math.max(200, n.chunkSize || af), a = Math.max(0, Math.min(i - 1, (r = n.chunkOverlap) !== null && r !== void 0 ? r : of)), o = Math.max(0, n.maxTextLength || 0), s = [];
  return e.forEach((c) => {
    const l = o ? c.text.slice(0, o) : c.text;
    if (!l)
      return;
    if (l.length <= i) {
      s.push({
        id: `${c.id}-chunk-1`,
        text: l,
        anchor: c,
        startLine: c.line,
        endLine: c.line
      });
      return;
    }
    let d = 0, u = 1;
    for (; d < l.length; ) {
      const f = l.slice(d, d + i);
      if (s.push({
        id: `${c.id}-chunk-${u}`,
        text: f,
        anchor: c,
        startLine: c.line,
        endLine: c.line
      }), d + i >= l.length)
        break;
      d += i - a, u += 1;
    }
  }), s;
}, df = [
  "[data-viewer-anchor-id]",
  ".pdfViewer .page",
  ".docx-wrapper section",
  ".docx p",
  ".docx li",
  ".docx table",
  ".markdown-body h1",
  ".markdown-body h2",
  ".markdown-body h3",
  ".markdown-body h4",
  ".markdown-body h5",
  ".markdown-body h6",
  ".markdown-body p",
  ".markdown-body li",
  ".markdown-body pre",
  ".markdown-body table",
  "article h1",
  "article h2",
  "article h3",
  "article h4",
  "article h5",
  "article h6",
  "article p",
  "article li",
  "article pre",
  "article table",
  "pre code",
  "p",
  "li",
  "tr",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "pre",
  "table"
].join(","), uf = [
  ".viewer-actions",
  ".viewer-watermark",
  ".state-panel",
  ".pdf-toolbar",
  ".pdf-nav-pane",
  ".flyfish-search-match"
].join(","), lo = (e) => typeof CSS < "u" && typeof CSS.escape == "function" ? CSS.escape(e) : e.replace(/["\\]/g, "\\$&"), co = (e, t = 160) => {
  const r = e.replace(/\s+/g, " ").trim();
  return r.length > t ? `${r.slice(0, t - 1)}…` : r;
}, pf = (e) => {
  const t = e.getBoundingClientRect();
  return t.width > 0 || t.height > 0;
}, ff = (e) => !!e.closest(uf), mf = (e) => {
  const t = e.closest("[data-page-number], [data-page]"), r = t?.dataset.pageNumber || t?.dataset.page, n = r ? Number.parseInt(r, 10) : Number.NaN;
  return Number.isFinite(n) ? n : void 0;
}, hf = (e) => e.matches(".pdfViewer .page, [data-page-number], [data-page]") ? "page" : e.matches("p, li, tr, pre, code") ? "line" : "block", gf = (e, t) => {
  let r = e.parentElement;
  for (; r; ) {
    if (t.has(r))
      return !0;
    r = r.parentElement;
  }
  return !1;
}, uo = (e) => {
  if (!e)
    return [];
  const t = e.getBoundingClientRect(), r = /* @__PURE__ */ new Set(), n = [];
  return Array.from(e.querySelectorAll(df)).forEach((a) => {
    if (ff(a) || !pf(a))
      return;
    const o = co(a.textContent || "", 1e3);
    if (!o || gf(a, r) && !a.matches("p, li, tr, pre, code"))
      return;
    r.add(a);
    const s = a.dataset.viewerAnchorId || `viewer-anchor-${n.length + 1}`;
    a.dataset.viewerAnchorId = s, a.dataset.viewerLine = String(n.length + 1);
    const c = a.getBoundingClientRect();
    n.push({
      id: s,
      index: n.length,
      line: n.length + 1,
      type: hf(a),
      label: co(o, 96),
      text: o,
      page: mf(a),
      top: c.top - t.top + e.scrollTop,
      left: c.left - t.left + e.scrollLeft,
      width: c.width,
      height: c.height
    });
  }), n;
}, bf = (e, t, r) => {
  if (!e)
    return null;
  const n = e.closest("[data-viewer-anchor-id]");
  if (n?.dataset.viewerAnchorId) {
    const c = t.find((l) => l.id === n.dataset.viewerAnchorId);
    if (c)
      return c;
  }
  if (!r)
    return null;
  const i = r.getBoundingClientRect(), o = e.getBoundingClientRect().top - i.top + r.scrollTop;
  let s = null;
  for (const c of t) {
    if (c.top <= o + 1) {
      s = c;
      continue;
    }
    break;
  }
  return s;
}, wf = (e, t) => {
  if (!e || !t.length)
    return null;
  const r = e.scrollTop + e.clientHeight * 0.42;
  let n = t[0];
  for (const i of t) {
    if (i.top <= r) {
      n = i;
      continue;
    }
    break;
  }
  return n;
}, vf = (e, t) => {
  if (!e || t === null || t === void 0)
    return !1;
  const r = typeof t == "object" ? `[data-viewer-anchor-id="${lo(t.id)}"]` : typeof t == "number" ? `[data-viewer-line="${t}"]` : `[data-viewer-anchor-id="${lo(t)}"]`, n = e.querySelector(r);
  return n ? (n.scrollIntoView({ block: "center", inline: "nearest" }), !0) : typeof t == "object" ? (e.scrollTo({
    top: Math.max(0, t.top - e.clientHeight * 0.18),
    left: Math.max(0, Math.min(t.left, e.scrollWidth - e.clientWidth)),
    behavior: "smooth"
  }), !0) : !1;
}, On = /* @__PURE__ */ new WeakMap(), Wn = /* @__PURE__ */ new WeakMap(), Nn = /* @__PURE__ */ new WeakMap(), tn = (e) => !!e && e.nodeType === 1, rn = (e, t) => {
  if (!e?.querySelectorAll)
    return [];
  const r = Array.from(e.querySelectorAll(t));
  tn(e) && e.shadowRoot && r.push(...rn(e.shadowRoot, t));
  const n = Array.from(e.querySelectorAll("*"));
  for (const i of n)
    i.shadowRoot && r.push(...rn(i.shadowRoot, t));
  return r;
}, Cy = (e, t) => {
  On.set(e, t), e.__flyfishViewerSearchProvider = t;
}, Ry = (e) => {
  e && (On.delete(e), delete e.__flyfishViewerSearchProvider);
}, po = (e) => {
  if (!e)
    return null;
  const t = tn(e) ? On.get(e) || e.__flyfishViewerSearchProvider : null;
  if (t)
    return t;
  const r = rn(e, "[data-viewer-search-provider]")[0];
  return r && (On.get(r) || r.__flyfishViewerSearchProvider) || null;
}, My = (e, t) => {
  Wn.set(e, t), e.dataset.viewerZoomProvider = e.dataset.viewerZoomProvider || "custom", e.__flyfishViewerZoomProvider = t;
}, Oy = (e) => {
  e && (Wn.delete(e), delete e.dataset.viewerZoomProvider, delete e.__flyfishViewerZoomProvider);
}, ya = (e) => {
  if (!e)
    return null;
  const t = tn(e) ? Wn.get(e) || e.__flyfishViewerZoomProvider : null;
  if (t)
    return t;
  const r = rn(e, "[data-viewer-zoom-provider]")[0];
  return r && (Wn.get(r) || r.__flyfishViewerZoomProvider) || null;
}, yf = (e, t) => {
  Nn.set(e, t), e.dataset.viewerViewStateProvider = e.dataset.viewerViewStateProvider || "custom", e.__flyfishViewerViewStateProvider = t;
}, Ef = (e) => {
  e && (Nn.delete(e), delete e.dataset.viewerViewStateProvider, delete e.__flyfishViewerViewStateProvider);
}, Ea = (e) => {
  if (!e)
    return null;
  const t = tn(e) ? Nn.get(e) || e.__flyfishViewerViewStateProvider : null;
  if (t && (!tn(e) || e.dataset.viewerViewStateProvider !== "generic"))
    return t;
  const r = rn(e, "[data-viewer-view-state-provider]"), n = r.find((o) => o.dataset.viewerViewStateProvider !== "generic"), i = r.find((o) => o.dataset.viewerViewStateProvider === "generic"), a = n || i;
  return a ? Nn.get(a) || a.__flyfishViewerViewStateProvider || null : t || null;
}, xf = "[data-viewer-scroll-container], .pdf-wrapper", Sf = "div, section, article, pre", Pf = ["auto", "scroll", "overlay"], Ki = (e) => Math.max(0, e.scrollHeight - e.clientHeight), wi = (e, t = {}) => {
  var r, n;
  const i = (r = t.minScrollRange) !== null && r !== void 0 ? r : 2;
  if (Ki(e) <= i)
    return !1;
  const a = (n = e.ownerDocument) === null || n === void 0 ? void 0 : n.defaultView, o = a?.getComputedStyle ? a : typeof window < "u" ? window : void 0;
  if (!o?.getComputedStyle)
    return !1;
  const s = o.getComputedStyle(e), c = s.overflowY || s.overflow;
  return (t.overflowValues || Pf).includes(c);
}, wl = (e, t = {}) => {
  if (!e)
    return null;
  const r = t.preferredSelector || xf, n = t.candidateSelector || Sf, i = e.querySelector(r);
  return i && wi(i, t) ? i : wi(e, t) ? e : Array.from(e.querySelectorAll(n)).filter((o) => wi(o, t)).sort((o, s) => Ki(s) - Ki(o))[0] || i || e;
}, Tf = "flyfish-search-match", fo = "flyfish-search-match--active", If = 1e3, Af = [
  "script",
  "style",
  "textarea",
  "input",
  "select",
  "button",
  ".viewer-actions",
  ".viewer-watermark",
  ".state-panel",
  ".pdf-toolbar",
  ".pdf-nav-pane",
  '[aria-hidden="true"]',
  ".flyfish-search-match",
  ".textLayer",
  ".annotationLayer",
  ".xfaLayer",
  "svg",
  "canvas",
  "iframe",
  "video",
  "audio"
].join(","), mo = (e) => ({
  ...e,
  anchor: e.anchor ? { ...e.anchor } : null
}), vl = (e) => ({
  query: e.query,
  total: e.total,
  currentIndex: e.currentIndex,
  current: e.current ? mo(e.current) : null,
  matches: e.matches.map(mo)
}), yl = (e, t) => {
  const r = vl(t);
  return e.query = r.query, e.total = r.total, e.currentIndex = r.currentIndex, e.current = r.current, e.matches = r.matches, e;
}, xa = (e, t) => (e.anchors.value = t.anchors, yl(e.state, t.state), e.state), Df = (e, t) => (t.observe(), xa(e, t)), Wr = async (e, t, r) => (await r(), xa(e, t)), kf = (e, t) => (t.destroy(), xa(e, t)), _f = (e, t) => ({
  observe() {
    return Df(e, t);
  },
  async refreshAnchors() {
    return await Wr(e, t, () => t.refreshAnchors()), e.anchors.value;
  },
  async search(r) {
    return Wr(e, t, () => t.search(r));
  },
  async next() {
    return Wr(e, t, () => t.next());
  },
  async previous() {
    return Wr(e, t, () => t.previous());
  },
  async clear() {
    return Wr(e, t, () => t.clear());
  },
  destroy() {
    return kf(e, t);
  }
}), ho = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), Lf = (e) => e.replace(/\s+/g, " ").trim(), Ff = (e, t) => {
  const r = t.wholeWord ? `\\b${ho(e)}\\b` : ho(e);
  return new RegExp(r, t.caseSensitive ? "g" : "gi");
}, Cf = (e) => e.map(({ element: t, ...r }) => r), Rf = (e) => {
  const t = e.parentNode;
  if (t) {
    for (; e.firstChild; )
      t.insertBefore(e.firstChild, e);
    t.removeChild(e), t.normalize();
  }
}, go = (e, t) => {
  const r = e.parentElement;
  return !r || r.closest(Af) ? !0 : !t.contains(r) || !e.data.trim();
}, vi = (e, t) => {
  const r = e.ownerDocument.defaultView, n = r?.NodeFilter || (typeof NodeFilter < "u" ? NodeFilter : void 0);
  return n ? n[t] : t === "SHOW_TEXT" ? 4 : t === "FILTER_REJECT" ? 2 : 1;
}, Mf = (e) => {
  const t = [], r = e.ownerDocument.createTreeWalker(e, vi(e, "SHOW_TEXT"), {
    acceptNode(i) {
      return go(i, e) ? vi(e, "FILTER_REJECT") : vi(e, "FILTER_ACCEPT");
    }
  });
  let n = r.nextNode();
  for (; n; )
    go(n, e) || t.push(n), n = r.nextNode();
  return t;
}, Of = (e) => {
  var t, r;
  return ((r = (t = e?.ownerDocument) === null || t === void 0 ? void 0 : t.defaultView) === null || r === void 0 ? void 0 : r.MutationObserver) || (typeof MutationObserver < "u" ? MutationObserver : void 0);
}, Wf = (e) => {
  var t;
  return ((t = e?.ownerDocument) === null || t === void 0 ? void 0 : t.defaultView) || (typeof window < "u" ? window : void 0);
}, Nf = (e) => {
  if (Math.max(0, e.scrollHeight - e.clientHeight) <= 2)
    return !1;
  const r = e.ownerDocument.defaultView || (typeof window < "u" ? window : void 0);
  if (!r?.getComputedStyle)
    return !0;
  const n = r.getComputedStyle(e), i = n.overflowY || n.overflow;
  return ["auto", "scroll", "overlay", "visible"].includes(i);
}, Bf = ({ root: e, options: t, waitForDomUpdate: r, preferredScrollContainer: n }) => {
  let i = [], a = [];
  const o = /* @__PURE__ */ new Set(), s = Xi();
  let c = null, l = !1, d = null, u = !1;
  const f = () => sf(t?.()), h = () => {
    const _ = Cf(a);
    s.total = _.length, s.currentIndex = _.length ? Math.max(0, Math.min(s.currentIndex, _.length - 1)) : -1, s.current = s.currentIndex >= 0 ? _[s.currentIndex] : null, s.matches = _;
  }, w = (_) => yl(s, _), m = () => {
    Array.from(o).forEach(Rf), o.clear(), a = [], s.total = 0, s.currentIndex = -1, s.current = null, s.matches = [];
  }, x = async (_, S = s.query) => {
    var g;
    const L = po(e());
    if (!L)
      return null;
    m();
    const U = await _(L);
    return w(U || ((g = L.getState) === null || g === void 0 ? void 0 : g.call(L)) || Xi(S));
  }, T = () => {
    c?.disconnect(), c = null;
  }, b = (_) => {
    const S = e() || null, g = n?.() || null;
    if (g && (g === _ || g.contains(_)))
      return g;
    let L = _.parentElement;
    for (; L; ) {
      if (Nf(L))
        return L;
      if (L === S)
        break;
      L = L.parentElement;
    }
    return S;
  }, I = (_) => {
    const S = b(_);
    if (!S) {
      _.scrollIntoView({ block: "center", inline: "nearest" });
      return;
    }
    const g = S.scrollLeft, L = S.getBoundingClientRect(), U = _.getBoundingClientRect(), j = U.top - L.top + S.scrollTop - S.clientHeight / 2 + U.height / 2, Y = Math.max(0, S.scrollHeight - S.clientHeight), Q = Math.max(0, Math.min(j, Y));
    typeof S.scrollTo == "function" ? S.scrollTo({
      top: Q,
      left: g,
      behavior: "auto"
    }) : (S.scrollTop = Q, S.scrollLeft = g), S.scrollLeft = g;
  }, y = (_, S = !0) => {
    const g = f();
    if (!a.length)
      return h(), s;
    const L = (_ % a.length + a.length) % a.length;
    a.forEach((j) => {
      j.element.classList.remove(g.activeClassName || fo);
    });
    const U = a[L];
    return U.element.classList.add(g.activeClassName || fo), s.currentIndex = L, h(), S && I(U.element), s;
  }, v = (_, S, g, L) => {
    var U;
    const j = e();
    if (!j)
      return;
    const Y = f(), Q = _.data;
    let M = 0, z;
    const N = _.ownerDocument.createDocumentFragment();
    let X = !1;
    for (S.lastIndex = 0; (z = S.exec(Q)) && L.length < g; ) {
      if (!z[0]) {
        S.lastIndex += 1;
        continue;
      }
      z.index > M && N.appendChild(_.ownerDocument.createTextNode(Q.slice(M, z.index)));
      const Z = _.ownerDocument.createElement("mark");
      Z.className = Y.className || Tf, Z.textContent = z[0], Z.dataset.searchMatchId = `viewer-search-match-${L.length + 1}`, o.add(Z), N.appendChild(Z), X = !0;
      const re = bf(_.parentElement, i, j);
      L.push({
        id: Z.dataset.searchMatchId,
        index: L.length,
        text: z[0],
        anchor: re,
        line: re?.line,
        page: re?.page,
        element: Z
      }), M = z.index + z[0].length;
    }
    X && (M < Q.length && N.appendChild(_.ownerDocument.createTextNode(Q.slice(M))), (U = _.parentNode) === null || U === void 0 || U.replaceChild(N, _));
  }, F = () => {
    T();
    const _ = e(), S = Of(_);
    !l || !_ || !S || po(_) || (c = new S(D), c.observe(_, {
      childList: !0,
      subtree: !0,
      characterData: !0
    }));
  }, O = () => {
    if (!l)
      return;
    const _ = Wf(e());
    if (_?.setTimeout) {
      _.setTimeout(F, 0);
      return;
    }
    setTimeout(F, 0);
  }, W = async (_, S = 0) => {
    const g = Lf(_), L = f();
    s.query = g, T(), u = !0;
    try {
      m();
      const U = e();
      if (!g || L.enabled === !1 || !U) {
        const X = await x((Z) => {
          var re;
          return (re = Z.clear) === null || re === void 0 ? void 0 : re.call(Z);
        }, g);
        return X || s;
      }
      const j = await x((X) => X.search(g, L), g);
      if (j)
        return j;
      await r?.();
      const Y = e();
      if (!Y)
        return s;
      i = uo(Y);
      const Q = Ff(g, L), M = Math.max(1, L.maxMatches || If), z = [], N = Mf(Y);
      for (const X of N) {
        if (z.length >= M)
          break;
        v(X, Q, M, z);
      }
      a = z, h(), z.length && y(S, !0);
    } finally {
      u = !1, O();
    }
    return s;
  }, D = () => {
    var _;
    const S = f();
    !s.query || u || S.enabled === !1 || (d !== null && clearTimeout(d), d = setTimeout(() => {
      d = null, W(s.query, Math.max(0, s.currentIndex));
    }, (_ = S.debounce) !== null && _ !== void 0 ? _ : 180));
  };
  return {
    get anchors() {
      return i;
    },
    state: s,
    getInternalMatches: () => a,
    observe() {
      l = !0, F();
    },
    async refreshAnchors() {
      return await r?.(), i = uo(e() || null), i;
    },
    search: (_) => W(_, 0),
    next: async () => await x((S) => {
      var g, L;
      return ((g = S.next) === null || g === void 0 ? void 0 : g.call(S)) || ((L = S.getState) === null || L === void 0 ? void 0 : L.call(S));
    }) || y(s.currentIndex + 1),
    previous: async () => await x((S) => {
      var g, L;
      return ((g = S.previous) === null || g === void 0 ? void 0 : g.call(S)) || ((L = S.getState) === null || L === void 0 ? void 0 : L.call(S));
    }) || y(s.currentIndex - 1),
    clear: async () => {
      s.query = "", T(), u = !0;
      try {
        m();
        const _ = await x((S) => {
          var g;
          return (g = S.clear) === null || g === void 0 ? void 0 : g.call(S);
        }, "");
        return _ || s;
      } finally {
        u = !1, O();
      }
    },
    destroy() {
      l = !1, T(), d !== null && (clearTimeout(d), d = null), m();
    }
  };
}, El = (e) => vl(e), Vf = ({ root: e, anchors: t }) => wf(e || null, t), Uf = ({ root: e, searchTarget: t, searchOptions: r, waitForDomUpdate: n, preferredScrollContainer: i, getAiOptions: a, onSearchChange: o, onLocationChange: s }) => {
  let c = null;
  const l = Bf({
    root: e,
    options: r,
    waitForDomUpdate: n,
    preferredScrollContainer: () => {
      var u, f;
      return (f = (u = i?.()) !== null && u !== void 0 ? u : c?.getScrollContainer()) !== null && f !== void 0 ? f : null;
    }
  }), d = _f(t, l);
  return c = Hf({
    root: e,
    searchController: {
      getAnchors: () => t.anchors.value,
      getSearchState: () => t.state,
      observe: d.observe,
      refreshAnchors: d.refreshAnchors,
      search: d.search,
      clear: d.clear,
      next: d.next,
      previous: d.previous
    },
    getAiOptions: a,
    onSearchChange: o,
    onLocationChange: s
  }), {
    ...c,
    destroyDocumentFeatures: d.destroy
  };
}, zf = ({ state: e, onChange: t }) => {
  const r = El(e);
  return t?.(r), !0;
}, Gf = ({ anchor: e, onChange: t }) => (t?.(e), !0), Hf = ({ root: e, searchController: t, getAiOptions: r, onSearchChange: n, onLocationChange: i }) => {
  const a = () => e() || null, o = () => t.getAnchors(), s = () => El(t.getSearchState()), c = () => {
    const m = s();
    return zf({
      state: m,
      onChange: n
    }), m;
  }, l = () => Vf({
    root: a(),
    anchors: o()
  }), d = () => {
    const m = l();
    return Gf({
      anchor: m,
      onChange: i
    }), m;
  }, u = (m) => m?.notify === !1 ? l() : d(), f = async (m) => {
    t.observe();
    const x = await t.refreshAnchors();
    return u(m), x;
  }, h = async (m) => (o().length || await f(m), o()), w = (m, x) => {
    const T = vf(a(), m);
    return u(x), T;
  };
  return {
    refreshDocumentIndex: f,
    async clearDocumentState() {
      return await t.clear(), s();
    },
    getScrollContainer() {
      return wl(a());
    },
    async searchDocument(m) {
      return await t.search(m), c();
    },
    async clearDocumentSearch() {
      return await t.clear(), c();
    },
    async nextSearchResult() {
      return await t.next(), d(), c();
    },
    async previousSearchResult() {
      return await t.previous(), d(), c();
    },
    getSearchState: s,
    async collectDocumentAnchors(m) {
      return await f(m), o();
    },
    getCurrentDocumentAnchor: l,
    scrollToLoadedAnchor: w,
    async scrollToAnchor(m, x) {
      return await h(x), w(m, x);
    },
    async scrollToLine(m, x) {
      return await h(x), w(m, x);
    },
    getDocumentTextChunks(m) {
      return cf(o(), m ?? r?.());
    }
  };
};
function $f(e, t) {
  const r = e.ownerDocument.defaultView;
  if (!r)
    return () => {
    };
  let n = !1, i = 0, a = !1, o = null, s = null, c = null;
  const l = (y) => {
    const v = t.settings();
    return v !== !1 && (typeof v != "object" || v[y] !== !1) && t.enabled();
  }, d = (y) => y.composedPath().some((v) => v instanceof r.Element && v.matches('button,a[href],input,textarea,select,[contenteditable]:not([contenteditable="false"])')), u = (y, v) => {
    var F, O;
    const W = v.getState();
    return Math.min((F = W.maxScale) !== null && F !== void 0 ? F : 4, Math.max((O = W.minScale) !== null && O !== void 0 ? O : 0.1, y));
  }, f = () => {
    !n && !a && !i && o !== null && (i = r.requestAnimationFrame(() => {
      i = 0, h();
    }));
  }, h = async () => {
    const y = o, v = s;
    if (o = null, s = null, n || !t.enabled() || y === null || !v?.setZoom || v !== t.provider())
      return;
    const F = y >= v.getState().scale ? "zoom-in" : "zoom-out";
    a = !0;
    try {
      if (!await t.beforeZoom(F) || n || !t.enabled() || v !== t.provider())
        return;
      await v.setZoom(u(y, v)), !n && v === t.provider() && t.onZoom();
    } catch {
    } finally {
      a = !1, f();
    }
  }, w = (y, v) => {
    o = u(y, v), s = v, f();
  }, m = (y) => {
    if (y.defaultPrevented || !l("wheel") || !(y.ctrlKey || y.metaKey) || d(y) || !Number.isFinite(y.deltaY) || y.deltaY === 0)
      return;
    const v = t.provider();
    if (!v?.setZoom)
      return;
    const F = y.deltaMode === 1 ? 16 : y.deltaMode === 2 ? Math.max(1, e.clientHeight) : 1, O = s === v && o !== null ? o : v.getState().scale;
    w(O * Math.exp(-Math.max(-1e3, Math.min(1e3, y.deltaY * F)) * 2e-3), v), y.preventDefault();
  }, x = (y) => Math.hypot(y[0].clientX - y[1].clientX, y[0].clientY - y[1].clientY), T = (y) => {
    if (y.defaultPrevented || y.touches.length !== 2 || !l("pinch") || d(y))
      return;
    const v = t.provider(), F = x(y.touches);
    !v?.setZoom || !Number.isFinite(F) || F <= 0 || (c = { distance: F, scale: v.getState().scale, provider: v }, y.preventDefault());
  }, b = (y) => {
    if (!c || y.touches.length !== 2 || !l("pinch") || c.provider !== t.provider()) {
      c = null;
      return;
    }
    const v = x(y.touches);
    !Number.isFinite(v) || v <= 0 || (w(c.scale * v / c.distance, c.provider), y.preventDefault());
  }, I = (y) => {
    y.touches.length !== 2 && (c = null);
  };
  return e.addEventListener("wheel", m, { passive: !1 }), e.addEventListener("touchstart", T, { passive: !1 }), e.addEventListener("touchmove", b, { passive: !1 }), e.addEventListener("touchend", I), e.addEventListener("touchcancel", I), () => {
    n = !0, o = null, s = null, c = null, i && r.cancelAnimationFrame(i), e.removeEventListener("wheel", m), e.removeEventListener("touchstart", T), e.removeEventListener("touchmove", b), e.removeEventListener("touchend", I), e.removeEventListener("touchcancel", I);
  };
}
const Nr = (e) => ({
  scale: e.scale,
  label: e.label,
  canZoomIn: e.canZoomIn,
  canZoomOut: e.canZoomOut,
  canReset: e.canReset,
  minScale: e.minScale,
  maxScale: e.maxScale
}), yn = (e, t) => {
  const r = bl(t || {});
  return e.scale = r.scale, e.label = r.label, e.canZoomIn = r.canZoomIn, e.canZoomOut = r.canZoomOut, e.canReset = r.canReset, e.minScale = r.minScale, e.maxScale = r.maxScale, e;
}, Wy = () => {
  const e = /* @__PURE__ */ new Set();
  return {
    emit() {
      e.forEach((t) => t());
    },
    subscribe(t) {
      return e.add(t), () => {
        e.delete(t);
      };
    },
    clear() {
      e.clear();
    }
  };
}, jf = (e) => {
  var t, r;
  return ((r = (t = e?.ownerDocument) === null || t === void 0 ? void 0 : t.defaultView) === null || r === void 0 ? void 0 : r.MutationObserver) || (typeof MutationObserver < "u" ? MutationObserver : void 0);
}, Xf = ({ root: e, enabled: t, gestures: r, beforeZoom: n, onChange: i }) => {
  let a = null, o = null, s = null, c = null, l = !1;
  const d = bl(), u = () => {
    i?.(Nr(d));
  }, f = () => {
    o?.(), o = null, a = null, yn(d, null);
  }, h = () => {
    var x, T;
    if (t?.() === !1)
      return f(), null;
    const b = ya(e());
    return b !== a && (o?.(), a = b, o = ((x = b?.subscribe) === null || x === void 0 ? void 0 : x.call(b, () => {
      yn(d, b.getState()), l || u();
    })) || null), yn(d, ((T = b?.getState) === null || T === void 0 ? void 0 : T.call(b)) || null), b;
  }, w = () => {
    s?.disconnect(), s = null, c?.(), c = null;
  }, m = async (x, T) => {
    const b = h();
    if (!b || n && await n(x) === !1)
      return Nr(d);
    l = !0;
    try {
      const I = await T(b);
      return yn(d, I || b.getState()), Nr(d);
    } finally {
      l = !1;
    }
  };
  return {
    get provider() {
      return a;
    },
    state: d,
    hasProvider() {
      return !!h();
    },
    refreshProvider: h,
    observe() {
      w();
      const x = e();
      x && (c = $f(x, {
        provider: h,
        enabled: () => t?.() !== !1,
        settings: () => r?.(),
        beforeZoom: (b) => {
          var I;
          return (I = n?.(b)) !== null && I !== void 0 ? I : !0;
        },
        onZoom: () => {
          h(), u();
        }
      }));
      const T = jf(x);
      if (!x || !T) {
        h();
        return;
      }
      s = new T(() => {
        h();
      }), s.observe(x, {
        childList: !0,
        subtree: !0
      }), h();
    },
    clearProvider: f,
    getState() {
      return Nr(d);
    },
    zoomIn: () => m("zoom-in", (x) => x.zoomIn()),
    zoomOut: () => m("zoom-out", (x) => x.zoomOut()),
    resetZoom: () => m("zoom-reset", (x) => x.resetZoom()),
    destroy() {
      w(), f();
    }
  };
}, Kf = [
  "auto",
  "contain",
  "cover",
  "width",
  "height",
  "actual",
  "scale-down"
], Zf = [
  "until-interaction",
  "always",
  "initial"
], Zi = "until-interaction", xl = 0, qf = 8, Yf = (e) => !!e && typeof e == "object" && !Array.isArray(e), bo = (e) => typeof e == "string" && Kf.includes(e), Jf = (e) => typeof e == "string" && Zf.includes(e), wo = (e) => {
  const t = Number(e);
  return Number.isFinite(t) && t > 0 ? t : void 0;
}, Qf = (e) => {
  const t = Number(e);
  return Number.isFinite(t) && t > 0 ? t : xl;
}, mr = (e) => {
  if (e == null || e === !1)
    return null;
  if (bo(e))
    return {
      mode: e,
      resize: Zi,
      padding: xl
    };
  if (!Yf(e))
    return null;
  const t = wo(e.minScale), r = wo(e.maxScale), n = t !== void 0 && r !== void 0 && r < t ? t : r;
  return {
    mode: bo(e.mode) ? e.mode : "auto",
    resize: Jf(e.resize) ? e.resize : Zi,
    padding: Qf(e.padding),
    minScale: t,
    maxScale: n
  };
}, em = (e, t, r) => {
  let n = e;
  return Number.isFinite(t) && (n = Math.max(Number(t), n)), Number.isFinite(r) && (n = Math.min(Number(r), n)), n;
}, tm = ({ mode: e, viewportWidth: t, viewportHeight: r, contentWidth: n, contentHeight: i, minScale: a, maxScale: o }) => {
  if (t <= 0 || r <= 0 || n <= 0 || i <= 0)
    return;
  const s = t / n, c = r / i, l = Math.min(s, c), d = Math.max(s, c), u = (() => {
    switch (e) {
      case "cover":
        return d;
      case "width":
        return s;
      case "height":
        return c;
      case "actual":
        return 1;
      case "scale-down":
        return Math.min(1, l);
      default:
        return l;
    }
  })();
  if (!(!Number.isFinite(u) || u <= 0))
    return em(u, a, o);
};
function Ny(e, t, r) {
  var n;
  const i = (n = t.ownerDocument.defaultView) === null || n === void 0 ? void 0 : n.getComputedStyle(t), a = (c) => Number.parseFloat(c || "0") || 0, o = r?.viewportWidth || e.offsetWidth || e.clientWidth, s = r?.viewportHeight || e.offsetHeight || e.clientHeight;
  return {
    viewportWidth: Math.max(1, Math.floor(o - a(i?.paddingLeft) - a(i?.paddingRight))),
    viewportHeight: Math.max(1, Math.floor(s - a(i?.paddingTop) - a(i?.paddingBottom)))
  };
}
const rm = (e) => {
  var t, r;
  if (!e)
    return !1;
  const n = Number((t = e.scale) !== null && t !== void 0 ? t : (r = e.zoom) === null || r === void 0 ? void 0 : r.scale);
  if (Number.isFinite(n) && n > 0 || Number.isFinite(e.page) || Number.isFinite(e.rotation) || e.navigation && Object.keys(e.navigation).length > 0 || e.extra && Object.keys(e.extra).length > 0)
    return !0;
  const i = e.scroll || {};
  return ["top", "left", "topRatio", "leftRatio"].some((a) => {
    const o = i[a];
    return Number.isFinite(o);
  });
}, Br = (e, t, r = "viewer", n = "none") => ({
  applied: !1,
  mode: e.mode,
  resize: e.resize,
  source: r,
  reason: t,
  provider: n
}), vo = (e, t, r) => ({
  applied: !!e?.applied,
  mode: e?.mode || t.mode,
  resize: e?.resize || t.resize,
  scale: e?.scale,
  source: e?.source || t.source,
  reason: e?.reason,
  provider: e?.provider || r,
  state: e?.state
}), nm = (e) => e === "pending" || e === "retry" || e === "image-not-ready" || e === "unmeasurable", im = (e) => {
  var t;
  const r = (t = e.getBoundingClientRect) === null || t === void 0 ? void 0 : t.call(e);
  return {
    width: Math.max(0, r?.width || e.clientWidth || 0),
    height: Math.max(0, r?.height || e.clientHeight || 0)
  };
}, am = ({ root: e, enabled: t, getFit: r = () => {
}, onFit: n }) => {
  let i = null, a = null, o = null, s = !1, c = 0;
  const l = () => {
    var b;
    const I = e();
    return ((b = I?.ownerDocument) === null || b === void 0 ? void 0 : b.defaultView) || (typeof window < "u" ? window : void 0);
  }, d = () => {
    if (a === null)
      return;
    const b = l();
    b?.cancelAnimationFrame && b.cancelAnimationFrame(a), a = null;
  }, u = () => {
    o && clearTimeout(o), o = null;
  }, f = (b, I) => {
    const y = b === void 0 ? r() : b;
    return y != null ? mr(y) : I === "api" ? mr("auto") : null;
  }, h = (b, I, y) => {
    c >= qf || (u(), c += 1, o = setTimeout(() => {
      o = null, w(b, { source: I, reason: y === "api" ? "api" : "retry" });
    }, 32 * c));
  }, w = async (b, I = {}) => {
    const y = I.source || "api", v = I.reason || "api", F = f(b, v);
    if (!F)
      return {
        applied: !1,
        mode: "auto",
        resize: Zi,
        source: y,
        reason: "not-configured",
        provider: "none"
      };
    if (t?.() === !1)
      return Br(F, "disabled", y);
    const O = e();
    if (!O)
      return h(b, y, v), Br(F, "no-root", y);
    const W = im(O);
    if (W.width <= 0 || W.height <= 0)
      return h(b, y, v), Br(F, "zero-size", y);
    const D = {
      ...F,
      source: y,
      reason: v,
      viewportWidth: Math.max(0, W.width - F.padding * 2),
      viewportHeight: Math.max(0, W.height - F.padding * 2),
      container: O
    }, _ = Ea(O);
    let S = null;
    if (_?.fit) {
      const U = vo(await _.fit(D), D, "view-state");
      if (U.applied)
        return c = 0, n?.(U), U;
      S = U;
    }
    const g = ya(O);
    if (g?.fit) {
      const U = vo(await g.fit(D), D, "zoom");
      if (U.applied)
        return c = 0, n?.(U), U;
      S = U;
    }
    const L = Br(F, _ || g ? "unsupported" : "no-provider", y);
    return (L.reason === "no-provider" || nm(S?.reason)) && h(b, y, v), L;
  }, m = (b = "resize") => {
    const I = mr(r());
    if (!I || I.resize === "initial" || I.resize === "until-interaction" && s)
      return;
    d();
    const y = l(), v = () => {
      a = null, w(void 0, { source: "viewer", reason: b });
    };
    if (y?.requestAnimationFrame) {
      a = y.requestAnimationFrame(v);
      return;
    }
    a = setTimeout(v, 16);
  }, x = () => {
    d(), i?.disconnect(), i = null;
  };
  return {
    normalize: mr,
    fit: async (b, I) => (u(), s = !1, w(b, {
      source: I?.source || "api",
      reason: I?.reason || "api"
    })),
    applyInitialFit: async (b = {}) => {
      if (u(), c = 0, s = !1, b.skip) {
        const I = mr(r()) || mr("auto");
        return Br(I, "initial-view-state", "initial");
      }
      return w(void 0, { source: "initial", reason: "initial" });
    },
    scheduleFit: m,
    observe() {
      var b, I;
      x();
      const y = e(), v = ((I = (b = y?.ownerDocument) === null || b === void 0 ? void 0 : b.defaultView) === null || I === void 0 ? void 0 : I.ResizeObserver) || (typeof ResizeObserver < "u" ? ResizeObserver : void 0);
      !y || !v || (i = new v(() => m("resize")), i.observe(y));
    },
    markUserInteraction() {
      s = !0, u();
    },
    resetAutoFit() {
      s = !1, c = 0;
    },
    destroy() {
      x(), u(), c = 0;
    }
  };
}, at = (e) => e ? {
  ...e,
  spreadsheet: e.spreadsheet ? {
    ...e.spreadsheet,
    range: e.spreadsheet.range ? { ...e.spreadsheet.range } : void 0
  } : void 0,
  zoom: e.zoom ? { ...e.zoom } : void 0,
  scroll: e.scroll ? { ...e.scroll } : void 0,
  navigation: e.navigation ? { ...e.navigation } : void 0,
  extra: e.extra ? { ...e.extra } : void 0
} : null, om = (e, t = {}) => ({
  state: at(e) || {},
  action: t.action || "init",
  source: t.source || "viewer",
  timestamp: t.timestamp || Date.now()
}), sm = () => {
  const e = /* @__PURE__ */ new Set();
  return {
    emit(t) {
      e.forEach((r) => r(t));
    },
    subscribe(t) {
      return e.add(t), () => {
        e.delete(t);
      };
    }
  };
}, Sl = (e) => {
  var t;
  return ((t = e.ownerDocument) === null || t === void 0 ? void 0 : t.defaultView) || (typeof window < "u" ? window : void 0);
}, yi = (e) => {
  const t = Sl(e);
  return new Promise((r) => {
    if (t?.requestAnimationFrame) {
      t.requestAnimationFrame(() => r());
      return;
    }
    setTimeout(r, 16);
  });
}, lm = (e) => {
  const t = Math.max(0, e.scrollHeight - e.clientHeight), r = Math.max(0, e.scrollWidth - e.clientWidth);
  return {
    top: e.scrollTop || 0,
    left: e.scrollLeft || 0,
    width: e.scrollWidth || 0,
    height: e.scrollHeight || 0,
    clientWidth: e.clientWidth || 0,
    clientHeight: e.clientHeight || 0,
    topRatio: t > 0 ? (e.scrollTop || 0) / t : 0,
    leftRatio: r > 0 ? (e.scrollLeft || 0) / r : 0
  };
}, yo = (e, t, r) => {
  if (Number.isFinite(e))
    return Number(e);
  if (Number.isFinite(t))
    return Number(t) * r;
}, cm = ({ host: e, renderer: t, scrollTarget: r }) => {
  var n, i;
  const a = sm(), o = Sl(e);
  let s = !1, c = 0, l = 0, d = null;
  const u = () => typeof r == "function" ? r() || e : r || wl(e) || e, f = () => ya(e), h = () => {
    var v, F;
    const O = (F = (v = f()) === null || v === void 0 ? void 0 : v.getState) === null || F === void 0 ? void 0 : F.call(v), W = u();
    return {
      renderer: t,
      scale: O?.scale,
      zoom: O,
      scroll: W ? lm(W) : void 0
    };
  }, w = (v, F = "viewer") => {
    if (s)
      return h();
    const O = h();
    return a.emit(om(O, { action: v, source: F })), O;
  }, m = () => {
    l = Math.max(l, Date.now() + 180);
  }, x = (v) => {
    if (!v)
      return;
    const F = u(), O = Math.max(0, F.scrollHeight - F.clientHeight), W = Math.max(0, F.scrollWidth - F.clientWidth), D = yo(v.top, v.topRatio, O), _ = yo(v.left, v.leftRatio, W);
    m(), D !== void 0 && (F.scrollTop = Math.min(Math.max(0, D), O)), _ !== void 0 && (F.scrollLeft = Math.min(Math.max(0, _), W));
  }, T = async (v) => {
    var F, O, W, D;
    const _ = f();
    if (_?.fit)
      return _.fit(v);
    if (!_?.setZoom)
      return {
        applied: !1,
        mode: v.mode,
        resize: v.resize,
        source: v.source,
        reason: "zoom-provider-unavailable",
        provider: "view-state"
      };
    const S = _.getState(), g = Number(S.scale) > 0 ? Number(S.scale) : 1, L = u(), U = v.viewportWidth || L.clientWidth || e.clientWidth, j = v.viewportHeight || L.clientHeight || e.clientHeight, Y = Math.max(L.scrollWidth || 0, e.scrollWidth || 0, ((F = L.getBoundingClientRect) === null || F === void 0 ? void 0 : F.call(L).width) || 0), Q = Math.max(L.scrollHeight || 0, e.scrollHeight || 0, ((O = L.getBoundingClientRect) === null || O === void 0 ? void 0 : O.call(L).height) || 0), M = tm({
      mode: v.mode,
      viewportWidth: U,
      viewportHeight: j,
      contentWidth: Y / g,
      contentHeight: Q / g,
      minScale: (W = v.minScale) !== null && W !== void 0 ? W : S.minScale,
      maxScale: (D = v.maxScale) !== null && D !== void 0 ? D : S.maxScale
    });
    if (!M)
      return {
        applied: !1,
        mode: v.mode,
        resize: v.resize,
        source: v.source,
        reason: "unmeasurable",
        provider: "view-state"
      };
    m(), await _.setZoom(M), await yi(e);
    const z = w("fit", v.source);
    return {
      applied: !0,
      mode: v.mode,
      resize: v.resize,
      scale: M,
      source: v.source,
      provider: "view-state",
      state: z
    };
  }, b = () => {
    if (s || Date.now() < l || c)
      return;
    c = (o?.requestAnimationFrame || ((F) => setTimeout(() => F(Date.now()), 16)))(() => {
      c = 0, w("scroll", "user");
    });
  }, I = {
    getState: h,
    async applyState(v, F = {}) {
      var O, W;
      const D = F.source || "api", _ = F.action || "restore", S = F.notify !== !1, g = f(), L = Number((O = v.scale) !== null && O !== void 0 ? O : (W = v.zoom) === null || W === void 0 ? void 0 : W.scale);
      return m(), Number.isFinite(L) && g?.setZoom && await g.setZoom(L), await yi(e), x(v.scroll), await yi(e), x(v.scroll), S ? w(_, D) : h();
    },
    fit: T,
    subscribe: a.subscribe
  };
  e.dataset.viewerViewStateProvider = "generic", yf(e, I), (n = e.addEventListener) === null || n === void 0 || n.call(e, "scroll", b, {
    capture: !0,
    passive: !0
  });
  const y = f();
  return d = ((i = y?.subscribe) === null || i === void 0 ? void 0 : i.call(y, () => {
    w("zoom-change", "viewer");
  })) || null, {
    provider: I,
    destroy() {
      var v;
      s = !0, d?.(), d = null, c && o?.cancelAnimationFrame && o.cancelAnimationFrame(c), c = 0, (v = e.removeEventListener) === null || v === void 0 || v.call(e, "scroll", b, !0), Ef(e);
    }
  };
}, dm = (e) => {
  var t, r;
  return ((r = (t = e?.ownerDocument) === null || t === void 0 ? void 0 : t.defaultView) === null || r === void 0 ? void 0 : r.MutationObserver) || (typeof MutationObserver < "u" ? MutationObserver : void 0);
}, um = ({ root: e, enabled: t, onChange: r }) => {
  let n = null, i = null, a = null, o = null, s = 0, c = !1;
  const l = () => {
    var w;
    return at(((w = n?.getState) === null || w === void 0 ? void 0 : w.call(n)) || null);
  }, d = (w, m) => (o = at(w), m && o && r?.({
    ...m,
    state: at(m.state) || o
  }), at(o)), u = () => (s += 1, i?.(), i = null, n = null, d(null)), f = () => {
    var w;
    if (c || t?.() === !1)
      return u(), null;
    const m = Ea(e());
    return m !== n && (s += 1, i?.(), n = m, i = ((w = m?.subscribe) === null || w === void 0 ? void 0 : w.call(m, (x) => {
      c || n !== m || d(x.state, x);
    })) || null), d(l()), m;
  }, h = () => {
    a?.disconnect(), a = null;
  };
  return {
    get provider() {
      return n;
    },
    get state() {
      return at(o);
    },
    hasProvider() {
      return !!f();
    },
    refreshProvider: f,
    observe() {
      h();
      const w = e(), m = dm(w);
      if (!w || !m) {
        f();
        return;
      }
      a = new m(() => {
        f();
      }), a.observe(w, {
        childList: !0,
        subtree: !0
      }), f();
    },
    clearProvider: u,
    getState() {
      return f(), at(o);
    },
    async applyState(w, m) {
      const x = f();
      if (!x?.applyState)
        return at(o);
      const T = ++s, b = await x.applyState(at(w) || {}, m);
      return c || x !== f() ? at(o) : T !== s ? at(b || x.getState()) : (d(b || x.getState()), at(o));
    },
    destroy() {
      c = !0, h(), u();
    }
  };
}, wr = (e, t) => {
  const r = URL.createObjectURL(e), n = document.createElement("a");
  n.href = r, n.download = t, n.rel = "noopener", document.body.appendChild(n), n.click(), n.remove(), window.setTimeout(() => URL.revokeObjectURL(r), 4e3);
}, pm = (e, t) => {
  const r = document.createElement("a");
  r.href = e, r.download = t, r.rel = "noopener", r.target = "_blank", document.body.appendChild(r), r.click(), r.remove();
}, fm = [
  "display",
  "position",
  "top",
  "right",
  "bottom",
  "left",
  "box-sizing",
  "width",
  "height",
  "min-width",
  "min-height",
  "max-width",
  "max-height",
  "margin-top",
  "margin-right",
  "margin-bottom",
  "margin-left",
  "padding-top",
  "padding-right",
  "padding-bottom",
  "padding-left",
  "border-top",
  "border-right",
  "border-bottom",
  "border-left",
  "border-radius",
  "transform",
  "transform-origin",
  "vertical-align",
  "float",
  "clear",
  "opacity",
  "visibility",
  "z-index",
  "align-self",
  "justify-self",
  "flex-grow",
  "flex-shrink",
  "flex-basis",
  "order",
  "grid-area"
], By = (e, t) => {
  const r = Array.from(e.querySelectorAll("canvas"));
  Array.from(t.querySelectorAll("canvas")).forEach((i, a) => {
    var o;
    const s = r[a];
    if (s)
      try {
        const c = i.ownerDocument.createElement("img");
        c.src = s.toDataURL("image/png"), c.alt = s.getAttribute("aria-label") || "rendered canvas", c.className = i.className, c.id = i.id, c.style.cssText = i.style.cssText;
        const l = (o = s.ownerDocument.defaultView) === null || o === void 0 ? void 0 : o.getComputedStyle(s);
        if (l)
          for (const d of fm) {
            const u = l.getPropertyValue(d);
            u && c.style.setProperty(d, u, i.style.getPropertyPriority(d));
          }
        (!c.style.width || c.style.width === "auto") && (c.style.width = `${s.width}px`), (!c.style.height || c.style.height === "auto") && (c.style.height = `${s.height}px`), i.replaceWith(c);
      } catch {
      }
  });
}, Pl = (e) => new Promise((t) => {
  var r, n;
  const i = e || globalThis.window, a = ((r = i?.setTimeout) === null || r === void 0 ? void 0 : r.bind(i)) || globalThis.setTimeout.bind(globalThis), o = ((n = i?.clearTimeout) === null || n === void 0 ? void 0 : n.bind(i)) || globalThis.clearTimeout.bind(globalThis);
  let s, c, l = !1;
  const d = () => {
    var u;
    l || (l = !0, c !== void 0 && o(c), s !== void 0 && ((u = i?.cancelAnimationFrame) === null || u === void 0 || u.call(i, s)), t());
  };
  if (c = a(d, i?.requestAnimationFrame ? 250 : 0), !(l || !i?.requestAnimationFrame))
    try {
      s = i.requestAnimationFrame(() => {
        if (!l)
          try {
            s = i.requestAnimationFrame(d);
          } catch {
            d();
          }
      });
    } catch {
      d();
    }
}), Tl = (e, t) => e.complete ? Promise.resolve() : new Promise((r) => {
  let n = !1;
  const i = () => {
    n || (n = !0, clearTimeout(a), e.removeEventListener("load", i), e.removeEventListener("error", i), r());
  }, a = setTimeout(i, t);
  if (e.addEventListener("load", i, { once: !0 }), e.addEventListener("error", i, { once: !0 }), e.complete)
    i();
  else if (typeof e.decode == "function")
    try {
      e.decode().then(i, () => {
        e.complete && i();
      });
    } catch {
      e.complete && i();
    }
}), Il = async (e, t) => {
  if (!e?.fonts)
    return;
  let r;
  try {
    await Promise.race([
      e.fonts.ready,
      new Promise((n) => {
        r = setTimeout(n, t);
      })
    ]);
  } catch {
  } finally {
    r !== void 0 && clearTimeout(r);
  }
}, mm = async (e) => {
  !e || typeof e.querySelectorAll != "function" || await Promise.all(Array.from(e.querySelectorAll("img"), (t) => Tl(t, 5e3)));
}, hm = (e, t) => {
  const r = t, n = globalThis.Buffer;
  if (n)
    return `data:${r};base64,${n.from(e).toString("base64")}`;
  let i = "";
  const a = new Uint8Array(e);
  for (let o = 0; o < a.length; o += 1)
    i += String.fromCharCode(a[o]);
  return `data:${r};base64,${btoa(i)}`;
}, gm = async (e) => {
  if (typeof FileReader == "function")
    try {
      return await new Promise((t, r) => {
        const n = new FileReader();
        n.onload = () => t(String(n.result || "")), n.onerror = () => r(n.error || new Error("Failed to read blob")), n.readAsDataURL(e);
      });
    } catch {
    }
  return hm(await e.arrayBuffer(), e.type || "application/octet-stream");
}, bm = (e) => {
  const t = e.match(/blob:[^\s"'<>)\\]+/g) || [];
  return Array.from(new Set(t));
}, Vy = async (e) => {
  if (!e.includes("blob:") || typeof fetch != "function")
    return e;
  const t = bm(e);
  if (!t.length)
    return e;
  const r = await Promise.all(t.map(async (i) => {
    try {
      const a = await fetch(i);
      if (!a.ok)
        return null;
      const o = await a.blob(), s = await gm(o);
      return s ? [i, s] : null;
    } catch {
      return null;
    }
  }));
  let n = e;
  for (const i of r) {
    if (!i)
      continue;
    const [a, o] = i;
    n = n.split(a).join(o);
  }
  return n;
}, Al = async (e) => {
  const { document: t } = e;
  t.readyState !== "complete" && await new Promise((r) => {
    let n = !1;
    const i = () => {
      n || (n = !0, e.clearTimeout(a), e.removeEventListener("load", i), r());
    }, a = e.setTimeout(i, 1200);
    e.addEventListener("load", i, { once: !0 }), t.readyState === "complete" && i();
  }), await Promise.all([
    ...Array.from(t.images, (r) => Tl(r, 1500)),
    Il(t, 1500)
  ]), await Pl(e);
}, Uy = async (e, t) => t.mode !== "print" || !e?.printStyle ? "" : typeof e.printStyle == "function" ? await e.printStyle(t) : e.printStyle, zy = async (e, t) => {
  var r;
  await ((r = t?.beforeSnapshot) === null || r === void 0 ? void 0 : r.call(t)), await Promise.all([
    mm(e),
    Il(e.ownerDocument, 5e3)
  ]), await Pl(e.ownerDocument.defaultView || void 0);
}, En = (e) => e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), wm = (e) => `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(e)}")`, er = (e, t, r, n) => {
  const i = typeof e == "number" && Number.isFinite(e) ? e : t;
  return Math.min(n, Math.max(r, i));
}, Dl = (e) => e ? e === !0 ? {
  enabled: !0,
  text: "Flyfish Viewer"
} : e.enabled === !1 || !e.text && !e.image ? null : {
  enabled: !0,
  ...e
} : null, kl = (e) => {
  const t = er(e.gapX, 260, 96, 800), r = er(e.gapY, 180, 80, 800), n = er(e.width, e.image ? 160 : 220, 32, t), i = er(e.height, (e.image, 72), 24, r), a = er(e.rotate, -24, -75, 75), o = er(e.opacity, 0.18, 0.02, 0.8), s = (t - n) / 2, c = (r - i) / 2, l = t / 2, d = r / 2;
  if (e.image) {
    const m = En(e.image);
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${r}" viewBox="0 0 ${t} ${r}"><g opacity="${o}" transform="rotate(${a} ${l} ${d})"><image href="${m}" x="${s}" y="${c}" width="${n}" height="${i}" preserveAspectRatio="xMidYMid meet"/></g></svg>`;
  }
  const u = En(e.text || "Flyfish Viewer"), f = er(e.fontSize, 20, 10, 72), h = En(e.color || "#355070"), w = En(e.fontFamily || "Aptos, 'Segoe UI', sans-serif");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${t}" height="${r}" viewBox="0 0 ${t} ${r}"><g opacity="${o}" transform="rotate(${a} ${l} ${d})"><text x="${l}" y="${d}" text-anchor="middle" dominant-baseline="middle" fill="${h}" font-family="${w}" font-size="${f}" font-weight="700">${u}</text></g></svg>`;
}, vm = (e) => {
  const t = Dl(e);
  return t ? wm(kl(t)) : "";
}, Eo = (e) => {
  const t = vm(e);
  return t ? `position:absolute;inset:0;pointer-events:none;background-image:${t};background-repeat:repeat;z-index:20;` : "";
}, xo = (e, t) => new Promise((r, n) => {
  const i = e.createElement("img"), a = setTimeout(() => o(new Error("Image export resource timed out.")), 3e4), o = (s) => {
    clearTimeout(a), i.onload = i.onerror = null, s ? n(s) : r(i);
  };
  i.crossOrigin = "anonymous", i.onload = () => o(), i.onerror = () => o(new Error("Unable to render the export watermark.")), i.src = t;
});
async function Gy(e, t, r, n = 1) {
  if (!["png", "jpeg"].includes(t))
    throw new Error("Unsupported image export format.");
  if (!(e.width > 0 && e.height > 0) || e.width * e.height > 64e6)
    throw new Error("The image export size is empty or exceeds 64 million pixels.");
  const i = e.ownerDocument, a = i.createElement("canvas");
  a.width = e.width, a.height = e.height;
  const o = a.getContext("2d");
  if (!o)
    throw new Error("A Canvas 2D context is required for image export.");
  t === "jpeg" && (o.fillStyle = "#ffffff", o.fillRect(0, 0, a.width, a.height)), o.drawImage(e, 0, 0);
  let s = Dl(r);
  if (s) {
    if (s.image) {
      const f = await xo(i, s.image), h = i.createElement("canvas");
      if (h.width = f.naturalWidth, h.height = f.naturalHeight, !h.width || !h.height || h.width * h.height > 16e6)
        throw new Error("The watermark image size is invalid.");
      const w = h.getContext("2d");
      if (!w)
        throw new Error("Unable to render the export watermark.");
      w.drawImage(f, 0, 0), s = { ...s, image: h.toDataURL("image/png") };
    }
    const l = await xo(i, `data:image/svg+xml;charset=utf-8,${encodeURIComponent(kl(s))}`), d = o.createPattern(l, "repeat");
    if (!d)
      throw new Error("Unable to render the export watermark.");
    const u = Number.isFinite(n) && n > 0 ? n : 1;
    o.save(), o.scale(u, u), o.fillStyle = d, o.fillRect(0, 0, a.width / u, a.height / u), o.restore();
  }
  const c = `image/${t}`;
  return new Promise((l, d) => {
    a.toBlob((u) => {
      u?.type === c && u.size > 0 ? l(u) : d(new Error(`Unable to encode ${t.toUpperCase()} output.`));
    }, c, 0.92);
  });
}
const _l = Object.freeze({
  download: !1,
  print: !1,
  exportHtml: !1,
  zoom: !1,
  zoomIn: !1,
  zoomOut: !1,
  zoomReset: !1
}), hr = (e) => e === !0 || e === "adapter" || e === "provider", ym = (e, t) => {
  var r, n, i, a, o, s, c, l;
  return e ? {
    ...{
      download: ((r = e.capabilities) === null || r === void 0 ? void 0 : r.download) !== !1,
      print: hr((n = e.capabilities) === null || n === void 0 ? void 0 : n.print),
      exportHtml: hr((i = e.capabilities) === null || i === void 0 ? void 0 : i.exportHtml),
      zoom: hr((a = e.capabilities) === null || a === void 0 ? void 0 : a.zoom),
      zoomIn: hr((o = e.capabilities) === null || o === void 0 ? void 0 : o.zoom),
      zoomOut: hr((s = e.capabilities) === null || s === void 0 ? void 0 : s.zoom),
      zoomReset: hr((c = e.capabilities) === null || c === void 0 ? void 0 : c.zoom)
    },
    ...(l = t?.getAvailability) === null || l === void 0 ? void 0 : l.call(t)
  } : { ..._l };
}, So = (e, t) => {
  const r = e.zoom && (t.canZoomIn || t.canZoomOut || t.canReset);
  return {
    ...e,
    zoom: r,
    zoomIn: r && t.canZoomIn,
    zoomOut: r && t.canZoomOut,
    zoomReset: r && t.canReset
  };
}, Em = (e) => ({
  ..._l,
  download: ke(e).length > 0
});
[
  ...Gp,
  ...Hp
];
[
  ...Up,
  ...zp
];
const ei = (e, t, r) => {
  var n, i;
  try {
    if (Intl.NumberFormat.supportedLocalesOf(e).length === 0)
      throw new Error("Locale data unavailable");
    return new Intl.NumberFormat(e, r).format(t);
  } catch {
    const a = r?.style === "percent" ? t * 100 : t, o = Math.max(0, Math.min(20, (n = r?.maximumFractionDigits) !== null && n !== void 0 ? n : 3)), s = Math.max(0, Math.min(o, (i = r?.minimumFractionDigits) !== null && i !== void 0 ? i : 0)), [c, l = ""] = Number.isFinite(a) ? a.toFixed(o).split(".") : [String(a)], d = l.replace(/0+$/, "").padEnd(s, "0"), u = e === "de-DE" ? "." : e === "ru-RU" ? " " : ",", f = e === "de-DE" || e === "ru-RU" ? "," : ".";
    return (r?.useGrouping === !1 ? c : c.replace(/\B(?=(\d{3})+(?!\d))/g, u)) + (d ? f + d : "") + (r?.style === "percent" ? " %" : "");
  }
}, Ll = (e, t, r) => {
  const n = t instanceof Date ? t : new Date(t);
  try {
    if (Intl.DateTimeFormat.supportedLocalesOf(e).length === 0)
      throw new Error("Locale data unavailable");
    return new Intl.DateTimeFormat(e, r).format(n);
  } catch {
    return Number.isNaN(n.getTime()) ? "" : n.toISOString();
  }
}, Fl = (e, t) => {
  const r = Math.max(0, Number.isFinite(t) ? t : 0), n = Math.max(0, Math.min(4, r > 0 ? Math.floor(Math.log(r) / Math.log(1024)) : 0));
  return `${ei(e, r / 1024 ** n, { maximumFractionDigits: n ? 1 : 0 })} ${["B", "KiB", "MiB", "GiB", "TiB"][n]}`;
}, xm = (e, t) => {
  try {
    if (Intl.PluralRules.supportedLocalesOf(e).length === 0)
      throw new Error("Locale data unavailable");
    return new Intl.PluralRules(e).select(t);
  } catch {
    const r = Math.abs(t);
    return e === "ru-RU" ? Number.isInteger(r) ? r % 10 === 1 && r % 100 !== 11 ? "one" : r % 10 >= 2 && r % 10 <= 4 && (r % 100 < 12 || r % 100 > 14) ? "few" : "many" : "other" : (e === "en-US" || e === "de-DE") && r === 1 ? "one" : "other";
  }
}, Sm = (e, t, r) => {
  var n, i, a;
  let o = e, s = (n = no(e)) === null || n === void 0 ? void 0 : n[t];
  if (!s && !(!((i = ji(e)) === null || i === void 0) && i[t]) && (o = "en-US", s = (a = no(o)) === null || a === void 0 ? void 0 : a[t]), !(!s || typeof r != "number" || !Number.isFinite(r)))
    return s[xm(o, r)] || s.other;
}, Bn = /* @__PURE__ */ new WeakMap(), Po = (e) => {
  var t, r;
  return {
    locale: ((t = e?.i18n) === null || t === void 0 ? void 0 : t.locale) || e?.locale,
    messages: ((r = e?.i18n) === null || r === void 0 ? void 0 : r.messages) || e?.messages
  };
}, Ei = (e) => typeof e == "function" || !e ? e : Object.freeze({ ...e }), Pm = (e, t) => {
  if (e === t)
    return !0;
  if (!e || !t || typeof e == "function" || typeof t == "function")
    return !1;
  const r = Object.keys(e);
  return r.length === Object.keys(t).length && r.every((n) => e[n] === t[n]);
}, qi = (e, t = {}) => {
  var r, n, i, a;
  let o = { ...e }, s = Po(e);
  s.messages = Ei(s.messages);
  const c = {};
  let l = !1;
  const d = /* @__PURE__ */ new Set(), u = () => {
    const S = typeof t.ownerDocument == "function" ? t.ownerDocument() : t.ownerDocument;
    return S?.defaultView || (S ? void 0 : typeof window < "u" ? window : void 0);
  };
  let f = u();
  const h = (S) => {
    var g, L;
    if (S && S !== "auto")
      return Cl(S);
    if (t.parent && !S)
      return t.parent.locale;
    if (!f)
      return Yi;
    const U = [...((g = f.navigator) === null || g === void 0 ? void 0 : g.languages) || [], (L = f.navigator) === null || L === void 0 ? void 0 : L.language].filter(Boolean);
    for (const j of U) {
      const Y = Ks(j);
      if (Y)
        return Y;
    }
    return U.length ? Er : Yi;
  }, w = () => {
    var S, g;
    return {
      locale: h(s.locale),
      messages: Ei((S = s.messages) !== null && S !== void 0 ? S : (g = t.parent) === null || g === void 0 ? void 0 : g.options.messages)
    };
  };
  let m = w();
  const x = (S) => [
    ji(S),
    ji(Er)
  ];
  let T = x(m.locale);
  const b = () => {
    var S;
    for (const g of Object.keys(c))
      delete c[g];
    Object.assign(c, (S = t.parent) === null || S === void 0 ? void 0 : S.options, o, m, { i18n: void 0 });
  };
  b();
  const I = (S) => {
    if (!t.onError) {
      console.error(S);
      return;
    }
    try {
      t.onError(S);
    } catch (g) {
      console.error(g);
    }
  }, y = () => {
    for (const S of [...d]) {
      if (l)
        break;
      if (d.has(S))
        try {
          S();
        } catch (g) {
          I(g);
        }
    }
  }, v = (S = !1) => {
    var g, L;
    if (l)
      return;
    const U = u();
    U !== f && ((g = f?.removeEventListener) === null || g === void 0 || g.call(f, "languagechange", W), f = U, (L = f?.addEventListener) === null || L === void 0 || L.call(f, "languagechange", W));
    const j = w(), Y = x(j.locale), Q = j.locale !== m.locale || !Pm(j.messages, m.messages) || Y.some((M, z) => M !== T[z]);
    m = j, T = Y, b(), (Q || S) && y();
  };
  let F, O;
  const W = () => {
    (!s.locale || s.locale === "auto") && v();
  }, D = () => _.destroy(), _ = {
    get locale() {
      return m.locale;
    },
    options: c,
    t: (S, g) => Ee(m, S, g),
    formatNumber: (S, g) => ei(m.locale, S, g),
    formatDateTime: (S, g) => Ll(m.locale, S, g),
    formatBytes: (S) => Fl(m.locale, S),
    subscribe(S) {
      return l ? () => {
      } : (d.add(S), () => {
        d.delete(S);
      });
    },
    update(S) {
      l || (o = { ...S }, s = Po(S), s.messages = Ei(s.messages), v(typeof s.messages == "function"));
    },
    destroy() {
      var S, g;
      l || (l = !0, d.clear(), Bn.delete(c), F?.(), O?.(), (S = f?.removeEventListener) === null || S === void 0 || S.call(f, "languagechange", W), (g = t.signal) === null || g === void 0 || g.removeEventListener("abort", D));
    }
  };
  return Bn.set(c, _), !((r = t.signal) === null || r === void 0) && r.aborted ? _.destroy() : (O = Nd((S) => {
    (S === m.locale || S === Er) && v();
  }), F = (n = t.parent) === null || n === void 0 ? void 0 : n.subscribe(() => v(typeof m.messages == "function")), (i = f?.addEventListener) === null || i === void 0 || i.call(f, "languagechange", W), (a = t.signal) === null || a === void 0 || a.addEventListener("abort", D, { once: !0 })), _;
}, Tm = (e, t, r, n) => qi(e?.options, {
  parent: e?.i18n || t,
  signal: e?.signal,
  ownerDocument: r,
  onError: n
}), Sa = (e) => {
  const t = /* @__PURE__ */ new Map();
  let r = !1;
  const n = (a, o, s) => {
    if (r)
      return () => {
      };
    const c = t.get(a) || /* @__PURE__ */ new Map(), l = c.get(o);
    let d = !1, u;
    const f = () => !r && !d && c.get(o) === h, h = () => {
      if (d)
        return;
      d = !0, c.get(o) === h && (c.delete(o), c.size || t.delete(a));
      const m = u;
      u = void 0, m?.();
    };
    c.set(o, h), t.set(a, c);
    const w = () => {
      f() && s(f);
    };
    try {
      if (l?.(), w(), f()) {
        const m = e?.subscribe(w);
        f() ? u = m : m?.();
      }
    } catch (m) {
      try {
        h();
      } catch {
      }
      throw m;
    }
    return h;
  }, i = (a) => {
    let o = !1, s;
    for (const c of a)
      try {
        c();
      } catch (l) {
        o || (o = !0, s = l);
      }
    if (o)
      throw s;
  };
  return {
    bind(a, o, s) {
      return n(a, o, s);
    },
    text(a, o) {
      if (r)
        return () => {
        };
      if (a.nodeType !== 3 && Array.from(a.childNodes).some((c) => c.nodeType !== 3))
        throw new TypeError("Live i18n text binding requires a dedicated text-only UI label.");
      const s = a.nodeType === 3 ? a : a.childNodes.length === 1 ? a.firstChild : a.ownerDocument.createTextNode("");
      if (s !== a && s.parentNode !== a) {
        for (; a.firstChild; )
          a.removeChild(a.firstChild);
        a.appendChild(s);
      }
      return n(a, "text", (c) => {
        const l = o();
        c() && s.data !== l && (s.data = l);
      });
    },
    attr(a, o, s) {
      if (!/^(aria-[\w-]+|title|placeholder|lang|dir)$/.test(o))
        throw new TypeError("Live i18n binding only supports UI text attributes.");
      return n(a, o, (c) => {
        const l = s();
        c() && a.getAttribute(o) !== l && a.setAttribute(o, l);
      });
    },
    release(a) {
      const o = [];
      for (const [s, c] of [...t])
        (s === a || a.contains(s)) && o.push(...c.values());
      i(o);
    },
    destroy() {
      r || (r = !0, i([...t.values()].flatMap((a) => [...a.values()])));
    }
  };
}, Yi = "zh-CN", Er = "en-US", To = Ks, Im = () => {
  const e = typeof window < "u" ? window.navigator : void 0;
  return e ? Array.from(new Set([
    ...Array.isArray(e.languages) ? e.languages : [],
    e.language
  ].filter((t) => typeof t == "string" && !!t.trim()))) : [];
}, Cl = (e) => {
  if (e && e !== "auto")
    return To(e) || Er;
  const t = Im();
  for (const r of t) {
    const n = To(r);
    if (n)
      return n;
  }
  return t.length > 0 ? Er : Yi;
}, Am = (e) => {
  var t;
  return ((t = e?.i18n) === null || t === void 0 ? void 0 : t.messages) || e?.messages;
}, _n = (e) => {
  var t;
  const r = e && Bn.get(e);
  return r ? r.locale : Cl(((t = e?.i18n) === null || t === void 0 ? void 0 : t.locale) || e?.locale);
}, Dm = (e, t = {}) => e.replace(/\{([a-zA-Z0-9_.-]+)\}/g, (r, n) => {
  const i = t[n];
  return i == null ? "" : String(i);
}), Ee = (e, t, r = {}) => {
  const n = _n(e), i = Am(e), a = typeof i == "function" ? i(t, r, n) : i?.[t], o = a || Sm(n, t, r.count) || ro[n][t] || ro[Er][t] || t, s = a ? r : Object.fromEntries(Object.entries(r).map(([c, l]) => [c, typeof l == "number" ? ei(n, l) : l]));
  return Dm(o, s);
}, km = (e) => {
  const t = e && "subscribe" in e && "t" in e ? e : void 0, r = t ? t.options : e, n = (s, c) => t ? t.t(s, c) : Ee(r, s, c), i = t || r && Bn.get(r), a = Sa(i || void 0), o = (s, c, l) => (a.bind(s, c, l), s);
  return Object.assign(n, {
    release: (s) => {
      s && a.release(s);
    },
    error: (s, c = {}) => {
      const l = Object.freeze({ ...c }), d = Object.assign(new Error(n(s, l)), { code: s, params: l });
      return Object.defineProperty(d, "fileViewerErrorMessage", {
        configurable: !0,
        value: (u) => Ee(u, s, l)
      }), d;
    },
    formatNumber: (s, c) => ei(i?.locale || _n(r), s, c),
    formatDateTime: (s, c) => Ll(i?.locale || _n(r), s, c),
    formatBytes: (s) => Fl(i?.locale || _n(r), s),
    element: (s, c, l, d) => {
      const u = s.createElement(c);
      return l && (u.className = l), typeof d == "function" ? o(u, "textContent", (f) => {
        const h = String(d());
        f() && (u.textContent = h);
      }) : d !== void 0 && (u.textContent = String(d)), u;
    },
    text: (s, c, l) => (s && o(s, "textContent", (d) => {
      const u = n(c, typeof l == "function" ? l() : l);
      d() && (s.textContent = u);
    }), s),
    attr: (s, c, l, d) => (s && o(s, c, (u) => {
      const f = n(l, typeof d == "function" ? d() : d);
      u() && s.setAttribute(c, f);
    }), s),
    bind: (s, c, l = "textContent") => o(s, l, () => c(s))
  });
}, _m = async (e) => {
  const { openFileViewerPrintMaskDesigner: t } = await import("./custom-locales-print-mask-C8qwUjfb.js");
  return t(e);
}, nn = "file-viewer-preview", ti = "preview", Rl = or, Lm = (e) => e && "name" in e && typeof e.name == "string" ? e.name : "", Fm = (e) => e && typeof e.type == "string" ? e.type : "", Cm = ({ buffer: e = null, file: t = null, url: r = null, filename: n = null, mimeType: i = null } = {}) => ({
  buffer: e,
  file: t,
  url: r,
  filename: n,
  mimeType: i || Fm(t) || null
}), Ln = (e, t = ti) => e?.filename || t, Rm = (e, t = ti) => {
  var r;
  return Cm({
    buffer: e?.buffer,
    file: e?.file,
    url: e?.url,
    filename: Ln(e, t),
    mimeType: (r = e?.file) === null || r === void 0 ? void 0 : r.type
  });
}, Mm = (e, t = "preview") => e.filename || Lm(e.file) || t, Xt = ({ filename: e, source: t, fallback: r = nn }) => e || (t ? Mm(t, "") : "") || r, Om = (e) => !!e.buffer || !!e.file || !!e.url, Ml = async (e, t) => e ? await e(t) : !0, Wm = async (e, { source: t, title: r, filename: n, adapter: i = null, watermarkInlineStyle: a, mask: o = null, i18n: s }) => {
  if (!t)
    throw new Error(Ee(s, "error.noExportContent"));
  const { buildFileViewerRenderedHtmlDocument: c } = await import("./custom-locales-export-3psl472T.js");
  return c({
    source: t,
    mode: e,
    title: Xt({
      filename: r || n,
      fallback: nn
    }),
    adapter: i,
    watermarkInlineStyle: a,
    mask: null
  });
}, Io = async ({ source: e, title: t, filename: r, adapter: n = null, watermarkInlineStyle: i, mask: a = null, i18n: o }) => {
  if (!e)
    throw new Error(Ee(o, "error.noExportContent"));
  const { buildFileViewerRenderedDomDocument: s } = await import("./custom-locales-export-3psl472T.js");
  return s({
    source: e,
    mode: "print",
    title: Xt({
      filename: t || r,
      fallback: nn
    }),
    adapter: n,
    watermarkInlineStyle: i,
    mask: a
  });
}, Ol = (e, t) => {
  const r = e.importNode(t, !0), n = e.documentElement;
  n ? n.replaceWith(r) : e.append(r), e.doctype || e.insertBefore(e.implementation.createDocumentType("html", "", ""), r);
}, Wl = '<!doctype html><html lang="en"><head><meta charset="utf-8"></head><body></body></html>', Nm = async (e) => {
  if (e.document.compatMode === "CSS1Compat")
    return;
  const t = e, r = t.URL.createObjectURL(new t.Blob([Wl], {
    type: "text/html;charset=utf-8"
  }));
  try {
    await new Promise((n, i) => {
      let a = !1;
      const o = () => {
        a || (a = !0, globalThis.clearTimeout(s), e.document.compatMode === "CSS1Compat" ? n() : i(new Error("Unable to initialize the print window in standards mode.")));
      }, s = globalThis.setTimeout(o, 1500);
      e.addEventListener("load", o, { once: !0 }), e.location.replace(r);
    });
  } finally {
    t.URL.revokeObjectURL(r);
  }
}, Bm = async (e, t) => {
  const r = e.defaultView;
  if (!r || !e.body)
    throw new Error("Unable to initialize the print frame.");
  const n = e.createElement("iframe");
  n.setAttribute("aria-hidden", "true"), n.tabIndex = -1, Object.assign(n.style, {
    position: "fixed",
    left: "-10000px",
    top: "0",
    width: "1px",
    height: "1px",
    border: "0",
    pointerEvents: "none"
  });
  const i = URL.createObjectURL(new Blob([Wl], {
    type: "text/html;charset=utf-8"
  }));
  let a = !1;
  try {
    await new Promise((d, u) => {
      const f = r.setTimeout(() => {
        u(new Error("Unable to initialize the print frame in standards mode."));
      }, 1500);
      n.addEventListener("load", () => {
        var h;
        r.clearTimeout(f), ((h = n.contentDocument) === null || h === void 0 ? void 0 : h.compatMode) === "CSS1Compat" ? d() : u(new Error("Unable to initialize the print frame in standards mode."));
      }, { once: !0 }), n.src = i, e.body.append(n);
    });
    const { contentWindow: o, contentDocument: s } = n;
    if (!o || !s)
      throw new Error("Unable to access the print frame.");
    Ol(s, t), await Al(o);
    let c;
    const l = () => {
      c !== void 0 && r.clearTimeout(c), n.remove();
    };
    o.addEventListener("afterprint", l, { once: !0 }), o.print(), a = !0, n.isConnected && (c = r.setTimeout(l, 6e4));
  } finally {
    URL.revokeObjectURL(i), a || n.remove();
  }
}, Vm = async ({ source: e, filename: t, beforeOperation: r, i18n: n, throwOnMissingSource: i = !0 }) => {
  var a;
  if (!Om(e)) {
    if (i)
      throw new Error(Ee(n, "error.noDownloadSource"));
    return !1;
  }
  if (!await Ml(r, "download"))
    return !1;
  const o = Xt({
    filename: t,
    source: e,
    fallback: Rl
  });
  return e.buffer && (e.buffer.byteLength > 0 || !e.file && !e.url) ? (wr(new Blob([e.buffer], { type: e.mimeType || ((a = e.file) === null || a === void 0 ? void 0 : a.type) || "application/octet-stream" }), o), !0) : e.file && (e.file.size > 0 || !e.url) ? (wr(e.file, o), !0) : e.url ? (pm(e.url, o), !0) : e.file ? (wr(e.file, o), !0) : (wr(new Blob([e.buffer], { type: e.mimeType || "application/octet-stream" }), o), !0);
}, Um = async ({ download: e = !0, filename: t, beforeOperation: r, i18n: n, ...i }) => {
  if (!await Ml(r, "export-html"))
    return "";
  const a = await Wm("export", {
    ...i,
    filename: t,
    i18n: n
  });
  if (e !== !1) {
    const o = Xt({
      filename: t || i.title,
      fallback: ti
    });
    wr(new Blob([a], { type: "text/html;charset=utf-8" }), `${o}.rendered.html`);
  }
  return a;
}, zm = async ({ autoPrint: e = !0, beforeOperation: t, i18n: r, openWindow: n, printAvailable: i = !0, printWindow: a, ...o }) => {
  if (!i)
    throw new Error(Ee(r, "error.printUnavailable"));
  const s = t ? t("print") : !0;
  if (s === !1)
    return !1;
  if (e && !a && !n) {
    if (!await s)
      return !1;
    if (!o.source)
      throw new Error(Ee(r, "error.noExportContent"));
    const d = await Io({ ...o, i18n: r });
    return await Bm(o.source.ownerDocument, d), !0;
  }
  const c = !a, l = a || n?.() || (typeof window < "u" ? window.open("", "_blank") : null);
  if (!l)
    throw new Error(Ee(r, "error.printWindowBlocked"));
  try {
    if (!await s)
      return c && l.close(), !1;
    const d = await Io({ ...o, i18n: r });
    return await Nm(l), Ol(l.document, d), l.focus(), await Al(l), e !== !1 && l.print(), !0;
  } catch (d) {
    throw c && l.close(), d;
  }
}, Gm = {
  "load-start": "onLoadStart",
  "load-complete": "onLoadComplete",
  "unload-start": "onUnloadStart",
  "unload-complete": "onUnloadComplete"
}, Hm = ["zoom-in", "zoom-out", "zoom-reset"], $m = {
  canZoomIn: "zoom-in",
  canZoomOut: "zoom-out",
  canReset: "zoom-reset"
}, jm = [
  "search",
  "zoom",
  "download",
  "print",
  "exportHtml",
  "theme"
], Xm = ({ phase: e, version: t, source: r, filename: n, file: i, url: a, size: o, bufferSize: s, startedAt: c, duration: l, timestamp: d, reason: u }) => {
  var f;
  const h = va({
    filename: i?.name || n,
    url: a,
    fallback: or
  }), w = d ?? Date.now();
  return {
    phase: e,
    type: Jn(h),
    filename: h,
    source: r,
    url: a,
    file: i || void 0,
    size: (f = o ?? i?.size) !== null && f !== void 0 ? f : s,
    version: t,
    timestamp: w,
    duration: l ?? (e === "load-complete" && typeof c == "number" ? w - c : void 0),
    reason: u
  };
}, Nl = ({ phase: e, source: t, version: r, startedAt: n, timestamp: i, reason: a }) => {
  const o = i ?? Date.now();
  return Xm({
    phase: e,
    filename: t.filename,
    source: t.kind,
    url: t.url,
    file: typeof File < "u" && t.file instanceof File ? t.file : void 0,
    size: t.size,
    version: r,
    timestamp: o,
    duration: e.endsWith("complete") && typeof n == "number" ? o - n : void 0,
    reason: a
  });
}, Km = (e, t, r = Date.now(), n) => {
  const { phase: i, ...a } = t;
  return {
    ...a,
    operation: e,
    label: Ee(n, {
      download: "operation.download",
      print: "operation.print",
      "export-html": "operation.exportHtml",
      "zoom-in": "operation.zoomIn",
      "zoom-out": "operation.zoomOut",
      "zoom-reset": "operation.zoomReset"
    }[e]),
    timestamp: r
  };
}, Zm = (e) => Gm[e], qm = async (e, t, r) => {
  const n = t?.[Zm(e.phase)];
  if (n)
    try {
      await n(e);
    } catch (i) {
      r?.(i, e);
    }
}, Ym = (e, t) => {
  const r = e?.toolbar;
  if (!r || typeof r != "object")
    return [e?.beforeOperation];
  const n = t === "download" ? r.beforeDownload : t === "print" ? r.beforePrint : t === "export-html" ? r.beforeExportHtml : void 0;
  return [e?.beforeOperation, r.beforeOperation, n];
}, Ji = (e, t) => e?.[t] !== !1, Qi = (e, t) => !e || typeof e != "object" ? !0 : Ji(e.permissions, t), ir = (e, t) => Ji(e.items, t) && Ji(e.permissions, t), Jm = (e) => {
  if (e === "search" || e === "zoom" || e === "download" || e === "print")
    return e;
  if (e === "exportHtml" || e === "export-html")
    return "exportHtml";
  if (e === "theme")
    return "theme";
}, xi = (e) => {
  const t = [], r = /* @__PURE__ */ new Set(), n = (i) => {
    const a = Jm(i);
    !a || r.has(a) || (r.add(a), t.push(a));
  };
  return Array.isArray(e?.order) && e.order.forEach(n), jm.forEach(n), t;
}, Qm = (e) => Hm.some((t) => ir(e, t)), eh = async ({ context: e, options: t, onBefore: r, onCancel: n, onError: i }) => {
  r?.(e);
  try {
    if (!Qi(t?.toolbar, e.operation))
      return n?.(e), !1;
    for (const a of Ym(t, e.operation)) {
      if (!a)
        continue;
      if (await a(e) === !1)
        return n?.(e), !1;
    }
  } catch (a) {
    return i?.(a, e), n?.(e), !1;
  }
  return !0;
}, Hy = (e) => {
  const t = e?.toolbar;
  return t === !1 ? {
    download: !1,
    print: !1,
    exportHtml: !1,
    zoom: !1,
    search: !1,
    theme: !1,
    order: xi(void 0)
  } : t && typeof t == "object" ? {
    download: t.download !== !1 && ir(t, "download"),
    print: t.print !== !1 && ir(t, "print"),
    exportHtml: t.exportHtml !== !1 && ir(t, "export-html"),
    zoom: t.zoom !== !1 && Qm(t),
    search: t.search !== !1,
    theme: t.theme !== !1,
    order: xi(t),
    items: t.items,
    permissions: t.permissions,
    position: t.position,
    beforeOperation: t.beforeOperation,
    beforeDownload: t.beforeDownload,
    beforePrint: t.beforePrint,
    beforeExportHtml: t.beforeExportHtml
  } : {
    download: !0,
    print: !0,
    exportHtml: !0,
    zoom: !0,
    search: !0,
    theme: !0,
    order: xi(void 0)
  };
}, $y = (e, t, r = !0) => ({
  download: e.download && t.download,
  print: e.print && t.print,
  exportHtml: e.exportHtml && t.exportHtml,
  zoom: e.zoom && t.zoom,
  search: e.search !== !1 && r,
  theme: e.theme !== !1
}), jy = (e) => !!(e.download || e.print || e.exportHtml || e.zoom || e.search || e.theme), Xy = ({ toolbar: e, zoomState: t, renderedReady: r, hasError: n = !1 }) => {
  const i = !!e.zoom && r && !n && (t.canZoomIn || t.canZoomOut || t.canReset);
  return {
    zoomIn: i && ir(e, "zoom-in"),
    zoomOut: i && ir(e, "zoom-out"),
    zoomReset: i && ir(e, "zoom-reset")
  };
}, Ky = ({ toolbarDisabled: e = !1, availability: t, zoomState: r, action: n }) => {
  const i = $m[n], a = i === "zoom-in" ? t.zoomIn : i === "zoom-out" ? t.zoomOut : t.zoomReset;
  return e || !t.zoom || !a || !r[n];
}, Zy = (e, t) => {
  const r = e?.toolbar, n = r && typeof r == "object" ? r.position : "auto";
  return n === "top" || n === "top-center" || n === "bottom-right" ? n : t === "pdf" ? "bottom-right" : "top";
}, th = (e) => Qi(e?.toolbar, "download") && Qi(e?.toolbar, "export-html"), rh = ({ getOptions: e, isCurrent: t, beforeDownload: r }) => async (n) => {
  var i, a;
  const o = () => t() && th(e());
  if (!o() || !await r() || !o())
    return !1;
  const s = (i = e()) === null || i === void 0 ? void 0 : i.watermark, c = JSON.stringify(s), l = s && typeof s == "object" ? Object.freeze({ ...s }) : s, d = await n(l);
  return !o() || JSON.stringify((a = e()) === null || a === void 0 ? void 0 : a.watermark) !== c ? !1 : (wr(d.blob, d.filename), !0);
}, nh = 96, Kt = (e) => !Number.isFinite(e) || e <= 0 ? 0 : Number(e.toFixed(3)), vr = (e) => `${Kt(e)}px`, Ao = (e) => `${Number((Kt(e) / nh).toFixed(4))}in`, Vr = (e) => {
  const t = Number.parseFloat(e);
  return Number.isFinite(t) && t > 0 ? t : 0;
}, qy = (e, t = {}) => {
  var r;
  const n = (r = e.ownerDocument.defaultView) === null || r === void 0 ? void 0 : r.getComputedStyle(e), i = n && n.boxSizing !== "border-box" ? ["paddingLeft", "paddingRight", "borderLeftWidth", "borderRightWidth"].reduce((d, u) => d + Vr(n[u]), 0) : 0, a = n && n.boxSizing !== "border-box" ? ["paddingTop", "paddingBottom", "borderTopWidth", "borderBottomWidth"].reduce((d, u) => d + Vr(n[u]), 0) : 0, o = Vr(n?.width || ""), s = Vr(n?.height || "") || Vr(n?.minHeight || ""), c = (o ? o + i : 0) || e.offsetWidth || t.width || e.getBoundingClientRect().width, l = (s ? s + a : 0) || e.offsetHeight || t.height || e.getBoundingClientRect().height;
  return {
    width: Kt(c),
    height: Kt(l)
  };
}, Yy = (e, t, r = {}) => {
  const n = vr(t.width), i = vr(t.height), a = r.heightMode || "fixed";
  e.classList.add("viewer-print-page"), e.style.setProperty("--viewer-print-page-width", n), e.style.setProperty("--viewer-print-page-height", i), e.style.width = n, e.style.maxWidth = "none", e.style.minHeight = i, a === "fixed" ? (e.style.height = i, e.style.overflow = "hidden") : (e.style.height = "auto", e.style.overflow = "visible");
}, Jy = ({ selector: e, width: t, height: r, heightMode: n = "fixed", pages: i }) => {
  const a = vr(t), o = vr(r), s = n === "fixed" ? `height:${o}!important;min-height:${o}!important;overflow:hidden!important;` : `height:auto!important;min-height:${o}!important;overflow:visible!important;`, c = n === "fixed" && i && i.length > 1 && i.every((d) => Number.isFinite(d.width) && d.width > 0 && Number.isFinite(d.height) && d.height > 0) && i.some((d) => Kt(d.width) !== Kt(t) || Kt(d.height) !== Kt(r)) ? i : [], l = c.map((d, u) => {
    const f = `file-viewer-print-page-${u}`, h = vr(d.width), w = vr(d.height);
    return `
      @page ${f} { size: ${h} ${w}; margin: 0; }
      @media print {
        ${e}[data-viewer-print-page-index="${u}"] {
          page: ${f}; width: ${h}!important; height: ${w}!important; min-height: ${w}!important;
        }
      }
    `;
  }).join("");
  return `
    @page { size: ${Ao(t)} ${Ao(r)}; margin: 0; }
    @media print {
      html, body {
        width: ${a};
        min-width: ${a};
        margin: 0 !important;
        padding: 0 !important;
        min-height: 0 !important;
        background: #ffffff !important;
      }
      .viewer-export-shell,
      .viewer-export-content {
        width: ${a} !important;
        min-height: 0 !important;
        margin: 0 !important;
        padding: 0 !important;
      }
      ${e} {
        width: ${a}!important;
        max-width: none!important;
        ${s}
        margin: 0!important;
        box-shadow: none!important;
        border: 0!important;
        break-after: page;
        page-break-after: always;
      }
      ${e}:last-child {
        break-after: auto;
        page-break-after: auto;
      }
    }
    ${l}
    ${c.length ? `@media print {
      html, body, .viewer-export-shell, .viewer-export-content {
        width: auto!important; min-width: 0!important; max-width: none!important;
      }
    }` : ""}
  `;
}, ih = /* @__PURE__ */ new Set(["href", "xlink:href", "src", "poster"]), Bl = /^data:image\/(?:avif|bmp|gif|jpeg|png|webp|x-icon);base64,[A-Za-z0-9+/=\s]+$/i, ri = (e) => {
  let t = "";
  for (const r of e) {
    const n = r.charCodeAt(0);
    n <= 32 || n >= 127 && n <= 159 || (t += r);
  }
  return t.trim();
}, ah = (e) => {
  const t = ri(e);
  return t ? /^#[A-Za-z0-9_.:-]+$/.test(t) || /^(?:https?|mailto|tel):/i.test(t) ? !0 : !t.includes(":") && !t.startsWith("//") && !t.startsWith("\\") : !1;
}, oh = (e, t) => {
  const r = ri(e);
  return t && /^#[A-Za-z0-9_.:-]+$/.test(r) || /^blob:/i.test(r) ? !0 : Bl.test(r);
}, sh = (e) => {
  let t = e.trim();
  const r = t[0];
  return (r === '"' || r === "'") && t[t.length - 1] === r && (t = t.slice(1, -1).trim()), ri(t);
}, lh = (e) => {
  const t = sh(e);
  return /^#[A-Za-z0-9_.:-]+$/.test(t) || /^blob:/i.test(t) || Bl.test(t);
}, Si = (e) => {
  const t = [];
  for (const o of e) {
    const s = o.charCodeAt(0);
    s <= 8 || s === 11 || s === 12 || s >= 14 && s <= 31 || s >= 127 && s <= 159 || t.push(o);
  }
  const r = t.join("");
  if (r.includes("\\") || r.includes("/*") || /@import\b/i.test(r))
    return "";
  const n = [];
  let i = 0, a = 0;
  for (; a < r.length; ) {
    if (!((r.charCodeAt(a) | 32) === 117 && (r.charCodeAt(a + 1) | 32) === 114 && (r.charCodeAt(a + 2) | 32) === 108)) {
      a += 1;
      continue;
    }
    let s = a + 3;
    for (; s < r.length && r[s].trim() === ""; )
      s += 1;
    if (r[s] !== "(") {
      a += 1;
      continue;
    }
    let c = s + 1;
    for (; c < r.length && r[c] !== ")"; )
      c += 1;
    if (c >= r.length)
      return "";
    const l = r.slice(s + 1, c);
    n.push(r.slice(i, a)), n.push(lh(l) ? `url(${l})` : "none"), a = c + 1, i = a;
  }
  return n.push(r.slice(i)), n.join("");
}, Qy = (e) => {
  e.querySelectorAll("*").forEach((t) => {
    for (const r of Array.from(t.attributes)) {
      const n = r.name.toLowerCase();
      if (n.startsWith("on") || n === "srcdoc") {
        t.removeAttribute(r.name);
        continue;
      }
      if (n === "style") {
        const i = Si(r.value);
        i ? t.setAttribute(r.name, i) : t.removeAttribute(r.name);
        continue;
      }
      if (ih.has(n)) {
        const i = t.localName.toLowerCase(), a = i === "a" && n === "href", o = i === "use" || i === "mpath";
        (a ? ah(r.value) : oh(r.value, o)) ? r.value = ri(r.value) : t.removeAttribute(r.name);
        continue;
      }
      if (/url\s*\(/i.test(r.value)) {
        const i = Si(r.value);
        i ? t.setAttribute(r.name, i) : t.removeAttribute(r.name);
      }
    }
  }), e.querySelectorAll("style").forEach((t) => {
    const r = Si(t.textContent || "");
    r ? t.textContent = r : t.remove();
  });
}, ch = (e) => {
  let t = "";
  for (const r of e) {
    const n = r.charCodeAt(0);
    n === 0 || n >= 127 && n <= 159 || (t += n < 32 && r !== `
` && r !== "\r" && r !== "	" ? " " : r);
  }
  return t;
}, eE = (e) => {
  const t = ch(String(e || "")), r = t.replace(/[\t\r\n ]+/g, ""), n = /(?:^|[,{])\s*(?:img|["']img["'])\s*:/im.test(t), i = /<\s*(?:img|image|iframe|object|embed|video|audio|source|link|script|style)\b/i.test(t), a = /(?:https?|ftp):\/\//i.test(r) || /(?:^|[\s"'(=:,])(?:\/\/|\\\\)[A-Za-z0-9]/m.test(t);
  if (n || i || a)
    throw new Error("Mermaid diagrams may not load external image resources.");
}, Pi = "__flyfish_file_viewer_auto_renderer_presets__", dn = () => {
  const e = globalThis;
  return e[Pi] || (e[Pi] = {
    version: 0,
    presets: /* @__PURE__ */ new Map()
  }), e[Pi];
}, Vn = (e) => {
  var t;
  return {
    ...e,
    extensions: Array.from(new Set([
      ...e.extensions,
      ...e.selectionOnly ? e.enhancesExtensions || [] : []
    ].map(ke))),
    enhancesExtensions: (t = e.enhancesExtensions) === null || t === void 0 ? void 0 : t.map(ke)
  };
}, an = (e = wt) => {
  const t = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), n = (i) => {
    const a = Vn(i);
    a.selectionOnly || a.extensions.forEach((s) => {
      const c = r.get(s);
      if (c && c.id !== a.id)
        throw new Error(`File extension "${s}" is already registered by renderer "${c.id}".`);
    });
    const o = t.get(a.id);
    o && o.extensions.forEach((s) => {
      var c;
      ((c = r.get(s)) === null || c === void 0 ? void 0 : c.id) === o.id && r.delete(s);
    }), t.set(a.id, a), !a.selectionOnly && a.extensions.forEach((s) => {
      r.set(s, a);
    });
  };
  return e.forEach(n), {
    register: n,
    unregister(i) {
      const a = t.get(i);
      return a ? (a.extensions.forEach((o) => {
        var s;
        ((s = r.get(o)) === null || s === void 0 ? void 0 : s.id) === i && r.delete(o);
      }), t.delete(i), !0) : !1;
    },
    getById(i) {
      return t.get(i);
    },
    getByExtension(i) {
      return r.get(ke(i));
    },
    hasExtension(i) {
      return r.has(ke(i));
    },
    list() {
      return Array.from(t.values());
    },
    listExtensions() {
      return Array.from(r.keys()).sort();
    }
  };
}, Vl = (e, t) => {
  const r = Qn(t, "").toLowerCase();
  return r ? (e.filenamePatterns || []).some((n) => {
    const i = n.trim().toLowerCase();
    return i ? i.startsWith("*.") ? r.endsWith(i.slice(1)) : r === i : !1;
  }) : !1;
}, Kr = (e, t) => {
  const r = t.filename ? e.list().find((i) => !i.selectionOnly && Vl(i, t.filename || "")) : void 0;
  if (r)
    return r;
  const n = ke(t.extension || Jn(t.filename || ""));
  return n ? e.getByExtension(n) : void 0;
}, dh = (e, t) => {
  var r, n;
  const i = t.map(Vn), a = /* @__PURE__ */ new Map();
  i.forEach((s) => {
    a.set(s.id, s);
  });
  const o = /* @__PURE__ */ new Map();
  for (const s of e.list().map(Vn)) {
    if (s.selectionOnly)
      continue;
    const c = s.enhancesRendererId;
    if (!c || !(!((r = s.enhancesExtensions) === null || r === void 0) && r.length))
      continue;
    const l = new Set(s.extensions);
    s.enhancesExtensions.forEach((d) => {
      var u;
      l.has(d) && ((u = e.getByExtension(d)) === null || u === void 0 ? void 0 : u.id) === s.id && o.set(`${c}\0${d}`, {
        enhancerId: s.id,
        ownerId: c,
        extension: d
      });
    });
  }
  for (const s of i) {
    if (s.selectionOnly)
      continue;
    const c = s.enhancesRendererId !== void 0, l = s.enhancesExtensions !== void 0;
    if (c !== l)
      throw new Error(`Renderer "${s.id}" enhancement must declare both enhancesRendererId and enhancesExtensions.`);
    if (!c || !l)
      continue;
    const d = ((n = s.enhancesRendererId) === null || n === void 0 ? void 0 : n.trim()) || "", u = s.enhancesExtensions || [];
    if (!d)
      throw new Error(`Renderer "${s.id}" enhancement owner must not be empty.`);
    if (!u.length)
      throw new Error(`Renderer "${s.id}" enhancement extensions must not be empty.`);
    if (d === s.id)
      throw new Error(`Renderer "${s.id}" cannot enhance its own definition.`);
    const f = new Set(s.extensions);
    for (const h of u) {
      if (!h)
        throw new Error(`Renderer "${s.id}" enhancement extension must not be empty.`);
      if (f.has(h))
        throw new Error(`Renderer "${s.id}" must not own and enhance extension "${h}" simultaneously.`);
      const w = `${d}\0${h}`, m = o.get(w);
      if (m && m.enhancerId !== s.id)
        throw new Error(`Renderer enhancement collision: extension "${h}" from "${d}" is claimed by both "${m.enhancerId}" and "${s.id}".`);
      o.set(w, {
        enhancerId: s.id,
        ownerId: d,
        extension: h
      });
    }
  }
  for (const s of o.values()) {
    const c = a.get(s.ownerId) || e.getById(s.ownerId);
    if (!c)
      throw new Error(`Renderer "${s.enhancerId}" enhances unknown renderer "${s.ownerId}".`);
    const l = new Set(c.extensions.map(ke)), d = e.getByExtension(s.extension), u = d?.id === s.enhancerId;
    if (!l.has(s.extension) && !u)
      throw new Error(`Renderer "${s.enhancerId}" cannot enhance extension "${s.extension}" because renderer "${s.ownerId}" does not own it.`);
  }
  return {
    claims: Array.from(o.values()),
    normalizedDefinitions: i
  };
}, Ul = (e, t) => {
  const { claims: r, normalizedDefinitions: n } = dh(e, t), i = /* @__PURE__ */ new Map();
  r.forEach((f) => {
    const h = i.get(f.ownerId) || /* @__PURE__ */ new Set();
    h.add(f.extension), i.set(f.ownerId, h);
  });
  const a = (f) => {
    var h, w;
    const m = Vn(f), x = new Set(m.extensions);
    return (h = m.enhancesExtensions) === null || h === void 0 || h.forEach((T) => x.add(T)), (w = i.get(m.id)) === null || w === void 0 || w.forEach((T) => x.delete(T)), {
      ...m,
      extensions: Array.from(x)
    };
  }, o = new Set(n.map((f) => f.id)), s = Array.from(i.keys()).filter((f) => !o.has(f)).map((f) => e.getById(f)).filter((f) => !!f).map(a), c = n.filter((f) => f.enhancesRendererId === void 0).map(a), l = n.filter((f) => f.enhancesRendererId !== void 0).map(a), d = [
    ...s,
    ...c,
    ...l
  ], u = an(e.list());
  return d.forEach((f) => u.register(f)), { definitions: d };
}, uh = (e) => ({
  register(t) {
    Ul(e, [t]).definitions.forEach((n) => e.register(n));
  },
  unregister: (t) => e.unregister(t),
  getById: (t) => e.getById(t),
  getByExtension: (t) => e.getByExtension(t),
  hasExtension: (t) => e.hasExtension(t),
  list: () => e.list(),
  listExtensions: () => e.listExtensions()
}), zl = (e) => !!e && typeof e == "object" && !Array.isArray(e) && Array.isArray(e.renderers), ea = (e) => e ? Array.isArray(e) ? e.flatMap((t) => ea(t)) : zl(e) ? ea(e.renderers) : [e] : [], ph = (e, t = {}) => t.id ? t.id : t.packageName ? t.packageName : zl(e) ? e.id : !Array.isArray(e) && e && typeof e == "object" && "id" in e ? String(e.id) : "file-viewer-auto-renderers", tE = (e, t = {}) => {
  const r = dn(), n = ph(e, t), i = r.presets.get(n);
  return (i?.input !== e || i.packageName !== t.packageName) && (r.presets.set(n, {
    id: n,
    packageName: t.packageName,
    input: e
  }), r.version += 1), () => {
    fh(n);
  };
}, fh = (e) => {
  const t = dn(), r = t.presets.delete(e);
  return r && (t.version += 1), r;
}, mh = () => Array.from(dn().presets.values()).map((e) => e.input), hh = (e) => {
  var t;
  const r = dn(), n = r.presets.get(e);
  if (n)
    return n.input;
  const i = e.startsWith("@file-viewer/preset-") ? e : `@file-viewer/preset-${e}`;
  return (t = Array.from(r.presets.values()).find((a) => a.packageName === i || a.id === i)) === null || t === void 0 ? void 0 : t.input;
}, gh = () => dn().version, ta = (e) => e ? typeof e == "string" ? !0 : Array.isArray(e) ? e.some((t) => ta(t)) : !1 : !1, ra = (e) => {
  if (!e)
    return [];
  if (typeof e == "string") {
    const t = hh(e);
    return t ? [t] : [];
  }
  return Array.isArray(e) ? e.flatMap((t) => ra(t)) : [e];
}, bh = async ({ registry: e, plugins: t, registerHandler: r }) => {
  var n, i;
  const a = Array.from(t), o = a.flatMap((l) => [...l.definitions || []]);
  Ul(e, o).definitions.forEach((l) => e.register(l));
  const c = uh(e);
  for (const l of a)
    (n = l.handlers) === null || n === void 0 || n.forEach((d) => {
      r?.(d);
    }), await ((i = l.install) === null || i === void 0 ? void 0 : i.call(l, { registry: c, registerHandler: r }));
  return e;
};
class wh extends Error {
  constructor(t, r, n) {
    super(t === "renderer-selection-unavailable" ? `Selected renderer "${r}" is not installed in this viewer.` : `Selected renderer "${r}" does not support "${n || "(no extension)"}".`), this.name = "FileViewerRendererSelectionError", this.code = t, this.rendererId = r;
  }
}
const Do = (e, t) => e.extensions.some((r) => ke(r) === ke(t.extension)) || Vl(e, t.filename);
function vh({ registry: e, source: t, options: r = {}, rendererId: n, parent: i, signal: a }) {
  var o;
  a?.throwIfAborted();
  const s = Kr(e, t), c = {
    source: t,
    defaultRendererId: s?.id,
    availableRendererIds: e.list().filter((u) => !!u.load && Do(u, t)).map((u) => u.id),
    ...i ? { parent: { source: i.source, rendererId: i.rendererId } } : {}
  };
  return { requested: n === void 0 ? (o = r.selectRenderer) === null || o === void 0 ? void 0 : o.call(r, a ? { ...c, signal: a } : c) : n, finish: (u) => {
    var f, h;
    a?.throwIfAborted();
    let w = s;
    if (u !== void 0) {
      w = e.getById(u);
      const x = w?.load ? Do(w, t) ? void 0 : "renderer-selection-incompatible" : "renderer-selection-unavailable";
      if (x) {
        const T = new wh(x, u, t.extension);
        throw (f = r.onDiagnostic) === null || f === void 0 || f.call(r, {
          code: x,
          level: "error",
          message: T.message,
          detail: { rendererId: u, filename: t.filename, extension: t.extension }
        }), T;
      }
    }
    const m = w?.load ? {
      ...c,
      rendererId: w.id,
      ...u === void 0 ? {} : { requestedRendererId: u }
    } : void 0;
    return m && ((h = r.onRendererSelected) === null || h === void 0 || h.call(r, m)), { renderer: w, selection: m };
  } };
}
const yh = (e) => e != null && typeof e != "string" && typeof e.then == "function";
async function Eh(e, t) {
  let r;
  const n = new Promise((i, a) => {
    r = () => a(t.reason), t.aborted ? r() : t.addEventListener("abort", r, { once: !0 });
  });
  try {
    return await Promise.race([e, n]);
  } finally {
    t.removeEventListener("abort", r);
  }
}
async function xh(e) {
  const { requested: t, finish: r } = vh(e);
  return yh(t) ? r(await (e.signal ? Eh(t, e.signal) : t)) : r(t);
}
const Sh = (e) => !e || typeof e != "object" || !("actualRendererId" in e) ? void 0 : String(e.actualRendererId || "").trim() || void 0, Gl = ({ registry: e = an(wt), handlers: t, fallbackHandler: r, fallbackKey: n = "error" }) => {
  const i = Array.from(t).reduce((c, l) => (c.set(l.rendererId, l.handler), c), /* @__PURE__ */ new Map()), a = /* @__PURE__ */ new Map(), o = [];
  e.list().forEach((c) => {
    const l = i.get(c.id);
    if (!l) {
      o.push(c.id);
      return;
    }
    c.extensions.forEach((d) => {
      a.set(ke(d), l);
    });
  }), r && n && a.set(ke(n), r);
  const s = (c) => a.get(ke(c));
  return {
    handlersByRendererId: i,
    handlersByExtension: a,
    missingRendererIds: o,
    get: s,
    resolve(c) {
      return s(c) || (n ? s(n) : void 0);
    },
    has(c) {
      return a.has(ke(c));
    },
    listExtensions() {
      return Array.from(a.keys()).sort();
    }
  };
}, na = "fileViewerErrorMessage", Hl = /* @__PURE__ */ Symbol("file-viewer-owned-unknown-error"), rE = (e) => {
  const t = new Error(Ee(e, "error.unknown"));
  return Object.defineProperty(t, Hl, { value: !0 }), t;
}, nE = (e, t) => {
  const r = typeof t == "function" ? t : t.trim();
  if (!r)
    return e;
  if (e && typeof e == "object")
    try {
      return Object.defineProperty(e, na, {
        configurable: !0,
        value: r
      }), e;
    } catch {
    }
  const n = new Error(typeof r == "function" ? Ta(e) : r);
  return Object.defineProperty(n, na, {
    configurable: !0,
    value: r
  }), Object.defineProperty(n, "cause", {
    configurable: !0,
    value: e
  }), n;
}, Pa = Object.freeze({
  accent: "#5f6f82",
  soft: "rgba(95, 111, 130, 0.12)",
  badge: "DOC",
  label: "文件内容",
  hint: "正在整理内容结构并生成预览。"
}), Ph = (e, t) => {
  const r = ke(e);
  return r ? `.${r}` : Ee(t, "state.currentFile");
}, Th = {
  "office-word-openxml": "@file-viewer/renderer-word",
  "office-word-binary": "@file-viewer/renderer-word",
  "office-presentation-binary": "@file-viewer/renderer-presentation",
  "office-presentation": "@file-viewer/renderer-presentation",
  "open-document": "@file-viewer/renderer-word",
  "spreadsheet-openxml": "@file-viewer/renderer-spreadsheet",
  pdf: "@file-viewer/renderer-pdf",
  ofd: "@file-viewer/renderer-ofd",
  typst: "@file-viewer/renderer-typst",
  archive: "@file-viewer/renderer-archive",
  chm: "@file-viewer/renderer-chm",
  email: "@file-viewer/renderer-email",
  eda: "@file-viewer/renderer-eda",
  cad: "@file-viewer/renderer-cad",
  model: "@file-viewer/renderer-3d",
  geo: "@file-viewer/renderer-geo",
  drawing: "@file-viewer/renderer-drawing",
  mindmap: "@file-viewer/renderer-mindmap",
  epub: "@file-viewer/renderer-epub",
  umd: "@file-viewer/renderer-epub",
  image: "@file-viewer/renderer-image",
  markdown: "@file-viewer/renderer-text",
  code: "@file-viewer/renderer-text",
  video: "@file-viewer/renderer-media",
  audio: "@file-viewer/renderer-media",
  "data-asset": "@file-viewer/renderer-data"
}, Ih = /* @__PURE__ */ new Set([
  "office-word-openxml",
  "office-word-binary",
  "office-presentation-binary",
  "office-presentation",
  "open-document",
  "spreadsheet-openxml",
  "pdf",
  "ofd"
]), Ah = /* @__PURE__ */ new Set([
  "image",
  "markdown",
  "code",
  "video",
  "audio"
]), Dh = /* @__PURE__ */ new Set([
  "typst",
  "archive",
  "eda",
  "cad",
  "model",
  "geo",
  "drawing",
  "mindmap",
  "data-asset"
]), kh = (e) => Ih.has(e.id) ? {
  packageName: "@file-viewer/preset-office",
  vitePreset: "office",
  label: "Office preset"
} : Dh.has(e.id) ? {
  packageName: "@file-viewer/preset-engineering",
  vitePreset: "engineering",
  label: "Engineering preset"
} : Ah.has(e.id) ? {
  packageName: "@file-viewer/preset-lite",
  vitePreset: "lite",
  label: "Lite preset"
} : {
  packageName: "@file-viewer/preset-all",
  vitePreset: "all",
  label: "Full preset"
}, _h = (e = "") => {
  const t = ke(e), r = wt.find((i) => i.extensions.map(ke).includes(t));
  if (!r)
    return null;
  const n = kh(r);
  return {
    extension: t,
    rendererId: r.id,
    rendererLabel: r.label,
    rendererCategory: r.category,
    rendererPackage: Th[r.id],
    presetPackage: n.packageName,
    vitePreset: n.vitePreset,
    presetLabel: n.label
  };
}, ia = ({ state: e, extension: t = "", title: r, message: n, description: i, theme: a = Pa, recoverable: o }) => ({
  state: e,
  extension: ke(t),
  title: r,
  message: n,
  description: i,
  theme: a,
  recoverable: o
}), $l = (e = "", t = Pa, r) => {
  const n = Ph(e, r), i = _h(e);
  if (i) {
    const a = i.rendererPackage ? Ee(r, "state.unsupported.rendererTip", { package: i.rendererPackage }) : "";
    return ia({
      state: "unsupported",
      extension: e,
      title: Ee(r, "state.unsupported.install.title"),
      message: Ee(r, "state.unsupported.install.message", {
        extension: n,
        rendererLabel: i.rendererLabel
      }),
      description: Ee(r, "state.unsupported.install.description", {
        extension: n,
        rendererLabel: i.rendererLabel,
        presetPackage: i.presetPackage,
        vitePreset: i.vitePreset,
        rendererTip: a
      }),
      theme: t,
      recoverable: !0
    });
  }
  return ia({
    state: "unsupported",
    extension: e,
    title: Ee(r, "state.unsupported.title"),
    message: Ee(r, "state.unsupported.message", {
      extension: n
    }),
    description: Ee(r, "state.unsupported.description"),
    theme: t,
    recoverable: !0
  });
}, Lh = {
  "Blob is not available in the current execution environment.": "error.blobUnavailable",
  "Unsupported file source input.": "error.sourceUnsupported",
  "Failed to read file as ArrayBuffer.": "error.fileReadArrayBuffer",
  "Failed to read file as data URL.": "error.fileReadDataUrl",
  "Failed to read file as text.": "error.fileReadText",
  "Unable to read image data URL.": "error.imageDataUrlRead",
  "文件不是有效的 DOCX/OOXML 压缩包，可能下载不完整或被服务端错误内容替换，请重新上传或检查文件源。": "word.error.invalidDocx",
  "ODF 文件缺少 content.xml": "word.error.missingOdfContent",
  "ODF 文件缺少 content.xml。": "word.error.missingOdfContent",
  "ODF XML 解析失败": "word.error.odfXmlParseFailed",
  "ODF XML 解析失败。": "word.error.odfXmlParseFailed",
  "OFD 文件中没有可渲染的文档": "ofd.error.empty",
  "OFD 文件解析失败": "ofd.error.parseFailed",
  "IndexedDB 不可用": "archive.error.indexedDbUnavailable",
  "Web Worker is not supported by this browser.": "archive.error.workerUnsupported"
}, xn = (e, t) => {
  const r = Lh[e.trim()];
  return r ? Ee(t, r) : e;
}, Sn = (e, t) => {
  try {
    return e[t];
  } catch {
    return;
  }
}, Ta = (e, t) => {
  if (e && typeof e == "object") {
    if (Sn(e, Hl) === !0)
      return Ee(t, "error.unknown");
    const n = Sn(e, na);
    if (typeof n == "function")
      return String(n(t));
    if (typeof n == "string" && n.trim())
      return xn(n, t);
  }
  if (e instanceof Error)
    return xn(e.message, t);
  if (typeof e == "string")
    return xn(e, t);
  if (e == null)
    return Ee(t, "error.unknown");
  if (typeof e == "object") {
    const n = Sn(e, "message");
    if (typeof n == "string" && n.trim())
      return xn(n, t);
    const i = Sn(e, "reason");
    if (i !== void 0 && i !== e)
      return Ta(i, t);
  }
  const r = String(e);
  return r === "[object Object]" ? Ee(t, "error.unknown") : r;
}, Fh = (e = "", t = void 0, r = Pa, n) => ia({
  state: "error",
  extension: e,
  title: Ee(n, "state.error.title"),
  message: Ta(t, n),
  theme: r,
  recoverable: !0
}), iE = 64 * 1024, Ch = () => {
  let e = 0, t = null;
  return {
    get version() {
      return e;
    },
    createVersion() {
      return e += 1, t?.abort(), t = null, e;
    },
    isCurrent(r) {
      return r === e;
    },
    createAbortController() {
      return t = typeof AbortController == "function" ? new AbortController() : null, t;
    },
    clearAbortController(r) {
      t === r && (t = null);
    },
    abort() {
      t?.abort(), t = null;
    }
  };
}, Rh = (e = Ch()) => ({
  requestController: e,
  getCurrentVersion: () => e.version,
  isCurrentRequest: (t) => e.isCurrent(t)
}), Mh = /^[a-z][a-z0-9+.-]*:\/\//i, Oh = /^[a-z][a-z0-9+.-]*:/i, Wh = (e) => {
  const t = e.indexOf("?"), r = e.indexOf("#");
  return t === -1 ? r : r === -1 ? t : Math.min(t, r);
}, Nh = (e) => {
  if (!e)
    return e;
  let t = e;
  try {
    t = decodeURIComponent(e);
  } catch {
  }
  return encodeURIComponent(t).replace(/%3A/gi, ":").replace(/%40/gi, "@").replace(/%24/g, "$").replace(/%26/g, "&").replace(/%2B/gi, "+").replace(/%2C/gi, ",").replace(/%3B/gi, ";").replace(/%3D/gi, "=");
}, Bh = (e) => e.split("/").map(Nh).join("/"), Vh = (e) => {
  if (e.startsWith("//")) {
    const r = e.indexOf("/", 2);
    return r === -1 ? { prefix: e, pathname: "" } : { prefix: e.slice(0, r), pathname: e.slice(r) };
  }
  const t = e.match(Mh);
  if (t) {
    const r = e.indexOf("/", t[0].length);
    return r === -1 ? { prefix: e, pathname: "" } : { prefix: e.slice(0, r), pathname: e.slice(r) };
  }
  return Oh.test(e) ? { prefix: e, pathname: "" } : { prefix: "", pathname: e };
}, Uh = (e) => {
  const t = e?.trim();
  if (!t)
    return null;
  const r = Wh(t), n = r === -1 ? t : t.slice(0, r), i = r === -1 ? "" : t.slice(r), { prefix: a, pathname: o } = Vh(n);
  return o ? `${a}${Bh(o)}${i}` : `${a}${i}`;
}, zh = (e) => e === !0 || e === !1 || e === "same-origin" ? e : "same-origin", Gh = (e, t) => {
  try {
    const r = new URL(e, t), n = new URL(t);
    return r.origin === n.origin;
  } catch {
    return !1;
  }
}, Hh = ({ extension: e, pageHref: t, streaming: r, url: n }) => {
  if (e.toLowerCase() !== "pdf")
    return !1;
  const i = zh(r);
  return i === !1 ? !1 : i === !0 ? !0 : Gh(n, t);
}, aE = ({ filename: e, type: t, fallbackFilename: r = or, pageHref: n, streaming: i, shouldStreamRemoteUrl: a, url: o }) => {
  const s = Uh(o) || o, c = va({ filename: e, url: o, fallback: r }), l = ke(t || Jn(c)), d = Hh({
    extension: l,
    pageHref: n || "",
    streaming: i,
    url: s
  }), u = d ? !1 : a?.({
    url: s,
    filename: c,
    extension: l,
    pageHref: n
  });
  return {
    url: s,
    filename: c,
    extension: l,
    streamPdf: d,
    streamRenderer: u === !0 || typeof u == "string",
    streamType: typeof u == "string" ? u : void 0
  };
}, jl = "file-render", ko = "--file-viewer-render-surface-background", $h = "file-render-host", jh = "file-render-shadow-target", Xh = (e) => {
  if (typeof e != "string")
    return null;
  const t = e.trim();
  return t && t.toLowerCase() !== "auto" ? t : null;
}, _o = (e, t) => {
  var r;
  if (!e)
    return null;
  const n = Xh((r = t?.ui) === null || r === void 0 ? void 0 : r.surfaceBackground);
  return n ? e.style.setProperty(ko, n) : e.style.removeProperty(ko), n;
}, on = (e) => !e || typeof e != "object" ? !1 : typeof ShadowRoot < "u" && e instanceof ShadowRoot ? !0 : e.nodeType === 11 && !!e.host, Lo = (e) => {
  var t;
  return ((t = e?.getRootNode) === null || t === void 0 ? void 0 : t.call(e)) || null;
}, Kh = (e) => {
  var t;
  if (!e)
    return null;
  if (on(e))
    return e;
  const r = (t = e.getRootNode) === null || t === void 0 ? void 0 : t.call(e);
  return on(r) ? r : null;
}, Zh = (e) => e === "shadow" || e === "scoped" || e === "none" ? e : "auto", qh = (e, t) => {
  const r = Zh(e?.styleIsolation);
  return r === "auto" ? on(Lo(t)) ? "scoped" : "none" : r === "shadow" && on(Lo(t)) ? "scoped" : r;
}, Yh = (e, t = {}) => {
  const r = e.ownerDocument.createElement("div");
  return r.className = t.className || jl, r.style.width = "100%", r.style.minWidth = "0", r.style.minHeight = "0", e.appendChild(r), r;
}, Jh = (e, t = {}) => {
  const r = qh({
    styleIsolation: t.styleIsolation
  }, e), n = t.className || jl;
  if (r === "shadow" && typeof e.attachShadow == "function") {
    const a = e.ownerDocument.createElement("div");
    a.className = `${$h} ${n}`, a.dataset.fileViewerStyleIsolation = "shadow", a.style.width = "100%", a.style.minWidth = "0", a.style.minHeight = "0";
    const o = a.attachShadow({ mode: "open" }), s = e.ownerDocument.createElement("div");
    return s.className = `${jh} ${n}`, s.dataset.fileViewerStyleIsolation = "shadow", s.style.width = "100%", s.style.minWidth = "0", s.style.minHeight = "0", o.appendChild(s), e.appendChild(a), {
      host: a,
      container: s,
      shadowRoot: o,
      styleIsolation: r
    };
  }
  const i = Yh(e, { className: n });
  return i.dataset.fileViewerStyleIsolation = r, {
    host: i,
    container: i,
    styleIsolation: r
  };
}, Qh = (e, t) => {
  const n = e.ownerDocument.createElement("style");
  return n.textContent = t, e.appendChild(n), n;
}, eg = (e) => {
  var t, r;
  const n = (r = (t = e.ownerDocument.defaultView) === null || t === void 0 ? void 0 : t.CSSStyleSheet) !== null && r !== void 0 ? r : typeof CSSStyleSheet < "u" ? CSSStyleSheet : void 0;
  return "adoptedStyleSheets" in e && n && typeof n.prototype.replaceSync == "function" ? n : null;
}, oE = (e, t, r = {}) => {
  const n = Kh(e), i = n ? eg(n) : null;
  if (r.adoptedStyleSheet && n && i) {
    const s = new i();
    return s.replaceSync(t), n.adoptedStyleSheets = [...n.adoptedStyleSheets, s], {
      sheet: s,
      remove() {
        n.adoptedStyleSheets = n.adoptedStyleSheets.filter((c) => c !== s);
      }
    };
  }
  const a = (on(e), e), o = Qh(a, t);
  return {
    node: o,
    remove() {
      o.remove();
    }
  };
}, tg = (e, t) => t.parentNode !== e ? !1 : (e.removeChild(t), !0), rg = () => ({
  session: null,
  exportAdapter: null,
  thumbnailAdapter: null
}), Ut = (e, t) => {
  var r, n, i;
  return "session" in t && (e.session = (r = t.session) !== null && r !== void 0 ? r : null), "exportAdapter" in t && (e.exportAdapter = (n = t.exportAdapter) !== null && n !== void 0 ? n : null), "thumbnailAdapter" in t && (e.thumbnailAdapter = (i = t.thumbnailAdapter) !== null && i !== void 0 ? i : null), e;
}, ng = (e, t) => ({
  rendered: e,
  destroy: () => t ? t() : Xl(e)
}), Xl = (e) => {
  if (!e || typeof e != "object")
    return;
  const t = e;
  if (typeof t.unmount == "function")
    return t.unmount();
  if (typeof t.$destroy == "function")
    return t.$destroy();
  if (typeof t.destroy == "function")
    return t.destroy();
}, ig = ({ source: e, surface: t, options: r, signal: n, registerExportAdapter: i, registerThumbnailAdapter: a, renderContext: o, renderStatus: s }) => ({
  filename: e.filename,
  url: e.url,
  streamUrl: e.url,
  sourceFile: e.file,
  signal: n,
  options: r,
  surface: t,
  registerExportAdapter: i,
  registerThumbnailAdapter: a,
  ...o,
  renderStatus: s || o?.renderStatus
}), ag = async ({ dispatcher: e, buffer: t, target: r, type: n = "", context: i, throwOnMissingHandler: a = !1 }) => {
  var o, s, c, l, d;
  const u = ke(n), f = (o = i?.rendererSelection) === null || o === void 0 ? void 0 : o.rendererId, h = f ? e.handlersByRendererId.get(f) : e.resolve(u);
  if (!h) {
    if (a)
      throw new Error(`No file viewer renderer is registered for "${u}".`);
    return;
  }
  try {
    return await h(t, r, u, i);
  } catch (w) {
    if (((s = i?.rendererSelection) === null || s === void 0 ? void 0 : s.requestedRendererId) !== void 0)
      throw w;
    const m = Sh(w), x = m ? e.handlersByRendererId.get(m) : void 0;
    if (!x || x === h)
      throw w;
    const T = ((c = wt.find((b) => b.id === m)) === null || c === void 0 ? void 0 : c.extensions[0]) || u;
    return (d = (l = i?.options) === null || l === void 0 ? void 0 : l.onDiagnostic) === null || d === void 0 || d.call(l, {
      code: "renderer-content-signature-redirect",
      level: "warning",
      message: `File extension .${u} contains the ${m} container and was routed as .${T}.`,
      detail: {
        declaredExtension: u,
        detectedRendererId: m,
        routedExtension: T
      }
    }), await x(t, r, T, i);
  }
}, Kl = ({ handler: e, rendererId: t, allowUrlSource: r = !1, getTarget: n = (o) => o.surface.container, createContext: i = ig, destroy: a }) => async (o) => {
  var s, c;
  const { source: l } = o;
  let d = l.buffer;
  if (!d && !r && l.file && ((s = o.signal) === null || s === void 0 || s.throwIfAborted(), d = await ef(l.file), (c = o.signal) === null || c === void 0 || c.throwIfAborted()), !d) {
    if (!r || !(l.url || l.file))
      throw new Error("FileRenderHandler renderer requires an ArrayBuffer source.");
    d = new ArrayBuffer(0);
  }
  const u = n(o), f = i(o), h = await e(d, u, l.extension, f), w = Ea(u), m = w ? null : cm({
    host: u,
    renderer: t || l.extension
  }), x = w || m?.provider || null;
  return o.options.initialViewState && x?.applyState && await x.applyState(o.options.initialViewState, {
    action: "restore",
    source: "initial"
  }), ng(h, () => {
    const T = () => a ? a(h, o) : Xl(h);
    try {
      m?.destroy();
    } finally {
      return T();
    }
  });
}, og = ({ definitions: e = wt, handlers: t, getTarget: r, createContext: n, destroy: i }) => {
  const a = an(e), o = Gl({
    registry: a,
    handlers: t
  }), s = a.list().map((c) => o.handlersByRendererId.get(c.id) ? {
    ...c,
    load: Kl({
      handler: (d, u, f, h) => ag({
        dispatcher: o,
        buffer: d,
        target: u,
        type: f,
        context: h,
        throwOnMissingHandler: !0
      }),
      rendererId: c.id,
      getTarget: r,
      createContext: n,
      destroy: i
    })
  } : c);
  return {
    registry: an(s),
    dispatcher: o,
    missingRendererIds: o.missingRendererIds
  };
}, sg = (e) => ({
  $el: e,
  unmount() {
  }
}), Ia = [
  {
    rendererId: "image",
    handler: async (e, t, r, n) => {
      const { default: i } = await import("./image-D1p7yYYG.js");
      return i(e, t, r, n);
    }
  }
], Zl = [
  "image"
], lg = Ia.filter((e) => Zl.includes(e.rendererId)), cg = wt.filter((e) => Zl.includes(e.id)), dg = (e) => e === "none" ? [] : e === "lite" ? cg : wt, ug = (e) => e === "none" ? [] : e === "lite" ? lg : Ia, pg = async (e, t, r, n) => {
  const i = $l(r, void 0, n?.options), a = document.createElement("div");
  a.style.textAlign = "center", a.style.marginTop = "80px";
  const o = document.createElement("div");
  if (o.textContent = i.message, a.appendChild(o), i.description) {
    const s = document.createElement("div");
    s.textContent = i.description, a.appendChild(s);
  }
  return t.replaceChildren(a), sg(t);
}, ql = (e = {}) => {
  const t = e.builtinRenderers || "all", r = og({
    definitions: dg(t),
    handlers: ug(t)
  });
  return {
    ...r,
    dispatcher: Gl({
      registry: r.registry,
      handlers: Ia,
      fallbackHandler: pg
    })
  };
}, fg = ql(), sE = fg.registry, mg = (e) => e === "light" || e === "dark" || e === "system" ? e : "system", Yl = () => typeof globalThis.matchMedia == "function" && globalThis.matchMedia("(prefers-color-scheme: dark)").matches, Jl = (e, t = Yl()) => {
  const r = mg(e);
  return r === "system" ? t ? "dark" : "light" : r;
}, lE = (e, t = Yl()) => Jl(e, t) === "dark" ? "light" : "dark", cE = (e) => e === "compact" ? "compact" : "comfortable", dE = (e, t, r) => {
  var n;
  const i = e.ownerDocument.defaultView, a = (n = i?.matchMedia) === null || n === void 0 ? void 0 : n.call(i, "(prefers-color-scheme: dark)"), o = [];
  let s = e;
  for (; s; ) {
    o.push(s);
    const u = s.getRootNode();
    s = s.parentElement || u.host || null;
  }
  let c;
  const l = () => {
    var u;
    const f = o.map((w) => w.getAttribute("data-viewer-theme")).find((w) => w === "light" || w === "dark" || w === "system"), h = Jl(f || t, (u = a?.matches) !== null && u !== void 0 ? u : !1);
    h !== c && (c = h, r(h));
  }, d = i?.MutationObserver ? new i.MutationObserver(l) : void 0;
  return o.forEach((u) => d?.observe(u, { attributes: !0, attributeFilter: ["data-viewer-theme"] })), a?.addEventListener ? a.addEventListener("change", l) : a?.addListener(l), l(), () => {
    d?.disconnect(), a?.removeEventListener ? a.removeEventListener("change", l) : a?.removeListener(l);
  };
}, Pn = (e) => Math.max(0, Math.min(100, e)), hg = (e) => {
  if (typeof e != "string")
    return "#000000";
  const t = e.trim();
  return /^#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/i.test(t) || /^[a-z]{1,32}$/i.test(t) || /^(?:rgb|rgba|hsl|hsla)\([0-9.,%+\- /]+\)$/i.test(t) ? t : "#000000";
}, Ql = (e) => {
  if (!e)
    return null;
  const t = e.pageIndex;
  if (t !== void 0 && (!Number.isInteger(t) || t < 0))
    return null;
  const r = Pn(Number(e.left) || 0), n = Pn(Number(e.top) || 0), i = Pn(Number(e.width) || 0), a = Pn(Number(e.height) || 0);
  return i <= 0 || a <= 0 ? null : {
    left: r,
    top: n,
    width: Math.min(i, 100 - r),
    height: Math.min(a, 100 - n),
    ...t === void 0 ? {} : { pageIndex: t }
  };
}, gg = (e) => {
  if (typeof e != "string")
    return "";
  const t = e.trim();
  return /^data:image\/(?:png|jpe?g|webp|gif|svg\+xml);/i.test(t) || /^(?:blob:|https?:\/\/|\/|\.\.?\/)/i.test(t) ? t : "";
}, bg = (e) => {
  const t = Number(e);
  return Number.isFinite(t) ? Math.max(0, Math.min(1, t)) : 1;
}, wg = (e) => {
  const t = Number(e);
  return Number.isFinite(t) ? (t % 360 + 360) % 360 : 0;
}, vg = (e) => {
  const t = Ql(e), r = gg(e?.src);
  return !t || !r ? null : {
    ...t,
    src: r,
    opacity: bg(e?.opacity),
    rotate: wg(e?.rotate),
    ...typeof e?.alt == "string" && e.alt.trim() ? { alt: e.alt.trim() } : {}
  };
}, ec = (e) => {
  if (!e)
    return null;
  const t = (e.regions || []).map((n) => Ql(n)).filter((n) => !!n), r = (e.stamps || []).map((n) => vg(n)).filter((n) => !!n);
  return !t.length && !r.length ? null : {
    ...t.length ? { regions: t } : {},
    ...r.length ? { stamps: r } : {},
    color: hg(e.color)
  };
}, Fo = (e) => e.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), yg = (e, t = !1) => {
  const r = ec(e);
  if (!r)
    return "";
  const n = r.color || "#000000", i = (r.regions || []).map((s) => `<div class="viewer-export-print-mask-block" style="left:${s.left}%;top:${s.top}%;width:${s.width}%;height:${s.height}%;background:${n};"></div>`).join(""), a = (r.stamps || []).map((s) => {
    var c, l;
    return `<img class="viewer-export-print-stamp" src="${Fo(s.src)}" alt="${Fo(s.alt || "")}" draggable="false" style="left:${s.left}%;top:${s.top}%;width:${s.width}%;height:${s.height}%;opacity:${(c = s.opacity) !== null && c !== void 0 ? c : 1};transform:rotate(${(l = s.rotate) !== null && l !== void 0 ? l : 0}deg);" />`;
  }).join("");
  return `<div class="${t ? "viewer-export-print-mask viewer-export-print-mask--page" : "viewer-export-print-mask"}" aria-hidden="true">${i}${a}</div>`;
}, uE = `
  .viewer-export-print-mask{position:absolute;inset:0;z-index:15;pointer-events:none;print-color-adjust:exact;-webkit-print-color-adjust:exact;}
  .viewer-export-print-mask--page{z-index:2147483647;}
  .viewer-export-print-mask-block{position:absolute;box-sizing:border-box;print-color-adjust:exact;-webkit-print-color-adjust:exact;}
  .viewer-export-print-stamp{position:absolute;display:block;object-fit:contain;transform-origin:center center;print-color-adjust:exact;-webkit-print-color-adjust:exact;}
  [data-viewer-print-page-index]{position:relative!important;isolation:isolate;}
`, gr = (e) => e === " " || e === "	" || e === `
` || e === "\r" || e === "\f", Eg = (e) => {
  const t = e.charCodeAt(0);
  return t >= 65 && t <= 90 || t >= 97 && t <= 122;
}, xg = (e, t) => {
  let r = "";
  for (let n = t + 1; n < e.length; n += 1) {
    const i = e[n];
    if (r) {
      i === r && (r = "");
      continue;
    }
    if (i === '"' || i === "'")
      r = i;
    else if (i === ">")
      return n;
  }
  return -1;
}, Sg = (e) => {
  if (!e)
    return null;
  for (let r = 0; r < e.length; r += 1) {
    const n = e.charCodeAt(r);
    if (n < 48 || n > 57)
      return null;
  }
  const t = Number(e);
  return Number.isSafeInteger(t) ? t : null;
}, Pg = (e, t, r) => {
  let n = t + 1;
  for (; n < r && !gr(e[n]) && e[n] !== "/" && e[n] !== ">"; )
    n += 1;
  for (; n < r; ) {
    for (; n < r && gr(e[n]); )
      n += 1;
    if (n >= r || e[n] === "/" || e[n] === ">")
      return null;
    const i = n;
    for (; n < r && !gr(e[n]) && e[n] !== "=" && e[n] !== "/" && e[n] !== ">"; )
      n += 1;
    const a = e.slice(i, n).toLowerCase();
    for (; n < r && gr(e[n]); )
      n += 1;
    if (e[n] !== "=")
      continue;
    for (n += 1; n < r && gr(e[n]); )
      n += 1;
    const o = e[n];
    if (o !== '"' && o !== "'") {
      for (; n < r && !gr(e[n]) && e[n] !== ">"; )
        n += 1;
      continue;
    }
    n += 1;
    const s = n;
    for (; n < r && e[n] !== o; )
      n += 1;
    if (n >= r)
      return null;
    const c = e.slice(s, n);
    if (n += 1, a === "data-viewer-print-page-index")
      return Sg(c);
  }
  return null;
}, pE = (e, t) => {
  var r, n;
  const i = ec(t);
  if (!i)
    return e;
  const a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Map();
  if ((r = i.regions) === null || r === void 0 || r.forEach((d) => {
    if (d.pageIndex === void 0)
      return;
    const u = a.get(d.pageIndex) || [];
    u.push(d), a.set(d.pageIndex, u);
  }), (n = i.stamps) === null || n === void 0 || n.forEach((d) => {
    if (d.pageIndex === void 0)
      return;
    const u = o.get(d.pageIndex) || [];
    u.push(d), o.set(d.pageIndex, u);
  }), !a.size && !o.size)
    return e;
  const s = [];
  let c = 0, l = 0;
  for (; l < e.length; ) {
    const d = e.indexOf("<", l);
    if (d < 0)
      break;
    if (!Eg(e[d + 1] || "")) {
      l = d + 1;
      continue;
    }
    const u = xg(e, d);
    if (u < 0)
      break;
    const f = Pg(e, d, u), h = f === null ? void 0 : a.get(f), w = f === null ? void 0 : o.get(f);
    (h?.length || w?.length) && (s.push(e.slice(c, u + 1), yg({
      regions: h || [],
      stamps: w || [],
      color: i.color
    }, !0)), c = u + 1), l = u + 1;
  }
  return s.length ? (s.push(e.slice(c)), s.join("")) : e;
};
let Tg = 0;
const Ig = ({ rendererId: e, filename: t, parent: r, isCurrent: n, onChange: i }) => {
  const a = `file-viewer-load-${++Tg}`, o = Object.freeze({
    loadId: a,
    rendererId: e,
    filename: t,
    scope: r ? "embedded" : "document",
    rootLoadId: r?.rootLoadId || a,
    ...r ? { parentLoadId: r.loadId } : {}
  });
  let s = !0, c = !1, l = Object.freeze({ ...o, state: "loading", mounted: !1 });
  const d = () => s && n() && (!r || r.isCurrent()), u = (h) => {
    d() && (l = Object.freeze(h), i(l));
  };
  return {
    reporter: Object.freeze({
      ...o,
      isCurrent: d,
      deferReady() {
        d() && !l.mounted && l.state === "loading" && (c = !0);
      },
      ready() {
        !d() || l.state === "error" || l.readiness === "renderer" || u({ ...l, state: "ready", readiness: "renderer" });
      },
      error(h) {
        !d() || l.state === "error" || u({ ...l, state: "error", error: h });
      }
    }),
    getStatus: () => l,
    start: () => u(l),
    mounted() {
      d() && (l.state === "loading" && !c ? u({ ...l, mounted: !0, state: "ready", readiness: "load-complete" }) : l.mounted || u({ ...l, mounted: !0 }));
    },
    destroy() {
      s = !1;
    }
  };
}, Ur = async (e, t, r, n, i, a, o) => {
  const s = Date.now(), c = Nl({
    phase: r,
    source: n,
    version: i,
    timestamp: s,
    startedAt: a,
    reason: o
  });
  await qm(c, e.hooks, (l) => {
    throw l;
  }), t?.({ type: r, payload: c });
}, Co = (e, t) => t.rendererMode === "replace" ? an([]) : e.registry ? e.registry : ql({
  builtinRenderers: t.builtinRenderers
}).registry, Ag = (e) => {
  let t;
  const r = {
    list: () => t ?? (t = e.list().filter((n) => {
      var i;
      return (i = n.filenamePatterns) === null || i === void 0 ? void 0 : i.length;
    })),
    getByExtension: (n) => e.getByExtension(n)
  };
  return (n, i) => {
    var a;
    return !!(!((a = Kr(r, { filename: n, extension: i })) === null || a === void 0) && a.load);
  };
}, Ro = (e) => {
  const t = e.autoRenderers;
  return typeof t == "boolean" ? t : t?.enabled !== void 0 ? t.enabled : (e.rendererMode || "extend") !== "replace";
}, Dg = (e, t) => {
  if (!e)
    return t.find((i) => i);
  const r = [], n = () => r.splice(0).forEach((i) => i());
  e.signal.addEventListener("abort", n, { once: !0 });
  for (const i of t) {
    if (!i)
      continue;
    if (i.aborted) {
      e.abort(i.reason);
      break;
    }
    const a = () => e.abort(i.reason);
    i.addEventListener("abort", a, { once: !0 }), r.push(() => i.removeEventListener("abort", a));
  }
  return e.signal;
}, Mo = (e) => !!(e && typeof e == "object" && e.name === "AbortError"), kg = (e, t, r, n) => {
  const i = e.ownerDocument, a = Sa(n), o = () => $l(t, void 0, n?.options || r), s = i.createElement("div");
  s.className = "file-viewer-missing-renderer", s.style.cssText = [
    "display:flex",
    "min-height:260px",
    "height:100%",
    "align-items:center",
    "justify-content:center",
    "padding:32px",
    "box-sizing:border-box",
    "text-align:center",
    "color:#64748b",
    'font:14px/1.6 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif'
  ].join(";");
  const c = i.createElement("div"), l = i.createElement("strong");
  a.text(l, () => o().message), l.style.cssText = "display:block;margin-bottom:8px;color:#172033;font-size:16px;";
  const d = i.createElement("p");
  return a.text(d, () => o().description || o().title), d.style.cssText = "max-width:520px;margin:0;", c.append(l, d), s.append(c), e.replaceChildren(s), () => a.destroy();
}, _g = (e, t, r, n, i) => {
  const a = e.ownerDocument, o = Sa(i), s = Fh(t, r, void 0, i?.options || n), c = km(i || n), l = a.createElement("div");
  l.className = "file-viewer-render-error", l.setAttribute("role", "alert"), l.setAttribute("aria-live", "assertive"), l.style.cssText = [
    "display:flex",
    "min-height:260px",
    "height:100%",
    "align-items:center",
    "justify-content:center",
    "padding:32px",
    "box-sizing:border-box",
    "color:var(--file-viewer-text,#172033)",
    'font:14px/1.6 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif'
  ].join(";");
  const d = a.createElement("div");
  d.style.cssText = [
    "width:min(680px,100%)",
    "padding:24px",
    "border:1px solid var(--file-viewer-border,rgba(20,35,53,.12))",
    "border-radius:14px",
    "background:var(--file-viewer-render-surface-background,#fff)",
    "box-shadow:0 16px 42px rgba(25,42,54,.08)"
  ].join(";");
  const u = a.createElement("strong");
  o.text(u, () => c("state.error.title")), u.style.cssText = "display:block;margin-bottom:10px;font-size:18px;";
  const f = a.createElement("p");
  return o.text(f, () => r == null ? c("error.unknown") : s.message), f.style.cssText = "margin:0;white-space:pre-wrap;overflow-wrap:anywhere;", d.append(u, f), l.append(d), e.replaceChildren(l), () => o.destroy();
}, Lg = (e, t = {}) => {
  let r = t.options || {};
  const n = (A) => {
    r.onDiagnostic ? r.onDiagnostic({ code: "i18n-update-failed", level: "error", message: A instanceof Error ? A.message : String(A) }) : console.error(A);
  }, i = qi(t.i18n ? void 0 : r, {
    parent: t.i18n,
    signal: t.signal,
    ownerDocument: e.ownerDocument,
    onError: n
  });
  let a = null, o, s = Co(t, r), c, l, d, u = r.rendererMode || "extend", f = r.builtinRenderers || "all", h = Ro(r), w = -1, m = null, x = null, T = null, b = null, I = null;
  const y = rg(), v = Rh(), F = {
    anchors: { value: [] },
    state: Xi()
  };
  let O = null, W = !1, D = null, _ = null, S = null;
  const g = () => e.ownerDocument.defaultView || (typeof window < "u" ? window : void 0), L = () => {
    if (S === null)
      return;
    const A = g();
    A?.cancelAnimationFrame && A.cancelAnimationFrame(S), S = null;
  }, U = () => {
    if (S = null, !O || O.parentElement !== e)
      return;
    const A = O.style.display;
    O.style.display = "none";
    const B = Math.max(e.scrollWidth, e.clientWidth), q = Math.max(e.scrollHeight, e.clientHeight);
    O.style.display = A, O.style.width = `${B}px`, O.style.height = `${q}px`;
  }, j = () => {
    if (!O)
      return;
    L();
    const A = g();
    if (A?.requestAnimationFrame) {
      S = A.requestAnimationFrame(U);
      return;
    }
    U();
  }, Y = () => {
    L(), D?.disconnect(), D = null, _?.disconnect(), _ = null;
  }, Q = () => {
    Y();
    const A = g();
    A?.ResizeObserver && (D = new A.ResizeObserver(() => j()), D.observe(e)), A?.MutationObserver && (_ = new A.MutationObserver((B) => {
      B.every((H) => O && (H.target === O || O.contains(H.target))) || j();
    }), _.observe(e, {
      attributes: !0,
      childList: !0,
      subtree: !0
    })), j();
  }, M = () => {
    Y(), O?.remove(), O = null, W && (e.style.position = "", W = !1);
  }, z = (A = T) => {
    A && (tg(e, A), T === A && (T = null));
  }, N = (A = !0) => {
    const B = Jh(e, {
      styleIsolation: r.styleIsolation
    }), q = B.host || B.container;
    return A && (q.style.height = "100%", B.container.style.height = "100%"), _o(q, r), q.setAttribute("data-viewer-theme", r.theme || "system"), T = q, B;
  }, X = () => {
    const A = Eo(r.watermark);
    if (!A) {
      M();
      return;
    }
    (!O || O.ownerDocument !== e.ownerDocument) && (O = e.ownerDocument.createElement("div"), O.className = "viewer-watermark", O.setAttribute("aria-hidden", "true")), O.style.cssText = A;
    const B = g();
    B?.getComputedStyle && B.getComputedStyle(e).position === "static" && !e.style.position && (e.style.position = "relative", W = !0), O.parentElement !== e && e.appendChild(O), Q();
  }, Z = async () => {
    const A = r.rendererMode || "extend", B = r.renderers, q = r.preset, H = r.presets, ne = r.builtinRenderers || "all", he = Ro(r), Se = he || ta(q) || ta(H) ? gh() : 0;
    if (A === u && B === c && q === l && H === d && ne === f && he === h && Se === w)
      return;
    s = Co(t, r), u = A, c = B, l = q, d = H, f = ne, h = he, w = Se;
    const Ne = [];
    he && Ne.push(...mh()), Ne.push(...ra(q), ...ra(H)), B && Ne.push(B);
    const Fe = ea(Ne);
    if (!Fe.length)
      return;
    await bh({
      registry: s,
      plugins: Fe,
      registerHandler: (ce) => {
        const Re = s.getById(ce.rendererId);
        Re && s.register({
          ...Re,
          load: Kl({
            handler: ce.handler,
            rendererId: Re.id,
            allowUrlSource: Re.sourceAccess === "stream-preferred",
            getTarget: (Qe) => Qe.surface.container
          })
        });
      }
    });
  }, re = async (A, B) => {
    var q;
    for (const H of s.list()) {
      if (H.selectionOnly || !H.resolveSourceType)
        continue;
      const ne = await H.resolveSourceType({
        filename: A.filename,
        extension: A.extension,
        url: A.url,
        file: A.file,
        buffer: A.buffer,
        mimeType: (q = A.file) === null || q === void 0 ? void 0 : q.type,
        signal: B
      });
      if (typeof ne == "string" && ne.trim())
        return ne.trim();
    }
    return A.extension;
  }, ye = async (A, B, q, H, ne, he, oe) => {
    var Se, Ne;
    if (!he.isCurrent())
      return;
    const Fe = H?.options || r, Ce = Tm(H, ne, q.ownerDocument, n), ce = Lg(q, {
      registry: s,
      i18n: Ce,
      parentRenderStatus: he,
      onEvent: (Re) => {
        var Qe;
        Re.type === "render-status" && he.isCurrent() && ((Qe = t.onEvent) === null || Qe === void 0 || Qe.call(t, Re));
      },
      parentRendererSelection: (Se = H?.rendererSelection) !== null && Se !== void 0 ? Se : oe,
      relatedFiles: H?.relatedFiles,
      options: {
        ...Fe,
        ...Ce.options,
        i18n: void 0,
        autoRenderers: !1,
        rendererMode: "extend",
        renderers: void 0,
        preset: void 0,
        presets: void 0
      },
      signal: H?.signal,
      renderPurpose: H?.renderPurpose || t.renderPurpose || "preview"
    });
    try {
      if (await ce.load({
        buffer: A,
        filename: H?.filename || `attachment.${B || "bin"}`,
        type: B
      }, {
        signal: H?.signal
      }), !((Ne = H?.signal) === null || Ne === void 0) && Ne.aborted || !he.isCurrent()) {
        Ce.destroy(), await ce.destroy("replace");
        return;
      }
      return {
        $el: q,
        destroy: () => (Ce.destroy(), ce.destroy("component-unmount"))
      };
    } catch (Re) {
      throw Ce.destroy(), await ce.destroy("replace"), Re;
    }
  }, me = () => {
    const A = m || so({});
    return Nl({
      phase: "load-complete",
      source: A,
      version: v.getCurrentVersion(),
      timestamp: Date.now()
    });
  }, ie = async (A) => {
    const B = Km(A, me());
    return eh({
      context: B,
      options: r,
      onBefore: (q) => {
        var H;
        (H = t.onEvent) === null || H === void 0 || H.call(t, { type: "operation-before", payload: q });
      },
      onCancel: (q) => {
        var H;
        (H = t.onEvent) === null || H === void 0 || H.call(t, { type: "operation-cancel", payload: q });
      },
      onError(q) {
        throw q;
      }
    });
  }, pe = (A) => typeof A == "string" ? A : Eo(r.watermark), Xe = (A) => {
    const B = A || m?.extension || "", q = A ? Kr(s, {
      extension: A
    }) : x ? s.getById(x) : Kr(s, {
      filename: m?.filename,
      extension: B
    }), H = Le.getState();
    return So(q ? ym(q, y.session) : Em(B), H);
  }, se = () => {
    var A;
    (A = t.onEvent) === null || A === void 0 || A.call(t, {
      type: "operation-availability-change",
      payload: Xe()
    });
  }, nt = (A = Le.getState()) => {
    var B;
    (B = t.onEvent) === null || B === void 0 || B.call(t, {
      type: "zoom-change",
      payload: A
    });
  }, _e = (A = Le.getState()) => {
    nt(A), se();
  }, Ve = (A) => {
    var B;
    (B = t.onEvent) === null || B === void 0 || B.call(t, {
      type: "fit-change",
      payload: A
    });
  }, Le = Xf({
    root: () => b || e,
    gestures: () => r.zoomGestures,
    beforeZoom: ie,
    onChange: (A) => _e(A)
  }), xe = am({
    root: () => b || e,
    getFit: () => r.fit,
    onFit: (A) => {
      Le.refreshProvider(), et.refreshProvider(), _e(), Ve(A);
    }
  }), et = um({
    root: () => b || e,
    onChange: (A) => {
      var B;
      (A.source === "user" || A.source === "api") && A.action !== "fit" && xe.markUserInteraction(), (B = t.onEvent) === null || B === void 0 || B.call(t, { type: "view-state-change", payload: A });
    }
  }), Ue = Uf({
    root: () => b || e,
    searchTarget: F,
    searchOptions: () => r.search,
    getAiOptions: () => r.ai,
    onSearchChange: (A) => {
      var B;
      (B = t.onEvent) === null || B === void 0 || B.call(t, { type: "search-change", payload: A });
    },
    onLocationChange: (A) => {
      var B;
      (B = t.onEvent) === null || B === void 0 || B.call(t, { type: "location-change", payload: A });
    }
  });
  Le.observe(), et.observe(), xe.observe();
  let vt, Je = !1, le;
  const ut = (A = "replace") => {
    if (vt)
      return vt;
    I?.destroy(), I = null;
    const B = y.session, q = T, H = m, ne = a;
    if (!H && !B && !q)
      return Promise.resolve();
    ne?.destroy(), o?.(), o = void 0, a === ne && (a = null);
    const he = () => m === H && y.session === B && T === q, oe = Date.now(), Se = v.getCurrentVersion();
    return vt = Promise.resolve().then(async () => {
      var Fe;
      let Ce, ce = !1;
      try {
        H && await Ur(r, t.onEvent, "unload-start", H, Se, oe, A);
      } catch (Re) {
        Ce = Re, ce = !0;
      }
      try {
        await ((Fe = B?.destroy) === null || Fe === void 0 ? void 0 : Fe.call(B));
      } catch (Re) {
        ce || (Ce = Re), ce = !0;
      }
      if (he() ? (await Ue.clearDocumentState(), he() && (z(q || void 0), m = null, x = null, b = null, Ut(y, { session: null, exportAdapter: null, thumbnailAdapter: null }), M(), Le.clearProvider(), et.clearProvider(), xe.resetAutoFit(), _e())) : z(q || void 0), H && await Ur(r, t.onEvent, "unload-complete", H, Se, oe, A), ce)
        throw Ce;
    }).finally(() => {
      vt = void 0;
    }), vt;
  }, ue = {
    container: e,
    async prepare() {
      await Z();
    },
    async load(A, B = {}) {
      var q, H;
      if (Je)
        return null;
      const ne = v.requestController.createVersion(), he = v.requestController.createAbortController(), oe = Dg(he, [
        t.signal,
        B.signal
      ]);
      if (await ut("replace"), Je || !v.isCurrentRequest(ne) || (await Z(), !v.isCurrentRequest(ne)))
        return null;
      const Se = so(A);
      let Ne;
      try {
        Ne = await re(Se, oe);
      } catch (Ie) {
        if (v.requestController.clearAbortController(he), !v.isCurrentRequest(ne) || oe?.aborted || Mo(Ie))
          return null;
        throw Ie;
      }
      if (!v.isCurrentRequest(ne) || oe?.aborted)
        return v.requestController.clearAbortController(he), null;
      const Fe = Ne === Se.extension ? Se : { ...Se, extension: Ne };
      let Ce;
      try {
        Ce = await xh({
          registry: s,
          source: Fe,
          options: r,
          signal: oe,
          rendererId: B.rendererId,
          parent: t.parentRendererSelection
        });
      } catch (Ie) {
        if (v.requestController.clearAbortController(he), Je || !v.isCurrentRequest(ne) || oe?.aborted)
          return null;
        throw Ie;
      }
      const { renderer: ce, selection: Re } = Ce;
      if (!v.isCurrentRequest(ne) || oe?.aborted || Je)
        return v.requestController.clearAbortController(he), null;
      m = Se, x = ce?.id || null;
      const Qe = Date.now();
      if (await Ur(r, t.onEvent, "load-start", Se, ne, Qe), !v.isCurrentRequest(ne) || oe?.aborted || Je)
        return null;
      const Nt = N(ce?.id !== "office-presentation" && ce?.id !== "office-presentation-binary"), Dt = Nt.container, pt = Nt.host || Dt;
      if (b = Dt, !ce?.load)
        return o = kg(Dt, Ne, r, i), Ut(y, { session: null }), X(), _e(), await Ur(r, t.onEvent, "load-complete", Se, ne, Qe), null;
      const Ke = qi({ ...r, locale: void 0, messages: void 0, i18n: void 0 }, {
        parent: i,
        signal: oe,
        ownerDocument: Dt.ownerDocument,
        onError: n
      });
      a = Ke;
      let ft;
      const Dr = () => {
        pt.setAttribute("lang", Ke.locale), pt.setAttribute("dir", Kn[Ke.locale].direction);
      };
      Dr(), Ke.subscribe(Dr);
      const Be = Ig({
        rendererId: ce.id,
        filename: Se.filename,
        parent: t.parentRenderStatus,
        isCurrent: () => !Je && v.isCurrentRequest(ne) && !oe?.aborted,
        onChange: (Ie) => {
          var mt, Pe;
          (mt = t.onEvent) === null || mt === void 0 || mt.call(t, { type: "render-status", payload: Ie }), (Pe = r.onRenderStatus) === null || Pe === void 0 || Pe.call(r, Ie);
        }
      });
      I = Be;
      const yt = async () => {
        Be.destroy(), Ke.destroy(), a === Ke && (a = null);
        try {
          m === Se && T === pt ? await ut("replace") : z(pt);
        } finally {
          v.requestController.clearAbortController(he);
        }
      };
      if (Be.start(), !Be.reporter.isCurrent())
        return await yt(), null;
      try {
        const Ie = await ce.load({
          source: Fe,
          surface: Nt,
          options: Ke.options,
          signal: oe,
          renderStatus: Be.reporter,
          registerExportAdapter: (Pe) => {
            v.isCurrentRequest(ne) && Ut(y, { exportAdapter: Pe });
          },
          registerThumbnailAdapter: (Pe) => {
            v.isCurrentRequest(ne) && Ut(y, { thumbnailAdapter: Pe });
          },
          renderContext: {
            renderStatus: Be.reporter,
            rendererSelection: Re,
            renderPurpose: t.renderPurpose || "preview",
            relatedFiles: t.relatedFiles,
            i18n: Ke,
            canPreviewNested: Ag(s),
            renderNestedBuffer: (Pe, kt, Bt, _t) => ye(Pe, kt, Bt, _t, Ke, Be.reporter, Re),
            requestSnapshotDownload: rh({
              getOptions: () => r,
              isCurrent: () => v.isCurrentRequest(ne),
              beforeDownload: () => ie("download")
            })
          }
        });
        let mt;
        ft = {
          ...Ie,
          getAvailability: (q = Ie.getAvailability) === null || q === void 0 ? void 0 : q.bind(Ie),
          destroy: () => (mt || (Be.destroy(), Ke.destroy(), mt = Promise.resolve().then(() => {
            var Pe;
            return (Pe = Ie.destroy) === null || Pe === void 0 ? void 0 : Pe.call(Ie);
          })), mt)
        };
      } catch (Ie) {
        if (Be.reporter.error(Ie), Ke.destroy(), a === Ke && (a = null), !Be.reporter.isCurrent() || Mo(Ie))
          return await yt(), null;
        throw Ut(y, {
          session: null,
          exportAdapter: null,
          thumbnailAdapter: null
        }), M(), o = _g(Dt, Ne, Ie, r, i), _e(), Ie;
      }
      if (!Be.reporter.isCurrent()) {
        try {
          await ((H = ft?.destroy) === null || H === void 0 ? void 0 : H.call(ft));
        } finally {
          await yt();
        }
        return null;
      }
      return Ut(y, { session: ft }), Be.mounted(), Be.reporter.isCurrent() ? (X(), Le.refreshProvider(), et.refreshProvider(), await Ue.refreshDocumentIndex({ notify: !1 }), Be.reporter.isCurrent() ? (await xe.applyInitialFit({
        skip: rm(r.initialViewState)
      }), Be.reporter.isCurrent() ? (Le.refreshProvider(), et.refreshProvider(), _e(), await Ur(r, t.onEvent, "load-complete", Se, ne, Qe), Be.reporter.isCurrent() ? ft : (await yt(), null)) : (await yt(), null)) : (await yt(), null)) : (await yt(), null);
    },
    async unload(A = "replace") {
      v.requestController.createVersion(), await ut(A);
    },
    destroy(A = "component-unmount") {
      return le || (Je = !0, i.destroy(), v.requestController.createVersion(), le = ut(A).finally(() => {
        Ue.destroyDocumentFeatures(), Le.destroy(), et.destroy(), xe.destroy(), M();
      }), le);
    },
    updateOptions(A) {
      const B = r.fit;
      r = {
        ...r,
        ...A
      }, ("locale" in A || "messages" in A || "i18n" in A) && i.update(t.i18n ? void 0 : r), _o(T, r), T?.setAttribute("data-viewer-theme", r.theme || "system"), X(), "fit" in A && A.fit !== B && (xe.resetAutoFit(), xe.scheduleFit("resize"));
    },
    getCapabilities(A) {
      return Xe(A);
    },
    getRenderer(A) {
      return !A && x ? s.getById(x) : Kr(s, {
        filename: A ? void 0 : m?.filename,
        extension: A || m?.extension || ""
      });
    },
    getSource() {
      return m;
    },
    getRenderStatus() {
      return I?.reporter.isCurrent() ? I.getStatus() : null;
    },
    registerExportAdapter(A) {
      Ut(y, { exportAdapter: A });
    },
    getExportAdapter() {
      return y.exportAdapter;
    },
    registerThumbnailAdapter(A) {
      Ut(y, { thumbnailAdapter: A });
    },
    getThumbnailAdapter() {
      return y.thumbnailAdapter;
    },
    async download(A = {}) {
      const B = Rm(m);
      await Vm({
        source: B,
        filename: A.filename || Xt({
          source: B,
          fallback: Rl
        }),
        beforeOperation: ie
      });
    },
    async exportHtml(A = {}) {
      return Um({
        source: e,
        adapter: y.exportAdapter,
        download: A.download,
        filename: A.filename || Xt({
          filename: Ln(m),
          fallback: ti
        }),
        title: A.title || Xt({
          filename: Ln(m),
          fallback: nn
        }),
        watermarkInlineStyle: pe(A.watermarkInlineStyle),
        beforeOperation: ie
      });
    },
    async print(A = {}) {
      await zm({
        source: e,
        adapter: y.exportAdapter,
        autoPrint: A.autoPrint,
        openWindow: A.openWindow,
        printWindow: A.printWindow,
        title: A.title || Xt({
          filename: Ln(m),
          fallback: nn
        }),
        watermarkInlineStyle: pe(A.watermarkInlineStyle),
        mask: A.mask,
        printAvailable: Xe().print,
        beforeOperation: ie
      });
    },
    async printWithMask(A = {}) {
      var B, q, H, ne, he;
      const oe = await _m({
        root: e,
        pages: (q = (B = y.exportAdapter) === null || B === void 0 ? void 0 : B.getPrintMaskPages) === null || q === void 0 ? void 0 : q.call(B),
        i18n: r,
        color: (H = A.mask) === null || H === void 0 ? void 0 : H.color,
        initialRegions: (ne = A.mask) === null || ne === void 0 ? void 0 : ne.regions,
        initialStamps: (he = A.mask) === null || he === void 0 ? void 0 : he.stamps
      });
      oe?.mask && await ue.print({
        ...A,
        mask: oe.mask
      });
    },
    async zoomIn() {
      xe.markUserInteraction();
      const A = await Le.zoomIn();
      return _e(A), A;
    },
    async zoomOut() {
      xe.markUserInteraction();
      const A = await Le.zoomOut();
      return _e(A), A;
    },
    async resetZoom() {
      xe.markUserInteraction();
      const A = await Le.resetZoom();
      return _e(A), A;
    },
    async fitToView(A) {
      const B = await xe.fit(A, { source: "api", reason: "api" });
      return Le.refreshProvider(), et.refreshProvider(), _e(), B;
    },
    getZoomState() {
      return Le.getState();
    },
    getViewState() {
      return et.getState();
    },
    applyViewState(A, B) {
      return xe.markUserInteraction(), et.applyState(A, B);
    },
    search(A) {
      return Ue.searchDocument(A);
    },
    nextSearchResult() {
      return Ue.nextSearchResult();
    },
    previousSearchResult() {
      return Ue.previousSearchResult();
    },
    clearSearch() {
      return Ue.clearDocumentSearch();
    },
    getSearchState() {
      return Ue.getSearchState();
    },
    collectDocumentAnchors() {
      return Ue.collectDocumentAnchors({ notify: !1 });
    },
    getCurrentDocumentAnchor() {
      return Ue.getCurrentDocumentAnchor();
    },
    scrollToDocumentAnchor(A) {
      return Ue.scrollToLoadedAnchor(A);
    },
    scrollToLine(A) {
      return Ue.scrollToLine(A);
    },
    getDocumentTextChunks(A) {
      return Ue.getDocumentTextChunks(A);
    }
  };
  return ue;
}, fE = (e, t = {}) => {
  const r = e(), n = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Set(), o = (d, u) => {
    r?.postMessage({
      type: d,
      payload: u
    });
  }, s = (d) => {
    const { type: u, payload: f } = d.data || {}, h = n.get(u);
    h?.forEach((w) => w(f)), i.forEach((w) => w(d));
  }, c = (d) => {
    t.logErrors !== !1 && console.error(d), a.forEach((u) => u(d));
  };
  return r?.addEventListener("message", s), r?.addEventListener("error", c), {
    instance: r,
    worker: {
      emit: o
    },
    emit: o,
    onWorkerMessage(d) {
      return i.add(d), () => {
        i.delete(d);
      };
    },
    onWorkerError(d) {
      return a.add(d), () => {
        a.delete(d);
      };
    },
    onWorkerEvent(d, u) {
      let f = n.get(d);
      return f || (f = /* @__PURE__ */ new Set(), n.set(d, f)), f.add(u), () => {
        f?.delete(u), f?.size === 0 && n.delete(d);
      };
    },
    mapEvents(d) {
      return Array.isArray(d) ? d.reduce((u, f) => (u[f] = (h) => o(f, h), u), {}) : Object.keys(d).reduce((u, f) => {
        const h = d[f];
        return u[h] = (w) => o(f, w), u;
      }, {});
    },
    destroy() {
      r?.removeEventListener("message", s), r?.removeEventListener("error", c), r?.terminate(), n.clear(), i.clear(), a.clear();
    }
  };
}, Oo = /* @__PURE__ */ new WeakMap(), Wo = 1024 * 1024, Fg = async (e, t) => {
  var r, n, i;
  const a = new AbortController(), o = () => a.abort(t?.reason);
  t?.aborted ? o() : t?.addEventListener("abort", o, { once: !0 });
  const s = setTimeout(() => a.abort(), 3e3);
  try {
    const c = await fetch(e, { signal: a.signal, credentials: "same-origin" });
    if (!c.ok || !(!((r = c.headers.get("content-type")) === null || r === void 0) && r.includes("json")) || Number(c.headers.get("content-length")) > Wo)
      return null;
    const l = (n = c.body) === null || n === void 0 ? void 0 : n.getReader();
    if (!l)
      return null;
    const d = [];
    let u = 0;
    try {
      for (; ; ) {
        const { value: m, done: x } = await l.read();
        if (x)
          break;
        if (u += m.byteLength, u > Wo)
          return null;
        d.push(m);
      }
    } finally {
      await l.cancel();
    }
    const f = new Uint8Array(u);
    let h = 0;
    for (const m of d)
      f.set(m, h), h += m.byteLength;
    const w = JSON.parse(new TextDecoder().decode(f));
    return w?.schemaVersion === 1 && w.packageName === "file-viewer-copy-assets" && Array.isArray((i = w.validation) === null || i === void 0 ? void 0 : i.assets) ? w : null;
  } catch {
    return null;
  } finally {
    clearTimeout(s), t?.removeEventListener("abort", o);
  }
};
async function mE(e, t, r, n) {
  var i, a, o;
  const s = (i = Vp(t)) === null || i === void 0 ? void 0 : i.assets.find((u) => u.id === r);
  if (!s?.defaultPath)
    return;
  const c = new URL(dl(e));
  if (!["http:", "https:"].includes(c.protocol))
    return;
  const l = c.pathname.endsWith("/file-viewer/") ? [c] : [new URL("file-viewer/", c), c];
  let d = Oo.get(e);
  d || (d = /* @__PURE__ */ new Map(), Oo.set(e, d));
  for (const u of l) {
    if (n?.aborted)
      return;
    const f = new URL("flyfish-viewer-assets.json", u).href, h = d.has(f) ? d.get(f) : await Fg(f, n);
    if (n?.aborted)
      return;
    if (d.set(f, h || null), (o = (a = h?.validation) === null || a === void 0 ? void 0 : a.assets) === null || o === void 0 ? void 0 : o.find((m) => m && m.id === r && m.rendererId === t && m.exists === !0 && m.relativePath === s.defaultPath))
      return new URL(s.defaultPath, u).href;
  }
}
function hE(e, t) {
  const r = e.ownerDocument.defaultView;
  if (!r || t?.aborted)
    return () => {
    };
  const n = e.style.getPropertyValue("cursor"), i = e.style.getPropertyPriority("cursor"), a = e.style.getPropertyValue("user-select"), o = e.style.getPropertyPriority("user-select"), s = e.getAttribute("data-viewer-image-hand-tool"), c = e.getAttribute("data-viewer-image-panning"), l = e.ownerDocument.createElement("style");
  l.textContent = '[data-viewer-image-hand-tool="true"] img{cursor:grab!important}[data-viewer-image-panning="true"] img{cursor:grabbing!important}', e.append(l);
  const d = 'a,button,input,textarea,select,option,[contenteditable]:not([contenteditable="false"]),[role="button"]:not(img),[role="link"],[role="textbox"]';
  let u = null, f = !1, h = !1, w = 0;
  const m = () => e.scrollWidth > e.clientWidth || e.scrollHeight > e.clientHeight, x = () => {
    if (f || u?.moved)
      return;
    const D = m();
    e.setAttribute("data-viewer-image-hand-tool", String(D)), e.style.setProperty("cursor", D ? "grab" : n, D ? "" : i);
  }, T = () => {
    var D;
    const _ = u;
    _ && (u = null, e.style.setProperty("user-select", a, o), e.removeAttribute("data-viewer-image-panning"), r.removeEventListener("pointermove", b, !0), r.removeEventListener("pointerup", I, !0), r.removeEventListener("pointercancel", I, !0), r.removeEventListener("blur", T), !((D = e.hasPointerCapture) === null || D === void 0) && D.call(e, _.id) && e.releasePointerCapture(_.id), h = _.moved, r.clearTimeout(w), w = r.setTimeout(() => {
      h = !1;
    }, 250), x());
  }, b = (D) => {
    var _;
    if (!u || D.pointerId !== u.id)
      return;
    if (!(D.buttons & 1)) {
      T();
      return;
    }
    const S = (D.clientX - u.x) / u.ratioX, g = (D.clientY - u.y) / u.ratioY;
    if (!(!u.moved && Math.hypot(S, g) < 3)) {
      if (!u.moved) {
        u.moved = !0, e.setAttribute("data-viewer-image-panning", "true"), e.style.cursor = "grabbing", e.style.setProperty("user-select", "none");
        try {
          (_ = e.setPointerCapture) === null || _ === void 0 || _.call(e, D.pointerId);
        } catch {
        }
      }
      e.scrollLeft = u.left - S, e.scrollTop = u.top - g, D.preventDefault();
    }
  }, I = (D) => {
    D.pointerId === u?.id && T();
  }, y = (D) => {
    if (f || D.defaultPrevented || D.pointerType !== "mouse" || D.button !== 0 || D.isPrimary === !1 || D.ctrlKey || D.metaKey || D.altKey || D.shiftKey || D.composedPath().some((j) => {
      var Y, Q;
      return j !== e && ((Q = (Y = j).matches) === null || Q === void 0 ? void 0 : Q.call(Y, d));
    }) || (T(), h = !1, x(), !m()))
      return;
    const _ = e.getBoundingClientRect(), S = e.offsetWidth ? _.width / e.offsetWidth : 1, g = e.offsetHeight ? _.height / e.offsetHeight : 1;
    if (![S, g].every((j) => Number.isFinite(j) && j > 0))
      return;
    const L = (D.clientX - _.left) / S - e.clientLeft, U = (D.clientY - _.top) / g - e.clientTop;
    L < 0 || U < 0 || L >= e.clientWidth || U >= e.clientHeight || (u = { id: D.pointerId, x: D.clientX, y: D.clientY, left: e.scrollLeft, top: e.scrollTop, ratioX: S, ratioY: g, moved: !1 }, r.addEventListener("pointermove", b, { capture: !0, passive: !1 }), r.addEventListener("pointerup", I, !0), r.addEventListener("pointercancel", I, !0), r.addEventListener("blur", T));
  }, v = (D) => {
    h && D.detail > 0 && (D.preventDefault(), D.stopImmediatePropagation());
  }, F = (D) => {
    u && D.preventDefault();
  }, O = (D, _) => _ === null ? e.removeAttribute(D) : e.setAttribute(D, _), W = () => {
    f || (T(), f = !0, r.clearTimeout(w), h = !1, e.style.setProperty("cursor", n, i), e.style.setProperty("user-select", a, o), O("data-viewer-image-hand-tool", s), O("data-viewer-image-panning", c), e.removeEventListener("pointerdown", y), e.removeEventListener("pointermove", x), e.removeEventListener("pointerover", x), e.removeEventListener("lostpointercapture", I), e.removeEventListener("click", v, !0), e.removeEventListener("dragstart", F), t?.removeEventListener("abort", W), l.remove());
  };
  return e.addEventListener("pointerdown", y), e.addEventListener("pointermove", x), e.addEventListener("pointerover", x), e.addEventListener("lostpointercapture", I), e.addEventListener("click", v, !0), e.addEventListener("dragstart", F), t?.addEventListener("abort", W, { once: !0 }), x(), W;
}
let tc = null;
const gE = (e) => {
  tc = e;
}, bE = () => tc, No = globalThis.Buffer;
let Bo = 0;
function We(e) {
  return String(e).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
function At(e = "id") {
  return Bo += 1, `${e}-${Bo}`;
}
function sn(e) {
  return e % 2 === 0 ? e : e + 1;
}
function Cg(e) {
  const t = e instanceof Uint8Array ? e : e instanceof ArrayBuffer ? new Uint8Array(e) : new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
  if (No)
    return No.from(t).toString("base64");
  let r = "";
  const n = 32768;
  for (let i = 0; i < t.length; i += n)
    r += String.fromCharCode(...t.subarray(i, Math.min(i + n, t.length)));
  return btoa(r);
}
function sr(e, t = "application/octet-stream") {
  return `data:${t};base64,${Cg(e)}`;
}
function rc(e) {
  return String(e ?? "").toLowerCase().replace(/[^a-z0-9\u4e00-\u9fa5]+/g, "-").replace(/^-/, "").replace(/-$/, "") || "item";
}
function nc(e, t) {
  if (e === t)
    return !0;
  if (!e || !t)
    return !1;
  const r = Object.keys(e), n = Object.keys(t);
  if (r.length !== n.length)
    return !1;
  for (const i of r)
    if (e[i] !== t[i])
      return !1;
  return !0;
}
function Zr(e, t, r) {
  const n = r ? { message: t, ...r } : { message: t };
  return e.push(n), n;
}
function Ge(e, t = 96) {
  if (!(e == null || Number.isNaN(e)))
    return e / 1440 * t;
}
function Rg(e) {
  return String(e ?? "").replace(/\u000b/g, `
`).replace(/\u000c/g, `
`);
}
function aa(e = "utf-8") {
  return new TextDecoder(e, { fatal: !1 });
}
const Vo = aa("utf-16le"), Mg = aa(typeof TextDecoder < "u" ? "windows-1252" : "latin1");
class te {
  bytes;
  view;
  length;
  constructor(t) {
    if (t instanceof Uint8Array)
      this.bytes = t;
    else if (t instanceof ArrayBuffer)
      this.bytes = new Uint8Array(t);
    else if (ArrayBuffer.isView(t))
      this.bytes = new Uint8Array(t.buffer, t.byteOffset, t.byteLength);
    else
      throw new TypeError("BinaryReader expects ArrayBuffer or Uint8Array");
    this.view = new DataView(this.bytes.buffer, this.bytes.byteOffset, this.bytes.byteLength), this.length = this.bytes.byteLength;
  }
  ensure(t, r = 1) {
    return t >= 0 && t + r <= this.length;
  }
  u8(t) {
    return this.ensure(t, 1) ? this.view.getUint8(t) : 0;
  }
  i8(t) {
    return this.ensure(t, 1) ? this.view.getInt8(t) : 0;
  }
  u16(t) {
    return this.ensure(t, 2) ? this.view.getUint16(t, !0) : 0;
  }
  i16(t) {
    return this.ensure(t, 2) ? this.view.getInt16(t, !0) : 0;
  }
  u32(t) {
    return this.ensure(t, 4) ? this.view.getUint32(t, !0) : 0;
  }
  i32(t) {
    return this.ensure(t, 4) ? this.view.getInt32(t, !0) : 0;
  }
  u64(t) {
    const r = this.u32(t);
    return this.u32(t + 4) * 4294967296 + r;
  }
  slice(t, r) {
    return this.ensure(t, r) ? this.bytes.subarray(t, t + r) : new Uint8Array(0);
  }
  array(t, r, n) {
    const i = [], a = n.byteWidth ?? 1;
    for (let o = 0; o < r; o += 1)
      i.push(n.call(this, t + o * a));
    return i;
  }
  utf16le(t, r) {
    return this.ensure(t, r) ? Vo.decode(this.slice(t, r)) : "";
  }
  latin1(t, r) {
    return this.ensure(t, r) ? Mg.decode(this.slice(t, r)) : "";
  }
  ascii(t, r) {
    if (!this.ensure(t, r))
      return "";
    let n = "";
    const i = this.slice(t, r);
    for (let a = 0; a < i.length; a += 1)
      n += String.fromCharCode(i[a] ?? 0);
    return n;
  }
  utf16z(t, r) {
    const n = this.slice(t, r);
    let i = n.length;
    for (let a = 0; a + 1 < n.length; a += 2)
      if (n[a] === 0 && n[a + 1] === 0) {
        i = a;
        break;
      }
    return Vo.decode(n.subarray(0, i));
  }
}
te.prototype.u8.byteWidth = 1;
te.prototype.i8.byteWidth = 1;
te.prototype.u16.byteWidth = 2;
te.prototype.i16.byteWidth = 2;
te.prototype.u32.byteWidth = 4;
te.prototype.i32.byteWidth = 4;
function Og(e) {
  if (e instanceof Uint8Array)
    return e;
  if (e instanceof ArrayBuffer)
    return new Uint8Array(e);
  if (ArrayBuffer.isView(e))
    return new Uint8Array(e.buffer, e.byteOffset, e.byteLength);
  throw new TypeError("Unsupported binary input");
}
const Uo = [208, 207, 17, 224, 161, 177, 26, 225], ni = 4294967295, Tr = 4294967294, Wg = 4294967293, Ng = 4294967292, Bg = 1 << 20, Vg = 4096;
function zo(e) {
  return e === ni || e === Tr || e === Wg || e === Ng;
}
function oa(e, t, r) {
  const n = 512 + r * t, i = n + t;
  if (n < 0 || n >= e.length)
    throw new Error(`Sector ${r} is out of bounds`);
  if (i <= e.length)
    return e.subarray(n, i);
  const a = new Uint8Array(t);
  return a.set(e.subarray(n)), a;
}
function ic(e, t, r = Bg) {
  const n = [], i = /* @__PURE__ */ new Set();
  let a = e, o = 0;
  for (; a !== Tr && a !== ni && a >= 0; ) {
    if (i.has(a))
      throw new Error(`Detected sector loop at ${a}`);
    if (i.add(a), n.push(a), a = t(a), o += 1, o > r)
      throw new Error("Sector chain exceeds safe limit");
  }
  return n;
}
function Tn(e, t, r, n, i = null) {
  if (r === Tr || r === ni || r < 0)
    return new Uint8Array(0);
  const a = ic(r, (c) => n[c] ?? Tr), o = new Uint8Array(a.length * t);
  let s = 0;
  for (const c of a)
    o.set(oa(e, t, c), s), s += t;
  return i == null ? o : o.subarray(0, Math.min(i, o.length));
}
function Ug(e) {
  function t(i, a) {
    if (i < 0 || i >= e.length)
      return;
    const o = e[i];
    o && (t(o.leftSiblingId, a), a.push(i), t(o.rightSiblingId, a));
  }
  function r(i) {
    const a = e[i];
    if (!a || a.childId < 0)
      return;
    const o = [];
    t(a.childId, o), a.children = o;
    for (const s of o) {
      const c = e[s];
      c && (c.parentId = i, r(s));
    }
  }
  const n = e.find((i) => i.objectType === 5);
  if (!n)
    throw new Error("CFB root storage not found");
  return r(n.id), n;
}
function zg(e) {
  const t = /* @__PURE__ */ new Map();
  for (const r of e) {
    if (!r || !r.name)
      continue;
    const n = [];
    let i = r;
    for (; i; )
      i.objectType !== 5 && n.push(i.name), i = i.parentId != null ? e[i.parentId] ?? null : null;
    const a = `/${n.reverse().join("/")}`;
    r.path = a === "/" ? `/${r.name}` : a, t.set(r.path, r);
  }
  return t;
}
function Gg(e) {
  return e.replace(/\u0000+$/, "");
}
function Hg(e, t = {}) {
  const r = Og(e), n = new te(r), i = [];
  for (let M = 0; M < Uo.length; M += 1)
    if (n.u8(M) !== Uo[M])
      throw new Error("Not a Compound File Binary document");
  const a = n.u16(26), o = n.u16(30), s = n.u16(32), c = 1 << o, l = 1 << s, d = n.u32(40), u = n.u32(44), f = n.i32(48), h = n.u32(52), w = n.u32(56), m = n.i32(60), x = n.u32(64), T = n.i32(68), b = n.u32(72);
  w !== Vg && Zr(i, `Unexpected mini stream cutoff size ${w}`);
  const I = [];
  for (let M = 0; M < 109; M += 1) {
    const z = n.i32(76 + M * 4);
    !zo(z) && z >= 0 && I.push(z);
  }
  const y = [...I];
  let v = T, F = 0;
  for (; v !== Tr && v !== ni && v >= 0; ) {
    const M = oa(r, c, v), z = new te(M), N = c / 4 - 1;
    for (let X = 0; X < N; X += 1) {
      const Z = z.i32(X * 4);
      !zo(Z) && Z >= 0 && y.push(Z);
    }
    if (v = z.i32(c - 4), F += 1, F > b + 4) {
      Zr(i, "DIFAT chain exceeded declared sector count; stopping early");
      break;
    }
  }
  u && y.length < u && Zr(i, `FAT sector count mismatch: header says ${u}, found ${y.length}`);
  const O = [];
  for (const M of y) {
    const z = oa(r, c, M), N = new te(z);
    for (let X = 0; X < c / 4; X += 1)
      O.push(N.i32(X * 4));
  }
  const W = Tn(r, c, f, O), D = new te(W), _ = [];
  for (let M = 0, z = 0; M + 128 <= W.length; M += 128, z += 1) {
    const N = D.u16(M + 64), X = Gg(D.utf16le(M, Math.max(0, N - 2)));
    !X && D.u8(M + 66) === 0 || _.push({
      id: z,
      name: X,
      objectType: D.u8(M + 66),
      colorFlag: D.u8(M + 67),
      leftSiblingId: D.i32(M + 68),
      rightSiblingId: D.i32(M + 72),
      childId: D.i32(M + 76),
      clsid: D.slice(M + 80, 16),
      stateBits: D.u32(M + 96),
      creationTime: D.u64(M + 100),
      modifiedTime: D.u64(M + 108),
      startSector: D.i32(M + 116),
      streamSize: a === 3 ? D.u32(M + 120) : D.u64(M + 120),
      children: [],
      parentId: null
    });
  }
  const S = Ug(_), g = zg(_), L = [];
  if (x && m >= 0) {
    const M = Tn(r, c, m, O), z = new te(M);
    for (let N = 0; N + 4 <= M.length; N += 4)
      L.push(z.i32(N));
  }
  const U = Tn(r, c, S.startSector, O, S.streamSize);
  function j(M) {
    if (M.startSector < 0)
      return new Uint8Array(0);
    const z = ic(M.startSector, (Z) => L[Z] ?? Tr), N = new Uint8Array(z.length * l);
    let X = 0;
    for (const Z of z) {
      const re = Z * l, ye = re + l;
      if (ye > U.length)
        throw new Error(`Mini sector ${Z} is out of bounds`);
      N.set(U.subarray(re, ye), X), X += l;
    }
    return N.subarray(0, Math.min(M.streamSize, N.length));
  }
  function Y(M) {
    const z = typeof M == "string" ? g.get(M) ?? null : M;
    return !z || z.objectType !== 2 && z.objectType !== 5 ? null : z.objectType === 5 ? U : z.streamSize < w && z.startSector >= 0 && L.length ? j(z) : Tn(r, c, z.startSector, O, z.streamSize);
  }
  function Q(M) {
    const z = typeof M == "string" ? g.get(M) ?? null : M;
    return z ? (z.children || []).map((N) => _[N]).filter((N) => !!N) : [];
  }
  return {
    bytes: r,
    majorVersion: a,
    sectorSize: c,
    miniSectorSize: l,
    numDirSectors: d,
    numFatSectors: u,
    firstDirSector: f,
    transactionSignature: h,
    miniStreamCutoffSize: w,
    warnings: i,
    entries: _,
    root: S,
    pathMap: g,
    getEntry(M) {
      return g.get(M) ?? null;
    },
    getStream: Y,
    listChildren: Q,
    findByName(M, z = "/") {
      const N = z === "/" ? S : g.get(z) ?? null;
      if (!N)
        return null;
      const X = [N];
      for (; X.length; ) {
        const Z = X.pop();
        if (Z) {
          if (Z.name === M)
            return Z;
          for (const re of Z.children || []) {
            const ye = _[re];
            ye && X.push(ye);
          }
        }
      }
      return null;
    }
  };
}
const $g = {
  "": "‚",
  "": "ƒ",
  "": "„",
  "": "…",
  "": "†",
  "": "‡",
  "": "ˆ",
  "": "‰",
  "": "Š",
  "": "‹",
  "": "Œ",
  "": "‘",
  "": "’",
  "": "“",
  "": "”",
  "": "•",
  "": "–",
  "": "—",
  "": "˜",
  "": "™",
  "": "š",
  "": "›",
  "": "œ",
  "": "Ÿ"
};
function jg(e) {
  return e.replace(/[\x82-\x8C\x91-\x9C\x9F]/g, (t) => $g[t] || t);
}
function Xg(e) {
  let t = "";
  for (let r = 0; r < e.length; r += 1)
    t += String.fromCharCode(e[r] ?? 0);
  return jg(t);
}
function Kg(e) {
  return new TextDecoder("utf-16le").decode(e);
}
function Zg(e, t) {
  const r = t.fcClx, n = t.lcbClx;
  if (r == null || n == null || n <= 0)
    throw new Error("FIB does not point to a CLX structure");
  const i = e.subarray(r, r + n), a = new te(i);
  let o = 0;
  const s = [];
  for (; o < i.length && a.u8(o) === 1; ) {
    const u = a.u16(o + 1);
    s.push({ type: 1, cbGrpprl: u, bytes: a.slice(o + 3, u) }), o += 3 + u;
  }
  if (a.u8(o) !== 2)
    throw new Error("CLX does not contain a Pcdt marker");
  const c = a.u32(o + 1), l = a.slice(o + 5, c), d = qg(l);
  return { prcs: s, pcdt: { lcb: c, pieceTable: d } };
}
function qg(e) {
  if (!e.length)
    throw new Error("Empty PlcPcd");
  const t = new te(e), r = (e.length - 4) / 12;
  if (!Number.isInteger(r) || r < 0)
    throw new Error("Invalid PlcPcd size");
  const n = [];
  for (let o = 0; o < r + 1; o += 1)
    n.push(t.u32(o * 4));
  const i = [];
  let a = (r + 1) * 4;
  for (let o = 0; o < r; o += 1) {
    const s = t.u16(a), c = t.u32(a + 2) >>> 0, l = t.u16(a + 6), d = !!(c & 1073741824), u = c & 1073741823, f = n[o] ?? 0, h = n[o + 1] ?? f, w = d ? Math.floor(u / 2) : u, m = d ? h - f : (h - f) * 2;
    i.push({
      index: o,
      descriptor: s,
      fNoParaLast: !!(s & 1),
      fRaw: !!(s & 2),
      prm: l,
      compressed: d,
      fcRaw: c,
      fc: u,
      cpStart: f,
      cpEnd: h,
      actualByteStart: w,
      byteLength: m,
      actualByteEnd: w + m
    }), a += 8;
  }
  return { cps: n, pieces: i };
}
function Yg(e, t) {
  const r = e.subarray(t.actualByteStart, t.actualByteEnd);
  return t.compressed ? Xg(r) : Kg(r);
}
function Jg(e, t) {
  return t.pcdt.pieceTable.pieces.map((r) => Yg(e, r));
}
function Un(e, t, r = null) {
  const n = e.pcdt.pieceTable.pieces, i = r ?? !!(t & 1073741824), a = r == null ? t & 1073741823 : t, o = i ? Math.floor(a / 2) : a;
  for (const s of n) {
    if (o < s.actualByteStart || o > s.actualByteEnd)
      continue;
    const c = o - s.actualByteStart, l = s.cpStart + Math.floor(c / (s.compressed ? 1 : 2));
    if (l >= s.cpStart && l <= s.cpEnd)
      return l;
  }
  for (const s of n) {
    if (t < s.actualByteStart || t > s.actualByteEnd)
      continue;
    const c = t - s.actualByteStart, l = s.cpStart + Math.floor(c / (s.compressed ? 1 : 2));
    if (l >= s.cpStart && l <= s.cpEnd)
      return l;
  }
  return null;
}
function Qg(e, t, r, n, i) {
  if (i <= n)
    return "";
  const a = [];
  for (let o = 0; o < t.pcdt.pieceTable.pieces.length; o += 1) {
    const s = t.pcdt.pieceTable.pieces[o];
    if (s.cpEnd <= n)
      continue;
    if (s.cpStart >= i)
      break;
    const c = Math.max(n, s.cpStart) - s.cpStart, l = Math.min(i, s.cpEnd) - s.cpStart;
    a.push((r[o] ?? "").slice(c, l));
  }
  return a.join("");
}
function e0(e) {
  const t = [];
  let r = 0;
  for (let n = 0; n < e.length; n += 1) {
    const i = e[n];
    (i === "\r" || i === "\x07") && (t.push({ cpStart: r, cpEnd: n + 1, terminator: i }), r = n + 1);
  }
  return r < e.length && t.push({ cpStart: r, cpEnd: e.length, terminator: "" }), t;
}
const He = {
  paragraph: "\r",
  cellMark: "\x07",
  picture: "",
  textBoxPlaceholder: "\b",
  fieldStart: "",
  fieldSeparator: "",
  fieldEnd: "",
  annotationRef: "",
  hardLineBreak: "\v",
  pageBreak: "\f",
  nonBreakingHyphen: "",
  nonRequiredHyphen: ""
}, t0 = {
  0: "none",
  1: "single",
  2: "word",
  3: "double",
  4: "dotted",
  5: "hidden",
  6: "thick",
  7: "dash",
  9: "dot-dash",
  10: "dot-dot-dash",
  11: "wave",
  16: "dotted-heavy",
  17: "dashed-heavy",
  18: "dash-long",
  19: "dash-long-heavy",
  20: "dot-dash-heavy",
  21: "dot-dot-dash-heavy",
  22: "wavy-heavy",
  23: "wavy-double"
}, r0 = {
  0: "left",
  1: "center",
  2: "right",
  3: "justify",
  4: "distributed"
}, n0 = {
  0: "top",
  1: "middle",
  2: "bottom"
}, sa = {
  1: "#000000",
  2: "#0000ff",
  3: "#00ffff",
  4: "#00ff00",
  5: "#ff00ff",
  6: "#ff0000",
  7: "#ffff00",
  8: "#ffffff",
  9: "#000080",
  10: "#008080",
  11: "#008000",
  12: "#800080",
  13: "#800000",
  14: "#808000",
  15: "#808080",
  16: "#c0c0c0"
}, i0 = [
  "StshfOrig",
  "Stshf",
  "PlcffndRef",
  "PlcffndTxt",
  "PlcfandRef",
  "PlcfandTxt",
  "PlcfSed",
  "PlcPad",
  "PlcfPhe",
  "SttbfGlsy",
  "PlcfGlsy",
  "PlcfHdd",
  "PlcfBteChpx",
  "PlcfBtePapx",
  "PlcfSea",
  "SttbfFfn",
  "PlcfFldMom",
  "PlcfFldHdr",
  "PlcfFldFtn",
  "PlcfFldAtn",
  "PlcfFldMcr",
  "SttbfBkmk",
  "PlcfBkf",
  "PlcfBkl",
  "Cmds",
  "Unused1",
  "SttbfMcr",
  "PrDrvr",
  "PrEnvPort",
  "PrEnvLand",
  "Wss",
  "Dop",
  "SttbfAssoc",
  "Clx",
  "PlcfPgdFtn",
  "AutosaveSource",
  "GrpXstAtnOwners",
  "SttbfAtnBkmk",
  "Unused2",
  "Unused3",
  "PlcSpaMom",
  "PlcSpaHdr",
  "PlcfAtnBkf",
  "PlcfAtnBkl",
  "Pms",
  "FormFldSttbs",
  "PlcfendRef",
  "PlcfendTxt",
  "PlcfFldEdn",
  "Unused4",
  "DggInfo",
  "SttbfRMark",
  "SttbfCaption",
  "SttbfAutoCaption",
  "PlcfWkb",
  "PlcfSpl",
  "PlcftxbxTxt",
  "PlcfFldTxbx",
  "PlcfHdrtxbxTxt",
  "PlcffldHdrTxbx",
  "StwUser",
  "SttbTtmbd",
  "CookieData",
  "PgdMotherOldOld",
  "BkdMotherOldOld",
  "PgdFtnOldOld",
  "BkdFtnOldOld",
  "PgdEdnOldOld",
  "BkdEdnOldOld",
  "SttbfIntlFld",
  "RouteSlip",
  "SttbSavedBy",
  "SttbFnm",
  "PlfLst",
  "PlfLfo",
  "PlcfTxbxBkd",
  "PlcfTxbxHdrBkd",
  "DocUndoWord9",
  "RgbUse",
  "Usp",
  "Uskf",
  "PlcupcRgbUse",
  "PlcupcUsp",
  "SttbGlsyStyle",
  "Plgosl",
  "Plcocx",
  "PlcfBteLvc",
  "dwLowDateTime",
  "dwHighDateTime",
  "PlcfLvcPre10",
  "PlcfAsumy",
  "PlcfGram",
  "SttbListNames",
  "SttbfUssr"
];
function a0(e) {
  const t = new te(e), r = o0(t);
  let n = 32;
  const i = t.u16(n);
  n += 2;
  const a = t.slice(n, i * 2);
  n += i * 2;
  const o = t.u16(n);
  n += 2;
  const s = t.slice(n, o * 4);
  n += o * 4;
  const c = t.u16(n);
  n += 2;
  const l = t.slice(n, c * 8);
  n += c * 8;
  const d = t.ensure(n, 2) ? t.u16(n) : 0;
  t.ensure(n, 2) && (n += 2);
  const u = d ? t.slice(n, d * 2) : new Uint8Array(0), f = s0(s), h = l0(l, c), w = d ? new te(u).u16(0) : 0;
  return {
    base: r,
    csw: i,
    cslw: o,
    cbRgFcLcb: c,
    cswNew: d,
    nFibNew: w,
    fibRgWBytes: a,
    fibRgLwBytes: s,
    fibRgFcLcbBytes: l,
    fibRgCswNewBytes: u,
    fibRgLw: f,
    fibRgFcLcb: h
  };
}
function o0(e) {
  const t = e.u16(0), r = e.u16(2), n = e.u16(6), i = e.u16(8), a = e.u16(10), o = e.u16(18);
  return {
    wIdent: t,
    nFib: r,
    lid: n,
    pnNext: i,
    flags: a,
    envFlags: o,
    fDot: !!(a & 1),
    fGlsy: !!(a & 2),
    fComplex: !!(a & 4),
    fHasPic: !!(a & 8),
    cQuickSaves: a >> 4 & 15,
    fEncrypted: !!(a & 256),
    fWhichTblStm: a & 512 ? 1 : 0,
    fReadOnlyRecommended: !!(a & 1024),
    fWriteReservation: !!(a & 2048),
    fExtChar: !!(a & 4096),
    fLoadOverride: !!(a & 8192),
    fFarEast: !!(a & 16384),
    fObfuscated: !!(a & 32768),
    nFibBack: e.u16(12),
    lKey: e.u32(14),
    envr: e.u8(18),
    fMac: !!(o & 1),
    fEmptySpecial: !!(o & 2),
    fLoadOverridePage: !!(o & 4)
  };
}
function s0(e) {
  const t = new te(e), r = [];
  for (let n = 0; n + 4 <= e.length; n += 4)
    r.push(t.i32(n));
  return {
    raw: r,
    cbMac: r[0] ?? 0,
    ccpText: r[3] ?? 0,
    ccpFtn: r[4] ?? 0,
    ccpHdd: r[5] ?? 0,
    ccpMcr: r[6] ?? 0,
    ccpAtn: r[7] ?? 0,
    ccpEdn: r[8] ?? 0,
    ccpTxbx: r[9] ?? 0,
    ccpHdrTxbx: r[10] ?? 0
  };
}
function l0(e, t) {
  const r = new te(e), n = { _pairs: [] }, i = [];
  for (let a = 0; a < t && a * 8 + 8 <= e.length; a += 1) {
    const o = r.u32(a * 8), s = r.u32(a * 8 + 4), c = i0[a] || `Field${a}`;
    n[`fc${c}`] = o, n[`lcb${c}`] = s, i.push({ name: c, fc: o, lcb: s, index: a });
  }
  return n._pairs = i, n;
}
const Fn = 16384, c0 = 16 * 1024 * 1024;
function st(e, t, r, n = {}) {
  const i = (o) => String(o.code || "").startsWith("MSDOC_TEXTBOX_") && o.code !== "MSDOC_TEXTBOX_STORY_LINEARIZED" || String(o.code || "").startsWith("MSDOC_SECTION_GEOMETRY_"), a = {
    message: `Legacy Word textbox metadata: ${r}. Linearized content is retained.`,
    code: t,
    reason: r,
    ...n
  };
  if (e.filter(i).length >= 256) {
    if (t === "MSDOC_SECTION_GEOMETRY_BUDGET_EXCEEDED" && !e.some((o) => o.code === t)) {
      for (let o = e.length - 1; o >= 0; o--)
        if (i(e[o])) {
          e[o] = a;
          break;
        }
    }
    return;
  }
  e.push(a);
}
function qr(e, t, r) {
  const n = t[`fc${r}`], i = t[`lcb${r}`];
  if (i) {
    if (typeof n != "number" || typeof i != "number" || !Number.isInteger(n) || !Number.isInteger(i) || n < 0 || i < 0 || i > c0 || n > e.length - i)
      throw new Error(`${r}: table bounds or budget`);
    return { bytes: e.subarray(n, n + i), offset: n };
  }
}
function Cn(e, t, r = 0) {
  const n = (e.length - 4) / (t + 4);
  if (!Number.isInteger(n) || n < 0 || n > Fn)
    throw new Error("PLC size or budget");
  const i = new DataView(e.buffer, e.byteOffset, e.byteLength), a = [];
  for (let o = 0; o < n; o++) {
    const s = i.getInt32(o * 4, !0), c = i.getInt32(o * 4 + 4, !0);
    if (s < 0 || c < s)
      throw new Error("PLC nonmonotonic CP");
    const l = (n + 1) * 4 + o * t;
    a.push({
      index: o,
      start: s,
      end: c,
      offset: r + l,
      bytes: new DataView(e.buffer, e.byteOffset + l, t)
    });
  }
  return a;
}
const Go = {
  scannedBytes: 1024 * 1024,
  sprms: 131072,
  unknownSprms: 65536
};
class Ho extends Error {
  kind;
  constructor(t) {
    super(`SEPX aggregate ${t} budget exhausted`), this.kind = t;
  }
}
function ac(e, t, r, n) {
  try {
    const i = qr(t, r, "PlcfSed");
    if (!i)
      return [];
    const a = new DataView(e.buffer, e.byteOffset, e.byteLength), o = { scannedBytes: 0, sprms: 0, unknownSprms: 0 };
    let s;
    const c = (l, d = 1) => {
      if (d > Go[l] - o[l])
        throw new Ho(l);
      o[l] += d;
    };
    return Cn(i.bytes, 12, i.offset).map((l) => {
      const d = {
        id: `section-${l.index}`,
        mainCpRange: { start: l.start, end: l.end },
        tableOffset: l.offset,
        marginsTwips: {},
        status: "partial",
        unknownSprms: []
      }, u = l.bytes.getUint32(2, !0);
      if (u === 4294967295)
        return d;
      if (d.sepxOffset = u, s)
        return d.budgetExceeded = s, d;
      try {
        if (u > e.length - 2)
          throw new Error("SEPX offset");
        const f = a.getInt16(u, !0);
        if (f < 0 || f > e.length - u - 2)
          throw new Error("SEPX signed length/bounds");
        c("scannedBytes", f + 2);
        const h = u + 2 + f, w = /* @__PURE__ */ new Set();
        for (let x = u + 2; x < h; ) {
          if (c("sprms"), x + 2 > h)
            throw new Error("SEPX opcode truncated");
          const T = a.getUint16(x, !0), b = T >>> 13;
          x += 2;
          let I = [1, 1, 2, 4, 2, 2, -1, 3][b];
          if (I < 0) {
            if (x >= h)
              throw new Error("SEPX variable length");
            I = a.getUint8(x++);
          }
          if (I > h - x)
            throw new Error("SEPX operand exceeds parent");
          const y = () => a.getUint16(x, !0), v = () => a.getInt16(x, !0);
          switch (T) {
            case 45087:
              d.pageWidthTwips = y();
              break;
            case 45088:
              d.pageHeightTwips = y();
              break;
            case 45089:
              d.marginsTwips.left = y();
              break;
            case 45090:
              d.marginsTwips.right = y();
              break;
            case 36899:
              d.marginsTwips.top = v();
              break;
            case 36900:
              d.marginsTwips.bottom = v();
              break;
            case 45093:
              d.marginsTwips.gutter = y();
              break;
            case 20491:
              d.columnsMinusOne = y();
              break;
            case 36876:
              d.columnSpaceTwips = v();
              break;
            case 12297:
              d.breakKind = a.getUint8(x);
              break;
            case 12317:
              d.orientation = a.getUint8(x);
              break;
            default:
              w.has(T) || (c("unknownSprms"), w.add(T), d.unknownSprms.push(T));
          }
          x += I;
        }
        const m = d.marginsTwips;
        if (d.pageWidthTwips != null && d.pageWidthTwips <= 0 || d.pageHeightTwips != null && d.pageHeightTwips <= 0)
          throw new Error("SEPX page extent");
        d.pageWidthTwips && d.pageHeightTwips && [m.left, m.right, m.top, m.bottom].every((x) => x != null) && !d.unknownSprms.length && (d.status = "explicit");
      } catch (f) {
        if (f instanceof Ho)
          return s = f.kind, d.budgetExceeded = f.kind, d.status = "partial", st(n, "MSDOC_SECTION_GEOMETRY_BUDGET_EXCEEDED", f.message, {
            sectionIndex: l.index,
            sepxOffset: u,
            budget: f.kind,
            totals: { ...o },
            limits: { ...Go }
          }), d;
        d.status = "invalid", st(n, "MSDOC_SECTION_GEOMETRY_INVALID", f.message, { sectionIndex: l.index, sepxOffset: u });
      }
      return d;
    });
  } catch (i) {
    return st(n, "MSDOC_SECTION_GEOMETRY_INVALID", i.message, { table: "PlcfSed" }), [];
  }
}
function d0(e, t, r) {
  try {
    const n = qr(e, t, "DggInfo");
    if (!n)
      return [];
    const i = n.bytes, a = new DataView(i.buffer, i.byteOffset, i.byteLength);
    let o = 0, s = 0, c = 0;
    const l = (b, I, y) => {
      if (++o > Fn || y > 32 || b + 8 > I)
        throw new Error("OfficeArt record bounds or budget");
      const v = a.getUint16(b, !0), F = a.getUint32(b + 4, !0), O = {
        type: a.getUint16(b + 2, !0),
        version: v & 15,
        instance: v >>> 4,
        at: b,
        end: b + 8 + F,
        children: []
      };
      if (F > I - b - 8)
        throw new Error("OfficeArt record exceeds parent");
      if (O.version === 15 && [61440, 61442, 61443, 61444].includes(O.type))
        for (let W = b + 8; W < O.end; ) {
          const D = l(W, O.end, y + 1);
          O.children.push(D), W = D.end;
        }
      return O;
    }, d = l(0, i.length, 0);
    if (d.type !== 61440 || d.version !== 15)
      throw new Error("OfficeArt missing DggContainer");
    const u = (b, I) => {
      if (b.version !== 3 || b.instance * 6 > b.end - b.at - 8 || (s += b.instance) > Fn * 8)
        throw new Error("FOPT count/version/budget");
      let y = b.at + 8 + b.instance * 6;
      const v = [];
      let F = -1;
      for (let O = 0; O < b.instance; O++) {
        const W = b.at + 8 + O * 6, D = a.getUint16(W, !0), _ = a.getUint32(W + 2, !0), S = {
          id: D & 16383,
          complex: !!(D & 32768),
          blip: !!(D & 16384),
          value: _,
          source: I,
          recordType: b.type,
          offset: n.offset + W
        };
        if (S.id <= F)
          throw new Error("FOPT duplicate or unsorted property ID");
        if (F = S.id, S.complex) {
          if (_ > b.end - y)
            throw new Error("FOPT complex data exceeds parent");
          y += _;
        } else S.id % 64 === 63 && (S.useMask = _ >>> 16);
        v.push(S);
      }
      if (y !== b.end)
        throw new Error("FOPT trailing data");
      return v;
    }, f = (b) => [61451, 61729, 61730].includes(b.type), h = d.children.filter(f).flatMap((b) => u(b, "document-default")), w = (b) => {
      const I = /* @__PURE__ */ new Map();
      for (const y of [...h, ...b]) {
        const v = I.get(y.id);
        if (y.useMask != null && v?.useMask != null) {
          const F = y.useMask, O = F | v.useMask, W = (v.value & ~F & 65535 | y.value & F | O << 16) >>> 0;
          I.set(y.id, { ...y, value: W, useMask: O });
        } else
          I.set(y.id, y);
      }
      return Array.from(I.values());
    }, m = [], x = (b, I, y) => {
      if (b.type === 61443 && b.version === 15) {
        const v = b.children.find((W) => W.type === 61444), F = v?.children.find((W) => W.type === 61450), O = F && F.end - F.at === 16 && !(a.getUint32(F.at + 12, !0) & 4) ? a.getUint32(F.at + 8, !0) : void 0;
        for (const W of b.children)
          x(W, I, W === v ? y : O);
      } else if (b.type === 61444 && b.version === 15) {
        const v = b.children.filter((g) => g.type === 61450);
        if (v.length !== 1 || v[0].end - v[0].at !== 16 || v[0].version !== 2)
          throw new Error("FSP missing, duplicate or invalid");
        const F = v[0], O = b.children.filter(f).flatMap((g) => u(g, "shape"));
        if ((c += h.length + O.length) > Fn * 8)
          throw new Error("FOPT inherited property budget");
        const W = {
          shapeId: a.getUint32(F.at + 8, !0),
          storyKind: I,
          shapeType: F.instance,
          flags: a.getUint32(F.at + 12, !0),
          fileOrder: m.length,
          offset: n.offset + b.at,
          properties: w(O),
          rawProperties: [...h, ...O],
          reasons: []
        }, D = /* @__PURE__ */ new Map();
        for (const g of O) {
          const L = D.get(g.id);
          if (L?.useMask != null && g.useMask != null) {
            ((L.value ^ g.value) & L.useMask & g.useMask) !== 0 && W.reasons.push("conflicting-shape-property");
            const U = L.useMask | g.useMask;
            D.set(g.id, {
              ...g,
              useMask: U,
              value: (L.value & ~g.useMask & 65535 | g.value & g.useMask | U << 16) >>> 0
            });
          } else
            L && (L.value !== g.value || L.complex !== g.complex || L.blip !== g.blip) && W.reasons.push(g.id === 128 ? "conflicting-text-id-properties" : "conflicting-shape-property"), D.set(g.id, g);
        }
        y != null && (W.parentShapeId = y);
        const _ = W.properties.find((g) => g.id === 128);
        _ && !_.complex && (W.textId = _.value);
        const S = b.children.filter((g) => g.type === 61453);
        S.length > 1 || S.some((g) => g.end - g.at !== 12 || g.version !== 0) ? W.reasons.push("invalid-client-textbox") : S[0] && (W.clientTextId = a.getUint32(S[0].at + 8, !0)), (W.flags & 3 || y != null) && W.reasons.push("group-shape"), W.flags & 192 && W.reasons.push("flipped-shape"), W.flags & 16 && W.reasons.push("deleted-shape"), W.properties.some((g) => g.id === 4 && g.value !== 0) && W.reasons.push("rotated-shape"), W.properties.some((g) => g.id === 138 && g.value !== 0) && W.reasons.push("linked-shape"), b.children.some((g) => ![
          61450,
          61451,
          61729,
          61730,
          61453,
          61455,
          61456,
          61457,
          61449
        ].includes(g.type)) && W.reasons.push("unknown-shape-record"), m.push(W);
      } else if (b.type === 61442 && b.version === 15)
        for (const v of b.children)
          x(v, I, y);
    }, T = /* @__PURE__ */ new Set();
    for (let b = d.end; b < i.length; ) {
      const I = i[b];
      if (I > 1 || T.has(I))
        throw new Error("OfficeArt drawing story label");
      T.add(I);
      const y = l(b + 1, i.length, 0);
      if (y.type !== 61442 || y.version !== 15)
        throw new Error("OfficeArt missing DgContainer");
      x(y, I === 0 ? "main" : "header"), b = y.end;
    }
    return m;
  } catch (n) {
    return st(r, "MSDOC_TEXTBOX_MAPPING_INVALID", String(n.message), { table: "DggInfo" }), [];
  }
}
function u0(e, t, r, n, i, a, o) {
  const s = r.fibRgFcLcb;
  if (!r.fibRgLw.ccpTxbx && !r.fibRgLw.ccpHdrTxbx && !s.lcbPlcftxbxTxt && !s.lcbPlcfHdrtxbxTxt)
    return;
  const c = d0(t, s, o), l = {
    schemaVersion: 1,
    frames: [],
    sections: ac(e, t, s, o),
    anchorParagraphs: []
  };
  for (const d of ["textbox", "header-textbox"]) {
    const u = n.find((b) => b.kind === d);
    if (!u)
      continue;
    const f = d === "textbox" ? "main" : "header", h = n.find((b) => b.kind === f), w = d === "textbox" ? "PlcftxbxTxt" : "PlcfHdrtxbxTxt", m = d === "textbox" ? "PlcSpaMom" : "PlcSpaHdr", x = d === "textbox" ? "PlcfTxbxBkd" : "PlcfTxbxHdrBkd", T = [];
    try {
      const b = qr(t, s, m);
      if (b)
        for (const I of Cn(b.bytes, 26, b.offset)) {
          if (I.end <= I.start)
            throw new Error("SPA duplicate anchor CP");
          const y = I.bytes.getUint16(20, !0);
          T.push({
            cp: I.start,
            shapeId: I.bytes.getUint32(0, !0),
            raw: {
              rectTwips: {
                left: I.bytes.getInt32(4, !0),
                top: I.bytes.getInt32(8, !0),
                right: I.bytes.getInt32(12, !0),
                bottom: I.bytes.getInt32(16, !0)
              },
              flags: y,
              bx: y >>> 1 & 3,
              by: y >>> 3 & 3,
              wrap: y >>> 5 & 15,
              wrapSide: y >>> 9 & 15,
              belowText: !!(y & 16384),
              anchorLocked: !!(y & 32768),
              spaOffset: I.offset
            }
          });
        }
    } catch (b) {
      st(o, "MSDOC_TEXTBOX_MAPPING_INVALID", b.message, { table: m, storyKind: d });
    }
    try {
      const b = qr(t, s, w);
      if (!b) {
        u.cpEnd > u.cpStart && st(o, "MSDOC_TEXTBOX_MAPPING_INVALID", "missing textbox PLC", { table: w, storyKind: d });
        continue;
      }
      const I = Cn(b.bytes, 22, b.offset), y = c.filter((D) => D.storyKind === f), v = Ti(T, (D) => D.shapeId), F = Ti(y, (D) => D.shapeId), O = I.filter((D) => D.index !== I.length - 1 && D.bytes.getUint16(8, !0) === 0), W = Ti(O, (D) => D.bytes.getUint32(14, !0));
      for (const D of I) {
        if (D.index === I.length - 1 || D.bytes.getUint16(8, !0) !== 0)
          continue;
        const _ = D.bytes.getUint32(14, !0), S = D.bytes.getInt32(0, !0), g = {
          id: `${d}-${D.index}`,
          textboxIndex: D.index,
          storyKind: d,
          storyRange: { start: D.start, end: D.end },
          globalRange: {
            start: u.cpStart + D.start,
            end: u.cpStart + D.end
          },
          shapeId: _,
          chainCount: S,
          contentBlockIds: [],
          mapping: "unmapped",
          layoutEligibility: "pending-evidence",
          reasons: [],
          tableOffset: D.offset
        };
        l.frames.push(g);
        const L = (M) => {
          g.mapping = "invalid", g.reasons.push(M);
        };
        (D.end - D.start <= 1 || D.end > u.cpEnd - u.cpStart) && L("invalid-textbox-range"), S < 1 && L("invalid-chain-count"), W.get(_)?.length !== 1 && L("duplicate-textbox-shape-id");
        const U = v.get(_) || [], j = F.get(_) || [];
        U.length > 1 || j.length > 1 ? L("duplicate-shape-anchor") : (!U.length || !j.length) && g.reasons.push(j[0]?.parentShapeId != null ? "unresolved-group-child-anchor" : "missing-shape-anchor");
        const Y = U[0], Q = j[0];
        if (Y && U.length === 1) {
          g.raw = { ...Y.raw };
          const M = (h?.cpStart || 0) + Y.cp;
          g.anchor = { storyKind: f, cp: Y.cp, globalCp: M }, (!h || Y.cp >= h.cpEnd - h.cpStart || i[M] !== "\b" || !a(M)) && L("invalid-anchor-character");
          const z = Y.raw.rectTwips;
          (z.right < z.left || z.bottom < z.top) && g.reasons.push("reversed-raw-rectangle"), (Y.raw.bx > 2 || Y.raw.by > 2 || Y.raw.wrap > 5 || Y.raw.wrapSide > 3) && g.reasons.push("unknown-spa-position-or-wrap"), Y.raw.wrap !== 3 && g.reasons.push("unsupported-wrap");
        }
        if (Q && j.length === 1) {
          g.raw && (g.raw.drawing = Q);
          const M = D.index + 1;
          (Q.textId == null || Q.textId >>> 16 !== M || (Q.textId & 65535) >= Math.max(S, 1)) && L("text-id-conflict"), Q.clientTextId != null && Q.clientTextId !== Q.textId && L("client-text-id-conflict"), Q.reasons.includes("conflicting-text-id-properties") && L("conflicting-text-id-properties"), Q.reasons.includes("invalid-client-textbox") && L("invalid-client-textbox"), g.reasons.push(...Q.reasons.filter((z) => z !== "invalid-client-textbox")), Q.shapeType !== 202 && g.reasons.push("non-rectangular-textbox-shape"), p0(Q, g);
        }
        S > 1 && g.reasons.push("linked-textbox-chain"), d === "header-textbox" && g.reasons.push("header-textbox"), g.mapping !== "invalid" && Y && Q && (g.mapping = "mapped"), g.reasons = [...new Set(g.reasons)], (g.mapping !== "mapped" || g.reasons.some((M) => M !== "unverified-coordinate-semantics")) && (g.layoutEligibility = "unsupported");
      }
      try {
        const D = qr(t, s, x), _ = new Map(l.frames.filter((S) => S.storyKind === d).map((S) => [S.textboxIndex, S]));
        if (D)
          for (const S of Cn(D.bytes, 6, D.offset)) {
            const g = S.bytes.getInt16(0, !0);
            if (S.index === (D.bytes.length - 4) / 10 - 1)
              continue;
            const L = _.get(g);
            (!L || S.start < L.storyRange.start || S.end > L.storyRange.end) && (L ? (L.mapping = "invalid", L.layoutEligibility = "unsupported", L.reasons.push("bkd-range-conflict")) : st(o, "MSDOC_TEXTBOX_MAPPING_INVALID", "BKD textbox index conflict", { table: x, storyKind: d, textboxIndex: g }));
          }
      } catch (D) {
        for (const _ of l.frames.filter((S) => S.storyKind === d))
          _.layoutEligibility = "unsupported", _.reasons.push("invalid-bkd");
        st(o, "MSDOC_TEXTBOX_MAPPING_INVALID", D.message, { table: x, storyKind: d });
      }
    } catch (b) {
      st(o, "MSDOC_TEXTBOX_MAPPING_INVALID", b.message, { table: w, storyKind: d });
    }
  }
  f0(l.frames, n, i);
  for (const d of l.frames) {
    const u = {
      storyKind: d.storyKind,
      textboxIndex: d.textboxIndex,
      shapeId: d.shapeId,
      globalRange: d.globalRange,
      tableOffset: d.tableOffset
    };
    d.mapping !== "mapped" ? st(o, "MSDOC_TEXTBOX_MAPPING_INVALID", d.reasons.join(", ") || "unmapped frame", u) : st(o, "MSDOC_TEXTBOX_POSITION_AMBIGUOUS", "coordinate semantics and page mapping are unverified", u), d.layoutEligibility === "unsupported" && st(o, "MSDOC_TEXTBOX_LAYOUT_UNSUPPORTED", d.reasons.join(", "), u);
  }
  return l;
}
function p0(e, t) {
  t.reasons.push("unverified-coordinate-semantics"), e.properties.some((r) => [912, 914].includes(r.id) && (r.complex || r.value > 4)) && t.reasons.push("unknown-officeart-origin");
}
function Ti(e, t) {
  const r = /* @__PURE__ */ new Map();
  for (const n of e) {
    const i = t(n), a = r.get(i);
    a ? a.push(n) : r.set(i, [n]);
  }
  return r;
}
function f0(e, t, r) {
  for (const n of t) {
    const i = e.filter((l) => l.mapping === "mapped" && l.storyKind === n.kind), a = [
      ...new Set(i.flatMap((l) => [l.globalRange.start, l.globalRange.end]))
    ].sort((l, d) => l - d), o = /* @__PURE__ */ new Map();
    let s = n.cpStart, c = 0;
    for (const l of a) {
      for (; s < l; ) {
        const h = r.charCodeAt(s++);
        h === 19 ? c++ : h === 21 && c && c--;
      }
      const d = [], u = r.charCodeAt(l - 1), f = r.charCodeAt(l);
      u >= 55296 && u <= 56319 && f >= 56320 && f <= 57343 && d.push("unsafe-utf16-boundary"), c && d.push("unsafe-field-boundary"), l !== n.cpStart && l !== n.cpEnd && u !== 13 && u !== 7 && d.push("unsafe-flow-boundary"), d.length && o.set(l, d);
    }
    for (const l of i) {
      const d = [
        ...o.get(l.globalRange.start) || [],
        ...o.get(l.globalRange.end) || []
      ];
      d.length && (l.mapping = "invalid", l.layoutEligibility = "unsupported", l.reasons = [.../* @__PURE__ */ new Set([...l.reasons, ...d])]);
    }
  }
}
const P = {
  sprmCFRMarkDel: 2048,
  sprmCFRMark: 2049,
  sprmCPicLocation: 27139,
  sprmCFData: 2054,
  sprmCFOle2: 2058,
  sprmCHighlight: 10764,
  sprmCIstd: 18992,
  sprmCPlain: 10803,
  sprmCFBold: 2101,
  sprmCFItalic: 2102,
  sprmCFStrike: 2103,
  sprmCFOutline: 2104,
  sprmCFShadow: 2105,
  sprmCFSmallCaps: 2106,
  sprmCFCaps: 2107,
  sprmCFVanish: 2108,
  sprmCKul: 10814,
  sprmCDxaSpace: 34880,
  sprmCIco: 10818,
  sprmCHps: 19011,
  sprmCHpsPos: 18501,
  sprmCSymbol: 27145,
  sprmCRgFtc0: 19023,
  sprmCRgFtc1: 19024,
  sprmCRgFtc2: 19025,
  sprmCCharScale: 18514,
  sprmCFDStrike: 10835,
  sprmCFImprint: 2132,
  sprmCFSpec: 2133,
  sprmCFObj: 2134,
  sprmCFEmboss: 2136,
  sprmCFBiDi: 2138,
  sprmCFBoldBi: 2140,
  sprmCFItalicBi: 2141,
  sprmCFtcBi: 19038,
  sprmCIcoBi: 19040,
  sprmCHpsBi: 19041,
  sprmPIstd: 17920,
  sprmPJc80: 9219,
  sprmPFKeep: 9221,
  sprmPFKeepFollow: 9222,
  sprmPFPageBreakBefore: 9223,
  sprmPIlvl: 9738,
  sprmPIlfo: 17931,
  sprmPChgTabsPapx: 50701,
  sprmPDxaRight80: 33806,
  sprmPDxaLeft80: 33807,
  sprmPDxaLeft180: 33809,
  sprmPDyaLine: 25618,
  sprmPDyaBefore: 42003,
  sprmPDyaAfter: 42004,
  sprmPChgTabs: 50709,
  sprmPFInTable: 9238,
  sprmPFTtp: 9239,
  sprmPDxaAbs: 33816,
  sprmPDyaAbs: 33817,
  sprmPDxaWidth: 33818,
  sprmPPc: 9755,
  sprmPWr: 9251,
  sprmPBrcTop80: 25636,
  sprmPBrcLeft80: 25637,
  sprmPBrcBottom80: 25638,
  sprmPBrcRight80: 25639,
  sprmPBrcBetween80: 25640,
  sprmPBrcBar80: 26153,
  sprmPWHeightAbs: 17451,
  sprmPShd80: 17453,
  sprmPDyaFromText: 33838,
  sprmPDxaFromText: 33839,
  sprmPFLocked: 9264,
  sprmPFWidowControl: 9265,
  sprmPFBiDi: 9281,
  sprmPHugePapx: 26182,
  sprmPFAdjustRight: 9288,
  sprmPItap: 26185,
  sprmPDtap: 26186,
  sprmPFInnerTableCell: 9291,
  sprmPFInnerTtp: 9292,
  sprmPShd: 50765,
  sprmPBrcTop: 50766,
  sprmPBrcLeft: 50767,
  sprmPBrcBottom: 50768,
  sprmPBrcRight: 50769,
  sprmPBrcBetween: 50770,
  sprmPBrcBar: 50771,
  sprmPFDyaBeforeAuto: 9307,
  sprmPFDyaAfterAuto: 9308,
  sprmPDxaRight: 33885,
  sprmPDxaLeft: 33886,
  sprmPDxaLeft1: 33888,
  sprmPJc: 9313,
  sprmTJc90: 21504,
  sprmTDxaLeft: 38401,
  sprmTDxaGapHalf: 38402,
  sprmTFCantSplit90: 13315,
  sprmTTableHeader: 13316,
  sprmTTableBorders80: 54789,
  sprmTDyaRowHeight: 37895,
  sprmTDefTable: 54792,
  sprmTDefTableShd80: 54793,
  sprmTFBiDi: 22027,
  sprmTDefTableShd3rd: 54796,
  sprmTPc: 13837,
  sprmTDxaAbs: 37902,
  sprmTDyaAbs: 37903,
  sprmTDxaFromText: 37904,
  sprmTDyaFromText: 37905,
  sprmTDefTableShd: 54802,
  sprmTTableBorders: 54803,
  sprmTTableWidth: 62996,
  sprmTFAutofit: 13845,
  sprmTDefTableShd2nd: 54806,
  sprmTWidthBefore: 62999,
  sprmTWidthAfter: 63e3,
  sprmTSetBrc80: 54816,
  sprmTInsert: 30241,
  sprmTDelete: 22050,
  sprmTDxaCol: 30243,
  sprmTMerge: 22052,
  sprmTSplit: 22053,
  sprmTTextFlow: 30249,
  sprmTVertMerge: 54827,
  sprmTVertAlign: 54828,
  sprmTSetShd: 54829,
  sprmTSetShdOdd: 54830,
  sprmTSetBrc: 54831,
  sprmTCellPadding: 54834,
  sprmTCellSpacingDefault: 54835,
  sprmTCellPaddingDefault: 54836,
  sprmTCellWidth: 54837,
  sprmTFitText: 63030,
  sprmTFCellNoWrap: 54841,
  sprmTIstd: 22074,
  sprmTDefTableShdRaw: 54896,
  sprmTDefTableShdRaw2nd: 54897,
  sprmTDefTableShdRaw3rd: 54898
}, m0 = /* @__PURE__ */ new Set([
  P.sprmPChgTabs,
  P.sprmPChgTabsPapx,
  P.sprmTDefTable,
  P.sprmTTableBorders80,
  P.sprmTTableBorders,
  P.sprmTDefTableShd,
  P.sprmTDefTableShd80,
  P.sprmTDefTableShd3rd,
  P.sprmTDefTableShd2nd,
  P.sprmTDefTableShdRaw,
  P.sprmTDefTableShdRaw2nd,
  P.sprmTDefTableShdRaw3rd,
  P.sprmTSetBrc80,
  P.sprmTSetBrc,
  P.sprmTSetShd,
  P.sprmTSetShdOdd,
  P.sprmTCellPadding,
  P.sprmTCellSpacingDefault,
  P.sprmTCellPaddingDefault,
  P.sprmTCellWidth,
  P.sprmTVertAlign,
  P.sprmTVertMerge
]);
function h0(e) {
  return e >> 13 & 7;
}
function fe(e, t = 0) {
  return t + 2 > e.length ? 0 : (e[t] ?? 0) | (e[t + 1] ?? 0) << 8;
}
function De(e, t = 0) {
  const r = fe(e, t);
  return r > 32767 ? r - 65536 : r;
}
function qt(e, t = 0) {
  return t + 4 > e.length ? 0 : ((e[t] ?? 0) | (e[t + 1] ?? 0) << 8 | (e[t + 2] ?? 0) << 16 | (e[t + 3] ?? 0) << 24 >>> 0) >>> 0;
}
function dt(e, t = 0) {
  return {
    first: e[t] ?? 0,
    lim: e[t + 1] ?? 0
  };
}
function lt(e, t = 0) {
  if (t + 4 > e.length)
    return null;
  const r = qt(e, t) >>> 0;
  if (r === 4294967295)
    return { raw: r, nil: !0 };
  const n = r & 255, i = r >> 8 & 255, a = r >> 16 & 255, o = r >>> 24 & 255;
  return {
    raw: r,
    lineWidth: n,
    borderType: i,
    color: a,
    space: o & 31,
    shadow: !!(o & 32),
    frame: !!(o & 64)
  };
}
function Ht(e, t = 0) {
  if (t + 8 > e.length)
    return null;
  const r = qt(e, t) >>> 0, n = qt(e, t + 4) >>> 0;
  return n === 4294967295 ? { raw: n, colorRef: r, nil: !0 } : {
    raw: n,
    colorRef: r,
    lineWidth: n & 255,
    borderType: n >>> 8 & 255,
    space: n >>> 16 & 31,
    shadow: !!(n & 1 << 21),
    frame: !!(n & 1 << 22)
  };
}
function g0(e, t = 0) {
  const r = fe(e, t);
  return {
    raw: r,
    horzMerge: r & 3,
    textFlow: r >> 2 & 7,
    vertMerge: r >> 5 & 3,
    vertAlign: r >> 7 & 3,
    ftsWidth: r >> 9 & 7,
    fitText: !!(r & 4096),
    noWrap: !!(r & 8192),
    hideMark: !!(r & 16384)
  };
}
function b0(e, t = 0) {
  return t + 20 > e.length ? null : {
    tcgrf: g0(e, t),
    wWidth: fe(e, t + 2),
    borders: {
      top: lt(e, t + 4) || {},
      left: lt(e, t + 8) || {},
      bottom: lt(e, t + 12) || {},
      right: lt(e, t + 16) || {}
    }
  };
}
function w0(e, t = 0) {
  if (t + 2 > e.length)
    return null;
  const r = fe(e, t), n = r & 31, i = r >>> 5 & 31, a = r >>> 10 & 63;
  return {
    foregroundColorIndex: n,
    backgroundColorIndex: i,
    pattern: a,
    auto: a === 0,
    nil: r === 65535,
    legacy: !0
  };
}
function oc(e, t = 0) {
  if (t + 10 > e.length)
    return null;
  const r = qt(e, t) >>> 0, n = qt(e, t + 4) >>> 0, i = fe(e, t + 8);
  return {
    foregroundColorRef: r,
    backgroundColorRef: n,
    pattern: i,
    auto: i === 0,
    nil: i === 65535
  };
}
function $o(e, t) {
  const r = t ? 4 : 8;
  if (!e.length || e.length < 1 + r * 6)
    return null;
  const n = t ? lt : Ht, i = [
    "top",
    "left",
    "bottom",
    "right",
    "horizontalInside",
    "verticalInside"
  ], a = {};
  return i.forEach((o, s) => {
    const c = n(e, 1 + s * r);
    c && (a[o] = c);
  }), a;
}
function In(e, t, r) {
  const n = r ? 2 : 10, i = Math.floor(Math.min(e[0] ?? 0, Math.max(0, e.length - 1)) / n), a = [];
  for (let o = 0; o < i; o += 1) {
    const s = r ? w0(e, 1 + o * n) : oc(e, 1 + o * n);
    s && a.push(s);
  }
  return { start: t, values: a };
}
function v0(e) {
  if (e.length < 3)
    return null;
  const t = fe(e, 0), r = e[2] ?? 0;
  let n = 3;
  const i = [];
  for (let o = 0; o < r + 1 && n + 2 <= e.length; o += 1)
    i.push(De(e, n)), n += 2;
  const a = [];
  for (let o = 0; o < r && n + 20 <= e.length; o += 1) {
    const s = b0(e, n);
    s && a.push(s), n += 20;
  }
  return { cb: t, numberOfColumns: r, rgdxaCenter: i, cells: a };
}
function jo(e) {
  return e.length ? {
    cb: e[0] ?? 0,
    range: dt(e, 1),
    value: e[3] ?? 0,
    extra: e.subarray(4)
  } : null;
}
function y0(e) {
  if (!e.length)
    return null;
  const t = e[0] ?? 0, r = fe(e, 4);
  return {
    cb: t,
    range: dt(e, 1),
    ftsWidth: e[3] ?? 0,
    width: r,
    wWidth: r
  };
}
function E0(e, t) {
  if (e.length < 7)
    return null;
  const r = fe(e, 5);
  return r > t ? null : {
    cb: e[0] ?? 0,
    range: dt(e, 1),
    sides: e[3] ?? 0,
    ftsWidth: e[4] ?? 0,
    width: r,
    wWidth: r
  };
}
function x0(e) {
  return e.length < 8 ? null : {
    cb: e[0] ?? 0,
    range: dt(e, 1),
    bordersToApply: e[3] ?? 0,
    border: lt(e, 4) || { nil: !0 },
    extra: e.subarray(8)
  };
}
function S0(e) {
  return e.length < 12 ? null : {
    cb: e[0] ?? 0,
    range: dt(e, 1),
    bordersToApply: e[3] ?? 0,
    border: Ht(e, 4) || { nil: !0 },
    extra: e.subarray(12)
  };
}
function Xo(e, t = !1) {
  return e.length < 13 ? null : {
    cb: e[0] ?? 0,
    range: dt(e, 1),
    shading: oc(e, 3),
    odd: t
  };
}
function P0(e) {
  return e.length < 3 ? null : { cb: e[0] ?? 0, index: e[1] ?? 0, value: e[2] ?? 0 };
}
function T0(e) {
  return e.length < 3 ? null : { range: dt(e, 0), value: e[2] ?? 0 };
}
function I0(e) {
  if (e.length < 4)
    return null;
  const t = De(e, 2);
  return { range: dt(e, 0), width: t, wWidth: t };
}
function Ii(e) {
  if (!e.length)
    return null;
  const t = fe(e, 1);
  return {
    ftsWidth: e[0] ?? 0,
    width: t,
    wWidth: t
  };
}
function A0(e) {
  return e.length < 4 ? null : {
    itcFirst: e[0] ?? 0,
    ctc: e[1] ?? 0,
    dxaCol: fe(e, 2)
  };
}
function D0(e, t, r) {
  const n = r >> 13 & 7;
  if (t >= e.length)
    return 0;
  if (r === P.sprmTDefTable) {
    const i = fe(e, t);
    return i ? i + 1 : 0;
  }
  if (m0.has(r))
    return (e[t] ?? 0) + 1;
  switch (n) {
    case 0:
      return 1;
    case 1:
      return 1;
    case 2:
      return 2;
    case 3:
      return 4;
    case 4:
      return 2;
    case 5:
      return 2;
    case 6:
      return (e[t] ?? 0) + 1;
    case 7:
      return 3;
    default:
      return 0;
  }
}
function ae(e) {
  return !!(e[0] ?? 0);
}
function R(e, t, r, n, i) {
  return { kind: e, name: t, value: r, raw: n, operandBytes: i };
}
function Ko(e, t, r, n) {
  const i = R("table", e, E0(t, n), r, t);
  return t.length >= 7 && fe(t, 5) > n && (i.warning = {
    code: "MSDOC_TABLE_CSSA_WIDTH_OUT_OF_RANGE",
    message: `Ignored out-of-range ${e} width; the preceding valid or default value is retained.`,
    operation: e,
    sprm: r,
    widthTwips: fe(t, 5),
    maxWidthTwips: n
  }), i;
}
function k0(e, t) {
  const r = h0(e), n = t, i = e;
  switch (e) {
    case P.sprmCFRMarkDel:
      return R("char", "revisionDeleted", ae(n), i, n);
    case P.sprmCFRMark:
      return R("char", "revisionInserted", ae(n), i, n);
    case P.sprmCPicLocation:
      return R("char", "pictureOffset", qt(n, 0) >>> 0, i, n);
    case P.sprmCFData:
      return R("char", "data", ae(n), i, n);
    case P.sprmCFOle2:
      return R("char", "ole2", ae(n), i, n);
    case P.sprmCIstd:
      return R("char", "charStyleId", fe(n, 0), i, n);
    case P.sprmCPlain:
      return R("char", "plain", ae(n), i, n);
    case P.sprmCFBold:
      return R("char", "bold", ae(n), i, n);
    case P.sprmCFItalic:
      return R("char", "italic", ae(n), i, n);
    case P.sprmCFStrike:
      return R("char", "strike", ae(n), i, n);
    case P.sprmCFOutline:
      return R("char", "outline", ae(n), i, n);
    case P.sprmCFShadow:
      return R("char", "shadow", ae(n), i, n);
    case P.sprmCFSmallCaps:
      return R("char", "smallCaps", ae(n), i, n);
    case P.sprmCFCaps:
      return R("char", "caps", ae(n), i, n);
    case P.sprmCFVanish:
      return R("char", "hidden", ae(n), i, n);
    case P.sprmCKul:
      return R("char", "underline", n[0] ?? 0, i, n);
    case P.sprmCDxaSpace:
      return R("char", "spacing", De(n, 0), i, n);
    case P.sprmCIco:
    case P.sprmCIcoBi:
      return R("char", "colorIndex", n[0] ?? 0, i, n);
    case P.sprmCHighlight: {
      const a = n[0] ?? 0, o = { index: a, color: sa[a] };
      return R("char", "highlight", o, i, n);
    }
    case P.sprmCHps:
    case P.sprmCHpsBi:
      return R("char", "fontSizeHalfPoints", fe(n, 0), i, n);
    case P.sprmCHpsPos:
      return R("char", "positionHalfPoints", De(n, 0), i, n);
    case P.sprmCSymbol:
      return R("char", "symbol", { font: fe(n, 0), charCode: fe(n, 2) }, i, n);
    case P.sprmCRgFtc0:
      return R("char", "fontFamilyId", fe(n, 0), i, n);
    case P.sprmCRgFtc1:
      return R("char", "fontFamilyEastAsiaId", fe(n, 0), i, n);
    case P.sprmCRgFtc2:
      return R("char", "fontFamilyOtherId", fe(n, 0), i, n);
    case P.sprmCFtcBi:
      return R("char", "fontFamilyBiId", fe(n, 0), i, n);
    case P.sprmCCharScale:
      return R("char", "scale", fe(n, 0), i, n);
    case P.sprmCFDStrike:
      return R("char", "doubleStrike", ae(n), i, n);
    case P.sprmCFImprint:
      return R("char", "imprint", ae(n), i, n);
    case P.sprmCFSpec:
      return R("char", "special", ae(n), i, n);
    case P.sprmCFObj:
      return R("char", "object", ae(n), i, n);
    case P.sprmCFEmboss:
      return R("char", "emboss", ae(n), i, n);
    case P.sprmCFBiDi:
      return R("char", "rtl", ae(n), i, n);
    case P.sprmCFBoldBi:
      return R("char", "boldBi", ae(n), i, n);
    case P.sprmCFItalicBi:
      return R("char", "italicBi", ae(n), i, n);
    case P.sprmPIstd:
      return R("para", "styleId", fe(n, 0), i, n);
    case P.sprmPJc80:
    case P.sprmPJc:
      return R("para", "alignment", n[0] ?? 0, i, n);
    case P.sprmPFKeep:
      return R("para", "keepLines", ae(n), i, n);
    case P.sprmPFKeepFollow:
      return R("para", "keepNext", ae(n), i, n);
    case P.sprmPFPageBreakBefore:
      return R("para", "pageBreakBefore", ae(n), i, n);
    case P.sprmPIlvl:
      return R("para", "listLevel", n[0] ?? 0, i, n);
    case P.sprmPIlfo:
      return R("para", "listId", fe(n, 0), i, n);
    case P.sprmPDxaRight80:
    case P.sprmPDxaRight:
      return R("para", "rightIndent", De(n, 0), i, n);
    case P.sprmPDxaLeft80:
    case P.sprmPDxaLeft:
      return R("para", "leftIndent", De(n, 0), i, n);
    case P.sprmPDxaLeft180:
    case P.sprmPDxaLeft1:
      return R("para", "firstLineIndent", De(n, 0), i, n);
    case P.sprmPDyaLine:
      return R("para", "lineSpacing", De(n, 0), i, n);
    case P.sprmPDyaBefore:
      return R("para", "spacingBefore", De(n, 0), i, n);
    case P.sprmPDyaAfter:
      return R("para", "spacingAfter", De(n, 0), i, n);
    case P.sprmPFInTable:
      return R("para", "inTable", ae(n), i, n);
    case P.sprmPFTtp:
      return R("para", "tableRowEnd", ae(n), i, n);
    case P.sprmPDxaAbs:
      return R("para", "frameLeft", De(n, 0), i, n);
    case P.sprmPDyaAbs:
      return R("para", "frameTop", De(n, 0), i, n);
    case P.sprmPDxaWidth:
      return R("para", "frameWidth", De(n, 0), i, n);
    case P.sprmPPc:
      return R("para", "framePosition", n[0] ?? 0, i, n);
    case P.sprmPWr:
      return R("para", "frameWrap", n[0] ?? 0, i, n);
    case P.sprmPBrcTop80:
      return R("para", "borderTop", lt(n, 0), i, n);
    case P.sprmPBrcTop:
      return R("para", "borderTop", Ht(n, 1), i, n);
    case P.sprmPBrcLeft80:
      return R("para", "borderLeft", lt(n, 0), i, n);
    case P.sprmPBrcLeft:
      return R("para", "borderLeft", Ht(n, 1), i, n);
    case P.sprmPBrcBottom80:
      return R("para", "borderBottom", lt(n, 0), i, n);
    case P.sprmPBrcBottom:
      return R("para", "borderBottom", Ht(n, 1), i, n);
    case P.sprmPBrcRight80:
      return R("para", "borderRight", lt(n, 0), i, n);
    case P.sprmPBrcRight:
      return R("para", "borderRight", Ht(n, 1), i, n);
    case P.sprmPBrcBetween80:
      return R("para", "borderBetween", lt(n, 0), i, n);
    case P.sprmPBrcBetween:
      return R("para", "borderBetween", Ht(n, 1), i, n);
    case P.sprmPBrcBar80:
      return R("para", "borderBar", lt(n, 0), i, n);
    case P.sprmPBrcBar:
      return R("para", "borderBar", Ht(n, 1), i, n);
    case P.sprmPWHeightAbs:
      return R("para", "frameHeight", De(n, 0), i, n);
    case P.sprmPShd80:
    case P.sprmPShd:
      return R("para", "shading", n.slice(), i, n);
    case P.sprmPDyaFromText:
      return R("para", "distanceFromTextY", De(n, 0), i, n);
    case P.sprmPDxaFromText:
      return R("para", "distanceFromTextX", De(n, 0), i, n);
    case P.sprmPFLocked:
      return R("para", "locked", ae(n), i, n);
    case P.sprmPFWidowControl:
      return R("para", "widowControl", ae(n), i, n);
    case P.sprmPFBiDi:
      return R("para", "rtlPara", ae(n), i, n);
    case P.sprmPFAdjustRight:
      return R("para", "adjustRight", ae(n), i, n);
    case P.sprmPItap:
      return R("para", "itap", qt(n, 0), i, n);
    case P.sprmPDtap:
      return R("para", "dtap", qt(n, 0), i, n);
    case P.sprmPFInnerTableCell:
      return R("para", "innerTableCell", ae(n), i, n);
    case P.sprmPFInnerTtp:
      return R("para", "innerTableRowEnd", ae(n), i, n);
    case P.sprmPFDyaBeforeAuto:
      return R("para", "spacingBeforeAuto", ae(n), i, n);
    case P.sprmPFDyaAfterAuto:
      return R("para", "spacingAfterAuto", ae(n), i, n);
    case P.sprmTJc90:
      return R("table", "alignment", fe(n, 0), i, n);
    case P.sprmTDxaLeft:
      return R("table", "leftIndent", De(n, 0), i, n);
    case P.sprmTDxaGapHalf:
      return R("table", "gapHalf", fe(n, 0), i, n);
    case P.sprmTFCantSplit90:
      return R("table", "cantSplit", ae(n), i, n);
    case P.sprmTTableHeader:
      return R("table", "header", ae(n), i, n);
    case P.sprmTDyaRowHeight:
      return R("table", "rowHeight", De(n, 0), i, n);
    case P.sprmTDefTable:
      return R("table", "defTable", v0(n), i, n);
    case P.sprmTTableBorders80:
      return R("table", "tableBorders", $o(n, !0), i, n);
    case P.sprmTTableBorders:
      return R("table", "tableBorders", $o(n, !1), i, n);
    case P.sprmTDefTableShd80:
      return R("table", "defaultShading", In(n, 0, !0), i, n);
    case P.sprmTDefTableShd:
    case P.sprmTDefTableShdRaw:
      return R("table", "defaultShading", In(n, 0, !1), i, n);
    case P.sprmTDefTableShd2nd:
    case P.sprmTDefTableShdRaw2nd:
      return R("table", "defaultShading", In(n, 22, !1), i, n);
    case P.sprmTDefTableShd3rd:
    case P.sprmTDefTableShdRaw3rd:
      return R("table", "defaultShading", In(n, 44, !1), i, n);
    case P.sprmTFBiDi:
      return R("table", "rtl", ae(n), i, n);
    case P.sprmTPc:
      return R("table", "positionCode", n[0] ?? 0, i, n);
    case P.sprmTDxaAbs:
      return R("table", "absLeft", De(n, 0), i, n);
    case P.sprmTDyaAbs:
      return R("table", "absTop", De(n, 0), i, n);
    case P.sprmTDxaFromText:
      return R("table", "distanceLeft", De(n, 0), i, n);
    case P.sprmTDyaFromText:
      return R("table", "distanceTop", De(n, 0), i, n);
    case P.sprmTTableWidth:
      return R("table", "tableWidth", Ii(n), i, n);
    case P.sprmTFAutofit:
      return R("table", "autoFit", ae(n), i, n);
    case P.sprmTWidthBefore:
      return R("table", "widthBefore", Ii(n), i, n);
    case P.sprmTWidthAfter:
      return R("table", "widthAfter", Ii(n), i, n);
    case P.sprmTInsert:
      return R("table", "insertCells", A0(n), i, n);
    case P.sprmTDelete:
      return R("table", "deleteCells", dt(n, 0), i, n);
    case P.sprmTDxaCol:
      return R("table", "columnWidth", I0(n), i, n);
    case P.sprmTMerge:
      return R("table", "merge", dt(n, 0), i, n);
    case P.sprmTSplit:
      return R("table", "split", dt(n, 0), i, n);
    case P.sprmTTextFlow:
      return R("table", "textFlow", {
        range: dt(n, 0),
        value: fe(n, 2)
      }, i, n);
    case P.sprmTVertMerge:
      return R("table", "vertMerge", P0(n), i, n);
    case P.sprmTVertAlign:
      return R("table", "vertAlign", jo(n), i, n);
    case P.sprmTSetShd:
      return R("table", "setShading", Xo(n), i, n);
    case P.sprmTSetShdOdd:
      return R("table", "setShading", Xo(n, !0), i, n);
    case P.sprmTSetBrc80:
      return R("table", "setBorder", x0(n), i, n);
    case P.sprmTSetBrc:
      return R("table", "setBorder", S0(n), i, n);
    case P.sprmTCellPadding:
    case P.sprmTCellPaddingDefault:
      return Ko("cellPadding", n, i, 31680);
    case P.sprmTCellSpacingDefault:
      return Ko("cellSpacing", n, i, 15840);
    case P.sprmTCellWidth:
      return R("table", "cellWidth", y0(n), i, n);
    case P.sprmTFitText:
      return R("table", "fitText", T0(n), i, n);
    case P.sprmTFCellNoWrap:
      return R("table", "cellNoWrap", jo(n), i, n);
    case P.sprmTIstd:
      return R("table", "styleId", fe(n, 0), i, n);
    default:
      return { kind: r === 1 ? "para" : r === 2 ? "char" : r === 5 ? "table" : "unknown", name: `sprm_${e.toString(16)}`, value: n, raw: e, operandBytes: n };
  }
}
function Ar(e, t, r) {
  const n = [];
  let i = t;
  for (; i + 2 <= r; ) {
    const a = fe(e, i);
    i += 2;
    const o = D0(e, i, a);
    if (!o || i + o > r)
      break;
    const s = e.subarray(i, i + o);
    i += o, n.push(k0(a, s));
  }
  return n;
}
function _0(e, t = 0) {
  return t + 4 > e.length ? 0 : ((e[t] ?? 0) | (e[t + 1] ?? 0) << 8 | (e[t + 2] ?? 0) << 16 | (e[t + 3] ?? 0) << 24 >>> 0) >>> 0;
}
function sc(e, t, r) {
  if (t == null || r == null || r <= 0)
    return { aFC: [], pages: [] };
  const n = e.subarray(t, t + r), i = new te(n), a = Math.floor((r - 4) / 8);
  if (a <= 0)
    return { aFC: [], pages: [] };
  const o = [];
  for (let l = 0; l <= a; l += 1)
    o.push(i.u32(l * 4) >>> 0);
  const s = [], c = (a + 1) * 4;
  for (let l = 0; l < a; l += 1)
    s.push(i.u32(c + l * 4) & 4194303);
  return { aFC: o, pages: s };
}
function L0(e, t) {
  const r = t * 512, n = e.subarray(r, r + 512);
  if (n.length < 512)
    return null;
  const i = new te(n), a = i.u8(511);
  if (!a || a > 100)
    return null;
  const o = [];
  for (let d = 0; d <= a; d += 1)
    o.push(i.u32(d * 4) >>> 0);
  const s = [], c = [], l = (a + 1) * 4;
  for (let d = 0; d < a; d += 1) {
    const u = i.u8(l + d);
    s.push(u), c.push(u ? r + u * 2 : 0);
  }
  return { crun: a, rgfc: o, rgb: s, chpxOffsets: c };
}
function F0(e, t) {
  const r = t * 512, n = e.subarray(r, r + 512);
  if (n.length < 512)
    return null;
  const i = new te(n), a = i.u8(511);
  if (a > 29)
    return null;
  const o = [];
  for (let d = 0; d <= a; d += 1)
    o.push(i.u32(d * 4) >>> 0);
  const s = (a + 1) * 4, c = [], l = [];
  for (let d = 0; d < a; d += 1) {
    const u = i.u8(s + d * 13);
    c.push(u), l.push(u ? r + u * 2 : 0);
  }
  return { cpara: a, rgfc: o, bOffsets: c, papxOffsets: l };
}
function C0(e, t, r, n) {
  const i = r.fibRgFcLcb.fcPlcfBteChpx, a = r.fibRgFcLcb.lcbPlcfBteChpx, o = sc(t, i, a), s = [];
  for (const c of o.pages) {
    const l = L0(e, c);
    if (l)
      for (let d = 0; d < l.crun; d += 1) {
        const u = l.rgfc[d] ?? 0, f = l.rgfc[d + 1] ?? u, h = Un(n, u), w = Un(n, f);
        if (h == null || w == null || w <= h)
          continue;
        const m = l.chpxOffsets[d] ? M0(e, l.chpxOffsets[d]) : [];
        s.push({ cpStart: h, cpEnd: w, fcStart: u, fcEnd: f, properties: m });
      }
  }
  return s.sort((c, l) => c.cpStart - l.cpStart || c.cpEnd - l.cpEnd), s;
}
function R0(e, t, r, n, i) {
  const a = r.fibRgFcLcb.fcPlcfBtePapx, o = r.fibRgFcLcb.lcbPlcfBtePapx, s = sc(t, a, o), c = [];
  for (const l of s.pages) {
    const d = F0(e, l);
    if (d)
      for (let u = 0; u < d.cpara; u += 1) {
        const f = d.rgfc[u] ?? 0, h = d.rgfc[u + 1] ?? f, w = Un(n, f), m = Un(n, h);
        if (w == null || m == null || m < w)
          continue;
        const x = d.papxOffsets[u] ? N0(e, d.papxOffsets[u], i) : { styleId: 0, properties: [] };
        c.push({ cpStart: w, cpEnd: m, fcStart: f, fcEnd: h, styleId: x.styleId, properties: x.properties, rawOffset: d.papxOffsets[u] ?? 0 });
      }
  }
  return c.sort((l, d) => l.cpStart - d.cpStart || l.cpEnd - d.cpEnd), c;
}
function M0(e, t) {
  if (t == null || t < 0 || t >= e.length)
    return [];
  const r = e[t] ?? 0;
  if (!r)
    return [];
  const n = t + 1, i = Math.min(e.length, n + r);
  return Ar(e, n, i);
}
function O0(e, t) {
  if (t < 0 || t + 2 > e.length)
    return [];
  const r = (e[t] ?? 0) | (e[t + 1] ?? 0) << 8;
  return !r || t + 2 + r > e.length ? [] : Ar(e, t + 2, t + 2 + r);
}
function W0(e, t) {
  if (!t?.length)
    return e;
  const r = [];
  for (const n of e) {
    if (n.raw !== P.sprmPHugePapx) {
      r.push(n);
      continue;
    }
    const i = n.operandBytes || (n.value instanceof Uint8Array ? n.value : null);
    if (!i || i.length < 4) {
      r.push(n);
      continue;
    }
    const a = _0(i), o = O0(t, a);
    r.push(...o.length ? o : [n]);
  }
  return r;
}
function N0(e, t, r) {
  if (t == null || t < 0 || t >= e.length)
    return { styleId: 0, properties: [] };
  const n = new te(e), i = n.u8(t);
  if (i === 0 && !n.ensure(t + 1, 1))
    return { styleId: 0, properties: [] };
  let a, o;
  if (i === 0 ? (o = n.u8(t + 1) * 2, a = t + 2) : (o = i * 2 - 1, a = t + 1), o < 2 || !n.ensure(a, Math.max(2, o)))
    return { styleId: 0, properties: [] };
  const s = n.u16(a), c = a + 2, l = Math.min(e.length, a + o), d = W0(Ar(e, c, l), r);
  return { styleId: s, properties: d };
}
function B0(e, t) {
  let r = t;
  for (; r + 1 < e.length && !(e[r] === 0 && e[r + 1] === 0); )
    r += 2;
  return { value: new TextDecoder("utf-16le").decode(e.subarray(t, r)), nextOffset: Math.min(e.length, r + 2) };
}
function V0(e, t) {
  if (!e.length)
    return null;
  const r = new te(e), n = r.u8(0), i = r.u8(1), a = r.u16(2), o = r.u8(4), s = r.u8(5), c = r.slice(6, 10), l = r.slice(16, 24), d = 40;
  let u = "", f = "";
  if (e.length > d) {
    const w = new TextDecoder("utf-16le").decode(e.subarray(d)).split("\0").filter(Boolean);
    if (u = w[0] || "", f = w[1] || "", !f && s) {
      const m = d + s * 2;
      m + 2 <= e.length && (f = B0(e, m).value);
    }
  }
  return {
    index: t,
    cbFfnM1: n,
    ffid: i,
    weight: a,
    charset: o,
    ixchSzAlt: s,
    panose: c,
    fontSignature: l,
    name: u,
    altName: f
  };
}
function U0(e, t) {
  const r = t.fcSttbfFfn, n = t.lcbSttbfFfn;
  if (r == null || n == null || n <= 0)
    return {
      header: null,
      fonts: [],
      byIndex(d) {
        return d == null, null;
      }
    };
  const i = e.subarray(r, r + n), a = new te(i), o = a.u16(0), s = a.u16(2);
  let c = 4;
  const l = [];
  for (let d = 0; d < o && c < i.length; d += 1) {
    const f = a.u8(c) + 1, h = i.subarray(c, Math.min(c + f, i.length)), w = V0(h, d);
    w && l.push(w), c += f + s;
  }
  return {
    header: { cData: o, cbExtra: s },
    fonts: l,
    byIndex(d) {
      return d == null || d < 0 ? null : l[d] || null;
    }
  };
}
function ar(e) {
  const t = {
    bold: !1,
    italic: !1,
    strike: !1,
    underline: 0,
    fontSizeHalfPoints: void 0,
    fontFamilyId: void 0,
    colorIndex: void 0,
    highlight: void 0,
    spacing: 0,
    positionHalfPoints: 0,
    scale: 100,
    hidden: !1,
    smallCaps: !1,
    caps: !1,
    outline: !1,
    shadow: !1,
    emboss: !1,
    imprint: !1,
    rtl: !1,
    pictureOffset: void 0,
    data: !1,
    ole2: !1,
    object: !1,
    special: !1,
    charStyleId: void 0
  };
  for (const r of e || [])
    switch (r.name) {
      case "plain":
        r.value && (t.bold = !1, t.italic = !1, t.strike = !1, t.underline = 0, t.smallCaps = !1, t.caps = !1);
        break;
      case "bold":
      case "revisionDeleted":
      case "revisionInserted":
      case "italic":
      case "strike":
      case "hidden":
      case "smallCaps":
      case "caps":
      case "outline":
      case "shadow":
      case "emboss":
      case "imprint":
      case "rtl":
      case "data":
      case "ole2":
      case "object":
      case "special":
        t[r.name] = !!r.value;
        break;
      case "underline":
        t.underline = r.value ?? 0;
        break;
      case "fontSizeHalfPoints":
        t.fontSizeHalfPoints = r.value;
        break;
      case "fontFamilyId":
        t.fontFamilyId = r.value;
        break;
      case "colorIndex":
        t.colorIndex = r.value;
        break;
      case "highlight":
        t.highlight = r.value;
        break;
      case "spacing":
        t.spacing = r.value || 0;
        break;
      case "positionHalfPoints":
        t.positionHalfPoints = r.value || 0;
        break;
      case "scale":
        t.scale = r.value || 100;
        break;
      case "pictureOffset":
        t.pictureOffset = r.value;
        break;
      case "charStyleId":
        t.charStyleId = r.value;
        break;
      default:
        t[r.name] = r.value;
        break;
    }
  return t;
}
function Aa(e) {
  const t = {
    styleId: 0,
    alignment: 0,
    spacingBefore: 0,
    spacingAfter: 0,
    lineSpacing: 0,
    lineSpacingRule: "auto",
    leftIndent: 0,
    rightIndent: 0,
    firstLineIndent: 0,
    keepLines: !1,
    keepNext: !1,
    pageBreakBefore: !1,
    widowControl: !1,
    inTable: !1,
    tableRowEnd: !1,
    innerTableCell: !1,
    innerTableRowEnd: !1,
    itap: 0,
    dtap: 0,
    listLevel: void 0,
    listId: void 0,
    rtlPara: !1,
    adjustRight: !1,
    frameLeft: void 0,
    frameTop: void 0,
    frameWidth: void 0,
    frameHeight: void 0,
    framePosition: void 0,
    frameWrap: void 0,
    borders: {},
    shading: void 0
  };
  for (const r of e || [])
    switch (r.name) {
      case "styleId":
        t.styleId = r.value || 0;
        break;
      case "alignment":
        t.alignment = r.value ?? 0;
        break;
      case "spacingBefore":
        t.spacingBefore = r.value || 0;
        break;
      case "spacingAfter":
        t.spacingAfter = r.value || 0;
        break;
      case "lineSpacing": {
        t.lineSpacing = r.value || 0;
        const n = r.operandBytes, i = n && n.length >= 4 ? n[2] === 0 && n[3] === 0 : t.lineSpacing < 0;
        t.lineSpacingRule = i ? t.lineSpacing < 0 ? "exact" : "atLeast" : "auto";
        break;
      }
      case "leftIndent":
        t.leftIndent = r.value || 0;
        break;
      case "rightIndent":
        t.rightIndent = r.value || 0;
        break;
      case "firstLineIndent":
        t.firstLineIndent = r.value || 0;
        break;
      case "keepLines":
      case "keepNext":
      case "pageBreakBefore":
      case "widowControl":
      case "inTable":
      case "tableRowEnd":
      case "innerTableCell":
      case "innerTableRowEnd":
      case "rtlPara":
      case "adjustRight":
        t[r.name] = !!r.value;
        break;
      case "itap":
        t.itap = r.value || 0;
        break;
      case "dtap":
        t.dtap = r.value || 0;
        break;
      case "listLevel":
        t.listLevel = r.value;
        break;
      case "listId":
        t.listId = r.value;
        break;
      case "frameLeft":
        t.frameLeft = r.value;
        break;
      case "frameTop":
        t.frameTop = r.value;
        break;
      case "frameWidth":
        t.frameWidth = r.value;
        break;
      case "frameHeight":
        t.frameHeight = r.value;
        break;
      case "framePosition":
        t.framePosition = r.value;
        break;
      case "frameWrap":
        t.frameWrap = r.value;
        break;
      case "borderTop":
        t.borders.top = r.value;
        break;
      case "borderLeft":
        t.borders.left = r.value;
        break;
      case "borderBottom":
        t.borders.bottom = r.value;
        break;
      case "borderRight":
        t.borders.right = r.value;
        break;
      case "borderBetween":
        t.borders.between = r.value;
        break;
      case "borderBar":
        t.borders.bar = r.value;
        break;
      case "shading":
        t.shading = r.value;
        break;
      default:
        t[r.name] = r.value;
        break;
    }
  return t;
}
function Zo(e) {
  const t = {
    styleId: void 0,
    alignment: 0,
    leftIndent: 0,
    gapHalf: 0,
    cantSplit: !1,
    header: !1,
    rowHeight: 0,
    rtl: !1,
    positionCode: void 0,
    absLeft: void 0,
    absTop: void 0,
    distanceLeft: void 0,
    distanceTop: void 0,
    tableWidth: void 0,
    autoFit: void 0,
    widthBefore: void 0,
    widthAfter: void 0,
    borders: {},
    defTable: void 0,
    operations: []
  };
  for (const r of e || [])
    switch (r.name) {
      case "styleId":
        t.styleId = r.value;
        break;
      case "alignment":
        t.alignment = r.value ?? 0;
        break;
      case "leftIndent":
        t.leftIndent = r.value || 0;
        break;
      case "gapHalf":
        t.gapHalf = r.value || 0;
        break;
      case "cantSplit":
      case "header":
      case "rtl":
        t[r.name] = !!r.value;
        break;
      case "rowHeight":
        t.rowHeight = r.value || 0;
        break;
      case "positionCode":
        t.positionCode = r.value;
        break;
      case "absLeft":
        t.absLeft = r.value;
        break;
      case "absTop":
        t.absTop = r.value;
        break;
      case "distanceLeft":
        t.distanceLeft = r.value;
        break;
      case "distanceTop":
        t.distanceTop = r.value;
        break;
      case "tableWidth":
        t.tableWidth = r.value;
        break;
      case "autoFit":
        t.autoFit = r.value;
        break;
      case "widthBefore":
        t.widthBefore = r.value;
        break;
      case "widthAfter":
        t.widthAfter = r.value;
        break;
      case "tableBorders":
        t.borders = r.value || {};
        break;
      case "defTable":
        t.defTable = r.value;
        break;
      default:
        t.operations.push(r);
        break;
    }
  return t;
}
function lc(e) {
  return e?.inTable ? Math.max(1, e.itap || 0 || (e.dtap ? e.dtap : 1)) : 0;
}
function z0(e) {
  return r0[e] || "left";
}
function G0(e) {
  return t0[e] || (e ? "single" : "none");
}
function H0(e) {
  return n0[e] || "top";
}
function gt(e, t, r) {
  if (!t)
    return;
  const n = Math.max(0, t.first || 0), i = Math.max(n, t.lim || n);
  for (let a = n; a < i && a < e.length; a += 1)
    r(e[a], a);
}
function Da(e) {
  const t = e?.defTable, r = (t?.cells || []).map((a, o) => ({
    index: o,
    width: t?.rgdxaCenter?.[o + 1] != null && t?.rgdxaCenter?.[o] != null ? Math.max(0, t.rgdxaCenter[o + 1] - t.rgdxaCenter[o]) : a?.wWidth,
    ftsWidth: a?.tcgrf?.ftsWidth,
    borders: a?.borders || {},
    merge: a?.tcgrf?.horzMerge || 0,
    vertMerge: a?.tcgrf?.vertMerge || 0,
    vertAlign: a?.tcgrf?.vertAlign || 0,
    fitText: !!a?.tcgrf?.fitText,
    noWrap: !!a?.tcgrf?.noWrap,
    hideMark: !!a?.tcgrf?.hideMark,
    textFlow: a?.tcgrf?.textFlow || 0,
    rightBoundary: t?.rgdxaCenter?.[o + 1],
    leftBoundary: t?.rgdxaCenter?.[o]
  }));
  let n = !1;
  const i = r[0]?.leftBoundary || 0;
  for (const a of e.operations || [])
    switch (a.name) {
      case "insertCells": {
        if (t?.cells?.length)
          break;
        const o = a.value, s = Math.min(r.length, Math.max(0, o?.itcFirst || 0)), c = Math.min(63 - r.length, Math.max(0, o?.ctc || 0)), l = Math.max(0, o?.dxaCol || 0);
        c && (r.splice(s, 0, ...Array.from({ length: c }, (d, u) => ({
          index: s + u,
          width: l,
          borders: {},
          merge: 0,
          vertMerge: 0,
          vertAlign: 0,
          fitText: !1,
          noWrap: !1,
          hideMark: !1,
          textFlow: 0
        }))), n = !0);
        break;
      }
      case "deleteCells": {
        const o = a.value;
        if (o) {
          const s = Math.max(0, o.first || 0), c = Math.max(0, (o.lim || s) - s);
          c && (r.splice(s, c), n = !0);
        }
        break;
      }
      case "merge":
        gt(r, a.value, (o, s) => {
          const c = a.value;
          s === c.first ? o.merge = 2 : o.merge = 1;
        });
        break;
      case "split":
        gt(r, a.value, (o) => {
          o.merge = 0;
        });
        break;
      case "cellWidth":
        gt(r, a.value.range, (o) => {
          const s = a.value;
          o.ftsWidth = s.ftsWidth, (s.ftsWidth === 2 || s.ftsWidth === 3) && s.width != null && (o.width = s.width);
        });
        break;
      case "columnWidth":
        gt(r, a.value.range, (o) => {
          o.width = Math.max(0, a.value.width || 0), n = !0;
        });
        break;
      case "vertMerge": {
        const o = a.value, s = o?.index != null ? r[o.index] : void 0;
        s && (s.vertMerge = o?.value || 0);
        break;
      }
      case "vertAlign":
        gt(r, a.value.range, (o) => {
          o.vertAlign = a.value.value;
        });
        break;
      case "setBorder":
        gt(r, a.value.range, (o) => {
          const s = a.value, c = { ...o.borders || {} };
          s.bordersToApply & 1 && (c.top = s.border), s.bordersToApply & 2 && (c.left = s.border), s.bordersToApply & 4 && (c.bottom = s.border), s.bordersToApply & 8 && (c.right = s.border), s.bordersToApply & 16 && (c.diagonalDown = s.border), s.bordersToApply & 32 && (c.diagonalUp = s.border), o.borders = c;
        });
        break;
      case "setShading":
        gt(r, a.value.range, (o, s) => {
          const c = a.value;
          (!c.odd || (s - c.range.first) % 2 === 0) && (o.shading = c.shading);
        });
        break;
      case "cellPadding":
      case "cellSpacing": {
        const o = a.value, s = o?.ftsWidth === 3 || a.name === "cellSpacing" && o?.ftsWidth === 19;
        if (!o?.range || !s || o.width == null)
          break;
        gt(r, o.range, (c) => {
          const l = a.name === "cellPadding" ? "paddingTwips" : "spacingTwips", d = { ...c[l] || {} };
          (o.sides || 0) & 1 && (d.top = o.width), (o.sides || 0) & 2 && (d.left = o.width), (o.sides || 0) & 4 && (d.bottom = o.width), (o.sides || 0) & 8 && (d.right = o.width), c[l] = d;
        });
        break;
      }
      case "defaultShading": {
        const o = a.value;
        (o?.values || []).forEach((s, c) => {
          const l = r[(o?.start || 0) + c];
          l && (l.shading = s);
        });
        break;
      }
      case "fitText":
        gt(r, a.value.range, (o) => {
          o.fitText = !!a.value.value;
        });
        break;
      case "cellNoWrap":
        gt(r, a.value.range, (o) => {
          o.noWrap = !!a.value.value;
        });
        break;
      case "textFlow":
        gt(r, a.value.range, (o) => {
          o.textFlow = a.value.value;
        });
        break;
    }
  if (n) {
    let a = i;
    r.forEach((o) => {
      const s = Math.max(0, o.width || 0);
      o.leftBoundary = a, a += s, o.rightBoundary = a;
    });
  }
  return r.forEach((a, o) => {
    a.index = o;
  }), r;
}
const $0 = /^(?:<!doctype\s+html\b|<html\b|<body\b)/i, j0 = /* @__PURE__ */ new Set(["br"]), X0 = /* @__PURE__ */ new Set(["div", "p", "h1", "h2", "h3", "h4", "h5", "h6", "li", "pre", "blockquote", "tr"]), K0 = /* @__PURE__ */ new Set(["div", "p", "h1", "h2", "h3", "h4", "h5", "h6", "li", "pre", "blockquote", "tr", "table"]), Z0 = /* @__PURE__ */ new Set(["td", "th"]), cc = /* @__PURE__ */ new Set(["script", "style", "noscript", "iframe", "object", "embed", "svg"]);
function dc(e, t = 1024) {
  return Array.from(e.subarray(0, Math.min(t, e.length)), (r) => r === 0 ? "" : String.fromCharCode(r)).join("");
}
function q0(e) {
  const t = dc(e).replace(/^\uFEFF/, "").trimStart();
  return $0.test(t);
}
function An(e, t, r = !1) {
  try {
    return new TextDecoder(t, { fatal: r }).decode(e);
  } catch {
    return null;
  }
}
function Y0(e) {
  let t = e.length;
  for (; t > 0 && e[t - 1] === 0; )
    t -= 1;
  const r = e.subarray(0, t), n = dc(r, 4096), i = /charset\s*=\s*["']?([a-z0-9._-]+)/i.exec(n)?.[1]?.toLowerCase(), a = i === "gb2312" || i === "gbk" ? "gb18030" : i;
  if (a) {
    const s = An(r, a);
    if (s != null)
      return s;
  }
  const o = An(r, "utf-8", !0);
  return o ?? An(r, "gb18030") ?? An(r, "utf-8") ?? "";
}
function J0(e) {
  const t = {
    amp: "&",
    apos: "'",
    gt: ">",
    lt: "<",
    nbsp: " ",
    quot: '"'
  };
  return e.replace(/&(#(?:x[0-9a-f]+|\d+)|[a-z][a-z0-9]+);/gi, (r, n) => {
    if (n[0] === "#") {
      const i = n[1]?.toLowerCase() === "x", a = Number.parseInt(n.slice(i ? 2 : 1), i ? 16 : 10);
      if (Number.isFinite(a) && a >= 0 && a <= 1114111)
        try {
          return String.fromCodePoint(a);
        } catch {
          return r;
        }
      return r;
    }
    return t[n.toLowerCase()] ?? r;
  });
}
function ka(e, t) {
  let r = "";
  for (let n = t + 1; n < e.length; n += 1) {
    const i = e[n] || "";
    if (r) {
      i === r && (r = "");
      continue;
    }
    if (i === '"' || i === "'")
      r = i;
    else if (i === ">")
      return n;
  }
  return -1;
}
function uc(e, t, r) {
  let n = t + 1;
  for (; n < r && /\s/.test(e[n] || ""); )
    n += 1;
  const i = e[n] === "/";
  for (i && (n += 1); n < r && /\s/.test(e[n] || ""); )
    n += 1;
  const a = n;
  for (; n < r && /[A-Za-z0-9]/.test(e[n] || ""); )
    n += 1;
  return {
    closing: i,
    name: e.slice(a, n).toLowerCase(),
    attributes: i ? "" : e.slice(n, r),
    selfClosing: !i && /\/\s*$/.test(e.slice(n, r))
  };
}
function pc(e, t, r, n) {
  const i = `</${r}`;
  let a = n;
  for (; a < e.length; ) {
    const o = t.indexOf(i, a);
    if (o < 0)
      return e.length;
    const s = t[o + i.length] || "";
    if (s && !/[\s>]/.test(s)) {
      a = o + i.length;
      continue;
    }
    const c = ka(e, o);
    return c < 0 ? e.length : c + 1;
  }
  return e.length;
}
function Q0(e) {
  const t = [], r = e.toLowerCase();
  let n = 0;
  for (; n < e.length; ) {
    const i = e.indexOf("<", n);
    if (i < 0) {
      t.push(e.slice(n));
      break;
    }
    if (t.push(e.slice(n, i)), e.startsWith("<!--", i)) {
      const s = e.indexOf("-->", i + 4);
      n = s < 0 ? e.length : s + 3;
      continue;
    }
    const a = ka(e, i);
    if (a < 0) {
      t.push(e.slice(i));
      break;
    }
    const o = uc(e, i, a);
    if (!o.closing && cc.has(o.name)) {
      n = pc(e, r, o.name, a + 1);
      continue;
    }
    j0.has(o.name) || o.closing && K0.has(o.name) ? t.push(`
`) : Z0.has(o.name) && t.push("	"), n = a + 1;
  }
  return t.join("").replace(/\u0000/g, "");
}
function qo(e) {
  return J0(Q0(e)).replace(/\r\n?/g, `
`).replace(/[\t\f\v ]+/g, " ").replace(/ *\n */g, `
`).trim();
}
function eb(e) {
  const t = [], r = e.toLowerCase();
  let n = null, i = 0;
  const a = (s, c) => {
    const l = qo(c);
    l && t.push({ text: l, attributes: s, content: c });
  };
  for (; i < e.length; ) {
    const s = e.indexOf("<", i);
    if (s < 0)
      break;
    if (e.startsWith("<!--", s)) {
      const d = e.indexOf("-->", s + 4);
      i = d < 0 ? e.length : d + 3;
      continue;
    }
    const c = ka(e, s);
    if (c < 0)
      break;
    const l = uc(e, s, c);
    if (!l.closing && cc.has(l.name)) {
      i = pc(e, r, l.name, c + 1);
      continue;
    }
    X0.has(l.name) && !l.selfClosing && (l.closing ? n?.name === l.name && (n.sameNameDepth > 0 ? n.sameNameDepth -= 1 : (a(n.attributes, e.slice(n.contentStart, s)), n = null)) : n ? n.name === l.name && (n.sameNameDepth += 1) : n = {
      attributes: l.attributes,
      contentStart: c + 1,
      name: l.name,
      sameNameDepth: 0
    }), i = c + 1;
  }
  if (n && a(n.attributes, e.slice(n.contentStart)), t.length)
    return t;
  const o = qo(e);
  return o ? [{ text: o, attributes: "", content: e }] : [];
}
function tb(e) {
  return /\bstyle\s*=\s*(["'])([\s\S]*?)\1/i.exec(e)?.[2] || "";
}
function rb(e, t) {
  const r = Aa([]), n = ar([]), i = tb(e.attributes), a = /text-align\s*:\s*(center|right|justify)/i.exec(i)?.[1]?.toLowerCase();
  a === "center" && (r.alignment = 1), a === "right" && (r.alignment = 2), a === "justify" && (r.alignment = 3);
  const o = Number.parseFloat(/text-indent\s*:\s*([\d.]+)pt/i.exec(i)?.[1] || "");
  Number.isFinite(o) && (r.firstLineIndent = Math.round(o * 20));
  const s = Number.parseFloat(/font-size\s*:\s*([\d.]+)pt/i.exec(i)?.[1] || "");
  Number.isFinite(s) && (n.fontSizeHalfPoints = Math.round(Math.min(96, Math.max(8, s)) * 2)), (/font-weight\s*:\s*(?:bold|[6-9]00)/i.test(i) || /<(?:b|strong)\b/i.test(e.content)) && (n.bold = !0), (/font-style\s*:\s*italic/i.test(i) || /<(?:i|em)\b/i.test(e.content)) && (n.italic = !0);
  const c = e.text.split(`
`).flatMap((l, d) => [
    ...d ? [{ type: "lineBreak" }] : [],
    ...l ? [{ type: "text", text: l, style: { ...n } }] : []
  ]);
  return {
    type: "paragraph",
    id: `html-word-paragraph-${t + 1}`,
    styleId: 0,
    styleName: "Normal",
    paraState: r,
    inlines: c,
    text: e.text
  };
}
function nb(e) {
  if (!q0(e))
    return null;
  const t = eb(Y0(e));
  if (!t.length)
    return null;
  const r = t.map(rb), n = t.reduce((i, a) => i + a.text.length, 0);
  return {
    kind: "msdoc",
    version: 1,
    warnings: [
      {
        message: "Recovered an HTML document stored inside the legacy WordDocument stream.",
        code: "MSDOC_HTML_WORDDOCUMENT_RECOVERED"
      }
    ],
    meta: {
      fib: {
        wIdent: 0,
        nFib: 0,
        fWhichTblStm: 0,
        fComplex: !1,
        fEncrypted: !1,
        ccpText: n
      },
      counts: {
        paragraphs: r.length,
        blocks: r.length,
        assets: 0,
        styles: 0,
        fonts: 0
      }
    },
    fonts: [],
    styles: [],
    blocks: r,
    assets: []
  };
}
class rt extends Error {
  name = "InflateError";
}
class ib {
  bytes;
  byteOffset = 0;
  bitBuffer = 0;
  bitCount = 0;
  constructor(t) {
    this.bytes = t;
  }
  readBits(t) {
    if (t < 0 || t > 24)
      throw new rt("Invalid bit count");
    for (; this.bitCount < t; ) {
      if (this.byteOffset >= this.bytes.length)
        throw new rt("Unexpected end of deflate stream");
      this.bitBuffer |= (this.bytes[this.byteOffset++] ?? 0) << this.bitCount, this.bitCount += 8;
    }
    const r = t === 0 ? 0 : (1 << t) - 1, n = this.bitBuffer & r;
    return this.bitBuffer >>>= t, this.bitCount -= t, n;
  }
  readBit() {
    return this.readBits(1);
  }
  alignToByte() {
    this.bitBuffer = 0, this.bitCount = 0;
  }
  readByte() {
    return this.readBits(8);
  }
}
class ab {
  buffer;
  length = 0;
  constructor(t = 32768) {
    this.buffer = new Uint8Array(t);
  }
  reserve(t) {
    const r = this.length + t;
    if (r <= this.buffer.length)
      return;
    let n = this.buffer.length;
    for (; n < r; )
      n *= 2;
    const i = new Uint8Array(n);
    i.set(this.buffer.subarray(0, this.length)), this.buffer = i;
  }
  push(t) {
    this.reserve(1), this.buffer[this.length++] = t & 255;
  }
  pushBytes(t) {
    this.reserve(t.length), this.buffer.set(t, this.length), this.length += t.length;
  }
  copyFromBack(t, r) {
    if (t <= 0 || t > this.length)
      throw new rt("Invalid back-reference distance");
    this.reserve(r);
    for (let n = 0; n < r; n += 1)
      this.buffer[this.length] = this.buffer[this.length - t] ?? 0, this.length += 1;
  }
  toUint8Array(t) {
    const r = this.buffer.slice(0, this.length);
    return t != null && t >= 0 && r.length !== t, r;
  }
}
function Yr(e) {
  const t = Math.max(0, ...e);
  if (t === 0)
    throw new rt("Empty Huffman table");
  const r = new Array(t + 1).fill(0);
  for (const o of e) {
    if (o < 0 || o > t)
      throw new rt("Invalid code length");
    o && (r[o] += 1);
  }
  const n = new Array(t + 1).fill(0);
  let i = 0;
  for (let o = 1; o <= t; o += 1)
    i = i + (r[o - 1] ?? 0) << 1, n[o] = i;
  const a = Array.from({ length: t + 1 }, () => /* @__PURE__ */ new Map());
  for (let o = 0; o < e.length; o += 1) {
    const s = e[o] ?? 0;
    if (!s)
      continue;
    const c = n[s] ?? 0;
    n[s] = c + 1, a[s].set(c, o);
  }
  return { maps: a, maxBits: t };
}
function la(e, t) {
  let r = 0;
  for (let n = 1; n <= t.maxBits; n += 1) {
    r = r << 1 | e.readBit();
    const i = t.maps[n]?.get(r);
    if (i != null)
      return i;
  }
  throw new rt("Invalid Huffman code");
}
const ob = [
  3,
  4,
  5,
  6,
  7,
  8,
  9,
  10,
  11,
  13,
  15,
  17,
  19,
  23,
  27,
  31,
  35,
  43,
  51,
  59,
  67,
  83,
  99,
  115,
  131,
  163,
  195,
  227,
  258
], sb = [
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  0,
  1,
  1,
  1,
  1,
  2,
  2,
  2,
  2,
  3,
  3,
  3,
  3,
  4,
  4,
  4,
  4,
  5,
  5,
  5,
  5,
  0
], Yo = [
  1,
  2,
  3,
  4,
  5,
  7,
  9,
  13,
  17,
  25,
  33,
  49,
  65,
  97,
  129,
  193,
  257,
  385,
  513,
  769,
  1025,
  1537,
  2049,
  3073,
  4097,
  6145,
  8193,
  12289,
  16385,
  24577
], lb = [
  0,
  0,
  0,
  0,
  1,
  1,
  2,
  2,
  3,
  3,
  4,
  4,
  5,
  5,
  6,
  6,
  7,
  7,
  8,
  8,
  9,
  9,
  10,
  10,
  11,
  11,
  12,
  12,
  13,
  13
];
let Ai = null, Jo = null;
function cb() {
  if (!Ai) {
    const e = new Array(288).fill(0);
    for (let t = 0; t <= 143; t += 1)
      e[t] = 8;
    for (let t = 144; t <= 255; t += 1)
      e[t] = 9;
    for (let t = 256; t <= 279; t += 1)
      e[t] = 7;
    for (let t = 280; t <= 287; t += 1)
      e[t] = 8;
    Ai = Yr(e), Jo = Yr(new Array(32).fill(5));
  }
  return { literalLength: Ai, distance: Jo };
}
const db = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
function ub(e) {
  const t = e.readBits(5) + 257, r = e.readBits(5) + 1, n = e.readBits(4) + 4, i = new Array(19).fill(0);
  for (let l = 0; l < n; l += 1)
    i[db[l]] = e.readBits(3);
  const a = Yr(i), o = [];
  for (; o.length < t + r; ) {
    const l = la(e, a);
    if (l <= 15)
      o.push(l);
    else if (l === 16) {
      if (!o.length)
        throw new rt("Repeat code length without previous value");
      const d = e.readBits(2) + 3, u = o[o.length - 1] ?? 0;
      for (let f = 0; f < d; f += 1)
        o.push(u);
    } else if (l === 17) {
      const d = e.readBits(3) + 3;
      for (let u = 0; u < d; u += 1)
        o.push(0);
    } else if (l === 18) {
      const d = e.readBits(7) + 11;
      for (let u = 0; u < d; u += 1)
        o.push(0);
    } else
      throw new rt("Invalid code length symbol");
  }
  const s = o.slice(0, t), c = o.slice(t, t + r);
  if (!s[256])
    throw new rt("Missing end-of-block code");
  return c.some(Boolean) || (c[0] = 1), {
    literalLength: Yr(s),
    distance: Yr(c)
  };
}
function Qo(e, t, r, n) {
  for (; ; ) {
    const i = la(e, r);
    if (i < 256) {
      t.push(i);
      continue;
    }
    if (i === 256)
      return;
    if (i < 257 || i > 285)
      throw new rt("Invalid length symbol");
    const a = i - 257;
    let o = ob[a] ?? 0;
    const s = sb[a] ?? 0;
    s && (o += e.readBits(s));
    const c = la(e, n);
    if (c < 0 || c >= Yo.length)
      throw new rt("Invalid distance symbol");
    let l = Yo[c] ?? 0;
    const d = lb[c] ?? 0;
    d && (l += e.readBits(d)), t.copyFromBack(l, o);
  }
}
function pb(e, t) {
  const r = new ib(e), n = new ab(t && t > 0 ? t : void 0);
  let i = !1;
  for (; !i; ) {
    i = r.readBit() === 1;
    const a = r.readBits(2);
    if (a === 0) {
      r.alignToByte();
      const o = r.readByte() | r.readByte() << 8, s = r.readByte() | r.readByte() << 8;
      if (((o ^ 65535) & 65535) !== s)
        throw new rt("Invalid stored block length");
      const c = new Uint8Array(o);
      for (let l = 0; l < o; l += 1)
        c[l] = r.readByte();
      n.pushBytes(c);
    } else if (a === 1) {
      const o = cb();
      Qo(r, n, o.literalLength, o.distance);
    } else if (a === 2) {
      const o = ub(r);
      Qo(r, n, o.literalLength, o.distance);
    } else
      throw new rt("Reserved deflate block type");
  }
  return n.toUint8Array(t);
}
function fb(e) {
  let t = 1, r = 0;
  for (const n of e)
    t = (t + n) % 65521, r = (r + t) % 65521;
  return (r << 16 | t) >>> 0;
}
function mb(e, t) {
  if (e.length < 6)
    return null;
  const r = e[0] ?? 0, n = e[1] ?? 0;
  if ((r & 15) !== 8 || r >>> 4 > 7 || ((r << 8) + n) % 31 !== 0 || n & 32)
    return null;
  try {
    const i = e.subarray(2, Math.max(2, e.length - 4)), a = pb(i, t), o = (e[e.length - 4] ?? 0) << 24 | (e[e.length - 3] ?? 0) << 16 | (e[e.length - 2] ?? 0) << 8 | (e[e.length - 1] ?? 0);
    return o >>> 0 && fb(a) !== o >>> 0 ? null : a;
  } catch {
    return null;
  }
}
const fc = 15, hb = 61444, gb = 61450, bb = 61451, wb = 61729, vb = 61730, yb = 260, Eb = 390, xb = 261, Sb = 896, Pb = 897;
function Tb(e, t) {
  return t + 2 > e.length ? 0 : (e[t] ?? 0) | (e[t + 1] ?? 0) << 8;
}
function mc(e, t) {
  return t + 4 > e.length ? 0 : ((e[t] ?? 0) | (e[t + 1] ?? 0) << 8 | (e[t + 2] ?? 0) << 16 | (e[t + 3] ?? 0) << 24 >>> 0) >>> 0;
}
function Ib(e) {
  if (e?.length)
    try {
      return new TextDecoder("utf-16le").decode(e).replace(/\0+$/g, "").trim() || void 0;
    } catch {
      return;
    }
}
function Ab(e) {
  if (e?.length)
    try {
      return new TextDecoder("windows-1252").decode(e).replace(/\0+$/g, "").trim() || void 0;
    } catch {
      return;
    }
}
function es(e) {
  return Ib(e) || Ab(e);
}
function Db(e) {
  switch (e) {
    case 2:
      return "image/emf";
    case 3:
      return "image/wmf";
    case 4:
      return "image/pict";
    case 5:
      return "image/jpeg";
    case 6:
      return "image/png";
    case 7:
      return "image/dib";
    case 17:
      return "image/tiff";
    case 18:
      return "image/jpeg";
    default:
      return null;
  }
}
function hc(e, t) {
  if (t < 0 || t + 8 > e.length)
    return null;
  const r = new te(e), n = r.u16(t), i = r.u16(t + 2), a = r.u32(t + 4), o = 8 + a;
  return i < 61440 || i > 65535 || a > e.length || t + o > e.length ? null : {
    recVer: n & 15,
    recInstance: n >>> 4,
    recType: i,
    recLen: a,
    size: o
  };
}
function kb(e, t, r) {
  const n = t + 8;
  if (n + r * 6 > e.length)
    return [];
  const i = [];
  let a = n, o = n + r * 6;
  for (let s = 0; s < r; s += 1) {
    const c = Tb(e, a), l = mc(e, a + 2);
    a += 6;
    const d = c & 16383, u = !!(c >> 14 & 1), f = !!(c >> 15 & 1);
    let h;
    if (f) {
      if (o + l > e.length)
        break;
      h = e.subarray(o, o + l), o += l;
    }
    i.push({ propertyId: d, isBlipId: u, isComplex: f, value: l, complexData: h });
  }
  return i;
}
function gc(e, t, r, n) {
  let i = Math.max(0, t);
  const a = Math.min(r, e.length);
  for (; i + 8 <= a; ) {
    const o = hc(e, i);
    if (!o || i + o.size > a) {
      i += 1;
      continue;
    }
    if (n(i, o) === !0 || o.recVer === fc && gc(e, i + 8, i + o.size, n))
      return !0;
    i += o.size;
  }
  return !1;
}
function _b(e, t = 0) {
  let r = null;
  return gc(e, t, e.length, (n, i) => {
    if (i.recType !== hb || i.recVer !== fc)
      return !1;
    const a = n + i.size;
    let o = n + 8, s = 0, c, l, d;
    for (; o + 8 <= a; ) {
      const u = hc(e, o);
      if (!u || o + u.size > a)
        break;
      if (u.recType === gb && u.recLen >= 8)
        s = mc(e, o + 8);
      else if (u.recType === bb || u.recType === wb || u.recType === vb) {
        const f = kb(e, o, u.recInstance);
        for (const h of f)
          (h.isBlipId || h.propertyId === yb || h.propertyId === Eb) && h.value > 0 ? c = h.value : h.propertyId === Sb ? l = es(h.complexData) || l : (h.propertyId === Pb || h.propertyId === xb) && (d = es(h.complexData) || d);
      }
      o += u.size;
    }
    return s ? (r = { shapeId: s, blipIndex: c, name: l, description: d }, !0) : !1;
  }), r;
}
const Lb = { color: "#000000", width: 1 }, Fb = { color: "#ffffff", none: !0 }, Cb = { family: "sans-serif", size: 12 }, bc = { m11: 1, m12: 0, m21: 0, m22: 1, dx: 0, dy: 0 }, Rb = 2596720087, Mb = 18, be = {
  META_EOF: 0,
  META_SETBKMODE: 258,
  META_SETPOLYFILLMODE: 262,
  META_SETBKCOLOR: 513,
  META_SETTEXTCOLOR: 521,
  META_SETWINDOWORG: 523,
  META_SETWINDOWEXT: 524,
  META_SETVIEWPORTORG: 525,
  META_SETVIEWPORTEXT: 526,
  META_OFFSETWINDOWORG: 527,
  META_OFFSETVIEWPORTORG: 529,
  META_LINETO: 531,
  META_MOVETO: 532,
  META_POLYGON: 804,
  META_POLYLINE: 805,
  META_TEXTOUT: 1313,
  META_POLYPOLYGON: 1336,
  META_ELLIPSE: 1048,
  META_RECTANGLE: 1051,
  META_ROUNDRECT: 1564,
  META_CREATEBRUSHINDIRECT: 764,
  META_CREATEPENINDIRECT: 762,
  META_CREATEFONTINDIRECT: 763,
  META_SELECTOBJECT: 301,
  META_DELETEOBJECT: 496
}, $ = {
  EMR_HEADER: 1,
  EMR_POLYBEZIER: 2,
  EMR_POLYGON: 3,
  EMR_POLYLINE: 4,
  EMR_POLYBEZIERTO: 5,
  EMR_POLYLINETO: 6,
  EMR_POLYPOLYLINE: 7,
  EMR_POLYPOLYGON: 8,
  EMR_SETWINDOWEXTEX: 9,
  EMR_SETWINDOWORGEX: 10,
  EMR_SETVIEWPORTEXTEX: 11,
  EMR_SETVIEWPORTORGEX: 12,
  EMR_EOF: 14,
  EMR_SETBKMODE: 18,
  EMR_SETPOLYFILLMODE: 19,
  EMR_SETTEXTALIGN: 22,
  EMR_SETTEXTCOLOR: 24,
  EMR_SETBKCOLOR: 25,
  EMR_MOVETOEX: 27,
  EMR_SAVEDC: 33,
  EMR_RESTOREDC: 34,
  EMR_SETWORLDTRANSFORM: 35,
  EMR_MODIFYWORLDTRANSFORM: 36,
  EMR_SELECTOBJECT: 37,
  EMR_CREATEPEN: 38,
  EMR_CREATEBRUSHINDIRECT: 39,
  EMR_DELETEOBJECT: 40,
  EMR_ELLIPSE: 42,
  EMR_RECTANGLE: 43,
  EMR_ROUNDRECT: 44,
  EMR_BEGINPATH: 59,
  EMR_ENDPATH: 60,
  EMR_CLOSEFIGURE: 61,
  EMR_FILLPATH: 62,
  EMR_STROKEANDFILLPATH: 63,
  EMR_STROKEPATH: 64,
  EMR_SELECTCLIPPATH: 67,
  EMR_LINETO: 54,
  EMR_BITBLT: 76,
  EMR_STRETCHBLT: 77,
  EMR_STRETCHDIBITS: 81,
  EMR_EXTCREATEFONTINDIRECTW: 82,
  EMR_EXTTEXTOUTA: 83,
  EMR_EXTTEXTOUTW: 84,
  EMR_POLYBEZIER16: 85,
  EMR_POLYGON16: 86,
  EMR_POLYLINE16: 87,
  EMR_POLYBEZIERTO16: 88,
  EMR_POLYLINETO16: 89,
  EMR_POLYPOLYLINE16: 90,
  EMR_POLYPOLYGON16: 91,
  EMR_EXTCREATEPEN: 95,
  EMR_SMALLTEXTOUT: 108,
  EMR_ALPHABLEND: 114
}, Ft = 2147483648, Ct = {
  WHITE_BRUSH: Ft,
  LTGRAY_BRUSH: Ft + 1,
  GRAY_BRUSH: Ft + 2,
  DKGRAY_BRUSH: Ft + 3,
  BLACK_BRUSH: Ft + 4,
  NULL_BRUSH: Ft + 5,
  WHITE_PEN: Ft + 6,
  BLACK_PEN: Ft + 7,
  NULL_PEN: Ft + 8
}, Dn = {
  MWT_IDENTITY: 1,
  MWT_LEFTMULTIPLY: 2,
  MWT_RIGHTMULTIPLY: 3,
  MWT_SET: 4
};
function ee(e) {
  const t = Math.round(e * 100) / 100;
  return Number.isInteger(t), String(t);
}
function $e(e) {
  return Math.max(1, e.right - e.left || 0);
}
function je(e) {
  return Math.max(1, e.bottom - e.top || 0);
}
function xr(e) {
  return {
    left: Math.min(e.left, e.right),
    top: Math.min(e.top, e.bottom),
    right: Math.max(e.left, e.right),
    bottom: Math.max(e.top, e.bottom)
  };
}
function Ob(e, t) {
  for (const r of t)
    if (!(!Number.isFinite(r.x) || !Number.isFinite(r.y))) {
      if (!e.contentBounds) {
        e.contentBounds = { left: r.x, top: r.y, right: r.x, bottom: r.y };
        continue;
      }
      e.contentBounds.left = Math.min(e.contentBounds.left, r.x), e.contentBounds.top = Math.min(e.contentBounds.top, r.y), e.contentBounds.right = Math.max(e.contentBounds.right, r.x), e.contentBounds.bottom = Math.max(e.contentBounds.bottom, r.y);
    }
}
function Mt(e) {
  const t = e & 255, r = e >>> 8 & 255, n = e >>> 16 & 255;
  return `#${t.toString(16).padStart(2, "0")}${r.toString(16).padStart(2, "0")}${n.toString(16).padStart(2, "0")}`;
}
function Wb(e, t) {
  const r = new Uint8Array(14), n = new DataView(r.buffer);
  return r[0] = 66, r[1] = 77, n.setUint32(2, t >>> 0, !0), n.setUint32(10, e >>> 0, !0), r;
}
function Nb(e, t) {
  if (e.length < 12 || !t.length)
    return null;
  const r = 14 + e.length, n = r + t.length, i = new Uint8Array(n);
  return i.set(Wb(r, n), 0), i.set(e, 14), i.set(t, r), i;
}
function ca(e, t, r) {
  const n = Math.max(1, Math.abs(t) || 1), i = { color: r, width: n };
  switch (e & 15) {
    case 1:
      return { ...i, dasharray: `${n * 4} ${n * 2}` };
    case 2:
      return { ...i, dasharray: `${n} ${n * 2}` };
    case 3:
      return { ...i, dasharray: `${n * 4} ${n * 2} ${n} ${n * 2}` };
    case 4:
      return { ...i, dasharray: `${n * 4} ${n * 2} ${n} ${n * 2} ${n} ${n * 2}` };
    case 5:
      return { ...i, none: !0 };
    default:
      return i;
  }
}
function wc(e, t) {
  return e === 1 ? { color: t, none: !0 } : { color: t };
}
function Di(e) {
  return {
    ...e,
    windowOrg: { ...e.windowOrg },
    windowExt: { ...e.windowExt },
    viewportOrg: { ...e.viewportOrg },
    viewportExt: { ...e.viewportExt },
    worldTransform: { ...e.worldTransform },
    currentPosition: { ...e.currentPosition },
    pen: { ...e.pen },
    brush: { ...e.brush },
    font: { ...e.font }
  };
}
function ts(e, t) {
  const r = e.view;
  return {
    m11: e.ensure(t, 4) ? r.getFloat32(t, !0) : 1,
    m12: e.ensure(t + 4, 4) ? r.getFloat32(t + 4, !0) : 0,
    m21: e.ensure(t + 8, 4) ? r.getFloat32(t + 8, !0) : 0,
    m22: e.ensure(t + 12, 4) ? r.getFloat32(t + 12, !0) : 1,
    dx: e.ensure(t + 16, 4) ? r.getFloat32(t + 16, !0) : 0,
    dy: e.ensure(t + 20, 4) ? r.getFloat32(t + 20, !0) : 0
  };
}
function rs(e, t) {
  return {
    m11: e.m11 * t.m11 + e.m12 * t.m21,
    m12: e.m11 * t.m12 + e.m12 * t.m22,
    m21: e.m21 * t.m11 + e.m22 * t.m21,
    m22: e.m21 * t.m12 + e.m22 * t.m22,
    dx: e.dx * t.m11 + e.dy * t.m21 + t.dx,
    dy: e.dx * t.m12 + e.dy * t.m22 + t.dy
  };
}
function Bb(e, t) {
  return {
    x: t.x * e.m11 + t.y * e.m21 + e.dx,
    y: t.x * e.m12 + t.y * e.m22 + e.dy
  };
}
function Vb(e, t) {
  return {
    x: t.x * e.m11 + t.y * e.m21,
    y: t.x * e.m12 + t.y * e.m22
  };
}
function vc(e, t, r) {
  return {
    width: e,
    height: t,
    viewBox: r,
    recordCount: 0,
    contentBounds: null,
    nodes: [],
    stateStack: [],
    capturePath: !1,
    pathData: [],
    pathPoints: [],
    objects: [],
    state: {
      windowOrg: { x: r.left, y: r.top },
      windowExt: { x: $e(r), y: je(r) },
      viewportOrg: { x: r.left, y: r.top },
      viewportExt: { x: $e(r), y: je(r) },
      worldTransform: { ...bc },
      currentPosition: { x: 0, y: 0 },
      pen: { ...Lb },
      brush: { ...Fb },
      font: { ...Cb },
      textColor: "#000000",
      bkColor: "#ffffff",
      bkMode: 1,
      textAlign: 0,
      polygonFillMode: 1
    }
  };
}
function It(e, t) {
  const r = Bb(e.state.worldTransform, t), n = e.state.windowExt.x || $e(e.viewBox) || 1, i = e.state.windowExt.y || je(e.viewBox) || 1, a = e.state.viewportExt.x || $e(e.viewBox) || 1, o = e.state.viewportExt.y || je(e.viewBox) || 1;
  return {
    x: e.state.viewportOrg.x + (r.x - e.state.windowOrg.x) * a / n,
    y: e.state.viewportOrg.y + (r.y - e.state.windowOrg.y) * o / i
  };
}
function da(e, t) {
  const r = Vb(e.state.worldTransform, t), n = e.state.windowExt.x || $e(e.viewBox) || 1, i = e.state.windowExt.y || je(e.viewBox) || 1, a = e.state.viewportExt.x || $e(e.viewBox) || 1, o = e.state.viewportExt.y || je(e.viewBox) || 1;
  return {
    x: r.x * a / n,
    y: r.y * o / i
  };
}
function _a(e, t) {
  const r = [
    It(e, { x: t.left, y: t.top }),
    It(e, { x: t.right, y: t.top }),
    It(e, { x: t.right, y: t.bottom }),
    It(e, { x: t.left, y: t.bottom })
  ];
  return xr({
    left: Math.min(...r.map((n) => n.x)),
    top: Math.min(...r.map((n) => n.y)),
    right: Math.max(...r.map((n) => n.x)),
    bottom: Math.max(...r.map((n) => n.y))
  });
}
function Wt(e) {
  return `${ee(e.x)},${ee(e.y)}`;
}
function La(e, t) {
  const r = Math.max(1, Math.abs(t.width) || 1), n = da(e, { x: r, y: 0 }), i = da(e, { x: 0, y: r }), a = Math.hypot(n.x, n.y), o = Math.hypot(i.x, i.y), s = (a + o) / 2;
  return !Number.isFinite(s) || s <= 0 ? r : Math.max(0.5, s);
}
function yc(e, t) {
  if (!t.dasharray)
    return;
  const r = Math.max(1, Math.abs(t.width) || 1), n = La(e, t) / r;
  return t.dasharray.split(/\s+/).map((i) => Number(i)).filter((i) => Number.isFinite(i) && i > 0).map((i) => ee(i * n)).join(" ") || void 0;
}
function ii(e, t) {
  if (t.none)
    return 'stroke="none"';
  const r = [`stroke="${We(t.color)}"`, `stroke-width="${ee(La(e, t))}"`, 'fill="none"'], n = yc(e, t);
  return n && r.push(`stroke-dasharray="${We(n)}"`), r.join(" ");
}
function ai(e) {
  const t = [e.state.pen.none ? 'stroke="none"' : `stroke="${We(e.state.pen.color)}"`, e.state.pen.none ? "" : `stroke-width="${ee(La(e, e.state.pen))}"`].filter(Boolean), r = yc(e, e.state.pen);
  return r && !e.state.pen.none && t.push(`stroke-dasharray="${We(r)}"`), t.push(e.state.brush.none ? 'fill="none"' : `fill="${We(e.state.brush.color)}"`), t.push(`fill-rule="${e.state.polygonFillMode === 2 ? "nonzero" : "evenodd"}"`), t.join(" ");
}
function Ub(e) {
  const t = ['stroke="none"'];
  return t.push(e.state.brush.none ? 'fill="none"' : `fill="${We(e.state.brush.color)}"`), t.push(`fill-rule="${e.state.polygonFillMode === 2 ? "nonzero" : "evenodd"}"`), t.join(" ");
}
function ki(e) {
  const t = e.findIndex((r) => r == null);
  return t >= 0 ? t : (e.push(null), e.length - 1);
}
function nr(e, t, r) {
  for (; e.length <= t; )
    e.push(null);
  e[t] = r;
}
function zb(e, t) {
  switch (t >>> 0) {
    case Ct.WHITE_BRUSH:
      return e.state.brush = { color: "#ffffff" }, !0;
    case Ct.LTGRAY_BRUSH:
      return e.state.brush = { color: "#c0c0c0" }, !0;
    case Ct.GRAY_BRUSH:
      return e.state.brush = { color: "#808080" }, !0;
    case Ct.DKGRAY_BRUSH:
      return e.state.brush = { color: "#404040" }, !0;
    case Ct.BLACK_BRUSH:
      return e.state.brush = { color: "#000000" }, !0;
    case Ct.NULL_BRUSH:
      return e.state.brush = { color: "none", none: !0 }, !0;
    case Ct.WHITE_PEN:
      return e.state.pen = { color: "#ffffff", width: 1 }, !0;
    case Ct.BLACK_PEN:
      return e.state.pen = { color: "#000000", width: 1 }, !0;
    case Ct.NULL_PEN:
      return e.state.pen = { color: "none", width: 1, none: !0 }, !0;
    default:
      return !1;
  }
}
function Ec(e, t) {
  if (zb(e, t))
    return;
  const r = e.objects[t] || null;
  r && (r.kind === "pen" && (e.state.pen = { ...r.value }), r.kind === "brush" && (e.state.brush = { ...r.value }), r.kind === "font" && (e.state.font = { ...r.value }));
}
function Jt(e, t, r) {
  e.nodes.push(t), Ob(e, r);
}
function un(e, t, r) {
  t && (e.pathData.push(t), e.pathPoints.push(...r));
}
function _i(e, t) {
  e.pathData.length && (Jt(e, `<path d="${e.pathData.join(" ")}" ${t} />`, e.pathPoints), e.pathData = [], e.pathPoints = [], e.capturePath = !1);
}
function xc(e, t, r) {
  const n = It(e, t), i = It(e, r);
  if (e.state.currentPosition = { ...r }, e.capturePath) {
    un(e, `${e.pathData.length ? "" : `M ${Wt(n)}`} L ${Wt(i)}`.trim(), [n, i]);
    return;
  }
  Jt(e, `<line x1="${ee(n.x)}" y1="${ee(n.y)}" x2="${ee(i.x)}" y2="${ee(i.y)}" ${ii(e, e.state.pen)} />`, [n, i]);
}
function Jr(e, t, r) {
  if (!t.length)
    return;
  const n = t.map((s) => It(e, s));
  e.state.currentPosition = { ...t[t.length - 1] };
  const i = n.map(Wt).join(" ");
  if (e.capturePath) {
    const s = [`M ${Wt(n[0])}`, ...n.slice(1).map((c) => `L ${Wt(c)}`)];
    r && s.push("Z"), un(e, s.join(" "), n);
    return;
  }
  const a = r ? "polygon" : "polyline", o = r ? ai(e) : ii(e, e.state.pen);
  Jt(e, `<${a} points="${i}" ${o} />`, n);
}
function ns(e, t, r = !1) {
  const n = [];
  if (r && n.push({ ...e.state.currentPosition }), n.push(...t), n.length < 4)
    return;
  const i = n.map((o) => It(e, o));
  let a = `M ${Wt(i[0])}`;
  for (let o = 1; o + 2 < i.length; o += 3)
    a += ` C ${Wt(i[o])} ${Wt(i[o + 1])} ${Wt(i[o + 2])}`;
  if (e.state.currentPosition = { ...n[n.length - 1] }, e.capturePath) {
    un(e, a, i);
    return;
  }
  Jt(e, `<path d="${a}" ${ii(e, e.state.pen)} />`, i);
}
function zn(e, t, r) {
  const n = _a(e, t), i = [
    `x="${ee(n.left)}"`,
    `y="${ee(n.top)}"`,
    `width="${ee($e(n))}"`,
    `height="${ee(je(n))}"`
  ];
  if (r) {
    const a = It(e, { x: r.x, y: r.y });
    i.push(`rx="${ee(Math.abs(a.x - e.state.viewportOrg.x))}"`), i.push(`ry="${ee(Math.abs(a.y - e.state.viewportOrg.y))}"`);
  }
  if (e.capturePath) {
    un(e, `M ${ee(n.left)},${ee(n.top)} L ${ee(n.right)},${ee(n.top)} L ${ee(n.right)},${ee(n.bottom)} L ${ee(n.left)},${ee(n.bottom)} Z`, [
      { x: n.left, y: n.top },
      { x: n.right, y: n.bottom }
    ]);
    return;
  }
  Jt(e, `<rect ${i.join(" ")} ${ai(e)} />`, [
    { x: n.left, y: n.top },
    { x: n.right, y: n.bottom }
  ]);
}
function Sc(e, t) {
  const r = _a(e, t), n = (r.left + r.right) / 2, i = (r.top + r.bottom) / 2, a = $e(r) / 2, o = je(r) / 2;
  if (e.capturePath) {
    un(e, `M ${ee(n - a)},${ee(i)} A ${ee(a)},${ee(o)} 0 1 0 ${ee(n + a)},${ee(i)} A ${ee(a)},${ee(o)} 0 1 0 ${ee(n - a)},${ee(i)} Z`, [
      { x: r.left, y: r.top },
      { x: r.right, y: r.bottom }
    ]);
    return;
  }
  Jt(e, `<ellipse cx="${ee(n)}" cy="${ee(i)}" rx="${ee(a)}" ry="${ee(o)}" ${ai(e)} />`, [
    { x: r.left, y: r.top },
    { x: r.right, y: r.bottom }
  ]);
}
function Pc(e, t, r) {
  if (!r.length)
    return;
  const n = _a(e, t), i = $e(n), a = je(n), o = sr(r, "image/bmp");
  Jt(e, `<image x="${ee(n.left)}" y="${ee(n.top)}" width="${ee(i)}" height="${ee(a)}" href="${o}" preserveAspectRatio="none" />`, [
    { x: n.left, y: n.top },
    { x: n.right, y: n.bottom }
  ]);
}
function Gn(e) {
  return new TextDecoder("windows-1252").decode(e).replace(/\0+$/g, "");
}
function Tc(e) {
  return new TextDecoder("utf-16le").decode(e).replace(/\0+$/g, "");
}
function Gb(e) {
  const t = e & 6;
  return t === 2 ? "end" : t === 6 ? "middle" : "start";
}
function Hb(e) {
  const t = e & 24;
  return t === 8 ? "text-after-edge" : t === 24 ? "alphabetic" : "text-before-edge";
}
function Rn(e, t, r) {
  if (!r)
    return;
  const n = It(e, t), i = da(e, { x: 0, y: Math.abs(e.state.font.size) || 12 }), a = Math.hypot(i.x, i.y), o = Math.max(1, Number.isFinite(a) && a > 0 ? a : Math.abs(e.state.font.size) || 12), s = String(e.state.font.family || "sans-serif").replace(/\s+(?:Baltic|CE|Cyr|Greek|Tur|Vietnamese|Hebrew|Arabic|Thai|Symbol)$/i, "") || "sans-serif", c = [
    `x="${ee(n.x)}"`,
    `y="${ee(n.y)}"`,
    `fill="${We(e.state.textColor)}"`,
    `font-size="${ee(o)}"`,
    `font-family="${We(s)}"`,
    `text-anchor="${Gb(e.state.textAlign)}"`,
    `dominant-baseline="${Hb(e.state.textAlign)}"`
  ];
  e.state.font.weight && e.state.font.weight >= 600 && c.push('font-weight="700"'), e.state.font.italic && c.push('font-style="italic"');
  const l = [e.state.font.underline ? "underline" : "", e.state.font.strike ? "line-through" : ""].filter(Boolean);
  l.length && c.push(`text-decoration="${l.join(" ")}"`), e.state.font.escapement && c.push(`transform="rotate(${ee(e.state.font.escapement / 10)}, ${ee(n.x)}, ${ee(n.y)})"`), Jt(e, `<text ${c.join(" ")}>${We(r)}</text>`, [n]);
}
function Hn(e, t) {
  if (!e.nodes.length)
    return null;
  const r = e.contentBounds ? xr(e.contentBounds) : xr(e.viewBox), n = xr({
    left: Number.isFinite(e.viewBox.left) ? e.viewBox.left : r.left,
    top: Number.isFinite(e.viewBox.top) ? e.viewBox.top : r.top,
    right: Number.isFinite(e.viewBox.right) ? e.viewBox.right : r.right,
    bottom: Number.isFinite(e.viewBox.bottom) ? e.viewBox.bottom : r.bottom
  }), i = Math.max(1, Math.round($e(n))), a = Math.max(1, Math.round(je(n))), o = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${i}" height="${a}" viewBox="${ee(n.left)} ${ee(n.top)} ${ee($e(n))} ${ee(je(n))}" preserveAspectRatio="xMinYMin meet">
${e.nodes.join(`
`)}
</svg>`, s = new TextEncoder().encode(o);
  return {
    mime: "image/svg+xml",
    bytes: s,
    dataUrl: sr(s, "image/svg+xml"),
    width: i,
    height: a,
    sourceMime: t,
    recordCount: e.recordCount
  };
}
function $b(e) {
  const t = new te(e);
  let r = 0, n = null;
  if (t.u32(0) === Rb && e.length >= 22 && (n = xr({
    left: t.i16(6),
    top: t.i16(8),
    right: t.i16(10),
    bottom: t.i16(12)
  }), r = 22), r + Mb > e.length)
    return null;
  const i = new te(e.subarray(r)), a = i.u16(2), o = i.u16(10), s = r + a * 2;
  if (s > e.length)
    return null;
  const c = n || { left: 0, top: 0, right: 1e3, bottom: 1e3 }, l = vc($e(c), je(c), c);
  l.objects = new Array(Math.max(0, o)).fill(null), n && (l.state.windowOrg = { x: n.left, y: n.top }, l.state.windowExt = { x: $e(n), y: je(n) }, l.state.viewportOrg = { x: n.left, y: n.top }, l.state.viewportExt = { x: $e(n), y: je(n) });
  let d = s;
  for (; d + 6 <= e.length; ) {
    const u = new te(e.subarray(d)), h = u.u32(0) * 2;
    if (h < 6 || d + h > e.length)
      break;
    const w = u.u16(4);
    switch (l.recordCount += 1, w) {
      case be.META_EOF:
        return d += h, Hn(l, "image/wmf");
      case be.META_SETWINDOWORG:
        l.state.windowOrg = { x: u.i16(8), y: u.i16(6) };
        break;
      case be.META_SETWINDOWEXT:
        l.state.windowExt = { x: u.i16(8), y: u.i16(6) };
        break;
      case be.META_SETVIEWPORTORG:
        l.state.viewportOrg = { x: u.i16(8), y: u.i16(6) };
        break;
      case be.META_SETVIEWPORTEXT:
        l.state.viewportExt = { x: u.i16(8), y: u.i16(6) };
        break;
      case be.META_OFFSETWINDOWORG:
        l.state.windowOrg = { x: l.state.windowOrg.x + u.i16(8), y: l.state.windowOrg.y + u.i16(6) };
        break;
      case be.META_OFFSETVIEWPORTORG:
        l.state.viewportOrg = { x: l.state.viewportOrg.x + u.i16(8), y: l.state.viewportOrg.y + u.i16(6) };
        break;
      case be.META_SETBKMODE:
        l.state.bkMode = u.u16(6);
        break;
      case be.META_SETPOLYFILLMODE:
        l.state.polygonFillMode = u.u16(6);
        break;
      case be.META_SETBKCOLOR:
        l.state.bkColor = Mt(u.u32(6));
        break;
      case be.META_SETTEXTCOLOR:
        l.state.textColor = Mt(u.u32(6));
        break;
      case be.META_MOVETO:
        l.state.currentPosition = { x: u.i16(8), y: u.i16(6) };
        break;
      case be.META_LINETO: {
        const m = { x: u.i16(8), y: u.i16(6) };
        xc(l, l.state.currentPosition, m);
        break;
      }
      case be.META_POLYLINE:
      case be.META_POLYGON: {
        const m = u.u16(6), x = [];
        let T = 8;
        for (let b = 0; b < m && T + 4 <= h; b += 1)
          x.push({ x: u.i16(T), y: u.i16(T + 2) }), T += 4;
        Jr(l, x, w === be.META_POLYGON);
        break;
      }
      case be.META_POLYPOLYGON: {
        const m = u.u16(6), x = [];
        let T = 8;
        for (let b = 0; b < m && T + 2 <= h; b += 1)
          x.push(u.u16(T)), T += 2;
        for (const b of x) {
          const I = [];
          for (let y = 0; y < b && T + 4 <= h; y += 1)
            I.push({ x: u.i16(T), y: u.i16(T + 2) }), T += 4;
          Jr(l, I, !0);
        }
        break;
      }
      case be.META_RECTANGLE: {
        zn(l, {
          left: u.i16(12),
          top: u.i16(10),
          right: u.i16(8),
          bottom: u.i16(6)
        });
        break;
      }
      case be.META_ELLIPSE: {
        Sc(l, {
          left: u.i16(12),
          top: u.i16(10),
          right: u.i16(8),
          bottom: u.i16(6)
        });
        break;
      }
      case be.META_ROUNDRECT: {
        zn(l, {
          left: u.i16(16),
          top: u.i16(14),
          right: u.i16(12),
          bottom: u.i16(10)
        }, {
          x: u.i16(8),
          y: u.i16(6)
        });
        break;
      }
      case be.META_TEXTOUT: {
        const m = u.u16(6), x = 8, T = m + m % 2, b = Gn(u.slice(x, Math.min(m, Math.max(0, h - x - 4)))), I = x + T, y = u.i16(I), v = u.i16(I + 2);
        Rn(l, { x: v, y }, b);
        break;
      }
      case be.META_CREATEPENINDIRECT: {
        const m = u.u16(6), x = u.i16(8), T = Mt(u.u32(12)), b = ki(l.objects);
        nr(l.objects, b, { kind: "pen", value: ca(m, x, T) });
        break;
      }
      case be.META_CREATEBRUSHINDIRECT: {
        const m = u.u16(6), x = Mt(u.u32(8)), T = ki(l.objects);
        nr(l.objects, T, { kind: "brush", value: wc(m, x) });
        break;
      }
      case be.META_CREATEFONTINDIRECT: {
        const m = Math.abs(u.i16(6)), x = u.i16(10), T = u.u16(14), b = !!u.u8(16), I = !!u.u8(17), y = !!u.u8(18), v = Gn(u.slice(24, Math.max(0, h - 24))).split("\0")[0] || "sans-serif", F = ki(l.objects);
        nr(l.objects, F, {
          kind: "font",
          value: { family: v, size: m || 12, weight: T, italic: b, underline: I, strike: y, escapement: x }
        });
        break;
      }
      case be.META_SELECTOBJECT:
        Ec(l, u.u16(6));
        break;
      case be.META_DELETEOBJECT: {
        const m = u.u16(6);
        m >= 0 && m < l.objects.length && (l.objects[m] = null);
        break;
      }
    }
    d += h;
  }
  return Hn(l, "image/wmf");
}
function zr(e, t, r, n) {
  const i = [];
  for (let a = 0; a < r; a += 1) {
    const o = t + a * n;
    n === 8 ? i.push({ x: e.i32(o), y: e.i32(o + 4) }) : i.push({ x: e.i16(o), y: e.i16(o + 2) });
  }
  return i;
}
function is(e, t) {
  if (!e.ensure(36, 40))
    return null;
  const r = { x: e.i32(36), y: e.i32(40) }, n = e.u32(44), i = e.u32(48);
  if (!n || !i || i >= e.length)
    return null;
  const a = t ? n * 2 : n, o = e.slice(i, a), s = t ? Tc(o) : Gn(o);
  return { point: r, text: s };
}
function jb(e) {
  if (!e.ensure(8, 24))
    return null;
  const t = { x: e.i32(8), y: e.i32(12) }, r = e.u32(16), n = e.u32(20);
  let i = 36;
  if (n & 2 && (i += 16), !r || !e.ensure(i, r))
    return null;
  const a = Gn(e.slice(i, r));
  return { point: t, text: a };
}
function Ic(e, t, r, n, i) {
  const a = e.u32(t), o = e.u32(r), s = e.u32(n), c = e.u32(i);
  return !a || !o || !s || !c || !e.ensure(a, o) || !e.ensure(s, c) ? null : Nb(e.slice(a, o), e.slice(s, c));
}
function Xb(e, t) {
  if (!t.ensure(24, 56))
    return;
  const r = Ic(t, 48, 52, 56, 60);
  r && Pc(e, {
    left: t.i32(24),
    top: t.i32(28),
    right: t.i32(24) + t.i32(72),
    bottom: t.i32(28) + t.i32(76)
  }, r);
}
function Kb(e, t) {
  if (!t.ensure(24, 76))
    return;
  const r = Ic(t, 84, 88, 92, 96);
  r && Pc(e, {
    left: t.i32(24),
    top: t.i32(28),
    right: t.i32(24) + t.i32(32),
    bottom: t.i32(28) + t.i32(36)
  }, r);
}
function Zb(e) {
  e.pathData.length && e.pathData.push("Z");
}
function qb(e) {
  const t = new te(e);
  if (!t.ensure(0, 52) || t.u32(0) !== $.EMR_HEADER)
    return null;
  const r = xr({
    left: t.i32(8),
    top: t.i32(12),
    right: t.i32(16),
    bottom: t.i32(20)
  }), n = $e(r) > 0 && je(r) > 0 ? r : { left: 0, top: 0, right: 1e3, bottom: 1e3 }, i = vc($e(n), je(n), n);
  i.state.windowOrg = { x: n.left, y: n.top }, i.state.windowExt = { x: $e(n), y: je(n) }, i.state.viewportOrg = { x: n.left, y: n.top }, i.state.viewportExt = { x: $e(n), y: je(n) };
  let a = 0;
  for (; a + 8 <= e.length; ) {
    const o = new te(e.subarray(a)), s = o.u32(0), c = o.u32(4);
    if (c < 8 || a + c > e.length)
      break;
    switch (i.recordCount += 1, s) {
      case $.EMR_EOF:
        return a += c, Hn(i, "image/emf");
      case $.EMR_SETWINDOWORGEX:
        i.state.windowOrg = { x: o.i32(8), y: o.i32(12) };
        break;
      case $.EMR_SETWINDOWEXTEX:
        i.state.windowExt = { x: o.i32(8), y: o.i32(12) };
        break;
      case $.EMR_SETVIEWPORTORGEX:
        i.state.viewportOrg = { x: o.i32(8), y: o.i32(12) };
        break;
      case $.EMR_SETVIEWPORTEXTEX:
        i.state.viewportExt = { x: o.i32(8), y: o.i32(12) };
        break;
      case $.EMR_SETBKMODE:
        i.state.bkMode = o.u32(8);
        break;
      case $.EMR_SETPOLYFILLMODE:
        i.state.polygonFillMode = o.u32(8);
        break;
      case $.EMR_SETTEXTALIGN:
        i.state.textAlign = o.u32(8);
        break;
      case $.EMR_SETTEXTCOLOR:
        i.state.textColor = Mt(o.u32(8));
        break;
      case $.EMR_SETBKCOLOR:
        i.state.bkColor = Mt(o.u32(8));
        break;
      case $.EMR_SAVEDC:
        i.stateStack.push(Di(i.state));
        break;
      case $.EMR_RESTOREDC: {
        const l = o.i32(8);
        if (l < 0) {
          const d = Math.min(i.stateStack.length, Math.abs(l));
          for (let f = 0; f < d - 1; f += 1)
            i.stateStack.pop();
          const u = i.stateStack.pop();
          u && (i.state = Di(u));
        } else if (l > 0 && l <= i.stateStack.length) {
          const d = i.stateStack[l - 1];
          i.stateStack.length = l - 1, d && (i.state = Di(d));
        }
        break;
      }
      case $.EMR_SETWORLDTRANSFORM:
        i.state.worldTransform = ts(o, 8);
        break;
      case $.EMR_MODIFYWORLDTRANSFORM: {
        const l = ts(o, 8), d = o.u32(32);
        d === Dn.MWT_IDENTITY ? i.state.worldTransform = { ...bc } : d === Dn.MWT_SET ? i.state.worldTransform = l : d === Dn.MWT_LEFTMULTIPLY ? i.state.worldTransform = rs(l, i.state.worldTransform) : d === Dn.MWT_RIGHTMULTIPLY && (i.state.worldTransform = rs(i.state.worldTransform, l));
        break;
      }
      case $.EMR_MOVETOEX:
        i.state.currentPosition = { x: o.i32(8), y: o.i32(12) };
        break;
      case $.EMR_LINETO: {
        const l = { x: o.i32(8), y: o.i32(12) };
        xc(i, i.state.currentPosition, l);
        break;
      }
      case $.EMR_POLYLINE:
      case $.EMR_POLYGON:
      case $.EMR_POLYLINE16:
      case $.EMR_POLYGON16: {
        const l = o.u32(24), d = 28, u = s === $.EMR_POLYLINE16 || s === $.EMR_POLYGON16 ? 4 : 8, f = zr(o, d, l, u);
        Jr(i, f, s === $.EMR_POLYGON || s === $.EMR_POLYGON16);
        break;
      }
      case $.EMR_POLYBEZIER:
      case $.EMR_POLYBEZIER16: {
        const l = o.u32(24), d = 28, u = s === $.EMR_POLYBEZIER16 ? 4 : 8, f = zr(o, d, l, u);
        ns(i, f, !1);
        break;
      }
      case $.EMR_POLYBEZIERTO:
      case $.EMR_POLYBEZIERTO16: {
        const l = o.u32(24), d = 28, u = s === $.EMR_POLYBEZIERTO16 ? 4 : 8, f = zr(o, d, l, u);
        ns(i, f, !0);
        break;
      }
      case $.EMR_POLYLINETO:
      case $.EMR_POLYLINETO16: {
        const l = o.u32(24), d = 28, u = s === $.EMR_POLYLINETO16 ? 4 : 8, f = zr(o, d, l, u);
        Jr(i, [{ ...i.state.currentPosition }, ...f], !1);
        break;
      }
      case $.EMR_POLYPOLYLINE:
      case $.EMR_POLYPOLYGON:
      case $.EMR_POLYPOLYLINE16:
      case $.EMR_POLYPOLYGON16: {
        const l = o.u32(24), d = o.u32(28), u = 32, f = s === $.EMR_POLYPOLYLINE16 || s === $.EMR_POLYPOLYGON16 ? 4 : 8, h = u + l * 4, w = [];
        for (let T = 0; T < l; T += 1)
          w.push(o.u32(u + T * 4));
        const m = zr(o, h, d, f);
        let x = 0;
        for (const T of w)
          Jr(i, m.slice(x, x + T), s === $.EMR_POLYPOLYGON || s === $.EMR_POLYPOLYGON16), x += T;
        break;
      }
      case $.EMR_RECTANGLE:
        zn(i, { left: o.i32(8), top: o.i32(12), right: o.i32(16), bottom: o.i32(20) });
        break;
      case $.EMR_ELLIPSE:
        Sc(i, { left: o.i32(8), top: o.i32(12), right: o.i32(16), bottom: o.i32(20) });
        break;
      case $.EMR_ROUNDRECT:
        zn(i, { left: o.i32(8), top: o.i32(12), right: o.i32(16), bottom: o.i32(20) }, { x: o.i32(24), y: o.i32(28) });
        break;
      case $.EMR_BEGINPATH:
        i.capturePath = !0, i.pathData = [], i.pathPoints = [];
        break;
      case $.EMR_ENDPATH:
        i.capturePath = !1;
        break;
      case $.EMR_CLOSEFIGURE:
        Zb(i);
        break;
      case $.EMR_FILLPATH:
        _i(i, Ub(i));
        break;
      case $.EMR_STROKEANDFILLPATH:
        _i(i, ai(i));
        break;
      case $.EMR_STROKEPATH:
        _i(i, ii(i, i.state.pen));
        break;
      case $.EMR_SELECTCLIPPATH:
        i.capturePath = !1, i.pathData = [], i.pathPoints = [];
        break;
      case $.EMR_CREATEPEN: {
        const l = o.u32(8), d = o.u32(12), u = o.i32(16), f = Mt(o.u32(24));
        nr(i.objects, l, { kind: "pen", value: ca(d, u, f) });
        break;
      }
      case $.EMR_CREATEBRUSHINDIRECT: {
        const l = o.u32(8), d = o.u32(12), u = Mt(o.u32(16));
        nr(i.objects, l, { kind: "brush", value: wc(d, u) });
        break;
      }
      case $.EMR_EXTCREATEPEN: {
        const l = o.u32(8), d = o.u32(28), u = o.i32(32), f = o.u32(36), h = f === 1 ? "none" : Mt(o.u32(40));
        nr(i.objects, l, { kind: "pen", value: f === 1 ? { color: h, width: u, none: !0 } : ca(d, u, h) });
        break;
      }
      case $.EMR_EXTCREATEFONTINDIRECTW: {
        const l = o.u32(8), d = Math.abs(o.i32(12)), u = o.i32(20), f = o.i32(28), h = !!o.u8(32), w = !!o.u8(33), m = !!o.u8(34), x = Tc(o.slice(40, 64)).split("\0")[0] || "sans-serif";
        nr(i.objects, l, {
          kind: "font",
          value: { family: x, size: d || 12, weight: f, italic: h, underline: w, strike: m, escapement: u }
        });
        break;
      }
      case $.EMR_SELECTOBJECT:
        Ec(i, o.u32(8));
        break;
      case $.EMR_DELETEOBJECT: {
        const l = o.u32(8);
        l >= 0 && l < i.objects.length && (i.objects[l] = null);
        break;
      }
      case $.EMR_EXTTEXTOUTA: {
        const l = is(o, !1);
        l && Rn(i, l.point, l.text);
        break;
      }
      case $.EMR_EXTTEXTOUTW: {
        const l = is(o, !0);
        l && Rn(i, l.point, l.text);
        break;
      }
      case $.EMR_SMALLTEXTOUT: {
        const l = jb(o);
        l && Rn(i, l.point, l.text);
        break;
      }
      case $.EMR_STRETCHDIBITS:
        Xb(i, o);
        break;
      case $.EMR_BITBLT:
      case $.EMR_STRETCHBLT:
      case $.EMR_ALPHABLEND:
        Kb(i, o);
        break;
    }
    a += c;
  }
  return Hn(i, "image/emf");
}
function Yb(e, t) {
  return t.length ? /image\/emf/i.test(e) ? qb(t) : /image\/wmf/i.test(e) ? $b(t) : null : null;
}
const Jb = 8 * 1024 * 1024, Qr = 68, Qb = 102, ew = 15, tw = 61447, as = 61466, os = 61467, rw = 61468, ss = 61469, ls = 61470, cs = 61471, ds = 61481, us = 61482;
function Ac(e, t, r = 0) {
  if (r + t.length > e.length)
    return !1;
  for (let n = 0; n < t.length; n += 1)
    if (e[r + n] !== t[n])
      return !1;
  return !0;
}
function nw(e) {
  for (let t = 0; t < e.length; t += 1) {
    const r = e[t] ?? 0;
    if (!(r === 0 || r === 9 || r === 10 || r === 13) && (r < 32 || r === 127))
      return !1;
  }
  return !0;
}
function Dc(e) {
  let t = e.length;
  for (; t > 0 && e.charCodeAt(t - 1) === 0; )
    t -= 1;
  return t === e.length ? e : e.slice(0, t);
}
function iw(e) {
  const t = e.trim();
  return t ? /^(?:file|https?|data|blob):/i.test(t) || /^(?:\\\\|[a-zA-Z]:[\\/]|\/)/.test(t) ? !0 : /\.(?:png|apng|jpe?g|gif|bmp|dib|tiff?|emf|wmf|pict|svg)(?:$|[?#])/i.test(t) : !1;
}
function kc(e) {
  return /^file:/i.test(e) || /^(?:\\\\|[a-zA-Z]:[\\/]|\/)/.test(e);
}
function aw(e) {
  const t = e.toLowerCase();
  return t.includes(".png") ? "image/png" : t.includes(".jpg") || t.includes(".jpeg") ? "image/jpeg" : t.includes(".gif") ? "image/gif" : t.includes(".bmp") || t.includes(".dib") ? "image/bmp" : t.includes(".tif") ? "image/tiff" : t.includes(".emf") ? "image/emf" : t.includes(".wmf") ? "image/wmf" : t.includes(".pict") || t.includes(".pct") || t.includes(".pic") ? "image/pict" : t.includes(".svg") ? "image/svg+xml" : null;
}
function en(e) {
  return /^(?:image\/png|image\/jpeg|image\/gif|image\/bmp|image\/webp|image\/svg\+xml|image\/tiff)$/i.test(e);
}
function ps(e) {
  const t = e.toLowerCase();
  return t.endsWith(".doc") ? "application/msword" : t.endsWith(".docx") ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document" : t.endsWith(".xls") ? "application/vnd.ms-excel" : t.endsWith(".xlsx") ? "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" : t.endsWith(".ppt") ? "application/vnd.ms-powerpoint" : t.endsWith(".pptx") ? "application/vnd.openxmlformats-officedocument.presentationml.presentation" : t.endsWith(".pdf") ? "application/pdf" : t.endsWith(".png") ? "image/png" : t.endsWith(".jpg") || t.endsWith(".jpeg") ? "image/jpeg" : t.endsWith(".gif") ? "image/gif" : t.endsWith(".bmp") ? "image/bmp" : t.endsWith(".zip") ? "application/zip" : t.endsWith(".txt") ? "text/plain" : "application/octet-stream";
}
function ow(e) {
  const t = [
    { mime: "image/png", magic: [137, 80, 78, 71], end: sw },
    { mime: "image/jpeg", magic: [255, 216, 255], end: lw },
    { mime: "image/gif", magic: [71, 73, 70, 56], end: cw },
    { mime: "image/bmp", magic: [66, 77], end: dw },
    { mime: "image/tiff", magic: [73, 73, 42, 0], end: null },
    { mime: "image/tiff", magic: [77, 77, 0, 42], end: null },
    { mime: "image/emf", magic: [1, 0, 0, 0], end: fs },
    { mime: "image/wmf", magic: [215, 205, 198, 154], end: null }
  ];
  for (let r = 0; r < e.length - 4; r += 1)
    for (const n of t)
      if (Ac(e, n.magic, r)) {
        if (n.mime === "image/emf" && fs(e, r) === e.length)
          continue;
        const i = n.end ? n.end(e, r) : e.length;
        return { mime: n.mime, start: r, end: i || e.length };
      }
  return null;
}
function sw(e, t) {
  for (let r = t + 8; r + 8 < e.length; r += 1)
    if (Ac(e, [73, 69, 78, 68], r))
      return r + 8;
  return e.length;
}
function lw(e, t) {
  for (let r = t + 2; r + 1 < e.length; r += 1)
    if (e[r] === 255 && e[r + 1] === 217)
      return r + 2;
  return e.length;
}
function cw(e, t) {
  for (let r = t + 6; r < e.length; r += 1)
    if (e[r] === 59)
      return r + 1;
  return e.length;
}
function dw(e, t) {
  if (t + 6 <= e.length) {
    const r = new te(e.subarray(t)).u32(2);
    if (r > 0 && t + r <= e.length)
      return t + r;
  }
  return e.length;
}
function fs(e, t) {
  if (t + 52 > e.length)
    return e.length;
  const r = new te(e.subarray(t)), n = r.u32(0), i = r.u32(40), a = r.u32(48);
  return n !== 1 || i !== 1179469088 ? e.length : a > 0 && t + a <= e.length ? t + a : e.length;
}
function uw(e) {
  if (e.length < Qr)
    return null;
  const t = new te(e), r = t.i16(28), n = t.i16(30), i = t.u16(32), a = t.u16(34), o = r > 0 && i > 0 ? Math.max(15, Math.min(31680, Math.round(r * i / 1e3))) : void 0, s = n > 0 && a > 0 ? Math.max(15, Math.min(31680, Math.round(n * a / 1e3))) : void 0;
  return {
    lcb: t.i32(0),
    cbHeader: t.u16(4),
    mm: t.u16(6),
    xExt: t.i16(8),
    yExt: t.i16(10),
    dxaGoalTwips: r > 0 ? r : void 0,
    dyaGoalTwips: n > 0 ? n : void 0,
    scaleXPermille: i || void 0,
    scaleYPermille: a || void 0,
    displayWidthTwips: o,
    displayHeightTwips: s
  };
}
function pw(e, t) {
  const r = Math.min(t.cbHeader || Qr, e.length);
  if (r >= e.length)
    return null;
  const n = e[r] ?? 0;
  if (!n || r + 1 + n > e.length)
    return null;
  const i = e.subarray(r + 1, r + 1 + n);
  if (!nw(i))
    return null;
  const a = Dc(new TextDecoder("windows-1252").decode(i));
  return !iw(a) && t.mm !== Qb ? null : { value: a, nextOffset: r + 1 + n };
}
function _c(e, t) {
  if (t < 0 || t + 8 > e.length)
    return null;
  const r = new te(e), n = r.u16(t), i = r.u16(t + 2), a = r.u32(t + 4);
  if (i < 61440 || i > 65535)
    return null;
  const o = 8 + a;
  return a > e.length || t + o > e.length ? null : {
    recVer: n & 15,
    recInstance: n >>> 4,
    recType: i,
    recLen: a,
    size: o
  };
}
function fw(e, t) {
  const r = new Uint8Array(14), n = new DataView(r.buffer);
  return n.setUint8(0, 66), n.setUint8(1, 77), n.setUint32(2, t, !0), n.setUint16(6, 0, !0), n.setUint16(8, 0, !0), n.setUint32(10, e, !0), r;
}
function mw(e) {
  if (e.length < 12)
    return null;
  const t = new te(e), r = t.u32(0);
  if (r < 12 || r > e.length)
    return null;
  let n = 0, i = 0, a = 0, o = 4;
  r === 12 ? (n = t.u16(10), o = 3) : (n = t.u16(14), i = t.u32(16), a = t.u32(32));
  let c = (a || (n > 0 && n <= 8 ? 1 << n : 0)) * o;
  i === 3 && r >= 40 && (c += 12);
  const l = 14 + r + c;
  if (l > 14 + e.length)
    return null;
  const d = fw(l, 14 + e.length), u = new Uint8Array(14 + e.length);
  return u.set(d, 0), u.set(e, 14), u;
}
function hw(e, t, r) {
  const n = t + 8, i = n + r.recLen;
  if (i > e.length || r.recLen < 36)
    return null;
  const a = new te(e), o = a.u8(n), s = a.u8(n + 1), c = a.u16(n + 18), l = a.u32(n + 20), d = a.u32(n + 24), u = a.u32(n + 28), f = a.u8(n + 33), h = n + 36, w = h + f;
  if (w + 8 > i)
    return null;
  const m = _c(e, w);
  if (!m)
    return null;
  const x = Lc(e, w, m);
  if (!x)
    return null;
  const T = f > 0 && h + f <= i ? Dc(new TextDecoder("utf-16le").decode(e.subarray(h, h + Math.max(0, f - 2)))) : "";
  return {
    ...x,
    meta: {
      ...x.meta || {},
      fbseBlipType: o || s,
      fbseMime: Db(o || s),
      fbseTag: c,
      fbseSize: l,
      fbseRefCount: d,
      fbseDelayOffset: u,
      fbseName: T
    }
  };
}
function Lc(e, t, r) {
  const n = t + 8, a = ((r.recInstance & 1) === 1 ? 2 : 1) * 16, o = e.subarray(n, n + r.recLen);
  if (r.recType === ls || r.recType === ss || r.recType === us || r.recType === cs || r.recType === ds) {
    const s = a + 1;
    if (o.length < s)
      return null;
    let c = "application/octet-stream", l = o.subarray(s);
    if (r.recType === ls)
      c = "image/png";
    else if (r.recType === ss || r.recType === us)
      c = "image/jpeg";
    else if (r.recType === ds)
      c = "image/tiff";
    else if (r.recType === cs) {
      const d = mw(l);
      d ? (l = d, c = "image/bmp") : c = "image/dib";
    }
    return {
      mime: c,
      bytes: l,
      displayable: en(c),
      kind: "officeArt",
      meta: { recType: r.recType, recInstance: r.recInstance }
    };
  }
  if (r.recType === as || r.recType === os || r.recType === rw) {
    const s = a + 34;
    if (o.length < s)
      return null;
    const c = new te(o), l = c.u32(a), d = c.u32(a + 28), u = o[a + 32] ?? 255, f = o[a + 33] ?? 255, h = o.subarray(s);
    let w = h, m = !1, x = u !== 254;
    if (u === 0) {
      const b = mb(h, l || void 0);
      b && (w = b, m = !0, x = !1);
    }
    const T = r.recType === as ? "image/emf" : r.recType === os ? "image/wmf" : "image/pict";
    return {
      mime: T,
      bytes: w,
      displayable: en(T),
      kind: "officeArt",
      meta: {
        recType: r.recType,
        recInstance: r.recInstance,
        metafileUncompressedSize: l,
        metafileCompressedSize: d,
        metafileCompression: u,
        metafileFilter: f,
        metafileCompressed: x,
        metafileDecompressed: m,
        metafileOriginalByteLength: h.length,
        fbseSize: d
      }
    };
  }
  return null;
}
function Fc(e, t, r, n) {
  let i = t;
  for (; i + 8 <= r; ) {
    const a = _c(e, i);
    if (!a)
      break;
    const o = i + a.size;
    if (o > r)
      break;
    if (a.recVer === ew)
      Fc(e, i + 8, o, n);
    else if (a.recType === tw) {
      const s = hw(e, i, a);
      s && n.push(s);
    } else {
      const s = Lc(e, i, a);
      s && n.push(s);
    }
    i = o;
  }
}
function gw(e, t) {
  if (t < 0 || t + 8 > e.length)
    return [];
  const r = [];
  return Fc(e, t, e.length, r), r;
}
function ms(e) {
  switch (e.mime) {
    case "image/png":
      return 100;
    case "image/jpeg":
      return 90;
    case "image/gif":
      return 80;
    case "image/bmp":
      return 70;
    case "image/tiff":
      return 60;
    case "image/svg+xml":
      return 50;
    case "image/emf":
      return 40;
    case "image/wmf":
      return 30;
    case "image/pict":
      return 20;
    default:
      return 0;
  }
}
function bw(e) {
  let t = null;
  for (const r of e)
    (!t || ms(r) > ms(t)) && (t = r);
  return t;
}
function hs(e) {
  if (!/^(?:image\/emf|image\/wmf)$/i.test(e.mime) || !e.bytes.length || e.meta?.metafileCompressed)
    return e;
  const t = Yb(e.mime, e.bytes);
  return t ? {
    ...e,
    mime: t.mime,
    bytes: t.bytes,
    displayable: !0,
    meta: {
      ...e.meta || {},
      vectorConverted: !0,
      vectorSourceMime: t.sourceMime,
      vectorWidth: t.width,
      vectorHeight: t.height,
      vectorRecordCount: t.recordCount
    }
  } : e;
}
function gs(e, t, r, n, i) {
  const a = e.sourceUrl, o = a ? kc(a) : !1, s = {
    pictureOffset: t,
    lcb: r.lcb,
    cbHeader: r.cbHeader,
    mm: r.mm,
    xExt: r.xExt,
    yExt: r.yExt,
    dxaGoalTwips: r.dxaGoalTwips,
    dyaGoalTwips: r.dyaGoalTwips,
    scaleXPermille: r.scaleXPermille,
    scaleYPermille: r.scaleYPermille,
    displayWidthTwips: r.displayWidthTwips,
    displayHeightTwips: r.displayHeightTwips,
    linkedPath: n,
    sourceKind: e.kind === "officeArt" ? "embedded" : e.kind,
    localExternal: o,
    browserRenderable: e.displayable,
    blipIndex: i?.blipIndex,
    sourceShapeId: i?.shapeId,
    ...e.meta || {}
  };
  return {
    id: At("asset-img"),
    type: "image",
    mime: e.mime,
    bytes: e.bytes,
    dataUrl: a ? "" : sr(e.bytes, e.mime),
    sourceUrl: a,
    displayable: e.displayable && !o,
    meta: s
  };
}
function ww(e, t, r = {}) {
  if (!e || t == null || t < 0 || t + Qr > e.length)
    return null;
  const i = new te(e).i32(t), a = i > 0 && t + i <= e.length ? i : Math.min(e.length - t, r.maxPictureBytes || Jb), o = e.subarray(t, t + a), s = uw(o);
  if (!s)
    return null;
  let c = Math.min(s.cbHeader || Qr, o.length);
  const l = pw(o, s), d = l?.value;
  l && (c = l.nextOffset);
  const u = _b(o, c), f = gw(o, c), h = bw(f);
  if (h)
    return gs(hs(h), t, s, d, u);
  if (d) {
    const y = aw(d) || "application/octet-stream", v = kc(d), F = {
      mime: y,
      bytes: new Uint8Array(0),
      sourceUrl: d,
      displayable: en(y) && !v,
      kind: "linked",
      meta: { linkedPath: d }
    };
    return gs(F, t, s, d, u);
  }
  const w = Math.min(s.cbHeader || Qr, o.length), m = ow(o.subarray(w));
  if (!m)
    return {
      id: At("asset-img"),
      type: "image",
      mime: "application/octet-stream",
      bytes: o,
      dataUrl: sr(o, "application/octet-stream"),
      displayable: !1,
      meta: {
        pictureOffset: t,
        lcb: s.lcb,
        cbHeader: s.cbHeader,
        mm: s.mm,
        xExt: s.xExt,
        yExt: s.yExt,
        dxaGoalTwips: s.dxaGoalTwips,
        dyaGoalTwips: s.dyaGoalTwips,
        scaleXPermille: s.scaleXPermille,
        scaleYPermille: s.scaleYPermille,
        displayWidthTwips: s.displayWidthTwips,
        displayHeightTwips: s.displayHeightTwips,
        sourceKind: "fallback",
        browserRenderable: !1,
        blipIndex: u?.blipIndex,
        sourceShapeId: u?.shapeId
      }
    };
  const x = w + m.start, T = Math.min(w + m.end, o.length), b = o.subarray(x, T), I = hs({
    mime: m.mime,
    bytes: b,
    displayable: en(m.mime),
    kind: "fallback",
    meta: {
      pictureOffset: t,
      lcb: s.lcb,
      cbHeader: s.cbHeader,
      mm: s.mm,
      xExt: s.xExt,
      yExt: s.yExt,
      dxaGoalTwips: s.dxaGoalTwips,
      dyaGoalTwips: s.dyaGoalTwips,
      scaleXPermille: s.scaleXPermille,
      scaleYPermille: s.scaleYPermille,
      displayWidthTwips: s.displayWidthTwips,
      displayHeightTwips: s.displayHeightTwips,
      sourceKind: "fallback",
      browserRenderable: en(m.mime)
    }
  });
  return {
    id: At("asset-img"),
    type: "image",
    mime: I.mime,
    bytes: I.bytes,
    dataUrl: sr(I.bytes, I.mime),
    displayable: I.displayable,
    meta: {
      pictureOffset: t,
      lcb: s.lcb,
      cbHeader: s.cbHeader,
      mm: s.mm,
      xExt: s.xExt,
      yExt: s.yExt,
      dxaGoalTwips: s.dxaGoalTwips,
      dyaGoalTwips: s.dyaGoalTwips,
      scaleXPermille: s.scaleXPermille,
      scaleYPermille: s.scaleYPermille,
      displayWidthTwips: s.displayWidthTwips,
      displayHeightTwips: s.displayHeightTwips,
      sourceKind: "fallback",
      browserRenderable: !!I.displayable,
      blipIndex: u?.blipIndex,
      sourceShapeId: u?.shapeId,
      ...I.meta || {}
    }
  };
}
function Li(e, t) {
  let r = t;
  for (; r < e.length && e[r] !== 0; )
    r += 1;
  return { value: new TextDecoder("windows-1252").decode(e.subarray(t, r)), nextOffset: r + 1 };
}
function vw(e) {
  const t = new te(e), r = [4, 6];
  for (const n of r)
    try {
      let i = n;
      const a = Li(e, i);
      i = a.nextOffset;
      const o = Li(e, i);
      i = o.nextOffset;
      const s = Li(e, i);
      if (i = s.nextOffset, i + 4 > e.length)
        continue;
      const c = t.u32(i);
      if (i += 4, c > 0 && i + c <= e.length) {
        const l = e.subarray(i, i + c);
        return { label: a.value, originalPath: o.value, tempPath: s.value, dataSize: c, bytes: l };
      }
    } catch {
    }
  return null;
}
function yw(e, t) {
  const r = e.listChildren(t).filter((c) => c.objectType === 2 || c.objectType === 5), n = new Map(r.map((c) => [c.name.toLowerCase(), c])), i = n.get("objinfo") || n.get("objinfo") || n.get("objinfo"), a = n.get("ole10native") || n.get("ole10native") || n.get("ole10native"), o = n.get("package") || n.get("contents") || n.get("content"), s = { entry: t, streams: r, displayName: t.name, attachment: null, objectData: null };
  if (a) {
    const c = e.getStream(a) || new Uint8Array(0), l = vw(c);
    if (l) {
      const d = l.label || l.originalPath.split(/[\\/]/).pop() || `${t.name}.bin`, u = ps(d), f = { ...l, sourceKind: "ole10-native" }, h = {
        id: At("asset-ole"),
        type: "attachment",
        name: d,
        mime: u,
        bytes: l.bytes,
        dataUrl: sr(l.bytes, u),
        meta: f
      };
      return s.attachment = h, s;
    }
  }
  if (o) {
    const c = e.getStream(o) || new Uint8Array(0), l = `${rc(t.name)}.bin`, d = ps(l), u = {
      id: At("asset-pkg"),
      type: "attachment",
      name: l,
      mime: d,
      bytes: c,
      dataUrl: sr(c, d),
      meta: { stream: o.name, sourceKind: "package" }
    };
    s.attachment = u;
  }
  return i && (s.objectData = e.getStream(i) || new Uint8Array(0)), s;
}
function Ew(e) {
  const t = e.getEntry("/ObjectPool");
  if (!t)
    return /* @__PURE__ */ new Map();
  const r = e.listChildren(t).filter((i) => i.objectType === 1), n = /* @__PURE__ */ new Map();
  for (const i of r)
    n.set(i.name, yw(e, i));
  return n;
}
const xw = /* @__PURE__ */ new Set([
  "insertCells",
  "deleteCells",
  "columnWidth",
  "merge",
  "split",
  "textFlow",
  "vertMerge",
  "vertAlign",
  "setShading",
  "defaultShading",
  "setBorder",
  "cellPadding",
  "cellSpacing",
  "cellWidth",
  "fitText",
  "cellNoWrap"
]);
function Yt(...e) {
  const t = /* @__PURE__ */ new Map();
  let r = 0;
  for (const n of e)
    for (const i of n || []) {
      const a = i.kind === "table" && xw.has(i.name);
      t.set(a ? `${i.kind}:${i.name}:${r++}` : `${i.kind}:${i.name}`, i);
    }
  return Array.from(t.values());
}
function Cc(e) {
  const t = { para: [], char: [], table: [] };
  for (const r of e || [])
    r.kind === "para" ? t.para.push(r) : r.kind === "char" ? t.char.push(r) : r.kind === "table" && t.table.push(r);
  return t;
}
function Sw(e, t) {
  const r = new te(e), n = r.u16(t), i = t + 2, a = n * 2, o = r.utf16le(i, a), s = i + a + 2;
  return { value: o.replace(/\u0000+$/, ""), nextOffset: s };
}
function Pw(e, t) {
  const r = new te(e), n = r.u16(t), i = r.u16(t + 2), a = r.u16(t + 4);
  return {
    sti: n & 4095,
    flags1: n >> 12,
    stk: i & 15,
    istdBase: i >> 4 & 4095,
    cupx: a & 15,
    istdNext: a >> 4 & 4095,
    bchUpe: r.u16(t + 6),
    grfstd: r.u16(t + 8)
  };
}
function bs(e, t) {
  const n = new te(e).u16(t), i = t + 2, a = i + n, o = e.subarray(i, Math.min(a, e.length));
  let s = 0, c = [];
  return o.length >= 2 && (s = o[0] | (o[1] ?? 0) << 8, c = Ar(o, 2, o.length)), { cbUpx: n, styleId: s, properties: c, nextOffset: sn(a) };
}
function Fi(e, t) {
  const n = new te(e).u16(t), i = t + 2, a = i + n, o = e.subarray(i, Math.min(a, e.length)), s = Ar(o, 0, o.length);
  return { cbUpx: n, properties: s, nextOffset: sn(a) };
}
function Tw(e, t) {
  const n = new te(e).u16(t), i = t + 2, a = i + n, o = e.subarray(i, Math.min(a, e.length)), s = Ar(o, 0, o.length);
  return { cbUpx: n, properties: s, nextOffset: sn(a) };
}
function Iw(e, t, r) {
  if (!e.length)
    return {
      istd: r,
      empty: !0,
      name: "",
      stdfBase: { istdBase: 4095, istdNext: 0, stk: 1, cupx: 0 },
      paraProps: [],
      charProps: [],
      tableProps: []
    };
  const n = Math.max(10, Math.min(t || 10, e.length)), i = Pw(e, 0);
  let a = n;
  const o = Sw(e, a);
  a = o.nextOffset;
  let s = [], c = [], l = [];
  try {
    if (i.stk === 1) {
      if (i.cupx >= 1 && a + 2 <= e.length) {
        const d = bs(e, a);
        s = d.properties, a = d.nextOffset;
      }
      i.cupx >= 2 && a + 2 <= e.length && (c = Fi(e, a).properties);
    } else if (i.stk === 2)
      a + 2 <= e.length && (c = Fi(e, a).properties);
    else if (i.stk === 3) {
      if (i.cupx >= 1 && a + 2 <= e.length) {
        const d = Tw(e, a);
        l = d.properties, a = d.nextOffset;
      }
      if (i.cupx >= 2 && a + 2 <= e.length) {
        const d = bs(e, a);
        s = d.properties, a = d.nextOffset;
      }
      i.cupx >= 3 && a + 2 <= e.length && (c = Fi(e, a).properties);
    }
  } catch {
  }
  return {
    istd: r,
    name: o.value,
    stdfBase: i,
    paraProps: s,
    charProps: c,
    tableProps: l,
    empty: !1
  };
}
function Aw(e, t) {
  const r = t.fcStshf, n = t.lcbStshf;
  if (r == null || n == null || n <= 0)
    return { styles: /* @__PURE__ */ new Map(), header: null, resolveStyle(T) {
      return ua(/* @__PURE__ */ new Map(), T);
    } };
  const i = e.subarray(r, r + n), a = new te(i), o = a.u16(0), s = 2, c = a.u16(s + 0), l = a.u16(s + 2), d = (T) => o >= T + 2 && i.length >= s + T + 2 ? a.i16(s + T) : -1, u = d(12), f = d(14), h = d(16), w = { cbStshi: o, cstd: c, cbSTDBaseInFile: l, ftcAsci: u, ftcFE: f, ftcOther: h };
  let m = 2 + o;
  const x = /* @__PURE__ */ new Map();
  for (let T = 0; T < c && m + 2 <= i.length; T += 1) {
    const b = a.u16(m), I = m + 2, y = I + b;
    if (b === 0) {
      x.set(T, {
        istd: T,
        empty: !0,
        name: "",
        stdfBase: { istdBase: 4095, istdNext: 0, stk: 1, cupx: 0 },
        paraProps: [],
        charProps: [],
        tableProps: []
      }), m = sn(y);
      continue;
    }
    const v = i.subarray(I, Math.min(y, i.length)), F = Iw(v, l, T);
    x.set(T, F), m = sn(y);
  }
  return {
    header: w,
    styles: x,
    resolveStyle(T) {
      return ua(x, T);
    }
  };
}
function ua(e, t, r = /* @__PURE__ */ new Set()) {
  if (t == null || t === 4095 || r.has(t))
    return { paraProps: [], charProps: [], tableProps: [], styleIds: [] };
  const n = e.get(t);
  if (!n || n.empty)
    return { paraProps: [], charProps: [], tableProps: [], styleIds: [] };
  r.add(t);
  const i = ua(e, n.stdfBase?.istdBase, r);
  return {
    styleIds: [...i.styleIds, t],
    paraProps: Yt(i.paraProps, n.paraProps),
    charProps: Yt(i.charProps, n.charProps),
    tableProps: Yt(i.tableProps, n.tableProps)
  };
}
function Dw(e, t, r, n) {
  let i = n?.index || 0;
  for (; i < e.length && e[i].cpEnd <= t; )
    i += 1;
  n && (n.index = i);
  const a = [];
  let o = i;
  for (; o < e.length && e[o].cpStart < r; )
    e[o].cpEnd > t && a.push(e[o]), o += 1;
  return a;
}
function kw(e) {
  return String(e || "").trim();
}
function ws(e) {
  const t = String(e || "").replace(/[\r\n\t]+/g, " ").replace(/\s+/g, " ").trim();
  if (!t)
    return null;
  const r = t.toUpperCase();
  if (r.startsWith("HYPERLINK")) {
    const n = t.slice(9).trim(), a = n.match(/"([^"]+)"/)?.[1] || n.split(/\s+/)[0] || "";
    return a ? { type: "hyperlink", href: a } : null;
  }
  if (r.startsWith("INCLUDEPICTURE")) {
    const n = t.slice(14).trim();
    return { type: "includePicture", target: n.match(/"([^"]+)"/)?.[1] || n.split(/\s+/)[0] || "" };
  }
  return r.startsWith("EMBED") ? { type: "embed", raw: t } : r.startsWith("LINK") ? { type: "link", raw: t } : { type: "unknown", raw: t };
}
function _w(e, t) {
  if (!t.text)
    return;
  const r = e[e.length - 1];
  if (r && r.type === "text" && r.href === t.href && nc(r.style, t.style)) {
    r.text += t.text;
    return;
  }
  e.push(t);
}
function tr(e, t, r) {
  if (!r)
    return;
  const n = e.length ? e[e.length - 1].nodes : t;
  r.type === "text" ? _w(n, r) : n.push(r);
}
function Lw(e, t) {
  const r = [
    `_${t}`,
    `_${String(t)}`,
    `_${t.toString(16)}`,
    `_${t.toString(16).toUpperCase()}`
  ];
  for (const n of r)
    if (e.has(n))
      return e.get(n) || null;
  return null;
}
function Fw(e, t, r, n, i, a = {}) {
  return function(s) {
    const c = s?.pictureOffset;
    if (c == null)
      return null;
    if (i.has(c))
      return i.get(c) || null;
    let l = null;
    const d = Lw(t, c);
    if ((s.ole2 || s.object || s.data) && d?.attachment && (l = d.attachment, n.add(d.entry.name)), !l && e?.length) {
      const u = ww(e, c, a);
      u && u.mime !== "application/octet-stream" ? l = u : !l && d?.attachment ? (l = d.attachment, n.add(d.entry.name)) : u && (l = u);
    }
    return !l && d?.attachment && (l = d.attachment, n.add(d.entry.name)), l && r.push(l), i.set(c, l), l;
  };
}
function Cw(e) {
  switch (e) {
    case He.nonBreakingHyphen:
      return "-";
    case He.nonRequiredHyphen:
    case He.annotationRef:
    case He.textBoxPlaceholder:
      return "";
    default:
      return e;
  }
}
function pa(e) {
  return e.replaceAll(He.textBoxPlaceholder, "");
}
function Rw(e, t) {
  const r = [
    ["main", e.fibRgLw.ccpText],
    ["footnote", e.fibRgLw.ccpFtn],
    ["header", e.fibRgLw.ccpHdd],
    ["macro", e.fibRgLw.ccpMcr],
    ["annotation", e.fibRgLw.ccpAtn],
    ["endnote", e.fibRgLw.ccpEdn],
    ["textbox", e.fibRgLw.ccpTxbx],
    ["header-textbox", e.fibRgLw.ccpHdrTxbx]
  ];
  if (!r.some(([, o]) => o > 0))
    return [{ kind: "main", cpStart: 0, cpEnd: t }];
  const i = [];
  let a = 0;
  for (const [o, s] of r) {
    const c = Math.max(0, s || 0), l = Math.min(a, t);
    a += c;
    const d = Math.min(a, t);
    i.push({ kind: o, cpStart: l, cpEnd: d });
  }
  return i;
}
function vs(e, t, r) {
  if (e.cpEnd <= e.cpStart)
    return [];
  const n = r.filter((i) => i.cpStart < e.cpEnd && i.cpEnd > e.cpStart);
  return n.length ? n.map((i) => {
    const a = Math.max(e.cpStart, i.cpStart), o = Math.min(e.cpEnd, i.cpEnd);
    return {
      cpStart: a,
      cpEnd: o,
      terminator: t[o - 1] || "",
      styleId: i.styleId,
      properties: i.properties,
      storyKind: e.kind
    };
  }).filter((i) => i.cpEnd > i.cpStart) : e0(t.slice(e.cpStart, e.cpEnd)).map((i) => ({
    ...i,
    cpStart: i.cpStart + e.cpStart,
    cpEnd: i.cpEnd + e.cpStart,
    styleId: 0,
    properties: [],
    storyKind: e.kind
  }));
}
function Mw(e, t) {
  const r = [], n = [];
  for (const i of e)
    if (!(!i.text || i.state.hidden))
      for (const a of i.text) {
        const o = Cw(a);
        if (o === He.fieldStart) {
          n.push({ instruction: "", parsed: null, readingInstruction: !0, nodes: [] });
          continue;
        }
        if (o === He.fieldSeparator) {
          const c = n[n.length - 1];
          c && (c.parsed = ws(c.instruction), c.readingInstruction = !1);
          continue;
        }
        if (o === He.fieldEnd) {
          const c = n.pop();
          if (!c)
            continue;
          let l = c.nodes;
          if (c.readingInstruction && (c.parsed = ws(c.instruction)), c.parsed?.type === "hyperlink") {
            const d = c.parsed.href;
            l = l.map((u) => u.type === "lineBreak" || u.type === "pageBreak" ? u : { ...u, href: d });
          }
          for (const d of l)
            tr(n, r, d);
          continue;
        }
        const s = n[n.length - 1];
        if (s?.readingInstruction) {
          s.instruction += o;
          continue;
        }
        if (o === He.hardLineBreak) {
          tr(n, r, { type: "lineBreak", style: i.state });
          continue;
        }
        if (o === He.pageBreak) {
          tr(n, r, { type: "pageBreak", style: i.state });
          continue;
        }
        if (o === He.picture) {
          const c = t(i.state);
          c?.type === "image" ? tr(n, r, { type: "image", asset: c, style: i.state }) : c?.type === "attachment" && tr(n, r, { type: "attachment", asset: c, style: i.state });
          continue;
        }
        tr(n, r, {
          type: "text",
          text: Rg(o),
          style: i.state
        });
      }
  for (; n.length; ) {
    const i = n.pop();
    for (const a of i.nodes)
      tr(n, r, a);
  }
  return r;
}
function fa(e, t, r) {
  for (const [n, i, a] of [
    ["fontFamilyId", "fontFamily", r?.ftcAsci],
    ["fontFamilyEastAsiaId", "fontFamilyEastAsia", r?.ftcFE],
    ["fontFamilyOtherId", "fontFamilyOther", r?.ftcOther],
    ["fontFamilyBiId", "fontFamilyBi", void 0]
  ]) {
    const o = e[n] ?? a, s = t(o);
    s && (e[n] = o, e[i] = s.name || s.altName || void 0);
  }
}
function ys(e, t, r, n, i, a, o, s = !1) {
  const c = Dw(r, e.cpStart, e.cpEnd, o), l = /* @__PURE__ */ new Set([e.cpStart, e.cpEnd]);
  for (const f of c)
    l.add(Math.max(e.cpStart, f.cpStart)), l.add(Math.min(e.cpEnd, f.cpEnd));
  const d = Array.from(l).sort((f, h) => f - h), u = [];
  for (let f = 0; f < d.length - 1; f += 1) {
    const h = d[f], w = d[f + 1];
    if (w <= h)
      continue;
    const x = c.find((D) => D.cpStart <= h && D.cpEnd >= w)?.properties || [], T = ar(x), b = T.charStyleId != null ? n.resolveStyle(T.charStyleId).charProps : [], I = Yt(i, b, x), y = ar(I);
    s && y.colorIndex === 8 && (y.colorIndex = 1), fa(y, a, n.header);
    const v = h - e.cpStart, F = w - e.cpStart, O = t.slice(v, F);
    if (!O)
      continue;
    const W = u[u.length - 1];
    if (W && nc(W.state, y)) {
      W.text += O, W.cpEnd = w;
      continue;
    }
    u.push({ cpStart: h, cpEnd: w, text: O, state: y });
  }
  if (!u.length && t) {
    const f = ar(i);
    s && f.colorIndex === 8 && (f.colorIndex = 1), fa(f, a, n.header), u.push({ cpStart: e.cpStart, cpEnd: e.cpEnd, text: t, state: f });
  }
  return u;
}
function Ow(e, t, r, n, i, a, o) {
  const s = Cc(e.properties || []), c = e.styleId || s.para.find((v) => v.name === "styleId")?.value || 0, l = r.resolveStyle(c), d = Yt(l.paraProps, s.para), u = Aa(d), f = Zo(s.table), h = f.styleId != null ? r.resolveStyle(f.styleId).tableProps : [], w = Yt(h, s.table), m = Zo(w), x = l.charProps, T = (v) => n.byIndex(v), b = ys(e, t, i, r, x, T, o, e.storyKind === "textbox" || e.storyKind === "header-textbox"), I = Mw(b, a), y = e.terminator === He.paragraph ? ys({ ...e, cpStart: e.cpEnd - 1 }, e.terminator, i, r, x, T, { index: o.index })[0]?.state : void 0;
  return {
    id: At("para"),
    cpStart: e.cpStart,
    cpEnd: e.cpEnd,
    ...e.sourceRange ? { sourceRange: e.sourceRange } : {},
    terminator: e.terminator || "",
    paragraphMark: y && {
      revisionDeleted: y.revisionDeleted,
      revisionInserted: y.revisionInserted
    },
    storyKind: e.storyKind,
    text: pa(t),
    rawProperties: e.properties || [],
    styleId: c,
    styleName: kw(r.styles.get(c)?.name),
    paraProps: d,
    paraState: u,
    tableProps: w,
    tableState: m,
    segments: b,
    inlines: I
  };
}
function Ww(e) {
  for (const r of e) {
    r.cells.forEach((n, i) => {
      n.colIndex = i, n.colspan = 1, n.rowspan = 1, n.hidden = !1;
    });
    for (let n = 0; n < r.cells.length; n += 1) {
      const i = r.cells[n], a = i.meta?.merge || 0;
      if (a !== 1 && a > 1) {
        let o = n + 1;
        for (; o < r.cells.length && (r.cells[o].meta?.merge || 0) === 1; )
          r.cells[o].hidden = !0, i.colspan = (i.colspan || 1) + 1, o += 1;
        const s = r.cells[o - 1];
        if (i.meta && s?.meta && s !== i) {
          i.meta.rightBoundary = s.meta.rightBoundary, i.meta.leftBoundary != null && i.meta.rightBoundary != null && (i.meta.width = Math.max(0, i.meta.rightBoundary - i.meta.leftBoundary));
          const c = s.meta.borders?.right;
          c && (i.meta.borders = {
            ...i.meta.borders || {},
            right: c
          });
        }
      }
    }
  }
  for (let r = 0; r < e.length; r += 1) {
    const n = e[r];
    for (const i of n.cells) {
      if (i.hidden)
        continue;
      const a = i.meta?.vertMerge || 0;
      if (a !== 1 && a > 1) {
        let o = r + 1;
        for (; o < e.length; ) {
          let l = !0;
          for (let d = i.colIndex || 0; d < (i.colIndex || 0) + (i.colspan || 1); d += 1) {
            const u = e[o].cells[d];
            if (!u || (u.meta?.vertMerge || 0) !== 1) {
              l = !1;
              break;
            }
          }
          if (!l)
            break;
          for (let d = i.colIndex || 0; d < (i.colIndex || 0) + (i.colspan || 1); d += 1)
            e[o].cells[d].hidden = !0;
          i.rowspan = (i.rowspan || 1) + 1, o += 1;
        }
        const s = e[o - 1]?.cells[i.colIndex || 0], c = s?.meta?.borders?.bottom;
        i.meta && s?.meta && s !== i && c && (i.meta.borders = {
          ...i.meta.borders || {},
          bottom: c
        });
      }
    }
  }
  const t = Array.from(new Set(e.flatMap((r) => r.cells.flatMap((n) => {
    const i = n.meta?.leftBoundary, a = n.meta?.rightBoundary;
    return [i, a].filter((o) => o != null);
  })))).sort((r, n) => r - n);
  if (t.length > 1)
    for (const r of e)
      for (const n of r.cells) {
        if (!n.meta)
          continue;
        const i = t.indexOf(n.meta.leftBoundary ?? Number.NaN), a = t.indexOf(n.meta.rightBoundary ?? Number.NaN);
        i >= 0 && (n.colIndex = i), !n.hidden && i >= 0 && a > i && (n.colspan = a - i);
      }
}
function Nw(e) {
  const t = (r, n) => Object.prototype.hasOwnProperty.call(r, n) && (() => {
    const i = r[n];
    return !!(i?.nil || i?.borderType);
  })();
  e.forEach((r, n) => {
    r.cells.forEach((i) => {
      if (i.hidden || !i.meta)
        return;
      const a = { ...i.meta.borders || {} }, o = r.state.borders || {}, s = i.colIndex || 0, c = s + (i.colspan || 1), l = n + (i.rowspan || 1), d = (u, f) => {
        !t(a, u) && f && (a[u] = f);
      };
      d("top", n === 0 ? o.top : o.horizontalInside), d("bottom", l >= e.length ? o.bottom : o.horizontalInside), d("left", s === 0 ? o.left : o.verticalInside), d("right", c >= r.cells.length ? o.right : o.verticalInside), i.meta.borders = a;
    });
  });
}
function Ci(e) {
  return {
    type: "paragraph",
    id: e.id,
    styleId: e.styleId,
    styleName: e.styleName,
    paraState: e.paraState,
    inlines: e.inlines,
    text: e.text,
    paragraphMark: e.paragraphMark,
    storyKind: e.storyKind,
    ...e.sourceRange ? { sourceRange: e.sourceRange } : {}
  };
}
function Es(e) {
  const t = Da(e.tableState);
  if (!t.length)
    return "";
  const r = e.tableState, n = (i) => {
    const a = r.borders?.[i];
    return `${a?.borderType ?? ""}:${a?.lineWidth ?? ""}:${a?.nil ? 1 : 0}`;
  };
  return [
    t[0]?.leftBoundary ?? "",
    t[t.length - 1]?.rightBoundary ?? "",
    r.alignment ?? "",
    r.leftIndent ?? "",
    r.gapHalf ?? "",
    r.rtl ? 1 : 0,
    n("top"),
    n("left"),
    n("bottom"),
    n("right"),
    n("horizontalInside"),
    n("verticalInside")
  ].join("|");
}
function xs(e, t) {
  e.paraState.inTable = !0, e.paraState.itap = Math.max(t.paraState.itap || 1, e.paraState.itap || 0), e.tableState = t.tableState, e.tableProps = t.tableProps;
}
function Bw(e) {
  for (let t = 0; t < e.length; t += 1) {
    const r = e[t], n = Da(r.tableState).length;
    if (!r.paraState.tableRowEnd || !n)
      continue;
    r.paraState.inTable = !0, r.paraState.itap = Math.max(1, r.paraState.itap || 0);
    let i = n, a = t - 1;
    const o = [];
    for (; a >= 0 && i > 0; a -= 1) {
      const l = e[a];
      if (l.storyKind !== r.storyKind || l.sourceRange?.flowId !== r.sourceRange?.flowId || l.paraState.tableRowEnd || l.paraState.innerTableRowEnd)
        break;
      o.push(l), l.terminator === He.cellMark && (i -= 1);
    }
    if (i > 0)
      continue;
    if (o.some((l) => l.paraState.inTable || l.paraState.itap)) {
      for (const l of o)
        lc(l.paraState) || xs(l, r);
      continue;
    }
    let s = a;
    for (; s >= 0 && e[s].storyKind === r.storyKind && e[s].sourceRange?.flowId === r.sourceRange?.flowId && !e[s].paraState.tableRowEnd && !e[s].paraState.innerTableRowEnd && e[s].terminator !== He.cellMark; )
      s -= 1;
    const c = e[s];
    if (c?.paraState.tableRowEnd && c.storyKind === r.storyKind && c.sourceRange?.flowId === r.sourceRange?.flowId && Es(c) === Es(r))
      for (let l = s + 1; l <= a; l += 1)
        o.push(e[l]);
    o.forEach((l) => xs(l, r));
  }
}
function Vw(e, t) {
  const r = [], n = [], i = (s) => {
    s.cells.push({
      id: At("cell"),
      paragraphs: s.content.filter((c) => c.type === "paragraph"),
      blocks: s.content,
      meta: null
    }), s.content = [];
  }, a = (s, c = s.lastState) => {
    s.content.length && i(s);
    const l = Da(c);
    for (; s.cells.length < l.length; )
      i(s);
    s.cells.length || i(s), s.cells.forEach((d, u) => {
      d.meta = l[u] || { index: u };
    }), s.table.rows.push({
      id: At("row"),
      cells: s.cells,
      state: c,
      gridWidthTwips: l.length ? (l[l.length - 1].rightBoundary || 0) - (l[0].leftBoundary || 0) : 0
    }), s.cells = [];
  }, o = () => {
    const s = n.pop();
    (s.content.length || s.cells.length) && a(s);
    const c = s.table;
    Ww(c.rows), Nw(c.rows), c.state = c.rows[0]?.state || s.lastState, c.gridWidthTwips = c.rows.find((d) => d.gridWidthTwips)?.gridWidthTwips || 0;
    const l = n[n.length - 1];
    l ? l.content.push(c) : r.push(c);
  };
  for (const s of e) {
    const c = lc(s.paraState);
    if (n.length && (n[0].storyKind !== s.storyKind || n[0].flowId !== s.sourceRange?.flowId))
      for (; n.length; )
        o();
    for (; n.length && n[n.length - 1].table.depth > c; )
      o();
    if (!n.length && s.storyKind === "main" && t?.(r.length, s.cpStart), c <= 0) {
      r.push(Ci(s));
      continue;
    }
    let l = n[n.length - 1];
    if ((!l || l.table.depth < c) && (l = {
      table: { type: "table", id: At("table"), depth: c, rows: [], state: s.tableState, gridWidthTwips: 0 },
      cells: [],
      content: [],
      lastState: s.tableState,
      storyKind: s.storyKind,
      flowId: s.sourceRange?.flowId
    }, n.push(l)), l.lastState = s.tableState, c > 1 ? s.paraState.innerTableRowEnd : s.paraState.tableRowEnd) {
      (s.text || s.inlines.length) && l.content.push(Ci(s)), a(l, s.tableState);
      continue;
    }
    l.content.push(Ci(s)), (c > 1 ? s.paraState.innerTableCell : s.terminator === He.cellMark) && i(l);
  }
  for (; n.length; )
    o();
  return r;
}
function Uw(e, t = {}) {
  const r = [], n = Hg(e, t);
  r.push(...n.warnings || []);
  const i = n.getStream("/WordDocument");
  if (!i)
    throw new Error("Missing WordDocument stream");
  const a = nb(i);
  if (a)
    return a.warnings.unshift(...n.warnings || []), a;
  const o = a0(i);
  if (o.base.wIdent !== 42476 && Zr(r, `Unexpected FIB identifier: 0x${o.base.wIdent.toString(16)}`), o.base.fEncrypted)
    throw new Error("Encrypted .doc files are not supported yet");
  const s = n.getStream(o.base.fWhichTblStm ? "/1Table" : "/0Table");
  if (!s)
    throw new Error("Missing table stream");
  const c = n.getStream("/Data") || new Uint8Array(0), l = Zg(s, o.fibRgFcLcb), d = Jg(i, l), u = d.join(""), f = Rw(o, u.length), h = f.find((N) => N.kind === "main") || { kind: "main", cpStart: 0, cpEnd: u.length }, w = f.filter((N) => (N.kind === "textbox" || N.kind === "header-textbox") && pa(u.slice(N.cpStart, N.cpEnd)).replace(/[\r\u0007]/g, "").trim().length > 0), m = Aw(s, o.fibRgFcLcb), x = U0(s, o.fibRgFcLcb), T = Math.max(h.cpEnd, ...w.map((N) => N.cpEnd)), b = C0(i, s, o, l).filter((N) => N.cpStart < T).map((N) => ({ ...N, cpEnd: Math.min(N.cpEnd, T) })), I = R0(i, s, o, l, c).filter((N) => N.cpStart < T).map((N) => ({ ...N, cpEnd: Math.min(N.cpEnd, T) })), y = /* @__PURE__ */ new Set(), v = (N) => {
    for (const X of N) {
      if (!X.warning)
        continue;
      const Z = JSON.stringify(X.warning);
      y.has(Z) || (y.add(Z), r.push(X.warning));
    }
  };
  for (const N of m.styles.values())
    v(N.paraProps), v(N.charProps), v(N.tableProps);
  for (const N of [...b, ...I])
    v(N.properties);
  const F = u0(i, s, o, f, u, (N) => {
    let X = 0, Z = b.length - 1;
    for (; X <= Z; ) {
      const ye = X + Z >>> 1;
      b[ye].cpStart <= N ? X = ye + 1 : Z = ye - 1;
    }
    const re = Z >= 0 && b[Z].cpEnd > N ? b[Z] : void 0;
    return !!re && ar(re.properties).special;
  }, r), O = [];
  for (const N of [h, ...w]) {
    const X = (F?.frames || []).filter((me) => me.mapping === "mapped" && me.storyKind === N.kind && me.globalRange.start >= N.cpStart && me.globalRange.end <= N.cpEnd && me.globalRange.end > me.globalRange.start).sort((me, ie) => me.globalRange.start - ie.globalRange.start), Z = [...new Set(X.flatMap((me) => [me.globalRange.start, me.globalRange.end]))].sort((me, ie) => me - ie);
    let re = 0, ye = 0;
    for (const me of vs(N, u, I)) {
      for (; re < Z.length && Z[re] <= me.cpStart; )
        re++;
      const ie = [me.cpStart];
      for (; re < Z.length && Z[re] < me.cpEnd; )
        ie.push(Z[re++]);
      ie.push(me.cpEnd);
      for (let pe = 0; pe + 1 < ie.length; pe++) {
        const Xe = ie[pe], se = ie[pe + 1];
        for (; ye < X.length && X[ye].globalRange.end <= Xe; )
          ye++;
        const nt = X[ye], _e = nt && Xe >= nt.globalRange.start && se <= nt.globalRange.end ? nt.id : `${N.kind}-unmapped`;
        O.push({
          ...me,
          cpStart: Xe,
          cpEnd: se,
          terminator: u[se - 1] || "",
          ...F ? { sourceRange: {
            storyKind: N.kind,
            global: { start: Xe, end: se },
            story: { start: Xe - N.cpStart, end: se - N.cpStart },
            flowId: _e
          } } : {}
        });
      }
    }
  }
  w.length && Zr(r, "Recovered text from a legacy Word text-box story; text-box positioning is unavailable, so the content was linearized after the main story.", { code: "MSDOC_TEXTBOX_STORY_LINEARIZED", storyCount: w.length });
  const W = Ew(n), D = [], _ = /* @__PURE__ */ new Set(), g = Fw(c, W, D, _, /* @__PURE__ */ new Map(), t), L = { index: 0 }, U = O.flatMap((N) => {
    const X = Qg(i, l, d, N.cpStart, N.cpEnd), Z = N.terminator === He.paragraph || N.terminator === He.cellMark ? N.terminator : "", re = Z && X.endsWith(Z) ? X.slice(0, -1) : X, ye = pa(re), me = N.storyKind === "textbox" || N.storyKind === "header-textbox";
    return (re.includes(He.textBoxPlaceholder) || me) && !ye.trim() ? [] : [Ow({ ...N, terminator: Z }, re, m, x, b, g, L)];
  });
  Bw(U);
  const j = t.includePageGeometry ? F?.sections ?? ac(i, s, o.fibRgFcLcb, r) : [], Y = [];
  let Q = 0;
  const M = Vw(U, j.length ? (N, X) => {
    const Z = Q;
    for (; Q < j.length && j[Q].mainCpRange.start <= X; )
      Q++;
    Q > Z && Y.push({ blockIndex: N, section: j[Q - 1] });
  } : void 0);
  if (F) {
    const N = new Map(F.frames.map((ie) => [ie.id, ie])), X = (ie) => ie.type === "paragraph" ? new Set(ie.sourceRange?.flowId ? [ie.sourceRange.flowId] : []) : new Set(ie.rows.flatMap((pe) => pe.cells.flatMap((Xe) => (Xe.blocks || Xe.paragraphs).flatMap((se) => [...X(se)]))));
    for (const ie of M) {
      if (ie.type === "attachments")
        continue;
      const pe = X(ie);
      pe.size === 1 && N.get([...pe][0])?.contentBlockIds.push(ie.id);
    }
    const Z = /* @__PURE__ */ new Map(), re = /* @__PURE__ */ new Map(), ye = new Map(["main", "header"].map((ie) => {
      const pe = f.find((Xe) => Xe.kind === ie);
      return [ie, pe ? vs(pe, u, I) : []];
    })), me = new Map(U.map((ie) => [`${ie.cpStart}:${ie.cpEnd}`, ie]));
    for (const ie of F.frames) {
      const pe = ie.anchor;
      if (!pe || !f.find((xe) => xe.kind === pe.storyKind))
        continue;
      const se = ye.get(pe.storyKind) || [];
      let nt = 0, _e = se.length - 1;
      for (; nt <= _e; ) {
        const xe = nt + _e >>> 1;
        se[xe].cpStart <= pe.globalCp ? nt = xe + 1 : _e = xe - 1;
      }
      const Ve = _e >= 0 && se[_e].cpEnd > pe.globalCp ? se[_e] : void 0;
      if (!Ve)
        continue;
      pe.paragraphRange = { start: Ve.cpStart, end: Ve.cpEnd };
      const Le = me.get(`${Ve.cpStart}:${Ve.cpEnd}`);
      if (Le)
        pe.paragraphBlockId = Le.id;
      else if (pe.storyKind === "main") {
        const xe = `${Ve.cpStart}:${Ve.cpEnd}`;
        if (!re.has(xe)) {
          const et = Cc(Ve.properties || []), Ue = m.resolveStyle(Ve.styleId || 0), vt = Ve.cpEnd - 1;
          let Je = 0, le = b.length - 1;
          for (; Je <= le; ) {
            const q = Je + le >>> 1;
            b[q].cpStart <= vt ? Je = q + 1 : le = q - 1;
          }
          const ut = le >= 0 && b[le].cpEnd > vt ? b[le].properties : [], ue = ar(ut), A = ue.charStyleId != null ? m.resolveStyle(ue.charStyleId).charProps : [], B = ar(Yt(Ue.charProps, A, ut));
          fa(B, (q) => x.byIndex(q), m.header), re.set(xe, {
            globalRange: { start: Ve.cpStart, end: Ve.cpEnd },
            paraState: Aa(Yt(Ue.paraProps, et.para)),
            characterStyle: B
          });
        }
      }
      Z.set(`${pe.storyKind}:${Ve.cpStart}:${Ve.cpEnd}`, {
        storyKind: pe.storyKind,
        globalRange: pe.paragraphRange,
        ...Le ? { blockId: Le.id } : {}
      });
    }
    F.anchorParagraphs = [...Z.values()], re.size && (F.omittedAnchorParagraphs = [...re.values()]);
  }
  const z = Array.from(W.values()).filter((N) => N?.attachment && !_.has(N.entry.name)).map((N) => N.attachment);
  for (const N of z)
    D.push(N);
  return z.length && M.push({ type: "attachments", id: At("attachments"), items: z }), {
    kind: "msdoc",
    version: 1,
    ...F ? { textboxLayout: F } : {},
    ...Y.length ? { pageSections: Y } : {},
    warnings: r,
    meta: {
      fib: {
        wIdent: o.base.wIdent,
        nFib: o.base.nFib,
        fWhichTblStm: o.base.fWhichTblStm,
        fComplex: o.base.fComplex,
        fEncrypted: o.base.fEncrypted,
        ccpText: o.fibRgLw.ccpText
      },
      counts: {
        paragraphs: U.length,
        blocks: M.length,
        assets: D.length,
        styles: m.styles.size,
        fonts: x.fonts.length
      }
    },
    fonts: x.fonts,
    styles: Array.from(m.styles.values()).map((N) => ({
      istd: N.istd,
      name: N.name,
      type: N.stdfBase?.stk,
      basedOn: N.stdfBase?.istdBase,
      next: N.stdfBase?.istdNext
    })),
    blocks: M,
    assets: D
  };
}
const zw = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}\p{Script=Bopomofo}\u3000-\u303f\uff00-\uffef]/u, Gw = /[\p{Mark}\u200c\u200d]/u;
function Hw(e) {
  switch (e.toLowerCase().replace(/[ _-]/g, "")) {
    case "宋体":
    case "新宋体":
    case "simsun":
    case "nsimsun":
      return ["SimSun", "Songti SC", "Noto Serif CJK SC", "serif"];
    case "仿宋":
    case "仿宋gb2312":
    case "fangsong":
    case "fangsonggb2312":
      return ["FangSong", "STFangsong", "Songti SC", "Noto Serif CJK SC", "serif"];
    case "楷体":
    case "楷体gb2312":
    case "kaiti":
    case "kaitigb2312":
      return ["KaiTi", "STKaiti", "Kaiti SC", "Songti SC", "Noto Serif CJK SC", "serif"];
    case "黑体":
    case "simhei":
      return ["SimHei", "Heiti SC", "Noto Sans CJK SC", "sans-serif"];
    case "微软雅黑":
    case "microsoftyahei":
      return ["Microsoft YaHei", "PingFang SC", "Noto Sans CJK SC", "sans-serif"];
  }
  const t = e.normalize("NFKC").toLowerCase();
  if (/fangsong|仿宋/.test(t))
    return ["STFangsong", "Songti SC", "Noto Serif CJK SC", "serif"];
  if (/simsun|nsimsun|宋体|宋體|songti/.test(t))
    return ["Songti SC", "Songti TC", "Noto Serif CJK SC", "serif"];
  if (/kaiti|楷体|楷體/.test(t))
    return ["Kaiti SC", "STKaiti", "Noto Serif CJK SC", "serif"];
  if (/mingliu|細明體|新細明體/.test(t))
    return ["Songti TC", "Noto Serif CJK TC", "serif"];
  if (/mincho|明朝/.test(t))
    return ["Hiragino Mincho ProN", "Yu Mincho", "Noto Serif CJK JP", "serif"];
  if (/simhei|黑体|黑體|heiti|dengxian|等线|等線|yahei/.test(t))
    return ["PingFang SC", "Microsoft YaHei", "Noto Sans CJK SC", "sans-serif"];
}
function $w(e, t) {
  const r = t?.altName && t.altName !== e ? [t.altName] : [], n = Hw(e);
  if (n)
    return [...r, ...n];
  const i = {
    1: "serif",
    2: "sans-serif",
    3: "monospace",
    4: "cursive",
    5: "fantasy"
  }, a = (t?.ffid ?? 0) >>> 4 & 7;
  let o = i[a];
  if (!o && t?.panose?.[0] === 2) {
    const s = t.panose[1];
    t.panose[3] === 9 ? o = "monospace" : s >= 2 && s <= 10 ? o = "serif" : s >= 11 && s <= 15 && (o = "sans-serif");
  }
  return [...r, o ?? "sans-serif"];
}
function jw(e, t) {
  if (!e)
    return [];
  if (t.rtl && t.fontFamilyBi)
    return [{ text: e, fontFamily: t.fontFamilyBi }];
  const r = t.fontFamily, n = t.fontFamilyEastAsia || r, i = t.fontFamilyOther || r;
  if (n === r && i === r)
    return [{ text: e, fontFamily: r }];
  const a = [];
  for (const o of e) {
    const s = a[a.length - 1], c = s && Gw.test(o) ? s.fontFamily : zw.test(o) ? n : o.codePointAt(0) < 128 ? r : i;
    s && s.fontFamily === c ? s.text += o : a.push({ text: o, fontFamily: c });
  }
  return a;
}
const bt = (e) => Number.isInteger(e), br = (e) => e / 15, Sr = (e, t) => e.raw?.drawing?.properties.find((r) => r.id === t), rr = (e, t) => {
  const r = Sr(e, t);
  return r && !r.complex && !r.blip ? r.value : void 0;
};
function Xw(e) {
  if (!e.raw)
    return null;
  const t = Sr(e, 912), r = Sr(e, 914);
  for (const a of [t, r])
    if (a && (a.complex || a.blip || !bt(a.value) || a.value < 0 || a.value > 3))
      return null;
  const n = t?.value ?? e.raw.bx, i = r?.value ?? e.raw.by;
  return bt(n) && bt(i) && n >= 0 && n <= 2 && i >= 0 && i <= 2 ? { horizontal: n, vertical: i } : null;
}
function Kw(e) {
  const t = e.marginsTwips, r = e.pageWidthTwips, n = e.pageHeightTwips;
  return e.status !== "invalid" && !e.budgetExceeded && bt(r) && r > 0 && r <= 31680 && bt(n) && n > 0 && n <= 31680 && [t.left, t.right, t.top, t.bottom].every((i) => bt(i) && i >= 0 && i <= 31680) && t.left + t.right < r && t.top + t.bottom < n && (!t.gutter || t.gutter === 0) && (e.columnsMinusOne == null || bt(e.columnsMinusOne) && e.columnsMinusOne >= 0 && e.columnsMinusOne < 16) && (e.columnSpaceTwips == null || bt(e.columnSpaceTwips) && e.columnSpaceTwips >= 0) && (e.columnsMinusOne ?? 0) * (e.columnSpaceTwips ?? 0) < r - t.left - t.right;
}
function Zw(e) {
  const t = e.textboxLayout;
  if (!t || t.sections.length !== 1 || !Kw(t.sections[0]))
    return null;
  const r = t.sections[0], n = [], i = /* @__PURE__ */ new Set(), a = /* @__PURE__ */ new Map(), o = new Map(e.blocks.map((u) => [u.id, u]));
  if (o.size !== e.blocks.length)
    return null;
  const s = e.blocks.filter((u) => u.type === "paragraph" && u.storyKind === "main"), c = Math.min(...s.map((u) => u.sourceRange?.global.start ?? 1 / 0), ...t.anchorParagraphs.filter((u) => u.storyKind === "main").map((u) => u.globalRange.start)), l = /* @__PURE__ */ new Map();
  for (const u of t.frames)
    for (const f of u.contentBlockIds)
      l.set(f, (l.get(f) || 0) + 1);
  const d = (u) => s.some((f) => f.type === "paragraph" && (f.sourceRange?.global.start ?? 1 / 0) <= u && (f.paraState.pageBreakBefore || f.inlines.some((h) => h.type === "pageBreak")));
  for (const u of t.frames) {
    const f = (M) => {
      a.set(u.id, M);
    }, h = u.raw, w = h?.drawing, m = u.anchor;
    if (u.mapping !== "mapped" || !h || !w || !m || m.storyKind !== "main" || u.storyKind !== "textbox") {
      f("missing-or-invalid-main-story-anchor");
      continue;
    }
    if (u.chainCount !== 1 || w.parentShapeId != null || w.shapeType !== 202 || w.flags & 192 || u.reasons.some((M) => M !== "unverified-coordinate-semantics") || [4, 136].some((M) => Sr(u, M) && rr(u, M) !== 0)) {
      f("unsupported-shape-transform-or-text-flow");
      continue;
    }
    if (h.wrap !== 3) {
      f("unsupported-wrap-exclusion");
      continue;
    }
    const x = Xw(u);
    if (!x || [911, 913].some((M) => Sr(u, M) && rr(u, M) !== 0)) {
      f("unsupported-origin-or-alignment");
      continue;
    }
    if (!m.paragraphRange || !bt(m.globalCp) || m.globalCp < m.paragraphRange.start || m.globalCp >= m.paragraphRange.end || m.paragraphRange.start < r.mainCpRange.start || m.paragraphRange.end > r.mainCpRange.end) {
      f("anchor-outside-section");
      continue;
    }
    const T = x.horizontal === 2 && x.vertical === 2;
    if (T) {
      const M = m.paragraphBlockId ? o.get(m.paragraphBlockId) : void 0;
      if (M?.type !== "paragraph" || M.storyKind !== "main" || M.sourceRange?.global.start !== m.paragraphRange.start || M.sourceRange.global.end !== m.paragraphRange.end) {
        f("paragraph-position-unavailable");
        continue;
      }
      if (d(m.globalCp)) {
        f("page-position-unavailable");
        continue;
      }
    } else if (x.horizontal === 2 || x.vertical === 2 || m.paragraphRange.start !== c || d(m.globalCp)) {
      f("page-position-unavailable");
      continue;
    }
    const b = h.rectTwips;
    if (![b.left, b.top, b.right, b.bottom].every((M) => bt(M) && Math.abs(M) <= 2147483647) || b.right <= b.left || b.bottom <= b.top) {
      f("invalid-rectangle");
      continue;
    }
    const I = u.contentBlockIds.map((M) => o.get(M));
    if (I.some((M, z) => !M || l.get(u.contentBlockIds[z]) !== 1) || I.some((M) => M?.type === "paragraph" && M.sourceRange?.flowId !== u.id)) {
      f("incomplete-or-shared-content");
      continue;
    }
    const y = r.marginsTwips, v = b.left + (!T && x.horizontal === 0 ? y.left : 0), F = b.top + (!T && x.vertical === 0 ? y.top : 0), O = b.right - b.left, W = b.bottom - b.top;
    if (O > r.pageWidthTwips || W > r.pageHeightTwips) {
      f("unbounded-frame-extent");
      continue;
    }
    const D = (M, z) => {
      const N = Sr(u, M);
      return N && (N.complex || N.blip || !bt(N.value) || N.value > 2147483647) ? null : (N?.value ?? z) / 9525;
    }, _ = D(129, 91440), S = D(130, 45720), g = D(131, 91440), L = D(132, 45720);
    if ([_, S, g, L].some((M) => M == null || M < 0) || _ + g >= br(O) || S + L >= br(W)) {
      f("invalid-text-insets");
      continue;
    }
    const U = rr(u, 447), j = rr(u, 511), Y = U == null || !(U & 1048576) || !!(U & 16), Q = j == null || !(j & 524288) || !!(j & 8);
    n.push({
      frame: u,
      blocks: I,
      x: br(v),
      y: br(F),
      width: br(O),
      height: br(W),
      insets: { left: _, top: S, right: g, bottom: L },
      relativeTo: T ? "paragraph" : "page",
      belowText: h.belowText,
      order: w.fileOrder,
      ...Y ? { fill: rr(u, 385) ?? 16777215 } : {},
      ...Q ? { line: { color: rr(u, 448) ?? 0, width: (rr(u, 459) ?? 9525) / 9525 } } : {}
    });
    for (const M of I)
      i.add(M.id);
  }
  return n.length ? { section: r, placements: n, consumed: i, rejected: a } : null;
}
const ln = {
  1: "#000000",
  2: "#0000ff",
  3: "#00ffff",
  4: "#00ff00",
  5: "#ff00ff",
  6: "#ff0000",
  7: "#ffff00",
  8: "#ffffff",
  9: "#000080",
  10: "#008080",
  11: "#008000",
  12: "#800080",
  13: "#800000",
  14: "#808000",
  15: "#808080",
  16: "#c0c0c0"
};
function ct(e) {
  return Object.entries(e).filter(([, t]) => t != null && t !== "").map(([t, r]) => `${t}:${We(r)}`).join(";");
}
function Ss(e) {
  return `'${String(e ?? "").replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/[\n\r\f]/g, " ").replace(/[\u0000-\u001f\u007f-\u009f]/g, " ")}'`;
}
function Rc(e, t) {
  const r = $w(e, t.fonts.get(e));
  return [Ss(e), ...r.map((n, i) => i === r.length - 1 ? n : Ss(n))].join(",");
}
function Ir(e, t = "block") {
  const r = String(e ?? "").replace(/[\u0000-\u0020\u007f-\u009f]/g, "").trim();
  return r ? r.startsWith("#") ? r : t !== "allow" ? null : /^(?:https?:|mailto:|tel:)/i.test(r) ? r : r.startsWith("//") || r.includes("\\") ? null : /^(?:\/|\.\/|\.\.\/)/.test(r) && !r.startsWith("//") || !/^[a-z][a-z\d+.-]*:/i.test(r) ? r : null : null;
}
function $n(e, t) {
  if (!t)
    return e;
  const r = We(t);
  return t.startsWith("#") ? `<a class="msdoc-link" href="${r}">${e}</a>` : `<a class="msdoc-link" href="${r}" target="_blank" rel="noreferrer noopener">${e}</a>`;
}
function yr(e) {
  if (!e || e.nil)
    return null;
  const t = e.borderType;
  if (!t)
    return null;
  const r = Math.max(2, e.lineWidth || 0), n = t >= 64 ? r : r / 8, i = Math.max(1, Math.round(n * (96 / 72))), a = t === 3 ? "double" : t === 6 ? "dotted" : [7, 8, 9].includes(t) ? "dashed" : "solid", o = e.color, s = e.colorRef != null ? cn(e.colorRef) : ln[o || 1] || "#000000";
  return `${i}px ${a} ${s}`;
}
function cn(e) {
  if (e == null || e >>> 24 === 255)
    return "#000000";
  const t = e & 255, r = e >>> 8 & 255, n = e >>> 16 & 255;
  return `#${[t, r, n].map((i) => i.toString(16).padStart(2, "0")).join("")}`;
}
const Ps = {
  2: 5,
  3: 10,
  4: 20,
  5: 25,
  6: 30,
  7: 40,
  8: 50,
  9: 60,
  10: 70,
  11: 75,
  12: 80,
  13: 90
};
function qw(e, t, r) {
  const n = (o, s) => Number.parseInt(o.slice(s, s + 2), 16), i = Math.max(0, Math.min(100, r)) / 100;
  return `#${[1, 3, 5].map((o) => Math.round(n(e, o) * i + n(t, o) * (1 - i))).map((o) => o.toString(16).padStart(2, "0")).join("")}`;
}
function Yw(e) {
  if (!e || e.nil || e.auto || e.pattern === 0)
    return {};
  const t = e.foregroundColorRef != null ? cn(e.foregroundColorRef) : ln[e.foregroundColorIndex || 1] || "#000000", r = e.backgroundColorRef != null ? cn(e.backgroundColorRef) : ln[e.backgroundColorIndex || 8] || "#ffffff";
  if (e.pattern === 1)
    return { "background-color": t };
  if (Ps[e.pattern] != null)
    return { "background-color": qw(t, r, Ps[e.pattern]) };
  const n = e.pattern === 14 || e.pattern === 20 ? `repeating-linear-gradient(0deg,${t} 0 1px,transparent 1px 4px)` : e.pattern === 15 || e.pattern === 21 ? `repeating-linear-gradient(90deg,${t} 0 1px,transparent 1px 4px)` : e.pattern === 16 || e.pattern === 22 ? `repeating-linear-gradient(45deg,${t} 0 1px,transparent 1px 5px)` : e.pattern === 17 || e.pattern === 23 ? `repeating-linear-gradient(-45deg,${t} 0 1px,transparent 1px 5px)` : null;
  return n ? { "background-color": r, "background-image": n } : { "background-color": r };
}
function Mc(e) {
  const t = {
    "text-align": z0(e.alignment)
  }, r = Ge(e.spacingBefore), n = Ge(e.spacingAfter), i = Ge(e.leftIndent), a = Ge(e.rightIndent), o = Ge(e.firstLineIndent);
  if (r && (t["margin-top"] = `${r}px`), n && (t["margin-bottom"] = `${n}px`), i && (t["margin-left"] = `${i}px`), a && (t["margin-right"] = `${a}px`), o && (t["text-indent"] = `${o}px`), e.lineSpacing)
    if (e.lineSpacingRule === "exact" || e.lineSpacingRule === "atLeast")
      t["line-height"] = `${Ge(Math.abs(e.lineSpacing))}px`;
    else {
      const u = Math.abs(e.lineSpacing) / 240;
      t["line-height"] = u === 1 ? "normal" : String(u);
    }
  e.keepLines && (t["break-inside"] = "avoid"), e.keepNext && (t["break-after"] = "avoid"), e.pageBreakBefore && (t["break-before"] = "page"), e.rtlPara && (t.direction = "rtl");
  const s = yr(e.borders?.top), c = yr(e.borders?.right), l = yr(e.borders?.bottom), d = yr(e.borders?.left);
  return s && (t["border-top"] = s), c && (t["border-inline-end"] = c), l && (t["border-bottom"] = l), d && (t["border-inline-start"] = d), t;
}
function Jw(e) {
  const t = G0(e);
  if (!e || t === "none")
    return {};
  const r = { "text-decoration-line": "underline" };
  return t === "double" || t === "wavy-double" ? r["text-decoration-style"] = "double" : t.includes("dot") || t === "dotted-heavy" ? r["text-decoration-style"] = "dotted" : t.includes("dash") ? r["text-decoration-style"] = "dashed" : t.includes("wave") || t.includes("wavy") ? r["text-decoration-style"] = "wavy" : r["text-decoration-style"] = "solid", r;
}
function Fa(e, t) {
  const r = {};
  (e.bold || e.boldBi) && (r["font-weight"] = "700"), (e.italic || e.italicBi) && (r["font-style"] = "italic"), (e.strike || e.doubleStrike) && (r["text-decoration-line"] = `${r["text-decoration-line"] ? `${r["text-decoration-line"]} ` : ""}line-through`), Object.assign(r, Jw(e.underline)), e.fontSizeHalfPoints && (r["font-size"] = `${e.fontSizeHalfPoints / 2}pt`), e.fontFamily && (r["font-family"] = Rc(e.fontFamily, t)), e.colorIndex && ln[e.colorIndex] && (r.color = ln[e.colorIndex]);
  const n = typeof e.highlight == "number" ? e.highlight : e.highlight?.index;
  return n && sa[n] && (r["background-color"] = sa[n]), e.smallCaps && (r["font-variant-caps"] = "small-caps"), e.caps && (r["text-transform"] = "uppercase"), e.scale && e.scale !== 100 && (r.display = "inline-block", r.transform = `scaleX(${e.scale / 100})`, r["transform-origin"] = "left center"), e.positionHalfPoints > 0 && (r["vertical-align"] = "super"), e.positionHalfPoints < 0 && (r["vertical-align"] = "sub"), e.outline && (r["text-shadow"] = "0 0 0.02em currentColor"), (e.shadow || e.emboss || e.imprint) && (r["text-shadow"] = r["text-shadow"] ? `${r["text-shadow"]}, 0.06em 0.06em 0.08em rgba(0,0,0,.25)` : "0.06em 0.06em 0.08em rgba(0,0,0,.25)"), e.rtl && (r.direction = "rtl"), r;
}
function Qw(e, t) {
  if (t.reviewMode === "final" && e.style.revisionDeleted || t.reviewMode === "original" && e.style.revisionInserted)
    return "";
  const r = jw(e.text, e.style).map((l) => {
    const d = We(l.text);
    return !l.fontFamily || l.fontFamily === e.style.fontFamily ? d : `<span style="${ct({ "font-family": Rc(l.fontFamily, t) })}">${d}</span>`;
  }).join(""), n = Fa(e.style, t);
  n["white-space"] = "break-spaces";
  const i = t.reviewMode === "all" ? e.style.revisionDeleted ? "delete" : e.style.revisionInserted ? "insert" : null : null;
  i && (n.color = "#c62828", n["text-decoration-line"] = i === "delete" ? "line-through" : "underline");
  const a = ct(n), o = i === "delete" ? "del" : i === "insert" ? "ins" : "span", s = i ? ` data-msdoc-change="${i}"` : "", c = `<${o}${s}${a ? ` style="${a}"` : ""}>${r}</${o}>`;
  return $n(c, Ir(e.href, t.externalLinkPolicy));
}
function Oc(e) {
  const t = Ge(e.meta?.displayWidthTwips), r = Ge(e.meta?.displayHeightTwips);
  return {
    widthPx: t && t > 0 ? t : void 0,
    heightPx: r && r > 0 ? r : void 0
  };
}
function ev(e, t) {
  const { widthPx: r, heightPx: n } = Oc(t);
  !r && !n || (r && (e.width = `${r}px`), n && (e.height = `${n}px`));
}
const Wc = /^data:image\/(?:avif|bmp|gif|jpeg|png|webp|x-icon);base64,[a-z\d+/=]+$/i;
function tv(e) {
  try {
    const t = globalThis.Buffer;
    if (t)
      return t.from(e, "base64").toString("utf8");
    if (typeof atob != "function")
      return null;
    const r = atob(e), n = Uint8Array.from(r, (i) => i.charCodeAt(0));
    return new TextDecoder().decode(n);
  } catch {
    return null;
  }
}
function rv(e) {
  const t = /^data:image\/svg\+xml;base64,([a-z\d+/=]+)$/i.exec(e);
  if (!t || t[1].length > 8 * 1024 * 1024)
    return !1;
  const r = tv(t[1]);
  if (!r || !/^\s*<svg(?:\s|>)/i.test(r) || /<\/?(?:script|style|foreignObject|iframe|object|embed|form|link)\b/i.test(r) || /<!\s*(?:doctype|entity)\b/i.test(r) || /\son[a-z\d_-]+\s*=/i.test(r) || r.includes("\\") || r.includes("/*") || /@import\b/i.test(r) || /url\s*\(\s*(?!["']?#[A-Za-z0-9_.:-]+["']?\s*\))/i.test(r))
    return !1;
  for (const n of r.matchAll(/\s(?:href|xlink:href|src)\s*=\s*(["'])([\s\S]*?)\1/gi)) {
    const i = String(n[2] || "").replace(/[\u0000-\u0020\u007f-\u009f]/g, "");
    if (!/^#[A-Za-z0-9_.:-]+$/.test(i) && !Wc.test(i))
      return !1;
  }
  return !0;
}
function Ts(e, t, r = !1) {
  const n = String(e || "").replace(/[\u0000-\u0020\u007f-\u009f]/g, "").trim();
  return n ? Wc.test(n) || r && rv(n) || /^blob:/i.test(n) ? n : t !== "allow" ? null : /^https?:/i.test(n) ? n : n.startsWith("//") || n.startsWith("\\") ? null : !/^[a-z][a-z\d+.-]*:/i.test(n) && !n.startsWith("\\") ? n : null : null;
}
function Ca(e) {
  const t = String(e ?? "").trim();
  if (!t)
    return null;
  const r = /^data:([^;,]+);base64,([a-z\d+/=\s]+)$/i.exec(t);
  if (!r)
    return null;
  const n = r[1].trim().toLowerCase();
  return /^(?:text\/(?:html|javascript)|application\/(?:javascript|xhtml\+xml|xml)|image\/svg\+xml)$/.test(n) || n.endsWith("+xml") ? null : t;
}
function Is(e, t) {
  const r = Ca(e);
  if (r)
    return r;
  const n = Ir(e, t.externalLinkPolicy);
  return n && !n.startsWith("#") ? n : null;
}
function nv(e, t) {
  const r = e.asset.meta?.vectorConverted === !0, n = Ts(e.asset.sourceUrl, t.externalResourcePolicy, r) || Ts(e.asset.dataUrl, t.externalResourcePolicy, r), i = Fa(e.style, t), a = Oc(e.asset);
  if (a.widthPx || a.heightPx ? (ev(i, e.asset), i["max-width"] = "none", a.heightPx || (i.height = "auto")) : (i["max-width"] = "100%", i.height = "auto"), !n || e.asset.displayable === !1) {
    const s = Is(e.asset.dataUrl, t) || Is(e.asset.sourceUrl, t), c = We(String(e.asset.meta?.linkedPath || e.asset.mime || "image")), l = s ? `<a class="msdoc-attachment msdoc-image-fallback" href="${We(s)}" target="_blank" rel="noreferrer noopener">🖼 ${c}</a>` : `<span class="msdoc-image-fallback">🖼 ${c}</span>`;
    return $n(l, Ir(e.href, t.externalLinkPolicy));
  }
  const o = `<img class="msdoc-image" src="${We(n)}" alt="" style="${ct(i)}">`;
  return $n(o, Ir(e.href, t.externalLinkPolicy));
}
function iv(e, t) {
  const r = We(e.asset.name || "embedded-file"), n = Ca(e.asset.dataUrl), i = n ? `<a class="msdoc-attachment" href="${We(n)}" download="${r}">📎 ${r}</a>` : `<span class="msdoc-attachment">📎 ${r}</span>`, a = Ir(e.href, t.externalLinkPolicy);
  return a ? `<span class="msdoc-inline-group">${i}${$n("↗", a)}</span>` : i;
}
function av(e, t) {
  return e.map((r) => Ra(r.style, t) ? "" : r.type === "text" ? Qw(r, t) : r.type === "image" ? nv(r, t) : r.type === "attachment" ? iv(r, t) : r.type === "lineBreak" ? "<br>" : r.type === "pageBreak" ? '<span class="msdoc-page-break"></span>' : "").join("");
}
function Ra(e, t) {
  return !!(t.reviewMode === "final" && e?.revisionDeleted || t.reviewMode === "original" && e?.revisionInserted);
}
function Nc(e, t) {
  const r = [];
  for (const n of e) {
    const i = r[r.length - 1];
    i && i.storyKind === n.storyKind && Ra(i.paragraphMark, t) ? r[r.length - 1] = {
      ...n,
      inlines: [...i.inlines, ...n.inlines],
      text: i.text + n.text
    } : r.push(n);
  }
  return r;
}
function Bc(e, t, r = {}) {
  const n = r.inline ? "div" : "p", i = ct(Mc(e.paraState)), o = av(e.inlines || [], t) || "<br>", s = ["msdoc-paragraph"];
  return e.paraState.lineSpacingRule === "atLeast" && s.push("msdoc-line-at-least"), e.styleName && s.push(`msdoc-style-${rc(e.styleName)}`), `<${n} class="${s.join(" ")}"${i ? ` style="${i}"` : ""}>${o}</${n}>`;
}
function ov(e) {
  const t = {}, r = e.meta?.rightBoundary != null && e.meta?.leftBoundary != null ? e.meta.rightBoundary - e.meta.leftBoundary : e.meta?.width, n = Ge(r);
  n && (t.width = `${n}px`), e.meta?.noWrap && (t["white-space"] = "nowrap"), e.meta?.fitText && (t["text-align"] = "justify"), e.meta?.vertAlign != null && (t["vertical-align"] = H0(e.meta.vertAlign));
  const i = e.meta?.borders || {}, a = yr(i.all), o = (f) => Object.prototype.hasOwnProperty.call(i, f) ? yr(i[f]) : a, s = o("top"), c = o("right"), l = o("bottom"), d = o("left");
  s && (t["border-top"] = s), c && (t["border-inline-end"] = c), l && (t["border-bottom"] = l), d && (t["border-inline-start"] = d);
  const u = e.meta?.paddingTwips;
  return u?.top != null && (t["padding-top"] = `${Ge(u.top)}px`), u?.right != null && (t["padding-inline-end"] = `${Ge(u.right)}px`), u?.bottom != null && (t["padding-bottom"] = `${Ge(u.bottom)}px`), u?.left != null && (t["padding-inline-start"] = `${Ge(u.left)}px`), Object.assign(t, Yw(e.meta?.shading)), t;
}
function sv(e) {
  const t = {}, r = Ge(e.gridWidthTwips || e.state?.tableWidth?.wWidth);
  t.width = r ? `min(100%, ${r}px)` : "100%";
  const n = Ge(e.state?.leftIndent);
  e.state?.alignment === 1 ? (t["margin-inline-start"] = "auto", t["margin-inline-end"] = "auto") : e.state?.alignment === 2 ? (t["margin-inline-start"] = "auto", t["margin-inline-end"] = "0") : n && (t["margin-inline-start"] = `${n}px`), e.state?.rtl && (t.direction = "rtl");
  const i = e.rows.flatMap((a) => a.cells).reduce((a, o) => {
    const s = o.meta?.spacingTwips;
    return s ? {
      horizontal: Math.max(a.horizontal, s.left || 0, s.right || 0),
      vertical: Math.max(a.vertical, s.top || 0, s.bottom || 0)
    } : a;
  }, { horizontal: 0, vertical: 0 });
  return i.horizontal || i.vertical ? (t["border-collapse"] = "separate", t["border-spacing"] = `${Ge(i.horizontal)}px ${Ge(i.vertical)}px`) : t["border-collapse"] = "collapse", t["table-layout"] = "fixed", t;
}
function lv(e) {
  const t = /* @__PURE__ */ new Set();
  for (const i of e.rows)
    for (const a of i.cells) {
      const o = a.meta?.leftBoundary, s = a.meta?.rightBoundary;
      Number.isFinite(o) && Number.isFinite(s) && s > o && (t.add(o), t.add(s));
    }
  const r = [...t].sort((i, a) => i - a);
  if (r.length < 2)
    return "";
  const n = r[r.length - 1] - r[0];
  return `<colgroup>${r.slice(1).map((i, a) => `<col style="width:${(i - r[a]) * 100 / n}%">`).join("")}</colgroup>`;
}
function cv(e, t) {
  const r = [];
  let n = [];
  const i = (o) => e.meta?.textFlow === 5 ? `<div class="msdoc-cell-vertical" style="writing-mode:vertical-rl;text-orientation:upright;inline-size:max-content;block-size:max-content;margin:0 auto">${o}</div>` : o, a = () => {
    if (!n.length)
      return;
    const o = Nc(n, t).map((s) => Bc(s, t, { inline: !0 })).join("");
    o && r.push(i(o)), n = [];
  };
  for (const o of e.blocks ?? e.paragraphs)
    o.type === "paragraph" ? n.push(o) : (a(), r.push(Vc(o, t)));
  return a(), r.join("") || i('<div class="msdoc-paragraph"><br></div>');
}
function Vc(e, t) {
  const r = e.rows.map((n) => {
    const i = n.state?.rowHeight ? Ge(Math.abs(n.state.rowHeight)) : null, a = i ? ` style="height:${i}px"` : "", o = n.cells.filter((s) => !s.hidden).map((s) => {
      const c = [];
      (s.colspan ?? 1) > 1 && c.push(` colspan="${s.colspan}"`), (s.rowspan ?? 1) > 1 && c.push(` rowspan="${s.rowspan}"`);
      const l = ct(ov(s)), d = cv(s, t);
      return `<td class="msdoc-cell"${c.join("")}${l ? ` style="${l}"` : ""}>${d || '<div class="msdoc-paragraph"><br></div>'}</td>`;
    }).join("");
    return `<tr class="msdoc-row"${a}>${o}</tr>`;
  }).join("");
  return `<table class="msdoc-table msdoc-table-depth-${e.depth}" style="${ct(sv(e))}">${lv(e)}<tbody>${r}</tbody></table>`;
}
function dv(e) {
  return `<section class="msdoc-attachments"><div class="msdoc-attachments-title">Embedded attachments</div><ul>${e.items.map((r) => {
    const n = We(r.name || "embedded-file"), i = Ca(r.dataUrl);
    return `<li>${i ? `<a class="msdoc-attachment" href="${We(i)}" download="${n}">📎 ${n}</a>` : `<span class="msdoc-attachment">📎 ${n}</span>`}</li>`;
  }).join("")}</ul></section>`;
}
function uv() {
  return `
.msdoc-root{box-sizing:border-box;max-width:100%;padding:24px;background:#fff;color:#111;font:14px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}
.msdoc-root *{box-sizing:border-box}
.msdoc-paragraph{margin:0 0 8px;white-space:normal;word-break:break-word;overflow-wrap:anywhere}
.msdoc-line-at-least span,.msdoc-line-at-least ins,.msdoc-line-at-least del{line-height:normal}
.msdoc-paragraph:last-child{margin-bottom:0}
.msdoc-table{margin:12px 0;border-collapse:collapse;border-spacing:0;max-width:100%}
.msdoc-cell>.msdoc-table{margin-top:0;margin-bottom:0}
.msdoc-cell{padding:6px 8px;vertical-align:top;word-break:break-word;overflow-wrap:anywhere}
.msdoc-link{color:#1a73e8;text-decoration:none}
.msdoc-link:hover{text-decoration:underline}
.msdoc-image{display:inline-block;vertical-align:middle}
.msdoc-image-fallback{display:inline-flex;align-items:center;gap:6px}
.msdoc-attachment{display:inline-flex;align-items:center;gap:6px;padding:4px 8px;border:1px solid #d0d7de;border-radius:6px;background:#f6f8fa;color:#0969da;text-decoration:none}
.msdoc-attachments{margin-top:20px;padding-top:12px;border-top:1px solid #e5e7eb}
.msdoc-attachments-title{font-weight:600;margin-bottom:8px}
.msdoc-page-break{display:block;height:0;border-top:1px dashed #cbd5e1;margin:16px 0}
.msdoc-layout-page{position:relative;isolation:isolate;background:inherit;color:inherit;overflow:visible}
.msdoc-layout-body{line-height:normal}
.msdoc-layout-anchor{position:relative;display:flow-root}
.msdoc-layout-content{position:relative;z-index:var(--msdoc-body-layer)}
.msdoc-textbox{position:absolute;box-sizing:border-box;overflow:visible;line-height:normal}
.msdoc-textbox .msdoc-paragraph{overflow-wrap:break-word;word-break:normal}
`;
}
function pv(e, t = {}) {
  const r = t.css ?? uv(), n = {
    reviewMode: t.reviewMode ?? "all",
    externalLinkPolicy: t.externalLinkPolicy ?? "block",
    externalResourcePolicy: t.externalResourcePolicy ?? "block",
    fonts: new Map((e.fonts ?? []).flatMap((d) => [d.name, d.altName].filter(Boolean).map((u) => [u, d])))
  }, i = (d) => {
    const u = [];
    let f = [];
    const h = () => {
      u.push(...Nc(f, n).map((w) => Bc(w, n))), f = [];
    };
    for (const w of d) {
      if (w.type === "paragraph") {
        f.push(w);
        continue;
      }
      h(), w.type === "table" && u.push(Vc(w, n)), w.type === "attachments" && u.push(dv(w));
    }
    return h(), u.join("");
  }, o = e.blocks.some((d) => d.type === "paragraph" && d.storyKind === "main" && Ra(d.paragraphMark, n)) ? null : Zw(e);
  let s = i(e.blocks), c = e.warnings || [], l;
  if (o) {
    const d = o.section.pageWidthTwips / 15, u = o.section.pageHeightTwips / 15, f = o.section.marginsTwips, h = [...o.placements].sort((g, L) => g.order - L.order), w = h.length + 1, m = (g) => {
      const { frame: L, insets: U } = g, j = h.indexOf(g) + 1 + (g.belowText ? 0 : w), Y = {
        position: "absolute",
        left: `${g.x}px`,
        top: `${g.y}px`,
        width: `${g.width}px`,
        height: `${g.height}px`,
        padding: `${U.top}px ${U.right}px ${U.bottom}px ${U.left}px`,
        "z-index": j
      };
      return g.fill !== void 0 && (Y.background = cn(g.fill)), g.line && (Y.border = `${g.line.width}px solid ${cn(g.line.color)}`), `<div class="msdoc-textbox" data-msdoc-textbox="${We(L.id)}" data-msdoc-shape="${L.shapeId}" data-msdoc-origin="${g.relativeTo}" style="${ct(Y)}">${i(g.blocks)}</div>`;
    }, x = (o.section.columnsMinusOne ?? 0) + 1, T = (g) => {
      let L = g, U = !1;
      x > 1 && g.type === "paragraph" && g.storyKind === "main" && g.inlines[0]?.type === "text" && g.inlines[0].text.startsWith("") && (L = { ...g, inlines: [{ ...g.inlines[0], text: g.inlines[0].text.slice(1) }, ...g.inlines.slice(1)] }, U = !0);
      const j = h.filter((Y) => Y.relativeTo === "paragraph" && Y.frame.anchor?.paragraphBlockId === g.id);
      return `<div class="msdoc-layout-anchor"${U ? ' style="break-before:column"' : ""}>${j.map(m).join("")}<div class="msdoc-layout-content">${i([L])}</div></div>`;
    }, b = [...e.textboxLayout?.omittedAnchorParagraphs || []].sort((g, L) => g.globalRange.start - L.globalRange.start);
    let I = 0;
    const y = [], v = (g) => `<div class="msdoc-layout-anchor"><p class="msdoc-paragraph" style="${ct(Mc(g.paraState))}"><span style="${ct(Fa(g.characterStyle, n))}"><br></span></p></div>`;
    for (const g of e.blocks)
      if (!o.consumed.has(g.id)) {
        if (g.type === "paragraph" && g.storyKind === "main") {
          const L = g.sourceRange?.global.start ?? 1 / 0;
          for (; I < b.length && b[I].globalRange.end <= L; )
            y.push(v(b[I++]));
        }
        y.push(T(g));
      }
    for (; I < b.length; )
      y.push(v(b[I++]));
    const F = {};
    x > 1 && Object.assign(F, {
      "column-count": x,
      "column-gap": `${(o.section.columnSpaceTwips ?? 0) / 15}px`,
      "column-fill": "auto",
      height: `${(o.section.pageHeightTwips - f.top - f.bottom) / 15}px`
    });
    const O = ct({ width: `${d}px`, "min-height": `${u}px`, "--msdoc-body-layer": w }), W = ct({ padding: `${f.top / 15}px ${f.right / 15}px ${f.bottom / 15}px ${f.left / 15}px` });
    s = `<section class="msdoc-layout-page" data-msdoc-layout-page="0" style="${O}">${h.filter((g) => g.relativeTo === "page").sort((g, L) => g.frame.anchor.globalCp - L.frame.anchor.globalCp).map(m).join("")}<div class="msdoc-layout-body" style="${W}"><div style="${ct(F)}">${y.join("")}</div></div></section>`, l = [{ width: d, height: u, html: s }];
    const D = new Set(o.placements.map((g) => `${g.frame.storyKind}:${g.frame.textboxIndex}:${g.frame.shapeId}`)), _ = (g) => g.type === "paragraph" ? ["textbox", "header-textbox"].includes(g.storyKind || "") : g.type === "table" && g.rows.some((L) => L.cells.some((U) => (U.blocks || U.paragraphs).some(_))), S = e.blocks.some((g) => !o.consumed.has(g.id) && _(g));
    c = c.filter((g) => g.code === "MSDOC_TEXTBOX_POSITION_AMBIGUOUS" && D.has(`${g.storyKind}:${g.textboxIndex}:${g.shapeId}`) ? !1 : g.code !== "MSDOC_TEXTBOX_STORY_LINEARIZED" || S);
    for (const [g, L] of o.rejected) {
      const U = e.textboxLayout.frames.find((j) => j.id === g);
      U.mapping === "mapped" && U.contentBlockIds.length && c.push({
        code: "MSDOC_TEXTBOX_LAYOUT_UNSUPPORTED",
        message: `Textbox remains in readable story order: ${L}.`,
        reason: L,
        storyKind: U.storyKind,
        textboxIndex: U.textboxIndex,
        shapeId: U.shapeId
      });
    }
  }
  return {
    html: s,
    css: r,
    ...l ? { layoutPages: l } : {},
    warnings: c,
    meta: e.meta,
    assets: e.assets || [],
    parsed: e
  };
}
function As(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function fv(e, t) {
  var r = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
  if (Array.isArray(e) && (r == null || r === (typeof Symbol < "u" && [][Symbol.iterator]) || r === []["@@iterator"])) return e;
  if (r != null) {
    var n, i, a, o, s = [], c = !0, l = !1;
    try {
      if (a = (r = r.call(e)).next, t !== 0) for (; !(c = (n = a.call(r)).done) && (s.push(n.value), s.length !== t); c = !0) ;
    } catch (d) {
      l = !0, i = d;
    } finally {
      try {
        if (!c && r.return != null && (o = r.return(), Object(o) !== o)) return;
      } finally {
        if (l) throw i;
      }
    }
    return s;
  }
}
function mv() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function hv(e, t) {
  return fv(e, t) || gv(e, t) || mv();
}
function gv(e, t) {
  if (e) {
    if (typeof e == "string") return As(e, t);
    var r = {}.toString.call(e).slice(8, -1);
    return r === "Object" && e.constructor && (r = e.constructor.name), r === "Map" || r === "Set" ? Array.from(e) : r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r) ? As(e, t) : void 0;
  }
}
const Uc = Object.entries, bv = Object.keys, Ds = Object.setPrototypeOf, wv = Object.isFrozen, zc = Object.getPrototypeOf, Gc = Object.getOwnPropertyDescriptor;
let Oe = Object.freeze, Te = Object.seal, $t = Object.create, Hc = typeof Reflect < "u" && Reflect, jn = Hc.apply, ma = Hc.construct;
Oe || (Oe = function(t) {
  return t;
});
Te || (Te = function(t) {
  return t;
});
jn || (jn = function(t, r) {
  for (var n = arguments.length, i = new Array(n > 2 ? n - 2 : 0), a = 2; a < n; a++) i[a - 2] = arguments[a];
  return t.apply(r, i);
});
ma || (ma = function(t) {
  for (var r = arguments.length, n = new Array(r > 1 ? r - 1 : 0), i = 1; i < r; i++) n[i - 1] = arguments[i];
  return new t(...n);
});
const Ye = ve(Array.prototype.forEach), vv = ve(Array.prototype.lastIndexOf), ks = ve(Array.prototype.pop), Gr = ve(Array.prototype.push), _s = ve(Array.prototype.slice), yv = ve(Array.prototype.splice), Pr = Array.isArray, Ri = Ma(Set), Mi = ve(Set.prototype.add), Hr = ve(Set.prototype.has), Ev = ve(Set.prototype.delete), xv = Ma(Map), Ls = ve(Map.prototype.get), Fs = ve(Map.prototype.set), Rt = ve(String.prototype.toLowerCase), Oi = ve(String.prototype.toString), Sv = ve(String.prototype.match), $r = ve(String.prototype.replace), Wi = ve(String.prototype.indexOf), Pv = ve(String.prototype.trim), Tv = ve(Number.prototype.toString), Iv = ve(Boolean.prototype.toString), Cs = typeof BigInt > "u" ? null : ve(BigInt.prototype.toString), Rs = typeof Symbol > "u" ? null : ve(Symbol.prototype.toString), qe = ve(Object.prototype.hasOwnProperty), jr = ve(Object.prototype.toString), Av = RegExp.prototype.test, Me = function(t, r) {
  return t instanceof RegExp && (t.lastIndex = 0), jn(Av, t, [r]);
}, Tt = Ma(TypeError);
function ve(e) {
  return function(t) {
    for (var r = arguments.length, n = new Array(r > 1 ? r - 1 : 0), i = 1; i < r; i++) n[i - 1] = arguments[i];
    return jn(e, t, n);
  };
}
function Ma(e) {
  return function() {
    for (var t = arguments.length, r = new Array(t), n = 0; n < t; n++) r[n] = arguments[n];
    return ma(e, r);
  };
}
function de(e, t) {
  let r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : Rt;
  if (Ds && Ds(e, null), !Pr(t)) return e;
  let n = t.length;
  for (; n--; ) {
    let i = t[n];
    if (typeof i == "string") {
      const a = r(i);
      a !== i && (wv(t) || (t[n] = a), i = a);
    }
    e[i] = !0;
  }
  return e;
}
function Dv(e) {
  for (let t = 0; t < e.length; t++) qe(e, t) || (e[t] = null);
  return e;
}
function Xn(e) {
  const t = $t(null);
  for (const n of Uc(e)) {
    var r = hv(n, 2);
    const i = r[0], a = r[1];
    qe(e, i) && (Pr(a) ? t[i] = Dv(a) : a && typeof a == "object" && a.constructor === Object ? t[i] = Xn(a) : t[i] = a);
  }
  return t;
}
function Xr(e) {
  const t = $t(null), r = bv(e);
  let n = r.length;
  for (; n--; ) t[r[n]] = e[r[n]];
  return t;
}
function kv(e) {
  switch (typeof e) {
    case "string":
      return e;
    case "number":
      return Tv(e);
    case "boolean":
      return Iv(e);
    case "bigint":
      return Cs ? Cs(e) : "0";
    case "symbol":
      return Rs ? Rs(e) : "Symbol()";
    case "undefined":
      return jr(e);
    case "function":
    case "object": {
      if (e === null) return jr(e);
      const t = e, r = ot(t, "toString");
      if (typeof r == "function") {
        const n = r(t);
        return typeof n == "string" ? n : jr(n);
      }
      return jr(e);
    }
    default:
      return jr(e);
  }
}
function ot(e, t) {
  for (; e !== null; ) {
    const n = Gc(e, t);
    if (n) {
      if (n.get) return ve(n.get);
      if (typeof n.value == "function") return ve(n.value);
    }
    e = zc(e);
  }
  function r() {
    return null;
  }
  return r;
}
function _v(e, t) {
  for (; e !== null; ) {
    const r = Gc(e, t);
    if (r) return r.get ? ve(r.get) : null;
    e = zc(e);
  }
  return null;
}
function Lv(e) {
  if (!e) return !1;
  try {
    return Me(e, ""), !0;
  } catch {
    return !1;
  }
}
const Ms = Oe([
  "a",
  "abbr",
  "acronym",
  "address",
  "area",
  "article",
  "aside",
  "audio",
  "b",
  "bdi",
  "bdo",
  "big",
  "blink",
  "blockquote",
  "body",
  "br",
  "button",
  "canvas",
  "caption",
  "center",
  "cite",
  "code",
  "col",
  "colgroup",
  "content",
  "data",
  "datalist",
  "dd",
  "decorator",
  "del",
  "details",
  "dfn",
  "dialog",
  "dir",
  "div",
  "dl",
  "dt",
  "element",
  "em",
  "fieldset",
  "figcaption",
  "figure",
  "font",
  "footer",
  "form",
  "h1",
  "h2",
  "h3",
  "h4",
  "h5",
  "h6",
  "head",
  "header",
  "hgroup",
  "hr",
  "html",
  "i",
  "img",
  "input",
  "ins",
  "kbd",
  "label",
  "legend",
  "li",
  "main",
  "map",
  "mark",
  "marquee",
  "menu",
  "menuitem",
  "meter",
  "nav",
  "nobr",
  "ol",
  "optgroup",
  "option",
  "output",
  "p",
  "picture",
  "pre",
  "progress",
  "q",
  "rp",
  "rt",
  "ruby",
  "s",
  "samp",
  "search",
  "section",
  "select",
  "shadow",
  "slot",
  "small",
  "source",
  "spacer",
  "span",
  "strike",
  "strong",
  "style",
  "sub",
  "summary",
  "sup",
  "table",
  "tbody",
  "td",
  "template",
  "textarea",
  "tfoot",
  "th",
  "thead",
  "time",
  "tr",
  "track",
  "tt",
  "u",
  "ul",
  "var",
  "video",
  "wbr"
]), Ni = Oe([
  "svg",
  "a",
  "altglyph",
  "altglyphdef",
  "altglyphitem",
  "animatecolor",
  "animatemotion",
  "animatetransform",
  "circle",
  "clippath",
  "defs",
  "desc",
  "ellipse",
  "filter",
  "font",
  "g",
  "glyph",
  "glyphref",
  "hkern",
  "image",
  "line",
  "lineargradient",
  "marker",
  "mask",
  "metadata",
  "mpath",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "radialgradient",
  "rect",
  "stop",
  "style",
  "switch",
  "symbol",
  "text",
  "textpath",
  "title",
  "tref",
  "tspan",
  "view",
  "vkern"
]), Bi = Oe([
  "feBlend",
  "feColorMatrix",
  "feComponentTransfer",
  "feComposite",
  "feConvolveMatrix",
  "feDiffuseLighting",
  "feDisplacementMap",
  "feDistantLight",
  "feDropShadow",
  "feFlood",
  "feFuncA",
  "feFuncB",
  "feFuncG",
  "feFuncR",
  "feGaussianBlur",
  "feImage",
  "feMerge",
  "feMergeNode",
  "feMorphology",
  "feOffset",
  "fePointLight",
  "feSpecularLighting",
  "feSpotLight",
  "feTile",
  "feTurbulence"
]), Fv = Oe([
  "animate",
  "color-profile",
  "cursor",
  "discard",
  "font-face",
  "font-face-format",
  "font-face-name",
  "font-face-src",
  "font-face-uri",
  "foreignobject",
  "hatch",
  "hatchpath",
  "mesh",
  "meshgradient",
  "meshpatch",
  "meshrow",
  "missing-glyph",
  "script",
  "set",
  "solidcolor",
  "unknown",
  "use"
]), Vi = Oe([
  "math",
  "menclose",
  "merror",
  "mfenced",
  "mfrac",
  "mglyph",
  "mi",
  "mlabeledtr",
  "mmultiscripts",
  "mn",
  "mo",
  "mover",
  "mpadded",
  "mphantom",
  "mroot",
  "mrow",
  "ms",
  "mspace",
  "msqrt",
  "mstyle",
  "msub",
  "msup",
  "msubsup",
  "mtable",
  "mtd",
  "mtext",
  "mtr",
  "munder",
  "munderover",
  "mprescripts"
]), Cv = Oe([
  "maction",
  "maligngroup",
  "malignmark",
  "mlongdiv",
  "mscarries",
  "mscarry",
  "msgroup",
  "mstack",
  "msline",
  "msrow",
  "semantics",
  "annotation",
  "annotation-xml",
  "mprescripts",
  "none"
]), Os = Oe(["#text"]), Ws = Oe([
  "accept",
  "action",
  "align",
  "alt",
  "autocapitalize",
  "autocomplete",
  "autopictureinpicture",
  "autoplay",
  "background",
  "bgcolor",
  "border",
  "capture",
  "cellpadding",
  "cellspacing",
  "checked",
  "cite",
  "class",
  "clear",
  "color",
  "cols",
  "colspan",
  "command",
  "commandfor",
  "controls",
  "controlslist",
  "coords",
  "crossorigin",
  "datetime",
  "decoding",
  "default",
  "dir",
  "disabled",
  "disablepictureinpicture",
  "disableremoteplayback",
  "download",
  "draggable",
  "enctype",
  "enterkeyhint",
  "exportparts",
  "face",
  "for",
  "headers",
  "height",
  "hidden",
  "high",
  "href",
  "hreflang",
  "id",
  "inert",
  "inputmode",
  "integrity",
  "ismap",
  "kind",
  "label",
  "lang",
  "list",
  "loading",
  "loop",
  "low",
  "max",
  "maxlength",
  "media",
  "method",
  "min",
  "minlength",
  "multiple",
  "muted",
  "name",
  "nonce",
  "noshade",
  "novalidate",
  "nowrap",
  "open",
  "optimum",
  "part",
  "pattern",
  "placeholder",
  "playsinline",
  "popover",
  "popovertarget",
  "popovertargetaction",
  "poster",
  "preload",
  "pubdate",
  "radiogroup",
  "readonly",
  "rel",
  "required",
  "rev",
  "reversed",
  "role",
  "rows",
  "rowspan",
  "spellcheck",
  "scope",
  "selected",
  "shape",
  "size",
  "sizes",
  "slot",
  "span",
  "srclang",
  "start",
  "src",
  "srcset",
  "step",
  "style",
  "summary",
  "tabindex",
  "title",
  "translate",
  "type",
  "usemap",
  "valign",
  "value",
  "width",
  "wrap",
  "xmlns"
]), Ui = Oe([
  "accent-height",
  "accumulate",
  "additive",
  "alignment-baseline",
  "amplitude",
  "ascent",
  "attributename",
  "attributetype",
  "azimuth",
  "basefrequency",
  "baseline-shift",
  "begin",
  "bias",
  "by",
  "class",
  "clip",
  "clippathunits",
  "clip-path",
  "clip-rule",
  "color",
  "color-interpolation",
  "color-interpolation-filters",
  "color-profile",
  "color-rendering",
  "cx",
  "cy",
  "d",
  "dx",
  "dy",
  "diffuseconstant",
  "direction",
  "display",
  "divisor",
  "dominant-baseline",
  "dur",
  "edgemode",
  "elevation",
  "end",
  "exponent",
  "fill",
  "fill-opacity",
  "fill-rule",
  "filter",
  "filterunits",
  "flood-color",
  "flood-opacity",
  "font-family",
  "font-size",
  "font-size-adjust",
  "font-stretch",
  "font-style",
  "font-variant",
  "font-weight",
  "fx",
  "fy",
  "g1",
  "g2",
  "glyph-name",
  "glyphref",
  "gradientunits",
  "gradienttransform",
  "height",
  "href",
  "id",
  "image-rendering",
  "in",
  "in2",
  "intercept",
  "k",
  "k1",
  "k2",
  "k3",
  "k4",
  "kerning",
  "keypoints",
  "keysplines",
  "keytimes",
  "lang",
  "lengthadjust",
  "letter-spacing",
  "kernelmatrix",
  "kernelunitlength",
  "lighting-color",
  "local",
  "marker-end",
  "marker-mid",
  "marker-start",
  "markerheight",
  "markerunits",
  "markerwidth",
  "maskcontentunits",
  "maskunits",
  "max",
  "mask",
  "mask-type",
  "media",
  "method",
  "mode",
  "min",
  "name",
  "numoctaves",
  "offset",
  "operator",
  "opacity",
  "order",
  "orient",
  "orientation",
  "origin",
  "overflow",
  "paint-order",
  "path",
  "pathlength",
  "patterncontentunits",
  "patterntransform",
  "patternunits",
  "pointer-events",
  "points",
  "preservealpha",
  "preserveaspectratio",
  "primitiveunits",
  "r",
  "rx",
  "ry",
  "radius",
  "refx",
  "refy",
  "repeatcount",
  "repeatdur",
  "restart",
  "result",
  "rotate",
  "scale",
  "seed",
  "shape-rendering",
  "slope",
  "specularconstant",
  "specularexponent",
  "spreadmethod",
  "startoffset",
  "stddeviation",
  "stitchtiles",
  "stop-color",
  "stop-opacity",
  "stroke-dasharray",
  "stroke-dashoffset",
  "stroke-linecap",
  "stroke-linejoin",
  "stroke-miterlimit",
  "stroke-opacity",
  "stroke",
  "stroke-width",
  "style",
  "surfacescale",
  "systemlanguage",
  "tabindex",
  "tablevalues",
  "targetx",
  "targety",
  "transform",
  "transform-origin",
  "text-anchor",
  "text-decoration",
  "text-orientation",
  "text-rendering",
  "textlength",
  "type",
  "u1",
  "u2",
  "unicode",
  "values",
  "vector-effect",
  "viewbox",
  "visibility",
  "version",
  "vert-adv-y",
  "vert-origin-x",
  "vert-origin-y",
  "width",
  "word-spacing",
  "wrap",
  "writing-mode",
  "xchannelselector",
  "ychannelselector",
  "x",
  "x1",
  "x2",
  "xmlns",
  "y",
  "y1",
  "y2",
  "z",
  "zoomandpan"
]), Ns = Oe([
  "accent",
  "accentunder",
  "align",
  "bevelled",
  "close",
  "columnalign",
  "columnlines",
  "columnspacing",
  "columnspan",
  "denomalign",
  "depth",
  "dir",
  "display",
  "displaystyle",
  "encoding",
  "fence",
  "frame",
  "height",
  "href",
  "id",
  "largeop",
  "length",
  "linethickness",
  "lquote",
  "lspace",
  "mathbackground",
  "mathcolor",
  "mathsize",
  "mathvariant",
  "maxsize",
  "minsize",
  "movablelimits",
  "notation",
  "numalign",
  "open",
  "rowalign",
  "rowlines",
  "rowspacing",
  "rowspan",
  "rspace",
  "rquote",
  "scriptlevel",
  "scriptminsize",
  "scriptsizemultiplier",
  "selection",
  "separator",
  "separators",
  "stretchy",
  "subscriptshift",
  "supscriptshift",
  "symmetric",
  "voffset",
  "width",
  "xmlns"
]), kn = Oe([
  "xlink:href",
  "xml:id",
  "xlink:title",
  "xml:space",
  "xmlns:xlink"
]), Rv = Te(/{{[\w\W]*|^[\w\W]*}}/g), Mv = Te(/<%[\w\W]*|^[\w\W]*%>/g), Ov = Te(/\${[\w\W]*/g), Bs = Te(/{{|}}|\${|<%|%>/), Wv = Te(/[^\t\n\f\r ]/), Vs = Te(/\u0000/g), Nv = Te(/^data-[\-\w.\u00B7-\uFFFF]+$/), Bv = Te(/^aria-[\-\w]+$/), Us = Te(/^(?:(?:(?:f|ht)tps?|mailto|tel|callto|sms|cid|xmpp|matrix):|[^a-z]|[a-z+.\-]+(?:[^a-z+.\-:]|$))/i), Vv = Te(/^(?:\w+script|data):/i), Uv = Te(/[\u0000-\u0020\u00A0\u1680\u180E\u2000-\u2029\u205F\u3000]/g), zv = Te(/^html$/i), Gv = Te(/^[a-z][.\w]*(-[.\w]+)+$/i), zi = Te(/<[/\w!]/g), Hv = Te(/<[/\w]/g), $v = Te(/<[/\w]|^-?>|--!?>|<!-$/g), jv = Te(/<\/no(script|embed|frames)/i), zs = Te(/\/>/i), Xv = Te(/((--!?|])>)|<\/(style|script|title|xmp|textarea|noscript|iframe|noembed|noframes)/i), Kv = Te(/^[\r\n\t ]+/), we = {
  element: 1,
  text: 3,
  processingInstruction: 7,
  comment: 8,
  document: 9,
  documentFragment: 11
}, Zv = Oe(de({}, [
  "style",
  "script",
  "xmp",
  "iframe",
  "noembed",
  "noframes",
  "plaintext",
  "noscript"
])), qv = Oe(de({}, ["textarea", "title"])), Yv = Oe(de({}, [
  "area",
  "base",
  "basefont",
  "bgsound",
  "br",
  "col",
  "embed",
  "frame",
  "hr",
  "img",
  "input",
  "keygen",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr"
])), Jv = function() {
  return typeof window > "u" ? null : window;
}, Qv = function(t, r) {
  if (typeof t != "object" || typeof t.createPolicy != "function") return null;
  let n = null;
  const i = "data-tt-policy-suffix";
  r && r.hasAttribute(i) && (n = r.getAttribute(i));
  const a = "dompurify" + (n ? "#" + n : "");
  try {
    return t.createPolicy(a, {
      createHTML(o) {
        return o;
      },
      createScriptURL(o) {
        return o;
      }
    });
  } catch {
    return console.warn("TrustedTypes policy " + a + " could not be created."), null;
  }
}, Gs = function() {
  return {
    afterSanitizeAttributes: [],
    afterSanitizeElements: [],
    afterSanitizeShadowDOM: [],
    beforeSanitizeAttributes: [],
    beforeSanitizeElements: [],
    beforeSanitizeShadowDOM: [],
    uponSanitizeAttribute: [],
    uponSanitizeElement: [],
    uponSanitizeShadowNode: []
  };
}, zt = function(t, r, n, i) {
  return qe(t, r) && Pr(t[r]) ? de(i.base ? Xr(i.base) : {}, t[r], i.transform) : n;
}, Gi = function(t, r, n) {
  const i = qe(t, r) ? t[r] : void 0;
  return i && typeof i == "object" ? Xn(i) : n;
};
function $c() {
  let e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : Jv();
  const t = (V) => $c(V);
  if (t.version = "3.5.1", t.removed = [], !e || !e.document || e.document.nodeType !== we.document || !e.Element)
    return t.isSupported = !1, t;
  let r = e.document;
  const n = r, i = n.currentScript, a = e.HTMLTemplateElement, o = e.Node, s = e.Element, c = e.NodeFilter, l = e.DOMParser, d = e.MutationObserver, u = e.trustedTypes, f = s.prototype, h = ot(f, "remove"), w = ot(f, "removeChild"), m = ot(f, "removeAttributeNode"), x = ot(f, "nextSibling"), T = ot(f, "childNodes"), b = ot(f, "parentNode"), I = ot(f, "shadowRoot"), y = ot(f, "attributes"), v = o && o.prototype ? ot(o.prototype, "nodeType") : null, F = o && o.prototype ? ot(o.prototype, "nodeName") : null, O = o && o.prototype ? ot(o.prototype, "ownerDocument") : null, W = function(p) {
    return v ? v(p) : p.nodeType;
  }, D = function(p) {
    return F ? F(p) : p.nodeName;
  }, _ = _v(f, "namespaceURI"), S = function(p) {
    return _ ? _(p) : p.namespaceURI;
  }, g = function(p) {
    return W(p) === we.element ? y(p) : null;
  };
  if (typeof a == "function") {
    const V = r.createElement("template");
    V.content && V.content.ownerDocument && (r = V.content.ownerDocument);
  }
  let L, U = "", j, Y = !1, Q = 0;
  const M = function() {
    if (Q > 0) throw Tt('A configured TRUSTED_TYPES_POLICY callback (createHTML or createScriptURL) must not call DOMPurify.sanitize, as that causes infinite recursion. Do not pass a policy whose callbacks wrap DOMPurify as TRUSTED_TYPES_POLICY; see the "DOMPurify and Trusted Types" section of the README.');
  }, z = function(p) {
    M(), Q++;
    try {
      return L.createHTML(p);
    } finally {
      Q--;
    }
  }, N = function(p) {
    return L && ft ? z(p) : p;
  }, X = function(p) {
    M(), Q++;
    try {
      return L.createScriptURL(p);
    } finally {
      Q--;
    }
  }, Z = function() {
    return Y || (j = Qv(u, i), Y = !0), j;
  }, re = r, ye = re.implementation, me = re.createNodeIterator, ie = re.createDocumentFragment, pe = re.getElementsByTagName, Xe = n.importNode;
  let se = Gs();
  t.isSupported = typeof Uc == "function" && typeof b == "function" && ye && ye.createHTMLDocument !== void 0;
  const nt = Rv, _e = Mv, Ve = Ov, Le = Nv, xe = Bv, et = Vv, Ue = Uv, vt = Gv;
  let Je = Us, le = null;
  const ut = de({}, [
    ...Ms,
    ...Ni,
    ...Bi,
    ...Vi,
    ...Os
  ]);
  let ue = null;
  const A = de({}, [
    ...Ws,
    ...Ui,
    ...Ns,
    ...kn
  ]);
  let B = null, q = null, H = null;
  const ne = Object.seal($t(null, {
    tagCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    },
    attributeCheck: {
      writable: !0,
      configurable: !1,
      enumerable: !0,
      value: null
    }
  }));
  let he = !0, oe = !0, Se = !1, Ne = !0, Fe = !1, Ce = !0, ce = !1, Re = !1, Qe = null, Nt = null, Dt = !1, pt = !1, Ke = !1, ft = !1, Dr = !0, Be = !1;
  const yt = "user-content-";
  let Ie = !0, mt = !1, Pe = null, kt = null, Bt = !1, _t = null;
  const Oa = de({}, [
    "annotation-xml",
    "audio",
    "colgroup",
    "desc",
    "foreignobject",
    "head",
    "iframe",
    "math",
    "mi",
    "mn",
    "mo",
    "ms",
    "mtext",
    "noembed",
    "noframes",
    "noscript",
    "plaintext",
    "script",
    "selectedcontent",
    "style",
    "svg",
    "template",
    "thead",
    "title",
    "video",
    "xmp"
  ]);
  let Wa = null;
  const Na = de({}, [
    "audio",
    "video",
    "img",
    "source",
    "image",
    "track"
  ]);
  let Ba = null;
  const Va = de({}, [
    "alt",
    "class",
    "for",
    "id",
    "label",
    "name",
    "pattern",
    "placeholder",
    "role",
    "summary",
    "title",
    "value",
    "style",
    "xmlns"
  ]), pn = "http://www.w3.org/1998/Math/MathML", fn = "http://www.w3.org/2000/svg", ht = "http://www.w3.org/1999/xhtml";
  let dr = ht, oi = !1, Ua = null;
  const ed = de({}, [
    pn,
    fn,
    ht
  ], Oi), td = Oe(de({}, [
    "mi",
    "mo",
    "mn",
    "ms",
    "mtext"
  ]));
  let si = null;
  const rd = Oe(de({}, ["annotation-xml"]));
  let li = null;
  const nd = Oe($t(null)), id = de({}, [
    "title",
    "style",
    "font",
    "a",
    "script"
  ]);
  let ur = null;
  const ad = ["application/xhtml+xml", "text/html"], od = "text/html";
  let Ae = null, kr = null, mn = null;
  const sd = r.createElement("form"), za = function(p) {
    return p instanceof RegExp || p instanceof Function;
  }, hn = function() {
    let p = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    (!p || typeof p != "object") && (p = {}), p = Xn(p), ur = ad.indexOf(p.PARSER_MEDIA_TYPE) === -1 ? od : p.PARSER_MEDIA_TYPE, Ae = ur === "application/xhtml+xml" ? Oi : Rt, le = zt(p, "ALLOWED_TAGS", ut, { transform: Ae }), ue = zt(p, "ALLOWED_ATTR", A, { transform: Ae }), Ua = zt(p, "ALLOWED_NAMESPACES", ed, { transform: Oi }), Ba = zt(p, "ADD_URI_SAFE_ATTR", Va, {
      transform: Ae,
      base: Va
    }), Wa = zt(p, "ADD_DATA_URI_TAGS", Na, {
      transform: Ae,
      base: Na
    }), _t = zt(p, "FORBID_CONTENTS", Oa, { transform: Ae }), q = zt(p, "FORBID_TAGS", $t(null), { transform: Ae }), H = zt(p, "FORBID_ATTR", $t(null), { transform: Ae }), Bt = qe(p, "USE_PROFILES") ? p.USE_PROFILES && typeof p.USE_PROFILES == "object" ? Xn(p.USE_PROFILES) : p.USE_PROFILES : !1, he = p.ALLOW_ARIA_ATTR !== !1, oe = p.ALLOW_DATA_ATTR !== !1, Se = p.ALLOW_UNKNOWN_PROTOCOLS || !1, Ne = p.ALLOW_SELF_CLOSE_IN_ATTR !== !1, Fe = p.SAFE_FOR_TEMPLATES || !1, Ce = p.SAFE_FOR_XML !== !1, ce = p.WHOLE_DOCUMENT || !1, pt = p.RETURN_DOM || !1, Ke = p.RETURN_DOM_FRAGMENT || !1, ft = p.RETURN_TRUSTED_TYPE || !1, Dt = p.FORCE_BODY || !1, Dr = p.SANITIZE_DOM !== !1, Be = p.SANITIZE_NAMED_PROPS || !1, Ie = p.KEEP_CONTENT !== !1, mt = p.IN_PLACE || !1, Je = Lv(p.ALLOWED_URI_REGEXP) ? p.ALLOWED_URI_REGEXP : Us, dr = typeof p.NAMESPACE == "string" ? p.NAMESPACE : ht, si = Gi(p, "MATHML_TEXT_INTEGRATION_POINTS", td), li = Gi(p, "HTML_INTEGRATION_POINTS", rd);
    const E = Gi(p, "CUSTOM_ELEMENT_HANDLING", nd);
    if (B = $t(null), qe(E, "tagNameCheck") && za(E.tagNameCheck) && (B.tagNameCheck = E.tagNameCheck), qe(E, "attributeNameCheck") && za(E.attributeNameCheck) && (B.attributeNameCheck = E.attributeNameCheck), qe(E, "allowCustomizedBuiltInElements") && typeof E.allowCustomizedBuiltInElements == "boolean" && (B.allowCustomizedBuiltInElements = E.allowCustomizedBuiltInElements), Te(B), Fe && (oe = !1), Ke && (pt = !0), Bt && ((qe(p, "ALLOWED_TAGS") || qe(p, "ALLOWED_ATTR")) && typeof console < "u" && typeof console.warn == "function" && console.warn("DOMPurify: USE_PROFILES overrides ALLOWED_TAGS and ALLOWED_ATTR. Do not use these options together."), le = de({}, Os), ue = $t(null), Bt.html === !0 && (de(le, Ms), de(ue, Ws)), Bt.svg === !0 && (de(le, Ni), de(ue, Ui), de(ue, kn)), Bt.svgFilters === !0 && (de(le, Bi), de(ue, Ui), de(ue, kn)), Bt.mathMl === !0 && (de(le, Vi), de(ue, Ns), de(ue, kn))), ne.tagCheck = null, ne.attributeCheck = null, qe(p, "ADD_TAGS") && (typeof p.ADD_TAGS == "function" ? ne.tagCheck = p.ADD_TAGS : Pr(p.ADD_TAGS) && (le === ut && (le = Xr(le)), de(le, p.ADD_TAGS, Ae))), qe(p, "ADD_ATTR") && (typeof p.ADD_ATTR == "function" ? ne.attributeCheck = p.ADD_ATTR : Pr(p.ADD_ATTR) && (ue === A && (ue = Xr(ue)), de(ue, p.ADD_ATTR, Ae))), qe(p, "ADD_FORBID_CONTENTS") && Pr(p.ADD_FORBID_CONTENTS) && (_t === Oa && (_t = Xr(_t)), de(_t, p.ADD_FORBID_CONTENTS, Ae)), Ie && (le["#text"] = !0), ce && de(le, [
      "html",
      "head",
      "body"
    ]), le.table && (le.tbody = !0, delete q.tbody), p.TRUSTED_TYPES_POLICY) {
      if (typeof p.TRUSTED_TYPES_POLICY.createHTML != "function") throw Tt('TRUSTED_TYPES_POLICY configuration option must provide a "createHTML" hook.');
      if (typeof p.TRUSTED_TYPES_POLICY.createScriptURL != "function") throw Tt('TRUSTED_TYPES_POLICY configuration option must provide a "createScriptURL" hook.');
      const k = L;
      L = p.TRUSTED_TYPES_POLICY;
      try {
        U = z("");
      } catch (C) {
        throw L = k, C;
      }
    } else p.TRUSTED_TYPES_POLICY === null ? (L = void 0, U = "") : (L === void 0 && (L = Z()), L && typeof U == "string" && (U = z("")));
    kr = Oe(p);
  }, Ga = de({}, [
    ...Ni,
    ...Bi,
    ...Fv
  ]), Ha = de({}, [...Vi, ...Cv]), ld = function(p, E, k) {
    return E === ht ? p === "svg" : E === pn ? p === "svg" && (k === "annotation-xml" || si[k]) : !!Ga[p];
  }, cd = function(p, E, k) {
    return E === ht ? p === "math" : E === fn ? p === "math" && li[k] : !!Ha[p];
  }, dd = function(p, E, k) {
    return E === fn && !li[k] || E === pn && !si[k] ? !1 : !Ha[p] && (id[p] || !Ga[p]);
  }, ud = function(p) {
    const E = S(p), k = Rt(D(p)), C = b(p);
    let G = dr, K = "template";
    return C && W(C) === we.element && (G = S(C), K = Rt(D(C))), Ua[E] ? E === fn ? ld(k, G, K) : E === pn ? cd(k, G, K) : E === ht ? dd(k, G, K) : ur === "application/xhtml+xml" : !1;
  }, Vt = function(p) {
    Gr(t.removed, { element: p }), Ka(p);
    try {
      b(p).removeChild(p);
    } catch {
      if (h(p), !b(p)) throw Tt("a node selected for removal could not be detached from its tree and cannot be safely returned; refusing to sanitize in place");
    }
  }, $a = function(p, E, k) {
    try {
      m(p, E);
    } catch {
      try {
        p.removeAttribute(k);
      } catch {
      }
    }
  }, pd = function(p) {
    _r(p);
    const E = T(p);
    E && Ye(_s(E), (k) => {
      try {
        w(p, k);
      } catch {
      }
    }), W(p) === we.element && ci(p, !1);
  }, pr = function(p, E, k) {
    if (!k) try {
      k = E.getAttributeNode(p);
    } catch {
      k = null;
    }
    if (Gr(t.removed, {
      attribute: k || null,
      from: E
    }), k) $a(E, k, p);
    else try {
      E.removeAttribute(p);
    } catch {
    }
    if (p === "is")
      if (pt || Ke) try {
        Vt(E);
      } catch {
      }
      else try {
        E.setAttribute(p, "");
      } catch {
      }
  }, ci = function(p, E) {
    const k = y(p);
    if (k)
      for (let C = k.length - 1; C >= 0; --C) {
        const G = k[C], K = G && G.name;
        typeof K == "string" && !(E && ue[Ae(K)]) && $a(p, G, K);
      }
  }, di = function(p, E) {
    let k = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
    const C = [p];
    for (; C.length > 0; ) {
      const G = C.pop();
      if (E(G) === !1) continue;
      if (k && W(G) === we.element) {
        const J = I(G);
        fr(J) && C.push(J);
      }
      const K = T(G);
      if (K) for (let J = K.length - 1; J >= 0; --J) C.push(K[J]);
    }
  }, _r = function(p) {
    di(p, (E) => {
      W(E) === we.element && ci(E, !0);
    });
  }, ui = function(p) {
    const E = [];
    return di(p, (k) => {
      E.push(k);
    }, !0), E;
  }, fd = function(p) {
    let E = null;
    return d && Ye(p, (k) => {
      W(k) === we.element && Ae(D(k)) === "selectedcontent" && (E = E || new d(() => {
      }), E.observe(k, { childList: !0 }));
    }), E;
  }, md = function(p) {
    Ye(p.takeRecords(), (E) => {
      Ye(E.addedNodes, _r), Ye(E.removedNodes, _r);
    }), p.disconnect();
  }, hd = function(p, E) {
    const k = Ri();
    Ye(ui(p), (C) => {
      W(C) === we.element && Mi(k, C);
    }), Ye(E, (C) => {
      W(C) === we.element && !Hr(k, C) && ci(C, !0);
    });
  }, ja = function(p, E) {
    let k = !1;
    return Ye(t.removed, (C) => {
      C.element && (k = k || C.element === p, _r(C.element));
    }), hd(p, E), k;
  }, pi = function(p, E) {
    pd(p), ja(p, E);
  }, Xa = 8, gd = function(p, E) {
    const k = Pe;
    let C = null;
    const G = () => (C || (C = Ri(), Ye(E, (K) => {
      Mi(C, K);
    })), C);
    for (let K = 0; ; K++) {
      const J = ui(p), ge = [p];
      let Lt = !1;
      if (Ye(J, (xt) => {
        W(xt) === we.documentFragment ? Gr(ge, xt) : !Lt && !Hr(k, xt) && (Lt = Hr(G(), xt));
      }), !Lt) return;
      if (K >= Xa) throw Tt("the tree kept changing during in-place sanitization; refusing to return it");
      Ye(ge, (xt, St) => {
        bd(xt, St > 0, p, G());
      });
    }
  }, bd = function(p, E, k, C) {
    const G = gn(p);
    let K;
    for (; K = G.nextNode(); )
      !Hr(C, K) || Hr(Pe, K) || (E && Et(se.uponSanitizeShadowNode, K, null), hi(K, k));
  }, wd = function(p) {
    if (!Pe) return;
    Mi(Pe, p);
    const E = Ls(kt, p);
    if (E !== void 0) {
      if (E >= Xa) throw Tt("the tree kept changing during in-place sanitization; refusing to return it");
      Fs(kt, p, E + 1);
    }
  }, Ka = function(p) {
    Pe && (Ev(Pe, p), Ls(kt, p) === void 0 && Fs(kt, p, 0));
  }, Za = function(p, E) {
    return Ce ? p === "patchsrc" ? !0 : p === "for" && E !== "label" && E !== "output" : !1;
  }, vd = function(p) {
    Ce && di(p, (E) => {
      const k = W(E);
      if (k === we.processingInstruction || k === we.comment && Me(Hv, E.data)) {
        try {
          h(E);
        } catch {
        }
        return !1;
      }
      if (k === we.element) {
        const C = E, G = Ae(D(E));
        try {
          C.hasAttribute && C.hasAttribute("patchsrc") && C.removeAttribute("patchsrc"), C.hasAttribute && C.hasAttribute("for") && Za("for", G) && C.removeAttribute("for");
        } catch {
        }
      }
      return !0;
    });
  }, qa = function(p) {
    let E = null, k = null;
    if (Dt) p = "<remove></remove>" + p;
    else {
      const K = Sv(p, Kv);
      k = K && K[0];
    }
    ur === "application/xhtml+xml" && dr === ht && (p = '<html xmlns="http://www.w3.org/1999/xhtml"><head></head><body>' + p + "</body></html>");
    const C = L ? z(p) : p;
    if (dr === ht) try {
      E = new l().parseFromString(C, ur);
    } catch {
    }
    if (!E || !E.documentElement) {
      E = ye.createDocument(dr, "template", null);
      try {
        E.documentElement.innerHTML = oi ? U : C;
      } catch {
      }
    }
    const G = E.body || E.documentElement;
    return p && k && G.insertBefore(r.createTextNode(k), G.childNodes[0] || null), dr === ht ? pe.call(E, ce ? "html" : "body")[0] : ce ? E.documentElement : G;
  }, gn = function(p) {
    let E = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
    const k = O ? O(p) : p.ownerDocument;
    return me.call(k || p, p, (E ? 0 : c.SHOW_ELEMENT) | c.SHOW_COMMENT | c.SHOW_TEXT | c.SHOW_PROCESSING_INSTRUCTION | c.SHOW_CDATA_SECTION, null);
  }, bn = function(p) {
    return p = $r(p, nt, " "), p = $r(p, _e, " "), p = $r(p, Ve, " "), p;
  }, fi = function(p) {
    var E;
    mi(p);
    const k = (E = p.querySelectorAll) === null || E === void 0 ? void 0 : E.call(p, "template");
    k && Ye(k, (C) => {
      fr(C.content) && fi(C.content);
    });
  }, yd = "table,tbody,thead,tfoot,tr,colgroup", Ed = de({}, [
    "caption",
    "colgroup",
    "col",
    "thead",
    "tbody",
    "tfoot",
    "tr",
    "td",
    "th",
    "style",
    "script",
    "template"
  ]), xd = function(p) {
    var E;
    if (ur === "application/xhtml+xml") return;
    const k = (E = p.querySelectorAll) === null || E === void 0 ? void 0 : E.call(p, yd);
    !k || k.length === 0 || Ye(k, (C) => {
      Ye(_s(T(C)), (G) => {
        const K = W(G);
        if (!(K === we.text ? Me(Wv, G.data) : K === we.element && !Ed[Rt(D(G))])) return;
        let J = C;
        for (; J && Rt(D(J)) !== "table"; ) J = J === p ? null : b(J);
        const ge = J && J !== p ? b(J) : null;
        if (ge) try {
          ge.insertBefore(G, J);
        } catch {
        }
      });
    });
  }, mi = function(p) {
    xd(p), p.normalize();
    const E = gn(p, !0);
    let k = null, C = E.nextNode();
    for (; C; ) {
      let G = C.data;
      if (Me(Vs, G) && (G = $r(G, Vs, ""), C.data = G), Me(Bs, G) && (G = bn(G), C.data = G), G && W(C) === we.text) {
        if (k) {
          const K = k.data, J = K[K.length - 1] + G[0];
          Me(Bs, J) && (k.data = bn(K + G[0]));
        }
        k = C;
      }
      C = E.nextNode();
    }
  }, wn = function(p) {
    const E = F ? F(p) : null;
    return typeof E != "string" || Ae(E) !== "form" ? !1 : typeof p.nodeName != "string" || typeof p.textContent != "string" || typeof p.removeChild != "function" || p.attributes !== y(p) || typeof p.removeAttribute != "function" || typeof p.removeAttributeNode != "function" || typeof p.getAttributeNode != "function" || typeof p.setAttribute != "function" || typeof p.namespaceURI != "string" || typeof p.insertBefore != "function" || typeof p.hasChildNodes != "function" || p.nodeType !== v(p) || p.childNodes !== T(p);
  }, Ya = function(p) {
    if (!v || typeof p != "object" || p === null) return null;
    try {
      const E = v(p);
      return typeof E == "number" ? E : null;
    } catch {
      return null;
    }
  }, fr = function(p) {
    return Ya(p) === we.documentFragment;
  }, Lr = function(p) {
    return Ya(p) !== null;
  };
  function Et(V, p, E) {
    V.length !== 0 && Ye(V, (k) => {
      k.call(t, p, E, kr);
    });
  }
  const Sd = function(p, E) {
    const k = !!Yv[E], C = !!Zv[E];
    return !k && !C && !qv[E] || S(p) !== ht ? !1 : k ? p.hasChildNodes() : Lr(p.firstElementChild) ? !0 : C && typeof p.textContent == "string" && Me(zi, p.textContent);
  }, Pd = function(p, E, k, C) {
    return !!(Ce && k === we.element && !(E === "body" && b(p) === C) && p.hasChildNodes() && !Lr(p.firstElementChild) && Me(zi, p.textContent) && Me(zi, p.innerHTML) || Ce && k === we.element && Sd(p, E) || k === we.processingInstruction || Ce && k === we.comment && Me($v, p.data));
  }, vn = function(p, E) {
    if (p instanceof RegExp) return Me(p, E);
    if (p instanceof Function) {
      for (var k = arguments.length, C = new Array(k > 2 ? k - 2 : 0), G = 2; G < k; G++) C[G - 2] = arguments[G];
      return !!p(E, ...C);
    }
    return !1;
  }, Td = function(p, E, k) {
    if (!q[E] && eo(E) && vn(B.tagNameCheck, E)) return !1;
    if (Ie && !_t[E] && !_t[Rt(E)]) {
      const C = b(p), G = T(p);
      if (G && C && p !== k) {
        const K = G.length;
        for (let J = K - 1; J >= 0; --J) C.insertBefore(G[J], x(p));
      }
    }
    return Vt(p), !0;
  }, Ja = function(p, E, k, C) {
    return p.length === 0 ? E : E === k || E === C ? Xr(E) : E;
  }, Fr = function(p, E) {
    return p === E || b(p) !== null ? !1 : (mt && _r(p), Ka(p), !0);
  }, Id = function(p, E) {
    if (wd(p), Et(se.beforeSanitizeElements, p, null), Fr(p, E)) return !0;
    if (wn(p))
      return Vt(p), !0;
    const k = Ae(D(p)), C = W(p);
    if (le = Ja(se.uponSanitizeElement, le, ut, Qe), Et(se.uponSanitizeElement, p, {
      tagName: k,
      allowedTags: le
    }), Fr(p, E)) return !0;
    if (Pd(p, k, C, E))
      return Vt(p), !0;
    if ((q[k] || !(ne.tagCheck instanceof Function && ne.tagCheck(k)) && !le[k]) && Td(p, k, E)) return !0;
    if (C === we.element && !ud(p) || (k === "noscript" || k === "noembed" || k === "noframes") && Me(jv, p.innerHTML))
      return Vt(p), !0;
    if (Fe && C === we.text) {
      const G = p.textContent, K = bn(G);
      G !== K && (Gr(t.removed, { element: p.cloneNode() }), p.textContent = K);
    }
    return Et(se.afterSanitizeElements, p, null), Fr(p, E);
  }, Qa = function(p, E, k) {
    if (H[E] || Za(E, p) || Dr && (E === "id" || E === "name") && (k in r || k in sd)) return !1;
    const C = ue[E] || ne.attributeCheck instanceof Function && ne.attributeCheck(E, p);
    if (oe && Me(Le, E) || he && Me(xe, E)) return !0;
    if (!C) return eo(p) && vn(B.tagNameCheck, p) && vn(B.attributeNameCheck, E, p) || E === "is" && B.allowCustomizedBuiltInElements && vn(B.tagNameCheck, k);
    if (Ba[E]) return !0;
    const G = $r(k, Ue, "");
    return Me(Je, G) || (E === "src" || E === "xlink:href" || E === "href") && p !== "script" && Wi(k, "data:") === 0 && Wa[p] || Se && !Me(et, G) ? !0 : !k;
  }, Ad = de({}, [
    "annotation-xml",
    "color-profile",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-src",
    "font-face-uri",
    "missing-glyph"
  ]), eo = function(p) {
    return !Ad[Rt(p)] && Me(vt, p);
  }, Dd = function(p, E, k, C) {
    if (L && typeof u == "object" && typeof u.getAttributeType == "function" && !k) switch (u.getAttributeType(p, E)) {
      case "TrustedHTML":
        return z(C);
      case "TrustedScriptURL":
        return X(C);
    }
    return C;
  }, kd = function(p, E, k, C) {
    try {
      return k ? p.setAttributeNS(k, E, C) : p.setAttribute(E, C), wn(p) ? (Vt(p), !1) : !0;
    } catch {
      return pr(E, p), !1;
    }
  }, to = function(p, E) {
    return Ce && Me(Xv, E) ? !0 : Rt(p) === "attributename" && Wi(E, "href") !== -1;
  }, _d = function(p, E) {
    if (Et(se.beforeSanitizeAttributes, p, null), Fr(p, E)) return;
    const k = g(p);
    if (!k || wn(p)) return;
    ue = Ja(se.uponSanitizeAttribute, ue, A, Nt);
    const C = {
      attrName: "",
      attrValue: "",
      keepAttr: !0,
      allowedAttributes: ue,
      forceKeepAttr: void 0
    };
    let G = k.length;
    const K = Ae(D(p));
    for (; G--; ) {
      const J = k[G];
      if (!J) continue;
      const ge = J.name, Lt = J.namespaceURI, xt = J.value, St = Ae(ge), Qt = xt;
      let ze = ge === "value" ? Qt : Pv(Qt), Ze = !1;
      if (C.attrName = St, C.attrValue = ze, C.keepAttr = !0, C.forceKeepAttr = void 0, Et(se.uponSanitizeAttribute, p, C), ze = C.attrValue, Be && (St === "id" || St === "name") && Wi(ze, yt) !== 0 && (pr(ge, p, J), ze = yt + ze, Ze = !0), to(ge, ze)) {
        pr(ge, p, J);
        continue;
      }
      if (!C.forceKeepAttr) {
        if (!C.keepAttr) {
          pr(ge, p, J);
          continue;
        }
        if (!Ne && Me(zs, ze)) {
          pr(ge, p, J);
          continue;
        }
        if (Fe && (ze = bn(ze)), !Qa(K, St, ze)) {
          pr(ge, p, J);
          continue;
        }
        ze = Dd(K, St, Lt, ze), ze !== Qt && kd(p, ge, Lt, ze) && Ze && ks(t.removed);
      }
    }
    Et(se.afterSanitizeAttributes, p, null), Fr(p, E);
  }, hi = function(p, E) {
    Id(p, E), _d(p, E), fr(p.content) && gi(p.content);
  }, gi = function(p) {
    let E = null;
    const k = gn(p);
    for (Et(se.beforeSanitizeShadowDOM, p, null); E = k.nextNode(); )
      if (Et(se.uponSanitizeShadowNode, E, null), hi(E, p), W(E) === we.element) {
        const C = I(E);
        fr(C) && (bi(C), gi(C));
      }
    Fe && mi(p), Et(se.afterSanitizeShadowDOM, p, null);
  }, bi = function(p) {
    const E = [{
      node: p,
      shadow: null
    }];
    for (; E.length > 0; ) {
      const k = E.pop();
      if (k.shadow) {
        gi(k.shadow);
        continue;
      }
      const C = k.node, G = W(C) === we.element, K = T(C);
      if (K) for (let J = K.length - 1; J >= 0; --J) E.push({
        node: K[J],
        shadow: null
      });
      if (G) {
        const J = F ? F(C) : null;
        if (typeof J == "string" && Ae(J) === "template") {
          const ge = C.content;
          fr(ge) && E.push({
            node: ge,
            shadow: null
          });
        }
      }
      if (G) {
        const J = I(C);
        fr(J) && E.push({
          node: null,
          shadow: J
        }, {
          node: J,
          shadow: null
        });
      }
    }
  }, Ld = function(p) {
    let E = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {}, k = null, C = null, G = null, K = null;
    if (oi = !p, oi && (p = "<!-->"), typeof p != "string" && !Lr(p) && (p = kv(p), typeof p != "string"))
      throw Tt("dirty is not a string, aborting");
    if (!t.isSupported) return p;
    Re ? (le = Qe, ue = Nt) : hn(E), mn = kr, t.removed = [];
    const J = mt && typeof p != "string" && Lr(p);
    let ge = [];
    const Lt = Pe, xt = kt;
    if (J) {
      vd(p), ge = ui(p);
      const Ze = D(p);
      if (typeof Ze == "string") {
        const Cr = Ae(Ze);
        if (!le[Cr] || q[Cr])
          throw pi(p, ge), Tt("root node is forbidden and cannot be sanitized in-place");
      }
      if (wn(p))
        throw pi(p, ge), Tt("root node is clobbered and cannot be sanitized in-place");
      Pe = Ri(), kt = xv();
    } else if (Lr(p)) {
      k = qa("<!---->");
      const Ze = k.ownerDocument;
      C = Ze.importNode(p, !0);
      const Cr = C.nodeType === we.element && S(C) === ht;
      Cr && Ze.body && C.nodeName === "BODY" ? (Ze.documentElement.replaceChild(C, Ze.body), k = C) : Cr && C.nodeName === "HTML" ? (Ze.replaceChild(C, Ze.documentElement), k = C) : k.appendChild(C), bi(k);
    } else {
      if (!pt && !Fe && !ce && p.indexOf("<") === -1) return N(p);
      if (k = qa(p), !k) return pt ? null : ft ? U : "";
    }
    k && Dt && Vt(k.firstChild);
    const St = J ? p : k;
    let Qt = null;
    try {
      J && (Qt = fd(ge), bi(p));
      const Ze = gn(St);
      for (; G = Ze.nextNode(); ) hi(G, St);
      J && gd(p, ge);
    } catch (Ze) {
      throw J && pi(p, ge), Ze;
    } finally {
      Qt && md(Qt), Pe = Lt, kt = xt;
    }
    if (J) {
      if (ja(p, ge)) throw Tt("a node selected for removal could not be safely returned; refusing to sanitize in place");
      return Fe && fi(p), p;
    }
    if (pt) {
      if (Fe && fi(k), Ke)
        for (K = ie.call(k.ownerDocument); k.firstChild; ) K.appendChild(k.firstChild);
      else K = k;
      return (ue.shadowroot || ue.shadowrootmode) && (K = Xe.call(n, K, !0)), K;
    }
    Fe && mi(k);
    let ze = ce ? k.outerHTML : k.innerHTML;
    return ce && le["!doctype"] && k.ownerDocument && k.ownerDocument.doctype && k.ownerDocument.doctype.name && Me(zv, k.ownerDocument.doctype.name) && (ze = "<!DOCTYPE " + k.ownerDocument.doctype.name + `>
` + ze), N(ze);
  };
  return t.sanitize = function(V) {
    let p = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    const E = mn, k = le, C = ue, G = t.removed;
    mn = null;
    try {
      return Ld(V, p);
    } finally {
      mn = E, E && (Re || hn(E), le = k, ue = C, t.removed = G);
    }
  }, t.setConfig = function() {
    let V = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
    hn(V), Re = !0, Qe = le, Nt = ue;
  }, t.clearConfig = function() {
    kr = null, Re = !1, Qe = null, Nt = null, L = j, U = "";
  }, t.isValidAttribute = function(V, p, E) {
    kr || hn({});
    const k = Ae(V), C = Ae(p);
    return typeof E == "string" && (to(p, E) || !Ne && Me(zs, E)) ? !1 : Qa(k, C, E);
  }, t.addHook = function(V, p) {
    typeof p == "function" && qe(se, V) && Gr(se[V], p);
  }, t.removeHook = function(V, p) {
    if (qe(se, V)) {
      if (p !== void 0) {
        const E = vv(se[V], p);
        return E === -1 ? void 0 : yv(se[V], E, 1)[0];
      }
      return ks(se[V]);
    }
  }, t.removeHooks = function(V) {
    qe(se, V) && (se[V] = []);
  }, t.removeAllHooks = function() {
    se = Gs();
  }, t;
}
var ey = $c();
const Hs = /* @__PURE__ */ new WeakMap(), $s = /* @__PURE__ */ new WeakMap(), ty = (e) => {
  const t = Hs.get(e);
  if (t)
    return t;
  const r = ey(e);
  return r.isSupported ? (Hs.set(e, r), r) : null;
}, ry = (e) => {
  const t = $s.get(e);
  if (t)
    return t;
  const r = e.trustedTypes;
  if (!r?.createPolicy)
    return null;
  try {
    const n = r.createPolicy("file-viewer-document-sanitizer", {
      createHTML: (i) => i,
      createScriptURL: (i) => i
    });
    return $s.set(e, n), n;
  } catch {
    return null;
  }
};
function jc(e, t, r) {
  const n = ty(t);
  if (!n)
    return null;
  const i = ry(t);
  try {
    return n.sanitize(e, {
      ...r,
      ...i ? { TRUSTED_TYPES_POLICY: i } : {}
    });
  } catch {
    return null;
  }
}
async function ny(e) {
  if (e instanceof ArrayBuffer)
    return e;
  if (ArrayBuffer.isView(e)) {
    const t = new Uint8Array(e.byteLength);
    return t.set(new Uint8Array(e.buffer, e.byteOffset, e.byteLength)), t.buffer;
  }
  if (typeof Blob < "u" && e instanceof Blob)
    return await e.arrayBuffer();
  if (typeof e == "string") {
    const t = await fetch(e);
    if (!t.ok)
      throw new Error(`Failed to fetch document: ${t.status}`);
    return await t.arrayBuffer();
  }
  throw new TypeError("Unsupported input type");
}
function wE(e, t) {
  const r = jc(e, t, {
    RETURN_DOM_FRAGMENT: !0,
    USE_PROFILES: { html: !0 },
    FORBID_TAGS: ["base", "embed", "form", "iframe", "object", "script", "style", "template"],
    FORBID_ATTR: ["action", "formaction", "srcdoc"]
  });
  if (r?.nodeType === 11)
    return r;
  const n = t.document.createDocumentFragment();
  return n.append(t.document.createTextNode(e)), n;
}
async function vE(e, t = {}) {
  const r = await ny(e);
  if (t.workerClient)
    return t.workerClient.parseToHtml(r, {
      parseOptions: t.parseOptions || {},
      renderOptions: t.renderOptions || {}
    });
  const n = Uw(r, t.parseOptions || {});
  return pv(n, t.renderOptions || {});
}
const Xc = (e) => e.trim().replace(/[\u0000-\u0020\u007f-\u009f]/g, ""), iy = (e) => {
  var t, r;
  return (r = (t = Xc(e).match(/^([a-z][a-z0-9+.-]*):/i)) === null || t === void 0 ? void 0 : t[1]) === null || r === void 0 ? void 0 : r.toLowerCase();
}, ay = (e) => {
  const t = String(e ?? "").trim().match(/^\\l\s+(?:"([^"]+)"|([^\s"]+))\s*$/i);
  if (!t)
    return null;
  const r = (t[1] || t[2] || "").trim();
  return /^[A-Za-z_][A-Za-z0-9_]{0,39}$/.test(r) ? `#${r}` : null;
}, Kc = (e, t = "block") => {
  const r = ay(e);
  return Ir(r || e, t);
}, js = (e, t = "block") => {
  const r = Xc(e);
  if (r.startsWith("#") || /^data:image\/(?:png|gif|jpe?g|webp);base64,/i.test(r))
    return r;
  const n = iy(r);
  return n === "blob" ? r : t !== "allow" ? null : n === "http" || n === "https" || !n && !r.startsWith("//") && !r.includes("\\") ? r : null;
}, oy = (e) => e.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\\([0-9a-f]{1,6})\s?/gi, (t, r) => {
  const n = Number.parseInt(r, 16);
  return n > 0 && n <= 1114111 ? String.fromCodePoint(n) : "";
}).replace(/\\([^\r\n\f])/g, "$1"), sy = (e) => !/(?:expression\s*\(|(?:url|src|image|image-set|cross-fade)\s*\(|@import|behavior\s*:|-moz-binding)/i.test(oy(e)), ly = (e) => ["image", "use"].includes(e.localName.toLowerCase()), yE = (e, t, r, n = "block") => {
  const i = Kc(r.url(), n);
  if (!i) {
    const o = e.createElement("span");
    return o.dataset.fileViewerBlockedLink = "true", o.setAttribute("aria-disabled", "true"), { element: o, content: o };
  }
  const a = t();
  return a.setAttribute("href", i), (a.getAttribute("target") || "").toLowerCase() === "_blank" && a.setAttribute("rel", "noopener noreferrer"), { element: a, content: a };
}, cy = (e, t) => {
  const r = e.createDocumentFragment();
  return r.append(e.createTextNode(t)), r;
}, Zc = (e, t, r, n = {}) => {
  const i = () => cy(e, r), a = e.defaultView;
  if (!a)
    return i();
  const o = jc(t, a, {
    RETURN_DOM_FRAGMENT: !0,
    USE_PROFILES: { html: !0, svg: !0, svgFilters: !0 },
    ADD_ATTR: ["target"],
    FORBID_TAGS: [
      "base",
      "embed",
      "foreignObject",
      "form",
      "iframe",
      "object",
      "script",
      "style",
      "template"
    ],
    FORBID_ATTR: ["action", "formaction", "srcdoc"]
  });
  return o?.nodeType !== 11 ? i() : (o.querySelectorAll("*").forEach((s) => {
    var c, l, d;
    for (const u of Array.from(s.attributes))
      if (/^on/i.test(u.name))
        s.removeAttribute(u.name);
      else if (u.name.toLowerCase() === "style" && !sy(u.value))
        s.removeAttribute(u.name);
      else if (/^(?:href|xlink:href)$/i.test(u.name)) {
        const f = ly(s) ? js(u.value, (c = n.externalResourcePolicy) !== null && c !== void 0 ? c : "block") : Kc(u.value, (l = n.externalLinkPolicy) !== null && l !== void 0 ? l : "block");
        f ? s.setAttribute(u.name, f) : s.removeAttribute(u.name);
      } else if (/^src$/i.test(u.name)) {
        const f = js(u.value, (d = n.externalResourcePolicy) !== null && d !== void 0 ? d : "block");
        f ? s.setAttribute(u.name, f) : s.removeAttribute(u.name);
      } else (/^(?:background|poster|srcset)$/i.test(u.name) || /^ping$/i.test(u.name)) && s.removeAttribute(u.name);
    s instanceof a.HTMLAnchorElement && ((s.getAttribute("href") || "").startsWith("#") ? s.removeAttribute("target") : (s.getAttribute("target") || "").toLowerCase() === "_blank" && s.setAttribute("rel", "noopener noreferrer"));
  }), o);
}, EE = (e, t, r = {}) => Zc(e, t.outerHTML, t.textContent || "", r), xE = (e, t, r = {}) => {
  const n = e.createElement("div");
  return n.append(Zc(e, t, t, r)), n.innerHTML;
}, dy = [208, 207, 17, 224, 161, 177, 26, 225], uy = "http://schemas.microsoft.com/office/word/2003/wordml", Xs = String.raw`A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF` + String.raw`\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F` + String.raw`\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\u{10000}-\u{EFFFF}`, ha = String.raw`[${Xs}][${Xs}.0-9\u00B7\u0300-\u036F\u203F-\u2040-]*`, py = new RegExp(String.raw`^<(?:(${ha}):)?wordDocument(?=[\t\n\r />])`, "u");
function qc(e) {
  let t = e.charCodeAt(0) === 65279 ? 1 : 0;
  for (; t <= e.length; ) {
    for (; t < e.length && /\s/.test(e[t]); )
      t++;
    const r = e.startsWith("<?", t) ? "?>" : e.startsWith("<!--", t) ? "-->" : null;
    if (!r)
      return e.slice(t);
    const n = e.indexOf(r, t + 2);
    if (n < 0)
      return null;
    t = n + r.length;
  }
  return "";
}
function fy(e) {
  const t = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
  return e.replace(/&(#x[0-9a-fA-F]+|#[0-9]+|amp|lt|gt|quot|apos);/g, (r, n) => {
    if (!n.startsWith("#"))
      return t[n];
    const i = n.startsWith("#x") ? Number.parseInt(n.slice(2), 16) : Number.parseInt(n.slice(1), 10);
    return i > 0 && i <= 1114111 && !(i >= 55296 && i <= 57343) ? String.fromCodePoint(i) : r;
  });
}
function my(e) {
  var t;
  const r = py.exec(e);
  if (!r)
    return !1;
  const n = /* @__PURE__ */ new Map(), i = new RegExp(String.raw`(?:${ha}:)?${ha}`, "uy");
  let a = r[0].length;
  for (; a < e.length; ) {
    const o = a;
    for (; a < e.length && /[\t\n\r ]/.test(e[a]); )
      a++;
    if (e[a] === ">" || e.startsWith("/>", a))
      return fy(n.get(r[1] ? "xmlns:" + r[1] : "xmlns") || "") === uy;
    if (a === o)
      return !1;
    i.lastIndex = a;
    const s = (t = i.exec(e)) === null || t === void 0 ? void 0 : t[0];
    if (!s || n.has(s))
      return !1;
    for (a = i.lastIndex; a < e.length && /[\t\n\r ]/.test(e[a]); )
      a++;
    if (e[a++] !== "=")
      return !1;
    for (; a < e.length && /[\t\n\r ]/.test(e[a]); )
      a++;
    const c = e[a++];
    if (c !== '"' && c !== "'")
      return !1;
    const l = e.indexOf(c, a);
    if (l < 0 || e.slice(a, l).includes("<"))
      return !1;
    n.set(s, e.slice(a, l)), a = l + 1;
  }
  return !1;
}
function hy(e) {
  var t, r;
  const n = new Uint8Array(e), i = n[0] === 255 && n[1] === 254 || n[0] === 60 && n[1] === 0, a = n[0] === 254 && n[1] === 255 || n[0] === 0 && n[1] === 60, o = n[0] === 239 && n[1] === 187 && n[2] === 191, s = i ? "utf-16le" : a ? "utf-16be" : o ? "utf-8" : null;
  try {
    const c = new TextDecoder(s || "windows-1252").decode(n.subarray(0, 1024)), l = (t = /^<\?xml\s[^?]*\?>/.exec(c)) === null || t === void 0 ? void 0 : t[0], d = l && ((r = /\sencoding\s*=\s*(["'])([A-Za-z][A-Za-z0-9._-]*)\1/.exec(l)) === null || r === void 0 ? void 0 : r[2]), u = qc(new TextDecoder(s || d || "utf-8").decode(n));
    return u !== null && my(u);
  } catch {
    return !1;
  }
}
function gy(e) {
  const t = new Uint8Array(e);
  if (t[0] === 80 && t[1] === 75)
    return "openxml";
  if (!t.length || dy.every((s, c) => t[c] === s))
    return "binary";
  const r = e.slice(0, Math.min(e.byteLength, 65536));
  if (hl(new Uint8Array(r)).encoding.startsWith("utf-16") && e.byteLength % 2 !== 0)
    return "binary";
  if (hy(r))
    return "wordml";
  let i;
  try {
    i = qp(r).text;
  } catch {
    return "binary";
  }
  const a = qc(i);
  return a === null ? "binary" : /^(?:<!doctype\s+html\b|<html\b|<head\b|<body\b)/i.test(a) ? "html" : /^[<{]/.test(a) || /[\u0000-\u0008\u000b\u000e-\u001f\u007f]/.test(i) || (i.match(/\uFFFD/g) || []).length > Math.max(1, i.length * 0.01) ? "binary" : "text";
}
const Yc = [
  "office-word-openxml",
  "office-word-binary",
  "open-document"
], Jc = wt.filter((e) => Yc.includes(e.id));
if (Jc.length !== Yc.length)
  throw new Error("@file-viewer/renderer-word could not locate the shared Word renderer definitions.");
const by = Jc, wy = (e, t, r, n) => Qc(e, t, r, n), Qc = (e, t, r, n) => {
  const i = gy(e);
  return i === "html" || i === "text" ? import("./wordText-EXmcQmIv.js").then(({ renderWordText: a }) => a(e, t, i, n)) : i === "wordml" ? Promise.all([import("./wordMl-o71EN3mb.js"), import("./wordDocx-vTLZuz1M.js")]).then(async ([{ convertWordMlToDocx: a }, { default: o }]) => o(await a(e, t), t, n)) : i === "openxml" ? import("./wordDocx-vTLZuz1M.js").then(({ default: a }) => a(e, t, n, r)) : import("./wordDoc-De57exFc.js").then(({ default: a }) => a(e, t, n));
}, vy = (e, t, r, n) => import("./openDocument-Dt_CpLN2.js").then(({ default: i }) => i(e, t, r, n)), SE = {
  id: "file-viewer-renderer-word",
  label: "Flyfish File Viewer Word renderer",
  definitions: by,
  handlers: [
    {
      rendererId: "office-word-openxml",
      handler: wy
    },
    {
      rendererId: "office-word-binary",
      handler: Qc
    },
    {
      rendererId: "open-document",
      handler: vy
    }
  ]
};
export {
  Ql as $,
  cm as A,
  yf as B,
  om as C,
  wt as D,
  sm as E,
  yE as F,
  EE as G,
  bE as H,
  tt as I,
  Ta as J,
  Sa as K,
  Xl as L,
  Fy as M,
  Ty as N,
  ec as O,
  zy as P,
  Vy as Q,
  Uy as R,
  yg as S,
  pE as T,
  uE as U,
  wr as V,
  pm as W,
  mm as X,
  Al as Y,
  Bn as Z,
  qi as _,
  My as a,
  vg as a0,
  eE as a1,
  hl as a2,
  Cy as a3,
  Ry as a4,
  Xi as a5,
  If as a6,
  _y as a7,
  Zp as a8,
  sf as a9,
  va as aA,
  or as aB,
  _o as aC,
  So as aD,
  jy as aE,
  Ky as aF,
  lE as aG,
  Ly as aH,
  ef as aI,
  aE as aJ,
  at as aK,
  Uh as aL,
  sE as aM,
  fE as aN,
  Dy as aO,
  dE as aP,
  Py as aQ,
  iE as aR,
  th as aS,
  Gy as aT,
  Sy as aU,
  Jl as aa,
  cE as ab,
  Ef as ac,
  xy as ad,
  ky as ae,
  mE as af,
  nE as ag,
  Kh as ah,
  _n as ai,
  Ey as aj,
  tE as ak,
  SE as al,
  gE as am,
  Fh as an,
  Zh as ao,
  oE as ap,
  on as aq,
  Kn as ar,
  Lg as as,
  Jn as at,
  Hy as au,
  Xy as av,
  $y as aw,
  Zy as ax,
  xi as ay,
  rE as az,
  Wy as b,
  km as c,
  tm as d,
  qp as e,
  xE as f,
  uv as g,
  dl as h,
  hE as i,
  Iy as j,
  Ay as k,
  Js as l,
  Ny as m,
  mg as n,
  By as o,
  ey as p,
  Jy as q,
  yy as r,
  Qy as s,
  Yy as t,
  Oy as u,
  vr as v,
  Pl as w,
  qy as x,
  vE as y,
  wE as z
};
