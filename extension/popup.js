const main = document.querySelector('main');
let section;
for (const [group,key,title] of filters) {
  if (group !== section) {
    section = group;
    const heading = document.createElement('h2');
    heading.textContent = group;
    main.append(heading);
  }
  const label = document.createElement('label');
  label.textContent = title;
  const control = document.createElement('input');
  control.type = 'checkbox';
  control.role = 'switch';
  control.id = key;
  label.append(control);
  main.append(label);
}

async function refresh() {
  const values = await chrome.storage.local.get(defaults);
  for (const control of document.querySelectorAll('input')) {
    control.checked = values[control.id];
  }
  const count = filters.filter(([,key]) => values[key]).length;
  document.querySelector('#status').textContent = values.enabled
    ? count + (count === 1 ? ' filter active' : ' filters active') : 'Filters paused';
}
document.addEventListener('change', event => {
  chrome.storage.local.set({[event.target.id]: event.target.checked});
});
document.querySelector('button').onclick = () => chrome.storage.local.set(defaults);
chrome.storage.local.onChanged.addListener(refresh);
refresh();
