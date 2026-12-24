import { profile } from '../data/profile.js';
import { skillCategories } from '../data/skills.js';
import { projects } from '../data/projects.js';
import { achievements } from '../data/achievements.js';
import {
  renderHeroProfile,
  renderAbout,
  renderEducation,
  renderSkills,
  renderProjects,
  renderAchievements,
  renderContactDetails,
  renderFooterLinks,
} from './components/renderers.js';
import { loadCodingStats } from './components/coding-stats.js';
import { initContactForms } from './components/contact-form.js';
import { initNavigation } from './navigation.js';
import { initAnimations } from './animations.js';

function init() {
  // Render data-driven sections (each renderer safely exits if its container is absent).
  renderHeroProfile(profile, projects.length);
  renderAbout(profile);
  renderEducation(profile.education);
  renderSkills(skillCategories);
  renderProjects(projects, profile.social.github);
  renderAchievements(achievements);
  renderContactDetails(profile);
  renderFooterLinks(profile);

  // Set current copyright year cleanly.
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Initialize interactive features.
  initNavigation();
  initContactForms(profile);
  initAnimations();

  // Fetch automated coding profile JSON stats (non-blocking).
  loadCodingStats();
}

init();
