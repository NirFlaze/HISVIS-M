import { getWars, getEvents, getTech, getPersons } from './api.js';

function populateList(listElementId, items, type) {
  const ul = document.getElementById(listElementId);
  ul.innerHTML = '';
  if (!items || items.length === 0) {
    ul.innerHTML = '<li><em>Нет данных</em></li>';
    return;
  }

  items.slice(0, 25).forEach(item => {
    const id = item.id ?? item.ID ?? item.pk ?? item.war_id;
    const name = item.name ?? item.title ?? 'Без названия';
    const li = document.createElement('li');
    const a = document.createElement('a');

    if (type === 'war') a.href = `war.html?id=${encodeURIComponent(id)}`;
    else if (type === 'event') a.href = `event.html?id=${encodeURIComponent(id)}`;
    else if (type === 'technology') a.href = `technology.html?id=${encodeURIComponent(id)}`;
    else if (type === 'person') a.href = `person.html?id=${encodeURIComponent(id)}`;
    else a.href = '#';

    a.textContent = name;
    li.appendChild(a);
    ul.appendChild(li);
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  const [wars, events, tech, persons] = await Promise.all([
    getWars(),
    getEvents(),
    getTech(),
    getPersons()
  ]);

  populateList('warsList', wars, 'war');
  populateList('eventsList', events, 'event');
  populateList('techList', tech, 'technology');
  populateList('personsList', persons, 'person');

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



document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.getElementById('navToggle');
    const megaMenu = document.getElementById('megaMenu');

    const warsToggle = document.getElementById('warsToggle')
    const warsList = document.getElementById('warsList')

    const eventsToggle = document.getElementById('eventsToggle')
    const eventsList = document.getElementById('eventsList')

    const techToggle = document.getElementById('techToggle')
    const techList = document.getElementById('techList')

    const personsToggle = document.getElementById('personsToggle')
    const personsList = document.getElementById('personsList')

    let hideTimeout;

    navToggle.parentElement.addEventListener('mouseenter', () => {
        clearTimeout(hideTimeout);
        megaMenu.classList.add('open');
        navToggle.setAttribute('aria-expanded', 'true');
        megaMenu.setAttribute('aria-hidden', 'false');
    });
    navToggle.parentElement.addEventListener('mouseleave', () => {
        hideTimeout = setTimeout(() => {
        megaMenu.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        megaMenu.setAttribute("aria-hidden", "true");
        }, 500);
    });

    warsToggle.parentElement.addEventListener('mouseenter', () => {
        clearTimeout(hideTimeout);
        warsList.classList.add('open');
        warsToggle.setAttribute('aria-expanded', 'true');
        warsList.setAttribute('aria-hidden', 'false');
    });
    warsToggle.parentElement.addEventListener('mouseleave', () => {
        hideTimeout = setTimeout(() => {
        warsList.classList.remove("open");
        warsToggle.setAttribute("aria-expanded", "false");
        warsList.setAttribute("aria-hidden", "true");
        }, 300);
    });

    eventsToggle.parentElement.addEventListener('mouseenter', () => {
        clearTimeout(hideTimeout);
        eventsList.classList.add('open');
        eventsToggle.setAttribute('aria-expanded', 'true');
        eventsList.setAttribute('aria-hidden', 'false');
    });
    eventsToggle.parentElement.addEventListener('mouseleave', () => {
        hideTimeout = setTimeout(() => {
        eventsList.classList.remove("open");
        eventsToggle.setAttribute("aria-expanded", "false");
        eventsList.setAttribute("aria-hidden", "true");
        }, 300);
    });

    techToggle.parentElement.addEventListener('mouseenter', () => {
        clearTimeout(hideTimeout);
        techList.classList.add('open');
        techToggle.setAttribute('aria-expanded', 'true');
        techList.setAttribute('aria-hidden', 'false');
    });
    techToggle.parentElement.addEventListener('mouseleave', () => {
        hideTimeout = setTimeout(() => {
        techList.classList.remove("open");
        techToggle.setAttribute("aria-expanded", "false");
        techList.setAttribute("aria-hidden", "true");
        }, 300);
    });

    personsToggle.parentElement.addEventListener('mouseenter', () => {
        clearTimeout(hideTimeout);
        personsList.classList.add('open');
        personsToggle.setAttribute('aria-expanded', 'true');
        personsList.setAttribute('aria-hidden', 'false');
    });
    personsToggle.parentElement.addEventListener('mouseleave', () => {
        hideTimeout = setTimeout(() => {
        personsList.classList.remove("open");
        personsToggle.setAttribute("aria-expanded", "false");
        personsList.setAttribute("aria-hidden", "true");
        }, 300);
    });
});

document.addEventListener("DOMContentLoaded", () => {
    const megaMenu = document.getElementById("megaMenu");
    
    const warTitle = document.querySelector(".main-text-1 h2");
    const eventTitle = document.querySelector(".main-text-2 h2");
    const techTitle = document.querySelector(".main-text-3 h2");
    const personTitle = document.querySelector(".main-text-4 h2");

    const warsList = document.getElementById("warsList");
    const eventsList = document.getElementById("eventsList");
    const techList = document.getElementById("techList");
    const personsList = document.getElementById("personsList");

    warTitle.addEventListener("click", () => {
        megaMenu.classList.add("open");
        warsList.classList.add("open");
    });
    eventTitle.addEventListener("click", () => {
        megaMenu.classList.add("open");
        eventsList.classList.add("open");
    });
    techTitle.addEventListener("click", () => {
        megaMenu.classList.add("open");
        techList.classList.add("open");
    });
    personTitle.addEventListener("click", () => {
        megaMenu.classList.add("open");
        personsList.classList.add("open");
    });
});



document.addEventListener("DOMContentLoaded", () => {
    const quotes = document.querySelectorAll(".quote");
    let current = 0;
    let autoSlide;

    function showQuote(index) {
        quotes.forEach((q, i) => {
            q.classList.remove("active");
        });
        quotes[index].classList.add("active");
    }
    function nextQuote() {
        current = (current + 1) % quotes.length;
        showQuote(current);
    }
    function startAutoSlide() {
        autoSlide = setInterval(nextQuote, 10000);
    }

    showQuote(current);
    startAutoSlide();

    document.addEventListener("scroll", () => {
        const slider = document.querySelector(".quote-slider");
        const windowHeight = window.innerHeight;
        const sliderTop = slider.getBoundingClientRect().top;

        if (sliderTop < windowHeight - 100) {
            slider.classList.add("visible");
        }
    });
});