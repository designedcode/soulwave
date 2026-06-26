export const LIFE_PATH_MEANINGS: Record<number, { title: string; description: string; strengths: string[]; challenges: string[] }> = {
  1: { title: "The Leader", description: "Independent, ambitious and pioneering. You are here to lead, innovate and forge your own path.", strengths: ["Leadership", "Independence", "Courage", "Originality"], challenges: ["Impatience", "Stubbornness", "Loneliness"] },
  2: { title: "The Peacemaker", description: "Sensitive, diplomatic and cooperative. You bring harmony and balance to every situation.", strengths: ["Diplomacy", "Intuition", "Patience", "Cooperation"], challenges: ["Oversensitivity", "Indecision", "Dependency"] },
  3: { title: "The Communicator", description: "Creative, expressive and joyful. You inspire others through art, words and optimism.", strengths: ["Creativity", "Expression", "Charm", "Optimism"], challenges: ["Scattered energy", "Superficiality", "Mood swings"] },
  4: { title: "The Builder", description: "Practical, disciplined and reliable. You create lasting foundations through hard work.", strengths: ["Reliability", "Organization", "Dedication", "Practicality"], challenges: ["Rigidity", "Workaholism", "Stubbornness"] },
  5: { title: "The Freedom Seeker", description: "Adventurous, versatile and freedom-loving. You thrive on change and new experiences.", strengths: ["Adaptability", "Curiosity", "Courage", "Versatility"], challenges: ["Restlessness", "Impulsiveness", "Inconsistency"] },
  6: { title: "The Nurturer", description: "Caring, responsible and family-oriented. You find fulfillment in serving and loving others.", strengths: ["Compassion", "Responsibility", "Healing", "Loyalty"], challenges: ["Self-sacrifice", "Perfectionism", "Worry"] },
  7: { title: "The Seeker", description: "Analytical, spiritual and introspective. You seek truth and deeper understanding.", strengths: ["Wisdom", "Intuition", "Analysis", "Spirituality"], challenges: ["Isolation", "Skepticism", "Aloofness"] },
  8: { title: "The Achiever", description: "Ambitious, powerful and business-minded. You are destined for material and spiritual success.", strengths: ["Ambition", "Authority", "Efficiency", "Judgment"], challenges: ["Materialism", "Workaholism", "Domination"] },
  9: { title: "The Humanitarian", description: "Compassionate, wise and idealistic. You are here to serve humanity and make a difference.", strengths: ["Compassion", "Generosity", "Wisdom", "Idealism"], challenges: ["Martyrdom", "Detachment", "Scattered focus"] },
  11: { title: "The Illuminator", description: "A master number of heightened intuition and spiritual insight. You are a natural lightworker.", strengths: ["Intuition", "Inspiration", "Idealism", "Vision"], challenges: ["Nervous tension", "Overwhelm", "Self-doubt"] },
  22: { title: "The Master Builder", description: "A master number combining vision with practical ability. You can turn dreams into reality on a grand scale.", strengths: ["Vision", "Practicality", "Leadership", "Manifestation"], challenges: ["Pressure", "Self-criticism", "Burnout"] },
  33: { title: "The Master Teacher", description: "A master number of compassion and healing. You uplift others through love and wisdom.", strengths: ["Healing", "Teaching", "Compassion", "Creativity"], challenges: ["Martyrdom", "Over-responsibility", "Emotional burden"] },
};

export function reduceToSingleDigit(num: number, allowMaster = true): number {
  if (allowMaster && (num === 11 || num === 22 || num === 33)) return num;
  while (num > 9) {
    if (allowMaster && (num === 11 || num === 22 || num === 33)) return num;
    num = String(num).split("").reduce((sum, d) => sum + parseInt(d), 0);
  }
  return num;
}

export function calculateLifePath(month: number, day: number, year: number): number {
  const m = reduceToSingleDigit(month, false);
  const d = reduceToSingleDigit(day, false);
  const y = reduceToSingleDigit(year, false);
  return reduceToSingleDigit(m + d + y);
}

export function calculateExpression(name: string): number {
  const values: Record<string, number> = {
    a: 1, b: 2, c: 3, d: 4, e: 5, f: 6, g: 7, h: 8, i: 9,
    j: 1, k: 2, l: 3, m: 4, n: 5, o: 6, p: 7, q: 8, r: 9,
    s: 1, t: 2, u: 3, v: 4, w: 5, x: 6, y: 7, z: 8,
  };
  const sum = name.toLowerCase().replace(/[^a-z]/g, "").split("").reduce((acc, char) => acc + (values[char] || 0), 0);
  return reduceToSingleDigit(sum);
}

export function calculateSoulUrge(name: string): number {
  const vowels = "aeiou";
  const values: Record<string, number> = {
    a: 1, e: 5, i: 9, o: 6, u: 3,
  };
  const sum = name.toLowerCase().split("").filter((c) => vowels.includes(c)).reduce((acc, char) => acc + (values[char] || 0), 0);
  return reduceToSingleDigit(sum || 1);
}

export function calculatePersonality(name: string): number {
  const vowels = "aeiou";
  const values: Record<string, number> = {
    b: 2, c: 3, d: 4, f: 6, g: 7, h: 8, j: 1, k: 2, l: 3, m: 4,
    n: 5, p: 7, q: 8, r: 9, s: 1, t: 2, v: 4, w: 5, x: 6, y: 7, z: 8,
  };
  const sum = name.toLowerCase().split("").filter((c) => !vowels.includes(c) && /[a-z]/.test(c)).reduce((acc, char) => acc + (values[char] || 0), 0);
  return reduceToSingleDigit(sum || 1);
}

export function calculatePersonalDay(birthMonth: number, birthDay: number, birthYear: number, date = new Date()): number {
  const current = reduceToSingleDigit(date.getMonth() + 1, false) + reduceToSingleDigit(date.getDate(), false) + reduceToSingleDigit(date.getFullYear(), false);
  const birth = reduceToSingleDigit(birthMonth, false) + reduceToSingleDigit(birthDay, false) + reduceToSingleDigit(birthYear, false);
  return reduceToSingleDigit(current + birth);
}

export function getNumerologyCompatibility(n1: number, n2: number): { score: number; description: string } {
  const diff = Math.abs(n1 - n2);
  if (diff === 0) return { score: 95, description: "A mirror connection — you understand each other instinctively, though you may amplify each other's challenges too." };
  if (diff === 1 || diff === 8) return { score: 85, description: "Natural harmony — your energies complement each other beautifully." };
  if (diff === 2 || diff === 7) return { score: 75, description: "Balanced partnership — you bring out each other's strengths with patience." };
  if (diff === 3 || diff === 6) return { score: 70, description: "Creative chemistry — exciting but requires communication to stay grounded." };
  if (diff === 4 || diff === 5) return { score: 60, description: "Growth-oriented — your differences push you both to evolve." };
  return { score: 55, description: "A learning connection — patience and understanding will deepen your bond." };
}
