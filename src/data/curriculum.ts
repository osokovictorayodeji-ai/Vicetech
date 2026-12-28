import type { ClassLevel, CurriculumTopicItem, SubjectDefinition, Term } from '../types';

export const SUBJECTS: SubjectDefinition[] = [
  {
    id: 'mathematics',
    name: 'Mathematics',
    shortName: 'Maths',
    category: 'Core',
    color: '#0F3A73',
    bgTint: '#EBF2FC',
    description: 'Numbers, algebra, geometry, mensuration, statistics, and problem solving.',
    iconName: 'Calculator',
  },
  {
    id: 'english',
    name: 'English Language',
    shortName: 'English',
    category: 'Core',
    color: '#0284C7',
    bgTint: '#E0F2FE',
    description: 'Grammar, comprehension, essay and letter writing, vocabulary, and oral English.',
    iconName: 'BookOpen',
  },
  {
    id: 'basic-science',
    name: 'Basic Science',
    shortName: 'Basic Science',
    category: 'Science & Tech',
    color: '#15803D',
    bgTint: '#DCFCE7',
    description: 'Living things, energy, matter, environment, force, and scientific inquiry.',
    iconName: 'FlaskConical',
  },
  {
    id: 'basic-technology',
    name: 'Basic Technology',
    shortName: 'Basic Tech',
    category: 'Science & Tech',
    color: '#C2410C',
    bgTint: '#FFEDD5',
    description: 'Technical drawing, materials, simple machines, electricity, and workshop safety.',
    iconName: 'Wrench',
  },
  {
    id: 'computer-studies',
    name: 'Computer Studies / Digital Literacy',
    shortName: 'ICT / Computer',
    category: 'Science & Tech',
    color: '#0369A1',
    bgTint: '#E0F2FE',
    description: 'Hardware, software, internet safety, word processing, spreadsheets, and logic.',
    iconName: 'Monitor',
  },
  {
    id: 'social-studies',
    name: 'Social Studies',
    shortName: 'Social Studies',
    category: 'Humanities & Values',
    color: '#1E40AF',
    bgTint: '#DBEAFE',
    description: 'Family, culture, Nigerian society, citizenship, peace, and social issues.',
    iconName: 'Users',
  },
  {
    id: 'civic-education',
    name: 'Civic Education',
    shortName: 'Civic Ed',
    category: 'Humanities & Values',
    color: '#0F766E',
    bgTint: '#CCFBF1',
    description: 'Values, national consciousness, democracy, rule of law, and citizens’ rights.',
    iconName: 'Scale',
  },
  {
    id: 'security-education',
    name: 'Security Education',
    shortName: 'Security Ed',
    category: 'Humanities & Values',
    color: '#334155',
    bgTint: '#E2E8F0',
    description: 'Personal safety, crime prevention, emergency response, and community security.',
    iconName: 'Shield',
    optionalNote: 'Where applicable',
  },
  {
    id: 'crs',
    name: 'Christian Religious Studies (CRS)',
    shortName: 'CRS',
    category: 'Humanities & Values',
    color: '#4338CA',
    bgTint: '#E0E7FF',
    description: 'Creation, moral teachings, obedience, faith, and life lessons from the Bible.',
    iconName: 'HeartHandshake',
  },
  {
    id: 'irs',
    name: 'Islamic Religious Studies (IRS)',
    shortName: 'IRS',
    category: 'Humanities & Values',
    color: '#047857',
    bgTint: '#D1FAE5',
    description: 'Pillars of Islam, moral conduct, Quranic guidance, and prophetic history.',
    iconName: 'Moon',
    optionalNote: 'Where applicable',
  },
  {
    id: 'business-studies',
    name: 'Business Studies',
    shortName: 'Business Studies',
    category: 'Business & Vocational',
    color: '#B45309',
    bgTint: '#FEF3C7',
    description: 'Office practice, commerce, bookkeeping, entrepreneurship, and keyboarding.',
    iconName: 'Briefcase',
  },
  {
    id: 'agricultural-science',
    name: 'Agricultural Science',
    shortName: 'Agric Science',
    category: 'Business & Vocational',
    color: '#166534',
    bgTint: '#DCFCE7',
    description: 'Crop production, soil science, farm tools, livestock care, and agribusiness.',
    iconName: 'Sprout',
  },
  {
    id: 'home-economics',
    name: 'Home Economics',
    shortName: 'Home Economics',
    category: 'Business & Vocational',
    color: '#BE185D',
    bgTint: '#FCE7F3',
    description: 'Food and nutrition, clothing, personal hygiene, family living, and home care.',
    iconName: 'Home',
  },
  {
    id: 'phe',
    name: 'Physical and Health Education',
    shortName: 'PHE',
    category: 'Business & Vocational',
    color: '#EA580C',
    bgTint: '#FFEDD5',
    description: 'Fitness, athletics, sports rules, first aid, nutrition, and disease prevention.',
    iconName: 'Activity',
  },
  {
    id: 'cca',
    name: 'Cultural and Creative Arts',
    shortName: 'CCA',
    category: 'Languages & Arts',
    color: '#9333EA',
    bgTint: '#F3E8FF',
    description: 'Drawing, crafts, music, drama, dance, and Nigerian cultural heritage.',
    iconName: 'Palette',
  },
  {
    id: 'french',
    name: 'French',
    shortName: 'French',
    category: 'Languages & Arts',
    color: '#1D4ED8',
    bgTint: '#DBEAFE',
    description: 'Greetings, everyday expressions, numbers, grammar, and simple conversations.',
    iconName: 'Globe',
  },
  {
    id: 'nigerian-languages',
    name: 'Nigerian Languages (Yoruba, Igbo, Hausa)',
    shortName: 'Nigerian Lang.',
    category: 'Languages & Arts',
    color: '#9A3412',
    bgTint: '#FFEDD5',
    description: 'Alphabets, greetings, proverbs, reading, and culture in Yoruba, Igbo, or Hausa.',
    iconName: 'MessageCircle',
    optionalNote: 'Yoruba · Igbo · Hausa',
  },
];

