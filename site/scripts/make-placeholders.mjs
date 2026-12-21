// Phase 1: writes a placeholder page for every address in PLAN.md section 4.
// Run once: node scripts/make-placeholders.mjs. Real pages replace these file by file in later phases.
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';

const LIVE = 'https://cs2627.dev/';
const POP = LIVE + 'principles-of-programming/';
const CO = LIVE + 'computer-organisation/';
const DS = LIVE + 'discrete-structures/';

function page(file, { title, course, phase, what, live, paths }) {
  const out = join('src/pages', file);
  if (existsSync(out)) return;   // never overwrite a real page
  mkdirSync(dirname(out), { recursive: true });
  const layout = course ? 'Course' : 'Base';
  const depth = file.split('/').length - 1;
  const up = '../'.repeat(depth + 1);
  const fm = [
    `import ${layout} from '${up}layouts/${layout}.astro';`,
    `import Planned from '${up}components/Planned.astro';`,
  ];
  let titleExpr = JSON.stringify(title), liveExpr = live ? JSON.stringify(live) : 'undefined';
  if (paths) {
    fm.push(`import { ${paths.list} } from '${up}lib/site';`);
    fm.push(`export function getStaticPaths() { return ${paths.list}.map((v) => ({ params: { ${paths.param}: String(v) } })); }`);
    fm.push(`const { ${paths.param} } = Astro.params;`);
    titleExpr = '`' + title + '`';
    liveExpr = live ? '`' + live + '`' : 'undefined';
  }
  const props = course ? `title={${titleExpr}} course="${course}"` : `title={${titleExpr}}`;
  const body = `---\n${fm.join('\n')}\n---\n<${layout} ${props}>\n  ${course ? '' : '<div class="prose">\n  '}<h1>{${titleExpr}}</h1>\n  <Planned phase={${phase}} what=${JSON.stringify(what)} live={${liveExpr}} />\n${course ? '' : '  </div>\n'}</${layout}>\n`;
  writeFileSync(out, body);
  console.log('wrote', out);
}

// whole site
page('review.astro', { title: 'Review', phase: 6, what: 'spaced review of the questions you missed or were unsure about' });
page('progress.astro', { title: 'Progress', phase: 6, what: 'how well you know each topic, and your weak topics' });
page('exams.astro', { title: 'Exams and deadlines', phase: 2, what: 'every test, deadline and final exam for all three courses', live: LIVE });
page('search.astro', { title: 'Search', phase: 7, what: 'search across all notes' });

// PoP
page('pop/index.astro', { title: 'Principles of Programming', course: 'pop', phase: 3, what: 'the course overview', live: POP });
page('pop/notes/index.astro', { title: 'Notes', course: 'pop', phase: 3, what: 'all notes with Try it code', live: POP + '#/material' });
page('pop/notes/[id].astro', { title: 'Notes: ${id}', course: 'pop', phase: 3, what: 'this notes page', live: POP + '#/material/${id}', paths: { list: 'POP_NOTES', param: 'id' } });
page('pop/practice/index.astro', { title: 'Practice', course: 'pop', phase: 3, what: 'the problem bank, checked by real g++', live: POP + '#/progass' });
page('pop/generator.astro', { title: 'Question generator', course: 'pop', phase: 3, what: 'endless new CodeRunner-style questions', live: POP + '#/generator' });
page('pop/mock.astro', { title: 'Mock ProgrAss 2', course: 'pop', phase: 3, what: 'the 2-hour mock with lockdown', live: POP + '#/progass' });
page('pop/code.astro', { title: 'Code', course: 'pop', phase: 3, what: 'a C++ scratchpad', live: POP + '#/playground' });
page('pop/archive/index.astro', { title: 'Archive', course: 'pop', phase: 3, what: 'ProgrAss 1 and Test 1 pages', live: POP + '#/archive' });
page('pop/archive/test-1.astro', { title: 'Test 1 mock (archived)', course: 'pop', phase: 3, what: 'the archived Test 1 mock', live: POP + '#/quiz' });

// CO
page('co/index.astro', { title: 'Computer Organisation', course: 'co', phase: 4, what: 'the course overview', live: CO });
page('co/topics/index.astro', { title: 'Topics', course: 'co', phase: 4, what: 'Topics 1 to 11', live: CO });
page('co/topics/[n].astro', { title: 'Topic ${n}', course: 'co', phase: 4, what: 'the notes for this topic', live: CO + '#learn/t${n}', paths: { list: 'CO_TOPICS', param: 'n' } });
page('co/practice.astro', { title: 'Practice', course: 'co', phase: 4, what: 'question banks with new numbers every time', live: CO });
page('co/tests.astro', { title: 'Tests', course: 'co', phase: 4, what: 'test-style papers', live: CO });
page('co/tutorials/index.astro', { title: 'Tutorials', course: 'co', phase: 4, what: 'worked answers for Tutorials 1 to 11', live: CO });
page('co/tutorials/[n].astro', { title: 'Tutorial ${n}', course: 'co', phase: 4, what: 'worked answers for this tutorial', live: CO, paths: { list: 'CO_TUTORIALS', param: 'n' } });
page('co/tools/index.astro', { title: 'Tools', course: 'co', phase: 4, what: 'calculators that show every step', live: CO });
page('co/tools/[id].astro', { title: 'Tool: ${id}', course: 'co', phase: 4, what: 'this calculator', live: CO + '#tools/${id}', paths: { list: 'CO_TOOLS', param: 'id' } });
page('co/cheat-sheet.astro', { title: 'Cheat sheet', course: 'co', phase: 4, what: 'formulas on one page', live: CO });
page('co/archive.astro', { title: 'Archive', course: 'co', phase: 4, what: 'older material', live: CO });

// DS
page('ds/index.astro', { title: 'Discrete Structures', course: 'ds', phase: 5, what: 'the course overview', live: DS });
page('ds/weeks/index.astro', { title: 'Weeks', course: 'ds', phase: 5, what: 'notes and tools for every week', live: DS });
page('ds/weeks/[n].astro', { title: 'Week ${n}', course: 'ds', phase: 5, what: 'the notes, tools and checks for this week', live: DS, paths: { list: 'DS_WEEKS', param: 'n' } });
