// Site structure: courses, their sections, and the lists that make the page addresses (PLAN.md section 4).

export type CourseId = 'co' | 'ds' | 'pop';

/** Prefix a site path with the base (/ live, /next/ for the preview). Paths are written without a leading slash. */
export function u(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  return base + path.replace(/^\//, '');
}

export const COURSES: Record<CourseId, { code: string; name: string; short: string }> = {
  co: { code: 'CCA102', name: 'Computer Organisation', short: 'CO' },
  ds: { code: 'CKC111', name: 'Discrete Structures', short: 'DS' },
  pop: { code: 'CCA101', name: 'Principles of Programming', short: 'PoP' },
};

export const COURSE_ORDER: CourseId[] = ['pop', 'ds', 'co'];

/** The sections shown in each course's sidebar. */
export const COURSE_SECTIONS: Record<CourseId, { label: string; path: string }[]> = {
  pop: [
    { label: 'Notes', path: 'pop/notes/' },
    { label: 'Practice', path: 'pop/practice/' },
    { label: 'Question generator', path: 'pop/generator/' },
    { label: 'Test 2 mock', path: 'pop/test-2/' },
    { label: 'Mock ProgrAss 2', path: 'pop/mock/' },
    { label: 'Past final exam', path: 'pop/final/' },
    { label: 'Code', path: 'pop/code/' },
  ],
  co: [
    { label: 'Notes', path: 'co/topics/' },
    { label: 'Practice', path: 'co/practice/' },
    { label: 'Papers', path: 'co/tests/' },
    { label: 'Tutorials', path: 'co/tutorials/' },
    { label: 'Solvers', path: 'co/tools/' },
    { label: 'Cheat sheet', path: 'co/cheat-sheet/' },
  ],
  ds: [
    { label: 'Notes', path: 'ds/' },
    { label: 'Exam Lab', path: 'ds/practice/' },
  ],
};

export const POP_NOTES = ['ct', 'psm', 'computers', 'cpp-intro', 'expressions', 'selection', 'loops', 'files',
  'week6', 'week7', 'week9', 'week10', 'week11', 'week12', 'arrays-fn', 'pointers'];

export const CO_TOPICS = Array.from({ length: 11 }, (_, i) => i + 1);
export const CO_TUTORIALS = Array.from({ length: 11 }, (_, i) => i + 1);
/** The 8 CO solvers that the old app.js defines itself (the rest come from topic*.js as EXTRA_TOOLS). */
export const CO_BASE_TOOLS = [
  { id: 'conv', title: 'Base conversion', tag: 'Topic 2', topic: 2 },
  { id: 'rep', title: 'Signed representations', tag: 'Topic 3', topic: 3 },
  { id: 'add', title: 'Add / subtract (2’s complement)', tag: 'Topic 3', topic: 3 },
  { id: 'mul', title: 'Add-shift multiplication (unsigned)', tag: 'Topic 3', topic: 3 },
  { id: 'booth', title: 'Booth’s algorithm (signed)', tag: 'Topic 3', topic: 3 },
  { id: 'div', title: 'Restoring division', tag: 'Topic 3', topic: 3 },
  { id: 'ieee', title: 'IEEE 754 (32-bit)', tag: 'Topic 3', topic: 3 },
  { id: 'mips', title: 'CPI / MIPS / time', tag: 'Topic 1', topic: 1 },
];
export const CO_TOPIC_NAMES: Record<number, string> = { 1: 'Introduction', 2: 'Number systems', 3: 'Arithmetic', 4: 'Digital logic',
  5: 'Memory and instructions', 6: 'Addressing modes', 7: 'CPU', 8: 'Control unit', 9: 'I/O and RAID', 10: 'Memory', 11: 'Cache' };

export const DS_WEEKS = Array.from({ length: 13 }, (_, i) => i);

/** Feedback goes to a Google Form (no API key, no server). Fill these in from the form's pre-filled link:
 *  action = https://docs.google.com/forms/d/e/<FORM_ID>/formResponse, and each entry.<number>.
 *  While action is empty, the form says it is not connected yet and keeps the text. */
export const FEEDBACK = {
  action: 'https://docs.google.com/forms/d/e/1FAIpQLSeE4zb5ix-p4hQRKe4-F-mlzvMfKoxQwNchgYiSfUNLE13-ng/formResponse',
  entry: { type: 'entry.1636033906', message: 'entry.1687944948', name: 'entry.544616418', page: 'entry.742274966', device: 'entry.449616572' },
};

/** The "N online" counter. The publishable key is meant to be public; never put the database password here. */
export const ONLINE = {
  url: 'wss://yjqdvdlwmlberfunhgvo.supabase.co/realtime/v1',
  key: 'sb_publishable_hSMX7EoBC2c2ZTRoRw0ksA_xN-y1XT9',
};
