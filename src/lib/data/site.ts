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
  { href: "/find-reader", title: "Find Your Healer", description: "Get matched with the right guide.", sticker: "🔮", tint: "moonology" as const },
  { href: "/birth-chart", title: "Birth Chart", description: "Calculate your natal chart and placements.", sticker: "🌌", tint: "moonology" as const },
  { href: "/astrology", title: "Astrology", description: "A personal reading from your birth details.", sticker: "♈", tint: "moonology" as const },
  { href: "/find-reader", title: "Talk to a Live Healer", description: "Connect one-on-one with a trusted guide now.", sticker: "💬", tint: "healing" as const },
  { href: "/tarot", title: "Tarot Reading", description: "Draw your cards for a guided reading.", sticker: "🃏", tint: "tarot" as const },
  { href: "/horoscope", title: "Daily Horoscope", description: "A fresh reading for your sign, every day.", sticker: "☀️", tint: "moonology" as const },
  { href: "/numerology", title: "Numerology", description: "Your Life Path number and what it means.", sticker: "🔢", tint: "learn" as const },
  { href: "/dreams", title: "Dream Interpretation", description: "Discover the meaning behind your dreams.", sticker: "💤", tint: "healing" as const },
  { href: "/compatibility", title: "Love Compatibility", description: "See how two signs connect.", sticker: "💕", tint: "manifestation" as const },
  { href: "/angel-numbers", title: "Angel Numbers", description: "The message behind 111, 222, 1111…", sticker: "👼", tint: "tarot" as const },
  { href: "/magic-8-ball", title: "Magic 8 Ball", description: "Ask a yes or no question and shake.", sticker: "🎱", tint: "neutral" as const },
  { href: "/daily-color", title: "Lucky Color of the Day", description: "Today's color and what it means.", sticker: "🎨", tint: "manifestation" as const },
  { href: "/daily-number", title: "Lucky Number of the Day", description: "Today's number and the energy it carries.", sticker: "🍀", tint: "learn" as const },
  { href: "/personal-day-number", title: "Personal Day Number", description: "Your own numerology number for today.", sticker: "📅", tint: "learn" as const },
  { href: "/full-mystic-reading", title: "Full Mystic Reading", description: "A holistic reading from your name and birth date.", sticker: "🌟", tint: "tarot" as const },
];

export const FAQ_ITEMS = [
  { q: "What is Soul Wave India?", a: "Soul Wave India is a free spiritual guidance sanctuary. Pull a tarot card, read your daily horoscope, explore numerology, decode a dream, check love compatibility, look up angel numbers, or get matched with a healer — all in one calm, beautiful space with no sign-up." },
  { q: "Does Soul Wave India provide real live readings?", a: "Our instant readings are thoughtfully crafted for reflection and insight. When you want a real one-on-one session, we can match you with a trusted healer for a personal reading by chat, phone or video." },
  { q: "What types of readings are available?", a: "Tarot, astrology and birth-chart readings, daily horoscopes, numerology and life-path numbers, dream interpretation, love compatibility, angel numbers, lucky number and color of the day, plus matching with live healers." },
  { q: "Who is Soul Wave India for?", a: "Anyone curious about tarot, astrology, psychology, or spiritual guidance — whether you're a lifelong believer or a first-time seeker. Gentle, judgment-free insight for love, career and everyday life. Intended for adults 18 and over." },
  { q: "Is it free?", a: "Yes, every reading is free to start, with no sign-up required." },
  { q: "How are the readings created?", a: "They blend traditional tarot, astrology and numerology wisdom with personalized interpretation based on your question and details — crafted for reflection, not prediction." },
  { q: "Are the readings accurate?", a: "They're crafted for self-reflection and insight. For deeper, personal guidance you can connect with a live healer." },
  { q: "Do you save my information?", a: "No, we do not collect or store personal information about your sessions." },
  { q: "Do I need to register?", a: "No registration required." },
];
