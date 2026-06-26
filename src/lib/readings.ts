import type { ZodiacInfo } from "./data/zodiac";

const LOVE_FORECASTS = [
  "A meaningful conversation could deepen a connection today.",
  "Open your heart to unexpected warmth from someone close.",
  "Patience in love brings rewards — trust the timing.",
  "A small gesture of affection will be remembered.",
  "Focus on self-love today; it radiates outward beautifully.",
];

const CAREER_FORECASTS = [
  "A creative idea deserves your attention — explore it.",
  "Collaboration brings better results than going solo today.",
  "Your persistence is noticed by those who matter.",
  "Take one bold step toward a goal you've been postponing.",
  "Organization today saves you time and stress later.",
];

const MOOD_FORECASTS = [
  "Your energy is reflective — honor the need for quiet.",
  "Optimism comes naturally today; share it with others.",
  "A moment of mindfulness will center your spirit.",
  "Trust your instincts — they're especially sharp right now.",
  "Release what no longer serves you and feel lighter.",
];

const GENERAL_FORECASTS = [
  "The cosmos encourages you to embrace change with grace.",
  "A surprise encounter may shift your perspective.",
  "Your natural strengths shine when you stop overthinking.",
  "Balance activity with rest for your best day yet.",
  "Something you've been waiting for is closer than it seems.",
];

function seededRandom(seed: number): () => number {
  let s = seed;
  return () => {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    return s / 0x7fffffff;
  };
}

function pick<T>(arr: T[], rand: () => number): T {
  return arr[Math.floor(rand() * arr.length)];
}

export function getDailyHoroscope(sign: ZodiacInfo, date = new Date()) {
  const seed = date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate() + sign.name.charCodeAt(0);
  const rand = seededRandom(seed);

  return {
    sign: sign.name,
    symbol: sign.symbol,
    date: date.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }),
    love: pick(LOVE_FORECASTS, rand),
    career: pick(CAREER_FORECASTS, rand),
    mood: pick(MOOD_FORECASTS, rand),
    general: pick(GENERAL_FORECASTS, rand),
    luckyNumber: Math.floor(rand() * 99) + 1,
    compatibility: pick(["Aries", "Leo", "Libra", "Pisces", "Taurus", "Gemini", "Cancer", "Virgo", "Scorpio", "Sagittarius", "Capricorn", "Aquarius"], rand),
  };
}

export function getCompatibilityReading(sign1: ZodiacInfo, sign2: ZodiacInfo) {
  const elementCompat: Record<string, Record<string, number>> = {
    fire: { fire: 85, earth: 60, air: 90, water: 55 },
    earth: { fire: 60, earth: 80, air: 55, water: 90 },
    air: { fire: 90, earth: 55, air: 85, water: 60 },
    water: { fire: 55, earth: 90, air: 60, water: 88 },
  };

  const baseScore = elementCompat[sign1.element][sign2.element];
  const qualityBonus = sign1.quality === sign2.quality ? -5 : 5;
  const score = Math.min(99, Math.max(40, baseScore + qualityBonus + (sign1.id.charCodeAt(0) + sign2.id.charCodeAt(0)) % 10 - 5));

  const elementDesc: Record<string, string> = {
    fire: "Passion and momentum drive this connection.",
    earth: "Stability and nurturing ground this bond.",
    air: "Ideas and conversation spark this pairing.",
    water: "Emotional depth and intuition unite you.",
  };

  return {
    sign1: sign1.name,
    sign2: sign2.name,
    score,
    element1: sign1.element,
    element2: sign2.element,
    overview: `${sign1.name} (${sign1.element}) and ${sign2.name} (${sign2.element}) create a ${score >= 80 ? "powerful" : score >= 65 ? "promising" : "growth-oriented"} connection. ${elementDesc[sign1.element]}`,
    love: score >= 80
      ? "Romantic chemistry flows naturally between you. You inspire each other and share a deep emotional understanding."
      : score >= 65
        ? "Attraction is strong, though you'll need patience with your differences. Communication is your greatest ally."
        : "Your differences can be your greatest teachers. With effort and understanding, this connection can flourish.",
    communication: sign1.element === sign2.element
      ? "You speak the same emotional language, making conversations feel effortless."
      : "Your communication styles differ — learning each other's language deepens your bond.",
    longTerm: score >= 75
      ? "Strong foundations for a lasting connection. Trust, shared values, and mutual respect are your pillars."
      : "Long-term success depends on appreciating your differences rather than trying to change each other.",
  };
}