// Core detailed lessons organized strictly by Class Level & Term (Nigerian Basic Education Curriculum)
const CORE_DETAILED_TOPICS: CurriculumTopicItem[] = [
  // ===================== JSS 1 =====================
  {
    id: 'jss1-math-t1-whole',
    subjectId: 'mathematics',
    classLevel: 'JSS 1',
    term: 'First Term',
    title: 'Development of Number Systems, Large Numbers & Place Value',
    summary: 'Early counting systems, Roman and Hindu-Arabic numerals, SI units, and reading/writing numbers in millions, billions, and trillions.',
    objectives: [
      'Convert between common Roman numerals and Hindu-Arabic numerals.',
      'State the place value of every digit in whole numbers and decimals.',
      'Read, write, and group large numbers in millions, billions, and trillions.',
      'Apply basic SI units of length (m), mass (kg), capacity (l), time (s), and Naira/kobo.',
    ],
    definitions: [
      { term: 'Place Value', meaning: 'The value of a digit based on its position in a number (units, tens, hundreds, thousands, millions, billions).' },
      { term: 'Numeral', meaning: 'A symbol or group of symbols used to represent a number (e.g., XIV or 14).' },
      { term: 'SI System', meaning: 'The International System of Units used worldwide: metre (m), kilogram (kg), litre (l), and second (s).' },
    ],
    formulas: [
      { name: 'SI Length Conversions', expression: '1 km = 1,000 m · 1 m = 100 cm · 1 cm = 10 mm' },
      { name: 'SI Mass & Capacity', expression: '1 t = 1,000 kg · 1 kg = 1,000 g · 1 l = 1,000 ml' },
      { name: 'Nigerian Currency', expression: '₦1 = 100 kobo' },
    ],
    explanation:
      'Long before modern digits (0–9), people recorded counts using pebbles, tallies, Egyptian symbols, and Roman numerals (I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1,000). Today, the Hindu-Arabic base-ten system uses zero as a placeholder so each column is 10 times greater than the column to its right. We group digits in threes from the decimal point to read large figures like populations or national budgets. Note: standard modern (American) billion = 1,000,000,000 (9 zeros), and trillion = 1,000,000,000,000 (12 zeros).',
    workedExamples: [
      {
        question: 'State the value of 7 in 4,307,520 and write 194 in Roman numerals.',
        steps: [
          'Group 4,307,520 in threes from the right: 4 (millions), 307 (thousands), 520 (units).',
          'The digit 7 sits in the thousands column, so its value is 7,000.',
          'Break 194 into parts: 100 (C) + 90 (XC) + 4 (IV) = CXCIV.',
        ],
        answer: 'Value of 7 = 7,000; 194 in Roman numerals = CXCIV.',
      },
      {
        question: 'Express 5,300 ml in litres and 1.42 m in centimetres.',
        steps: [
          'Since 1 litre = 1,000 ml, divide 5,300 by 1,000 → 5.3 l.',
          'Since 1 m = 100 cm, multiply 1.42 by 100 → 142 cm.',
        ],
        answer: '5.3 litres and 142 cm.',
      },
    ],
    classwork: ['Write 6,045,190 in words.', 'Convert LXXIV to Hindu-Arabic numerals.'],
    homework: ['Express “2.65 trillion” in digits.', 'Add 2.82 tonnes and 893 kg, giving your answer in tonnes.'],
    revisionQuestions: ['What is the difference between natural numbers and whole numbers?', 'Convert 3 km 29 m to metres.'],
  },
  {
    id: 'jss1-math-t1-factors',
    subjectId: 'mathematics',
    classLevel: 'JSS 1',
    term: 'First Term',
    title: 'Factors, Multiples, Prime Numbers, HCF & LCM',
    summary: 'Finding prime factors in index form and solving problems using Highest Common Factor (HCF) and Lowest Common Multiple (LCM).',
    objectives: [
      'Distinguish between prime numbers and composite numbers.',
      'Express any whole number as a product of its prime factors in index form.',
      'Find the HCF and LCM of two or three whole numbers.',
    ],
    definitions: [
      { term: 'Factor', meaning: 'A whole number that divides another whole number exactly without a remainder.' },
      { term: 'Prime Number', meaning: 'A whole number greater than 1 with exactly two factors: 1 and itself (e.g., 2, 3, 5, 7, 11).' },
      { term: 'Composite Number', meaning: 'A whole number greater than 1 that has more than two factors (e.g., 4, 6, 9, 12).' },
      { term: 'HCF & LCM', meaning: 'HCF is the largest factor shared by given numbers; LCM is the smallest positive multiple they share.' },
    ],
    explanation:
      'Use the Sieve of Eratosthenes on a 1–100 grid to spot prime numbers (remember: 1 is neither prime nor composite, and 2 is the only even prime number). Break composite numbers into prime factors using repeated division and write repeated factors with indices, e.g., 2 × 2 × 3 = 2² × 3. For HCF, multiply only the common prime factors with the lowest powers. For LCM, multiply every prime factor appearing using its highest power.',
    workedExamples: [
      {
        question: 'Express 144 in prime index form and find the HCF and LCM of 24 and 36.',
        steps: [
          'Divide 144 repeatedly: 144 = 2 × 72 = 2 × 2 × 36 = 2⁴ × 3².',
          'Prime factors: 24 = 2³ × 3¹ and 36 = 2² × 3².',
          'HCF takes lowest powers of common primes: 2² × 3¹ = 12.',
          'LCM takes highest powers of all primes: 2³ × 3² = 72.',
        ],
        answer: '144 = 2⁴ × 3²; HCF = 12; LCM = 72.',
      },
    ],
    classwork: ['List all prime numbers between 30 and 50.', 'Find all factors of 36.'],
    homework: ['Express 140 as a product of prime factors.', 'Find the LCM of 6, 8, and 14.'],
    revisionQuestions: ['Why is 2 the only even prime number?', 'Find the HCF of 32, 40, and 56.'],
  },
  {
    id: 'jss1-math-t1-fractions1',
    subjectId: 'mathematics',
    classLevel: 'JSS 1',
    term: 'First Term',
    title: 'Fractions 1: Equivalent Fractions, Ordering & Percentages',
    summary: 'Mixed numbers, improper fractions, lowest terms, ordering fractions, basic fraction operations, and introduction to percentages.',
    objectives: [
      'Convert between mixed numbers and improper fractions.',
      'Reduce fractions to their lowest terms and identify equivalent fractions.',
      'Arrange fractions in ascending or descending order.',
      'Express one quantity as a fraction or percentage of another.',
    ],
    definitions: [
      { term: 'Proper / Improper Fraction', meaning: 'Proper fractions have numerator < denominator; improper fractions have numerator ≥ denominator.' },
      { term: 'Equivalent Fractions', meaning: 'Different fractions representing the same part of a whole (e.g., 1/2 = 3/6 = 5/10).' },
      { term: 'Percentage (%)', meaning: 'A fraction with a denominator of 100 (“per cent” means out of one hundred).' },
    ],
    formulas: [
      { name: 'Fraction to Percentage', expression: '(Numerator ÷ Denominator) × 100%' },
      { name: 'Quantity as Percentage', expression: '(Part ÷ Whole in same unit) × 100%' },
    ],
    explanation:
      'To simplify a fraction, divide both numerator and denominator by their HCF. To compare or add fractions with different denominators, rewrite them with a common denominator (the LCM). Always ensure two quantities share the exact same unit (e.g., convert 1 hour to 60 minutes) before writing one as a fraction or percentage of the other.',
    workedExamples: [
      {
        question: 'Express 250 ml as a percentage of 2 litres.',
        steps: [
          'Convert 2 litres to millilitres: 2 × 1,000 = 2,000 ml.',
          'Write as a fraction: 250 / 2,000 = 1 / 8.',
          'Multiply by 100%: (1/8) × 100% = 12.5%.',
        ],
        answer: '12.5% (or 12½%)',
      },
    ],
    classwork: ['Convert 5 1/7 to an improper fraction.', 'Reduce 30/48 to its lowest terms.'],
    homework: ['Arrange in ascending order: 3/8, 5/12, 1/3.', 'A trader has 80 oranges and sells 36. What percentage remains?'],
    revisionQuestions: ['Convert 4/25 to a percentage.', 'Simplify 5/6 + 3/4.'],
    diagram: 'fractions',
  },
  {
    id: 'jss1-math-t1-symbols1',
    subjectId: 'mathematics',
    classLevel: 'JSS 1',
    term: 'First Term',
    title: 'Use of Symbols 1 & Algebraic Grouping',
    summary: 'Open and closed sentences, using letters for unknown numbers, coefficients, and grouping like and unlike terms.',
    objectives: [
      'Solve open sentences and replace blank boxes with letters.',
      'Identify positive and negative coefficients of algebraic terms.',
      'Collect and simplify like terms accurately.',
    ],
    definitions: [
      { term: 'Open Sentence', meaning: 'A number sentence with an unknown that may be true or false (e.g., x + 5 = 12).' },
      { term: 'Coefficient', meaning: 'The numerical factor multiplying a letter (e.g., in −5a, the coefficient of a is −5).' },
      { term: 'Like Terms', meaning: 'Terms that carry the exact same letter part (e.g., 7x and −3x are like; 7x and 3y are unlike).' },
    ],
    explanation:
      'Algebra is generalised arithmetic—we use letters like x, y, a, or n to stand for unknown numbers. You can only add or subtract like terms (3 apples + 2 apples = 5 apples), never unlike terms (5c + 4d cannot be combined into one term). When grouping terms, keep the sign directly in front of each term attached to it!',
    workedExamples: [
      {
        question: 'Simplify 7a + 12b − 3a − 7b.',
        steps: [
          'Group the a terms together: 7a − 3a = 4a.',
          'Group the b terms together: +12b − 7b = +5b.',
          'Combine the simplified like terms.',
        ],
        answer: '4a + 5b',
      },
    ],
    classwork: ['Find y if 13 = y − 9.', 'Simplify 12m − 19m + 10m.'],
    homework: ['Simplify 3x + 10y − 2x − 4y.', 'Write “6 less than a number m” as an algebraic expression.'],
    revisionQuestions: ['State the coefficient of x in (2/3)x.', 'Can 8p + 3q be simplified further? Why?'],
  },
  {
    id: 'jss1-math-t1-solids1',
    subjectId: 'mathematics',
    classLevel: 'JSS 1',
    term: 'First Term',
    title: 'Solids 1: Properties of 3D Shapes & Nets',
    summary: 'Identifying cubes, cuboids, cylinders, prisms, cones, pyramids, and spheres by their faces, edges, vertices, skeleton views, and nets.',
    objectives: [
      'Name everyday objects matching standard geometric solids.',
      'Count faces, edges, and vertices of common 3D shapes.',
      'Recognise flat nets that fold into cubes, cuboids, cylinders, prisms, and pyramids.',
    ],
    definitions: [
      { term: 'Face', meaning: 'A flat or curved outer surface of a three-dimensional solid.' },
      { term: 'Edge', meaning: 'A straight or curved line where two faces meet.' },
      { term: 'Vertex (pl. Vertices)', meaning: 'A corner point where edges meet on a solid.' },
      { term: 'Net', meaning: 'A flat 2D pattern that folds along lines to form a closed 3D solid.' },
    ],
    explanation:
      'Three-dimensional shapes have length, breadth, and height. Cubes and cuboids each have 6 faces, 12 edges, and 8 vertices (every face of a cube is a square; cuboid faces are rectangles). A cylinder has 2 flat circular faces, 1 curved surface, 2 curved edges, and 0 vertices. A sphere has 1 curved surface and no edges or vertices. A square-based pyramid has 5 faces, 8 edges, and 5 vertices.',
    workedExamples: [
      {
        question: 'A wire frame is made in the shape of a cuboid measuring 10 cm by 8 cm by 6 cm. Find the total length of wire needed.',
        steps: [
          'A cuboid has 12 edges: 4 lengths, 4 breadths, and 4 heights.',
          'Total length = 4(10 + 8 + 6) = 4 × 24.',
        ],
        answer: '96 cm',
      },
    ],
    classwork: ['Name two everyday objects shaped like a cylinder and two shaped like a sphere.'],
    homework: ['State the number of faces, edges, and vertices of a triangular prism.', 'If 72 cm of wire forms a cube frame, find one edge length.'],
    revisionQuestions: ['Which solid has exactly 1 vertex and 1 flat circular face?', 'What shapes make up the net of a cylinder?'],
  },
  {
    id: 'jss1-math-t1-angles1',
    subjectId: 'mathematics',
    classLevel: 'JSS 1',
    term: 'First Term',
    title: 'Angles 1: Rotation & Measurement',
    summary: 'Understanding angles as amounts of turn (including clock faces), classifying angle types, and measuring/drawing angles with a protractor.',
    objectives: [
      'Describe angles in terms of full revolutions (360°) and clock-face turns.',
      'Name angles using three capital letters with the vertex in the middle.',
      'Classify acute, right, obtuse, straight, and reflex angles.',
      'Measure and draw given angles accurately using a protractor.',
    ],
    definitions: [
      { term: 'Acute / Right / Obtuse', meaning: 'Acute is between 0° and 90°; Right is exactly 90°; Obtuse is between 90° and 180°.' },
      { term: 'Straight / Reflex', meaning: 'Straight angle is 180° (half turn); Reflex angle is between 180° and 360°.' },
      { term: 'Revolution', meaning: 'One complete circular turn measuring 360°.' },
    ],
    formulas: [
      { name: 'Clock Hour Spacing', expression: '360° ÷ 12 = 30° per hour mark' },
      { name: 'Clock Minute Spacing', expression: '360° ÷ 60 = 6° per minute mark' },
    ],
    explanation:
      'An angle measures the amount of turn between two rays meeting at a vertex. Always put the vertex letter in the middle when naming an angle (e.g., ∠ABC has vertex B). When using a protractor, place the centre cross exactly on the vertex, align the baseline along one arm, and read from the 0° scale on that side.',
    workedExamples: [
      {
        question: 'Find the obtuse angle between the hour and minute hands of a clock at 8 o’clock.',
        steps: [
          'At 8 o’clock, the minute hand points to 12 and the hour hand points to 8.',
          'The smaller gap between 8 and 12 is 4 hour spaces.',
          '4 × 30° = 120° (which is obtuse).',
        ],
        answer: '120°',
      },
    ],
    classwork: ['How many degrees are in 1/8 of a full revolution?', 'Classify angles of 42°, 90°, 135°, and 215°.'],
    homework: ['If an obtuse angle measures 125°, find the reflex angle around the same vertex.'],
    revisionQuestions: ['What angle does the minute hand turn between 9:00 a.m. and 9:20 a.m.?'],
    diagram: 'angles',
  },
  {
    id: 'jss1-math-t2-fractions',
    subjectId: 'mathematics',
    classLevel: 'JSS 1',
    term: 'Second Term',
    title: 'Fractions 2: Decimals, Operations & Percentages',
    summary: 'Adding, subtracting, multiplying, and dividing decimals, powers of 10, terminating/recurring decimals, and fraction-decimal-percentage conversions.',
    objectives: [
      'Perform addition, subtraction, multiplication, and division on decimals accurately.',
      'Multiply and divide decimal numbers by powers of 10 (10, 100, 1,000).',
      'Convert fractions to terminating or recurring decimals and percentages.',
      'Apply BODMAS to mixed operations involving fractions and decimals.',
    ],
    definitions: [
      { term: 'Terminating Decimal', meaning: 'A decimal that ends after a fixed number of digits (e.g., 3/4 = 0.75).' },
      { term: 'Recurring Decimal', meaning: 'A decimal whose digits repeat endlessly in a pattern (e.g., 1/3 = 0.333… = 0.3̇).' },
      { term: 'BODMAS', meaning: 'Order of operations: Brackets, Of, Division, Multiplication, Addition, Subtraction.' },
    ],
    formulas: [
      { name: 'Decimal to Fraction', expression: 'Write over 10, 100, or 1,000 and reduce to lowest terms' },
      { name: 'Decimal to Percentage', expression: 'Multiply by 100 (shift digits 2 places left)' },
    ],
    explanation:
      'When adding or subtracting decimals, line up the decimal points vertically before computing. When multiplying decimals, multiply as whole numbers first, then count total decimal places in the question to place the point in the answer. When dividing by a decimal, multiply both divisor and dividend by 10, 100, or 1,000 to make the divisor a whole number first.',
    workedExamples: [
      {
        question: 'Calculate 1.2 ÷ 0.04 and convert 13/25 to a decimal and percentage.',
        steps: [
          'Multiply both by 100 to clear the decimal in the divisor: 120 ÷ 4 = 30.',
          'For 13/25, multiply numerator and denominator by 4: 52/100 = 0.52 = 52%.',
        ],
        answer: '30; 0.52 (52%)',
      },
    ],
    classwork: ['Compute 0.017 × 100 and 23.8 ÷ 100.', 'Express 0.85 as a fraction in lowest terms.'],
    homework: ['The total mass of 8 identical blocks is 31.52 kg. Find the mass of 1 block.', 'Find 20% of 1 hour in minutes.'],
    revisionQuestions: ['Convert 5/9 to a recurring decimal.', 'Simplify 1.39 + 2.564 − 0.95.'],
    diagram: 'fractions',
  },
  {
    id: 'jss1-math-t2-symbols2',
    subjectId: 'mathematics',
    classLevel: 'JSS 1',
    term: 'Second Term',
    title: 'Use of Symbols 2 & Algebraic Brackets',
    summary: 'Translating everyday word problems into algebra, multiplying and dividing algebraic terms, and removing brackets cleanly.',
    objectives: [
      'Write word sentences in clear symbolic algebraic form.',
      'Multiply and divide simple algebraic terms.',
      'Remove brackets accurately, especially when preceded by a minus sign.',
    ],
    definitions: [
      { term: 'Algebraic Expression', meaning: 'A combination of numbers, letters, and operation signs with no equals sign (e.g., 4x − 7).' },
      { term: 'Negative Before Bracket', meaning: 'When removing brackets after a minus sign, flip the sign of every term inside: −(a − b) = −a + b.' },
    ],
    explanation:
      'Think of letters just like numbers in word problems: if a girl is 14 now, in 2 years she is 14 + 2, so in x years she is 14 + x. When expanding brackets, multiply every term inside by the number or sign directly outside. Remember: +(p − q) = p − q, while −(p − q) = −p + q.',
    workedExamples: [
      {
        question: 'Remove brackets and simplify: (12x + 5y) − (5x − 8y).',
        steps: [
          'The minus sign in front of the second bracket changes +5x to −5x and −8y to +8y.',
          'Rewrite: 12x + 5y − 5x + 8y.',
          'Group like terms: (12x − 5x) + (5y + 8y) = 7x + 13y.',
        ],
        answer: '7x + 13y',
      },
    ],
    classwork: ['Simplify 4a × 5ab and 24ab ÷ 8a.', 'Write the total of w kg and 350 g in grams.'],
    homework: ['Simplify 3a − (9a − 5b).', 'A book costs ₦p and a bag costs ₦2,500 more. Express the total cost of 2 books and 1 bag.'],
    revisionQuestions: ['Simplify 9 × 2 − 12 ÷ 2 + 2 using BODMAS.'],
  },
  {
    id: 'jss1-math-t2-directed',
    subjectId: 'mathematics',
    classLevel: 'JSS 1',
    term: 'Second Term',
    title: 'Directed Numbers (Integers) on the Number Line',
    summary: 'Understanding positive and negative numbers in real life (temperature, debt, depth) and adding/subtracting on the number line.',
    objectives: [
      'Represent positive numbers, zero, and negative numbers on a number line.',
      'Order directed numbers from smallest to largest.',
      'Add and subtract positive and negative integers accurately.',
    ],
    definitions: [
      { term: 'Directed Numbers (Integers)', meaning: 'Numbers with both size and direction (+ above zero or − below zero).' },
      { term: 'Zero (0)', meaning: 'The reference point separating positive and negative numbers; it is neither positive nor negative.' },
    ],
    explanation:
      'On a horizontal number line, numbers increase to the right and decrease to the left—so −3 is GREATER than −7! Adding a positive number moves RIGHT; subtracting moves LEFT. Remember the sign shortcuts: + (−a) = −a, and − (−a) = +a (taking away a debt makes you richer!).',
    workedExamples: [
      {
        question: 'The temperature inside a freezer is 2°C. It drops by 9°C. Find the new temperature. Also simplify −7 − (−16) − 3.',
        steps: [
          'Start at +2 and move 9 steps left: 2 − 9 = −7°C.',
          'Rewrite −(−16) as +16: −7 + 16 − 3 = 9 − 3 = +6.',
        ],
        answer: '−7°C and +6',
      },
    ],
    classwork: ['Which is greater: −4 or −10?', 'Evaluate −20 − (−70).'],
    homework: ['A kite flies 5 m above sea level and a diver is 3 m below sea level. Find the vertical distance between them.'],
    revisionQuestions: ['Evaluate 13 − (−8) − 5 and −6 + (−6).'],
  },
  {
    id: 'jss1-math-t2-plane-perimeter',
    subjectId: 'mathematics',
    classLevel: 'JSS 1',
    term: 'Second Term',
    title: 'Plane Shapes & Perimeter (Including Circles)',
    summary: 'Properties of quadrilaterals, triangles, polygons, and circle parts; calculating perimeter and circumference of circles.',
    objectives: [
      'State properties and lines of symmetry of squares, rectangles, triangles, parallelograms, trapeziums, and polygons.',
      'Name parts of a circle: radius, diameter, chord, arc, sector, segment, and circumference.',
      'Calculate perimeters of regular, composite, and circular shapes.',
    ],
    definitions: [
      { term: 'Perimeter', meaning: 'The total distance around the outside edge of a flat (plane) shape.' },
      { term: 'Circumference', meaning: 'The perimeter (boundary length) of a circle.' },
      { term: 'Chord / Sector / Segment', meaning: 'A chord joins two points on the circle; a sector lies between two radii; a segment lies between a chord and arc.' },
    ],
    formulas: [
      { name: 'Square Perimeter', expression: 'P = 4l' },
      { name: 'Rectangle / Parallelogram Perimeter', expression: 'P = 2(l + b)' },
      { name: 'Circle Circumference', expression: 'C = 2πr = πd (π ≈ 22/7 or 3.14)' },
    ],
    explanation:
      'Every flat closed shape with 3 or more straight sides is a polygon (triangle, quadrilateral, pentagon, hexagon, octagon). Triangles are equilateral (3 equal sides), isosceles (2 equal sides), or scalene (no equal sides). Note that a square has 4 lines of symmetry, a rectangle has 2, an equilateral triangle has 3, and a circle has infinitely many!',
    workedExamples: [
      {
        question: 'A football pitch measures 80 m by 50 m. Find how far a team runs in 4 laps. Also find the circumference of a circle of radius 14 cm (π = 22/7).',
        steps: [
          'Perimeter of pitch = 2(80 + 50) = 2 × 130 = 260 m.',
          '4 laps = 4 × 260 = 1,040 m (1.04 km).',
          'Circumference = 2 × (22/7) × 14 = 2 × 22 × 2 = 88 cm.',
        ],
        answer: '1,040 m; 88 cm',
      },
    ],
    classwork: ['Find the side length of a square whose perimeter is 48 cm.', 'Name 4 quadrilaterals with at least one pair of parallel sides.'],
    homework: ['A rectangle has perimeter 26 cm and breadth 4 cm. Find its length.'],
    revisionQuestions: ['How many lines of symmetry does a scalene triangle have?'],
  },
  {
    id: 'jss1-math-t2-area',
    subjectId: 'mathematics',
    classLevel: 'JSS 1',
    term: 'Second Term',
    title: 'Areas of Plane & Composite Shapes',
    summary: 'Calculating areas of squares, rectangles, parallelograms, triangles, trapeziums, circles, and combined shapes, plus hectares.',
    objectives: [
      'Convert between common units of area (cm², m², hectares).',
      'Apply standard area formulae accurately.',
      'Split composite shapes into basic shapes to calculate total or shaded area.',
    ],
    definitions: [
      { term: 'Area', meaning: 'The amount of flat surface covered inside the boundary of a shape, measured in square units.' },
      { term: 'Hectare (ha)', meaning: 'A large land-area unit equal to 10,000 m² (100 m × 100 m).' },
    ],
    formulas: [
      { name: 'Rectangle / Square', expression: 'A = l × b   |   A = l²' },
      { name: 'Parallelogram / Triangle', expression: 'A = b × h   |   A = ½ × b × h' },
      { name: 'Trapezium', expression: 'A = ½(a + b) × h' },
      { name: 'Circle', expression: 'A = πr²' },
    ],
    explanation:
      'Always use the perpendicular height (meeting the base at 90°) when computing areas of parallelograms, triangles, and trapeziums—never the slanted side! To find a shaded area or frame, subtract the inner unshaded area from the outer shape’s total area.',
    workedExamples: [
      {
        question: 'Find the area of a trapezium with parallel sides 6 cm and 10 cm and perpendicular height 5 cm.',
        steps: [
          'Formula: A = ½(a + b) × h.',
          'Substitute: A = ½(6 + 10) × 5 = ½ × 16 × 5 = 8 × 5 = 40 cm².',
        ],
        answer: '40 cm²',
      },
    ],
    classwork: ['Find the area of a triangle of base 12 cm and height 6 cm.', 'Calculate the area of a circle of radius 7 cm (π = 22/7).'],
    homework: ['A rectangular plot is 20 m long and 15 m wide. Find its area and the cost of tiling at ₦2,000 per m².'],
    revisionQuestions: ['A square has the same perimeter as a 5 cm by 7 cm rectangle. Find the area of the square.'],
  },
  {
    id: 'jss1-math-t2-volume',
    subjectId: 'mathematics',
    classLevel: 'JSS 1',
    term: 'Second Term',
    title: 'Solids 2: Volume & Capacity',
    summary: 'Finding volumes of cubes, cuboids, and right-angled triangular prisms, and converting between volume and litre capacity.',
    objectives: [
      'Calculate the volume of cubes, cuboids, and right-angled triangular prisms.',
      'Find a missing dimension (length, breadth, or height) when given volume.',
      'Convert between cubic units (cm³, m³) and capacity units (ml, litres, kilolitres).',
    ],
    definitions: [
      { term: 'Volume', meaning: 'The amount of 3D space occupied by a solid object (measured in cm³ or m³).' },
      { term: 'Capacity', meaning: 'The amount of liquid a container can hold (measured in ml, litres, or kl).' },
    ],
    formulas: [
      { name: 'Cuboid & Cube', expression: 'V = l × b × h   |   V = l³' },
      { name: 'Any Prism', expression: 'V = Area of end face × length (height)' },
      { name: 'Volume ↔ Capacity', expression: '1 ml = 1 cm³ · 1 l = 1,000 cm³ · 1 m³ = 1,000 l' },
    ],
    explanation:
      'Think of filling a box layer by layer with 1 cm³ unit cubes. The bottom layer holds (length × breadth) cubes, and stacking h layers gives total volume = Base Area × Height. This same rule works for triangular prisms: multiply the triangular end-face area (½bh) by the prism length.',
    workedExamples: [
      {
        question: 'A rectangular fuel can measures 10 cm by 20 cm by 25 cm internally. Find its capacity in litres.',
        steps: [
          'Volume = 10 × 20 × 25 = 5,000 cm³.',
          'Since 1,000 cm³ = 1 litre, divide by 1,000: 5,000 ÷ 1,000 = 5 litres.',
        ],
        answer: '5 litres',
      },
    ],
    classwork: ['Find the volume of a cube of edge 5 cm.', 'A cuboid has volume 84 m³, length 3 m, and breadth 7 m. Find its height.'],
    homework: ['A water tank measures 8 m × 5 m × 3 m. Find its capacity in litres and how many days it lasts if a village uses 15,000 l/day.'],
    revisionQuestions: ['How many cm³ are in 1 m³?'],
  },
  {
    id: 'jss1-math-t3-stats12',
    subjectId: 'mathematics',
    classLevel: 'JSS 1',
    term: 'Third Term',
    title: 'Statistics 1 & 2: Data Collection & Presentation',
    summary: 'Why we collect data, tally & frequency tables, rank order lists, pictograms, bar charts, line graphs, and pie charts.',
    objectives: [
      'Explain the purpose of statistics in planning, decision making, and prediction.',
      'Organise raw data into rank order and frequency tables using tally marks.',
      'Interpret and construct pictograms, bar charts, and pie charts.',
    ],
    definitions: [
      { term: 'Statistics & Data', meaning: 'Data are collected facts or numbers; statistics is the study and presentation of numerical data.' },
      { term: 'Frequency', meaning: 'How many times a particular item or score occurs in a data set.' },
      { term: 'Pie Chart', meaning: 'A circular chart where each category’s sector angle is proportional to its share of 360°.' },
    ],
    formulas: [
      { name: 'Pie Chart Sector Angle', expression: '(Item Frequency ÷ Total Frequency) × 360°' },
    ],
    explanation:
      'Agencies such as the National Bureau of Statistics (NBS), National Population Commission (NPC), and FRSC collect data to plan schools, hospitals, roads, and budgets. Always group tally marks in fives (four vertical strokes crossed by a fifth diagonal). To build a pie chart, make sure all calculated sector angles add up to exactly 360°.',
    workedExamples: [
      {
        question: 'Out of 15 graded essays, 3 scored A, 5 scored B, and 7 scored C. Find the pie chart angle for Grade B.',
        steps: [
          'Sector angle = (Frequency ÷ Total) × 360°.',
          'Angle for B = (5 ÷ 15) × 360° = (1/3) × 360° = 120°.',
        ],
        answer: '120°',
      },
    ],
    classwork: ['What number do three bundles of 5 tally marks plus 3 single strokes represent?'],
    homework: ['A book has 120 drawing pages, 72 photo pages, and 168 text pages. Calculate all three pie chart angles and check their sum is 360°.'],
    revisionQuestions: ['Why is a frequency table clearer than an unsorted list of 40 test scores?'],
  },
  {
    id: 'jss1-math-t3-equations',
    subjectId: 'mathematics',
    classLevel: 'JSS 1',
    term: 'Third Term',
    title: 'Simple Equations (Balance Method)',
    summary: 'Distinguishing expressions from equations, solving linear equations with the balance method, checking solutions, and word problems.',
    objectives: [
      'Identify the left-hand side (LHS), right-hand side (RHS), and unknown of an equation.',
      'Solve simple equations by doing the same operation to both sides.',
      'Substitute answers back into the original equation to check accuracy.',
    ],
    definitions: [
      { term: 'Equation', meaning: 'An algebraic sentence containing an equals sign (=) stating that LHS equals RHS.' },
      { term: 'Solution', meaning: 'The value of the unknown that makes the equation a true statement.' },
    ],
    explanation:
      'Picture an equation as a balanced weighing scale. Whatever you add, subtract, multiply, or divide on the left-hand side (LHS), you MUST do the exact same thing to the right-hand side (RHS) to keep it balanced. Undo addition/subtraction first, then undo multiplication/division to isolate the unknown.',
    workedExamples: [
      {
        question: 'Solve 6x + 7 = 55 and check your answer.',
        steps: [
          'Subtract 7 from both sides: 6x = 55 − 7 = 48.',
          'Divide both sides by 6: x = 48 ÷ 6 = 8.',
          'Check: 6(8) + 7 = 48 + 7 = 55 (LHS = RHS).',
        ],
        answer: 'x = 8',
      },
    ],
    classwork: ['Solve 4n − 3 = 17.', 'Solve x ÷ 12 = 3.'],
    homework: ['A number x is multiplied by 3, and 5 is subtracted to give 16. Form an equation and solve for x.'],
    revisionQuestions: ['Is 17 = x − 8 true when x = 25? Show your check.'],
  },
  {
    id: 'jss1-math-t3-angles',
    subjectId: 'mathematics',
    classLevel: 'JSS 1',
    term: 'Third Term',
    title: 'Angles 2: Intersecting Lines, Parallel Lines & Triangles',
    summary: 'Solving unknown angles using vertically opposite, straight line, point, corresponding (F), alternate (Z), and triangle sum properties.',
    objectives: [
      'Calculate unknown angles on a straight line (180°), around a point (360°), and vertically opposite angles.',
      'Use corresponding (F) and alternate (Z) angles on parallel lines crossed by a transversal.',
      'Find missing interior angles in triangles (sum = 180°).',
    ],
    definitions: [
      { term: 'Vertically Opposite Angles', meaning: 'Equal angles formed opposite each other where two straight lines cross.' },
      { term: 'Corresponding (F) & Alternate (Z) Angles', meaning: 'Equal angle pairs formed when a transversal line crosses two parallel lines.' },
      { term: 'Transversal', meaning: 'A straight line cutting across two or more parallel lines.' },
    ],
    formulas: [
      { name: 'Angles on a straight line', expression: 'Sum = 180°' },
      { name: 'Angles around a point', expression: 'Sum = 360°' },
      { name: 'Angles in a triangle', expression: 'Sum = 180°' },
    ],
    explanation:
      'In geometry calculations, always give the exact mathematical reason next to every step (for example, “angles on a straight line” or “alternate angles”). Two intersecting lines form equal vertically opposite angles; parallel lines cut by a transversal create equal F-angles (corresponding) and Z-angles (alternate). The three interior angles of ANY triangle always total 180°.',
    workedExamples: [
      {
        question: 'Two angles of a triangle are 46° and 67°. Find the third angle and name the type of triangle.',
        steps: [
          'Angles in a triangle add up to 180°.',
          'Third angle = 180° − (46° + 67°) = 180° − 113° = 67°.',
          'Two angles are equal (67° and 67°), so it is an isosceles triangle.',
        ],
        answer: '67° (isosceles triangle)',
      },
    ],
    classwork: ['Two adjacent angles on a straight line are 58° and y. Find y.'],
    homework: ['Three angles around a point are x, 2x, and 3x. Find the value of x and each angle.'],
    revisionQuestions: ['What shape letter helps you remember alternate angles vs corresponding angles?'],
    diagram: 'angles',
  },
  {
    id: 'jss1-math-t3-constructions',
    subjectId: 'mathematics',
    classLevel: 'JSS 1',
    term: 'Third Term',
    title: 'Geometrical Constructions (Parallel, Perpendicular, 90° & 60°)',
    summary: 'Using a ruler, set square, and pair of compasses to draw accurate parallel lines, perpendicular bisectors, and 90° / 60° angles.',
    objectives: [
      'Distinguish between a rough sketch and an accurate geometrical construction.',
      'Construct parallel and perpendicular lines with ruler and set square.',
      'Bisect a straight line segment and construct angles of 90° and 60° using compasses.',
    ],
    definitions: [
      { term: 'Bisect', meaning: 'To cut a line segment or angle exactly into two equal halves.' },
      { term: 'Perpendicular', meaning: 'Two lines meeting at a right angle (90°).' },
      { term: 'Perpendicular Bisector', meaning: 'A line cutting another line segment in half at exactly 90°.' },
    ],
    explanation:
      'Keep your pencil sharp and never erase faint construction arcs—teachers award marks for showing them! To bisect line AB, open your compasses wider than half of AB, draw intersecting arcs above and below from A and B, and join the crossings. For 60°, draw an arc centred at the vertex, then step the exact same radius along that arc once. For 90°, draw a semicircle on the line and bisect the 180° straight angle.',
    workedExamples: [
      {
        question: 'Outline the steps to construct a 60° angle at point A on a straight line AB.',
        steps: [
          'Place the compass point on A and draw an arc cutting AB at X.',
          'Without changing the radius, place the compass point on X and cut the first arc at Y.',
          'Draw a straight ray from A through Y. ∠YAB = 60° (since triangle AXY is equilateral).',
        ],
        answer: '∠YAB = 60°',
      },
    ],
    classwork: ['Draw a line segment PQ = 8 cm and construct its perpendicular bisector.'],
    homework: ['Construct a rectangle 6 cm by 4 cm using accurate 90° corners.'],
    revisionQuestions: ['Why does the standard compass arc method produce exactly 60°?'],
  },
  {
    id: 'jss1-math-t3-averages',
    subjectId: 'mathematics',
    classLevel: 'JSS 1',
    term: 'Third Term',
    title: 'Statistics 3: Averages (Mean, Median & Mode)',
    summary: 'Measuring central tendency for raw data and simple frequency tables using arithmetic mean, median, and mode.',
    objectives: [
      'Calculate the arithmetic mean of a set of numbers.',
      'Find the median for both odd and even counts of ordered data.',
      'Identify the mode (and recognise bimodal or no-mode sets).',
    ],
    definitions: [
      { term: 'Mean', meaning: 'The sum of all values divided by the total number of values (n).' },
      { term: 'Median', meaning: 'The middle value once all numbers are arranged in order of size.' },
      { term: 'Mode', meaning: 'The value that occurs most frequently. A set with two tied modes is bimodal.' },
    ],
    formulas: [
      { name: 'Arithmetic Mean', expression: 'Mean = (Sum of values) ÷ n' },
      { name: 'Median Position', expression: '½(n + 1)th term after ordering' },
    ],
    explanation:
      'Always arrange data in ascending (or descending) order BEFORE picking the median! If n is odd, there is one clear middle number. If n is even, add the two middle numbers and divide by 2. Note that some sets have no mode (every number appears once), while others can be bimodal.',
    workedExamples: [
      {
        question: 'Find the mean, median, and mode of: 2, 5, 2, 8, 9, 2, 5, 11, 10.',
        steps: [
          'Order ascending: 2, 2, 2, 5, 5, 8, 9, 10, 11 (n = 9).',
          'Sum = 54 → Mean = 54 ÷ 9 = 6.',
          'Median is the 5th term = 5.',
          'Mode is the most frequent number = 2 (appears 3 times).',
        ],
        answer: 'Mean = 6, Median = 5, Mode = 2',
      },
    ],
    classwork: ['Find the median of 78, 67, 55, 45, 39, 29.'],
    homework: ['A trader sold 24, 48, 12, and 60 oranges over 4 days. Calculate her mean daily sale.'],
    revisionQuestions: ['Explain the difference between the mean and the mode.'],
  },
  {
    id: 'jss1-math-t3-estimation',
    subjectId: 'mathematics',
    classLevel: 'JSS 1',
    term: 'Third Term',
    title: 'Estimation & Approximation',
    summary: 'Choosing sensible measurement units, rounding to nearest 10/100/1,000/tenth, significant figures, and rough calculation checks.',
    objectives: [
      'Choose sensible SI units and make reasonable everyday estimates.',
      'Round numbers to nearest ten, hundred, thousand, whole number, or tenth.',
      'Round numbers to 1 or 2 significant figures to estimate answers quickly.',
    ],
    definitions: [
      { term: 'Significant Figures (s.f.)', meaning: 'The meaningful leading digits of a number, starting from the first non-zero digit.' },
      { term: 'Approximation (≈)', meaning: 'Finding a close rounded value used for quick rough checks.' },
    ],
    explanation:
      'Look at the digit immediately to the right of your target place: if it is 5 or more, round UP by 1; if it is 4 or less, keep the digit and replace trailing digits with zeros (or drop them after a decimal point). Quick estimation helps you catch silly decimal-point errors in exams!',
    workedExamples: [
      {
        question: 'Round 67,548 to the nearest thousand, and estimate 28 × 0.745 using 1 significant figure.',
        steps: [
          'In 67,548, the hundreds digit is 5 (≥ 5), so round up to 68,000.',
          'To 1 s.f.: 28 ≈ 30 and 0.745 ≈ 0.7.',
          'Estimate: 30 × 0.7 = 21 (the exact value 20.86 is very close!).',
        ],
        answer: '68,000; estimate ≈ 21',
      },
    ],
    classwork: ['Round 67.053 to the nearest tenth.', 'Round 0.266 to 1 significant figure.'],
    homework: ['A hotel bill for 9 days was ₦59,690. Estimate the daily cost by rounding to 1 s.f.'],
    revisionQuestions: ['Round 48,989 to the nearest 10, nearest 100, and nearest 1,000.'],
  },
  {
    id: 'jss1-math-t3-binary',
    subjectId: 'mathematics',
    classLevel: 'JSS 1',
    term: 'Third Term',
    title: 'Base Two Arithmetic (Binary Numbers)',
    summary: 'Expanding numbers in various bases, converting between base ten and base two, and adding, subtracting, and multiplying binary numbers.',
    objectives: [
      'Expand numbers in base 10, base 5, and base 2 using powers of their base.',
      'Convert between base 10 (decimal) and base 2 (binary).',
      'Add, subtract, and multiply short binary numbers accurately.',
    ],
    definitions: [
      { term: 'Binary Number (Base 2)', meaning: 'A counting system using only two digits: 0 and 1, with place values 1, 2, 4, 8, 16, …' },
      { term: 'Decimal System (Base 10)', meaning: 'Our everyday counting system using ten digits: 0 through 9.' },
    ],
    formulas: [
      { name: 'Binary Addition Rules', expression: '0+0=0 · 1+0=1 · 1+1=10₂ · 1+1+1=11₂' },
    ],
    explanation:
      'Computers store every photo, message, and lesson in base two (0s and 1s). To convert base 10 to base 2, divide repeatedly by 2 and read the remainders from BOTTOM to TOP. To convert base 2 to base 10, multiply each digit by its place value (…, 16, 8, 4, 2, 1) and add. You can always check binary addition, subtraction, or multiplication by converting both sides to base 10!',
    workedExamples: [
      {
        question: 'Convert 25₁₀ to base two, and compute 101₂ + 111₂.',
        steps: [
          'Divide 25 by 2 repeatedly: 25→12 R1, 12→6 R0, 6→3 R0, 3→1 R1, 1→0 R1. Reading upwards gives 11001₂.',
          'Add 101₂ + 111₂ column by column from right: 1+1=10 (write 0, carry 1); 0+1+1=10 (write 0, carry 1); 1+1+1=11 → 1100₂.',
          'Check in base 10: 5 + 7 = 12 = 1100₂.',
        ],
        answer: '11001₂ and 1100₂',
      },
    ],
    classwork: ['Convert 110110₂ to base ten.', 'Expand 314₅ in powers of 5.'],
    homework: ['Calculate in base two: 111₂ − 10₂ and 101₂ × 11₂.'],
    revisionQuestions: ['What is the square of 101₂ in both base two and base ten?'],
  },
  // ===================== JSS 1 ENGLISH LANGUAGE (New Concept English Units 1–19) =====================
  {
    id: 'jss1-eng-t1-speech',
    subjectId: 'english',
    classLevel: 'JSS 1',
    term: 'First Term',
    title: 'Grammar Focus: Nouns, Articles, Pronouns & Verbs',
    summary: 'Countable/uncountable nouns, plural forms, articles (a/an/the), pronoun types, and action/being/transitive/auxiliary verbs (Units 1–6).',
    objectives: [
      'Distinguish countable from uncountable nouns and use a, an, and the properly.',
      'Use subjective, objective, reflexive, relative, and possessive pronouns accurately.',
      'Tell action vs being verbs, transitive vs intransitive verbs, and main vs auxiliary verbs.',
    ],
    definitions: [
      { term: 'Countable / Uncountable Noun', meaning: 'Countable nouns have plural forms (book/books); uncountable nouns do not (water, rice, advice).' },
      { term: 'Transitive Verb', meaning: 'A verb that takes a direct object (e.g., “The keeper caught the ball”).' },
      { term: 'Auxiliary Verb', meaning: 'A helping verb (be, have, do, can, will) that supports a main verb to show tense or mood.' },
    ],
    explanation:
      'Use “a” before consonant sounds (a book, a university) and “an” before vowel sounds (an apple, an hour). Use “the” for a specific item already known. Replace repeated nouns with matching pronouns (subject: I, he, she, they; object: me, him, her, them). Remember: transitive verbs need an object (“She broke the bottle”), while intransitive verbs stand complete (“The baby slept”).',
    workedExamples: [
      {
        question: 'Identify the verb type: (a) “The eagles have won the match.” (b) “I laughed.”',
        steps: [
          'In (a), “have” is a helping (auxiliary) verb and “won” is a transitive main verb acting on the object “the match”.',
          'In (b), “laughed” takes no object, so it is an intransitive verb.',
        ],
        answer: '(a) auxiliary + transitive main verb; (b) intransitive verb.',
      },
    ],
    classwork: ['Form plurals: loaf, child, tooth, scarf, mango.', 'Circle the pronouns: “Peju and I gave them theirs.”'],
    homework: ['Write 5 sentences using transitive verbs and 5 using intransitive verbs.'],
    revisionQuestions: ['Explain the difference between “a” and “an” with two sound-based examples.'],
  },
  {
    id: 'jss1-eng-t1-oral',
    subjectId: 'english',
    classLevel: 'JSS 1',
    term: 'First Term',
    title: 'Oral English: Vowel & Consonant Contrasts (Term 1)',
    summary: 'Practising long vs short vowels and voiceless vs voiced plosive consonants from New Concept English Units 1–6.',
    objectives: [
      'Contrast long and short vowel pairs: /iː/ vs /ɪ/, /æ/ vs /ɑː/, and /ɒ/ vs /ɔː/.',
      'Pronounce minimal pairs separating voiceless and voiced consonants: /p/ vs /b/, /t/ vs /d/, and /k/ vs /g/.',
      'Spot silent letters in common English words.',
    ],
    definitions: [
      { term: 'Minimal Pair', meaning: 'Two words differing by just one sound (e.g., “seat” /iː/ vs “sit” /ɪ/, “pat” vs “bat”).' },
      { term: 'Voiced vs Voiceless', meaning: 'Voiced sounds (/b/, /d/, /g/) vibrate your vocal cords; voiceless sounds (/p/, /t/, /k/) do not.' },
    ],
    explanation:
      'Good spoken English helps you shine in oral exams and everyday confidence. Place two fingers gently on your throat: feel the buzz for /b/ (“big”), /d/ (“day”), and /g/ (“goat”), and no buzz for /p/ (“pig”), /t/ (“tie”), and /k/ (“coat”). Watch out for vowel length: “sheep” (/iː/) vs “ship” (/ɪ/), “cart” (/ɑː/) vs “cat” (/æ/), and “port” (/ɔː/) vs “pot” (/ɒ/).',
    workedExamples: [
      {
        question: 'Pick the word containing the /ɑː/ sound: cat, cart, mat, fan.',
        steps: ['“cat”, “mat”, and “fan” share the short /æ/ vowel.', '“cart” has the long open /ɑː/ sound.'],
        answer: 'cart',
      },
    ],
    classwork: ['Read aloud and group by sound: bean, bin, seat, sit, pat, bat, cup, cub.'],
    homework: ['Write 3 minimal pairs each for /p/ vs /b/ and /k/ vs /g/.'],
    revisionQuestions: ['Which letters are silent in “comb”, “debt”, and “knee”?'],
  },
  {
    id: 'jss1-eng-t1-reading-writing',
    subjectId: 'english',
    classLevel: 'JSS 1',
    term: 'First Term',
    title: 'Reading Skills, Narrative/Descriptive Writing & Informal Letters',
    summary: 'Topic sentences, main vs supporting ideas, essay outlines, proofreading, informal letters, and prose/folktales/myths (Units 1–6).',
    objectives: [
      'Identify the topic sentence carrying a paragraph’s main idea.',
      'Plan a short outline before writing descriptive or narrative compositions.',
      'Format an informal letter with one address, date, greeting, body, and closing.',
      'Define literature and differentiate folktales, myths, legends, and prose.',
    ],
    definitions: [
      { term: 'Topic Sentence', meaning: 'The key sentence in a paragraph that states its main idea.' },
      { term: 'Informal Letter', meaning: 'A friendly letter written to family or close friends using ONE address (yours).' },
      { term: 'Folktale / Myth / Legend', meaning: 'Folktales teach moral lessons; myths explain origins/beliefs; legends tell stories of real or famous heroes.' },
    ],
    explanation:
      'Strong readers avoid finger-pointing under words and focus on spotting facts, inferring meaning, and summarising main points in their own words. When writing stories (narration), use the simple past tense and plan a quick outline (Introduction → Body → Conclusion). Edit every draft for spelling, capital letters, paragraphing, and tense consistency.',
    workedExamples: [
      {
        question: 'List the 5 parts of an informal letter layout in order.',
        steps: [
          '1. Writer’s address and date (top right).',
          '2. Salutation / Greeting (e.g., “Dear Amina,”).',
          '3. Body (introduction, main paragraphs, conclusion).',
          '4. Complimentary close (e.g., “Yours sincerely,” or “Your friend,”).',
          '5. Writer’s first name only.',
        ],
        answer: 'Address & Date → Salutation → Body → Close → First name.',
      },
    ],
    classwork: ['Write a topic sentence for a paragraph about your first day at secondary school.'],
    homework: ['Write an informal letter (about 150 words) telling a cousin about a tourist attraction or school event in Nigeria.'],
    revisionQuestions: ['What tense is normally used when writing a narrative essay?'],
  },
  {
    id: 'jss1-sci-t1-living',
    subjectId: 'basic-science',
    classLevel: 'JSS 1',
    term: 'First Term',
    title: 'Living & Non-Living Things (Plant Cells)',
    summary: 'Distinguishing living from non-living things using MR NIGER D and exploring the parts of a cell.',
    objectives: [
      'List the 7 characteristics of living things.',
      'Identify basic parts of a plant cell (cell wall, nucleus, chloroplast, vacuole).',
    ],
    definitions: [
      { term: 'Cell', meaning: 'The smallest structural and functional unit of every living organism.' },
      { term: 'Chloroplast', meaning: 'Green structure in plant cells that traps sunlight for photosynthesis.' },
    ],
    explanation:
      'Use the memory aid MR NIGER D to remember living things: Movement, Respiration, Nutrition, Irritability, Growth, Excretion, Reproduction, and Death. Plants make their own food because their cells contain chloroplasts with green chlorophyll.',
    workedExamples: [
      {
        question: 'Why can a mango tree make its own food while a goat cannot?',
        steps: [
          'Plant cells contain chloroplasts filled with chlorophyll.',
          'Chlorophyll absorbs sunlight to make food during photosynthesis.',
          'Animal cells do not have chloroplasts, so goats must eat plants.',
        ],
        answer: 'Because mango tree cells contain chloroplasts for photosynthesis.',
      },
    ],
    classwork: ['State 4 differences between plants and animals.'],
    homework: ['Draw and label a plant cell showing 4 key parts.'],
    revisionQuestions: ['What does the “I” in MR NIGER D stand for?'],
    diagram: 'plant-cell',
  },
  {
    id: 'jss1-tech-t1-safety',
    subjectId: 'basic-technology',
    classLevel: 'JSS 1',
    term: 'First Term',
    title: 'Workshop Safety & Simple Tools',
    summary: 'Safety rules, protective gear, and safe handling of wood, metal, and hand tools in the school workshop.',
    objectives: [
      'State at least 5 workshop safety rules.',
      'Identify common causes of workshop accidents and how to prevent them.',
    ],
    definitions: [
      { term: 'Workshop Safety', meaning: 'Careful practices that protect people, tools, and materials from harm during practical work.' },
    ],
    explanation:
      'Always dress neatly, wear closed shoes and goggles where required, keep sharp tools away from the edge of benches, and never run or play in a workshop. A tidy bench prevents accidents.',
    workedExamples: [
      {
        question: 'Why should loose ties or overflowing sleeves not be worn near workshop machines?',
        steps: [
          'Loose clothing can easily get caught in moving parts.',
          'This can pull a student toward the machine and cause serious injury.',
        ],
        answer: 'They can get caught in moving tools or machines and cause injury.',
      },
    ],
    classwork: ['List 3 protective items used in a workshop.'],
    homework: ['Draw a simple “Keep Floor Dry” safety poster for your classroom.'],
    revisionQuestions: ['What should you do immediately if a tool breaks?'],
  },

  // ===================== JSS 2 =====================
  {
    id: 'jss2-math-t1-algebra',
    subjectId: 'mathematics',
    classLevel: 'JSS 2',
    term: 'First Term',
    title: 'Algebraic Expressions & Linear Equations',
    summary: 'Collecting like terms, removing brackets, and solving one-variable linear equations step by step.',
    objectives: [
      'Collect like terms accurately.',
      'Expand single brackets such as 3(x + 4).',
      'Solve simple linear equations and check the answer by substitution.',
    ],
    definitions: [
      { term: 'Like Terms', meaning: 'Terms that contain the exact same variable raised to the same power (e.g., 5x and −2x).' },
      { term: 'Equation', meaning: 'A mathematical statement showing two expressions are equal, using an “=” sign.' },
    ],
    formulas: [
      { name: 'Distributive Law', expression: 'a(b + c) = ab + ac' },
    ],
    explanation:
      'Think of an equation like a balanced scale. Whatever you add, subtract, multiply, or divide on the left side, you MUST do the exact same thing to the right side so the scale stays balanced.',
    workedExamples: [
      {
        question: 'Solve for x: 3(x + 2) = 21',
        steps: [
          'Expand the bracket: 3x + 6 = 21.',
          'Subtract 6 from both sides: 3x = 21 − 6 = 15.',
          'Divide both sides by 3: x = 15 ÷ 3 = 5.',
          'Check: 3(5 + 2) = 3(7) = 21. Correct!',
        ],
        answer: 'x = 5',
      },
    ],
    classwork: ['Simplify 7a + 3b − 2a + 5b.', 'Solve 4x − 5 = 19.'],
    homework: ['Expand and simplify 2(3x − 1) + 4(x + 2).', 'Solve 5y + 8 = 33.'],
    revisionQuestions: ['Why can’t we add 3x and 4y into 7xy?'],
  },
  {
    id: 'jss2-math-t2-ratio',
    subjectId: 'mathematics',
    classLevel: 'JSS 2',
    term: 'Second Term',
    title: 'Ratio, Proportion & Simple Interest',
    summary: 'Sharing quantities in given ratios and computing simple interest using the PTR/100 formula.',
    objectives: [
      'Divide a quantity in a given ratio.',
      'Solve direct proportion word problems.',
      'Calculate simple interest, principal, and total amount.',
    ],
    definitions: [
      { term: 'Ratio', meaning: 'A comparison of two or more quantities of the same unit (e.g., 2:3).' },
      { term: 'Simple Interest', meaning: 'Money earned or paid on an initial principal amount over time.' },
    ],
    formulas: [
      { name: 'Simple Interest', expression: 'I = (P × R × T) ÷ 100' },
      { name: 'Total Amount', expression: 'A = P + I' },
    ],
    explanation:
      'When sharing Naira in the ratio 2:3, first add the ratio parts (2 + 3 = 5). Each person gets their fraction out of 5! For Simple Interest, P is Principal (starting money), R is Rate per year (%), and T is Time in years.',
    workedExamples: [
      {
        question: 'Find the simple interest on ₦5,000 for 2 years at 6% per annum.',
        steps: [
          'P = ₦5,000, R = 6, T = 2.',
          'I = (5000 × 6 × 2) ÷ 100 = 60,000 ÷ 100 = ₦600.',
        ],
        answer: '₦600',
      },
    ],
    classwork: ['Share ₦1,500 between Ada and Musa in the ratio 2:3.'],
    homework: ['If 4 notebooks cost ₦1,200, how much do 7 notebooks cost?'],
    revisionQuestions: ['What is the total amount to repay when P = ₦10,000 and I = ₦1,500?'],
  },
  {
    id: 'jss2-sci-t1-photosynthesis',
    subjectId: 'basic-science',
    classLevel: 'JSS 2',
    term: 'First Term',
    title: 'Photosynthesis & Plant Nutrition',
    summary: 'How green plants use sunlight, water, and carbon dioxide to produce glucose and oxygen.',
    objectives: [
      'Write the word equation for photosynthesis.',
      'State the four conditions needed for photosynthesis.',
      'Explain why green plants are called producers.',
    ],
    definitions: [
      { term: 'Photosynthesis', meaning: 'The process by which green plants make their own food using sunlight, water, and carbon dioxide.' },
      { term: 'Stomata', meaning: 'Tiny pores on the underside of leaves that allow gas exchange.' },
    ],
    formulas: [
      { name: 'Word Equation', expression: 'Carbon dioxide + Water --(sunlight & chlorophyll)--> Glucose + Oxygen' },
    ],
    explanation:
      'Think of a green leaf as a tiny solar kitchen. Roots draw up water from the soil, stomata take in carbon dioxide from the air, and chlorophyll traps sunlight to cook both into sugar (glucose) while releasing fresh oxygen we breathe.',
    workedExamples: [
      {
        question: 'What gas is released into the atmosphere during photosynthesis?',
        steps: [
          'Plants take in carbon dioxide and water.',
          'They produce glucose (stored as starch) for food.',
          'The helpful gas released as a by-product is oxygen.',
        ],
        answer: 'Oxygen',
      },
    ],
    classwork: ['Name the pigment responsible for absorbing sunlight in plants.'],
    homework: ['Explain why a potted plant kept inside a dark cupboard turns pale after several days.'],
    revisionQuestions: ['How do we test a leaf to confirm the presence of starch?'],
    diagram: 'photosynthesis',
  },
  {
    id: 'jss2-tech-t2-machines',
    subjectId: 'basic-technology',
    classLevel: 'JSS 2',
    term: 'Second Term',
    title: 'Simple Machines: Levers & Pulleys',
    summary: 'How levers, pulleys, and inclined planes make lifting heavy loads easier with less effort.',
    objectives: [
      'Define Mechanical Advantage (MA) and Velocity Ratio (VR).',
      'Identify examples of 1st, 2nd, and 3rd class levers in daily Nigerian life.',
    ],
    definitions: [
      { term: 'Mechanical Advantage', meaning: 'The ratio of Load lifted to Effort applied (MA = Load ÷ Effort).' },
      { term: 'Pulley', meaning: 'A grooved wheel carrying a rope used to lift loads upward.' },
    ],
    formulas: [
      { name: 'Mechanical Advantage', expression: 'MA = Load ÷ Effort' },
      { name: 'Efficiency', expression: 'Efficiency = (MA ÷ VR) × 100%' },
    ],
    explanation:
      'Have you ever seen someone draw water from a well using a grooved wheel and rope? That is a pulley! Simple machines let a smaller effort move a bigger load smoothly.',
    workedExamples: [
      {
        question: 'A pulley lifts a 120 N load using an effort of 40 N. Find the Mechanical Advantage.',
        steps: ['MA = Load ÷ Effort', 'MA = 120 ÷ 40 = 3.'],
        answer: '3 (no unit)',
      },
    ],
    classwork: ['Give one example each of a 1st class lever and a 2nd class lever.'],
    homework: ['Calculate MA when Load = 250 N and Effort = 50 N.'],
    revisionQuestions: ['Why is efficiency of a real machine always less than 100%?'],
    diagram: 'pulley',
  },
  {
    id: 'jss2-eng-t2-essay',
    subjectId: 'english',
    classLevel: 'JSS 2',
    term: 'Second Term',
    title: 'Narrative Essay & Formal Letter Writing',
    summary: 'Structuring clear paragraphs with topic sentences and choosing the right tone for formal and informal letters.',
    objectives: [
      'Write the correct layout of a formal letter (two addresses, title, “Yours faithfully”).',
      'Organize a narrative essay into introduction, body, and conclusion.',
    ],
    definitions: [
      { term: 'Formal Letter', meaning: 'An official letter written to principals, editors, or government officers using polite, exact language.' },
      { term: 'Topic Sentence', meaning: 'The sentence that introduces the main idea of a paragraph.' },
    ],
    explanation:
      'Never use slang or contractions like “can’t” or “gonna” in formal letters. Put your address on the top right, the receiver’s address on the left below the date, include a clear underlined heading, and close with “Yours faithfully,” plus your signature and full name.',
    workedExamples: [
      {
        question: 'Which closing fits a formal letter addressed to “Dear Sir,”?',
        steps: ['Formal letters never use “Yours lovingly”.', 'When opening with “Dear Sir,” or “Dear Madam,” always close with “Yours faithfully,”.'],
        answer: 'Yours faithfully,',
      },
    ],
    classwork: ['Write a strong opening paragraph for “A Day I Will Never Forget.”'],
    homework: ['Write a short formal letter to your Principal requesting new sports equipment.'],
    revisionQuestions: ['How many addresses appear in a formal letter compared to an informal letter?'],
  },

  // ===================== JSS 3 =====================
  {
    id: 'jss3-math-t1-simul',
    subjectId: 'mathematics',
    classLevel: 'JSS 3',
    term: 'First Term',
    title: 'Number Bases & Simultaneous Equations',
    summary: 'Converting between base 10 and base 2 (binary) and solving two linear equations together (BECE focus).',
    objectives: [
      'Convert binary numbers to base 10 and back.',
      'Solve simultaneous equations using elimination or substitution.',
    ],
    definitions: [
      { term: 'Binary (Base 2)', meaning: 'A number system using only digits 0 and 1, used by computers.' },
      { term: 'Simultaneous Equations', meaning: 'Two equations with two unknowns that must be true at the same time.' },
    ],
    explanation:
      'Computers store every photo, song, and message in base 2 (zeros and ones). For simultaneous equations, the elimination method works brilliantly: line up the x’s and y’s, then add or subtract the equations so one unknown disappears!',
    workedExamples: [
      {
        question: 'Solve: x + y = 9 and x − y = 3.',
        steps: [
          'Add both equations together: (x + x) + (y − y) = 9 + 3.',
          '2x = 12 → x = 6.',
          'Substitute x = 6 into x + y = 9 → 6 + y = 9 → y = 3.',
          'Check in second equation: 6 − 3 = 3. Correct!',
        ],
        answer: 'x = 6, y = 3',
      },
    ],
    classwork: ['Convert 1011₂ to base 10.', 'Convert 19₁₀ to base 2.'],
    homework: ['Solve 2x + y = 11 and x − y = 1.'],
    revisionQuestions: ['Why is binary important in digital literacy?'],
  },
  {
    id: 'jss3-math-t2-mensuration',
    subjectId: 'mathematics',
    classLevel: 'JSS 3',
    term: 'Second Term',
    title: 'Pythagoras Theorem & Mensuration',
    summary: 'Finding missing sides in right-angled triangles, areas of composite shapes, and volumes of cylinders.',
    objectives: [
      'Apply Pythagoras theorem: a² + b² = c².',
      'Calculate area and circumference of a circle using π = 22/7.',
      'Compute the volume of a cylinder (πr²h).',
    ],
    definitions: [
      { term: 'Hypotenuse', meaning: 'The longest side of a right-angled triangle, sitting directly opposite the 90° angle.' },
      { term: 'Circumference', meaning: 'The total distance around the outside edge of a circle.' },
    ],
    formulas: [
      { name: 'Pythagoras Theorem', expression: 'a² + b² = c²' },
      { name: 'Circle Area', expression: 'A = πr²' },
      { name: 'Volume of Cylinder', expression: 'V = πr²h' },
    ],
    explanation:
      'The longest side of a right-angled triangle sits opposite the 90° angle and is called the hypotenuse (c). Knowing the classic triples like (3, 4, 5) and (5, 12, 13) saves precious minutes in BECE exams!',
    workedExamples: [
      {
        question: 'A right-angled triangle has shorter sides 6 cm and 8 cm. Find the hypotenuse.',
        steps: ['c² = 6² + 8² = 36 + 64 = 100.', 'c = √100 = 10 cm.'],
        answer: '10 cm',
      },
    ],
    classwork: ['Find the area of a circle of radius 7 cm (take π = 22/7).'],
    homework: ['Find the volume of a tin of radius 7 cm and height 10 cm.'],
    revisionQuestions: ['What is the difference between circumference and area?'],
  },
  {
    id: 'jss3-sci-t2-electric',
    subjectId: 'basic-science',
    classLevel: 'JSS 3',
    term: 'Second Term',
    title: 'Basic Electricity & Simple Circuits',
    summary: 'Current, voltage, resistance, Ohm’s Law, series and parallel circuits, and household electrical safety.',
    objectives: [
      'Distinguish between conductors and insulators.',
      'Apply Ohm’s Law (V = I × R).',
      'Explain why homes wire appliances in parallel.',
    ],
    definitions: [
      { term: 'Electric Current', meaning: 'The rate of flow of electric charge, measured in Amperes (A).' },
      { term: 'Resistance', meaning: 'Opposition to the flow of current, measured in Ohms (Ω).' },
    ],
    formulas: [
      { name: 'Ohm’s Law', expression: 'V = I × R' },
    ],
    explanation:
      'Think of electric current like water flowing through a pipe. Voltage is the push (pump), current is the amount of water flowing, and resistance is how narrow the pipe is. Parallel wiring lets every bulb in your house stay bright even when one bulb switches off.',
    workedExamples: [
      {
        question: 'Calculate the voltage across a 4 Ω resistor carrying a current of 3 A.',
        steps: ['Use V = I × R.', 'V = 3 × 4 = 12 V.'],
        answer: '12 Volts',
      },
    ],
    classwork: ['State 2 examples of electrical conductors and 2 insulators.'],
    homework: ['Why must a fuse be connected to the live wire?'],
    revisionQuestions: ['Calculate resistance when V = 24 V and I = 2 A.'],
    diagram: 'circuit',
  },
  {
    id: 'jss3-eng-t3-summary',
    subjectId: 'english',
    classLevel: 'JSS 3',
    term: 'Third Term',
    title: 'Comprehension, Summary Writing & BECE Oral English',
    summary: 'Finding main points in your own words, answering inference questions, and mastering vowel/consonant stress.',
    objectives: [
      'Pick out key points without copying long paragraphs word-for-word.',
      'Write concise summary sentences with correct grammar.',
      'Recognize rhyme, stress, and common Nigerian English pronunciation contrasts.',
    ],
    definitions: [
      { term: 'Summary', meaning: 'A brief statement containing only the main ideas of a passage in your own words.' },
      { term: 'Stress', meaning: 'The extra force placed on one syllable when pronouncing a word (e.g., DOC-tor, ex-AM).' },
    ],
    explanation:
      'In BECE summary questions, read the exact prompt twice! If it asks for three benefits, write three clean, short, independent sentences. Leave out examples, stories, and adjectives unless asked.',
    workedExamples: [
      {
        question: 'Shorten: “Because the heavy rain flooded the narrow street rapidly, the students arrived at school very late.”',
        steps: ['Remove decorative words (heavy, narrow, rapidly, very).', 'Keep the core cause and effect.'],
        answer: 'The students arrived late because flooding delayed them.',
      },
    ],
    classwork: ['Identify the stressed syllable in: “important”, “teacher”, “education”.'],
    homework: ['Summarize your favorite Basic Science lesson into 3 clear sentences.'],
    revisionQuestions: ['Why should you avoid lifting full sentences directly during summary writing?'],
  },
  // ===================== ADDITIONAL COMPLETE TERM COVERAGE =====================
  {
    id: 'jss1-eng-t2-tenses',
    subjectId: 'english',
    classLevel: 'JSS 1',
    term: 'Second Term',
    title: 'Grammar Focus: Adjectives, Adverbs, Prepositions & Conjunctions',
    summary: 'Types, comparison, and order of adjectives; adverbs of manner/place/time/degree/frequency; collective nouns; prepositions and conjunctions (Units 7–13).',
    objectives: [
      'Classify and compare adjectives and arrange multiple adjectives in natural order.',
      'Form adverbs and identify adverbs of manner, place, time, degree, and frequency.',
      'Use collective nouns, prepositions, and conjunctions accurately in sentences.',
    ],
    definitions: [
      { term: 'Adjective', meaning: 'A word that describes a noun or pronoun (e.g., clean, Nigerian, wooden, taller).' },
      { term: 'Adverb', meaning: 'A word modifying a verb, adjective, or another adverb, telling how, when, where, or how often.' },
      { term: 'Preposition / Conjunction', meaning: 'A preposition shows position/relation (under, by, through); a conjunction joins words or clauses (and, but, because, yet).' },
    ],
    explanation:
      'Adjectives can appear before a noun (attributive: “a neat desk”) or after a linking verb (predicative: “the desk is neat”). Form regular adverbs of manner by adding -ly (quick → quickly, happy → happily). Avoid joining two opposing ideas with “and” when “but” or “yet” is needed, and use collective nouns (a flock of sheep, a choir of singers) neatly.',
    workedExamples: [
      {
        question: 'Join cleanly with a conjunction: “The girl missed school. She was unwell.” Also identify the adverb in “She writes neatly.”',
        steps: [
          'The second sentence gives a reason, so join with “because”.',
          '“neatly” tells HOW she writes, so it is an adverb of manner.',
        ],
        answer: 'The girl missed school because she was unwell. Adverb: neatly (manner).',
      },
    ],
    classwork: ['Form adverbs from: quiet, easy, hurried, sad.', 'Fill the gap with a preposition: “He walked ___ the gate.”'],
    homework: ['Write 2 sentences each using adverbs of time, frequency, and degree.'],
    revisionQuestions: ['What is the comparative and superlative form of “careful”?'],
  },
  {
    id: 'jss1-eng-t2-oral',
    subjectId: 'english',
    classLevel: 'JSS 1',
    term: 'Second Term',
    title: 'Oral English: Vowels, Syllable Stress & Consonants (Term 2)',
    summary: 'Practising /ʊ/ vs /uː/, /f/ vs /v/, syllable stress & schwa /ə/, /θ/ vs /ð/, /e/ vs /ɜː/, /s/ vs /z/, and /ʌ/ (Units 7–13).',
    objectives: [
      'Contrast /ʊ/ (“pull”) vs /uː/ (“pool”), /e/ (“kettle”) vs /ɜː/ (“heard”), and spot /ʌ/ (“cup”).',
      'Distinguish fricative pairs: /f/ vs /v/, /θ/ (“think”) vs /ð/ (“this”), and /s/ vs /z/.',
      'Identify stressed syllables and the weak schwa vowel /ə/.',
    ],
    definitions: [
      { term: 'Syllable Stress', meaning: 'Saying one syllable in a multi-syllable word louder, longer, and with higher pitch.' },
      { term: 'Schwa /ə/', meaning: 'The soft, unstressed vowel sound heard at the start of “about” or end of “teacher”.' },
    ],
    explanation:
      'Many learners blend /s/ and /z/ (“bus” vs “buzz”) or /θ/ and /ð/ (“bath” vs “bathe”). For /θ/ and /ð/, place the tip of your tongue gently between your teeth: whisper for /θ/ (“three”) and vibrate your voice for /ð/ (“they”). For /e/ vs /ɜː/, compare “bed” (short) with “bird” (long central vowel).',
    workedExamples: [
      {
        question: 'Choose the word with the /ɜː/ sound: kettle, friend, journey, bread.',
        steps: ['“kettle”, “friend”, and “bread” all share the short /e/ sound.', '“journey” has the long /ɜː/ sound.'],
        answer: 'journey',
      },
    ],
    classwork: ['Sort into /f/ and /v/: feel, vehicle, cover, soft, leaf, heavy.'],
    homework: ['Mark the stressed syllable in: teacher, patriotism, safety, important.'],
    revisionQuestions: ['Give 3 words containing the /ʌ/ sound (as in “cut”).'],
  },
  {
    id: 'jss1-eng-t2-writing',
    subjectId: 'english',
    classLevel: 'JSS 1',
    term: 'Second Term',
    title: 'Formal Letters, Debates, Summary & Poetry',
    summary: 'Formal letter features and tone, debate structure, paraphrasing in summary writing, avoiding repetition, and poetry basics (Units 7–13).',
    objectives: [
      'List the features distinguishing a formal letter from an informal letter.',
      'Structure a clear school debate opening and argument.',
      'Paraphrase topic sentences concisely in summary writing without lifting whole paragraphs.',
      'Identify basic features of poetry (rhythm, imagery, figurative language).',
    ],
    definitions: [
      { term: 'Formal Letter', meaning: 'An official letter written to a principal, manager, or editor, using TWO addresses, a title/subject, and polite tone.' },
      { term: 'Paraphrasing', meaning: 'Restating a writer’s main idea accurately in your own simpler words.' },
    ],
    explanation:
      'In a formal letter, put YOUR address and date at the top right, the RECIPIENT’s designation and address on the left below it, “Dear Sir,” or “Dear Madam,”, an underlined heading, no contractions (“cannot”, not “can’t”), and close with “Yours faithfully,” + signature + FULL NAME. For debates, greet the Chairman, Panel of Judges, Timekeeper, and Audience politely before stating whether you propose or oppose the motion.',
    workedExamples: [
      {
        question: 'Which complimentary close matches a letter opening with “Dear Madam,”?',
        steps: ['When you do not name the recipient personally (“Dear Sir/Madam”), always use “Yours faithfully,”.', 'Include your signature and full name beneath it.'],
        answer: 'Yours faithfully,',
      },
    ],
    classwork: ['Rewrite without contractions: “I can’t come because I’m sick.”'],
    homework: ['Draft a 10-line opening speech proposing the motion: “Reading books is better than watching television.”'],
    revisionQuestions: ['How many addresses appear in a formal letter, and where are they placed?'],
  },
  {
    id: 'jss1-eng-t3-punctuation',
    subjectId: 'english',
    classLevel: 'JSS 1',
    term: 'Third Term',
    title: 'Grammar Focus: Tenses, Active/Passive Voice, Reported Speech & Punctuation',
    summary: 'Capitalisation, interjections, verb tenses, active vs passive voice, reported speech, punctuation, questions, phrases & clauses (Units 14–19).',
    objectives: [
      'Switch simple sentences accurately between active and passive voice.',
      'Change direct statements and simple questions into reported (indirect) speech.',
      'Apply capitalisation, commas, colons, apostrophes, quotation marks, and question marks accurately.',
      'Form Yes/No and Wh-questions, and distinguish phrases from clauses.',
    ],
    definitions: [
      { term: 'Active / Passive Voice', meaning: 'Active: subject does the action (“Kabir spent the money”). Passive: subject receives it (“The money was spent by Kabir”).' },
      { term: 'Reported Speech', meaning: 'Telling what someone said without quotation marks, shifting pronouns and tense back (e.g., “I am ready” → He said he was ready).' },
      { term: 'Phrase vs Clause', meaning: 'A phrase has no finite verb (“on the desk”); a clause contains a subject and finite verb (“when the bell rang”).' },
    ],
    explanation:
      'Use capital letters for sentence starts, proper nouns, titles, religions, and holy books. Interjections (“Hurrah!”, “Oh dear!”) express strong emotion and take an exclamation mark. When changing direct speech to reported speech, remove quotation marks, update pronouns (“I” → “he/she”), shift present verbs to past, and adjust time words (“today” → “that day”, “tomorrow” → “the next day”).',
    workedExamples: [
      {
        question: 'Change to passive voice: “Alero will buy some chocolates.” Then report: Maryam said, “I cannot come to your birthday.”',
        steps: [
          'Passive: move “some chocolates” to the front → “Some chocolates will be bought by Alero.”',
          'Reported: remove quotes, shift “I” → “she”, “cannot” → “could not”, “your” → “his/her”.',
        ],
        answer: 'Some chocolates will be bought by Alero. / Maryam said that she could not come to his birthday.',
      },
    ],
    classwork: ['Punctuate: “when did nigeria become a republic”', 'Turn into a Yes/No question: “She is sweeping.”'],
    homework: ['Write 3 active sentences and rewrite each in the passive voice.'],
    revisionQuestions: ['Explain the difference between a phrase and a clause with one example of each.'],
  },
  {
    id: 'jss1-eng-t3-oral',
    subjectId: 'english',
    classLevel: 'JSS 1',
    term: 'Third Term',
    title: 'Oral English: Diphthongs, Affricates & Consonant Clusters (Term 3)',
    summary: 'Practising /ʃ/ vs /ʒ/, /tʃ/ vs /dʒ/, diphthongs /eɪ/, /aɪ/, /əʊ/, /ɔɪ/, and 1–3 initial consonant clusters (Units 14–19).',
    objectives: [
      'Contrast /ʃ/ (“shoe”) vs /ʒ/ (“measure”) and /tʃ/ (“church”) vs /dʒ/ (“judge”).',
      'Pronounce diphthongs /eɪ/ (“day”), /aɪ/ (“time”), /əʊ/ (“go”), and /ɔɪ/ (“boy”).',
      'Identify one, two, and three initial consonant clusters cleanly.',
    ],
    definitions: [
      { term: 'Diphthong', meaning: 'A single vowel glide moving from one vowel sound to another within one syllable (e.g., /eɪ/ in “take”, /aɪ/ in “kite”).' },
      { term: 'Consonant Cluster', meaning: 'Two or more consonant sounds pronounced together with no vowel between them (e.g., “tray”, “scratch”, “straight”).' },
    ],
    explanation:
      'Practice sliding smoothly for diphthongs instead of splitting them into two beats. For consonant clusters, count SOUNDS—not just letters! For example, “tray” /tr-/ and “sky” /sk-/ have 2 initial consonant sounds, while “scratch” /skr-/ and “straight” /str-/ have 3.',
    workedExamples: [
      {
        question: 'Identify the vowel sound in “toil” and “folk”.',
        steps: ['“toil” glides from /ɔ/ to /ɪ/ → /ɔɪ/.', '“folk” glides from /ə/ to /ʊ/ → /əʊ/.'],
        answer: 'toil = /ɔɪ/; folk = /əʊ/',
      },
    ],
    classwork: ['Classify by initial consonant sounds (1, 2, or 3): juice, fly, straight, bee, sky, scratch.'],
    homework: ['Write 3 words each containing /eɪ/, /aɪ/, /əʊ/, and /ɔɪ/.'],
    revisionQuestions: ['Give 2 minimal pairs contrasting /tʃ/ and /dʒ/.'],
  },
  {
    id: 'jss1-eng-t3-writing',
    subjectId: 'english',
    classLevel: 'JSS 1',
    term: 'Third Term',
    title: 'Expository Essays, Imaginative Writing, Penfriend Letters & Drama',
    summary: 'Planning informative expository essays, imaginative compositions, friendly penfriend letters, formal letter revision, and drama features (Units 14–19).',
    objectives: [
      'Write clear, factual paragraphs explaining a topic (expository writing).',
      'Use vivid sensory language in imaginative stories.',
      'Identify key features of drama (dialogue, characters, acts/scenes, stage directions).',
      'Revise informal and formal letter conventions accurately.',
    ],
    definitions: [
      { term: 'Expository Essay', meaning: 'Writing that explains, informs, or describes facts about a topic (e.g., “The Family” or “Fire Safety”).' },
      { term: 'Drama', meaning: 'Literature written to be performed on stage through characters’ dialogue and actions.' },
    ],
    explanation:
      'Expository essays stick to accurate facts, clear topic sentences, and simple present tense. Imaginative compositions invite you to create an engaging story with a clear beginning, problem (climax), and resolution. In drama, watch for stage directions inside brackets showing where characters move or how they speak.',
    workedExamples: [
      {
        question: 'Give 3 features of drama that set it apart from prose.',
        steps: [
          '1. Written mainly in dialogue between characters.',
          '2. Organised into Acts and Scenes rather than chapters.',
          '3. Uses stage directions for movement, props, and tone.',
        ],
        answer: 'Dialogue, Acts/Scenes, and stage directions.',
      },
    ],
    classwork: ['Write 3 factual topic sentences for an expository essay on “Keeping Our School Clean”.'],
    homework: ['Write a short formal letter to your Principal requesting new science equipment for JSS 1.'],
    revisionQuestions: ['What is the main difference between expository writing and narrative writing?'],
  },
  {
    id: 'jss1-sci-t2-matter',
    subjectId: 'basic-science',
    classLevel: 'JSS 1',
    term: 'Second Term',
    title: 'States of Matter & Personal Hygiene',
    summary: 'Comparing solids, liquids, and gases, changes of state, and habits that keep the body healthy.',
    objectives: [
      'Describe particle arrangement in solids, liquids, and gases.',
      'Name changes of state: melting, freezing, evaporation, and condensation.',
    ],
    definitions: [
      { term: 'Matter', meaning: 'Anything that has mass and occupies space.' },
      { term: 'Evaporation', meaning: 'The change of state from liquid to gas when heated.' },
    ],
    explanation:
      'Ice (solid), drinking water (liquid), and steam (gas) are all water in different states. When heat is added, particles move faster and spread apart; when cooled, they pack closer together.',
    workedExamples: [
      {
        question: 'Why do wet clothes dry faster on a sunny, windy day in Nigeria?',
        steps: ['Heat gives water particles energy to evaporate.', 'Wind carries water vapour away so more evaporation occurs.'],
        answer: 'Heat and wind speed up evaporation of water from the clothes.',
      },
    ],
    classwork: ['Give 2 examples each of solids, liquids, and gases in your home.'],
    homework: ['List 5 daily personal hygiene practices that prevent illness.'],
    revisionQuestions: ['What is the change from gas directly to liquid called?'],
  },
  {
    id: 'jss1-sci-t3-energy',
    subjectId: 'basic-science',
    classLevel: 'JSS 1',
    term: 'Third Term',
    title: 'Energy, Renewable Sources & Environmental Sanitation',
    summary: 'Identifying forms of energy, clean renewable sources like solar power, and keeping surroundings clean.',
    objectives: [
      'List common forms of energy (heat, light, sound, electrical, chemical).',
      'Distinguish between renewable and non-renewable energy sources.',
    ],
    definitions: [
      { term: 'Energy', meaning: 'The ability or capacity to do work.' },
      { term: 'Renewable Energy', meaning: 'Energy from natural sources that replenish quickly, such as sunlight and wind.' },
    ],
    explanation:
      'Nigeria receives abundant sunlight all year round, making solar panels a clean renewable source of electricity. Keeping drains clear and sorting refuse stops mosquitoes and keeps communities healthy.',
    workedExamples: [
      {
        question: 'State the energy change inside a torchlight powered by batteries.',
        steps: ['Batteries store chemical energy.', 'The bulb converts electrical energy into light (and a little heat).'],
        answer: 'Chemical energy → Electrical energy → Light energy.',
      },
    ],
    classwork: ['Give 2 examples of renewable and 2 non-renewable energy sources.'],
    homework: ['Explain 3 reasons proper refuse disposal prevents disease.'],
    revisionQuestions: ['Why is solar energy described as renewable?'],
  },
  {
    id: 'jss1-tech-t2-materials',
    subjectId: 'basic-technology',
    classLevel: 'JSS 1',
    term: 'Second Term',
    title: 'Engineering Materials: Wood, Metals & Plastics',
    summary: 'Recognizing properties and everyday uses of timber, metals, ceramics, rubber, and plastics.',
    objectives: [
      'Distinguish between hardwood and softwood.',
      'State properties of ferrous and non-ferrous metals.',
    ],
    definitions: [
      { term: 'Ferrous Metal', meaning: 'A metal containing iron (e.g., steel, cast iron), usually attracted by magnets.' },
      { term: 'Insulator', meaning: 'A material such as rubber or plastic that resists heat or electricity.' },
    ],
    explanation:
      'Builders pick materials based on their strength and purpose. Mahogany and Iroko are durable hardwoods for furniture; aluminium is light and rust-resistant for roofing sheets; rubber insulates electrical cables safely.',
    workedExamples: [
      {
        question: 'Why are cooking pot handles often made from wood or hard plastic?',
        steps: ['Metals conduct heat quickly and would burn hands.', 'Wood and plastic are poor conductors (insulators) of heat.'],
        answer: 'Because wood and plastic do not conduct heat easily, keeping hands safe.',
      },
    ],
    classwork: ['Classify into metal, wood, or ceramic: spoon, desk, floor tile, nail.'],
    homework: ['List 3 items made from plastic and 2 from rubber in your home.'],
    revisionQuestions: ['Name two common hardwoods grown in Nigeria.'],
  },
  {
    id: 'jss1-tech-t3-drawing',
    subjectId: 'basic-technology',
    classLevel: 'JSS 1',
    term: 'Third Term',
    title: 'Board Practice & Technical Drawing Instruments',
    summary: 'Setting up a drawing sheet cleanly using tee-square, set-squares, compasses, and pencils.',
    objectives: [
      'Identify standard technical drawing instruments and their care.',
      'Draw neat border lines and title blocks accurately.',
    ],
    definitions: [
      { term: 'Tee-Square', meaning: 'A T-shaped ruler used with a drawing board to draw parallel horizontal lines.' },
      { term: 'Title Block', meaning: 'A neat box at the bottom right showing name, class, title, date, and scale.' },
    ],
    explanation:
      'Clean technical drawing communicates ideas across engineers worldwide. Keep your HB pencil sharpened, hold the tee-square head firmly against the left edge of the board, and draw light construction lines before darkening outlines.',
    workedExamples: [
      {
        question: 'Which drawing instrument is best for drawing accurate circles and arcs?',
        steps: ['A ruler only draws straight lines.', 'A pair of compasses holds a fixed radius to swing neat circles and arcs.'],
        answer: 'A pair of compasses.',
      },
    ],
    classwork: ['State the use of a 45° set-square and a protractor.'],
    homework: ['Draw a neat border line and title block on a plain sheet of paper.'],
    revisionQuestions: ['Why should drawing pencils be kept sharp and clean?'],
  },
  {
    id: 'jss2-math-t3-stats',
    subjectId: 'mathematics',
    classLevel: 'JSS 2',
    term: 'Third Term',
    title: 'Statistics: Mean, Median, Mode & Range',
    summary: 'Summarizing data sets using averages, reading bar charts, and finding the spread of scores.',
    objectives: [
      'Calculate mean, median, mode, and range from raw data.',
      'Organize scores into a simple frequency table.',
    ],
    definitions: [
      { term: 'Mean', meaning: 'The sum of all values divided by the total number of values.' },
      { term: 'Median', meaning: 'The middle value when data is arranged in ascending or descending order.' },
      { term: 'Mode', meaning: 'The value that occurs most frequently in a data set.' },
    ],
    formulas: [
      { name: 'Mean', expression: 'Sum of scores ÷ Number of scores' },
      { name: 'Range', expression: 'Highest value − Lowest value' },
    ],
    explanation:
      'Teachers use averages every term to understand class performance. Always sort numbers from smallest to largest before picking the median, and check that no score is skipped when adding for the mean.',
    workedExamples: [
      {
        question: 'Find the mean, median, mode, and range of: 4, 7, 5, 7, 2.',
        steps: [
          'Order the data: 2, 4, 5, 7, 7.',
          'Mean = (2 + 4 + 5 + 7 + 7) ÷ 5 = 25 ÷ 5 = 5.',
          'Median (middle number) = 5.',
          'Mode (most frequent) = 7.',
          'Range = 7 − 2 = 5.',
        ],
        answer: 'Mean = 5, Median = 5, Mode = 7, Range = 5',
      },
    ],
    classwork: ['Find the mean and range of 10, 12, 15, 13, 10.'],
    homework: ['Collect the ages of 7 people in your family and calculate the median and range.'],
    revisionQuestions: ['When a data set has an even number of ordered values, how do we find the median?'],
  },
  {
    id: 'jss2-eng-t1-concord',
    subjectId: 'english',
    classLevel: 'JSS 2',
    term: 'First Term',
    title: 'Subject-Verb Agreement (Concord) & Vocabulary',
    summary: 'Matching singular and plural subjects with the right verb forms and expanding synonyms/antonyms.',
    objectives: [
      'Apply core subject-verb concord rules accurately.',
      'Replace common words with precise synonyms and antonyms.',
    ],
    definitions: [
      { term: 'Concord', meaning: 'Grammatical agreement between the subject of a sentence and its verb.' },
      { term: 'Synonym', meaning: 'A word with the same or nearly the same meaning as another word.' },
    ],
    explanation:
      'A singular subject takes a singular verb (The boy reads), while a plural subject takes a plural verb (The boys read). Watch out for words like “each”, “everyone”, and “neither” — they always take singular verbs!',
    workedExamples: [
      {
        question: 'Choose the correct verb: “Each of the students (has / have) a textbook.”',
        steps: ['The true subject is “Each”, which is singular.', 'Singular subjects take “has”.'],
        answer: 'has',
      },
    ],
    classwork: ['Fill in: “Neither Ada nor Musa ____ (is / are) absent today.”'],
    homework: ['Write 5 pairs of synonyms and 5 pairs of antonyms in your notebook.'],
    revisionQuestions: ['Does the word “everyone” take a singular or plural verb?'],
  },
  {
    id: 'jss2-eng-t3-reported',
    subjectId: 'english',
    classLevel: 'JSS 2',
    term: 'Third Term',
    title: 'Direct & Indirect Speech and Active/Passive Voice',
    summary: 'Reporting what someone said accurately and shifting focus between active and passive sentences.',
    objectives: [
      'Convert direct speech into reported (indirect) speech.',
      'Rewrite active sentences into passive voice cleanly.',
    ],
    definitions: [
      { term: 'Direct Speech', meaning: 'The exact words spoken by someone, placed inside quotation marks.' },
      { term: 'Passive Voice', meaning: 'A sentence structure where the object receives the action (e.g., The ball was kicked by Tunde).' },
    ],
    explanation:
      'When changing direct speech to reported speech in the past, shift tenses one step back (is → was, will → would, today → that day) and adjust pronouns carefully.',
    workedExamples: [
      {
        question: 'Change to indirect speech: Bola said, “I am reading my note.”',
        steps: ['Remove quotation marks and add “that”.', 'Change “I” → “she”, “am” → “was”, “my” → “her”.'],
        answer: 'Bola said that she was reading her note.',
      },
    ],
    classwork: ['Change to passive voice: “The prefect rang the bell.”'],
    homework: ['Rewrite 4 sentences from direct speech into indirect speech.'],
    revisionQuestions: ['What word replaces “tomorrow” in indirect speech?'],
  },
  {
    id: 'jss2-sci-t2-force',
    subjectId: 'basic-science',
    classLevel: 'JSS 2',
    term: 'Second Term',
    title: 'Force, Friction, Work & Power',
    summary: 'Measuring push and pull forces, reducing unwanted friction, and calculating work done and power.',
    objectives: [
      'Define force, work done, and power with SI units.',
      'State advantages and disadvantages of friction.',
    ],
    definitions: [
      { term: 'Work Done', meaning: 'Force multiplied by distance moved in the direction of the force, measured in Joules (J).' },
      { term: 'Friction', meaning: 'A force that opposes motion between two surfaces in contact.' },
    ],
    formulas: [
      { name: 'Work Done', expression: 'W = Force × Distance (J)' },
      { name: 'Power', expression: 'P = Work ÷ Time (W)' },
    ],
    explanation:
      'Friction helps us walk without slipping and helps bicycle brakes stop safely, though it also wears out shoe soles and wastes heat energy in engines. Oiling moving parts reduces unwanted friction.',
    workedExamples: [
      {
        question: 'Find the work done when a force of 25 N pushes a box through 4 m.',
        steps: ['W = Force × Distance.', 'W = 25 × 4 = 100 Joules.'],
        answer: '100 J',
      },
    ],
    classwork: ['State 2 ways to reduce friction between metal parts.'],
    homework: ['Calculate the power of a motor doing 600 J of work in 10 seconds.'],
    revisionQuestions: ['What is the SI unit of force?'],
  },
  {
    id: 'jss2-sci-t3-ecology',
    subjectId: 'basic-science',
    classLevel: 'JSS 2',
    term: 'Third Term',
    title: 'Habitats, Food Chains & Thermal Energy',
    summary: 'How living things depend on habitats and food chains, plus heat transfer by conduction, convection, and radiation.',
    objectives: [
      'Construct a simple food chain showing producer and consumers.',
      'Explain conduction, convection, and radiation with everyday examples.',
    ],
    definitions: [
      { term: 'Habitat', meaning: 'The natural home where a plant or animal lives and grows.' },
      { term: 'Conduction', meaning: 'Transfer of heat through solids from a hot end to a cooler end.' },
    ],
    explanation:
      'Every food chain starts with green plants (producers) that capture sunlight. Heat reaches us from the Sun by radiation, warms cooking water by convection, and travels up a metal spoon by conduction.',
    workedExamples: [
      {
        question: 'Identify the producer in: Grass → Grasshopper → Lizard → Hawk.',
        steps: ['The organism that makes its own food using sunlight is the producer.', 'Grass is a green plant.'],
        answer: 'Grass',
      },
    ],
    classwork: ['Write one aquatic food chain with 3 organisms.'],
    homework: ['Give one daily example each of conduction, convection, and radiation.'],
    revisionQuestions: ['Why can radiation travel through empty space while conduction cannot?'],
  },
  {
    id: 'jss2-tech-t1-firstaid',
    subjectId: 'basic-technology',
    classLevel: 'JSS 2',
    term: 'First Term',
    title: 'First Aid, Rescue Operations & Geometric Construction',
    summary: 'Essential workshop first-aid items, safe rescue steps, and bisecting lines and angles accurately.',
    objectives: [
      'List core items inside a school workshop first-aid box.',
      'Describe safe steps for handling minor cuts and burns.',
    ],
    definitions: [
      { term: 'First Aid', meaning: 'Immediate temporary care given to an injured person before professional medical help arrives.' },
      { term: 'Bisector', meaning: 'A line that divides a line segment or angle into two exactly equal halves.' },
    ],
    explanation:
      'Always keep a first-aid box stocked with bandages, sterile gauze, antiseptic, plasters, and scissors. For minor burns, cool under clean running water first and call a teacher or nurse immediately.',
    workedExamples: [
      {
        question: 'What is the very first priority during any emergency rescue?',
        steps: ['Ensure the scene is safe so the rescuer does not also become a victim.', 'Alert an adult/emergency service immediately.'],
        answer: 'Check that the area is safe for yourself and call for adult help.',
      },
    ],
    classwork: ['List 5 items found in a standard first-aid box.'],
    homework: ['Use a compass and ruler to bisect a 10 cm line segment into two 5 cm halves.'],
    revisionQuestions: ['Why should you never touch an electrocuted person with bare hands while power is on?'],
  },
  {
    id: 'jss2-tech-t3-transmission',
    subjectId: 'basic-technology',
    classLevel: 'JSS 2',
    term: 'Third Term',
    title: 'Woodwork Joints, Gears & Belt Drives',
    summary: 'Joining timber cleanly and transmitting rotational motion using belts, chains, and gears.',
    objectives: [
      'Name common woodwork joints (butt, halving, mortise and tenon).',
      'Compare belt drives, chain drives, and gear systems.',
    ],
    definitions: [
      { term: 'Gear', meaning: 'A toothed wheel that meshes with another toothed wheel to transmit motion or change speed.' },
      { term: 'Belt Drive', meaning: 'A looped flexible belt turning two pulleys, commonly used in grinding mills.' },
    ],
    explanation:
      'Bicycle chains transfer pedaling power without slipping, while grinding mills often use belt drives to link an engine pulley to the milling shaft. Strong woodwork joints keep chairs and school desks sturdy.',
    workedExamples: [
      {
        question: 'Why are gears or chain drives used instead of flat belts on bicycles?',
        steps: ['Flat belts can slip when wet or under heavy pedaling load.', 'Chains interlock with teeth for positive, slip-free power transfer.'],
        answer: 'To prevent slipping and transmit power reliably.',
      },
    ],
    classwork: ['Give 2 everyday machines that use belt drives or gears.'],
    homework: ['List 3 common woodwork joints and state one use of each.'],
    revisionQuestions: ['What happens to speed when a small gear drives a larger gear?'],
  },
  {
    id: 'jss3-math-t3-bece',
    subjectId: 'mathematics',
    classLevel: 'JSS 3',
    term: 'Third Term',
    title: 'Simple Probability & BECE Comprehensive Revision',
    summary: 'Calculating experimental and theoretical probabilities and reviewing high-frequency BECE Maths topics.',
    objectives: [
      'Compute simple probability as favourable outcomes ÷ total possible outcomes.',
      'Combine algebra, mensuration, and geometry skills under exam timing.',
    ],
    definitions: [
      { term: 'Probability', meaning: 'The numerical measure of the chance that an event will happen, between 0 and 1.' },
      { term: 'Impossible Event', meaning: 'An event that cannot happen, having probability 0.' },
    ],
    formulas: [
      { name: 'Probability', expression: 'P(Event) = Favourable outcomes ÷ Total outcomes' },
    ],
    explanation:
      'A probability of 0 means impossible, 1/2 means equally likely, and 1 means certain. Always express answers as a simplified fraction, decimal, or percentage.',
    workedExamples: [
      {
        question: 'A bag holds 3 red, 2 blue, and 5 green balls. Find the probability of picking a blue ball.',
        steps: ['Total balls = 3 + 2 + 5 = 10.', 'Blue balls = 2.', 'P(Blue) = 2/10 = 1/5.'],
        answer: '1/5 (or 0.2)',
      },
    ],
    classwork: ['Find the probability of rolling an even number on a fair six-sided die.'],
    homework: ['Solve 10 mixed BECE practice questions covering algebra, angles, and mensuration.'],
    revisionQuestions: ['What is the probability of a certain event?'],
  },
  {
    id: 'jss3-eng-t1-clauses',
    subjectId: 'english',
    classLevel: 'JSS 3',
    term: 'First Term',
    title: 'Phrases, Clauses & Complex Sentences',
    summary: 'Building mature writing by combining main and subordinate clauses correctly.',
    objectives: [
      'Distinguish between a phrase and a clause.',
      'Identify noun, adjectival, and adverbial clauses in context.',
    ],
    definitions: [
      { term: 'Clause', meaning: 'A group of words containing a subject and a finite verb.' },
      { term: 'Phrase', meaning: 'A group of words without a finite verb that adds meaning inside a sentence.' },
    ],
    explanation:
      'A main clause can stand alone as a complete sentence, whereas a subordinate clause begins with words like “because”, “although”, or “which” and depends on the main clause to finish its thought.',
    workedExamples: [
      {
        question: 'Identify the subordinate clause: “Although it rained heavily, the match continued.”',
        steps: ['“the match continued” makes complete sense alone (main clause).', '“Although it rained heavily” depends on it.'],
        answer: 'Although it rained heavily',
      },
    ],
    classwork: ['Classify as phrase or clause: “under the mango tree” and “because she studied hard”.'],
    homework: ['Write 4 complex sentences using because, although, when, and while.'],
    revisionQuestions: ['What element does a clause have that a phrase lacks?'],
  },
  {
    id: 'jss3-eng-t2-argument',
    subjectId: 'english',
    classLevel: 'JSS 3',
    term: 'Second Term',
    title: 'Argumentative Essays, Literature & Idioms',
    summary: 'Presenting persuasive arguments logically and interpreting common idioms and figures of speech.',
    objectives: [
      'Structure a debate/argumentative essay with clear supporting points.',
      'Recognize similes, metaphors, personification, and hyperbole.',
    ],
    definitions: [
      { term: 'Metaphor', meaning: 'A direct comparison stating one thing IS another without using “like” or “as”.' },
      { term: 'Simile', meaning: 'A comparison using “like” or “as” (e.g., as brave as a lion).' },
    ],
    explanation:
      'In a debate or argumentative essay, address the audience warmly, clearly state the side you support, give at least three strong points backed by real examples, and briefly counter the opposing side politely.',
    workedExamples: [
      {
        question: 'Identify the figure of speech: “The wind whispered through the palm trees.”',
        steps: ['“Whispered” is a human action.', 'Giving human qualities to non-human things is personification.'],
        answer: 'Personification',
      },
    ],
    classwork: ['Write 1 simile and 1 metaphor describing a diligent student.'],
    homework: ['Write an outline supporting or opposing: “Uniforms should remain compulsory in schools.”'],
    revisionQuestions: ['What is the difference between a simile and a metaphor?'],
  },
  {
    id: 'jss3-sci-t1-family',
    subjectId: 'basic-science',
    classLevel: 'JSS 3',
    term: 'First Term',
    title: 'Family Traits, Genetics & Resources from Living Things',
    summary: 'Understanding inherited family traits, dominant/recessive features, and economic plant/animal resources.',
    objectives: [
      'Distinguish between inherited traits and learned habits.',
      'List useful economic products derived from plants and animals.',
    ],
    definitions: [
      { term: 'Heredity', meaning: 'The passing of physical characteristics from parents to offspring through genes.' },
      { term: 'Recessive Trait', meaning: 'A trait that is hidden when paired with a dominant gene.' },
    ],
    explanation:
      'Features like eye colour, height range, and blood group are passed from parents to children through DNA. Resources from living things include cocoa, cotton, timber, rubber, milk, and leather.',
    workedExamples: [
      {
        question: 'Which is inherited: skin colour or ability to ride a bicycle?',
        steps: ['Skin colour comes from parents’ genes.', 'Riding a bicycle is learned through practice.'],
        answer: 'Skin colour is inherited; riding a bicycle is learned.',
      },
    ],
    classwork: ['Name 3 resources obtained from plants and 3 from animals.'],
    homework: ['List 3 physical traits commonly shared inside families.'],
    revisionQuestions: ['Explain the difference between a dominant and a recessive trait.'],
  },
  {
    id: 'jss3-sci-t3-radioactivity',
    subjectId: 'basic-science',
    classLevel: 'JSS 3',
    term: 'Third Term',
    title: 'Light, Sound, Magnetism & BECE Science Revision',
    summary: 'Reflection and refraction of light, properties of sound and magnets, and peaceful uses of science.',
    objectives: [
      'Distinguish reflection from refraction of light.',
      'State basic magnetic rules (like poles repel, unlike poles attract).',
    ],
    definitions: [
      { term: 'Reflection', meaning: 'The bouncing back of light rays when they strike a smooth surface like a mirror.' },
      { term: 'Refraction', meaning: 'The bending of light as it passes from one transparent medium to another (e.g., air into water).' },
    ],
    explanation:
      'A pencil looks bent in a glass of water because of refraction. Magnets always have North and South poles — opposite poles attract, while identical poles push each other apart.',
    workedExamples: [
      {
        question: 'What happens when the North pole of one bar magnet faces the North pole of another?',
        steps: ['Like poles always repel each other.'],
        answer: 'They repel (push apart).',
      },
    ],
    classwork: ['Give 2 everyday uses of mirrors and lenses.'],
    homework: ['Review reflection, refraction, and Ohm’s Law for BECE practice.'],
    revisionQuestions: ['Why can sound not travel through outer space?'],
  },
  {
    id: 'jss3-tech-t1-ortho',
    subjectId: 'basic-technology',
    classLevel: 'JSS 3',
    term: 'First Term',
    title: 'Orthographic Projection & Isometric Drawing',
    summary: 'Reading and sketching 3D objects in isometric view and 2D front, plan, and end elevations.',
    objectives: [
      'Distinguish isometric drawing (30° axes) from orthographic views.',
      'Identify Front Elevation, Plan, and End Elevation.',
    ],
    definitions: [
      { term: 'Isometric Drawing', meaning: 'A 3D pictorial drawing where horizontal lines recede at 30° to the base line.' },
      { term: 'Orthographic Projection', meaning: 'Showing an object in exact 2D views (front, side, top) for accurate construction.' },
    ],
    explanation:
      'Engineers draw a box in 3D (isometric) so clients see the shape, then prepare exact 2D orthographic views with dimensions so builders know every measurement without guesswork.',
    workedExamples: [
      {
        question: 'What angle do receding axes make with the horizontal line in isometric drawing?',
        steps: ['Standard isometric drawing uses 30° left and 30° right axes from a horizontal reference line.'],
        answer: '30°',
      },
    ],
    classwork: ['List the three main views in orthographic projection.'],
    homework: ['Sketch a simple matchbox in 30° isometric view.'],
    revisionQuestions: ['Why is the Plan view drawn directly below or above the Front Elevation?'],
  },
  {
    id: 'jss3-tech-t2-elec',
    subjectId: 'basic-technology',
    classLevel: 'JSS 3',
    term: 'Second Term',
    title: 'Simple Electrical Wiring & Electronic Components',
    summary: 'Identifying resistors, diodes, capacitors, LEDs, and basic household wiring safety.',
    objectives: [
      'Recognize standard electrical symbols (switch, bulb, fuse, resistor).',
      'Explain the protective role of earthing and fuses in homes.',
    ],
    definitions: [
      { term: 'Fuse', meaning: 'A safety device containing a thin wire that melts to cut power if current becomes dangerously high.' },
      { term: 'LED', meaning: 'Light Emitting Diode — a low-energy electronic component that glows when current flows the right way.' },
    ],
    explanation:
      'Standard house wiring uses live, neutral, and earth wires. Never overload sockets, never pull plugs out by their cord, and always switch off main breakers before maintenance.',
    workedExamples: [
      {
        question: 'What protects electrical appliances when a sudden current surge happens?',
        steps: ['The fuse wire heats up and melts, opening the circuit immediately.'],
        answer: 'A fuse (or circuit breaker).',
      },
    ],
    classwork: ['Draw the circuit symbols for a switch, cell, resistor, and bulb.'],
    homework: ['State 3 electrical safety rules for your home.'],
    revisionQuestions: ['What is the function of the earth wire?'],
  },
  {
    id: 'jss3-tech-t3-building',
    subjectId: 'basic-technology',
    classLevel: 'JSS 3',
    term: 'Third Term',
    title: 'Building Construction Basics & BECE Tech Prep',
    summary: 'Parts of a house from foundation and walls to roof, plus site preparation and career paths.',
    objectives: [
      'List stages of building construction from site clearing to roofing.',
      'State the purpose of a solid foundation and damp-proof course.',
    ],
    definitions: [
      { term: 'Foundation', meaning: 'The lower supporting base of a building that transfers total load safely into the ground.' },
      { term: 'Damp-Proof Course', meaning: 'A waterproof barrier preventing ground moisture from rising into walls.' },
    ],
    explanation:
      'Every strong house starts with careful site clearing, setting out, trenching, and concrete foundation work before block walls, lintels, roofing trusses, and finishing begin.',
    workedExamples: [
      {
        question: 'What is the main purpose of a lintel above a doorway or window?',
        steps: ['Windows and doors create openings in a wall.', 'A lintel bridges the opening and supports the weight of blocks above it.'],
        answer: 'To carry the weight of the wall above door and window openings.',
      },
    ],
    classwork: ['Arrange in order: roofing, foundation, site clearing, walling.'],
    homework: ['List 3 building professionals and one duty of each (architect, mason, electrician).'],
    revisionQuestions: ['Why is concrete cured with water after pouring?'],
  },
];

