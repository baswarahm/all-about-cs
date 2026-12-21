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
    { label: 'Mock ProgrAss 2', path: 'pop/mock/' },
    { label: 'Code', path: 'pop/code/' },
  ],
  co: [
    { label: 'Topics', path: 'co/topics/' },
    { label: 'Practice', path: 'co/practice/' },
    { label: 'Tests', path: 'co/tests/' },
    { label: 'Tutorials', path: 'co/tutorials/' },
    { label: 'Tools', path: 'co/tools/' },
    { label: 'Cheat sheet', path: 'co/cheat-sheet/' },
  ],
  ds: [
    { label: 'Weeks', path: 'ds/weeks/' },
  ],
};

export const POP_NOTES = ['ct', 'psm', 'computers', 'cpp-intro', 'expressions', 'selection', 'loops', 'files',
  'week6', 'week7', 'week9', 'week10', 'week11', 'week12', 'arrays-fn', 'pointers'];

export const CO_TOPICS = Array.from({ length: 11 }, (_, i) => i + 1);
export const CO_TUTORIALS = Array.from({ length: 11 }, (_, i) => i + 1);
export const CO_TOOLS = ['conv', 'rep', 'add', 'mul', 'booth', 'div', 'ieee', 'mips', 'bool', 'ff', 'mem', 'endian',
  'naddr', 'modes', 'pipe', 'micro', 'raid', 'memchip', 'hamming', 'cache'];

export const DS_WEEKS = Array.from({ length: 13 }, (_, i) => i);
