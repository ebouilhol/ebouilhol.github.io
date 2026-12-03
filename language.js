const languageLink = document.querySelector('[data-language-switch]');
const alternate = new URL(languageLink.href);
function syncSection() {
  alternate.hash = location.hash;
  alternate.search = location.search;
  languageLink.href = alternate.href;
}

syncSection();
window.addEventListener('hashchange', syncSection);
languageLink.addEventListener('click', syncSection);