export const LUCKY_COLORS = [
  { name: "Amethyst Purple", hex: "#8B5CF6", meaning: "Spiritual wisdom and intuition guide your path today." },
  { name: "Golden Amber", hex: "#F59E0B", meaning: "Warmth, confidence and creative energy surround you." },
  { name: "Ocean Teal", hex: "#14B8A6", meaning: "Emotional healing and calm clarity are available to you." },
  { name: "Rose Quartz Pink", hex: "#F472B6", meaning: "Love, compassion and gentle self-care are highlighted." },
  { name: "Midnight Indigo", hex: "#4338CA", meaning: "Deep introspection and mystical insight await." },
  { name: "Sage Green", hex: "#22C55E", meaning: "Growth, renewal and natural harmony flow through your day." },
  { name: "Celestial Silver", hex: "#94A3B8", meaning: "Reflection and lunar energy support your decisions." },
  { name: "Sunset Coral", hex: "#FB7185", meaning: "Passion and vitality ignite new possibilities." },
];

export function getLuckyColor(date = new Date()) {
  const seed = date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();
  return LUCKY_COLORS[seed % LUCKY_COLORS.length];
}

export function getLuckyNumber(date = new Date()) {
  const seed = date.getFullYear() * 10000 + (date.getMonth() + 1) * 100 + date.getDate();
  const num = (seed % 99) + 1;
  const meanings = [
    "A number of new beginnings and fresh starts.",
    "Balance and partnership energy surrounds this number.",
    "Creative expression and joy are amplified.",
    "Stability and hard work bring rewards.",
    "Freedom and adventure call to you.",
    "Nurturing and harmony are your themes.",
    "Spiritual insight and inner wisdom guide you.",
    "Abundance and achievement are within reach.",
    "Completion and humanitarian service are highlighted.",
  ];
  const reduced = String(num).split("").reduce((s, d) => s + parseInt(d), 0);
  const final = reduced > 9 ? String(reduced).split("").reduce((s, d) => s + parseInt(d), 0) : reduced;
  return { number: num, energy: meanings[(final - 1) % meanings.length] };
}

export const MAGIC_8_RESPONSES = [
  "It is certain", "It is decidedly so", "Without a doubt", "Yes definitely",
  "You may rely on it", "As I see it, yes", "Most likely", "Outlook good",
  "Yes", "Signs point to yes", "Reply hazy, try again", "Ask again later",
  "Better not tell you now", "Cannot predict now", "Concentrate and ask again",
  "Don't count on it", "My reply is no", "My sources say no",
  "Outlook not so good", "Very doubtful",
];

export function shakeMagic8Ball(seed?: number): string {
  const s = seed ?? Date.now();
  const idx = s % MAGIC_8_RESPONSES.length;
  return MAGIC_8_RESPONSES[idx];
}

