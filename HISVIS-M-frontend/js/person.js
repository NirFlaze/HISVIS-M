const params = new URLSearchParams(window.location.search);
const personId = params.get('id');

if (!personId) {
    alert('Ошибка: не указана личность.');
} else {
    loadPersonDetails(personId);
}

async function loadPersonDetails(id) {
    try {
        const response = await fetch(`http://127.0.0.1:8000/persons/${id}/details`);
        if (!response.ok) throw new Error("Ошибка загрузки данных личности");
        const data = await response.json();
        renderPerson(data);
    } catch (err) {
        console.error(err);
        document.querySelector('.person-container').innerHTML = `<p>Не удалось загрузить данные личности.</p>`;
    }
}

function renderPerson(data) {
    const person = data.person;
    document.getElementById("personName").textContent = person.name || "Название отсутствует";
    document.getElementById("personBiography").textContent = person.biography || "Биография отсутствует";
    document.getElementById("personRole").textContent = person.role || "Роль отсутствует";
    document.getElementById("personYears").textContent = `${person.birth_year || "?"} — ${person.death_year || "?"}`;

    for (let i = 1; i <= 5; i++) {
      const sourceKey = `source_${i}`;
      
      if (person[sourceKey]) {
        const sourceBlock = document.createElement('li');
        sourceBlock.classList.add('sources');
        sourceBlock.innerHTML = `
          <a href="#${i}">${person[sourceKey]}</a>`;
        document.querySelector('.nav-menu').appendChild(sourceBlock);
      }
    }

    for (let i = 1; i <= 5; i++) {
      const infoKey = `info_${i}`;
      const imageKey = `image_${i}`;

      if (person[infoKey] && person[imageKey]) {
        const descriptionBlock = document.createElement('section');
        descriptionBlock.classList.add('containers');
        descriptionBlock.innerHTML = `
          <section id="${i}" class="container-${i % 2 === 0 ? 'even' : 'odd'}">
            <p>${person[infoKey]}</p>
            <div class="illustraion${i % 2 === 0 ? 'Even' : 'Odd'}">
                <img src="${person[imageKey]}">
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