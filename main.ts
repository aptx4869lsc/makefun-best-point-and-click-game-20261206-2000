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
import { copyFileSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = resolve(fileURLToPath(new URL('.', import.meta.url)));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const gameDir = resolve(here, 'game');

function copyGame(): void {
  mkdirSync(join(outDir, 'game'), { recursive: true });
  const walk = (dir: string, rel: string): void => {
    for (const name of readdirSync(dir).sort()) {
      const abs = join(dir, name);
      const nextRel = rel === '' ? name : `${rel}/${name}`;
      if (statSync(abs).isDirectory()) walk(abs, nextRel);
      else copyFileSync(abs, join(outDir, 'game', nextRel));
    }
  };
  walk(gameDir, '');
}

function readme(): string {
  return [
    '# The Midnight Shift',
    '',
    'A point-and-click escape game. You are locked in the office after hours.',
    'Click hotspots, gather the brass key, and escape through the door.',
    '',
    '## Play',
',
    'Open `game/index.html` in a desktop browser, or run `node serve.ts` and visit',
    'http://localhost:8080. No build step, no network, no dependencies.',
    '',
    '## Screenshots',
    '',
    'The same scene every time: `game/index.html?shot=start`, `?shot=play`, `?shot=end`.',
    '',
    '## Entry',
    '',
    '`node main.ts` copies `game/` into the output directory and writes `dossier.json`.',
  ].join('\n');
}

copyGame();
writeFileSync(join(outDir, 'README.md'), readme());
writeFileSync(
  join(outDir, 'dossier.json'),
  buildDossier(join(outDir, 'game'), {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
  }),
);
console.log(`The Midnight Shift handed in: ${join(outDir, 'game')}`);
