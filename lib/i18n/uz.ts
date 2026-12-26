// O'zbekcha matnlar (asosiy til). Boshqa tillar shu struktura bilan bir xil.
export const uz = {
  meta: {
    title: "Kuyim — havoladan musiqa, video va doiraviy videoga",
    description:
      "Kuyim Telegram boti: ijtimoiy tarmoqlardan video, rasm va karuselni ajratadi, videodagi musiqani topadi va har qanday videoni dumaloq videoga aylantiradi.",
  },
  nav: {
    demo: "Demo",
    music: "Musiqa",
    circle: "Doira",
    how: "Qanday ishlaydi",
    apk: "APK",
    faq: "Savollar",
    cta: "Telegramda ochish",
    menuOpen: "Menyuni ochish",
    menuClose: "Menyuni yopish",
    language: "Tilni tanlash",
  },
  common: {
    demoBadge: "Demo · namuna kontent",
    soon: "Tez orada",
    yes: "Bor",
    no: "—",
    backHome: "Bosh sahifaga qaytish",
    skip: "Asosiy kontentga o‘tish",
    close: "Yopish",
    formatsVideo: "Video",
    formatsPhoto: "Rasm",
    formatsCarousel: "Karusel",
    capMusic: "Musiqa topish",
    capCircle: "Doiraviy video",
  },
  hero: {
    badge: "Telegram bot · @KuyimUZbot",
    titleLines: ["Havola tashlang.", "Musiqa toping.", "Doira yasang."],
    subtitle:
      "Video, rasm yoki karusel havolasini Kuyim botiga yuboring — faylning o‘zini, undagi musiqani yoki dumaloq videoni tayyor holda olasiz.",
    ctaPrimary: "Telegramda ochish",
    ctaSecondary: "Jonli demoni ko‘rish",
    note: "Ro‘yxatdan o‘tish yo‘q · Havola yuborish kifoya",
    kinds: ["Video", "Rasm", "Karusel", "Musiqa", "Doiraviy video"],
    phoneGreeting: "Havolani shu yerga tashlang",
    phoneMusicFound: "Musiqa topildi",
    phoneSampleTrack: "Namuna trek · Kuyim",
    scrollHint: "Pastga aylantiring",
  },
  networks: {
    eyebrow: "Tarmoqlar",
    title: "Qaysi havolalardan?",
    subtitle:
      "Kuyim mashhur tarmoqlardagi ochiq havolalar bilan ishlaydi. To‘liq ro‘yxat va imkoniyatlar jadvali — shu yerda.",
    viewAll: "Barcha tarmoqlar va imkoniyatlar",
    modalTitle: "Tarmoqlar va imkoniyatlar",
    modalIntro:
      "Quyidagi jadval hozirgi rejamizni aks ettiradi. Bot imkoniyatlari tarmoqdan tarmoqqa farq qilishi mumkin.",
    colNetwork: "Tarmoq",
    colFormats: "Kontent",
    colMusic: "Musiqa",
    colCircle: "Doira",
    note: "Ro‘yxat egasi bilan tasdiqlangach yangilanadi.",
  },
  demo: {
    eyebrow: "Interaktiv demo",
    title: "Havolani tashlab ko‘ring",
    subtitle:
      "Bu — namuna muhiti. Havola tanlang yoki o‘zingiznikini yozing: bot xuddi Telegramda bo‘lgani kabi javob beradi.",
    inputLabel: "Havola",
    inputPlaceholder: "https://… havolani shu yerga joylang",
    send: "Yuborish",
    paste: "Namuna havola:",
    greeting: "Salom! Havola yuboring — video, rasm yoki karuselni ajratib beraman.",
    typing: "Bot yozmoqda…",
    botLabel: "bot",
    search: "Qidiruv",
    reset: "Demoning boshidan boshlash",
    emptyHint: "Hozircha xabarlar yo‘q. Yuqoridan namuna havola tanlang yoki o‘z havolangizni yozib “Yuborish”ni bosing.",
    errorEmpty: "Avval havola yozing yoki namuna havolalardan birini tanlang.",
    errorInvalid:
      "Bu havolani taniymadim. Demo faqat ro‘yxatdagi tarmoqlardan birining havolasini qabul qiladi.",
    resultVideo: "Video tayyor",
    resultPhoto: "Rasm tayyor",
    resultCarousel: "Karusel tayyor",
    resultBody: "Mana, ajratilgan fayl. Bu yerda namuna muqova ko‘rsatilgan.",
    downloadDemo: "Demo yuklash (namuna)",
    toastDemo: "Bu demo: haqiqiy fayl Telegram botida olinadi.",
    musicButton: "Musiqani topish",
    musicFoundLine: "Undagi musiqa:",
    sampleTrackArtist: "Namuna ijrochi",
    durationSample: "0:30",
    carouselOf: "slayd",
    prev: "Oldingi slayd",
    next: "Keyingi slayd",
    openRealBot: "Haqiqiy botda ochish",
  },
  music: {
    eyebrow: "Musiqa topish",
    title: "Video ichidagi kuy — topiladi",
    subtitle:
      "Kuyim videodagi musiqani tinglab, uning nomini va ijrochisini topib beradi. “Ijro etish”ni bosib, jarayonni ko‘ring:",
    play: "Videoni ijro etish",
    playing: "Tinglanmoqda…",
    listeningLabel: "Tovush to‘lqini tahlil qilinmoqda",
    foundLabel: "Musiqa topildi",
    foundBody: "Mana shu trek yangragan ekan. To‘liq versiyani botdan olasiz.",
    trackTitle: "Yoz oqshomi (namuna)",
    trackArtist: "Namuna ijrochi · 0:30 parcha",
    retry: "Qayta tinglash",
    note: "Tez orada Kuyim APK da atrofdagi musiqani ham eshitib topish mumkin bo‘ladi.",
    paused: "Tanaffus",
  },
  circle: {
    eyebrow: "Dumaloq video",
    title: "Doirani o‘zingiz yasang",
    subtitle:
      "Sliderni suring yoki burchak tutqichini torting — oddiy video qanday dumaloq videoga aylanishini ko‘ring. Xuddi shuni bot har qanday video uchun qiladi.",
    sliderLabel: "Doira darajasi",
    rectangle: "To‘rtburchak",
    circle: "Doira",
    dragHint: "Tutqichni torting yoki sliderni suring",
    percentLabel: "Doiralik",
    ready: "Botga yuborilsa, tayyor dumaloq video shu ko‘rinishda keladi.",
  },
  how: {
    eyebrow: "Qanday ishlaydi",
    title: "Uch qadam — xolos",
    subtitle: "Ilova o‘rnatmaysiz, ro‘yxatdan o‘tmaysiz. Telegramning o‘zi yetarli.",
    steps: [
      {
        title: "Havolani nusxalang",
        body: "Yoqqan video, rasm yoki karusel havolasini ijtimoiy tarmoqdan nusxalang.",
      },
      {
        title: "Botga yuboring",
        body: "Havolani @KuyimUZbot ga tashlang va kerakli amalni tanlang: fayl, musiqa yoki doiraviy video.",
      },
      {
        title: "Tayyor natijani oling",
        body: "Bot ajratilgan faylni, topilgan musiqani yoki dumaloq videoni shu chatning o‘zida yuboradi.",
      },
    ],
  },
  apk: {
    eyebrow: "Kuyim APK",
    badge: "Tez orada",
    title: "Faqat musiqa. Har doim yonizda.",
    subtitle:
      "Yaqinda chiqadigan Kuyim ilovasida faqat musiqa bo‘ladi: treklarni stream qilib tinglaysiz va atrofda yangrayotgan musiqani eshitib, uning to‘liq versiyasini topasiz.",
    featureStreamTitle: "Stream tinglash",
    featureStreamBody: "Sevgan treklarni ilovaning o‘zida ijro eting.",
    featureListenTitle: "Eshitib topish",
    featureListenBody: "Atrofdagi musiqani tinglang — Kuyim nomini va to‘liq versiyasini topadi.",
    featureFoundTitle: "To‘liq versiya",
    featureFoundBody: "Topilgan trekni to‘liq ko‘rinishda tinglashni davom eting.",
    listenButton: "Atrofdagini tinglash",
    listening: "Tinglanmoqda… atrofni eshitmoqda",
    listeningDone: "Musiqa topildi",
    foundBody: "Mana, atrofingizda yangragan trek.",
    trackTitle: "Yoz oqshomi (namuna)",
    trackArtist: "Namuna ijrochi",
    playerNow: "Hozir ijro etilmoqda",
    playerPaused: "Tanaffus",
    cta: "Telegram kanali orqali kuzatish",
    note: "APK hali chiqmagan — yuklab olish tugmasi ataylab qo‘yilmagan. Chiqish yangiliklarini botda e’lon qilamiz.",
    play: "Ijro etish",
    pause: "To‘xtatish",
  },
  faq: {
    eyebrow: "Savol-javob",
    title: "Ko‘p so‘raladigan savollar",
    subtitle: "Javob topolmasangiz, botning o‘ziga yozing — u yerda tezroq.",
    items: [
      {
        q: "Kuyimdan qanday foydalanaman?",
        a: "Telegramda @KuyimUZbot ni oching, havolani chatga yuboring va bot taklif qiladigan amallardan birini tanlang. Alohida ilova yoki ro‘yxatdan o‘tish shart emas.",
      },
      {
        q: "Qaysi tarmoqlardagi havolalar ishlaydi?",
        a: "“Tarmoqlar” bo‘limidagi ro‘yxatda ko‘rsatilgan mashhur tarmoqlarning ochiq havolalari qabul qilinadi. Yopiq (private) postlar va hikoyalar havolalari ishlamasligi mumkin.",
      },
      {
        q: "Videodagi musiqani qanday topasiz?",
        a: "Bot videodagi audio yo‘lakni tahlil qiladi va mos trekni nom-i-familiyasi bilan qaytaradi. Bu sahifadagi musiqiy demo namuna kontent bilan ishlaydi.",
      },
      {
        q: "Dumaloq video nima va u qanday yasaladi?",
        a: "Dumaloq (circle) video — profil rasmi yoki hikoya doirasida chiroyli ko‘rinadigan kvadrat-ish video. Siz istalgan videoni botga yuborasiz, bot uni doira shaklida tayyorlab beradi.",
      },
      {
        q: "Kuyim APK qachon chiqadi?",
        a: "APK hozircha “tez orada” bosqichida: unda faqat musiqa stream va atrofdagi musiqani eshitib topish bo‘ladi. Aniq sana e’lon qilinmaguncha, yangiliklarni Telegram botida kuzatib boring.",
      },
      {
        q: "Havolalarim va maxfiyligim haqida nima bilish kerak?",
        a: "Sayt faqat botga o‘tish uchun havola beradi. Botga yuborgan havolalaringizga ehtiyotkorlik bilan munosabatda bo‘ling: faqat ochiq postlar havolalarini yuboring. Batafsil — maxfiylik siyosatida.",
      },
    ],
  },
  cta: {
    eyebrow: "Boshlash",
    title: "Birinchi havolangizni yuboring",
    subtitle: "Telegramni oching, @KuyimUZbot ga havola tashlang — qolganini bot qiladi.",
    button: "Telegramda ochish",
    qrLabel: "Telefon kamerasi bilan skanerlang",
    note: "QR kod ish stolida ko‘rinadi · Mobil qurilmalarda tugmani bosing",
  },
  footer: {
    tagline: "Havoladan — musiqa, video va doiraga.",
    privacy: "Maxfiylik siyosati",
    terms: "Foydalanish shartlari",
    rights: "Barcha huquqlar himoyalangan.",
    demoNote: "Sahifadagi demo va namunaviy kontentlar faqat ko‘rgazma uchun.",
    madeFor: "Telegram boti: @KuyimUZbot",
  },
  legal: {
    privacy: {
      title: "Maxfiylik siyosati",
      intro:
        "Bu sahifa Kuyim Telegram botining rasmiy tanishtiruv sahifasi (kuyim.uz) uchun maxfiylik siyosati. Oxirgi yangilanish: 2026.",
      sections: [
        {
          h: "Qanday ma'lumotlar ishlov beriladi",
          p: "Sahifaning o‘zi hisob yaratmaydi va shakl ma'lumotlarini saqlamaydi. Telegram botiga yuborilgan havolalar faqat so‘ralgan amalni bajarish (faylni ajratish, musiqani topish, dumaloq video yasash) uchun ishlatiladi.",
        },
        {
          h: "Havolalar va kontent",
          p: "Faqat siz ochiq deb bilgan postlar havolalarini yuboring. Yopiq guruhlar va shaxsiy kontent havolalari bot tomonidan qayta ishlanmasligi mumkin.",
        },
        {
          h: "Tashqi havolalar",
          p: "Sahifadagi tugmalar Telegram va ijtimoiy tarmoqlarga olib borishi mumkin. U yerdagi maxfiylik qoidalari shu xizmatlarning o‘z siyosatlariga bo‘ysunadi.",
        },
        {
          h: "Savollar",
          p: "Maxfiylik bo‘yicha savollaringiz bo‘lsa, @KuyimUZbot orqali murojaat qiling.",
        },
      ],
    },
    terms: {
      title: "Foydalanish shartlari",
      intro:
        "Kuyim sayti va Telegram botidan foydalanish orqali siz quyidagi shartlarga rozilik bildirasiz. Oxirgi yangilanish: 2026.",
      sections: [
        {
          h: "Xizmat tavsifi",
          p: "Kuyim foydalanuvchi yuborgan ochiq havolalardan video, rasm va karuselni ajratishda, videodagi musiqani topishda hamda dumaloq video tayyorlashda yordam beradi. Kuyim APK tez orada chiqadi va alohida e’lon qilinadi.",
        },
        {
          h: "Foydalanuvchi mas’uliyati",
          p: "Siz faqat foydalanish huquqiga ega bo‘lgan kontent havolalarini yuborishingiz kerak. Mualliflik huquqi buzilishi mumkin bo‘lgan foydalanish uchun javobgarlik foydalanuvchida qoladi.",
        },
        {
          h: "Kafolatlar bo‘yicha rad etish",
          p: "Xizmat “bo‘lganiicha” taqdim etiladi. Tarmoq qoidalari o‘zgarganda ba’zi havolalar ishlamasligi mumkin; aniq muddatlar va natijalar kafolatlanmaydi.",
        },
        {
          h: "O‘zgarishlar",
          p: "Bu shartlar vaqti-vaqti bilan yangilanishi mumkin. Eng so‘nggi versiya doimo shu sahifada joylashtiriladi.",
        },
      ],
    },
  },
};

export type Dictionary = typeof uz;
