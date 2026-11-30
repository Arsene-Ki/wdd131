// Contact page: month options, saved trip list, and a remembered name.

const travelMonth = document.querySelector(`#travel-month`);
const nameInput = document.querySelector(`#name`);
const savedParksInput = document.querySelector(`#saved-parks`);
const tripNote = document.querySelector(`#trip-note`);

function showSavedParks() {
  const names = getSavedParks().map((park) => park.name);

  if (names.length === 0) {
    tripNote.innerHTML = `You have not saved any destinations yet. <a href="parks.html">Browse the parks</a> to build a trip list.`;
    return;
  }

  savedParksInput.value = names.join(`, `);
  tripNote.textContent = `Your trip list will be sent with your question: ${names.join(`, `)}.`;
}

function prefillName() {
  const savedName = localStorage.getItem(storageKeys.name);

  if (savedName) {
    nameInput.value = savedName;
  }
}

fillMonthOptions(travelMonth);
showSavedParks();
prefillName();
