/* ==========================================================================
   Data Sertifikasi, Proyek & Interaktivitas Utama
   ========================================================================== */

const SERTIFIKASI = [
  {
    id: 'mtcna',
    penerbit: 'MIKROTIKLS SIA',
    kategori: 'Networking',
    judul: 'MikroTik Certified Network Associate (MTCNA)',
    tanggal: 'Okt 2026',
    kodeId: 'ID: 2610NA0568',
    pdfUrl: 'assets/sertifikat/mtcna.pdf',
    previewImg: 'assets/sertifikat/mtcna.png',
    ringkasan: 'Sertifikasi resmi penguasaan dasar jaringan: routing, manajemen bandwidth, firewall, dan konfigurasi router MikroTik (berlaku tiga tahun sejak 17 Okt 2026).',
    detail: [
      'Konfigurasi dasar router MikroTik & manajemen akses',
      'Implementasi static routing, DHCP, dan bridging',
      'Pengaturan firewall filter, NAT, dan manajemen bandwidth (Queues)'
    ]
  },
  {
    id: 'langgraph-mongodb',
    penerbit: 'PRODI TI • NUSA PUTRA',
    kategori: 'AI & Backend',
    judul: 'Workshop: Mastering AI Agent Development with LangGraph & MongoDB',
    tanggal: 'Jul 2026',
    kodeId: 'No: 09.072/workshop/ti/2026',
    pdfUrl: 'assets/sertifikat/workshop-ai-agent.pdf',
    previewImg: 'assets/sertifikat/workshop-ai-agent.png',
    ringkasan: 'Pelatihan intensif arsitektur AI agent, orkestrasi LangGraph, vector search dengan Voyage AI, serta memory persistence di MongoDB Atlas.',
    detail: [
      'Arsitektur agent: reasoning, planning, dan pemanggilan tools',
      'Orkestrasi alur kerja agent menggunakan LangGraph (Nodes, Edges, State)',
      'Vector search dengan Voyage AI & memory persistence pada MongoDB Atlas'
    ]
  },
  {
    id: 'sentimeter-2026',
    penerbit: 'UNIVERSITAS NUSA PUTRA',
    kategori: 'Cybersecurity',
    judul: 'Seminar Nasional SENTIMETER 2026',
    tanggal: 'Jan 2026',
    kodeId: '15 Jan 2026',
    pdfUrl: 'assets/sertifikat/sentimeter-2026.pdf',
    previewImg: 'assets/sertifikat/sentimeter-2026.png',
    ringkasan: 'Seminar Teknologi Informasi, Mekatronika dan Ilmu Komputer bertema "Ethical Hacking and Offensive AI dalam Tantangan Keamanan di Dunia Tanpa Batas".',
    detail: [
      'Wawasan etika peretasan (Ethical Hacking) pada era sistem modern',
      'Tantangan Offensive AI dalam keamanan siber lintas batas',
      'Diselenggarakan di Universitas Nusa Putra, Sukabumi'
    ]
  },
  {
    id: 'idcloudhost-digitalk',
    penerbit: 'IDCLOUDHOST',
    kategori: 'Software & AI',
    judul: 'National Youth DigiTalk 2026: Vibe Coding',
    tanggal: 'Des 2026',
    kodeId: '12 Des 2026',
    pdfUrl: 'assets/sertifikat/idcloudhost-digitalk-2026.pdf',
    previewImg: 'assets/sertifikat/idcloudhost-digitalk-2026.png',
    ringkasan: 'Sertifikat partisipasi IDCloudHost National Youth DigiTalk 2026 bertema "Vibe Coding: Ketika Bahasa Manusia Menjadi Bahasa Pemrograman".',
    detail: [
      'Pemanfaatan AI untuk mempercepat alur pengembangan perangkat lunak',
      'Pendekatan prompt-driven development dengan bahasa natural',
      'Diterbitkan oleh IDCloudHost pada 15 Desember 2026'
    ]
  },
  {
    id: 'epdc-public-speaking',
    penerbit: 'THE ENERGETIC EPDC',
    kategori: 'Communication',
    judul: 'Certificate of Achievement: Public Speaking Program (Novice Level)',
    tanggal: 'Nov 2026',
    kodeId: 'No: 22-11-26.115.12',
    pdfUrl: 'assets/sertifikat/epdc-public-speaking-2026.pdf',
    previewImg: 'assets/sertifikat/epdc-public-speaking-2026.png',
    ringkasan: 'Menyelesaikan pelatihan Public Speaking 1 Day Batch 115 di Sukabumi dengan total nilai ujian 210 (Predikat B).',
    detail: [
      'Pre Test & Post Test tertulis serta ujian praktik retorika',
      'Jumlah nilai 210 dengan predikat B (Batch 115)',
      'Sertifikat resmi EPDC Sukabumi tertanggal 22 November 2026'
    ]
  },
  {
    id: 'tpa-bappenas',
    penerbit: 'KOPERASI PEGAWAI BAPPENAS',
    kategori: 'Academic Score',
    judul: 'Laporan Skor Tes Potensi Akademik (TPA)',
    tanggal: 'Nov 2026',
    kodeId: 'ID: 261116130 • Skor 380,10',
    pdfUrl: 'assets/sertifikat/tpa-bappenas-2026.pdf',
    previewImg: 'assets/sertifikat/tpa-bappenas-2026.png',
    ringkasan: 'Hasil resmi Tes Potensi Akademik (TPA) yang diselenggarakan di GTTC Sukabumi pada 15 November 2026 (berlaku 2 tahun).',
    detail: [
      'Skor Sub-Tes 1: 38,68 • Sub-Tes 2: 40,81 • Sub-Tes 3: 34,54',
      'Skor Total: 380,10 (No Peserta: 261116130)',
      'Penyelenggara: UUO PT Koperasi Pegawai BAPPENAS & Bina Cipta Seleksindo'
    ]
  }
];

