export interface TarotCard {
  id: number;
  name: string;
  arcana: "major" | "minor";
  suit?: "wands" | "cups" | "swords" | "pentacles";
  number?: string;
  meaning: string;
  reversed?: string;
  yesNo: "yes" | "no" | "maybe";
  keywords: string[];
}

export const MAJOR_ARCANA: TarotCard[] = [
  { id: 0, name: "The Fool", arcana: "major", number: "0", meaning: "New beginnings, spontaneity and a leap of faith. Trust the journey and step forward with an open heart.", yesNo: "yes", keywords: ["beginnings", "adventure", "innocence"] },
  { id: 1, name: "The Magician", arcana: "major", number: "I", meaning: "Manifestation, willpower and skill. You have every tool you need; turn intention into action.", yesNo: "yes", keywords: ["power", "skill", "action"] },
  { id: 2, name: "The High Priestess", arcana: "major", number: "II", meaning: "Intuition, mystery and inner knowing. Listen to the quiet voice within.", yesNo: "maybe", keywords: ["intuition", "mystery", "wisdom"] },
  { id: 3, name: "The Empress", arcana: "major", number: "III", meaning: "Abundance, nurturing and creativity. Growth and comfort are blossoming.", yesNo: "yes", keywords: ["abundance", "nurturing", "creativity"] },
  { id: 4, name: "The Emperor", arcana: "major", number: "IV", meaning: "Structure, authority and stability. Take confident charge of your world.", yesNo: "yes", keywords: ["authority", "structure", "leadership"] },
  { id: 5, name: "The Hierophant", arcana: "major", number: "V", meaning: "Tradition, guidance and shared wisdom. Seek mentors and established paths.", yesNo: "maybe", keywords: ["tradition", "guidance", "learning"] },
  { id: 6, name: "The Lovers", arcana: "major", number: "VI", meaning: "Love, harmony and meaningful choices. Align decisions with your deepest values.", yesNo: "yes", keywords: ["love", "choices", "harmony"] },
  { id: 7, name: "The Chariot", arcana: "major", number: "VII", meaning: "Determination, focus and victory. Willpower carries you through.", yesNo: "yes", keywords: ["victory", "determination", "control"] },
  { id: 8, name: "Strength", arcana: "major", number: "VIII", meaning: "Courage, patience and gentle control. True strength is calm and compassionate.", yesNo: "yes", keywords: ["courage", "patience", "inner strength"] },
  { id: 9, name: "The Hermit", arcana: "major", number: "IX", meaning: "Introspection, solitude and soul-searching. Answers are found in quiet reflection.", yesNo: "maybe", keywords: ["solitude", "reflection", "guidance"] },
  { id: 10, name: "Wheel of Fortune", arcana: "major", number: "X", meaning: "Cycles, luck and turning points. Life is shifting — embrace the change.", yesNo: "yes", keywords: ["change", "luck", "cycles"] },
  { id: 11, name: "Justice", arcana: "major", number: "XI", meaning: "Fairness, truth and accountability. Cause and effect bring balance.", yesNo: "maybe", keywords: ["justice", "truth", "balance"] },
  { id: 12, name: "The Hanged Man", arcana: "major", number: "XII", meaning: "Surrender, pause and a new perspective. Letting go opens the door to insight.", yesNo: "maybe", keywords: ["surrender", "perspective", "pause"] },
  { id: 13, name: "Death", arcana: "major", number: "XIII", meaning: "Endings, transformation and renewal. Clear away what's finished for a fresh beginning.", yesNo: "no", keywords: ["transformation", "endings", "renewal"] },
  { id: 14, name: "Temperance", arcana: "major", number: "XIV", meaning: "Balance, moderation and patience. Blend opposing energies with calm.", yesNo: "yes", keywords: ["balance", "harmony", "patience"] },
  { id: 15, name: "The Devil", arcana: "major", number: "XV", meaning: "Attachment, temptation and limiting patterns. Release the chains when ready.", yesNo: "no", keywords: ["attachment", "temptation", "shadow"] },
  { id: 16, name: "The Tower", arcana: "major", number: "XVI", meaning: "Sudden change, upheaval and revelation. What was built on shaky ground falls away.", yesNo: "no", keywords: ["upheaval", "revelation", "breakthrough"] },
  { id: 17, name: "The Star", arcana: "major", number: "XVII", meaning: "Hope, inspiration and healing. After the storm, renewal and faith return.", yesNo: "yes", keywords: ["hope", "healing", "inspiration"] },
  { id: 18, name: "The Moon", arcana: "major", number: "XVIII", meaning: "Illusion, intuition and the subconscious. Not everything is as it seems.", yesNo: "maybe", keywords: ["illusion", "intuition", "dreams"] },
  { id: 19, name: "The Sun", arcana: "major", number: "XIX", meaning: "Joy, success and vitality. Positivity, clarity and well-earned happiness.", yesNo: "yes", keywords: ["joy", "success", "vitality"] },
  { id: 20, name: "Judgement", arcana: "major", number: "XX", meaning: "Awakening, reflection and reckoning. Rise, forgive and step into a new chapter.", yesNo: "yes", keywords: ["awakening", "rebirth", "calling"] },
  { id: 21, name: "The World", arcana: "major", number: "XXI", meaning: "Completion, wholeness and fulfillment. A cycle ends in success.", yesNo: "yes", keywords: ["completion", "fulfillment", "wholeness"] },
];

