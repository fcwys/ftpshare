'use strict';
import { mountViewer } from '/file-viewer/3.4.2/viewer.js';
(() => {
  const params = new URLSearchParams(location.search);
  const path = params.get('path') || '', name = params.get('name') || path.split('/').pop() || '';
  const english = params.get('lang') === 'en';
  const locale = english ? 'en-US' : 'zh-CN';
  const extension = window.FTPSharePreviewType(name);
  let rendererExtension = extension;
  const get = id => document.getElementById(id);
  const message = document.getElementById('message');
  const text = (zh, en) => english ? en : zh;
  document.documentElement.lang = english ? 'en' : 'zh-CN';
  document.title = name + ' - ' + text('预览', 'Preview') + ' - FTP Share';
  document.getElementById('filename').textContent = name;
  get('filename').title = name;
  const download = document.getElementById('download');
  download.textContent = text('下载', 'Download');
  download.href = '/api/download?path=' + encodeURIComponent(path);
  const close = document.getElementById('close');
  close.setAttribute('aria-label', text('关闭', 'Close'));
  close.onclick = () => { window.close(); };
  let controller;
  let operationBusy = false;
  let lastState;
  let theme = 'light';
  let scrollbarObserver;
  let syncFrameScrollbars = () => {};
  function installScrollbars(root, css) {
    const style = document.createElement('style');
    style.textContent = css + '\n.code-toolbar,.drawing-toolbar,.xmind-toolbar,.cad-toolbar{display:none!important}';
    root.append(style);
    // Sandboxed HTML/email frames have opaque origins. Style their sanitized
    // srcdoc before loading; keep their sandbox and content policy intact.
    const updateFrame = frame => {
      const source = frame.getAttribute('srcdoc');
      if (!source) return;
      const doc = new DOMParser().parseFromString(source, 'text/html');
      let sheet = doc.head.querySelector('style[data-ftpshare-scrollbars]');
      if (sheet && sheet.textContent === css && doc.documentElement.dataset.scrollbarTheme === theme) return;
      if (!sheet) {
        sheet = doc.createElement('style');
        sheet.setAttribute('data-ftpshare-scrollbars', '');
        doc.head.append(sheet);
      }
      sheet.textContent = css;
      doc.documentElement.dataset.scrollbarTheme = theme;
      frame.srcdoc = '<!doctype html>\n' + doc.documentElement.outerHTML;
    };
    const updateTree = node => {
      if (node.nodeType !== Node.ELEMENT_NODE && node !== root) return;
      if (node.matches?.('iframe[srcdoc]')) updateFrame(node);
      node.querySelectorAll('iframe[srcdoc]').forEach(updateFrame);
    };
    syncFrameScrollbars = () => updateTree(root);
    scrollbarObserver = new MutationObserver(records => {
      for (const record of records) {
        if (record.type === 'attributes') updateFrame(record.target);
        else record.addedNodes.forEach(updateTree);
      }
    });
    scrollbarObserver.observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ['srcdoc'] });
    syncFrameScrollbars();
  }
  const search = get('document-search'), query = get('search-query');
  const labels = {
    'pdf-sidebar': ['文档目录', 'Document navigation'],
    'pdf-pages': ['页面导航', 'Page navigation'],
    'pdf-page': ['页码', 'Page number'],
    'pdf-previous': ['上一页', 'Previous page'],
    'pdf-next': ['下一页', 'Next page'],
    'pdf-rotation': ['旋转页面', 'Rotate pages'],
    'pdf-rotate-left': ['向左旋转', 'Rotate left'],
    'pdf-rotate-right': ['向右旋转', 'Rotate right'],
    'preview-toolbar': ['文档预览', 'Document preview'],
    'document-search': ['搜索文档', 'Search document'],
    'search-query': ['搜索文档', 'Search document'],
    'search-submit': ['搜索', 'Search'],
    'search-previous': ['上一个结果', 'Previous result'],
    'search-next': ['下一个结果', 'Next result'],
    'search-clear': ['清除搜索', 'Clear search'],
    'document-zoom': ['缩放', 'Zoom'],
    'zoom-out': ['缩小', 'Zoom out'],
    'zoom-level': ['重置缩放', 'Reset zoom'],
    'zoom-reset': ['原始大小', 'Actual size'],
    'zoom-in': ['放大', 'Zoom in'],
    'document-print': ['打印', 'Print'],
    'document-export': ['导出 HTML', 'Export HTML']
  };
  for (const [id, words] of Object.entries(labels)) {
    get(id).setAttribute('aria-label', text(...words));
    get(id).title = text(...words);
  }
  query.placeholder = text('搜索文档', 'Search document');
  get('search-submit').textContent = text('搜索', 'Search');
  get('document-print').textContent = text('打印', 'Print');
  function syncCodeSummary(ready) {
    const host = get('viewer');
    const summary = ready && (host.shadowRoot || host).querySelector('.code-toolbar strong');
    get('code-summary').hidden = !summary;
    get('code-summary').textContent = summary ? (name.includes('.') ? extension.toUpperCase() : name) + ' · ' + summary.textContent : '';
  }
  function syncToolbar(state) {
    if (!state) return;
    lastState = state;
    const ready = state.ready && !state.loading && !state.error;
    syncCodeSummary(ready);
    const disabled = !ready || operationBusy;
    const availability = state.availability || {};
    const pdf = ready && state.viewState?.renderer === 'pdf';
    for (const id of ['pdf-sidebar', 'pdf-pages', 'pdf-rotation']) get(id).hidden = !pdf;
    const view = state.viewState;
    if (pdf) {
      if (document.activeElement !== get('pdf-page')) get('pdf-page').value = view.page || 1;
      get('pdf-page').max = view.pageCount || 1;
      get('pdf-page-count').textContent = view.pageCount || 0;
      get('pdf-angle').textContent = (view.rotation || 0) + '°';
      get('pdf-sidebar').setAttribute('aria-pressed', String(!!view.navigation?.visible));
      get('pdf-page').disabled = get('pdf-sidebar').disabled = get('pdf-rotate-left').disabled = get('pdf-rotate-right').disabled = disabled;
      get('pdf-previous').disabled = disabled || view.page <= 1;
      get('pdf-next').disabled = disabled || view.page >= view.pageCount;
    }
    const resetLabel = pdf ? text('适应宽度', 'Fit width') : text('重置缩放', 'Reset zoom');
    get('zoom-level').title = resetLabel;
    get('zoom-level').setAttribute('aria-label', resetLabel);
    const renderer = controller?.getApi()?.getRenderer?.(rendererExtension);
    search.hidden = !ready || !renderer?.capabilities?.search;
    query.disabled = get('search-submit').disabled = disabled;
    const result = state.search;
    const total = result?.total || 0;
    get('search-count').textContent = (total ? result.currentIndex + 1 : 0) + '/' + total;
    get('search-previous').disabled = get('search-next').disabled = disabled || total < 1;
    get('search-clear').disabled = disabled || (!query.value && !result?.query);
    get('document-zoom').hidden = !ready || !availability.zoom;
    get('zoom-level').textContent = state.zoom?.label || '100%';
    get('zoom-out').disabled = disabled || !availability.zoomOut || !state.zoom?.canZoomOut;
    get('zoom-in').disabled = disabled || !availability.zoomIn || !state.zoom?.canZoomIn;
    get('zoom-level').disabled = get('zoom-reset').disabled = disabled || !availability.zoomReset || !state.zoom?.canReset;
    if (pdf) get('zoom-reset').disabled = disabled || Math.abs((view.scale || 1) - 1) < 0.001;
    get('document-print').hidden = !ready || !availability.print;
    get('document-export').hidden = !ready || !availability.exportHtml;
    get('document-print').disabled = get('document-export').disabled = disabled;
    get('document-theme').disabled = disabled;
  }
  async function operate(action) {
    if (!controller || operationBusy) return;
    const focused = document.activeElement;
    operationBusy = true;
    get('action-message').hidden = true;
    syncToolbar(lastState);
    try { await action(); }
    catch (error) {
      console.error('Document preview operation failed:', error);
      get('action-message').textContent = text('操作失败，请重试或下载后打开。', 'Operation failed. Try again or download the file to open it.');
      get('action-message').hidden = false;
    } finally {
      operationBusy = false;
      syncToolbar(controller.getState());
      if (focused && !focused.disabled && focused.isConnected && !focused.closest('[hidden]')) focused.focus({ preventScroll: true });
    }
  }
  search.onsubmit = event => {
    event.preventDefault();
    const value = query.value.trim();
    operate(() => value ? controller.searchDocument(value) : controller.clearDocumentSearch());
  };
  query.oninput = () => syncToolbar(lastState);
  get('search-previous').onclick = () => operate(() => controller.previousSearchResult());
  get('search-next').onclick = () => operate(() => controller.nextSearchResult());
  const clearSearch = () => { query.value = ''; return operate(() => controller.clearDocumentSearch()); };
  get('search-clear').onclick = clearSearch;
  get('zoom-out').onclick = () => operate(() => controller.zoomOut());
  get('zoom-in').onclick = () => operate(() => controller.zoomIn());
  get('zoom-level').onclick = () => operate(() => controller.resetZoom());
  get('zoom-reset').onclick = () => operate(() => rendererExtension === 'pdf'
    ? controller.applyViewState({ scale: 1 }, { source: 'user', action: 'zoom-change' })
    : controller.resetZoom());
  const applyPdf = (change, action) => operate(() => {
    const view = controller.getViewState();
    if (view?.renderer !== 'pdf') return;
    return controller.applyViewState(change(view), { source: 'user', action });
  });
  get('pdf-sidebar').onclick = () => applyPdf(view => ({ navigation: { visible: !view.navigation?.visible } }), 'navigation-toggle');
  get('pdf-previous').onclick = () => applyPdf(view => ({ page: view.page - 1 }), 'page-step');
  get('pdf-next').onclick = () => applyPdf(view => ({ page: view.page + 1 }), 'page-step');
  get('pdf-pages').onsubmit = event => {
    event.preventDefault();
    const page = Number(get('pdf-page').value);
    if (!Number.isInteger(page) || page < 1) return;
    get('pdf-page').blur();
    applyPdf(() => ({ page }), 'page-change');
  };
  get('pdf-page').onblur = () => { if (lastState?.viewState?.renderer === 'pdf') get('pdf-page').value = lastState.viewState.page || 1; };
  get('pdf-rotate-left').onclick = () => applyPdf(view => ({ rotation: (view.rotation + 270) % 360 }), 'rotation-change');
  get('pdf-rotate-right').onclick = () => applyPdf(view => ({ rotation: (view.rotation + 90) % 360 }), 'rotation-change');
  get('document-print').onclick = () => operate(() => controller.printRenderedHtml());
  get('document-export').onclick = () => operate(() => controller.exportRenderedHtml());
  get('document-theme').onclick = () => operate(async () => {
    const next = theme === 'light' ? 'dark' : 'light';
    await controller.update({ options: { theme: next, locale } });
    theme = next;
    document.documentElement.dataset.theme = theme;
    syncFrameScrollbars();
    get('theme-moon').hidden = theme === 'dark';
    get('theme-sun').hidden = theme !== 'dark';
    const label = theme === 'dark' ? text('切换到浅色模式', 'Switch to light mode') : text('切换到深色模式', 'Switch to dark mode');
    get('document-theme').setAttribute('aria-label', label);
    get('document-theme').title = label;
    get('document-theme').setAttribute('aria-pressed', String(theme === 'dark'));
  });
  get('document-theme').setAttribute('aria-label', text('切换到深色模式', 'Switch to dark mode'));
  get('document-theme').title = text('切换到深色模式', 'Switch to dark mode');
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (search.contains(event.target)) { event.preventDefault(); clearSearch(); }
      else window.close();
    } else if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'f' && !search.hidden) {
      event.preventDefault(); query.focus();
    }
  });
  const failed = error => {
    if (error) console.error('Document preview failed:', error);
    document.getElementById('viewer').setAttribute('aria-busy', 'false');
    message.hidden = false;
    if (error === 401 || error === 403) {
      message.textContent = error === 401 ? text('身份验证失败', 'Authentication failed') : text('拒绝访问', 'Access denied');
      return;
    }
    message.textContent = text('无法预览此文件。请确认服务与文档在线预览已启用、已登录，或下载后打开。', 'Unable to preview this file. Check that the service and document preview are enabled and you are signed in, or download it to open.');
    if (window.FTPSharePreviewAliases?.[extension]) message.textContent = text('无法预览此 WPS 文件。支持 Office 兼容格式的 WPS 文档；旧版私有格式、加密或损坏的文件请下载后使用 WPS 打开。', 'Unable to preview this WPS file. Office-compatible WPS documents are supported; download legacy proprietary, encrypted or damaged files to open in WPS.');
  };
  async function start() {
    message.textContent = text('正在加载预览…', 'Loading preview…');
    if (!(window.FTPSharePreviewExtensions || []).includes(extension)) { failed(); return; }
    const response = await fetch('/api/list?path=', { credentials: 'same-origin' });
    if (!response.ok) { failed(response.status); return; }
    if (!(await response.json()).documentPreview) { failed(403); return; }
    const sourceUrl = '/api/document?path=' + encodeURIComponent(path);
    const alias = window.FTPSharePreviewAliases?.[extension];
    if (extension === 'mmd' || extension === 'mermaid') rendererExtension = 'ftpshare-mermaid';
    if (alias) {
      // WPS extensions can wrap either binary Office or OOXML data. Read only
      // the container signature; keep the original name and download URL.
      const signature = await fetch(sourceUrl, { credentials: 'same-origin', headers: { Range: 'bytes=0-7' } });
      if (signature.status !== 206) { if (signature.body) await signature.body.cancel(); failed(signature.status); return; }
      const bytes = new Uint8Array(await signature.arrayBuffer());
      const ole = [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1];
      if (ole.every((byte, index) => bytes[index] === byte)) rendererExtension = alias[0];
      else if (bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 3 && bytes[3] === 4) rendererExtension = alias[1];
      else { failed(); return; }
    }
    const scrollbarResponse = await fetch('/scrollbars.css', { credentials: 'same-origin' });
    if (!scrollbarResponse.ok) throw new Error('Unable to load scrollbar styles');
    const scrollbarCss = await scrollbarResponse.text();
    controller = mountViewer(document.getElementById('viewer'), {
      url: sourceUrl, filename: name, type: rendererExtension,
      onStateChange: syncToolbar,
      options: {
        locale, theme: 'light', toolbar: false, pdf: { toolbar: false },
        onRenderStatus(status) {
          if (status.scope !== 'document') return;
          if (status.state === 'error') failed(status.error);
          else if (status.state === 'ready') {
            message.hidden = true;
            document.getElementById('viewer').setAttribute('aria-busy', 'false');
            syncCodeSummary(true);
          }
        }
      }
    }, { onError: failed });
    installScrollbars(document.getElementById('viewer').shadowRoot || document.getElementById('viewer'), scrollbarCss);
    syncToolbar(controller.getState());
    // The viewer owns format-specific loading and error messages after mounting.
    message.hidden = true;
  }
  window.addEventListener('pagehide', () => {
    scrollbarObserver?.disconnect();
    if (controller) controller.destroy();
  });
  start().catch(failed);
})();