const DREAM_SYMBOLS: Record<string, string> = {
  water: "Emotions and the subconscious mind. Calm water suggests peace; turbulent water signals emotional upheaval.",
  flying: "Freedom, ambition, or a desire to escape limitations. You may be rising above a challenge.",
  falling: "Loss of control, anxiety, or insecurity. Consider what feels unstable in your waking life.",
  teeth: "Self-image, communication, or anxiety about appearance. Often linked to powerlessness or transition.",
  snake: "Transformation, healing, or hidden fears. The snake sheds its skin — something in you is renewing.",
  house: "The self or your psyche. Different rooms represent different aspects of your personality.",
  death: "Endings and new beginnings, rarely literal. A chapter is closing to make room for growth.",
  baby: "New beginnings, innocence, or undeveloped potential within you.",
  chase: "Avoidance — you may be running from a fear, responsibility, or part of yourself.",
  fire: "Passion, transformation, or destruction. Context matters: warmth vs. danger.",
  dog: "Loyalty, friendship, or protection. A friendly dog suggests trusted companionship.",
  cat: "Independence, intuition, or feminine energy. Trust your instincts.",
  money: "Self-worth, power, or anxiety about security. Finding money is positive; losing it may signal fear.",
  wedding: "Union, commitment, or integration of different parts of yourself.",
  ocean: "The vast unconscious. Deep waters hold mysteries you are ready to explore.",
  mirror: "Self-reflection and truth. What you see may reveal how you truly perceive yourself.",
  door: "Opportunity or transition. An open door invites new possibilities.",
  mountain: "Challenges to overcome or spiritual heights to reach. The climb builds character.",
  rain: "Cleansing, renewal, or sadness releasing. After rain comes growth.",
  star: "Hope, guidance, and destiny. You are being led toward your purpose.",
};

export function interpretDream(dream: string): { symbols: { word: string; meaning: string }[]; summary: string } {
  const lower = dream.toLowerCase();
  const found: { word: string; meaning: string }[] = [];
  for (const [word, meaning] of Object.entries(DREAM_SYMBOLS)) {
    if (lower.includes(word)) found.push({ word, meaning });
  }
  if (found.length === 0) {
    found.push({
      word: "your dream",
      meaning: "Every dream carries personal symbolism unique to you. The feelings you experienced hold the deepest meaning.",
    });
  }
  const summaries = [
    "Your dream reflects inner processing — your subconscious is working through emotions and experiences.",
    "This dream invites self-reflection. Pay attention to the feelings it evoked upon waking.",
    "Your subconscious is highlighting themes of growth and transformation in your life right now.",
    "The symbols in your dream point to unresolved feelings seeking your gentle attention.",
  ];
  const summary = summaries[dream.length % summaries.length];
  return { symbols: found.slice(0, 5), summary };
}

export function generateTarotReading(
  cards: { card: { name: string; meaning: string; yesNo: string }; position: string }[],
  question: string,
  spread: string
): string {
  const intro = question
    ? `Regarding your question — "${question}" — the cards offer this guidance:`
    : "The cards speak to your current path:";

  const cardReadings = cards.map(({ card, position }) => {
    const yesNoText = card.yesNo === "yes" ? "a positive sign" : card.yesNo === "no" ? "caution advised" : "uncertainty that invites reflection";
    return `**${position}: ${card.name}** — ${card.meaning} This card is ${yesNoText} in this position.`;
  });

  const closing = spread === "yes-no"
    ? `Overall, the cards lean toward **${cards[0].card.yesNo.toUpperCase()}**. Trust your intuition as you move forward.`
    : "Together, these cards paint a picture of where you've been, where you are, and where you're headed. Sit with their message and let it guide your next steps.";

  return `${intro}\n\n${cardReadings.join("\n\n")}\n\n${closing}`;
}

