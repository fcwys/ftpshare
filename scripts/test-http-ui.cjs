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
