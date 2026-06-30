const skills = [
  { name: 'HTML5', category: 'frontend', level: 95, icon: 'fa-brands fa-html5' },
  { name: 'CSS3 / Responsive UI', category: 'frontend', level: 92, icon: 'fa-brands fa-css3-alt' },
  { name: 'JavaScript', category: 'frontend', level: 90, icon: 'fa-brands fa-js' },
  { name: 'React', category: 'frontend', level: 86, icon: 'fa-brands fa-react' },
  { name: 'Node.js', category: 'backend', level: 84, icon: 'fa-brands fa-node-js' },
  { name: 'Python', category: 'backend', level: 80, icon: 'fa-brands fa-python' },
  { name: 'REST APIs', category: 'backend', level: 88, icon: 'fa-solid fa-code-branch' },
  { name: 'Firebase', category: 'backend', level: 82, icon: 'fa-solid fa-fire' },
  { name: 'Flutter', category: 'mobile', level: 84, icon: 'fa-solid fa-mobile-screen-button' },
  { name: 'Android Development', category: 'mobile', level: 78, icon: 'fa-brands fa-android' },
  { name: 'MySQL', category: 'database', level: 86, icon: 'fa-solid fa-database' },
  { name: 'MongoDB', category: 'database', level: 80, icon: 'fa-solid fa-leaf' },
  { name: 'SQLite', category: 'database', level: 82, icon: 'fa-solid fa-table' },
  { name: 'Git / GitHub', category: 'tools', level: 85, icon: 'fa-brands fa-github' },
  { name: 'VS Code', category: 'tools', level: 90, icon: 'fa-solid fa-terminal' },
  { name: 'Android Studio', category: 'tools', level: 78, icon: 'fa-solid fa-screwdriver-wrench' }
];

