const params = new URLSearchParams(window.location.search);
const warId = params.get('id');

if (!warId) {
    alert('Ошибка: не указана война.');
} else {
    loadWarDetails(warId);
}

async function loadWarDetails(id) {
    try {
        const response = await fetch(`http://127.0.0.1:8000/wars/${id}/details`);
        if (!response.ok) throw new Error("Ошибка загрузки данных войны");
        const data = await response.json();
        renderWar(data);
    } catch (err) {
        console.error(err);
        document.querySelector('.war').innerHTML = `<p>Не удалось загрузить данные войны.</p>`;
    }
}

document.addEventListener("DOMContentLoaded", async () => {
  const selector = document.getElementById("frontSelector");

  try {
    const response = await fetch(`http://127.0.0.1:8000/wars/${warId}/fronts`);
    const fronts = await response.json();

    const selector = document.getElementById("frontSelector");
    selector.innerHTML = '<option value="">Выберите фронт</option>';

    fronts.forEach(front => {
        const option = document.createElement('option');
        option.value = front.id;
        option.textContent = front.name;
        selector.appendChild(option);
    });
  } catch(err) {
    console.error(err);
    const selector = document.getElementById("frontSelector");
    selector.innerHTML = '<option value="">Ошибка загрузки</option>';
  }

  selector.addEventListener('change', async () => {
    const fid = selector.value;
    if (!fid) return;
    try {
      if (!map || !map.getStyle) {
        console.error('map not ready');
        return;
      }
      initVisualization(fid, warId);
      document.getElementById('visualizationPanel').classList.add('active');
    } catch (e) {
      console.error('Ошибка инициализации визуализации:', e);
    }
  });
});

document.addEventListener('DOMContentLoaded', () => {
  const legendBtn = document.getElementById('toggleLegend');
  const legend = document.getElementById('map-legend');

  legendBtn.addEventListener('click', () => {
    legend.classList.toggle('active');
    legendBtn.classList.toggle('active');
  });
});



const map = new maplibregl.Map({
  container: 'map',
  style: 'https://api.maptiler.com/maps/019a78e0-8d59-7d54-908a-9f953da61ea0/style.json?key=iJ65xBS9OOjINiU1u60f',
  center: [20.0, 52.0],
  zoom: 4.5,
  minZoom: 1,
  maxZoom: 15,
  maxBounds: [
    [-10.0, 35.0],
    [70.0, 70.0]
  ]
});

async function loadTerritories(warId) {
  const res = await fetch(`http://127.0.0.1:8000/wars/${warId}/territories`);
  return await res.json();
}

async function loadFrontKeyframes(frontId) {
  const res = await fetch(`http://127.0.0.1:8000/fronts/${frontId}/keyframes`);
  return await res.json();
}

async function loadBattles(warId) {
  const res = await fetch(`http://127.0.0.1:8000/wars/${warId}/battles`);
  return await res.json();
}

let allKeyframes = [];
let territoriesGeo = null;
let frontsGeo = null;
let battlesGeo = null;

async function initVisualization(frontId, warId) {
  const fc = await loadFrontKeyframes(frontId);
  allKeyframes = (fc.features || []).sort((a,b)=> new Date(a.properties.date) - new Date(b.properties.date));

  frontsGeo = await loadFrontKeyframes(frontId);
  territoriesGeo = await loadTerritories(warId);
  battlesGeo = await loadBattles(warId);

  if (!map.isStyleLoaded || !map.isStyleLoaded()) {
    map.once('load', () => {
      map.loadImage('assets/images/battle.png', (error, image) => {
        if (error) {
          console.error(error);
          return;
        }

        map.addImage('battle-icon', image);

        setupSourcesAndLayers();
        renderAtProgress(0);
        setupTimeline();
      });
    });
  } else {
    map.loadImage('assets/images/battle.png', (error, image) => {
        if (error) {
          console.error(error);
          return;
        }

      map.addImage('battle-icon', image);
      setupSourcesAndLayers();
      renderAtProgress(0);
      setupTimeline()
    });
  }
}

