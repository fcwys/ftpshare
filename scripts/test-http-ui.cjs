'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '../app/src/main/assets/http/app.js'), 'utf8').replace(/\r\n/g, '\n');

test('media viewer queues image and video thumbnails when list thumbnails are disabled', () => {
  const node = tagName => ({
    tagName, dataset: {}, style: {}, children: [], isConnected: true,
    append(...items) { for (const item of items) this.children.push(...(item.tagName === 'fragment' ? item.children : [item])); },
    replaceChildren() { this.children = []; }, setAttribute() {}
  });
  for (const enabled of [false, true]) {
    const strip = node('div');
    const context = vm.createContext({
      user: { thumbnails: enabled }, window: {}, scope: 'test', filmstripSizes: new Map(), filmstripCurrent: null,
      previewItems: [{ name: 'photo.jpg' }, { name: 'clip.mp4' }], previewAspects: new WeakMap(),
      document: { createElement: node, createDocumentFragment: () => node('fragment') },
      $: () => strip, requestAnimationFrame() {}, fullPath: file => file.name,
      extensionOf: file => file.toUpperCase().split('.').pop(),
      mediaKind: file => file.name.endsWith('.mp4') ? 'video' : 'image'
    });
    vm.runInContext(source.slice(source.indexOf('function thumbnailUrl('), source.indexOf('function entryDownloadUrl(')), context);
    vm.runInContext(source.slice(source.indexOf('function renderFilmstrip('), source.indexOf('function downloadPreview(')), context);
    vm.runInContext('renderFilmstrip()', context);
    assert.equal(strip.children.length, 2);
    for (const [index, button] of strip.children.entries()) {
      const image = button.children[0];
      assert.equal(image.tagName, 'img');
      const url = new URL(image.dataset.thumbnail, 'http://localhost');
      assert.equal(url.pathname, '/api/thumbnail');
      assert.equal(url.searchParams.get('path'), index === 0 ? 'photo.jpg' : 'clip.mp4');
      assert.equal(url.searchParams.get('size'), '160');
      assert.equal(image._queued, true);
    }
    assert.equal(strip.children[1].children[1].className, 'strip-badge');
  }
});

test('access errors use the selected language', () => {
  const context = vm.createContext({ language: 'zh-CN' });
  vm.runInContext(source.slice(source.indexOf('const ENGLISH ='), source.indexOf('function applyLanguage(')), context);
  for (const [language, authentication, denied] of [
    ['zh-CN', '身份验证失败', '拒绝访问'], ['en', 'Authentication failed', 'Access denied']
  ]) {
    context.language = language;
    assert.equal(vm.runInContext("t('Authentication failed')", context), authentication);
    assert.equal(vm.runInContext("t('Access denied')", context), denied);
  }
});

test('file type and HTTP disconnect labels use the updated wording', () => {
  const html = fs.readFileSync(path.join(__dirname, '../app/src/main/assets/http/index.html'), 'utf8');
  assert.equal((html.match(/data-i18n="类型">类型</g) || []).length, 2);
  assert.equal(html.includes('种类'), false);
  assert.equal(html.includes('data-i18n="与手机的连接已断开，请检查HTTP服务是否已经启动">与手机的连接已断开，请检查HTTP服务是否已经启动</span>'), true);
  assert.equal(html.includes('检查文件共享是否已经启动'), false);
  const context = vm.createContext({ language: 'en' });
  vm.runInContext(source.slice(source.indexOf('const ENGLISH ='), source.indexOf('function applyLanguage(')), context);
  assert.equal(vm.runInContext("t('类型')", context), 'Type');
  assert.equal(vm.runInContext("t('与手机的连接已断开，请检查HTTP服务是否已经启动')", context), 'Connection to the phone was lost. Check that the HTTP service is running.');
  assert.equal(vm.runInContext("t('种类')", context), '种类');
});

test('each permission controls its own menus for every permission combination', () => {
  const nodes = new Map();
  const node = () => ({ classList: { add() {}, toggle() {} } });
  const context = vm.createContext({
    user: {}, selected: new Set(['file']), selectedFiles: () => [{ directory: false }],
    clipboard: { kind: 'cut', items: [{ directory: false }] },
    favorites: [], current: '', mode: 'list', sort: 'name', direction: 'asc', showHidden: false,
    themePreference: 'auto', language: 'zh-CN', t: value => value, setChecked() {}, setMenuLabel() {},
    $$: () => [], $: id => { if (!nodes.has(id)) nodes.set(id, node()); return nodes.get(id); }
  });
  vm.runInContext(source.slice(source.indexOf('function can(permission)'), source.indexOf('/* 排序渲染 */')), context);
  for (let mask = 0; mask < 32; mask++) {
    const user = context.user = { download: !!(mask & 1), upload: !!(mask & 2), delete: !!(mask & 4), rename: !!(mask & 8), createDirectory: !!(mask & 16) };
    vm.runInContext('updateMenuStates()', context);
    for (const prefix of ['context', 'toolbar']) {
      assert.equal(nodes.get(prefix + '-rename').disabled, !user.rename);
      assert.equal(nodes.get(prefix + '-cut').disabled, !user.rename);
      assert.equal(nodes.get(prefix + '-copy').disabled, !(user.download && user.upload));
    }
    assert.equal(nodes.get('context-delete').disabled, !user.delete);
    assert.equal(nodes.get('create-button').disabled, !user.createDirectory);
    assert.equal(nodes.get('choose-files').disabled, !user.upload);
    assert.equal(nodes.get('choose-folder').disabled, !(user.upload && user.createDirectory));
    assert.equal(nodes.get('toolbar-paste').disabled, !user.rename);
    assert.equal(vm.runInContext("canTransfer('copy', [{ directory: true }])", context), user.download && user.upload && user.createDirectory);
  }
  context.user = { upload: true };
  assert.equal(vm.runInContext("can('download')", context), false);
  assert.equal(vm.runInContext("can('delete')", context), false);
});

test('opening a folder remains allowed without download permission', () => {
  const opened = [], messages = [];
  const context = vm.createContext({
    can: () => false, fullPath: file => file.name, navigate: path => opened.push(path),
    toast: message => messages.push(message), t: message => message
  });
  vm.runInContext(source.slice(source.indexOf('function openFile('), source.indexOf('function selectedFiles(')), context);
  vm.runInContext("openFile({ name: 'folder', directory: true }); openFile({ name: 'file' })", context);
  assert.deepEqual(opened, ['folder']);
  assert.deepEqual(messages, ['拒绝访问']);
});

test('folder uploads require create-directory permission before any transfer', async () => {
  const messages = [];
  const context = vm.createContext({
    user: { upload: true, createDirectory: false }, uploading: false, current: '',
    t: message => message, toast: message => messages.push(message)
  });
  vm.runInContext(source.slice(source.indexOf('async function upload('), source.indexOf("$('cancel-upload').onclick")), context);
  await vm.runInContext("upload([{ path: 'folder', directory: true }])", context);
  await vm.runInContext("upload([{ path: 'folder/file', file: { size: 1 } }])", context);
  assert.deepEqual(messages, ['拒绝访问', '拒绝访问']);
  assert.equal(context.uploading, false);
});

test('menus hide trailing separators when the last action is hidden', () => {
  const favorite = { tagName: 'BUTTON', hidden: true, nextElementSibling: null };
  const trailing = { tagName: 'HR', nextElementSibling: favorite };
  const separator = { tagName: 'HR', nextElementSibling: { tagName: 'BUTTON', hidden: false } };
  const menu = { hidden: true, querySelectorAll: () => [separator, trailing] };
  const context = vm.createContext({ closeMenus() {}, positionMenu() {}, menu });
  vm.runInContext(source.slice(source.indexOf('function openMenu('), source.indexOf('function openMenu(') + source.slice(source.indexOf('function openMenu(')).indexOf('\n}\n') + 3), context);
  vm.runInContext('openMenu(menu, 0, 0, null)', context);
  assert.equal(trailing.hidden, true);
  assert.equal(separator.hidden, false);
  favorite.hidden = false;
  vm.runInContext('openMenu(menu, 0, 0, null)', context);
  assert.equal(trailing.hidden, false);
});

