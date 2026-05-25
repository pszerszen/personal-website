let lang = localStorage.getItem('perun-lang') || 'en';

const setLang = l => {
    lang = l;
    localStorage.setItem('perun-lang', l);
    document.documentElement.lang = l;

    document.querySelectorAll('[data-en]').forEach(el => {
        const val = el.dataset[l];
        if (val === undefined) return;
        if (val.includes('<br>') || el.tagName === 'A') {
            el.innerHTML = val;
        } else {
            el.textContent = val;
        }
    });

    document.getElementById('lb-en').classList.toggle('on', l === 'en');
    document.getElementById('lb-pl').classList.toggle('on', l === 'pl');

    const currentYear = new Date().getFullYear();
    document.getElementById('footer-txt').textContent =
        l === 'pl'
            ? `© ${currentYear} PerunIT Piotr Szerszeń · Wszelkie prawa zastrzeżone`
            : `© ${currentYear} PerunIT Piotr Szerszeń · All rights reserved`;
};

/* ── Init ──────────────────────────────────────────── */
setLang(lang);
