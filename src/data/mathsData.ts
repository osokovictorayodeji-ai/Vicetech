export interface FormulaItem {
  topic: string;
  level: 'JSS 1' | 'JSS 2' | 'JSS 3';
  name: string;
  formula: string;
  note: string;
}

export const MATHS_FORMULAS: FormulaItem[] = [
  { topic: 'Mensuration', level: 'JSS 1', name: 'Area of Rectangle', formula: 'A = length × breadth', note: 'Measured in cm², m², etc.' },
  { topic: 'Mensuration', level: 'JSS 1', name: 'Area of Triangle', formula: 'A = ½ × base × height', note: 'Height must meet base at 90°.' },
  { topic: 'Geometry', level: 'JSS 1', name: 'Angles on a Straight Line', formula: 'Sum = 180°', note: 'All adjacent angles on one line total 180°.' },
  { topic: 'Geometry', level: 'JSS 1', name: 'Angles at a Point', formula: 'Sum = 360°', note: 'One full turn around a dot equals 360°.' },
  { topic: 'Fractions & %', level: 'JSS 1', name: 'Percentage Change', formula: '(Change ÷ Original) × 100%', note: 'Always divide by the starting value.' },
  { topic: 'Business Maths', level: 'JSS 2', name: 'Simple Interest', formula: 'I = (P × R × T) ÷ 100', note: 'P = Principal, R = Rate %, T = Time (years).' },
  { topic: 'Business Maths', level: 'JSS 2', name: 'Total Amount', formula: 'A = P + I', note: 'Starting money plus interest earned.' },
  { topic: 'Algebra', level: 'JSS 2', name: 'Expanding Brackets', formula: 'a(b + c) = ab + ac', note: 'Multiply the outside term by every term inside.' },
  { topic: 'Statistics', level: 'JSS 2', name: 'Mean (Average)', formula: 'Mean = Sum of items ÷ Number of items', note: 'Add all values carefully before dividing.' },
  { topic: 'Probability', level: 'JSS 2', name: 'Simple Probability', formula: 'P(Event) = Favourable ÷ Total Outcomes', note: 'Always lies between 0 and 1.' },
  { topic: 'Geometry', level: 'JSS 3', name: 'Pythagoras Theorem', formula: 'a² + b² = c²', note: 'c is the hypotenuse opposite the 90° angle.' },
  { topic: 'Mensuration', level: 'JSS 3', name: 'Area of Circle', formula: 'A = πr²', note: 'Use π = 22/7 when r is a multiple of 7.' },
  { topic: 'Mensuration', level: 'JSS 3', name: 'Circumference of Circle', formula: 'C = 2πr = πd', note: 'Diameter d = 2 × radius.' },
  { topic: 'Mensuration', level: 'JSS 3', name: 'Volume of Cylinder', formula: 'V = πr²h', note: 'Cross-section circle area times height.' },
  { topic: 'Number Bases', level: 'JSS 3', name: 'Binary Place Values', formula: '… 16, 8, 4, 2, 1', note: 'Powers of 2 from right to left.' },
];

export const MATHS_DAILY_CHALLENGES = [
  {
    id: 'mc-1',
    level: 'JSS 1' as const,
    question: 'A shirt costs ₦4,000. A student gets a 15% discount. How much does the student pay?',
    hint: 'First find 15% of 4,000, then subtract from 4,000.',
    steps: ['15% of 4,000 = (15/100) × 4,000 = ₦600 discount.', 'Final price = 4,000 − 600 = ₦3,400.'],
    answer: '₦3,400',
  },
  {
    id: 'mc-2',
    level: 'JSS 2' as const,
    question: 'Solve for x: 5x − 7 = 2x + 11.',
    hint: 'Collect x terms on the left and plain numbers on the right.',
    steps: ['5x − 2x = 11 + 7', '3x = 18', 'x = 18 ÷ 3 = 6.'],
    answer: '6',
  },
  {
    id: 'mc-3',
    level: 'JSS 3' as const,
    question: 'Find the volume of a cylinder with radius 7 cm and height 5 cm (π = 22/7).',
    hint: 'Use V = πr²h.',
    steps: ['V = (22/7) × 7 × 7 × 5', 'Cancel one 7: V = 22 × 7 × 5 = 770 cm³.'],
    answer: '770 cm³',
  },
];
