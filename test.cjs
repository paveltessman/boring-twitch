const { chromium } = require('playwright-core');
const { createHash } = require('node:crypto');
const path = require('node:path');
const assert = require('node:assert/strict');

(async () => {
  const dir = path.join(__dirname, 'extension');
  const id = createHash('sha256').update(dir).digest('hex').slice(0,32)
    .replace(/./g, c => String.fromCharCode(97 + parseInt(c,16)));
  const browser = await chromium.launchPersistentContext('', {
    channel: 'chromium', executablePath: process.env.CHROME,
    args: ['--load-extension=' + dir, '--disable-extensions-except=' + dir]
  });
  try {
    const page = browser.pages()[0];
    page.setDefaultTimeout(3000);
    await page.route('**/*', route => route.fulfill({ contentType:'text/html', body:`
      <div class="side-nav-section" aria-label="Live Channels">suggestions</div>
      <div class="side-nav-section" aria-label="Followed Channels">following</div>
      <section class="side-nav-section" aria-label="Active Channels">active list</section>
      <section class="side-nav-section"><h2 data-test-selector="recommended-categories">Categories</h2>
        <div>category list</div></section>
      <section class="side-nav-section" aria-label="Example Viewers Also Watch">related streams</section>
      <button data-a-target="onsite-notifications-button">inbox</button>
      <div class="community-points-summary">points</div>
      <section id="front-page-main-content"><div>home shelf</div></section>
      <div class="front-page-carousel">featured</div>
      <p>normal chat</p>` }));
    await page.goto('https://www.twitch.tv/example');
    await page.evaluate(() => document.body.insertAdjacentHTML('beforeend',
      '<div data-test-selector="watch-streaks-snackbar">streak</div>'));
    const popup = await browser.newPage();
    popup.setDefaultTimeout(3000);
    await popup.goto('chrome-extension://' + id + '/popup.html');
    const check = (text, visible) => page.getByText(text).waitFor({state:visible?'visible':'hidden'});
    for (const text of ['inbox','suggestions','streak','active list','category list','related streams']) await check(text,false);
    for (const text of ['following','normal chat','points']) await check(text,true);
    await page.evaluate(() => document.body.insertAdjacentHTML('beforeend', `
      <button id="whispers-top-bar-button" data-a-target="whisper-box-button" aria-label="Open Threads">threads</button>
      <button aria-label="Try 1-Month Ad-Free">turbo offer</button>`));
    await check('threads',false);
    await check('turbo offer',false);
    await popup.click('#whispers');
    await check('threads',true);
    await check('turbo offer',false);
    await popup.click('#offers');
    await check('turbo offer',true);
    await check('home shelf',false);
    await popup.click('#carousel');
    await check('featured',true);
    await check('home shelf',false);
    await popup.click('#feed');
    await check('home shelf',true);
    await popup.click('#streaks');
    await check('streak',true);
    await popup.click('#points');
    await check('points',false);
    await popup.reload();
    await popup.locator('#points:checked').waitFor();
    await popup.click('#enabled');
    await check('inbox',true);
    await check('active list',true);
    await check('category list',true);
    await check('related streams',true);
    await check('points',true);
    await popup.click('button');
    await check('inbox',false);
    await check('streak',false);
    assert(await page.getByText('normal chat').isVisible());
    console.log('Passed');
  } finally { await browser.close(); }
})();