for (const scenario of ['unchanged', 'navigated', 'navigation pending', 'searching', 'failed after navigation', 'cancelled after navigation', 'destination folder', 'destination root', 'destination folder after navigation']) {
  test('upload completion preserves view when ' + scenario, async () => {
    let finish, entered;
    const started = new Promise(resolve => { entered = resolve; });
    const transfer = new Promise((resolve, reject) => { finish = { resolve, reject }; });
    const loads = [], nodes = new Map();
    let invalidated = 0, savedPath;
    const context = vm.createContext({
      uploading: false, abortUpload: false, activeXHR: null, user: { upload: true },
      current: 'uploads', loadId: 1, searchMode: false,
      $: id => { if (!nodes.has(id)) nodes.set(id, {}); return nodes.get(id); },
      t: value => value, baseName: value => value, toast() {}, showUploadError() {}, setUploadPercent() {},
      formatUploadSize: value => String(value), formatUploadRemaining: value => String(value),
      api: async () => ({}), sendFile: async uploadPath => { savedPath = uploadPath; entered(); await transfer; return {}; },
      invalidateListCache: () => { invalidated++; }, load: async directory => { loads.push(directory); }
    });
    vm.runInContext(source.slice(source.indexOf('async function upload('), source.indexOf("$('cancel-upload').onclick")), context);
    const destination = scenario.startsWith('destination folder') ? 'uploads/chosen' : scenario === 'destination root' ? '' : undefined;
    context.destination = destination;
    const done = vm.runInContext("upload([{ path: 'large.bin', file: { size: 100 } }], destination)", context);
    await started;
    if (scenario.includes('navigation') || scenario === 'navigated') context.loadId++;
    if (scenario === 'navigated' || scenario.endsWith('after navigation')) context.current = 'other';
    if (scenario === 'searching') context.searchMode = true;
    if (scenario.startsWith('failed')) finish.reject(new Error('Upload failed'));
    else {
      if (scenario.startsWith('cancelled')) context.abortUpload = true;
      finish.resolve();
    }
    await done;
    assert.equal(savedPath, destination === undefined ? 'uploads/large.bin' : destination ? destination + '/large.bin' : 'large.bin');
    assert.equal(invalidated, 1);
    assert.equal(context.uploading, false);
    assert.deepEqual(loads, ['unchanged', 'destination folder', 'destination root'].includes(scenario) ? ['uploads'] : []);
  });
}

test('external drops highlight folders, default to current directory and capture destination before reading entries', async () => {
  const handlers = {}, nodes = new Map(), uploads = [];
  const node = () => {
    const classes = new Set();
    return { hidden: true, textContent: '', style: {}, offsetWidth: 180, offsetHeight: 40,
      getBoundingClientRect: () => ({ left: 100, bottom: 200 }), addEventListener() {}, classList: {
      add: name => classes.add(name), remove: name => classes.delete(name), contains: name => classes.has(name),
      toggle: (name, active) => active ? classes.add(name) : classes.delete(name)
    }};
  };
  const folder = node(); folder.dataset = { key: 'folder' };
  const file = node(); file.dataset = { key: 'file' };
  const target = row => ({ closest: selector => selector === '.file-row' ? row : null });
  const context = vm.createContext({
    document: { addEventListener: (name, handler) => { handlers[name] = handler; } },
    window: { innerWidth: 1024, innerHeight: 768 },
    $: id => { if (!nodes.has(id)) nodes.set(id, node()); return nodes.get(id); },
    user: { upload: true }, uploading: false, current: 'current',
    can: permission => permission === 'upload' && context.user.upload,
    visibleByKey: new Map([['folder', { name: 'chosen', directory: true }], ['file', { name: 'file', directory: false }]]),
    fullPath: entry => 'current/' + entry.name,
    baseName: value => value.split('/').pop(),
    t: (key, values = {}) => key.replace('{name}', values.name || ''),
    upload: async (items, destination) => uploads.push({ items, destination }), toast() {}
  });
  vm.runInContext(source.slice(source.indexOf('let dragDepth ='), source.indexOf('function startMoveDrag(')), context);
  const event = row => ({ target: target(row), clientX: 100, clientY: 200, preventDefault() {}, dataTransfer: { types: ['Files'], items: [] } });
  const hover = event(folder); handlers.dragover(hover);
  assert.equal(hover.dataTransfer.dropEffect, 'copy');
  assert.equal(folder.classList.contains('drop-target'), true);
  assert.equal(nodes.get('drop-overlay').classList.contains('folder-target'), true);
  assert.equal(nodes.get('drop-action').textContent, '上传到');
  assert.equal(nodes.get('drop-name').textContent, 'chosen');
  assert.equal(nodes.get('drop-hint').style.left, '172px');
  assert.equal(nodes.get('drop-hint').style.top, '180px');
  hover.clientX = 150; hover.clientY = 250;
  handlers.dragover(hover);
  assert.equal(nodes.get('drop-hint').style.left, '222px');
  assert.equal(nodes.get('drop-hint').style.top, '230px');
  context.window.innerWidth = 240; context.window.innerHeight = 220;
  handlers.dragover(hover);
  assert.equal(nodes.get('drop-hint').style.left, '48px');
  assert.equal(nodes.get('drop-hint').style.top, '168px');
  handlers.dragover(event(file));
  assert.equal(folder.classList.contains('drop-target'), false);
  assert.equal(nodes.get('drop-overlay').classList.contains('folder-target'), false);
  assert.equal(nodes.get('drop-name').textContent, 'current');
  assert.equal(nodes.get('drop-hint').style.top, '168px');

  let finish;
  context.walk = () => new Promise(resolve => { finish = resolve; });
  const drop = event(folder);
  drop.dataTransfer.items = [{ kind: 'file', webkitGetAsEntry: () => ({}), getAsFile: () => null }];
  const pending = handlers.drop(drop);
  context.current = 'elsewhere';
  const items = [{ path: 'folder', directory: true }, { path: 'folder/nested.txt', file: { size: 1 } }];
  finish(items); await pending;
  assert.equal(uploads[0].destination, 'current/chosen');
  assert.equal(uploads[0].items[1].path, 'folder/nested.txt');
  assert.equal(nodes.get('drop-overlay').hidden, true);
  assert.equal(folder.classList.contains('drop-target'), false);

  for (const row of [file, null]) {
    await handlers.drop(event(row));
    assert.equal(uploads.at(-1).destination, 'elsewhere');
  }
  handlers.dragover(event(folder)); handlers.dragend();
  assert.equal(nodes.get('drop-overlay').hidden, true);
  assert.equal(folder.classList.contains('drop-target'), false);
  context.user.upload = false;
  const denied = event(folder); handlers.dragover(denied);
  assert.equal(denied.dataTransfer.dropEffect, 'none');
  assert.equal(nodes.get('drop-overlay').hidden, true);
});

test('large folder rendering fills a first batch, then respects frame budget and cancellation', () => {
  let now = 0, nextId = 1;
  const frames = new Map();
  const context = vm.createContext({
    performance: {now: () => now},
    requestAnimationFrame: callback => { const id = nextId++; frames.set(id, callback); return id; },
    cancelAnimationFrame: id => { frames.delete(id); }
  });
  vm.runInContext(source.slice(source.indexOf('const RENDER_BATCH_SIZE ='), source.indexOf('const LIST_CACHE_TTL')), context);
  vm.runInContext(source.slice(source.indexOf('function cancelPendingRender()'), source.indexOf('function createFileRow(')), context);
  const runNextFrame = () => { const [id, callback] = frames.entries().next().value; frames.delete(id); callback(now); };
  let calls = [];
  context.append = (from, to) => { calls.push([from, to]); now += 5; };
  vm.runInContext('cancelPendingRender(); renderInSlices(300, append)', context);
  assert.deepEqual(calls, [[0, 60]]);
  assert.equal(frames.size, 1);
  runNextFrame();
  assert.deepEqual(calls, [[0, 60], [60, 120], [120, 180]]);
  assert.equal(frames.size, 1);
  runNextFrame();
  assert.deepEqual(calls, [[0, 60], [60, 120], [120, 180], [180, 240], [240, 300]]);
  assert.equal(frames.size, 0);

  calls = []; now = 0;
  vm.runInContext('cancelPendingRender(); renderInSlices(500, append)', context);
  assert.deepEqual(calls, [[0, 60]]);
  vm.runInContext('cancelPendingRender()', context);
  assert.equal(frames.size, 0);
  assert.deepEqual(calls, [[0, 60]]);
  context.append = (from, to) => { calls.push([from, to]); now += 5; };
  calls = []; now = 0;
  vm.runInContext('renderInSlices(180, append)', context);
  runNextFrame();
  assert.deepEqual(calls, [[0, 60], [60, 120], [120, 180]]);
  assert.equal(frames.size, 0);
});