const PROYEK = [
  {
    id: 'monitoring-lingkungan-esp32',
    judul: 'Monitoring Lingkungan ESP32',
    kategori: 'iot',
    subjudul: 'IoT & Web • Jurnal Restikom 2026',
    ringkasan: 'Sistem pemantauan 5 sensor (suhu, kelembapan, tanah, hujan, cahaya, api) yang ditampilkan real-time pada dashboard web, sekaligus ditulis untuk Jurnal Restikom.',
    teknologi: ['ESP32', 'Web Dashboard', '5 Sensor IoT'],
    latarBelakang: 'Pemantauan kondisi lingkungan secara manual menyulitkan deteksi cepat terhadap perubahan suhu, kelembapan tanah, hujan, cahaya, hingga potensi api.',
    solusi: 'Mengintegrasikan ESP32 dengan 5 sensor untuk menampilkan pembacaan pada dashboard web real-time, serta menyusun artikel jurnal bersama tim untuk Jurnal Restikom Universitas Nusa Putra.',
    fiturUtama: [
      'Pembacaan multi-sensor: suhu, kelembapan, kelembapan tanah, hujan, cahaya, dan api',
      'Tampilan data real-time melalui dashboard web',
      'Artikel ilmiah tim untuk Jurnal Restikom, Universitas Nusa Putra'
    ],
    warnaLatar: '#F3F6F5',
    ilustrasi: `
      <svg viewBox="0 0 360 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="20" y="18" width="320" height="164" rx="12" fill="#FFFFFF" stroke="#E6E6E0"/>
        <rect x="38" y="36" width="90" height="10" rx="5" fill="#181A1B"/>
        <rect x="38" y="58" width="132" height="44" rx="8" fill="#F5F5F2"/>
        <rect x="182" y="58" width="140" height="44" rx="8" fill="#2D6E64" fill-opacity="0.12"/>
        <path d="M46 150L90 132L134 140L180 116L226 126L272 102L312 110" stroke="#2D6E64" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="272" cy="102" r="5" fill="#2D6E64"/>
      </svg>
    `,
    linkRepo: 'https://github.com/Jarcom22'
  },
  {
    id: 'monitoring-iot-nodered',
    judul: 'Monitoring IoT ESP32 & Arduino',
    kategori: 'iot',
    subjudul: 'IoT & Hardware • Jan 2026',
    ringkasan: 'Sistem monitoring real-time berbasis ESP32 dan Arduino dengan output ganda ke layar LCD lokal dan dashboard visualisasi Node-RED.',
    teknologi: ['ESP32', 'Arduino', 'Node-RED'],
    latarBelakang: 'Dibutuhkan sistem monitoring yang dapat dibaca langsung di perangkat lapangan maupun dipantau lewat dashboard terpusat.',
    solusi: 'Menghubungkan akuisisi data sensor Arduino & ESP32 ke layar LCD serta aliran dashboard real-time di Node-RED.',
    fiturUtama: [
      'Pembacaan sensor real-time menggunakan ESP32 dan Arduino',
      'Tampilan data langsung pada layar LCD',
      'Dashboard monitoring terintegrasi di Node-RED'
    ],
    warnaLatar: '#F3F5F4',
    ilustrasi: `
      <svg viewBox="0 0 360 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="32" y="34" width="92" height="132" rx="10" fill="#181A1B"/>
        <rect x="148" y="34" width="180" height="56" rx="10" fill="#FFFFFF" stroke="#E6E6E0"/>
        <rect x="148" y="110" width="180" height="56" rx="10" fill="#FFFFFF" stroke="#E6E6E0"/>
        <path d="M124 72H148M124 134H148" stroke="#2D6E64" stroke-width="2.5" stroke-dasharray="4 4"/>
        <circle cx="78" cy="80" r="16" fill="#2D6E64"/>
        <path d="M72 80L76 84L85 75" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="168" y="56" width="98" height="10" rx="5" fill="#181A1B"/>
        <rect x="168" y="132" width="120" height="10" rx="5" fill="#2D6E64"/>
      </svg>
    `,
    linkRepo: 'https://github.com/Jarcom22'
  },
  {
    id: 'sistem-perpustakaan-web',
    judul: 'Sistem Perpustakaan Berbasis Web',
    kategori: 'web',
    subjudul: 'Web App • Java & MySQL',
    ringkasan: 'Aplikasi manajemen perpustakaan berbasis web dengan integrasi basis data relasional MySQL untuk pengelolaan katalog buku, anggota, dan peminjaman.',
    teknologi: ['Java', 'MySQL', 'Web System'],
    latarBelakang: 'Pengelolaan data buku, anggota, dan pencatatan peminjaman memerlukan basis data relasional yang konsisten dan mudah diakses.',
    solusi: 'Mengembangkan aplikasi web berbasis Java yang terhubung langsung ke skema relasional MySQL.',
    fiturUtama: [
      'Pengelolaan katalog buku dan data anggota',
      'Pencatatan sirkulasi peminjaman dan pengembalian',
      'Basis data relasional terstruktur menggunakan MySQL'
    ],
    warnaLatar: '#F6F5F1',
    ilustrasi: `
      <svg viewBox="0 0 360 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="28" y="24" width="132" height="152" rx="10" fill="#181A1B"/>
        <rect x="46" y="48" width="54" height="8" rx="4" fill="#4AA395"/>
        <rect x="46" y="72" width="96" height="26" rx="6" fill="#2D6E64"/>
        <rect x="46" y="112" width="96" height="36" rx="6" fill="#FFFFFF" fill-opacity="0.1"/>
        <rect x="176" y="24" width="156" height="68" rx="10" fill="#FFFFFF" stroke="#E6E6E0"/>
        <rect x="194" y="44" width="84" height="9" rx="4" fill="#181A1B"/>
        <rect x="194" y="62" width="116" height="8" rx="4" fill="#EFEFEA"/>
        <rect x="176" y="108" width="156" height="68" rx="10" fill="#FFFFFF" stroke="#E6E6E0"/>
        <rect x="194" y="128" width="116" height="24" rx="6" fill="#F5F5F2"/>
      </svg>
    `,
    linkDemo: 'https://sistem-perpustakaan-one.vercel.app/',
    linkRepo: 'https://github.com/Jarcom22'
  },
  {
    id: 'auto-booking-ruang-kelas',
    judul: 'Sistem Auto-Booking Ruang Kelas',
    kategori: 'desktop',
    subjudul: 'Desktop App • Python & Pandas',
    ringkasan: 'Aplikasi GUI Python yang membaca jadwal kuliah dari Excel, otomatis membagi kelas ke 10 ruangan Gedung A & B, dan mengekspornya kembali ke Excel.',
    teknologi: ['Python', 'Tkinter', 'Pandas'],
    latarBelakang: 'Penjadwalan ruangan kuliah dari berkas Excel secara manual berisiko bentrok jadwal dan memakan waktu lama.',
    solusi: 'Membuat aplikasi desktop Tkinter & Pandas yang mengotomatisasi alokasi 10 ruangan di Gedung A dan B dalam tabel GUI dengan ekspor Excel.',
    fiturUtama: [
      'Membaca jadwal kuliah langsung dari file Excel',
      'Pembagian otomatis untuk 10 ruangan di Gedung A dan B',
      'Tabel hasil pada GUI Tkinter yang dapat diekspor ke Excel'
    ],
    warnaLatar: '#F4F5F6',
    ilustrasi: `
      <svg viewBox="0 0 360 200" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="34" y="22" width="292" height="156" rx="10" fill="#FFFFFF" stroke="#E6E6E0"/>
        <rect x="54" y="42" width="120" height="10" rx="5" fill="#181A1B"/>
        <rect x="242" y="39" width="64" height="16" rx="4" fill="#2D6E64"/>
        <rect x="54" y="70" width="252" height="24" rx="5" fill="#F5F5F2"/>
        <rect x="54" y="102" width="252" height="24" rx="5" fill="#F5F5F2"/>
        <rect x="54" y="134" width="252" height="24" rx="5" fill="#2D6E64" fill-opacity="0.12"/>
      </svg>
    `,
    linkRepo: 'https://github.com/Jarcom22'
  }
];

