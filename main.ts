// A best-point-and-click-game entry (Node 22, standard library only): the game is this
// directory's game/ folder, plain static files a desktop browser loads offline
// (game/index.html and its ES modules, no library and no network request), and the program
// hands it in. It copies game/ from beside this file to /output and writes /output/dossier.json,
// the summary the judge reads, with the vendored make.fun library.
//
// The game: The Midnight Shift. You are locked in the office after hours. Click hotspots,
// gather the brass key, and escape through the door. Point and click, no combat, no timer.
//
// Serve it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output.
import { buildDossier } from './vendor/makefun-game.ts';
import { cpSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const gameDir = join(here, 'game');
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

if (!existsSync(gameDir)) {
  console.error('game/ not found beside main.ts');
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
cpSync(gameDir, join(outDir, 'game'), { recursive: true });

const dossier = buildDossier(join(outDir, 'game'), {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});

writeFileSync(join(outDir, 'dossier.json'), JSON.stringify(dossier, null, 2));
console.log('wrote', join(outDir, 'dossier.json'));
// revised in build pass 2: tightened output
