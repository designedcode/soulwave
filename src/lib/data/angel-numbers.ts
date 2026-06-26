export interface AngelNumber {
  number: string;
  title: string;
  meaning: string;
  guidance: string;
}

export const ANGEL_NUMBERS: AngelNumber[] = [
  { number: "111", title: "New Beginnings", meaning: "A portal of manifestation is open. Your thoughts are creating your reality right now.", guidance: "Focus on positive intentions and take the first step toward your dreams." },
  { number: "222", title: "Balance & Trust", meaning: "Everything is working out behind the scenes. Trust the process and maintain faith.", guidance: "Stay patient and keep nurturing your relationships and goals." },
  { number: "333", title: "Ascended Masters", meaning: "You are surrounded by divine guidance and support from ascended masters.", guidance: "Express your creativity and communicate your truth with confidence." },
  { number: "444", title: "Angels Are Near", meaning: "Your angels are surrounding you with love and protection.", guidance: "Build strong foundations and know you are fully supported." },
  { number: "555", title: "Major Change", meaning: "Significant transformation is underway. Embrace the changes coming your way.", guidance: "Release what no longer serves you and welcome new opportunities." },
  { number: "666", title: "Realignment", meaning: "A gentle reminder to refocus on spiritual rather than material concerns.", guidance: "Balance your thoughts and return to what truly matters to you." },
  { number: "777", title: "Divine Luck", meaning: "You are on the right path. Miracles and blessings are unfolding.", guidance: "Continue your spiritual practice and trust your inner wisdom." },
  { number: "888", title: "Abundance", meaning: "Financial and material abundance is flowing toward you.", guidance: "Stay open to receiving and share your blessings generously." },
  { number: "999", title: "Completion", meaning: "A cycle is ending, making room for something new and beautiful.", guidance: "Let go with grace and prepare for your next chapter." },
  { number: "1111", title: "Awakening", meaning: "A powerful wake-up call from the universe. You are aligning with your soul purpose.", guidance: "Pay attention to your thoughts — they are manifesting rapidly." },
  { number: "1212", title: "Spiritual Growth", meaning: "Stay positive and focused on your highest possible future.", guidance: "Keep your thoughts elevated and trust divine timing." },
  { number: "1234", title: "Step by Step", meaning: "Simplify your life and take things one step at a time.", guidance: "Organize your priorities and trust the natural progression." },
  { number: "1010", title: "Divine Support", meaning: "Heaven is encouraging you to stay on your current path.", guidance: "Listen to your intuition and take inspired action." },
  { number: "000", title: "Infinite Potential", meaning: "You are connected to the source of all creation. Anything is possible.", guidance: "Meditate on your connection to the divine and set powerful intentions." },
];

export function findAngelNumber(input: string): AngelNumber | null {
  const cleaned = input.replace(/\s/g, "");
  const found = ANGEL_NUMBERS.find((a) => a.number === cleaned);
  if (found) return found;
  const repeating = cleaned.match(/^(\d)\1+$/);
  if (repeating) {
    const digit = repeating[1].repeat(3);
    return ANGEL_NUMBERS.find((a) => a.number === digit) ?? {
      number: cleaned,
      title: "Personal Message",
      meaning: `The repeating number ${cleaned} is a sign from your angels that you are being guided and supported.`,
      guidance: "Pause, breathe, and ask your angels what message they have for you right now.",
    };
  }
  return {
    number: cleaned,
    title: "Unique Sign",
    meaning: `The number ${cleaned} has appeared to you for a reason. The universe is drawing your attention to this specific sequence.`,
    guidance: "Reflect on what you were thinking when you saw this number — that thought holds your answer.",
  };
}
