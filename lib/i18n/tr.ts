import type { Dictionary } from "./uz";

export const tr: Dictionary = {
  meta: {
    title: "Kuyim — bağlantıdan müziğe, videoya ve daireye",
    description:
      "Kuyim Telegram botu: sosyal ağlardan video, fotoğraf ve carousel'leri ayırır, videodaki müziği bulur ve her videoyu daire videoya çevirir.",
  },
  nav: {
    demo: "Demo",
    music: "Müzik",
    circle: "Daire",
    how: "Nasıl çalışır",
    apk: "APK",
    faq: "Sorular",
    cta: "Telegram'da aç",
    menuOpen: "Menüyü aç",
    menuClose: "Menüyü kapat",
    language: "Dil seç",
  },
  common: {
    demoBadge: "Demo · örnek içerik",
    soon: "Yakında",
    yes: "Var",
    no: "—",
    backHome: "Ana sayfaya dön",
    skip: "Ana içeriğe geç",
    close: "Kapat",
    formatsVideo: "Video",
    formatsPhoto: "Fotoğraf",
    formatsCarousel: "Carousel",
    capMusic: "Müzik bulma",
    capCircle: "Daire video",
  },
  hero: {
    badge: "Telegram botu · @KuyimUZbot",
    titleLines: ["Bağlantıyı bırakın.", "Müziği bulun.", "Daire yapın."],
    subtitle:
      "Kuyim botuna bir video, fotoğraf veya carousel bağlantısı gönderin — dosyanın kendisini, içindeki müziği veya hazır daire videoyu alın.",
    ctaPrimary: "Telegram'da aç",
    ctaSecondary: "Canlı demoyu izle",
    note: "Kayıt gerekmez · Bağlantı göndermek yeterli",
    kinds: ["Video", "Fotoğraf", "Carousel", "Müzik", "Daire video"],
    phoneGreeting: "Bağlantıyı buraya bırakın",
    phoneMusicFound: "Müzik bulundu",
    phoneSampleTrack: "Örnek parça · Kuyim",
    scrollHint: "Aşağı kaydırın",
  },
  networks: {
    eyebrow: "Ağlar",
    title: "Hangi ağların bağlantıları?",
    subtitle:
      "Kuyim, popüler ağlardaki herkese açık bağlantılarla çalışır. Tam liste ve özellik tablosu burada.",
    viewAll: "Tüm ağlar ve özellikler",
    modalTitle: "Ağlar ve özellikler",
    modalIntro:
      "Aşağıdaki tablo mevcut planı yansıtır. Bot özellikleri ağdan ağa değişebilir.",
    colNetwork: "Ağ",
    colFormats: "İçerik",
    colMusic: "Müzik",
    colCircle: "Daire",
    note: "Liste, sahibi onayladıktan sonra güncellenecek.",
  },
  demo: {
    eyebrow: "Etkileşimli demo",
    title: "Bir bağlantı bırakmayı deneyin",
    subtitle:
      "Bu bir örnek ortamdır. Bir bağlantı seçin veya kendininkini yazın: bot, Telegram'daki gibi yanıt verir.",
    inputLabel: "Bağlantı",
    inputPlaceholder: "https://… bağlantınızı buraya yapıştırın",
    send: "Gönder",
    paste: "Örnek bağlantılar:",
    greeting: "Merhaba! Bir bağlantı gönderin — videoyu, fotoğrafı veya carousel'i ayırayım.",
    typing: "Bot yazıyor…",
    botLabel: "bot",
    search: "Ara",
    reset: "Demoyu baştan başlat",
    emptyHint: "Henüz mesaj yok. Yukarıdan örnek bağlantıyı seçin veya kendininkini yazıp “Gönder”e basın.",
    errorEmpty: "Önce bağlantı yazın veya örneklerden birini seçin.",
    errorInvalid:
      "Bu bağlantıyı tanıyamadım. Demo yalnızca listedeki ağlardan birinin bağlantısını kabul eder.",
    resultVideo: "Video hazır",
    resultPhoto: "Fotoğraf hazır",
    resultCarousel: "Carousel hazır",
    resultBody: "İşte ayrılmış dosya. Burada örnek kapak gösteriliyor.",
    downloadDemo: "İndir (demo)",
    toastDemo: "Bu bir demo: gerçek dosya Telegram botundadır.",
    musicButton: "Müziği bul",
    musicFoundLine: "İçindeki müzik:",
    sampleTrackArtist: "Örnek sanatçı",
    durationSample: "0:30",
    carouselOf: "slayt",
    prev: "Önceki slayt",
    next: "Sonraki slayt",
    openRealBot: "Gerçek botta aç",
  },
  music: {
    eyebrow: "Müzik bulma",
    title: "Videonun içindeki ezgi — bulunur",
    subtitle:
      "Kuyim videodaki müziği dinler ve adını ile sanatçısını bulur. “Oynat”a basıp süreci izleyin:",
    play: "Videoyu oynat",
    playing: "Dinleniyor…",
    listeningLabel: "Ses dalgası analiz ediliyor",
    foundLabel: "Müzik bulundu",
    foundBody: "Çalan parça işte bu. Tam sürümünü bottan alacaksınız.",
    trackTitle: "Yaz Akşamı (örnek)",
    trackArtist: "Örnek sanatçı · 0:30 parça",
    retry: "Tekrar dinle",
    note: "Yakında Kuyim APK'da çevrenizdeki müziği de duyup bulabileceksiniz.",
    paused: "Duraklatıldı",
  },
  circle: {
    eyebrow: "Daire video",
    title: "Daireyi kendiniz yapın",
    subtitle:
      "Kaydırıcıyı hareket ettirin veya köşe tutamacını çekin — düz bir videonun nasıl daire videoya dönüştüğüne bakın. Bot da her video için aynısını yapar.",
    sliderLabel: "Daire düzeyi",
    rectangle: "Dikdörtgen",
    circle: "Daire",
    dragHint: "Tutamacı çekin veya kaydırıcıyı hareket ettirin",
    percentLabel: "Dairesellik",
    ready: "Bota gönderilirse hazır daire video tam bu görünümde gelir.",
  },
  how: {
    eyebrow: "Nasıl çalışır",
    title: "Üç adım — hepsi bu",
    subtitle: "Uygulama kurmazsınız, kaydolmazsınız. Telegram'ın kendisi yeterli.",
    steps: [
      {
        title: "Bağlantıyı kopyalayın",
        body: "Bir sosyal ağdan beğendiğiniz videonun, fotoğrafın veya carousel'in bağlantısını kopyalayın.",
      },
      {
        title: "Bota gönderin",
        body: "Bağlantıyı @KuyimUZbot'a bırakın ve eylemi seçin: dosya, müzik veya daire video.",
      },
      {
        title: "Hazır sonucu alın",
        body: "Bot ayrılmış dosyayı, bulunan müziği veya daire videoyu bu sohbetin içinde gönderir.",
      },
    ],
  },
  apk: {
    eyebrow: "Kuyim APK",
    badge: "Yakında",
    title: "Yalnızca müzik. Her zaman yanınızda.",
    subtitle:
      "Yakında çıkacak Kuyim uygulamasında yalnızca müzik olacak: parçaları stream ile dinleyin ve çevrenizde çalan müziği duyup tam sürümünü bulun.",
    featureStreamTitle: "Stream dinleme",
    featureStreamBody: "Sevdiğiniz parçaları uygulamanın içinde çalın.",
    featureListenTitle: "Duyup bulma",
    featureListenBody: "Çevrenizdeki müziği dinletin — Kuyim adını ve tam sürümünü bulur.",
    featureFoundTitle: "Tam sürüm",
    featureFoundBody: "Bulunan parçayı tam sürümüyle dinlemeye devam edin.",
    listenButton: "Çevreyi dinle",
    listening: "Dinleniyor… çevreniz duyuluyor",
    listeningDone: "Müzik bulundu",
    foundBody: "İşte çevrenizde çalan parça.",
    trackTitle: "Yaz Akşamı (örnek)",
    trackArtist: "Örnek sanatçı",
    playerNow: "Şu an çalıyor",
    playerPaused: "Duraklatıldı",
    cta: "Telegram'dan takip edin",
    note: "APK henüz çıkmadı — indirme düğmesi bilerek konulmadı. Çıkış haberlerini botta duyuracağız.",
    play: "Oynat",
    pause: "Duraklat",
  },
  faq: {
    eyebrow: "Soru-cevap",
    title: "Sık sorulan sorular",
    subtitle: "Cevabı bulamadıysanız botun kendisine yazın — orada daha hızlı.",
    items: [
      {
        q: "Kuyim'i nasıl kullanırım?",
        a: "Telegram'da @KuyimUZbot'u açın, bağlantıyı sohbete gönderin ve botun sunduğu eylemlerden birini seçin. Ayrı uygulama veya kayıt gerekmez.",
      },
      {
        q: "Hangi ağların bağlantıları çalışır?",
        a: "“Ağlar” bölümünde listelenen popüler ağların herkese açık bağlantıları kabul edilir. Gizli (private) gönderiler ve hikâye bağlantıları çalışmayabilir.",
      },
      {
        q: "Videonun içindeki müziği nasıl buluyorsunuz?",
        a: "Bot videonun ses yolunu analiz eder ve uygun parçayı adı ile sanatçısıyla döndürür. Bu sayfadaki müzik demosu örnek içerikle çalışır.",
      },
      {
        q: "Daire video nedir ve nasıl yapılır?",
        a: "Daire video, profil veya hikâye dairesi içinde güzel görünür. Herhangi bir videoyu bota gönderirsiniz, bot onu daire biçiminde hazırlar.",
      },
      {
        q: "Kuyim APK ne zaman çıkacak?",
        a: "APK şu an “yakında” aşamasında: içinde yalnızca müzik stream'i ve çevredeki müziği duyup bulma olacak. Kesin tarih yok — haberleri Telegram botundan takip edin.",
      },
      {
        q: "Bağlantılarım ve gizliliğim hakkında ne bilmeliyim?",
        a: "Site yalnızca bota bağlantı verir. Bota gönderdiğiniz bağlantılara dikkat edin: yalnızca herkese açık gönderi bağlantıları gönderin. Ayrıntı — gizlilik politikasında.",
      },
    ],
  },
  cta: {
    eyebrow: "Başlayın",
    title: "İlk bağlantınızı gönderin",
    subtitle: "Telegram'ı açın, @KuyimUZbot'a bağlantı bırakın — gerisini bot yapar.",
    button: "Telegram'da aç",
    qrLabel: "Telefon kamerasıyla tarayın",
    note: "QR kodu masaüstünde görünür · Mobilde düğmeye dokunun",
  },
  footer: {
    tagline: "Bağlantıdan — müziğe, videoya ve daireye.",
    privacy: "Gizlilik politikası",
    terms: "Kullanım şartları",
    rights: "Tüm hakları saklıdır.",
    demoNote: "Sayfadaki demolar ve örnek içerikler yalnızca tanıtım içindir.",
    madeFor: "Telegram botu: @KuyimUZbot",
  },
  legal: {
    privacy: {
      title: "Gizlilik politikası",
      intro:
        "Kuyim Telegram botunun resmi tanıtım sayfası (kuyim.uz) için gizlilik politikası. Son güncelleme: 2026.",
      sections: [
        {
          h: "Hangi veriler işlenir",
          p: "Sayfanın kendisi hesap oluşturmaz ve form verilerini saklamaz. Bota gönderilen bağlantılar yalnızca istenen eylemi gerçekleştirmek için kullanılır (dosyayı ayırma, müziği bulma, daire video yapma).",
        },
        {
          h: "Bağlantılar ve içerik",
          p: "Yalnızca herkese açık olduğunu bildiğiniz gönderi bağlantılarını gönderin. Kapalı grupların ve özel içeriğin bağlantıları bot tarafından işlenmeyebilir.",
        },
        {
          h: "Dış bağlantılar",
          p: "Sayfadaki düğmeler Telegram'a ve sosyal ağlara götürebilir. Oradaki gizlilik kuralları ilgili hizmetlerin kendi politikalarına tabidir.",
        },
        {
          h: "Sorular",
          p: "Gizlilikle ilgili sorularınız için @KuyimUZbot üzerinden ulaşın.",
        },
      ],
    },
    terms: {
      title: "Kullanım şartları",
      intro:
        "Kuyim sitesini ve Telegram botunu kullanarak bu şartları kabul etmiş olursunuz. Son güncelleme: 2026.",
      sections: [
        {
          h: "Hizmet tanımı",
          p: "Kuyim, kullanıcının gönderdiği herkese açık bağlantılardan video, fotoğraf ve carousel ayırmaya, videodaki müziği bulmaya ve daire video hazırlamaya yardımcı olur. Kuyim APK yakında çıkacak ve ayrıca duyurulacaktır.",
        },
        {
          h: "Kullanıcı sorumluluğu",
          p: "Yalnızca kullanma hakkına sahip olduğunuz içeriklerin bağlantılarını göndermelisiniz. Telif hakkı ihlali sorumluluğu kullanıcıda kalır.",
        },
        {
          h: "Garantilerin reddi",
          p: "Hizmet “olduğu gibi” sunulur. Ağ kuralları değiştiğinde bazı bağlantılar çalışmayabilir; süreler ve sonuçlar garanti edilmez.",
        },
        {
          h: "Değişiklikler",
          p: "Bu şartlar zaman zaman güncellenebilir. En son sürüm her zaman bu sayfada yayımlanır.",
        },
      ],
    },
  },
};
