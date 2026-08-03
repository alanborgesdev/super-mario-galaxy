function initFloatingNav() {
    const floatingNav = document.getElementById("floating-nav");
    const hero = document.getElementById("hero");

    if (!floatingNav) {
        return;
    }

    const links = floatingNav.querySelectorAll("a");
    let threshold = 0;
    let ticking = false;

    const updateThreshold = () => {
        const heroHeight = hero ? hero.offsetHeight : window.innerHeight;
        threshold = heroHeight * 0.6;
    };

    const updateVisibility = () => {
        const shouldShow = window.scrollY >= threshold;
        floatingNav.classList.toggle("visible", shouldShow);

        links.forEach((link) => {
            link.tabIndex = shouldShow ? 0 : -1;
        });
    };

    const handleScroll = () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                updateVisibility();
                ticking = false;
            });
            ticking = true;
        }
    };

    const handleResize = () => {
        updateThreshold();
        updateVisibility();
    };

    updateThreshold();
    updateVisibility();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
}

function initStarfield() {
    const canvas = document.getElementById("starfield");

    if (!canvas) {
        return null;
    }

    const ctx = canvas.getContext("2d");

    if (!ctx) {
        return null;
    }

    const colors = {
        primary: "#f5f0e8",
        accent: "#ffd23f",
        cyan: "#5ce0d8",
        purple: "#6a3cbc",
        rose: "#c8508c",
    };

    const hexToRgba = (hex, alpha) => {
        const normalizedHex = hex.replace("#", "");
        const fullHex =
            normalizedHex.length === 3
                ? normalizedHex
                      .split("")
                      .map((char) => char + char)
                      .join("")
                : normalizedHex;
        const value = Number.parseInt(fullHex, 16);
        const red = (value >> 16) & 255;
        const green = (value >> 8) & 255;
        const blue = value & 255;

        return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
    };

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars = [];
    let nebulas = [];
    let meteors = [];
    let rafId = null;
    let resizeTimer = null;
    let isPaused = document.visibilityState === "hidden";

    const createStars = (logicalWidth, logicalHeight, mobile) => {
        const count = mobile ? 72 : 120;
        const accentCount = Math.max(4, Math.round(count * 0.06));
        const nextStars = [];

        for (let index = 0; index < count; index += 1) {
            nextStars.push({
                x: Math.random() * logicalWidth,
                y: Math.random() * logicalHeight,
                radius: Math.random() * (mobile ? 1.1 : 1.4) + 0.25,
                alpha: Math.random() * 0.45 + 0.2,
                speed: Math.random() * 0.003 + 0.001,
                twinkleOffset: Math.random() * Math.PI * 2,
                accent: index < accentCount,
            });
        }

        return nextStars;
    };

    const createNebulas = (logicalWidth, logicalHeight, mobile) => {
        const count = mobile ? 3 : 4;
        const nextNebulas = [];

        for (let index = 0; index < count; index += 1) {
            const x = Math.random() * logicalWidth;
            const y = Math.random() * logicalHeight * 0.8;
            const radius = Math.random() * (mobile ? 160 : 220) + 140;
            const palette = [colors.cyan, colors.purple, colors.rose];

            nextNebulas.push({
                x,
                y,
                radius,
                alpha: Math.random() * 0.08 + 0.04,
                drift: Math.random() * 0.02 + 0.01,
                color: palette[index % palette.length],
            });
        }

        return nextNebulas;
    };

    const createMeteors = (logicalWidth, logicalHeight, mobile) => {
        if (mobile) {
            return [];
        }

        const count = 2;
        const nextMeteors = [];

        for (let index = 0; index < count; index += 1) {
            nextMeteors.push({
                x: Math.random() * logicalWidth * 0.8,
                y: Math.random() * logicalHeight * 0.35,
                length: 110 + Math.random() * 80,
                speed: 0.6 + Math.random() * 0.25,
                alpha: 0.35 + Math.random() * 0.2,
                color: index % 2 === 0 ? colors.accent : colors.cyan,
                offset: Math.random() * 25,
            });
        }

        return nextMeteors;
    };

    const resizeCanvas = () => {
        width = window.innerWidth;
        height = window.innerHeight;
        dpr = Math.min(window.devicePixelRatio || 1, 2);

        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const mobile = window.innerWidth < 768;
        stars = createStars(width, height, mobile);
        nebulas = createNebulas(width, height, mobile);
        meteors = createMeteors(width, height, mobile);
    };

    const drawScene = (timestamp) => {
        ctx.clearRect(0, 0, width, height);

        nebulas.forEach((nebula) => {
            const gradient = ctx.createRadialGradient(
                nebula.x,
                nebula.y,
                0,
                nebula.x,
                nebula.y,
                nebula.radius,
            );
            gradient.addColorStop(0, hexToRgba(nebula.color, 0.22));
            gradient.addColorStop(1, hexToRgba(nebula.color, 0));

            ctx.beginPath();
            ctx.fillStyle = gradient;
            ctx.globalAlpha = nebula.alpha;
            ctx.arc(nebula.x, nebula.y, nebula.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;
        });

        stars.forEach((star) => {
            const twinkle =
                0.68 +
                0.32 * Math.sin(timestamp * star.speed + star.twinkleOffset);
            const alpha = star.alpha * twinkle;
            const fillColor = star.accent ? colors.accent : colors.primary;

            ctx.beginPath();
            ctx.fillStyle = fillColor;
            ctx.globalAlpha = alpha;
            ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;
        });

        meteors.forEach((meteor, index) => {
            const drift = Math.sin(timestamp * 0.0006 + index) * 6;
            const headX = meteor.x + drift;
            const headY = meteor.y + meteor.offset + drift * 0.2;
            const tailX = headX - meteor.length;
            const tailY = headY - meteor.length * 0.18;

            ctx.save();
            ctx.globalAlpha = meteor.alpha;
            ctx.strokeStyle = meteor.color;
            ctx.lineWidth = 1.3;
            ctx.beginPath();
            ctx.moveTo(headX, headY);
            ctx.lineTo(tailX, tailY);
            ctx.stroke();
            ctx.restore();

            meteor.x += meteor.speed * 0.35;
            meteor.y += meteor.speed * 0.18;

            if (meteor.x > width + 120 || meteor.y > height + 80) {
                meteor.x = -120;
                meteor.y = Math.random() * (height * 0.3);
            }
        });
    };

    const step = (timestamp) => {
        if (!isPaused) {
            drawScene(timestamp);
        }

        rafId = window.requestAnimationFrame(step);
    };

    const startAnimation = () => {
        if (rafId !== null || isPaused) {
            return;
        }

        rafId = window.requestAnimationFrame(step);
    };

    const stopAnimation = () => {
        if (rafId !== null) {
            window.cancelAnimationFrame(rafId);
            rafId = null;
        }
    };

    const handleResize = () => {
        if (resizeTimer) {
            window.clearTimeout(resizeTimer);
        }

        resizeTimer = window.setTimeout(() => {
            resizeCanvas();
            resizeTimer = null;
        }, 80);
    };

    const handleVisibilityChange = () => {
        isPaused = document.visibilityState === "hidden";

        if (isPaused) {
            stopAnimation();
            return;
        }

        startAnimation();
    };

    const cleanup = () => {
        if (rafId !== null) {
            window.cancelAnimationFrame(rafId);
            rafId = null;
        }

        if (resizeTimer) {
            window.clearTimeout(resizeTimer);
            resizeTimer = null;
        }

        window.removeEventListener("resize", handleResize);
        document.removeEventListener(
            "visibilitychange",
            handleVisibilityChange,
        );
    };

    resizeCanvas();
    handleVisibilityChange();

    window.addEventListener("resize", handleResize);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return cleanup;
}

function initHeroScrollAnimations() {
    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined")
        return;

    gsap.registerPlugin(ScrollTrigger);

    const planet = document.querySelector(".hero-bg__planet");

    // As quatro animações do hero (Mario, Yoshi, hero-copy e o zoom do
    // planeta) usavam o mesmo trigger/start/end/scrub, cada uma criando sua
    // própria instância de ScrollTrigger. Consolidadas em uma única
    // timeline/ScrollTrigger: mesmos valores e mesmos tempos de tween,
    // resultado visual idêntico, porém com uma única leitura de scroll por
    // frame em vez de quatro.
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "+=100%",
            scrub: true,
            pin: ".hero-copy",
            pinSpacing: false,
        },
    });

    tl.to(".hero-media--mario", { y: "100vh", ease: "none", duration: 1 }, 0)
        .to(
            ".hero-media--mario",
            { opacity: 0, ease: "none", duration: 0.5 },
            0.5,
        )
        .to(".hero-media--yoshi", { y: "100vh", ease: "none", duration: 1 }, 0)
        .to(
            ".hero-media--yoshi",
            { opacity: 0, ease: "none", duration: 0.5 },
            0.5,
        )
        .to(".hero-copy", { opacity: 0, ease: "none", duration: 0.5 }, 0.5);

    if (planet) {
        tl.fromTo(
            planet,
            {
                xPercent: -50,
                yPercent: 50,
                scale: 1,
                force3D: true,
                transformOrigin: "50% 100%",
            },
            {
                xPercent: -50,
                yPercent: 50,
                scale: 2.5,
                ease: "none",
                duration: 1,
            },
            0,
        );
    }
}