function setupSourcesAndLayers() {
  if (map.getLayer('territories-layer')) map.removeLayer('territories-layer');
  if (map.getSource('territories')) map.removeSource('territories');
  if (map.getLayer('front-lines-layer')) map.removeLayer('front-lines-layer');
  if (map.getSource('front-lines')) map.removeSource('front-lines');
  if (map.getLayer('battles-layer')) map.removeLayer('battles-layer');
  if (map.getSource('battles')) map.removeSource('battles');

  map.addSource('territories', {
    type: 'geojson',
    data: { type: 'FeatureCollection', features: [] }
  })
  map.addLayer({
    id: 'territories-layer',
    type: 'fill',
    source: 'territories',
    paint: {
      'fill-color': [
        'match',
        ['get', 'side'],
        'axis', '#2b2b2b',
        'ussr', '#8b0000',
        'allies', '#0080ff',
        'occupied_axis', '#676767',
        'occupied_ussr', '#fb3535',
        'occupied_allies', '#4aa4ff',
        '#ffffff'
      ],
      'fill-opacity': 0.60
    }
  })

  map.addSource('front-lines', {
    type: 'geojson',
    data: { type: 'FeatureCollection', features: [] }
  });
  map.addLayer({
    id: 'front-lines-layer',
    type: 'line',
    source: 'front-lines',
    paint: {
      'line-color': '#ff0000',
      'line-width': 4,
      'line-opacity': 0.90
    }
  });

  map.addSource('battles', {
    type: 'geojson',
    data: battlesGeo || { type: 'FeatureCollection', features: [] }
  });
  map.addLayer({
    id: 'battles-layer',
    type: 'symbol',
    source: 'battles',
    layout: {
      'icon-image': 'battle-icon',
      'icon-size': 0.5,
      'icon-allow-overlap': true
    }
  });
  //map.addSource('battles', { type: 'geojson', data: battlesGeo || { type: 'FeatureCollection', features: [] } }); map.addLayer({ id: 'battles-layer', type: 'circle', source: 'battles', paint: { 'circle-radius': 6, 'circle-color': '#db1313', 'circle-stroke-color': '#000000', 'circle-stroke-width': 1, } });

  if (!map._hasBattlesClick) {
    map.on('click', 'battles-layer', (e) => {
      const props = e.features[0].properties;
      const html = `
      <div class="battle-popup-content">
        <div class="popup-title">${props.name}</div>

        <div class="popup-date">${props.date || ''}</div>

        <div class="popup-desc">
          ${props.description || 'Нет описания'}
        </div>

        <table class="popup-info">
          <thead>
            <tr>
              <th>Атакующие</th>
              <th>Обороняющиеся</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><b>Состав:</b> ${props.attackers || '—'}</td>
              <td><b>Состав:</b> ${props.defenders || '—'}</td>
            </tr>
            <tr>
              <td><b>Численность:</b> ${props.members_att || '—'}</td>
              <td><b>Численность:</b> ${props.members_def || '—'}</td>
            </tr>
            <tr>
              <td><b>Потери:</b> ${props.casualties_att || '—'}</td>
              <td><b>Потери:</b> ${props.casualties_def || '—'}</td>
            </tr>
          </tbody>
        </table>

        <div class="popup-result">
          <b>Результат:</b> ${props.result || '—'}
        </div>

        <button class="popup-btn" onclick="window.location.href='event.html?id=${props.event_id}'">
          Подробнее
        </button>
      </div>
      `;
      
      const popup = new maplibregl.Popup({ className: 'battle-popup' }).setLngLat(e.lngLat).setHTML(html).addTo(map);
      setTimeout(() => {
        const el = popup.getElement();
        if (el) el.classList.add('show');
      }, 10);
    });
    map._hasBattlesClick = true;
  }
}

