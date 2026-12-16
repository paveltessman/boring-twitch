// Match both conventions used by Twitch components.
function targets(...names) {
  return names.flatMap(name => [
    '[data-a-target="' + name + '"]', '[data-test-selector="' + name + '"]', '.' + name
  ]);
}

const filters = [
  ['Discover', 'sidebar', 'Suggested channels', true, [
    ...targets('recommended-channels', 'side-nav-recommended-channels'),
    '.side-nav-section:has([data-a-target*="recommended"])',
    ...['Recommended Channels', 'Live Channels', 'Similar Channels', 'Viewers Also Watch',
      'Рекомендуемые каналы', 'Каналы в эфире', 'Похожие каналы', 'Зрители также смотрят',
      'Empfohlene Kanäle', 'Live-Kanäle', 'Canaux recommandés', 'Chaînes recommandées',
      'Canales recomendados', 'Canales en directo', 'Canais recomendados'].map(
      label => '.side-nav-section[aria-label="' + label + '" i]')
  ]],
  ['Discover', 'carousel', 'Featured carousel', true, targets('front-page-carousel')],
  ['Discover', 'feed', 'Home feed', true, ['#front-page-main-content > *', '[data-a-target="front-page-main-content"] > *']],
  ['Alerts', 'inbox', 'Notification inbox', true, [
    ...targets('activity-feed-button', 'notifications-button', 'onsite-notifications',
      'onsite-notifications-button', 'top-nav__notifications', 'inbox-button'),
    'nav button[aria-label="Notifications" i]', 'nav button[aria-label="Уведомления" i]'
  ]],
  ['Alerts', 'whispers', 'Whispers button', false, targets('whispers-top-bar-button','top-nav__whispers')],
  ['Alerts', 'offers', 'Prime and Bits offers', true, targets('top-nav__prime','prime-offers','get-bits-button','top-nav__bits')],
  ['Stream & chat', 'streaks', 'Watch streak prompts', true, [
    ...targets('watch-streaks-snackbar','notification-streak-callout','share-watch-streak',
      'creator-chat-event--watch-streak','watch-streak-callout','watch-streak-shared'),
    '[class*="watchStreakMilestone"]', '[class*="watchStreakFooter"]',
    '.chat-room__notifications > div:has([data-a-target*="watch-streak"])'
  ]],
  ['Stream & chat', 'points', 'Channel points', false, targets('community-points-summary','community-points-summary__points-add-text')],
  ['Stream & chat', 'viewers', 'Viewer count', false, targets('animated-channel-viewers-count','live-indicator-viewers-count','channel-viewers-count')]
];
const defaults = {enabled: true};
for (const [,key,,initial] of filters) defaults[key] = initial;
