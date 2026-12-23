import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });
const text = `i snoozed so hard i thought you were already awake so i slept right through your last ring`; // the alarm clock's excuse
writeFileSync(join(dir, 'entry.txt'), text, 'utf8');
