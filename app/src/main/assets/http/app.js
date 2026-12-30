'use strict';
const $ = id => document.getElementById(id);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

let language = 'zh-CN';
const ENGLISH = {
  "上传到": "Upload to",
  "身份验证失败": "Authentication failed",
  "拒绝访问": "Access denied",
  "预览": "Preview",
  "文档预览": "Document preview",
  "文档预览方式": "Document preview mode",
  "当前页": "Current page",
  "新页面": "New page",
  "最大化": "Maximize",
  "还原": "Restore",
  "文件共享 - FTP Share": "File Sharing - FTP Share",
  "文件共享": "File Sharing",
  "与手机的连接已断开，请检查HTTP服务是否已经启动": "Connection to the phone was lost. Check that the HTTP service is running.",
  "位置": "Locations",
  "侧栏": "Sidebar",
  "收起侧栏": "Collapse sidebar",
  "展开侧栏": "Expand sidebar",
  "更多": "More",
  "更多操作": "More actions",
  "搜索": "Search",
  "搜索文件": "Search files",
  "清除搜索": "Clear search",
  "共享内容": "Shared files",
  "收藏目录": "Favorites",
  "返回上一级": "Go to parent folder",
  "全选": "Select all",
  "取消": "Cancel",
  "选择": "Select",
  "图标大小": "Icon size",
  "缩小": "Zoom out",
  "放大": "Zoom in",
  "视图": "View",
  "排序": "Sort",
  "新建文件夹": "New folder",
  "下载所选项目": "Download selected items",
  "删除所选项目": "Delete selected items",
  "上传": "Upload",
  "名称": "Name",
  "大小": "Size",
  "类型": "Type",
  "修改日期": "Date modified",
  "文件列表": "File list",
  "路径": "Path",
  "文件夹是空的": "This folder is empty",
  "切换侧栏": "Toggle sidebar",
  "返回": "Back",
  "切换全屏": "Toggle full screen",
  "退出全屏": "Exit full screen",
  "缩放": "Zoom",
  "缩略图": "Thumbnails",
  "下载": "Download",
  "删除": "Delete",
  "快捷键": "Keyboard shortcuts",
  "上一个": "Previous",
  "下一个": "Next",
  "上一张": "Previous",
  "下一张": "Next",
  "缩略图列表": "Thumbnail strip",
  "预览快捷键": "Preview shortcuts",
  "关闭快捷键": "Close shortcuts",
  "播放/暂停": "Play / pause",
  "快进 1 秒": "Forward 1 second",
  "后退 1 秒": "Back 1 second",
  "展开/收起缩略图": "Show / hide thumbnails",
  "展开或收起缩略图": "Show or hide thumbnails",
  "网格": "Grid",
  "列表": "List",
  "升序": "Ascending",
  "降序": "Descending",
  "上传文件": "Upload files",
  "上传文件夹": "Upload folder",
  "打开": "Open",
  "重命名": "Rename",
  "复制": "Copy",
  "剪切": "Cut",
  "添加到侧栏": "Add to sidebar",
  "粘贴": "Paste",
  "刷新": "Refresh",
  "显示隐藏文件": "Show hidden files",
  "不显示隐藏文件": "Hide hidden files",
  "视图方式": "View as",
  "视图样式": "View as",
  "切换视图样式": "Switch view",
  "设置": "Settings",
  "登录其他用户": "Sign in as another user",
  "退出登录": "Sign out",
  "从侧栏中移除": "Remove from sidebar",
  "添加备注名": "Add label",
  "修改备注名": "Edit label",
  "重置宽度": "Reset width",
  "重置全部": "Reset all",
  "关闭": "Close",
  "多选": "Select multiple",
  "连续选择": "Select range",
  "切换视图": "Switch view",
  "登录文件共享": "Sign in to File Sharing",
  "用户名": "Username",
  "密码": "Password",
  "登录": "Sign in",
  "输入文件夹名称": "Enter folder name",
  "创建": "Create",
  "文件删除后将无法恢复": "Deleted files cannot be recovered",
  "应用全部": "Apply to all",
  "停止": "Stop",
  "跳过": "Skip",
  "保留两者": "Keep both",
  "替换": "Replace",
  "选择了多个文件，请选择下载方式": "Choose how to download these files",
  "注意: 分开下载时，请允许浏览器下载多个文件，如果文件较多，建议选择打包下载方式。": "Allow multiple downloads in your browser, or download a ZIP for many files.",
  "主题": "Theme",
  "语言": "Language",
  "主题色": "Theme color",
  "蓝色": "Blue",
  "紫色": "Purple",
  "粉色": "Pink",
  "红色": "Red",
  "橙色": "Orange",
  "黄色": "Yellow",
  "绿色": "Green",
  "系统": "System",
  "浅色": "Light",
  "深色": "Dark",
  "简体中文": "简体中文",
  "上传失败": "Upload failed",
  "好的": "OK",
  "移动文件": "Move files",
  "确认": "Confirm",
  "正在上传": "Uploading",
  "上传进度": "Upload progress",
  "连接已断开": "Connection lost",
  "服务响应异常": "Invalid server response",
  "请求失败": "Request failed",
  "文件夹": "Folder",
  "文件": "File",
  "文件夹 ": "Folder ",
  "文件 ": "File ",
  "浏览器拦截了新窗口，请允许弹出窗口后重试": "Allow pop-ups in your browser and try again.",
  "当前网格视图，切换到列表": "Grid view; switch to list",
  "当前列表视图，切换到网格": "List view; switch to grid",
  "搜索结果": "Search results",
  "当前用户没有上传权限": "You do not have permission to upload",
  "当前用户无上传权限": "You do not have permission to upload",
  "当前用户没有删除权限": "You do not have permission to delete",
  "当前用户没有修改权限": "You do not have permission to edit",
  "当前用户没有写入权限": "You do not have permission to write",
  "已在侧栏中": "Already in sidebar",
  "没有找到匹配的文件": "No matching files",
  "试试其他关键词": "Try another search",
  "这里暂时没有文件": "No files here yet",
  "，升序": ", ascending",
  "，降序": ", descending",
  "，点击排序": ", click to sort",
  "已退出登录": "Signed out",
  "已新建文件夹": "Folder created",
  "已重命名": "Renamed",
  "正在删除...": "Deleting…",
  "剪贴板为空": "The clipboard is empty",
  "不能将文件夹移动到自身内部": "A folder cannot be moved inside itself",
  "服务端已关闭 ZIP 打包下载": "ZIP downloads are disabled",
  "打包下载（1项）": "Download ZIP (1 item)",
  "已添加到侧栏": "Added to sidebar",
  "已从侧栏中移除": "Removed from sidebar",
  "已更新备注名": "Label updated",
  "已取消上传": "Upload cancelled",
  "提示": "Notice",
  "请等待当前上传完成": "Wait for the current upload to finish",
  "未知": "Unknown",
  "即将完成": "Finishing…",
  "上传成功": "Upload complete",
  "目标位置无效": "Invalid destination",
  "无法读取拖入的文件：": "Cannot read dropped files: ",
  "登录成功": "Signed in",
  "浏览器无法播放该视频": "Your browser cannot play this video",
  "浏览器无法显示该图片": "Your browser cannot display this image",
  "已选择{count}项 - FTP Share": "{count} selected - FTP Share",
  "{count}项": "{count} items",
  "确认删除“{name}”吗？": "Delete “{name}”?",
  "确认删除“{name}”等{count}项吗？": "Delete “{name}” and the other selected items ({count} total)?",
  "已删除{count}个项目": "Deleted {count} items",
  "已剪切{count}个项目": "Cut {count} items",
  "已复制{count}个项目": "Copied {count} items",
  "此位置已存在{type}“{name}”，要替换吗？": "A {type} named “{name}” already exists here. Replace it?",
  "已移动{count}个项目": "Moved {count} items",
  "已粘贴{count}个项目": "Pasted {count} items",
  "分开下载（{count}项）": "Download separately ({count} items)",
  "已开始下载{count}个项目": "Started downloading {count} items",
  "确认把文件移动到“{name}”里吗？": "Move the files to “{name}”?",
  "{hours}小时{minutes}分钟": "{hours}h {minutes}m",
  "{minutes}分{seconds}秒": "{minutes}m {seconds}s",
  "{seconds}秒": "{seconds}s",
  "大约剩余{time}": "About {time} remaining",
  "用户名或密码错误": "Incorrect username or password",
  "请登录后访问": "Please sign in",
  "请求或文件操作失败": "The request or file operation failed",
  "此网段不允许访问": "Access from this network is not allowed",
  "请求无效": "Invalid request",
  "请求头无效": "Invalid request headers",
  "重复请求头": "Duplicate request header",
  "请使用设备 IP 地址访问": "Use the device IP address",
  "方法不支持": "Method not supported",
  "需要 Content-Length": "Content-Length is required",
  "请求验证失败": "Request validation failed",
  "登录信息过长": "Sign-in information is too long",
  "登录编码无效": "Invalid sign-in information",
  "登录会话已满，请稍后重试": "Too many sessions. Try again later.",
  "共享目录不存在": "Shared folder not found",
  "文件夹不存在": "Folder not found",
  "ZIP 打包下载未开启": "ZIP downloads are disabled",
  "选择的项目过多": "Too many selected items",
  "请选择 1–1000 个项目": "Select 1–1000 items",
  "选择路径无效": "Invalid selected path",
  "选择的文件不存在": "A selected file was not found",
  "下载任务已满": "Too many downloads",
  "下载任务无效或已过期": "This download has expired or is invalid",
  "文件不存在": "File not found",
  "文件夹 ZIP 下载未开启": "Folder ZIP downloads are disabled",
  "文件夹打包不支持HEAD请求": "HEAD requests are not supported for folder downloads",
  "此文件类型不支持预览": "Preview is unavailable for this file type",
  "文件已存在，未覆盖": "A file with this name already exists",
  "无法创建目录": "Cannot create folder",
  "无法保存文件或文件已存在": "Cannot save the file, or a file with this name already exists",
  "同名文件或文件夹已存在": "A file or folder with this name already exists",
  "无法创建文件夹": "Cannot create folder",
  "媒体文件缩略图未启用": "Media thumbnails are disabled",
  "缩略图正在生成，请稍后重试": "Thumbnails are being generated. Try again shortly.",
  "请输入搜索关键词": "Enter a search term",
  "路径无效": "Invalid path",
  "收藏位置已达上限": "The favorites limit has been reached",
  "备注名称不能超过80个字符": "Labels cannot exceed 80 characters",
  "收藏位置不存在": "Favorite not found",
  "操作无效": "Invalid action",
  "不能重命名共享根目录": "The shared root folder cannot be renamed",
  "同名项目已存在": "An item with this name already exists",
  "重命名失败": "Rename failed",
  "不能删除共享根目录": "The shared root folder cannot be deleted",
  "删除失败": "Delete failed",
  "冲突处理方式无效": "Invalid conflict action",
  "源文件不存在": "Source file not found",
  "目标文件夹不存在": "Destination folder not found",
  "不能移动到自身或其子目录": "Cannot move an item into itself or its subfolders",
  "不能复制到自身或其子目录": "Cannot copy an item into itself or its subfolders",
  "目标位置存在同名项目": "An item with this name already exists at the destination",
  "无法替换目标项目": "Cannot replace the destination item",
  "移动失败": "Move failed",
  "复制失败": "Copy failed",
  "未找到页面": "Page not found",
  "需要有效的 Content-Length": "A valid Content-Length is required",
  "无法读取目录": "Cannot read folder",
  "请求内容过长": "Request is too large",
  "此文件类型不支持缩略图": "Thumbnails are unavailable for this file type",
  "无法解码此图片": "Cannot decode this image",
  "无法生成缩略图": "Cannot generate thumbnail",
  "缩略图编码失败": "Cannot encode thumbnail",
  "名称无效": "Invalid name",
  "名称不能包含: /  ? * : | < >": "Names cannot contain: / ? * : | < >",
  "请输入有效名称，名称不能包含 / \\ ? * : | < >": "Enter a valid name without reserved characters."
};
function t(key, values = {}) {
  if (key === 'Authentication failed') key = '身份验证失败';
  if (key === 'Access denied') key = '拒绝访问';
  const text = language === 'en' ? (ENGLISH[key] || key) : key;
  return String(text).replace(/\{(\w+)\}/g, (match, name) => Object.prototype.hasOwnProperty.call(values, name) ? String(values[name]) : match);
}
function applyLanguage(refresh = false) {
  document.documentElement.lang = language;
  for (const element of $$('[data-i18n]')) element.textContent = t(element.dataset.i18n);
  for (const attribute of ['aria-label', 'title', 'placeholder'])
    for (const element of $$('[data-i18n-' + attribute + ']')) element.setAttribute(attribute, t(element.getAttribute('data-i18n-' + attribute)));
  updateThemeControls(); updateViewButton(); updateDocumentPreviewControls();
  $('sort-button').replaceChildren(document.createTextNode(t('排序')), caretSvg());
  $('preview-close').title = t('返回');
  $('preview-immersive').title = t($('media-preview').classList.contains('immersive') ? '退出全屏' : '切换全屏');
  $('preview-filmstrip').title = t('展开或收起缩略图'); $('preview-shortcuts').title = t('快捷键');
  if (refresh && user) { render(); renderPathHeader(); updateMenuStates(); }
}

