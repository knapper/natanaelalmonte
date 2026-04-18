/* =====================================================
   PERSONAL PORTFOLIO — app.js
   ===================================================== */

// ── SCROLL REVEAL (shared observer, used by dynamic renderers) ────
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

function observeReveal(containerOrEl) {
  const els = containerOrEl.querySelectorAll
    ? containerOrEl.querySelectorAll('.reveal')
    : [containerOrEl];
  els.forEach(el => revealObserver.observe(el));
}

// ── DATA ──────────────────────────────────────────────

const SKILLS_BADGES = [
  { icon: '☁️', name: 'AWS' },
  { icon: '🐳', name: 'Docker' },
  { icon: '☁️', name: 'Google Cloud Platform' },
  { icon: '🟦', name: 'Microsoft 365' },
  { icon: '☁️', name: 'Microsoft Azure' },
  { icon: '🪟', name: 'Microsoft Windows' },
  { icon: '🟦', name: 'Microsoft Office' },
  { icon: '👤', name: 'Active Directory' },
  { icon: '☁️', name: 'Google Workspace' },
  { icon: '🔒', name: 'Cybersecurity' },
  { icon: '🛜', name: 'Network Infrastructure' },
  { icon: '🍎', name: 'MacOS' },
  { icon: '📱', name: 'Android' },
  { icon: '📱', name: 'iOS' },
  { icon: '🌐', name: 'HTML5' },
  { icon: '🎨', name: 'CSS3' },
  { icon: '⚡', name: 'JavaScript' },
  { icon: '🗃️', name: 'SQL' },
  { icon: '📦', name: 'Git' },
];

const SKILL_BARS = [
  { name: 'Technical Support / IT Analyst', pct: 95 },
  { name: 'Cloud / DevOps', pct: 70 },
  { name: 'Windows Enterprise Environment', pct: 75 },
  { name: 'Network Infrastructure', pct: 65 },
  { name: 'Cybersecurity', pct: 60 },
];

const EXPERIENCE = [
  {
    date: 'September 2024 – Present',
    role: 'Information Technology Field Technician',
    company: 'Global IT Star · On-Call | Saskatoon, SK',
    desc: 'Serve as a technical representative for Saskatchewan, managing on-site service delivery and hardware lifecycle for enterprise clients, including Lenovo Premiere Support.',
    tags: ['Infrastructure Deployment', 'Project Management', 'System Integration', 'Hardware Lifecycle Management'],
  },
  {
    date: 'August 2015 – June 2024',
    role: 'Systems & Infrastructure Administrator (Lead Assistant)',
    company: 'Santiago Christian School · Full-time | Santiago, Dominican Republic',
    desc: 'I managed a campus-wide Ubiquiti infrastructure and Windows Domain environment for over 500 users, specializing in network optimization and enterprise security. I demonstrated technical leadership by centralizing ESET endpoint protection, standardizing device deployments through automated imaging, and governing firewall policies to ensure high-performance cybersecurity. Additionally, I modernized IT service management by implementing a tiered helpdesk system and leveraging GPOs to streamline directory management and infrastructure scaling.',
    tags: ['Active Directory', 'Ubiquiti', 'ESET', 'Windows Domain', 'Group Policy Objects (GPOs)', 'Firewall', 'Helpdesk', 'Infrastructure Scaling', 'Cybersecurity', 'Network Optimization'],
  },
  /*
  {
    date: 'Jan 2022 – May 2022',
    role: 'Software Engineering Intern',
    company: 'Startup Name · Internship',
    desc: 'Contributed to the development of a SaaS platform. Learned production deployment workflows and CI/CD pipelines.',
    tags: ['Docker', 'GitHub Actions', 'React'],
  },
  */
];

