/**
 * Dictionary terpusat — Indonesia (default) + English.
 * `en` bertipe `typeof id` supaya kalau ada key kurang, build gagal.
 */

const id = {
  a11y: {
    skipToContent: "Lewati ke konten utama",
  },

  nav: {
    links: [
      { label: "Layanan", href: "#layanan" },
      { label: "Portfolio", href: "#portfolio" },
      { label: "Harga", href: "#harga" },
      { label: "Proses", href: "#proses" },
      { label: "FAQ", href: "#faq" },
    ],
    cta: "Konsultasi Gratis",
    ctaAria: "Konsultasi gratis via WhatsApp (buka tab baru)",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
    navLabel: "Navigasi utama",
    drawerLabel: "Menu navigasi",
    drawerNavLabel: "Menu mobile",
    langGroup: "Pilih bahasa",
    homeLabel: "ngodingin.id — halaman utama",
  },

  hero: {
    sectionLabel: "Hero — ngodingin.id",
    titleA: "Website yang",
    titleAccent: "benar-benar",
    titleB: "bekerja untuk bisnis kamu.",
    desc: "Kami bantu UMKM, sekolah, dan bisnis lokal punya website yang rapi, cepat, dan mudah dihubungi pelanggan.",
    ctaPrimary: "Konsultasi Gratis",
    ctaPrimaryAria: "Konsultasi gratis via WhatsApp (buka tab baru)",
    ctaSecondary: "Lihat Portfolio",
    visualAlt:
      "Mockup website bisnis dengan navbar, teks utama, dan layout di tengah",
    mockup: {
      url: "contoh-bisnis.id",
      logo: "BK",
      brand: "Bisnis Kamu",
      nav: ["Beranda", "Tentang", "Layanan", "Kontak"],
      navCta: "Mulai",
      kicker: "Company Profile",
      title: "Tampil Profesional,\nDipercaya Pelanggan",
      desc: "Profil, layanan, dan informasi penting bisnis kamu tersusun rapi dalam satu halaman.",
      ctaPrimary: "Lihat Layanan",
      ctaSecondary: "Hubungi Kami",
      cards: [
        { title: "Profil", desc: "Cerita & kredibilitas bisnis" },
        { title: "Layanan", desc: "Produk dan penawaran utama" },
        { title: "Kontak", desc: "Terhubung dengan pelanggan" },
      ],
    },
  },

  floatingWa: {
    label: "Konsultasi gratis via WhatsApp (buka tab baru)",
  },

  services: {
    kicker: "Layanan",
    title: "Jasa Pembuatan Website",
    subtitle:
      "Jasa website UMKM dan bisnis: company profile, landing page, serta website sekolah dan sistem informasi. Kamu jelaskan kebutuhan, kami kerjakan dari desain sampai website siap dipakai.",
    headingId: "services-heading",
    listLabel: "Layanan inti",
    items: [
      {
        title: "Jasa Company Profile",
        desc: "Website company profile untuk menampilkan profil bisnis, layanan, dan portofolio kamu secara profesional di satu tempat.",
      },
      {
        title: "Website Sekolah & Sistem Informasi",
        desc: "Website resmi sekolah dan instansi dengan manajemen berita, data guru/siswa, galeri, dan dashboard admin.",
      },
      {
        title: "Jasa Landing Page",
        desc: "Halaman fokus untuk campaign, promo, booking, atau peluncuran produk baru.",
      },
    ],
    includedLabel: "Sudah termasuk",
    includedAria: "Sudah termasuk di semua paket",
    included: [
      "Responsive di semua device",
      "Loading cepat & teroptimasi",
      "Support pasca-launch",
    ],
  },

  portfolio: {
    kicker: "Portfolio",
    title: "Project pilihan.",
    subtitle:
      "Beberapa project yang pernah kami kerjakan untuk UMKM, sekolah, dan instansi.",
    headingId: "portfolio-heading",
    listLabel: "Daftar project",
    problemLabel: "Masalah",
    solutionLabel: "Solusi",
    visit: "Lihat demo",
    visitAria: "Lihat demo project",
    items: [
      {
        category: "Sistem Informasi Desa",
        problem: "Layanan desa masih manual dan tersebar.",
        solution:
          "Sistem informasi desa terpadu — surat online, booking fasilitas, pengaduan + peta, dan notifikasi WhatsApp.",
      },
      {
        category: "Education",
        problem: "Informasi sekolah dan kegiatan belum terpusat.",
        solution:
          "Website resmi sekolah dengan manajemen berita, galeri, data guru & siswa, dan dashboard admin.",
      },
      {
        category: "Landing Page",
        problem: "Booking service masih dilakukan secara manual.",
        solution:
          "Landing page dengan booking service online dan testimoni pelanggan.",
      },
      {
        category: "Web Application",
        problem: "Pengajuan surat dan data pelayanan desa masih manual.",
        solution:
          "Aplikasi web untuk pengajuan surat online dan pengelolaan data pelayanan.",
      },
      {
        category: "Monitoring Kesehatan",
        problem: "Data balita, ibu hamil, dan status gizi tersebar.",
        solution:
          "Aplikasi Laravel untuk monitoring status gizi secara terpusat.",
      },
    ],
    next: {
      category: "Project berikutnya",
      title: "Punya project berikutnya?",
      desc: "Ceritakan kebutuhan website kamu, kami bantu wujudkan.",
      cta: "Konsultasi Gratis",
      ctaAria: "Konsultasi gratis via WhatsApp (buka tab baru)",
    },
  },

  pricing: {
    kicker: "Harga",
    title: "Paket jasa pembuatan website",
    subtitle:
      "Harga jelas dari awal. Konsultasi gratis sebelum mulai. Untuk paket Mahasiswa, jadwal pembayaran bisa dibicarakan.",
    headingId: "pricing-heading",
    listLabel: "Daftar paket harga",
    popularNote: "Paling dipilih",
    durationPrefix: "Selesai dalam",
    cta: "Pilih Paket Ini",
    ctaAria: "Pilih paket via WhatsApp",
    plans: [
      {
        name: "Mahasiswa",
        price: "Rp 500",
        unit: "rb",
        duration: "≤ 1 minggu",
        popular: false,
        description: "Untuk portofolio, tugas akhir, atau UKM",
        features: [
          "Landing page / 1 halaman",
          "Desain modern & responsive",
          "Form kontak / tombol WhatsApp",
          "Revisi 2x",
          "Tanpa domain & hosting",
        ],
        waMessage: "Halo, saya tertarik dengan paket Mahasiswa (Rp 500rb).",
      },
      {
        name: "Standar",
        price: "Rp 1,2",
        unit: "jt",
        duration: "≤ 3 minggu",
        popular: true,
        description: "Company profile + domain & hosting",
        features: [
          "Multi halaman (Home, Tentang, Layanan, Kontak)",
          "Katalog produk / portfolio",
          "Google Maps integrasi",
          "Domain .id / .com gratis 1 tahun",
          "Hosting ringan 1 tahun",
          "Revisi 3x",
        ],
        waMessage: "Halo, saya tertarik dengan paket Standar (Rp 1.2jt).",
      },
      {
        name: "Profesional",
        price: "Rp 3",
        unit: "jt",
        duration: "Tergantung fitur",
        popular: false,
        description: "Fitur custom sesuai kebutuhan bisnis kamu",
        features: [
          "Semua fitur Standar",
          "Toko online / sistem booking",
          "Dashboard admin sederhana",
          "Domain & hosting 1 tahun",
          "Revisi unlimited",
          "Support prioritas",
          "Fitur tambahan sesuai request",
        ],
        waMessage:
          "Halo, saya tertarik dengan paket Profesional. Boleh konsultasi dulu?",
      },
    ],
    footnote:
      "* Domain dan hosting bisa ditambahkan sesuai kebutuhan. Konsultasi pertama gratis, tanpa komitmen.",
  },

  process: {
    kicker: "Proses",
    title: "Cara kerja kami.",
    subtitle:
      "Alur kerja jelas dari awal sampai website online. Kamu tahu progresnya di setiap tahap.",
    headingId: "process-heading",
    listLabel: "Langkah kerja",
    steps: [
      {
        title: "Konsultasi",
        desc: "Ceritakan kebutuhan bisnis kamu. Kami usulkan solusi, paket, dan estimasi biaya yang jelas — gratis, tanpa komitmen.",
        timing: "Langkah 1",
      },
      {
        title: "Desain",
        desc: "Susun struktur halaman dan desain antarmuka. Kamu review dulu sebelum satu baris kode pun ditulis.",
        timing: "Langkah 2",
      },
      {
        title: "Development",
        desc: "Coding fullstack: halaman, konten, integrasi peta, form, dan fitur lainnya. Update progres via WhatsApp.",
        timing: "Langkah 3",
      },
      {
        title: "Launch",
        desc: "Deploy ke domain & hosting, pasang SSL, setting SEO dasar, lalu serah terima singkat beserta dokumentasinya.",
        timing: "Langkah 4",
      },
    ],
  },

  testimonials: {
    kicker: "Yang kamu dapatkan",
    title: "Bukan cuma jadi, tapi siap dipakai.",
    subtitle:
      "Setiap project dikerjakan dengan tujuan yang jelas: website mudah dipahami, mudah dihubungi, dan mudah dikembangkan.",
    headingId: "testimonials-heading",
    listLabel: "Hal yang kamu dapatkan",
    items: [
      {
        name: "Tampilan rapi di semua perangkat",
        role: "Mobile & desktop",
        text: "Website dibuat responsif supaya nyaman dibuka dari HP maupun laptop, dengan struktur konten yang jelas.",
      },
      {
        name: "Kontak yang mudah ditemukan",
        role: "WhatsApp & info bisnis",
        text: "Tombol WhatsApp, informasi layanan, dan detail penting ditata supaya calon pelanggan bisa langsung menghubungi kamu.",
      },
      {
        name: "Dasar yang siap dikembangkan",
        role: "Sesuai kebutuhan",
        text: "Struktur website dibuat rapi agar bisa ditambah fitur atau halaman baru saat bisnis kamu berkembang.",
      },
    ],
  },

  about: {
    kicker: "Tentang",
    title: "Jasa website UMKM & bisnis lokal.",
    subtitle:
      "Ngodingin.id melayani pembuatan website untuk UMKM, sekolah, dan bisnis lokal di Indonesia, termasuk Ciamis dan Tasikmalaya.",
    headingId: "about-heading",
    p1: "ngodingin.id membantu UMKM, sekolah, dan bisnis lokal membuat website yang rapi dan mudah dipakai. Setiap project dikerjakan langsung dari desain, pengembangan, sampai website online.",
    p2: "Kamu bisa mulai dari company profile, landing page, sampai website sekolah atau instansi. Kami bantu susun tampilan dan kontennya supaya bisnis kamu lebih mudah dipercaya pelanggan.",
    cta1: "Lihat Paket",
    cta2: "Konsultasi Gratis",
    cta2Aria: "Konsultasi gratis via WhatsApp (buka tab baru)",
    whyLabel: "Kenapa kami",
    valuesAria: "Cara kerja kami",
    values: [
      { title: "Komunikasi langsung", desc: "Diskusi dan update progres lewat WhatsApp." },
      { title: "Ruang lingkup jelas", desc: "Fitur, revisi, dan estimasi waktu disepakati di awal." },
      { title: "Desain sampai online", desc: "Kami bantu dari tampilan, pengembangan, sampai website siap dipakai." },
      { title: "Bantuan setelah launch", desc: "Ada dukungan setelah website online untuk penyesuaian kecil." },
    ],
  },

  faq: {
    kicker: "FAQ",
    title: "Pertanyaan yang sering ditanyakan.",
    subtitle:
      "Tidak menemukan jawaban yang kamu cari? Langsung tanya via WhatsApp.",
    headingId: "faq-heading",
    listLabel: "Daftar pertanyaan",
    cta: "Tanya via WhatsApp",
    ctaAria: "Tanya via WhatsApp (buka tab baru)",
    items: [
      {
        q: "Berapa lama website selesai?",
        a: "Tergantung paket yang dipilih. Paket Mahasiswa selesai dalam ≤ 1 minggu, paket Standar ≤ 3 minggu, dan paket Profesional tergantung fitur. Durasi bisa lebih cepat tergantung kelengkapan materi dari kamu.",
      },
      {
        q: "Apakah bisa cicil atau nego harga?",
        a: "Bisa. Khusus paket Mahasiswa harga sangat fleksibel dan bisa cicil. Untuk paket lain silakan konsultasi dulu via WhatsApp — kami terbuka untuk diskusi.",
      },
      {
        q: "Revisi itu maksudnya gimana?",
        a: "Revisi adalah perubahan desain atau konten setelah website selesai dibuat. Jumlah revisi sesuai paket — Mahasiswa 2x, Standar 3x, Profesional unlimited. Satu sesi revisi bisa mencakup beberapa perubahan sekaligus.",
      },
      {
        q: "Apakah kamu perlu menyiapkan materi sendiri?",
        a: "Iya, kamu perlu menyiapkan teks konten, foto, dan logo bisnis kamu. Kami akan bantu susun dan desainnya. Kalau belum punya foto, kami bisa bantu cari alternatif foto dari library gratis.",
      },
      {
        q: "Domain dan hosting diurus sendiri atau bantu setup?",
        a: "Kami bantu setup semuanya dari awal sampai website live. Paket Standar dan Profesional sudah termasuk domain dan hosting 1 tahun. Paket Mahasiswa bisa ditambahkan dengan biaya terpisah.",
      },
      {
        q: "Setelah website jadi, siapa yang maintenance?",
        a: "Kami menyediakan support pasca-launch via WhatsApp. Untuk update konten kecil-kecilan biasanya bisa kami bantu gratis. Untuk perubahan besar bisa didiskusikan terpisah.",
      },
      {
        q: "Teknologi apa yang dipakai?",
        a: "Kami pakai Next.js atau Laravel tergantung kebutuhan. Semua website dioptimasi untuk kecepatan loading, SEO dasar, dan tampil sempurna di semua perangkat.",
      },
    ],
  },

  cta: {
    kicker: "Mulai project",
    headingId: "cta-heading",
    title: "Siap bikin website yang lebih rapi?",
    desc: "Ceritakan kebutuhan kamu lewat WhatsApp. Kami bantu tentukan paket, estimasi waktu, dan langkah berikutnya.",
    primary: "Konsultasi Gratis",
    secondary: "Lihat Paket & Harga",
    waAria: "Konsultasi gratis via WhatsApp (buka tab baru)",
  },

  footer: {
    label: "Footer",
    homeLabel: "ngodingin.id — halaman utama",
    desc: "Jasa pembuatan website untuk UMKM, sekolah, dan bisnis lokal.",
    socialsLabel: "Media sosial",
    socialInstagram: "Instagram ngodingin.id",
    socialEmail: "Email ngodingin.id",
    tabNote: "(buka tab baru)",
    rights: "ngodingin.id — Hak cipta dilindungi.",
    built: "Next.js · Laravel · Tailwind CSS",
    groups: {
      layanan: {
        heading: "Layanan",
        items: [
          { label: "Company Profile", href: "#layanan" },
          { label: "Website Sekolah", href: "#layanan" },
          { label: "Landing Page", href: "#layanan" },
        ],
      },
      navigasi: {
        heading: "Navigasi",
        items: [
          { label: "Portfolio", href: "#portfolio" },
          { label: "Harga", href: "#harga" },
          { label: "Proses", href: "#proses" },
          { label: "Hasil", href: "#testimoni" },
          { label: "Tentang", href: "#tentang" },
          { label: "FAQ", href: "#faq" },
        ],
      },
      kontak: {
        heading: "Kontak",
        items: [{ label: "Konsultasi WhatsApp", href: "WA" }],
      },
    },
  },
};