// Structured curriculum blueprints for ALL remaining subjects so every class level & term
// has authentic, strictly separated Nigerian JSS 1, JSS 2, and JSS 3 topics immediately!
interface SeedSpec {
  subjectId: string;
  titleMap: Record<ClassLevel, Record<Term, { title: string; summary: string; keyTerm: string; keyMeaning: string; exampleQ: string; exampleA: string }>>;
}

const ALL_OTHER_SPECS: SeedSpec[] = [
  {
    subjectId: 'computer-studies',
    titleMap: {
      'JSS 1': {
        'First Term': { title: 'History & Parts of a Computer', summary: 'From counting stones and abacus to modern desktop, laptop, and tablet computers.', keyTerm: 'Hardware', keyMeaning: 'Physical parts of a computer you can see and touch.', exampleQ: 'Give two examples of input devices.', exampleA: 'Keyboard and mouse.' },
        'Second Term': { title: 'Input, Output & Storage Devices', summary: 'How data enters, gets processed, displays, and stays safely saved.', keyTerm: 'CPU', keyMeaning: 'Central Processing Unit — the brain of the computer.', exampleQ: 'Name one primary and one secondary storage device.', exampleA: 'RAM (primary) and Flash Drive / Hard Disk (secondary).' },
        'Third Term': { title: 'ICT Safety & Word Processing Basics', summary: 'Safe posture, typing skills, and creating neat documents.', keyTerm: 'Word Processor', keyMeaning: 'Software used to type, edit, and format documents.', exampleQ: 'What shortcut copies highlighted text?', exampleA: 'Ctrl + C.' },
      },
      'JSS 2': {
        'First Term': { title: 'Operating Systems & File Management', summary: 'Organizing folders, understanding Windows/Android/Linux OS roles.', keyTerm: 'Operating System', keyMeaning: 'System software that controls hardware and runs applications.', exampleQ: 'Why do we create folders?', exampleA: 'To keep files neatly organized and easy to find.' },
        'Second Term': { title: 'Introduction to Spreadsheets', summary: 'Rows, columns, cells, and basic SUM/AVERAGE formulas.', keyTerm: 'Cell', keyMeaning: 'The box where a row and column meet (e.g., B3).', exampleQ: 'Write a formula to add cells A1 to A4.', exampleA: '=SUM(A1:A4).' },
        'Third Term': { title: 'Internet Safety & Digital Citizenship', summary: 'Strong passwords, spotting scams, and respectful online behavior.', keyTerm: 'Cyberbullying', keyMeaning: 'Using digital devices to hurt, threaten, or embarrass someone.', exampleQ: 'Name two features of a strong password.', exampleA: 'At least 8 characters with uppercase, lowercase, numbers, and symbols.' },
      },
      'JSS 3': {
        'First Term': { title: 'Computer Viruses & Data Security', summary: 'Protecting devices with antivirus software, updates, and backups.', keyTerm: 'Backup', keyMeaning: 'A saved copy of important files stored safely in case of loss.', exampleQ: 'State two ways a computer can catch a virus.', exampleA: 'Infected USB drives and unsafe downloads.' },
        'Second Term': { title: 'Algorithms & Flowcharts', summary: 'Planning step-by-step solutions before writing computer code.', keyTerm: 'Algorithm', keyMeaning: 'A clear ordered set of steps to solve a problem.', exampleQ: 'Which flowchart shape shows a decision (Yes/No)?', exampleA: 'A diamond shape.' },
        'Third Term': { title: 'Digital Logic & BECE ICT Revision', summary: 'Binary logic gates (AND, OR, NOT) and practical spreadsheet review.', keyTerm: 'NOT Gate', keyMeaning: 'A logic gate that flips 1 to 0 and 0 to 1.', exampleQ: 'What is the output of an AND gate if inputs are 1 and 0?', exampleA: '0 (both inputs must be 1).' },
      },
    },
  },
  {
    subjectId: 'social-studies',
    titleMap: {
      'JSS 1': {
        'First Term': { title: 'Family as a Primary Social Group', summary: 'Nuclear and extended families, roles, and building loving homes.', keyTerm: 'Extended Family', keyMeaning: 'Parents, children, grandparents, aunts, uncles, and cousins.', exampleQ: 'Give two duties of children at home.', exampleA: 'Respecting elders and helping with chores.' },
        'Second Term': { title: 'Culture & Nigerian Heritage', summary: 'Food, languages, dressing, festivals, and unity in diversity.', keyTerm: 'Culture', keyMeaning: 'The total way of life of a group of people.', exampleQ: 'Name three major festivals in Nigeria.', exampleA: 'Argungu Fishing Festival, Eyo Festival, and New Yam Festival.' },
        'Third Term': { title: 'Socialization & Safety in Society', summary: 'Learning right behavior from family, school, and community.', keyTerm: 'Socialization', keyMeaning: 'The lifelong process of learning society’s rules and values.', exampleQ: 'List three agents of socialization.', exampleA: 'Family, school, and peer group.' },
      },
      'JSS 2': {
        'First Term': { title: 'Social Issues: Drug Abuse & Corruption', summary: 'Understanding dangers of substance misuse and choosing integrity.', keyTerm: 'Drug Abuse', keyMeaning: 'Using drugs wrongly or without a doctor’s instruction.', exampleQ: 'Which Nigerian agency fights hard drug trafficking?', exampleA: 'NDLEA (National Drug Law Enforcement Agency).' },
        'Second Term': { title: 'Group Behaviour & Peaceful Living', summary: 'Positive peer groups, teamwork, and resolving disagreements calmly.', keyTerm: 'Conflict Resolution', keyMeaning: 'Settling disagreements peacefully through dialogue and fairness.', exampleQ: 'Name two peaceful ways to resolve a dispute.', exampleA: 'Dialogue and mediation.' },
        'Third Term': { title: 'Savings, Science & Communication', summary: 'Modern transportation, communication, and responsible saving habits.', keyTerm: 'Savings', keyMeaning: 'Money set aside safely for future needs or emergencies.', exampleQ: 'Name two safe places to save money.', exampleA: 'A commercial bank and a cooperative society.' },
      },
      'JSS 3': {
        'First Term': { title: 'Promoting National Unity', summary: 'Why cooperation across ethnic and religious lines strengthens Nigeria.', keyTerm: 'National Unity', keyMeaning: 'All citizens working together as one country despite differences.', exampleQ: 'What program promotes unity among Nigerian graduates?', exampleA: 'NYSC (National Youth Service Corps).' },
        'Second Term': { title: 'World Transport & Economic Development', summary: 'Road, rail, water, and air transport linking communities and markets.', keyTerm: 'Infrastructure', keyMeaning: 'Basic facilities like roads, power, bridges, and water systems.', exampleQ: 'State one advantage of rail transport over road.', exampleA: 'Carries heavy bulky goods cheaply over long distances.' },
        'Third Term': { title: 'Harmful Traditional Practices & BECE Review', summary: 'Protecting children’s dignity, health, and education rights.', keyTerm: 'Human Rights', keyMeaning: 'Basic freedoms every human being deserves by law.', exampleQ: 'Give one right every Nigerian child has.', exampleA: 'The right to education.' },
      },
    },
  },
  {
    subjectId: 'civic-education',
    titleMap: {
      'JSS 1': {
        'First Term': { title: 'National Values: Honesty & Cooperation', summary: 'Why telling the truth, fairness, and teamwork matter in school and Nigeria.', keyTerm: 'Honesty', keyMeaning: 'Speaking the truth and acting fairly even when nobody is watching.', exampleQ: 'List two benefits of honesty.', exampleA: 'Builds trust and brings peace of mind.' },
        'Second Term': { title: 'Self-Reliance & Citizenship', summary: 'Discovering talents and understanding who a Nigerian citizen is.', keyTerm: 'Self-Reliance', keyMeaning: 'Depending on your own honest effort and skills.', exampleQ: 'State two ways someone can become a Nigerian citizen.', exampleA: 'By birth and by registration/naturalization.' },
        'Third Term': { title: 'Rights & Duties of Citizens', summary: 'Balancing personal freedoms with civic responsibilities.', keyTerm: 'Civic Duty', keyMeaning: 'Something every good citizen is expected to do for society.', exampleQ: 'Give two civic duties of citizens.', exampleA: 'Obeying laws and paying taxes.' },
      },
      'JSS 2': {
        'First Term': { title: 'Integrity, Contentment & Discipline', summary: 'Living with self-control and standing up for what is right.', keyTerm: 'Integrity', keyMeaning: 'Having strong moral principles and sticking to them.', exampleQ: 'State one attribute of a disciplined student.', exampleA: 'Arriving punctually and obeying school rules.' },
        'Second Term': { title: 'Federation & Arms of Government', summary: 'How the Executive, Legislature, and Judiciary share power.', keyTerm: 'Legislature', keyMeaning: 'The arm of government responsible for making laws.', exampleQ: 'Which arm of government interprets the law?', exampleA: 'The Judiciary.' },
        'Third Term': { title: 'Consumer Rights & Rule of Law', summary: 'Everyone is equal before the law, and buyers deserve safe products.', keyTerm: 'Rule of Law', keyMeaning: 'The principle that the law is supreme over every citizen and leader.', exampleQ: 'Name the agency protecting food and drug safety in Nigeria.', exampleA: 'NAFDAC.' },
      },
      'JSS 3': {
        'First Term': { title: 'The Nigerian Constitution', summary: 'The supreme book of rules guiding Nigeria’s governance and rights.', keyTerm: 'Constitution', keyMeaning: 'The fundamental law that establishes how a country is governed.', exampleQ: 'Which constitution is currently used in Nigeria?', exampleA: 'The 1999 Constitution (as amended).' },
        'Second Term': { title: 'Elections & Democratic Participation', summary: 'Free, fair, and credible voting led by INEC.', keyTerm: 'INEC', keyMeaning: 'Independent National Electoral Commission — conducts national elections.', exampleQ: 'At what age can a Nigerian citizen legally vote?', exampleA: '18 years old.' },
        'Third Term': { title: 'National Consciousness & BECE Prep', summary: 'Respecting national symbols: Flag, Coat of Arms, Anthem, and Pledge.', keyTerm: 'National Symbol', keyMeaning: 'An emblem representing a country’s unity and identity.', exampleQ: 'What does the green color on the Nigerian flag represent?', exampleA: 'Agriculture and fertile land.' },
      },
    },
  },
  {
    subjectId: 'security-education',
    titleMap: {
      'JSS 1': {
        'First Term': { title: 'Personal Safety & Common Crimes', summary: 'Staying alert at home, school, and on the way to class.', keyTerm: 'Security', keyMeaning: 'Being free from danger, harm, or threat.', exampleQ: 'Who should you tell immediately if a stranger makes you uncomfortable?', exampleA: 'A trusted parent, guardian, or teacher.' },
        'Second Term': { title: 'Identifying & Reporting Danger', summary: 'Observing suspicious items or behavior and seeking adult help quickly.', keyTerm: 'Emergency', keyMeaning: 'A sudden serious situation needing immediate help.', exampleQ: 'State Nigeria’s national emergency toll-free number.', exampleA: '112.' },
        'Third Term': { title: 'Road & School Safety Rules', summary: 'Crossing roads carefully and keeping corridors safe.', keyTerm: 'Zebra Crossing', keyMeaning: 'White striped road markings where pedestrians cross safely.', exampleQ: 'What do you do before crossing the road?', exampleA: 'Look right, look left, look right again, then cross when clear.' },
      },
      'JSS 2': {
        'First Term': { title: 'Observing & Reporting Crimes', summary: 'How citizens cooperate with the police and community leaders.', keyTerm: 'Community Policing', keyMeaning: 'Citizens and security officers working together to keep neighborhoods safe.', exampleQ: 'Why is early reporting important?', exampleA: 'It helps prevent bigger harm and assists quick response.' },
        'Second Term': { title: 'Fire Safety & Emergency Response', summary: 'Preventing electrical/gas fires and evacuating calmly.', keyTerm: 'Fire Extinguisher', keyMeaning: 'A portable device used to put out small fires safely.', exampleQ: 'Should you use water on an electrical fire?', exampleA: 'No, never use water on an electrical fire.' },
        'Third Term': { title: 'Food & Medicine Safety', summary: 'Checking expiry dates and NAFDAC numbers before consumption.', keyTerm: 'Expiry Date', keyMeaning: 'The date after which a product is no longer safe to use.', exampleQ: 'What should you check before buying packaged food?', exampleA: 'Seal integrity, expiry date, and NAFDAC number.' },
      },
      'JSS 3': {
        'First Term': { title: 'Crimes Affecting National Security', summary: 'How vandalism, cybercrime, and pipeline damage hurt everyone.', keyTerm: 'Vandalism', keyMeaning: 'Deliberately destroying public or private property.', exampleQ: 'Give one way students help protect school property.', exampleA: 'Using desks, books, and taps carefully and reporting damage.' },
        'Second Term': { title: 'Cyber Safety & Privacy Protection', summary: 'Avoiding phishing links and never sharing home addresses online.', keyTerm: 'Phishing', keyMeaning: 'Fake messages designed to trick people into giving passwords or money.', exampleQ: 'Should you share your password with a friend online?', exampleA: 'No, keep passwords private.' },
        'Third Term': { title: 'Security Agencies & Emergency Drills', summary: 'Roles of Nigeria Police, FRSC, NSCDC, and Fire Service.', keyTerm: 'FRSC', keyMeaning: 'Federal Road Safety Corps — ensures safer Nigerian highways.', exampleQ: 'Which agency responds to fire emergencies?', exampleA: 'The Federal/State Fire Service.' },
      },
    },
  },
  {
    subjectId: 'crs',
    titleMap: {
      'JSS 1': {
        'First Term': { title: 'The Story of Creation', summary: 'Understanding God’s creation of heaven, earth, and humanity.', keyTerm: 'Stewardship', keyMeaning: 'Caring responsibly for God’s creation and the environment.', exampleQ: 'On which day did God rest according to Genesis?', exampleA: 'The seventh day.' },
        'Second Term': { title: 'Obedience & Call to Service', summary: 'Lessons from Abraham, Joseph, and Samuel on listening and honesty.', keyTerm: 'Obedience', keyMeaning: 'Willingly following right instructions.', exampleQ: 'Give one lesson from Joseph’s life.', exampleA: 'Forgiveness and faithfulness pay off even after hardship.' },
        'Third Term': { title: 'Relationship in Family & School', summary: 'Respecting parents, loving neighbors, and choosing good friends.', keyTerm: 'Respect', keyMeaning: 'Showing polite care and honor to elders and classmates.', exampleQ: 'State one way to show love in school.', exampleA: 'Helping a classmate who needs support.' },
      },
      'JSS 2': {
        'First Term': { title: 'The Birth & Early Life of Jesus', summary: 'Humility, obedience to parents, and wisdom in childhood.', keyTerm: 'Humility', keyMeaning: 'Being modest and willing to serve others.', exampleQ: 'Where was Jesus born?', exampleA: 'Bethlehem.' },
        'Second Term': { title: 'Parables of Jesus', summary: 'The Good Samaritan, Prodigal Son, and Sower — moral lessons for daily life.', keyTerm: 'Parable', keyMeaning: 'An earthly story with a deep spiritual or moral lesson.', exampleQ: 'What does the Good Samaritan teach us?', exampleA: 'Show kindness to everyone regardless of background.' },
        'Third Term': { title: 'The Sermon on the Mount & Forgiveness', summary: 'Peacemaking, truthfulness, and forgiving others.', keyTerm: 'Peacemaker', keyMeaning: 'Someone who encourages harmony and settles quarrels calmly.', exampleQ: 'Why is forgiveness important in friendship?', exampleA: 'It heals hurt and restores peace.' },
      },
      'JSS 3': {
        'First Term': { title: 'The Promise of the Holy Spirit', summary: 'Pentecost, courage, and unity in the early Christian community.', keyTerm: 'Pentecost', keyMeaning: 'The day the Holy Spirit came upon the apostles.', exampleQ: 'How did the early believers support each other?', exampleA: 'By sharing generously and praying together.' },
        'Second Term': { title: 'Missionary Journeys & Perseverance', summary: 'Paul’s travels, hard work, and spreading kindness across nations.', keyTerm: 'Perseverance', keyMeaning: 'Continuing steadfastly in doing good despite difficulties.', exampleQ: 'Give one quality of a good leader from Paul’s example.', exampleA: 'Dedication and courage.' },
        'Third Term': { title: 'Christian Living & BECE Review', summary: 'Honesty, peaceful coexistence, and avoiding bad company.', keyTerm: 'Coexistence', keyMeaning: 'Living peacefully alongside people of different faiths and tribes.', exampleQ: 'How should Christians treat neighbors of other faiths?', exampleA: 'With love, fairness, and respect.' },
      },
    },
  },
  {
    subjectId: 'irs',
    titleMap: {
      'JSS 1': {
        'First Term': { title: 'The Five Pillars of Islam', summary: 'Shahadah, Salat, Zakat, Sawm, and Hajj explained simply.', keyTerm: 'Salat', keyMeaning: 'The five daily obligatory prayers performed by Muslims.', exampleQ: 'Which pillar involves fasting during Ramadan?', exampleA: 'Sawm.' },
        'Second Term': { title: 'Cleanliness (Taharah) & Wudu', summary: 'Importance of physical and spiritual purity before prayer.', keyTerm: 'Wudu', keyMeaning: 'Ritual ablution performed with clean water before Salat.', exampleQ: 'Why is cleanliness important in Islam?', exampleA: 'It keeps the body healthy and prepares one for worship.' },
        'Third Term': { title: 'Moral Conduct & Respect for Parents', summary: 'Kindness, truthfulness, and good manners (Adab).', keyTerm: 'Adab', keyMeaning: 'Good Islamic etiquette, respect, and polite behavior.', exampleQ: 'Give one way to show kindness to elders.', exampleA: 'Greeting politely and speaking softly.' },
      },
      'JSS 2': {
        'First Term': { title: 'Articles of Faith (Iman)', summary: 'Belief in Allah, Angels, Books, Prophets, Day of Judgment, and Destiny.', keyTerm: 'Iman', keyMeaning: 'Sincere faith and belief in the six articles of Islam.', exampleQ: 'How many articles of faith are there in Islam?', exampleA: 'Six.' },
        'Second Term': { title: 'Life of Prophet Muhammad (SAW)', summary: 'Trustworthiness (Al-Amin), patience, and fairness in Makkah and Madinah.', keyTerm: 'Al-Amin', keyMeaning: 'The Trustworthy — title given to the Prophet for his honesty.', exampleQ: 'What lesson can students learn from Al-Amin?', exampleA: 'Always keep promises and return items entrusted to you.' },
        'Third Term': { title: 'Zakat & Caring for the Needy', summary: 'Helping widows, orphans, and the poor with kindness.', keyTerm: 'Sadaqah', keyMeaning: 'Voluntary charity, including even a kind smile.', exampleQ: 'Difference between Zakat and Sadaqah?', exampleA: 'Zakat is obligatory annual charity; Sadaqah is voluntary at any time.' },
      },
      'JSS 3': {
        'First Term': { title: 'Selected Surahs & Moral Lessons', summary: 'Understanding meanings and daily guidance from short Quranic chapters.', keyTerm: 'Surah', keyMeaning: 'A chapter of the Holy Quran.', exampleQ: 'What is the opening chapter of the Quran?', exampleA: 'Surah Al-Fatihah.' },
        'Second Term': { title: 'Hijrah & Peaceful Community Building', summary: 'Unity between Muhajirun and Ansar and religious tolerance.', keyTerm: 'Hijrah', keyMeaning: 'The historic migration from Makkah to Madinah.', exampleQ: 'What lesson does Hijrah teach about brotherhood?', exampleA: 'Welcoming and supporting fellow humans in times of need.' },
        'Third Term': { title: 'Honesty in Business & BECE Revision', summary: 'Fair weights, avoiding cheating, and standing up for justice.', keyTerm: 'Amanah', keyMeaning: 'Trustworthiness and fulfilling responsibilities faithfully.', exampleQ: 'Why must traders give accurate measurements?', exampleA: 'Fairness builds trust and pleases Allah.' },
      },
    },
  },
  {
    subjectId: 'business-studies',
    titleMap: {
      'JSS 1': {
        'First Term': { title: 'Introduction to Business Studies & Office', summary: 'Commerce, office practice, bookkeeping, and career opportunities.', keyTerm: 'Office', keyMeaning: 'A place where clerical, planning, and administrative work is carried out.', exampleQ: 'Name two qualities of a good receptionist.', exampleA: 'Politeness and neat appearance.' },
        'Second Term': { title: 'Commerce, Trade & Production', summary: 'Primary, secondary, and tertiary production and home trade.', keyTerm: 'Trade', keyMeaning: 'The buying and selling of goods and services.', exampleQ: 'Difference between wholesale and retail?', exampleA: 'Wholesalers buy in bulk; retailers sell in small units to final consumers.' },
        'Third Term': { title: 'Keyboarding & Basic Bookkeeping', summary: 'Home row keys, finger placement, and recording daily cash.', keyTerm: 'Home Row', keyMeaning: 'The middle row of keys (ASDF JKL;) where fingers rest when typing.', exampleQ: 'Why do businesses keep records?', exampleA: 'To track money coming in, money spent, and profit or loss.' },
      },
      'JSS 2': {
        'First Term': { title: 'Insurance & Banking Services', summary: 'How banks keep money safe and how insurance reduces financial risk.', keyTerm: 'Insurance', keyMeaning: 'An arrangement providing financial protection against specific loss.', exampleQ: 'Name two types of bank accounts.', exampleA: 'Savings account and current account.' },
        'Second Term': { title: 'Entrepreneurship & Small Businesses', summary: 'Turning useful skills into honest businesses serving your community.', keyTerm: 'Entrepreneur', keyMeaning: 'A person who spots a need and starts a business to solve it.', exampleQ: 'State two qualities of a successful entrepreneur.', exampleA: 'Creativity and hard work.' },
        'Third Term': { title: 'Cash Books & Double Entry Principle', summary: 'Debit the receiver, credit the giver.', keyTerm: 'Double Entry', keyMeaning: 'Every business transaction has two sides: one debit and one credit.', exampleQ: 'Which side records money received in a Cash Book?', exampleA: 'The Debit (left) side.' },
      },
      'JSS 3': {
        'First Term': { title: 'Consumer Protection & Advertising', summary: 'Comparing honest product information and avoiding misleading adverts.', keyTerm: 'Advertising', keyMeaning: 'Informing the public about goods and services to encourage buying.', exampleQ: 'Give one benefit of honest advertising.', exampleA: 'It helps buyers make informed choices.' },
        'Second Term': { title: 'Trial Balance & Trading Account', summary: 'Checking arithmetic accuracy of ledgers and finding Gross Profit.', keyTerm: 'Gross Profit', keyMeaning: 'Sales revenue minus Cost of Goods Sold.', exampleQ: 'If Sales = ₦50,000 and Cost = ₦32,000, find Gross Profit.', exampleA: '₦18,000.' },
        'Third Term': { title: 'Business Plan & BECE Revision', summary: 'Preparing a neat business idea, costing, and reviewing bookkeeping.', keyTerm: 'Budget', keyMeaning: 'A written plan showing expected income and expenses.', exampleQ: 'Why is budgeting smart for a young student?', exampleA: 'It prevents overspending and encourages saving.' },
      },
    },
  },
  {
    subjectId: 'agricultural-science',
    titleMap: {
      'JSS 1': {
        'First Term': { title: 'Importance of Agriculture & Forms', summary: 'Food, clothing, shelter, jobs, and foreign exchange from farming.', keyTerm: 'Subsistence Farming', keyMeaning: 'Growing crops mainly to feed the farmer’s family.', exampleQ: 'Give two differences between subsistence and commercial farming.', exampleA: 'Commercial farming uses larger land and machinery to sell for profit.' },
        'Second Term': { title: 'Classification of Crops & Farm Animals', summary: 'Cereals, legumes, tubers, fruits, and livestock roles.', keyTerm: 'Legumes', keyMeaning: 'Protein-rich crops like beans and groundnuts that enrich soil nitrogen.', exampleQ: 'Give two examples of tuber crops grown in Nigeria.', exampleA: 'Yam and cassava.' },
        'Third Term': { title: 'Simple Farm Tools & Maintenance', summary: 'Cutlass, hoe, rake, watering can — keeping tools clean and rust-free.', keyTerm: 'Rust Prevention', keyMeaning: 'Cleaning, drying, and oiling metal blades after use.', exampleQ: 'Why should metal tools be dried before storage?', exampleA: 'To prevent rusting.' },
      },
      'JSS 2': {
        'First Term': { title: 'Soil Science & Fertility', summary: 'Sandy, loamy, and clayey soils — why loamy soil is best for crops.', keyTerm: 'Loamy Soil', keyMeaning: 'A balanced mix of sand, clay, silt, and humus ideal for plant growth.', exampleQ: 'Which soil holds water too tightly and gets waterlogged?', exampleA: 'Clayey soil.' },
        'Second Term': { title: 'Crop Propagation & Cultural Practices', summary: 'Planting by seeds or cuttings, weeding, mulching, and irrigation.', keyTerm: 'Mulching', keyMeaning: 'Covering soil around plants with dry leaves to keep moisture in.', exampleQ: 'Give one crop grown by stem cutting.', exampleA: 'Cassava.' },
        'Third Term': { title: 'Livestock Housing & Feeding', summary: 'Balanced rations, clean water, and tidy pens for healthy animals.', keyTerm: 'Ration', keyMeaning: 'The amount of balanced feed given to an animal in a day.', exampleQ: 'Why should poultry pens be kept dry and airy?', exampleA: 'To prevent disease and keep birds healthy.' },
      },
      'JSS 3': {
        'First Term': { title: 'Packaging, Storage & Farm Records', summary: 'Reducing post-harvest loss with silos, barns, and cold storage.', keyTerm: 'Farm Record', keyMeaning: 'Written log of all farm activities, sales, and expenses.', exampleQ: 'Give one traditional method of storing yam.', exampleA: 'Yam barn.' },
        'Second Term': { title: 'Agricultural Marketing & Cooperatives', summary: 'Moving produce cleanly from farm to market for fair pricing.', keyTerm: 'Cooperative', keyMeaning: 'Farmers pooling resources to buy supplies and sell crops better.', exampleQ: 'List one advantage of joining a cooperative.', exampleA: 'Stronger bargaining power and access to credit.' },
        'Third Term': { title: 'Agribusiness & BECE Review', summary: 'Export crops like cocoa, cashew, sesame, and oil palm.', keyTerm: 'Cash Crop', keyMeaning: 'A crop grown mainly for sale and income.', exampleQ: 'Name two Nigerian export crops.', exampleA: 'Cocoa and sesame.' },
      },
    },
  },
  {
    subjectId: 'home-economics',
    titleMap: {
      'JSS 1': {
        'First Term': { title: 'Personal Hygiene & Good Grooming', summary: 'Daily care of teeth, skin, hair, nails, and school uniforms.', keyTerm: 'Personal Hygiene', keyMeaning: 'Clean habits that protect your health and boost confidence.', exampleQ: 'How often should you brush your teeth daily?', exampleA: 'At least twice (morning and before bed).' },
        'Second Term': { title: 'Healthy Eating & Food Groups', summary: 'Balancing energy-giving, body-building, and protective foods.', keyTerm: 'Balanced Diet', keyMeaning: 'A meal containing all food nutrients in the right proportions.', exampleQ: 'Give two Nigerian examples of body-building foods.', exampleA: 'Beans, fish, eggs, or meat.' },
        'Third Term': { title: 'Care of Clothing & Simple Stitches', summary: 'Running stitch, hemming, washing, and ironing neatly.', keyTerm: 'Running Stitch', keyMeaning: 'A simple basic stitch used for joining two pieces of fabric.', exampleQ: 'Why sort white and colored clothes before washing?', exampleA: 'So dye from colored clothes does not stain white clothes.' },
      },
      'JSS 2': {
        'First Term': { title: 'Family Resources & Decision Making', summary: 'Managing time, money, and energy wisely at home.', keyTerm: 'Resource', keyMeaning: 'Anything useful that helps a family achieve its goals.', exampleQ: 'Give two examples of non-human resources.', exampleA: 'Money and household tools.' },
        'Second Term': { title: 'Kitchen Safety & Food Hygiene', summary: 'Preventing burns, cuts, and food spoilage while cooking.', keyTerm: 'Food Hygiene', keyMeaning: 'Clean handling and storage that keep food safe to eat.', exampleQ: 'Why wash hands before handling food?', exampleA: 'To remove germs that can cause stomach illness.' },
        'Third Term': { title: 'Home Maintenance & Interior Care', summary: 'Ventilation, sweeping, waste disposal, and neat rooms.', keyTerm: 'Ventilation', keyMeaning: 'Allowing fresh air to flow freely into rooms.', exampleQ: 'Why is proper ventilation important?', exampleA: 'It keeps indoor air fresh and reduces germs.' },
      },
      'JSS 3': {
        'First Term': { title: 'Textiles & Sewing Basics', summary: 'Natural vs synthetic fibers and garment care labels.', keyTerm: 'Natural Fiber', keyMeaning: 'Cloth material made from plants or animals, like cotton or wool.', exampleQ: 'Give one advantage of cotton in warm Nigerian weather.', exampleA: 'It absorbs sweat and allows skin to breathe.' },
        'Second Term': { title: 'Meal Planning & Consumer Education', summary: 'Planning nutritious, affordable meals for every family member.', keyTerm: 'Meal Planning', keyMeaning: 'Choosing dishes ahead so meals are nutritious and fit the budget.', exampleQ: 'State one factor to consider when planning meals.', exampleA: 'Age, health needs, season, and budget.' },
        'Third Term': { title: 'Adolescent Development & BECE Prep', summary: 'Healthy self-esteem, hygiene, and responsible family living.', keyTerm: 'Self-Esteem', keyMeaning: 'Believing in your own worth and abilities respectfully.', exampleQ: 'Give one positive habit during teenage years.', exampleA: 'Balanced nutrition, regular exercise, and adequate sleep.' },
      },
    },
  },
  {
    subjectId: 'phe',
    titleMap: {
      'JSS 1': {
        'First Term': { title: 'Physical Fitness & Warm-Up', summary: 'Strength, flexibility, endurance, and safe stretching before sports.', keyTerm: 'Warm-Up', keyMeaning: 'Light exercises done before sports to prepare muscles and prevent injury.', exampleQ: 'Name two components of physical fitness.', exampleA: 'Speed and endurance.' },
        'Second Term': { title: 'Track & Field Basics', summary: 'Sprint starts, relay baton exchange, and long jump rules.', keyTerm: 'Relay Race', keyMeaning: 'A team track race where runners pass a baton smoothly.', exampleQ: 'How many runners form one standard relay team?', exampleA: 'Four.' },
        'Third Term': { title: 'First Aid & Recreation', summary: 'Treating minor cuts, nosebleeds, and staying active safely.', keyTerm: 'First Aid', keyMeaning: 'Immediate helpful care given to an injured person before a doctor arrives.', exampleQ: 'Name two items found in a First Aid box.', exampleA: 'Bandage and antiseptic.' },
      },
      'JSS 2': {
        'First Term': { title: 'Posture & Body Mechanics', summary: 'Standing, sitting, and carrying heavy schoolbags correctly.', keyTerm: 'Posture', keyMeaning: 'The way you hold your body when sitting, standing, or walking.', exampleQ: 'Why wear a backpack on both shoulders?', exampleA: 'To balance weight and protect the spine.' },
        'Second Term': { title: 'Team Games: Football & Table Tennis', summary: 'Basic passes, court dimensions, teamwork, and sportsmanship.', keyTerm: 'Sportsmanship', keyMeaning: 'Playing fairly and respecting teammates, opponents, and referees.', exampleQ: 'How many players per football team are on the pitch at once?', exampleA: 'Eleven.' },
        'Third Term': { title: 'Disease Prevention & Clean Water', summary: 'Preventing malaria, cholera, and staying hydrated.', keyTerm: 'Vector', keyMeaning: 'An organism like a mosquito that spreads disease.', exampleQ: 'How can families prevent mosquito bites at night?', exampleA: 'Sleeping under insecticide-treated nets and clearing stagnant water.' },
      },
      'JSS 3': {
        'First Term': { title: 'Non-Communicable Diseases & Nutrition', summary: 'Active lifestyles prevent hypertension, diabetes, and fatigue.', keyTerm: 'Hydration', keyMeaning: 'Drinking enough clean water to keep the body functioning well.', exampleQ: 'Give one way regular exercise supports the heart.', exampleA: 'It strengthens the heart muscle and improves blood flow.' },
        'Second Term': { title: 'Sports Injuries & Safety Equipment', summary: 'R.I.C.E. care for sprains and safe warm-down routines.', keyTerm: 'Sprain', keyMeaning: 'A stretched or torn ligament around a joint such as the ankle.', exampleQ: 'What does “R” stand for in R.I.C.E.?', exampleA: 'Rest.' },
        'Third Term': { title: 'Career Paths in Sports & BECE Prep', summary: 'Coaching, physiotherapy, refereeing, and health education.', keyTerm: 'Referee', keyMeaning: 'The official ensuring fair play and rules in a match.', exampleQ: 'Name one benefit of daily sleep for teen athletes.', exampleA: 'Helps muscles recover and sharpens concentration.' },
      },
    },
  },
  {
    subjectId: 'cca',
    titleMap: {
      'JSS 1': {
        'First Term': { title: 'Elements of Art & Drawing', summary: 'Line, shape, color, texture, and value in everyday objects.', keyTerm: 'Primary Colors', keyMeaning: 'Red, yellow, and blue — colors that cannot be mixed from others.', exampleQ: 'What color do you get when mixing blue and yellow?', exampleA: 'Green.' },
        'Second Term': { title: 'Local Crafts & Music Rudiments', summary: 'Weaving, pottery, tying/dyeing, and reading basic rhythm notes.', keyTerm: 'Tie and Dye', keyMeaning: 'A Nigerian fabric craft creating patterns by tying cloth before dyeing.', exampleQ: 'Which Nigerian city is famous for Adire fabric?', exampleA: 'Abeokuta.' },
        'Third Term': { title: 'Introduction to Drama & Dance', summary: 'Storytelling, stage voice, costumes, and traditional dances.', keyTerm: 'Costume', keyMeaning: 'Clothing worn by actors to show a character’s role.', exampleQ: 'Name one traditional Nigerian musical instrument.', exampleA: 'Talking drum (Gangan), Ogene, or Ekwe.' },
      },
      'JSS 2': {
        'First Term': { title: 'Shading, Perspective & Painting', summary: 'Using light and shadow to make drawings look three-dimensional.', keyTerm: 'Perspective', keyMeaning: 'A drawing technique making far objects appear smaller.', exampleQ: 'Why does a drawing look flat without shading?', exampleA: 'Shading creates the illusion of light, depth, and roundness.' },
        'Second Term': { title: 'Pattern Design & Mosaic', summary: 'Creating balanced repeating designs using paper, beads, or tiles.', keyTerm: 'Mosaic', keyMeaning: 'Art made by arranging small colored pieces together into a picture.', exampleQ: 'Give two materials suitable for paper mosaic.', exampleA: 'Colored paper scraps and glue.' },
        'Third Term': { title: 'Musical Scales & Stage Rehearsal', summary: 'Tonic solfa (d r m f s l t d’) and teamwork in drama.', keyTerm: 'Rehearsal', keyMeaning: 'Practice sessions before a live performance.', exampleQ: 'What are the 8 notes in the tonic solfa scale?', exampleA: 'd, r, m, f, s, l, t, d’.' },
      },
      'JSS 3': {
        'First Term': { title: 'Nigerian Art History (Nok, Benin, Ife)', summary: 'Celebrating ancient terracotta, bronze, and carved masterpieces.', keyTerm: 'Terracotta', keyMeaning: 'Baked clay sculpture famously crafted by the Nok culture.', exampleQ: 'Which ancient Nigerian kingdom is famous for bronze plaques?', exampleA: 'The Benin Kingdom.' },
        'Second Term': { title: 'Graphic Design & Poster Making', summary: 'Combining clear lettering, contrast, and layout to share messages.', keyTerm: 'Typography', keyMeaning: 'The style and neat arrangement of letters in design.', exampleQ: 'Name one rule for an easy-to-read poster.', exampleA: 'Use bold high-contrast letters and avoid overcrowding.' },
        'Third Term': { title: 'Exhibition & BECE Creative Prep', summary: 'Preparing portfolios, curating art, and final music/drama review.', keyTerm: 'Portfolio', keyMeaning: 'A neat folder displaying a student’s best artwork.', exampleQ: 'Why sign and date your artwork?', exampleA: 'To record ownership and track artistic improvement.' },
      },
    },
  },
  {
    subjectId: 'french',
    titleMap: {
      'JSS 1': {
        'First Term': { title: 'Les Salutations (Greetings)', summary: 'Bonjour, bonsoir, comment ça va, merci, and introducing yourself.', keyTerm: 'Bonjour', keyMeaning: 'Good morning / Hello (used politely during the day).', exampleQ: 'How do you say “My name is Chidi” in French?', exampleA: 'Je m’appelle Chidi.' },
        'Second Term': { title: 'Les Chiffres (Numbers 1–50)', summary: 'Counting in French and telling your age and phone digits.', keyTerm: 'J’ai douze ans', keyMeaning: 'I am twelve years old.', exampleQ: 'Translate: “un, deux, trois, quatre, cinq”.', exampleA: 'One, two, three, four, five.' },
        'Third Term': { title: 'À l’École (In the Classroom)', summary: 'Naming books, pens, teachers, desks, and polite requests.', keyTerm: 'Le livre / Le stylo', keyMeaning: 'The book / The pen.', exampleQ: 'What does “Silence, s’il vous plaît” mean?', exampleA: 'Silence, please.' },
      },
      'JSS 2': {
        'First Term': { title: 'Ma Famille & Les Couleurs', summary: 'Talking about parents, siblings, and describing clothes with colors.', keyTerm: 'Mon frère / Ma sœur', keyMeaning: 'My brother / My sister.', exampleQ: 'Translate “La chemise est bleue”.', exampleA: 'The shirt is blue.' },
        'Second Term': { title: 'Les Jours et Les Mois (Days & Months)', summary: 'Lundi to dimanche, Janvier to Décembre, and talking about birthdays.', keyTerm: 'Lundi', keyMeaning: 'Monday.', exampleQ: 'How do you say “Today is Friday”?', exampleA: 'Aujourd’hui, c’est vendredi.' },
        'Third Term': { title: 'Les Verbes Être & Avoir', summary: 'Using “to be” and “to have” in simple everyday sentences.', keyTerm: 'Je suis / J’ai', keyMeaning: 'I am / I have.', exampleQ: 'Fill in: “Nous ___ contents.”', exampleA: 'sommes (Nous sommes contents).' },
      },
      'JSS 3': {
        'First Term': { title: 'Au Marché & La Nourriture', summary: 'Buying items politely, asking prices, and naming common foods.', keyTerm: 'Combien coûte…?', keyMeaning: 'How much does … cost?', exampleQ: 'Translate “Je voudrais du pain, s’il vous plaît.”', exampleA: 'I would like some bread, please.' },
        'Second Term': { title: 'L’Heure et La Routine', summary: 'Telling the time and describing morning-to-evening habits.', keyTerm: 'Il est huit heures', keyMeaning: 'It is eight o’clock.', exampleQ: 'Translate “Je vais à l’école à sept heures.”', exampleA: 'I go to school at seven o’clock.' },
        'Third Term': { title: 'Comprehension & BECE French Review', summary: 'Reading short French dialogues and answering simple questions.', keyTerm: 'Au revoir', keyMeaning: 'Goodbye.', exampleQ: 'What is the opposite of “petit” (small)?', exampleA: 'grand (big/tall).' },
      },
    },
  },
  {
    subjectId: 'nigerian-languages',
    titleMap: {
      'JSS 1': {
        'First Term': { title: 'Greetings & Respect in Yoruba, Igbo & Hausa', summary: 'Polite daily greetings across three major Nigerian languages.', keyTerm: 'Ẹ káàrọ̀ / Ụtụtụ ọma / Ina kwana', keyMeaning: 'Good morning in Yoruba, Igbo, and Hausa respectively.', exampleQ: 'How do you say “Thank you” in Yoruba, Igbo, and Hausa?', exampleA: 'Ẹ ṣé (Yoruba), Daalụ / Imela (Igbo), Nagode (Hausa).' },
        'Second Term': { title: 'Alphabets & Tonal Marks', summary: 'Learning unique letters like ẹ, ọ, ṣ (Yoruba), ị, ọ, ụ (Igbo), and ɓ, ɗ, ƙ (Hausa).', keyTerm: 'Tone Mark', keyMeaning: 'Marks above vowels showing high, mid, or low pitch.', exampleQ: 'Why are tone marks important?', exampleA: 'They show the exact meaning and pronunciation of words.' },
        'Third Term': { title: 'Numbers & Family Names', summary: 'Counting 1–20 and naming mother, father, brother, and sister.', keyTerm: 'Family Words', keyMeaning: 'Ìyá/Bàbá (Yoruba), Nne/Nna (Igbo), Uwa/Uba (Hausa).', exampleQ: 'Say “Welcome” in any one Nigerian language.', exampleA: 'Ẹ káàbọ̀ (Yoruba) / Nnọọ (Igbo) / Barka da zuwa (Hausa).' },
      },
      'JSS 2': {
        'First Term': { title: 'Proverbs & Folktales', summary: 'Moral lessons hidden in traditional stories and wise sayings.', keyTerm: 'Proverb', keyMeaning: 'A short traditional saying teaching wisdom and good conduct.', exampleQ: 'Why do elders use proverbs?', exampleA: 'To pass down wisdom, culture, and gentle correction.' },
        'Second Term': { title: 'Days, Time & Market Words', summary: 'Naming days of the week and simple market expressions.', keyTerm: 'Market Day', keyMeaning: 'Ọjà (Yoruba), Ahịa (Igbo), Kasuwa (Hausa).', exampleQ: 'Why is learning a Nigerian language helpful?', exampleA: 'It strengthens heritage, family bonds, and communication.' },
        'Third Term': { title: 'Simple Sentences & Reading', summary: 'Building clean subject-verb-object sentences in your chosen language.', keyTerm: 'Oral Reading', keyMeaning: 'Reading aloud with clear tone and natural rhythm.', exampleQ: 'Translate “Peace” in Yoruba, Igbo, or Hausa.', exampleA: 'Àlàáfíà (Yoruba), Udo (Igbo), Zaman lafiya (Hausa).' },
      },
      'JSS 3': {
        'First Term': { title: 'Traditional Dressing & Festivals', summary: 'Understanding cultural significance of local attire and celebrations.', keyTerm: 'Heritage', keyMeaning: 'Traditions, languages, and values passed across generations.', exampleQ: 'Name one traditional attire from Nigeria.', exampleA: 'Agbada/Iro & Buba, Isiagu, or Babban Riga.' },
        'Second Term': { title: 'Short Composition & Letter Writing', summary: 'Writing friendly notes politely to elders and classmates.', keyTerm: 'Salutation', keyMeaning: 'Opening respectful greeting at the start of a letter.', exampleQ: 'Why use respectful plural pronouns when addressing elders?', exampleA: 'It shows honor and good home training.' },
        'Third Term': { title: 'Comprehension & BECE Language Prep', summary: 'Practicing reading passages, vocabulary, and oral expression.', keyTerm: 'Fluency', keyMeaning: 'Speaking and reading smoothly with correct meaning.', exampleQ: 'State one way to keep indigenous languages alive.', exampleA: 'Speaking them regularly at home, school, and reading local stories.' },
      },
    },
  },
];

