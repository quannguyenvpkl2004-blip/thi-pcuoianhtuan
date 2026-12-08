/* ==========================================================================
   THIỆP MỜI CƯỚI TRỰC TUYẾN: HOÀNG NGHIÊM TUẤN & CẨM NGỌC ÁNH (01.01.2027)
   - Rèm Song Hỷ tròn tách đôi
   - Phong bì mở trồi ảnh cô dâu chú rể
   - Chữ Hỷ (囍) rơi lơ lửng toàn màn hình
   - Nhạc nền Lễ Đường tự phát
   - Tab Nhà Trai / Nhà Gái, Countdown 01/01/2027, Album Slider, RSVP & QR
========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* 1. Cá nhân hóa tên khách mời qua URL (?invite=TenKhach) */
  const urlParams = new URLSearchParams(window.location.search);
  const inviteParam = urlParams.get('invite') || urlParams.get('guest');
  const guestDisplay = document.getElementById('guest-display-name');
  const rsvpNameInput = document.getElementById('rsvp-name');

  if (inviteParam && inviteParam.trim() !== '') {
    const cleanName = inviteParam.trim().replace(/[-_+]/g, ' ');
    if (guestDisplay) guestDisplay.textContent = cleanName;
    if (rsvpNameInput && !rsvpNameInput.value) rsvpNameInput.value = cleanName;
  }

  /* 2. Nhạc nền Lễ Đường: Tự phát & mở khóa ngay khi người dùng chạm/nhấp */
  const bgMusic = document.getElementById('bg-music');
  const musicBtn = document.getElementById('music-toggle');
  let userPaused = false;

  function updateMusicUI() {
    if (!bgMusic || !musicBtn) return;
    musicBtn.classList.toggle('playing', !bgMusic.paused);
  }

  function tryPlayMusic() {
    if (!bgMusic || userPaused) return;
    bgMusic.volume = 0.65;
    bgMusic.play()
      .then(() => {
        updateMusicUI();
        ['pointerdown', 'touchstart', 'click', 'keydown', 'scroll'].forEach((ev) => {
          window.removeEventListener(ev, unlockMusic, { passive: true });
        });
      })
      .catch(() => {
        updateMusicUI();
      });
  }

  function unlockMusic() {
    if (!userPaused && bgMusic && bgMusic.paused) {
      tryPlayMusic();
    }
  }

  ['pointerdown', 'touchstart', 'click', 'keydown', 'scroll'].forEach((ev) => {
    window.addEventListener(ev, unlockMusic, { passive: true });
  });

  bgMusic?.addEventListener('play', updateMusicUI);
  bgMusic?.addEventListener('pause', updateMusicUI);
  tryPlayMusic();

  musicBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!bgMusic) return;
    if (bgMusic.paused) {
      userPaused = false;
      tryPlayMusic();
    } else {
      userPaused = true;
      bgMusic.pause();
      updateMusicUI();
    }
  });

  /* 3. Hiệu ứng rèm đỏ Song Hỷ tròn tách đôi khi vừa mở thiệp */
  const curtainIntro = document.getElementById('curtain-intro');
  if (curtainIntro) {
    setTimeout(() => {
      curtainIntro.classList.add('open');
      setTimeout(() => {
        curtainIntro.style.display = 'none';
      }, 1750);
    }, 350);
  }

  /* 4. Phong bì tương tác: Nhấp mở nắp, trồi ảnh cô dâu chú rể & phát nhạc */
  const envelopeBox = document.getElementById('envelope-box');
  const envHint = document.getElementById('env-hint-text');

  function toggleEnvelope() {
    if (!envelopeBox) return;
    const isOpened = envelopeBox.classList.toggle('opened');
    if (envHint) {
      envHint.classList.toggle('hidden-hint', isOpened);
    }
    if (isOpened) {
      tryPlayMusic();
    }
  }

  envelopeBox?.addEventListener('click', toggleEnvelope);
  envelopeBox?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleEnvelope();
    }
  });

  /* 5. Chuyển Tab Nhà Trai / Nhà Gái */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const panelTrai = document.getElementById('panel-nha-trai');
  const panelGai = document.getElementById('panel-nha-gai');

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      const target = btn.dataset.party;
      if (target === 'nha-trai') {
        panelTrai?.classList.add('active');
        panelGai?.classList.remove('active');
      } else {
        panelGai?.classList.add('active');
        panelTrai?.classList.remove('active');
      }
    });
  });

  /* 6. Nút Xem bản đồ */
  const mapToast = document.getElementById('map-toast');
  let toastTimer = null;

  document.querySelectorAll('.btn-dark-map').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const label = link.dataset.mapLabel || 'Địa điểm tổ chức';
      if (mapToast) {
        mapToast.textContent = `${label}: Hãy gắn link Google Maps của bạn vào thuộc tính href trong index.html`;
        mapToast.classList.remove('hidden');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => mapToast.classList.add('hidden'), 4200);
      }
    });
  });

  /* 7. Đếm ngược đến ngày cưới 01/01/2027 09:00 */
  const targetDate = new Date('2027-01-01T09:00:00+07:00').getTime();
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMinutes = document.getElementById('cd-minutes');
  const cdSeconds = document.getElementById('cd-seconds');

  function updateCountdown() {
    const diff = Math.max(0, targetDate - Date.now());
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / 1000 / 60) % 60);
    const s = Math.floor((diff / 1000) % 60);

    if (cdDays) cdDays.textContent = String(d).padStart(2, '0');
    if (cdHours) cdHours.textContent = String(h).padStart(2, '0');
    if (cdMinutes) cdMinutes.textContent = String(m).padStart(2, '0');
    if (cdSeconds) cdSeconds.textContent = String(s).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* 8. Album Slider + Thumbnails + Lightbox */
  const albumPhotos = [
    'assets/images/album-1.jpg',
    'assets/images/album-2.jpg',
    'assets/images/album-3.jpg',
    'assets/images/album-4.jpg',
    'assets/images/album-5.jpg',
    'assets/images/album-6.jpg'
  ];
  let currentAlbumIdx = 0;

  const activeImg = document.getElementById('album-active-img');
  const thumbBtns = document.querySelectorAll('.thumb-item');
  const prevBtn = document.getElementById('album-prev');
  const nextBtn = document.getElementById('album-next');

  function setAlbumSlide(idx) {
    currentAlbumIdx = (idx + albumPhotos.length) % albumPhotos.length;
    if (activeImg) {
      activeImg.style.opacity = '0.25';
      setTimeout(() => {
        activeImg.src = albumPhotos[currentAlbumIdx];
        activeImg.style.opacity = '1';
      }, 140);
    }
    thumbBtns.forEach((btn, i) => {
      btn.classList.toggle('active', i === currentAlbumIdx);
    });
  }

  prevBtn?.addEventListener('click', () => setAlbumSlide(currentAlbumIdx - 1));
  nextBtn?.addEventListener('click', () => setAlbumSlide(currentAlbumIdx + 1));

  thumbBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx || 0);
      setAlbumSlide(idx);
    });
  });

  /* Lightbox phóng to ảnh */
  const lbModal = document.getElementById('lightbox-modal');
  const lbImg = document.getElementById('lb-img');
  const lbClose = document.getElementById('lb-close');

  function openLightbox(src) {
    if (!lbModal || !lbImg) return;
    lbImg.src = src;
    lbModal.classList.remove('hidden');
  }

  activeImg?.addEventListener('click', () => openLightbox(albumPhotos[currentAlbumIdx]));

  document.querySelectorAll('[data-open-lb]').forEach((card) => {
    card.addEventListener('click', () => {
      const idx = Number(card.dataset.openLb || 0);
      openLightbox(albumPhotos[idx] || albumPhotos[0]);
    });
  });

  lbClose?.addEventListener('click', () => lbModal?.classList.add('hidden'));
  lbModal?.addEventListener('click', (e) => {
    if (e.target === lbModal) lbModal.classList.add('hidden');
  });

  /* 9. Form RSVP & Hiển thị lời chúc mới trực tiếp */
  const rsvpForm = document.getElementById('rsvp-form');
  const rsvpStatus = document.getElementById('rsvp-status');
  const wishesFeed = document.getElementById('wishes-feed');

  rsvpForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('rsvp-name')?.value.trim();
    const attendance = rsvpForm.querySelector('input[name="attendance"]:checked')?.value || 'Có, tôi sẽ đến';
    const party = document.getElementById('rsvp-party')?.value || 'Nhà Trai';
    const guests = document.getElementById('rsvp-guests')?.value || '1 người';
    const wish = document.getElementById('rsvp-wish')?.value.trim();

    if (!name) {
      if (rsvpStatus) {
        rsvpStatus.textContent = 'Vui lòng nhập Họ và Tên của bạn trước khi xác nhận nhé!';
        rsvpStatus.classList.remove('hidden');
      }
      return;
    }

    if (rsvpStatus) {
      rsvpStatus.innerHTML = `Cảm ơn <strong>${escapeHtml(name)}</strong>! Bạn đã xác nhận: <em>${escapeHtml(attendance)}</em> (${escapeHtml(party)} • ${escapeHtml(guests)}).`;
      rsvpStatus.classList.remove('hidden');
    }

    if (wish && wishesFeed) {
      const card = document.createElement('div');
      card.className = 'wish-quote-card';
      card.innerHTML = `<p class="wish-text">“${escapeHtml(wish)}”</p><span class="wish-author">- ${escapeHtml(name)} -</span>`;
      wishesFeed.prepend(card);
    }

    rsvpForm.reset();
  });

  function escapeHtml(str) {
    return str.replace(/[&<>"']/g, (m) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[m]));
  }

  /* 10. Tải ảnh QR mừng cưới */
  document.querySelectorAll('.btn-save-qr').forEach((btn) => {
    btn.addEventListener('click', () => {
      const url = btn.dataset.qr;
      const fileName = btn.dataset.name || 'qr-mung-cuoi.svg';
      if (!url) return;
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
    });
  });

  /* 11. Hiệu ứng hiện dần khi cuộn trang & Nút lên đầu trang */
  const revealEls = document.querySelectorAll('.reveal-up');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealEls.forEach((el) => observer.observe(el));

  const backToTop = document.getElementById('back-to-top');
  window.addEventListener('scroll', () => {
    if (!backToTop) return;
    backToTop.classList.toggle('hidden', window.scrollY < 420);
  }, { passive: true });

  backToTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* 12. Hiệu ứng chữ Hỷ (囍) rơi lơ lửng trên toàn màn hình */
  const canvas = document.getElementById('hy-falling-canvas');
  const ctx = canvas?.getContext('2d');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (canvas && ctx && !reduceMotion) {
    let w = window.innerWidth;
    let h = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();
    window.addEventListener('resize', resize, { passive: true });

    const count = w < 640 ? 18 : 30;
    const colors = [
      'rgba(184, 34, 48, 0.25)',
      'rgba(198, 155, 83, 0.30)',
      'rgba(142, 28, 36, 0.18)'
    ];

    const items = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h - h,
      size: w < 640 ? 15 + Math.random() * 11 : 18 + Math.random() * 15,
      vy: 0.55 + Math.random() * 0.9,
      amp: 12 + Math.random() * 20,
      freq: 0.008 + Math.random() * 0.012,
      phase: Math.random() * Math.PI * 2,
      rot: (Math.random() - 0.5) * 0.4,
      vrot: (Math.random() - 0.5) * 0.008,
      color: colors[i % colors.length]
    }));

    function draw() {
      ctx.clearRect(0, 0, w, h);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (const it of items) {
        it.phase += it.freq;
        it.y += it.vy;
        it.rot += it.vrot;
        const sx = Math.sin(it.phase) * it.amp;

        if (it.y - it.size * 2 > h) {
          it.y = -it.size * 2;
          it.x = Math.random() * w;
        }

        ctx.save();
        ctx.translate(it.x + sx, it.y);
        ctx.rotate(it.rot);
        ctx.font = `600 ${it.size}px "Playfair Display", serif`;
        ctx.fillStyle = it.color;
        ctx.fillText('囍', 0, 0);
        ctx.restore();
      }

      requestAnimationFrame(draw);
    }

    draw();
  }
});
