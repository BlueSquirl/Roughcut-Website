(function () {
  'use strict';

  const SERVICE_ICONS = {
    trenching:
      '<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 36h40M8 36V20l16-12 16 12v16" stroke="currentColor" stroke-width="2"/><path d="M20 36V28h8v8" stroke="currentColor" stroke-width="2"/></svg>',
    hdd:
      '<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="8" cy="24" r="4" stroke="currentColor" stroke-width="2"/><path d="M12 24h28M36 24c0 6-4 10-8 10" stroke="currentColor" stroke-width="2"/></svg>',
    pipeline:
      '<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 30h36M10 30V18M38 30V18M10 18l14-8 14 8" stroke="currentColor" stroke-width="2"/><path d="M18 30v6h12v-6" stroke="currentColor" stroke-width="2"/></svg>',
    utilities:
      '<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="6" y="14" width="36" height="20" rx="2" stroke="currentColor" stroke-width="2"/><path d="M14 34v4M24 34v4M34 34v4M18 22h12M18 26h8" stroke="currentColor" stroke-width="2"/></svg>',
    'tie-ins':
      '<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="16" cy="24" r="6" stroke="currentColor" stroke-width="2"/><circle cx="32" cy="24" r="6" stroke="currentColor" stroke-width="2"/><path d="M22 24h4" stroke="currentColor" stroke-width="2"/></svg>',
    emergency:
      '<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M24 8v8M24 32v8M8 24h8M32 24h8" stroke="currentColor" stroke-width="2"/><circle cx="24" cy="24" r="8" stroke="currentColor" stroke-width="2"/></svg>',
  };

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function headlineHtml(text) {
    return escapeHtml(text)
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .join('<br>');
  }

  function paragraphsHtml(text) {
    if (!text) return '';

    return text
      .trim()
      .split(/\n\s*\n/)
      .map((block) => `<p class="about-text">${escapeHtml(block.trim()).replace(/\n/g, '<br>')}</p>`)
      .join('');
  }

  function linesHtml(text, className) {
    if (!text) return '';

    return escapeHtml(text.trim())
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean)
      .join('<br>');
  }

  function renderHero(hero) {
    document.querySelector('[data-content="hero-eyebrow"]').textContent = hero.eyebrow;
    document.querySelector('[data-content="hero-headline"]').innerHTML = headlineHtml(hero.headline);
    document.querySelector('[data-content="hero-subheadline"]').textContent = hero.subheadline;

    const cta = document.querySelector('[data-content="hero-cta"]');
    cta.textContent = hero.cta_text;
  }

  function renderServices(services) {
    const grid = document.querySelector('[data-content="services-grid"]');
    grid.innerHTML = services
      .map(
        (service) => `
      <article class="service-card reveal">
        <div class="service-card__icon" aria-hidden="true">
          ${SERVICE_ICONS[service.icon] || SERVICE_ICONS.trenching}
        </div>
        <h3 class="service-card__title">${escapeHtml(service.title)}</h3>
        <p class="service-card__desc">${escapeHtml(service.description)}</p>
      </article>`
      )
      .join('');
  }

  function renderProjectMedia(project) {
    const mediaType = project.media_type === 'video' ? 'video' : 'photo';
    const label = mediaType === 'video' ? 'PROJECT VIDEO' : 'PROJECT PHOTO';

    if (project.image) {
      return `
        <div class="project-card__media project-card__media--${mediaType}">
          <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.title)}" loading="lazy">
        </div>`;
    }

    return `
      <div class="project-card__media project-card__media--${mediaType}">
        <span class="project-card__media-label">${label}</span>
      </div>`;
  }

  function renderProjects(projects) {
    const grid = document.querySelector('[data-content="projects-grid"]');
    grid.innerHTML = projects
      .map(
        (project) => `
      <article class="project-card reveal">
        ${renderProjectMedia(project)}
        <div class="project-card__body">
          <p class="project-card__client">${escapeHtml(project.client_name)}</p>
          <h3 class="project-card__title">${escapeHtml(project.title)}</h3>
          <p class="project-card__value">${escapeHtml(project.contract_value)}</p>
          <p class="project-card__scope">${escapeHtml(project.scope)}</p>
        </div>
      </article>`
      )
      .join('');
  }

  function renderTrust(trust) {
    document.querySelector('[data-content="license-number"]').textContent = trust.license_number;
    document.querySelector('[data-content="bonding-amount"]').textContent = trust.bonding_amount;
    document.querySelector('[data-content="insured-detail"]').textContent = trust.insured_detail;
    document.querySelector('[data-content="osha-detail"]').textContent = trust.osha_detail;
    document.querySelector('[data-content="emr"]').textContent = trust.emr;
    document.querySelector('[data-content="trir"]').textContent = trust.trir;
    document.querySelector('[data-content="safe-man-hours"]').textContent = trust.safe_man_hours;
  }

  function renderLeaderPhoto(leader) {
    if (leader.photo) {
      return `<img src="${escapeHtml(leader.photo)}" alt="${escapeHtml(leader.name)}" loading="lazy">`;
    }

    return '<span class="leader-card__photo-label">PHOTO</span>';
  }

  function renderAbout(about) {
    document.querySelector('[data-content="about-story"]').innerHTML = paragraphsHtml(about.story);

    const grid = document.querySelector('[data-content="leadership-grid"]');
    grid.innerHTML = (about.leadership || [])
      .map(
        (leader) => `
      <figure class="leader-card">
        <div class="leader-card__photo">
          ${renderLeaderPhoto(leader)}
        </div>
        <figcaption>
          <span class="leader-card__name">${escapeHtml(leader.name)}</span>
          <span class="leader-card__role">${escapeHtml(leader.role)}</span>
        </figcaption>
      </figure>`
      )
      .join('');
  }

  function renderContact(contact) {
    const phoneLinks = document.querySelectorAll('[data-content="phone"]');
    const phoneRaw = contact.phone_raw || contact.phone;

    phoneLinks.forEach((link) => {
      link.textContent = contact.phone;
      link.setAttribute('href', `tel:${phoneRaw.replace(/\s/g, '')}`);
    });

    document.querySelector('[data-content="address-block"]').innerHTML = linesHtml(
      `${contact.address_line1}\n${contact.address_line2}`,
      'contact-info__address'
    );

    document.querySelector('[data-content="hours"]').innerHTML = linesHtml(contact.hours);
    document.querySelector('[data-content="footer-address"]').textContent = contact.address_single_line;
  }

  function renderSite(site) {
    renderHero(site.hero);
    renderServices(site.services);
    renderProjects(site.projects);
    renderTrust(site.trust);
    renderAbout(site.about);
    renderContact(site.contact);
  }

  async function loadContent() {
    const response = await fetch(new URL('data/site.json', window.location.href));

    if (!response.ok) {
      throw new Error(`Failed to load site content (${response.status})`);
    }

    return response.json();
  }

  loadContent()
    .then((site) => {
      renderSite(site);
      document.dispatchEvent(new CustomEvent('content:loaded'));
    })
    .catch((error) => {
      console.error(error);
    });
})();
