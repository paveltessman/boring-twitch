const sheet = new CSSStyleSheet();
document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet];
let enabled = false;

function redirectHomepage() {
  if (enabled && location.pathname === '/') {
    location.replace('/directory/following/live');
  }
}

navigation.addEventListener('currententrychange', redirectHomepage);

async function render() {
  const settings = await chrome.storage.local.get(defaults);
  enabled = settings.enabled;
  redirectHomepage();
  const css = filters.filter(([,key]) => settings[key])
    .map(([,,,,selectors]) => selectors.join(',') + '{display:none!important}');
  sheet.replaceSync(settings.enabled ? css.join('\n') : '');
}
chrome.storage.local.onChanged.addListener(render);
render();
