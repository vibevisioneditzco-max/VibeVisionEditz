const cursor = document.querySelector('.cursor');
if (cursor) window.addEventListener('pointermove', event => {
  cursor.style.left = event.clientX + 'px';
  cursor.style.top = event.clientY + 'px';
});

const revealEls = document.querySelectorAll('.reveal');
if (revealEls.length) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  }), { threshold: .14 });

  revealEls.forEach(element => observer.observe(element));
}

const textSelector = 'h1,h2,h3,h4,p,.eyebrow,.hero-mark,.hero-count,.scroll-cue,.line-link,.nav-links a,.nav-cta,.template-label,.template-foot,.template-caption,.video-meta span,.video-corner,.video-duration,.footer-bottom,.tier-label,.cap-number,.process-step>span:first-child,.robot-tag,.robot-coordinate';
const textObserver = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) {
    entry.target.classList.add('text-enter');
    textObserver.unobserve(entry.target);
  }
}), { threshold: .08 });
document.querySelectorAll(textSelector).forEach((element, index) => {
  if (element.matches('h1') && element.querySelector('.hero-line')) return;
  if (element.classList.contains('counter') || element.closest('.type-loop')) return;
  element.style.setProperty('--text-delay', (index % 5 * 45) + 'ms');
  textObserver.observe(element);
});

const countEl = document.querySelector('.counter[data-count]');
if (countEl) {
  let counted = false;
  new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !counted) {
      counted = true;
      const start = performance.now(), duration = 1900;
      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        countEl.textContent = Math.floor((1 - Math.pow(1 - progress, 4)) * Number(countEl.dataset.count || 500000)).toLocaleString() + '+';
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }
  }, { threshold: .5 }).observe(countEl);
}

const people = document.getElementById('people');
if (people) {
  document.getElementById('next')?.addEventListener('click', () => people.append(people.firstElementChild));
  document.getElementById('prev')?.addEventListener('click', () => people.prepend(people.lastElementChild));
}

const robotStage = document.querySelector('.robot-stage');
if (robotStage) {
  robotStage.addEventListener('pointermove', event => {
    const bounds = robotStage.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    robotStage.style.setProperty('--stage-y', (x * 9) + 'deg');
    robotStage.style.setProperty('--stage-x', (-y * 7) + 'deg');
  });
  robotStage.addEventListener('pointerleave', () => {
    robotStage.style.setProperty('--stage-y', '0deg');
    robotStage.style.setProperty('--stage-x', '0deg');
  });
}

document.querySelectorAll('.play-trigger').forEach(button => button.addEventListener('click', () => {
  const frame = button.closest('.video-frame');
  const player = document.createElement('video');
  player.className = 'local-reel';
  player.src = frame.dataset.videoSrc;
  player.controls = true;
  player.autoplay = true;
  player.playsInline = true;
  player.preload = 'metadata';
  player.setAttribute('aria-label', 'Selected VibeVision Editz film');
  frame.replaceChildren(player);
  player.play().catch(() => { player.controls = true; });
}));

document.querySelectorAll('[data-contact-form]').forEach(form => form.addEventListener('submit', () => {
  const replyTo = form.querySelector('[name="_replyto"]');
  if (replyTo) replyTo.value = form.elements.email.value;
}));

const brandTrack = document.querySelector('.brand-track');
const brandTemplate = brandTrack?.querySelector('.brand-group');
if (brandTrack && brandTemplate) {
  const updateBrandLoop = () => {
    const groupWidth = brandTemplate.getBoundingClientRect().width;
    if (!groupWidth) return;
    const copiesNeeded = Math.max(2, Math.ceil(window.innerWidth / groupWidth) + 1);
    while (brandTrack.children.length < copiesNeeded) {
      const copy = brandTemplate.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      brandTrack.appendChild(copy);
    }
    while (brandTrack.children.length > copiesNeeded) brandTrack.lastElementChild.remove();
    brandTrack.style.setProperty('--brand-distance', `${-groupWidth}px`);
  };
  updateBrandLoop();
  window.addEventListener('resize', updateBrandLoop, { passive: true });
}
