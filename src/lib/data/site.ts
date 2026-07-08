export interface Psychic {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  reviews: number;
  experience: string;
  description: string;
  tags: string[];
  avatar: string;
}

export const PSYCHICS: Psychic[] = [
  { id: "1", name: "Luna Starweaver", specialty: "Tarot & Love", rating: 4.9, reviews: 2847, experience: "15 years", description: "Luna reads the cards with intuitive precision, specializing in love and relationship guidance.", tags: ["Tarot", "Love", "Relationships"], avatar: "🌙" },
  { id: "2", name: "Orion Celestine", specialty: "Astrology & Career", rating: 4.8, reviews: 1923, experience: "20 years", description: "A master astrologer who maps your birth chart to reveal career timing and life purpose.", tags: ["Astrology", "Career", "Life Purpose"], avatar: "⭐" },
  { id: "3", name: "Seraphina Moon", specialty: "Dreams & Intuition", rating: 4.9, reviews: 3156, experience: "12 years", description: "Seraphina decodes dreams and strengthens your intuitive connection to the universe.", tags: ["Dreams", "Intuition", "Spirituality"], avatar: "✨" },
  { id: "4", name: "Atlas Thornwood", specialty: "Numerology & Destiny", rating: 4.7, reviews: 1456, experience: "18 years", description: "Atlas reveals the hidden numbers in your life path and guides you toward your destiny.", tags: ["Numerology", "Destiny", "Timing"], avatar: "🔮" },
  { id: "5", name: "Celeste Rivers", specialty: "Love & Compatibility", rating: 4.9, reviews: 4102, experience: "22 years", description: "Celeste has helped thousands find clarity in love through psychic insight and compassion.", tags: ["Love", "Compatibility", "Healing"], avatar: "💫" },
  { id: "6", name: "Phoenix Ashford", specialty: "Life Transitions", rating: 4.8, reviews: 2234, experience: "16 years", description: "Phoenix specializes in guiding souls through major life changes and spiritual awakenings.", tags: ["Transitions", "Healing", "Growth"], avatar: "🔥" },
];

export function matchPsychic(topic: string): Psychic[] {
  const lower = topic.toLowerCase();
  const scored = PSYCHICS.map((p) => {
    let score = p.rating;
    for (const tag of p.tags) {
      if (lower.includes(tag.toLowerCase())) score += 2;
    }
    if (lower.includes("love") && p.specialty.toLowerCase().includes("love")) score += 3;
    if (lower.includes("career") && p.specialty.toLowerCase().includes("career")) score += 3;
    if (lower.includes("tarot") && p.tags.includes("Tarot")) score += 3;
    return { psychic: p, score };
  });
  return scored.sort((a, b) => b.score - a.score).map((s) => s.psychic);
}

export const FEATURES = [
  { href: "/find-reader", title: "Find Your Psychic", description: "Get matched with the right advisor.", sticker: "/assets/zodiachat/stickers/image_9.jpg", tint: "lavender" as const },
  { href: "/birth-chart", title: "Birth Chart", description: "Calculate your natal chart and placements.", sticker: "/assets/zodiachat/stickers/image_10.jpg", tint: "sky" as const },
  { href: "/astrology", title: "Astrology", description: "A personal reading from your birth details.", sticker: "/assets/zodiachat/stickers/image_5.jpg", tint: "lavender" as const },
  { href: "/find-reader", title: "Talk to a Live Psychic", description: "Connect one-on-one with a trusted advisor now.", sticker: "/assets/zodiachat/stickers/image_1.jpg", tint: "peach" as const },
  { href: "/tarot", title: "Tarot Reading", description: "Draw your cards for a guided reading.", sticker: "/assets/zodiachat/stickers/image_13.jpg", tint: "lavender" as const },
  { href: "/horoscope", title: "Daily Horoscope", description: "A fresh reading for your sign, every day.", sticker: "/assets/zodiachat/stickers/image_6.jpg", tint: "peach" as const },
  { href: "/numerology", title: "Numerology", description: "Your Life Path number and what it means.", sticker: "/assets/zodiachat/stickers/image_8.jpg", tint: "mint" as const },
  { href: "/dreams", title: "Dream Interpretation", description: "Discover the meaning behind your dreams.", sticker: "/assets/zodiachat/stickers/image.webp", tint: "sky" as const },
  { href: "/compatibility", title: "Love Compatibility", description: "See how two signs connect.", sticker: "/assets/zodiachat/stickers/image_3.webp", tint: "peach" as const },
  { href: "/angel-numbers", title: "Angel Numbers", description: "The message behind 111, 222, 1111…", sticker: "/assets/zodiachat/stickers/image_1.webp", tint: "lavender" as const },
  { href: "/magic-8-ball", title: "Magic 8 Ball", description: "Ask a yes or no question and shake.", sticker: "/assets/zodiachat/stickers/image_4.jpg", tint: "cream" as const },
  { href: "/daily-color", title: "Lucky Color of the Day", description: "Today's color and what it means.", sticker: "/assets/zodiachat/stickers/image_12.jpg", tint: "peach" as const },
  { href: "/daily-number", title: "Lucky Number of the Day", description: "Today's number and the energy it carries.", sticker: "/assets/zodiachat/stickers/image_3.jpg", tint: "mint" as const },
  { href: "/personal-day-number", title: "Personal Day Number", description: "Your own numerology number for today.", sticker: "/assets/zodiachat/stickers/image_2.webp", tint: "sky" as const },
  { href: "/full-mystic-reading", title: "Full Mystic Reading", description: "A holistic reading from your name and birth date.", sticker: "/assets/zodiachat/stickers/image_7.jpg", tint: "lavender" as const },
];

export const FAQ_ITEMS = [
  { q: "What is Soul Wave?", a: "Soul Wave is a free, AI-guided spiritual guidance site. You can pull a tarot card, read your daily horoscope, explore numerology, decode a dream, check love compatibility, look up angel numbers, or get matched with a live psychic — all in one calm space and with no sign-up." },
  { q: "Does Soul Wave provide real live readings?", a: "Our instant readings are AI-guided. When you want a real one-on-one session, we can match you with a trusted live psychic advisor for a personal reading by chat, phone or video." },
  { q: "What types of readings does Soul Wave provide?", a: "Tarot, astrology and birth-chart readings, daily horoscopes, numerology and life-path numbers, dream interpretation, love compatibility, angel numbers, and a lucky number and color of the day, plus matching with live psychic advisors." },
  { q: "Who is Soul Wave for?", a: "Anyone curious about tarot, astrology or psychic guidance, whether you are a lifelong believer or a first-time skeptic. It is made for gentle, judgment-free insight on love, career and everyday life, and is intended for adults 18 and over." },
  { q: "Is Soul Wave free?", a: "Yes, every reading is free to start, with no sign-up required." },
  { q: "How are the readings created?", a: "They blend traditional tarot, astrology and numerology with AI, personalized to your question and details." },
  { q: "Are the readings accurate?", a: "They're crafted for reflection and insight. For deeper, personal guidance you can connect with a live psychic." },
  { q: "What is a psychic reading?", a: "A one-on-one session with an advisor who offers intuitive guidance on love, career and life questions." },
  { q: "Do you save any information about my sessions?", a: "No, we do not collect or store any personal information about your sessions on our servers. Recent readings are saved privately on your own device and can be cleared at any time." },
  { q: "Is the website secure and are my sessions private?", a: "Yes, the site is encrypted and every session stays completely private and secure." },
  { q: "Do I need to register to use the service?", a: "No, you don't need to register to get insights and information." },
];
