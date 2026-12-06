import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// One-sentence review of a restaurant on the Moon, written for the
// make.fun bounty "One-Sentence Moon Restaurant Review".
// Verdict, atmosphere, complaint and bill, all inside the 240-character limit.
const REVIEW =
  'Four stars: the Earthrise view is unreal, the tasting menu is the same grey rock served twelve ways, and they still charge you for the air.';

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
if (!existsSync(targetDir)) {
  mkdirSync(targetDir, { recursive: true });
}
writeFileSync(join(targetDir, 'entry.txt'), REVIEW, 'utf8');
