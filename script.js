// -------------------- 1. PROJECTS DATA --------------------
const projectsData = [
    {
        id: 'sewa',
        title: 'Project Sewa',
        category: 'Food & Clothing Drives',
        shortDesc: 'Providing nutritious meals and essential clothing to underprivileged families and daily-wage communities.',
        impact: 'Regular volunteer-led meal distributions and seasonal clothing drives ensuring dignity and nourishment for thousands of families across India.',
        image: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80',
        fallback: 'https://placehold.co/800x500/102A22/FAF6F0?text=Project+Sewa'
    },
    {
        id: 'bachpanshala',
        title: 'Project BachpanShala',
        category: 'Child Education',
        shortDesc: 'Bridging learning gaps with free schooling support, mentorship, books, and stationery for underserved children.',
        impact: 'Empowering first-generation learners with weekend classrooms, school kits, and personal mentorship to keep every child in school.',
        image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80',
        fallback: 'https://placehold.co/800x500/193D32/FAF6F0?text=Project+BachpanShala'
    },
    {
        id: 'jeev',
        title: 'Project Jeev',
        category: 'Stray Animal Care',
        shortDesc: 'Daily feeding drives, medical aid, rescue support, and compassion campaigns for street dogs and stray animals.',
        impact: 'Building safer, kinder neighborhoods by providing regular meals, first-aid, and awareness for voiceless street animals.',
        image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=800&q=80',
        fallback: 'https://placehold.co/800x500/D95B38/FAF6F0?text=Project+Jeev'
    },
    {
        id: 'udaan',
        title: 'Project Udaan',
        category: 'Women Empowerment',
        shortDesc: 'Skill-building workshops, vocational training, and financial literacy helping women achieve independence.',
        impact: 'Equipping women with practical craft, entrepreneurship, and financial skills so they can lead self-reliant lives.',
        image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80',
        fallback: 'https://placehold.co/800x500/102A22/FAF6F0?text=Project+Udaan'
    },
    {
        id: 'prakriti',
        title: 'Project Prakriti',
        category: 'Environment & Sustainability',
        shortDesc: 'Over 20,000+ saplings planted, cleanliness drives, and green awareness campaigns across India.',
        impact: 'Restoring urban and rural green cover through community plantation drives, plastic-free pledges, and water conservation.',
        image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
        fallback: 'https://placehold.co/800x500/193D32/FAF6F0?text=Project+Prakriti'
    },
    {
        id: 'vikas',
        title: 'Project Vikas',
        category: 'Youth & Internships',
        shortDesc: 'Empowering students and young changemakers through structured internships, leadership, and employability skills.',
        impact: 'Channeling student talent into social impact while building real-world portfolios in tech, content, outreach, and leadership.',
        image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80',
        fallback: 'https://placehold.co/800x500/D95B38/FAF6F0?text=Project+Vikas'
    }
];

// -------------------- 2. RENDER 3D TILT PROJECT CARDS --------------------
const projectsGrid = document.getElementById('projects-grid');

projectsData.forEach((proj, index) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'tilt-perspective reveal';
    wrapper.style.transitionDelay = `${index * 70}ms`;

    wrapper.innerHTML = `
                <article class="tilt-card bg-cream border-2 border-forest rounded-2xl overflow-hidden shadow-[8px_8px_0_#102A22] flex flex-col h-full" data-project-id="${proj.id}">
                    <div class="tilt-glare"></div>

                    <!-- Card Image -->
                    <div class="relative h-52 bg-forest overflow-hidden">
                        <img src="${proj.image}" alt="${proj.title}" onerror="this.src='${proj.fallback}'"
                             class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">
                        <div class="absolute inset-0 bg-gradient-to-t from-forest/70 via-transparent to-transparent"></div>
                        <span class="pop-z-50 absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-cream border border-forest text-forest text-xs font-bold shadow-md">
                            ${proj.category}
                        </span>
                    </div>

                    <!-- Card Body with 3D Z-Pop Elements -->
                    <div class="p-6 flex-1 flex flex-col justify-between" style="transform-style: preserve-3d;">
                        <div style="transform-style: preserve-3d;">
                            <h3 class="pop-z-35 font-serif font-bold text-2xl text-forest mb-2.5">${proj.title}</h3>
                            <p class="pop-z-20 text-charcoal/75 text-sm leading-relaxed mb-6">${proj.shortDesc}</p>
                        </div>

                        <div class="pop-z-50 pt-4 border-t border-forest/10 flex items-center justify-between">
                            <span class="text-xs font-bold uppercase tracking-wider text-terracotta">Explore Impact</span>
                            <span class="w-9 h-9 rounded-full bg-forest text-marigold flex items-center justify-center shadow-md">
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5">
                                    <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"/>
                                </svg>
                            </span>
                        </div>
                    </div>
                </article>
            `;
    projectsGrid.appendChild(wrapper);
});

