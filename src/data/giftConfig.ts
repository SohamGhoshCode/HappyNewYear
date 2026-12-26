export interface MemoryPhoto {
  src: string;
  caption: string;
  subtitle: string;
}

export const GIFT_CONFIG = {
  herName: "Aastha",
  yourName: "Your Bittu",
  since: "2022-08-01",
  photos: [
    {
      src: "/photos/1.jpg",
      caption: "Where it started",
      subtitle: "The chapter that changed everything",
    },
    {
      src: "/photos/2.jpg",
      caption: "My favourite smile",
      subtitle: "The one that still makes my heart skip",
    },
    {
      src: "/photos/3.jpg",
      caption: "Us being silly",
      subtitle: "Proof that we're best friends too",
    },
    {
      src: "/photos/4.jpg",
      caption: "A perfect day",
      subtitle: "Time slowed down when I was with you",
    },
    {
      src: "/photos/5.jpg",
      caption: "You, just you",
      subtitle: "Effortlessly my favourite person",
    },
    {
      src: "/photos/6.jpg",
      caption: "Many more to come",
      subtitle: "Every tomorrow looks brighter with you",
    },
  ] satisfies MemoryPhoto[],
  reasons: [
    "You make ordinary days feel like something",
    "You listen, even when I make no sense",
    "Your smile fixes my mood",
    "You believe in me when I don't",
    "With you, I feel at home",
  ],
  letter: `My love,

Of all the people in the world, you are the most special one to me. Thank you for every laugh and every ordinary day.

This new year, I want more of all of it, with you.

Happy New Year. ❤️`,
  promises: [
    "Hold your hand in every crowd",
    "Listen before I argue",
    "Make time for you, even on busy days",
    "Take you somewhere new this year",
  ],
  loveNotes: [
    "100% obsessed with your laugh",
    "Still get butterflies when you text me",
    "You are my safest place in the whole world",
    "Every song reminds me of you",
    "Forever isn't even long enough with you",
  ],
  balloonMessages: [
    "You're my favorite person! 💛",
    "Sending you a giant hug! 🤗",
    "My heart is all yours ❤️",
    "You make life magical ✨",
    "Forever & always, Aastha 🌸",
    "Lucky to have you! 🍀",
  ],
  dateIdeas: [
    "Midnight ice cream & long drive 🍦",
    "Sunset walk holding hands 🌅",
    "Cozy movie marathon with snacks 🎬",
    "Surprise weekend getaway together ✈️",
    "Cooking your favorite dinner together 🍝",
    "Stargazing & late-night talks ✨",
  ],
};