function renderAtProgress(percent) {
  if (!allKeyframes.length) return;
  const idx = Math.floor((allKeyframes.length - 1) * (percent / 100));
  const feature = allKeyframes[idx];

  const currentDate = new Date(feature.properties.date);
  updateCurrentDate(currentDate);

  try {
    const coords = feature.geometry.coordinates.flat(2);

    let minLon = Infinity, minLat = Infinity, maxLon = -Infinity, maxLat = -Infinity;

    coords.forEach(([lon, lat]) => {
      minLon = Math.min(minLon, lon);
      minLat = Math.min(minLat, lat);
      maxLon = Math.max(maxLon, lon);
      maxLat = Math.max(maxLat, lat);
    });

    map.fitBounds([[minLon, minLat], [maxLon, maxLat]], {
      padding: 80,
      maxZoom: 7,
      duration: 500
    });
  } catch (e) {}

  if (frontsGeo) {
    const filteredFronts = {
      type: 'FeatureCollection',
      features: frontsGeo.features.filter(f =>
        new Date(f.properties.date).getTime() === currentDate.getTime()
      )
    };

    if (map.getSource('front-lines')) map.getSource('front-lines').setData(filteredFronts);
  }

  if (territoriesGeo) {
    const filteredTerritories = {
      type: 'FeatureCollection',
      features: territoriesGeo.features.filter(t =>
        new Date(t.properties.date).getTime() === currentDate.getTime()
      )
    };

    if (map.getSource('territories')) map.getSource('territories').setData(filteredTerritories);
  }

  if (battlesGeo) {
    const filteredBattles = {
      type: 'FeatureCollection',
      features: battlesGeo.features.filter(b =>
        new Date(b.properties.date) <= currentDate
      )
    };

    if (map.getSource('battles')) map.getSource('battles').setData(filteredBattles);
  }
}

function updateCurrentDate(date) {
  const el = document.getElementById("currentDate");
  if (!el) return;

  const formatted = date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  el.textContent = formatted;
}