// ── UPDATE THIS ARRAY TO ADD / EDIT YOUR PROJECTS ──────
// Set `img` to a path like 'images/projects/my-project.png' or leave null for the placeholder icon.
const PROJECTS = [
  {
    id: 1,
    title: 'CommuLink',
    img: 'images/projects/commulink.png', // e.g. 'images/projects/commulink.png'
    shortDesc: 'A full-stack app to track project progress with stage controls and real-time updates.',
    fullDesc: 'A comprehensive project management tool that allows teams to track project stages, mark tasks as active or complete, and record completion timestamps. Built with a clean dark UI and DynamoDB on the backend.',
    tags: ['React', 'Node.js', 'DynamoDB', 'Docker', 'AWS', 'EC2', 'WebApp', 'Mobile App'],
    links: [
      { label: 'GitHub', href: 'https://github.com/yourusername/project-tracker' },
      { label: 'Live Demo', href: '#' },
    ],
  },
  {
    id: 2,
    title: 'Trackify',
    img: 'images/projects/trackify.png', // e.g. 'images/projects/portfolio.png'
    shortDesc: 'An app for project management deployed on a high-availability AWS environment',
    fullDesc: 'Trackify is a comprehensive project management tool designed to streamline workflows and enhance team collaboration. It provides a robust platform for planning, executing, and monitoring projects with precision and clarity.',
    tags: ['AWS', 'Docker', 'JavaScript', 'React', 'Node.js', 'DynamoDB', 'Application Load Balancer', 'EC2', 'Auto Scaling Group'],
    links: [
      { label: 'GitHub', href: 'https://github.com/yourusername/portfolio' },
    ],
  },
  {
    id: 3,
    title: 'TransitPay',
    img: 'images/projects/transitpay.png', // e.g. 'images/projects/ecommerce.png'
    shortDesc: 'TransitPay utilizes the Ethereum blockchain to provide a trustless, immediate, and transparent infrastructure for fare settlements.',
    fullDesc: 'This system leverages the Ethereum Mainnet and Solidity-based smart contracts to create a decentralized transit infrastructure that eliminates single points of failure through 24/7 autonomous operation. By utilizing OpenZeppelin’s security modules and integrating with Web3 wallets like MetaMask, the platform ensures high-level cryptographic protection for user balances while enabling direct settlement between riders and the transit authority. This blockchain-driven approach prioritizes immediate liquidity and robust security, providing a transparent and resilient alternative to traditional centralized payment systems.',
    tags: ['Ethereum', 'Solidity', 'Web3', 'MetaMask', 'OpenZeppelin', 'Smart Contracts'],
    links: [
      { label: 'GitHub', href: '#' },
    ],
  },
  /*
  {
    id: 4,
    title: 'Weather Dashboard',
    img: null, // e.g. 'images/projects/weather.png'
    shortDesc: 'Real-time weather dashboard with 5-day forecast and beautiful data visualization.',
    fullDesc: 'A weather app that uses the OpenWeatherMap API to display current conditions, hourly trends, and 5-day forecasts. Features animated weather icons and interactive charts.',
    tags: ['JavaScript', 'CSS', 'API'],
    links: [
      { label: 'GitHub', href: '#' },
      { label: 'Live Demo', href: '#' },
    ],
  },
  {
    id: 5,
    title: 'DevOps Pipeline Setup',
    img: null, // e.g. 'images/projects/devops.png'
    shortDesc: 'CI/CD pipeline with Docker, GitHub Actions, and EC2 deployment.',
    fullDesc: 'Architected a complete CI/CD workflow that automatically tests, builds Docker images, and deploys to AWS EC2 on every push to main. Includes staging and production environments.',
    tags: ['Docker', 'AWS', 'GitHub Actions'],
    links: [
      { label: 'GitHub', href: '#' },
    ],
  },
  {
    id: 6,
    title: 'Chat Application',
    img: null, // e.g. 'images/projects/chat.png'
    shortDesc: 'Real-time chat app with rooms, direct messages, and file sharing.',
    fullDesc: 'A real-time messaging platform built with WebSockets. Supports multiple chat rooms, direct messages, user presence indicators, and file/image sharing.',
    tags: ['Node.js', 'WebSocket', 'React'],
    links: [
      { label: 'GitHub', href: '#' },
    ],
  },
  */
];

// ── UPDATE THIS ARRAY TO ADD / EDIT YOUR EDUCATION ─────
const EDUCATION = [
  {
    date: 'September 2025 – Present',
    degree: 'Post-Graduate Certificate — Cloud Computing & Blockchain',
    school: 'Saskatchewan Polytechnic · Saskatoon, SK',
    desc: 'Advanced studies focused on cloud infrastructure, distributed systems, and blockchain technologies including AWS, Azure, and decentralized application development.',
    tags: ['AWS', 'Azure', 'Blockchain', 'Cloud Architecture'],
  },
  {
    date: 'Graduated 2025',
    degree: 'Post-Graduate Certificate — Technology Management',
    school: 'Saskatchewan Polytechnic · Saskatoon, SK',
    desc: 'Comprehensive program combining IT management, project leadership, and enterprise systems administration. Focused on bridging technical expertise with organizational strategy.',
    tags: ['Project Management', 'IT Strategy', 'Enterprise Systems', 'Leadership'],
  },

  {
    date: 'Graduated 2015',
    degree: 'Bachelor of Science — Computer Science',
    school: 'Universidad Tecnologica de Santiago · Santiago, Dominican Republic',
    desc: 'Core studies in algorithms, data structures, software engineering, and systems programming.',
    tags: ['Algorithms', 'Data Structures', 'Software Engineering'],
  },

];


const TYPEWRITER_PHRASES = [
  'AWS',
  'IT Infrastructure',
  'Cloud Computing',
  'Windows, Linux, MacOS',
];

// ── STARFIELD CANVAS ──────────────────────────────────

