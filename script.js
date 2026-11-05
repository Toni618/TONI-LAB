import * as THREE from 'three';

/**
 * پیکربندی اصلی وب‌سایت (تنها محل تغییر متن‌ها و تنظیمات توسط کاربر)
 */
const CONFIG = {
    name: "دانیال کریمی",
    title: "متخصص هوش مصنوعی و یادگیری ماشین",
    heroBadge: "هوش مصنوعی & پردازش تصویر / NLP",
    // متن Hero (این را ویرایش کن)
    heroDescription: "طراح و توسعه‌دهنده مدلهای یادگیری عمیق، شبکه‌های مولد و سیستم‌های بینایی ماشین جهت حل مسائل پیچیده صنعتی.",
    // متن بخش درباره من (این را ویرایش کن)
    aboutText: "من دانیال کریمی هستم، پژوهشگر و مهندس هوش مصنوعی با تمرکز بر توسعه الگوریتم‌های یادگیری عمیق، پردازش زبان طبیعی (NLP) و بینایی ماشین. علاقه شدید من به پیاده‌سازی مدل‌های مدرن مانند Transformerها و شبکه‌های مولد (GANs) در محیط‌های عملیاتی واقعی است. همواره در تلاش برای بهینه‌سازی مدل‌ها (MLOps) جهت کارایی بالاتر در مقیاس صنعتی هستم.",

    // لیست مهارت‌ها به همراه درصد تسلط (این را ویرایش کن)
    skills: [
        { name: "Python", level: 95 },
        { name: "PyTorch", level: 90 },
        { name: "TensorFlow / Keras", level: 85 },
        { name: "Computer Vision (OpenCV)", level: 88 },
        { name: "NLP & Transformers", level: 82 },
        { name: "scikit-learn & Data Analysis", level: 92 },
        { name: "MLOps & Docker", level: 85 },
        { name: "Git & Linux", level: 85 }
    ],

    // لینک‌های شبکه اجتماعی و تماس (این را ویرایش کن)
    contact: {
        email: "danialmsj1@gmail.com",
        github: "https://github.com/toni618",
        linkedin: "https://linkedin.com/in/danial-karimi-ai"
    },

    // تنظیمات گیت‌هاب
    githubUsername: "toni618",
    excludedRepos: ["TONI-LAB", "toni618.github.io"],
    maxProjects: 12,
    showForks: false
};

// نقشه رنگی برای زبان‌های برنامه‌نویسی گیت‌هاب
const LANG_COLORS = {
    Python: "#3572A5",
    JavaScript: "#f1e05a",
    TypeScript: "#3178c6",
    Jupyter: "#DA5B0B",
    HTML: "#e34c26",
    CSS: "#563d7c",
    Shell: "#89e051"
};

// متغیرهای سراسری برای مدیریت پروژه‌ها
let fetchedProjects = [];

/* ==========================================================================
   ۱. مقداردهی اولیه متن‌های صفحه از روی CONFIG
   ========================================================================== */
function initializeContent() {
    document.getElementById('nav-brand-text').textContent = CONFIG.name;
    document.getElementById('hero-name').textContent = CONFIG.name;
    document.getElementById('hero-title').textContent = CONFIG.title;
    document.getElementById('hero-badge').textContent = CONFIG.heroBadge;
    document.getElementById('hero-description').textContent = CONFIG.heroDescription;
    document.getElementById('about-text').textContent = CONFIG.aboutText;
    document.getElementById('footer-text').textContent = `تمامی حقوق محفوظ است © ${CONFIG.name} (${new Date().getFullYear()})`;

    // رندر مهارت‌ها
    const skillsContainer = document.getElementById('skills-container');
    if (skillsContainer) {
        skillsContainer.innerHTML = '';
        CONFIG.skills.forEach(skill => {
            const card = document.createElement('div');
            card.className = 'glass-card skill-card';
            card.innerHTML = `
                <div class="skill-info">
                    <span>${escapeHTML(skill.name)}</span>
                    <span class="counter" data-target="${skill.level}">0%</span>
                </div>
                <div class="skill-bar-bg">
                    <div class="skill-bar-fill" data-progress="${skill.level}%"></div>
                </div>
            `;
            skillsContainer.appendChild(card);
        });
    }

    // رندر راه ارتباطی
    const contactContainer = document.getElementById('contact-links-container');
    if (contactContainer) {
        contactContainer.innerHTML = `
            <a href="mailto:${CONFIG.contact.email}" class="btn btn-secondary">ایمیل: ${escapeHTML(CONFIG.contact.email)}</a>
            <a href="${CONFIG.contact.github}" target="_blank" rel="noopener" class="btn btn-secondary">گیت‌هاب</a>
            <a href="${CONFIG.contact.linkedin}" target="_blank" rel="noopener" class="btn btn-secondary">لینکدین</a>
        `;
    }
}