// -------------------- 3. TRUE 3D MOUSE-TRACKING TILT ENGINE --------------------
const tiltCards = document.querySelectorAll('.tilt-card');

tiltCards.forEach(card => {
    const glare = card.querySelector('.tilt-glare');

    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        // Calculate smooth 3D rotation angles (max 12deg)
        const rotateX = ((y - centerY) / centerY) * -11;
        const rotateY = ((x - centerX) / centerX) * 11;

        card.classList.add('is-tilting');
        card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

        // Update specular glare position
        const mx = (x / rect.width) * 100;
        const my = (y / rect.height) * 100;
        glare.style.setProperty('--mx', `${mx}%`);
        glare.style.setProperty('--my', `${my}%`);
    });

    card.addEventListener('mouseleave', () => {
        card.classList.remove('is-tilting');
        card.style.transform = 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });

    // Open Project Modal on click
    card.addEventListener('click', () => {
        const projId = card.getAttribute('data-project-id');
        openProjectModal(projId);
    });
});

// -------------------- 4. 3D HERO MOUSE PARALLAX --------------------
const heroSection = document.getElementById('home');
const heroLayers = document.querySelectorAll('.hero-layer');

heroSection.addEventListener('mousemove', (e) => {
    if (window.innerWidth < 1024) return;
    const rect = heroSection.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;

    heroLayers.forEach(layer => {
        const depth = parseFloat(layer.getAttribute('data-depth')) || 20;
        const moveX = relX * depth;
        const moveY = relY * depth;
        layer.style.transform = `translate3d(${moveX}px, ${moveY}px, 0)`;
    });
});

heroSection.addEventListener('mouseleave', () => {
    heroLayers.forEach(layer => {
        layer.style.transform = 'translate3d(0, 0, 0)';
    });
});

// -------------------- 5. INTERACTIVE 3D PROJECT MODAL --------------------
const modal = document.getElementById('project-modal');
const modalImg = document.getElementById('modal-img');
const modalCategory = document.getElementById('modal-category');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalImpact = document.getElementById('modal-impact');
const modalVolunteerBtn = document.getElementById('modal-volunteer-btn');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalDismissBtn = document.getElementById('modal-dismiss-btn');
let currentModalProjectTitle = '';

function openProjectModal(projId) {
    const proj = projectsData.find(p => p.id === projId);
    if (!proj) return;

    currentModalProjectTitle = proj.title;
    modalImg.src = proj.image;
    modalImg.onerror = () => { modalImg.src = proj.fallback; };
    modalCategory.textContent = proj.category;
    modalTitle.textContent = proj.title;
    modalDesc.textContent = proj.shortDesc;
    modalImpact.textContent = proj.impact;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

modalCloseBtn.addEventListener('click', closeProjectModal);
modalDismissBtn.addEventListener('click', closeProjectModal);
modal.addEventListener('click', (e) => {
    if (e.target === modal) closeProjectModal();
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) closeProjectModal();
});

// Pre-select project in Join Us form & smooth scroll
modalVolunteerBtn.addEventListener('click', () => {
    const projectSelect = document.getElementById('preferredProject');
    projectSelect.value = currentModalProjectTitle;
    closeProjectModal();
    document.getElementById('join').scrollIntoView({ behavior: 'smooth' });
    document.getElementById('name').focus();
});

// -------------------- 6. INTERSECTION OBSERVER: REVEAL & COUNT-UP --------------------
const revealElements = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

revealElements.forEach(el => revealObserver.observe(el));

// Animated Count-up Numbers
const counters = document.querySelectorAll('.count-up');
let countersStarted = false;

const impactObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !countersStarted) {
            countersStarted = true;
            counters.forEach(counter => {
                const target = parseInt(counter.getAttribute('data-target'), 10);
                const suffix = counter.getAttribute('data-suffix') || '';
                const duration = 1600;
                const startTime = performance.now();

                function updateCount(now) {
                    const elapsed = now - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3);
                    const current = Math.floor(eased * target);
                    counter.textContent = current.toLocaleString('en-IN') + suffix;
                    if (progress < 1) {
                        requestAnimationFrame(updateCount);
                    } else {
                        counter.textContent = target.toLocaleString('en-IN') + suffix;
                    }
                }
                requestAnimationFrame(updateCount);
            });
        }
    });
}, { threshold: 0.25 });

const impactSection = document.getElementById('impact');
if (impactSection) impactObserver.observe(impactSection);

