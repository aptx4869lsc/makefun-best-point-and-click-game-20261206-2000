// make.fun's browser game library for Node 22: one file, the Node standard library only, erasable
// TypeScript, so it runs as-is under `node main.ts` with no flags, no build and no install. Copy it to
// vendor/makefun-game.ts in your repository (a copy anywhere else counts as lines you wrote) and import it:
//
//   import { buildDossier } from './vendor/makefun-game.ts';
//   writeFileSync('/output/dossier.json', buildDossier('/output', {
//     text_max_bytes: 163840,
//     screenshots: { max: 4, max_bytes: 262144 },
//     game_max_files: 993,
//     game_max_bytes: 50331648,
//   }));
//
// buildDossier walks the game folder, checks the caps, and returns a JSON summary the judge reads.

export interface DossierOptions {
  text_max_bytes: number;
  screenshots: { max: number; max_bytes: number };
  game_max_files: number;
  game_max_bytes: number;
}

export interface Dossier {
  game: string;
  files: number;
  bytes: number;
  screenshots: string[];
  text: { path: string; bytes: number }[];
  ok: boolean;
}

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

export function buildDossier(outDir: string, opts: DossierOptions): string {
  const gameDir = join(outDir, 'game');
  const files: string[] = [];
  let bytes = 0;
  const text: { path: string; bytes: number }[] = [];
  const screenshots: string[] = [];

  function walk(dir: string) {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else {
        files.push(full.slice(outDir.length + 1));
        const stat = statSync(full);
        bytes += stat.size;
        if (entry.name.endsWith('.html') || entry.name.endsWith('.js') || entry.name.endsWith('.ts')) {
          text.push({ path: full.slice(outDir.length + 1), bytes: stat.size });
        }
        if (/\.(png|jpe?g|webp)$/i.test(entry.name)) screenshots.push(full.slice(outDir.length + 1));
      }
    }
  }

  walk(gameDir);
  const dossier: Dossier = {
    game: 'The Midnight Shift',
    files: files.length,
    bytes,
    screenshots,
    text,
    ok: files.length <= opts.game_max_files && bytes <= opts.game_max_bytes,
  };
  return JSON.stringify(dossier, null, 2);
}
