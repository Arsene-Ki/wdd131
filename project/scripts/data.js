// Shared data and storage helpers used by the home, parks, contact and thanks pages.

const storageKeys = {
  saved: `safariTrailsSaved`,
  name: `safariTrailsName`,
  questions: `safariTrailsQuestions`
};

const months = [
  `January`, `February`, `March`, `April`, `May`, `June`,
  `July`, `August`, `September`, `October`, `November`, `December`
];

const parks = [
  {
    id: `serengeti`,
    name: `Serengeti National Park`,
    region: `Northern Tanzania`,
    image: `images/serengeti.svg`,
    imageAlt: `Illustration of a herd crossing open grassland under acacia trees at sunset`,
    tags: [`Migration`, `Big cats`],
    summary: `Tanzania's oldest national park and a UNESCO World Heritage Site. Its name means "endless plains" in the Maasai language, and its grasslands are the stage for the Great Migration, when huge herds of wildebeest and zebra follow the rains.`,
    bestTime: `June to October for river crossings; December to March for calving on the southern plains`,
    keyFact: { label: `Size`, value: `About 1.5 million hectares` }
  },
  {
    id: `ngorongoro`,
    name: `Ngorongoro Conservation Area`,
    region: `Arusha Region, northern Tanzania`,
    image: `images/ngorongoro.svg`,
    imageAlt: `Illustration of green crater walls surrounding a grassy floor with a small lake`,
    tags: [`Crater views`, `Big cats`],
    summary: `A conservation area west of Arusha, centered on Ngorongoro Crater, the largest unbroken caldera in the world. It borders the Serengeti and gives you wildlife viewing at any time of year.`,
    bestTime: `All year; April and May bring fewer visitors and greener scenery`,
    keyFact: { label: `Listed`, value: `UNESCO World Heritage Site, 1979` }
  },
  {
    id: `tarangire`,
    name: `Tarangire National Park`,
    region: `Northern Tanzania`,
    image: `images/tarangire.svg`,
    imageAlt: `Illustration of three baobab trees and elephants on a dry golden plain`,
    tags: [`Elephants`],
    summary: `A park famous for its dense population of elephants and huge baobab trees. In the dry season the Tarangire River is the only source of drinking water for miles, so animals gather along its banks, including zebra and wildebeest from the wider migratory ecosystem.`,
    bestTime: `July to October, when animals gather at the river`,
    keyFact: { label: `Elephant herds`, value: `Up to 300 can gather in the dry season` }
  },
  {
    id: `manyara`,
    name: `Lake Manyara National Park`,
    region: `Northern Tanzania`,
    image: `images/manyara.svg`,
    imageAlt: `Illustration of pink flamingos standing in a blue lake below a forested hillside`,
    tags: [`Birdlife`, `Big cats`],
    summary: `A park of groundwater forest and lakeshore, famous for its tree-climbing lions and large elephant herds. Olive baboons and blue monkeys live in the forest near the entrance, and a canoe safari may reveal flocks of pink flamingos.`,
    bestTime: `June to October for wildlife viewing`,
    keyFact: { label: `Wettest months`, value: `March and April` }
  },
  {
    id: `kilimanjaro`,
    name: `Kilimanjaro National Park`,
    region: `Near Moshi, northern Tanzania`,
    image: `images/kilimanjaro.svg`,
    imageAlt: `Illustration of a snow-capped mountain rising above green foothills and clouds`,
    tags: [`Trekking`],
    summary: `Home to Africa's highest mountain, a dormant volcano and a UNESCO World Heritage Site. Most teams climb and descend in around five to nine days.`,
    bestTime: `January to March and June to October`,
    keyFact: { label: `Height`, value: `5,895 meters` }
  }
];

const seasons = [
  {
    title: `The green season begins`,
    months: [`November`, `December`],
    parkIds: [`serengeti`, `ngorongoro`, `manyara`],
    tip: `Rain showers are common and the landscape turns green. The herds are moving toward the southern Serengeti plains, where they will spend the first months of the year.`
  },
  {
    title: `Calving season on the southern plains`,
    months: [`January`, `February`, `March`],
    parkIds: [`serengeti`, `ngorongoro`, `kilimanjaro`],
    tip: `Most calving happens in February on the southern Serengeti plains. This is also the first of Kilimanjaro's two dry windows, although March can be very wet at Lake Manyara.`
  },
  {
    title: `Quiet, lush and wet`,
    months: [`April`, `May`],
    parkIds: [`ngorongoro`, `manyara`],
    tip: `The long rains bring fewer visitors and lusher scenery, and Ngorongoro Crater is a popular choice at this time. Plan some flexibility into your days in case of heavy rain.`
  },
  {
    title: `Dry season, the classic safari window`,
    months: [`June`, `July`, `August`, `September`, `October`],
    parkIds: [`serengeti`, `tarangire`, `manyara`, `kilimanjaro`],
    tip: `Skies are clear, animals gather near water, and the Serengeti's river crossings draw the crowds. Tarangire and Lake Manyara are at their best, and Kilimanjaro has its second dry window.`
  }
];

// Read the saved park ids from localStorage. Bad or missing data gives an empty list.
function getSavedIds() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKeys.saved));

    return Array.isArray(stored) ? stored : [];
  } catch (error) {
    return [];
  }
}

function setSavedIds(ids) {
  localStorage.setItem(storageKeys.saved, JSON.stringify(ids));
}

// Turn saved ids into full park objects, ignoring ids that no longer exist.
function getSavedParks() {
  return getSavedIds()
    .map((id) => parks.find((park) => park.id === id))
    .filter((park) => park !== undefined);
}

// Add one option per month to a select element.
function fillMonthOptions(select) {
  months.forEach((month) => {
    const option = document.createElement(`option`);

    option.value = month;
    option.textContent = month;
    select.appendChild(option);
  });
}
