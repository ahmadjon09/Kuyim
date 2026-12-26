import type { Dictionary } from "./uz";

export const en: Dictionary = {
  meta: {
    title: "Kuyim — from a link to music, video and circles",
    description:
      "The Kuyim Telegram bot extracts video, photos and carousels from social networks, finds the music in a video, and turns any video into a round circle video.",
  },
  nav: {
    demo: "Demo",
    music: "Music",
    circle: "Circle",
    how: "How it works",
    apk: "APK",
    faq: "FAQ",
    cta: "Open in Telegram",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    language: "Choose language",
  },
  common: {
    demoBadge: "Demo · sample content",
    soon: "Coming soon",
    yes: "Yes",
    no: "—",
    backHome: "Back to home",
    skip: "Skip to main content",
    close: "Close",
    formatsVideo: "Video",
    formatsPhoto: "Photo",
    formatsCarousel: "Carousel",
    capMusic: "Music finder",
    capCircle: "Circle video",
  },
  hero: {
    badge: "Telegram bot · @KuyimUZbot",
    titleLines: ["Drop a link.", "Find the music.", "Make it round."],
    subtitle:
      "Send Kuyim a link to a video, photo or carousel — and get the file itself, the music inside it, or a ready circle video.",
    ctaPrimary: "Open in Telegram",
    ctaSecondary: "Watch the live demo",
    note: "No sign-up · Just send a link",
    kinds: ["Video", "Photo", "Carousel", "Music", "Circle video"],
    phoneGreeting: "Drop a link right here",
    phoneMusicFound: "Music found",
    phoneSampleTrack: "Sample track · Kuyim",
    scrollHint: "Scroll down",
  },
  networks: {
    eyebrow: "Networks",
    title: "Links from which networks?",
    subtitle:
      "Kuyim works with public links from popular networks. The full list and feature table are right here.",
    viewAll: "All networks & features",
    modalTitle: "Networks & features",
    modalIntro:
      "The table below reflects the current plan. Bot features may vary by network.",
    colNetwork: "Network",
    colFormats: "Content",
    colMusic: "Music",
    colCircle: "Circle",
    note: "The list will be updated after the owner confirms it.",
  },
  demo: {
    eyebrow: "Interactive demo",
    title: "Try dropping a link",
    subtitle:
      "This is a sample environment. Pick a link or type your own: the bot replies just like in Telegram.",
    inputLabel: "Link",
    inputPlaceholder: "Paste your https://… link here",
    send: "Send",
    paste: "Sample links:",
    greeting: "Hi! Send a link — I'll extract the video, photo or carousel.",
    typing: "Bot is typing…",
    botLabel: "bot",
    search: "Search",
    reset: "Restart the demo",
    emptyHint: "No messages yet. Pick a sample link above or type your own and press Send.",
    errorEmpty: "Type a link first or pick one of the samples.",
    errorInvalid:
      "I didn't recognise that link. The demo only accepts links from the listed networks.",
    resultVideo: "Video ready",
    resultPhoto: "Photo ready",
    resultCarousel: "Carousel ready",
    resultBody: "Here's the extracted file. A sample cover is shown here.",
    downloadDemo: "Download (demo)",
    toastDemo: "This is a demo: the real file is in the Telegram bot.",
    musicButton: "Find the music",
    musicFoundLine: "Music in it:",
    sampleTrackArtist: "Sample artist",
    durationSample: "0:30",
    carouselOf: "slide",
    prev: "Previous slide",
    next: "Next slide",
    openRealBot: "Open in the real bot",
  },
  music: {
    eyebrow: "Music finder",
    title: "The tune inside a video — found",
    subtitle:
      "Kuyim listens to the music in a video and finds its title and artist. Press “Play” and watch:",
    play: "Play the video",
    playing: "Listening…",
    listeningLabel: "Analysing the sound wave",
    foundLabel: "Music found",
    foundBody: "This is the track playing in it. You'll get the full version from the bot.",
    trackTitle: "Summer Evening (sample)",
    trackArtist: "Sample artist · 0:30 snippet",
    retry: "Listen again",
    note: "Soon, Kuyim APK will also recognise music playing around you.",
    paused: "Paused",
  },
  circle: {
    eyebrow: "Circle video",
    title: "Make the circle yourself",
    subtitle:
      "Move the slider or drag the corner handle — watch a plain video turn into a circle video. That's exactly what the bot does to any video.",
    sliderLabel: "Circle amount",
    rectangle: "Rectangle",
    circle: "Circle",
    dragHint: "Drag the handle or move the slider",
    percentLabel: "Roundness",
    ready: "Sent to the bot, a ready circle video arrives looking just like this.",
  },
  how: {
    eyebrow: "How it works",
    title: "Three steps — that's it",
    subtitle: "No app to install, no sign-up. Telegram alone is enough.",
    steps: [
      {
        title: "Copy the link",
        body: "Copy the link to a video, photo or carousel you like from a social network.",
      },
      {
        title: "Send it to the bot",
        body: "Drop the link to @KuyimUZbot and pick an action: file, music or circle video.",
      },
      {
        title: "Get the result",
        body: "The bot sends the extracted file, the found music or the circle video right in this chat.",
      },
    ],
  },
  apk: {
    eyebrow: "Kuyim APK",
    badge: "Coming soon",
    title: "Music only. Always with you.",
    subtitle:
      "The upcoming Kuyim app is music-only: stream tracks and recognise the music playing around you, then find its full version.",
    featureStreamTitle: "Streaming",
    featureStreamBody: "Play your favourite tracks right inside the app.",
    featureListenTitle: "Listen & recognise",
    featureListenBody: "Let it hear the music around you — Kuyim finds the name and full version.",
    featureFoundTitle: "Full version",
    featureFoundBody: "Keep listening to the found track in full.",
    listenButton: "Listen around me",
    listening: "Listening… hearing your surroundings",
    listeningDone: "Music found",
    foundBody: "Here's the track that was playing around you.",
    trackTitle: "Summer Evening (sample)",
    trackArtist: "Sample artist",
    playerNow: "Now playing",
    playerPaused: "Paused",
    cta: "Follow on Telegram",
    note: "The APK isn't out yet — there's deliberately no download button. We'll announce the release in the bot.",
    play: "Play",
    pause: "Pause",
  },
  faq: {
    eyebrow: "FAQ",
    title: "Frequently asked questions",
    subtitle: "Can't find your answer? Message the bot itself — it's faster there.",
    items: [
      {
        q: "How do I use Kuyim?",
        a: "Open @KuyimUZbot in Telegram, send a link into the chat and choose one of the bot's actions. No separate app or sign-up is required.",
      },
      {
        q: "Which networks' links work?",
        a: "Public links from the popular networks listed in the “Networks” section are accepted. Private posts and story links may not work.",
      },
      {
        q: "How do you find the music in a video?",
        a: "The bot analyses the video's audio track and returns the matching track with its title and artist. The music demo on this page runs on sample content.",
      },
      {
        q: "What is a circle video and how is it made?",
        a: "A circle video looks great inside a round profile or story frame. You send any video to the bot, and it prepares it in circle form.",
      },
      {
        q: "When will Kuyim APK be released?",
        a: "The APK is still in the “coming soon” stage: music streaming and recognising music around you. No exact date yet — follow the news in the Telegram bot.",
      },
      {
        q: "What should I know about my links and privacy?",
        a: "This site only links to the bot. Be careful with links you send to the bot: only share public post links. Details are in the privacy policy.",
      },
    ],
  },
  cta: {
    eyebrow: "Get started",
    title: "Send your first link",
    subtitle: "Open Telegram, drop a link to @KuyimUZbot — the bot does the rest.",
    button: "Open in Telegram",
    qrLabel: "Scan with your phone camera",
    note: "The QR code shows on desktop · On mobile, tap the button",
  },
  footer: {
    tagline: "From a link — to music, video and circles.",
    privacy: "Privacy policy",
    terms: "Terms of use",
    rights: "All rights reserved.",
    demoNote: "Demos and sample content on this page are for illustration only.",
    madeFor: "Telegram bot: @KuyimUZbot",
  },
  legal: {
    privacy: {
      title: "Privacy policy",
      intro:
        "Privacy policy for the official showcase page of the Kuyim Telegram bot (kuyim.uz). Last updated: 2026.",
      sections: [
        {
          h: "What data is processed",
          p: "The page itself creates no accounts and stores no form data. Links sent to the bot are used only to perform the requested action (extract a file, find music, make a circle video).",
        },
        {
          h: "Links and content",
          p: "Only send links to posts you know are public. Links to closed groups and private content may not be processed by the bot.",
        },
        {
          h: "External links",
          p: "Buttons on this page may lead to Telegram and social networks. Their privacy rules are governed by those services' own policies.",
        },
        {
          h: "Questions",
          p: "For privacy questions, reach out via @KuyimUZbot.",
        },
      ],
    },
    terms: {
      title: "Terms of use",
      intro:
        "By using the Kuyim site and Telegram bot you agree to these terms. Last updated: 2026.",
      sections: [
        {
          h: "Service description",
          p: "Kuyim helps extract video, photos and carousels from public links, find music in videos, and prepare circle videos. Kuyim APK is coming soon and will be announced separately.",
        },
        {
          h: "User responsibility",
          p: "You must only send links to content you have the right to use. Responsibility for copyright infringement stays with the user.",
        },
        {
          h: "Disclaimer of guarantees",
          p: "The service is provided “as is”. When network rules change, some links may stop working; deadlines and results are not guaranteed.",
        },
        {
          h: "Changes",
          p: "These terms may be updated from time to time. The latest version is always posted on this page.",
        },
      ],
    },
  },
};
