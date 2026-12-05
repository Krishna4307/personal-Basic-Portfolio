const projects = {
indie: [
{ icon:'shopping-cart', img:'images/fakestore.jpg',alt:'FakeStore API Application home page with hero banner, navigation, cart and wishlist counters',title:'FakeStore API Application', desc:'An interactive e-commerce application using React and API integration.',
    tags:['HTML','CSS','JavaScript','React.js'],
    features:['Product listing','Add to cart','Wishlist functionality','CRUD operations','Product search','Loading states','Empty states'],
    demo:'https://krishna4307.github.io/fakestore_API_react_project_deployement' },
{ icon:'chef-hat',img:'images/chicken-recipe.jpg',alt:'Chicken Recipe Finder showing recipe cards with Add to Favorites and Show Full Details buttons', title:'Chicken Recipe Finder', desc:'A recipe discovery application that allows users to explore and manage their favorite chicken recipes.',
    tags:['HTML','CSS','JavaScript'],
    features:['Recipe discovery','Add to favorites','CRUD operations','Search functionality'],
    demo:'https://krishna4307.github.io/Chicken-Recipe-Finder/' },
{ icon:'building-2',img:'images/hostel.jpg', pos:'center', alt:'Hostel Management System accommodation section showing comfortable room photos', title:'Hostel Management System', badge:['dev','Under Development'], desc:'A hostel management platform featuring separate user and admin portals.',
    tags:['HTML','CSS','JavaScript','React.js','Bootstrap'],
    features:['Available rooms and beds, preferred bed booking','Admin login with protected admin routes','Booking approval and rejection workflow','Room occupancy and available bed tracking','Student information management','Dashboard with occupancy and revenue-related information'],
    note:'Under development. Demo and source links will be added when ready.' }
],
ai: [
{ icon:'layout-dashboard', title:'Sample Portfolio Website', badge:['ai','Claude Code'], desc:'Created using Claude Code for practice and debugging.',
    tags:['AI-Assisted','Debugging'], features:['Built with Claude Code','Used to practice finding and fixing errors'],
    demo:'https://krishna4307.github.io/Debugging-Errors-in-Sample-Portfolio-Website-Created-by-AI/' },
{ icon:'coffee', title:'TeaTime Cafe Website', badge:['ai','ChatGPT'], desc:'A cafe website created using ChatGPT.',
    tags:['AI-Assisted','Web Design'], features:['Created using ChatGPT'],
    demo:'https://krishna4307.github.io/TeaTime-Cafe-Website-Designing-with-AI-/' },
{ icon:'smile', title:'Mood-Based Entertainment Application', badge:['ai','ChatGPT'], desc:'An entertainment application created with ChatGPT assistance.',
    tags:['AI-Assisted'], features:['Created with ChatGPT assistance'],
    note:'Development showcase. Not hosted.' }
]
};
const el = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function projectCard(p, i) {
const badge = p.badge ? `<span class="badge ${p.badge[0]}">${esc(p.badge[1])}</span>` : '';
const btns = [];
if (p.demo) btns.push(`<a class="btn primary sm" href="${p.demo}" target="_blank" rel="noopener noreferrer"><i data-lucide="external-link"></i>View Live Demo</a>`);
if (p.source) btns.push(`<a class="btn sm" href="${p.source}" target="_blank" rel="noopener noreferrer"><i data-lucide="github"></i>View Source Code</a>`);
const foot = btns.length ? `<div class="pbtns">${btns.join('')}</div>` : `<p class="note"><i data-lucide="info"></i>${esc(p.note)}</p>`;
return `<article class="pcard glass rv" style="--d:${i * 0.08}s">
    <div class="prev"${p.pos ? ` style="--pos:${p.pos}"` : ''}>
        ${p.img ? `<img src="${p.img}" alt="${esc(p.alt)}" loading="lazy" decoding="async">` 
        : 
        `<i data-lucide="${p.icon}"></i>`}${badge}
    </div>
    <div class="pbody"><h4>${esc(p.title)}</h4><p>${esc(p.desc)}</p>
    <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
    <ul class="feat">${p.features.map(f => `<li>${esc(f)}</li>`).join('')}</ul>${foot}</div></article>`;
}
el('grid-indie').innerHTML = projects.indie.map(projectCard).join('');
el('grid-ai').innerHTML = projects.ai.map(projectCard).join('');
el('year').textContent = new Date().getFullYear();

// nav: scrolled state + mobile menu
const nav = el('nav'), burger = el('burger'), links = el('links');
const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 10);
onScroll(); window.addEventListener('scroll', onScroll, { passive: true });
const setMenu = (open) => {
    links.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open);
};
burger.addEventListener('click', () => setMenu(!links.classList.contains('open')));
links.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// active section indicator
const navLinks = [...links.querySelectorAll('a')];
const spy = new IntersectionObserver(entries => {
entries.forEach(en => {
    if (en.isIntersecting) navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
});
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));

// scroll reveal
const reveal = new IntersectionObserver((entries, obs) => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); obs.unobserve(en.target); } });
    }, { threshold: .12 });
document.querySelectorAll('.rv').forEach(n => reveal.observe(n));

// icons (Lucide)
window.addEventListener('load', () => { if (window.lucide) lucide.createIcons(); });