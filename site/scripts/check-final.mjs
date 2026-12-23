// Compiles and runs every program of the past final exam page with the local g++ and compares the output.
// Run it by hand after changing src/data/pop-final.ts:  node scripts/check-final.mjs
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import * as F from '../src/data/pop-final.ts';

const dir = mkdtempSync(join(tmpdir(), 'final-'));
let bad = 0, n = 0;
const run = (name, code, tests) => {
  const src = join(dir, `${name}.cpp`), exe = join(dir, `${name}.exe`);
  writeFileSync(src, code);
  try { execFileSync('g++', ['-std=c++17', '-Wall', '-Wextra', '-Werror', src, '-o', exe], { stdio: 'pipe' }); }
  catch (e) { bad++; console.log(`BAD ${name}: does not compile\n${e.stderr}`); return; }
  for (const [stdin, want] of tests) {
    n++;
    const out = spawnSync(exe, { input: stdin, cwd: dir, encoding: 'utf8', timeout: 5000 }).stdout.replace(/\r/g, '');
    const ok = want instanceof RegExp ? want.test(out) : out.trim() === want;
    if (!ok) { bad++; console.log(`BAD ${name} <${stdin}>\n got: ${JSON.stringify(out)}\n want: ${want}`); }
  }
};
const HEAD = '#include <iostream>\n#include <fstream>\n#include <string>\n#include <cmath>\nusing namespace std;\n';
const part = Object.fromEntries(F.FINAL.flatMap((q) => q.parts).map((p) => [p.id, p]));
const main = (body, before = '') => `${HEAD}${before}\nint main() {\n${body}\nreturn 0;\n}`;

run('q1a', main('int a; while (cin >> a) cout << checkNumber(a);', part.q1a.code), [['121 1331 123 7 10', '11010']]);
run('q1b', main('int n;\n' + part.q1b.code), [['8', '0 1 1 2 3 5 8 13']]);
run('q1c', main(part.q1c.code + '\ncout << sum;'), [['', '100']]);
run('q1d', main('int num;\n' + part.q1d.code), [['7', /7 x 1 = 7\n7 x 2 = 14\n[\s\S]*7 x 12 = 84\n$/]]);
const trace = 'Processing 1, total = 1\nProcessing 2, total = 3\nProcessing 4, total = 7\nProcessing 5, total = 12\nProcessing 7, total = 19\nThreshold reached.\nFinal total = 19';
run('q1e', main(part.q1ei.code), [['', trace]]);
run('q1erun', F.TRACE, [['', trace]]);
run('q2a', F.DISTANCE, [['', 'The Sun is 1.49598e+11 meters away.\nThe Sun is 149597896704 meters away.']]);
run('q2afixed', main('float d = 1.495979E11; double e = 1.495979E11; cout << fixed << d << "\\n"; cout.precision(0); cout << e;'), [['', '149597896704.000000\n149597900000']]);
run('q2b', F.ARMSTRONG, [...[153, 1634, 370, 9474, 5, 1].map((x) => [String(x), `Enter a number: ${x} is an Armstrong number.`]),
  ...[10, 154, 1635].map((x) => [String(x), `Enter a number: ${x} is not an Armstrong number.`]), ['0', 'Enter a number: Please enter a positive integer.']]);
const files = 'string REVIEWS_FILE = "reviews.txt";\n';
writeFileSync(join(dir, 'reviews.txt'), F.REVIEWS);
run('q2cii', main('topThreeHotels();', files + F.TOP_THREE), [['', 'Top 3 hotels by average rating:\n1. Grand Imperial Hotel (5)\n2. Seaview Resort (5)\n3. Sunrise Deluxe Hotel (5)']]);
// add through addReview, after a menu choice, then read the file back
run('q2ci', main('int c; cin >> c; cin.ignore(); addReview();', files + F.ADD_REVIEW), [['4\nU102\n9\n1\nToo loud at night\nSeaview Resort\n', /Rating must be 1 to 5: [\s\S]*Review added\.\n$/]]);
const after = readFileSync(join(dir, 'reviews.txt'), 'utf8').replace(/\r/g, '');
n++; if (after !== F.REVIEWS + 'U102\t1\tToo loud at night\tSeaview Resort\n') { bad++; console.log('BAD addReview file:', JSON.stringify(after.slice(-80))); }
run('q2ciiAgain', main('topThreeHotels();', files + F.TOP_THREE), [['', 'Top 3 hotels by average rating:\n1. Grand Imperial Hotel (5)\n2. Sunrise Deluxe Hotel (5)\n3. Urban Heights Hotel (4.5)']]);
// a hotel that is pushed out of the top three must not come back, and fewer than three hotels is fine
writeFileSync(join(dir, 'reviews.txt'), 'a\t1\tx\tA\na\t2\tx\tB\na\t3\tx\tC\na\t4\tx\tD\na\t1\tx\tA\na\t5\tx\tB\n');
run('q2ciiShift', main('topThreeHotels();', files + F.TOP_THREE), [['', 'Top 3 hotels by average rating:\n1. D (4)\n2. B (3.5)\n3. C (3)']]);
writeFileSync(join(dir, 'reviews.txt'), 'a\t2\tx\tA');
run('q2ciiOne', main('topThreeHotels();', files + F.TOP_THREE), [['', 'Top 3 hotels by average rating:\n1. A (2)']]);
run('q3a', F.HEIGHTS, [['', 'Sum of heights = 58']]);
run('q3b', main(F.TEMP + '\nfor (auto &r : temp) for (int v : r) cout << v << " ";'), [['', '6 8 12 9 17 5 10 6 14 13 16 20']]);
run('q3c', main('double x3 = k(g(2) + h(2)); cout << k(2) << " " << h(2) << " " << g(2) << " " << x3;', 'double f(double); double g(double); double h(double); double k(double);\n' + part.q3c.code), [['', '6 9 36 92']]);
run('q4a', part.q4a.run.code, [['', '2.5\nThe second number cannot be divided by the first number because the first number is 0.']]);
run('q4b', part.q4b.run.code, [['', '13']]);
run('q4c', main(`${part.q4c.code}\n${F.NUMPTR}\ncout << num;`), [['', '10']]);
run('q4d', F.POINTERS, [['', '35 27\n27 27']]);
run('q4dpart', main(part.q4d.code), [['', '35 27\n27 27']]);
rmSync(dir, { recursive: true, force: true });
const marks = F.FINAL.map((q) => q.parts.reduce((a, p) => a + p.marks, 0));
console.log(`${n} checks, ${bad} bad. Marks per question: ${marks.join(', ')}.`);
process.exit(bad || marks.some((m) => m !== 25) ? 1 : 0);
