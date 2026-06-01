chrome.action.onClicked.addListener(async (tab) => {
  if (!tab?.id) return;
  try {
    await chrome.tabs.sendMessage(tab.id, { type: "TOGGLE" });
  } catch (err) {
    console.log("TabSidebar: not ready, refresh page");
  }
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  (async () => {
    try {
      if (request.type === "GET_TABS") {
        const tabs = await chrome.tabs.query({});
        const active = await chrome.tabs.query({ active: true, currentWindow: true });
        sendResponse({
          tabs: tabs.map(t => ({ id: t.id, title: t.title, url: t.url, favIconUrl: t.favIconUrl, index: t.index })),
          activeTabId: active[0]?.id
        });
      } else if (request.type === "ACTIVATE_TAB") {
        await chrome.tabs.update(request.tabId, { active: true });
        const t = await chrome.tabs.get(request.tabId);
        if (t) await chrome.windows.update(t.windowId, { focused: true });
        sendResponse({ success: true });
      } else if (request.type === "CLOSE_TAB") {
        await chrome.tabs.remove(request.tabId);
        sendResponse({ success: true });
      } else if (request.type === "MOVE_TAB") {
        await chrome.tabs.move(request.tabId, { index: request.newIndex });
        sendResponse({ success: true });
      } else if (request.type === "NEW_TAB") {
        await chrome.tabs.create({ url: "about:blank" });
        sendResponse({ success: true });
      }
    } catch (err) {
      sendResponse({ error: err.message });
    }
  })();
  return true;
});