const projects = [
  {
    title: 'Enterprise Business Management System',
    category: 'business',
    icon: 'fa-solid fa-building',
    description: 'Secure business platform with inventory tracking, customer management, analytics, role-based access, and cloud database integration.',
    tech: ['React', 'Node.js', 'MySQL', 'REST APIs']
  },
  {
    title: 'Advanced Real-Time Chat Platform',
    category: 'communication',
    icon: 'fa-solid fa-comments',
    description: 'Full-featured messaging product with online presence, media sharing, push notifications, typing indicators, and cross-platform support.',
    tech: ['Firebase', 'React', 'Flutter', 'FCM']
  },
  {
    title: 'E-Commerce Web & Mobile Application',
    category: 'ecommerce',
    icon: 'fa-solid fa-cart-shopping',
    description: 'End-to-end shopping ecosystem with product management, carts, order tracking, payment integration, and admin dashboards.',
    tech: ['React', 'Flutter', 'Node.js', 'MongoDB']
  },
  {
    title: 'AI-Powered Productivity Application',
    category: 'ai',
    icon: 'fa-solid fa-brain',
    description: 'Smart productivity platform with automation tools, cloud synchronisation, reminders, and intelligent recommendation features.',
    tech: ['Python', 'Firebase', 'AI Logic', 'REST APIs']
  },
  {
    title: 'Cross-Platform Delivery Mobile App',
    category: 'mobile',
    icon: 'fa-solid fa-truck-fast',
    description: 'Flutter-based delivery application with order assignment, driver screens, live status updates, push notifications, and API integration.',
    tech: ['Flutter', 'Firebase', 'REST APIs', 'SQLite']
  },
  {
    title: 'Admin Analytics Dashboard',
    category: 'dashboard',
    icon: 'fa-solid fa-chart-line',
    description: 'Responsive admin dashboard with data charts, revenue cards, user management, filters, protected routes, and reporting panels.',
    tech: ['HTML', 'CSS', 'JavaScript', 'REST APIs']
  },
  {
    title: 'Authentication & User Management API',
    category: 'business',
    icon: 'fa-solid fa-lock',
    description: 'Token-based auth system with registration, login, password reset, role management, account status controls, and secure API access.',
    tech: ['Node.js', 'JWT', 'MySQL', 'API Security']
  },
  {
    title: 'Real-Time Notification Engine',
    category: 'communication',
    icon: 'fa-solid fa-bell',
    description: 'Notification layer for web and mobile supporting transactional alerts, message updates, and multi-channel delivery states.',
    tech: ['Firebase', 'Node.js', 'WebSockets', 'FCM']
  },
  {
    title: 'Inventory & Stock Control System',
    category: 'business',
    icon: 'fa-solid fa-boxes-stacked',
    description: 'Stock management system with product movement tracking, supplier records, low-stock alerts, batch updates, and operational reports.',
    tech: ['React', 'MySQL', 'REST APIs', 'Charts']
  },
  {
    title: 'Online Learning Management System',
    category: 'business',
    icon: 'fa-solid fa-graduation-cap',
    description: 'Learning platform with course management, student dashboards, lesson progress tracking, quizzes, media uploads, and admin moderation.',
    tech: ['React', 'Node.js', 'MongoDB', 'Firebase']
  },
  {
    title: 'Booking & Reservation Platform',
    category: 'business',
    icon: 'fa-solid fa-calendar-check',
    description: 'Reservation system with availability checks, customer records, calendar views, admin controls, and communication workflows.',
    tech: ['JavaScript', 'Node.js', 'MySQL', 'REST APIs']
  },
  {
    title: 'Finance Tracker Mobile App',
    category: 'mobile',
    icon: 'fa-solid fa-wallet',
    description: 'Mobile finance app for income, expenses, savings goals, category reports, offline storage, and cloud backup.',
    tech: ['Flutter', 'SQLite', 'Firebase', 'Charts']
  },
  {
    title: 'Customer Relationship Management',
    category: 'business',
    icon: 'fa-solid fa-users-gear',
    description: 'CRM with leads, contacts, customer notes, reminders, sales activity tracking, pipeline status, and reporting.',
    tech: ['React', 'Node.js', 'MongoDB', 'REST APIs']
  },
  {
    title: 'SaaS Landing Page Builder',
    category: 'dashboard',
    icon: 'fa-solid fa-wand-magic-sparkles',
    description: 'Editable website builder with reusable sections, responsive previews, templates, theme settings, and publish-ready output.',
    tech: ['HTML', 'Tailwind', 'jQuery', 'JavaScript']
  },
  {
    title: 'Support Ticketing System',
    category: 'communication',
    icon: 'fa-solid fa-headset',
    description: 'Helpdesk platform with ticket creation, admin assignment, priority levels, threaded replies, attachments, and resolution tracking.',
    tech: ['Node.js', 'MySQL', 'REST APIs', 'Notifications']
  },
  {
    title: 'AI Resume Screening Tool',
    category: 'ai',
    icon: 'fa-solid fa-file-signature',
    description: 'AI-assisted HR tool that extracts candidate skills, ranks applications, recommends matches, and organises hiring pipelines.',
    tech: ['Python', 'NLP', 'React', 'MongoDB']
  },
  {
    title: 'Media Sharing Social App',
    category: 'mobile',
    icon: 'fa-solid fa-photo-film',
    description: 'Social product with profiles, post uploads, comments, likes, media previews, cloud file storage, and secure authentication.',
    tech: ['Flutter', 'Firebase', 'Cloud Storage', 'Auth']
  },
  {
    title: 'Restaurant Ordering Platform',
    category: 'ecommerce',
    icon: 'fa-solid fa-utensils',
    description: 'Food ordering platform with menus, cart management, live order status, admin kitchen dashboard, and customer notifications.',
    tech: ['React', 'Node.js', 'MySQL', 'Payments']
  }
];

// ─── Theme ────────────────────────────────────────────
function setThemeLabel() {
  const isDark = $('html').hasClass('dark');
  $('#themeToggle').html(
    isDark
      ? '<i class="fa-solid fa-sun text-sm"></i><span>Light</span>'
      : '<i class="fa-solid fa-moon text-sm"></i><span>Dark</span>'
  );
}