test('decorated sorting keeps directory ordering, numeric names and type keys', () => {
  let typeLabels = 0;
  const context = vm.createContext({
    $: () => ({value: ''}), showHidden: false, language: 'zh-CN', sort: 'name', direction: 'asc',
    typeLabel: file => { typeLabels++; return file.type || 'other'; }
  });
  vm.runInContext(source.slice(source.indexOf('let nameCollator = null;'), source.indexOf('function cancelPendingRender()')), context);
  const files = [
    {name: 'file10.txt', directory: false, size: 10, modified: 3, type: 'text'},
    {name: 'bDir', directory: true, size: 0, modified: 1, type: 'folder'},
    {name: 'beta', directory: false, size: 2, modified: 2, type: 'text'},
    {name: 'file2.txt', directory: false, size: 1, modified: 4, type: 'text'},
    {name: 'Alpha', directory: false, size: 5, modified: 5, type: 'image'},
    {name: 'ADir', directory: true, size: 0, modified: 0, type: 'folder'},
    {name: '.hidden', directory: false, size: 1, modified: 6, type: 'other'}
  ];
  const names = () => context.sortFiles(files).map(file => file.name);
  assert.deepEqual(names(), ['ADir', 'bDir', 'Alpha', 'beta', 'file2.txt', 'file10.txt']);
  assert.equal(typeLabels, 0);
  context.sort = 'size';
  assert.deepEqual(names(), ['ADir', 'bDir', 'file2.txt', 'beta', 'Alpha', 'file10.txt']);
  context.direction = 'desc';
  assert.deepEqual(names(), ['bDir', 'ADir', 'file10.txt', 'Alpha', 'beta', 'file2.txt']);
  context.sort = 'type'; context.direction = 'asc';
  typeLabels = 0;
  assert.deepEqual(names(), ['ADir', 'bDir', 'Alpha', 'beta', 'file2.txt', 'file10.txt']);
  assert.equal(typeLabels, files.length - 1);
  context.showHidden = true; context.sort = 'modified'; context.direction = 'desc';
  assert.equal(names().slice(2)[0], '.hidden');
});

test('cached listing reuse refreshes previously loaded folder counts', () => {
  const context = vm.createContext({});
  vm.runInContext(source.slice(source.indexOf('function hasDeferredDirectoryCounts('), source.indexOf('function invalidateListCache(')), context);
  const deferred = {files: [{name: 'folder', directory: true, children: null}]};
  const known = {files: [{name: 'folder', directory: true, children: 5}]};
  const cached = {json: '{"files":[]}', data: known};
  assert.equal(context.hasDeferredDirectoryCounts(deferred.files), true);
  assert.equal(context.hasKnownDirectoryCounts(known.files), true);
  assert.equal(context.hasKnownDirectoryCounts(deferred.files), false);
  assert.equal(context.canReuseListResponse(cached, cached.json, deferred), false);
  assert.equal(context.canReuseListResponse(cached, cached.json, known), true);
  assert.equal(context.canReuseListResponse(cached, 'changed', known), false);
  known.files = [{name: 'plain.txt', directory: false, children: 0}];
  assert.equal(context.canReuseListResponse(cached, cached.json, deferred), true);
  assert.equal(context.canReuseListResponse(null, cached.json, deferred), false);
});

