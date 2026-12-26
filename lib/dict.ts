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
    desc: "ngodingin.id bantu UMKM, sekolah, dan startup tampil lebih kredibel lewat website cepat dan rapi.",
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
    title: "Solusi lengkap untuk bisnis kamu.",
    subtitle:
      "Dari company profile hingga website sekolah — kami bantu wujudkan kehadiran digital yang sesuai kebutuhan bisnis kamu.",
    headingId: "services-heading",
    listLabel: "Layanan inti",
    items: [
      {
        title: "Company Profile",
        desc: "Tampilkan profil bisnis, layanan, dan portofolio kamu secara profesional di satu tempat.",
      },
      {
        title: "Website Sekolah & Instansi",
        desc: "Website resmi dengan manajemen berita, data guru/siswa, galeri, dan dashboard admin.",
      },
      {
        title: "Landing Page",
        desc: "Halaman fokus konversi untuk campaign, promo, atau peluncuran produk baru.",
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
      "Beberapa project yang sudah kami kerjakan untuk UMKM, sekolah, dan instansi di Indonesia.",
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
    title: "Pilih sesuai kebutuhan.",
    subtitle:
      "Harga transparan, konsultasi gratis sebelum order. Khusus mahasiswa bisa nego & cicil.",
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
      "* Domain & hosting bisa ditambahkan sesuai kebutuhan. Konsultasi pertama gratis tanpa komitmen — hubungi kami via WhatsApp untuk diskusi.",
  },

  process: {
    kicker: "Proses",
    title: "Cara kerja kami.",
    subtitle:
      "Transparan dari awal sampai live — kamu selalu tahu posisi project, tanpa drama vendor.",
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
    kicker: "Testimoni",
    title: "Apa kata mereka.",
    subtitle:
      "Dipercaya oleh klien UMKM, sekolah, dan pelaku bisnis lokal Indonesia.",
    headingId: "testimonials-heading",
    listLabel: "Daftar testimoni klien",
    items: [
      {
        name: "Tim Manajemen Sekolah",
        role: "SMP Negeri 3 Lubuk Pakam",
        text: "Hasilnya rapi dan profesional banget. Prosesnya juga cepet, komunikasi lancar dari awal sampai selesai.",
      },
      {
        name: "Dewi Sartika",
        role: "Pemilik Toko Fashion Lokal",
        text: "Awalnya ragu mau bikin website, tapi setelah konsultasi langsung paham. Website-nya sesuai ekspektasi, desain clean dan enak dilihat.",
      },
      {
        name: "Fajar Nugroho",
        role: "Mahasiswa & Pelaku UMKM",
        text: "Dikerjain beneran dari nol, bukan template asal pakai. Codenya juga rapi jadi gampang kalau mau dikembangin lagi ke depannya.",
      },
    ],
  },

  about: {
    kicker: "Tentang",
    title: "Partner digital untuk UMKM.",
    subtitle:
      "Kami percaya setiap bisnis berhak punya website profesional — tanpa mahal, tanpa ribet.",
    headingId: "about-heading",
    p1: "ngodingin.id hadir sebagai solusi pembuatan website untuk UMKM Indonesia yang ingin naik kelas. Setiap project ditangani secara fullstack — dari desain antarmuka, pengembangan sistem, hingga deploy ke server — dengan komunikasi langsung tanpa perantara.",
    p2: "Dari company profile, landing page, hingga website resmi sekolah dan instansi — kami siap membantu bisnis kamu tampil lebih profesional dan menjangkau lebih banyak pelanggan.",
    cta1: "Lihat Paket",
    cta2: "Konsultasi Gratis",
    cta2Aria: "Konsultasi gratis via WhatsApp (buka tab baru)",
    whyLabel: "Kenapa kami",
    valuesAria: "Keunggulan kami",
    values: [
      { title: "Terpercaya", desc: "Dipercaya klien UMKM & instansi di Indonesia" },
      { title: "Tepat Waktu", desc: "Pengerjaan sesuai deadline yang disepakati" },
      { title: "Fullstack", desc: "End-to-end, dari desain sampai deploy" },
      { title: "Berkualitas", desc: "Kode bersih dan terstruktur dengan baik" },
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
    title: "Punya ide website? Mari wujudkan.",
    desc: "Konsultasi pertama gratis — ceritakan kebutuhan kamu, kami bantu tentukan paket dan estimasi yang paling masuk akal.",
    primary: "Konsultasi Gratis",
    secondary: "Lihat Paket & Harga",
    waAria: "Konsultasi gratis via WhatsApp (buka tab baru)",
  },

  footer: {
    label: "Footer",
    homeLabel: "ngodingin.id — halaman utama",
    desc: "Jasa pembuatan website profesional untuk UMKM dan bisnis Indonesia.",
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
          { label: "Testimoni", href: "#testimoni" },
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
    desc: "ngodingin.id helps Indonesian SMBs, schools, and startups look credible with fast, polished websites.",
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
      "From company profiles to school websites — we build the digital presence your business needs.",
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
      "A few of the projects we have built for SMBs, schools, and institutions across Indonesia.",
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
      "Transparent pricing, free consultation before you order. Student packages can be negotiated & paid in instalments.",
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
      "* Domain & hosting can be added as needed. The first consultation is free with no commitment — reach us on WhatsApp to talk it through.",
  },

  process: {
    kicker: "Process",
    title: "How we work.",
    subtitle:
      "Transparent from first chat to launch — you always know where your project stands, no vendor drama.",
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
    kicker: "Testimonials",
    title: "What they say.",
    subtitle:
      "Trusted by SMB clients, schools, and local businesses across Indonesia.",
    headingId: "testimonials-heading",
    listLabel: "Client testimonials",
    items: [
      {
        name: "School Management Team",
        role: "SMP Negeri 3 Lubuk Pakam",
        text: "The result was neat and truly professional. The process was fast and communication was smooth from start to finish.",
      },
      {
        name: "Dewi Sartika",
        role: "Local Fashion Store Owner",
        text: "I was hesitant about building a website at first, but after the consultation it all made sense. The site matched our expectations — clean design, easy on the eyes.",
      },
      {
        name: "Fajar Nugroho",
        role: "Student & Small Business Owner",
        text: "Built from scratch, not a rushed template. The code is clean too, so it is easy to keep improving later.",
      },
    ],
  },

  about: {
    kicker: "About",
    title: "A digital partner for SMBs.",
    subtitle:
      "We believe every business deserves a professional website — without the high cost or the hassle.",
    headingId: "about-heading",
    p1: "ngodingin.id is the website solution for Indonesian businesses ready to level up. Every project is handled fullstack — from interface design to development and deployment — with direct communication, no middlemen.",
    p2: "From company profiles and landing pages to official school and institution websites — we help your business look more professional and reach more customers.",
    cta1: "View Packages",
    cta2: "Free Consultation",
    cta2Aria: "Free consultation via WhatsApp (opens in a new tab)",
    whyLabel: "Why us",
    valuesAria: "Our advantages",
    values: [
      { title: "Trusted", desc: "Trusted by SMB & institution clients in Indonesia" },
      { title: "On Time", desc: "Delivered within the deadline we agreed on" },
      { title: "Fullstack", desc: "End to end, from design to deployment" },
      { title: "Quality", desc: "Clean, well-structured code" },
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
    title: "Have a website idea? Let us build it.",
    desc: "The first consultation is free — tell us what you need and we will help you pick the right package and estimate.",
    primary: "Free Consultation",
    secondary: "View Packages & Pricing",
    waAria: "Free consultation via WhatsApp (opens in a new tab)",
  },

  footer: {
    label: "Footer",
    homeLabel: "ngodingin.id — homepage",
    desc: "Professional website development for Indonesian SMBs and businesses.",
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
          { label: "Testimonials", href: "#testimoni" },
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