function toggleTheme() {
  $('html').toggleClass('dark');
  localStorage.setItem('emmanuel-theme', $('html').hasClass('dark') ? 'dark' : 'light');
  setThemeLabel();
}

// ─── Skills ───────────────────────────────────────────
function renderSkills(filter = 'all') {
  const visible = filter === 'all' ? skills : skills.filter(s => s.category === filter);

  const html = visible.map(skill => `
    <article class="skill-card reveal" data-category="${skill.category}">
      <div class="skill-head">
        <div class="skill-icon"><i class="${skill.icon}"></i></div>
        <span class="text-[10px] font-black uppercase tracking-[.2em] text-neutral-500 dark:text-neutral-500">${skill.category}</span>
      </div>
      <h3 class="text-sm font-black tracking-tight text-neutral-950 dark:text-white">${skill.name}</h3>
      <div class="mt-3 skill-bar"><span data-width="${skill.level}%"></span></div>
      <p class="mt-2.5 text-xs font-bold text-neutral-500 dark:text-neutral-500">${skill.level}% practical confidence</p>
    </article>
  `).join('');

  $('#skillsGrid').html(html);

  window.setTimeout(() => {
    $('.skill-bar span').each(function () {
      $(this).css('width', $(this).data('width'));
    });
    observeReveal();
  }, 60);
}

// ─── Projects ─────────────────────────────────────────
function renderProjects() {
  const category = $('#projectFilter').val();
  const search = $('#projectSearch').val().toLowerCase().trim();

  const filtered = projects.filter(project => {
    const matchCategory = category === 'all' || project.category === category;
    const searchText = `${project.title} ${project.description} ${project.tech.join(' ')}`.toLowerCase();
    return matchCategory && (!search || searchText.includes(search));
  });

  const html = filtered.map((project, i) => `
    <article class="project-card reveal" style="transition-delay:${Math.min(i * 30, 200)}ms">
      <div class="mb-4 flex items-start justify-between gap-4">
        <div class="project-icon"><i class="${project.icon}"></i></div>
        <span class="project-tag">${project.category}</span>
      </div>
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <div class="mt-4 flex flex-wrap gap-1.5">
        ${project.tech.map(t => `<span class="tech-pill">${t}</span>`).join('')}
      </div>
    </article>
  `).join('');

  $('#projectsGrid').html(html || `
    <div class="content-card md:col-span-2 xl:col-span-3 text-center py-12">
      <h3>No projects found</h3>
      <p>Try adjusting the keyword or category filter.</p>
    </div>
  `);

  observeReveal();
}

// ─── Scroll Reveal ────────────────────────────────────
function observeReveal() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal:not(.visible)').forEach(el => observer.observe(el));
}

// ─── Counters (triggered when in view) ───────────────
function initCounters() {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.target);
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 48));
      const id = window.setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = target === 100 ? `${current}%` : current;
        if (current >= target) window.clearInterval(id);
      }, 22);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}

// ─── Init ─────────────────────────────────────────────
$(function () {
  setThemeLabel();
  renderSkills();
  renderProjects();
  observeReveal();
  initCounters();
  $('#year').text(new Date().getFullYear());

  $('#themeToggle, #mobileThemeToggle').on('click', toggleTheme);

  $('#menuBtn').on('click', function () {
    $('#mobileMenu').stop(true, true).slideToggle(160);
    $(this).find('i').toggleClass('fa-bars fa-xmark');
  });

  $('.mobile-link').on('click', function () {
    $('#mobileMenu').slideUp(140);
    $('#menuBtn').find('i').removeClass('fa-xmark').addClass('fa-bars');
  });

  $('#skillFilters').on('click', '.filter-btn', function () {
    $('.filter-btn').removeClass('active');
    $(this).addClass('active');
    renderSkills($(this).data('filter'));
  });

  $('#projectFilter, #projectSearch').on('input change', renderProjects);

  $('#copyEmailBtn').on('click', async function () {
    const email = 'sweetnamebbyboy@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      $('#copyStatus').removeClass('hidden').hide().fadeIn(140).delay(1800).fadeOut(220);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
});