export function generateAstrologyReading(
  sign: ZodiacInfo,
  focus: string,
  birthTime?: string
): Record<string, string> {
  const timeNote = birthTime ? ` With your birth time of ${birthTime}, your rising sign adds another layer of depth.` : "";

  const readings: Record<string, string> = {
    personality: `As a ${sign.name}, ruled by ${sign.ruler}, your core essence is shaped by ${sign.element} energy.${timeNote} Your natural traits include ${sign.traits.join(", ").toLowerCase()}. You show up in the world with ${sign.strengths[0].toLowerCase()} and ${sign.strengths[1].toLowerCase()}, though you may sometimes struggle with the shadow side of your ${sign.quality} nature.`,
    love: `In love, ${sign.name} ${sign.loveStyle.toLowerCase()} Your ${sign.element} element draws you toward partners who ${sign.element === "fire" ? "match your passion and energy" : sign.element === "earth" ? "offer stability and sensuality" : sign.element === "air" ? "stimulate your mind and share your ideals" : "connect with you emotionally and intuitively"}. Venus and Mars in your chart influence timing — right now, openness to vulnerability will deepen your connections.`,
    career: `Your ${sign.element} nature guides your professional path toward ${sign.element === "fire" ? "leadership, entrepreneurship, and creative ventures" : sign.element === "earth" ? "building, finance, and tangible results" : sign.element === "air" ? "communication, technology, and ideas" : "healing, arts, and helping professions"}. ${sign.ruler} as your ruling planet blesses you with ${sign.strengths[2].toLowerCase()}. The current cosmic climate favors taking initiative on projects you've been nurturing.`,
    year: `The year ahead for ${sign.name} brings themes of ${sign.quality === "cardinal" ? "new initiatives and fresh starts" : sign.quality === "fixed" ? "deepening what you've built and finding stability" : "adaptation, learning, and versatile growth"}. Key turning points arrive when you lean into your natural ${sign.strengths[0].toLowerCase()}. Trust the cycles — what feels like an ending is preparing you for something greater.`,
  };

  return { [focus]: readings[focus] || readings.personality };
}

export function generateBirthChart(month: number, day: number, year: number, time?: string, location?: string) {
  const planets = ["Sun", "Moon", "Mercury", "Venus", "Mars", "Jupiter", "Saturn"];
  const signs = ["Aries", "Taurus", "Gemini", "Cancer", "Leo", "Virgo", "Libra", "Scorpio", "Sagittarius", "Capricorn", "Aquarius", "Pisces"];
  const seed = month * 100 + day + year;
  const placements = planets.map((planet, i) => ({
    planet,
    sign: signs[(seed + i * 3) % 12],
    house: ((seed + i * 2) % 12) + 1,
    degree: ((seed * (i + 1)) % 30) + 1,
  }));

  return {
    birthDate: `${month}/${day}/${year}`,
    birthTime: time || "Unknown",
    location: location || "Not specified",
    placements,
    rising: signs[(seed + 5) % 12],
    summary: `Your natal chart reveals a complex and beautiful cosmic fingerprint. With your Sun in ${placements[0].sign} and Moon in ${placements[1].sign}, you embody a blend of ${placements[0].sign.toLowerCase()} confidence and ${placements[1].sign.toLowerCase()} emotional depth.${time ? ` Your ${signs[(seed + 5) % 12]} rising shapes how the world first perceives you.` : " Adding your birth time would reveal your rising sign and house placements for an even deeper reading."}`,
  };
}

import { calculateLifePath } from "./data/numerology";
import { getZodiacFromDate } from "./data/zodiac";

export function generateMysticReading(name: string, month: number, day: number, year: number) {
  const lifePath = calculateLifePath(month, day, year);
  const sign = getZodiacFromDate(month, day);

  return {
    greeting: `Dear ${name || "Seeker"}, the cosmos has woven a unique tapestry for your soul.`,
    lifePath: `Your Life Path Number ${lifePath} guides you toward your soul's purpose — a path of growth, discovery, and meaningful impact.`,
    zodiac: `Born under ${sign.name}, your ${sign.element} energy brings ${sign.traits.join(", ").toLowerCase()} to everything you touch.`,
    love: `In matters of the heart, ${sign.loveStyle}`,
    purpose: `Your calling intertwines ${sign.strengths[0].toLowerCase()} with the wisdom of Life Path ${lifePath}. Trust that you are exactly where you need to be.`,
    affirmation: `"I am aligned with the universe's plan for me. I trust my journey and embrace my gifts."`,
  };
}