function initPersonagensBg() {
    const container = document.getElementById("personagens-particles");
    if (!container) {
        return;
    }

    const startParticles = () => {
        if (typeof window.particlesJS === "undefined") {
            return false;
        }

        // Animação sempre ativa: a "Personagens" é um fundo decorativo,
        // então optamos por não desligá-la via prefers-reduced-motion.
        const isMobile = window.innerWidth < 768;

        const getCssVar = (varName, fallback) => {
            const value = getComputedStyle(document.documentElement)
                .getPropertyValue(varName)
                .trim();
            return value || fallback;
        };

        const dotColor = getCssVar("--particles-color", getCssVar("--particles-dot", "#00f5ff"));
        const lineColor = getCssVar("--particles-line", "#00d9ff");
        const accentColor = getCssVar("--particles-accent", "#0096c7");

        const particleCount = isMobile ? 70 : 140;

        window.particlesJS("personagens-particles", {
            particles: {
                number: {
                    value: particleCount,
                    density: {
                        enable: true,
                        value_area: 800,
                    },
                },
                color: {
                    value: dotColor,
                },
                shape: {
                    type: "circle",
                    stroke: {
                        width: 0.5,
                        color: accentColor,
                    },
                },
                opacity: {
                    value: 0.7,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 1,
                        opacity_min: 0.3,
                        sync: false,
                    },
                },
                size: {
                    value: 3,
                    random: true,
                    anim: {
                        enable: true,
                        speed: 2,
                        size_min: 1,
                        sync: false,
                    },
                },
                line_linked: {
                    enable: true,
                    distance: 160,
                    color: lineColor,
                    opacity: 0.4,
                    width: 1.2,
                },
                move: {
                    enable: true,
                    speed: 2,
                    direction: "none",
                    random: true,
                    straight: false,
                    out_mode: "bounce",
                    bounce: false,
                    attract: {
                        enable: false,
                        rotateX: 600,
                        rotateY: 1200,
                    },
                },
            },
            interactivity: {
                detect_on: "canvas",
                events: {
                    onhover: {
                        enable: true,
                        mode: "grab",
                    },
                    onclick: {
                        enable: true,
                        mode: "push",
                    },
                    resize: true,
                },
                modes: {
                    grab: {
                        distance: 220,
                        line_linked: {
                            opacity: 0.8,
                        },
                    },
                    push: {
                        particles_nb: 4,
                    },
                    repulse: {
                        distance: 180,
                        duration: 0.4,
                    },
                },
            },
            retina_detect: !isMobile,
        });

        const particlesInstance =
            window.pJSDom && window.pJSDom[window.pJSDom.length - 1];
        const pJS = particlesInstance && particlesInstance.pJS;

        // O loop de animação interno do particles.js@2.0.0 (via jsDelivr)
        // desenha o primeiro frame e depois para de se re-agendar — por
        // isso as partículas apareciam paradas. Em vez de depender desse
        // loop interno, assumimos o controle: chamamos particlesUpdate()
        // (recalcula posição/velocidade) e particlesDraw() (redesenha o
        // canvas) manualmente a cada frame, via requestAnimationFrame
        // próprio. A interatividade (hover/click) continua funcionando
        // normalmente, pois essas funções leem o estado do mouse já
        // rastreado internamente pela lib.
        if (
            pJS &&
            pJS.fn &&
            typeof pJS.fn.particlesUpdate === "function" &&
            typeof pJS.fn.particlesDraw === "function" &&
            pJS.canvas &&
            pJS.canvas.ctx
        ) {
            const section = document.getElementById("personagens");
            let isVisible = true;
            let isTabVisible = document.visibilityState !== "hidden";
            let rafId = null;

            const tick = () => {
                if (isVisible && isTabVisible) {
                    pJS.fn.particlesUpdate();
                    pJS.canvas.ctx.clearRect(0, 0, pJS.canvas.w, pJS.canvas.h);
                    pJS.fn.particlesDraw();
                }
                rafId = window.requestAnimationFrame(tick);
            };

            rafId = window.requestAnimationFrame(tick);

            if (section && "IntersectionObserver" in window) {
                const observer = new IntersectionObserver(
                    (entries) => {
                        entries.forEach((entry) => {
                            // Pausa o loop fora da viewport por
                            // performance (não relacionado a acessibilidade).
                            isVisible = entry.isIntersecting;
                        });
                    },
                    { threshold: 0.01 },
                );
                observer.observe(section);
            }

            document.addEventListener("visibilitychange", () => {
                isTabVisible = document.visibilityState !== "hidden";
            });

            window.addEventListener("beforeunload", () => {
                if (rafId !== null) window.cancelAnimationFrame(rafId);
            });
        }

        return true;
    };

    if (!startParticles()) {
        let retries = 0;
        const interval = setInterval(() => {
            retries += 1;
            if (startParticles() || retries >= 20) {
                clearInterval(interval);
            }
        }, 100);
    }
}

