import { createIcon } from './icons.js';

/**
 * Helper to create an element with optional class name and text content.
 */
function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text !== undefined && text !== null) el.textContent = text;
  return el;
}

/**
 * Render the Hero social links row and wire up the Resume button gracefully.
 */
export function renderHeroProfile(profile, projectCount) {
  const socialsContainer = document.getElementById('hero-socials');
  if (socialsContainer) {
    socialsContainer.replaceChildren();
    const links = [
      { label: 'GitHub', url: profile.social.github, icon: 'github' },
      { label: 'LinkedIn', url: profile.social.linkedin, icon: 'linkedin' },
      { label: 'LeetCode', url: profile.social.leetcode, icon: 'code' },
      { label: 'Codeforces', url: profile.social.codeforces, icon: 'terminal' },
    ];

    links.forEach(({ label, url, icon }) => {
      if (!url) return;
      const anchor = createEl('a', 'social-link');
      anchor.href = url;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      anchor.setAttribute('aria-label', `${label} profile (opens in a new tab)`);
      anchor.append(createIcon(icon, 'icon-sm'), createEl('span', '', label));
      socialsContainer.append(anchor);
    });
  }

  const projectsMetric = document.getElementById('metric-projects');
  if (projectsMetric) {
    projectsMetric.textContent = String(projectCount);
  }

  // Configure Resume button without creating a broken 404 link if PDF isn't uploaded yet.
  const resumeBtn = document.getElementById('resume-btn');
  const resumeNotice = document.getElementById('resume-notice');
  if (resumeBtn) {
    if (profile.resumeUrl) {
      resumeBtn.href = profile.resumeUrl;
      resumeBtn.setAttribute('download', '');
    } else {
      resumeBtn.href = '#contact';
      resumeBtn.addEventListener('click', (event) => {
        event.preventDefault();
        if (resumeNotice) {
          resumeNotice.textContent = `Resume PDF is being updated. Please email ${profile.email} or use the contact form for a copy.`;
        }
      });
    }
  }
}

/**
 * Render About section paragraphs from data/profile.js.
 */
export function renderAbout(profile) {
  const container = document.getElementById('about-prose');
  if (!container) return;

  container.replaceChildren();
  profile.about.forEach((paragraph) => {
    container.append(createEl('p', '', paragraph));
  });
}

/**
 * Render Education timeline from data/profile.js.
 */
export function renderEducation(educationList) {
  const container = document.getElementById('education-timeline');
  if (!container) return;

  container.replaceChildren();
  educationList.forEach((item) => {
    const wrapper = createEl('article', `timeline-item reveal${item.current ? ' is-current' : ''}`);
    const dot = createEl('span', 'timeline-dot');
    dot.setAttribute('aria-hidden', 'true');

    const card = createEl('div', 'timeline-card');
    const meta = createEl('div', 'timeline-meta');
    meta.append(createEl('span', 'timeline-period', item.period));
    if (item.current) {
      meta.append(createEl('span', 'timeline-badge', 'Current'));
    }

    card.append(
      meta,
      createEl('h3', 'timeline-institution', item.institution),
      createEl('p', 'timeline-degree', item.degree),
      createEl('p', 'timeline-detail', item.detail)
    );

    wrapper.append(dot, card);
    container.append(wrapper);
  });
}

/**
 * Render categorized technical skills from data/skills.js.
 */
export function renderSkills(categories) {
  const container = document.getElementById('skills-grid');
  if (!container) return;

  container.replaceChildren();
  categories.forEach((category) => {
    const card = createEl('article', 'skill-card reveal');

    const header = createEl('div', 'skill-card-head');
    const iconBox = createEl('span', 'skill-icon-box');
    iconBox.append(createIcon(category.icon, 'icon-sm'));
    header.append(iconBox, createEl('h3', 'skill-card-title', category.title));

    const tags = createEl('ul', 'tag-list');
    category.skills.forEach((skill) => {
      tags.append(createEl('li', 'tag', skill));
    });

    card.append(header, tags);
    container.append(card);
  });
}

/**
 * Render project cards from data/projects.js.
 * Only renders a Live Demo link when `liveUrl` is provided.
 */