const NS = 'http://www.w3.org/2000/svg';
const iconPaths = {
  phone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M10 5h4M10 19h4"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  cut: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="m8.5 7.5 12 11m-12-1 12-11M10 12l-2-1"/>',
  paste: '<path d="M9 5H5v16h14V5h-4M9 10h6M9 14h6M9 18h4"/><rect x="9" y="2" width="6" height="5" rx="1"/>',
  keyboard: '<rect x="2" y="6" width="20" height="12" rx="2"/><path d="M5 9h1m2 0h1m2 0h1m2 0h1m2 0h2M5 12h1m2 0h1m2 0h1m2 0h1m2 0h2M7 15h10"/>',
  sidebar: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16M5.5 8h1M5.5 11h1"/>',
  folder: '<path d="M3 8V5a1 1 0 0 1 1-1h5l3 3h8a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8h18"/>',
  folderPlus: '<path d="M20 12v7a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5l3 3h3M3 9h11M19 3v6M16 6h6"/>',
  download: '<path d="M12 3v12m-4-4 4 4 4-4M5 17v3h14v-3"/>',
  upload: '<path d="M12 17V5m-4 4 4-4 4 4M5 17v3h14v-3"/>',
  list: '<path d="M8 5h13M8 12h13M8 19h13"/><circle cx="3.5" cy="5" r=".8" fill="currentColor" stroke="none"/><circle cx="3.5" cy="12" r=".8" fill="currentColor" stroke="none"/><circle cx="3.5" cy="19" r=".8" fill="currentColor" stroke="none"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  sort: '<path d="m7 8 5-5 5 5M7 16l5 5 5-5"/>',
  more: '<circle cx="12" cy="12" r="9"/><circle cx="7.5" cy="12" r=".9" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r=".9" fill="currentColor" stroke="none"/><circle cx="16.5" cy="12" r=".9" fill="currentColor" stroke="none"/>',
  refresh: '<path d="M20 12a8 8 0 1 1-2.34-5.66M20 4v5h-5"/>',
  back: '<path d="m14 4-8 8 8 8"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
  edit: '<path d="m16 3 5 5L8 21H3v-5L16 3Zm-2 2 5 5"/>',
  remove: '<path d="M10 3H4v18h6M9 12h12m-5-5 5 5-5 5"/>',
  open: '<path d="M8 3H3v5m13-5h5v5M3 16v5h5m8 0h5v-5"/>',
  login: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="9" r="3"/><path d="M5.5 18.5c1.5-4.5 11.5-4.5 13 0"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13M10 10v7M14 10v7"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 8.9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87V9c.16.55.68.94 1.27.94H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1.06Z"/>',
  link: '<path d="M10 13.5a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1"/><path d="M14 10.5a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/>'
};
function svgIcon(name) {
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24'); svg.setAttribute('fill', 'none'); svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.65'); svg.setAttribute('stroke-linecap', 'round'); svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true'); svg.classList.add('ui-icon'); svg.innerHTML = iconPaths[name] || iconPaths.folder; return svg;
}
function caretSvg() {
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 10 14'); svg.setAttribute('fill', 'none'); svg.setAttribute('stroke', 'currentColor'); svg.setAttribute('stroke-width', '1.4'); svg.setAttribute('stroke-linecap', 'round'); svg.setAttribute('stroke-linejoin', 'round'); svg.setAttribute('aria-hidden', 'true'); svg.classList.add('ui-caret'); svg.innerHTML = '<path d="M2 4.5 5 1.5l3 3M2 9.5l3 3 3-3"/>'; return svg;
}
function chevronSvg() {
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 8 12'); svg.setAttribute('fill', 'none'); svg.setAttribute('stroke', 'currentColor'); svg.setAttribute('stroke-width', '1.4'); svg.setAttribute('stroke-linecap', 'round'); svg.setAttribute('stroke-linejoin', 'round'); svg.setAttribute('aria-hidden', 'true'); svg.innerHTML = '<path d="m1.5 1.5 4.5 4.5-4.5 4.5"/>'; return svg;
}
function checkSvg() {
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 14 14'); svg.setAttribute('fill', 'none'); svg.setAttribute('stroke', 'currentColor'); svg.setAttribute('stroke-width', '1.9'); svg.setAttribute('stroke-linecap', 'round'); svg.setAttribute('stroke-linejoin', 'round'); svg.setAttribute('aria-hidden', 'true'); svg.innerHTML = '<path d="m2.5 7.2 3 3 6-6.2"/>'; return svg;
}
const folderPath = 'M64 480H448c35.3 0 64-28.7 64-64V160c0-35.3-28.7-64-64-64H288c-10.1 0-19.6-4.7-25.6-12.8L243.2 57.6C231.1 41.5 212.1 32 192 32H64C28.7 32 0 60.7 0 96V416c0 35.3 28.7 64 64 64z';
let folderSvgTemplate = null;
function folderSvg() {
  if (!folderSvgTemplate) { const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('viewBox', '0 0 512 512'); svg.setAttribute('aria-hidden', 'true'); svg.innerHTML = '<path fill="currentColor" d="' + folderPath + '"/>'; folderSvgTemplate = svg; }
  return folderSvgTemplate.cloneNode(true);
}
const filePage = '<path d="M34.9998 7.95719V36C34.9998 38.2091 33.209 40 30.9998 40H9C6.79086 40 5 38.2091 5 36V4C5 1.79086 6.79086 0 9 0H26.3367L34.9998 7.95719Z" fill="#F2F4F7"/><path d="M34.9998 7.95719H27.3367C26.7844 7.95719 26.3367 7.50947 26.3367 6.95719V0L34.9998 7.95719Z" fill="#D8DBDF"/>';
const fileOsWindows = '<rect x="11" y="22" width="18" height="12" rx="2" fill="#0878D1"/><path d="M13.5 24.3 19 23.5v4.1h-5.5v-3.3Zm7-1 6-.8v5.1h-6v-4.3Zm-7 5.5H19v4.2l-5.5-.8v-3.4Zm7 0h6v5.2l-6-.8v-4.4Z" fill="white"/>';
const fileOsLinux = '<circle cx="20" cy="27.5" r="8.5" fill="#E95420"/><path d="M16.1 27.8c-.5-1.1-.5-3.1.4-4.1.7-.9 1.3-1 1.7-2.5.5-1.6 2.9-1.5 3.4 0 .4 1.5 1 1.6 1.7 2.5.9 1 .9 3 .4 4.1l1.4 2.4c.4.7-.2 1.5-.9 1.2l-2-1.1h-4.6l-2 1.1c-.7.3-1.3-.5-.9-1.2l1.4-2.4Z" fill="white"/><circle cx="18.2" cy="25.2" r=".7" fill="#E95420"/><circle cx="21.8" cy="25.2" r=".7" fill="#E95420"/><path d="m19 27.5 1 1 1-1" stroke="#E95420" stroke-width=".8" stroke-linecap="round" stroke-linejoin="round"/>';
const fileOsMac = '<circle cx="20" cy="27.5" r="8.5" fill="#252A31"/><path d="M21.1 22.1c.4-.5 1.1-.9 1.8-.9 0 .7-.3 1.4-.8 1.9-.5.5-1.2.8-1.8.7 0-.6.3-1.2.8-1.7Zm3.5 7.7c-.4.9-.7 1.3-1.3 2.1-.8 1.1-1.9 1.1-2.4.3-.4-.6-.7-.8-1.2-.8s-.9.3-1.2.8c-.6.8-1.6.8-2.4-.3-1.7-2.2-2.5-5.2-1.3-6.6.8-1 2.2-1 3.3-.5.6.3 1 .4 1.6.1 1.7-.9 3.6-.1 4 1.4-1.8.7-1.9 2.8.9 3.5Z" fill="white"/>';
// Small, self-contained SVG marks share the file page and scale in every view.
// Labels are fixed artwork constants, never interpolated from a file name.
function codeBadge(label, color, ink = '#fff') {
  return '<rect x="9" y="18" width="22" height="17" rx="3" fill="' + color + '"/><text x="20" y="29.5" fill="' + ink + '" text-anchor="middle" font-family="Arial,sans-serif" font-size="' + (label.length > 3 ? 6 : label.length > 2 ? 7.5 : 10) + '" font-weight="700">' + label + '</text>';
}
function codeHex(label, color) {
  return '<path d="m20 16 11 6v11l-11 6-11-6V22Z" fill="' + color + '"/><text x="20" y="31" fill="white" text-anchor="middle" font-family="Arial,sans-serif" font-size="' + (label.length > 1 ? 8 : 13) + '" font-weight="700">' + label + '</text>';
}
function codeAtom(color, label) {
  return '<g fill="none" stroke="' + color + '" stroke-width="1.25"><ellipse cx="20" cy="25" rx="10" ry="3.8"/><ellipse cx="20" cy="25" rx="10" ry="3.8" transform="rotate(60 20 25)"/><ellipse cx="20" cy="25" rx="10" ry="3.8" transform="rotate(120 20 25)"/></g><circle cx="20" cy="25" r="1.8" fill="' + color + '"/><rect x="13" y="33" width="14" height="6" rx="1" fill="' + color + '"/><text x="20" y="37.8" text-anchor="middle" fill="white" font-family="Arial,sans-serif" font-size="5" font-weight="700">' + label + '</text>';
}
const codeFileTypes = [
  ['codeJavascript', ['JS', 'MJS', 'CJS'], codeBadge('JS', '#F3D34A', '#292D34')],
  ['codeTypescript', ['TS', 'MTS', 'CTS'], codeBadge('TS', '#3178C6')],
  ['codeReact', ['JSX', 'REACT'], codeAtom('#1687A7', 'JSX')],
  ['codeReactTs', ['TSX'], codeAtom('#3178C6', 'TSX')],
  ['codeVue', ['VUE'], '<path d="m9 19 11 18 11-18h-6l-5 8-5-8Z" fill="#35A879"/><path d="m15 19 5 8 5-8h-4l-1 2-1-2Z" fill="#34556A"/>'],
  ['codeHtml', ['HTML', 'HTM'], '<path d="m10 17 2 18 8 3 8-3 2-18Z" fill="#DD5A32"/><path d="M25 21H15l.5 6H24l-.5 5-3.5 1-3.5-1-.2-2" fill="none" stroke="white" stroke-width="2" stroke-linejoin="round"/>'],
  ['codeCss', ['CSS'], '<path d="m10 17 2 18 8 3 8-3 2-18Z" fill="#5362BC"/><path d="M15 21h10l-.6 5H18m6.4 0-.8 6-3.6 1-3.5-1-.2-2" fill="none" stroke="white" stroke-width="2" stroke-linejoin="round"/>'],
  ['codePython', ['PY'], '<path d="M20 17c-6 0-7 1-7 4v3h9v2H11c-4 0-4 9 0 9h3v-4c0-3 2-5 5-5h7v-5c0-3-1-4-6-4Z" fill="#397EB0"/><path d="M20 39c6 0 7-1 7-4v-3h-9v-2h11c4 0 4-9 0-9h-3v4c0 3-2 5-5 5h-7v5c0 3 1 4 6 4Z" fill="#F0C94E"/><circle cx="17" cy="20" r="1" fill="white"/><circle cx="23" cy="36" r="1" fill="#514625"/>'],
  ['codeJava', ['JAVA', 'JSP'], '<path d="M13 25h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5Zm12 1h2a3 3 0 0 1 0 6h-3M11 37h17" fill="none" stroke="#377DB0" stroke-width="1.8" stroke-linejoin="round"/><path d="M18 22c-6-4 7-4 2-9m3 9c-4-3 5-4 3-7" fill="none" stroke="#D35D33" stroke-width="1.6" stroke-linecap="round"/>'],
  ['codeKotlin', ['KT', 'KTS'], '<path d="M10 17h21L20 27l11 11H10Z" fill="#9764CB"/><path d="M10 17h21L10 38Z" fill="#5878D1"/><path d="M21 17h10L20 27l-5-5Z" fill="#E58C4C"/>'],
  ['codeC', ['C'], codeHex('C', '#477BA8')],
  ['codeCpp', ['CC', 'CPP', 'CXX', 'C++'], codeHex('C++', '#3067AF')],
  ['codeHeader', ['H'], codeHex('H', '#6D8BA1')],
  ['codeCppHeader', ['HPP', 'HH', 'HXX', 'H++'], codeHex('H++', '#526FA2')],
  ['codeCsharp', ['CS'], codeHex('C#', '#8860B5')],
  ['codeGo', ['GO'], codeBadge('GO', '#168FA9')],
  ['codeRust', ['RS'], '<path d="m20 16 2 3 4-1 1 4 4 2-2 4 2 4-4 2-1 4-4-1-2 3-2-3-4 1-1-4-4-2 2-4-2-4 4-2 1-4 4 1Z" fill="#A4603C"/><circle cx="20" cy="28" r="7" fill="#F8EEE5"/><text x="20" y="32" text-anchor="middle" fill="#824728" font-family="Arial,sans-serif" font-size="11" font-weight="700">R</text>'],
  ['codePhp', ['PHP'], '<ellipse cx="20" cy="27" rx="12" ry="8" fill="#777CB2"/><text x="20" y="30" text-anchor="middle" fill="white" font-family="Arial,sans-serif" font-style="italic" font-size="8" font-weight="700">php</text>'],
  ['codeRuby', ['RB', 'GEMSPEC', 'PODSPEC', 'THOR', 'IRB'], '<path d="m14 18 13 1 5 9-12 10L8 28Z" fill="#C84651"/><path d="m14 18 2 10 4 10 6-10 1-9M8 28h24m-18-10 12 10" fill="none" stroke="#F7ADB0" stroke-width="1.1" stroke-linejoin="round"/>'],
  ['codeSwift', ['SWIFT'], '<rect x="9" y="17" width="22" height="21" rx="5" fill="#E9753F"/><path d="M12 24c6 7 11 8 14 5-1-4-4-7-7-9 3 4 4 6 4 7l-8-6 6 7-9-4c2 6 8 10 13 7l3 2-1-5" fill="white"/>'],
  ['codeShell', ['SH', 'BASH', 'ZSH'], '<rect x="9" y="18" width="22" height="18" rx="3" fill="#345C50"/><path d="m13 23 4 4-4 4m7 0h6" fill="none" stroke="#B5F1C4" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>'],
  ['codeJson', ['JSON', 'JSON5', 'JSONC'], '<rect x="9" y="18" width="22" height="18" rx="3" fill="#B58A2E"/><path d="M17 22h-2v4l-2 1 2 1v4h2m6-10h2v4l2 1-2 1v4h-2" fill="none" stroke="white" stroke-width="1.5" stroke-linejoin="round"/><circle cx="20" cy="25" r=".8" fill="white"/><circle cx="20" cy="29" r=".8" fill="white"/>'],
  ['codeXml', ['XML', 'XHTML', 'RSS', 'ATOM', 'XSD', 'XSL', 'PLIST', 'XJB', 'WSF'], codeBadge('XML', '#D17B35')],
  ['codeYaml', ['YAML', 'YML'], codeBadge('YML', '#BF5269')],
  ['codeToml', ['TOML'], codeBadge('TOML', '#98634C')],
  ['codeIni', ['INI', 'CONF', 'CFG', 'PROPERTIES', 'ENV', 'EDITORCONFIG'], codeBadge('INI', '#667E91')],
  ['codeSql', ['SQL'], '<path d="M9 21v12c0 5 22 5 22 0V21" fill="#367EAB"/><ellipse cx="20" cy="21" rx="11" ry="4" fill="#71AECE"/><text x="20" y="32" text-anchor="middle" fill="white" font-family="Arial,sans-serif" font-size="7.5" font-weight="700">SQL</text>'],
  ['codeDiff', ['DIFF', 'PATCH'], '<rect x="9" y="18" width="22" height="18" rx="3" fill="#E8EEF1"/><path d="M12 24h7m-3.5-3.5v7" stroke="#24835C" stroke-width="2" stroke-linecap="round"/><path d="M22 30h6" stroke="#CF5359" stroke-width="2" stroke-linecap="round"/>'],
  ['codeProto', ['PROTO'], codeBadge('PB', '#558B83')],
  ['codeHcl', ['HCL'], codeBadge('HCL', '#7756B7')],
  ['codeNotebook', ['IPYNB'], '<ellipse cx="20" cy="27" rx="10" ry="7" fill="none" stroke="#D98237" stroke-width="2.3"/><circle cx="12" cy="17" r="2" fill="#8796A8"/><circle cx="28" cy="37" r="1.5" fill="#8796A8"/><text x="20" y="29.5" text-anchor="middle" fill="#B36B26" font-family="Arial,sans-serif" font-size="7" font-weight="700">NB</text>'],
  ['codeTex', ['TEX'], codeBadge('TeX', '#3C847B')],
  ['codeHttp', ['HTTP'], '<rect x="9" y="18" width="22" height="18" rx="3" fill="#477EBB"/><path d="M12 24h15l-3-3m3 9H12l3 3" fill="none" stroke="white" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>'],
  ['codeGraph', ['GV'], '<path d="M20 21v6m0 0H11v7m9-7h9v7" fill="none" stroke="#8A6BB5" stroke-width="1.6"/><rect x="16" y="16" width="8" height="6" rx="1.5" fill="#8A6BB5"/><rect x="7" y="32" width="8" height="6" rx="1.5" fill="#B69BD9"/><rect x="25" y="32" width="8" height="6" rx="1.5" fill="#B69BD9"/>'],
  ['codeBdl', ['BDL'], codeBadge('BDL', '#647EB6')],
  ['codeBundle', ['BUNDLE'], codeBadge('BNDL', '#65766A')],
  ['codeScss', ['SCSS'], codeBadge('Sass', '#BF6290')],
  ['codeLess', ['LESS'], codeBadge('Less', '#365B8B')],
  ['codeLua', ['LUA'], codeBadge('Lua', '#343982')],
  ['codeR', ['R'], codeBadge('R', '#3976B8')],
  ['codePerl', ['PL', 'PM'], codeBadge('PL', '#47779A')],
  ['codeObjectiveC', ['MM', 'OBJC'], codeHex('ObjC', '#568CAB')],
  ['codeVisualBasic', ['VB'], codeBadge('VB', '#7250A1')],
  ['codeGraphql', ['GRAPHQL', 'GQL'], codeHex('GQL', '#C64E9C')],
  ['codeMake', ['MK', 'MAK'], codeBadge('MK', '#718A42')],
  ['codeGit', ['GITIGNORE', 'GITATTRIBUTES'], codeBadge('Git', '#D26047')],
  ['codeSubtitle', ['SRT', 'VTT', 'ASS', 'SSA'], codeBadge('SUB', '#58908A')],
  ['codePowershell', ['PS1', 'PSM1'], codeBadge('PS', '#3778B6')],
  ['codeBatch', ['BAT', 'CMD'], codeBadge('CMD', '#556878')],
  ['codeDart', ['DART'], codeBadge('Dart', '#258CAD')],
  ['codeSvelte', ['SVELTE'], codeBadge('S', '#DA633E')],
  ['codeMarkupText', ['RST', 'ADOC'], codeBadge('TXT', '#718599')],
  ['codeMermaid', ['MMD', 'MERMAID'], codeHex('MMD', '#A95C96')]
];
const codeFileKinds = new Map(codeFileTypes.flatMap(([kind, extensions]) => extensions.map(extension => [extension, kind])));
const fileArtwork = {
  apk: `<g clip-path="url(#clip0_60313_1127)">
    <g clip-path="url(#clip1_60313_1127)">
    <path d="M20 21.87C14.7612 21.87 10.4617 25.8817 10 31H30C29.5383 25.8817 25.2387 21.87 20 21.87ZM23.8246 27.2829C23.8246 26.8229 24.1975 26.45 24.6575 26.45C25.1175 26.45 25.4904 26.8229 25.4904 27.2829C25.4904 27.7429 25.1175 28.1158 24.6575 28.1158C24.1975 28.1158 23.8246 27.7429 23.8246 27.2829ZM15.3425 28.1158C14.8825 28.1158 14.5096 27.7429 14.5096 27.2829C14.5096 26.8229 14.8825 26.45 15.3425 26.45C15.8025 26.45 16.1754 26.8229 16.1754 27.2829C16.1754 27.7429 15.8025 28.1158 15.3425 28.1158Z" fill="#30DC80"/>
    <path d="M24.1825 24.047C24.1242 24.047 24.0654 24.0325 24.0117 24.0012C23.8479 23.9066 23.7921 23.6975 23.8862 23.5337L26.0517 19.7804C26.1462 19.6162 26.3554 19.56 26.5192 19.655C26.6829 19.7495 26.7387 19.9587 26.6446 20.1225L24.4792 23.8758C24.4158 23.9858 24.3008 24.047 24.1825 24.047Z" fill="#30DC80"/>
    <path d="M15.8175 24.047C15.6991 24.047 15.5841 23.9854 15.5208 23.8758L13.3558 20.1225C13.2612 19.9587 13.3175 19.7495 13.4808 19.655C13.6441 19.56 13.8537 19.6162 13.9483 19.7804L16.1137 23.5337C16.2083 23.6979 16.1521 23.907 15.9883 24.0012C15.9346 24.0325 15.8758 24.047 15.8175 24.047Z" fill="#30DC80"/>
    </g>
    </g>
    <defs>
    <clipPath id="clip0_60313_1127">
    <rect width="40" height="40" fill="white"/>
    </clipPath>
    <clipPath id="clip1_60313_1127">
    <rect width="20" height="20" fill="white" transform="translate(10 16)"/>
    </clipPath>
    </defs>`,
  audio: `<path d="M17.5 22.5153V22.2809C17.5 21.7012 17.8906 21.2262 18.4469 21.086L25.2668 19.2625C25.3824 19.2316 25.5035 19.2276 25.6209 19.2509C25.7382 19.2742 25.8487 19.3242 25.9437 19.3969C26.0387 19.4696 26.1157 19.5632 26.1688 19.6704C26.2219 19.7776 26.2497 19.8956 26.25 20.0153V20.8746" stroke="#DD2590" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M26.25 25.5599V28.6849C26.25 29.2283 25.9012 29.6846 25.3906 29.8568L24.5312 30.1693C23.5195 30.5099 22.5 29.7623 22.5 28.6849C22.4977 28.4082 22.5835 28.1379 22.745 27.9132C22.9065 27.6884 23.1354 27.5209 23.3984 27.4349L25.3906 26.726C25.9012 26.5541 26.25 26.1033 26.25 25.5599ZM26.25 25.5599V16.2654C26.2497 16.2056 26.2357 16.1467 26.2091 16.0931C26.1824 16.0396 26.1438 15.9929 26.0963 15.9566C26.0487 15.9203 25.9935 15.8955 25.9348 15.8839C25.8761 15.8724 25.8156 15.8745 25.7578 15.89L17.9688 17.9842C17.8329 18.0225 17.7134 18.1045 17.6287 18.2174C17.544 18.3304 17.4988 18.468 17.5 18.6092V27.4373M17.5 27.4373C17.5 27.9806 17.1512 28.4373 16.6406 28.6092L14.6094 29.3123C14.0672 29.4951 13.75 29.9849 13.75 30.5623C13.75 31.6396 14.7859 32.3806 15.7812 32.0467L16.6406 31.7342C17.1512 31.5623 17.5 31.106 17.5 30.5623V27.4373Z" stroke="#DD2590" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  code: `<path d="M22.6667 30L26.6667 26L22.6667 22" stroke="#344054" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M17.3333 22L13.3333 26L17.3333 30" stroke="#344054" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>`,
  csv: `<path d="M12.2012 27.489C12.2012 26.967 12.3062 26.511 12.5162 26.121C12.7322 25.731 13.0292 25.431 13.4072 25.221C13.7912 25.011 14.2292 24.906 14.7212 24.906C15.3512 24.906 15.8762 25.071 16.2962 25.401C16.7222 25.731 17.0012 26.196 17.1332 26.796H15.4952C15.3572 26.412 15.0902 26.22 14.6942 26.22C14.4122 26.22 14.1872 26.331 14.0192 26.553C13.8512 26.769 13.7672 27.081 13.7672 27.489C13.7672 27.897 13.8512 28.212 14.0192 28.434C14.1872 28.65 14.4122 28.758 14.6942 28.758C15.0902 28.758 15.3572 28.566 15.4952 28.182H17.1332C17.0012 28.77 16.7222 29.232 16.2962 29.568C15.8702 29.904 15.3452 30.072 14.7212 30.072C14.2292 30.072 13.7912 29.967 13.4072 29.757C13.0292 29.547 12.7322 29.247 12.5162 28.857C12.3062 28.467 12.2012 28.011 12.2012 27.489ZM19.9994 30.072C19.5614 30.072 19.1714 29.997 18.8294 29.847C18.4874 29.697 18.2174 29.493 18.0194 29.235C17.8214 28.971 17.7104 28.677 17.6864 28.353H19.2074C19.2254 28.527 19.3064 28.668 19.4504 28.776C19.5944 28.884 19.7714 28.938 19.9814 28.938C20.1734 28.938 20.3204 28.902 20.4224 28.83C20.5304 28.752 20.5844 28.653 20.5844 28.533C20.5844 28.389 20.5094 28.284 20.3594 28.218C20.2094 28.146 19.9664 28.068 19.6304 27.984C19.2704 27.9 18.9704 27.813 18.7304 27.723C18.4904 27.627 18.2834 27.48 18.1094 27.282C17.9354 27.078 17.8484 26.805 17.8484 26.463C17.8484 26.175 17.9264 25.914 18.0824 25.68C18.2444 25.44 18.4784 25.251 18.7844 25.113C19.0964 24.975 19.4654 24.906 19.8914 24.906C20.5214 24.906 21.0164 25.062 21.3764 25.374C21.7424 25.686 21.9524 26.1 22.0064 26.616H20.5844C20.5604 26.442 20.4824 26.304 20.3504 26.202C20.2244 26.1 20.0564 26.049 19.8464 26.049C19.6664 26.049 19.5284 26.085 19.4324 26.157C19.3364 26.223 19.2884 26.316 19.2884 26.436C19.2884 26.58 19.3634 26.688 19.5134 26.76C19.6694 26.832 19.9094 26.904 20.2334 26.976C20.6054 27.072 20.9084 27.168 21.1424 27.264C21.3764 27.354 21.5804 27.504 21.7544 27.714C21.9344 27.918 22.0274 28.194 22.0334 28.542C22.0334 28.836 21.9494 29.1 21.7814 29.334C21.6194 29.562 21.3824 29.742 21.0704 29.874C20.7644 30.006 20.4074 30.072 19.9994 30.072ZM25.234 28.56L26.323 24.978H27.961L26.179 30H24.28L22.498 24.978H24.145L25.234 28.56Z" fill="#475467"/>`,
  document: `<path d="M28.875 15.125H14.2917C13.7161 15.125 13.25 15.5911 13.25 16.1667V19.8141H29.9167V16.1667C29.9167 15.5911 29.4505 15.125 28.875 15.125Z" fill="url(#paint0_linear_60313_1144)"/>
    <path d="M13.25 29.2156V32.8333C13.25 33.4088 13.7161 33.875 14.2917 33.875H28.875C29.4505 33.875 29.9167 33.4088 29.9167 32.8333V29.2156H13.25Z" fill="url(#paint1_linear_60313_1144)"/>
    <path d="M13.25 19.8141H29.9167V24.5026H13.25V19.8141Z" fill="url(#paint2_linear_60313_1144)"/>
    <path d="M13.25 24.5026H29.9167V29.2161H13.25V24.5026Z" fill="url(#paint3_linear_60313_1144)"/>
    <path opacity="0.05" d="M18.6245 18.7709H13.25V31.2709H18.6245C19.6833 31.2709 20.5417 30.4125 20.5417 29.3537V20.6881C20.5417 19.6292 19.6833 18.7709 18.6245 18.7709Z" fill="black"/>
    <path opacity="0.07" d="M18.5693 30.7499H13.25V18.9442H18.5693C19.4672 18.9442 20.1948 19.6718 20.1948 20.5697V29.1244C20.1943 30.0223 19.4667 30.7499 18.5693 30.7499Z" fill="black"/>
    <path opacity="0.09" d="M18.5135 30.2292H13.25V19.1183H18.5135C19.25 19.1183 19.8469 19.7152 19.8469 20.4516V28.8959C19.8474 29.6323 19.25 30.2292 18.5135 30.2292Z" fill="black"/>
    <path d="M18.4583 29.7083H10.125C9.54949 29.7083 9.08334 29.2421 9.08334 28.6666V20.3333C9.08334 19.7578 9.54949 19.2916 10.125 19.2916H18.4583C19.0339 19.2916 19.5 19.7578 19.5 20.3333V28.6666C19.5 29.2421 19.0339 29.7083 18.4583 29.7083Z" fill="url(#paint4_linear_60313_1144)"/>
    <path d="M16.5849 21.8959L15.7797 25.6792L14.8875 21.8959H13.7484L12.8281 25.7964L11.9984 21.8959H10.9797L12.2005 27.1042H13.4255L14.3177 23.0995L15.2104 27.1042H16.3828L17.6036 21.8959H16.5849Z" fill="white"/>
    <defs>
    <linearGradient id="paint0_linear_60313_1144" x1="21.5833" y1="19.7948" x2="21.5833" y2="15.3594" gradientUnits="userSpaceOnUse">
    <stop stop-color="#42A3F2"/>
    <stop offset="1" stop-color="#42A4EB"/>
    </linearGradient>
    <linearGradient id="paint1_linear_60313_1144" x1="21.5833" y1="33.875" x2="21.5833" y2="29.2156" gradientUnits="userSpaceOnUse">
    <stop stop-color="#11408A"/>
    <stop offset="1" stop-color="#103F8F"/>
    </linearGradient>
    <linearGradient id="paint2_linear_60313_1144" x1="21.5833" y1="3.94794" x2="21.5833" y2="3.91617" gradientUnits="userSpaceOnUse">
    <stop stop-color="#3079D6"/>
    <stop offset="1" stop-color="#297CD2"/>
    </linearGradient>
    <linearGradient id="paint3_linear_60313_1144" x1="13.25" y1="26.8593" x2="29.9167" y2="26.8593" gradientUnits="userSpaceOnUse">
    <stop stop-color="#1D59B3"/>
    <stop offset="1" stop-color="#195BBC"/>
    </linearGradient>
    <linearGradient id="paint4_linear_60313_1144" x1="9.47084" y1="19.6791" x2="19.2365" y2="29.4442" gradientUnits="userSpaceOnUse">
    <stop stop-color="#256AC2"/>
    <stop offset="1" stop-color="#1247AD"/>
    </linearGradient>
    </defs>`,
  image: `<path d="M26.25 18.125H13.75C12.7145 18.125 11.875 18.9645 11.875 20V30C11.875 31.0355 12.7145 31.875 13.75 31.875H26.25C27.2855 31.875 28.125 31.0355 28.125 30V20C28.125 18.9645 27.2855 18.125 26.25 18.125Z" stroke="#6938EF" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M23.125 23.125C23.8154 23.125 24.375 22.5654 24.375 21.875C24.375 21.1846 23.8154 20.625 23.125 20.625C22.4346 20.625 21.875 21.1846 21.875 21.875C21.875 22.5654 22.4346 23.125 23.125 23.125Z" stroke="#6938EF" stroke-width="1.5" stroke-miterlimit="10"/>
    <path d="M21.875 28.1195L18.3336 24.5848C18.1082 24.3595 17.8054 24.2287 17.4868 24.2193C17.1683 24.2099 16.8582 24.3224 16.6199 24.534L11.875 28.7527" stroke="#6938EF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M18.75 31.8777L23.568 27.0598C23.7883 26.839 24.0832 26.7085 24.3948 26.6941C24.7064 26.6796 25.0121 26.7822 25.252 26.9816L28.125 29.3777" stroke="#6938EF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  pdf: `<path d="M28.6132 26.2899C27.2686 24.852 23.5971 25.4378 22.7181 25.5443C21.4254 24.2661 20.5464 22.7218 20.2361 22.1893C20.7015 20.7514 21.0116 19.3135 21.0634 17.7692C21.0634 16.4378 20.5464 15 19.0984 15C18.5813 15 18.1158 15.3194 17.8572 15.7455C17.2368 16.8639 17.4953 19.1006 18.4778 21.3906C17.9091 23.0414 17.3919 24.639 15.944 27.4616C14.4444 28.1005 11.29 29.5917 11.0314 31.1894C10.9281 31.6686 11.0831 32.1481 11.4451 32.5207C11.8071 32.8403 12.2724 33 12.7379 33C14.6512 33 16.5127 30.2842 17.8056 27.994C18.8915 27.6213 20.598 27.0887 22.3044 26.7691C24.3211 28.5798 26.0792 28.846 27.0101 28.846C28.2511 28.846 28.7166 28.3135 28.8716 27.8341C29.1301 27.3018 28.975 26.7159 28.6132 26.2899ZM27.3203 27.1953C27.2686 27.5681 26.8033 27.9407 25.9759 27.7278C24.9933 27.4616 24.1143 26.9822 23.3387 26.3431C24.0109 26.2365 25.5104 26.0768 26.5964 26.2899C27.0101 26.3964 27.4238 26.6627 27.3203 27.1953ZM18.6847 16.2247C18.7881 16.065 18.9433 15.9585 19.0984 15.9585C19.5637 15.9585 19.6671 16.5443 19.6671 17.0236C19.6154 18.1421 19.4085 19.2603 19.0467 20.3255C18.2709 18.1952 18.4261 16.704 18.6847 16.2247ZM18.5813 26.5562C18.995 25.7041 19.5638 24.2129 19.7706 23.5738C20.236 24.3725 21.0116 25.3312 21.4254 25.7573C21.4254 25.8106 19.8223 26.1301 18.5813 26.5562ZM15.5303 28.6864C14.341 30.7101 13.0999 31.9881 12.4276 31.9881C12.3243 31.9881 12.2208 31.9349 12.1174 31.8816C11.9622 31.7751 11.9105 31.6153 11.9622 31.4024C12.1174 30.6568 13.4619 29.6449 15.5303 28.6864Z" fill="#D92D20"/>`,
  presentation: `<path d="M11.1667 24.5C11.1667 29.6776 15.3641 33.875 20.5417 33.875C25.7193 33.875 29.9167 29.6776 29.9167 24.5H20.5417H11.1667Z" fill="#D35230"/>
    <path d="M20.5417 15.125V24.5H29.9167C29.9167 19.3224 25.7193 15.125 20.5417 15.125Z" fill="#FF8F6B"/>
    <path d="M20.5417 15.125C15.3641 15.125 11.1667 19.3224 11.1667 24.5H20.5417V15.125Z" fill="#ED6C47"/>
    <path opacity="0.05" d="M20.5417 20.6881C20.5417 19.6292 19.6833 18.7709 18.6245 18.7709H13.1323C11.9047 20.3563 11.1667 22.3396 11.1667 24.5C11.1667 27.1646 12.2838 29.5641 14.0682 31.2709H18.6239C19.6833 31.2709 20.5417 30.4125 20.5417 29.3537V20.6881Z" fill="black"/>
    <path opacity="0.07" d="M18.5693 18.9442H13.0026C11.8542 20.5005 11.1667 22.4177 11.1667 24.4999C11.1667 26.9046 12.0797 29.0906 13.5682 30.7499H18.5693C19.4672 30.7499 20.1948 30.0223 20.1948 29.1244V20.5697C20.1943 19.6723 19.4667 18.9442 18.5693 18.9442Z" fill="black"/>
    <path opacity="0.09" d="M18.5135 19.1183H12.8729C11.801 20.6422 11.1667 22.4954 11.1667 24.5001C11.1667 26.6605 11.9047 28.6438 13.1323 30.2292H18.5135C19.25 30.2292 19.8469 29.6323 19.8469 28.8959V20.4516C19.8474 19.7152 19.25 19.1183 18.5135 19.1183Z" fill="black"/>
    <path d="M18.4583 29.7083H10.125C9.54949 29.7083 9.08334 29.2421 9.08334 28.6666V20.3333C9.08334 19.7578 9.54949 19.2916 10.125 19.2916H18.4583C19.0339 19.2916 19.5 19.7578 19.5 20.3333V28.6666C19.5 29.2421 19.0339 29.7083 18.4583 29.7083Z" fill="url(#paint0_linear_60313_1174)"/>
    <path d="M14.6422 21.9021H12.2083V27.1104H13.2625V25.2766H14.4479C15.425 25.2766 16.2172 24.4844 16.2172 23.5073V23.4771C16.2172 22.6073 15.512 21.9021 14.6422 21.9021ZM15.1094 23.6448C15.1094 24.0922 14.7464 24.4552 14.299 24.4552H13.2625V22.7235H14.299C14.7464 22.7235 15.1094 23.0865 15.1094 23.5339V23.6448Z" fill="white"/>
    <defs>
    <linearGradient id="paint0_linear_60313_1174" x1="9.38855" y1="19.5968" x2="18.8594" y2="29.0677" gradientUnits="userSpaceOnUse">
    <stop stop-color="#CA4E2A"/>
    <stop offset="1" stop-color="#B63016"/>
    </linearGradient>
    </defs>`,
  rar: `<path d="M35 15H5V25H35V15Z" fill="url(#paint0_linear_60109_923)"/>
    <path d="M35 15H5V6.66667C5 5.74583 5.74583 5 6.66667 5H33.3333C34.2542 5 35 5.74583 35 6.66667V15Z" fill="url(#paint1_linear_60109_923)"/>
    <path d="M33.3333 35H6.66667C5.74583 35 5 34.2542 5 33.3333V25H35V33.3333C35 34.2542 34.2542 35 33.3333 35Z" fill="url(#paint2_linear_60109_923)"/>
    <path opacity="0.05" d="M25.8334 5H14.1667V35H25.8334V5Z" fill="black"/>
    <path opacity="0.07" d="M25.4166 5H14.5833V35H25.4166V5Z" fill="black"/>
    <path d="M25 5H15V35H25V5Z" fill="url(#paint3_linear_60109_923)"/>
    <path d="M20 10C17.2383 10 15 12.2383 15 15V35H25V15C25 12.2383 22.7617 10 20 10Z" fill="url(#paint4_linear_60109_923)"/>
    <path opacity="0.05" d="M16.6667 26.6667C16.0583 26.6667 15.4917 26.5 15 26.2083V27.1583C15.5083 27.375 16.075 27.5 16.6667 27.5H23.3333C23.925 27.5 24.4917 27.375 25 27.1583V26.2083C24.5083 26.5 23.9417 26.6667 23.3333 26.6667H16.6667ZM24.1667 18.3333V23.3333C24.1667 23.7917 23.7917 24.1667 23.3333 24.1667H21.6667V22.5C21.6667 21.5833 20.9167 20.8333 20 20.8333C19.0833 20.8333 18.3333 21.5833 18.3333 22.5V24.1667H16.6667C16.2083 24.1667 15.8333 23.7917 15.8333 23.3333V18.3333C15.8333 17.875 15.4583 17.5 15 17.5V23.3333C15 24.25 15.75 25 16.6667 25H19.1667V22.5C19.1667 22.0417 19.5417 21.6667 20 21.6667C20.4583 21.6667 20.8333 22.0417 20.8333 22.5V25H23.3333C24.25 25 25 24.25 25 23.3333V17.5C24.5417 17.5 24.1667 17.875 24.1667 18.3333Z" fill="black"/>
    <path opacity="0.07" d="M24.5833 18.3333V23.3333C24.5833 24.025 24.025 24.5833 23.3333 24.5833H21.25V22.5C21.25 21.8083 20.6917 21.25 20 21.25C19.3083 21.25 18.75 21.8083 18.75 22.5V24.5833H16.6667C15.975 24.5833 15.4167 24.025 15.4167 23.3333V18.3333C15.4167 18.1 15.2333 17.9166 15 17.9166V23.3333C15 24.25 15.75 25 16.6667 25H19.1667V22.5C19.1667 22.0416 19.5417 21.6666 20 21.6666C20.4583 21.6666 20.8333 22.0416 20.8333 22.5V25H23.3333C24.25 25 25 24.25 25 23.3333V17.9166C24.7667 17.9166 24.5833 18.1 24.5833 18.3333ZM16.6667 26.6666C16.0583 26.6666 15.4917 26.5 15 26.2083V26.6916C15.5 26.9416 16.0667 27.0833 16.6667 27.0833H23.3333C23.9333 27.0833 24.5 26.9416 25 26.6916V26.2083C24.5083 26.5 23.9417 26.6666 23.3333 26.6666H16.6667Z" fill="black"/>
    <path d="M26.6666 19.1667V23.3333C26.6666 25.1667 25.1666 26.6667 23.3333 26.6667H16.6666C14.8333 26.6667 13.3333 25.1667 13.3333 23.3333V19.1667C13.3333 18.2458 14.0791 17.5 15 17.5V23.3333C15 24.2542 15.7458 25 16.6666 25H19.1666V22.5C19.1666 22.04 19.54 21.6667 20 21.6667C20.46 21.6667 20.8333 22.04 20.8333 22.5V25H23.3333C24.2541 25 25 24.2542 25 23.3333V17.5C25.9166 17.5 26.6666 18.25 26.6666 19.1667Z" fill="url(#paint5_linear_60109_923)"/>
    <defs>
    <linearGradient id="paint0_linear_60109_923" x1="20" y1="15" x2="20" y2="25" gradientUnits="userSpaceOnUse">
    <stop offset="0.233" stop-color="#41A5EE"/>
    <stop offset="0.317" stop-color="#3994DE"/>
    <stop offset="0.562" stop-color="#2366B4"/>
    <stop offset="0.751" stop-color="#154A9B"/>
    <stop offset="0.86" stop-color="#103F91"/>
    </linearGradient>
    <linearGradient id="paint1_linear_60109_923" x1="20" y1="5" x2="20" y2="15" gradientUnits="userSpaceOnUse">
    <stop offset="0.233" stop-color="#E8457C"/>
    <stop offset="0.272" stop-color="#E14177"/>
    <stop offset="0.537" stop-color="#B32C59"/>
    <stop offset="0.742" stop-color="#971E46"/>
    <stop offset="0.86" stop-color="#8C193F"/>
    </linearGradient>
    <linearGradient id="paint2_linear_60109_923" x1="20" y1="25" x2="20" y2="35" gradientUnits="userSpaceOnUse">
    <stop offset="0.233" stop-color="#33C481"/>
    <stop offset="0.325" stop-color="#2EB173"/>
    <stop offset="0.566" stop-color="#228353"/>
    <stop offset="0.752" stop-color="#1B673F"/>
    <stop offset="0.86" stop-color="#185C37"/>
    </linearGradient>
    <linearGradient id="paint3_linear_60109_923" x1="20" y1="5" x2="20" y2="35" gradientUnits="userSpaceOnUse">
    <stop offset="0.039" stop-color="#F8C819"/>
    <stop offset="0.282" stop-color="#AF4316"/>
    </linearGradient>
    <linearGradient id="paint4_linear_60109_923" x1="20" y1="10" x2="20" y2="35" gradientUnits="userSpaceOnUse">
    <stop stop-color="#EAAD29"/>
    <stop offset="0.245" stop-color="#D98E24"/>
    <stop offset="0.632" stop-color="#C0631C"/>
    <stop offset="0.828" stop-color="#B75219"/>
    <stop offset="0.871" stop-color="#A94917"/>
    <stop offset="0.949" stop-color="#943B13"/>
    <stop offset="1" stop-color="#8C3612"/>
    </linearGradient>
    <linearGradient id="paint5_linear_60109_923" x1="20" y1="17.5" x2="20" y2="26.6667" gradientUnits="userSpaceOnUse">
    <stop offset="0.613" stop-color="#E6E6E6"/>
    <stop offset="0.785" stop-color="#E4E4E4"/>
    <stop offset="0.857" stop-color="#DDDDDD"/>
    <stop offset="0.91" stop-color="#D1D1D1"/>
    <stop offset="0.953" stop-color="#BFBFBF"/>
    <stop offset="0.967" stop-color="#B8B8B8"/>
    </linearGradient>
    </defs>`,
  sevenZip: `<path d="M19.9584 24.582L17.6994 30H16.1244L18.4104 24.753H15.6114V23.439H19.9584V24.582ZM22.1738 28.731H24.3518V30H20.4548V28.776L22.5428 26.247H20.4728V24.978H24.3068V26.202L22.1738 28.731Z" fill="#475467"/>`,
  spreadsheet: `<path d="M29.9167 19.8125H21.5833V24.5H29.9167V19.8125Z" fill="#21A366"/>
    <path d="M29.9167 24.5H13.25V32.8333C13.25 33.4089 13.7161 33.875 14.2917 33.875H28.875C29.4505 33.875 29.9167 33.4089 29.9167 32.8333V24.5Z" fill="#185C37"/>
    <path d="M29.9167 24.5H21.5833V29.1875H29.9167V24.5Z" fill="#107C42"/>
    <path d="M21.5833 19.8125H13.25V24.5H21.5833V19.8125Z" fill="#3FA071"/>
    <path d="M28.875 15.125H21.5833V19.8125H29.9167V16.1667C29.9167 15.5911 29.4505 15.125 28.875 15.125Z" fill="#33C481"/>
    <path d="M14.2917 15.125H21.5833V19.8125H13.25V16.1667C13.25 15.5911 13.7161 15.125 14.2917 15.125Z" fill="#21A366"/>
    <path opacity="0.05" d="M18.6245 18.7709H13.25V31.2709H18.6245C19.6833 31.2709 20.5417 30.4125 20.5417 29.3537V20.6881C20.5417 19.6292 19.6833 18.7709 18.6245 18.7709Z" fill="black"/>
    <path opacity="0.07" d="M18.5693 30.7499H13.25V18.9442H18.5693C19.4672 18.9442 20.1948 19.6718 20.1948 20.5697V29.1244C20.1943 30.0223 19.4667 30.7499 18.5693 30.7499Z" fill="black"/>
    <path opacity="0.09" d="M18.5135 30.2292H13.25V19.1183H18.5135C19.25 19.1183 19.8469 19.7152 19.8469 20.4516V28.8959C19.8474 29.6323 19.25 30.2292 18.5135 30.2292Z" fill="black"/>
    <path d="M18.4583 29.7083H10.125C9.54949 29.7083 9.08334 29.2421 9.08334 28.6666V20.3333C9.08334 19.7578 9.54949 19.2916 10.125 19.2916H18.4583C19.0339 19.2916 19.5 19.7578 19.5 20.3333V28.6666C19.5 29.2421 19.0339 29.7083 18.4583 29.7083Z" fill="url(#paint0_linear_60313_1158)"/>
    <path d="M12.1078 21.8959H13.3505L14.3589 23.8511L15.4245 21.8959H16.5854L14.9859 24.5L16.6219 27.1042H15.3974L14.2984 25.0573L13.2042 27.1042H11.9615L13.6245 24.4907L12.1078 21.8959Z" fill="white"/>
    <defs>
    <linearGradient id="paint0_linear_60313_1158" x1="9.46095" y1="19.6692" x2="19.0078" y2="29.2161" gradientUnits="userSpaceOnUse">
    <stop stop-color="#18884F"/>
    <stop offset="1" stop-color="#0B6731"/>
    </linearGradient>
    </defs>`,
  text: `<path d="M17.0552 30.695V32H16.2722C15.7142 32 15.2792 31.865 14.9672 31.595C14.6552 31.319 14.4992 30.872 14.4992 30.254V28.256H13.8872V26.978H14.4992V25.754H16.0382V26.978H17.0462V28.256H16.0382V30.272C16.0382 30.422 16.0742 30.53 16.1462 30.596C16.2182 30.662 16.3382 30.695 16.5062 30.695H17.0552ZM20.8825 32L19.9195 30.605L19.1095 32H17.4445L19.1005 29.435L17.3995 26.978H19.1275L20.0905 28.364L20.9005 26.978H22.5655L20.8825 29.507L22.6105 32H20.8825ZM26.0025 30.695V32H25.2195C24.6615 32 24.2265 31.865 23.9145 31.595C23.6025 31.319 23.4465 30.872 23.4465 30.254V28.256H22.8345V26.978H23.4465V25.754H24.9855V26.978H25.9935V28.256H24.9855V30.272C24.9855 30.422 25.0215 30.53 25.0935 30.596C25.1655 30.662 25.2855 30.695 25.4535 30.695H26.0025Z" fill="#475467"/>`,
  video: `<path d="M24.6402 27.0635L27.8711 29.3377C27.9663 29.38 28.0705 29.3979 28.1743 29.3897C28.2781 29.3815 28.3782 29.3474 28.4655 29.2907C28.5529 29.234 28.6246 29.1563 28.6743 29.0648C28.724 28.9732 28.75 28.8708 28.75 28.7666V21.2369C28.75 21.1328 28.724 21.0303 28.6743 20.9388C28.6246 20.8473 28.5529 20.7696 28.4655 20.7129C28.3782 20.6561 28.2781 20.6221 28.1743 20.6139C28.0705 20.6057 27.9663 20.6235 27.8711 20.6658L24.6402 22.9401C24.5583 22.9977 24.4914 23.0742 24.4453 23.1632C24.3991 23.2521 24.375 23.3508 24.375 23.451V26.5526C24.375 26.6527 24.3991 26.7515 24.4453 26.8404C24.4914 26.9293 24.5583 27.0058 24.6402 27.0635Z" stroke="#155EEF" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M20.4688 30H13.2812C12.743 29.9985 12.2272 29.784 11.8466 29.4034C11.466 29.0228 11.2515 28.507 11.25 27.9688V22.0312C11.2515 21.493 11.466 20.9772 11.8466 20.5966C12.2272 20.216 12.743 20.0015 13.2812 20H20.4875C21.0207 20.0016 21.5317 20.2142 21.9087 20.5913C22.2858 20.9683 22.4984 21.4793 22.5 22.0125V27.9688C22.4985 28.507 22.284 29.0228 21.9034 29.4034C21.5228 29.784 21.007 29.9985 20.4688 30Z" stroke="#155EEF" stroke-width="1.5" stroke-miterlimit="10"/>`,
  zip: `<path d="M20 28.7725C18.8978 28.7725 18 27.5226 18 25.988V0H22V25.988C22 27.5226 21.1022 28.7725 20 28.7725Z" fill="#52525B"/>
    <path d="M20.9511 2.35127H19.04C18.7733 2.35127 18.5511 2.04189 18.5511 1.67063C18.5511 1.29937 18.7733 0.98999 19.04 0.98999H20.9511C21.2178 0.98999 21.44 1.29937 21.44 1.67063C21.44 2.04189 21.2266 2.35127 20.9511 2.35127Z" fill="#B9B9BA"/>
    <path d="M20.3822 4.66548H19.6266C19.36 4.66548 19.1378 4.3561 19.1378 3.98484C19.1378 3.61358 19.36 3.3042 19.6266 3.3042H20.3822C20.6489 3.3042 20.8711 3.61358 20.8711 3.98484C20.8711 4.36847 20.6489 4.66548 20.3822 4.66548Z" fill="#B9B9BA"/>
    <path d="M20.9511 6.85591H19.04C18.7733 6.85591 18.5511 6.54653 18.5511 6.17527C18.5511 5.80401 18.7733 5.49463 19.04 5.49463H20.9511C21.2178 5.49463 21.44 5.80401 21.44 6.17527C21.44 6.5589 21.2266 6.85591 20.9511 6.85591Z" fill="#B9B9BA"/>
    <path d="M20.3822 9.18244H19.6266C19.36 9.18244 19.1378 8.87306 19.1378 8.50181C19.1378 8.13055 19.36 7.82117 19.6266 7.82117H20.3822C20.6489 7.82117 20.8711 8.13055 20.8711 8.50181C20.8711 8.87306 20.6489 9.18244 20.3822 9.18244Z" fill="#B9B9BA"/>
    <path d="M20.9511 11.3729H19.04C18.7733 11.3729 18.5511 11.0635 18.5511 10.6922C18.5511 10.321 18.7733 10.0116 19.04 10.0116H20.9511C21.2178 10.0116 21.44 10.321 21.44 10.6922C21.44 11.0759 21.2266 11.3729 20.9511 11.3729Z" fill="#B9B9BA"/>
    <path d="M20.3822 13.6994H19.6266C19.36 13.6994 19.1378 13.39 19.1378 13.0188C19.1378 12.6475 19.36 12.3381 19.6266 12.3381H20.3822C20.6489 12.3381 20.8711 12.6475 20.8711 13.0188C20.8711 13.39 20.6489 13.6994 20.3822 13.6994Z" fill="#B9B9BA"/>
    <path d="M20.9511 15.8898H19.04C18.7733 15.8898 18.5511 15.5805 18.5511 15.2092C18.5511 14.8379 18.7733 14.5286 19.04 14.5286H20.9511C21.2178 14.5286 21.44 14.8379 21.44 15.2092C21.44 15.5928 21.2266 15.8898 20.9511 15.8898Z" fill="#B9B9BA"/>
    <path d="M20.3822 18.2164H19.6266C19.36 18.2164 19.1378 17.907 19.1378 17.5357C19.1378 17.1645 19.36 16.8551 19.6266 16.8551H20.3822C20.6489 16.8551 20.8711 17.1645 20.8711 17.5357C20.8711 17.907 20.6489 18.2164 20.3822 18.2164Z" fill="#B9B9BA"/>
    <path d="M20.9511 20.4068H19.04C18.7733 20.4068 18.5511 20.0974 18.5511 19.7262C18.5511 19.3549 18.7733 19.0455 19.04 19.0455H20.9511C21.2178 19.0455 21.44 19.3549 21.44 19.7262C21.44 20.0974 21.2266 20.4068 20.9511 20.4068Z" fill="#B9B9BA"/>
    <path d="M20.3822 22.7209H19.6266C19.36 22.7209 19.1378 22.4115 19.1378 22.0403C19.1378 21.669 19.36 21.3596 19.6266 21.3596H20.3822C20.6489 21.3596 20.8711 21.669 20.8711 22.0403C20.8711 22.4239 20.6489 22.7209 20.3822 22.7209Z" fill="#B9B9BA"/>
    <path d="M20.6666 22.7209H19.3333C18.9777 22.7209 18.6933 23.1169 18.6933 23.612V24.4164C18.6933 24.9114 18.9777 25.3074 19.3333 25.3074H19.3511L19.2355 26.3716L18.9244 29.2551C18.8266 30.1708 19.3333 31 20 31C20.6666 31 21.1733 30.1708 21.0755 29.2551L20.7644 26.3716L20.6489 25.3074H20.6755C21.0311 25.3074 21.3155 24.9114 21.3155 24.4164V23.612C21.3066 23.1293 21.0222 22.7209 20.6666 22.7209ZM20.5244 29.6511C20.5244 29.8367 20.4177 29.9976 20.2755 29.9976H19.7155C19.5822 29.9976 19.4666 29.8491 19.4666 29.6511V28.5126C19.4666 28.3269 19.5733 28.1661 19.7155 28.1661H20.2755C20.4089 28.1661 20.5244 28.3146 20.5244 28.5126V29.6511V29.6511Z" fill="#D9D9DB"/>
    <path d="M20.7644 26.384H19.2355L19.3511 25.3197H20.64L20.7644 26.384Z" fill="#BFBFBF"/>`,
  cadDwg: '<path d="M11 19h18v16H11z" fill="#C94F58"/><path d="m14 30 5-8 6 8h-9m3-8v10m5-10 3 10" stroke="white" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/><text x="20" y="17" fill="#B43C47" text-anchor="middle" font-family="Arial,sans-serif" font-size="5.5" font-weight="700">DWG</text>',
  cadDxf: '<path d="M11 19h18v16H11z" fill="#3C91AA"/><path d="m14 24 5 7m0-7-5 7m8-8v9m0-9h4m-4 4h3" stroke="white" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><text x="20" y="17" fill="#327D93" text-anchor="middle" font-family="Arial,sans-serif" font-size="5.5" font-weight="700">DXF</text>',
  drawio: '<path d="M20 22v5m-7 0h14m-14 0v3m14-3v3" stroke="#DC8134" stroke-width="1.5"/><rect x="16" y="18" width="8" height="6" rx="1.5" fill="#ED963E"/><rect x="9" y="29" width="8" height="6" rx="1.5" fill="#ED963E"/><rect x="23" y="29" width="8" height="6" rx="1.5" fill="#ED963E"/>',
  excalidraw: '<path d="m12 20 12-1 5 11-15 4-2-14Z" stroke="#8B6AC4" stroke-width="1.7" stroke-linejoin="round"/><path d="m15 31 2-5 8-8 3 3-8 8-5 2Z" fill="#A78BD4" stroke="#7252AE" stroke-width="1.2" stroke-linejoin="round"/>',
  xmind: '<path d="m18 26 7-6m-7 6 7 6" stroke="#D55A64" stroke-width="1.7"/><rect x="9" y="23" width="11" height="7" rx="2.5" fill="#E36B75"/><rect x="24" y="17" width="8" height="6" rx="2" fill="#EF9A81"/><rect x="24" y="29" width="8" height="6" rx="2" fill="#D981A9"/>',
  ...Object.fromEntries(codeFileTypes.map(([kind, , artwork]) => [kind, artwork])),
  windows: fileOsWindows, linux: fileOsLinux, mac: fileOsMac,
  disk: '<circle cx="20" cy="26" r="8.5" fill="#DCE5EF" stroke="#64748B" stroke-width="1.2"/><circle cx="20" cy="26" r="2.3" fill="#F2F4F7" stroke="#64748B" stroke-width="1.2"/><path d="m14.3 20.3 3 3m5.4 5.4 3 3M13 24a7.3 7.3 0 0 1 5-5" stroke="#94A3B8" stroke-width="1.4" stroke-linecap="round"/>',
  ofd: '<rect x="10" y="20" width="20" height="13" rx="2.5" fill="#D76B35"/><text x="20" y="28.9" fill="white" text-anchor="middle" font-family="Arial,sans-serif" font-size="7" font-weight="700">OFD</text>',
  wpsDocument: '<rect x="11" y="18" width="18" height="17" rx="2" fill="#E94C4C"/><path d="m14 23 1.8 7 4.2-5 4.2 5 1.8-7" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
  wpsSpreadsheet: '<rect x="11" y="18" width="18" height="17" rx="2" fill="#269F72"/><path d="M24 22h-6a2.3 2.3 0 0 0 0 4.5h4a2.3 2.3 0 0 1 0 4.5h-6" stroke="white" stroke-width="1.8" stroke-linecap="round"/>',
  wpsPresentation: '<rect x="11" y="18" width="18" height="17" rx="2" fill="#E98536"/><path d="M17 31v-9h4a3 3 0 0 1 0 6h-4" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  markdown: '<rect x="9.5" y="19.5" width="21" height="14" rx="2.5" fill="#526581"/><path d="M13 30v-7l3 3 3-3v7m4-7v7m-2.5-2.5L23 30l2.5-2.5" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
  email: '<rect x="10" y="20" width="20" height="14" rx="2.5" fill="#4B91CF"/><path d="m11.5 22 8.5 6 8.5-6m-17 10 5.5-5m11.5 5-5.5-5" stroke="white" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/>',
  ebook: '<path d="M20 20c-3-2-6-2.5-9-1.5v14c3-1 6-.5 9 1.5 3-2 6-2.5 9-1.5v-14c-3-1-6-.5-9 1.5Z" fill="#BA8840"/><path d="M20 21v11m-6-9 3 1m-3 3 3 1m6-4 3-1m-3 5 3-1" stroke="white" stroke-width="1.2" stroke-linecap="round"/>',
  font: '<path d="m11.5 32 5-13 5 13m-8.2-4h6.4m3.3-2.7c4-1.7 5.5.2 5.5 2.7v4m0-3.8c-7-1.4-7.2 5.6 0 2.4" stroke="#8E62AE" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  database: '<path d="M11.5 21v10c0 2 3.8 3.5 8.5 3.5s8.5-1.5 8.5-3.5V21" fill="#5689A9"/><ellipse cx="20" cy="21" rx="8.5" ry="3.5" fill="#88B5D0"/><path d="M11.5 26c0 2 3.8 3.5 8.5 3.5s8.5-1.5 8.5-3.5" stroke="#D9EFFC" stroke-width="1.2"/>',
  design: '<path d="m20 18 8 9-8 8-8-8Z" fill="#D277A5"/><path d="m20 21 4.5 6-4.5 5-4.5-5Z" fill="#FBE2F0"/><circle cx="20" cy="27" r="2" fill="#D277A5"/>',
  torrent: '<circle cx="20" cy="26" r="8.5" fill="#6E9D49"/><path d="M20 20v10m-4-4 4 4 4-4M15.5 33h9" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>'
};
function fileKind(ext) {
  const e = (ext || '').toUpperCase();
  if (codeFileKinds.has(e)) return codeFileKinds.get(e);
  if (/^(APK|APKS|XAPK|AAB|APKM)$/.test(e)) return 'apk';
  if (/^(EXE|MSI|COM|DLL|SYS|BAT|CMD|PS1)$/.test(e)) return 'windows';
  if (/^(ELF|APPIMAGE|DEB|RPM|RUN|BIN|SO)$/.test(e)) return 'linux';
  if (/^(APP|DMG|PKG|COMMAND|DYLIB)$/.test(e)) return 'mac';
  if (/^(ISO|IMG|NRG|MDF|MDS|CUE|UDF|VHD|VHDX|VMDK|VDI|QCOW|QCOW2|WIM|ESD)$/.test(e)) return 'disk';
  if (e === 'RAR') return 'rar';
  if (e === '7Z') return 'sevenZip';
  if (/^(ZIP|TAR|GZ|BZ|BZ2|XZ|TGZ|TBZ|TBZ2|TXZ|ZST|TZST|LZ|LZMA|LZ4|CAB)$/.test(e)) return 'zip';
  if (e === 'PDF') return 'pdf';
  if (e === 'OFD') return 'ofd';
  if (e === 'DWG') return 'cadDwg';
  if (e === 'DXF') return 'cadDxf';
  if (/^(DRAWIO|DIO)$/.test(e)) return 'drawio';
  if (e === 'EXCALIDRAW') return 'excalidraw';
  if (e === 'XMIND') return 'xmind';
  if (/^(MD|MARKDOWN|MKD|MKDOWN|MDOWN)$/.test(e)) return 'markdown';
  if (/^(EML|MSG|MBOX)$/.test(e)) return 'email';
  if (/^(WPS|WPT)$/.test(e)) return 'wpsDocument';
  if (/^(ET|ETT)$/.test(e)) return 'wpsSpreadsheet';
  if (/^(DPS|DPT)$/.test(e)) return 'wpsPresentation';
  if (/^(DOC|DOCX|DOCM|DOT|DOTM|DOTX|ODT|OTT|RTF|PAGES)$/.test(e)) return 'document';
  if (e === 'CSV') return 'csv';
  if (/^(XLS|XLSX|XLSM|XLSB|XLA|XLAM|XLT|XLTM|XLTX|ODS|OTS|FODS|TSV|NUMBERS)$/.test(e)) return 'spreadsheet';
  if (/^(PPT|PPTX|PPTM|PPS|PPSM|PPSX|POT|POTM|POTX|ODP|OTP|KEY)$/.test(e)) return 'presentation';
  if (/^(JPG|JPEG|JPE|PNG|GIF|WEBP|AVIF|BMP|ICO|HEIC|HEIF|TIF|TIFF|SVG|DNG|CR2|CR3|NEF|ARW|RAF|RW2)$/.test(e)) return 'image';
  if (/^(MP4|M4V|WEBM|OGV|MOV|MKV|AVI|3GP|3G2|MPEG|MPG|M2TS|MTS|FLV|WMV|VOB|RM|RMVB)$/.test(e)) return 'video';
  if (/^(MP3|FLAC|WAV|AAC|M4A|OGG|OGA|OPUS|WMA|AIFF|AIF|APE|ALAC|AMR|MID|MIDI|WEBA)$/.test(e)) return 'audio';
  if (/^(EPUB|MOBI|AZW|AZW3|FB2|CBZ|CBR|DJVU)$/.test(e)) return 'ebook';
  if (/^(TTF|OTF|TTC|OTC|WOFF|WOFF2|EOT)$/.test(e)) return 'font';
  if (/^(DB|DB3|SQLITE|SQLITE3|MDB|ACCDB|DBF)$/.test(e)) return 'database';
  if (/^(PSD|PSB|AI|EPS|SKETCH|FIG|XD|CDR|BLEND|OBJ|FBX|STL|DWG|DXF)$/.test(e)) return 'design';
  if (e === 'TORRENT') return 'torrent';
  if (/^(TXT|LOG|NFO|SRT|ASS|SSA|VTT|LRC|SUB)$/.test(e)) return 'text';
  if (/^(FISH|GROOVY|GRADLE|SCALA|SASS|STYL|PSQL|PRISMA|WAT|ASM)$/.test(e)) return 'code';
  return 'file';
}
const fileIconTemplates = new Map();
let fileIconId = 0;
function fileIcon(kind) {
  const artwork = fileArtwork[kind] || '';
  const page = kind === 'rar' ? '' : filePage;
  const hasDefinitions = artwork.includes('<defs>');
  let template = fileIconTemplates.get(kind);
  if (!template) {
    template = document.createElementNS(NS, 'svg');
    template.setAttribute('viewBox', '0 0 40 40');
    template.setAttribute('fill', 'none');
    template.setAttribute('aria-hidden', 'true');
    template.dataset.fileKind = kind;
    if (!hasDefinitions) template.innerHTML = page + artwork;
    fileIconTemplates.set(kind, template);
  }
  const icon = template.cloneNode(!hasDefinitions);
  if (hasDefinitions) {
    // A virtualized row can disappear while other copies of the same icon are visible.
    const prefix = 'file-icon-' + ++fileIconId + '-';
    icon.innerHTML = page + artwork.replaceAll('id="', 'id="' + prefix).replaceAll('url(#', 'url(#' + prefix);
  }
  return icon;
}
const referenceArtwork = {"newFolder":"<svg aria-hidden=\"true\" viewBox=\"0 0 22 15\"><path d=\"M6.59463 0.955645L7.04503 1.32204C7.47153 1.66923 7.80593 1.80218 8.36193 1.80218H12.8046C12.5568 2.27313 12.3846 2.78806 12.305 3.33188H7.95943C7.14453 3.33188 6.72273 3.1779 6.18663 2.73837L5.73483 2.37196C5.30253 2.019 4.97424 1.88633 4.42509 1.88633H2.92344C2.2179 1.88633 1.82707 2.25997 1.82707 2.97585V4.92374H12.3059C12.3754 5.40099 12.5173 5.8552 12.7203 6.2758H1.82707V12.2407C1.82707 13.001 2.22518 13.3717 2.95111 13.3717H15.5371C16.2575 13.3717 16.6611 13.001 16.6611 12.2477V9.19636C16.8896 9.23426 17.1246 9.25086 17.3632 9.25086C17.645 9.25086 17.9221 9.22716 18.1908 9.17556V12.3678C18.1908 14.0349 17.3201 14.9084 15.8309 14.9084H2.85881C1.17504 14.9084 0.297363 14.0376 0.297363 12.3678V2.84633C0.297363 1.20489 1.16198 0.359375 2.61375 0.359375H4.82756C5.63974 0.359375 6.04633 0.503935 6.59463 0.955645Z\" fill=\"currentColor\"/><path d=\"M21.3807 4.12376C21.3807 6.31926 19.5438 8.1429 17.3633 8.1429C15.1605 8.1429 13.3374 6.33317 13.3374 4.12376C13.3374 1.92268 15.1605 0.10791 17.3633 0.10791C19.5659 0.10791 21.3807 1.92131 21.3807 4.12376ZM16.8291 2.11387V3.59125H15.3473C15.0307 3.59125 14.8146 3.80493 14.8146 4.1254C14.8146 4.44588 15.034 4.65817 15.3473 4.65817H16.8291V6.14325C16.8291 6.45933 17.0358 6.67575 17.3633 6.67575C17.6823 6.67575 17.896 6.45933 17.896 6.14325V4.65817H19.3781C19.6928 4.65817 19.9022 4.44588 19.9022 4.1254C19.9022 3.80493 19.6928 3.59125 19.3781 3.59125H17.896V2.11387C17.896 1.79587 17.6823 1.57972 17.3633 1.57972C17.0358 1.57972 16.8291 1.79916 16.8291 2.11387Z\" fill=\"currentColor\"/></svg>","previewBack":"<svg width=\"13\" height=\"13\" viewBox=\"0 0 13 13\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g clip-path=\"url(#clip0_11365_6646)\"><path d=\"M0.255439 12.3447C0.597591 12.6799 1.16642 12.675 1.49314 12.3497L6.29462 7.53988L11.1012 12.348C11.4261 12.6799 11.9953 12.6783 12.3319 12.3431C12.6671 11.9996 12.6688 11.4373 12.3368 11.1109L7.5303 6.30419L12.3368 1.50601C12.6688 1.17273 12.6741 0.603516 12.3319 0.268315C11.9884 -0.0613106 11.4261 -0.0629575 11.1012 0.263381L6.29462 5.06851L1.49314 0.261735C1.16642 -0.0580238 0.59063 -0.0699151 0.255439 0.266668C-0.0741925 0.608817 -0.0692595 1.17766 0.250506 1.50436L5.05893 6.30419L0.250506 11.1126C-0.0692595 11.4324 -0.0811411 12.0081 0.255439 12.3447Z\" fill=\"currentColor\"></path></g><defs><clipPath id=\"clip0_11365_6646\"><rect width=\"12.5868\" height=\"12.5958\" fill=\"white\"></rect></clipPath></defs></svg>","immersive":"<svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g clip-path=\"url(#clip0_11365_6655)\"><path d=\"M0.852801 6.52879C1.34424 6.52879 1.69865 6.17758 1.69865 5.68614V5.12658L1.53545 2.67444L3.36362 4.59423L5.6076 6.86344C5.77195 7.02779 5.98056 7.1108 6.20772 7.1108C6.73151 7.1108 7.10713 6.75311 7.10713 6.22794C7.10713 5.99154 7.02058 5.77589 6.85091 5.61454L4.59119 3.35511L2.66585 1.53271L5.1401 1.70003H5.73546C6.22415 1.70003 6.5934 1.34424 6.5934 0.852805C6.5934 0.359706 6.2269 0 5.73546 0H1.4092C0.517424 0 0 0.517428 0 1.40783V5.68614C0 6.16926 0.359973 6.52879 0.852801 6.52879ZM9.29504 15.05H13.6213C14.5131 15.05 15.0305 14.5325 15.0305 13.6422V9.36385C15.0305 8.88073 14.6705 8.52119 14.1777 8.52119C13.6932 8.52119 13.3319 8.87239 13.3319 9.36385V9.9234L13.502 12.3755L11.6738 10.4558L9.42291 8.18655C9.2655 8.02219 9.04995 7.93918 8.82279 7.93918C8.29898 7.93918 7.922 8.29688 7.922 8.82204C7.922 9.05844 8.01688 9.27409 8.1796 9.43682L10.4393 11.6949L12.3647 13.5173L9.89735 13.35H9.29504C8.80634 13.35 8.44543 13.7057 8.43711 14.1972C8.43711 14.6903 8.80359 15.05 9.29504 15.05Z\" fill=\"currentColor\"></path></g><defs><clipPath id=\"clip0_11365_6655\"><rect width=\"15.0314\" height=\"15.0504\" fill=\"white\"></rect></clipPath></defs></svg>","exitImmersive":"<svg width=\"16\" height=\"16\" viewBox=\"0 0 16 16\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g clip-path=\"url(#clip0_11365_6664)\"><path d=\"M1.37168 7.1683H5.69931C6.5897 7.1683 7.10713 6.65088 7.10713 5.76048V1.48911C7.10713 1.00599 6.74716 0.638131 6.25572 0.638131C5.77121 0.638131 5.4085 0.997669 5.4085 1.48911V2.04172L5.57307 4.49943L3.74489 2.5727L1.50092 0.310433C1.33656 0.140507 1.12658 0.0644531 0.899411 0.0644531C0.375618 0.0644531 0 0.415192 0 0.938986C0 1.17676 0.0948889 1.39241 0.257596 1.56071L2.51732 3.81181L4.44266 5.6356L1.97399 5.47522H1.37168C0.882976 5.47522 0.516495 5.82269 0.515117 6.3155C0.515117 6.8086 0.880225 7.1683 1.37168 7.1683ZM9.06733 15.0749C9.55184 15.0749 9.90761 14.7154 9.90761 14.2239V13.5941L9.74304 11.1433L11.5712 13.0631L13.8635 15.3723C14.0209 15.5366 14.2365 15.6196 14.4636 15.6196C14.9805 15.6196 15.363 15.2689 15.363 14.7437C15.363 14.5073 15.2682 14.2917 15.1068 14.1234L12.8058 11.824L10.8804 10.0016L13.3477 10.1675H14.0203C14.509 10.1675 14.87 9.8131 14.8713 9.32167C14.8713 8.82857 14.5132 8.47445 14.0203 8.47445H9.6168C8.7264 8.47445 8.2076 8.99188 8.2076 9.88363V14.2239C8.2076 14.7071 8.5759 15.0749 9.06733 15.0749Z\" fill=\"currentColor\"></path></g><defs><clipPath id=\"clip0_11365_6664\"><rect width=\"15.3633\" height=\"15.6196\" fill=\"white\"></rect></clipPath></defs></svg>","filmstrip":"<svg width=\"19\" height=\"15\" viewBox=\"0 0 19 15\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g clip-path=\"url(#clip0_11468_6797)\"><path d=\"M2.52454 10.084H15.7003C17.3783 10.084 18.2331 9.24028 18.2331 7.58169V2.49674C18.2331 0.845096 17.3783 0 15.7003 0H2.52454C0.860358 0 0 0.845096 0 2.49674V7.58169C0 9.24028 0.860358 10.084 2.52454 10.084ZM2.58282 8.60637C1.8945 8.60637 1.52971 8.24715 1.52971 7.53798V2.54904C1.52971 1.83153 1.8945 1.47763 2.58282 1.47763H15.6489C16.3317 1.47763 16.6965 1.83153 16.6965 2.54904V7.53798C16.6965 8.24715 16.3317 8.60637 15.6489 8.60637H2.58282Z\" fill=\"currentColor\"></path><path d=\"M0.851187 14.0809H2.44874C2.72256 14.0809 2.91667 13.897 2.91667 13.6246V12.0383C2.91667 11.7562 2.72952 11.582 2.44874 11.582H0.851187C0.551876 11.582 0.373047 11.7562 0.373047 12.0383V13.6246C0.373047 13.897 0.558819 14.0809 0.851187 14.0809ZM4.5825 14.0809H6.18837C6.46081 14.0809 6.64961 13.897 6.64961 13.6246V12.0383C6.64961 11.7562 6.46775 11.582 6.18837 11.582H4.5825C4.29478 11.582 4.10599 11.7562 4.10599 12.0383V13.6246C4.10599 13.897 4.30173 14.0809 4.5825 14.0809ZM8.32376 14.0809H9.92132C10.1952 14.0809 10.3909 13.897 10.3909 13.6246V12.0383C10.3909 11.7562 10.2021 11.582 9.92132 11.582H8.32376C8.02772 11.582 7.84587 11.7562 7.84587 12.0383V13.6246C7.84587 13.897 8.03468 14.0809 8.32376 14.0809ZM12.0567 14.0809H13.6596C13.9351 14.0809 14.1239 13.897 14.1239 13.6246V12.0383C14.1239 11.7562 13.942 11.582 13.6596 11.582H12.0567C11.769 11.582 11.5802 11.7562 11.5802 12.0383V13.6246C11.5802 13.897 11.7746 14.0809 12.0567 14.0809ZM15.798 14.0809H17.3972C17.671 14.0809 17.8638 13.897 17.8638 13.6246V12.0383C17.8638 11.7562 17.678 11.582 17.3972 11.582H15.798C15.5003 11.582 15.3201 11.7562 15.3201 12.0383V13.6246C15.3201 13.897 15.5073 14.0809 15.798 14.0809Z\" fill=\"currentColor\"></path></g><defs><clipPath id=\"clip0_11468_6797\"><rect width=\"18.234\" height=\"14.1354\" fill=\"white\"></rect></clipPath></defs></svg>","zoomOut":"<svg viewBox=\"0 0 82.666015625 13.0380859375\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width: 9.97249px; height: 1.57286px; overflow: visible;\"><g transform=\"matrix(1 0 0 1 -12.451152343749982 41.7490234375)\"><path d=\"M 18.8477 -28.7109 L 88.7207 -28.7109 C 92.1387 -28.7109 95.1172 -31.6406 95.1172 -35.2051 C 95.1172 -38.7207 92.1387 -41.6992 88.7207 -41.6992 L 18.8477 -41.6992 C 15.5273 -41.6992 12.4512 -38.7207 12.4512 -35.2051 C 12.4512 -31.6406 15.5273 -28.7109 18.8477 -28.7109 Z\"></path></g></svg>","zoomIn":"<svg viewBox=\"0 0 82.8126220703125 82.8603515625\" version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\" style=\"width: 9.99017px; height: 9.99593px; overflow: visible;\"><g transform=\"matrix(1 0 0 1 -12.451206054687418 76.66015625)\"><path d=\"M 18.9453 -28.7598 L 47.3633 -28.7598 L 47.3633 -0.341797 C 47.3633 3.22266 50.293 6.15234 53.8574 6.15234 C 57.4219 6.15234 60.3516 3.22266 60.3516 -0.341797 L 60.3516 -28.7598 L 88.7695 -28.7598 C 92.334 -28.7598 95.2637 -31.6406 95.2637 -35.2539 C 95.2637 -38.8184 92.334 -41.748 88.7695 -41.748 L 60.3516 -41.748 L 60.3516 -70.166 C 60.3516 -73.7305 57.4219 -76.6602 53.8574 -76.6602 C 50.293 -76.6602 47.3633 -73.7305 47.3633 -70.166 L 47.3633 -41.748 L 18.9453 -41.748 C 15.3809 -41.748 12.4512 -38.8184 12.4512 -35.2539 C 12.4512 -31.6406 15.3809 -28.7598 18.9453 -28.7598 Z\"></path></g></svg>","previewDownload":"<svg width=\"15\" height=\"20\" viewBox=\"0 0 15 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g clip-path=\"url(#clip0_11337_6587)\"><path d=\"M14.1145 8.25193V15.9099C14.1145 17.577 13.2438 18.4435 11.5531 18.4435H2.56145C0.877677 18.4435 0 17.5798 0 15.9099V8.25193C0 6.58204 0.880429 5.71826 2.5642 5.71826H4.8583V7.24798H2.6565C1.93058 7.24798 1.52971 7.62563 1.52971 8.38591V15.7759C1.52971 16.5348 1.92782 16.9138 2.65375 16.9138H11.4608C12.1742 16.9138 12.5848 16.5348 12.5848 15.7759V8.38591C12.5848 7.62563 12.1742 7.24798 11.4608 7.24798H9.24929V5.71826H11.5531C13.2438 5.71826 14.1145 6.59175 14.1145 8.25193Z\" fill=\"currentColor\"></path><path d=\"M7.05585 1.54248C6.66294 1.54248 6.33412 1.86956 6.33412 2.24866V10.0923L6.39528 11.252L5.98322 10.7533L4.86373 9.56329C4.74196 9.42597 4.55866 9.3532 4.37573 9.3532C4.02103 9.3532 3.73828 9.61064 3.73828 9.97851C3.73828 10.1654 3.80776 10.3027 3.94343 10.4384L6.51588 12.9093C6.69934 13.0925 6.868 13.1567 7.05585 13.1567C7.25065 13.1567 7.41794 13.0925 7.60278 12.9093L10.1738 10.4384C10.3026 10.3027 10.379 10.1654 10.379 9.97851C10.379 9.61064 10.0865 9.3532 9.73458 9.3532C9.55166 9.3532 9.37531 9.42597 9.2466 9.56329L8.13267 10.7533L7.72338 11.2506L7.78453 10.0923V2.24866C7.78453 1.86956 7.4557 1.54248 7.05585 1.54248Z\" fill=\"currentColor\"></path></g><defs><clipPath id=\"clip0_11337_6587\"><rect width=\"14.115\" height=\"19.7827\" fill=\"white\"></rect></clipPath></defs></svg>","previewDelete":"<svg width=\"16\" height=\"20\" viewBox=\"0 0 16 20\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g clip-path=\"url(#clip0_11341_6610)\"><path d=\"M5.39643 14.9784C5.72975 14.9784 5.9402 14.7689 5.93161 14.4624L5.6927 6.27703C5.68409 5.96528 5.46623 5.76708 5.15258 5.76708C4.83086 5.76708 4.61373 5.97222 4.62233 6.28142L4.86124 14.4671C4.86983 14.7788 5.08495 14.9784 5.39643 14.9784ZM7.69898 14.9784C8.02599 14.9784 8.24641 14.7735 8.24641 14.4674V6.27813C8.24641 5.97196 8.02599 5.76708 7.69898 5.76708C7.37333 5.76708 7.15154 5.97196 7.15154 6.27813V14.4674C7.15154 14.7735 7.37333 14.9784 7.69898 14.9784ZM10.0071 14.9812C10.313 14.9812 10.5351 14.7802 10.5436 14.4685L10.7756 6.2828C10.7842 5.9736 10.5727 5.76845 10.2454 5.76845C9.93033 5.76845 9.71247 5.9736 9.70388 6.2784L9.4719 14.4638C9.46331 14.7702 9.67514 14.9812 10.0071 14.9812ZM4.15374 3.59368H5.59391V1.97678C5.59391 1.56655 5.87624 1.30857 6.31153 1.30857H9.07809C9.50782 1.30857 9.79013 1.56655 9.79013 1.97678V3.59368H11.2372V1.90072C11.2372 0.710052 10.4728 0 9.17605 0H6.20661C4.91821 0 4.15374 0.710052 4.15374 1.90072V3.59368ZM0.686718 4.44039H14.7112C15.1002 4.44039 15.3966 4.14226 15.3966 3.75467C15.3966 3.3676 15.0919 3.07224 14.7112 3.07224H0.686718C0.313019 3.07224 0 3.36898 0 3.75467C0 4.14364 0.313019 4.44039 0.686718 4.44039ZM4.11458 17.622H11.2903C12.4859 17.622 13.2642 16.8947 13.3229 15.6933L13.8556 4.29471H12.4093L11.8968 15.4632C11.8755 15.9316 11.57 16.2439 11.1222 16.2439H4.26603C3.83354 16.2439 3.52111 15.9247 3.49981 15.4632L2.96508 4.29608H1.54236L2.08339 15.7002C2.1421 16.9017 2.90505 17.622 4.11458 17.622Z\" fill=\"currentColor\"></path></g><defs><clipPath id=\"clip0_11341_6610\"><rect width=\"15.3967\" height=\"19.0695\" fill=\"white\"></rect></clipPath></defs></svg>","previewKeyboard":"<svg width=\"21\" height=\"13\" viewBox=\"0 0 21 13\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\"><g clip-path=\"url(#clip0_19469_6287)\"><path d=\"M2.45312 12.3438H17.2109C18.8359 12.3438 19.6641 11.5312 19.6641 9.92188V2.41406C19.6641 0.8125 18.8359 0 17.2109 0H2.45312C0.8125 0 0 0.804688 0 2.41406V9.92188C0 11.5312 0.8125 12.3438 2.45312 12.3438ZM2.46875 11.0859C1.6875 11.0859 1.25781 10.6641 1.25781 9.85156V2.48438C1.25781 1.67188 1.6875 1.25781 2.46875 1.25781H17.1875C17.9609 1.25781 18.4062 1.67188 18.4062 2.48438V9.85156C18.4062 10.6641 17.9609 11.0859 17.1875 11.0859H2.46875ZM3.17188 4.35156H3.89062C4.10938 4.35156 4.24219 4.21875 4.24219 4.00781V3.28906C4.24219 3.07031 4.10938 2.9375 3.89062 2.9375H3.17188C2.96094 2.9375 2.82812 3.07031 2.82812 3.28906V4.00781C2.82812 4.21875 2.96094 4.35156 3.17188 4.35156ZM5.6875 4.35156H6.40625C6.61719 4.35156 6.75 4.21875 6.75 4.00781V3.28906C6.75 3.07031 6.61719 2.9375 6.40625 2.9375H5.6875C5.46875 2.9375 5.33594 3.07031 5.33594 3.28906V4.00781C5.33594 4.21875 5.46875 4.35156 5.6875 4.35156ZM8.20312 4.35156H8.91406C9.13281 4.35156 9.26562 4.21875 9.26562 4.00781V3.28906C9.26562 3.07031 9.13281 2.9375 8.91406 2.9375H8.20312C7.98438 2.9375 7.85156 3.07031 7.85156 3.28906V4.00781C7.85156 4.21875 7.98438 4.35156 8.20312 4.35156ZM10.7109 4.35156H11.4297C11.6484 4.35156 11.7812 4.21875 11.7812 4.00781V3.28906C11.7812 3.07031 11.6484 2.9375 11.4297 2.9375H10.7109C10.5 2.9375 10.3672 3.07031 10.3672 3.28906V4.00781C10.3672 4.21875 10.5 4.35156 10.7109 4.35156ZM13.2266 4.35156H13.9453C14.1562 4.35156 14.2891 4.21875 14.2891 4.00781V3.28906C14.2891 3.07031 14.1562 2.9375 13.9453 2.9375H13.2266C13.0078 2.9375 12.875 3.07031 12.875 3.28906V4.00781C12.875 4.21875 13.0078 4.35156 13.2266 4.35156ZM15.7422 4.35156H16.4531C16.6719 4.35156 16.8047 4.21875 16.8047 4.00781V3.28906C16.8047 3.07031 16.6719 2.9375 16.4531 2.9375H15.7422C15.5234 2.9375 15.3906 3.07031 15.3906 3.28906V4.00781C15.3906 4.21875 15.5234 4.35156 15.7422 4.35156ZM3.17188 6.86719H3.89062C4.10938 6.86719 4.24219 6.73438 4.24219 6.51562V5.80469C4.24219 5.58594 4.10938 5.45312 3.89062 5.45312H3.17188C2.96094 5.45312 2.82812 5.58594 2.82812 5.80469V6.51562C2.82812 6.73438 2.96094 6.86719 3.17188 6.86719ZM5.6875 6.86719H6.40625C6.61719 6.86719 6.75 6.73438 6.75 6.51562V5.80469C6.75 5.58594 6.61719 5.45312 6.40625 5.45312H5.6875C5.46875 5.45312 5.33594 5.58594 5.33594 5.80469V6.51562C5.33594 6.73438 5.46875 6.86719 5.6875 6.86719ZM8.20312 6.86719H8.91406C9.13281 6.86719 9.26562 6.73438 9.26562 6.51562V5.80469C9.26562 5.58594 9.13281 5.45312 8.91406 5.45312H8.20312C7.98438 5.45312 7.85156 5.58594 7.85156 5.80469V6.51562C7.85156 6.73438 7.98438 6.86719 8.20312 6.86719ZM10.7109 6.86719H11.4297C11.6484 6.86719 11.7812 6.73438 11.7812 6.51562V5.80469C11.7812 5.58594 11.6484 5.45312 11.4297 5.45312H10.7109C10.5 5.45312 10.3672 5.58594 10.3672 5.80469V6.51562C10.3672 6.73438 10.5 6.86719 10.7109 6.86719ZM13.2266 6.86719H13.9453C14.1562 6.86719 14.2891 6.73438 14.2891 6.51562V5.80469C14.2891 5.58594 14.1562 5.45312 13.9453 5.45312H13.2266C13.0078 5.45312 12.875 5.58594 12.875 5.80469V6.51562C12.875 6.73438 13.0078 6.86719 13.2266 6.86719ZM15.7422 6.86719H16.4531C16.6719 6.86719 16.8047 6.73438 16.8047 6.51562V5.80469C16.8047 5.58594 16.6719 5.45312 16.4531 5.45312H15.7422C15.5234 5.45312 15.3906 5.58594 15.3906 5.80469V6.51562C15.3906 6.73438 15.5234 6.86719 15.7422 6.86719ZM3.17188 9.38281H3.89062C4.10938 9.38281 4.24219 9.25 4.24219 9.03125V8.3125C4.24219 8.10156 4.10938 7.96875 3.89062 7.96875H3.17188C2.96094 7.96875 2.82812 8.10156 2.82812 8.3125V9.03125C2.82812 9.25 2.96094 9.38281 3.17188 9.38281ZM5.76562 9.38281H13.8672C14.1328 9.38281 14.2891 9.22656 14.2891 8.95312V8.39062C14.2891 8.125 14.1328 7.96875 13.8672 7.96875H5.76562C5.49219 7.96875 5.33594 8.125 5.33594 8.39062V8.95312C5.33594 9.22656 5.49219 9.38281 5.76562 9.38281ZM15.7422 9.38281H16.4531C16.6719 9.38281 16.8047 9.25 16.8047 9.03125V8.3125C16.8047 8.10156 16.6719 7.96875 16.4531 7.96875H15.7422C15.5234 7.96875 15.3906 8.10156 15.3906 8.3125V9.03125C15.3906 9.25 15.5234 9.38281 15.7422 9.38281Z\" fill=\"currentColor\" fill-opacity=\"0.85\"></path></g><defs><clipPath id=\"clip0_19469_6287\"><rect width=\"20.0703\" height=\"12.3516\" fill=\"white\"></rect></clipPath></defs></svg>"};
function referenceIcon(id, name, fallback) {
  const node = $(id); if (!node) return; if (referenceArtwork[name]) node.innerHTML = referenceArtwork[name]; else node.replaceChildren(svgIcon(fallback));
}
function setIconButton(id, icon) { const node = $(id); if (node) node.replaceChildren(svgIcon(icon)); }
function setMenuLabel(id, text) { const node = $(id); if (!node) return; const label = node.querySelector('.menu-label'); if (label) label.textContent = text; }
function menuChecks() { return $$('.menu-check'); }
function setChecked(button, checked) {
  if (!button) return; const slot = button.querySelector('.menu-check'); if (slot) slot.replaceChildren(...(checked ? [checkSvg()] : [])); button.setAttribute('aria-checked', String(!!checked));
}

