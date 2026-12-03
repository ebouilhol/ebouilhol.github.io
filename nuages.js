import { airState } from './weather-model.mjs?v=1';

const temperature = document.querySelector('#air-temperature');
const humidity = document.querySelector('#air-humidity');
const temperatureOutput = document.querySelector('#temperature-output');
const humidityOutput = document.querySelector('#humidity-output');
const dewOutput = document.querySelector('#dew-output');
const lclOutput = document.querySelector('#lcl-output');
const format = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 1 });
const integer = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 });
let announceTimer;

function updateAir() {
  const state = airState({ temperature: Number(temperature.value), humidity: Number(humidity.value) });
  const height = Math.round(state.lcl / 25) * 25;
  temperatureOutput.value = `${format.format(state.temperature)} °C`;
  humidityOutput.value = `${format.format(state.humidity)} %`;
  dewOutput.textContent = format.format(state.dewPoint);
  lclOutput.textContent = integer.format(height);
  const y = 298 - (state.lcl / 3000) * 236;
  document.querySelector('#cloud-level').setAttribute('transform', `translate(0 ${y})`);
  document.querySelector('#lift-line').setAttribute('y2', String(y + 7));
  document.querySelector('#level-label').textContent = `${integer.format(height)} m`;
  document.querySelector('#air-diagram-description').textContent = `Dans le modèle, une parcelle à ${state.temperature} degrés Celsius et ${state.humidity} pour cent d’humidité atteint la saturation après environ ${height} mètres de soulèvement.`;
  document.querySelector('#frost-note').hidden = !state.belowFreezing;
  document.querySelector('#saturation-note').hidden = state.humidity !== 100;
  document.querySelector('#model-reading').textContent = state.humidity === 100
    ? 'La parcelle est déjà saturée : aucun soulèvement supplémentaire n’est nécessaire dans ce modèle.'
    : 'Plus le point de rosée se rapproche de la température, plus la distance à parcourir avant saturation diminue.';
  document.querySelectorAll('[data-air-preset]').forEach(button => {
    const selected = Number(button.dataset.temperature) === state.temperature && Number(button.dataset.humidity) === state.humidity;
    button.setAttribute('aria-pressed', String(selected));
  });
  clearTimeout(announceTimer);
  announceTimer = setTimeout(() => {
    document.querySelector('#air-status').textContent = `Point de rosée : ${format.format(state.dewPoint)} °C. Niveau de condensation estimé : environ ${integer.format(height)} mètres au-dessus du point de départ.`;
  }, 250);
}

temperature.addEventListener('input', updateAir);
humidity.addEventListener('input', updateAir);
document.querySelectorAll('[data-air-preset]').forEach(button => button.addEventListener('click', () => {
  temperature.value = button.dataset.temperature;
  humidity.value = button.dataset.humidity;
  updateAir();
}));
document.querySelector('#reset-air').addEventListener('click', () => {
  temperature.value = '20';
  humidity.value = '60';
  updateAir();
});
document.querySelector('#air-controls').disabled = false;
updateAir();

const filters = [...document.querySelectorAll('[data-cloud-filter]')];
const cards = [...document.querySelectorAll('.cloud-card')];
function selectCloudFilter(group) {
  filters.forEach(filter => filter.setAttribute('aria-pressed', String(filter.dataset.cloudFilter === group)));
  let count = 0;
  for (const card of cards) {
    const matches = group === 'all' || card.dataset.level.split(' ').includes(group);
    card.hidden = !matches;
    if (matches) count += 1;
  }
  document.querySelector('#cloud-count').textContent = `${count} genre${count > 1 ? 's' : ''}`;
}
for (const button of filters) {
  button.addEventListener('click', () => selectCloudFilter(button.dataset.cloudFilter));
}
document.querySelector('#cloud-filters').hidden = false;

const search = document.querySelector('#atlas-query');
const results = document.querySelector('#atlas-results');
const searchStatus = document.querySelector('#atlas-search-status');
const normalise = text => text.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').replace(/[’']/g, ' ');
const entries = [...document.querySelectorAll('[data-atlas-entry]')].map(entry => ({
  id: entry.id,
  name: entry.querySelector('dt, h3').firstChild.textContent.trim(),
  keywords: normalise(entry.dataset.atlasEntry),
}));

search.addEventListener('input', () => {
  const keywords = normalise(search.value).trim().split(/\s+/).filter(Boolean);
  const matches = keywords.length ? entries.filter(entry => keywords.every(word => entry.keywords.includes(word))) : [];
  const shown = matches.slice(0, 8);
  results.replaceChildren(...shown.map(entry => {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = `#${entry.id}`;
    link.textContent = entry.name;
    item.append(link);
    return item;
  }));
  results.hidden = shown.length === 0;
  if (!keywords.length) searchStatus.textContent = '';
  else if (!matches.length) searchStatus.textContent = 'Aucun résultat. Essayez un nom latin ou un indice comme « crochet ».';
  else if (matches.length > shown.length) searchStatus.textContent = `${matches.length} résultats. Les ${shown.length} premiers sont affichés.`;
  else searchStatus.textContent = matches.length === 1 ? '1 résultat' : `${matches.length} résultats`;
});
document.querySelector('#atlas-recherche').hidden = false;

function revealWeatherTarget() {
  const target = document.getElementById(location.hash.slice(1));
  if (!target?.closest('.weather-page')) return;
  if (target.matches('.cloud-card[hidden]')) selectCloudFilter('all');
  for (let details = target.closest('details'); details; details = details.parentElement.closest('details')) {
    details.open = true;
  }
  const genusDetails = target.matches('.cloud-card') ? target.querySelector('details') : null;
  if (genusDetails) genusDetails.open = true;
  requestAnimationFrame(() => {
    if (target.matches('.cloud-card, .atlas-entry')) target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'start' });
  });
}
window.addEventListener('hashchange', revealWeatherTarget);
document.querySelector('.weather-page').addEventListener('click', event => {
  const link = event.target.closest('a[href^="#"]');
  if (link?.hash === location.hash) revealWeatherTarget();
});
revealWeatherTarget();

const photoButtons = [...document.querySelectorAll('[data-photo]')];
const photoImage = document.querySelector('#observation-photo');
for (const button of photoButtons) button.addEventListener('click', () => {
  photoButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  photoImage.src = button.dataset.photo;
  photoImage.alt = button.dataset.alt;
  document.querySelector('#photo-title').textContent = button.dataset.title;
  document.querySelector('#photo-observation').textContent = button.dataset.observation;
  document.querySelector('#photo-question').textContent = button.dataset.question;
  document.querySelector('#photo-number').textContent = button.dataset.number;
});
document.querySelector('#photo-choices').hidden = false;