const suits = ["wands", "cups", "swords", "pentacles"] as const;
const court = ["Page", "Knight", "Queen", "King"];
const pipMeanings: Record<string, string[]> = {
  wands: ["A spark of inspiration", "Planning ahead", "Expansion and foresight", "Celebration and home", "Friendly competition", "Victory and recognition", "Defending your ground", "Swift movement and news", "Resilience", "Carrying a heavy burden"],
  cups: ["A new emotional beginning", "Partnership and attraction", "Friendship and celebration", "Apathy and reflection", "Grief, but hope remains", "Nostalgia and reunion", "Choices and fantasy", "Walking away to seek meaning", "Contentment and wishes fulfilled", "Lasting family harmony"],
  swords: ["Clarity and breakthrough", "A difficult choice", "Heartbreak", "Rest and recovery", "Tension and defeat", "Transition and moving on", "Strategy and deception", "Feeling trapped by beliefs", "Anxiety and worry", "A painful ending"],
  pentacles: ["A new opportunity", "Balance and adaptability", "Teamwork and skill", "Security and holding on", "Hardship, with help nearby", "Generosity", "Patience and the long view", "Mastery through diligence", "Abundance and self-sufficiency", "Wealth and legacy"],
};

function buildMinorArcana(): TarotCard[] {
  const cards: TarotCard[] = [];
  let id = 22;
  for (const suit of suits) {
    for (let i = 0; i < 10; i++) {
      const num = i + 1;
      cards.push({
        id: id++,
        name: `${num === 1 ? "Ace" : num} of ${suit.charAt(0).toUpperCase() + suit.slice(1)}`,
        arcana: "minor",
        suit,
        number: String(num),
        meaning: pipMeanings[suit][i],
        yesNo: num <= 5 ? "yes" : num <= 7 ? "maybe" : "no",
        keywords: [suit, String(num)],
      });
    }
    for (const rank of court) {
      cards.push({
        id: id++,
        name: `${rank} of ${suit.charAt(0).toUpperCase() + suit.slice(1)}`,
        arcana: "minor",
        suit,
        meaning: `${rank} energy in ${suit}: ${pipMeanings[suit][9]}`,
        yesNo: "maybe",
        keywords: [suit, rank.toLowerCase()],
      });
    }
  }
  return cards;
}

export const MINOR_ARCANA = buildMinorArcana();
export const FULL_DECK: TarotCard[] = [...MAJOR_ARCANA, ...MINOR_ARCANA];

export type TarotSpread = "yes-no" | "three-card" | "love" | "daily";

export const SPREAD_SLUGS: Record<TarotSpread, string> = {
  "yes-no": "yes-no",
  "three-card": "three-card",
  love: "love",
  daily: "daily",
};

export const SLUG_TO_SPREAD: Record<string, TarotSpread> = {
  "yes-no": "yes-no",
  "three-card": "three-card",
  love: "love",
  daily: "daily",
};

export const TAROT_TOPICS: Record<TarotSpread, string[]> = {
  "yes-no": [
    "Does he/she have feelings for me?",
    "Will we get back together?",
    "Will I get the job?",
    "Is this going anywhere?",
    "Will I find love soon?",
    "Should I take the leap?",
    "Other",
  ],
  "three-card": [
    "Love & Relationships",
    "Career & Work",
    "Money & Finances",
    "Personal Growth",
    "Family & Home",
    "A Big Decision",
    "Other",
  ],
  love: [
    "A New Connection",
    "My Relationship",
    "An Ex",
    "A Crush",
    "Commitment & Marriage",
    "Dating & Being Single",
    "Other",
  ],
  daily: [],
};

export const SPREAD_INFO: Record<TarotSpread, { title: string; description: string; positions: string[]; cardCount: number }> = {
  "yes-no": { title: "Yes or No Tarot", description: "A single card for a clear answer", positions: ["Your Answer"], cardCount: 1 },
  "three-card": { title: "Past · Present · Future", description: "The classic three-card story of your path", positions: ["Past", "Present", "Future"], cardCount: 3 },
  love: { title: "Love Reading", description: "Where your heart and connection stand", positions: ["Your Heart", "Their Energy", "The Connection"], cardCount: 3 },
  daily: { title: "Daily Card", description: "One card to set the tone for your day", positions: ["Today's Guidance"], cardCount: 1 },
};

export function drawCards(count: number, seed?: number): (TarotCard & { isReversed: boolean })[] {
  const deck = [...FULL_DECK];
  const drawn: (TarotCard & { isReversed: boolean })[] = [];
  let s = seed ?? Date.now();
  for (let i = 0; i < count; i++) {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    const idx = s % deck.length;
    const card = deck.splice(idx, 1)[0];
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    const isReversed = s % 3 === 0;
    drawn.push({ ...card, isReversed });
  }
  return drawn;
}
