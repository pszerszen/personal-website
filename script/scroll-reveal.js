const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            const siblings = Array.from(e.target.parentElement.querySelectorAll('.rv:not(.in)'));
            const idx = siblings.indexOf(e.target);
            setTimeout(() => e.target.classList.add('in'), idx * 90);
            io.unobserve(e.target);
        }
    });
}, { threshold: 0.08 });

document.querySelectorAll('.rv').forEach(el => io.observe(el));
