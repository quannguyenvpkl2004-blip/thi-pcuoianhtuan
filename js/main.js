/**
 * THIỆP MỜI CƯỚI CAO CẤP: HOÀNG NGHIÊM TUẤN & CẨM NGỌC ÁNH (01/01/2027)
 * Kiến trúc sạch, không phụ thuộc thư viện nặng, tối ưu cho Mobile & Desktop.
 */

document.addEventListener('DOMContentLoaded', () => {
  /* ========================================================================
     CẤU HÌNH TRUNG TÂM (DỄ DÀNG CHỈNH SỬA & TÍCH HỢP BACKEND SAU NÀY)
  ======================================================================== */
  const WEDDING_CONFIG = {
    groomName: 'Hoàng Nghiêm Tuấn',
    brideName: 'Cẩm Ngọc Ánh',
    // Ngày cưới: 01/01/2027 lúc 00:00:00 (Múi giờ Việt Nam +07:00)
    weddingDateISO: '2027-01-01T00:00:00+07:00',
    // Dán URL Google Apps Script Web App hoặc Firebase endpoint vào đây khi triển khai backend
    rsvpEndpointUrl: '',
    guestbookEndpointUrl: ''
  };

  /* ========================================================================
     0. TỰ ĐỘNG HIỂN THỊ TÊN KHÁCH MỜI QUA THAM SỐ URL (?invite= hoặc ?guest=)
     Ví dụ: index.html?invite=Anh+Minh+và+Gia+Đình
  ======================================================================== */
  const urlParams = new URLSearchParams(window.location.search);
  const invitedGuest = urlParams.get('invite') || urlParams.get('guest');
  const guestDisplayEl = document.getElementById('guest-display-name');
  if (invitedGuest && guestDisplayEl) {
    guestDisplayEl.textContent = invitedGuest.trim();
  }

  /* ========================================================================
     1. HIỆU ỨNG MỞ PHONG BÌ & CHUYỂN CẢNH SANG NỘI DUNG CHÍNH
  ======================================================================== */
  const envelopeScreen = document.getElementById('envelope-screen');
  const envelopeTrigger = document.getElementById('envelope-trigger');
  const openEnvelopeBtn = document.getElementById('open-envelope-btn');
  const mainInvitation = document.getElementById('main-invitation');
  const bgMusic = document.getElementById('bg-music');
  const musicToggleBtn = document.getElementById('music-toggle');

  let isEnvelopeOpened = false;

  function playMusicSafely() {
    if (!bgMusic) return;
    bgMusic.play()
      .then(() => {
        musicToggleBtn?.classList.add('playing');
      })
      .catch(() => {
        // Trình duyệt chặn tự động phát hoặc chưa có file mp3 trong assets/music/
        musicToggleBtn?.classList.remove('playing');
      });
  }

  function openInvitationEnvelope() {
    if (isEnvelopeOpened) return;
    isEnvelopeOpened = true;

    // Bước 1: Mở nắp phong bì & đẩy tấm thiệp lên
    envelopeTrigger.classList.add('opened');

    // Tự động kích hoạt nhạc nền khi có tương tác chạm của người dùng
    playMusicSafely();

    // Bước 2: Sau khi thiệp trồi lên đẹp mắt, chuyển cảnh mượt sang thiệp chính
    setTimeout(() => {
      envelopeScreen.classList.add('fade-out');
      document.body.classList.remove('locked-scroll');
      mainInvitation.setAttribute('aria-hidden', 'false');
      triggerInitialReveals();
    }, 1450);
  }

  envelopeTrigger?.addEventListener('click', openInvitationEnvelope);
  openEnvelopeBtn?.addEventListener('click', openInvitationEnvelope);
  envelopeTrigger?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openInvitationEnvelope();
    }
  });

  /* ========================================================================
     2. NÚT BẬT / TẮT NHẠC NỀN CỐ ĐỊNH
  ======================================================================== */
  musicToggleBtn?.addEventListener('click', () => {
    if (!bgMusic) return;
    if (bgMusic.paused) {
      playMusicSafely();
    } else {
      bgMusic.pause();
      musicToggleBtn.classList.remove('playing');
    }
  });

  /* ========================================================================
     3. NÚT QUAY LẠI ĐẦU TRANG (BACK TO TOP)
  ======================================================================== */
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 420) {
      backToTopBtn?.classList.remove('hidden');
    } else {
      backToTopBtn?.classList.add('hidden');
    }
  }, { passive: true });

  backToTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ========================================================================
     4. HIỆU ỨNG XUẤT HIỆN NỘI DUNG KHI CUỘN (INTERSECTION OBSERVER)
  ======================================================================== */
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-scale');

  function triggerInitialReveals() {
    revealElements.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) {
        el.classList.add('in-view');
      }
    });
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const delay = entry.target.getAttribute('data-delay') || 0;
          setTimeout(() => {
            entry.target.classList.add('in-view');
          }, Number(delay));
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14 });

    revealElements.forEach((el) => observer.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('in-view'));
  }

  /* ========================================================================
     5. ĐỒNG HỒ ĐẾM NGƯỢC THỜI GIAN THỰC TỚI 01/01/2027
  ======================================================================== */
  const targetTimestamp = new Date(WEDDING_CONFIG.weddingDateISO).getTime();
  const daysEl = document.getElementById('cd-days');
  const hoursEl = document.getElementById('cd-hours');
  const minutesEl = document.getElementById('cd-minutes');
  const secondsEl = document.getElementById('cd-seconds');
  const countdownBoxes = document.getElementById('countdown-boxes');
  const countdownFinished = document.getElementById('countdown-finished');

  function updateCountdown() {
    const now = Date.now();
    const diff = targetTimestamp - now;

    if (diff <= 0) {
      countdownBoxes?.classList.add('hidden');
      countdownFinished?.classList.remove('hidden');
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    if (daysEl) daysEl.textContent = String(days).padStart(2, '0');
    if (hoursEl) hoursEl.textContent = String(hours).padStart(2, '0');
    if (minutesEl) minutesEl.textContent = String(minutes).padStart(2, '0');
    if (secondsEl) secondsEl.textContent = String(seconds).padStart(2, '0');
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);

  /* ========================================================================
     6. ALBUM ẢNH CƯỚI CÓ LIGHTBOX PHÓNG TO
  ======================================================================== */
  const galleryItems = Array.from(document.querySelectorAll('.gallery-item'));
  const lightboxModal = document.getElementById('lightbox-modal');
  const lbImage = document.getElementById('lb-image');
  const lbCaption = document.getElementById('lb-caption');
  const lbClose = document.getElementById('lb-close');
  const lbPrev = document.getElementById('lb-prev');
  const lbNext = document.getElementById('lb-next');

  let currentPhotoIndex = 0;

  function showLightboxPhoto(index) {
    if (!galleryItems.length) return;
    currentPhotoIndex = (index + galleryItems.length) % galleryItems.length;
    const img = galleryItems[currentPhotoIndex].querySelector('img');
    if (img && lbImage) {
      lbImage.src = img.src;
      lbImage.alt = img.alt;
      if (lbCaption) lbCaption.textContent = `${img.alt} (${currentPhotoIndex + 1}/${galleryItems.length})`;
    }
    lightboxModal?.classList.remove('hidden');
  }

  galleryItems.forEach((item, idx) => {
    item.addEventListener('click', () => showLightboxPhoto(idx));
  });

  lbClose?.addEventListener('click', () => lightboxModal?.classList.add('hidden'));
  lbPrev?.addEventListener('click', () => showLightboxPhoto(currentPhotoIndex - 1));
  lbNext?.addEventListener('click', () => showLightboxPhoto(currentPhotoIndex + 1));

  lightboxModal?.addEventListener('click', (e) => {
    if (e.target === lightboxModal) lightboxModal.classList.add('hidden');
  });

  document.addEventListener('keydown', (e) => {
    if (lightboxModal?.classList.contains('hidden')) return;
    if (e.key === 'Escape') lightboxModal.classList.add('hidden');
    if (e.key === 'ArrowLeft') showLightboxPhoto(currentPhotoIndex - 1);
    if (e.key === 'ArrowRight') showLightboxPhoto(currentPhotoIndex + 1);
  });

  /* ========================================================================
     7. XỬ LÝ NÚT XEM BẢN ĐỒ KHI CHƯA GẮN LINK GOOGLE MAPS
  ======================================================================== */
  const mapButtons = document.querySelectorAll('.btn-map');
  const mapModal = document.getElementById('map-notice-modal');
  const mapModalTitle = document.getElementById('map-modal-title');
  const closeMapModal = document.getElementById('close-map-modal');

  mapButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const href = btn.getAttribute('href') || '';
      if (href.startsWith('#map-placeholder')) {
        e.preventDefault();
        if (mapModalTitle) {
          mapModalTitle.textContent = btn.getAttribute('data-map-title') || 'Địa Điểm Tổ Chức';
        }
        mapModal?.classList.remove('hidden');
      }
    });
  });

  closeMapModal?.addEventListener('click', () => mapModal?.classList.add('hidden'));

  /* ========================================================================
     8. FORM RSVP – XÁC NHẬN THAM DỰ (SẴN SÀNG TÍCH HỢP GOOGLE SHEETS / FIREBASE)
  ======================================================================== */
  const rsvpForm = document.getElementById('rsvp-form');
  const rsvpFeedback = document.getElementById('rsvp-feedback');

  async function submitRSVPData(payload) {
    // Khi gắn Google Apps Script hoặc Firebase endpoint vào WEDDING_CONFIG.rsvpEndpointUrl:
    if (WEDDING_CONFIG.rsvpEndpointUrl) {
      const res = await fetch(WEDDING_CONFIG.rsvpEndpointUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('Không thể gửi dữ liệu tới máy chủ.');
      return { savedToBackend: true };
    }
    return { savedToBackend: false };
  }

  rsvpForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fullName = document.getElementById('rsvp-name').value.trim();
    const phone = document.getElementById('rsvp-phone').value.trim();
    const attendance = document.getElementById('rsvp-attendance').value;
    const party = document.getElementById('rsvp-party').value;
    const message = document.getElementById('rsvp-message').value.trim();

    if (!fullName || !phone || !attendance || !party) {
      rsvpFeedback.textContent = 'Vui lòng điền đầy đủ Họ tên, Số điện thoại, Trạng thái tham dự và Buổi tiệc.';
      rsvpFeedback.classList.remove('hidden');
      return;
    }

    const payload = {
      fullName,
      phone,
      attendance,
      party,
      message,
      submittedAt: new Date().toISOString()
    };

    try {
      const result = await submitRSVPData(payload);
      rsvpFeedback.classList.remove('hidden');
      if (result.savedToBackend) {
        rsvpFeedback.innerHTML = `Cảm ơn <strong>${escapeHtml(fullName)}</strong>! Xác nhận tham dự của Quý khách đã được ghi nhận thành công.`;
        rsvpForm.reset();
      } else {
        // Trung thực thông báo khi chưa kết nối backend
        rsvpFeedback.innerHTML = `Cảm ơn <strong>${escapeHtml(fullName)}</strong> đã điền thông tin phúc đáp. <em>(Lưu ý kỹ thuật: Website hiện đang ở chế độ giao diện tĩnh chưa kết nối Google Sheets/Firebase nên dữ liệu chưa được lưu lên máy chủ).</em>`;
      }
    } catch (err) {
      rsvpFeedback.classList.remove('hidden');
      rsvpFeedback.textContent = 'Có lỗi xảy ra khi gửi xác nhận. Quý khách vui lòng thử lại sau.';
    }
  });

  /* ========================================================================
     9. SỔ LƯU BÚT & LỜI CHÚC
  ======================================================================== */
  const guestbookForm = document.getElementById('guestbook-form');
  const guestbookMessages = document.getElementById('guestbook-messages');
  const gbFeedback = document.getElementById('gb-feedback');

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  guestbookForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('gb-name');
    const wishInput = document.getElementById('gb-wish');
    const name = nameInput.value.trim();
    const wish = wishInput.value.trim();

    if (!name || !wish) {
      gbFeedback.textContent = 'Vui lòng nhập tên và lời chúc của bạn.';
      gbFeedback.classList.remove('hidden');
      return;
    }

    const article = document.createElement('article');
    article.className = 'wish-item';
    article.innerHTML = `
      <div class="wish-header">
        <strong>${escapeHtml(name)}</strong>
        <span>Vừa gửi (Hiển thị tạm thời)</span>
      </div>
      <p>${escapeHtml(wish)}</p>
    `;
    guestbookMessages?.prepend(article);

    gbFeedback.classList.remove('hidden');
    gbFeedback.innerHTML = 'Lời chúc của bạn đã hiển thị trên sổ lưu bút. <em>(Chưa kết nối cơ sở dữ liệu nên sẽ đặt lại khi tải lại trang).</em>';
    guestbookForm.reset();
  });

  /* ========================================================================
     10. HIỆU ỨNG CÁNH HOA RƠI NHẸ TRÊN CANVAS (TỐI ƯU FPS, KHÔNG GIẬT LAG)
  ======================================================================== */
  const canvas = document.getElementById('petal-canvas');
  const ctx = canvas?.getContext('2d');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (canvas && ctx && !prefersReducedMotion) {
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }, { passive: true });

    const petalCount = width < 600 ? 18 : 28;
    const colors = [
      'rgba(223, 192, 122, 0.55)', // Vàng champagne
      'rgba(166, 44, 54, 0.35)',   // Đỏ rượu vang nhạt
      'rgba(255, 245, 232, 0.65)'  // Trắng kem
    ];

    const petals = Array.from({ length: petalCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 3 + Math.random() * 4.5,
      speedY: 0.55 + Math.random() * 0.9,
      speedX: -0.35 + Math.random() * 0.7,
      angle: Math.random() * Math.PI * 2,
      spin: -0.02 + Math.random() * 0.04,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));

    function animatePetals() {
      ctx.clearRect(0, 0, width, height);
      for (const p of petals) {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(p.angle) * 0.3;
        p.angle += p.spin;

        if (p.y > height + 10) {
          p.y = -10;
          p.x = Math.random() * width;
        }
        if (p.x > width + 10) p.x = -10;
        if (p.x < -10) p.x = width + 10;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.angle);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.r, p.r * 0.58, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      requestAnimationFrame(animatePetals);
    }

    animatePetals();
  }
});
/* ========================================================================
     TỰ ĐỘNG PHÁT NHẠC NỀN LỄ ĐƯỜNG (KÈM CƠ CHẾ MỞ KHÓA KHI CHẠM/CUỘN)
  ======================================================================== */
  const bgMusic = document.getElementById('bg-music');
  const musicToggleBtn = document.getElementById('music-toggle');
  let userMutedMusic = false;

  function syncMusicButton() {
    if (!bgMusic || !musicToggleBtn) return;
    if (!bgMusic.paused) {
      musicToggleBtn.classList.add('playing');
    } else {
      musicToggleBtn.classList.remove('playing');
    }
  }

  function tryAutoplayMusic() {
    if (!bgMusic || userMutedMusic) return;
    bgMusic.volume = 0.65;
    const playPromise = bgMusic.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          syncMusicButton();
          removeUnlockListeners();
        })
        .catch(() => {
          syncMusicButton();
        });
    }
  }

  function handleFirstInteraction() {
    if (!userMutedMusic && bgMusic && bgMusic.paused) {
      tryAutoplayMusic();
    }
  }

  function removeUnlockListeners() {
    ['pointerdown', 'touchstart', 'click', 'keydown', 'scroll'].forEach((evt) => {
      window.removeEventListener(evt, handleFirstInteraction, { passive: true });
    });
  }

  ['pointerdown', 'touchstart', 'click', 'keydown', 'scroll'].forEach((evt) => {
    window.addEventListener(evt, handleFirstInteraction, { passive: true });
  });

  if (bgMusic) {
    bgMusic.addEventListener('play', syncMusicButton);
    bgMusic.addEventListener('pause', syncMusicButton);
  }

  // Thử phát ngay khi tải trang
  tryAutoplayMusic();

  musicToggleBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!bgMusic) return;
    if (bgMusic.paused) {
      userMutedMusic = false;
      tryAutoplayMusic();
    } else {
      userMutedMusic = true;
      bgMusic.pause();
      syncMusicButton();
    }
  });

  /* ========================================================================
     HIỆU ỨNG CHỮ HỶ (囍) TIẾNG TRUNG RƠI LƠ LỬNG TRÊN CANVAS
  ======================================================================== */
  const petalCanvas = document.getElementById('petal-canvas');
  if (petalCanvas) {
    const ctx = petalCanvas.getContext('2d');
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resizeCanvas() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      petalCanvas.width = Math.floor(width * dpr);
      petalCanvas.height = Math.floor(height * dpr);
      petalCanvas.style.width = `${width}px`;
      petalCanvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const isMobile = width < 640;
    const glyphCount = isMobile ? 16 : 28;
    const palette = [
      'rgba(184, 38, 52, 0.24)',   // Đỏ son / rượu vang dịu
      'rgba(198, 152, 72, 0.30)',  // Vàng đồng sang trọng
      'rgba(155, 28, 42, 0.19)'    // Đỏ trầm cổ điển
    ];

    const glyphs = Array.from({ length: glyphCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height - height,
      size: isMobile ? 14 + Math.random() * 12 : 18 + Math.random() * 18,
      speedY: 0.55 + Math.random() * 0.95,
      swayAmp: 12 + Math.random() * 24,
      swaySpeed: 0.008 + Math.random() * 0.012,
      phase: Math.random() * Math.PI * 2,
      rotation: (Math.random() - 0.5) * 0.5,
      rotSpeed: (Math.random() - 0.5) * 0.008,
      color: palette[i % palette.length],
      blurLayer: Math.random() > 0.65
    }));

    function drawGlyphs() {
      ctx.clearRect(0, 0, width, height);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      for (const g of glyphs) {
        g.phase += g.swaySpeed;
        g.y += g.speedY;
        g.rotation += g.rotSpeed;
        const swayX = Math.sin(g.phase) * g.swayAmp;

        if (g.y - g.size * 2 > height) {
          g.y = -g.size * 2;
          g.x = Math.random() * width;
        }

        ctx.save();
        ctx.translate(g.x + swayX, g.y);
        ctx.rotate(g.rotation);
        ctx.font = `600 ${g.size}px "Playfair Display", "Cormorant Garamond", serif`;
        ctx.fillStyle = g.color;
        if (!g.blurLayer) {
          ctx.shadowColor = 'rgba(198, 152, 72, 0.14)';
          ctx.shadowBlur = 6;
        }
        ctx.fillText('囍', 0, 0);
        ctx.restore();
      }

      requestAnimationFrame(drawGlyphs);
    }

    drawGlyphs();
  }