function initHeroTrailerCta() {
    const cta = document.querySelector(".hero-copy__cta");
    if (!cta) return;

    cta.addEventListener("click", () => {
        const firstSlideIframe = document.querySelector(
            "#trailers-slide-0 iframe",
        );
        if (!firstSlideIframe) return;

        const embedUrl = firstSlideIframe.getAttribute("data-src");
        if (!embedUrl) return;

        const separator = embedUrl.includes("?") ? "&" : "?";
        // Recarrega sempre com autoplay=1, mesmo que o slide já tenha sido
        // carregado antes (ex: usuário volta pro hero e clica de novo).
        firstSlideIframe.src = `${embedUrl}${separator}autoplay=1`;
    });
}

function initCountdown() {
    const root = document.querySelector("[data-countdown-root]");
    if (!root) return;

    const targetDateAttr = root.getAttribute("data-target-date");
    const targetDate = targetDateAttr
        ? new Date(targetDateAttr)
        : new Date("2026-12-25T00:00:00-03:00");

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    const DIGIT_ANIMATION_MS = 400;

    let previousValues = null;
    let lastAriaMinute = -1;
    let timerId = null;

    function getTimeParts(target) {
        const diff = Math.max(0, target.getTime() - Date.now());
        const days = Math.floor(diff / 86400000);
        const hours = Math.floor((diff % 86400000) / 3600000);
        const minutes = Math.floor((diff % 3600000) / 60000);
        const seconds = Math.floor((diff % 60000) / 1000);

        return {
            days: String(days).padStart(3, "0"),
            hours: String(hours).padStart(2, "0"),
            minutes: String(minutes).padStart(2, "0"),
            seconds: String(seconds).padStart(2, "0"),
            diff,
        };
    }

    function setDigitValue(digitEl, char) {
        digitEl.classList.remove("countdown-digit--animating");
        digitEl.innerHTML = `<span class="countdown-digit__value">${char}</span>`;
    }

    function initDigits(current) {
        ["days", "hours", "minutes", "seconds"].forEach((unit) => {
            const unitEl = root.querySelector(`[data-unit="${unit}"]`);
            if (!unitEl) return;
            const digits = unitEl.querySelectorAll(".countdown-digit");
            const valStr = current[unit];
            digits.forEach((digitEl, i) => {
                setDigitValue(digitEl, valStr[i] || "0");
            });
        });
    }

    function animateDigit(digitEl, oldChar, newChar) {
        if (prefersReducedMotion || oldChar === newChar) {
            setDigitValue(digitEl, newChar);
            return;
        }

        digitEl.classList.add("countdown-digit--animating");
        digitEl.innerHTML = `
            <span class="countdown-digit__value countdown-digit__value--out">${oldChar}</span>
            <span class="countdown-digit__value countdown-digit__value--in">${newChar}</span>
        `;

        window.setTimeout(() => {
            setDigitValue(digitEl, newChar);
        }, DIGIT_ANIMATION_MS);
    }

    function updateDigitGroup(unit, oldStr, newStr) {
        const unitEl = root.querySelector(`[data-unit="${unit}"]`);
        if (!unitEl) return;

        const digits = unitEl.querySelectorAll(".countdown-digit");

        [...newStr].forEach((newChar, i) => {
            const oldChar = oldStr ? oldStr[i] : newChar;
            if (oldChar !== newChar && digits[i]) {
                animateDigit(digits[i], oldChar, newChar);
            }
        });
    }

    function updateAriaLabel(current) {
        const totalMinutes = Math.floor(current.diff / 60000);
        if (totalMinutes === lastAriaMinute) return;
        lastAriaMinute = totalMinutes;

        const daysNum = parseInt(current.days, 10);
        const hoursNum = parseInt(current.hours, 10);
        const minutesNum = parseInt(current.minutes, 10);
        const secondsNum = parseInt(current.seconds, 10);

        root.setAttribute(
            "aria-label",
            `Faltam ${daysNum} dias, ${hoursNum} horas, ${minutesNum} minutos e ${secondsNum} segundos para a estreia`
        );
    }

    function showEndedState() {
        root.innerHTML =
            '<p class="countdown__ended">Já estreou!</p>';
        root.setAttribute("aria-label", "O filme já estreou nos cinemas");
    }

    function tick() {
        const current = getTimeParts(targetDate);

        if (current.diff <= 0) {
            clearInterval(timerId);
            showEndedState();
            return;
        }

        if (previousValues) {
            updateDigitGroup("days", previousValues.days, current.days);
            updateDigitGroup("hours", previousValues.hours, current.hours);
            updateDigitGroup("minutes", previousValues.minutes, current.minutes);
            updateDigitGroup("seconds", previousValues.seconds, current.seconds);
        } else {
            initDigits(current);
        }

        previousValues = current;
        updateAriaLabel(current);
    }

    tick();
    timerId = setInterval(tick, 1000);
}

