import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
const line = "Sorry I missed standup - my cat sat on my laptop and accidentally submitted my resignation. I've talked her out of it.";
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(`${out}/entry.txt`, line, 'utf8');
const back = readFileSync(`${out}/entry.txt`, 'utf8');
if (back !== line || back.includes('\n') || back.length > 180) throw new Error('entry failed the gate');
