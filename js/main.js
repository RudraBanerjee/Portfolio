(() => {
    const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
    // Hero name: letter-by-letter entrance
    const nm = $('#name'), txt = nm.textContent; nm.textContent = '';
    let k = 0; txt.split(' ').forEach((word, wi, arr) => {
        const w = document.createElement('span'); w.className = 'w';
        [...word].forEach(ch => { const s = document.createElement('span'); s.className = 'l'; s.textContent = ch; s.style.animationDelay = (.3 + k++ * .06) + 's'; w.appendChild(s) });
        nm.appendChild(w); if (wi < arr.length - 1) nm.appendChild(document.createTextNode(' '))
    });
    // Typewriter
    const roles = ['Full-Stack Software Engineer', 'React & Next.js Developer', 'Node.js & PostgreSQL Builder', 'AWS Serverless Engineer'];
    let r = 0, c = 0, del = false; const t = $('#typed');
    (function type() {
        const w = roles[r]; t.textContent = w.slice(0, c);
        if (!del && c === w.length) { del = true; return setTimeout(type, 1600) }
        if (del && c === 0) { del = false; r = (r + 1) % roles.length }
        c += del ? -1 : 1; setTimeout(type, del ? 35 : 70)
    })();
    // Scroll reveal + counters
    const io = new IntersectionObserver(es => es.forEach(e => {
        if (!e.isIntersecting) return; e.target.classList.add('in');
        const b = $('b[data-n]', e.target); if (b) count(b); io.unobserve(e.target)
    }), { threshold: .15 });
    $$('.rv,.title').forEach(el => io.observe(el));
    function count(b) { const n = +b.dataset.n, s = b.dataset.s || ''; let i = 0; const step = () => { i += Math.max(.1, n / 40); if (i >= n) { b.textContent = n + s } else { b.textContent = Math.floor(i) + s; requestAnimationFrame(step) } }; step() }
    // Progress bar
    const pg = $('#progress');
    addEventListener('scroll', () => { pg.style.width = scrollY / (document.body.scrollHeight - innerHeight) * 100 + '%' }, { passive: true });
    // Active nav link
    const links = $$('nav a');
    $$('section[id]').forEach(s => new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) links.forEach(a => a.classList.toggle('act', a.getAttribute('href') === '#' + s.id)) }), { rootMargin: '-50% 0px -50% 0px' }).observe(s));
    // Cursor glow
    const g = $('#glow'); addEventListener('mousemove', e => { g.style.left = e.clientX + 'px'; g.style.top = e.clientY + 'px' });
    // 3D tilt
    $$('.tilt').forEach(el => {
        el.addEventListener('mousemove', e => {
            const b = el.getBoundingClientRect(), x = (e.clientX - b.left) / b.width - .5, y = (e.clientY - b.top) / b.height - .5;
            el.style.transform = `perspective(800px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg) translateY(-4px)`
        });
        el.addEventListener('mouseleave', () => el.style.transform = '')
    });
    // Magnetic buttons
    $$('.mag').forEach(el => {
        el.addEventListener('mousemove', e => { const b = el.getBoundingClientRect(); el.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * .2}px,${(e.clientY - b.top - b.height / 2) * .3}px)` });
        el.addEventListener('mouseleave', () => el.style.transform = '')
    });
    // Skill filter
    $$('.filters button').forEach(btn => btn.addEventListener('click', () => {
        $$('.filters button').forEach(b => b.classList.toggle('on', b === btn));
        $$('#skillGrid .card').forEach(card => {
            const show = btn.dataset.f === 'all' || card.dataset.c === btn.dataset.f; card.classList.toggle('hide', !show);
            if (show) card.animate([{ opacity: 0, transform: 'scale(.9)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: 'ease-out' })
        })
    }));
    // Mobile menu
    const bg = $('#burger'), mn = $('#menu');
    bg.addEventListener('click', () => { bg.classList.toggle('open'); mn.classList.toggle('open') });
    links.forEach(a => a.addEventListener('click', () => { bg.classList.remove('open'); mn.classList.remove('open') }));
    // Theme toggle
    const th = $('#theme'), ti = $('#ticon'), root = document.documentElement;
    const icon = () => ti.textContent = root.dataset.theme === 'light' ? '☾' : '☀'; icon();
    th.addEventListener('click', () => {
        const n = root.dataset.theme === 'light' ? 'dark' : 'light'; root.dataset.theme = n;
        try { localStorage.setItem('theme', n) } catch (e) { } icon(); th.classList.add('spin'); setTimeout(() => th.classList.remove('spin'), 600)
    });
    $('#yr').textContent = new Date().getFullYear();
})();
