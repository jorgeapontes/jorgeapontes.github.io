// Esperar o DOM carregar
document.addEventListener('DOMContentLoaded', () => {
    // ========================
    // Elementos
    // ========================
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    const mobileOverlay = document.getElementById('mobileOverlay');
    const header = document.getElementById('header');
    const navLinksElements = document.querySelectorAll('.nav-link');
    const intro = document.getElementById('intro');
    const progressBar = document.getElementById('progressBar');
    const slides = Array.from(document.querySelectorAll('.slide'));
    const dotsNav = document.getElementById('slideDots');
    const slideCurrent = document.getElementById('slideCurrent');
    const slideTotal = document.getElementById('slideTotal');
    const slideLabel = document.getElementById('slideLabel');

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const pad = (n) => String(n).padStart(2, '0');

    // ========================
    // Idioma (PT no HTML, EN em js/i18n.js)
    // ========================
    const langSwitch = document.getElementById('langSwitch');
    const i18nTexts = Array.from(document.querySelectorAll('[data-i18n]'));
    const i18nAttrs = Array.from(document.querySelectorAll('[data-i18n-attr]')).map(el => {
        const [attr, key] = el.dataset.i18nAttr.split(':');
        return { el, attr, key };
    });

    // Guarda o português original antes de qualquer animação mexer nos textos
    const dictionaries = { pt: { ...window.I18N.pt }, en: window.I18N.en };
    i18nTexts.forEach(el => { dictionaries.pt[el.dataset.i18n] = el.innerHTML.trim(); });
    i18nAttrs.forEach(({ el, attr, key }) => { dictionaries.pt[key] = el.getAttribute(attr); });

    // O armazenamento pode estar bloqueado (ex.: navegação privada)
    const readLang = () => {
        try { return localStorage.getItem('lang') === 'en' ? 'en' : 'pt'; } catch { return 'pt'; }
    };
    const saveLang = (value) => {
        try { localStorage.setItem('lang', value); } catch { /* segue sem lembrar a escolha */ }
    };

    let lang = readLang();
    const t = (key) => dictionaries[lang][key] ?? dictionaries.pt[key];

    const translatePage = () => {
        document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
        i18nTexts.forEach(el => { el.innerHTML = t(el.dataset.i18n); });
        i18nAttrs.forEach(({ el, attr, key }) => el.setAttribute(attr, t(key)));
        langSwitch.classList.toggle('is-en', lang === 'en');
        langSwitch.setAttribute('aria-label', t('ui.switch'));
    };
    translatePage();

    // Prepara o subtítulo: o texto "fantasma" reserva o espaço e o digitado fica por cima
    const typewriter = document.getElementById('typewriter');
    let twFull = '';
    let twText = null;
    let twTimer = 0;
    const setupTypewriter = () => {
        twFull = typewriter.textContent.trim();
        typewriter.setAttribute('aria-label', twFull);
        typewriter.textContent = '';
        const ghost = document.createElement('span');
        ghost.className = 'tw-ghost';
        ghost.setAttribute('aria-hidden', 'true');
        ghost.textContent = twFull;
        twText = document.createElement('span');
        twText.className = 'tw-text';
        twText.setAttribute('aria-hidden', 'true');
        typewriter.append(ghost, twText);
    };
    if (typewriter) setupTypewriter();

    // ========================
    // Menu mobile toggle
    // ========================
    function openMenu() {
        navLinks.classList.add('active');
        menuToggle.classList.add('active');
        mobileOverlay.classList.add('active');
        menuToggle.setAttribute('aria-expanded', 'true');
        document.body.style.overflow = 'hidden'; // evita scroll atrás do menu
    }

    function closeMenu() {
        navLinks.classList.remove('active');
        menuToggle.classList.remove('active');
        mobileOverlay.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    menuToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        if (navLinks.classList.contains('active')) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    mobileOverlay.addEventListener('click', closeMenu);
    navLinksElements.forEach(link => link.addEventListener('click', closeMenu));

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navLinks.classList.contains('active')) {
            closeMenu();
        }
    });

    // ========================
    // Scroll suave para links internos
    // ========================
    // Animação própria (em vez de behavior: 'smooth') porque o navegador desliga a rolagem suave
    // quando o sistema está com efeitos de animação desativados, e a página "teleportava".
    const root = document.documentElement;
    let glideFrame = 0;

    const stopGlide = () => {
        if (!glideFrame) return;
        cancelAnimationFrame(glideFrame);
        glideFrame = 0;
        root.classList.remove('is-gliding');
    };

    const easeInOut = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

    const scrollToElement = (el) => {
        stopGlide();

        // Recalculado a cada quadro: a altura da página pode mudar no caminho
        const getTarget = () => {
            const max = root.scrollHeight - window.innerHeight;
            return Math.min(el.getBoundingClientRect().top + window.scrollY, max);
        };

        const from = window.scrollY;
        const distance = Math.abs(getTarget() - from);
        if (distance < 2) return;

        // Seções mais distantes levam um pouco mais, entre 0,7s e 1,4s
        const duration = Math.min(1400, 600 + distance * 0.15);
        let start = null;
        root.classList.add('is-gliding');

        const step = (now) => {
            if (start === null) start = now;
            const t = Math.min(1, (now - start) / duration);
            window.scrollTo(0, from + (getTarget() - from) * easeInOut(t));
            if (t < 1) {
                glideFrame = requestAnimationFrame(step);
            } else {
                stopGlide();
            }
        };
        glideFrame = requestAnimationFrame(step);
    };

    // O visitante sempre pode interromper o deslizamento
    ['wheel', 'touchstart', 'pointerdown'].forEach(type => {
        window.addEventListener(type, stopGlide, { passive: true });
    });

    // Um único listener no documento: a troca de idioma recria os links que ficam dentro dos textos
    document.addEventListener('click', (e) => {
        const anchor = e.target.closest('a[href^="#"]');
        if (!anchor) return;

        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            e.preventDefault();
            scrollToElement(targetElement);
        }
    });

    // ========================
    // Títulos divididos em palavras (animação linha a linha)
    // ========================
    const splitWords = (el) => {
        const words = el.textContent.trim().split(/\s+/);
        el.setAttribute('aria-label', el.textContent.trim());
        el.textContent = '';
        words.forEach((word, i) => {
            const outer = document.createElement('span');
            outer.className = 'word';
            outer.setAttribute('aria-hidden', 'true');
            const inner = document.createElement('span');
            inner.className = 'word-inner';
            inner.style.setProperty('--w', i);
            inner.textContent = word;
            outer.appendChild(inner);
            el.appendChild(outer);
            if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
        });
    };
    document.querySelectorAll('[data-split]').forEach(splitWords);

    // Índice para animação em sequência
    document.querySelectorAll('[data-stagger]').forEach(group => {
        Array.from(group.children).forEach((child, i) => child.style.setProperty('--i', i));
    });

    // ========================
    // Animações ao entrar na tela
    // ========================
    const parseDelay = (el) => parseFloat(getComputedStyle(el).getPropertyValue('--d')) || 0;

    // Depois de animado, remove o atributo para o elemento voltar às transições/hover originais
    const cleanup = (el) => {
        let wait = parseDelay(el) * 1000 + 1300;
        if (el.hasAttribute('data-stagger')) wait += el.children.length * 90;
        setTimeout(() => {
            el.removeAttribute('data-reveal');
            el.removeAttribute('data-stagger');
            el.classList.remove('is-visible');
        }, wait);
    };

    const revealTargets = document.querySelectorAll('[data-reveal], [data-stagger], [data-split]');

    const startReveal = () => {
        if (!('IntersectionObserver' in window)) {
            revealTargets.forEach(el => el.classList.add('is-visible'));
            document.querySelectorAll('.timeline').forEach(el => el.classList.add('is-drawn'));
            return;
        }

        // Um elemento 100% recortado (clip) nunca conta como visível: quem é observado é o pai dele
        const clipByParent = new Map();

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                const el = clipByParent.get(entry.target) || entry.target;
                el.classList.add('is-visible');
                observer.unobserve(entry.target);
                if (!el.hasAttribute('data-split')) cleanup(el);
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

        revealTargets.forEach(el => {
            if (el.dataset.reveal === 'clip') {
                clipByParent.set(el.parentElement, el);
                observer.observe(el.parentElement);
            } else {
                observer.observe(el);
            }
        });

        // Linha da timeline de experiência: classe permanente (não passa pelo cleanup)
        const timelineObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('is-drawn');
                timelineObserver.unobserve(entry.target);
            });
        }, { threshold: 0.15 });

        document.querySelectorAll('.timeline').forEach(el => timelineObserver.observe(el));
    };

    // ========================
    // Intro (abertura da apresentação)
    // ========================
    let introClosed = false;
    const introStart = performance.now();

    const closeIntro = () => {
        if (introClosed) return;
        introClosed = true;
        intro.classList.add('done');
        setTimeout(startReveal, reduceMotion ? 0 : 350);
        setTimeout(startTypewriter, 900);
        setTimeout(() => intro.remove(), 1000);
    };

    const scheduleIntroClose = () => {
        const minTime = reduceMotion ? 0 : 1300;
        const elapsed = performance.now() - introStart;
        setTimeout(closeIntro, Math.max(0, minTime - elapsed));
    };

    // Espera só as fontes (não as imagens), para a abertura não travar em conexões lentas
    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(scheduleIntroClose);
    } else {
        scheduleIntroClose();
    }
    // Timeout de segurança caso as fontes demorem demais
    setTimeout(closeIntro, 2500);

    // ========================
    // Navegação por slides (dots + contador)
    // ========================
    slideTotal.textContent = pad(slides.length);

    const dots = slides.map(slide => {
        const dot = document.createElement('button');
        dot.className = 'slide-dot';
        dot.type = 'button';
        dot.addEventListener('click', () => scrollToElement(slide));
        dotsNav.appendChild(dot);
        return dot;
    });

    const labelDots = () => {
        dots.forEach((dot, i) => {
            const title = slides[i].dataset.title || '';
            dot.dataset.label = title;
            dot.setAttribute('aria-label', `${t('ui.goTo')} ${title || 'slide ' + (i + 1)}`);
        });
    };
    labelDots();

    // Cada slide aponta para o item do menu correspondente (os cases ficam em "Projetos")
    const navIds = Array.from(navLinksElements).map(link => link.getAttribute('href').slice(1));
    let lastNav = navIds[0];
    const slideNav = slides.map(slide => {
        if (navIds.includes(slide.id)) lastNav = slide.id;
        return lastNav;
    });

    let currentIndex = -1;

    const getCurrentIndex = () => {
        const middle = window.innerHeight * 0.45;
        let index = 0;
        slides.forEach((slide, i) => {
            if (slide.getBoundingClientRect().top <= middle) index = i;
        });
        return index;
    };

    const setActiveSlide = (index) => {
        if (index === currentIndex) return;
        currentIndex = index;

        dots.forEach((dot, i) => dot.classList.toggle('active', i === index));

        slideCurrent.textContent = pad(index + 1);
        slideCurrent.classList.remove('tick');
        void slideCurrent.offsetWidth; // reinicia a animação
        slideCurrent.classList.add('tick');
        slideLabel.textContent = slides[index].dataset.title || '';

        navLinksElements.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${slideNav[index]}`);
        });
    };

    // ========================
    // Parallax
    // ========================
    const parallaxEls = reduceMotion ? [] : Array.from(document.querySelectorAll('[data-parallax]'));

    const updateParallax = () => {
        const vh = window.innerHeight;
        parallaxEls.forEach(el => {
            const rect = el.parentElement.getBoundingClientRect();
            if (rect.bottom < -200 || rect.top > vh + 200) return;
            const offset = (rect.top + rect.height / 2 - vh / 2) * parseFloat(el.dataset.parallax);
            el.style.setProperty('--py', `${offset.toFixed(1)}px`);
        });
    };

    // ========================
    // Loop de scroll (progresso, header, slide ativo, parallax)
    // ========================
    let ticking = false;

    const onScroll = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        progressBar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
        header.classList.toggle('scrolled', window.scrollY > 60);
        setActiveSlide(getCurrentIndex());
        updateParallax();
        ticking = false;
    };

    window.addEventListener('scroll', () => {
        if (!ticking) {
            ticking = true;
            requestAnimationFrame(onScroll);
        }
    }, { passive: true });

    window.addEventListener('resize', onScroll);
    onScroll();

    // ========================
    // Troca de idioma
    // ========================
    const switchLang = () => {
        // Os textos mudam de tamanho: guarda a posição dentro do slide atual para não perder o lugar
        const slide = slides[getCurrentIndex()];
        const before = slide.getBoundingClientRect();
        const ratio = before.top < 0 ? before.top / before.height : 0;

        translatePage();
        document.querySelectorAll('[data-split][data-i18n]').forEach(splitWords);
        labelDots();
        slideLabel.textContent = slide.dataset.title || '';

        // O subtítulo já digitado (ou no meio da digitação) aparece completo no novo idioma
        if (typewriter) {
            clearTimeout(twTimer);
            const started = twText.dataset.started;
            setupTypewriter();
            if (started) {
                twText.dataset.started = 'true';
                twText.textContent = twFull;
            }
        }

        const after = slide.getBoundingClientRect();
        const top = before.top < 0 ? ratio * after.height : before.top;
        window.scrollTo({ top: window.scrollY + after.top - top, behavior: 'instant' });
        onScroll();
    };

    let langTimer = 0;
    langSwitch.addEventListener('click', () => {
        stopGlide();
        lang = lang === 'en' ? 'pt' : 'en';
        saveLang(lang);
        langSwitch.classList.toggle('is-en', lang === 'en'); // o botão desliza na hora
        document.body.classList.add('is-translating');
        clearTimeout(langTimer);
        // Troca os textos enquanto a página está apagada pelo fade
        langTimer = setTimeout(() => {
            switchLang();
            document.body.classList.remove('is-translating');
        }, 220);
    });

    // ========================
    // Teclado: setas avançam/voltam slides, como numa apresentação
    // ========================
    document.addEventListener('keydown', (e) => {
        const forward = ['ArrowDown', 'PageDown'].includes(e.key);
        const backward = ['ArrowUp', 'PageUp'].includes(e.key);
        if (!forward && !backward) {
            stopGlide();
            return;
        }
        if (e.target.closest('input, textarea, select, [contenteditable]')) return;
        if (navLinks.classList.contains('active')) return;

        // Já deslizando: ignora a repetição da tecla até chegar
        if (glideFrame) {
            e.preventDefault();
            return;
        }

        const index = getCurrentIndex();
        const rect = slides[index].getBoundingClientRect();

        // Slide maior que a tela: deixa rolar normalmente até o fim dele
        if (forward && rect.bottom > window.innerHeight + 4) return;
        if (backward && rect.top < -4) return;

        const target = slides[forward ? index + 1 : index - 1];
        if (!target) return;

        e.preventDefault();
        scrollToElement(target);
    });

    // ========================
    // Subtítulo digitado letra por letra
    // ========================
    function startTypewriter() {
        if (!twText || twText.dataset.started) return;
        twText.dataset.started = 'true';

        let i = 0;
        twText.classList.add('typing');
        const step = () => {
            i++;
            twText.textContent = twFull.slice(0, i);
            if (i < twFull.length) {
                // Pausa um pouco mais na pontuação, como alguém digitando
                const delay = /[.,]/.test(twFull[i - 1]) ? 260 : 22 + Math.random() * 30;
                twTimer = setTimeout(step, delay);
            } else {
                twText.classList.remove('typing');
            }
        };
        step();
    }
});