function initTrailersCarousel() {
    const section = document.getElementById("trailers");
    if (!section) return;

    const carousel = section.querySelector(".trailers-section__carousel");
    const track = section.querySelector(".trailers-section__track");
    const slides = [...section.querySelectorAll(".trailers-section__slide")];
    const prevBtn = section.querySelector(".trailers-section__arrow--prev");
    const nextBtn = section.querySelector(".trailers-section__arrow--next");
    const dots = [...section.querySelectorAll(".trailers-section__dot")];
    const liveRegion = section.querySelector("#trailers-carousel-live");

    if (!carousel || !track || slides.length === 0) return;

    let currentIndex = 0;
    const total = slides.length;

    const loadIframe = (slide) => {
        const iframe = slide.querySelector("iframe");
        if (!iframe) return;

        const embedUrl = iframe.getAttribute("data-src");
        if (embedUrl && !iframe.getAttribute("src")) {
            iframe.src = embedUrl;
        }
    };

    const unloadIframe = (slide) => {
        const iframe = slide.querySelector("iframe");
        if (!iframe || !iframe.getAttribute("src")) return;

        iframe.removeAttribute("src");
    };

    const announceSlide = (index) => {
        if (!liveRegion) return;

        const iframe = slides[index].querySelector("iframe");
        const title = iframe?.getAttribute("title") || `Trailer ${index + 1}`;
        liveRegion.textContent = `Trailer ${index + 1} de ${total}: ${title}`;
    };

    const updateCarousel = () => {
        track.style.transform = `translate3d(-${currentIndex * 100}%, 0, 0)`;

        slides.forEach((slide, index) => {
            const isActive = index === currentIndex;
            slide.setAttribute("aria-hidden", isActive ? "false" : "true");
            slide.setAttribute("aria-label", `${index + 1} de ${total}`);
        });

        dots.forEach((dot, index) => {
            const isActive = index === currentIndex;
            dot.classList.toggle("is-active", isActive);
            dot.setAttribute("aria-selected", isActive ? "true" : "false");
        });

        slides.forEach((slide, index) => {
            if (index === currentIndex) {
                loadIframe(slide);
                return;
            }

            unloadIframe(slide);
        });

        if (prevBtn) prevBtn.disabled = currentIndex === 0;
        if (nextBtn) nextBtn.disabled = currentIndex === total - 1;

        announceSlide(currentIndex);
    };

    const goToSlide = (index) => {
        const nextIndex = Math.max(0, Math.min(total - 1, index));
        if (nextIndex === currentIndex) return;

        currentIndex = nextIndex;
        updateCarousel();
    };

    prevBtn?.addEventListener("click", () => {
        goToSlide(currentIndex - 1);
    });

    nextBtn?.addEventListener("click", () => {
        goToSlide(currentIndex + 1);
    });

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            goToSlide(index);
        });
    });

    carousel.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") {
            event.preventDefault();
            goToSlide(currentIndex - 1);
        }

        if (event.key === "ArrowRight") {
            event.preventDefault();
            goToSlide(currentIndex + 1);
        }
    });

    updateCarousel();
}

document.addEventListener("DOMContentLoaded", () => {
    initFloatingNav();
    initStarfield();
    initHeroScrollAnimations();
    initHeroTrailerCta();
    initPersonagensBg();
    initCountdown();
    initTrailersCarousel();
});