/* ==========================================================================
   Inisialisasi DOM
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const detailModal = document.getElementById('detailModal');
  const modalBody = document.getElementById('modalBody');
  const closeModalBtn = document.getElementById('closeModal');
  const contactForm = document.getElementById('contactForm');
  const toastEl = document.getElementById('toast');
  const yearEl = document.getElementById('currentYear');

  let toastTimeout = null;
  let lastFocusedElement = null;

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 3000);
  }

  /* Tema Terang / Gelap */
  const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
  htmlEl.setAttribute('data-theme', savedTheme);

  themeToggle?.addEventListener('click', () => {
    const current = htmlEl.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', next);
    localStorage.setItem('portfolio-theme', next);
    showToast(next === 'dark' ? 'Tema gelap diaktifkan' : 'Tema terang diaktifkan');
  });

  /* Menu Mobile */
  function setMobileMenu(open) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileDrawer.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }

  menuToggle?.addEventListener('click', () => {
    const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
    setMobileMenu(!isExpanded);
  });

  document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => setMobileMenu(false));
  });

  /* Salin Email & Nomor Kontak */
  async function copyText(text, label) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(`${label} ${text} berhasil disalin!`);
    } catch {
      showToast(`Hubungi melalui ${text}`);
    }
  }

  document.querySelectorAll('[data-email]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const email = btn.getAttribute('data-email');
      if (email) copyText(email, 'Email');
    });
  });

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.getAttribute('data-copy');
      if (value) copyText(value, 'Nomor WhatsApp');
    });
  });

  /* Hubungkan Tombol Lihat Penuh Sertifikasi & Studi Kasus Proyek */
  document.querySelectorAll('[data-cert-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-cert-id');
      if (id) openCertModal(id, btn);
    });
  });

  document.querySelectorAll('[data-project-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-project-id');
      if (id) openProjectModal(id, btn);
    });
  });

  /* Inisialisasi Sticky Scroll Showcase */
  document.querySelectorAll('[data-tally-steps]').forEach((section) => {
    window.TallySteps?.mount(section);
  });

  /* Modal */
  function openModalWithHtml(html, triggerEl) {
    if (!detailModal || !modalBody) return;
    lastFocusedElement = triggerEl || document.activeElement;
    modalBody.innerHTML = html;
    detailModal.classList.add('open');
    detailModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeModalBtn?.focus();
  }

  function openProjectModal(projectId, triggerEl) {
    const p = PROYEK.find((item) => item.id === projectId);
    if (!p) return;
    openModalWithHtml(`
      <span class="card-eyebrow">${p.subjudul}</span>
      <h2 class="modal-title" id="modalTitle">${p.judul}</h2>
      <p>${p.ringkasan}</p>
      <h3 class="modal-section-label">Tantangan</h3>
      <p>${p.latarBelakang}</p>
      <h3 class="modal-section-label">Solusi</h3>
      <p>${p.solusi}</p>
      <h3 class="modal-section-label">Sorotan</h3>
      <ul class="modal-list">${p.fiturUtama.map((f) => `<li>${f}</li>`).join('')}</ul>
      <div class="modal-actions">
        ${p.linkDemo ? `<a href="${p.linkDemo}" target="_blank" rel="noopener noreferrer" class="btn btn-dark btn-sm">Buka Website &nearr;</a>` : ''}
        <a href="${p.linkRepo}" target="_blank" rel="noopener noreferrer" class="btn ${p.linkDemo ? 'btn-soft' : 'btn-dark'} btn-sm">Lihat GitHub &nearr;</a>
      </div>
    `, triggerEl);
  }

  function openCertModal(certId, triggerEl) {
    const c = SERTIFIKASI.find((item) => item.id === certId);
    if (!c) return;
    openModalWithHtml(`
      <span class="card-eyebrow">${c.penerbit} &bull; ${c.tanggal}</span>
      <h2 class="modal-title" id="modalTitle">${c.judul}</h2>
      <div class="modal-cert-frame">
        <img src="${c.previewImg}" alt="${c.judul}" />
      </div>
      <p>${c.ringkasan}</p>
      <h3 class="modal-section-label">Ringkasan</h3>
      <ul class="modal-list">${c.detail.map((d) => `<li>${d}</li>`).join('')}</ul>
      <p class="modal-section-label">${c.kodeId}</p>
      <div class="modal-actions">
        <a href="${c.pdfUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-dark btn-sm">Buka File PDF &nearr;</a>
      </div>
    `, triggerEl);
  }

  function closeModal() {
    if (!detailModal) return;
    detailModal.classList.remove('open');
    detailModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedElement instanceof HTMLElement) {
      lastFocusedElement.focus();
    }
  }

  closeModalBtn?.addEventListener('click', closeModal);
  detailModal?.addEventListener('click', (event) => {
    if (event.target === detailModal) closeModal();
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (detailModal?.classList.contains('open')) closeModal();
      if (mobileDrawer?.classList.contains('open')) setMobileMenu(false);
    }
  });

  /* Formulir Kontak */
  contactForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const nama = contactForm.querySelector('#nama')?.value.trim();
    const email = contactForm.querySelector('#email')?.value.trim();
    const pesan = contactForm.querySelector('#pesan')?.value.trim();

    if (!nama || !email || !pesan) {
      showToast('Mohon lengkapi nama, email, dan pesan Anda.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast('Format alamat email terlihat kurang tepat.');
      return;
    }

    showToast(`Terima kasih, ${nama}! Pesan Anda telah dicatat.`);
    contactForm.reset();
  });

  /* Scroll Reveal & Active Nav */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-40% 0px -50% 0px' }
  );

  sections.forEach((sec) => navObserver.observe(sec));
});