export function renderProjects(projectList, githubProfileUrl) {
  const container = document.getElementById('projects-grid');
  if (!container) return;

  container.replaceChildren();
  projectList.forEach((project) => {
    const card = createEl('article', 'project-card reveal');

    const top = createEl('div', 'project-top');
    top.append(
      createEl('span', 'project-number', project.number),
      createEl('span', 'project-type', project.featured ? 'Featured' : 'Project')
    );

    const featureList = createEl('ul', 'project-features');
    project.features.forEach((feature) => {
      featureList.append(createEl('li', '', feature));
    });

    const stackWrap = createEl('div', 'project-stack');
    const stackList = createEl('ul', 'tag-list');
    stackList.setAttribute('aria-label', `${project.title} technologies`);
    project.technologies.forEach((tech) => {
      stackList.append(createEl('li', 'tag tag-mono', tech));
    });
    stackWrap.append(stackList);

    const links = createEl('div', 'project-links');
    if (project.githubUrl) {
      const repoLink = createEl('a', 'project-link');
      repoLink.href = project.githubUrl;
      repoLink.target = '_blank';
      repoLink.rel = 'noopener noreferrer';
      repoLink.append(createIcon('github', 'icon-sm'), createEl('span', '', 'Source Code'));
      links.append(repoLink);
    } else if (githubProfileUrl) {
      const profileLink = createEl('a', 'project-link project-link-muted');
      profileLink.href = `${githubProfileUrl}?tab=repositories`;
      profileLink.target = '_blank';
      profileLink.rel = 'noopener noreferrer';
      profileLink.append(createIcon('github', 'icon-sm'), createEl('span', '', 'Browse GitHub'));
      links.append(profileLink);
    }

    if (project.liveUrl) {
      const demoLink = createEl('a', 'project-link');
      demoLink.href = project.liveUrl;
      demoLink.target = '_blank';
      demoLink.rel = 'noopener noreferrer';
      demoLink.append(createIcon('external', 'icon-sm'), createEl('span', '', 'Live Demo'));
      links.append(demoLink);
    }

    card.append(
      top,
      createEl('h3', 'project-title', project.title),
      createEl('p', 'project-subtitle', project.subtitle),
      createEl('p', 'project-description', project.description),
      featureList,
      stackWrap,
      links
    );

    container.append(card);
  });
}

/**
 * Render achievements cards from data/achievements.js.
 */
export function renderAchievements(items) {
  const container = document.getElementById('achievements-grid');
  if (!container) return;

  container.replaceChildren();
  items.forEach((item) => {
    const card = createEl('article', 'achievement-card reveal');

    const top = createEl('div', 'achievement-top');
    const iconBox = createEl('span', 'skill-icon-box');
    iconBox.append(createIcon(item.icon, 'icon-sm'));
    top.append(iconBox, createEl('span', 'achievement-category', item.category));

    card.append(
      top,
      createEl('h3', 'achievement-title', item.title),
      createEl('p', 'achievement-desc', item.description)
    );

    container.append(card);
  });
}

/**
 * Render direct contact detail cards (Email with copy button, GitHub, LinkedIn).
 */
export function renderContactDetails(profile) {
  const container = document.getElementById('contact-details-list');
  if (!container) return;

  container.replaceChildren();

  // Email row with one-click copy button
  const emailCard = createEl('div', 'contact-detail-card');
  const emailLink = createEl('a', 'contact-detail-link');
  emailLink.href = `mailto:${profile.email}`;
  const emailIcon = createEl('span', 'skill-icon-box');
  emailIcon.append(createIcon('mail', 'icon-sm'));
  const emailMeta = createEl('span', 'contact-detail-meta');
  emailMeta.append(
    createEl('span', 'contact-detail-label', 'Email'),
    createEl('span', 'contact-detail-value', profile.email)
  );
  emailLink.append(emailIcon, emailMeta);

  const copyBtn = createEl('button', 'button button-ghost');
  copyBtn.type = 'button';
  copyBtn.setAttribute('aria-label', 'Copy email address');
  copyBtn.dataset.copyEmail = profile.email;
  copyBtn.append(createIcon('copy', 'icon-sm'), createEl('span', '', 'Copy'));
  emailCard.append(emailLink, copyBtn);
  container.append(emailCard);

  const socialItems = [
    { label: 'GitHub', value: 'github.com/Jatin-A03', url: profile.social.github, icon: 'github' },
    { label: 'LinkedIn', value: profile.social.linkedin ? 'View LinkedIn Profile' : '', url: profile.social.linkedin, icon: 'linkedin' },
  ];

  socialItems.forEach(({ label, value, url, icon }) => {
    if (!url) return;
    const card = createEl('div', 'contact-detail-card');
    const link = createEl('a', 'contact-detail-link');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    const iconBox = createEl('span', 'skill-icon-box');
    iconBox.append(createIcon(icon, 'icon-sm'));
    const meta = createEl('span', 'contact-detail-meta');
    meta.append(
      createEl('span', 'contact-detail-label', label),
      createEl('span', 'contact-detail-value', value)
    );
    link.append(iconBox, meta);
    card.append(link, createIcon('external', 'icon-sm'));
    container.append(card);
  });
}

/**
 * Render footer links cleanly from data/profile.js.
 */
export function renderFooterLinks(profile) {
  const container = document.getElementById('footer-links');
  if (!container) return;

  container.replaceChildren();
  const items = [
    { label: 'GitHub', url: profile.social.github },
    { label: 'LinkedIn', url: profile.social.linkedin },
    { label: 'LeetCode', url: profile.social.leetcode },
    { label: 'Codeforces', url: profile.social.codeforces },
    { label: 'Email', url: `mailto:${profile.email}`, external: false },
  ];

  items.forEach(({ label, url, external = true }) => {
    if (!url) return;
    const link = createEl('a', '', label);
    link.href = url;
    if (external) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    container.append(link);
  });
}
