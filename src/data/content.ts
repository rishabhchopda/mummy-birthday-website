export interface NavItem {
  id: string;
  label: string;
}

export const SITE_CONTENT = {
  meta: {
    projectTitle: 'A Thousand Reasons',
    websiteHeading: 'Why I Love You, Mummy',
    occasionDate: '2 December 2026',
    recipient: 'Mummy',
  },

  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'memories', label: 'Memories' },
    { id: 'poetry', label: 'Poetry' },
    { id: 'reasons', label: 'Reasons' },
    { id: 'letter', label: 'Letter' },
    { id: 'surprise', label: 'Surprise' },
  ] as NavItem[],

  music: {
    /**
     * Place your favorite soft instrumental MP3 file inside `public/audio/`
     * and update this path (for example: '/audio/mummy-song.mp3').
     * If no audio file is present, the player gently plays a soft built-in
     * ambient music-box melody when toggled on.
     */
    src: '/audio/birthday-melody.mp3',
    title: 'Birthday Melody',
    fallbackNote: 'Soft ambient melody',
  },

  opening: {
    headline: 'A little something, made just for you.',
    recipient: 'For My Mummy',
    buttonLabel: 'Open With Love',
    skipLabel: 'Skip to tribute',
    sealMonogram: 'M',
  },

  hero: {
    eyebrow: 'A Thousand Reasons — Why I Love You, Mummy',
    heading: 'Happy Birthday, Mummy!',
    supportingMessage:
      'To the woman who made my world beautiful, one little moment at a time.',
    date: '2 December 2026',
    portrait: {
      src: '/images/hero-portrait.jpeg',
      alt: 'Mummy smiling warmly in a pastel green and gold-bordered saree',
      caption: 'Grace in every smile',
      isPlaceholder: false,
    },
    scrollLabel: 'Scroll gently through your story',
  },

  memories: {
    eyebrow: 'Chapter I — Captured Moments',
    heading: 'Every Picture Holds a Little Piece of Love',
    supportingText: 'Some moments become memories. Some memories become treasures.',
  },

  poem: {
    eyebrow: 'Chapter II — A Poem for Maa',
    heading: 'If I Could Put My Love Into Words',
    stanzas: [
      [
        'Before I ever knew the weight of the world,',
        'your hands were already holding mine steady,',
        'turning quiet ordinary mornings',
        'into the safest place I would ever know.',
      ],
      [
        'You have carried so much in silence—',
        'the sleepless hours, the unspoken worries,',
        'the thousand small sacrifices made without a sound,',
        'all so my path could feel a little lighter.',
      ],
      [
        'Your strength was never loud.',
        'It lived in your patience on my hardest days,',
        'in the warmth of your voice when I felt lost,',
        'and in a love that never once asked for anything back.',
      ],
      [
        'There are days I grow busy and forget to pause,',
        'days I leave gratitude resting quietly in my heart',
        'instead of speaking it aloud—',
        'yet everything good in me still begins with you.',
      ],
      [
        'No matter how far time carries me forward,',
        'the comfort of your presence remains my home.',
        'Today, and every day after, thank you',
        'for being the grace of my life.',
      ],
    ],
    closing: 'With all my love, your child.',
  },

  unsaid: {
    eyebrow: 'Chapter III — Unspoken Gratitude',
    heading: 'Things I May Not Say Every Day',
    subtitle: 'Tap each keepsake card to open a quiet note from my heart.',
  },

  reasons: {
    eyebrow: 'Chapter IV — A Thousand Reasons',
    heading: 'Little Reasons Why You Are So Special',
    subtitle:
      'There are a thousand reasons, and even that would not be enough. Here are ten I hold closest.',
  },

  letter: {
    eyebrow: 'Chapter V — Written Slowly',
    heading: 'A Letter From My Heart',
    salutation: 'Dear Mummy,',
    paragraphs: [
      "I don't think I will ever have enough words to describe what you mean to me.",
      'There are so many little things you do that I may not notice every day, so many sacrifices you make without asking for anything in return, and so much love that you give without expecting it to be measured.',
      'As I grow older, I understand more and more how lucky I am to have you.',
      "I know I may not always express my feelings. Sometimes I get busy, sometimes I forget to say thank you, and sometimes I don't realize how much you do for me.",
      'But please know that your presence in my life is one of my greatest blessings.',
      'I wish you endless happiness, good health, peace, and all the beautiful moments you deserve.',
      'Happy Birthday, Mummy.',
      'I love you. Always.',
    ],
    signOff: 'With love,',
    signature: 'Your child.',
  },

  celebration: {
    eyebrow: 'Chapter VI — Make a Wish',
    heading: 'Today is all about YOU, Mummy!',
    subtitle:
      'May this year bring you gentle mornings, bright laughter, good health, and every joy you have so generously given to others.',
    buttonLabel: 'Make a Birthday Wish',
    celebratedButtonLabel: 'Wish Made With Love',
    wishRevealedMessage:
      'May every silent prayer in your heart bloom into happiness this year, Mummy. Happy Birthday!',
  },

  surprise: {
    eyebrow: 'The Final Keepsake',
    heading: 'One Last Thing, Mummy...',
    supportingMessage: "There is something I've wanted to tell you.",
    buttonLabel: 'Open Your Surprise',
    letterParagraphs: [
      'If I could choose my mother in every lifetime, in every world, and in every possible story, I would still choose you.',
      'You are my first home, my safest place, and one of the greatest blessings of my life.',
      'I may not always be the best at expressing how much you mean to me, but I hope you never doubt how deeply you are loved.',
      'Thank you for being my Mummy.',
      'Happy Birthday, Maa.',
      'I love you, today, tomorrow, and in every lifetime.',
    ],
    closingLine: 'Forever your child. Forever your biggest admirer.',
  },

  footer: {
    text: 'Made with endless love for Mummy — 2 December 2026',
  },
} as const;
