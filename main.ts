import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  'AI stocks outperform Bitcoin over the next 12 months: Bitcoin needs the world to stop trusting money, ' +
  'AI stocks only for it to keep buying — and it always does.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');

const localDir = join(process.cwd(), '.worker-contract-output');
if (existsSync(localDir)) {
  writeFileSync(join(localDir, 'entry.txt'), ENTRY, 'utf8');
}