// تابع کمکی امن‌سازی متون HTML
function escapeHTML(str) {
    if (!str) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

/* ==========================================================================
   ۲. پس‌زمینه سه‌بعدی شبکه عصبی (Three.js)
   ========================================================================== */
function initThreeJS() {
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 40;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(window.innerWidth, window.innerHeight);

    const isMobile = window.innerWidth < 768;
    const nodeCount = isMobile ? 40 : 90;
    const maxDistance = 15;

    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(nodeCount * 3);
    const velocities = [];

    for (let i = 0; i < nodeCount * 3; i += 3) {
        positions[i] = (Math.random() - 0.5) * 80;
        positions[i + 1] = (Math.random() - 0.5) * 80;
        positions[i + 2] = (Math.random() - 0.5) * 80;

        velocities.push({
            x: (Math.random() - 0.5) * 0.05,
            y: (Math.random() - 0.5) * 0.05,
            z: (Math.random() - 0.5) * 0.05
        });
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const pMaterial = new THREE.PointsMaterial({
        color: 0x00f0ff,
        size: isMobile ? 0.8 : 1.2,
        transparent: true,
        opacity: 0.8
    });

    const pointCloud = new THREE.Points(geometry, pMaterial);
    scene.add(pointCloud);

    const linesGeometry = new THREE.BufferGeometry();
    const linesMaterial = new THREE.LineBasicMaterial({
        color: 0xff007f,
        transparent: true,
        opacity: 0.25
    });

    const linesMesh = new THREE.LineSegments(linesGeometry, linesMaterial);
    scene.add(linesMesh);

    let mouseX = 0;
    let mouseY = 0;

    if (!prefersReducedMotion) {
        window.addEventListener('mousemove', (e) => {
            mouseX = (e.clientX / window.innerWidth - 0.5) * 0.5;
            mouseY = (e.clientY / window.innerHeight - 0.5) * 0.5;
        });
    }

    function animate() {
        requestAnimationFrame(animate);

        if (!prefersReducedMotion) {
            const pos = pointCloud.geometry.attributes.position.array;
            const linePositions = [];

            for (let i = 0; i < nodeCount; i++) {
                const i3 = i * 3;
                pos[i3] += velocities[i].x;
                pos[i3 + 1] += velocities[i].y;
                pos[i3 + 2] += velocities[i].z;

                if (Math.abs(pos[i3]) > 40) velocities[i].x *= -1;
                if (Math.abs(pos[i3 + 1]) > 40) velocities[i].y *= -1;
                if (Math.abs(pos[i3 + 2]) > 40) velocities[i].z *= -1;
            }

            for (let i = 0; i < nodeCount; i++) {
                for (let j = i + 1; j < nodeCount; j++) {
                    const dx = pos[i * 3] - pos[j * 3];
                    const dy = pos[i * 3 + 1] - pos[j * 3 + 1];
                    const dz = pos[i * 3 + 2] - pos[j * 3 + 2];
                    const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

                    if (dist < maxDistance) {
                        linePositions.push(pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]);
                        linePositions.push(pos[j * 3], pos[j * 3 + 1], pos[j * 3 + 2]);
                    }
                }
            }

            pointCloud.geometry.attributes.position.needsUpdate = true;
            linesGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));

            scene.rotation.y += (mouseX - scene.rotation.y) * 0.05;
            scene.rotation.x += (mouseY - scene.rotation.x) * 0.05;
        }

        renderer.render(scene, camera);
    }

    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        camera.position.z = 40 + scrollY * 0.01;
    });
}

/* ==========================================================================
   ۳. فچ پروژه‌ها از گیت‌هاب + کش و مدیریت خطا
   ========================================================================== */