let showHidden = false;
let current = ''; let entries = []; let user = null;
let mode = null; let sort = 'name'; let direction = 'asc';
let uploading = false; let abortUpload = false; let activeXHR = null; let toastTimer;
let selected = new Set(); let visibleEntries = []; let visibleByKey = new Map(); let selectionAnchor = null;
let scope = ''; let favorites = []; let bookmarkPath = ''; let contextFile = null;
let suppressClick = false;
let selectMode = false;
let clipboard = null;
let pendingDelete = null; let renameTarget = null;
let pendingDownload = []; let conflictResolve = null;
let searchMode = false; let searchResults = []; let searchTerm = '';
let loadId = 0;
const RENDER_BATCH_SIZE = 60; const RENDER_FRAME_BUDGET = 8;
// Keep a wheel turn of upcoming rows laid out and ready below the viewport.
// Besides painting them before they scroll in, this lets the browser request
// their thumbnails while they are still off screen.
const WHEEL_PREFETCH_DISTANCE = 360;
const THUMBNAIL_OVERSCAN = 160;
let renderGeneration = 0; let renderFrame = 0;
let rowWindowStart = 0; let rowWindowEnd = 0; let rowWindowFrame = 0;
const LIST_CACHE_TTL = 5000;
const listCache = new Map();
let gridSizeIndex = 0; let listSizeIndex = 0;
let themePreference = 'system'; let accentColor = 'blue'; let previewMode = 'new';
const GRID_SIZES = [110, 150, 250, 500]; const LIST_SIZES = [40, 60, 80, 90];
const FOLDER_SORT_LIMIT = 1000;
const DEFAULT_COLUMNS = { name: 400, size: 200, type: 200, modified: 200 };
let columnWidths = Object.assign({}, DEFAULT_COLUMNS);
let columnTarget = null; let colResize = null;
const SORT_KEYS = ['name', 'size', 'type', 'modified'];
const SORT_DIRECTIONS = ['asc', 'desc'];
const THEME_VALUES = ['system', 'light', 'dark'];
const ACCENT_VALUES = ['blue', 'purple', 'pink', 'red', 'orange', 'yellow', 'green'];
let folderSorts = new Map();
let webSettingsOwner = null;
let webSettingsSerialized = null;
let webSettingsSaveQueue = Promise.resolve();
function normalizeFolderKey(path) { return String(path || '').replace(/^\/+|\/+$/g, ''); }
function storedColumns(raw) {
  const widths = Object.assign({}, DEFAULT_COLUMNS);
  if (!raw || typeof raw !== 'object') return widths;
  for (const key of Object.keys(DEFAULT_COLUMNS)) { const value = Number(raw[key]); if (Number.isFinite(value) && value >= 150 && value <= 1200) widths[key] = Math.round(value); }
  return widths;
}
function rememberFolderSort(path = current) {
  const key = normalizeFolderKey(path);
  folderSorts.delete(key); folderSorts.set(key, {sort, direction});
  while (folderSorts.size > FOLDER_SORT_LIMIT) folderSorts.delete(folderSorts.keys().next().value);
}
function saveWebSetting(key, value) {
  const body = new URLSearchParams({key, value: String(value)});
  return queueWebSettingsSave(body);
}
function saveFolderSort(path, nextSort, nextDirection) {
  const body = new URLSearchParams({key: 'folderSort', path: normalizeFolderKey(path), sort: nextSort, direction: nextDirection});
  return queueWebSettingsSave(body);
}
function queueWebSettingsSave(body) {
  const ownerAtRequest = webSettingsOwner;
  webSettingsSaveQueue = webSettingsSaveQueue.catch(() => {}).then(async () => {
    const result = await api('/api/settings', {method: 'POST', body});
    if (!result || !result.settings || typeof result.settings !== 'object') throw Error(t('服务响应异常'));
    const canonical = JSON.stringify(result.settings);
    // Keep the list cache in step with the server so navigating within its TTL
    // cannot paint the preferences from before this save.
    for (const cached of listCache.values()) if (cached.data && cached.data.scope === ownerAtRequest) cached.data.webSettings = result.settings;
    if (user && user.scope === ownerAtRequest) { user.webSettings = result.settings; webSettingsSerialized = canonical; }
  }).catch(error => {
    toast(error.message);
    if (user && user.scope === ownerAtRequest) { webSettingsOwner = null; webSettingsSerialized = null; }
  });
  return webSettingsSaveQueue;
}
function applyFolderSort(path) {
  const saved = folderSorts.get(normalizeFolderKey(path));
  sort = saved && SORT_KEYS.includes(saved.sort) ? saved.sort : 'name';
  direction = saved && SORT_DIRECTIONS.includes(saved.direction) ? saved.direction : 'asc';
}
function applyWebSettings(data) {
  const raw = data.webSettings && typeof data.webSettings === 'object' ? data.webSettings : {};
  themePreference = THEME_VALUES.includes(raw.theme) ? raw.theme : 'system';
  accentColor = ACCENT_VALUES.includes(raw.accentColor) ? raw.accentColor : 'blue';
  previewMode = ['current', 'new'].includes(raw.previewMode) ? raw.previewMode : 'new';
  language = ['zh-CN', 'en'].includes(raw.language) ? raw.language : 'zh-CN';
  gridSizeIndex = /^[0-3]$/.test(String(raw.gridSizeIndex)) ? Number(raw.gridSizeIndex) : 0;
  listSizeIndex = /^[0-3]$/.test(String(raw.listSizeIndex)) ? Number(raw.listSizeIndex) : 0;
  showHidden = raw.showHidden === 'true';
  mode = ['grid', 'list'].includes(raw.view) ? raw.view : (data.defaultView === 'grid' ? 'grid' : 'list');
  let columns = null; try { columns = typeof raw.columns === 'string' ? JSON.parse(raw.columns) : null; } catch (_) {}
  columnWidths = storedColumns(columns);
  folderSorts = new Map();
  if (Array.isArray(raw.folderSorts)) for (const entry of raw.folderSorts) {
    if (!entry || !SORT_KEYS.includes(entry.sort) || !SORT_DIRECTIONS.includes(entry.direction)) continue;
    const key = normalizeFolderKey(entry.path);
    folderSorts.delete(key); folderSorts.set(key, {sort: entry.sort, direction: entry.direction});
    while (folderSorts.size > FOLDER_SORT_LIMIT) folderSorts.delete(folderSorts.keys().next().value);
  }
  applyFolderSort(current);
  const collapsed = raw.sidebarCollapsed === undefined ? matchMedia('(max-width:720px)').matches : raw.sidebarCollapsed === 'true';
  applyTheme(); applyColumnWidths(); applySize(); updateViewButton(); collapseSidebar(collapsed, false);
  applyLanguage(false);
  if (user) { updateMenuStates(); render(); }
}
function setDisconnected(value) {
  const banner = $('disconnect-banner'); if (!banner) return;
  banner.hidden = !value; document.body.classList.toggle('disconnected', !!value);
}
function toast(message, kind) {
  $('toast-text').textContent = message;
  const icon = $('toast-icon'); icon.replaceChildren(); icon.hidden = true;
  if (kind === 'success') { icon.replaceChildren(checkSvg()); icon.hidden = false; }
  $('toast').hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => $('toast').hidden = true, 3000);
}
async function api(url, options = {}) {
  let response;
  try { response = await fetch(url, { ...options, headers: { ...options.headers, ...(options.method === 'POST' ? { 'X-FTPShare': '1' } : {}) } }); setDisconnected(false); }
  catch (_) { setDisconnected(true); throw Error(t('连接已断开')); }
  let body; try { body = await response.json(); } catch (_) { throw Error(t('服务响应异常')); }
  if (!response.ok) { const error = Error(t(body.error || t('请求失败'))); error.status = response.status; error.code = body.code; error.conflictName = body.name; throw error; }
  return body;
}
function childPath(name) { return current ? current + '/' + name : name; }
function fullPath(file) { return file && typeof file.path === 'string' ? file.path : childPath(file ? file.name : ''); }
function entryKey(file) { return file && typeof file.path === 'string' ? file.path : (file ? file.name : ''); }
function parentPath(path) { const parts = String(path || '').split('/'); parts.pop(); return parts.join('/'); }
function baseName(path) { const parts = String(path || '').split('/'); return parts[parts.length - 1] || ''; }
function extensionOf(name) { const n = String(name || ''); const names = window.FTPSharePreviewFilenames || {}; return Object.hasOwn(names, n.toLowerCase()) ? names[n.toLowerCase()].toUpperCase() : (n.includes('.') ? n.split('.').pop().toUpperCase() : ''); }
function typeLabel(file) { return file.directory ? t('文件夹') : (extensionOf(file.name) || t('文件')); }
function modifiedDate(value) { const d = new Date(value); if (isNaN(d.getTime())) return '—'; if (language === 'zh-CN') return d.getFullYear() + '年' + (d.getMonth()+1) + '月' + d.getDate() + '日 ' + String(d.getHours()).padStart(2,'0') + ':' + String(d.getMinutes()).padStart(2,'0'); return new Intl.DateTimeFormat(language, {year:'numeric',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit',hour12:false}).format(d); }
function bytes(value) { if (value < 1024) return value + ' B'; const units = ['KB', 'MB', 'GB', 'TB']; let i = -1; do { value /= 1024; i++; } while (value >= 1024 && i < units.length - 1); return value.toFixed(value < 10 ? 2 : 1) + ' ' + units[i]; }
function mediaKind(file) {
  if (!file || file.directory) return null;
  const ext = extensionOf(file.name).toLowerCase();
  if (/^(jpg|jpeg|jpe|png|gif|webp|avif|bmp|ico|heic|heif|tif|tiff|svg)$/.test(ext)) return 'image';
  if (/^(mp4|m4v|webm|ogv|mov|mkv|avi|3gp|ts)$/.test(ext)) return 'video';
  return null;
}
function audioKind(file) {
  if (!file || file.directory) return null;
  return /^(mp3|wav|ogg|oga|opus|m4a|aac|flac|mid|midi|amr|weba)$/i.test(extensionOf(file.name)) ? 'audio' : null;
}
function mediaUrl(file) { return '/api/media?path=' + encodeURIComponent(fullPath(file)); }
function thumbnailUrl(file, size = 160) {
  // Browsers render SVG directly; Android's bitmap decoder cannot rasterize it.
  if (file && extensionOf(file.name) === 'SVG') return mediaUrl(file);
  const version = file && (file.modified != null || file.size != null) ? '&v=' + encodeURIComponent(String(file.modified || 0) + '-' + String(file.size || 0)) : '';
  return '/api/thumbnail?path=' + encodeURIComponent(fullPath(file)) + '&size=' + size + '&scope=' + encodeURIComponent(scope || '') + version;
}
const thumbnailQueue = [], observedThumbnails = new Set(); let thumbnailActive = 0;
function createThumbnailObserver(root) {
  return 'IntersectionObserver' in window ? new IntersectionObserver(items => {
    for (const item of items) {
      const image = item.target; image._near = item.isIntersecting;
      if (item.isIntersecting && !image._queued) { image._queued = true; thumbnailQueue.push(image); }
    }
    pumpThumbnails();
  }, { root, rootMargin: THUMBNAIL_OVERSCAN + 'px ' + THUMBNAIL_OVERSCAN + 'px ' + (THUMBNAIL_OVERSCAN + WHEEL_PREFETCH_DISTANCE) + 'px ' + THUMBNAIL_OVERSCAN + 'px' }) : null;
}
// A viewport-rooted observer cannot see past #files' own scrollport. Rooting
// the list observer on the scroller lets its bottom rootMargin prefetch the
// same rows rendered by the virtual window's wheel lookahead.
const thumbnailObserver = createThumbnailObserver(typeof $ === 'function' ? $('files') : null);
const previewThumbnailObserver = createThumbnailObserver(null);
function lazyThumbnail(image, file, size, inPreviewStrip = false) {
  image.dataset.thumbnail = thumbnailUrl(file, size); image.decoding = 'async'; image.alt = ''; image.draggable = false;
  const observer = inPreviewStrip ? previewThumbnailObserver : thumbnailObserver;
  if (observer) { image._thumbnailObserver = observer; observedThumbnails.add(image); observer.observe(image); }
  else { image._near = true; image._queued = true; thumbnailQueue.push(image); requestAnimationFrame(pumpThumbnails); }
  return true;
}
function pumpThumbnails() {
  while (thumbnailActive < 2 && thumbnailQueue.length) {
    const image = thumbnailQueue.shift(); image._queued = false;
    if (!image.isConnected || !image._near) { if (!image.isConnected && image._thumbnailObserver) { image._thumbnailObserver.unobserve(image); observedThumbnails.delete(image); } continue; }
    if (image._thumbnailObserver) { image._thumbnailObserver.unobserve(image); observedThumbnails.delete(image); }
    thumbnailActive++;
    const loaded = image.onload, failed = image.onerror; let retries = 0;
    const done = () => { thumbnailActive--; image.onload = loaded; image.onerror = failed; pumpThumbnails(); };
    image.onload = event => { done(); if (loaded) loaded.call(image,event); };
    image.onerror = event => {
      if (retries++ < 2 && image.isConnected) { setTimeout(()=>{ image.src = image.dataset.thumbnail + '&retry=' + retries; }, 350 * retries); return; }
      done(); if (failed) failed.call(image,event); else image.remove();
    };
    image.src = image.dataset.thumbnail;
  }
}
function cleanThumbnailQueue() {
  for (const image of observedThumbnails) if (!image.isConnected) { image._thumbnailObserver?.unobserve(image); observedThumbnails.delete(image); }
  for (let i=thumbnailQueue.length-1;i>=0;i--) if (!thumbnailQueue[i].isConnected) { thumbnailQueue[i]._queued = false; thumbnailQueue.splice(i,1); }
}
// Directory sizes are counted on demand. The virtual window tells this queue
// exactly which rows are on screen, so those are counted first without waiting
// for IntersectionObserver notifications or walking thousands of folders.
const DIRECTORY_COUNT_CONCURRENCY = 6;
const directoryCountRows = new Map(), pendingDirectoryCounts = new Map(), inflightDirectoryCounts = new Map();
let directoryCountActive = 0;
function clearDirectoryCountTargets() {
  directoryCountRows.clear(); pendingDirectoryCounts.clear();
}
function updateDirectoryCountLabel(row, count) {
  const cell = row.querySelector('.file-size'), label = t('{count}项', {count});
  if (cell && cell.textContent !== label) cell.textContent = label;
}
function pumpDirectoryCounts() {
  while (directoryCountActive < DIRECTORY_COUNT_CONCURRENCY && pendingDirectoryCounts.size) {
    let key, next;
    for (const candidate of pendingDirectoryCounts) {
      if (!next || candidate[1].priority < next.priority) { key = candidate[0]; next = candidate[1]; }
    }
    pendingDirectoryCounts.delete(key);
    const file = next.file;
    if (Number.isFinite(file.children) || inflightDirectoryCounts.get(key) === file) continue;
    inflightDirectoryCounts.set(key, file); directoryCountActive++;
    const done = () => { directoryCountActive--; if (inflightDirectoryCounts.get(key) === file) inflightDirectoryCounts.delete(key); pumpDirectoryCounts(); };
    api('/api/count?path=' + encodeURIComponent(fullPath(file))).then(data => {
      if (!data || !Number.isInteger(data.count) || data.count < 0) throw Error(t('服务响应异常'));
      file.children = data.count;
      const target = directoryCountRows.get(key);
      if (target && target.file === file && target.row.isConnected) updateDirectoryCountLabel(target.row, data.count);
    }).catch(() => {
      const target = directoryCountRows.get(key);
      if (target && target.file === file && target.row.isConnected) { const cell = target.row.querySelector('.file-size'); if (cell) cell.textContent = '—'; }
    }).finally(done);
  }
}
function enqueueDirectoryCount(key, file, priority) {
  if (Number.isFinite(file.children) || inflightDirectoryCounts.get(key) === file) return;
  pendingDirectoryCounts.set(key, {file, priority}); pumpDirectoryCounts();
}
function lazyDirectoryCount(row, file) {
  directoryCountRows.set(entryKey(file), {row, file});
}
function scheduleDirectoryCounts(rows, start, end, visibleStart, visibleEnd) {
  // The first visible row goes first, followed by rows closer to the viewport
  // before those in the overscan buffer. Scrolling a long way drops queued rows
  // that are no longer nearby, while requests already in flight finish normally.
  const desired = new Map(), visibleCount = visibleEnd - visibleStart;
  for (let index = visibleStart; index < visibleEnd; index++) if (rows[index]) desired.set(rows[index].dataset.key, index - visibleStart);
  for (let index = start; index < visibleStart; index++) if (rows[index]) desired.set(rows[index].dataset.key, visibleCount + visibleStart - index);
  for (let index = visibleEnd; index < end; index++) if (rows[index]) desired.set(rows[index].dataset.key, visibleCount + index - visibleEnd + 1);
  for (const key of pendingDirectoryCounts.keys()) if (!desired.has(key)) pendingDirectoryCounts.delete(key);
  for (const [key, priority] of desired) {
    const target = directoryCountRows.get(key); if (!target) continue;
    if (Number.isFinite(target.file.children)) { updateDirectoryCountLabel(target.row, target.file.children); pendingDirectoryCounts.delete(key); }
    else enqueueDirectoryCount(key, target.file, priority);
  }
}
function entryDownloadUrl(file) { return '/api/download?path=' + encodeURIComponent(fullPath(file)); }
const documentPreviewExtensions = new Set(window.FTPSharePreviewExtensions || []);
function canPreviewDocument(file) {
  return !!(file && !file.directory && user && user.documentPreview === true && documentPreviewExtensions.has(window.FTPSharePreviewType(file.name)));
}
function openFile(file) {
  if (!file) return;
  if (file.directory) { navigate(fullPath(file)); return; }
  if (!can('download')) { toast(t('拒绝访问')); return; }
  if (audioKind(file)) { openAudio(file); return; }
  if (canPreviewDocument(file)) {
    if (previewMode === 'current') { openDocumentPreview(file); return; }
    const target = '/preview.html?path=' + encodeURIComponent(fullPath(file));
    const opened = window.open(target, '_blank');
    if (opened) opened.opener = null;
    else toast(t('浏览器拦截了新窗口，请允许弹出窗口后重试'));
    return;
  }
  if (mediaKind(file)) { openPreview(file); return; }
  const target = '/api/file?path=' + encodeURIComponent(fullPath(file));
  const opened = window.open(target, '_blank', 'noopener');
  if (!opened) toast(t('浏览器拦截了新窗口，请允许弹出窗口后重试'));
}
let audioReturnFocus = null;
function releaseAudioPlayer() {
  const player = $('audio-player'); if (!player) return;
  player.pause(); player.removeAttribute('src'); player.load();
}
function closeAudioDialog() {
  const dialog = $('audio-dialog');
  if (dialog && dialog.open) dialog.close();
  else releaseAudioPlayer();
}
function openAudio(file) {
  const dialog = $('audio-dialog'), player = $('audio-player'), title = $('audio-title');
  if (!dialog || !player || typeof dialog.showModal !== 'function') {
    const opened = window.open(mediaUrl(file), '_blank', 'noopener');
    if (!opened) toast(t('浏览器拦截了新窗口，请允许弹出窗口后重试'));
    return;
  }
  closeMenus();
  audioReturnFocus = document.activeElement;
  title.textContent = file.name;
  player.src = mediaUrl(file);
  dialog.showModal();
  player.load();
  // Opening an audio file is a user gesture, so start playback by default.
  // A rejected autoplay promise (for example, a restrictive browser policy)
  // leaves the native controls available without surfacing an app error.
  const playback = player.play();
  if (playback && typeof playback.catch === 'function') playback.catch(() => {});
  player.focus({preventScroll: true});
}
function initAudioDialog() {
  $('audio-dialog').addEventListener('close', () => {
    releaseAudioPlayer();
    if (audioReturnFocus && typeof audioReturnFocus.focus === 'function') audioReturnFocus.focus({preventScroll: true});
    audioReturnFocus = null;
  });
  $('audio-dialog').addEventListener('click', event => { if (event.target === $('audio-dialog')) closeAudioDialog(); });
  $('audio-close').onclick = closeAudioDialog;
}

const DOCUMENT_PREVIEW_MESSAGE = 'ftpshare-preview-window';
// 每个当前页预览窗口都有独立的 <dialog> 与几何状态。使用非模态 show()，这样
// 预览浮在文件列表之上时仍能继续点击其他文件打开第二个窗口；递增的
// z-index 确保新窗口和正在拖动/缩放的窗口始终位于其他预览窗口之上。
const documentPreviewStates = new Map();
let documentPreviewFront = 400;
function raiseDocumentPreview(state) {
  if (!state || !state.dialog) return;
  state.dialog.style.zIndex = String(++documentPreviewFront);
}
function updateDocumentPreviewControls(state) {
  if (!state || !state.frame || !state.dialog.open || !state.frame.contentWindow) return;
  state.frame.contentWindow.postMessage({type: DOCUMENT_PREVIEW_MESSAGE, action: 'state', maximized: state.maximized, mobile: window.matchMedia('(max-width: 768px)').matches, theme: resolvedTheme(), accent: accentColor}, location.origin);
}
function clearDocumentPreviewGeometry(dialog) {
  for (const property of ['left', 'top', 'right', 'bottom', 'width', 'height']) dialog.style[property] = '';
}
function resetDocumentPreviewState(state) {
  if (!state) return;
  state.dialog.classList.remove('maximized', 'dragging', 'resizing');
  clearDocumentPreviewGeometry(state.dialog);
  Object.assign(state, {maximized: false, left: null, top: null, width: null, height: null, drag: null, resize: null});
}
function applyDocumentPreviewBounds(state) {
  if (!state || state.left === null || state.width === null) return;
  const {dialog} = state;
  dialog.style.left = state.left + 'px'; dialog.style.top = state.top + 'px';
  dialog.style.width = state.width + 'px'; dialog.style.height = state.height + 'px';
  dialog.style.right = 'auto'; dialog.style.bottom = 'auto';
}
function clampDocumentPreviewPosition(state) {
  if (!state || !state.dialog.open || state.maximized || state.left === null || state.width === null) return;
  const viewportWidth = Math.max(0, window.innerWidth), viewportHeight = Math.max(0, window.innerHeight);
  state.width = Math.max(Math.min(320, viewportWidth), Math.min(state.width, viewportWidth));
  state.height = Math.max(Math.min(240, viewportHeight), Math.min(state.height, viewportHeight));
  const maxLeft = Math.max(0, viewportWidth - state.width), maxTop = Math.max(0, viewportHeight - state.height);
  state.left = Math.max(0, Math.min(state.left, maxLeft));
  state.top = Math.max(0, Math.min(state.top, maxTop));
  applyDocumentPreviewBounds(state);
}
function setDocumentPreviewMaximized(state, value) {
  if (!state || !state.dialog.open) return;
  const {dialog} = state, maximized = !!value;
  if (maximized === state.maximized) return;
  state.maximized = maximized;
  state.drag = null; state.resize = null; dialog.classList.remove('dragging', 'resizing');
  dialog.classList.toggle('maximized', maximized);
  raiseDocumentPreview(state);
  if (maximized) {
    // Inline resize geometry would otherwise take precedence over the
    // full-viewport stylesheet rule. The saved bounds remain in state for restore.
    clearDocumentPreviewGeometry(dialog);
  } else clampDocumentPreviewPosition(state);
  updateDocumentPreviewControls(state);
}
function openDocumentPreview(file) {
  let target = '/preview.html?path=' + encodeURIComponent(fullPath(file)) + '&theme=' + encodeURIComponent(resolvedTheme()) + '&accent=' + encodeURIComponent(accentColor);
  const template = $('document-preview-template');
  const dialog = template && template.content ? template.content.firstElementChild.cloneNode(true) : null;
  const frame = dialog ? dialog.querySelector('.document-preview-frame') : null;
  if (!dialog || !frame || typeof dialog.show !== 'function') {
    const opened = window.open(target, '_blank');
    if (opened) opened.opener = null;
    else toast(t('浏览器拦截了新窗口，请允许弹出窗口后重试'));
    return;
  }
  closeMenus();
  const state = {dialog, frame, maximized: false, left: null, top: null, width: null, height: null, drag: null, resize: null, returnFocus: document.activeElement};
  documentPreviewStates.set(dialog, state);
  dialog.setAttribute('aria-label', t('文档预览'));
  dialog.addEventListener('pointerdown', () => raiseDocumentPreview(state), true);
  frame.title = t('预览') + ' - ' + file.name;
  dialog.addEventListener('close', () => {
    frame.src = 'about:blank';
    resetDocumentPreviewState(state);
    documentPreviewStates.delete(dialog);
    dialog.remove();
    // Return focus only after the last floating preview is gone; while other
    // previews remain open, the underlying page may still be covered by them.
    if (!documentPreviewStates.size && state.returnFocus && typeof state.returnFocus.focus === 'function') state.returnFocus.focus({preventScroll: true});
  });
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.querySelectorAll('.document-preview-resize').forEach(handle => {
    handle.addEventListener('pointerdown', event => {
      if (state.maximized || state.resize || state.drag || event.button !== 0 || event.isPrimary === false || window.matchMedia('(max-width: 768px)').matches) return;
      const rect = dialog.getBoundingClientRect();
      event.preventDefault();
      raiseDocumentPreview(state);
      state.left = rect.left; state.top = rect.top;
      state.width = rect.width; state.height = rect.height;
      applyDocumentPreviewBounds(state);
      state.resize = {id: event.pointerId, direction: handle.dataset.resize, startX: event.clientX, startY: event.clientY, left: rect.left, top: rect.top, width: rect.width, height: rect.height};
      dialog.classList.add('resizing');
      if (handle.setPointerCapture) { try { handle.setPointerCapture(event.pointerId); } catch (_) {} }
    });
  });
  frame.addEventListener('load', () => {
    if (dialog.open && frame.getAttribute('src') !== 'about:blank') updateDocumentPreviewControls(state);
  });
  document.body.append(dialog);
  raiseDocumentPreview(state);
  frame.src = target + '&embed=1';
  // Non-modal windows allow the file list to stay usable while previews float
  // above it, so several files (including the same file) can be opened at once.
  dialog.show();
  updateDocumentPreviewControls(state);
}
function initDocumentPreviewDialog() {
  window.addEventListener('message', event => {
    const data = event.data;
    if (!data || data.type !== DOCUMENT_PREVIEW_MESSAGE || event.origin !== location.origin) return;
    let state = null;
    for (const candidate of documentPreviewStates.values()) if (candidate.frame.contentWindow === event.source) { state = candidate; break; }
    if (!state || !state.dialog.open) return;
    const {dialog} = state;
    if (data.action === 'ready') updateDocumentPreviewControls(state);
    else if (data.action === 'activate') raiseDocumentPreview(state);
    else if (data.action === 'close') dialog.close();
    else if (data.action === 'toggle-maximize') setDocumentPreviewMaximized(state, !state.maximized);
    else if (data.action === 'drag-start') {
      if (state.maximized || state.resize || state.drag || !Number.isFinite(data.screenX) || !Number.isFinite(data.screenY) || window.matchMedia('(max-width: 768px)').matches) return;
      const rect = dialog.getBoundingClientRect();
      raiseDocumentPreview(state);
      state.left = rect.left; state.top = rect.top;
      state.width = rect.width; state.height = rect.height;
      applyDocumentPreviewBounds(state);
      state.drag = {id: data.pointerId, startX: data.screenX, startY: data.screenY, left: rect.left, top: rect.top};
      dialog.classList.add('dragging');
    } else if (data.action === 'drag-move') {
      const drag = state.drag;
      if (!drag || drag.id !== data.pointerId || !Number.isFinite(data.screenX) || !Number.isFinite(data.screenY)) return;
      state.left = drag.left + data.screenX - drag.startX;
      state.top = drag.top + data.screenY - drag.startY;
      clampDocumentPreviewPosition(state);
    } else if (data.action === 'drag-end' && state.drag?.id === data.pointerId) {
      state.drag = null;
      dialog.classList.remove('dragging');
    }
  });
  window.addEventListener('pointermove', event => {
    if (!Number.isFinite(event.clientX) || !Number.isFinite(event.clientY)) return;
    for (const state of documentPreviewStates.values()) {
      const resize = state.resize;
      if (!resize || resize.id !== event.pointerId || !state.dialog.open) continue;
      const viewportWidth = Math.max(0, window.innerWidth), viewportHeight = Math.max(0, window.innerHeight);
      const dx = event.clientX - resize.startX, dy = event.clientY - resize.startY;
      const direction = resize.direction;
      let left = resize.left, top = resize.top, width = resize.width, height = resize.height;
      if (direction.includes('e') || direction.includes('w')) {
        const minWidth = Math.min(320, viewportWidth, resize.width);
        if (direction.includes('e')) {
          const maxWidth = Math.max(minWidth, viewportWidth - resize.left);
          width = Math.max(minWidth, Math.min(resize.width + dx, maxWidth));
        } else {
          const right = Math.min(viewportWidth, resize.left + resize.width);
          const maxWidth = Math.max(minWidth, right);
          width = Math.max(minWidth, Math.min(resize.width - dx, maxWidth));
          left = right - width;
        }
      }
      if (direction.includes('s') || direction.includes('n')) {
        const minHeight = Math.min(240, viewportHeight, resize.height);
        if (direction.includes('s')) {
          const maxHeight = Math.max(minHeight, viewportHeight - resize.top);
          height = Math.max(minHeight, Math.min(resize.height + dy, maxHeight));
        } else {
          const bottom = Math.min(viewportHeight, resize.top + resize.height);
          const maxHeight = Math.max(minHeight, bottom);
          height = Math.max(minHeight, Math.min(resize.height - dy, maxHeight));
          top = bottom - height;
        }
      }
      Object.assign(state, {left, top, width, height});
      applyDocumentPreviewBounds(state);
      break;
    }
  });
  const finishDocumentPreviewResize = event => {
    for (const state of documentPreviewStates.values()) {
      if (!state.resize || state.resize.id !== event.pointerId) continue;
      state.resize = null;
      state.dialog.classList.remove('resizing');
    }
  };
  window.addEventListener('pointerup', finishDocumentPreviewResize);
  window.addEventListener('pointercancel', finishDocumentPreviewResize);
  window.addEventListener('resize', () => {
    for (const state of documentPreviewStates.values()) {
      if (!state.dialog.open) continue;
      if (state.maximized) { updateDocumentPreviewControls(state); continue; }
      if (window.matchMedia('(max-width: 768px)').matches) {
        Object.assign(state, {drag: null, resize: null, left: null, top: null, width: null, height: null});
        state.dialog.classList.remove('dragging', 'resizing');
        clearDocumentPreviewGeometry(state.dialog);
        updateDocumentPreviewControls(state);
        continue;
      }
      clampDocumentPreviewPosition(state);
      updateDocumentPreviewControls(state);
    }
  });
}

function selectedFiles() { return Array.from(selected).map(key => visibleByKey.get(key)).filter(Boolean); }

/* 初始化图标与静态按钮 */
function initIcons() {
  for (const button of $$('.popover button[data-icon]')) { const slot = button.querySelector('.menu-icon'); if (slot) slot.replaceChildren(svgIcon(button.dataset.icon)); }
  $('search-icon').replaceChildren(svgIcon('search'));
  $('home-icon').replaceChildren(svgIcon('phone'));
  $('size-smaller').textContent = '−'; $('size-larger').textContent = '+';
  $('preview-minus').innerHTML = (referenceArtwork.zoomOut || '−').replace(/ style="[^"]*"/g, ''); $('preview-plus').innerHTML = (referenceArtwork.zoomIn || '+').replace(/ style="[^"]*"/g, '');
  setIconButton('collapse-sidebar', 'sidebar'); setIconButton('expand-sidebar', 'sidebar');
  setIconButton('sidebar-menu-button', 'more'); setIconButton('toolbar-menu-button', 'more');
  setIconButton('back', 'back'); setIconButton('download-selected', 'download'); setIconButton('delete-selected', 'trash');
  const disconnectIcon = $('disconnect-icon'); if (disconnectIcon) disconnectIcon.append(svgIcon('link'));
  $('view-button').replaceChildren(svgIcon('list'), caretSvg());
  $('sort-button').replaceChildren(document.createTextNode(t('排序')), caretSvg());
  $('create-button').innerHTML = referenceArtwork.newFolder || ''; if (!referenceArtwork.newFolder) setIconButton('create-button', 'folderPlus');
  referenceIcon('preview-close', 'previewBack', 'back'); referenceIcon('preview-immersive', 'immersive', 'open'); referenceIcon('preview-filmstrip', 'filmstrip', 'grid');
  setIconButton('preview-sidebar', 'sidebar'); referenceIcon('preview-download', 'previewDownload', 'download'); referenceIcon('preview-delete', 'previewDelete', 'trash'); referenceIcon('preview-shortcuts', 'previewKeyboard', 'keyboard');
  setIconButton('preview-prev', 'back'); setIconButton('preview-next', 'back');
  $('preview-close').title = t('返回'); $('preview-immersive').title = t('切换全屏'); $('preview-filmstrip').title = t('展开或收起缩略图'); $('preview-shortcuts').title = t('快捷键');
}
function updateViewButton() {
  const currentMode = mode === 'grid' ? 'grid' : 'list';
  $('view-button').replaceChildren(svgIcon(currentMode), caretSvg());
  $('view-button').setAttribute('aria-label', currentMode === 'grid' ? t('当前网格视图，切换到列表') : t('当前列表视图，切换到网格'));
}
function applySize() {
  const active = mode === 'grid' ? 'grid' : 'list';
  const index = active === 'grid' ? gridSizeIndex : listSizeIndex;
  const root = document.documentElement.style;
  $('icon-size').value = String(index); $('icon-size').style.setProperty('--pct', (index / 3 * 100) + '%');
  if (active === 'grid') {
    const tile = GRID_SIZES[index]; root.setProperty('--tile-size', tile + 'px'); root.setProperty('--grid-content', Math.round(tile * .6) + 'px'); root.setProperty('--folder-size', Math.round(tile * .54) + 'px');
  } else {
    root.setProperty('--row-height', LIST_SIZES[index] + 'px');
  }
  refreshRowWindow(true);
}
function adjustSize(delta) {
  const active = mode === 'grid' ? 'grid' : 'list';
  if (active === 'grid') { gridSizeIndex = Math.max(0, Math.min(3, gridSizeIndex + delta)); saveWebSetting('gridSizeIndex', gridSizeIndex); }
  else { listSizeIndex = Math.max(0, Math.min(3, listSizeIndex + delta)); saveWebSetting('listSizeIndex', listSizeIndex); }
  applySize();
}
function applyColumnWidths() {
  const root = document.documentElement.style;
  root.setProperty('--name-column', columnWidths.name + 'px'); root.setProperty('--size-column', columnWidths.size + 'px'); root.setProperty('--type-column', columnWidths.type + 'px'); root.setProperty('--modified-column', columnWidths.modified + 'px');
}
function saveColumnWidths() { saveWebSetting('columns', JSON.stringify(columnWidths)); }

/* 路径、标题与面包屑 */
function directoryFromUrl() { return new URL(location.href).searchParams.get('path') || ''; }
function updateDirectoryUrl(path, action = 'replace') {
  const url = new URL(location.href);
  if (path) url.searchParams.set('path', path); else url.searchParams.delete('path');
  if (url.href !== location.href) history[action === 'push' ? 'pushState' : 'replaceState'](null, '', url);
}
function renderPathHeader() {
  const nav = $('breadcrumbs'); nav.replaceChildren();
  const parts = current ? current.split('/') : [];
  const root = document.createElement('button'); root.type = 'button'; root.append(svgIcon('phone'), Object.assign(document.createElement('span'), { textContent: t('共享内容') })); root.dataset.path = '';
  root.onclick = () => { if (searchMode) navigate(''); else navigate(''); }; nav.append(root);
  if (searchMode) {
    const sep = document.createElement('span'); sep.className = 'crumb-sep'; sep.append(chevronSvg()); nav.append(sep);
    const label = document.createElement('button'); label.type = 'button'; label.disabled = true; label.append(Object.assign(document.createElement('span'), { textContent: t('搜索结果') })); nav.append(label);
    $('title').textContent = t('搜索结果');
    return;
  }
  parts.forEach((part, index) => {
    const sep = document.createElement('span'); sep.className = 'crumb-sep'; sep.append(chevronSvg()); nav.append(sep);
    const path = parts.slice(0, index + 1).join('/');
    const button = document.createElement('button'); button.type = 'button'; button.dataset.path = path; button.append(svgIcon('folder'), Object.assign(document.createElement('span'), { textContent: part }));
    button.onclick = () => navigate(path);
    if (index === parts.length - 1) button.disabled = true;
    nav.append(button);
  });
  $('title').textContent = current ? parts[parts.length - 1] : t('共享内容');
}
function updateSearchClear() { $('search-clear').hidden = !$('search').value; }

/* 数据加载 */
function applyListData(path, data) {
  if (path !== current || scope !== data.scope) { selected.clear(); selectionAnchor = null; }
  current = path; entries = Array.isArray(data.files) ? data.files : []; user = data;
  const serialized = JSON.stringify(data.webSettings || {});
  if (webSettingsOwner !== data.scope || webSettingsSerialized !== serialized) {
    webSettingsOwner = data.scope; webSettingsSerialized = serialized;
    applyWebSettings(data);
  } else applyFolderSort(path);
  applySize(); updateViewButton();
  const previewRow = $('preview-mode-button') && $('preview-mode-button').closest('.settings-row');
  if (previewRow) previewRow.hidden = data.documentPreviewEnabled === false;
  $('back').disabled = !path;
  $('upload-button').hidden = !data.upload; $('create-button').disabled = !data.createDirectory;
  if (scope !== data.scope) { scope = data.scope || ''; favorites = []; renderFavorites(); loadFavorites(); }
  selected = new Set(Array.from(selected).filter(key => entries.some(f => entryKey(f) === key)));
  renderPathHeader(); render(); renderFavorites();
}
function hasDeferredDirectoryCounts(files) { return Array.isArray(files) && files.some(file => file && file.directory && !Number.isFinite(file.children)); }
function hasKnownDirectoryCounts(files) { return Array.isArray(files) && files.some(file => file && file.directory && Number.isFinite(file.children)); }
function canReuseListResponse(cached, json, data) {
  return !!cached && cached.json === json && !(hasKnownDirectoryCounts(cached.data.files) && hasDeferredDirectoryCounts(data.files));
}
function invalidateListCache() { listCache.clear(); }
function cacheListData(path, data, json) {
  if (!listCache.has(path) && listCache.size >= 64) listCache.delete(listCache.keys().next().value);
  listCache.delete(path); listCache.set(path, { data, json, time: Date.now() });
}
async function load(path = current, options = {}) {
  const id = ++loadId;
  const apply = data => { applyListData(path, data); updateDirectoryUrl(path, options.history); };
  const cached = listCache.get(path);
  if (cached) {
    if (!options.force || path !== current) apply(cached.data);
    if (!options.force && Date.now() - cached.time < LIST_CACHE_TTL) return;
  }
  try {
    const data = await api('/api/list?path=' + encodeURIComponent(path) + (options.force ? '&refresh=1' : '') + '&counts=0');
    if (id !== loadId) return;
    const json = JSON.stringify(data);
    // Child counts are deliberately absent from fresh listings and filled into the cached
    // objects afterwards. Revalidate those counts rather than treating both null payloads
    // as proof that the folders are still unchanged.
    if (canReuseListResponse(cached, json, data)) { cached.time = Date.now(); listCache.delete(path); listCache.set(path, cached); updateDirectoryUrl(path, options.history); return; }
    cacheListData(path, data, json);
    apply(data);
  } catch (error) {
    if (id !== loadId) return;
    if (error.status === 401) {
      invalidateListCache(); webSettingsOwner = null; webSettingsSerialized = null;
      user = null; entries = []; visibleEntries = []; visibleByKey = new Map(); selected.clear(); scope = ''; favorites = [];
      clearFileRows(); renderFavorites(); updateSelection(); $('title').textContent = t('登录'); $('breadcrumbs').replaceChildren();
      $('upload-button').hidden = true; $('create-button').disabled = true;
      showLogin(true);
    } else if (path && (error.status === 404 || error.status === 400)) {
      listCache.delete(path);
      return load('', { force: true, history: 'replace' });
    } else toast(error.message);
  }
}
async function loadFavorites() {
  try {
    const data = await api('/api/locations');
    favorites = Array.isArray(data.locations) ? data.locations.filter(item => item && typeof item.path === 'string') : [];
    renderFavorites(); updateMenuStates();
  } catch (error) { favorites = []; renderFavorites(); if (error.status !== 404) toast(error.message); }
}
function renderFavorites() {
  $('home').classList.toggle('active', !current && !searchMode);
  const box = $('favorites'); box.replaceChildren();
  for (const favorite of favorites) {
    const path = favorite.path; const row = document.createElement('div'); row.className = 'favorite-row'; row.dataset.path = path;
    const button = document.createElement('button'); button.type = 'button'; button.className = 'location' + (path === current && !searchMode ? ' active' : ''); button.title = path; button.dataset.path = path;
    const icon = document.createElement('span'); icon.className = 'location-icon'; icon.append(svgIcon('folder'));
    const label = document.createElement('span'); label.textContent = favorite.remarkName ? favorite.remarkName : (baseName(path) || path);
    button.append(icon, label); button.onclick = () => navigate(path);
    row.oncontextmenu = event => { event.preventDefault(); event.stopPropagation(); showBookmarkMenu(path, event.clientX, event.clientY); };
    row.append(button); box.append(row);
  }
  updateMenuStates();
}

/* 选择 */
function updateSelection() {
  $$('.file-row').forEach(updateRowSelection);
  updateSelectionControls();
}
function updateSelectionControls() {
  $('select-all').textContent = t('全选');
  $('select-all').disabled = visibleEntries.length === 0;
  const cancel = $('select-cancel'); cancel.hidden = !(selected.size > 1 || selectMode);
  const count = $('count'); count.hidden = true; count.textContent = '';
  document.title = selected.size ? t('已选择{count}项 - FTP Share', {count:selected.size}) : t('文件共享 - FTP Share');
  $('download-selected').disabled = !can('download') || !selected.size; $('download-selected').title = t('下载所选项目');
  $('delete-selected').disabled = !can('delete') || !selected.size; $('delete-selected').title = can('delete') ? t('删除所选项目') : t('当前用户没有删除权限');
  document.body.classList.toggle('select-mode', selectMode);
  updateMenuStates();
}
function updateRowSelection(row) {
  const active = selected.has(row.dataset.key);
  row.classList.toggle('selected', active); row.setAttribute('aria-selected', String(active));
  const prev = row.previousElementSibling, next = row.nextElementSibling;
  row.classList.toggle('selected-before', active && prev && prev.classList.contains('file-row') && selected.has(prev.dataset.key));
  row.classList.toggle('selected-after', active && next && next.classList.contains('file-row') && selected.has(next.dataset.key));
}
function selectFile(key, event) {
  const shift = event.shiftKey; const toggle = event.ctrlKey || event.metaKey || (matchMedia('(pointer:coarse)').matches && selectMode && !shift);
  if (shift) {
    if (selectionAnchor && visibleByKey.has(selectionAnchor)) {
      const keys = visibleEntries.map(entryKey); const a = keys.indexOf(selectionAnchor), b = keys.indexOf(key);
      if (a >= 0 && b >= 0) keys.slice(Math.min(a, b), Math.max(a, b) + 1).forEach(k => selected.add(k));
    } else { selected.add(key); selectionAnchor = key; }
  } else if (toggle) {
    if (selected.has(key)) selected.delete(key); else selected.add(key); selectionAnchor = key;
  } else if (selected.has(key) && selected.size > 1) {
    selectionAnchor = key;
  } else {
    selected = new Set([key]); selectionAnchor = key;
  }
  updateSelection();
}
function selectAll() { visibleEntries.forEach(file => selected.add(entryKey(file))); updateSelection(); }
function cancelSelection(exitMode = true) { selected.clear(); selectionAnchor = null; if (exitMode) selectMode = false; updateSelection(); }

/* 菜单与定位 */
function closeMenus() {
  $$('.popover').forEach(menu => { menu.hidden = true; });
  $$('[aria-expanded]').forEach(button => button.setAttribute('aria-expanded', 'false'));
  const sub = $('blank-view-menu'); if (sub) { sub.hidden = true; sub.classList.remove('flip-left'); sub.style.top = ''; }
}
function positionMenu(menu, x, y, anchor) {
  const margin = 8; menu.style.left = '0px'; menu.style.top = '0px';
  const width = menu.offsetWidth, height = menu.offsetHeight; let left = x, top = y;
  if (anchor) { if (left + width > innerWidth - margin) left = innerWidth - margin - width; if (top + height > innerHeight - margin) top = anchor.top - height - 6; }
  else { if (left + width > innerWidth - margin) left = Math.max(margin, x - width); if (top + height > innerHeight - margin) top = Math.max(margin, y - height); }
  left = Math.max(margin, Math.min(left, innerWidth - margin - width)); top = Math.max(margin, Math.min(top, innerHeight - margin - height));
  const host = menu.closest('dialog');
  if (host) { const bounds = host.getBoundingClientRect(); left -= bounds.left; top -= bounds.top; }
  menu.style.left = Math.round(left) + 'px'; menu.style.top = Math.round(top) + 'px';
}
function openMenu(menu, x, y, anchor) {
  closeMenus();
  menu.querySelectorAll('hr').forEach(line => {
    let next = line.nextElementSibling;
    while (next && (next.hidden || next.tagName === 'HR')) next = next.nextElementSibling;
    line.hidden = !next;
  });
  menu.hidden = false; positionMenu(menu, x, y, anchor);
}
function toggleMenu(menu, button) {
  const wasHidden = menu.hidden; closeMenus(); if (!wasHidden) return;
  const rect = button.getBoundingClientRect(); openMenu(menu, rect.left, rect.bottom + 6, rect); button.setAttribute('aria-expanded', 'true');
}
function can(permission) { return !!(user && user[permission]); }
function canTransfer(kind, files = []) {
  return kind === 'cut' ? can('rename')
    : can('download') && can('upload') && (!files.some(file => file.directory) || can('createDirectory'));
}
function updateMenuStates() {
  const writable = can('upload');
  const files = selectedFiles();
  const copy = canTransfer('copy', files), move = can('rename');
  const paste = clipboard && canTransfer(clipboard.kind, clipboard.items || []);
  $('create-button').disabled = !can('createDirectory');
  $('create-button').title = t(can('createDirectory') ? '新建文件夹' : '拒绝访问');
  for (const button of $$('.popover [data-view]')) setChecked(button, button.dataset.view === mode);
  for (const button of $$('#sort-menu [data-sort]')) setChecked(button, button.dataset.sort === sort);
  for (const button of $$('#sort-menu [data-direction]')) setChecked(button, button.dataset.direction === direction);
  setChecked($('show-hidden'), showHidden); setChecked($('hide-hidden'), !showHidden);
  $('show-hidden').classList.add('has-check'); $('hide-hidden').classList.add('has-check');
  $('toolbar-rename').disabled = !move || selected.size !== 1;
  $('toolbar-copy').disabled = !copy || selected.size === 0;
  $('toolbar-cut').disabled = !move || selected.size === 0;
  $('toolbar-paste').disabled = !paste;
  $('toolbar-paste').classList.toggle('has-check', false);
  $('context-rename').disabled = !move || selected.size !== 1;
  $('context-copy').disabled = !copy || selected.size === 0;
  $('context-cut').disabled = !move || selected.size === 0;
  $('context-delete').disabled = !can('delete') || selected.size === 0;
  $('blank-upload-files').disabled = !writable; $('blank-upload-folder').disabled = !writable || !can('createDirectory');
  $('blank-new-folder').disabled = !can('createDirectory'); $('blank-paste').disabled = !paste;
  const inFavorites = favorites.some(item => item.path === current);
  $('blank-favorite').disabled = !current || inFavorites; setMenuLabel('blank-favorite', inFavorites ? t('已在侧栏中') : t('添加到侧栏'));
  $('choose-files').disabled = !writable; $('choose-folder').disabled = !writable || !can('createDirectory');
  for (const button of $$('#theme-menu [data-theme]')) setChecked(button, button.dataset.theme === themePreference);
  for (const button of $$('#language-menu [data-language]')) setChecked(button, button.dataset.language === language);
  for (const button of $$('#preview-mode-menu [data-preview-mode]')) setChecked(button, button.dataset.previewMode === previewMode);
}

/* 排序渲染 */
let nameCollator = null; let nameCollatorLanguage = '';
function compareNames(a, b) {
  if (nameCollatorLanguage !== language) {
    try { nameCollator = new Intl.Collator(language, {numeric: true, sensitivity: 'base'}); }
    catch (_) { nameCollator = null; }
    nameCollatorLanguage = language;
  }
  return nameCollator ? nameCollator.compare(a, b) : a.localeCompare(b, language, {numeric: true, sensitivity: 'base'});
}
function sortFiles(source) {
  const term = $('search').value.trim().toLocaleLowerCase();
  const filtered = source.filter(file => (showHidden || !file.name.startsWith('.')) && (!term || file.name.toLocaleLowerCase().includes(term)));
  // Decorate once so a large folder does not recompute file types or create locale
  // comparison work for every comparison in the sort.
  const decorated = filtered.map(file => ({file, name: file.name, directory: file.directory, size: file.directory ? 0 : file.size, type: sort === 'type' ? typeLabel(file) : '', modified: Number(file.modified)}));
  decorated.sort((a, b) => {
    if (a.directory !== b.directory) return a.directory ? -1 : 1;
    let order = 0;
    if (sort === 'name') order = compareNames(a.name, b.name);
    else if (sort === 'size') order = a.size - b.size;
    else if (sort === 'type') order = compareNames(a.type, b.type);
    else order = a.modified - b.modified;
    if (!order) order = compareNames(a.name, b.name);
    return order * (direction === 'asc' ? 1 : -1);
  });
  return decorated.map(item => item.file);
}
function cancelPendingRender() {
  if (renderFrame) { cancelAnimationFrame(renderFrame); renderFrame = 0; }
  renderGeneration++;
}
function renderInSlices(total, appendRange) {
  let index = Math.min(RENDER_BATCH_SIZE, total);
  appendRange(0, index);
  if (index >= total) return;
  const generation = renderGeneration;
  const continueRender = () => {
    renderFrame = 0;
    if (generation !== renderGeneration) return;
    const deadline = performance.now() + RENDER_FRAME_BUDGET;
    do {
      const end = Math.min(index + RENDER_BATCH_SIZE, total);
      appendRange(index, end); index = end;
    } while (index < total && performance.now() < deadline);
    if (index < total) renderFrame = requestAnimationFrame(continueRender);
  };
  renderFrame = requestAnimationFrame(continueRender);
}
function createFileRow(file) {
  const key = entryKey(file); const row = document.createElement('article'); row.className = 'file-row'; row.dataset.key = key; row.dataset.name = file.name; row.dataset.path = fullPath(file); if (file.directory) row.dataset.directory = '1';
  row.setAttribute('role', 'option'); row.setAttribute('aria-selected', 'false'); row.tabIndex = -1; row.title = fullPath(file);
  if (can('rename')) row.draggable = true;
  row.onclick = event => {
    if (suppressClick || event.target.closest('a,input')) return;
    if (matchMedia('(pointer:coarse)').matches && !selectMode) { openFile(file); return; }
    selectFile(key, event);
  };
  row.ondblclick = event => { if (!event.target.closest('a,input')) openFile(file); };
  row.oncontextmenu = event => { event.preventDefault(); event.stopPropagation(); showContext(event, file); };
  row.ondragstart = event => startMoveDrag(event, row, file, key);
  row.ondragend = endMoveDrag;
  const name = document.createElement('button'); name.type = 'button'; name.className = 'file-name'; name.title = file.name; name.tabIndex = -1;
  const icon = document.createElement('span'); icon.className = 'file-icon' + (file.directory ? ' folder-icon' : '');
  if (file.directory) icon.append(folderSvg()); else icon.append(fileIcon(fileKind(extensionOf(file.name))));
  if (mediaKind(file) && user && user.thumbnails !== false) {
    const thumbnail = document.createElement('img'); icon.classList.add('media-thumbnail'); icon.append(thumbnail); lazyThumbnail(thumbnail,file,mode === 'grid' ? 240 : 96);
    thumbnail.onerror = () => { thumbnail.remove(); icon.classList.remove('media-thumbnail'); };
  }
  const label = document.createElement('span'); label.textContent = file.name; name.append(icon, label);
  name.setAttribute('aria-label', (file.directory ? t('文件夹 ') : t('文件 ')) + file.name);
  const nameCell = document.createElement('div'); nameCell.className = 'name-cell'; nameCell.append(name); row.append(nameCell);
  const sizeText = file.directory ? (Number.isFinite(file.children) ? t('{count}项', {count:file.children}) : '…') : bytes(file.size || 0);
  for (const [className, value] of [['file-size', sizeText], ['file-type', typeLabel(file)], ['file-date', modifiedDate(file.modified)]]) {
    const span = document.createElement('span'); span.className = className; span.textContent = value; row.append(span);
  }
  if (file.directory && !Number.isFinite(file.children)) lazyDirectoryCount(row, file);
  return row;
}
function appendFileRows(container, rows) {
  if (!rows.length) return;
  const fragment = document.createDocumentFragment();
  for (const file of rows) fragment.append(createFileRow(file));
  const previous = container.lastElementChild;
  container.append(fragment);
  if (previous && previous.classList.contains('file-row')) updateRowSelection(previous);
  for (let row = previous ? previous.nextElementSibling : container.firstElementChild; row; row = row.nextElementSibling)
    if (row.classList.contains('file-row')) updateRowSelection(row);
  refreshRowWindow(true);
}
function computeRowWindow(count, columns, rowHeight, gap, top, bottom, viewportHeight, requestedScroll, overscan = 240, lookahead = 0) {
  if (!count || columns < 1) return {blockCount: 0, scrollTop: 0, firstRow: 0, lastBlock: -1, start: 0, end: 0, visibleStart: 0, visibleEnd: 0, remainingBlocks: 0, before: 0, after: 0};
  const blockCount = Math.ceil(count / columns), step = rowHeight + gap;
  const contentHeight = blockCount * rowHeight + Math.max(0, blockCount - 1) * gap;
  // During a sidebar transition or window resize, the new column count can lower
  // the total height before the browser clamps its old scrollTop. Clamp here too
  // so the window always points at rows that exist, never at an empty tail.
  const maxScroll = Math.max(0, contentHeight + top + bottom - viewportHeight);
  const scrollTop = Math.max(0, Math.min(requestedScroll, maxScroll));
  const firstRow = Math.min(blockCount - 1, Math.max(0, Math.floor((scrollTop - top - overscan) / step)));
  const lastVisibleRow = Math.max(firstRow, Math.floor((scrollTop + viewportHeight + overscan + lookahead - top) / step));
  const lastBlock = Math.min(blockCount - 1, lastVisibleRow);
  const start = Math.min(count, firstRow * columns);
  const end = Math.min(count, Math.max(start, (lastBlock + 1) * columns));
  const firstOnScreen = Math.min(blockCount - 1, Math.max(0, Math.floor((scrollTop - top) / step)));
  const lastOnScreen = Math.min(blockCount - 1, Math.max(firstOnScreen, Math.floor((scrollTop + viewportHeight - top) / step)));
  const visibleStart = Math.min(count, firstOnScreen * columns);
  const visibleEnd = Math.min(count, (lastOnScreen + 1) * columns);
  const remainingBlocks = Math.max(0, blockCount - lastBlock - 1);
  const before = firstRow ? firstRow * rowHeight + (firstRow - 1) * gap : 0;
  const after = remainingBlocks ? remainingBlocks * rowHeight + (remainingBlocks - 1) * gap : 0;
  return {blockCount, scrollTop, firstRow, lastBlock, start, end, visibleStart, visibleEnd, remainingBlocks, before, after};
}
function refreshRowWindow(force = false) {
  const files = $('files'); const rows = files.querySelectorAll('.file-row');
  if (!rows.length || !visibleEntries.length) { rowWindowStart = rowWindowEnd = 0; return; }
  const style = getComputedStyle(files);
  // Hidden rows do not have a layout box, so measure one row that is currently
  // on screen (or briefly expose the first row while a new folder renders).
  const probe = rows[rowWindowStart] || rows[0]; const temporaryProbe = !probe.classList.contains('window-visible');
  if (temporaryProbe) probe.classList.add('window-visible');
  let columns = 1; const rowHeight = probe.offsetHeight; let gap = 0;
  if (mode === 'grid') {
    columns = Math.max(1, style.gridTemplateColumns.trim().split(/\s+/).length);
    gap = parseFloat(style.rowGap) || 0;
  }
  const top = parseFloat(style.paddingTop) || 0;
  const {scrollTop, firstRow, lastBlock, start, end, visibleStart, visibleEnd, remainingBlocks, before, after} = computeRowWindow(visibleEntries.length, columns, rowHeight, gap, top, parseFloat(style.paddingBottom) || 0, files.clientHeight, files.scrollTop, 240, WHEEL_PREFETCH_DISTANCE);
  if (temporaryProbe && (start > 0 || end === 0)) probe.classList.remove('window-visible');
  if (!force && start === rowWindowStart && end === rowWindowEnd) { scheduleDirectoryCounts(rows, start, end, visibleStart, visibleEnd); return; }
  // display:none rows keep the DOM small for paint/layout. Two non-interactive
  // spacer boxes reserve the space above and below the on-screen rows.
  files.style.setProperty('--row-before', before + 'px'); files.style.setProperty('--row-after', after + 'px');
  files.style.setProperty('--row-before-blocks', String(firstRow)); files.style.setProperty('--row-after-blocks', String(remainingBlocks));
  files.classList.toggle('has-row-before', before > 0); files.classList.toggle('has-row-after', after > 0);
  for (let index = rowWindowStart; index < rowWindowEnd; index++) if (index < start || index >= end) rows[index]?.classList.remove('window-visible');
  for (let index = start; index < end; index++) {
    const row = rows[index]; if (!row) continue;
    row.classList.add('window-visible'); updateRowSelection(row);
  }
  rowWindowStart = start; rowWindowEnd = end;
  scheduleDirectoryCounts(rows, start, end, visibleStart, visibleEnd);
}
function scheduleRowWindowUpdate() {
  if (rowWindowFrame) return;
  rowWindowFrame = requestAnimationFrame(() => { rowWindowFrame = 0; refreshRowWindow(); });
}
$('files').addEventListener('scroll', scheduleRowWindowUpdate, {passive: true});
if ('ResizeObserver' in window) new ResizeObserver(() => refreshRowWindow(true)).observe($('files'));
function render() {
  const source = searchMode ? searchResults : entries;
  const filtered = sortFiles(source);
  visibleEntries = filtered; visibleByKey = new Map(filtered.map(file => [entryKey(file), file]));
  selected = new Set(Array.from(selected).filter(key => visibleByKey.has(key)));
  if (selectionAnchor && !visibleByKey.has(selectionAnchor)) selectionAnchor = null;
  const files = $('files'); files.className = mode === 'grid' ? 'grid' : 'list';
  clearFileRows(); rowWindowStart = rowWindowEnd = 0; $('table-head').hidden = mode === 'grid';
  cleanThumbnailQueue();
  // Paint enough rows to fill the first viewport, then extend the list in small
  // animation-frame slices so large folders never block input or first paint.
  renderInSlices(filtered.length, (from, to) => appendFileRows(files, filtered.slice(from, to)));
  const empty = $('empty'); empty.hidden = filtered.length > 0;
  const term = $('search').value.trim();
  empty.querySelector('h2').textContent = term ? t('没有找到匹配的文件') : t('文件夹是空的');
  empty.querySelector('p').textContent = term ? t('试试其他关键词') : '';
  empty.querySelector('p').hidden = !term;
  for (const button of $$('#table-head [data-sort]')) {
    const active = button.dataset.sort === sort; button.classList.toggle('active', active); button.classList.toggle('descending', active && direction === 'desc');
    const old = button.querySelector('.sort-arrow'); if (old) old.remove();
    if (active) { const arrow = document.createElementNS(NS, 'svg'); arrow.setAttribute('viewBox', '0 0 10 14'); arrow.setAttribute('fill', 'none'); arrow.setAttribute('stroke', 'currentColor'); arrow.setAttribute('stroke-width', '1.4'); arrow.setAttribute('stroke-linecap', 'round'); arrow.setAttribute('stroke-linejoin', 'round'); arrow.setAttribute('aria-hidden', 'true'); arrow.classList.add('sort-arrow'); arrow.innerHTML = '<path d="M2 4.5 5 1.5l3 3"/>'; button.append(arrow); }
    const names = { name: t('名称'), size: t('大小'), type: t('类型'), modified: t('修改日期') };
    button.setAttribute('aria-label', names[button.dataset.sort] + (active ? (direction === 'asc' ? t('，升序') : t('，降序')) : t('，点击排序')));
  }
  updateSelection(); updateMenuStates();
}

/* 视图与尺寸 */
function setView(next) { if (!['grid', 'list'].includes(next)) return; mode = next; saveWebSetting('view', mode); applySize(); updateViewButton(); render(); }
function toggleView() { setView(mode === 'grid' ? 'list' : 'grid'); }
function setHiddenFiles(show, persist = true) {
  showHidden = !!show;
  if (persist) saveWebSetting('showHidden', showHidden);
  if (!show) { selected = new Set(Array.from(selected).filter(key => { const file = visibleByKey.get(key); return !file || !file.name.startsWith('.'); })); if (selectionAnchor) { const file = visibleByKey.get(selectionAnchor); if (file && file.name.startsWith('.')) selectionAnchor = null; } }
  updateMenuStates(); if (user) render();
}

/* 导航与搜索 */
function navigate(path, options = {}) {
  if (!$('media-preview').hidden) closePreview();
  closeMenus(); searchMode = false; searchResults = []; searchTerm = ''; $('search').value = ''; updateSearchClear();
  return load(path || '', { history: 'push', ...options });
}
window.addEventListener('popstate', () => navigate(directoryFromUrl(), { force: true, history: 'replace' }));
async function runSearch(term) {
  const query = String(term || '').trim(); if (!query) { searchMode = false; searchResults = []; searchTerm = ''; renderPathHeader(); render(); return; }
  try {
    const data = await api('/api/search?q=' + encodeURIComponent(query) + '&limit=300');
    searchMode = true; searchTerm = query; searchResults = Array.isArray(data.files) ? data.files : []; selected.clear(); selectionAnchor = null;
    renderPathHeader(); render();
  } catch (error) { toast(error.message); }
}
$('search').addEventListener('input', () => {
  updateSearchClear();
  if (!$('search').value) { searchMode = false; searchResults = []; searchTerm = ''; renderPathHeader(); render(); return; }
  render();
});
$('search').addEventListener('keydown', event => {
  if (event.key === 'Enter') { event.preventDefault(); $('search').blur(); runSearch($('search').value); }
  else if (event.key === 'Escape') { event.preventDefault(); $('search').value = ''; updateSearchClear(); searchMode = false; searchResults = []; searchTerm = ''; renderPathHeader(); render(); }
});
$('search-clear').onclick = () => { $('search').value = ''; updateSearchClear(); searchMode = false; searchResults = []; searchTerm = ''; renderPathHeader(); render(); $('search').focus(); };

/* 右键菜单 */
function showContext(event, file) {
  closeMenus(); contextFile = file; const key = entryKey(file);
  if (!selected.has(key)) { selected = new Set([key]); selectionAnchor = key; updateSelection(); }
  const one = selected.size === 1;
  updateMenuStates();
  $('context-open').disabled = !file.directory && !can('download'); $('context-download').disabled = !can('download');
  const canFavorite = file.directory && one; $('context-favorite').hidden = !canFavorite;
  const inFavorites = canFavorite && favorites.some(item => item.path === fullPath(file));
  setMenuLabel('context-favorite', inFavorites ? t('从侧栏中移除') : t('添加到侧栏'));
  setMenuLabel('context-download', t('下载')); $('context-open').hidden = !one;
  setMenuLabel('context-open', t(canPreviewDocument(file) || mediaKind(file) || audioKind(file) ? '预览' : '打开'));
  const menu = $('context-menu'); openMenu(menu, event.clientX, event.clientY, null);
}
function showBlankMenu(x, y) {
  closeMenus(); if (selected.size || selectMode) cancelSelection();
  updateMenuStates(); const menu = $('blank-menu'); menu.hidden = false; $('blank-view-menu').hidden = true; $('blank-view').setAttribute('aria-expanded', 'false'); positionMenu(menu, x, y, null);
}
$('context-open').onclick = () => { if (contextFile && selected.size === 1) openFile(contextFile); };
$('context-download').onclick = () => { const files = selectedFiles(); downloadItems(files.length ? files : (contextFile ? [contextFile] : [])); };
$('context-rename').onclick = () => { if (contextFile) startRename(contextFile); };
$('context-copy').onclick = () => { const files = selectedFiles(); if (files.length) setClipboard('copy', files); };
$('context-cut').onclick = () => { const files = selectedFiles(); if (files.length) setClipboard('cut', files); };
$('context-delete').onclick = () => { const files = selectedFiles(); if (files.length) requestDelete(files); };
$('context-favorite').onclick = () => { if (contextFile) toggleFavorite(fullPath(contextFile)); };
function showBlankViewMenu() {
  const sub = $('blank-view-menu'); const show = !$('blank-menu').hidden; sub.hidden = !show; $('blank-view').setAttribute('aria-expanded', String(show));
  if (show) {
    const menu = $('blank-menu'); const triggerRect = $('blank-view').getBoundingClientRect(); const mrect = menu.getBoundingClientRect(); const srect = sub.getBoundingClientRect();
    sub.classList.toggle('flip-left', mrect.right + srect.width + 4 > innerWidth - 8);
    const desiredTop = triggerRect.top - mrect.top;
    const minTop = 8 - mrect.top; const maxTop = innerHeight - 8 - mrect.top - srect.height;
    sub.style.top = Math.round(Math.max(minTop, Math.min(desiredTop, maxTop))) + 'px';
  }
}
$('blank-view').onmouseenter = showBlankViewMenu;
$('blank-view').onclick = event => { event.stopPropagation(); showBlankViewMenu(); };
for (const button of $$('#blank-menu > button:not(#blank-view)')) {
  button.addEventListener('mouseenter', () => {
    $('blank-view-menu').hidden = true; $('blank-view').setAttribute('aria-expanded', 'false');
  });
}

/* 文件夹/面包屑/侧栏空白区右键 */
document.querySelector('main').addEventListener('contextmenu', event => {
  if (event.target.closest('.file-row,header,nav,#table-head,.popover,dialog,input')) return;
  event.preventDefault(); showBlankMenu(event.clientX, event.clientY);
});
$('table-head').addEventListener('contextmenu', event => {
  event.preventDefault(); event.stopPropagation(); const col = event.target.closest('.col'); if (!col) return; const button = col.querySelector('button[data-sort]'); if (!button) return; columnTarget = button.dataset.sort; updateColumnMenu(); openMenu($('column-menu'), event.clientX, event.clientY, null);
});
$('files').addEventListener('click', event => {
  if (event.target.closest('.file-row')) return;
  if (selectMode || event.ctrlKey || event.shiftKey) return;
  if (selected.size) cancelSelection();
});

/* 表头、列宽 */
function updateColumnMenu() { $('reset-width').disabled = !columnTarget; }
$('reset-width').onclick = () => { if (!columnTarget) return; columnWidths[columnTarget] = DEFAULT_COLUMNS[columnTarget]; applyColumnWidths(); saveColumnWidths(); closeMenus(); };
$('reset-all-widths').onclick = () => { columnWidths = Object.assign({}, DEFAULT_COLUMNS); applyColumnWidths(); saveColumnWidths(); closeMenus(); };
$$('.col-resize').forEach(handle => {
  handle.addEventListener('pointerdown', event => {
    if (event.button !== 0 || matchMedia('(max-width:768px)').matches) return;
    event.preventDefault(); event.stopPropagation(); const name = handle.dataset.col; const col = handle.closest('.col'); const width = col ? col.getBoundingClientRect().width : columnWidths[name];
    colResize = { name, startX: event.clientX, startWidth: width, pointer: event.pointerId }; handle.setPointerCapture(event.pointerId); document.body.classList.add('selecting');
  });
});
document.addEventListener('pointermove', event => {
  if (!colResize || event.pointerId !== colResize.pointer) return;
  const next = Math.max(150, Math.min(1200, colResize.startWidth + (event.clientX - colResize.startX))); columnWidths[colResize.name] = Math.round(next); applyColumnWidths();
});
function endColumnResize(event) { if (!colResize || event.pointerId !== colResize.pointer) return; colResize = null; saveColumnWidths(); document.body.classList.remove('selecting'); }
document.addEventListener('pointerup', endColumnResize); document.addEventListener('pointercancel', endColumnResize);

/* 菜单触发 */
for (const [buttonId, menuId] of [['view-button', 'view-menu'], ['sort-button', 'sort-menu'], ['sidebar-menu-button', 'sidebar-menu'], ['toolbar-menu-button', 'toolbar-menu'], ['theme-button', 'theme-menu'], ['language-button', 'language-menu'], ['preview-mode-button', 'preview-mode-menu']]) {
  $(buttonId).addEventListener('click', event => { event.stopPropagation(); updateMenuStates(); toggleMenu($(menuId), $(buttonId)); });
}
$('upload-button').addEventListener('click', event => {
  event.stopPropagation();
  if (!('webkitdirectory' in $('folder-input')) || matchMedia('(pointer:coarse)').matches) { $('file-input').click(); return; }
  updateMenuStates(); toggleMenu($('upload-menu'), $('upload-button'));
});
document.addEventListener('click', event => { if (!event.target.closest('#preview-help')) closeMenus(); });

for (const button of $$('[data-view]')) { button.addEventListener('click', () => { setView(button.dataset.view); closeMenus(); }); }
function setFolderSort(nextSort, nextDirection) {
  sort = nextSort; direction = nextDirection;
  const path = normalizeFolderKey(current);
  rememberFolderSort(path); saveFolderSort(path, sort, direction);
  updateMenuStates(); render();
}
for (const button of $$('#sort-menu [data-sort]')) { button.addEventListener('click', () => { setFolderSort(button.dataset.sort, direction); closeMenus(); }); }
for (const button of $$('#sort-menu [data-direction]')) { button.addEventListener('click', () => { setFolderSort(sort, button.dataset.direction); closeMenus(); }); }
for (const button of $$('#table-head [data-sort]')) { button.addEventListener('click', () => { const key = button.dataset.sort; setFolderSort(key, sort === key ? (direction === 'asc' ? 'desc' : 'asc') : 'asc'); }); }

/* 工具栏与菜单动作 */
$('home').onclick = () => navigate('');
$('back').onclick = () => { if (current) navigate(parentPath(current)); };
$('refresh').onclick = () => { if (searchMode) runSearch($('search').value); else load(current, { force: true }); };
$('blank-refresh').onclick = () => { if (searchMode) runSearch($('search').value); else load(current, { force: true }); };
$('select-all').onclick = selectAll;
$('select-cancel').onclick = () => cancelSelection(true);
$('select-mode').onclick = () => { selectMode = true; updateSelection(); };
$('create-button').onclick = () => showCreateFolder(); $('blank-new-folder').onclick = () => showCreateFolder();
$('download-selected').onclick = () => downloadItems(selectedFiles());
$('delete-selected').onclick = () => { const files = selectedFiles(); if (files.length) requestDelete(files); };
$('toolbar-rename').onclick = () => { const files = selectedFiles(); if (files.length === 1) startRename(files[0]); };
$('toolbar-copy').onclick = () => { const files = selectedFiles(); if (files.length) setClipboard('copy', files); };
$('toolbar-cut').onclick = () => { const files = selectedFiles(); if (files.length) setClipboard('cut', files); };
$('toolbar-paste').onclick = () => pasteClipboard();
$('blank-paste').onclick = () => pasteClipboard();
$('blank-favorite').onclick = () => { if (current) addFavorite(current); };
$('keyboard-shortcuts').onclick = () => $('shortcuts-dialog').showModal(); $('shortcuts-close').onclick = () => $('shortcuts-dialog').close();
$('shortcuts-dialog').addEventListener('click', event => { if (event.target === $('shortcuts-dialog')) $('shortcuts-dialog').close(); });
$('show-hidden').onclick = () => setHiddenFiles(true); $('hide-hidden').onclick = () => setHiddenFiles(false);
$('choose-files').onclick = () => $('file-input').click(); $('choose-folder').onclick = () => $('folder-input').click();
$('blank-upload-files').onclick = () => $('file-input').click(); $('blank-upload-folder').onclick = () => $('folder-input').click();
$('collapse-sidebar').onclick = event => { event.stopPropagation(); collapseSidebar(true); }; $('expand-sidebar').onclick = event => { event.stopPropagation(); collapseSidebar(false); }; $('sidebar-collapse').onclick = () => collapseSidebar(true);
$('sidebar-settings').onclick = () => showSettings();
$('sidebar-login').onclick = () => showLogin(!user);
$('logout-button').onclick = async () => { try { await api('/api/logout', { method: 'POST', body: '' }); invalidateListCache(); webSettingsOwner = null; webSettingsSerialized = null; clipboard = null; toast(t('已退出登录')); updateDirectoryUrl(''); await navigate('', { force: true, history: 'replace' }); } catch (error) { toast(error.message); } };
function collapseSidebar(collapsed, persist = true) {
  document.body.classList.toggle('sidebar-collapsed', collapsed); $('expand-sidebar').hidden = !collapsed;
  if (persist) saveWebSetting('sidebarCollapsed', !!collapsed); closeMenus();
}
collapseSidebar(matchMedia('(max-width:720px)').matches, false);
const smallScreen = matchMedia('(max-width:720px)'); smallScreen.addEventListener('change', event => { if (event.matches) collapseSidebar(true); });
document.addEventListener('click', event => { if (matchMedia('(max-width:768px)').matches && !document.body.classList.contains('sidebar-collapsed') && !event.target.closest('aside') && !event.target.closest('#expand-sidebar')) collapseSidebar(true); });

/* 图标尺寸 */
$('icon-size').addEventListener('input', event => { const index = Number(event.target.value); if (mode === 'grid') { gridSizeIndex = index; saveWebSetting('gridSizeIndex', index); } else { listSizeIndex = index; saveWebSetting('listSizeIndex', index); } applySize(); });
$('size-smaller').onclick = () => adjustSize(-1); $('size-larger').onclick = () => adjustSize(1);

/* 新建文件夹 */
function showCreateFolder() {
  if (!can('createDirectory')) { toast(t('拒绝访问')); return; }
  $('create-form').reset(); $('create-error').textContent = ''; $('create-submit').disabled = true; $('create-dialog').showModal(); $('create-name').focus();
}
$('create-cancel').onclick = () => $('create-dialog').close();
$('create-name').oninput = () => { $('create-submit').disabled = !$('create-name').value.trim(); $('create-error').textContent = ''; };
$('create-form').onsubmit = async event => {
  event.preventDefault(); const name = $('create-name').value.trim();
  if (!name || name === '.' || name === '..' || /[\\/?:*|<>\u0000-\u001f]/.test(name)) { $('create-error').textContent = t('请输入有效名称，名称不能包含 / \\ ? * : | < >'); return; }
  $('create-submit').disabled = true;
  try { await api('/api/mkdir?exclusive=1&path=' + encodeURIComponent(childPath(name)), { method: 'POST', body: '' }); $('create-dialog').close(); await reloadCurrent(); if (!searchMode) { selected = new Set([name]); selectionAnchor = name; updateSelection(); } toast(t('已新建文件夹')); }
  catch (error) { $('create-error').textContent = error.message; }
  finally { $('create-submit').disabled = !$('create-name').value.trim(); }
};

/* 重命名 */
function startRename(file) {
  if (!can('rename')) { toast(t('拒绝访问')); return; }
  renameTarget = file; $('rename-error').textContent = ''; $('rename-input').value = file.name; $('rename-submit').disabled = false;
  $('rename-dialog').showModal(); requestAnimationFrame(() => { const input = $('rename-input'); const dot = file.name.lastIndexOf('.'); const end = dot > 0 ? dot : file.name.length; input.focus(); input.setSelectionRange(0, end); });
}
$('rename-cancel').onclick = () => $('rename-dialog').close();
$('rename-input').oninput = () => { $('rename-error').textContent = ''; };
$('rename-form').onsubmit = async event => {
  event.preventDefault(); if (!renameTarget) return; const name = $('rename-input').value.trim();
  if (!name || name === '.' || name === '..' || /[\\/?:*|<>\u0000-\u001f]/.test(name)) { $('rename-error').textContent = t('请输入有效名称，名称不能包含 / \\ ? * : | < >'); return; }
  if (name === renameTarget.name) { $('rename-dialog').close(); return; }
  $('rename-submit').disabled = true; const target = renameTarget;
  try { await api('/api/rename', { method: 'POST', body: new URLSearchParams({ path: fullPath(target), name }) }); $('rename-dialog').close(); await reloadCurrent(); if (!searchMode) { selected = new Set([name]); selectionAnchor = name; updateSelection(); } toast(t('已重命名')); }
  catch (error) { $('rename-error').textContent = error.message; }
  finally { $('rename-submit').disabled = false; }
};

/* 删除 */
function requestDelete(files, options = {}) {
  if (!can('delete')) { toast(t('拒绝访问')); return; }
  const list = (files || []).filter(Boolean); if (!list.length) return;
  pendingDelete = { files: list, fromPreview: !!options.fromPreview };
  $('delete-error').textContent = ''; $('delete-confirm').disabled = false; $('delete-confirm').textContent = t('删除'); $('delete-cancel').disabled = false;
  $('delete-title').textContent = t(list.length === 1 ? '确认删除“{name}”吗？' : '确认删除“{name}”等{count}项吗？', {name:list[0].name,count:list.length});
  $('delete-text').textContent = t('文件删除后将无法恢复');
  $('delete-dialog').showModal();
}
$('delete-cancel').onclick = () => { pendingDelete = null; $('delete-dialog').close(); };
$('delete-dialog').addEventListener('cancel', () => { pendingDelete = null; });
$('delete-confirm').onclick = async () => {
  if (!pendingDelete) return; const task = pendingDelete; $('delete-confirm').disabled = true; $('delete-cancel').disabled = true; $('delete-confirm').textContent = t('正在删除...');
  const body = new URLSearchParams({ count: String(task.files.length) }); task.files.forEach((file, index) => body.set('path' + index, fullPath(file)));
  try {
    const data = await api('/api/delete', { method: 'POST', body }); $('delete-dialog').close(); pendingDelete = null;
    if (task.fromPreview) closePreview(); if (!searchMode) selected.clear();
    await reloadCurrent(); toast(t('已删除{count}个项目',{count:data.deleted == null ? task.files.length : data.deleted}));
  } catch (error) { $('delete-error').textContent = error.message; $('delete-confirm').disabled = false; $('delete-confirm').textContent = t('删除'); $('delete-cancel').disabled = false; }
};
async function reloadCurrent() {
  invalidateListCache();
  if (searchMode) { await runSearch($('search').value.trim()); } else { await load(current, { force: true }); }
}

/* 复制、剪切、粘贴、移动 */
function setClipboard(kind, files) {
  if (!canTransfer(kind, files)) { toast(t('拒绝访问')); return; }
  const paths = files.map(fullPath); if (!paths.length) return; clipboard = { kind, paths, items: files.map(item => ({ path: fullPath(item), directory: !!item.directory })) }; updateMenuStates(); toast(t(kind === 'cut' ? '已剪切{count}个项目' : '已复制{count}个项目',{count:paths.length}));
}
function pasteClipboard() {
  if (!clipboard || !clipboard.paths.length) { toast(t('剪贴板为空')); return; }
  if (!canTransfer(clipboard.kind, clipboard.items || [])) { toast(t('拒绝访问')); return; }
  pasteInto(current);
}
function knownDirectory(path) {
  const found = entries.concat(searchResults).find(item => fullPath(item) === path);
  if (found) return !!found.directory;
  if (clipboard && Array.isArray(clipboard.items)) { const item = clipboard.items.find(entry => entry.path === path); if (item) return !!item.directory; }
  return false;
}
function askConflict(name, directory, replaceAllowed = true) {
  return new Promise(resolve => {
    conflictResolve = resolve;
    $('conflict-replace').disabled = !replaceAllowed;
    $('conflict-title').textContent = t('此位置已存在{type}“{name}”，要替换吗？',{type:t(directory?'文件夹':'文件'),name});
    $('conflict-apply').checked = false; $('conflict-dialog').showModal();
  });
}
function finishConflict(choice) {
  if (!conflictResolve) return; const resolve = conflictResolve; conflictResolve = null; const applyAll = $('conflict-apply').checked; $('conflict-dialog').close(); resolve({ choice, applyAll });
}
$('conflict-stop').onclick = () => finishConflict('stop'); $('conflict-skip').onclick = () => finishConflict('skip'); $('conflict-keep').onclick = () => finishConflict('keep'); $('conflict-replace').onclick = () => finishConflict('replace');
$('conflict-dialog').addEventListener('cancel', event => { event.preventDefault(); });
async function copyOrMove(kind, dest, paths) {
  if (!canTransfer(kind, paths.map(path => ({ directory: knownDirectory(path) })))) { toast(t('拒绝访问')); return; }
  let applyAll = null; let failed = false; let stopped = false; let moved = 0;
  for (const sourcePath of paths) {
    const directory = knownDirectory(sourcePath);
    if (kind === 'cut' && parentPath(sourcePath) === dest) continue;
    if (kind === 'cut' && (dest === sourcePath || dest.startsWith(sourcePath + '/'))) { toast(t('不能将文件夹移动到自身内部')); continue; }
    const endpoint = kind === 'cut' ? '/api/move' : '/api/copy';
    const body = new URLSearchParams({ path: sourcePath, dest });
    try {
      await api(endpoint, { method: 'POST', body }); moved++;
    } catch (error) {
      if (error.status === 409 && error.code === 'conflict') {
        let action = applyAll; if (!action) { const answer = await askConflict(error.conflictName || baseName(sourcePath), directory, can('delete')); action = answer.choice; if (answer.applyAll) applyAll = action; }
        if (action === 'stop') { stopped = true; break; }
        if (action === 'skip') continue;
        const retry = new URLSearchParams({ path: sourcePath, dest, conflict: action });
        try { await api(endpoint, { method: 'POST', body: retry }); moved++; } catch (retryError) { toast(retryError.message); failed = true; break; }
      } else { toast(error.message); failed = true; break; }
    }
  }
  if (kind === 'cut' && !failed && !stopped) clipboard = null;
  updateMenuStates(); await reloadCurrent(); if (!failed && !stopped) toast(t(kind === 'cut' ? '已移动{count}个项目' : '已粘贴{count}个项目',{count:moved}));
}
function pasteInto(dest) { if (!clipboard) return; copyOrMove(clipboard.kind, dest, clipboard.paths.slice()); }

/* 下载 */
function downloadItems(files) {
  if (!can('download')) { toast(t('拒绝访问')); return; }
  const list = (files || []).filter(Boolean); if (!list.length) return;
  if (list.length === 1 && !list[0].directory) { window.location.assign(entryDownloadUrl(list[0])); return; }
  if (list.length === 1 && list[0].directory) {
    if (!user || !user.zip) { toast(t('服务端已关闭 ZIP 打包下载')); return; }
    bundleDownload(list); return;
  }
  pendingDownload = list;
  $('download-separate').textContent = t('分开下载（{count}项）',{count:list.length});
  $('download-bundle').textContent = t('打包下载（1项）');
  $('download-separate').disabled = false;
  $('download-bundle').disabled = !user || !user.zip;
  $('download-bundle').title = user && user.zip ? '' : t('服务端已关闭 ZIP 打包下载');
  $('download-dialog').showModal();
}
$('download-dialog').addEventListener('cancel', () => { pendingDownload = []; });
$('download-dialog').addEventListener('click', event => { if (event.target === $('download-dialog')) { pendingDownload = []; $('download-dialog').close(); } });
$('download-separate').onclick = () => {
  const list = pendingDownload.slice(); $('download-dialog').close(); pendingDownload = [];
  list.forEach((file, index) => setTimeout(() => { const a = document.createElement('a'); a.href = entryDownloadUrl(file); a.download = file.name; a.style.display = 'none'; document.body.append(a); a.click(); setTimeout(() => a.remove(), 500); }, index * 180));
  toast(t('已开始下载{count}个项目',{count:list.length}));
};
$('download-bundle').onclick = () => { const list = pendingDownload.slice(); $('download-dialog').close(); pendingDownload = []; bundleDownload(list); };
async function bundleDownload(files) {
  if (!can('download')) { toast(t('拒绝访问')); return; }
  if (!user || !user.zip) { toast(t('服务端已关闭 ZIP 打包下载')); return; }
  try {
    const body = new URLSearchParams({ count: String(files.length), base: current }); files.forEach((file, index) => body.set('path' + index, fullPath(file)));
    const data = await api('/api/bundle', { method: 'POST', body }); window.location.assign('/api/bundle?ticket=' + encodeURIComponent(data.ticket));
  } catch (error) { toast(error.message); }
}

/* 收藏（服务端持久化） */
async function favoriteAction(action, path, remarkName) {
  const body = new URLSearchParams({ action, path }); if (remarkName !== undefined) body.set('remarkName', remarkName);
  const data = await api('/api/locations', { method: 'POST', body }); favorites = Array.isArray(data.locations) ? data.locations : []; renderFavorites(); updateMenuStates();
}
async function addFavorite(path) { try { await favoriteAction('add', path); toast(t('已添加到侧栏')); } catch (error) { toast(error.message); } }
async function removeFavorite(path) { try { await favoriteAction('remove', path); toast(t('已从侧栏中移除')); } catch (error) { toast(error.message); } }
async function toggleFavorite(path) { if (!path) return; if (favorites.some(item => item.path === path)) await removeFavorite(path); else await addFavorite(path); }
function showBookmarkMenu(path, x, y) {
  closeMenus(); bookmarkPath = path; const item = favorites.find(f => f.path === path); setMenuLabel('bookmark-rename', item && item.remarkName ? t('修改备注名') : t('添加备注名')); openMenu($('bookmark-menu'), x, y, null);
}
$('bookmark-remove').onclick = () => { if (bookmarkPath) removeFavorite(bookmarkPath); };
$('bookmark-rename').onclick = () => {
  if (!bookmarkPath) return; const item = favorites.find(f => f.path === bookmarkPath); const hasRemark = !!(item && item.remarkName); $('bookmark-title').textContent = hasRemark ? t('修改备注名') : t('添加备注名'); $('bookmark-alias').value = hasRemark ? item.remarkName : ''; $('bookmark-dialog').showModal(); $('bookmark-alias').focus();
};
$('bookmark-cancel').onclick = () => $('bookmark-dialog').close();
$('bookmark-form').onsubmit = async event => {
  event.preventDefault(); if (!bookmarkPath) return; const remarkName = $('bookmark-alias').value.trim();
  try { await favoriteAction('rename', bookmarkPath, remarkName); $('bookmark-dialog').close(); toast(t('已更新备注名')); } catch (error) { toast(error.message); }
};

/* 上传 */
for (const id of ['file-input', 'folder-input']) $(id).onchange = async () => { const files = Array.from($(id).files).map(file => ({ file, path: file.webkitRelativePath || file.name })); $(id).value = ''; await upload(files); };
async function walk(entry, prefix = '') {
  if (entry.isFile) return [{ file: await new Promise((resolve, reject) => entry.file(resolve, reject)), path: prefix + entry.name }];
  const items = [{ path: prefix + entry.name, directory: true }]; const reader = entry.createReader();
  while (true) { const batch = await new Promise((resolve, reject) => reader.readEntries(resolve, reject)); if (!batch.length) break; for (const child of batch) items.push(...await walk(child, prefix + entry.name + '/')); }
  return items;
}
function sendFile(path, file, progress, conflict = 'conflict') {
  return new Promise((resolve, reject) => {
    const params = new URLSearchParams({path, conflict});
    const xhr = new XMLHttpRequest(); activeXHR = xhr; xhr.open('POST', '/api/upload?' + params.toString()); xhr.setRequestHeader('X-FTPShare', '1');
    xhr.upload.onprogress = event => { if (event.lengthComputable) progress(event.loaded); };
    xhr.onload = () => { activeXHR = null; setDisconnected(false); let body = {}; try { body = JSON.parse(xhr.responseText || '{}'); } catch (_) {} if (xhr.status === 200) resolve(body); else { const error = Error(t(body.error || t('上传失败'))); error.status = xhr.status; error.code = body.code; error.conflictName = body.name; reject(error); } };
    xhr.onerror = () => { activeXHR = null; setDisconnected(true); reject(Error(t('连接已断开'))); };
    xhr.onabort = () => { activeXHR = null; reject(Error(t('已取消上传'))); }; xhr.send(file);
  });
}
function formatUploadSize(bytes) {
  const n = Number.isFinite(bytes) && bytes > 0 ? bytes : 0;
  if (n < 1000) return Math.round(n) + ' B';
  if (n < 1e6) return (n / 1e3).toFixed(2) + ' KB';
  if (n < 1e9) return (n / 1e6).toFixed(2) + ' MB';
  return (n / 1e9).toFixed(2) + ' GB';
}
function formatUploadRemaining(seconds) {
  const total = Math.max(0, Math.floor(seconds));
  const h = Math.floor(total / 3600), m = Math.floor((total % 3600) / 60), s = total % 60;
  if (h > 0) return t('{hours}小时{minutes}分钟',{hours:h,minutes:m});
  if (m > 0) return t('{minutes}分{seconds}秒',{minutes:m,seconds:s});
  return t('{seconds}秒',{seconds:s});
}
function showAlert(title, message) {
  $('upload-error-title').textContent = title || t('提示');
  $('upload-error-text').textContent = message || '';
  if (!$('upload-error-dialog').open) $('upload-error-dialog').showModal();
  $('upload-error-ok').focus();
}
function showUploadError(message) { showAlert(t('上传失败'), message || t('上传失败')); }
$('upload-error-ok').onclick = () => $('upload-error-dialog').close();
$('upload-error-dialog').addEventListener('cancel', event => event.preventDefault());
function setUploadPercent(value) {
  const percent = Math.max(0, Math.min(100, Number.isFinite(value) ? value : 0));
  $('progress-fill').style.width = percent + '%';
  $('progress').setAttribute('aria-valuenow', String(Math.round(percent)));
}
async function upload(items, destination = current) {
  if (!items.length) return; if (!user || !user.upload) { toast(t('拒绝访问')); return; } if (uploading) { toast(t('请等待当前上传完成')); return; }
  if (items.some(item => item.directory || item.path.includes('/')) && !user.createDirectory) { toast(t('拒绝访问')); return; }
  uploading = true; abortUpload = false;
  const uploadView = current;
  const destinationLoadId = loadId;
  const totalSize = items.reduce((sum, item) => sum + (item.file ? item.file.size : 0), 0);
  const startedAt = Date.now();
  let completedBytes = 0, failure = '', stopped = false, applyAll = '';
  $('transfers').hidden = false; setUploadPercent(0);
  $('transfer-name').textContent = baseName(items[0].path); $('transfer-detail').textContent = '';
  const target = relative => destination ? destination + '/' + relative : relative;
  const render = (index, item, currentLoaded) => {
    const processed = completedBytes + currentLoaded;
    const elapsed = Math.max((Date.now() - startedAt) / 1000, 0.001);
    const speed = processed / elapsed;
    const left = Math.max(0, totalSize - processed);
    const remaining = left > 0 ? (speed > 0 ? t('大约剩余{time}',{time:formatUploadRemaining(left/speed)}) : t('未知')) : (processed > 0 ? t('即将完成') : t('未知'));
    $('transfer-name').textContent = baseName(item.path);
    $('transfer-detail').textContent = (index + 1) + '/' + items.length + ' • ' + formatUploadSize(processed) + '/' + formatUploadSize(totalSize) + ' • ' + formatUploadSize(speed) + '/S • ' + remaining;
    setUploadPercent(totalSize > 0 ? processed / totalSize * 100 : (index + (item.directory ? 1 : 0)) / items.length * 100);
  };
  try {
    for (let index = 0; index < items.length && !abortUpload; index++) {
      const item = items[index]; render(index, item, 0);
      try {
        if (item.directory) await api('/api/mkdir?path=' + encodeURIComponent(target(item.path)), { method: 'POST', body: '' });
        else {
          const path = target(item.path);
          while (!abortUpload) {
            try { await api('/api/upload-check?path=' + encodeURIComponent(path)); }
            catch (error) {
              if (error.status !== 409 || error.code !== 'conflict') throw error;
              let action = applyAll;
              if (!action) {
                const answer = await askConflict(error.conflictName || baseName(path), false);
                action = answer.choice;
                if (answer.applyAll) applyAll = action;
              }
              if (action === 'stop') { stopped = true; abortUpload = true; break; }
              if (action === 'skip') break;
              try {
                const result = await sendFile(path, item.file, loaded => { render(index, item, Math.min(loaded, item.file.size)); }, action);
                if (result.skipped) break;
                break;
              } catch (uploadError) {
                if (uploadError.status === 409 && uploadError.code === 'conflict') continue;
                throw uploadError;
              }
            }
            try { await sendFile(path, item.file, loaded => { render(index, item, Math.min(loaded, item.file.size)); }); break; }
            catch (uploadError) {
              if (uploadError.status === 409 && uploadError.code === 'conflict') continue;
              throw uploadError;
            }
          }
        }
      } catch (error) { if (abortUpload) break; failure = error.message || t('上传失败'); break; }
      if (stopped || abortUpload) break;
      if (item.file) completedBytes += item.file.size;
    }
    if (!abortUpload) {
      if (failure) showUploadError(failure);
      else { setUploadPercent(100); toast(t('上传成功'), 'success'); }
    }
  } finally {
    uploading = false; abortUpload = false; activeXHR = null; $('transfers').hidden = true;
    invalidateListCache();
    // A completed upload must not replace navigation or search started while it ran.
    if (loadId === destinationLoadId && current === uploadView && !searchMode)
      await load(uploadView, { force: true });
  }
}
$('cancel-upload').onclick = () => { if (!uploading) return; abortUpload = true; if (activeXHR) activeXHR.abort(); $('transfers').hidden = true; };
window.addEventListener('beforeunload', event => { if (uploading) { event.preventDefault(); event.returnValue = ''; } });

/* 外部拖拽上传与内部拖拽移动 */
let dragDepth = 0; let movePaths = []; let moveDropElement = null; let moveRow = null;
document.addEventListener('dragenter', event => { if (Array.from(event.dataTransfer ? event.dataTransfer.types : []).includes('Files')) { event.preventDefault(); dragDepth++; showUploadTarget(event); } });
function buildDragGhost(files) {
  const ghost = $('drag-ghost'); ghost.replaceChildren();
  if (files.length > 1) { const badge = document.createElement('span'); badge.className = 'drag-ghost-count'; badge.textContent = String(files.length); ghost.append(badge); }
  const cards = document.createElement('div'); cards.className = 'drag-ghost-cards';
  const layers = [];
  if (files.length > 2) layers.push({ width: 200, x: 20, y: 16 });
  if (files.length > 1) layers.push({ width: 220, x: 10, y: 8 });
  layers.push({ width: 240, x: 0, y: 0 });
  layers.forEach((layer, index) => {
    const card = document.createElement('div'); card.className = 'drag-ghost-card';
    card.style.width = layer.width + 'px'; card.style.transform = 'translate(' + layer.x + 'px,' + layer.y + 'px)'; card.style.zIndex = String(index + 1);
    if (index === layers.length - 1) {
      const icon = document.createElement('span'); icon.className = 'drag-ghost-icon';
      const first = files[0];
      if (first.directory) icon.append(folderSvg());
      else if (mediaKind(first) && user && user.thumbnails !== false) {
        const img = document.createElement('img'); img.src = thumbnailUrl(first, 48); img.alt = ''; img.draggable = false;
        img.onerror = () => icon.replaceChildren(fileIcon(fileKind(extensionOf(first.name))));
        icon.append(img);
      } else icon.append(fileIcon(fileKind(extensionOf(first.name))));
      const label = document.createElement('p'); label.textContent = first.name;
      card.append(icon, label);
    }
    cards.append(card);
  });
  ghost.append(cards); ghost.style.display = 'flex';
}
function dropDestination(target) {
  if (!target || !target.closest) return null;
  const row = target.closest('.file-row'); if (row) { const file = visibleByKey.get(row.dataset.key); return file && file.directory ? { dest: fullPath(file), element: row } : null; }
  const crumb = target.closest('#breadcrumbs button'); if (crumb && !crumb.disabled) return { dest: crumb.dataset.path || '', element: crumb };
  const home = target.closest('#home'); if (home) return { dest: '', element: home };
  const fav = target.closest('.favorite-row .location'); if (fav) return { dest: fav.dataset.path || '', element: fav };
  return null;
}
function clearDropTarget() { if (moveDropElement) moveDropElement.classList.remove('drop-target'); moveDropElement = null; }
function clearUploadDrop() {
  $('drop-overlay').hidden = true; $('drop-overlay').classList.remove('folder-target'); clearDropTarget();
}
function showUploadTarget(event) {
  if (!can('upload') || uploading) { clearUploadDrop(); return; }
  const info = dropDestination(event.target);
  const element = info ? info.element : null;
  if (moveDropElement !== element) {
    clearDropTarget();
    if (element) { moveDropElement = element; moveDropElement.classList.add('drop-target'); }
  }
  $('drop-overlay').hidden = false;
  $('drop-overlay').classList.toggle('folder-target', !!info);
  const hint = $('drop-hint');
  const destination = info ? info.dest : current;
  const name = baseName(destination) || t('共享内容');
  if ($('drop-action').textContent !== t('上传到')) $('drop-action').textContent = t('上传到');
  if ($('drop-name').textContent !== name) $('drop-name').textContent = name;
  hint.style.left = Math.max(12, Math.min(event.clientX + 72, window.innerWidth - hint.offsetWidth - 12)) + 'px';
  hint.style.top = Math.max(12, Math.min(event.clientY - hint.offsetHeight / 2, window.innerHeight - hint.offsetHeight - 12)) + 'px';
}
document.addEventListener('dragover', event => {
  const types = Array.from(event.dataTransfer ? event.dataTransfer.types : []);
  if (movePaths.length) {
    const info = dropDestination(event.target);
    event.preventDefault();
    event.dataTransfer.dropEffect = 'none';
    if (info && !movePaths.some(path => destInvalid(path, info.dest))) {
      event.dataTransfer.dropEffect = 'move';
      if (moveDropElement !== info.element) { clearDropTarget(); moveDropElement = info.element; moveDropElement.classList.add('drop-target'); }
    } else clearDropTarget();
    return;
  }
  if (types.includes('Files')) { event.preventDefault(); event.dataTransfer.dropEffect = can('upload') && !uploading ? 'copy' : 'none'; showUploadTarget(event); }
});
function destInvalid(sourcePath, dest) { return dest === sourcePath || dest.startsWith(sourcePath + '/') || parentPath(sourcePath) === dest; }
document.addEventListener('dragleave', event => {
  if (movePaths.length) { if (moveDropElement && (!event.relatedTarget || !moveDropElement.contains(event.relatedTarget))) clearDropTarget(); return; }
  if (--dragDepth <= 0) { dragDepth = 0; clearUploadDrop(); }
});
document.addEventListener('dragend', () => { dragDepth = 0; clearUploadDrop(); });
let moveResolve = null;
function askMove(dest) {
  return new Promise(resolve => {
    moveResolve = resolve;
    $('move-text').textContent = t('确认把文件移动到“{name}”里吗？',{name:dest?baseName(dest):t('共享内容')});
    $('move-dialog').showModal(); $('move-confirm').focus();
  });
}
function finishMove(ok) { if (!moveResolve) return; const resolve = moveResolve; moveResolve = null; $('move-dialog').close(); resolve(ok); }
$('move-confirm').onclick = () => finishMove(true);
$('move-cancel').onclick = () => finishMove(false);
$('move-dialog').addEventListener('cancel', event => { event.preventDefault(); finishMove(false); });
document.addEventListener('drop', async event => {
  if (movePaths.length) {
    event.preventDefault(); const info = dropDestination(event.target); const paths = movePaths.slice(); const dest = info ? info.dest : ''; resetMoveDrag();
    if (!info) return; if (paths.some(path => destInvalid(path, dest))) { toast(t('目标位置无效')); return; } if (!await askMove(dest)) return; await copyOrMove('cut', dest, paths); return;
  }
  event.preventDefault();
  const info = dropDestination(event.target), destination = info ? info.dest : current;
  dragDepth = 0; clearUploadDrop();
  if (!Array.from(event.dataTransfer ? event.dataTransfer.types : []).includes('Files')) return;
  if (!user || !user.upload) { toast(t('拒绝访问')); return; } if (uploading) { toast(t('请等待当前上传完成')); return; }
  const dropped = Array.from(event.dataTransfer.items || []).filter(item => item.kind === 'file').map(item => ({ entry: item.webkitGetAsEntry ? item.webkitGetAsEntry() : null, file: item.getAsFile() }));
  try { const files = []; for (const item of dropped) { if (item.entry) files.push(...await walk(item.entry)); else if (item.file) files.push({ file: item.file, path: item.file.name }); } await upload(files, destination); } catch (error) { toast(t('无法读取拖入的文件：') + error.message); }
});
function startMoveDrag(event, row, file, key) {
  if (!can('rename')) { event.preventDefault(); return; }
  if (!event.dataTransfer) return;
  if (!selected.has(key)) { selected = new Set([key]); selectionAnchor = key; updateSelection(); }
  const files = selectedFiles(); movePaths = files.map(fullPath); if (!movePaths.length) return;
  event.stopPropagation(); const payload = files.map(item => ({ name: item.name, absoultePath: fullPath(item) }));
  // Only expose our private move payload. Plain text/URLs can trigger a
  // browser's drag-to-search or navigation gesture when a move is cancelled.
  event.dataTransfer.clearData();
  event.dataTransfer.effectAllowed = 'move'; event.dataTransfer.setData('application/x-ftpshare-move', JSON.stringify(payload));
  if (files.every(item => item.directory)) event.dataTransfer.setData('text/x-insert-folder', JSON.stringify(payload));
  moveRow = row;
  buildDragGhost(files);
  try { event.dataTransfer.setDragImage($('drag-ghost'), 20, 20); } catch (_) {}
  setTimeout(() => { const ghost = $('drag-ghost'); if (ghost) ghost.style.display = 'none'; }, 0);
}
function resetMoveDrag() {
  movePaths = []; clearDropTarget();
  const ghost = $('drag-ghost'); if (ghost) { ghost.style.display = 'none'; ghost.replaceChildren(); }
  if (moveRow) moveRow.classList.remove('dragging'); moveRow = null;
}
function endMoveDrag() { resetMoveDrag(); }

/* 橡皮筋框选 */
function clearFileRows() {
  cancelPendingRender(); clearDirectoryCountTargets();
  const files = $('files');
  rowWindowStart = rowWindowEnd = 0;
  files.classList.remove('has-row-before', 'has-row-after');
  for (const prop of ['--row-before', '--row-after', '--row-before-blocks', '--row-after-blocks']) files.style.removeProperty(prop);
  for (const child of Array.from(files.children)) if (child.id !== 'selection-box') child.remove();
}
let rubberBand = null;
document.querySelector('main').addEventListener('pointerdown', event => {
  if (event.button !== 0 || event.pointerType !== 'mouse' || !user || event.target.closest('header,nav,footer,.popover,input,a,#table-head,.col-resize,.file-row')) return;
  if (event.target.closest('button') && !event.target.closest('.file-name')) return;
  closeMenus();
  rubberBand = { x: event.clientX, y: event.clientY, initial: new Set(event.ctrlKey || event.metaKey || event.shiftKey ? selected : []), pointer: event.pointerId, active: false, target: event.target };
});
document.addEventListener('pointermove', event => {
  if (!rubberBand || event.pointerId !== rubberBand.pointer) return; const drag = rubberBand;
  if (!drag.active && Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < 5) return;
  if (!drag.active) document.body.setPointerCapture(event.pointerId);
  const files = $('files'), bounds = files.getBoundingClientRect();
  if (!drag.rects) {
    drag.bounds = { left: bounds.left, top: bounds.top, bottom: bounds.bottom };
    drag.rows = Array.from(files.querySelectorAll('.file-row'));
    const sample = drag.rows[rowWindowStart] || drag.rows.find(row => row.classList.contains('window-visible'));
    if (!sample) { rubberBand = null; return; }
    const style = getComputedStyle(files); const rect = sample.getBoundingClientRect(); const gap = mode === 'grid' ? parseFloat(style.rowGap) || 0 : 0;
    const columns = mode === 'grid' ? Math.max(1, style.gridTemplateColumns.trim().split(/\s+/).length) : 1;
    const columnStep = mode === 'grid' ? rect.width + (parseFloat(style.columnGap) || 0) : 0;
    const sampleIndex = drag.rows.indexOf(sample); const sampleColumn = sampleIndex % columns, sampleBlock = Math.floor(sampleIndex / columns);
    const sampleLeft = rect.left - bounds.left + files.scrollLeft, sampleTop = rect.top - bounds.top + files.scrollTop;
    // Off-screen rows use display:none, so derive their real content coordinates
    // from the measured layout of a row that is currently on screen. Derive them
    // for every visible entry too when a large folder is still rendering in slices.
    drag.rects = visibleEntries.map((file, index) => {
      const column = index % columns, block = Math.floor(index / columns);
      const left = sampleLeft + (column - sampleColumn) * columnStep, top = sampleTop + (block - sampleBlock) * (rect.height + gap);
      return { key: entryKey(file), left, right: left + rect.width, top, bottom: top + rect.height };
    });
  }
  drag.active = true; event.preventDefault(); document.body.classList.add('selecting'); $('selection-box').hidden = false;
  const left = Math.min(drag.x, event.clientX), right = Math.max(drag.x, event.clientX), top = Math.min(drag.y, event.clientY), bottom = Math.max(drag.y, event.clientY);
  Object.assign($('selection-box').style, { left: (left - bounds.left + files.scrollLeft) + 'px', top: (top - bounds.top + files.scrollTop) + 'px', width: (right - left) + 'px', height: (bottom - top) + 'px' });
  const contentLeft = left - drag.bounds.left + files.scrollLeft, contentRight = right - drag.bounds.left + files.scrollLeft;
  const contentTop = top - drag.bounds.top + files.scrollTop, contentBottom = bottom - drag.bounds.top + files.scrollTop;
  const next = new Set(drag.initial);
  drag.rects.forEach(rect => { if (rect.right >= contentLeft && rect.left <= contentRight && rect.bottom >= contentTop && rect.top <= contentBottom) next.add(rect.key); });
  const changed = [];
  drag.rects.forEach((rect, index) => { if (selected.has(rect.key) !== next.has(rect.key)) changed.push(index); });
  if (changed.length) {
    selected = next;
    const affected = new Set();
    changed.forEach(index => { for (let i = Math.max(0, index - 1); i <= Math.min(drag.rects.length - 1, index + 1); i++) if (drag.rows[i]) affected.add(drag.rows[i]); });
    affected.forEach(updateRowSelection);
    updateSelectionControls();
  }
  if (event.clientY > drag.bounds.bottom - 20) files.scrollTop += 16; else if (event.clientY < drag.bounds.top + 20) files.scrollTop -= 16;
});
function finishRubberBand(event) {
  if (!rubberBand) return; if (event && event.pointerId !== rubberBand.pointer) return;
  if (rubberBand.active) { suppressClick = true; setTimeout(() => suppressClick = false, 0); }
  else if (!rubberBand.target.closest('.file-row')) { selected.clear(); selectionAnchor = null; updateSelection(); }
  if (document.body.hasPointerCapture(rubberBand.pointer)) document.body.releasePointerCapture(rubberBand.pointer);
  rubberBand = null; $('selection-box').hidden = true; document.body.classList.remove('selecting');
}
document.addEventListener('pointerup', finishRubberBand); document.addEventListener('pointercancel', finishRubberBand); window.addEventListener('blur', () => finishRubberBand(null));

/* 设置与外观 */
const THEME_LABELS = { system: '系统', light: '浅色', dark: '深色' };
const ACCENT_COLORS = {
  blue: { light: '#007aff', dark: '#2997ff' }, purple: { light: '#953d96', dark: '#a550a7' },
  pink: { light: '#f74f9e', dark: '#f84f9f' }, red: { light: '#e1393e', dark: '#ff5257' },
  orange: { light: '#f7821c', dark: '#f78219' }, yellow: { light: '#f1b300', dark: '#ffc606' },
  green: { light: '#63b947', dark: '#62ba47' }
};
function resolvedTheme() {
  if (themePreference === 'dark') return 'dark';
  if (themePreference === 'light') return 'light';
  return matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}
function hexToRgba(hex, alpha) {
  const value = parseInt(hex.slice(1), 16);
  return 'rgba(' + ((value >> 16) & 255) + ',' + ((value >> 8) & 255) + ',' + (value & 255) + ',' + alpha + ')';
}
function updateThemeControls() {
  $('theme-value').textContent = t(THEME_LABELS[themePreference] || '系统');
  $('language-value').textContent = language === 'en' ? 'English' : t('简体中文');
  $('preview-mode-value').textContent = t(previewMode === 'current' ? '当前页' : '新页面');
  for (const button of $$('#theme-menu [data-theme]')) setChecked(button, button.dataset.theme === themePreference);
  for (const button of $$('#language-menu [data-language]')) setChecked(button, button.dataset.language === language);
  for (const button of $$('#preview-mode-menu [data-preview-mode]')) setChecked(button, button.dataset.previewMode === previewMode);
  for (const button of $$('#accent-options .accent-dot')) { const active = button.dataset.accent === accentColor; button.classList.toggle('selected', active); button.setAttribute('aria-checked', String(active)); }
}
function applyTheme() {
  const theme = resolvedTheme(); const root = document.documentElement;
  root.setAttribute('data-theme', theme); root.setAttribute('data-accent', accentColor);
  const accent = ACCENT_COLORS[accentColor] || ACCENT_COLORS.blue;
  root.style.setProperty('--active', hexToRgba(accent[theme], 0.25));
  const scheme = document.querySelector('meta[name="color-scheme"]'); if (scheme) scheme.setAttribute('content', theme);
  updateThemeControls();
}
function showSettings() { updateThemeControls(); if (!$('settings-dialog').open) $('settings-dialog').showModal(); }
$('settings-close').onclick = () => { closeMenus(); $('settings-dialog').close(); };
$('settings-dialog').addEventListener('cancel', event => { if ($$('.popover').some(menu => !menu.hidden)) { event.preventDefault(); closeMenus(); } });
$('settings-dialog').addEventListener('click', event => { if (event.target === $('settings-dialog')) { closeMenus(); $('settings-dialog').close(); } });
for (const button of $$('#theme-menu [data-theme]')) button.addEventListener('click', () => { themePreference = button.dataset.theme; saveWebSetting('theme', themePreference); applyTheme(); closeMenus(); });
for (const button of $$('#language-menu [data-language]')) button.addEventListener('click', () => { language = button.dataset.language; saveWebSetting('language', language); closeMenus(); applyLanguage(true); });
for (const button of $$('#preview-mode-menu [data-preview-mode]')) button.addEventListener('click', () => { previewMode = button.dataset.previewMode; saveWebSetting('previewMode', previewMode); updateThemeControls(); closeMenus(); });
for (const button of $$('#accent-options .accent-dot')) button.addEventListener('click', () => { accentColor = button.dataset.accent; saveWebSetting('accentColor', accentColor); applyTheme(); });
const darkScheme = matchMedia('(prefers-color-scheme: dark)');
darkScheme.addEventListener('change', () => { if (themePreference === 'system') applyTheme(); });

/* 登录 */
let loginRequired = false;
function showLogin(required = false) { if (!$('media-preview').hidden) closePreview(); loginRequired = required; $('login-cancel').hidden = required; $('login-error').textContent = ''; if (!$('login-dialog').open) $('login-dialog').showModal(); }
$('login-cancel').onclick = () => { if (!loginRequired && user) $('login-dialog').close(); };
$('login-dialog').addEventListener('cancel', event => { if (loginRequired || !user) event.preventDefault(); });
$('login-dialog').addEventListener('keydown', event => { if (event.key === 'Escape' && (loginRequired || !user)) { event.preventDefault(); event.stopImmediatePropagation(); } }, true);
$('login-form').onsubmit = async event => {
  event.preventDefault(); $('login-submit').disabled = true; $('login-error').textContent = '';
  try {
    const encoded = value => btoa(Array.from(new TextEncoder().encode(value), byte => String.fromCharCode(byte)).join(''));
    const body = new URLSearchParams({ name: encoded($('login-user').value), password: encoded($('login-pass').value) });
    await api('/api/login', { method: 'POST', body }); loginRequired = false; $('login-dialog').close(); event.target.reset(); invalidateListCache(); webSettingsOwner = null; webSettingsSerialized = null; toast(t('登录成功')); await navigate(directoryFromUrl(), { force: true, history: 'replace' }); }
  catch (error) { $('login-error').textContent = error.message; } finally { $('login-submit').disabled = false; }
};

/* 全局快捷键 */
document.addEventListener('keydown', event => {
  if (!$('media-preview').hidden || event.target.closest('input,textarea,select,dialog')) return;
  const key = event.key.toLowerCase(); const modifier = event.ctrlKey || event.metaKey;
  if (modifier && key === 'a') { event.preventDefault(); selectAll(); return; }
  if (modifier && key === 'd') { event.preventDefault(); downloadItems(selectedFiles()); return; }
  if (key === 'enter' && selected.size === 1 && !modifier) { const file = selectedFiles()[0]; if (file) { event.preventDefault(); openFile(file); } return; }
  if (event.key === 'Delete' || (event.metaKey && event.key === 'Backspace')) { if (selected.size) { event.preventDefault(); requestDelete(selectedFiles()); } return; }
  if (key === 'v' && !modifier && !event.altKey) { event.preventDefault(); toggleView(); return; }
  if ((event.key === '=' || event.key === '+') && !modifier) { event.preventDefault(); adjustSize(1); return; }
  if (event.key === '-' && !modifier) { event.preventDefault(); adjustSize(-1); return; }
  if (event.key === 'F5') { event.preventDefault(); if (searchMode) runSearch($('search').value); else load(current, { force: true }); return; }
  if (event.altKey && event.key === 'ArrowUp') { event.preventDefault(); if (current) navigate(parentPath(current)); return; }
  if (event.key === 'Escape') {
    if ($$('.popover').some(menu => !menu.hidden)) { closeMenus(); return; }
    if (selectMode) { cancelSelection(true); return; }
    if (current) { navigate(parentPath(current)); return; }
    selected.clear(); selectionAnchor = null; updateSelection();
  }
});
document.addEventListener('keydown', event => { if (event.key === 'Escape' && $$('.popover').some(menu => !menu.hidden)) { closeMenus(); event.stopPropagation(); } }, true);

for (const [dialogId, buttonId] of [['delete-dialog', 'delete-confirm'], ['move-dialog', 'move-confirm'], ['download-dialog', 'download-bundle'], ['upload-error-dialog', 'upload-error-ok']]) {
  $(dialogId).addEventListener('keydown', event => {
    if (event.key !== 'Enter' || event.isComposing) return;
    const button = $(buttonId); if (!button || button.disabled) return;
    event.preventDefault(); event.stopPropagation(); button.click();
  });
}

const isMacPlatform = /Mac|iPhone|iPad/.test(navigator.platform) || /Macintosh/.test(navigator.userAgent);
function initShortcutKeys() {
  for (const keys of $$('#shortcuts-dialog .shortcut-keys')) {
    const raw = isMacPlatform && keys.dataset.macKeys ? keys.dataset.macKeys : keys.dataset.keys || '';
    keys.replaceChildren(...raw.split(' ').filter(Boolean).map(text => { const k = document.createElement('kbd'); k.textContent = text; return k; }));
  }
  if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) {
    const button = $('keyboard-shortcuts'); button.hidden = true;
    if (button.nextElementSibling && button.nextElementSibling.tagName === 'HR') button.nextElementSibling.hidden = true;
  }
}
initShortcutKeys();

/* ===== 媒体预览 ===== */
let previewItems = [], previewIndex = 0, previewScale = 1, previewX = 0, previewY = 0, previewReturnFocus = null, previewGeneration = 0, previewLoadingTimer = null;
let previewPending = null, previewCommitFrame = 0;
let previewPointers = new Map(), previewGesture = null, previewFit = { width: 0, height: 0 }, previewNatural = { width: 0, height: 0 };
let previewOpenSource = null, previewOpenTimer = null, previewTransitionTimer = null;
let filmstripFrame = 0, filmstripCurrent = null;
const filmstripSizes = new Map(), previewAspects = new WeakMap();
function previewFile() { return previewItems[previewIndex]; }
function previewImage() { const node = $('preview-media').querySelector('img:not(.preview-thumb)'); return node; }
function previewVideo() { return $('preview-media').querySelector('video'); }
function previewSourceRect(file) {
  const key = entryKey(file);
  const row = Array.from($$('.file-row')).find(item => item.dataset.key === key);
  if (!row) return null;
  const icon = row.querySelector('.file-icon') || row; const rect = icon.getBoundingClientRect();
  if (!rect.width || !rect.height) return null;
  return { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
}
function previewSlideAnimation(direction) {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  try { $('preview-media').animate([{ opacity: .94 }, { opacity: 1 }], { duration: 120, easing: 'ease-out' }); } catch (_) {}
}
function releasePreviewMedia(element) {
  if (!element) return;
  element.onload = element.onloadeddata = element.onerror = null;
  if (element.tagName === 'VIDEO') element.pause();
  element.removeAttribute('src');
  if (element.tagName === 'VIDEO') element.load();
}
function cancelPendingPreview() {
  cancelAnimationFrame(previewCommitFrame); previewCommitFrame = 0;
  releasePreviewMedia(previewPending); previewPending = null;
}
function previewOpenAnimation(source, generation) {
  if (!source) return;
  const media = $('preview-media'); const target = media.getBoundingClientRect();
  if (!target.width || !target.height) return;
  const dx = source.left + source.width / 2 - (target.left + target.width / 2);
  const dy = source.top + source.height / 2 - (target.top + target.height / 2);
  const sx = Math.max(.02, source.width / target.width), sy = Math.max(.02, source.height / target.height);
  media.style.transition = 'none'; media.style.transform = 'translate(' + dx + 'px,' + dy + 'px) scale(' + sx + ',' + sy + ')';
  media.getBoundingClientRect();
  requestAnimationFrame(() => { if (generation !== previewGeneration) return; media.style.transition = 'transform .42s cubic-bezier(.2,.8,.25,1)'; media.style.transform = 'translate(0px,0px) scale(1)'; });
  clearTimeout(previewOpenTimer);
  previewOpenTimer = setTimeout(() => { if (generation !== previewGeneration) return; media.style.transition = ''; if (previewScale === 1 && previewX === 0 && previewY === 0) media.style.transform = ''; }, 460);
}
function openPreview(file) {
  if (!can('download')) { toast(t('拒绝访问')); return; }
  if (matchMedia('(max-width:768px)').matches) collapseSidebar(true, false);
  closeMenus(); previewReturnFocus = document.activeElement;
  previewItems = visibleEntries.filter(item => mediaKind(item)); previewIndex = previewItems.findIndex(item => entryKey(item) === entryKey(file));
  if (previewIndex < 0) return;
  previewOpenSource = previewSourceRect(file);
  $('media-preview').hidden = false; document.body.classList.add('preview-open'); $('media-preview').focus();
  $('preview-strip').hidden = false; $('preview-filmstrip').setAttribute('aria-pressed', 'true'); $('preview-help').hidden = true;
  $('media-preview').classList.remove('immersive', 'toolbar-hidden', 'chrome-visible', 'show-prev', 'show-next'); delete $('media-preview').dataset.theme; $('media-preview').dataset.accent = accentColor;
  referenceIcon('preview-immersive', 'immersive', 'open'); $('preview-immersive').title = t('切换全屏');
  renderFilmstrip(); showPreview(previewIndex, true);
}
function closePreview() {
  ++previewGeneration; clearTimeout(previewLoadingTimer); clearTimeout(previewOpenTimer); clearTimeout(previewTransitionTimer); cancelAnimationFrame(filmstripFrame); filmstripFrame = 0;
  cancelPendingPreview(); releasePreviewMedia(previewVideo());
  delete $('preview-media').dataset.loading;
  $('preview-media').replaceChildren(); $('preview-media').style.transition = ''; $('preview-media').style.transform = 'none';
  $('preview-strip').replaceChildren(); filmstripSizes.clear(); filmstripCurrent = null; $('preview-strip').hidden = false; $('preview-help').hidden = true; $('preview-zoom').classList.remove('disabled');
  cleanThumbnailQueue();
  $('media-preview').hidden = true; $('media-preview').classList.remove('immersive', 'toolbar-hidden', 'chrome-visible', 'show-prev', 'show-next'); delete $('media-preview').dataset.theme;
  previewOpenSource = null; referenceIcon('preview-immersive', 'immersive', 'open'); $('preview-immersive').title = t('切换全屏'); document.body.classList.remove('preview-open');
  previewPointers.clear(); previewGesture = null; if (previewReturnFocus && previewReturnFocus.isConnected) previewReturnFocus.focus();
}
function setImmersive(value) {
  const preview = $('media-preview'); const was = preview.classList.contains('immersive');
  if (value === was) { if (value) fitPreview(); return; }
  if (value) {
    preview.dataset.theme = 'dark'; preview.dataset.accent = accentColor;
    preview.classList.add('immersive'); preview.classList.remove('toolbar-hidden', 'chrome-visible', 'show-prev', 'show-next');
  } else {
    preview.classList.remove('immersive', 'toolbar-hidden', 'chrome-visible', 'show-prev', 'show-next');
    delete preview.dataset.theme; preview.dataset.accent = accentColor;
  }
  referenceIcon('preview-immersive', value ? 'exitImmersive' : 'immersive', 'open'); $('preview-immersive').title = value ? t('退出全屏') : t('切换全屏');
  if (matchMedia('(pointer:coarse)').matches && value) preview.classList.remove('chrome-visible');
  fitPreview(); requestAnimationFrame(() => centerFilmstrip('instant'));
}
function fitPreview() {
  const stage = $('preview-stage'), width = previewNatural.width, height = previewNatural.height; if (!width || !height || !stage.clientWidth || !stage.clientHeight) return;
  const ratio = Math.min(stage.clientWidth / width, stage.clientHeight / height); previewFit = { width: Math.floor(width * ratio), height: Math.floor(height * ratio) };
  $('preview-media').style.width = previewFit.width + 'px'; $('preview-media').style.height = previewFit.height + 'px'; updatePreviewTransform();
}
function updatePreviewTransform() {
  const stage = $('preview-stage'); const limitX = Math.max(0, (previewFit.width * previewScale - stage.clientWidth) / 2); const limitY = Math.max(0, (previewFit.height * previewScale - stage.clientHeight) / 2);
  previewX = Math.max(-limitX, Math.min(limitX, previewX)); previewY = Math.max(-limitY, Math.min(limitY, previewY));
  $('preview-media').style.transform = 'translate(' + previewX + 'px,' + previewY + 'px) scale(' + previewScale + ')';
  const pct = (previewScale - 1) / 3 * 100; const percent = Math.round(previewScale * 100);
  $('preview-scale').value = percent; $('preview-percent').textContent = percent + '%'; $('preview-scale').style.setProperty('--pct', pct + '%');
  const sliderWrap = $('preview-scale').closest('.preview-slider-wrap'); if (sliderWrap) sliderWrap.style.setProperty('--preview-pct-px', (pct / 100 * 70) + 'px');
  $('preview-media').classList.toggle('zoomed', previewScale > 1);
}
function zoomPreview(value, animate = false) {
  if (previewPending || mediaKind(previewFile()) !== 'image') return; const next = Math.max(1, Math.min(4, value)); const ratio = next / previewScale; previewX *= ratio; previewY *= ratio; previewScale = next;
  const media = $('preview-media'); clearTimeout(previewTransitionTimer);
  if (animate) {
    media.style.transition = 'transform .2s ease'; updatePreviewTransform();
    previewTransitionTimer = setTimeout(() => { media.style.transition = ''; }, 220);
  } else { media.style.transition = 'none'; updatePreviewTransform(); }
}
function stepZoom(direction) { if (mediaKind(previewFile()) !== 'image') return; const levels = [1, 2, 3, 4]; let next = previewScale; if (direction > 0) next = levels.find(level => level > previewScale + 0.001) || 4; else next = [...levels].reverse().find(level => level < previewScale - 0.001) || 1; zoomPreview(next, true); }
function previewFailure(kind) {
  cancelPendingPreview(); releasePreviewMedia(previewVideo()); $('preview-media').replaceChildren(); delete $('preview-media').dataset.loading;
  clearTimeout(previewLoadingTimer); $('preview-loading').hidden = true; $('preview-error').hidden = false;
  $('preview-error-text').textContent = kind === 'video' ? t('浏览器无法播放该视频') : t('浏览器无法显示该图片');
}
function showPreview(index, opening = false, direction = 0) {
  if (index < 0 || index >= previewItems.length) return;
  const generation = ++previewGeneration; const openSource = opening ? previewOpenSource : null; previewOpenSource = null;
  cancelPendingPreview(); previewIndex = index; previewScale = 1; previewX = previewY = 0;
  previewPointers.clear(); previewGesture = null; clearTimeout(previewLoadingTimer); clearTimeout(previewTransitionTimer); cancelAnimationFrame(filmstripFrame); filmstripFrame = 0;
  const oldVideo = previewVideo(); if (oldVideo) oldVideo.pause();
  const mediaNode = $('preview-media'); for (const animation of mediaNode.getAnimations()) animation.cancel(); clearTimeout(previewOpenTimer); mediaNode.dataset.loading = 'true'; mediaNode.style.transition = 'none'; updatePreviewTransform();
  $('preview-loading').hidden = true; $('preview-error').hidden = true; $('preview-help').hidden = true; $('media-preview').classList.remove('show-prev', 'show-next');
  const file = previewFile(), kind = mediaKind(file), element = document.createElement(kind === 'video' ? 'video' : 'img');
  $('preview-title').textContent = file.name; $('preview-subtitle').textContent = modifiedDate(file.modified) + ' • ' + (index + 1) + '/' + previewItems.length;
  $('preview-prev').disabled = index === 0; $('preview-next').disabled = index === previewItems.length - 1;
  $('preview-zoom').classList.toggle('disabled', kind === 'video');
  for (const id of ['preview-minus', 'preview-plus', 'preview-scale']) $(id).disabled = kind === 'video';
  $('preview-scale').value = 100; $('preview-percent').textContent = '100%'; $('preview-scale').style.setProperty('--pct', '0%');
  const sliderWrap = $('preview-scale').closest('.preview-slider-wrap'); if (sliderWrap) sliderWrap.style.setProperty('--preview-pct-px', '0px');
  $('preview-delete').disabled = !can('delete');
  previewLoadingTimer = setTimeout(() => { if (generation === previewGeneration) $('preview-loading').hidden = false; }, 250);
  previewPending = element; element.draggable = false; element.onerror = () => { if (generation === previewGeneration) previewFailure(kind); };
  const afterLoad = () => {
    if (generation !== previewGeneration || previewPending !== element || previewCommitFrame) return;
    previewCommitFrame = requestAnimationFrame(() => {
      previewCommitFrame = 0; if (generation !== previewGeneration || previewPending !== element) return;
      previewNatural = kind === 'video' ? { width: element.videoWidth, height: element.videoHeight } : { width: element.naturalWidth, height: element.naturalHeight };
      if (!previewNatural.width || !previewNatural.height) { previewFailure(kind); return; }
      // Keep the previous decoded frame until its replacement is ready to paint.
      mediaNode.replaceChildren(element); previewPending = null; delete mediaNode.dataset.loading; releasePreviewMedia(oldVideo);
      clearTimeout(previewLoadingTimer); $('preview-loading').hidden = true; fitPreview(); previewAspects.set(file, previewNatural.width / previewNatural.height); updateFilmstripWidth(!opening);
      if (openSource) previewOpenAnimation(openSource, generation); else if (direction) previewSlideAnimation(direction);
    });
  };
  if (kind === 'video') {
    element.controls = true; element.playsInline = true; element.preload = opening ? 'auto' : 'metadata';
    element.autoplay = opening;
    element.onloadeddata = afterLoad;
  } else {
    element.alt = file.name; element.decoding = 'async';
    element.onload = async () => {
      try { if (element.decode) await element.decode(); afterLoad(); }
      catch (_) { if (generation === previewGeneration) previewFailure(kind); }
    };
  }
  element.src = mediaUrl(file);
  // Only the video opened directly from the file list starts automatically.
  // Moving through the filmstrip (and previous/next) keeps the new video paused.
  if (kind === 'video' && opening) {
    const playback = element.play();
    if (playback && typeof playback.catch === 'function') playback.catch(() => {});
  }
  if (filmstripCurrent) { filmstripCurrent.classList.remove('current'); filmstripCurrent.setAttribute('aria-current', 'false'); }
  filmstripCurrent = $('preview-strip').children[index];
  if (filmstripCurrent) { filmstripCurrent.classList.add('current'); filmstripCurrent.setAttribute('aria-current', 'true'); }
  updateFilmstripWidth(!opening);
}
function updateFilmstripWidth(animate = false) {
  cancelAnimationFrame(filmstripFrame); filmstripFrame = 0;
  const strip = $('preview-strip'), active = strip.children[previewIndex];
  if (!active || strip.hidden || $('media-preview').hidden) return;
  const coarse = matchMedia('(pointer:coarse), (max-width:768px)').matches, height = coarse ? 60 : 100, base = coarse ? 35 : 40;
  const aspect = previewAspects.get(previewFile());
  const width = Number.isFinite(aspect) && aspect > 0 ? Math.max(base, Math.min(height * 2, height * aspect)) : base;
  if (!filmstripSizes.has(active)) filmstripSizes.set(active, {index:previewIndex,width:base,margin:0});
  const changes = Array.from(filmstripSizes, ([button,state]) => ({button,state,fromWidth:state.width,fromMargin:state.margin,width:button===active?width:base,margin:button===active?8:0}));
  const startScroll = strip.scrollLeft, duration = animate && !matchMedia('(prefers-reduced-motion:reduce)').matches ? 240 : 0, started = performance.now();
  const frame = now => {
    const progress = duration ? Math.min(1,(now-started)/duration) : 1, eased = 1-Math.pow(1-progress,3);
    for (const change of changes) {
      change.state.width = change.fromWidth+(change.width-change.fromWidth)*eased;
      change.state.margin = change.fromMargin+(change.margin-change.fromMargin)*eased;
      change.button.style.width = change.state.width+'px'; change.button.style.margin = '0 '+change.state.margin+'px';
    }
    strip.scrollLeft = startScroll+(filmstripOffset(base)-startScroll)*eased;
    if (progress<1) filmstripFrame=requestAnimationFrame(frame);
    else { filmstripFrame=0; for (const change of changes) if (change.button!==active) {change.button.style.width='';change.button.style.margin='';filmstripSizes.delete(change.button);} }
  };
  if (duration) filmstripFrame=requestAnimationFrame(frame); else frame(started);
}
function filmstripOffset(base) {
  let left=previewIndex*base;
  for (const state of filmstripSizes.values()) {
    if (state.index<previewIndex) left+=state.width-base+state.margin*2;
    else if (state.index===previewIndex) left+=state.margin+(state.width-base)/2;
  }
  return Math.max(0,left);
}
function centerFilmstrip() { updateFilmstripWidth(false); }
function renderFilmstrip() {
  $('preview-strip').replaceChildren(); filmstripSizes.clear(); filmstripCurrent=null;
  const fragment=document.createDocumentFragment();
  cleanThumbnailQueue();
  for (const [index, file] of previewItems.entries()) {
    const button = document.createElement('button'); button.type = 'button'; button.title = file.name; button.setAttribute('aria-label', file.name); button.setAttribute('aria-current','false');
    const image = document.createElement('img'); lazyThumbnail(image,file,160,true);
    image.onload = () => { if (image.naturalWidth && image.naturalHeight && !previewAspects.has(file)) { previewAspects.set(file,image.naturalWidth/image.naturalHeight); if (file===previewFile() && !$('media-preview').hidden) updateFilmstripWidth(true); } };
    image.onerror = () => image.replaceWith(fileIcon(mediaKind(file)));
    button.append(image);
    if (mediaKind(file) === 'video') { const badge = document.createElement('span'); badge.className = 'strip-badge'; badge.textContent = '▶'; button.append(badge); }
    button.onclick = () => { if (index!==previewIndex) showPreview(index,false,index>previewIndex?1:-1); }; fragment.append(button);
  }
  $('preview-strip').append(fragment);
}
function downloadPreview() { if (!can('download')) { toast(t('拒绝访问')); return; } const file = previewFile(); if (file) window.location.assign(entryDownloadUrl(file)); }
$('preview-close').onclick = closePreview; $('preview-immersive').onclick = () => setImmersive(!$('media-preview').classList.contains('immersive'));
$('preview-sidebar').onclick = () => { collapseSidebar(!document.body.classList.contains('sidebar-collapsed')); requestAnimationFrame(fitPreview); };
$('preview-prev').onclick = () => showPreview(previewIndex - 1, false, -1); $('preview-next').onclick = () => showPreview(previewIndex + 1, false, 1);
$('preview-minus').onclick = () => stepZoom(-1); $('preview-plus').onclick = () => stepZoom(1);
$('preview-scale').oninput = () => zoomPreview(Number($('preview-scale').value) / 100);
function toggleFilmstrip() { const strip = $('preview-strip'); strip.hidden = !strip.hidden; $('preview-filmstrip').setAttribute('aria-pressed', String(!strip.hidden)); if (!strip.hidden) updateFilmstripWidth(); }
$('preview-filmstrip').onclick = toggleFilmstrip; $('preview-download').onclick = downloadPreview;
$('preview-help-close').onclick = () => { $('preview-help').hidden = true; $('preview-shortcuts').setAttribute('aria-expanded','false'); };
$('preview-delete').onclick = () => { const file = previewFile(); if (file) requestDelete([file], { fromPreview: true }); };
$('preview-shortcuts').onclick = event => {
  event.stopPropagation(); const help = $('preview-help'); const show = help.hidden; closeMenus(); if (!show) return; const button = $('preview-shortcuts'); const rect = button.getBoundingClientRect(); help.hidden = false; positionMenu(help, rect.left, rect.bottom + 6, rect); button.setAttribute('aria-expanded', 'true');
};
$('media-preview').onmousemove = event => {
  if (matchMedia('(pointer:coarse)').matches) return;
  if ($('media-preview').classList.contains('immersive')) $('media-preview').classList.toggle('toolbar-hidden', event.clientY >= 60);
  const stage = $('preview-stage'), rect = stage.getBoundingClientRect(); const nearLeft = event.clientX - rect.left < 200, nearRight = rect.right - event.clientX < 200;
  $('media-preview').classList.toggle('show-prev', nearLeft); $('media-preview').classList.toggle('show-next', nearRight);
};
$('preview-stage').addEventListener('wheel', event => { if (mediaKind(previewFile()) === 'image') { event.preventDefault(); zoomPreview(previewScale - .001 * event.deltaY); } }, { passive: false });
$('preview-stage').ondblclick = event => { if (event.target.tagName === 'IMG') zoomPreview(previewScale > 1 ? 1 : 2, true); };
$('preview-stage').addEventListener('pointerdown', event => {
  if (event.target.closest('button') || event.button !== 0) return;
  if (event.target.tagName === 'VIDEO' && (event.pointerType === 'mouse' || event.clientY > event.target.getBoundingClientRect().bottom - 60)) return;
  const stage = $('preview-stage'); stage.setPointerCapture(event.pointerId); previewPointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  if (previewPointers.size === 1) previewGesture = { x: event.clientX, y: event.clientY, lastX: event.clientX, lastY: event.clientY, time: Date.now(), distance: 0 };
  else if (previewPointers.size === 2) { const [a, b] = Array.from(previewPointers.values()); previewGesture = { pinch: Math.hypot(a.x - b.x, a.y - b.y), scale: previewScale }; }
});
$('preview-stage').addEventListener('pointermove', event => {
  if (!previewPointers.has(event.pointerId) || !previewGesture) return; previewPointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
  if (previewPointers.size === 2 && previewGesture.pinch) { const [a, b] = Array.from(previewPointers.values()); zoomPreview(previewGesture.scale * Math.hypot(a.x - b.x, a.y - b.y) / previewGesture.pinch); }
  else if (!previewGesture.pinch) { if (previewScale > 1) { previewX += event.clientX - previewGesture.lastX; previewY += event.clientY - previewGesture.lastY; updatePreviewTransform(); } previewGesture.lastX = event.clientX; previewGesture.lastY = event.clientY; previewGesture.distance = Math.hypot(event.clientX - previewGesture.x, event.clientY - previewGesture.y); }
});
function finishPreviewPointer(event) {
  if (!previewPointers.has(event.pointerId)) return; const gesture = previewGesture;
  if (event.type !== 'pointercancel' && gesture && !gesture.pinch && previewPointers.size === 1 && previewScale === 1 && event.pointerType !== 'mouse') {
    const dx = event.clientX - gesture.x, dy = event.clientY - gesture.y, elapsed = Date.now() - gesture.time;
    if (Math.abs(dx) > Math.abs(dy) && ((Math.abs(dx) > 30 && elapsed <= 200) || Math.abs(dx) > $('preview-stage').clientWidth / 3)) showPreview(previewIndex + (dx < 0 ? 1 : -1), false, dx < 0 ? 1 : -1);
    else if (gesture.distance < 5 && $('media-preview').classList.contains('immersive')) { $('media-preview').classList.toggle('chrome-visible'); }
  }
  previewPointers.delete(event.pointerId); if (previewPointers.size === 0) previewGesture = null;
}
$('preview-stage').addEventListener('pointerup', finishPreviewPointer); $('preview-stage').addEventListener('pointercancel', finishPreviewPointer);
window.addEventListener('resize', () => { refreshRowWindow(true); clampDocumentPreviewPosition(); if (!$('media-preview').hidden) { fitPreview(); updateFilmstripWidth(false); } });
document.addEventListener('keydown', event => {
  if ($('media-preview').hidden) return; const key = event.key.toLowerCase();
  if (event.target.closest('input') && event.key !== 'Escape') return;
  const video = previewPending ? null : previewVideo();
  if (event.key === 'Escape') { event.preventDefault(); if (!$('preview-help').hidden) { $('preview-help').hidden = true; return; } if ($('media-preview').classList.contains('immersive')) setImmersive(false); else closePreview(); return; }
  if ((event.ctrlKey || event.metaKey) && key === 'd') { event.preventDefault(); downloadPreview(); return; }
  if (event.key === ' ' && video) { event.preventDefault(); if (video.paused) video.play().catch(() => previewFailure('video')); else video.pause(); return; }
  if (video && event.shiftKey && ['ArrowLeft', 'ArrowRight'].includes(event.key) && Number.isFinite(video.duration)) { event.preventDefault(); video.currentTime = Math.max(0, Math.min(video.duration, video.currentTime + (event.key === 'ArrowLeft' ? -1 : 1))); return; }
  if (event.key === 'Delete' || (event.metaKey && event.key === 'Backspace')) { event.preventDefault(); const file = previewFile(); if (file) requestDelete([file], { fromPreview: true }); return; }
  if (key === 'c' && !event.ctrlKey && !event.metaKey && !event.altKey) { event.preventDefault(); toggleFilmstrip(); return; }
  if (key === 'f' && !event.ctrlKey && !event.metaKey && !event.altKey) { event.preventDefault(); setImmersive(!$('media-preview').classList.contains('immersive')); return; }
  if (['+', '=', '-'].includes(event.key) && !event.ctrlKey && !event.metaKey) { event.preventDefault(); stepZoom(event.key === '-' ? -1 : 1); return; }
  if (!event.ctrlKey && !event.metaKey && !event.altKey) {
    if (['arrowleft', 'arrowright', 'a', 'd'].includes(key)) { event.preventDefault(); showPreview(previewIndex + (['arrowleft', 'a'].includes(key) ? -1 : 1), false, ['arrowleft', 'a'].includes(key) ? -1 : 1); }
  }
}, true);

/* 引导 */
initIcons(); applyLanguage(); applyTheme(); applyColumnWidths(); applySize(); updateViewButton(); initAudioDialog(); initDocumentPreviewDialog(); document.body.classList.remove('select-mode');
$('preview-strip').hidden = false; $('preview-help').hidden = true;
renderPathHeader(); updateSearchClear(); renderFavorites(); updateMenuStates();
load(directoryFromUrl(), { history: 'replace' });

window.addEventListener('offline', () => setDisconnected(true));
window.addEventListener('online', () => setDisconnected(false));
