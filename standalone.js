import { initializeFormSubmissions } from './form-submissions.js';

function initializeNavigation() {
    const header = document.getElementById('header');
    const menuToggle = document.getElementById('menuToggle');
    const navMobile = document.getElementById('navMobile');

    const closeMenu = () => {
        if (!header || !menuToggle || !navMobile) return;

        navMobile.classList.remove('active', 'open');
        header.classList.remove('nav-open');
        document.body.classList.remove('nav-menu-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Open menu');
        menuToggle.textContent = '☰';

        navMobile.querySelectorAll('.mobile-dropdown-toggle').forEach((toggle) => {
            const submenu = toggle.nextElementSibling;
            toggle.classList.remove('open');
            toggle.setAttribute('aria-expanded', 'false');
            if (submenu) submenu.classList.remove('open');
        });
    };

    if (header && menuToggle && navMobile) {
        const setMenuOpen = (isOpen) => {
            navMobile.classList.toggle('active', isOpen);
            navMobile.classList.toggle('open', isOpen);
            header.classList.toggle('nav-open', isOpen);
            document.body.classList.toggle('nav-menu-open', isOpen);
            menuToggle.setAttribute('aria-expanded', String(isOpen));
            menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
            menuToggle.textContent = isOpen ? '×' : '☰';
        };

        menuToggle.addEventListener('click', () => {
            setMenuOpen(!navMobile.classList.contains('active'));
        });

        navMobile.querySelectorAll('a.nav-link').forEach((link) => {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('click', (event) => {
            if (
                navMobile.classList.contains('active')
                && event.target instanceof Node
                && !navMobile.contains(event.target)
                && !menuToggle.contains(event.target)
            ) {
                closeMenu();
            }
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 1023) closeMenu();
        });
    }

    document.querySelectorAll('.mobile-dropdown-toggle').forEach((toggle, index) => {
        const submenu = toggle.nextElementSibling;
        if (!submenu || !submenu.classList.contains('mobile-sub-menu')) return;

        if (!submenu.id) submenu.id = `mobileProjectsMenu-${index + 1}`;
        toggle.setAttribute('aria-controls', submenu.id);

        if (toggle.tagName !== 'BUTTON') {
            toggle.setAttribute('role', 'button');
            toggle.setAttribute('tabindex', '0');
        }

        const toggleSubmenu = () => {
            const isExpanded = toggle.getAttribute('aria-expanded') !== 'true';
            toggle.classList.toggle('open', isExpanded);
            toggle.setAttribute('aria-expanded', String(isExpanded));
            submenu.classList.toggle('open', isExpanded);
        };

        toggle.addEventListener('click', (event) => {
            event.preventDefault();
            toggleSubmenu();
        });

        if (toggle.tagName !== 'BUTTON') {
            toggle.addEventListener('keydown', (event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    toggleSubmenu();
                }
            });
        }
    });

    if (header) {
        const updateHeader = () => {
            header.classList.toggle('scrolled', window.scrollY > 36);
        };

        window.addEventListener('scroll', updateHeader, { passive: true });
        updateHeader();
    }

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') closeMenu();
    });
}