async function fetchGithubRepos() {
    const container = document.getElementById('projects-container');
    if (!container) return;
    const CACHE_KEY = `gh_repos_${CONFIG.githubUsername}`;
    const CACHE_TIME_KEY = `gh_repos_time_${CONFIG.githubUsername}`;
    const CACHE_EXPIRE_MS = 30 * 60 * 1000;

    renderSkeletons(container, 6);

    const cachedData = localStorage.getItem(CACHE_KEY);
    const cachedTime = localStorage.getItem(CACHE_TIME_KEY);
    const isCacheValid = cachedTime && (Date.now() - parseInt(cachedTime, 10) < CACHE_EXPIRE_MS);

    if (isCacheValid && cachedData) {
        try {
            fetchedProjects = JSON.parse(cachedData);
            processAndRenderProjects();
            return;
        } catch (e) {
            console.error("Cache parsing error", e);
        }
    }

    try {
        const response = await fetch(`https://api.github.com/users/${CONFIG.githubUsername}/repos?per_page=100&sort=pushed`);

        if (!response.ok) {
            throw new Error(`خطای گیت‌هاب: ${response.status}`);
        }

        const data = await response.json();

        fetchedProjects = data.filter(repo => {
            if (!CONFIG.showForks && repo.fork) return false;
            if (CONFIG.excludedRepos.includes(repo.name)) return false;
            return true;
        }).slice(0, CONFIG.maxProjects);

        localStorage.setItem(CACHE_KEY, JSON.stringify(fetchedProjects));
        localStorage.setItem(CACHE_TIME_KEY, Date.now().toString());

        processAndRenderProjects();

    } catch (error) {
        console.warn("Fetch failed, fallback to stale cache if available:", error);
        if (cachedData) {
            fetchedProjects = JSON.parse(cachedData);
            processAndRenderProjects();
        } else {
            renderErrorState(container, error.message);
        }
    }
}

function renderSkeletons(container, count) {
    container.innerHTML = '';
    for (let i = 0; i < count; i++) {
        const skel = document.createElement('div');
        skel.className = 'skeleton-card';
        container.appendChild(skel);
    }
}

function renderErrorState(container, msg) {
    container.innerHTML = `
        <div class="glass-card error-box">
            <p>در دریافت پروژه‌ها خطا رخ داد (${escapeHTML(msg)}). ممکن است محدودیت درخواست API گیت‌هاب فعال شده باشد.</p>
            <button id="retry-btn" class="btn btn-primary">تلاش دوباره</button>
            <a href="${CONFIG.contact.github}" target="_blank" rel="noopener" class="btn btn-secondary" style="margin-top: 10px;">مشاهده مستقیم در گیت‌هاب</a>
        </div>
    `;
    document.getElementById('retry-btn')?.addEventListener('click', fetchGithubRepos);
}

function processAndRenderProjects() {
    populateLanguageFilter();
    renderFilteredProjects();
}

function populateLanguageFilter() {
    const select = document.getElementById('language-filter');
    if (!select) return;
    const languages = new Set();

    fetchedProjects.forEach(repo => {
        if (repo.language) languages.add(repo.language);
    });

    select.innerHTML = '<option value="all">همه</option>';
    languages.forEach(lang => {
        const opt = document.createElement('option');
        opt.value = lang;
        opt.textContent = lang;
        select.appendChild(opt);
    });

    select.removeEventListener('change', filterHandler);
    select.addEventListener('change', filterHandler);

    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.removeEventListener('change', filterHandler);
        sortSelect.addEventListener('change', filterHandler);
    }
}

function filterHandler() {
    renderFilteredProjects();
}

function renderFilteredProjects() {
    const container = document.getElementById('projects-container');
    if (!container) return;
    const selectedLang = document.getElementById('language-filter')?.value || 'all';
    const selectedSort = document.getElementById('sort-select')?.value || 'pushed';

    let list = [...fetchedProjects];

    if (selectedLang !== 'all') {
        list = list.filter(r => r.language === selectedLang);
    }

    if (selectedSort === 'stars') {
        list.sort((a, b) => b.stargazers_count - a.stargazers_count);
    } else {
        list.sort((a, b) => new Date(b.pushed_at) - new Date(a.pushed_at));
    }

    container.innerHTML = '';

    if (list.length === 0) {
        container.innerHTML = `<div class="glass-card error-box" style="grid-column: 1/-1;"><p>پروژه‌ای با این مشخصات یافت نشد.</p></div>`;
        return;
    }

    list.forEach(repo => {
        const card = document.createElement('div');
        card.className = 'glass-card project-card';

        const updatedDate = new Intl.DateTimeFormat('fa-IR', { dateStyle: 'medium' }).format(new Date(repo.pushed_at));
        const cleanName = repo.name.replace(/[-_]/g, ' ');
        const langColor = LANG_COLORS[repo.language] || '#00f0ff';

        card.innerHTML = `
            <div class="project-header">
                <h3 class="project-title">${escapeHTML(cleanName)}</h3>
                <p class="project-desc">${escapeHTML(repo.description || 'توضیحی ثبت نشده است.')}</p>
            </div>
            <div>
                <div class="project-topics">
                    ${(repo.topics || []).map(t => `<span class="topic-tag">${escapeHTML(t)}</span>`).join('')}
                </div>
                <div class="project-meta">
                    <div class="lang-indicator">
                        <span class="lang-dot" style="background-color: ${langColor};"></span>
                        <span>${escapeHTML(repo.language || 'سایر')}</span>
                    </div>
                    <div class="stats-group">
                        <span>⭐ ${repo.stargazers_count}</span>
                        <span>🔄 ${repo.forks_count}</span>
                    </div>
                </div>
                <div class="project-meta" style="border:none; padding-top: 0.5rem;">
                    <small>بروزرسانی: ${updatedDate}</small>
                </div>
                <div class="project-links">
                    <a href="${repo.html_url}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm" onclick="event.stopPropagation()">گیت‌هاب</a>
                    ${repo.homepage ? `<a href="${repo.homepage}" target="_blank" rel="noopener" class="btn btn-primary btn-sm" onclick="event.stopPropagation()">دمو</a>` : ''}
                </div>
            </div>
        `;

        initCardTilt(card);
        card.addEventListener('click', () => openReadmeModal(repo.name));

        container.appendChild(card);
    });
}

