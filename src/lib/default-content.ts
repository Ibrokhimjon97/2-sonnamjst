import type { SiteContent } from "@/types/content";

export const defaultContent: SiteContent = {
  settings: {
    siteName: "2-son Namangan Tibbiyot Texnikumi",
    siteShortName: "2-NamTT",
    tagline: "Sog'liqni saqlashning kelajagi shu yerdan boshlanadi",
    logoUrl: "",
    faviconUrl: "/favicon.ico",
    phone: "+998 (69) 234-56-78",
    email: "info@2-namjst.uz",
    address: "Namangan shahri, Uychi ko'chasi, 12-uy",
    workingHours: "Du-Sh: 08:00 - 17:00",
    mapEmbedUrl:
      "https://www.openstreetmap.org/export/embed.html?bbox=71.6500%2C40.9900%2C71.7300%2C41.0300&layer=mapnik&marker=41.0064%2C71.6911",
    socials: [
      { id: "tg", label: "Telegram", href: "https://t.me/", icon: "telegram" },
      { id: "fb", label: "Facebook", href: "https://facebook.com/", icon: "facebook" },
      { id: "ig", label: "Instagram", href: "https://instagram.com/", icon: "instagram" },
      { id: "yt", label: "YouTube", href: "https://youtube.com/", icon: "youtube" },
    ],
  },
  menu: [
    { id: "home", label: "Bosh sahifa", href: "/" },
    {
      id: "about",
      label: "Texnikum haqida",
      href: "/about",
      children: [
        { id: "about-history", label: "Tarix", href: "/about#history" },
        { id: "about-mission", label: "Missiya", href: "/about#mission" },
        { id: "about-leadership", label: "Rahbariyat", href: "/about#leadership" },
      ],
    },
    { id: "programs", label: "Yo'nalishlar", href: "/programs" },
    { id: "admissions", label: "Abituriyentlar", href: "/admissions" },
    { id: "students", label: "Talabalar", href: "/students" },
    { id: "news", label: "Yangiliklar", href: "/news" },
    { id: "gallery", label: "Galereya", href: "/gallery" },
    { id: "contact", label: "Aloqa", href: "/contact" },
  ],
  hero: {
    badge: "1992-yildan beri sog'liq sohasini tarbiyalaymiz",
    title: "Tibbiyot kasbini",
    highlightedTitle: "professional darajada egallang",
    description:
      "2-son Namangan tibbiyot texnikumi — zamonaviy laboratoriya va simulyatsion markazlar bilan jihozlangan, malakali professor-o'qituvchilar tarkibiga ega Markaziy Osiyodagi yetakchi tibbiyot ta'lim muassasalaridan biri.",
    primaryCta: { label: "Hujjat topshirish", href: "/admissions" },
    secondaryCta: { label: "Yo'nalishlar bilan tanishish", href: "/programs" },
    backgroundImage:
      "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1600&q=80",
    features: [
      { id: "f1", icon: "GraduationCap", label: "Davlat diplomi" },
      { id: "f2", icon: "Microscope", label: "Zamonaviy laboratoriyalar" },
      { id: "f3", icon: "HeartPulse", label: "Amaliyot — klinikalarda" },
    ],
  },
  stats: [
    { id: "s1", value: "32+", label: "yillik tajriba", icon: "Award" },
    { id: "s2", value: "2 400+", label: "talabalar", icon: "Users" },
    { id: "s3", value: "120+", label: "professor-o'qituvchilar", icon: "BookOpen" },
    { id: "s4", value: "6", label: "ta'lim yo'nalishi", icon: "Stethoscope" },
  ],
  whyUs: {
    title: "Nega aynan bizni tanlash kerak?",
    subtitle:
      "Talabalarimizni nafaqat bilim, balki haqiqiy klinik tajriba bilan ta'minlaymiz. Texnikumimiz Sog'liqni saqlash vazirligi tomonidan akkreditatsiyalangan.",
    items: [
      {
        id: "w1",
        icon: "ShieldCheck",
        title: "Davlat akkreditatsiyasi",
        description:
          "O'zbekiston Respublikasi Sog'liqni saqlash vazirligi va Oliy ta'lim, fan va innovatsiyalar vazirligi tomonidan tan olingan litsenziyalar.",
      },
      {
        id: "w2",
        icon: "Microscope",
        title: "Zamonaviy laboratoriyalar",
        description:
          "Anatomiya, mikrobiologiya, kimyo va fizioterapiya laboratoriyalari, simulyatsion markaz va virtual o'quv platformalari.",
      },
      {
        id: "w3",
        icon: "Stethoscope",
        title: "Amaliyot bazalari",
        description:
          "Namangan viloyati shifoxonalari, tug'ruq komplekslari va shoshilinch yordam markazlari bilan hamkorlik shartnomalari.",
      },
      {
        id: "w4",
        icon: "Users",
        title: "Tajribali pedagoglar",
        description:
          "120 dan ortiq professor, fan nomzodi va amaliyotchi shifokorlar talabalarga ustozlik qilishadi.",
      },
      {
        id: "w5",
        icon: "Globe2",
        title: "Xalqaro hamkorlik",
        description:
          "Janubiy Koreya, Turkiya va Rossiya tibbiyot universitetlari bilan talabalar va o'qituvchilar almashinuv dasturlari.",
      },
      {
        id: "w6",
        icon: "Trophy",
        title: "Ish bilan ta'minlash",
        description:
          "Bitiruvchilarimizning 92% i diplom olgandan so'ng dastlabki 6 oy ichida ish bilan ta'minlanadi.",
      },
    ],
  },
  programs: [
    {
      id: "p1",
      slug: "hamshiralik-ishi",
      title: "Hamshiralik ishi",
      shortDescription:
        "Bemorlarni parvarish qilish, dorilarni yuborish va shifokorga yordam berish bo'yicha keng qamrovli tayyorgarlik.",
      description:
        "Hamshiralik ishi yo'nalishi — bemorlarga to'g'ridan-to'g'ri yordam ko'rsatishni, klinik vaziyatlarda tezkor qaror qabul qilishni va bemor xavfsizligini ta'minlashni o'rgatuvchi asosiy yo'nalishlardan biridir. Talabalar real shifoxona muhitida 1500 soatdan ortiq amaliyot o'taydilar.",
      duration: "3 yil",
      language: "O'zbek / Rus",
      studentsCount: "750+",
      image:
        "https://images.unsplash.com/photo-1584516150909-c43483ee7932?auto=format&fit=crop&w=1200&q=80",
      icon: "Stethoscope",
      features: [
        "Klinik amaliyot — 1500+ soat",
        "Simulyatsion markazda mashg'ulotlar",
        "Tez yordam protokollari",
        "Bemor bilan psixologik muloqot",
      ],
      careers: [
        "Hamshira (klinika, poliklinika)",
        "Shifoxona bo'lim hamshirasi",
        "Reanimatsiya hamshirasi",
        "Maktab/bog'cha tibbiy hamshirasi",
      ],
    },
    {
      id: "p2",
      slug: "akusherlik-ishi",
      title: "Akusherlik ishi",
      shortDescription:
        "Onalar va yangi tug'ilgan chaqaloqlar sog'lig'ini saqlash bo'yicha mutaxassislar tayyorlash.",
      description:
        "Akusherlik ishi yo'nalishi — homiladorlik kuzatuvi, tug'ruqni qabul qilish, tug'ruqdan keyingi parvarish va yangi tug'ilgan chaqaloqlar sog'lig'i bo'yicha to'liq dasturni qamrab oladi. Talabalar tug'ruq komplekslarida ustozlar nazorati ostida amaliy ish olib boradilar.",
      duration: "3 yil",
      language: "O'zbek",
      studentsCount: "320+",
      image:
        "https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&w=1200&q=80",
      icon: "Baby",
      features: [
        "Tug'ruq qabul qilish texnikasi",
        "Yangi tug'ilgan chaqaloq parvarishi",
        "Reproduktiv salomatlik",
        "UTI va monitoring",
      ],
      careers: [
        "Akusherka",
        "Perinatal markaz xodimi",
        "Reproduktiv salomatlik markazi mutaxassisi",
      ],
    },
    {
      id: "p3",
      slug: "stomatologiya-ishi",
      title: "Stomatologiya ishi",
      shortDescription:
        "Tish va og'iz bo'shlig'i sog'lig'ini saqlash, profilaktika va davolash bo'yicha tayyorgarlik.",
      description:
        "Stomatologiya yo'nalishi talabalarga zamonaviy stomatologik uskunalar bilan ishlash, tish kasalliklari profilaktikasi va davolash usullarini o'rgatadi. Texnikumda alohida zamonaviy stomatologiya kabineti faoliyat ko'rsatadi.",
      duration: "3 yil",
      language: "O'zbek / Rus",
      studentsCount: "240+",
      image:
        "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=1200&q=80",
      icon: "Smile",
      features: [
        "Zamonaviy stomatologik uskunalar",
        "Estetik stomatologiya asoslari",
        "Bolalar stomatologiyasi",
        "Implantologiya kirish kursi",
      ],
      careers: [
        "Stomatolog yordamchisi",
        "Stomatologiya gigienisti",
        "Ortodontiya yordamchisi",
      ],
    },
    {
      id: "p4",
      slug: "farmatsiya",
      title: "Farmatsiya",
      shortDescription:
        "Dorilar texnologiyasi, farmakologiya va dorixona ishini boshqarish bo'yicha mutaxassislik.",
      description:
        "Farmatsiya yo'nalishida talabalar dorivor preparatlarni tayyorlash, farmakologik tahlil, dorixona ishini boshqarish va bemorlar bilan ishlashning etik tamoyillarini o'rganadilar.",
      duration: "3 yil",
      language: "O'zbek / Rus",
      studentsCount: "410+",
      image:
        "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=1200&q=80",
      icon: "FlaskConical",
      features: [
        "Dori tayyorlash texnologiyasi",
        "Farmakologiya va farmakognoziya",
        "Dorixona menejmenti",
        "Klinik farmatsiya",
      ],
      careers: [
        "Farmatsevt",
        "Dorixona xodimi",
        "Tibbiy reprezentativ",
        "Farmasevtika kompaniyasi xodimi",
      ],
    },
    {
      id: "p5",
      slug: "laborant",
      title: "Tibbiy laborant",
      shortDescription:
        "Klinik-diagnostik tahlillarni o'tkazish va laboratoriya uskunalari bilan ishlash.",
      description:
        "Tibbiy laborant yo'nalishi — qon, siydik va boshqa biologik materiallarni tahlil qilish, mikrobiologik va biokimyoviy tadqiqotlarni o'tkazish bo'yicha mutaxassislar tayyorlaydi.",
      duration: "3 yil",
      language: "O'zbek",
      studentsCount: "280+",
      image:
        "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1200&q=80",
      icon: "TestTube",
      features: [
        "Klinik-diagnostik laboratoriya",
        "Mikrobiologiya va parazitologiya",
        "Biokimyoviy tahlil usullari",
        "Sifat nazorati",
      ],
      careers: [
        "Klinik laborant",
        "Mikrobiologiya laboranti",
        "PCR laboratoriya xodimi",
      ],
    },
    {
      id: "p6",
      slug: "tibbiy-profilaktika",
      title: "Tibbiy profilaktika ishi",
      shortDescription:
        "Sanitariya-epidemiologik nazorat va kasalliklarning oldini olish bo'yicha mutaxassislik.",
      description:
        "Tibbiy profilaktika yo'nalishi — aholi salomatligini saqlash, yuqumli kasalliklarning oldini olish, sanitariya nazorati va salomatlik tarbiyasi bo'yicha mutaxassislarni tayyorlaydi.",
      duration: "3 yil",
      language: "O'zbek",
      studentsCount: "180+",
      image:
        "https://images.unsplash.com/photo-1530026405186-ed1f139313f8?auto=format&fit=crop&w=1200&q=80",
      icon: "ShieldCheck",
      features: [
        "Epidemiologiya asoslari",
        "Sanitariya nazorati",
        "Vaksinatsiya dasturlari",
        "Salomatlik tarbiyasi",
      ],
      careers: [
        "Sanitariya feldsheri",
        "Epidemiolog yordamchisi",
        "OPD profilaktika xodimi",
      ],
    },
  ],
  news: [
    {
      id: "n1",
      slug: "yangi-laboratoriya-ochildi",
      title: "Texnikumda zamonaviy simulyatsion markaz ochildi",
      excerpt:
        "Yangi simulyatsion markaz xalqaro standartlardagi mannequinlar va virtual reallik trenajyorlari bilan jihozlangan.",
      body:
        "2025-yil 12-mayda 2-son Namangan tibbiyot texnikumida zamonaviy simulyatsion markaz tantanali ravishda ochildi. Markaz xalqaro standartlardagi yuqori sifatli mannequinlar, virtual reallik trenajyorlari va elektron monitoring tizimlari bilan jihozlangan. Talabalar bu yerda real klinik vaziyatlarni xavfsiz muhitda mashq qilish imkoniga ega bo'lishadi.",
      cover:
        "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=1200&q=80",
      category: "Yangilik",
      date: "2026-05-12",
      author: "Press-xizmat",
      views: 1248,
    },
    {
      id: "n2",
      slug: "xalqaro-konferensiya",
      title: "Xalqaro tibbiyot konferensiyasi: 8 davlatdan ekspertlar",
      excerpt:
        "Texnikum bazasida o'tkazilgan xalqaro konferensiyada 8 davlatdan ekspertlar va olimlar ishtirok etishdi.",
      body:
        "Konferensiyada Janubiy Koreya, Turkiya, Qozog'iston, Qirg'iziston va boshqa davlatlardan ekspertlar zamonaviy hamshiralik amaliyoti, talaba almashinuvi va qo'shma tadqiqot dasturlari haqida o'z taqdimotlarini taqdim etishdi.",
      cover:
        "https://images.unsplash.com/photo-1591115765373-5207764f72e7?auto=format&fit=crop&w=1200&q=80",
      category: "Tadbir",
      date: "2026-04-22",
      author: "Xalqaro bo'lim",
      views: 864,
    },
    {
      id: "n3",
      slug: "abituriyent-2026",
      title: "2026-2027 o'quv yili uchun qabul boshlandi",
      excerpt:
        "Hujjatlar elektron tarzda https://my.gov.uz portali orqali yoki texnikum qabul komissiyasiga shaxsan topshirilishi mumkin.",
      body:
        "Yangi o'quv yiliga 6 ta yo'nalish bo'yicha 800 dan ortiq grant va shartnoma o'rinlari ajratildi. Hujjat topshirish 1-iyundan 25-iyulgacha davom etadi.",
      cover:
        "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80",
      category: "Qabul",
      date: "2026-05-01",
      author: "Qabul komissiyasi",
      views: 4321,
    },
    {
      id: "n4",
      slug: "talabalar-olimpiadasi",
      title: "Talabalarimiz respublika olimpiadasida 1-o'rin",
      excerpt:
        "Hamshiralik ishi yo'nalishi talabalari respublika kasbiy mahorat olimpiadasida birinchi o'rinni egallashdi.",
      body:
        "Respublika kasbiy mahorat tanlovida texnikumimiz talabalari 4 ta yo'nalish bo'yicha sovrinli o'rinlarni egallashdi. Bu yutuq texnikumimiz uchun katta sharaf hisoblanadi.",
      cover:
        "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=1200&q=80",
      category: "Yutuq",
      date: "2026-03-18",
      author: "Press-xizmat",
      views: 2105,
    },
    {
      id: "n5",
      slug: "donorlik-aksiyasi",
      title: "Texnikumda \"Hayot uchun qon\" donorlik aksiyasi",
      excerpt:
        "Texnikum talabalari va xodimlari ishtirokida o'tkazilgan donorlik aksiyasida 240 dan ortiq inson qon topshirdi.",
      body:
        "Aksiya Namangan viloyat qon quyish stansiyasi bilan hamkorlikda tashkil etildi. Yig'ilgan qon mahalliy shifoxonalardagi muhtoj bemorlarga yuborildi.",
      cover:
        "https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=1200&q=80",
      category: "Tadbir",
      date: "2026-02-14",
      author: "Talabalar kengashi",
      views: 932,
    },
    {
      id: "n6",
      slug: "yangi-hamkorlik",
      title: "Janubiy Koreya universitetlari bilan yangi hamkorlik",
      excerpt:
        "Texnikum Seul Sog'liqni saqlash universiteti bilan talabalar almashinuv shartnomasini imzoladi.",
      body:
        "Shartnomaga binoan har yili 10 nafar talabamiz Janubiy Koreyada 6 oylik amaliyot o'tash imkoniyatiga ega bo'ladi.",
      cover:
        "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
      category: "Hamkorlik",
      date: "2026-01-30",
      author: "Xalqaro bo'lim",
      views: 1567,
    },
  ],
  testimonials: {
    title: "Bitiruvchilarimiz fikri",
    subtitle: "Minglab bitiruvchilarimiz O'zbekiston va xorijiy davlatlarda muvaffaqiyatli faoliyat olib bormoqda",
    items: [
      {
        id: "t1",
        name: "Madina Karimova",
        role: "Hamshira, Namangan viloyat shifoxonasi",
        avatar:
          "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
        quote:
          "Texnikumdagi amaliy mashg'ulotlar va simulyatsion markaz menga ish joyida birinchi kundanoq o'zimni ishonchli his qilishimga yordam berdi. Ustozlarimga rahmat!",
        rating: 5,
      },
      {
        id: "t2",
        name: "Sherzod Abdullayev",
        role: "Farmatsevt, \"Apteka 24\" tarmog'i",
        avatar:
          "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
        quote:
          "Texnikumda olgan bilimlarim — hozirgi karyeram poydevori. Amaliyot bazalari va xalqaro hamkorlik dasturlari menga keng imkoniyatlar ochib berdi.",
        rating: 5,
      },
      {
        id: "t3",
        name: "Sevara Tursunova",
        role: "Akusherka, Tug'ruq kompleksi #2",
        avatar:
          "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&q=80",
        quote:
          "Texnikum oilaviy muhit va kuchli ustozlar bilan eslab qolinadigan joy. Bu yerda nafaqat kasb, balki insoniylik ham o'rgatildi.",
        rating: 5,
      },
    ],
  },
  about: {
    title: "Texnikum haqida",
    subtitle:
      "1992-yildan beri tibbiyot kasblariga sodiq yoshlarni tayyorlab kelmoqdamiz",
    historyTitle: "Tariximiz",
    historyText:
      "2-son Namangan tibbiyot texnikumi 1992-yilda tashkil etilgan. O'tgan 30 yildan ortiq vaqt mobaynida texnikum 25 000 dan ortiq mutaxassisni tayyorladi. Hozirgi kunda muassasamiz Namangan viloyatining yetakchi tibbiyot ta'lim markazlaridan biriga aylangan.",
    missionTitle: "Bizning missiyamiz",
    missionText:
      "O'zbekiston sog'liqni saqlash tizimini malakali, mehribon va zamonaviy mutaxassislar bilan ta'minlash. Talabalarimizga nafaqat bilim, balki kasbga, jamiyatga va inson hayotiga bo'lgan mas'uliyatni o'rgatish.",
    visionTitle: "Bizning maqsadimiz",
    visionText:
      "Markaziy Osiyo mintaqasidagi eng yaxshi tibbiyot ta'lim muassasalaridan biriga aylanish, xalqaro standartlarga muvofiq dastur va sertifikatlar joriy etish, talabalarimizni global mehnat bozoriga tayyorlash.",
    image:
      "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1400&q=80",
    leadership: [
      {
        id: "l1",
        name: "Akmaljon Yusupov",
        role: "Texnikum direktori, p.f.n.",
        bio: "20 yildan ortiq tibbiyot ta'limidagi tajriba. Pedagogika fanlari nomzodi, oliy toifali shifokor.",
        photo:
          "https://images.unsplash.com/photo-1559548331-f9cb98001426?auto=format&fit=crop&w=400&q=80",
        email: "director@2-namjst.uz",
        phone: "+998 (69) 234-56-79",
      },
      {
        id: "l2",
        name: "Nilufar Rahmonova",
        role: "O'quv ishlari bo'yicha direktor o'rinbosari",
        bio: "15 yillik pedagogik faoliyat. O'quv jarayonini boshqarish bo'yicha mutaxassis.",
        photo:
          "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
        email: "ouquv@2-namjst.uz",
      },
      {
        id: "l3",
        name: "Bobur Shokirov",
        role: "Amaliyot bo'yicha direktor o'rinbosari",
        bio: "Klinik amaliyot va shifoxonalar bilan hamkorlikni muvofiqlashtiradi.",
        photo:
          "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=400&q=80",
        email: "amaliyot@2-namjst.uz",
      },
      {
        id: "l4",
        name: "Zarina Nazarova",
        role: "Ma'naviyat va ma'rifat bo'yicha direktor o'rinbosari",
        bio: "Talabalar tarbiyasi va ma'naviy-ma'rifiy ishlar bo'yicha mutaxassis.",
        photo:
          "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
        email: "manaviyat@2-namjst.uz",
      },
    ],
  },
  admissions: {
    title: "Abituriyentlar uchun",
    subtitle:
      "Sog'liqni saqlash sohasida o'z karyerangizni boshlash uchun bizga qo'shiling",
    image:
      "https://images.unsplash.com/photo-1571260899304-425eee4c7efc?auto=format&fit=crop&w=1400&q=80",
    steps: [
      {
        id: "a1",
        step: "1",
        title: "Hujjatlarni topshirish",
        description:
          "1-iyundan 25-iyulgacha hujjatlarni my.gov.uz portali orqali yoki qabul komissiyasiga shaxsan topshiring.",
      },
      {
        id: "a2",
        step: "2",
        title: "Imtihondan o'tish",
        description:
          "Davlat test markazi tomonidan o'tkaziladigan kirish imtihonida ishtirok eting.",
      },
      {
        id: "a3",
        step: "3",
        title: "Natijalarni kutish",
        description:
          "Imtihon natijalari va kontrakt to'lovi mavjud bo'lsa, talabalik shartnomasini imzolang.",
      },
      {
        id: "a4",
        step: "4",
        title: "O'qishni boshlash",
        description:
          "1-sentyabrdan rasmiy ravishda o'qishingizni boshlaysiz va talaba bilet olasiz.",
      },
    ],
    requirements: [
      "11-sinf yoki kollej diplomi",
      "18 yoshdan oshgan bo'lish (yoki ota-ona roziligi)",
      "Sog'liq holatini tasdiqlovchi 086/u shakli",
      "Tibbiy kasbga moyillik (test orqali)",
    ],
    documents: [
      "Pasport nusxasi (3 dona)",
      "086/u tibbiy ma'lumotnoma",
      "11-sinf attestati yoki diplom (asl + nusxa)",
      "3x4 sm rangli rasm (6 dona)",
      "Harbiy hujjat nusxasi (yigitlar uchun)",
      "Imtihon natijalari sertifikati",
    ],
  },
  students: {
    title: "Talabalar uchun",
    subtitle: "Talabaligingizni qulay va samarali qilish uchun barcha resurslar",
    cards: [
      {
        id: "st1",
        icon: "Calendar",
        title: "Dars jadvali",
        description: "Joriy semestr uchun dars va imtihonlar jadvali",
        href: "/students/schedule",
      },
      {
        id: "st2",
        icon: "BookOpen",
        title: "Elektron kutubxona",
        description: "Darsliklar, jurnallar va ilmiy nashrlar",
        href: "/students/library",
      },
      {
        id: "st3",
        icon: "ClipboardList",
        title: "Imtihon natijalari",
        description: "Sessiya va oraliq nazorat baholari",
        href: "/students/grades",
      },
      {
        id: "st4",
        icon: "Building",
        title: "Yotoqxona",
        description: "Yotoqxonaga joylashtirilish va qoidalar",
        href: "/students/dorm",
      },
      {
        id: "st5",
        icon: "Trophy",
        title: "Tanlovlar va olimpiadalar",
        description: "Faol talabalar uchun tanlovlar e'loni",
        href: "/students/contests",
      },
      {
        id: "st6",
        icon: "HeartHandshake",
        title: "Talabalar kengashi",
        description: "O'z-o'zini boshqarish va loyihalar",
        href: "/students/council",
      },
    ],
  },
  gallery: [
    {
      id: "g1",
      src: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=80",
      caption: "Simulyatsion markaz",
      category: "Laboratoriyalar",
    },
    {
      id: "g2",
      src: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=900&q=80",
      caption: "Klinik laboratoriya",
      category: "Laboratoriyalar",
    },
    {
      id: "g3",
      src: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=900&q=80",
      caption: "Talabalar olimpiadasi",
      category: "Tadbirlar",
    },
    {
      id: "g4",
      src: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?auto=format&fit=crop&w=900&q=80",
      caption: "Anatomiya darsi",
      category: "Darslar",
    },
    {
      id: "g5",
      src: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=900&q=80",
      caption: "Texnikum binosi",
      category: "Bino",
    },
    {
      id: "g6",
      src: "https://images.unsplash.com/photo-1606811971618-4486d14f3f99?auto=format&fit=crop&w=900&q=80",
      caption: "Stomatologiya kabineti",
      category: "Laboratoriyalar",
    },
    {
      id: "g7",
      src: "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=900&q=80",
      caption: "Farmatsiya laboratoriyasi",
      category: "Laboratoriyalar",
    },
    {
      id: "g8",
      src: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?auto=format&fit=crop&w=900&q=80",
      caption: "Xalqaro konferensiya",
      category: "Tadbirlar",
    },
    {
      id: "g9",
      src: "https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&w=900&q=80",
      caption: "Donorlik aksiyasi",
      category: "Tadbirlar",
    },
  ],
  contact: {
    title: "Biz bilan bog'lanish",
    subtitle: "Savollaringiz bormi? Murojaat qiling — biz har doim aloqadamiz",
  },
  faq: [
    {
      id: "f1",
      question: "Texnikumga kirish uchun qanday hujjatlar kerak?",
      answer:
        "Pasport, attestat (yoki diplom), 086/u shakli, 3x4 rasmlar, harbiy hujjat (yigitlar uchun) va imtihon natijalari sertifikati talab etiladi.",
    },
    {
      id: "f2",
      question: "O'qish davomiyligi qancha?",
      answer: "Barcha yo'nalishlar bo'yicha kunduzgi shaklda 3 yil davom etadi.",
    },
    {
      id: "f3",
      question: "Qanday tillarda dars o'tiladi?",
      answer:
        "Asosan o'zbek tilida, ba'zi yo'nalishlarda rus tilidagi guruhlar mavjud. Ingliz tili majburiy fan sifatida o'qitiladi.",
    },
    {
      id: "f4",
      question: "Yotoqxona mavjudmi?",
      answer:
        "Ha, viloyat tumanlari va boshqa shaharlardan kelgan talabalar uchun zamonaviy yotoqxona binosi mavjud.",
    },
    {
      id: "f5",
      question: "Bitiruvchilar qanday diplom oladi?",
      answer:
        "O'zbekiston Respublikasi Sog'liqni saqlash vazirligi tomonidan tasdiqlangan davlat diplomi beriladi.",
    },
    {
      id: "f6",
      question: "Stipendiya beriladimi?",
      answer:
        "Grant asosida o'qiyotgan a'lochi talabalarga davlat stipendiyasi to'lanadi. Iqtidorli talabalar uchun nominal stipendiyalar ham mavjud.",
    },
  ],
  cta: {
    title: "Tibbiyot sohasidagi karyerangiz shu yerdan boshlanadi",
    description:
      "2026-2027 o'quv yili uchun qabul davom etmoqda. Hujjatlarni topshirib, sog'liqni saqlash sohasiga qo'shiling.",
    primary: { label: "Hujjat topshirish", href: "/admissions" },
    secondary: { label: "Bog'lanish", href: "/contact" },
    image:
      "https://images.unsplash.com/photo-1582750433449-648ed127bb54?auto=format&fit=crop&w=1400&q=80",
  },
};