(function initStarfield() {
  const canvas = document.getElementById('starfield');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let stars = [];
  let W, H, animId;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }

  function createStars(n) {
    stars = [];
    for (let i = 0; i < n; i++) {
      stars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.4 + 0.3,
        a: Math.random(),
        s: Math.random() * 0.004 + 0.001,
        d: Math.random() > 0.5 ? 1 : -1,
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    stars.forEach(s => {
      s.a += s.s * s.d;
      if (s.a <= 0 || s.a >= 1) s.d *= -1;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(180, 185, 255, ${s.a})`;
      ctx.fill();
    });
    animId = requestAnimationFrame(draw);
  }

  resize();
  createStars(180);
  draw();

  window.addEventListener('resize', () => {
    cancelAnimationFrame(animId);
    resize();
    createStars(180);
    draw();
  });
})();

// ── TYPEWRITER ────────────────────────────────────────

(function initTypewriter() {
  const el = document.getElementById('typewriter-text');
  if (!el) return;
  let pi = 0, ci = 0, deleting = false;

  function tick() {
    const phrase = TYPEWRITER_PHRASES[pi];
    if (deleting) {
      el.textContent = phrase.substring(0, ci--);
      if (ci < 0) { deleting = false; pi = (pi + 1) % TYPEWRITER_PHRASES.length; ci = 0; setTimeout(tick, 400); return; }
      setTimeout(tick, 50);
    } else {
      el.textContent = phrase.substring(0, ci++);
      if (ci > phrase.length) { deleting = true; setTimeout(tick, 1800); return; }
      setTimeout(tick, 95);
    }
  }
  setTimeout(tick, 800);
})();

// ── STICKY NAV + ACTIVE LINK ──────────────────────────

(function initNav() {
  const header = document.getElementById('nav-header');
  const links = document.querySelectorAll('.nav-link');
  const sections = Array.from(links).map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean);

  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 30);

    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = '#' + sec.id;
    });
    links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === current));
  }, { passive: true });
})();

// ── HAMBURGER MENU ────────────────────────────────────

(function initHamburger() {
  const btn = document.getElementById('hamburger');
  const links = document.getElementById('nav-links');
  if (!btn || !links) return;

  function closeMenu() {
    btn.classList.remove('open');
    links.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  }

  btn.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    btn.classList.toggle('open', isOpen);
    btn.setAttribute('aria-expanded', String(isOpen));
  });

  links.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('click', e => {
    if (!btn.contains(e.target) && !links.contains(e.target)) closeMenu();
  });
})();

// ── SCROLL REVEAL — observe static HTML elements ─────────────────
(function initReveal() {
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
})();

// ── ANIMATED COUNTERS ─────────────────────────────────

(function initCounters() {
  const nums = document.querySelectorAll('.stat-number');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = parseInt(el.dataset.target, 10);
      let start = 0;
      const step = target / 50;
      const id = setInterval(() => {
        start = Math.min(start + step, target);
        el.textContent = Math.round(start);
        if (start >= target) clearInterval(id);
      }, 30);
      obs.unobserve(el);
    });
  }, { threshold: 0.5 });
  nums.forEach(n => obs.observe(n));
})();

// ── SKILLS BADGES ─────────────────────────────────────

(function renderSkillBadges() {
  const grid = document.querySelector('.skills-grid');
  if (!grid) return;
  grid.innerHTML = SKILLS_BADGES.map(s => `
    <div class="skill-badge reveal">
      <span class="skill-icon">${s.icon}</span>
      <span class="skill-name">${s.name}</span>
    </div>
  `).join('');
  observeReveal(grid);
})();

// ── SKILL BARS ────────────────────────────────────────

(function renderSkillBars() {
  const container = document.getElementById('skill-bars');
  if (!container) return;
  container.innerHTML = SKILL_BARS.map(s => `
    <div class="skill-bar-item">
      <div class="skill-bar-header">
        <span>${s.name}</span>
        <span>${s.pct}%</span>
      </div>
      <div class="skill-bar-track">
        <div class="skill-bar-fill" data-pct="${s.pct}"></div>
      </div>
    </div>
  `).join('');

  const fills = container.querySelectorAll('.skill-bar-fill');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.style.width = e.target.dataset.pct + '%';
      obs.unobserve(e.target);
    });
  }, { threshold: 0.3 });
  fills.forEach(f => obs.observe(f));
})();

// ── EXPERIENCE TIMELINE ───────────────────────────────

(function renderTimeline() {
  const tl = document.getElementById('timeline');
  if (!tl) return;
  tl.innerHTML = EXPERIENCE.map(e => `
    <div class="timeline-item reveal">
      <div class="timeline-dot"></div>
      <p class="timeline-date">${e.date}</p>
      <h3 class="timeline-role">${e.role}</h3>
      <p class="timeline-company">${e.company}</p>
      <p class="timeline-desc">${e.desc}</p>
      <div class="timeline-tags">
        ${e.tags.map(t => `<span class="timeline-tag">${t}</span>`).join('')}
      </div>
    </div>
  `).join('');
  observeReveal(tl);
})();

// ── PROJECTS (CARDS + FILTER) ─────────────────────────

const ALL_TAGS = ['All', ...new Set(PROJECTS.flatMap(p => p.tags))];

(function renderProjects() {
  // Filter buttons
  const filterBar = document.getElementById('filter-bar');
  filterBar.innerHTML = ALL_TAGS.map((tag, i) => `
    <button class="filter-btn${i === 0 ? ' active' : ''}" data-tag="${tag}">${tag}</button>
  `).join('');

  // Cards
  const grid = document.getElementById('projects-grid');
  grid.innerHTML = PROJECTS.map(p => `
    <article class="project-card reveal" data-tags="${p.tags.join(',')}" data-id="${p.id}">
      <div class="project-img">
        ${p.img
      ? `<img src="${p.img}" alt="${p.title}" loading="lazy" />`
      : `<div class="project-img-placeholder">
               <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round">
                 <rect x="3" y="3" width="18" height="18" rx="2"/>
                 <circle cx="8.5" cy="8.5" r="1.5"/>
                 <polyline points="21 15 16 10 5 21"/>
               </svg>
             </div>`
    }
      </div>
      <div class="project-body">
        <div class="project-tags">
          ${p.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}
        </div>
        <h3 class="project-title">${p.title}</h3>
        <p class="project-desc">${p.shortDesc}</p>
        <div class="project-footer">
          <span class="project-link">View Details →</span>
          ${p.links[0] ? `<a href="${p.links[0].href}" class="project-link" target="_blank" rel="noopener" onclick="event.stopPropagation()">${p.links[0].label} ↗</a>` : ''}
        </div>
      </div>
    </article>
  `).join('');
  observeReveal(grid);

  // Filter logic
  filterBar.addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const tag = btn.dataset.tag;
    grid.querySelectorAll('.project-card').forEach(card => {
      const tags = card.dataset.tags.split(',');
      const show = tag === 'All' || tags.includes(tag);
      card.classList.toggle('hidden', !show);
    });
  });

  // Click → modal
  grid.addEventListener('click', e => {
    const card = e.target.closest('.project-card');
    if (!card) return;
    const id = parseInt(card.dataset.id, 10);
    openModal(id);
  });
})();

// ── MODAL ─────────────────────────────────────────────

const overlay = document.getElementById('modal-overlay');
const modalContent = document.getElementById('modal-content');
const closeBtn = document.getElementById('modal-close');

function openModal(id) {
  const p = PROJECTS.find(pr => pr.id === id);
  if (!p) return;

  modalContent.innerHTML = `
    <div class="modal-banner">
      ${p.img
      ? `<img src="${p.img}" alt="${p.title}" />`
      : `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" style="width:80px;height:80px;opacity:0.35;color:var(--accent-2)">
             <rect x="3" y="3" width="18" height="18" rx="2"/>
             <circle cx="8.5" cy="8.5" r="1.5"/>
             <polyline points="21 15 16 10 5 21"/>
           </svg>`
    }
    </div>
    <h2 class="modal-title">${p.title}</h2>
    <div class="modal-tags">
      ${p.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}
    </div>
    <p class="modal-desc">${p.fullDesc}</p>
    <div class="modal-links">
      ${p.links.map(l => `<a href="${l.href}" target="_blank" rel="noopener" class="btn btn-${l.label === 'Live Demo' ? 'primary' : 'outline'}">${l.label} ↗</a>`).join('')}
    </div>
  `;
  overlay.classList.add('open');
  overlay.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  overlay.classList.remove('open');
  overlay.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

if (closeBtn) closeBtn.addEventListener('click', closeModal);
overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });



// ── EDUCATION TIMELINE ────────────────────────────────

(function renderEducation() {
  const tl = document.getElementById('education-timeline');
  if (!tl) return;
  tl.innerHTML = EDUCATION.map(e => `
    <div class="timeline-item reveal">
      <div class="timeline-dot"></div>
      <p class="timeline-date">${e.date}</p>
      <h3 class="timeline-role">${e.degree}</h3>
      <p class="timeline-company">${e.school}</p>
      <p class="timeline-desc">${e.desc}</p>
      <div class="timeline-tags">
        ${e.tags.map(t => `<span class="timeline-tag">${t}</span>`).join('')}
      </div>
    </div>
  `).join('');
  observeReveal(tl);
})();

// ── FOOTER YEAR ───────────────────────────────────────

const yearEl = document.getElementById('footer-year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