function setupTimeline() {
  const timeline = document.getElementById('timeline');
  const playBtn = document.getElementById('playButton');
  const prevBtn = document.getElementById('prevStep');
  const nextBtn = document.getElementById('nextStep');
  const speedSelect = document.getElementById('speedControl');

  let playing = false;
  let interval = null;
  let speed = 500;

  function stopPlayback() {
    playing = false;
    playBtn.textContent = '▶';
    clearInterval(interval);
  }

  function startPlayback() {
    playing = true;
    playBtn.textContent = '⏸';

    interval = setInterval(() => {
      let v = Number(timeline.value);

      if (v >= 100) {
        stopPlayback();
        return;
      }

      v++;
      timeline.value = v;
      renderAtProgress(v);

    }, speed);
  }

  playBtn.addEventListener('click', () => {
    if (!playing) {
      startPlayback();
    } else {
      stopPlayback();
    }
  });

  timeline.addEventListener('input', () => {
    stopPlayback();
    renderAtProgress(Number(timeline.value));
  });

  prevBtn.addEventListener('click', () => {
    stopPlayback();

    let v = Number(timeline.value);
    v = Math.max(0, v - (100 / (allKeyframes.length - 1)));

    timeline.value = v;
    renderAtProgress(v);
  });

  nextBtn.addEventListener('click', () => {
    stopPlayback();

    let v = Number(timeline.value);
    v = Math.min(100, v + (100 / (allKeyframes.length - 1)));

    timeline.value = v;
    renderAtProgress(v);
  });

  speedSelect.addEventListener('change', () => {
    speed = Number(speedSelect.value);

    if (playing) {
      stopPlayback();
      startPlayback();
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const panel = document.getElementById("visualizationPanel");
  const toggleBtn = document.getElementById("toggleVisualization");
  const closeBtn = document.getElementById("closeVisualization");

  toggleBtn.addEventListener("click", () => {
    panel.classList.add("active");
  });

  closeBtn.addEventListener("click", () => {
    panel.classList.remove("active");
  });
});



const dates = [
  "1939-09-01",
  "1939-09-17",
  "1939-10-06",
  "1941-06-22",
  "1941-07-10",
  "1941-09-10",
  "1941-09-30",
  "1941-12-05",
  "1942-12-31",
  "1943-12-31",
  "1944-12-31"
];

const currentDateEl = document.getElementById("currentDate");

function formatDate(dateStr) {
  const months = [
    "января","февраля","марта","апреля","мая","июня",
    "июля","августа","сентября","октября","ноября","декабря"
  ];
  const d = new Date(dateStr);
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()} г.`;
}

function updateDateDisplay(percent) {
  const idx = Math.floor((dates.length - 1) * (percent / 100));
  currentDateEl.textContent = formatDate(dates[idx]);
}

timeline.addEventListener("input", () => {
  const percent = Number(timeline.value);
  updateDateDisplay(percent);
  renderAtProgress(percent);
});

const modal = document.getElementById("dateModal");
const editBtn = document.getElementById("editDateBtn");

editBtn.onclick = () => {
  modal.style.display = "block";
};

document.getElementById("cancelDate").onclick = () => {
  modal.style.display = "none";
};

document.getElementById("applyDate").onclick = () => {
  const day = document.getElementById("inputDay").value;
  const month = document.getElementById("inputMonth").value;
  const year = document.getElementById("inputYear").value;

  const inputDate = new Date(`${year}-${month}-${day}`);

  let closestIndex = 0;
  let minDiff = Infinity;

  dates.forEach((d, i) => {
    const diff = Math.abs(new Date(d) - inputDate);
    if (diff < minDiff) {
      minDiff = diff;
      closestIndex = i;
    }
  });

  const percent = (closestIndex / (dates.length - 1)) * 100;
  timeline.value = percent;

  updateDateDisplay(percent);
  renderAtProgress(percent);

  modal.style.display = "none";
};



let lastScrollY = window.scrollY;
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > lastScrollY) {
        header.classList.add('hidden');
    } else {
        header.classList.remove('hidden');
    }
    lastScrollY = window.scrollY;
});



function renderWar(data) {
  const war = data.war;
  document.getElementById("warName").textContent = war.name || "Название отсутствует";
  document.getElementById("warDescription").textContent = war.description || "Описание отсутствует";
  document.getElementById("warYears").textContent = `${war.start_date || "?"} — ${war.end_date || "?"}`;
  document.getElementById("warBanner").style.backgroundImage = `url('${war.image_war}')`;

  for (let i = 1; i <= 5; i++) {
    const sourceKey = `source_${i}`;
    
    if (war[sourceKey]) {
      const sourceBlock = document.createElement('li');
      sourceBlock.classList.add('sources');
      sourceBlock.innerHTML = `
        <a href="#${i}">${war[sourceKey]}</a>`;
      document.querySelector('.nav-menu').appendChild(sourceBlock);
    }
  }

  for (let i = 1; i <= 5; i++) {
    const infoKey = `info_${i}`;
    const imageKey = `image_${i}`;
    const titleKey = `title_${i}`;

    if (war[infoKey] && war[imageKey] && war[titleKey]) {
      const descriptionBlock = document.createElement('section');
      descriptionBlock.classList.add('containers');
      descriptionBlock.innerHTML = `
        <section id="${i}" class="container-${i % 2 === 0 ? 'even' : 'odd'}">
          <h2>${war[titleKey]}</h2>
          <p>${war[infoKey]}</p>
          <div class="illustraion${i % 2 === 0 ? 'Even' : 'Odd'}">
              <img src="${war[imageKey]}">
          </div>
        </section>`;
      document.querySelector('.last-container').insertAdjacentElement('beforebegin', descriptionBlock);
    }
  }

  const groups = {};

  data.countries.forEach(c => {
    if (!groups[c.side]) groups[c.side] = [];
    groups[c.side].push(c);
  });

  const wrapper = document.querySelector('.sides-wrapper');

  Object.entries(groups).forEach(([side, countries]) => {
    
    const sideBlock = document.createElement('div');
    sideBlock.classList.add('side-block');
    sideBlock.innerHTML = `
      <h1 class="side-title">${side}</h1>
      <div class="countries-list"></div>
    `;
    const countriesList = sideBlock.querySelector('.countries-list');

    countries.forEach(c => {
      const item = document.createElement('div');
      item.classList.add('country-item');
      item.innerHTML = `
        <img src="${c.flag_url}" alt="${c.name}" class="country-flag">
        <p">${c.name}</p>
      `;
      countriesList.appendChild(item);
    });

    wrapper.appendChild(sideBlock);
  });

  const descriptionPrerequisite = document.createElement('div');
  descriptionPrerequisite.classList.add('containers');
  descriptionPrerequisite.innerHTML = data.prerequisites.map(p => {
    const formatted = p.description
        .split(/\n\s*\n/)
        .map(block => `<p>${block.trim()}</p>`)
        .join('');

    let imageBlock = "";
    if (p.image && p.image.trim() !== "") {
        imageBlock = `
            <div class="image-block" style="background-image: url('${p.image}')">
                ${p.title_image !== "" ? `<div class="image-title">${p.title_image}</div>` : ""}
            </div>
        `;
    }

    return `
        <div class="prereq-item">
            <h1>${p.paragraph}</h1>
            ${formatted}
            ${imageBlock}
        </div>
    `;
  }).join('');
  document.querySelector('.first-container').appendChild(descriptionPrerequisite);

  const descriptionConsequence = document.createElement('div');
  descriptionConsequence.classList.add('containers');
  descriptionConsequence.innerHTML = data.consequences.map(c =>
    `<h1>${c.type}</h1>
    <p>${c.description}</p>`
  ).join('');
  document.querySelector('.last-container').appendChild(descriptionConsequence);
}



import { getWars, getEvents, getTech, getPersons } from './api.js';

document.addEventListener("DOMContentLoaded", async () => {
    const [wars, events, tech, persons] = await Promise.all([
        getWars(),
        getEvents(),
        getTech(),
        getPersons()
    ]);
    
    const search = document.getElementById("search");
    const suggestionsBox = document.getElementById("suggestions");

    const allData = [
        ...wars.map(w => ({ name: w.name, type: 'war', id: w.id })),
        ...events.map(e => ({ name: e.name, type: 'event', id: e.id })),
        ...tech.map(t => ({ name: t.name, type: 'technology', id: t.id })),
        ...persons.map(p => ({ name: p.name, type: 'person', id: p.id }))
    ];

    search.addEventListener("input", () => {
    const value = search.value.trim().toLowerCase();
    if (value.length < 1) {
        suggestionsBox.style.display = "none";
        return;
    }

    const filtered = allData.filter(item => item.name.toLowerCase().includes(value));
    showSuggestions(filtered.length > 0 ? filtered : [{ name: "Нет результатов", type: "none" }]);
    });

    function showSuggestions(items) {
    suggestionsBox.innerHTML = "";
    items.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item.name;
        if (item.type !== "none") {
        li.addEventListener("click", () => {
            let page = "#";
            if (item.type === "war") page = `war.html?id=${encodeURIComponent(item.id)}`;
            else if (item.type === "event") page = `event.html?id=${encodeURIComponent(item.id)}`;
            else if (item.type === "person") page = `person.html?id=${encodeURIComponent(item.id)}`;
            else if (item.type === "technology") page = `technology.html?id=${encodeURIComponent(item.id)}`;
            window.location.href = page;
        });
        }
        suggestionsBox.appendChild(li);
    });
    suggestionsBox.style.display = "block";
    }
});