/* ==========================================================================
   TallySteps — Sticky Scroll + Shared Element Morph Controller
   ========================================================================== */
(() => {
  const MORPH_MS = 640;
  const MORPH_EASE = 'cubic-bezier(.2, .8, .2, 1)';

  function measureInSpace(el, ancestor) {
    let x = 0;
    let y = 0;
    let node = el;
    while (node && node !== ancestor) {
      x += node.offsetLeft;
      y += node.offsetTop;
      node = node.offsetParent;
    }
    return {
      x,
      y,
      w: el.offsetWidth || 1,
      h: el.offsetHeight || 1
    };
  }

  async function runScanFields(sceneEl, { wait, still }, cardSelector) {
    const card = sceneEl.querySelector(cardSelector);
    const fields = [...sceneEl.querySelectorAll('.tl__field')];
    card?.classList.remove('is-scanning');
    fields.forEach((f) => f.classList.remove('is-filled'));

    if (still) {
      fields.forEach((f) => f.classList.add('is-filled'));
      return;
    }

    await wait(160);
    card?.classList.add('is-scanning');
    for (let i = 0; i < fields.length; i += 1) {
      await wait(290);
      fields[i].classList.add('is-filled');
    }
  }

  async function runSortChecks(sceneEl, { wait, still }, { beforeText, afterText }) {
    const pill = sceneEl.querySelector('[data-cat-pill]');
    const checks = [...sceneEl.querySelectorAll('.tl__check-item')];
    if (pill) {
      pill.textContent = beforeText;
      pill.classList.remove('is-sorted');
    }
    checks.forEach((c) => c.classList.remove('is-checked'));

    if (still) {
      if (pill) {
        pill.textContent = afterText;
        pill.classList.add('is-sorted');
      }
      checks.forEach((c) => c.classList.add('is-checked'));
      return;
    }

    await wait(380);
    if (pill) {
      pill.textContent = afterText;
      pill.classList.add('is-sorted');
    }
    for (let i = 0; i < checks.length; i += 1) {
      await wait(280);
      checks[i].classList.add('is-checked');
    }
  }

  async function runCursorApprove(sceneEl, { wait, still }, { beforeBtn, afterBtn, beforePill, afterPill }) {
    const stage = sceneEl.querySelector('.tl__approve-stage');
    const cursor = sceneEl.querySelector('[data-cursor]');
    const btn = sceneEl.querySelector('[data-approve-btn]');
    const pill = sceneEl.querySelector('[data-status-pill]');
    const added = sceneEl.querySelector('[data-tl-added]');

    if (btn) {
      btn.textContent = beforeBtn;
      btn.classList.remove('is-pressed', 'is-done');
    }
    if (pill) {
      pill.textContent = beforePill;
      pill.classList.remove('is-approved');
    }
    added?.classList.remove('is-visible');
    if (cursor) {
      cursor.style.opacity = '0';
      cursor.style.transform = 'translate(22px, 14px)';
    }

    if (still) {
      if (btn) {
        btn.textContent = afterBtn;
        btn.classList.add('is-done');
      }
      if (pill) {
        pill.textContent = afterPill;
        pill.classList.add('is-approved');
      }
      added?.classList.add('is-visible');
      return;
    }

    await wait(340);
    if (cursor && btn && stage) {
      const btnBox = measureInSpace(btn, stage);
      const tx = Math.round(btnBox.x + btnBox.w * 0.56);
      const ty = Math.round(btnBox.y + btnBox.h * 0.6);
      cursor.style.opacity = '1';
      cursor.style.transform = `translate(${tx}px, ${ty}px)`;
    }

    await wait(640);
    btn?.classList.add('is-pressed');
    await wait(210);
    btn?.classList.remove('is-pressed');
    if (btn) {
      btn.textContent = afterBtn;
      btn.classList.add('is-done');
    }
    if (pill) {
      pill.textContent = afterPill;
      pill.classList.add('is-approved');
    }
    added?.classList.add('is-visible');
    await wait(450);
    if (cursor) cursor.style.opacity = '0';
  }

  async function runProgressBars(sceneEl, { wait, still }) {
    const tracker = sceneEl.querySelector('[data-tracker]');
    const lastStop = sceneEl.querySelector('[data-last-stop]');
    const bars = sceneEl.querySelector('.tl__bars-card');
    const syncRow = sceneEl.querySelector('[data-sync-row]');

    tracker?.classList.remove('is-complete');
    lastStop?.classList.remove('is-lit');
    bars?.classList.remove('is-grown');
    syncRow?.classList.remove('is-synced');

    if (still) {
      tracker?.classList.add('is-complete');
      lastStop?.classList.add('is-lit');
      bars?.classList.add('is-grown');
      syncRow?.classList.add('is-synced');
      return;
    }

    await wait(220);
    bars?.classList.add('is-grown');
    await wait(440);
    tracker?.classList.add('is-complete');
    lastStop?.classList.add('is-lit');
    await wait(320);
    syncRow?.classList.add('is-synced');
  }

  async function runLibraryShowcase(sceneEl, { wait, still }) {
    const pills = [...sceneEl.querySelectorAll('[data-lib-pill]')];
    const cards = [...sceneEl.querySelectorAll('[data-lib-card]')];

    function setActive(idx) {
      pills.forEach((p, i) => p.classList.toggle('is-active', i === idx));
      cards.forEach((c, i) => c.classList.toggle('is-active', i === idx));
    }

    setActive(0);
    if (still) return;

    await wait(950);
    setActive(1);
    await wait(1100);
    setActive(2);
    await wait(1100);
    setActive(0);
  }

  const scenes = {
    esp32: (sceneEl, ctx) => runScanFields(sceneEl, ctx, '.tl__receipt-card'),
    iot: (sceneEl, ctx) => runSortChecks(sceneEl, ctx, { beforeText: 'Raw Serial', afterText: 'Node-RED + LCD' }),
    perpustakaan: (sceneEl, ctx) => runLibraryShowcase(sceneEl, ctx),
    autobooking: (sceneEl, ctx) => runProgressBars(sceneEl, ctx),

    mtcna: (sceneEl, ctx) => runScanFields(sceneEl, ctx, '.tl__cert-img-card'),
    'langgraph-mongodb': (sceneEl, ctx) => runSortChecks(sceneEl, ctx, { beforeText: 'Workshop TI', afterText: 'LangGraph & MongoDB' }),
    'sentimeter-2026': (sceneEl, ctx) => runCursorApprove(sceneEl, ctx, {
      beforeBtn: 'Verifikasi',
      afterBtn: 'Terverifikasi',
      beforePill: 'Peserta',
      afterPill: 'Terverifikasi'
    }),
    'idcloudhost-digitalk': (sceneEl, ctx) => runProgressBars(sceneEl, ctx),
    'epdc-public-speaking': (sceneEl, ctx) => runProgressBars(sceneEl, ctx),
    'tpa-bappenas': (sceneEl, ctx) => runProgressBars(sceneEl, ctx)
  };

  function mount(root) {
    if (!root) return () => {};
    const steps = [...root.querySelectorAll('.tl__step[data-step]')];
    const sceneEls = [...root.querySelectorAll('.tl__scene[data-scene]')];
    const track = root.querySelector('.tl__track');
    const frame = root.querySelector('.tl__frame');
    const screen = root.querySelector('.tl__screen');
    const media = root.querySelector('.tl__media');

    const sceneMap = new Map(sceneEls.map((el) => [el.dataset.scene, el]));
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    let activeName = steps[0]?.dataset.step || sceneEls[0]?.dataset.scene || null;
    let firstSceneStarted = false;
    let sceneToken = 0;
    let leaveTimer = null;
    let activeAnimations = [];
    let rafPending = false;
    let destroyed = false;

    function cancelMorph() {
      activeAnimations.forEach((anim) => {
        try { anim.cancel(); } catch { /* noop */ }
      });
      activeAnimations = [];
      clearTimeout(leaveTimer);
    }

    function runScene(name, still) {
      const sceneEl = sceneMap.get(name);
      const runner = scenes[name];
      if (!sceneEl || !runner) return;

      sceneToken += 1;
      const myToken = sceneToken;
      const wait = (ms) => new Promise((resolve, reject) => {
        const id = setTimeout(() => {
          if (destroyed || myToken !== sceneToken) {
            reject(new Error('cancelled'));
            return;
          }
          resolve();
        }, ms);
        void id;
      });

      Promise.resolve(runner(sceneEl, { wait, still })).catch(() => {
        /* wait rejects quietly when user moves on */
      });
    }

    function switchScene(nextName) {
      if (!nextName || nextName === activeName) return;
      const oldScene = sceneMap.get(activeName);
      const newScene = sceneMap.get(nextName);
      if (!newScene) return;

      const reduced = reducedMotionQuery.matches;
      cancelMorph();

      sceneEls.forEach((el) => {
        if (el !== oldScene && el !== newScene) {
          el.classList.remove('is-active', 'is-leaving');
        }
      });

      if (reduced || !oldScene || !screen) {
        oldScene?.classList.remove('is-active', 'is-leaving');
        newScene.classList.remove('is-leaving');
        newScene.classList.add('is-active');
        activeName = nextName;
        firstSceneStarted = true;
        runScene(nextName, true);
        return;
      }

      const oldShared = oldScene.querySelector('[data-shared]');
      const newShared = newScene.querySelector('[data-shared]');

      oldScene.classList.remove('is-active');
      oldScene.classList.add('is-leaving');
      newScene.classList.remove('is-leaving');
      newScene.classList.add('is-active');

      if (oldShared && newShared) {
        const from = measureInSpace(oldShared, screen);
        const to = measureInSpace(newShared, screen);

        const dx = from.x - to.x;
        const dy = from.y - to.y;
        const sx = from.w / to.w;
        const sy = from.h / to.h;

        newShared.style.transformOrigin = '0 0';
        oldShared.style.transformOrigin = '0 0';

        const inAnim = newShared.animate(
          [
            { transform: `translate(${dx}px, ${dy}px) scale(${sx}, ${sy})`, opacity: 0.45 },
            { transform: `translate(${dx * 0.4}px, ${dy * 0.4}px) scale(${1 + (sx - 1) * 0.4}, ${1 + (sy - 1) * 0.4})`, opacity: 1, offset: 0.45 },
            { transform: 'none', opacity: 1 }
          ],
          { duration: MORPH_MS, easing: MORPH_EASE, fill: 'none' }
        );

        const outAnim = oldShared.animate(
          [
            { transform: 'none', opacity: 1 },
            { transform: `translate(${-dx}px, ${-dy}px) scale(${to.w / from.w}, ${to.h / from.h})`, opacity: 0 }
          ],
          { duration: MORPH_MS, easing: MORPH_EASE, fill: 'none' }
        );

        activeAnimations.push(inAnim, outAnim);
      }

      leaveTimer = setTimeout(() => {
        oldScene.classList.remove('is-leaving');
      }, 700);

      activeName = nextName;
      firstSceneStarted = true;
      runScene(nextName, false);
    }

    function updateScale() {
      if (!frame) return;
      const maxH = root.clientWidth <= 860 ? (window.innerHeight * 0.36) / 520 : 1;
      const scale = Math.max(0.42, Math.min(1, frame.clientWidth / 520, maxH));
      root.style.setProperty('--s', scale.toFixed(4));
    }

    const resizeObs = new ResizeObserver(updateScale);
    if (frame) resizeObs.observe(frame);
    updateScale();

    function getReadingLine() {
      const isStacked = root.clientWidth <= 860;
      if (!isStacked || !media) return window.innerHeight * 0.5;
      const stickyBottom = media.getBoundingClientRect().bottom;
      return stickyBottom + (window.innerHeight - stickyBottom) * 0.32;
    }

    function updateScroll() {
      rafPending = false;
      if (destroyed || steps.length === 0) return;

      const line = getReadingLine();
      let activeIndex = 0;

      steps.forEach((step, idx) => {
        const top = step.getBoundingClientRect().top;
        if (top <= line) activeIndex = idx;
      });

      steps.forEach((step, idx) => {
        step.classList.toggle('is-active', idx === activeIndex);
        step.classList.toggle('is-past', idx < activeIndex);
      });

      if (track) {
        const rect = track.getBoundingClientRect();
        const mid = window.innerHeight * 0.5;
        const raw = (mid - rect.top) / Math.max(1, rect.height);
        const clamped = Math.max(0, Math.min(1, raw));
        root.style.setProperty('--p', clamped.toFixed(4));
      }

      const targetName = steps[activeIndex]?.dataset.step;
      if (targetName && targetName !== activeName) {
        switchScene(targetName);
      }
    }

    function onScroll() {
      if (rafPending) return;
      rafPending = true;
      requestAnimationFrame(updateScroll);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    const visObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !firstSceneStarted && activeName) {
            firstSceneStarted = true;
            runScene(activeName, reducedMotionQuery.matches);
            visObs.disconnect();
          }
        });
      },
      { threshold: 0.25 }
    );
    visObs.observe(root);

    if (reducedMotionQuery.matches && activeName) {
      firstSceneStarted = true;
      runScene(activeName, true);
    }

    updateScroll();

    return () => {
      destroyed = true;
      cancelMorph();
      sceneToken += 1;
      resizeObs.disconnect();
      visObs.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }

  window.TallySteps = { mount, scenes };
})();
