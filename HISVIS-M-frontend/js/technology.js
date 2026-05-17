const params = new URLSearchParams(window.location.search);
const techId = params.get('id');

if (!techId) {
    alert('Ошибка: не указана технология.');
} else {
    loadTechDetails(techId);
}

async function loadTechDetails(id) {
    try {
        const response = await fetch(`http://127.0.0.1:8000/technologies/${id}/details`);
        if (!response.ok) throw new Error("Ошибка загрузки данных технологии");
        const data = await response.json();
        renderTech(data);
    } catch (err) {
        console.error(err);
        document.querySelector('.tech-container').innerHTML = `<p>Не удалось загрузить данные технологии.</p>`;
    }
}

function renderTech(data) {
    const tech = data.technology;
    document.getElementById("techName").textContent = tech.name || "Название отсутствует";
    document.getElementById("techDescription").textContent = tech.description || "Описание отсутствует";
    document.getElementById("techFirst").textContent = tech.first_used || "Применение отсутствует";
    document.getElementById("techInvent").textContent = tech.invented_by || "Событие отсутствует";

    for (let i = 1; i <= 5; i++) {
      const sourceKey = `source_${i}`;
      
      if (tech[sourceKey]) {
        const sourceBlock = document.createElement('li');
        sourceBlock.classList.add('sources');
        sourceBlock.innerHTML = `
          <a href="#${i}">${tech[sourceKey]}</a>`;
        document.querySelector('.nav-menu').appendChild(sourceBlock);
      }
    }

    for (let i = 1; i <= 5; i++) {
      const infoKey = `info_${i}`;
      const imageKey = `image_${i}`;

      if (tech[infoKey] && tech[imageKey]) {
        const descriptionBlock = document.createElement('section');
        descriptionBlock.classList.add('containers');
        descriptionBlock.innerHTML = `
          <section id="${i}" class="container-${i % 2 === 0 ? 'even' : 'odd'}">
            <p>${tech[infoKey]}</p>
            <div class="illustraion${i % 2 === 0 ? 'Even' : 'Odd'}">
                <img src="${tech[imageKey]}">
            </div>
          </section>`;
        document.querySelector('.mainer-container').insertAdjacentElement('beforeend', descriptionBlock);
      }
    }
}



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