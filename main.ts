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
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const gameDir = join(here, 'game');
const shotsDir = join(here, 'screenshots');

mkdirSync(outDir, { recursive: true });

if (existsSync(gameDir)) {
  cpSync(gameDir, join(outDir, 'game'), { recursive: true });
}

const screenshots = existsSync(shotsDir)
  ? ['1-start.jpg', '2-play.jpg', '3-end.jpg']
      .map((name) => join(shotsDir, name))
      .filter((p) => existsSync(p))
  : [];

writeFileSync(
  join(outDir, 'dossier.json'),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
  }),
);

console.log('The Midnight Shift handed to', outDir);
