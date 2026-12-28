export interface LibraryResource {
  id: string;
  title: string;
  category:
    | 'Revision Material'
    | 'Reading Passage'
    | 'Recommended Book'
    | 'Study Guide'
    | 'General Knowledge'
    | 'Teacher Guide PDF';
  classLevel: 'JSS 1' | 'JSS 2' | 'JSS 3' | 'All JSS';
  subject: string;
  readMinutes: number;
  summary: string;
  content: string;
  pdfUrl?: string;
  fileLabel?: string;
}

export const TEACHER_GUIDE_PDFS: LibraryResource[] = [
  {
    id: 'tg-ngm-jss1',
    title: 'New General Mathematics (NGM) JSS 1 — Teacher’s Guide & Scheme of Work',
    category: 'Teacher Guide PDF',
    classLevel: 'JSS 1',
    subject: 'Mathematics',
    readMinutes: 15,
    summary: 'Complete NERDC-aligned JSS 1 First, Second & Third Term Scheme of Work, Chapters 1–24 lesson guides, revision tests, and workbook marking keys.',
    content:
      'Use this official PDF reference alongside SmartStudy’s JSS 1 Mathematics lessons. It maps all 24 chapters across Term 1 (Number Systems, Large Numbers, Factors & Multiples, Fractions 1, Symbols 1, Solids 1, Algebraic Grouping, Angles 1), Term 2 (Decimals, Word Problems, Plane Shapes, Directed Numbers, Perimeter, Area, Brackets, Volume), and Term 3 (Statistics 1–3, Simple Equations, Parallel Lines & Triangles, Constructions, Estimation & Approximation, Base Two Arithmetic).',
    pdfUrl: '/assets/aistudio/9781447978329_ngm_mat_fm1_tg_eng_ng_screen_8d66af4a.pdf',
    fileLabel: 'NGM JSS 1 Teacher’s Guide (192 pages)',
  },
  {
    id: 'tg-ncm-jss1',
    title: 'New Concept Mathematics JSS 1 — Teacher’s Guide',
    category: 'Teacher Guide PDF',
    classLevel: 'JSS 1',
    subject: 'Mathematics',
    readMinutes: 12,
    summary: 'LearnAfrica JSS 1 Mathematics Teacher’s Guide covering 23 chapters with teaching objectives, activities, and exercise guidance.',
    content:
      'This PDF companion covers Chapters 1–23 of New Concept Mathematics for JSS 1: Numerals, Fractions, Decimals & Percentages, Factors & Multiples, Number Bases, Basic Operations, Integers, Estimation, Binary Operations, Symbols, Algebra, Simple Equations, Plane Shapes, Perimeter, Area, Solids, Volume, Construction, Angles, Statistics, and Averages.',
    pdfUrl: '/assets/aistudio/NEW-CONCEPT-MATHEMATICS-JSS-1-TG-FINAL_4bffbec4.pdf',
    fileLabel: 'New Concept Maths JSS 1 TG (56 pages)',
  },
  {
    id: 'tg-nce-jss1',
    title: 'New Concept English JSS 1 — Teacher’s Guide',
    category: 'Teacher Guide PDF',
    classLevel: 'JSS 1',
    subject: 'English Language',
    readMinutes: 12,
    summary: 'LearnAfrica JSS 1 English Teacher’s Guide covering Units 1–19: Oral English, comprehension, vocabulary, grammar, composition, and literature.',
    content:
      'This PDF guide covers all 19 units of New Concept English Book 1, organised across Term 1 (Units 1–6: vowels/consonants, nouns, pronouns, verbs, informal letters, prose), Term 2 (Units 7–13: adjectives, adverbs, prepositions, conjunctions, formal letters, debates, poetry), and Term 3 (Units 14–19: diphthongs, consonant clusters, verb tenses, active/passive voice, reported speech, punctuation, phrases/clauses, drama).',
    pdfUrl: '/assets/aistudio/N-C-English-TG-JS1-FINAL_a74f3650.pdf',
    fileLabel: 'New Concept English JSS 1 TG (72 pages)',
  },
];

