/* ==========================================================================
   CONFIG — All personal content lives here. Edit this file to change
   names, dates, copy, or images without touching any other script.
   ========================================================================== */

const SITE = {
  girlfriend: "Saba",
  girlfriendFull: "Saba Mallick",
  boyfriend: "Soyeb",
  boyfriendFull: "Soyeb Mallick",
  songFile: "song.mp3", // replace this file at the project root with your own song
  songTitle: "Our Song",
  songArtist: "For Saba",
};

/* Royalty-free romantic / floral / celebration photography, served from
   Unsplash's CDN (free to use, no attribution required). Each entry has a
   fallback gradient class in case a link is ever unreachable. */
const IMAGES = {
  hero: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=1400&q=80",
  heroPortrait: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1000&q=80",
  envelopeFlorals: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80",
  timeline: [
    "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1522748906645-95d8adfd52c7?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?auto=format&fit=crop&w=900&q=80",
  ],
  gallery: [
    "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1558636508-e0db3814bd1d?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1522748906645-95d8adfd52c7?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=900&q=80",
  ],
};

/* Interactive relationship timeline */
const TIMELINE = [
  {
    title: "The Day We Met",
    date: "Chapter One",
    text: "A conversation that was supposed to last five minutes stretched into hours, and somewhere in there, I stopped wanting it to end.",
  },
  {
    title: "The First 'Us'",
    date: "Chapter Two",
    text: "The day it stopped being complicated and simply became true — you and me, no explanations needed.",
  },
  {
    title: "Through Everything",
    date: "Chapter Three",
    text: "The late-night calls, the small fights that taught us how to stay, the ordinary Tuesdays that somehow felt like enough.",
  },
  {
    title: "Becoming Home",
    date: "Chapter Four",
    text: "Somewhere between all the memories, you stopped being someone I love and became the place I always return to.",
  },
  {
    title: "Today",
    date: "This Chapter",
    text: "Another year of you in this world — and another year of me, endlessly grateful that it also means a year of us.",
  },
];

/* 20 reasons — feel free to personalize further */
const REASONS = [
  "The way you laugh with your whole heart",
  "How you remember the tiniest things I say",
  "Your strength on the days you think no one notices",
  "The way you make ordinary moments feel special",
  "Your kindness toward everyone, even strangers",
  "How safe I feel just talking to you",
  "The way your eyes smile before your mouth does",
  "Your fierce loyalty to the people you love",
  "How you make me want to be better, always",
  "The comfort of your voice on a hard day",
  "Your courage to be honest, even when it's hard",
  "The way you say my name",
  "Your patience with me, every single time",
  "How effortlessly you understand what I don't say",
  "The warmth you bring into every room",
  "Your dreams, and how fiercely you chase them",
  "The way you care for the people around you",
  "Your sense of humor that catches me off guard",
  "How you've become my favorite person, every day",
  "Simply — you, exactly as you are",
];

/* Relationship quiz */
const QUIZ = [
  {
    q: "Where did we first meet?",
    options: ["A friend's introduction", "Pure coincidence", "Online", "It just felt like fate"],
    correct: 3,
    fun: "Wherever it started, it was always going to lead here. ✨",
  },
  {
    q: "What's my favorite thing about you?",
    options: ["Your smile", "Your heart", "Your laugh", "Honestly, all of it"],
    correct: 3,
    fun: "Trick question — the answer is always all of it. 💗",
  },
  {
    q: "How much do I love you?",
    options: ["A lot", "So much", "More than words", "Immeasurably, endlessly, always"],
    correct: 3,
    fun: "Correct. And it grows a little more every single day.",
  },
];

/* Final closing message */
const FINAL_MESSAGE = {
  title: "Happy Birthday, Saba",
  body: "Every scroll on this page was written with you in mind — because you deserve a celebration as extraordinary as you are. Here's to another year of us.",
  signature: "Forever Yours, Soyeb Mallick ❤️",
};
