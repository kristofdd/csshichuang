/* ==========================================================================
   csshichuang.com — Core interactions
   ========================================================================== */
(function () {
    'use strict';

    /* ---- Theme persistence ---- */
    const THEME_KEY = 'css_theme';
    const html = document.documentElement;
    const themeBtn = document.querySelector('[data-theme-toggle]');
    const applyTheme = (t) => {
        html.setAttribute('data-theme', t);
        if (themeBtn) {
            const isDark = t === 'dark';
            themeBtn.innerHTML = isDark
                ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M21 13 A9 9 0 1 1 11 3 A7 7 0 0 0 21 13 Z"/></svg>'
                : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/><line x1="5" y1="5" x2="7" y2="7"/><line x1="17" y1="17" x2="19" y2="19"/><line x1="5" y1="19" x2="7" y2="17"/><line x1="17" y1="7" x2="19" y2="5"/></svg>';
        }
    };
    let stored = localStorage.getItem(THEME_KEY);
    if (!stored) {
        stored = window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    }
    applyTheme(stored);
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            localStorage.setItem(THEME_KEY, next);
            applyTheme(next);
        });
    }

    /* ---- Custom cursor ---- */
    if (window.matchMedia('(pointer: fine)').matches) {
        const cursor = document.createElement('div');
        const cursorDot = document.createElement('div');
        cursor.className = 'cursor';
        cursorDot.className = 'cursor-dot';
        document.body.appendChild(cursor);
        document.body.appendChild(cursorDot);

        let mx = 0, my = 0, dx = 0, dy = 0;
        document.addEventListener('mousemove', e => {
            mx = e.clientX; my = e.clientY;
            cursorDot.style.transform = `translate(${mx - 2}px, ${my - 2}px)`;
        });
        const animateCursor = () => {
            dx += (mx - dx) * 0.18;
            dy += (my - dy) * 0.18;
            cursor.style.transform = `translate(${dx - 12}px, ${dy - 12}px)`;
            requestAnimationFrame(animateCursor);
        };
        animateCursor();

        document.querySelectorAll('a, button, .card, .pillar, .app-card, .adv, .member, .news-item, .svc-card').forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
        });
    }

    /* ---- Card mouse glow ---- */
    document.querySelectorAll('.card, .pillar, .app-card, .adv, .svc-card').forEach(card => {
        card.addEventListener('mousemove', e => {
            const r = card.getBoundingClientRect();
            card.style.setProperty('--mx', `${e.clientX - r.left}px`);
            card.style.setProperty('--my', `${e.clientY - r.top}px`);
        });
    });

    /* ---- Mobile menu ---- */
    const menuBtn = document.querySelector('[data-menu-btn]');
    const nav = document.querySelector('[data-nav]');
    if (menuBtn && nav) {
        menuBtn.addEventListener('click', () => {
            nav.classList.toggle('open');
            menuBtn.setAttribute('aria-expanded', nav.classList.contains('open'));
        });
        nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
    }

    /* ---- Scroll reveal ---- */
    const revealEls = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && revealEls.length) {
        const io = new IntersectionObserver(entries => {
            entries.forEach(en => {
                if (en.isIntersecting) {
                    en.target.classList.add('in');
                    io.unobserve(en.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        revealEls.forEach(el => io.observe(el));
    } else {
        revealEls.forEach(el => el.classList.add('in'));
    }

    /* ---- Scroll progress bar ---- */
    const progress = document.querySelector('[data-progress]');
    if (progress) {
        const update = () => {
            const h = document.documentElement;
            const sc = h.scrollTop / (h.scrollHeight - h.clientHeight) * 100;
            progress.style.width = `${sc}%`;
        };
        window.addEventListener('scroll', update, { passive: true });
        update();
    }

    /* ---- Topbar style on scroll ---- */
    const topbar = document.querySelector('.topbar');
    if (topbar) {
        const onScroll = () => {
            if (window.scrollY > 40) topbar.style.background = 'var(--surface-strong)';
            else topbar.style.background = 'linear-gradient(180deg, var(--surface-strong) 0%, transparent 100%)';
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
    }

    /* ---- Ticker duplicate for infinite loop ---- */
    document.querySelectorAll('.ticker-track').forEach(t => {
        t.innerHTML = t.innerHTML + t.innerHTML;
    });

    /* ---- Hero headline reveal ---- */
    const lines = document.querySelectorAll('.hero h1 .line span, .page-hero h1 span');
    if (lines.length) {
        lines.forEach((s, i) => {
            s.style.opacity = '0';
            s.style.transform = 'translateY(40px)';
            s.style.transition = `all 0.9s cubic-bezier(0.16, 1, 0.3, 1) ${0.2 + i * 0.12}s`;
            requestAnimationFrame(() => {
                setTimeout(() => {
                    s.style.opacity = '1';
                    s.style.transform = 'translateY(0)';
                }, 100);
            });
        });
    }

    /* ---- Hide splash ---- */
    const splash = document.querySelector('[data-splash]');
    if (splash) {
        setTimeout(() => splash.classList.add('hide'), 800);
    }

    /* ---- Year ---- */
    document.querySelectorAll('[data-year]').forEach(el => el.textContent = new Date().getFullYear());

    /* ---- Form demo ---- */
    document.querySelectorAll('[data-form]').forEach(f => {
        f.addEventListener('submit', e => {
            e.preventDefault();
            const success = f.parentElement.querySelector('.success-msg');
            if (success) {
                success.classList.add('show');
                setTimeout(() => success.classList.remove('show'), 5000);
            }
            f.reset();
        });
    });

    /* ---- Counter animate (hero metrics) ---- */
    const counters = document.querySelectorAll('[data-counter]');
    if (counters.length && 'IntersectionObserver' in window) {
        const co = new IntersectionObserver(entries => {
            entries.forEach(en => {
                if (!en.isIntersecting) return;
                const el = en.target;
                const target = parseFloat(el.dataset.counter);
                const suffix = el.dataset.suffix || '';
                const dur = 1400;
                const t0 = performance.now();
                const tick = (t) => {
                    const p = Math.min((t - t0) / dur, 1);
                    const v = target * (1 - Math.pow(1 - p, 3));
                    el.firstChild.nodeValue = (Number.isInteger(target) ? Math.floor(v) : v.toFixed(1)) + suffix;
                    if (p < 1) requestAnimationFrame(tick);
                };
                requestAnimationFrame(tick);
                co.unobserve(el);
            });
        }, { threshold: 0.4 });
        counters.forEach(c => co.observe(c));
    }

    /* ---- Tech list bar fill on view ---- */
    document.querySelectorAll('.tech-list').forEach(list => {
        const io2 = new IntersectionObserver(entries => {
            entries.forEach(en => {
                if (en.isIntersecting) {
                    list.querySelectorAll('.row').forEach((row, i) => {
                        setTimeout(() => row.classList.add('in'), i * 80);
                    });
                    io2.unobserve(list);
                }
            });
        }, { threshold: 0.2 });
        io2.observe(list);
    });
})();