# Tab Sidebar — 浏览器左侧标签栏 / Browser Tab Sidebar

**中文** | [English](#english)

把浏览器顶部的横向标签页，变成固定在页面左侧的竖排导航面板。类似 Cursor、Claude Code 等 AI 工具的标签栏风格。

## 功能

- ✅ **左侧竖排标签** — 所有打开的标签页显示在页面左侧，点击即可切换
- ✅ **按域名分组** — 同一网站的标签自动归组（如 GitHub、知乎、B站等）
- ✅ **当前标签高亮** — 激活的标签蓝色边框高亮，一目了然
- ✅ **拖拽排序** — 拖拽标签调整顺序
- ✅ **单个/整组关闭** — 单个关闭或一键关闭同一域名下的所有标签
- ✅ **新建标签** — 侧边栏内一键新建标签页
- ✅ **收起/展开** — 点击按钮隐藏或显示侧边栏
- ✅ **跨窗口支持** — 支持多窗口标签管理

## 安装方法

### 方式一：手动安装（推荐）

1. 下载本项目代码（点击 Code → Download ZIP，或 `git clone`）
2. 解压后找到 `extension/` 文件夹
3. 打开 Chrome 浏览器，进入 `chrome://extensions/`
4. 右上角开启 **开发者模式**（Developer mode）
5. 点击 **加载已解压的扩展程序**（Load unpacked）
6. 选择 `extension/` 文件夹
7. 完成！打开任意网页即可看到左侧标签栏

### 方式二：GitHub 直接下载

```bash
git clone https://github.com/himaoning/tab-sidebar.git
cd tab-sidebar/extension
# 然后按方式一的步骤 3-6 加载扩展
```

## 使用说明

| 操作 | 说明 |
|------|------|
| 点击标签 | 切换到该标签页 |
| 点击 × | 关闭标签 |
| 拖拽标签 | 调整顺序 |
| 点击分组标题 | 展开/收起该组 |
| 点击 "关闭整组" | 关闭同一域名下的所有标签 |
| 点击 + | 新建标签 |
| 点击箭头 | 收起/展开侧边栏 |

## 技术栈

- Chrome Extension Manifest V3
- Content Script 注入
- `chrome.tabs` API 直接操作标签
- `chrome.action` API 点击图标切换

## 文件结构

```
extension/
├── manifest.json      # 扩展配置（权限、入口）
├── background.js      # 后台脚本（处理标签操作）
├── content.js         # 内容脚本（渲染侧边栏 UI）
├── sidebar.css        # 侧边栏样式
└── icons/             # 扩展图标
    ├── icon16.png
    ├── icon16.svg
    ├── icon48.svg
    └── icon128.svg
```

## 权限说明

本扩展需要以下权限：
- `tabs` — 读取和操作浏览器标签页
- `activeTab` — 操作当前标签页
- `host_permissions: <all_urls>` — 在所有网页上显示侧边栏

**所有数据均在本地处理，不会上传到任何服务器。**

## 兼容性

- ✅ Chrome（推荐）
- ✅ Edge（Chromium 内核）
- ⚠️ Firefox（需要适配 Manifest V2）
- ❌ Safari（暂不支持）

## 已知问题

- 首次安装后，需要刷新已打开的页面才能生效
- 部分 CSP 严格的页面（如 GitHub 文件编辑页）可能无法显示侧边栏

---

## <a name="english"></a>English

Turn your browser's horizontal top tabs into a vertical sidebar on the left side of every page. Similar to the tab style in AI tools like Cursor and Claude Code.

### Features

- ✅ **Vertical tabs on the left** — All open tabs displayed in a left sidebar, click to switch
- ✅ **Group by domain** — Tabs from the same website are auto-grouped (GitHub, Reddit, YouTube, etc.)
- ✅ **Active tab highlight** — Current tab highlighted with blue border
- ✅ **Drag to reorder** — Drag tabs to reorder them
- ✅ **Close individual or group** — Close single tab or all tabs in a domain group
- ✅ **New tab** — Create new tab from the sidebar
- ✅ **Collapse/Expand** — Hide or show the sidebar with one click
- ✅ **Cross-window support** — Manage tabs across multiple windows

### Installation

#### Method 1: Manual Install (Recommended)

1. Download this project (Code → Download ZIP, or `git clone`)
2. Extract and find the `extension/` folder
3. Open Chrome, go to `chrome://extensions/`
4. Enable **Developer mode** (toggle in top-right)
5. Click **Load unpacked**
6. Select the `extension/` folder
7. Done! Open any webpage to see the left sidebar

#### Method 2: GitHub Clone

```bash
git clone https://github.com/himaoning/tab-sidebar.git
cd tab-sidebar/extension
# Then follow Method 1 steps 3-6
```

### Usage

| Action | Description |
|--------|-------------|
| Click tab | Switch to that tab |
| Click × | Close tab |
| Drag tab | Reorder |
| Click group header | Expand/collapse group |
| Click "Close group" | Close all tabs in that domain |
| Click + | New tab |
| Click arrow | Collapse/expand sidebar |

### Tech Stack

- Chrome Extension Manifest V3
- Content Script injection
- `chrome.tabs` API for tab operations
- `chrome.action` API for icon click

### Permissions

This extension requires:
- `tabs` — Read and manage browser tabs
- `activeTab` — Operate on current tab
- `host_permissions: <all_urls>` — Display sidebar on all pages

**All data is processed locally. No data is uploaded to any server.**

### Compatibility

- ✅ Chrome (Recommended)
- ✅ Edge (Chromium-based)
- ⚠️ Firefox (Requires Manifest V2 adaptation)
- ❌ Safari (Not supported)

### Known Issues

- After first install, refresh existing pages to activate
- Some CSP-strict pages (e.g., GitHub file editor) may not show sidebar

---

## License

MIT License — Free to use, free to modify.

**Made with 🦞 by [王依薇](https://himaoning.github.io/maoning-website)**

觉得好用 / If you find it useful, welcome ⭐ star!
