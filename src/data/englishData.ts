export interface WordOfDay {
  word: string;
  partOfSpeech: string;
  pronunciation: string;
  meaning: string;
  example: string;
  synonyms: string[];
  antonyms: string[];
}

export const DAILY_WORDS: WordOfDay[] = [
  {
    word: 'Persevere',
    partOfSpeech: 'Verb',
    pronunciation: 'per-suh-VEER',
    meaning: 'To keep trying steadily even when a task feels difficult.',
    example: 'If you persevere with algebra every evening, it will become clear and easy.',
    synonyms: ['persist', 'continue', 'endure'],
    antonyms: ['quit', 'abandon', 'surrender'],
  },
  {
    word: 'Diligent',
    partOfSpeech: 'Adjective',
    pronunciation: 'DIL-ih-jent',
    meaning: 'Careful, hardworking, and consistent in completing schoolwork.',
    example: 'Amaka is a diligent student who reviews her Basic Science notes before sleeping.',
    synonyms: ['hardworking', 'attentive', 'dedicated'],
    antonyms: ['lazy', 'careless', 'negligent'],
  },
  {
    word: 'Concise',
    partOfSpeech: 'Adjective',
    pronunciation: 'kun-SYSE',
    meaning: 'Expressing much information clearly in very few words.',
    example: 'Good BECE summary answers are concise and written in your own words.',
    synonyms: ['brief', 'short', 'clear'],
    antonyms: ['wordy', 'lengthy', 'rambling'],
  },
  {
    word: 'Illuminate',
    partOfSpeech: 'Verb',
    pronunciation: 'ih-LOO-mih-nate',
    meaning: 'To light up or make a difficult idea easier to understand.',
    example: 'The worked example helped illuminate how simple interest is calculated.',
    synonyms: ['clarify', 'explain', 'brighten'],
    antonyms: ['confuse', 'darken', 'obscure'],
  },
  {
    word: 'Integrity',
    partOfSpeech: 'Noun',
    pronunciation: 'in-TEG-rih-tee',
    meaning: 'The quality of being honest and having strong moral principles.',
    example: 'Refusing to cheat during examinations shows true integrity.',
    synonyms: ['honesty', 'uprightness', 'character'],
    antonyms: ['dishonesty', 'deceit', 'corruption'],
  },
];

export const SPELLING_LIST = [
  { word: 'Necessary', hint: 'One collar (c), two sleeves (ss) — needed or essential.' },
  { word: 'Accommodation', hint: 'Double c, double m — a place to live or stay.' },
  { word: 'Separate', hint: 'Has “a rat” in the middle — to divide or keep apart.' },
  { word: 'Environment', hint: 'Remember the silent “n” before “m” — our surroundings.' },
  { word: 'Parliament', hint: 'Law-making body — includes “lia” inside.' },
  { word: 'Photosynthesis', hint: 'Photo + synthesis — how green plants make food.' },
  { word: 'Receive', hint: '“i” before “e” except after “c”.' },
  { word: 'Independent', hint: 'Ends with “-ent”, not “-ant”.' },
];

export const COMPREHENSION_PASSAGES = [
  {
    id: 'comp-1',
    title: 'The Quiet Hour in Enugu',
    level: 'JSS 1–2',
    passage:
      'Every afternoon after helping his mother arrange the provision shop, Chinedu set an alarm for 5:00 PM. For thirty focused minutes, he placed his phone in the sitting room and sat by the window with his Mathematics workbook. At first, fractions seemed confusing and slow. Yet week by week, the quiet hour transformed his fear into confidence. When third-term results were released, Chinedu’s teacher smiled and wrote: “Steady effort always beats rushing at the last minute.”',
    questions: [
      {
        q: 'Why did Chinedu put his phone in the sitting room?',
        a: 'To avoid distractions so he could focus completely on his studies.',
      },
      {
        q: 'What lesson did the teacher highlight in Chinedu’s report?',
        a: 'Steady, consistent effort produces better results than last-minute cramming.',
      },
    ],
  },
];

export const ORAL_ENGLISH_PAIRS = [
  { pair: 'ship / sheep', focus: 'Short /ɪ/ vs Long /iː/', tip: 'Keep “ship” quick and relaxed; stretch “sheep” slightly.' },
  { pair: 'live / leave', focus: 'Short /ɪ/ vs Long /iː/', tip: '“We live in Ibadan” vs “We leave at seven.”' },
  { pair: 'cut / cart', focus: 'Central /ʌ/ vs Open /ɑː/', tip: 'Open your jaw wider for the longer “cart”.' },
  { pair: 'three / tree', focus: 'Dental /θ/ vs Stop /t/', tip: 'Place tongue lightly between teeth for “three”.' },
];