type DictShape = typeof id;

const en: DictShape = {
  a11y: {
    skipToContent: "Skip to main content",
  },

  nav: {
    links: [
      { label: "Services", href: "#layanan" },
      { label: "Portfolio", href: "#portfolio" },
      { label: "Pricing", href: "#harga" },
      { label: "Process", href: "#proses" },
      { label: "FAQ", href: "#faq" },
    ],
    cta: "Free Consultation",
    ctaAria: "Free consultation via WhatsApp (opens in a new tab)",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    navLabel: "Main navigation",
    drawerLabel: "Navigation menu",
    drawerNavLabel: "Mobile menu",
    langGroup: "Choose language",
    homeLabel: "ngodingin.id — homepage",
  },

  hero: {
    sectionLabel: "Hero — ngodingin.id",
    titleA: "Websites that",
    titleAccent: "actually",
    titleB: "work for your business.",
    desc: "We help small businesses, schools, and local brands get a clean, fast website that customers can trust and contact easily.",
    ctaPrimary: "Free Consultation",
    ctaPrimaryAria: "Free consultation via WhatsApp (opens in a new tab)",
    ctaSecondary: "View Portfolio",
    visualAlt:
      "Business website mockup with navbar, centered headline, and centered layout",
    mockup: {
      url: "contoh-bisnis.id",
      logo: "YB",
      brand: "Your Business",
      nav: ["Home", "About", "Services", "Contact"],
      navCta: "Start",
      kicker: "Company Profile",
      title: "Look Professional,\nEarn Customer Trust",
      desc: "Your profile, services, and key business info neatly presented in one place.",
      ctaPrimary: "View Services",
      ctaSecondary: "Contact Us",
      cards: [
        { title: "Profile", desc: "Your story & credibility" },
        { title: "Services", desc: "Core products and offers" },
        { title: "Contact", desc: "Connect with customers" },
      ],
    },
  },

  floatingWa: {
    label: "Free consultation via WhatsApp (opens in a new tab)",
  },

  services: {
    kicker: "Services",
    title: "Complete solutions for your business.",
    subtitle:
      "From company profiles to school websites. You share what you need, we handle the work from design to launch.",
    headingId: "services-heading",
    listLabel: "Core services",
    items: [
      {
        title: "Company Profile",
        desc: "Present your business profile, services, and portfolio professionally in one place.",
      },
      {
        title: "School & Institution Websites",
        desc: "Official websites with news management, teacher/student data, galleries, and an admin dashboard.",
      },
      {
        title: "Landing Page",
        desc: "A conversion-focused page for campaigns, promotions, or new product launches.",
      },
    ],
    includedLabel: "Included in every package",
    includedAria: "Included in every package",
    included: [
      "Responsive on every device",
      "Fast, optimized loading",
      "Post-launch support",
    ],
  },

  portfolio: {
    kicker: "Portfolio",
    title: "Selected work.",
    subtitle:
      "A few projects we have built for small businesses, schools, and institutions.",
    headingId: "portfolio-heading",
    listLabel: "Project list",
    problemLabel: "Problem",
    solutionLabel: "Solution",
    visit: "View demo",
    visitAria: "View demo for",
    items: [
      {
        category: "Village Information System",
        problem: "Village services were still manual and scattered.",
        solution:
          "An integrated village information system — online letters, facility booking, complaints + map, and WhatsApp notifications.",
      },
      {
        category: "Education",
        problem: "School information and activities were not yet centralized.",
        solution:
          "An official school website with news management, gallery, teacher & student data, and an admin dashboard.",
      },
      {
        category: "Landing Page",
        problem: "Service bookings were still handled manually.",
        solution:
          "A landing page with online service booking and customer testimonials.",
      },
      {
        category: "Web Application",
        problem: "Letter requests and village service data were still manual.",
        solution:
          "A web app for online letter requests and service data management.",
      },
      {
        category: "Health Monitoring",
        problem: "Toddler, pregnant-woman, and nutrition data were scattered.",
        solution:
          "A centralized Laravel app for monitoring nutrition status.",
      },
    ],
    next: {
      category: "Next project",
      title: "Have a project in mind?",
      desc: "Tell us what your website needs and we will help bring it to life.",
      cta: "Free Consultation",
      ctaAria: "Free consultation via WhatsApp (opens in a new tab)",
    },
  },

  pricing: {
    kicker: "Pricing",
    title: "Pick what fits.",
    subtitle:
      "Clear pricing from the start. Free consultation before we begin. For the Student package, payment schedule can be discussed.",
    headingId: "pricing-heading",
    listLabel: "Pricing packages",
    popularNote: "Most chosen",
    durationPrefix: "Completed in",
    cta: "Choose This Package",
    ctaAria: "Choose package via WhatsApp",
    plans: [
      {
        name: "Student",
        price: "Rp 500",
        unit: "k",
        duration: "≤ 1 week",
        popular: false,
        description: "For portfolios, final projects, or student organizations",
        features: [
          "Landing page / single page",
          "Modern & responsive design",
          "Contact form / WhatsApp button",
          "2 revisions",
          "No domain & hosting",
        ],
        waMessage: "Hi, I'm interested in the Student package (Rp 500k).",
      },
      {
        name: "Standard",
        price: "Rp 1.2",
        unit: "m",
        duration: "≤ 3 weeks",
        popular: true,
        description: "Company profile + domain & hosting",
        features: [
          "Multi page (Home, About, Services, Contact)",
          "Product catalog / portfolio",
          "Google Maps integration",
          "Free .id / .com domain for 1 year",
          "Lightweight hosting for 1 year",
          "3 revisions",
        ],
        waMessage: "Hi, I'm interested in the Standard package (Rp 1.2m).",
      },
      {
        name: "Professional",
        price: "Rp 3",
        unit: "m",
        duration: "Depends on features",
        popular: false,
        description: "Custom features for your business needs",
        features: [
          "All Standard features",
          "Online store / booking system",
          "Simple admin dashboard",
          "Domain & hosting for 1 year",
          "Unlimited revisions",
          "Priority support",
          "Custom features on request",
        ],
        waMessage:
          "Hi, I'm interested in the Professional package. Can we talk it through first?",
      },
    ],
    footnote:
      "* Domain and hosting can be added as needed. The first consultation is free, with no commitment.",
  },

  process: {
    kicker: "Process",
    title: "How we work.",
    subtitle:
      "A clear process from first chat to launch. You always know the progress at each step.",
    headingId: "process-heading",
    listLabel: "Working steps",
    steps: [
      {
        title: "Consultation",
        desc: "Tell us about your business. We propose a solution, package, and a clear cost estimate — free, no commitment.",
        timing: "Step 1",
      },
      {
        title: "Design",
        desc: "We structure the pages and design the interface. You review it before a single line of code is written.",
        timing: "Step 2",
      },
      {
        title: "Development",
        desc: "Fullstack coding: pages, content, map integration, forms, and any other features. Progress updates on WhatsApp.",
        timing: "Step 3",
      },
      {
        title: "Launch",
        desc: "Deploy to domain & hosting, install SSL, set up basic SEO, then a short handover with documentation.",
        timing: "Step 4",
      },
    ],
  },

  testimonials: {
    kicker: "What you get",
    title: "Not just finished, but ready to use.",
    subtitle:
      "Every project is built with a clear goal: a website that is easy to understand, easy to contact, and ready to grow.",
    headingId: "testimonials-heading",
    listLabel: "What you get",
    items: [
      {
        name: "Clean on every device",
        role: "Mobile & desktop",
        text: "Your website is responsive, so it feels comfortable to use on phones and laptops with a clear content structure.",
      },
      {
        name: "Easy for customers to reach you",
        role: "WhatsApp & business info",
        text: "WhatsApp buttons, service info, and key details are placed clearly so potential customers can contact you right away.",
      },
      {
        name: "A base you can grow",
        role: "As your needs change",
        text: "The website structure is kept tidy so new pages or features can be added as your business grows.",
      },
    ],
  },

  about: {
    kicker: "About",
    title: "A digital partner for SMBs.",
    subtitle:
      "We believe every business deserves a professional website — without the high cost or the hassle.",
    headingId: "about-heading",
    p1: "ngodingin.id helps small businesses, schools, and local brands build websites that are clean and easy to use. Every project is handled directly from design to development and launch.",
    p2: "You can start with a company profile, landing page, or a school/institution website. We help structure the content so your business looks more credible to customers.",
    cta1: "View Packages",
    cta2: "Free Consultation",
    cta2Aria: "Free consultation via WhatsApp (opens in a new tab)",
    whyLabel: "Why us",
    valuesAria: "How we work",
    values: [
      { title: "Direct communication", desc: "Discussion and progress updates through WhatsApp." },
      { title: "Clear scope", desc: "Features, revisions, and timeline are agreed before work starts." },
      { title: "Design to launch", desc: "We handle design, development, and getting your website ready to use." },
      { title: "Post-launch help", desc: "Support after launch for small adjustments." },
    ],
  },

  faq: {
    kicker: "FAQ",
    title: "Frequently asked questions.",
    subtitle:
      "Did not find the answer you were looking for? Just ask on WhatsApp.",
    headingId: "faq-heading",
    listLabel: "Question list",
    cta: "Ask on WhatsApp",
    ctaAria: "Ask on WhatsApp (opens in a new tab)",
    items: [
      {
        q: "How long does a website take?",
        a: "It depends on the package you choose. The Student package is done in ≤ 1 week, Standard in ≤ 3 weeks, and Professional depends on the features. It can be faster depending on how ready your materials are.",
      },
      {
        q: "Can I pay in instalments or negotiate the price?",
        a: "Yes. The Student package is very flexible and can be paid in instalments. For other packages, let us talk first on WhatsApp — we are open to discussion.",
      },
      {
        q: "What do you mean by revisions?",
        a: "A revision is a change to the design or content after the site is built. The number depends on the package — Student 2x, Standard 3x, Professional unlimited. One revision session can cover several changes at once.",
      },
      {
        q: "Do you need to prepare the materials yourself?",
        a: "Yes, please prepare your text, photos, and logo. We will help structure and design them. If you do not have photos yet, we can suggest free stock alternatives.",
      },
      {
        q: "Do I set up domain and hosting myself?",
        a: "We set everything up from the start until the site is live. Standard and Professional already include domain and hosting for 1 year. For Student it can be added for a separate fee.",
      },
      {
        q: "Who maintains the site after launch?",
        a: "We provide post-launch support via WhatsApp. Small content updates are usually free. Bigger changes can be discussed separately.",
      },
      {
        q: "What technologies do you use?",
        a: "We use Next.js or Laravel depending on the needs. Every site is optimized for loading speed, basic SEO, and looks perfect on every device.",
      },
    ],
  },

  cta: {
    kicker: "Start a project",
    headingId: "cta-heading",
    title: "Ready for a cleaner, more credible website?",
    desc: "Tell us what you need on WhatsApp. We’ll help you choose a package, timeline, and the next step.",
    primary: "Free Consultation",
    secondary: "View Packages & Pricing",
    waAria: "Free consultation via WhatsApp (opens in a new tab)",
  },

  footer: {
    label: "Footer",
    homeLabel: "ngodingin.id — homepage",
    desc: "Website development for small businesses, schools, and local brands.",
    socialsLabel: "Social media",
    socialInstagram: "ngodingin.id on Instagram",
    socialEmail: "Email ngodingin.id",
    tabNote: "(opens in a new tab)",
    rights: "ngodingin.id — All rights reserved.",
    built: "Next.js · Laravel · Tailwind CSS",
    groups: {
      layanan: {
        heading: "Services",
        items: [
          { label: "Company Profile", href: "#layanan" },
          { label: "School Website", href: "#layanan" },
          { label: "Landing Page", href: "#layanan" },
        ],
      },
      navigasi: {
        heading: "Navigation",
        items: [
          { label: "Portfolio", href: "#portfolio" },
          { label: "Pricing", href: "#harga" },
          { label: "Process", href: "#proses" },
          { label: "What you get", href: "#testimoni" },
          { label: "About", href: "#tentang" },
          { label: "FAQ", href: "#faq" },
        ],
      },
      kontak: {
        heading: "Contact",
        items: [{ label: "WhatsApp Consultation", href: "WA" }],
      },
    },
  },
};

export const dict = { id, en };
export type Lang = keyof typeof dict;
export type Dict = typeof id;
