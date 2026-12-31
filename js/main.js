// Keep the navigation visible and switch to a white background once it crosses the hero.
const siteHeader = document.querySelector('.site-header');
const pageHero = document.querySelector('[data-hero]');

if (siteHeader && pageHero) {
  const updateHeader = () => {
    const height = siteHeader.offsetHeight;
    document.documentElement.style.setProperty('--header-offset', height + 'px');

    const pastHero = pageHero.getBoundingClientRect().bottom <= height;
    const menuOpen = siteHeader.querySelector('.navbar-collapse.show, .navbar-collapse.collapsing');
    const solid = pastHero || Boolean(menuOpen);
    siteHeader.classList.toggle('bg-white', solid);
    siteHeader.classList.toggle('border-bottom', solid);
  };

  window.addEventListener('scroll', updateHeader, { passive: true });
  window.addEventListener('resize', updateHeader);
  window.addEventListener('load', updateHeader);
  new ResizeObserver(updateHeader).observe(siteHeader);
  updateHeader();
}

// Pause/play the background video, including reduced-motion preferences.
document.querySelectorAll('[data-hero]').forEach((hero) => {
  const video = hero.querySelector('video');
  const button = hero.querySelector('[data-video-toggle]');
  if (!video) return;

  const update = () => {
    if (!button) return;
    button.textContent = video.paused ? 'Play video' : 'Pause video';
    button.setAttribute('aria-label', video.paused ? 'Play background video' : 'Pause background video');
  };

  video.addEventListener('play', update);
  video.addEventListener('pause', update);
  video.addEventListener('error', () => {
    video.hidden = true;
    if (button) button.hidden = true;
  });
  button?.addEventListener('click', () => {
    if (video.paused) video.play().catch(update);
    else video.pause();
  });

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) video.pause();
  update();
});

// Close the mobile navigation after a section link is chosen.
document.querySelectorAll('#site-nav .nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    const nav = document.querySelector('#site-nav');
    if (nav && nav.classList.contains('show') && window.bootstrap) {
      bootstrap.Collapse.getOrCreateInstance(nav).hide();
    }
  });
});

// Set this to the new BrickMMO List API endpoint once it is available.
// The API should accept POST email=<address>, allow CORS and return JSON:
// { "success": true } or { "success": false, "message": "..." }.
const newsletterApiUrl = '';

document.querySelectorAll('[data-newsletter]').forEach((form) => {
  const status = form.querySelector('[role="status"]');
  const button = form.querySelector('button[type="submit"]');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    if (!newsletterApiUrl) {
      status.textContent = 'Email registration is not connected yet.';
      return;
    }

    button.disabled = true;
    form.setAttribute('aria-busy', 'true');
    status.textContent = 'Registering…';
    status.classList.remove('text-danger', 'text-success');

    try {
      const response = await fetch(newsletterApiUrl, {
        method: 'POST',
        body: new URLSearchParams(new FormData(form)),
        headers: { Accept: 'application/json' }
      });
      const result = await response.json();
      if (!response.ok || result.success !== true) {
        throw new Error(result.message || 'Unable to register. Please try again.');
      }
      form.reset();
      status.textContent = 'Thank you! You have been registered.';
      status.classList.add('text-success');
    } catch (error) {
      status.textContent = 'Unable to register. Please try again later.';
      status.classList.add('text-danger');
    } finally {
      button.disabled = false;
      form.removeAttribute('aria-busy');
    }
  });
});
