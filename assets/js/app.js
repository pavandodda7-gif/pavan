(() => {
  'use strict';
  const data = window.FAMILY_GIFT;
  if (!data) return;
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  const imageURL = path => encodeURI(path);

  const memberGrid = $('#member-grid');
  memberGrid.innerHTML = data.members.map(member => `<button class="member-card" type="button" data-member="${escapeHTML(member.id)}" aria-label="Open ${escapeHTML(member.relationship)} profile for ${escapeHTML(member.name)}"><img src="${imageURL(member.image)}" alt="Family photograph for ${escapeHTML(member.name)}" loading="lazy"><span class="member-card-copy"><span>${escapeHTML(member.relationship)}</span><h3>${escapeHTML(member.name)}</h3><p>${escapeHTML(member.message)}</p></span><span class="card-arrow" aria-hidden="true">↗</span></button>`).join('');

  const galleryGrid = $('#gallery-grid');
  galleryGrid.innerHTML = data.photos.map((photo, index) => `<button class="gallery-card" type="button" data-photo-index="${index}" data-category="${escapeHTML(photo.category)}" aria-label="Open photo: ${escapeHTML(photo.caption)}, ${escapeHTML(photo.date)}"><img src="${imageURL(photo.image)}" alt="${escapeHTML(photo.caption)}" loading="lazy"><span class="gallery-caption"><strong>${escapeHTML(photo.caption)}</strong><span>${escapeHTML(photo.date)}</span></span></button>`).join('');

  $('#timeline-list').innerHTML = data.timeline.map(item => `<article class="timeline-item"><span class="timeline-dot" aria-hidden="true">✦</span><div class="timeline-copy"><time>${escapeHTML(item.date)}</time><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.text)}</p></div>${item.image ? `<img src="${imageURL(item.image)}" alt="${escapeHTML(item.title)}" loading="lazy">` : ''}</article>`).join('');
  $('#letter-grid').innerHTML = data.members.map(member => `<button class="letter-card" type="button" data-letter="${escapeHTML(member.id)}"><span class="letter-icon" aria-hidden="true">✉</span><h3>For ${escapeHTML(member.name)}</h3><p>${escapeHTML(member.message)}</p><span class="letter-link">Read my letter →</span></button>`).join('');

  const memberDialog = $('#member-dialog');
  const closeDialogOnBackdrop = dialog => dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  $$('.member-card').forEach(card => card.addEventListener('click', () => {
    const member = data.members.find(item => item.id === card.dataset.member);
    if (!member) return;
    $('.member-dialog-content', memberDialog).innerHTML = `<img src="${imageURL(member.image)}" alt="Family photograph for ${escapeHTML(member.name)}"><p class="eyebrow">${escapeHTML(member.relationship)}</p><h2 id="member-dialog-name">${escapeHTML(member.name)}</h2><p>${escapeHTML(member.message)}</p><p>${escapeHTML(member.letter)}</p>`;
    memberDialog.showModal();
  }));
  const letterDialog = $('#letter-dialog');
  $$('.letter-card').forEach(card => card.addEventListener('click', () => {
    const member = data.members.find(item => item.id === card.dataset.letter);
    if (!member) return;
    $('.letter-reading', letterDialog).innerHTML = `<p class="eyebrow">A letter from my heart</p><h2 id="letter-dialog-title">For ${escapeHTML(member.name)}</h2><p>${escapeHTML(member.letter)}</p><p class="signoff">With all my love, always ♥</p>`;
    letterDialog.showModal();
  }));
  $$('.dialog-close').forEach(button => button.addEventListener('click', () => button.closest('dialog').close()));
  [memberDialog, letterDialog].forEach(closeDialogOnBackdrop);
  $$('dialog').forEach(dialog => {
    dialog.addEventListener('close', () => { if (!$('dialog[open]')) document.body.classList.remove('has-dialog'); });
    dialog.addEventListener('click', () => document.body.classList.add('has-dialog'));
  });

  const lightbox = $('#lightbox');
  let currentPhoto = 0;
  const visiblePhotos = () => $$('.gallery-card:not([hidden])');
  const openPhoto = index => {
    const cards = visiblePhotos();
    if (!cards.length) return;
    currentPhoto = (index + cards.length) % cards.length;
    const card = cards[currentPhoto], image = $('img', card), caption = $('.gallery-caption', card);
    $('figure img', lightbox).src = image.src;
    $('figure img', lightbox).alt = image.alt;
    $('figcaption', lightbox).textContent = `${$('strong', caption).textContent} · ${$('span', caption).textContent}`;
    if (!lightbox.open) lightbox.showModal();
  };
  $$('.gallery-card').forEach(card => card.addEventListener('click', () => openPhoto(visiblePhotos().indexOf(card))));
  $('.lightbox-close').addEventListener('click', () => lightbox.close());
  $('.lightbox-prev').addEventListener('click', () => openPhoto(currentPhoto - 1));
  $('.lightbox-next').addEventListener('click', () => openPhoto(currentPhoto + 1));
  lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });
  document.addEventListener('keydown', event => {
    if (!lightbox.open) return;
    if (event.key === 'ArrowRight') openPhoto(currentPhoto + 1);
    if (event.key === 'ArrowLeft') openPhoto(currentPhoto - 1);
  });

  $$('.filter-button').forEach(button => button.addEventListener('click', () => {
    $$('.filter-button').forEach(item => { item.classList.toggle('is-active', item === button); item.setAttribute('aria-pressed', String(item === button)); });
    $$('.gallery-card').forEach(card => { card.hidden = button.dataset.filter !== 'all' && card.dataset.category !== button.dataset.filter; });
  }));

  const menuToggle = $('.menu-toggle'), nav = $('#site-nav');
  menuToggle.addEventListener('click', () => {
    const open = menuToggle.getAttribute('aria-expanded') !== 'true';
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    nav.classList.toggle('is-open', open);
  });
  $$('.site-nav a').forEach(link => link.addEventListener('click', () => { nav.classList.remove('is-open'); menuToggle.setAttribute('aria-expanded', 'false'); menuToggle.setAttribute('aria-label', 'Open navigation'); }));

  const audio = $('#background-music'), musicButton = $('.music-toggle');
  musicButton.addEventListener('click', async () => {
    if (audio.paused) {
      try { await audio.play(); musicButton.setAttribute('aria-pressed', 'true'); $('.music-label', musicButton).textContent = 'Pause music'; musicButton.setAttribute('aria-label', 'Pause background music'); }
      catch { showToast('Music could not be played. Check that the local audio file is available.'); }
    } else { audio.pause(); musicButton.setAttribute('aria-pressed', 'false'); $('.music-label', musicButton).textContent = 'Play music'; musicButton.setAttribute('aria-label', 'Play background music'); }
  });
  audio.addEventListener('ended', () => { musicButton.setAttribute('aria-pressed', 'false'); $('.music-label', musicButton).textContent = 'Play music'; });

  const surpriseButton = $('#reveal-surprise'), surpriseMessage = $('#surprise-message'), heartField = $('#heart-field');
  surpriseButton.addEventListener('click', () => {
    const expanded = surpriseButton.getAttribute('aria-expanded') === 'true';
    surpriseButton.setAttribute('aria-expanded', String(!expanded));
    surpriseButton.innerHTML = expanded ? 'Open your surprise <span aria-hidden="true">♡</span>' : 'Keep this close <span aria-hidden="true">♥</span>';
    surpriseMessage.hidden = expanded;
    if (!expanded) {
      for (let i = 0; i < 13; i++) {
        const heart = document.createElement('span'); heart.className = 'floating-heart'; heart.textContent = i % 3 === 0 ? '✦' : '♥';
        heart.style.left = `${8 + Math.random() * 84}%`; heart.style.bottom = `${Math.random() * 12}px`; heart.style.animationDelay = `${Math.random() * .8}s`; heart.style.fontSize = `${12 + Math.random() * 18}px`;
        heartField.append(heart); heart.addEventListener('animationend', () => heart.remove(), { once: true });
      }
    }
  });

  const revealItems = $$('.reveal');
  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); } }), { threshold: .12 });
    revealItems.forEach(item => observer.observe(item));
  } else revealItems.forEach(item => item.classList.add('is-visible'));
  $('#year').textContent = new Date().getFullYear();
  function showToast(message) { const toast = $('#toast'); toast.textContent = message; toast.classList.add('show'); window.setTimeout(() => toast.classList.remove('show'), 3500); }
})();
