/* Portfolio — Cynthia Raux : interactions communes */
document.documentElement.classList.add('js');

document.addEventListener('DOMContentLoaded', () => {
    /* --- Barre de navigation --- */
    const topbar = document.querySelector('.topbar');
    const toggle = document.querySelector('.nav-toggle');

    const onScroll = () => topbar.classList.toggle('is-scrolled', window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    if (toggle) {
        toggle.addEventListener('click', () => {
            const open = document.body.classList.toggle('nav-open');
            toggle.setAttribute('aria-expanded', open);
        });
        document.querySelectorAll('.nav a').forEach(a =>
            a.addEventListener('click', () => document.body.classList.remove('nav-open')));
    }

    /* --- Photo absente : on affiche le monogramme --- */
    document.querySelectorAll('.photo-frame img').forEach(img => {
        const fallback = () => img.parentElement.classList.add('no-photo');
        if (img.complete && img.naturalWidth === 0) fallback();
        img.addEventListener('error', fallback);
    });

    /* --- Projets (générés depuis js/projets.js) --- */
    renderProjects();

    /* --- Apparition au défilement --- */
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

    document.querySelectorAll('.reveal, .step').forEach(el => observer.observe(el));

    /* --- Frise : ligne qui se remplit + filtres --- */
    const timeline = document.querySelector('.timeline');
    if (timeline) {
        const bar = timeline.querySelector('.timeline-progress');
        const fill = () => {
            const rect = timeline.getBoundingClientRect();
            const seen = window.innerHeight * 0.6 - rect.top;
            bar.style.height = Math.max(0, Math.min(seen, rect.height - 8)) + 'px';
        };
        fill();
        window.addEventListener('scroll', fill, { passive: true });
        window.addEventListener('resize', fill);

        document.querySelectorAll('.filter').forEach(btn => {
            btn.addEventListener('click', () => {
                document.querySelectorAll('.filter').forEach(b => b.setAttribute('aria-pressed', b === btn));
                const theme = btn.dataset.filter;
                timeline.querySelectorAll('.step').forEach(step => {
                    const match = theme === 'all' || step.dataset.themes.split(' ').includes(theme);
                    step.classList.toggle('is-dimmed', !match);
                });
            });
        });
    }

    /* --- Formulaire de contact (ouvre la messagerie, sans serveur) --- */
    const form = document.querySelector('#contact-form');
    if (form) {
        form.addEventListener('submit', e => {
            if (form.getAttribute('action')) return; // un service d'envoi (ex. Formspree) est branché
            e.preventDefault();
            if (!form.reportValidity()) return;
            const data = new FormData(form);
            const subject = data.get('objet') || 'Prise de contact via votre portfolio';
            const body = `${data.get('message')}\n\n${data.get('nom')}\n${data.get('email')}`;
            window.location.href = `mailto:${form.dataset.to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
            form.querySelector('.form-status').textContent = 'Votre messagerie s’ouvre avec le message prêt à envoyer.';
        });
    }
});

function renderProjects() {
    const grid = document.querySelector('#projects');
    const modal = document.querySelector('#project-modal');
    if (!grid || !window.PROJETS) return;

    const pad = n => String(n).padStart(2, '0');
    const limit = Number(grid.dataset.limit) || window.PROJETS.length;

    grid.innerHTML = window.PROJETS.slice(0, limit).map((p, i) => `
        <li class="reveal" data-delay="${i % 2}">
            <button class="project" type="button" data-index="${i}" aria-haspopup="dialog">
                <div class="project-cover${p.logo ? ' is-logo' : ''}"${p.logo && p.fond ? ` style="background:${p.fond}"` : ''}>
                    ${p.image
                        ? `<img src="${p.image}" alt="${p.logo ? 'Logo ' + p.titre : ''}" loading="lazy"${p.taille ? ` style="height:${p.taille}"` : ''}>`
                        : `<div class="cover-art tone-${p.couleur || 'bordeaux'}">
                               <span class="cover-num">${pad(i + 1)}</span>
                               <span class="cover-word">${p.mot || p.titre}</span>
                           </div>`}
                </div>
                <div class="project-meta">
                    <h3>${p.titre}</h3>
                    <span class="cat">${p.categorie}</span>
                </div>
                <p class="project-summary">${p.resume}</p>
            </button>
        </li>`).join('');

    const list = items => `<ul>${items.map(item => `<li>${item}</li>`).join('')}</ul>`;

    grid.addEventListener('click', e => {
        const card = e.target.closest('.project');
        if (!card) return;
        const p = window.PROJETS[card.dataset.index];
        modal.querySelector('.modal-content').innerHTML = `
            <header class="modal-head">
                <span class="eyebrow">${p.categorie}</span>
                <h2 class="display" id="modal-title">${p.titre}</h2>
                <p>${p.resume}</p>
            </header>
            <div class="modal-body">
                <section class="wide"><h3>Objectif</h3><p>${p.objectif}</p></section>
                <section><h3>Missions</h3>${list(p.missions)}</section>
                <section><h3>Réalisations</h3>${list(p.realisations)}</section>
                <section class="wide"><h3>Résultats</h3><p>${p.resultats}</p></section>
            </div>`;
        modal.showModal();
        document.body.classList.add('modal-open');
        modal.scrollTop = 0;
    });

    const close = () => modal.close();
    modal.querySelector('.modal-close').addEventListener('click', close);
    modal.addEventListener('click', e => { if (e.target === modal) close(); });
    modal.addEventListener('close', () => document.body.classList.remove('modal-open'));
}
