/* ═══════════════════════════════════════════════════════════
   AI FRONTIERS — JavaScript Engine
   Interactive behaviors, animations, and particle effects
   ═══════════════════════════════════════════════════════════ */

(function () {
    'use strict';

    /* ── Preloader ── */
    window.addEventListener('load', () => {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            setTimeout(() => {
                preloader.classList.add('hidden');
                document.body.style.overflow = '';
                initCounters();
                initReveal();
                initParticles();
                initPerformanceBars();
            }, 800);
        }
    });

    document.body.style.overflow = 'hidden';


    /* ── Navbar scroll behaviour ── */
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const current = window.scrollY;
        if (navbar) {
            if (current > 60) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
        lastScroll = current;
    }, { passive: true });


    /* ── Mobile nav toggle ── */
    const navToggle = document.querySelector('.nav-toggle');
    const navLinks = document.querySelector('.nav-links');
    const navActions = document.querySelector('.nav-actions');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navLinks && navLinks.classList.toggle('open');
            navActions && navActions.classList.toggle('open');
        });
    }

    // Close mobile nav on link click
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks && navLinks.classList.remove('open');
            navActions && navActions.classList.remove('open');
        });
    });


    /* ── Smooth scroll for anchor links ── */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const offset = navbar ? navbar.offsetHeight : 0;
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });


    /* ── Metric counter animation ── */
    function initCounters() {
        const counters = document.querySelectorAll('.metric-value');
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'), 10);
            if (isNaN(target)) return;

            const duration = 2000;
            const steps = 60;
            const increment = target / steps;
            let current = 0;
            let step = 0;

            const timer = setInterval(() => {
                step++;
                // Ease-out curve
                const progress = step / steps;
                const eased = 1 - Math.pow(1 - progress, 3);
                current = Math.round(target * eased);
                counter.textContent = current;
                if (step >= steps) {
                    counter.textContent = target;
                    clearInterval(timer);
                }
            }, duration / steps);
        });
    }


    /* ── Hero particle animation ── */
    function initParticles() {
        const container = document.getElementById('heroParticles');
        if (!container) return;

        const particleCount = 40;

        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            const size = Math.random() * 4 + 1;
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            const duration = Math.random() * 20 + 15;
            const delay = Math.random() * 10;
            const opacity = Math.random() * 0.4 + 0.05;

            particle.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: ${Math.random() > 0.5 ? 'rgba(37,99,235,' + opacity + ')' : 'rgba(6,182,212,' + opacity + ')'};
                border-radius: 50%;
                left: ${x}%;
                top: ${y}%;
                animation: float-particle ${duration}s ease-in-out ${delay}s infinite;
                pointer-events: none;
            `;
            container.appendChild(particle);
        }

        // Add keyframes for particle float
        if (!document.getElementById('particle-keyframes')) {
            const style = document.createElement('style');
            style.id = 'particle-keyframes';
            style.textContent = `
                @keyframes float-particle {
                    0%, 100% {
                        transform: translate(0, 0) scale(1);
                        opacity: 0.3;
                    }
                    25% {
                        transform: translate(${randomRange(-40, 40)}px, ${randomRange(-60, 60)}px) scale(1.2);
                        opacity: 0.6;
                    }
                    50% {
                        transform: translate(${randomRange(-30, 30)}px, ${randomRange(-80, -20)}px) scale(0.8);
                        opacity: 0.4;
                    }
                    75% {
                        transform: translate(${randomRange(-50, 50)}px, ${randomRange(-40, 40)}px) scale(1.1);
                        opacity: 0.5;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    function randomRange(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }


    /* ── Insight card filtering ── */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const insightCards = document.querySelectorAll('.insight-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active button
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            insightCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.classList.remove('hidden');
                    card.style.animation = 'fadeInUp 0.4s ease forwards';
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });


    /* ── Scroll-reveal with Intersection Observer ── */
    function initReveal() {
        const reveals = document.querySelectorAll('.reveal');
        if (!reveals.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -40px 0px'
        });

        reveals.forEach(el => observer.observe(el));
    }


    /* ── Performance bar fill animation ── */
    function initPerformanceBars() {
        const bars = document.querySelectorAll('.pm-fill');
        if (!bars.length) return;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const width = entry.target.getAttribute('data-width');
                    if (width) {
                        entry.target.style.width = width;
                    }
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        bars.forEach(bar => {
            bar.style.width = '0';
            observer.observe(bar);
        });
    }


    /* ── Glow cursor effect on navbar ── */
    document.addEventListener('mousemove', (e) => {
        document.documentElement.style.setProperty('--mouse-x', e.clientX + 'px');
        document.documentElement.style.setProperty('--mouse-y', e.clientY + 'px');
    });


    /* ── Active nav link highlight on scroll ── */
    const sections = document.querySelectorAll('.section[id]');
    const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navAnchors.forEach(a => {
            a.style.color = '';
            if (a.getAttribute('href') === '#' + current) {
                a.style.color = '#fff';
            }
        });
    }, { passive: true });

})();