test('directory counts prioritize visible rows, limit concurrency and ignore cleared rows', async () => {
  const calls = [], pending = [];
  const context = vm.createContext({
    api: url => { calls.push(url); return new Promise((resolve, reject) => pending.push({resolve, reject})); },
    fullPath: file => file.path || 'root/' + file.name, entryKey: file => file.path || file.name,
    t: (key, values) => values.count + '项'
  });
  vm.runInContext(source.slice(source.indexOf('const DIRECTORY_COUNT_CONCURRENCY ='), source.indexOf('function entryDownloadUrl(')), context);
  const flush = () => new Promise(resolve => setImmediate(resolve));
  // a,b are on screen; c-f are the nearest rows in the overscan buffer.
  const names = Array.from('abcdefghijklmnopqrst');
  const files = names.map(name => ({name, directory: true, children: null}));
  const rows = files.map(file => {
    const cell = {textContent: '…'};
    const row = {dataset: {key: file.name}, isConnected: true, querySelector: selector => selector === '.file-size' ? cell : null};
    row.cell = cell; context.lazyDirectoryCount(row, file); return row;
  });
  assert.equal(calls.length, 0);
  context.scheduleDirectoryCounts(rows, 0, rows.length, 0, 2);
  assert.equal(vm.runInContext('DIRECTORY_COUNT_CONCURRENCY', context), 6);
  assert.deepEqual(calls.map(decodeURIComponent), ['a', 'b', 'c', 'd', 'e', 'f'].map(name => '/api/count?path=root/' + name));
  assert.equal(vm.runInContext('directoryCountActive', context), 6);

  // Jumping ahead promotes the new viewport and its neighbors instead of waiting
  // for stale overscan rows. The six already-started requests still complete.
  context.scheduleDirectoryCounts(rows, 8, rows.length, 10, 12);
  assert.deepEqual(Array.from(vm.runInContext('Array.from(pendingDirectoryCounts.keys())', context)), ['i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't']);
  pending[0].resolve({count: 7}); await flush();
  assert.equal(files[0].children, 7);
  assert.equal(rows[0].cell.textContent, '7项');
  assert.equal(calls.length, 7);
  assert.equal(decodeURIComponent(calls[6]), '/api/count?path=root/k');
  pending[1].resolve({count: 0}); await flush();
  assert.equal(files[1].children, 0);
  assert.equal(rows[1].cell.textContent, '0项');
  pending[2].reject(new Error('count unavailable')); await flush();
  assert.equal(files[2].children, null);
  assert.equal(rows[2].cell.textContent, '—');
  assert.equal(vm.runInContext('directoryCountActive', context), 6);
  assert.equal(calls.length, 9);
  assert.equal(decodeURIComponent(calls[8]), '/api/count?path=root/j');

  // Navigating away forgets queued and visible targets, but lets in-flight calls
  // settle without touching detached rows or starting more work.
  context.clearDirectoryCountTargets();
  assert.equal(vm.runInContext('pendingDirectoryCounts.size', context), 0);
  assert.equal(vm.runInContext('directoryCountRows.size', context), 0);
  pending[3].resolve({count: 4}); await flush();
  assert.equal(files[3].children, 4);
  assert.equal(rows[3].cell.textContent, '…');
  for (let index = 4; index < pending.length; index++) pending[index].resolve({count: index}); await flush();
  assert.equal(calls.length, 9);
  assert.equal(rows[4].cell.textContent, '…');
  assert.equal(rows[6].cell.textContent, '…');
  assert.equal(vm.runInContext('directoryCountActive', context), 0);
  assert.equal(vm.runInContext('inflightDirectoryCounts.size', context), 0);
});

test('virtual window keeps grid and list rows covered at the real scroll limits', () => {
  const context = vm.createContext({});
  vm.runInContext(source.slice(source.indexOf('function computeRowWindow('), source.indexOf('function refreshRowWindow(')), context);
  const gridBottom = context.computeRowWindow(10000, 8, 130, 2, 8, 24, 624, 164406);
  assert.deepEqual({...gridBottom}, {blockCount: 1250, scrollTop: 164406, firstRow: 1243, lastBlock: 1249, start: 9944, end: 10000, visibleStart: 9960, visibleEnd: 10000, remainingBlocks: 0, before: 164074, after: 0});
  const listBottom = context.computeRowWindow(10000, 1, 40, 0, 0, 16, 591, Number.MAX_SAFE_INTEGER);
  assert.equal(listBottom.scrollTop, 399425);
  assert.equal(listBottom.start, 9979);
  assert.equal(listBottom.end, 10000);
  assert.equal(listBottom.firstRow, 9979);
  assert.equal(listBottom.lastBlock, 9999);
  assert.equal(listBottom.remainingBlocks, 0);
  assert.equal(listBottom.before, 399160);
  const lastPartialGridRow = context.computeRowWindow(10, 4, 40, 0, 0, 16, 100, Number.MAX_SAFE_INTEGER);
  assert.equal(lastPartialGridRow.blockCount, 3);
  assert.equal(lastPartialGridRow.scrollTop, 36);
  assert.equal(lastPartialGridRow.start, 0);
  assert.equal(lastPartialGridRow.end, 10);
  assert.equal(lastPartialGridRow.remainingBlocks, 0);
});

test('virtual window clamps stale scroll and recalculates coverage after a column or height change', () => {
  const context = vm.createContext({});
  vm.runInContext(source.slice(source.indexOf('function computeRowWindow('), source.indexOf('function refreshRowWindow(')), context);
  // Grid: 8 columns and scrolled to the end, then the sidebar collapse widens it to 11 columns.
  const collapsed = context.computeRowWindow(10000, 11, 130, 2, 8, 24, 624, 164406);
  assert.equal(collapsed.blockCount, 910);
  assert.equal(collapsed.scrollTop, 119526);
  assert.equal(collapsed.firstRow, 903);
  assert.equal(collapsed.start, 9933);
  assert.equal(collapsed.end, 10000);
  assert.equal(collapsed.remainingBlocks, 0);
  assert.equal(collapsed.before, 119194);
  assert.ok(collapsed.start < 10000 && collapsed.end === 10000);
  // Expanding again keeps the retained scrollTop, now in the middle of a taller grid.
  const expanded = context.computeRowWindow(10000, 8, 130, 2, 8, 24, 624, 119526);
  assert.equal(expanded.scrollTop, 119526);
  assert.equal(expanded.start, 7224);
  assert.equal(expanded.end, 7296);
  assert.equal(expanded.remainingBlocks, 338);
  assert.equal(expanded.before, 119194);
  assert.equal(expanded.after, 44614);
  assert.ok(expanded.start > 0 && expanded.end < 10000);
  // A huge or negative browser scroll position cannot produce an empty/negative window.
  assert.equal(context.computeRowWindow(10000, 8, 130, 2, 8, 24, 624, 99999999).end, 10000);
  const top = context.computeRowWindow(10000, 8, 130, 2, 8, 24, 624, -20);
  assert.equal(top.scrollTop, 0);
  assert.equal(top.start, 0);
  assert.ok(top.end > 0);
  assert.deepEqual({...context.computeRowWindow(0, 8, 130, 2, 8, 24, 624, 0)}, {blockCount: 0, scrollTop: 0, firstRow: 0, lastBlock: -1, start: 0, end: 0, visibleStart: 0, visibleEnd: 0, remainingBlocks: 0, before: 0, after: 0});
});

test('audio formats use the audio dialog route before document or media previews', () => {
  const openedAudio = [], openedDocuments = [], openedWindows = [];
  const context = vm.createContext({
    window: {FTPSharePreviewExtensions: ['PDF'], FTPSharePreviewFilenames: {}, FTPSharePreviewType: name => name.split('.').pop().toUpperCase(), open: (...args) => { openedWindows.push(args); return {opener: 'opener'}; }},
    language: 'zh-CN', scope: '', current: '', user: {documentPreview: true}, previewMode: 'current',
    can: permission => permission === 'download', toast() {}, closeMenus() {},
    openAudio: file => openedAudio.push(file.name), openDocumentPreview: file => openedDocuments.push(file.name),
    openPreview() { throw new Error('audio should not use the image/video viewer'); }, closeAudioDialog() {}
  });
  vm.runInContext(source.slice(source.indexOf('function childPath('), source.indexOf('let audioReturnFocus = null;')), context);
  const names = ['song.mp3', 'VOICE.WAV', 'album.flac', 'clip.ogg', 'music.oga', 'voice.opus', 'sound.m4a', 'ring.aac', 'score.mid', 'score.midi', 'call.amr', 'voice.weba'];
  for (const name of names) {
    assert.equal(context.audioKind({name}), 'audio', name);
    assert.equal(context.mediaKind({name}), null, name);
    context.openFile({name});
  }
  assert.equal(context.audioKind({name: 'folder.mp3', directory: true}), null);
  assert.equal(context.audioKind({name: 'clip.mp4'}), null);
  assert.deepEqual(openedAudio, names);
  assert.deepEqual(openedDocuments, []);
  assert.deepEqual(openedWindows, []);
});

test('opening audio starts playback and closing releases the player', async () => {
  const listeners = {};
  const events = [];
  const player = {
    src: '', loadCount: 0, playCount: 0, pauseCount: 0,
    load() { events.push('load'); this.loadCount++; },
    play() { events.push('play'); this.playCount++; return Promise.reject(Object.assign(new Error('autoplay blocked'), {name: 'NotAllowedError'})); },
    pause() { events.push('pause'); this.pauseCount++; },
    removeAttribute(name) { if (name === 'src') this.src = ''; },
    focus() { events.push('focus'); }
  };
  const dialog = {
    open: false,
    addEventListener(type, callback) { listeners[type] = callback; },
    showModal() { this.open = true; },
    close() { if (!this.open) return; this.open = false; listeners.close(); }
  };
  const title = {textContent: ''};
  const context = vm.createContext({
    $: id => ({'audio-dialog': dialog, 'audio-player': player, 'audio-title': title, 'audio-close': {}})[id],
    document: {activeElement: {focus() {}}}, closeMenus() {}, toast() {},
    mediaUrl: file => '/api/media?path=' + encodeURIComponent(file.name)
  });
  vm.runInContext(source.slice(source.indexOf('let audioReturnFocus = null;'), source.indexOf('const DOCUMENT_PREVIEW_MESSAGE =')), context);
  context.initAudioDialog();
  context.openAudio({name: 'song.mp3'});
  assert.equal(dialog.open, true);
  assert.equal(title.textContent, 'song.mp3');
  assert.equal(player.src, '/api/media?path=song.mp3');
  assert.equal(player.playCount, 1);
  assert.deepEqual(events.slice(0, 3), ['load', 'play', 'focus']);
  await Promise.resolve();
  context.closeAudioDialog();
  assert.equal(dialog.open, false);
  assert.equal(player.pauseCount, 1);
  assert.equal(player.src, '');
});

test('only a directly opened video starts playback; filmstrip switches stay paused', () => {
  const created = [], frames = [];
  const node = () => ({textContent: '', value: '', hidden: true, disabled: false, style: {setProperty() {}}, classList: {remove() {}, add() {}, toggle() {}}, dataset: {},
    setAttribute() {}, getAnimations() { return []; }, closest() { return {style: {setProperty() {}}}; }});
  const nodes = new Map();
  for (const id of ['preview-media', 'preview-title', 'preview-subtitle', 'preview-zoom', 'preview-minus', 'preview-plus', 'preview-scale',
    'preview-percent', 'preview-loading', 'preview-error', 'preview-help', 'media-preview', 'preview-strip', 'preview-prev', 'preview-next', 'preview-delete']) {
    nodes.set(id, Object.assign(node(), {id}));
  }
  nodes.get('preview-strip').children = [{classList: {add() {}, remove() {}}, setAttribute() {}}, {classList: {add() {}, remove() {}}, setAttribute() {}}];
  nodes.get('preview-media').getAnimations = () => [];
  nodes.get('preview-media').replaceChildren = element => { nodes.get('preview-media').current = element; };
  const document = {createElement(tag) {
    assert.equal(tag, 'video');
    const element = Object.assign(node(), {tagName: 'VIDEO', paused: true, playCount: 0, pauseCount: 0, loadCount: 0, attributes: {},
      play() { this.playCount++; this.paused = false; return Promise.resolve(); }, pause() { this.pauseCount++; this.paused = true; },
      removeAttribute(name) { delete this.attributes[name]; }, load() { this.loadCount++; }, setAttribute(name, value) { this.attributes[name] = value; }});
    created.push(element);
    return element;
  }};
  const context = vm.createContext({
    document, $: id => nodes.get(id), requestAnimationFrame: callback => { frames.push(callback); return frames.length; }, cancelAnimationFrame() {},
    setTimeout: () => 1, clearTimeout() {}, mediaKind: () => 'video', mediaUrl: file => '/api/media?path=' + encodeURIComponent(file.name),
    modifiedDate: () => 'today', t: text => text, can: () => true,
    previewItems: [{name: 'first.webm', modified: 1}, {name: 'second.webm', modified: 2}],
    previewIndex: 0, previewScale: 1, previewX: 0, previewY: 0, previewGeneration: 0, previewPending: null, previewCommitFrame: 0,
    previewOpenSource: null, previewOpenTimer: null, previewTransitionTimer: null, previewLoadingTimer: null, previewNatural: {width: 0, height: 0},
    previewPointers: new Map(), previewGesture: null, previewFit: {width: 0, height: 0}, previewAspects: new WeakMap(),
    filmstripFrame: 0, filmstripCurrent: null, filmstripSizes: new Map(),
    cancelPendingPreview() {}, previewVideo: () => null, releasePreviewMedia() {}, previewFailure() {},
    fitPreview() {}, updatePreviewTransform() {}, previewOpenAnimation() {}, previewSlideAnimation() {}, updateFilmstripWidth() {}
  });
  context.previewFile = () => context.previewItems[context.previewIndex];
  vm.runInContext(source.slice(source.indexOf('function showPreview('), source.indexOf('function updateFilmstripWidth(')), context);
  context.showPreview(0, true);
  assert.equal(created[0].playCount, 1);
  assert.equal(created[0].autoplay, true);
  assert.equal(created[0].preload, 'auto');
  context.showPreview(1, false, 1);
  assert.equal(created[1].playCount, 0);
  assert.equal(created[1].autoplay, false);
  assert.equal(created[1].preload, 'metadata');
  context.showPreview(0, false, -1);
  assert.equal(created[2].playCount, 0);
  assert.equal(created[2].autoplay, false);
});

test('preview preference defaults to a new page and selects the preview route', () => {
  const defaults = vm.createContext({});
  vm.runInContext("let themePreference = 'system'; let accentColor = 'blue'; let previewMode = 'new';", defaults);
  assert.equal(vm.runInContext('previewMode', defaults), 'new');
  assert.equal(source.includes("saveWebSetting('previewMode', previewMode)"), true);
  assert.equal(source.includes("data.documentPreviewEnabled === false"), true);
  assert.equal(source.includes("localStorage"), false);
  const indexHtml = fs.readFileSync(path.join(__dirname, '../app/src/main/assets/http/index.html'), 'utf8');
  assert.match(indexHtml, /class="settings-label" data-i18n="文档预览方式">文档预览方式<\/span>/);
  assert.equal(indexHtml.includes('预览默认方式'), false);
  assert.equal(source.includes('"预览默认方式"'), false);
  assert.match(source, /"文档预览方式":\s*"Document preview mode"/);

  const inline = [], popups = [];
  const context = vm.createContext({
    window: {FTPSharePreviewExtensions: ['PDF'], FTPSharePreviewFilenames: {}, FTPSharePreviewType: name => name.split('.').pop().toUpperCase(), open: (...args) => { popups.push(args); return {opener: 'source-window'}; }},
    language: 'zh-CN', scope: '', current: '', user: {documentPreview: true}, previewMode: 'current',
    can: permission => permission === 'download', toast() {}, closeMenus() {},
    openDocumentPreview: file => inline.push(file.name), openAudio() {}, openPreview() {}
  });
  vm.runInContext(source.slice(source.indexOf('function childPath('), source.indexOf('let audioReturnFocus = null;')), context);
  const report = {name: '季度 报告.pdf'};
  context.openFile(report);
  assert.deepEqual(inline, ['季度 报告.pdf']);
  assert.equal(popups.length, 0);
  context.previewMode = 'new';
  context.openFile(report);
  assert.equal(inline.length, 1);
  assert.equal(popups.length, 1);
  assert.equal(popups[0][0], '/preview.html?path=' + encodeURIComponent('季度 报告.pdf') + '&name=' + encodeURIComponent('季度 报告.pdf') + '&lang=zh-CN');
  assert.equal(popups[0][1], '_blank');
  context.openFile({name: 'readme.txt'});
  assert.equal(popups.at(-1)[0], '/api/file?path=readme.txt');
});

test('current-page previews are independent non-modal windows with stacking, dragging, maximizing, resizing and cleanup', () => {
  const created = [], posted = [], windowListeners = {}, focusCalls = [];
  function node(tag) {
    const classes = new Set(), listeners = {}, attributes = {};
    return {tag, style: {}, title: '', src: '', open: false, removed: false, attributes, listeners,
      classList: {add: name => classes.add(name), remove: name => classes.delete(name), toggle: (name, on) => on ? classes.add(name) : classes.delete(name), contains: name => classes.has(name)},
      addEventListener(type, callback) { (listeners[type] ||= []).push(callback); },
      setAttribute(name, value) { attributes[name] = value; }, getAttribute(name) { return name === 'src' ? this.src : attributes[name]; }
    };
  }
  function createDialog() {
    const dialog = node('dialog'), frame = node('iframe');
    const resizeHandles = ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'].map(direction => {
      const handle = node('button'); handle.dataset = {resize: direction}; return handle;
    });
    frame.contentWindow = {postMessage(data, target) { posted.push({frame, data: JSON.parse(JSON.stringify(data)), target}); }};
    dialog.frame = frame; dialog.resizeHandles = resizeHandles;
    dialog.querySelector = selector => selector === '.document-preview-frame' ? frame : null;
    dialog.querySelectorAll = selector => selector === '.document-preview-resize' ? resizeHandles : [];
    dialog.getBoundingClientRect = () => {
      const value = (property, fallback) => Number.isFinite(parseFloat(dialog.style[property])) ? parseFloat(dialog.style[property]) : fallback;
      return {left: value('left', 100), top: value('top', 60), width: value('width', 720), height: value('height', 640)};
    };
    dialog.show = function () { this.open = true; };
    dialog.close = function () {
      if (!this.open) return;
      this.open = false;
      for (const callback of this.listeners.close || []) callback({type: 'close'});
    };
    dialog.cloneNode = () => { const clone = createDialog(); created.push(clone); return clone; };
    dialog.remove = function () { this.removed = true; };
    return dialog;
  }
  const prototypeDialog = createDialog();
  const template = {content: {firstElementChild: prototypeDialog}};
  const focused = {focus(options) { focusCalls.push(options); }};
  const windowMock = {innerWidth: 1200, innerHeight: 800,
    addEventListener(type, callback) { (windowListeners[type] ||= []).push(callback); },
    matchMedia: () => ({matches: false})};
  const context = vm.createContext({
    $: id => id === 'document-preview-template' ? template : null,
    window: windowMock, location: {origin: 'http://127.0.0.1:8080'}, language: 'zh-CN',
    document: {activeElement: focused, body: {append() {}}}, closeMenus() {}, toast() {}, fullPath: file => file.name, t: text => text,
    resolvedTheme: () => 'dark', accentColor: 'purple'
  });
  vm.runInContext(source.slice(source.indexOf('const DOCUMENT_PREVIEW_MESSAGE ='), source.indexOf('function selectedFiles(')), context);
  context.initDocumentPreviewDialog();
  context.openDocumentPreview({name: 'report.pdf'});
  context.openDocumentPreview({name: 'report.pdf'});
  assert.equal(created.length, 2);
  const [first, second] = created;
  const styleValues = (dialog, properties) => properties.map(property => dialog.style[property] || '');
  assert.equal(first.open && second.open, true);
  assert.notEqual(first, second);
  assert.equal(first.style.zIndex, '401'); assert.equal(second.style.zIndex, '402');
  assert.equal(first.frame.src, '/preview.html?path=report.pdf&name=report.pdf&lang=zh-CN&theme=dark&accent=purple&embed=1');
  assert.equal(second.frame.src, first.frame.src);
  assert.equal(template.content.firstElementChild.open, false);
  assert.deepEqual(posted.at(-1).data, {type: 'ftpshare-preview-window', action: 'state', maximized: false, mobile: false, theme: 'dark', accent: 'purple'});
  assert.equal(posted.at(-1).target, 'http://127.0.0.1:8080');
  first.listeners.pointerdown[0]();
  assert.equal(first.style.zIndex, '403');
  const send = (data, source = second.frame.contentWindow, origin = 'http://127.0.0.1:8080') => {
    for (const callback of windowListeners.message || []) callback({data, source, origin});
  };
  send({type: 'ftpshare-preview-window', action: 'activate'}, first.frame.contentWindow);
  assert.equal(first.style.zIndex, '404');
  send({type: 'ftpshare-preview-window', action: 'activate'}, first.frame.contentWindow, 'http://evil.example');
  assert.equal(first.style.zIndex, '404');
  send({type: 'ftpshare-preview-window', action: 'drag-start', pointerId: 7, screenX: 200, screenY: 100}, first.frame.contentWindow);
  assert.equal(first.classList.contains('dragging'), true); assert.equal(second.classList.contains('dragging'), false);
  assert.deepEqual([first.style.left, first.style.top, first.style.width, first.style.height], ['100px', '60px', '720px', '640px']);
  send({type: 'ftpshare-preview-window', action: 'drag-move', pointerId: 7, screenX: 250, screenY: 140}, first.frame.contentWindow);
  assert.deepEqual([first.style.left, first.style.top], ['150px', '100px']);
  assert.deepEqual(styleValues(second, ['left', 'top']), ['', '']);
  send({type: 'ftpshare-preview-window', action: 'drag-move', pointerId: 7, screenX: -1000, screenY: -1000}, first.frame.contentWindow);
  assert.deepEqual([first.style.left, first.style.top], ['0px', '0px']);
  send({type: 'ftpshare-preview-window', action: 'drag-end', pointerId: 7}, first.frame.contentWindow);
  assert.equal(first.classList.contains('dragging'), false);
  send({type: 'ftpshare-preview-window', action: 'toggle-maximize'}, first.frame.contentWindow);
  assert.equal(first.classList.contains('maximized'), true); assert.equal(second.classList.contains('maximized'), false);
  assert.deepEqual(styleValues(first, ['left', 'top', 'width', 'height']), ['', '', '', '']);
  assert.equal(posted.filter(entry => entry.frame === first.frame).at(-1).data.maximized, true);
  assert.equal(posted.filter(entry => entry.frame === second.frame).at(-1).data.maximized, false);
  send({type: 'ftpshare-preview-window', action: 'toggle-maximize'}, first.frame.contentWindow);
  assert.deepEqual(styleValues(first, ['left', 'top', 'width', 'height']), ['0px', '0px', '720px', '640px']);
  const pointer = (type, event) => { for (const callback of windowListeners[type] || []) callback(event); };
  const southeast = second.resizeHandles.find(handle => handle.dataset.resize === 'se');
  southeast.listeners.pointerdown[0]({pointerId: 9, button: 0, isPrimary: true, clientX: 820, clientY: 700, preventDefault() {}});
  assert.equal(second.classList.contains('resizing'), true);
  pointer('pointermove', {pointerId: 9, clientX: 770, clientY: 650});
  assert.deepEqual(styleValues(second, ['left', 'top', 'width', 'height']), ['100px', '60px', '670px', '590px']);
  assert.notEqual(first.classList.contains('resizing'), true);
  pointer('pointerup', {pointerId: 9});
  assert.equal(second.classList.contains('resizing'), false);
  send({type: 'ftpshare-preview-window', action: 'close'}, second.frame.contentWindow);
  assert.equal(second.open, false); assert.equal(second.removed, true); assert.equal(second.frame.src, 'about:blank');
  assert.equal(first.open, true); assert.equal(focusCalls.length, 0);
  send({type: 'ftpshare-preview-window', action: 'close'}, first.frame.contentWindow, 'http://evil.example');
  assert.equal(first.open, true);
  send({type: 'ftpshare-preview-window', action: 'close'}, first.frame.contentWindow);
  assert.equal(first.open, false); assert.equal(first.removed, true); assert.equal(focusCalls.length, 1);
  assert.equal(focusCalls[0].preventScroll, true);
});