export const LIBRARY_RESOURCES: LibraryResource[] = [
  ...TEACHER_GUIDE_PDFS,
  {
    id: 'lib-1',
    title: 'How to Build a Daily 45-Minute Reading Habit',
    category: 'Study Guide',
    classLevel: 'All JSS',
    subject: 'Study Skills',
    readMinutes: 4,
    summary: 'Practical tips for beating procrastination and enjoying daily study without burning out.',
    content:
      'Start small: commit to just 20 focused minutes before increasing to 45. Choose the same time every day—for example 5:00 PM right after rest and homework. Keep water nearby, silence phone notifications, and finish by writing two things you understood today.',
  },
  {
    id: 'lib-2',
    title: 'JSS 1–3 Essential Mathematics Quick Sheet',
    category: 'Revision Material',
    classLevel: 'All JSS',
    subject: 'Mathematics',
    readMinutes: 6,
    summary: 'High-value reminders for fractions, ratios, linear equations, Pythagoras, and simple interest.',
    content:
      'Key rules to keep sharp: (1) Always find LCM before adding/subtracting fractions. (2) Keep equations balanced on both sides. (3) Check every word problem for units (cm, m, ₦, %). (4) Show every calculation step clearly so you earn method marks in exams.',
  },
  {
    id: 'lib-3',
    title: 'The Power of Curiosity (Reading Passage)',
    category: 'Reading Passage',
    classLevel: 'JSS 2',
    subject: 'English Language',
    readMinutes: 5,
    summary: 'Short inspirational passage followed by reflection thoughts on asking questions in class.',
    content:
      'Many students stay silent during lessons because they worry friends might laugh. Yet every scientist, engineer, and doctor started by asking simple questions like “Why?” and “How does this work?” The moment you ask a question politely, you help yourself and three other classmates who were wondering the exact same thing.',
  },
  {
    id: 'lib-4',
    title: 'Recommended Nigerian Literature for JSS',
    category: 'Recommended Book',
    classLevel: 'All JSS',
    subject: 'English Language',
    readMinutes: 3,
    summary: 'Curated list of classic, age-appropriate novels and plays loved in Nigerian secondary schools.',
    content:
      'Suggested reading list (check your school library or approved bookstores): The Bottled Leopard (Chukwuemeka Ike), Sugar Girl (Kola Onadipe), Eze Goes to School (Onuora Nzekwu & Michael Crowder), Chike and the River (Chinua Achebe), and selected short stories by Nigerian authors.',
  },
  {
    id: 'lib-5',
    title: 'BECE Preparation Checklist for JSS 3',
    category: 'Study Guide',
    classLevel: 'JSS 3',
    subject: 'Exam Prep',
    readMinutes: 5,
    summary: 'Step-by-step countdown plan covering revision, mock exams, rest, and exam-hall confidence.',
    content:
      '12 weeks out: list weak topics across core subjects. 8 weeks out: complete 2 timed mock exams per week and review every wrong answer. 4 weeks out: focus on summary writing, formulae, diagrams, and neat presentation. Night before: sleep 8 hours, pack blue pens, ruler, pencil, and math set.',
  },
  {
    id: 'lib-6',
    title: 'Nigeria’s Rivers, Zones & Natural Resources',
    category: 'General Knowledge',
    classLevel: 'All JSS',
    subject: 'Social Studies',
    readMinutes: 4,
    summary: 'Concise overview of Nigeria’s six geopolitical zones, major rivers, and agricultural strengths.',
    content:
      'Nigeria has 36 states plus the FCT Abuja, grouped into six geopolitical zones: North-Central, North-East, North-West, South-East, South-South, and South-West. The Niger and Benue rivers meet at Lokoja, forming a fertile confluence supporting farming and trade.',
  },
];
