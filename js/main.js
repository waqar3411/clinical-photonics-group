// Shared website behaviour. No libraries or external services required.
document.documentElement.classList.add('js');
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('main-nav');
if (toggle && nav) {
  toggle.hidden = false;
  function closeMenu() { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', 'false'); }
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) { closeMenu(); toggle.focus(); }
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
}
document.querySelectorAll('[data-year]').forEach(node => { node.textContent = new Date().getFullYear(); });
const search = document.getElementById('publication-search');
if (search) {
  const entries = Array.from(document.querySelectorAll('#publication-list .publication'));
  const empty = document.getElementById('publication-empty');
  search.addEventListener('input', () => {
    const query = search.value.trim().toLowerCase();
    let matches = 0;
    entries.forEach(entry => { const match = entry.textContent.toLowerCase().includes(query); entry.hidden = !match; if (match) matches++; });
    empty.hidden = matches !== 0;
  });
}
