async function updateIcon() {
  const {enabled} = await chrome.storage.local.get({enabled: true});
  const state = enabled ? 'active' : 'paused';
  await chrome.action.setIcon({path: {
    16: `icons/${state}-16.png`,
    32: `icons/${state}-32.png`
  }});
}

chrome.storage.local.onChanged.addListener(changes => {
  if (changes.enabled) updateIcon();
});
chrome.runtime.onInstalled.addListener(updateIcon);
chrome.runtime.onStartup.addListener(updateIcon);