// Generate curriculum entries for all 3 classes x 3 terms cleanly
function expandSpecs(): CurriculumTopicItem[] {
  const result: CurriculumTopicItem[] = [];
  const levels: ClassLevel[] = ['JSS 1', 'JSS 2', 'JSS 3'];
  const terms: Term[] = ['First Term', 'Second Term', 'Third Term'];

  for (const spec of ALL_OTHER_SPECS) {
    for (const level of levels) {
      for (const term of terms) {
        const entry = spec.titleMap[level][term];
        const safeId = `${level.toLowerCase().replace(/\s+/g, '')}-${spec.subjectId}-${term.toLowerCase().replace(/\s+/g, '')}`;
        result.push({
          id: safeId,
          subjectId: spec.subjectId,
          classLevel: level,
          term,
          title: entry.title,
          summary: entry.summary,
          objectives: [
            `Explain the meaning of ${entry.keyTerm}.`,
            `Apply concepts from “${entry.title}” in everyday schoolwork.`,
            `Answer ${level} ${term} revision questions confidently.`,
          ],
          definitions: [{ term: entry.keyTerm, meaning: entry.keyMeaning }],
          explanation: `${entry.summary} In ${level} (${term}), focus on understanding how “${entry.keyTerm}” works using simple real-life examples from your school and community before moving to practice questions.`,
          workedExamples: [
            {
              question: entry.exampleQ,
              steps: [
                `Recall the core definition of ${entry.keyTerm}.`,
                `Connect the question to what is taught in ${level} ${term}.`,
              ],
              answer: entry.exampleA,
            },
          ],
          classwork: [`Define “${entry.keyTerm}” in your own words.`, `Write 2 short notes on “${entry.title}”.`],
          homework: [`Give one real-life example in Nigeria that relates to “${entry.title}”.`],
          revisionQuestions: [entry.exampleQ, `List two key facts from ${entry.title}.`],
        });
      }
    }
  }
  return result;
}

export const ALL_CURRICULUM_TOPICS: CurriculumTopicItem[] = [
  ...CORE_DETAILED_TOPICS,
  ...expandSpecs(),
];

export function getSubjectById(id: string): SubjectDefinition | undefined {
  return SUBJECTS.find((s) => s.id === id);
}

export function getTopicsForFilter(
  classLevel: ClassLevel,
  subjectId?: string,
  term?: Term | 'All Terms',
  customAdminTopics: CurriculumTopicItem[] = []
): CurriculumTopicItem[] {
  const combined = [...ALL_CURRICULUM_TOPICS, ...customAdminTopics];
  return combined.filter((t) => {
    if (t.classLevel !== classLevel) return false;
    if (subjectId && t.subjectId !== subjectId) return false;
    if (term && term !== 'All Terms' && t.term !== term) return false;
    return true;
  });
}
