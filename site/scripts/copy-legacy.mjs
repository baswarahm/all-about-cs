// Copies the old PoP scripts that the new pages reuse (g++ runner, program builder, generator, lockdown, offline
// interpreter) into public/legacy/pop/. They stay written in one place (main); this runs before dev and build.
import { cpSync, mkdirSync } from 'node:fs';
const FROM = '../principles-of-programming/';
const TO = 'public/legacy/pop/';
mkdirSync(TO, { recursive: true });
for (const f of ['assets/runner.js', 'assets/build-source.js', 'assets/generator.js', 'assets/lockdown.js', 'vendor/jscpp.bundle.js', 'vendor/JSCPP-LICENSE.txt']) {
  cpSync(FROM + f, TO + f.split('/').pop());
}
console.log('copied legacy PoP scripts to', TO);
