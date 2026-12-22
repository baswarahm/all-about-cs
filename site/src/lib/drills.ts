/** The CO drill types, in order. Their generators are in islands/co-drills.ts under the same ids. */
export const DRILL_TYPES = [
  { id: 'dec-bin', t: 2, label: 'Decimal to binary' },
  { id: 'bin-dec', t: 2, label: 'Binary to decimal' },
  { id: 'frac', t: 2, label: 'Fractions' },
  { id: 'hex', t: 2, label: 'Hexadecimal' },
  { id: 'oct', t: 2, label: 'Octal' },
  { id: 'twos', t: 3, label: "2's complement (8-bit)" },
  { id: 'reps', t: 3, label: "Sign-magnitude, 1's and 2's" },
  { id: 'addsub', t: 3, label: '8-bit add and subtract, overflow' },
];
