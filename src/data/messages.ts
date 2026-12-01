export interface UnsaidMessage {
  id: number;
  label: string;
  message: string;
}

export interface SpecialReason {
  id: number;
  title: string;
  detail: string;
}

export const UNSAID_MESSAGES: UnsaidMessage[] = [
  {
    id: 1,
    label: 'Note I',
    message: 'Thank you for always believing in me.',
  },
  {
    id: 2,
    label: 'Note II',
    message: 'Thank you for loving me even on my difficult days.',
  },
  {
    id: 3,
    label: 'Note III',
    message: "I'm sorry for the times I couldn't understand your feelings.",
  },
  {
    id: 4,
    label: 'Note IV',
    message: 'I hope I make you proud.',
  },
  {
    id: 5,
    label: 'Note V',
    message: 'Your happiness means more to me than you know.',
  },
  {
    id: 6,
    label: 'Note VI',
    message: "No matter how old I grow, I'll always need you.",
  },
  {
    id: 7,
    label: 'Note VII',
    message: 'You deserve every beautiful thing this world has to offer.',
  },
  {
    id: 8,
    label: 'Note VIII',
    message: 'I may not say it every day, but I love you more than words can explain.',
  },
];

export const SPECIAL_REASONS: SpecialReason[] = [
  {
    id: 1,
    title: 'Your kindness.',
    detail:
      'The gentle way you care for everyone around you, often before anyone even asks.',
  },
  {
    id: 2,
    title: 'Your patience.',
    detail:
      'How you listen with grace and stay calm even when things feel overwhelming.',
  },
  {
    id: 3,
    title: 'Your strength.',
    detail:
      'A quiet, steady resilience that has carried our family through every season.',
  },
  {
    id: 4,
    title: 'Your beautiful smile.',
    detail:
      'The warmth in your smile has a way of brightening an entire room in an instant.',
  },
  {
    id: 5,
    title: 'Your unconditional love.',
    detail:
      'A love without conditions, measurements, or limits—constant through every chapter.',
  },
  {
    id: 6,
    title: 'Your ability to make everything feel like home.',
    detail:
      'Wherever you are, there is comfort, warmth, and the feeling of being truly safe.',
  },
  {
    id: 7,
    title: 'Your sacrifices.',
    detail:
      'All the quiet things you gave up or carried silently so our lives could be easier.',
  },
  {
    id: 8,
    title: 'Your encouragement.',
    detail:
      'Your faith in me has always given me the courage to keep going and try again.',
  },
  {
    id: 9,
    title: 'Your comforting presence.',
    detail:
      'Just knowing you are near makes even the hardest days feel lighter.',
  },
  {
    id: 10,
    title: 'Simply being you.',
    detail:
      'Every small habit, every warm word, and every part of the wonderful woman you are.',
  },
];