test('embedded document previews use the new multi-window geometry and receive the active theme and accent', () => {
  const style = fs.readFileSync(path.join(__dirname, '../app/src/main/assets/http/style.css'), 'utf8').replace(/\r\n/g, '\n');
  const html = fs.readFileSync(path.join(__dirname, '../app/src/main/assets/http/index.html'), 'utf8').replace(/\r\n/g, '\n');
  const previewCss = fs.readFileSync(path.join(__dirname, '../app/src/main/assets/http/document-preview.css'), 'utf8').replace(/\r\n/g, '\n');
  const previewHtml = fs.readFileSync(path.join(__dirname, '../app/src/main/assets/http/preview.html'), 'utf8').replace(/\r\n/g, '\n');
  const previewJs = fs.readFileSync(path.join(__dirname, '../app/src/main/assets/http/document-preview.js'), 'utf8').replace(/\r\n/g, '\n');
  assert.match(style, /\.document-preview-dialog\{position:fixed;inset:2\.5vh 0 auto;[^}]*width:70vw;[^}]*height:94vh;height:94dvh;[^}]*margin:0 auto;/);
  assert.match(html, /<template id="document-preview-template">\s*<dialog class="document-preview-dialog"/);
  assert.equal((html.match(/id="document-preview-dialog"/g) || []).length, 0);
  assert.match(html, /class="document-preview-frame"/);
  for (const direction of ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw']) assert.match(html, new RegExp('class="document-preview-resize" data-resize="' + direction + '"'));
  assert.match(style, /\.document-preview-dialog\.maximized\{left:0!important;top:0!important;width:100vw;height:100vh;height:100dvh/);
  assert.match(style, /@media\(max-width:768px\)\{[\s\S]*?\.document-preview-dialog\{inset:0;width:100vw;height:100vh;height:100dvh/);
  assert.match(style, /\.document-preview-dialog\.maximized \.document-preview-resize\{display:none\}/);
  assert.match(previewHtml, /<\/div>\s*<button id="document-theme"/);
  assert.match(previewCss, /html\[data-embedded\]\[data-host-mobile="true"\] #maximize\s*\{\s*display:\s*none\s*!important;\s*\}/);
  assert.match(previewJs, /hostMobile = !!data\.mobile/);
  assert.match(previewJs, /if \(hostMaximized \|\| hostMobile \|\| dragPointer !== null/);
  assert.match(previewJs, /document\.addEventListener\('pointerdown', \(\) => notifyHost\('activate'\), true\)/);
  assert.match(previewJs, /params\.get\('theme'\)/);
  assert.match(previewJs, /params\.get\('accent'\)/);
  assert.equal(previewJs.includes('localStorage'), false);
  assert.equal(source.includes('dialog.showModal();\n  updateDocumentPreviewControls'), false);
});

test('list lookahead renders a wheel turn ahead and thumbnail observation uses the same downward margin', () => {
  const created = [], files = {id: 'files'};
  class FakeIntersectionObserver { constructor(callback, observerOptions) { created.push(observerOptions); } observe() {} unobserve() {} }
  const context = vm.createContext({
    WHEEL_PREFETCH_DISTANCE: 360, THUMBNAIL_OVERSCAN: 160,
    IntersectionObserver: FakeIntersectionObserver, window: {IntersectionObserver: FakeIntersectionObserver},
    $: id => id === 'files' ? files : null
  });
  vm.runInContext(source.slice(source.indexOf('function computeRowWindow('), source.indexOf('function refreshRowWindow(')), context);
  const nearby = context.computeRowWindow(1000, 1, 40, 0, 0, 16, 591, 0, 240, 0);
  const prefetched = context.computeRowWindow(1000, 1, 40, 0, 0, 16, 591, 0, 240, 360);
  assert.equal(prefetched.start, nearby.start);
  assert.equal(prefetched.firstRow, nearby.firstRow);
  assert.ok(prefetched.end > nearby.end);
  assert.equal(prefetched.end, 30);
  assert.equal(prefetched.visibleEnd, nearby.visibleEnd);
  context.WHEEL_PREFETCH_DISTANCE = 360; context.THUMBNAIL_OVERSCAN = 160;
  vm.runInContext(source.slice(source.indexOf('const thumbnailQueue ='), source.indexOf('function cleanThumbnailQueue(')), context);
  // Row thumbnails must observe against the scrolling #files root; a viewport
  // root clips targets at the scrollport and ignores the bottom rootMargin.
  const listObserver = created.find(options => options.root === files);
  assert.ok(listObserver);
  assert.equal(listObserver.rootMargin, '160px 160px 520px 160px');
  assert.equal(created.filter(options => options.root === null).length, 1);
});

test('popover opening animation only fades so menu icons stay anchored', () => {
  const css = fs.readFileSync(path.join(__dirname, '../app/src/main/assets/http/style.css'), 'utf8').replace(/\r\n/g, '\n');
  const keyframes = css.match(/@keyframes menu-in\{from\{([^}]*)\}to\{([^}]*)\}\}/);
  assert.ok(keyframes);
  assert.equal(keyframes[1], 'opacity:0');
  assert.equal(keyframes[2], 'opacity:1');
  assert.equal(/transform|translate|scale/.test(keyframes[1] + keyframes[2]), false);
});

test('sidebar stays collapsed on mobile regardless of saved settings and keeps the desktop preference', () => {
  const classes = new Set();
  let mobile = true, resizeListener = null;
  const savedSettings = [];
  const expandButton = { hidden: false };
  const matchMedia = query => ({
    matches: mobile && query.replace(/\s/g, '') === '(max-width:768px)',
    addEventListener(type, callback) { if (type === 'change') resizeListener = callback; }
  });
  const context = vm.createContext({
    sidebarSavedCollapsed: false,
    THEME_VALUES: ['system', 'light', 'dark'],
    ACCENT_VALUES: ['blue', 'purple', 'pink', 'red', 'orange', 'yellow', 'green'],
    SORT_KEYS: ['name', 'size', 'type', 'modified'], SORT_DIRECTIONS: ['asc', 'desc'],
    current: '', user: null,
    document: {
      body: { classList: { toggle(name, on) { if (on) classes.add(name); else classes.delete(name); }, contains: name => classes.has(name) } },
      addEventListener() {}
    },
    matchMedia, $: id => id === 'expand-sidebar' ? expandButton : null,
    storedColumns: () => ({}), applyFolderSort() {}, applyTheme() {}, applyColumnWidths() {}, applySize() {},
    updateViewButton() {}, applyLanguage() {}, updateMenuStates() {}, render() {},
    saveWebSetting: (key, value) => { savedSettings.push([key, value]); }, closeMenus() {}
  });
  const sidebarStart = source.indexOf('function mobileSidebarLayout()');
  vm.runInContext(source.slice(sidebarStart, source.indexOf('/* 图标尺寸 */', sidebarStart)), context);
  const applyStart = source.indexOf('function applyWebSettings(data)');
  vm.runInContext(source.slice(applyStart, source.indexOf('\nfunction setDisconnected(', applyStart)), context);
  const applySettings = settings => vm.runInContext('applyWebSettings(' + JSON.stringify({ webSettings: settings }) + ')', context);
  const collapsed = () => classes.has('sidebar-collapsed');
  const toggle = open => vm.runInContext('collapseSidebar(' + !open + ')', context);

  // Mobile ignores every saved desktop value, including an explicitly expanded sidebar.
  for (const saved of ['false', 'true', undefined]) {
    classes.clear();
    applySettings(saved === undefined ? {} : { sidebarCollapsed: saved });
    assert.equal(collapsed(), true, 'saved=' + saved);
    assert.equal(expandButton.hidden, false);
  }
  // Mobile drawer toggles are temporary and never written to saved preferences.
  toggle(true);
  assert.equal(collapsed(), false);
  assert.equal(expandButton.hidden, true);
  assert.deepEqual(savedSettings, []);
  toggle(false);
  assert.equal(collapsed(), true);
  assert.deepEqual(savedSettings, []);

  // Desktop still restores and saves its own preference.
  mobile = false;
  applySettings({ sidebarCollapsed: 'true' });
  assert.equal(collapsed(), true);
  assert.deepEqual(savedSettings, []);
  toggle(true);
  assert.equal(collapsed(), false);
  assert.deepEqual(savedSettings, [['sidebarCollapsed', false]]);

  // Shrinking to mobile collapses without overwriting the saved desktop value...
  mobile = true; resizeListener({ matches: true });
  assert.equal(collapsed(), true);
  toggle(true);
  assert.equal(collapsed(), false);
  assert.deepEqual(savedSettings, [['sidebarCollapsed', false]]);
  // ...and widening the window restores that saved desktop value.
  mobile = false; resizeListener({ matches: false });
  assert.equal(collapsed(), false);

  // A saved collapsed preference also applies on desktop; mobile expansion still stays temporary.
  toggle(false);
  assert.deepEqual(savedSettings.at(-1), ['sidebarCollapsed', true]);
  mobile = true; resizeListener({ matches: true });
  toggle(true);
  assert.equal(collapsed(), false);
  assert.equal(savedSettings.length, 2);
  mobile = false; resizeListener({ matches: false });
  assert.equal(collapsed(), true);
});

test('media preview keeps the browser native context menu instead of the file-area blank menu', () => {
  let contextHandler = null;
  const main = { addEventListener(type, handler) { assert.equal(type, 'contextmenu'); contextHandler = handler; } };
  let blankMenus = 0;
  const context = vm.createContext({
    document: { querySelector(selector) { assert.equal(selector, 'main'); return main; } },
    showBlankMenu() { blankMenus++; }
  });
  const start = source.indexOf('/* 文件夹/面包屑/侧栏空白区右键 */');
  vm.runInContext(source.slice(start, source.indexOf("$('table-head').addEventListener('contextmenu'", start)), context);
  assert.equal(typeof contextHandler, 'function');
  // closest() matches one of the comma-separated selectors; ancestors are listed explicitly.
  const targetInside = (...ancestors) => ({
    closest(selectors) {
      return selectors.split(',').some(selector => ancestors.includes(selector.trim())) ? {} : null;
    }
  });
  const rightClick = target => {
    let prevented = false;
    contextHandler({ target, clientX: 12, clientY: 34, preventDefault() { prevented = true; } });
    return prevented;
  };

  // Images, videos and the preview backdrop/toolbar are inside #media-preview: leave the native menu alone.
  for (const ancestors of [['#media-preview'], ['#media-preview', '.preview-toolbar']]) {
    assert.equal(rightClick(targetInside(...ancestors)), false);
  }
  assert.equal(blankMenus, 0);

  // The file list background still gets the custom blank menu.
  assert.equal(rightClick(targetInside()), true);
  assert.equal(blankMenus, 1);

  // Existing exclusions keep their behavior.
  assert.equal(rightClick(targetInside('.file-row')), false);
  assert.equal(rightClick(targetInside('.popover')), false);
  assert.equal(blankMenus, 1);
});

test('preview filmstrip keeps the indicator clear and widens the current thumbnail in the switch direction', () => {
  const css = fs.readFileSync(path.join(__dirname, '../app/src/main/assets/http/style.css'), 'utf8').replace(/\r\n/g, '\n');
  const stripRules = [...css.matchAll(/#preview-strip\{([^}]*)\}/g)].map(match => match[1]).filter(rule => /padding:/.test(rule));
  assert.equal(stripRules.length, 3);
  const arrow = stripRules[0].match(/background:var\(--strip-arrow\) center (\d+)px \/ (\d+)px (\d+)px/);
  assert.ok(arrow, 'strip arrow background rule');
  const arrowBottom = Number(arrow[1]) + Number(arrow[3]);
  for (const rule of stripRules) {
    const paddingTop = rule.match(/padding:(\d+)px 0 /);
    assert.ok(paddingTop, rule);
    assert.ok(Number(paddingTop[1]) >= arrowBottom + 1, 'thumbnails must start below the indicator: ' + rule);
  }

  const button = () => ({ style: {}, classList: { add() {}, remove() {} }, setAttribute() {} });
  const buttons = [button(), button(), button()];
  const strip = { hidden: false, children: buttons, scrollLeft: 0 };
  let now = 0, queue = [], nextId = 1;
  const context = {
    $: id => id === 'preview-strip' ? strip : { hidden: false },
    // Simulate a device asking for reduced motion: the selection transition must still play.
    matchMedia: query => ({ matches: query.includes('prefers-reduced-motion') }),
    previewIndex: 0, previewAspects: new Map(), filmstripSizes: new Map(), filmstripFrame: 0,
    previewFile: () => 'photo-' + context.previewIndex,
    requestAnimationFrame: fn => { const id = nextId++; queue.push({ id, fn }); return id; },
    cancelAnimationFrame: id => { queue = queue.filter(item => item.id !== id); },
    performance: { now: () => now }
  };
  vm.createContext(context);
  vm.runInContext(source.slice(source.indexOf('function updateFilmstripWidth('), source.indexOf('function filmstripNearestIndex(')), context);
  const step = () => { assert.equal(queue.length, 1); const item = queue.shift(); now += 16; item.fn(now); };
  const finish = () => { for (let i = 0; i < 100 && queue.length; i++) step(); assert.equal(queue.length, 0); };
  // A portrait photo is narrower than the minimum expanded width; it must still widen on every switch.
  context.previewAspects.set('photo-0', 0.5625); context.previewAspects.set('photo-1', 0.5625);
  context.updateFilmstripWidth(false);
  assert.equal(buttons[0].style.width, '64px');
  const initialScroll = strip.scrollLeft;
  assert.ok(initialScroll > 0);

  // Switching right: the incoming current starts narrow, then widens while the strip glides right.
  context.previewIndex = 1; context.updateFilmstripWidth(true, 1);
  assert.equal(buttons[1].style.width, '32px');
  const right = [];
  for (let i = 0; i < 4; i++) { step(); right.push({ next: parseFloat(buttons[1].style.width), prev: parseFloat(buttons[0].style.width), scroll: strip.scrollLeft }); }
  for (let i = 1; i < right.length; i++) {
    assert.ok(right[i].next > right[i - 1].next, 'new current widens');
    assert.ok(right[i].prev < right[i - 1].prev, 'previous current narrows');
  }
  assert.ok(right[right.length - 1].next > 32);
  finish();
  assert.equal(buttons[1].style.width, '64px'); assert.equal(buttons[0].style.width, '');
  assert.equal(context.filmstripSizes.size, 1);
  const rightScroll = strip.scrollLeft; assert.ok(rightScroll > initialScroll);

  // Switching left: the incoming current again starts narrow and widens, with the strip gliding left.
  context.previewIndex = 0; context.updateFilmstripWidth(true, -1);
  assert.equal(buttons[0].style.width, '32px');
  const left = [];
  for (let i = 0; i < 4; i++) { step(); left.push({ next: parseFloat(buttons[0].style.width), scroll: strip.scrollLeft }); }
  for (let i = 1; i < left.length; i++) {
    assert.ok(left[i].next > left[i - 1].next, 'new current widens');
    assert.ok(left[i].scroll < left[i - 1].scroll, 'strip moves left');
  }
  finish();
  assert.equal(buttons[0].style.width, '64px'); assert.equal(strip.scrollLeft, initialScroll);
  assert.equal(context.filmstripSizes.size, 1);
});

test('preview slide transition degrades to a short cross-fade instead of disappearing under reduced motion', () => {
  const calls = [];
  const context = {
    $: () => ({ animate: (frames, options) => calls.push({ frames, options }) }),
    matchMedia: query => ({ matches: query.includes('prefers-reduced-motion') })
  };
  vm.createContext(context);
  vm.runInContext(source.slice(source.indexOf('function previewSlideAnimation('), source.indexOf('function releasePreviewMedia(')), context);
  context.previewSlideAnimation(1);
  assert.equal(calls.length, 1, 'the incoming frame must still animate');
  assert.equal(calls[0].options.duration, 140);
  assert.equal(calls[0].frames[0].transform, 'translate(0px,0px) scale(1)', 'no directional slide when reduced motion is requested');
  assert.ok(calls[0].frames[0].opacity < 1 && calls[0].frames[1].opacity === 1, 'fades in from a dimmed frame');
  calls.length = 0;
  context.matchMedia = (() => { const reduced = context.matchMedia; return query => ({ matches: query.includes('prefers-reduced-motion') ? false : reduced(query).matches }); })();
  context.previewSlideAnimation(1);
  assert.equal(calls[0].options.duration, 280);
  assert.equal(calls[0].frames[0].transform, 'translate(56px,0) scale(.98)');
  context.previewSlideAnimation(-1);
  assert.equal(calls[1].frames[0].transform, 'translate(-56px,0) scale(.98)');
});

test('preview filmstrip scrolling selects the thumbnail under the center indicator', () => {
  const stripListeners = {}, windowListeners = {}, switches = [], snaps = [], canceled = [];
  let now = 0, nextTimer = 1; const timers = new Map();
  const makeButton = () => ({ center: 0, getBoundingClientRect() { return { left: this.center - 16, right: this.center + 16 }; } });
  const buttons = [makeButton(), makeButton(), makeButton()];
  const strip = {
    hidden: false, clientWidth: 300, children: buttons,
    getBoundingClientRect: () => ({ left: 0, width: 300, right: 300 }),
    addEventListener(type, handler) { stripListeners[type] = handler; }
  };
  const context = {
    previewIndex: 0, filmstripSizes: new Map(), filmstripFrame: 0,
    filmstripScrollTimer: 0, filmstripProgrammaticUntil: 0, filmstripPointerActive: false, filmstripUserScrolled: false,
    $: id => id === 'preview-strip' ? strip : { hidden: false },
    performance: { now: () => now },
    setTimeout(fn, ms) { const id = nextTimer++; timers.set(id, { fn, at: now + ms }); return id; },
    clearTimeout(id) { timers.delete(id); },
    cancelAnimationFrame(id) { canceled.push(id); },
    showPreview(index, opening, direction) { switches.push({ index, opening, direction }); context.previewIndex = index; },
    updateFilmstripWidth(animate, direction) { snaps.push({ animate, direction }); },
    window: { addEventListener(type, handler) { windowListeners[type] = handler; } }
  };
  vm.createContext(context);
  vm.runInContext(source.slice(source.indexOf('function filmstripNearestIndex('), source.indexOf('function centerFilmstrip(')), context);
  const advance = ms => { now += ms; for (const [id, timer] of Array.from(timers)) { if (timer.at <= now) { timers.delete(id); timer.fn(); } } };
  assert.equal(typeof stripListeners.scroll, 'function');
  assert.equal(typeof stripListeners.pointerdown, 'function');
  assert.equal(typeof windowListeners.pointerup, 'function');

  // Scrolling while idle waits for the strip to settle, then switches to the centered thumbnail.
  buttons[0].center = 20; buttons[1].center = 150; buttons[2].center = 280;
  stripListeners.scroll();
  assert.equal(timers.size, 1);
  assert.equal(switches.length, 0);
  advance(100);
  assert.deepEqual(switches, [{ index: 1, opening: false, direction: 1 }]);
  assert.equal(context.previewIndex, 1);

  // Programmatic centering scroll events are ignored so clicks/arrows do not double-switch.
  context.filmstripProgrammaticUntil = now + 390;
  stripListeners.scroll();
  assert.equal(timers.size, 0);
  advance(390);
  stripListeners.scroll();
  assert.equal(timers.size, 1);
  advance(100);
  assert.equal(switches.length, 1, 'same centered thumbnail must not reload the media');
  assert.deepEqual(snaps, [{ animate: true, direction: undefined }], 'centered current thumbnail snaps into place');

  // A touch drag takes over a running programmatic animation; releasing selects the new center.
  context.previewIndex = 0; now = 1000; context.filmstripFrame = 42; context.filmstripProgrammaticUntil = now + 390;
  buttons[0].center = -100; buttons[1].center = 30; buttons[2].center = 150;
  stripListeners.pointerdown({ pointerType: 'touch', button: 0 });
  stripListeners.scroll();
  assert.deepEqual(canceled, [42]);
  assert.equal(context.filmstripFrame, 0);
  assert.equal(context.filmstripProgrammaticUntil, 0);
  assert.equal(timers.size, 0, 'selection waits for the finger to lift');
  advance(250);
  assert.equal(switches.length, 1);
  windowListeners.pointerup({ type: 'pointerup' });
  assert.equal(timers.size, 1);
  advance(100);
  assert.deepEqual(switches.at(-1), { index: 2, opening: false, direction: 1 });
  assert.equal(context.previewIndex, 2);

  // pointercancel (browser pan takeover) clears the animation ignore window, so momentum scroll still selects.
  now = 2000; context.filmstripFrame = 9; context.filmstripProgrammaticUntil = now + 390; context.filmstripUserScrolled = false;
  buttons[0].center = 150; buttons[1].center = 280; buttons[2].center = 400;
  stripListeners.pointerdown({ pointerType: 'touch', button: 0 });
  windowListeners.pointercancel({ type: 'pointercancel' });
  assert.ok(canceled.includes(9));
  assert.equal(context.filmstripProgrammaticUntil, 0);
  stripListeners.scroll();
  assert.equal(timers.size, 1);
  advance(100);
  assert.deepEqual(switches.at(-1), { index: 0, opening: false, direction: -1 });
  assert.equal(context.previewIndex, 0);

  // Non-primary mouse presses on the strip do not start a drag.
  stripListeners.pointerdown({ pointerType: 'mouse', button: 2 });
  assert.equal(context.filmstripPointerActive, false);
});