function initializeAIChat() {
    const panel = document.getElementById('aiPanel');
    const body = document.getElementById('aiBody');
    const input = document.getElementById('aiInput');
    const launcher = document.querySelector('.ai-launch');

    if (panel) {
        panel.setAttribute('role', 'dialog');
        panel.setAttribute('aria-label', 'NI Group chat assistant');
        panel.setAttribute('aria-hidden', String(!panel.classList.contains('open')));
    }

    if (launcher) {
        launcher.setAttribute('aria-controls', 'aiPanel');
        launcher.setAttribute('aria-expanded', String(Boolean(panel && panel.classList.contains('open'))));
    }

    window.toggleAI = () => {
        if (!panel) return;

        const isOpen = !panel.classList.contains('open');
        panel.classList.toggle('open', isOpen);
        panel.setAttribute('aria-hidden', String(!isOpen));
        if (launcher) launcher.setAttribute('aria-expanded', String(isOpen));
    };

    const appendMessage = (text, sender) => {
        if (!body) return;

        const message = document.createElement('div');
        message.className = `ai-msg ${sender}`;
        message.textContent = text;
        body.appendChild(message);
        body.scrollTop = body.scrollHeight;
    };

    const getReply = (query) => {
        const text = query.toLowerCase();

        if (text.includes('project') || text.includes('invicta') || text.includes('inaya') || text.includes('inara') || text.includes('iris') || text.includes('iqra') || text.includes('ira') || text.includes('paradizia')) {
            return 'NI Group projects include INVICTA, IRIS, IQRA, Paradizia, INAYA Residency, INARA Metro and IRA Residency in Kolkata. Choose Projects in the menu to view details.';
        }
        if (text.includes('visit') || text.includes('site')) {
            return 'To arrange a site visit, call 9330118686 or message us on WhatsApp at 919330118686.';
        }
        if (text.includes('price') || text.includes('pricing') || text.includes('cost') || text.includes('budget')) {
            return 'Pricing depends on the project and apartment type. Call 9330118686 for current availability and a quote.';
        }
        if (text.includes('floor') || text.includes('brochure') || text.includes('plan')) {
            return 'Project floor plans and brochures are available on each project page. You can also call 9330118686 for assistance.';
        }
        if (text.includes('location') || text.includes('address') || text.includes('where')) {
            return 'NI Group office: Ground Floor, New Sunrise Apartment, Swami Vivekananda Road, Hatiara, Newtown, Kolkata - 700157.';
        }
        if (text.includes('hello') || text.includes('hi') || text.includes('salam')) {
            return 'Hello! I can help with projects, pricing, brochures, locations or site visits. What would you like to know?';
        }

        return 'I can help with projects, pricing, brochures, locations and site visits. For immediate assistance, call 9330118686 or message us on WhatsApp.';
    };

    window.askAI = (topic) => {
        const question = String(topic || '').trim();
        if (!question) return;

        appendMessage(question, 'user');
        window.setTimeout(() => appendMessage(getReply(question), 'bot'), 250);
    };

    window.sendAI = () => {
        if (!input) return;

        const question = input.value.trim();
        if (!question) return;

        input.value = '';
        window.askAI(question);
    };
}

function initializeLeadPopup() {
    const popup = document.getElementById('leadPopup');
    if (!popup) return;

    const closeButton = popup.querySelector('.close-popup');
    let returnFocus = null;

    popup.setAttribute('aria-hidden', String(!popup.classList.contains('show')));

    window.openPopup = () => {
        if (popup.classList.contains('show')) return;

        returnFocus = document.activeElement;
        popup.classList.add('show');
        popup.setAttribute('aria-hidden', 'false');
        document.body.classList.add('lead-popup-open');
        window.setTimeout(() => {
            if (popup.classList.contains('show')) closeButton?.focus();
        }, 500);
    };

    window.closePopup = () => {
        if (!popup.classList.contains('show')) return;

        popup.classList.remove('show');
        popup.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('lead-popup-open');

        if (returnFocus instanceof HTMLElement && returnFocus.isConnected && !popup.contains(returnFocus)) {
            returnFocus.focus();
        }
        returnFocus = null;
    };

    popup.addEventListener('click', (event) => {
        if (event.target === popup) window.closePopup();
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && popup.classList.contains('show')) {
            window.closePopup();
        }
    });

    window.setTimeout(() => {
        if (!popup.classList.contains('show')) window.openPopup();
    }, 3500);
}

