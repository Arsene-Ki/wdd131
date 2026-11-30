// Home page: the "best time to go" finder.

const monthSelect = document.querySelector(`#month`);
const seasonResult = document.querySelector(`#season-result`);

function findSeason(monthName) {
  return seasons.find((season) => season.months.includes(monthName));
}

function buildParkLinks(season) {
  return season.parkIds
    .map((id) => parks.find((park) => park.id === id))
    .map((park) => `<li><a href="parks.html#park-${park.id}">${park.name}</a></li>`)
    .join(``);
}

function showSeason() {
  const month = monthSelect.value;
  const season = findSeason(month);

  if (season === undefined) {
    seasonResult.innerHTML = `<p>Choose a month to see what the parks are like.</p>`;
    return;
  }

  seasonResult.innerHTML = `
    <h3>${month}: ${season.title}</h3>
    <p>${season.tip}</p>
    <p><strong>Good choices this month:</strong></p>
    <ul>${buildParkLinks(season)}</ul>
  `;
}

fillMonthOptions(monthSelect);
monthSelect.value = months[new Date().getMonth()];
monthSelect.addEventListener(`change`, showSeason);
showSeason();
