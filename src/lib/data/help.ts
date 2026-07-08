export interface HelpReading {
  icon: string;
  title: string;
  href: string;
  description: string;
  benefit: string;
  cta: string;
}

export const HELP_READINGS: HelpReading[] = [
  {
    icon: "🔮",
    title: "Tarot Reading",
    href: "/tarot",
    description:
      "Ask a question, shuffle, and draw your cards from the deck: a single Yes/No card, the classic Past · Present · Future spread, a love spread, or your daily card. The reading interprets the exact cards you drew (upright or reversed) in the context of your question.",
    benefit: "It turns a vague worry into a clear, reflective story and a next step.",
    cta: "Start tarot reading",
  },
  {
    icon: "☽",
    title: "Astrology Reading",
    href: "/astrology",
    description:
      "Enter your birth details for a personal reading focused on your personality, love, career, or the year ahead. We calculate your sun sign and weave in your birth information.",
    benefit: "It offers language for your strengths, patterns and the season you're moving through.",
    cta: "Start astrology reading",
  },
  {
    icon: "☉",
    title: "Daily Horoscope",
    href: "/horoscope",
    description:
      "Pick your zodiac sign for today's forecast: love, career, mood and a lucky number. It stays the same all day, like a real daily horoscope.",
    benefit: "A small, grounding moment to start your morning with intention.",
    cta: "Start daily horoscope",
  },
  {
    icon: "7",
    title: "Numerology",
    href: "/numerology",
    description:
      "From your name and birth date we calculate your core numbers (Life Path, Expression, Soul Urge, Personality, Birthday and your Personal Year) and explain what each one means.",
    benefit: "A structured portrait of your character and the themes of your year.",
    cta: "Start numerology",
  },
  {
    icon: "∞",
    title: "Numerology Compatibility",
    href: "/numerology/compatibility",
    description:
      "Compare two Life Path numbers to see where you naturally harmonise and where you can grow together.",
    benefit: "A kind, balanced look at any connection, whether romantic, family or friendship.",
    cta: "Start numerology compatibility",
  },
  {
    icon: "☁",
    title: "Dream Interpretation",
    href: "/dreams",
    description:
      "Describe a dream and receive an interpretation of its key symbols and what they might reflect about your waking life.",
    benefit: "It gives shape to the things your mind is processing while you sleep.",
    cta: "Start dream interpretation",
  },
  {
    icon: "♡",
    title: "Love Compatibility",
    href: "/compatibility",
    description:
      "Enter two birth dates for an astrological reading on how your signs connect: your strengths, your friction points and your potential.",
    benefit: "A warm, even-handed take on your relationship's dynamics.",
    cta: "Start love compatibility",
  },
  {
    icon: "✴",
    title: "Angel Numbers",
    href: "/angel-numbers",
    description:
      "Keep seeing 111, 222 or 1111? Enter the number you notice and discover the message behind it.",
    benefit: "A moment of reassurance and meaning in the patterns you're drawn to.",
    cta: "Start angel numbers",
  },
  {
    icon: "✦",
    title: "Find Your Psychic",
    href: "/find-reader",
    description:
      "Answer a few quick questions and we'll point you toward the kind of advisor best suited to you.",
    benefit: "When you want a real, two-way conversation, it connects you with a live psychic.",
    cta: "Start find your psychic",
  },
];
