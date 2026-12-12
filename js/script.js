'use strict';

// 01. Preferências e elementos principais
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mobileViewport = matchMedia('(max-width: 768px)');
const menu = document.querySelector('.nav-center');
const menuToggle = document.querySelector('.menu-toggle');
const menuOverlay = document.querySelector('.menu-overlay');
const header = document.querySelector('header');
const up = document.querySelector('.scrollUp-btn');
const links = [...document.querySelectorAll('.nav .nav-link')];

// 02. Carrosséis independentes
if (typeof Swiper !== 'undefined') {
    document.querySelectorAll('.mySwiper').forEach(el => {
        const pagination = el.querySelector('.swiper-pagination');
        const nextEl = el.querySelector('.swiper-button-next');
        const prevEl = el.querySelector('.swiper-button-prev');
        new Swiper(el, {
            slidesPerView: 1,
            loop: el.querySelectorAll('.swiper-slide').length > 1,
            speed: reducedMotion ? 0 : 400,
            ...(pagination ? { pagination: { el: pagination, clickable: true } } : {}),
            ...(nextEl && prevEl ? { navigation: { nextEl, prevEl } } : {}),
            keyboard: { enabled: true, onlyInViewport: true },
            a11y: { enabled: true, prevSlideMessage: 'Slide anterior', nextSlideMessage: 'Próximo slide' }
        });
    });
}

// 03. Menu lateral e acessibilidade
function toggleMenu(open, restoreFocus = true) {
    if (!menu || !menuToggle) return;
    open = Boolean(open && mobileViewport.matches);
    menu.classList.toggle('open', open);
    document.body.classList.toggle('menu-open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    menu.inert = mobileViewport.matches && !open;
    document.querySelector('main')?.toggleAttribute('inert', open);
    if (restoreFocus && mobileViewport.matches) menuToggle.focus({ preventScroll: true });
}

menuToggle?.addEventListener('click', () => toggleMenu(!menu?.classList.contains('open')));
menuOverlay?.addEventListener('click', () => toggleMenu(false));
menu?.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', () => {
        if (mobileViewport.matches) toggleMenu(false);
    });
});

document.addEventListener('keydown', event => {
    if (!menu?.classList.contains('open')) return;
    if (event.key === 'Escape') {
        event.preventDefault();
        toggleMenu(false);
    } else if (event.key === 'Tab') {
        const focusable = [menuToggle, ...menu.querySelectorAll('a[href], button:not([disabled])')]
            .filter(el => el && el.getClientRects().length);
        const index = focusable.indexOf(document.activeElement);
        const next = index < 0 ? 0 : (index + (event.shiftKey ? -1 : 1) + focusable.length) % focusable.length;
        event.preventDefault();
        focusable[next]?.focus();
    }
});
mobileViewport.addEventListener('change', () => {
    const wasOpen = menu?.classList.contains('open');
    toggleMenu(false, false);
    if (wasOpen && !mobileViewport.matches) menu?.querySelector('.nav-link')?.focus();
});
toggleMenu(false, false);

// 04. Cabeçalho, indicador ativo e retorno ao topo
function updateScroll() {
    header?.classList.toggle('header-active', scrollY > 5);
    up?.classList.toggle('scrollUpBtn-active', scrollY > 250);
    const offset = (header?.offsetHeight || 70) + 12;
    links.forEach(link => {
        const rect = document.getElementById(link.hash.slice(1))?.getBoundingClientRect();
        const active = Boolean(rect && rect.top <= offset && rect.bottom > offset);
        link.classList.toggle('active-navlink', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
    });
}
let scrollPending = false;
window.addEventListener('scroll', () => {
    if (scrollPending) return;
    scrollPending = true;
    requestAnimationFrame(() => { updateScroll(); scrollPending = false; });
}, { passive: true });
window.addEventListener('resize', updateScroll);
updateScroll();

// 05. Animações opcionais
if (!reducedMotion && typeof ScrollReveal === 'function') {
    ScrollReveal({ distance: '24px', duration: 650, reset: false }).reveal(
        '.about-imageContent, .about-details, .menu-item, .brand-container, .review-container',
        { interval: 80 }
    );
}

// 06. Formulário de contato — envio pela API
const form = document.getElementById('form-contato');
const formStatus = document.getElementById('form-status');
form?.addEventListener('submit', async event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const button = form.querySelector('[type="submit"]');
    if (!button || !formStatus || button.disabled) return;
    const api = window.ARENA_API_URL;
    if (!api) {
        formStatus.textContent = 'Serviço de contato indisponível. Utilize o WhatsApp.';
        return;
    }
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);
    const originalText = button.textContent;
    button.disabled = true;
    button.textContent = 'Enviando...';
    form.setAttribute('aria-busy', 'true');
    formStatus.textContent = 'Aguarde o envio da mensagem.';
    try {
        const response = await fetch(`${api.replace(/\/+$/, '')}/contact`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(Object.fromEntries(new FormData(form))),
            signal: controller.signal
        });
        const result = await response.json();
        if (!response.ok || !result.ok) {
            if (response.status === 400) {
                formStatus.textContent = 'Confira os dados preenchidos e tente novamente.';
                return;
            }
            throw new Error('Envio não confirmado');
        }
        form.reset();
        formStatus.textContent = result.confirmation
            ? 'Mensagem enviada! Uma confirmação foi encaminhada ao seu e-mail.'
            : 'Mensagem enviada! Não foi possível encaminhar a confirmação por e-mail.';
    } catch {
        formStatus.textContent = 'Não foi possível confirmar o envio. Aguarde antes de tentar novamente ou utilize o WhatsApp.';
    } finally {
        clearTimeout(timeout);
        button.disabled = false;
        button.textContent = originalText;
        form.removeAttribute('aria-busy');
    }
});
