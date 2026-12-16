const sheet = new CSSStyleSheet();
document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
async function render() {
  const settings = await chrome.storage.local.get(defaults);
  const css = filters.filter(([,key]) => settings[key])
    .map(([,,,,selectors]) => selectors.join(',') + '{display:none!important}');
  sheet.replaceSync(settings.enabled ? css.join('\n') : '');
}
chrome.storage.local.onChanged.addListener(render);
render();
