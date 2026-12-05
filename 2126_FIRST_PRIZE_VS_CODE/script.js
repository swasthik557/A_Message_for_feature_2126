(() => {
  'use strict';

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const toast = $('#toast');
  let toastTimer;
  let lastFocused = null;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
  }

  // Mobile navigation
  const menuToggle = $('#menuToggle');
  const primaryNav = $('#primaryNav');

  function setMenuState(open) {
    primaryNav.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  }

  menuToggle.addEventListener('click', () => {
    const isOpen = primaryNav.classList.contains('open');
    setMenuState(!isOpen);
  });

  $$('#primaryNav a').forEach(link => {
    link.addEventListener('click', () => setMenuState(false));
  });

  document.addEventListener('click', event => {
    if (
      primaryNav.classList.contains('open') &&
      !primaryNav.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      setMenuState(false);
    }
  });

  // Scroll progress + active nav state + reveal animation
  const topProgress = $('#topProgress');
  function updateProgress() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const value = max > 0 ? (window.scrollY / max) * 100 : 0;
    topProgress.style.width = `${Math.min(100, Math.max(0, value))}%`;
  }
  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    $$('.reveal').forEach(element => observer.observe(element));
  } else {
    $$('.reveal').forEach(element => element.classList.add('is-visible'));
  }

  // Highlight active navigation link based on scroll position
  const navLinks = $$('#primaryNav a[href^="#"]');
  const observedSections = navLinks
    .map(link => $(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length) {
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = `#${entry.target.id}`;
          navLinks.forEach(link => {
            const isMatch = link.getAttribute('href') === id;
            link.classList.toggle('is-active', isMatch);
            if (isMatch) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
          });
        }
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    observedSections.forEach(section => navObserver.observe(section));
  }

  // Archive file modal
  const fileData = {
    ocean: {
      code: 'FILE_001 / EARTH ARCHIVE',
      title: 'The Last Blue Ocean',
      image: 'images/file-001-ocean.jpg',
      status: 'DECODE STATUS: 87.4% · ENVIRONMENTAL ALERT',
      body: '“We used to measure wealth in land, energy and the things we could build. Then the coastlines changed. By 2126, clean water became the most carefully protected resource on Earth. We are not sending this to frighten you. We are sending it because you still have choices.”',
      quote: '“Every drop we save is a future we protect. Every river we restore is a promise we keep.”'
    },
    memory: {
      code: 'FILE_002 / SCIENCE ARCHIVE',
      title: 'The Memory Engine',
      image: 'images/file-002-memory.jpg',
      status: 'DECODE STATUS: 64.1% · TECHNOLOGY BRIEF',
      body: '“We learned to preserve more than photographs and recordings. The Memory Engine became a living library of language, craft, discovery and personal stories. But the machine could store a memory; only a human could decide what it meant.”',
      quote: '“Memories preserve where we have been. Wisdom decides who we become.”'
    },
    humanity: {
      code: 'FILE_003 / CIVILIZATION ARCHIVE',
      title: 'The Last Question',
      image: 'images/file-003-humanity.jpg',
      status: 'DECODE STATUS: 92.0% · PERSONAL MESSAGE',
      body: '“Your devices became smarter. Your cities became faster. Your world became more connected. Yet the question we kept asking was simple: did we become kinder? Please protect the things that cannot be automated — courage, care, wonder and the time you give one another.”',
      quote: '“Let technology change the world, but never let it change the goodness in our hearts.”'
    },
    first: {
      code: 'FIRST CONTACT / OPEN CHANNEL',
      title: 'To the people of 2026',
      status: 'DECODE STATUS: PARTIAL · ORIGIN: 2126',
      lead: 'To whoever is listening in 2026: you still have time.',
      focus: 'Start with the water.',
      quote: '“The future is not written yet. Every choice you make today can change the world someone inherits tomorrow.”'
    }
  };

  const modal = $('#fileModal');
  const modalClose = $('#modalClose');
  const modalBody = $('#modalBody');
  const modalQuote = $('#modalQuote');
  const modalMedia = $('#modalMedia');
  const modalImage = $('#modalImage');
  const modalThemeClasses = ['is-first-opening', 'modal-theme-ocean', 'modal-theme-memory', 'modal-theme-humanity'];

  function openFile(key) {
    const data = fileData[key] || fileData.first;
    const isFirst = key === 'first';
    lastFocused = document.activeElement;
    $('#modalCode').textContent = data.code;
    $('#modalTitle').textContent = data.title;
    $('#modalStatus').textContent = data.status;

    modal.classList.remove(...modalThemeClasses);
    if (isFirst) {
      modalMedia.hidden = true;
      modalImage.removeAttribute('src');
      modalBody.innerHTML = '';
      const leadSpan = document.createElement('span');
      leadSpan.className = 'first-msg-line first-msg-lead';
      leadSpan.textContent = `“${data.lead}`;
      const focusSpan = document.createElement('span');
      focusSpan.className = 'first-msg-line first-msg-focus';
      focusSpan.textContent = `${data.focus}”`;
      modalBody.append(leadSpan, focusSpan);
      modalQuote.textContent = data.quote;
      modalQuote.hidden = false;
      void modal.offsetWidth;
      modal.classList.add('is-first-opening');
    } else {
      modalImage.src = data.image || '';
      modalImage.alt = data.title;
      modalMedia.hidden = !data.image;
      modalBody.textContent = data.body;
      modalQuote.textContent = data.quote;
      modalQuote.hidden = false;
      void modal.offsetWidth;
      modal.classList.add(`modal-theme-${key}`);
    }

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    modalClose.focus({ preventScroll: true });
  }

  function closeFile() {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lastFocused && document.contains(lastFocused) && typeof lastFocused.focus === 'function') {
      lastFocused.focus({ preventScroll: true });
    }
  }

  $$('.open-file').forEach(button => {
    button.addEventListener('click', () => openFile(button.dataset.file));
  });

  $$('.archive-card').forEach(card => {
    card.addEventListener('click', event => {
      if (event.target.closest('button, a')) return;
      const btn = $('.open-file', card);
      if (btn) openFile(btn.dataset.file);
    });
  });

  $('#decodeHero').addEventListener('click', () => openFile('first'));
  modalClose.addEventListener('click', closeFile);
  $('#modalDone').addEventListener('click', closeFile);
  modal.addEventListener('click', event => {
    if (event.target === modal) closeFile();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      if (modal.classList.contains('open')) {
        closeFile();
      } else if (primaryNav.classList.contains('open')) {
        setMenuState(false);
        menuToggle.focus();
      }
    }
    if (event.key === 'Tab' && modal.classList.contains('open')) {
      const focusables = $$('button, a[href], input, textarea', modal).filter(el => !el.disabled);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  // Interactive time navigator
  const yearSlider = $('#yearSlider');
  const milestoneButtons = $$('.milestone-btn');
  const timelineEventBox = $('.timeline-event');
  const yearCaptionEl = $('#yearCaption');
  let lastEventYear = null;
  const timelineEvents = [
    { year: 2026, title: 'The first signal', description: 'A message arrives from a century ahead. The Temporal Archive opens its doors to the world.', caption: 'THE SIGNAL ARRIVES' },
    { year: 2048, title: 'The living coastline', description: 'The archive records a generation of restoration projects that begin to reshape the relationship between cities and the sea.', caption: 'A TURNING POINT' },
    { year: 2075, title: 'The open knowledge pact', description: 'Research institutions begin sharing scientific discoveries and cultural records through a common public knowledge network.', caption: 'KNOWLEDGE GOES PUBLIC' },
    { year: 2100, title: 'The memory libraries', description: 'Communities preserve endangered languages, local histories and personal stories in accessible digital archives.', caption: 'MEMORY IS PROTECTED' },
    { year: 2126, title: 'The message is sent', description: 'A future research team transmits fragments of its century to the people who still have time to shape it.', caption: 'THE ORIGIN YEAR' }
  ];

  function triggerFade(el) {
    if (!el || reduceMotion) return;
    el.classList.remove('is-updating');
    void el.offsetWidth;
    el.classList.add('is-updating');
  }

  function updateTimeline() {
    const year = Number(yearSlider.value);
    let event = timelineEvents[0];
    for (const item of timelineEvents) {
      if (year >= item.year) event = item;
    }

    const eventChanged = lastEventYear !== null && lastEventYear !== event.year;
    lastEventYear = event.year;

    $('#selectedYear').textContent = year;
    yearCaptionEl.textContent = event.caption;
    $('#eventIndex').textContent = `EVENT ${String(timelineEvents.indexOf(event) + 1).padStart(2, '0')}`;
    $('#eventTitle').textContent = event.title;
    $('#eventDescription').textContent = event.description;

    if (eventChanged) {
      triggerFade(timelineEventBox);
      triggerFade(yearCaptionEl);
    }

    const yearsLeft = 2126 - year;
    if (yearsLeft === 0) {
      $('#distanceValue').textContent = 'ORIGIN YEAR REACHED';
    } else if (yearsLeft === 1) {
      $('#distanceValue').textContent = '1 YEAR TO ORIGIN';
    } else {
      $('#distanceValue').textContent = `${yearsLeft} YEARS TO ORIGIN`;
    }

    milestoneButtons.forEach(btn => {
      const btnYear = Number(btn.dataset.year);
      const isActive = btnYear === event.year;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-pressed', String(isActive));
    });

    const pct = ((year - 2026) / 100) * 100;
    yearSlider.style.background = `linear-gradient(90deg, #c7a45d ${pct}%, #324237 ${pct}%)`;
  }

  milestoneButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      yearSlider.value = btn.dataset.year;
      updateTimeline();
    });
  });

  yearSlider.addEventListener('input', updateTimeline);
  updateTimeline();

  // Reply-to-the-future interaction (front-end simulation only)
  const replyForm = $('#replyForm');
  const replyName = $('#replyName');
  const replyMessage = $('#replyMessage');
  const charCount = $('#charCount');
  const replySubmitBtn = $('#replySubmitBtn');
  const replyBtnLabel = $('.btn-label', replySubmitBtn);

  function resetSubmitButton() {
    if (replyBtnLabel && replyBtnLabel.textContent !== 'Send to 2126') {
      replyBtnLabel.textContent = 'Send to 2126';
    }
    replySubmitBtn.classList.remove('is-sent');
  }

  replyName.addEventListener('input', resetSubmitButton);
  replyMessage.addEventListener('input', () => {
    const len = replyMessage.value.length;
    charCount.textContent = `${len} / 240`;
    charCount.classList.toggle('is-near-limit', len >= 210);
    resetSubmitButton();
  });

  replyForm.addEventListener('submit', event => {
    event.preventDefault();
    const name = replyName.value.trim();
    const message = replyMessage.value.trim();

    if (!name) {
      showToast('Enter your call sign before transmitting.');
      replyName.focus();
      return;
    }
    if (!message) {
      showToast('Write a message to 2126 before transmitting.');
      replyMessage.focus();
      return;
    }

    const packetId = `2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const packet = `PACKET ${packetId} · FROM: ${name.toUpperCase()} · STATUS: SIMULATED LOCALLY (NOT SENT OR STORED ONLINE) · “${message}”`;
    const result = $('#replyResult');
    result.textContent = packet;
    result.hidden = false;
    if (!reduceMotion) {
      result.classList.remove('is-success');
      replySubmitBtn.classList.remove('is-sent');
      void result.offsetWidth;
      result.classList.add('is-success');
      replySubmitBtn.classList.add('is-sent');
    }
    showToast('Reply prepared in local simulation only.');
    if (replyBtnLabel) replyBtnLabel.textContent = 'Reply prepared ✓';
  });

  // FILE_001: Natural deep-blue ocean water movement (no white overlays or foam)
  const oceanCanvas = $('#oceanCanvas');
  if (oceanCanvas && !reduceMotion) {
    const ctx = oceanCanvas.getContext('2d');
    const container = oceanCanvas.parentElement;
    let width = 0;
    let height = 0;
    let rafId = null;
    let isInView = true;

    function resizeOceanCanvas() {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      oceanCanvas.width = Math.round(width * dpr);
      oceanCanvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resizeOceanCanvas();
    if ('ResizeObserver' in window) {
      new ResizeObserver(resizeOceanCanvas).observe(container);
    } else {
      window.addEventListener('resize', resizeOceanCanvas, { passive: true });
    }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => {
        isInView = entries[0].isIntersecting;
        if (isInView && !rafId) {
          rafId = requestAnimationFrame(drawOcean);
        }
      }, { threshold: 0.05 }).observe(container);
    }

    function drawBlueSwell(progress, t, seed) {
      const eased = 1 - Math.pow(1 - progress, 1.5);
      const yBase = height * (1.02 - eased * 0.43);
      const depth = 1 - eased;
      const fade = Math.sin(Math.min(1, Math.max(0, progress)) * Math.PI);
      if (fade <= 0.04) return;

      for (let seg = 0; seg < 3; seg++) {
        const segCenter = 0.16 + seg * 0.34 + Math.sin(seed * 1.9 + seg * 2.7 + t * 0.25) * 0.06;
        const segHalfW = 0.14 + (seg % 2) * 0.05;
        const x0 = Math.max(0, segCenter - segHalfW);
        const x1 = Math.min(1, segCenter + segHalfW);
        const steps = 12;
        const pts = [];

        for (let s = 0; s <= steps; s++) {
          const xNorm = x0 + (s / steps) * (x1 - x0);
          const x = xNorm * width;
          const slant = xNorm * (7 + depth * 11);
          const undulate =
            Math.sin(xNorm * 10 + t * 1.15 + seed * 2.1) * (1.8 + depth * 2.4) +
            Math.cos(xNorm * 18 - t * 0.85 + seg) * (0.9 + depth * 1.1);
          pts.push({ x, y: yBase + slant + undulate });
        }

        const swellAlpha = (0.18 + depth * 0.12) * fade;
        const grad = ctx.createLinearGradient(pts[0].x, 0, pts[pts.length - 1].x, 0);
        grad.addColorStop(0, 'rgba(32, 118, 148, 0)');
        grad.addColorStop(0.5, `rgba(48, 148, 178, ${swellAlpha.toFixed(3)})`);
        grad.addColorStop(1, 'rgba(32, 118, 148, 0)');

        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.0 + depth * 1.5;
        ctx.lineCap = 'round';
        ctx.stroke();

        const bodyGrad = ctx.createLinearGradient(0, yBase, 0, yBase + 16);
        bodyGrad.addColorStop(0, `rgba(22, 86, 116, ${(swellAlpha * 0.65).toFixed(3)})`);
        bodyGrad.addColorStop(1, 'rgba(10, 38, 56, 0)');
        ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y + 10 + depth * 8);
        ctx.lineTo(pts[0].x, pts[0].y + 10 + depth * 8);
        ctx.closePath();
        ctx.fillStyle = bodyGrad;
        ctx.fill();
      }
    }

    function drawOcean(now) {
      if (!isInView) {
        rafId = null;
        return;
      }

      const t = now * 0.001;
      ctx.clearRect(0, 0, width, height);

      // Subtle deep-blue/teal reflections beneath the distant skyline
      const refX = width * (0.64 + Math.sin(t * 0.38) * 0.016);
      const refY = height * 0.64;
      for (let i = 0; i < 6; i++) {
        const y = refY + i * 9 + Math.sin(t * 0.95 + i) * 1.6;
        const w = (24 + i * 9) * (0.86 + 0.14 * Math.sin(t * 1.2 + i * 1.4));
        const x = refX + Math.sin(t * 0.75 + i * 1.7) * 6;
        const grad = ctx.createLinearGradient(x - w, y, x + w, y);
        grad.addColorStop(0, 'rgba(34, 125, 152, 0)');
        grad.addColorStop(0.5, `rgba(52, 162, 188, ${(0.16 - i * 0.02).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(34, 125, 152, 0)');
        ctx.fillStyle = grad;
        ctx.fillRect(x - w, y, w * 2, 2.2);
      }

      // Continuous deep-blue water swells moving gently toward the shore
      const bandCount = 5;
      for (let b = 0; b < bandCount; b++) {
        const progress = ((t * 0.14) + b / bandCount) % 1;
        drawBlueSwell(progress, t, b);
      }

      rafId = requestAnimationFrame(drawOcean);
    }

    rafId = requestAnimationFrame(drawOcean);
  }
})();
