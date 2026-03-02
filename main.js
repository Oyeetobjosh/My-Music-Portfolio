function hidePreloader() {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500); 
    }
}

window.addEventListener('load', hidePreloader);
// Safety fallback: Force hide after 2 seconds
setTimeout(hidePreloader, 2000);

document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');
    const links = document.querySelectorAll('.mobile-link');

    if (btn && menu) {
        btn.addEventListener('click', () => {
            menu.classList.toggle('hidden');
        });

        // Close menu when clicking a link
        links.forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.add('hidden');
            });
        });
    }

    // Update Year
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // Contact Form Handling (Demo)
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('contact-name').value;
            const email = document.getElementById('contact-email').value;
            const service = document.getElementById('contact-service').value;
            const message = document.getElementById('contact-message').value;

            const subject = `Project Inquiry: ${service}`;
            const body = `Name: ${name}\nEmail: ${email}\nService: ${service}\n\nMessage:\n${message}`;
            window.location.href = `mailto:oyeetobjosh@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

            const submitBtn = contactForm.querySelector('button');
            const originalText = submitBtn.innerText;

            submitBtn.innerText = 'Opening Email...';
            submitBtn.classList.remove('bg-theme-tan');
            submitBtn.classList.add('bg-green-600');

            setTimeout(() => {
                submitBtn.innerText = originalText;
                submitBtn.classList.add('bg-theme-tan');
                submitBtn.classList.remove('bg-green-600');
                contactForm.reset();
            }, 3000);
        });
    }

    // Portfolio Play Buttons (Real Audio Player)
    let currentAudio = null;
    let currentBtn = null;
    
    const playBtns = document.querySelectorAll('#portfolio button');
    
    playBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Encode the URL to handle spaces in filenames (e.g. "David Ft Peter.mp3")
            const audioSrc = encodeURI(this.getAttribute('data-audio'));
            
            // Icons
            const playIcon = '<svg class="w-5 h-5 ml-1" fill="currentColor" viewBox="0 0 20 20"><path d="M6.3 2.841A1.5 1.5 0 004 4.11V15.89a1.5 1.5 0 002.3 1.269l9.344-5.89a1.5 1.5 0 000-2.538L6.3 2.84z"></path></svg>';
            const pauseIcon = '<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z" clip-rule="evenodd"></path></svg>';

            if (currentAudio && currentBtn === this) {
                // Clicked the same button: Toggle Play/Pause
                if (currentAudio.paused) {
                    currentAudio.play();
                    this.innerHTML = pauseIcon;
                } else {
                    currentAudio.pause();
                    this.innerHTML = playIcon;
                }
            } else {
                // Clicked a new button: Stop old, start new
                if (currentAudio) {
                    currentAudio.pause();
                    if (currentBtn) currentBtn.innerHTML = playIcon;
                }
                
                currentAudio = new Audio(audioSrc);
                currentBtn = this;
                
                currentAudio.play().catch(e => {
                    console.error(e);
                    alert(`Could not play: ${decodeURI(audioSrc)}\n\nPossible reasons:\n1. The 'audio' folder is missing.\n2. The file name is spelled differently.\n3. Double extension (e.g. song.mp3.mp3).`);
                });
                this.innerHTML = pauseIcon;
                
                // Reset icon when audio finishes
                currentAudio.onended = () => {
                    this.innerHTML = playIcon;
                    currentAudio = null;
                    currentBtn = null;
                };
            }
        });
    });

    // Scroll to Top Button Logic
    const scrollTopBtn = document.getElementById('scroll-to-top');
    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                scrollTopBtn.classList.remove('hidden');
            } else {
                scrollTopBtn.classList.add('hidden');
            }
        });

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Initialize Swiper for Process Section
    if (document.querySelector('.process-swiper')) {
        new Swiper('.process-swiper', {
            effect: 'coverflow',
            grabCursor: true,
            centeredSlides: true,
            slidesPerView: 'auto',
            observer: true,
            observeParents: true,
            coverflowEffect: {
                rotate: 50,
                stretch: 0,
                depth: 100,
                modifier: 1,
                slideShadows: true,
            },
            loop: true,
            autoplay: {
                delay: 3000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
        });
    }

    // Initialize Profile Card 3D Tilt
    initProfileCard();

    // Initialize Gooey Nav
    initGooeyNav();
});

function initGooeyNav() {
    const container = document.querySelector('.gooey-nav-container');
    const navList = document.getElementById('gooey-nav-list');
    const filterEffect = document.querySelector('.effect.filter');
    const textEffect = document.querySelector('.effect.text');

    if (!container || !navList || !filterEffect || !textEffect) return;

    const items = navList.querySelectorAll('li');
    const particleCount = 15;
    const particleDistances = [90, 10];
    const particleR = 100;
    const animationTime = 600;
    const timeVariance = 300;
    const colors = [1, 2, 3, 1, 2, 3, 1, 4]; // Corresponds to CSS vars --color-1, etc.

    const noise = (n = 1) => n / 2 - Math.random() * n;

    const getXY = (distance, pointIndex, totalPoints) => {
        const angle = ((360 + noise(8)) / totalPoints) * pointIndex * (Math.PI / 180);
        return [distance * Math.cos(angle), distance * Math.sin(angle)];
    };

    const createParticle = (i, t, d, r) => {
        let rotate = noise(r / 10);
        return {
            start: getXY(d[0], particleCount - i, particleCount),
            end: getXY(d[1] + noise(7), particleCount - i, particleCount),
            time: t,
            scale: 1 + noise(0.2),
            color: colors[Math.floor(Math.random() * colors.length)],
            rotate: rotate > 0 ? (rotate + r / 20) * 10 : (rotate - r / 20) * 10
        };
    };

    const makeParticles = (element) => {
        const d = particleDistances;
        const r = particleR;
        const bubbleTime = animationTime * 2 + timeVariance;
        element.style.setProperty('--time', `${bubbleTime}ms`);

        for (let i = 0; i < particleCount; i++) {
            const t = animationTime * 2 + noise(timeVariance * 2);
            const p = createParticle(i, t, d, r);
            element.classList.remove('active');

            setTimeout(() => {
                const particle = document.createElement('span');
                const point = document.createElement('span');
                particle.classList.add('particle');
                particle.style.setProperty('--start-x', `${p.start[0]}px`);
                particle.style.setProperty('--start-y', `${p.start[1]}px`);
                particle.style.setProperty('--end-x', `${p.end[0]}px`);
                particle.style.setProperty('--end-y', `${p.end[1]}px`);
                particle.style.setProperty('--time', `${p.time}ms`);
                particle.style.setProperty('--scale', `${p.scale}`);
                particle.style.setProperty('--color', `var(--color-${p.color}, white)`);
                particle.style.setProperty('--rotate', `${p.rotate}deg`);

                point.classList.add('point');
                particle.appendChild(point);
                element.appendChild(particle);
                
                requestAnimationFrame(() => {
                    element.classList.add('active');
                });

                setTimeout(() => {
                    try {
                        if(particle.parentNode === element) element.removeChild(particle);
                    } catch (e) { /* ignore */ }
                }, t);
            }, 30);
        }
    };

    const updateEffectPosition = (element) => {
        const containerRect = container.getBoundingClientRect();
        const pos = element.getBoundingClientRect();

        const styles = {
            left: `${pos.x - containerRect.x}px`,
            top: `${pos.y - containerRect.y}px`,
            width: `${pos.width}px`,
            height: `${pos.height}px`
        };

        Object.assign(filterEffect.style, styles);
        Object.assign(textEffect.style, styles);
        textEffect.textContent = element.textContent;
    };

    // Event Listeners
    items.forEach((item, index) => {
        item.addEventListener('click', (e) => {
            items.forEach(li => li.classList.remove('active'));
            item.classList.add('active');
            
            updateEffectPosition(item);
            textEffect.classList.add('active');
            makeParticles(filterEffect);
        });
    });

    // Initial Position
    const activeItem = navList.querySelector('.active') || items[0];
    if (activeItem) {
        // Small delay to ensure layout is ready
        setTimeout(() => {
            updateEffectPosition(activeItem);
            textEffect.classList.add('active');
        }, 100);
    }

    // Handle Resize
    window.addEventListener('resize', () => {
        const currentActive = navList.querySelector('.active');
        if (currentActive) updateEffectPosition(currentActive);
    });
}

function initProfileCard() {
    const wrapper = document.querySelector('.pc-card-wrapper');
    const shell = document.querySelector('.pc-card-shell');
    
    if (!wrapper || !shell) return;

    // Update handle text
    const handle = wrapper.querySelector('.pc-handle');
    if (handle) {
        handle.textContent = '@tobjosh';
    }

    const ANIMATION_CONFIG = {
        INITIAL_DURATION: 1200,
        INITIAL_X_OFFSET: 70,
        INITIAL_Y_OFFSET: 60,
        DEVICE_BETA_OFFSET: 20,
        ENTER_TRANSITION_MS: 180
    };

    const clamp = (v, min = 0, max = 100) => Math.min(Math.max(v, min), max);
    const round = (v, precision = 3) => parseFloat(v.toFixed(precision));
    const adjust = (v, fMin, fMax, tMin, tMax) => round(tMin + ((tMax - tMin) * (v - fMin)) / (fMax - fMin));

    let enterTimer = null;
    let leaveRaf = null;

    // Tilt Engine
    const tiltEngine = (() => {
        let rafId = null;
        let running = false;
        let lastTs = 0;
        let currentX = 0;
        let currentY = 0;
        let targetX = 0;
        let targetY = 0;
        const DEFAULT_TAU = 0.14;
        const INITIAL_TAU = 0.6;
        let initialUntil = 0;

        const setVarsFromXY = (x, y) => {
            const width = shell.clientWidth || 1;
            const height = shell.clientHeight || 1;

            const percentX = clamp((100 / width) * x);
            const percentY = clamp((100 / height) * y);

            const centerX = percentX - 50;
            const centerY = percentY - 50;

            const properties = {
                '--pointer-x': `${percentX}%`,
                '--pointer-y': `${percentY}%`,
                '--background-x': `${adjust(percentX, 0, 100, 35, 65)}%`,
                '--background-y': `${adjust(percentY, 0, 100, 35, 65)}%`,
                '--pointer-from-center': `${clamp(Math.hypot(percentY - 50, percentX - 50) / 50, 0, 1)}`,
                '--pointer-from-top': `${percentY / 100}`,
                '--pointer-from-left': `${percentX / 100}`,
                '--rotate-x': `${round(-(centerX / 12))}deg`,
                '--rotate-y': `${round(centerY / 12)}deg`
            };

            for (const [k, v] of Object.entries(properties)) {
                wrapper.style.setProperty(k, v);
            }
        };

        const step = (ts) => {
            if (!running) return;
            if (lastTs === 0) lastTs = ts;
            const dt = (ts - lastTs) / 1000;
            lastTs = ts;

            const tau = ts < initialUntil ? INITIAL_TAU : DEFAULT_TAU;
            const k = 1 - Math.exp(-dt / tau);

            currentX += (targetX - currentX) * k;
            currentY += (targetY - currentY) * k;

            setVarsFromXY(currentX, currentY);

            const stillFar = Math.abs(targetX - currentX) > 0.05 || Math.abs(targetY - currentY) > 0.05;

            if (stillFar || document.hasFocus()) {
                rafId = requestAnimationFrame(step);
            } else {
                running = false;
                lastTs = 0;
                if (rafId) {
                    cancelAnimationFrame(rafId);
                    rafId = null;
                }
            }
        };

        const start = () => {
            if (running) return;
            running = true;
            lastTs = 0;
            rafId = requestAnimationFrame(step);
        };

        return {
            setImmediate(x, y) {
                currentX = x;
                currentY = y;
                setVarsFromXY(currentX, currentY);
            },
            setTarget(x, y) {
                targetX = x;
                targetY = y;
                start();
            },
            toCenter() {
                this.setTarget(shell.clientWidth / 2, shell.clientHeight / 2);
            },
            beginInitial(durationMs) {
                initialUntil = performance.now() + durationMs;
                start();
            },
            getCurrent() {
                return { x: currentX, y: currentY, tx: targetX, ty: targetY };
            },
            cancel() {
                if (rafId) cancelAnimationFrame(rafId);
                rafId = null;
                running = false;
                lastTs = 0;
            }
        };
    })();

    const getOffsets = (evt, el) => {
        const rect = el.getBoundingClientRect();
        return { x: evt.clientX - rect.left, y: evt.clientY - rect.top };
    };

    // Event Handlers
    shell.addEventListener('pointerenter', (event) => {
        shell.classList.add('active', 'entering');
        if (enterTimer) clearTimeout(enterTimer);
        enterTimer = setTimeout(() => {
            shell.classList.remove('entering');
        }, ANIMATION_CONFIG.ENTER_TRANSITION_MS);

        const { x, y } = getOffsets(event, shell);
        tiltEngine.setTarget(x, y);
    });

    shell.addEventListener('pointermove', (event) => {
        const { x, y } = getOffsets(event, shell);
        tiltEngine.setTarget(x, y);
    });

    shell.addEventListener('pointerleave', () => {
        tiltEngine.toCenter();
        
        const checkSettle = () => {
            const { x, y, tx, ty } = tiltEngine.getCurrent();
            const settled = Math.hypot(tx - x, ty - y) < 0.6;
            if (settled) {
                shell.classList.remove('active');
                leaveRaf = null;
            } else {
                leaveRaf = requestAnimationFrame(checkSettle);
            }
        };
        if (leaveRaf) cancelAnimationFrame(leaveRaf);
        leaveRaf = requestAnimationFrame(checkSettle);
    });

    // Initial Animation
    const initialX = (shell.clientWidth || 0) - ANIMATION_CONFIG.INITIAL_X_OFFSET;
    const initialY = ANIMATION_CONFIG.INITIAL_Y_OFFSET;
    tiltEngine.setImmediate(initialX, initialY);
    tiltEngine.toCenter();
    tiltEngine.beginInitial(ANIMATION_CONFIG.INITIAL_DURATION);
    
    // Contact Button Click
    const contactBtn = wrapper.querySelector('.pc-contact-btn');
    if(contactBtn) {
        contactBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const contactSection = document.querySelector('#contact');
            if(contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
        });
    }
}

// Initialize Dock Animation
document.addEventListener('DOMContentLoaded', () => {
    const dock = document.querySelector('.dock-container');
    const items = document.querySelectorAll('.dock-item');
    
    if (!dock || !items.length) return;

    const maxScale = 1.5; // Maximum magnification
    const range = 150;    // Distance of effect

    dock.addEventListener('mousemove', (e) => {
        const mouseX = e.clientX;
        
        items.forEach(item => {
            const rect = item.getBoundingClientRect();
            const itemCenterX = rect.left + rect.width / 2;
            const distance = Math.abs(mouseX - itemCenterX);
            
            let scale = 1;
            if (distance < range) {
                // Calculate scale based on distance (Gaussian-like curve)
                const scaleAmount = Math.cos((distance / range) * (Math.PI / 2));
                scale = 1 + (scaleAmount * (maxScale - 1));
            }
            
            // Apply scale
            item.style.transform = `scale(${scale}) translateY(-${(scale - 1) * 10}px)`; 
        });
    });

    dock.addEventListener('mouseleave', () => {
        items.forEach(item => {
            item.style.transform = 'scale(1) translateY(0)';
        });
    });
});