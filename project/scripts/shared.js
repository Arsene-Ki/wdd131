// Runs on every page: mobile menu toggle and the footer year.

const menuButton = document.querySelector(`.menu-button`);
const mainNav = document.querySelector(`#main-nav`);
const yearSpan = document.querySelector(`#year`);

function setupMenu() {
  document.documentElement.classList.add(`js`);

  menuButton.addEventListener(`click`, () => {
    const isOpen = mainNav.classList.toggle(`open`);

    menuButton.setAttribute(`aria-expanded`, `${isOpen}`);
  });
}

function setFooterYear() {
  yearSpan.textContent = `${new Date().getFullYear()}`;
}

setupMenu();
setFooterYear();