/* ==========================================================================
   ۴. افکت Tilt کارت‌ها با حرکت ماوس
   ========================================================================== */
function initCardTilt(card) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)`;
    });
}

/* ==========================================================================
   ۵. مودال نمایش README با ایمن‌سازی DOMPurify
   ========================================================================== */
async function openReadmeModal(repoName) {
    const modal = document.getElementById('readme-modal');
    const modalBody = document.getElementById('modal-body');
    if (!modal || !modalBody) return;

    modalBody.innerHTML = '<p style="text-align:center;">در حال بارگذاری فایل README...</p>';
    modal.classList.remove('hidden');

    try {
        const res = await fetch(`https://api.github.com/repos/${CONFIG.githubUsername}/${repoName}/readme`);
        if (!res.ok) throw new Error('فایل README یافت نشد.');

        const data = await res.json();
        const contentUtf8 = decodeURIComponent(escape(atob(data.content.replace(/\n/g, ''))));

        const parsedHTML = marked.parse(contentUtf8);
        const cleanHTML = DOMPurify.sanitize(parsedHTML);

        modalBody.innerHTML = cleanHTML;
    } catch (err) {
        modalBody.innerHTML = `<p style="color: var(--neon-pink); text-align: center;">توضیحات بیشتری برای این پروژه در دسترس نیست (${escapeHTML(err.message)}).</p>`;
    }
}

function initModalClose() {
    const modal = document.getElementById('readme-modal');
    const closeBtn = document.getElementById('modal-close');
    if (!modal || !closeBtn) return;

    closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.add('hidden');
    });
}

/* ==========================================================================
   ۶. انیمیشن‌های GSAP و ScrollTrigger
   ========================================================================== */
function initAnimations() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;
    gsap.registerPlugin(ScrollTrigger);

    gsap.to('#scroll-progress', {
        width: '100%',
        ease: 'none',
        scrollTrigger: {
            scrub: 0.3,
            start: 'top top',
            end: 'bottom bottom'
        }
    });

    gsap.from('#hero .hero-content', {
        opacity: 0,
        y: 40,
        duration: 1.2,
        ease: 'power3.out'
    });

    gsap.utils.toArray('.section').forEach(section => {
        gsap.from(section, {
            opacity: 0,
            y: 50,
            duration: 1,
            scrollTrigger: {
                trigger: section,
                start: 'top 80%',
                toggleActions: 'play none none none'
            }
        });
    });

    ScrollTrigger.create({
        trigger: '#skills',
        start: 'top 75%',
        onEnter: () => {
            document.querySelectorAll('.skill-bar-fill').forEach(bar => {
                bar.style.width = bar.getAttribute('data-progress');
            });

            document.querySelectorAll('.counter').forEach(counter => {
                const target = parseInt(counter.getAttribute('data-target'), 10);
                gsap.to(counter, {
                    innerText: target,
                    duration: 1.5,
                    snap: { innerText: 1 },
                    onUpdate: function() {
                        counter.innerText = Math.ceil(this.targets()[0].innerText) + '%';
                    }
                });
            });
        }
    });
}

/* ==========================================================================
   ۷. اجرای اصلی (DOM Loaded)
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
    initializeContent();
    initThreeJS();
    fetchGithubRepos();
    initModalClose();
    initAnimations();
});
