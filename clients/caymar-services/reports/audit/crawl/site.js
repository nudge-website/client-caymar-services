(() => {
    'use strict';

    const body = document.body;
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.main-nav');

    if (toggle && nav) {
        toggle.addEventListener('click', () => {
            const open = nav.classList.toggle('open');
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        });

        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('open');
                toggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    const languageButton = document.querySelector('[data-language-toggle]');

    if (languageButton && body) {
        languageButton.addEventListener('click', () => {
            const currentLanguage = String(body.dataset.pageLanguage || 'en').toLowerCase() === 'es'
                ? 'es'
                : 'en';
            const nextLanguage = currentLanguage === 'es' ? 'en' : 'es';
            const datasetKey = nextLanguage === 'es' ? 'alternateEsUrl' : 'alternateEnUrl';
            const explicit = String(body.dataset[datasetKey] || '').trim();

            if (!explicit) {
                return;
            }

            window.location.assign(
                explicit + window.location.search + window.location.hash
            );
        });
    }
})();