function initializeProjectCarousel(viewportSelector, trackSelector, previousSelector, nextSelector, dotsSelector) {
    const viewport = document.querySelector(viewportSelector);
    const track = viewport?.querySelector(trackSelector);
    if (!viewport || !track) return () => {};

    const slides = Array.from(track.children);
    if (slides.length === 0) return () => {};

    const previousButton = viewport.querySelector(previousSelector);
    const nextButton = viewport.querySelector(nextSelector);
    const dotsContainer = dotsSelector ? document.querySelector(dotsSelector) : null;
    let updateFrame = 0;

    let shell = viewport.parentElement;
    if (!shell?.classList.contains('project-carousel-shell')) {
        shell = document.createElement('div');
        shell.className = 'project-carousel-shell';
        viewport.parentElement.insertBefore(shell, viewport);
        shell.appendChild(viewport);
    }

    [previousButton, nextButton].forEach((button) => {
        if (button && button.parentElement !== shell) shell.appendChild(button);
    });

    if (dotsContainer) {
        if (dotsContainer.parentElement !== shell.parentElement) {
            shell.insertAdjacentElement('afterend', dotsContainer);
        }

        dotsContainer.replaceChildren();
        slides.forEach((slide, index) => {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'gallery-dot';
            dot.setAttribute('aria-label', `Show image ${index + 1} of ${slides.length}`);
            dot.addEventListener('click', () => scrollToSlide(index));
            dotsContainer.appendChild(dot);
        });
    }

    const getActiveIndex = () => {
        const viewportRect = viewport.getBoundingClientRect();
        const styles = window.getComputedStyle(viewport);
        const paddingLeft = Number.parseFloat(styles.paddingLeft) || 0;
        const paddingRight = Number.parseFloat(styles.paddingRight) || 0;
        const center = viewportRect.left + paddingLeft
            + (viewport.clientWidth - paddingLeft - paddingRight) / 2;

        return slides.reduce((nearestIndex, slide, index) => {
            const rect = slide.getBoundingClientRect();
            const slideCenter = rect.left + rect.width / 2;
            const nearestRect = slides[nearestIndex].getBoundingClientRect();
            const nearestCenter = nearestRect.left + nearestRect.width / 2;
            return Math.abs(slideCenter - center) < Math.abs(nearestCenter - center)
                ? index
                : nearestIndex;
        }, 0);
    };

    function scrollToSlide(index) {
        const slide = slides[index];
        if (!slide) return;

        const viewportRect = viewport.getBoundingClientRect();
        const slideRect = slide.getBoundingClientRect();
        const styles = window.getComputedStyle(viewport);
        const paddingLeft = Number.parseFloat(styles.paddingLeft) || 0;
        const paddingRight = Number.parseFloat(styles.paddingRight) || 0;
        const availableWidth = viewport.clientWidth - paddingLeft - paddingRight;
        const maxScroll = viewport.scrollWidth - viewport.clientWidth;
        const target = viewport.scrollLeft + slideRect.left - viewportRect.left - paddingLeft
            - Math.max(0, (availableWidth - slideRect.width) / 2);

        viewport.scrollTo({
            left: Math.max(0, Math.min(maxScroll, target)),
            behavior: 'smooth'
        });
    }

    const updateControls = () => {
        updateFrame = 0;
        const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
        const hasOverflow = slides.length > 1 && maxScroll > 1;
        const activeIndex = getActiveIndex();

        [previousButton, nextButton].forEach((button) => {
            if (button) button.hidden = !hasOverflow;
        });

        if (previousButton) previousButton.disabled = !hasOverflow || viewport.scrollLeft <= 8;
        if (nextButton) nextButton.disabled = !hasOverflow || viewport.scrollLeft >= maxScroll - 8;

        if (dotsContainer) {
            dotsContainer.hidden = !hasOverflow;
            dotsContainer.querySelectorAll('.gallery-dot').forEach((dot, index) => {
                const isActive = index === activeIndex;
                dot.classList.toggle('active', isActive);
                dot.setAttribute('aria-current', String(isActive));
            });
        }
    };

    const scheduleUpdate = () => {
        if (!updateFrame) updateFrame = window.requestAnimationFrame(updateControls);
    };

    const move = (direction) => {
        if (slides.length < 2) return;

        const currentIndex = getActiveIndex();
        const targetIndex = Math.max(0, Math.min(slides.length - 1, currentIndex + direction));
        if (targetIndex !== currentIndex) scrollToSlide(targetIndex);
    };

    viewport.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    updateControls();

    return move;
}

function initializeProjectCarousels() {
    const moveGallery = initializeProjectCarousel(
        '.gallery-carousel',
        '.gallery-grid',
        '.gallery-prev',
        '.gallery-next',
        '#galleryDots'
    );
    const moveAmenities = initializeProjectCarousel(
        '.amenities-carousel',
        '.amenities-grid',
        '.amenities-prev',
        '.amenities-next'
    );

    window.prevGallery = () => moveGallery(-1);
    window.nextGallery = () => moveGallery(1);
    window.prevAmenities = () => moveAmenities(-1);
    window.nextAmenities = () => moveAmenities(1);
}

function initializeSiteInteractions() {
    initializeNavigation();
    initializeAIChat();
    initializeLeadPopup();
    initializeProjectCarousels();

    window.moveTestimonials = (direction) => {
        const carousel = document.getElementById('testimonialCarousel');
        const card = carousel?.querySelector('.testimonial-card');
        if (!carousel || !card) return;

        const gap = Number.parseFloat(window.getComputedStyle(carousel).columnGap) || 0;
        const step = card.getBoundingClientRect().width + gap;
        const maxScroll = carousel.scrollWidth - carousel.clientWidth;
        const target = Math.min(maxScroll, Math.max(0, carousel.scrollLeft + direction * step));

        carousel.scrollTo({ left: target, behavior: 'smooth' });
    };
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeSiteInteractions, { once: true });
} else {
    initializeSiteInteractions();
}

initializeFormSubmissions();
