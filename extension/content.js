/* Tab Sidebar v2 — 分组 + 关闭 + 拖拽 */

let visible = false;
let panel = null;
let openTabs = [];
let activeTabId = null;

function createPanel() {
  if (panel) return;
  
  panel = document.createElement("div");
  panel.id = "tab-sidebar";
  panel.innerHTML = `
    <div class="ts-hd">
      <span class="ts-title">标签页</span>
      <button class="ts-close">×</button>
    </div>
    <div class="ts-list"></div>
    <div class="ts-ft">
      <button class="ts-btn" id="ts-new">+ 新标签</button>
      <button class="ts-btn" id="ts-refresh">↻ 刷新</button>
    </div>
  `;
  
  document.body.appendChild(panel);
  panel.querySelector(".ts-close").addEventListener("click", hide);
  panel.querySelector("#ts-new").addEventListener("click", () => {
    chrome.runtime.sendMessage({ type: "NEW_TAB" });
  });
  panel.querySelector("#ts-refresh").addEventListener("click", loadTabs);
}

function show() {
  createPanel();
  loadTabs();
  panel.classList.add("show");
  visible = true;
}

function hide() {
  panel?.classList.remove("show");
  visible = false;
}

function toggle() {
  visible ? hide() : show();
}

async function loadTabs() {
  const list = panel.querySelector(".ts-list");
  list.innerHTML = '<div style="padding:30px;color:#888;text-align:center;">加载中...</div>';
  
  try {
    const resp = await chrome.runtime.sendMessage({ type: "GET_TABS" });
    openTabs = resp?.tabs || [];
    activeTabId = resp?.activeTabId;
    
    // 按域名分组
    const groups = {};
    for (const tab of openTabs) {
      let host = "";
      try { host = new URL(tab.url).hostname; } catch { host = "其他"; }
      if (!groups[host]) groups[host] = [];
      groups[host].push(tab);
    }
    
    let html = "";
    for (const [host, groupTabs] of Object.entries(groups)) {
      const isActive = groupTabs.some(t => t.id === activeTabId);
      const displayName = getDisplayName(host);
      html += `
        <div class="ts-group">
          <div class="ts-group-hd ${isActive ? 'active' : ''}">
            <img class="ts-group-icon" src="https://www.google.com/s2/favicons?domain=${host}&sz=32" />
            <span class="ts-group-name">${displayName}</span>
            <span class="ts-group-count">${groupTabs.length}</span>
            <button class="ts-group-close" data-host="${host}" title="关闭整组">×</button>
          </div>
          <div class="ts-group-body">
            ${groupTabs.map(tab => renderTabItem(tab)).join('')}
          </div>
        </div>
      `;
    }
    
    list.innerHTML = html || '<div style="padding:30px;color:#888;text-align:center;">暂无标签</div>';
    
    // 绑定整组关闭
    list.querySelectorAll(".ts-group-close").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const host = btn.dataset.host;
        const toClose = openTabs.filter(t => {
          try { return new URL(t.url).hostname === host; } catch { return false; }
        }).map(t => t.id);
        
        // 先 visually remove
        btn.closest(".ts-group").remove();
        // 然后通知后台关闭
        for (const id of toClose) {
          chrome.runtime.sendMessage({ type: "CLOSE_TAB", tabId: id });
        }
      });
    });
    
    // 绑定单个标签点击和关闭
    list.querySelectorAll(".ts-item").forEach(el => {
      // 激活标签
      el.addEventListener("click", (e) => {
        if (e.target.closest(".ts-item-close")) return; // 如果点击关闭按钮，不激活
        const id = parseInt(el.dataset.id);
        chrome.runtime.sendMessage({ type: "ACTIVATE_TAB", tabId: id });
        hide();
      });
      
      // 关闭按钮
      const closeBtn = el.querySelector(".ts-item-close");
      if (closeBtn) {
        closeBtn.addEventListener("click", (e) => {
          e.stopPropagation();
          const id = parseInt(el.dataset.id);
          chrome.runtime.sendMessage({ type: "CLOSE_TAB", tabId: id });
          el.remove();
        });
      }
      
      // 拖拽
      el.draggable = true;
      el.addEventListener("dragstart", handleDragStart);
      el.addEventListener("dragover", handleDragOver);
      el.addEventListener("drop", handleDrop);
      el.addEventListener("dragend", handleDragEnd);
    });
    
  } catch (err) {
    list.innerHTML = '<div style="padding:30px;color:#f44;text-align:center;">' + err.message + '</div>';
  }
}

function renderTabItem(tab) {
  const isActive = tab.id === activeTabId;
  const domain = tab.url ? (() => { try { return new URL(tab.url).hostname; } catch { return ""; } })() : "";
  return `
    <div class="ts-item ${isActive ? 'active' : ''}" data-id="${tab.id}" draggable="true">
      <img class="ts-fav" src="${tab.favIconUrl || `https://www.google.com/s2/favicons?domain=${domain}&sz=32`}" />
      <div class="ts-info">
        <div class="ts-txt">${(tab.title || '无标题').replace(/</g, '&lt;').slice(0, 30)}</div>
        <div class="ts-sub">${domain}</div>
      </div>
      <button class="ts-item-close" title="关闭标签">×</button>
    </div>
  `;
}

/* 拖拽排序 */
let draggedId = null;

function handleDragStart(e) {
  draggedId = parseInt(this.dataset.id);
  this.style.opacity = "0.5";
  e.dataTransfer.effectAllowed = "move";
}

function handleDragOver(e) {
  e.preventDefault();
  e.dataTransfer.dropEffect = "move";
}

function handleDrop(e) {
  e.preventDefault();
  const targetEl = e.target.closest(".ts-item");
  if (!targetEl || !draggedId) return;
  
  const targetId = parseInt(targetEl.dataset.id);
  if (draggedId === targetId) return;
  
  // 找到目标标签的索引
  const targetTab = openTabs.find(t => t.id === targetId);
  if (targetTab) {
    chrome.runtime.sendMessage({ type: "MOVE_TAB", tabId: draggedId, newIndex: targetTab.index });
    // 重新渲染
    setTimeout(loadTabs, 100);
  }
}

function handleDragEnd() {
  this.style.opacity = "1";
  draggedId = null;
}

function getDisplayName(hostname) {
  const map = {
    'github.com': 'GitHub', 'google.com': 'Google', 'baidu.com': '百度',
    'zhihu.com': '知乎', 'juejin.cn': '掘金', 'bilibili.com': 'B站',
    'youtube.com': 'YouTube', 'stackoverflow.com': 'StackOverflow',
    'x.com': 'X', 'twitter.com': 'X', 'weibo.com': '微博',
    'mail.google.com': 'Gmail', 'outlook.com': 'Outlook',
    'feishu.cn': '飞书', 'larkoffice.com': '飞书'
  };
  return map[hostname] || hostname.replace(/^www\./, '');
}

chrome.runtime.onMessage.addListener((msg) => {
  if (msg.type === "TOGGLE") toggle();
});

console.log("[TabSidebar] Loaded v2");