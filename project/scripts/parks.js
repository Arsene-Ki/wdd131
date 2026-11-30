// Parks page: filter buttons, park cards, and the saved trip list.

const parkList = document.querySelector(`#park-list`);
const filterBar = document.querySelector(`#filters`);
const resultCount = document.querySelector(`#result-count`);
const tripList = document.querySelector(`#trip-list`);
const clearButton = document.querySelector(`#clear-trip`);

let activeTag = `All`;

function getAllTags() {
  const tags = parks.flatMap((park) => park.tags);

  return [`All`, ...new Set(tags)].sort((a, b) => {
    if (a === `All`) {
      return -1;
    }
    return b === `All` ? 1 : a.localeCompare(b);
  });
}

function renderFilters() {
  filterBar.innerHTML = getAllTags()
    .map((tag) => `<button type="button" class="chip" data-tag="${tag}" aria-pressed="${tag === activeTag}">${tag}</button>`)
    .join(``);
}

function markActiveFilter() {
  filterBar.querySelectorAll(`button`).forEach((button) => {
    button.setAttribute(`aria-pressed`, `${button.dataset.tag === activeTag}`);
  });
}

function buildCard(park, index, isSaved) {
  // The first card is near the top of the page, so it loads right away.
  const loading = index === 0 ? `eager` : `lazy`;

  return `
    <article class="card" id="park-${park.id}">
      <img src="${park.image}" alt="${park.imageAlt}" width="600" height="400" loading="${loading}" decoding="async">
      <div class="card-body">
        <h3>${park.name}</h3>
        <p class="meta">${park.region}</p>
        <p>${park.summary}</p>
        <dl class="facts">
          <dt>Best time</dt>
          <dd>${park.bestTime}</dd>
          <dt>${park.keyFact.label}</dt>
          <dd>${park.keyFact.value}</dd>
          <dt>Known for</dt>
          <dd>${park.tags.join(`, `)}</dd>
        </dl>
        <button type="button" class="button" data-id="${park.id}" aria-pressed="${isSaved}">${isSaved ? `Saved to my trip list` : `Save to my trip list`}</button>
      </div>
    </article>
  `;
}

function renderParks() {
  const savedIds = getSavedIds();
  const visible = activeTag === `All` ? parks : parks.filter((park) => park.tags.includes(activeTag));

  parkList.innerHTML = visible
    .map((park, index) => buildCard(park, index, savedIds.includes(park.id)))
    .join(``);

  resultCount.textContent = `Showing ${visible.length} of ${parks.length} destinations`;
}

function renderTrip() {
  const saved = getSavedParks();

  clearButton.disabled = saved.length === 0;

  if (saved.length === 0) {
    tripList.innerHTML = `<p>Nothing saved yet. Use the save buttons above to build your own trip list.</p>`;
    return;
  }

  tripList.innerHTML = `
    <p>You have saved ${saved.length} ${saved.length === 1 ? `destination` : `destinations`}:</p>
    <ol>${saved.map((park) => `<li>${park.name}</li>`).join(``)}</ol>
  `;
}

function toggleSaved(button) {
  const id = button.dataset.id;
  const savedIds = getSavedIds();
  const isSaved = savedIds.includes(id);
  const updated = isSaved ? savedIds.filter((savedId) => savedId !== id) : [...savedIds, id];

  setSavedIds(updated);
  button.setAttribute(`aria-pressed`, `${!isSaved}`);
  button.textContent = isSaved ? `Save to my trip list` : `Saved to my trip list`;
  renderTrip();
}

filterBar.addEventListener(`click`, (event) => {
  const button = event.target.closest(`button`);

  if (button === null) {
    return;
  }

  activeTag = button.dataset.tag;
  markActiveFilter();
  renderParks();
});

parkList.addEventListener(`click`, (event) => {
  const button = event.target.closest(`button`);

  if (button !== null) {
    toggleSaved(button);
  }
});

clearButton.addEventListener(`click`, () => {
  setSavedIds([]);
  renderParks();
  renderTrip();
});

renderFilters();
renderParks();
renderTrip();
