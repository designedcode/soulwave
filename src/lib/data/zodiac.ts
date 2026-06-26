export type ZodiacSign =
  | "aries"
  | "taurus"
  | "gemini"
  | "cancer"
  | "leo"
  | "virgo"
  | "libra"
  | "scorpio"
  | "sagittarius"
  | "capricorn"
  | "aquarius"
  | "pisces";

export interface ZodiacInfo {
  id: ZodiacSign;
  name: string;
  symbol: string;
  element: "fire" | "earth" | "air" | "water";
  quality: "cardinal" | "fixed" | "mutable";
  ruler: string;
  dates: string;
  startMonth: number;
  startDay: number;
  endMonth: number;
  endDay: number;
  traits: string[];
  strengths: string[];
  loveStyle: string;
  description: string;
}

export const ZODIAC_SIGNS: ZodiacInfo[] = [
  {
    id: "aries",
    name: "Aries",
    symbol: "♈",
    element: "fire",
    quality: "cardinal",
    ruler: "Mars",
    dates: "Mar 21 – Apr 19",
    startMonth: 3,
    startDay: 21,
    endMonth: 4,
    endDay: 19,
    traits: ["Bold", "Ambitious", "Energetic", "Pioneering"],
    strengths: ["Courage", "Determination", "Leadership", "Passion"],
    loveStyle: "Passionate and direct — you love with intensity and expect honesty in return.",
    description:
      "Aries is the first sign of the zodiac, ruled by Mars. Natural-born leaders with fiery energy, Aries charges ahead with courage and enthusiasm.",
  },
  {
    id: "taurus",
    name: "Taurus",
    symbol: "♉",
    element: "earth",
    quality: "fixed",
    ruler: "Venus",
    dates: "Apr 20 – May 20",
    startMonth: 4,
    startDay: 20,
    endMonth: 5,
    endDay: 20,
    traits: ["Reliable", "Patient", "Sensual", "Practical"],
    strengths: ["Loyalty", "Stability", "Perseverance", "Appreciation of beauty"],
    loveStyle: "Steady and devoted — you show love through consistency, touch, and thoughtful gestures.",
    description:
      "Taurus is grounded and sensual, ruled by Venus. You value security, comfort, and the finer things in life.",
  },
  {
    id: "gemini",
    name: "Gemini",
    symbol: "♊",
    element: "air",
    quality: "mutable",
    ruler: "Mercury",
    dates: "May 21 – Jun 20",
    startMonth: 5,
    startDay: 21,
    endMonth: 6,
    endDay: 20,
    traits: ["Curious", "Adaptable", "Witty", "Expressive"],
    strengths: ["Communication", "Versatility", "Quick thinking", "Charm"],
    loveStyle: "Playful and intellectual — you need mental stimulation and variety in love.",
    description:
      "Gemini is the communicator of the zodiac, ruled by Mercury. Quick-witted and endlessly curious, you thrive on connection and ideas.",
  },
  {
    id: "cancer",
    name: "Cancer",
    symbol: "♋",
    element: "water",
    quality: "cardinal",
    ruler: "Moon",
    dates: "Jun 21 – Jul 22",
    startMonth: 6,
    startDay: 21,
    endMonth: 7,
    endDay: 22,
    traits: ["Nurturing", "Intuitive", "Protective", "Emotional"],
    strengths: ["Empathy", "Loyalty", "Imagination", "Tenacity"],
    loveStyle: "Deep and caring — you create emotional safety and love with your whole heart.",
    description:
      "Cancer is ruled by the Moon, deeply intuitive and emotionally attuned. Home and family are your anchors.",
  },
  {
    id: "leo",
    name: "Leo",
    symbol: "♌",
    element: "fire",
    quality: "fixed",
    ruler: "Sun",
    dates: "Jul 23 – Aug 22",
    startMonth: 7,
    startDay: 23,
    endMonth: 8,
    endDay: 22,
    traits: ["Confident", "Generous", "Creative", "Warm"],
    strengths: ["Leadership", "Creativity", "Loyalty", "Charisma"],
    loveStyle: "Grand and devoted — you love boldly and expect to be adored in return.",
    description:
      "Leo is ruled by the Sun, radiating warmth and confidence. Natural performers who light up any room.",
  },
  {
    id: "virgo",
    name: "Virgo",
    symbol: "♍",
    element: "earth",
    quality: "mutable",
    ruler: "Mercury",
    dates: "Aug 23 – Sep 22",
    startMonth: 8,
    startDay: 23,
    endMonth: 9,
    endDay: 22,
    traits: ["Analytical", "Practical", "Kind", "Detail-oriented"],
    strengths: ["Precision", "Reliability", "Service", "Intelligence"],
    loveStyle: "Thoughtful and supportive — you show love through acts of service and genuine care.",
    description:
      "Virgo is the perfectionist of the zodiac, ruled by Mercury. You find meaning in helping others and improving the world around you.",
  },
  {
    id: "libra",
    name: "Libra",
    symbol: "♎",
    element: "air",
    quality: "cardinal",
    ruler: "Venus",
    dates: "Sep 23 – Oct 22",
    startMonth: 9,
    startDay: 23,
    endMonth: 10,
    endDay: 22,
    traits: ["Diplomatic", "Fair", "Social", "Romantic"],
    strengths: ["Harmony", "Charm", "Justice", "Partnership"],
    loveStyle: "Romantic and balanced — you seek partnership and create beauty in relationships.",
    description:
      "Libra is ruled by Venus, the sign of balance and beauty. You naturally seek harmony and meaningful connections.",
  },
  {
    id: "scorpio",
    name: "Scorpio",
    symbol: "♏",
    element: "water",
    quality: "fixed",
    ruler: "Pluto",
    dates: "Oct 23 – Nov 21",
    startMonth: 10,
    startDay: 23,
    endMonth: 11,
    endDay: 21,
    traits: ["Intense", "Passionate", "Mysterious", "Determined"],
    strengths: ["Depth", "Loyalty", "Intuition", "Transformation"],
    loveStyle: "All or nothing — you crave deep soul connections and total emotional honesty.",
    description:
      "Scorpio is ruled by Pluto, the sign of transformation and depth. You see beneath the surface and feel everything intensely.",
  },
  {
    id: "sagittarius",
    name: "Sagittarius",
    symbol: "♐",
    element: "fire",
    quality: "mutable",
    ruler: "Jupiter",
    dates: "Nov 22 – Dec 21",
    startMonth: 11,
    startDay: 22,
    endMonth: 12,
    endDay: 21,
    traits: ["Adventurous", "Optimistic", "Philosophical", "Free-spirited"],
    strengths: ["Honesty", "Humor", "Wisdom", "Generosity"],
    loveStyle: "Adventurous and honest — you need freedom and a partner who shares your zest for life.",
    description:
      "Sagittarius is ruled by Jupiter, the eternal optimist and explorer. You seek truth, adventure, and meaning.",
  },
  {
    id: "capricorn",
    name: "Capricorn",
    symbol: "♑",
    element: "earth",
    quality: "cardinal",
    ruler: "Saturn",
    dates: "Dec 22 – Jan 19",
    startMonth: 12,
    startDay: 22,
    endMonth: 1,
    endDay: 19,
    traits: ["Ambitious", "Disciplined", "Responsible", "Patient"],
    strengths: ["Determination", "Wisdom", "Reliability", "Self-control"],
    loveStyle: "Loyal and committed — you build love slowly but it lasts a lifetime.",
    description:
      "Capricorn is ruled by Saturn, the mountain goat climbing steadily toward success. You value tradition, hard work, and lasting achievement.",
  },
  {
    id: "aquarius",
    name: "Aquarius",
    symbol: "♒",
    element: "air",
    quality: "fixed",
    ruler: "Uranus",
    dates: "Jan 20 – Feb 18",
    startMonth: 1,
    startDay: 20,
    endMonth: 2,
    endDay: 18,
    traits: ["Innovative", "Humanitarian", "Independent", "Visionary"],
    strengths: ["Originality", "Intellect", "Progressiveness", "Friendship"],
    loveStyle: "Unconventional and intellectual — you need friendship and shared ideals in love.",
    description:
      "Aquarius is ruled by Uranus, the visionary and rebel. You think ahead of your time and care deeply about humanity.",
  },
  {
    id: "pisces",
    name: "Pisces",
    symbol: "♓",
    element: "water",
    quality: "mutable",
    ruler: "Neptune",
    dates: "Feb 19 – Mar 20",
    startMonth: 2,
    startDay: 19,
    endMonth: 3,
    endDay: 20,
    traits: ["Dreamy", "Compassionate", "Artistic", "Intuitive"],
    strengths: ["Empathy", "Creativity", "Spirituality", "Gentleness"],
    loveStyle: "Romantic and soulful — you merge with your partner and love without boundaries.",
    description:
      "Pisces is ruled by Neptune, the dreamer and mystic. You feel the world's emotions and express yourself through art and compassion.",
  },
];

export function getZodiacFromDate(month: number, day: number): ZodiacInfo {
  for (const sign of ZODIAC_SIGNS) {
    if (sign.startMonth === sign.endMonth) {
      if (month === sign.startMonth && day >= sign.startDay && day <= sign.endDay) {
        return sign;
      }
    } else if (sign.startMonth > sign.endMonth) {
      if (
        (month === sign.startMonth && day >= sign.startDay) ||
        (month === sign.endMonth && day <= sign.endDay)
      ) {
        return sign;
      }
    } else {
      if (
        (month === sign.startMonth && day >= sign.startDay) ||
        (month === sign.endMonth && day <= sign.endDay) ||
        (month > sign.startMonth && month < sign.endMonth)
      ) {
        return sign;
      }
    }
  }
  return ZODIAC_SIGNS[0];
}

export function getZodiacById(id: string): ZodiacInfo | undefined {
  return ZODIAC_SIGNS.find((s) => s.id === id);
}