// -------------------- 7. ROLE TABS & JOIN FORM --------------------
const roleTabs = document.querySelectorAll('.role-tab');
const roleInput = document.getElementById('roleInput');
const selectedRoleBadge = document.getElementById('selected-role-badge');

roleTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        roleTabs.forEach(t => {
            t.classList.remove('border-marigold', 'bg-forest-mid');
            t.classList.add('border-cream/15', 'bg-forest');
            t.querySelector('div:first-child').classList.remove('text-marigold');
            t.querySelector('div:first-child').classList.add('text-cream');
        });
        tab.classList.remove('border-cream/15', 'bg-forest');
        tab.classList.add('border-marigold', 'bg-forest-mid');
        tab.querySelector('div:first-child').classList.remove('text-cream');
        tab.querySelector('div:first-child').classList.add('text-marigold');

        const role = tab.getAttribute('data-role');
        roleInput.value = role;
        selectedRoleBadge.textContent = role;
    });
});

// Public Google Apps Script Web App URL (keeps Drive File ID and account details private on Google's side).
const DRIVE_WEBHOOK_URL = 'https://script.google.com/macros/s/AKfycbyjAJUuQG0koJUo493pO6l4UD80QXFnxwkAYmGkb_WigD9IRBOSvRJ1VB3GwzmKec3v3g/exec';

        const joinForm = document.getElementById('join-form');
        const joinSubmitBtn = document.getElementById('join-submit-btn');
        const formConfirmation = document.getElementById('form-confirmation');
        const confirmationText = document.getElementById('confirmation-text');

        function maskMobile(mobile) {
            const clean = String(mobile || '').replace(/\s+/g, '');
            const maskLen = Math.min(5, clean.length);
            return 'x'.repeat(maskLen) + clean.slice(maskLen);
        }

        function maskEmail(email) {
            const trimmed = String(email || '').trim();
            const atIndex = trimmed.indexOf('@');
            if (atIndex === -1) return 'xxxxx';
            return `xxxxx${trimmed.slice(atIndex)}`;
        }

        joinForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const name = document.getElementById('name').value.trim();
            const mobile = document.getElementById('mobile').value.trim();
            const email = document.getElementById('email').value.trim();
            const city = document.getElementById('city').value.trim();
            const preferredProject = document.getElementById('preferredProject').value;
            const message = document.getElementById('message').value.trim();
            const role = roleInput.value;

            const payload = {
                role,
                name,
                mobile: maskMobile(mobile),
                email: maskEmail(email),
                city,
                preferredProject,
                message
            };

            const originalBtnText = joinSubmitBtn ? joinSubmitBtn.textContent : '';
            if (joinSubmitBtn) {
                joinSubmitBtn.disabled = true;
                joinSubmitBtn.textContent = 'Submitting...';
            }

            try {
                if (DRIVE_WEBHOOK_URL) {
                    await fetch(DRIVE_WEBHOOK_URL, {
                        method: 'POST',
                        mode: 'no-cors',
                        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                        body: JSON.stringify(payload)
                    });
                }

                confirmationText.textContent = `Thank you, ${name} (${city})! Your request as "${role}" for ${preferredProject} has been noted. Our #InAmigos team will connect with you shortly.`;
                formConfirmation.classList.remove('hidden');
                joinForm.reset();
                roleInput.value = role;
            } catch {
                confirmationText.textContent = `Thank you, ${name} (${city})! Could not reach the server right now—please try again or email support@inamigosfoundation.org.in.`;
                formConfirmation.classList.remove('hidden');
            } finally {
                if (joinSubmitBtn) {
                    joinSubmitBtn.disabled = false;
                    joinSubmitBtn.textContent = originalBtnText;
                }
            }
        });

    // -------------------- 8. MOBILE MENU TOGGLE --------------------
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const iconOpen = document.getElementById('icon-open');
    const iconClose = document.getElementById('icon-close');

    function toggleMobileNav() {
        mobileMenu.classList.toggle('hidden');
        iconOpen.classList.toggle('hidden');
        iconClose.classList.toggle('hidden');
    }

    mobileMenuBtn.addEventListener('click', toggleMobileNav);
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (!mobileMenu.classList.contains('hidden')) toggleMobileNav();
        });
    });

    // A restrained reading progress indicator.
    const progressBar = document.getElementById('progress');
    let progressQueued = false;
    function updateReadingProgress() {
        progressQueued = false;
        const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
        progressBar.style.transform = `scaleX(${progress})`;
    }
    window.addEventListener('scroll', () => {
        if (!progressQueued) {
            progressQueued = true;
            window.requestAnimationFrame(updateReadingProgress);
        }
    }, { passive: true });
    updateReadingProgress();
