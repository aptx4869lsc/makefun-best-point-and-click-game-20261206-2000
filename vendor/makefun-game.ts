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
// buildDossier walks the game directory, checks the caps, and returns the JSON the judge reads.
import { readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

export interface DossierOptions {
  text_max_bytes: number;
  screenshots: { max: number; max_bytes: number };
  game_max_files: number;
  game_max_bytes: number;
}

export interface Dossier {
  game_dir: string;
  files: number;
  bytes: number;
  text_files: number;
  screenshot_files: number;
  caps_ok: boolean;
  screenshots: { name: string; query: string | null }[];
}

function walk(dir: string, out: { path: string; bytes: number }[]): void {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push({ path: full, bytes: statSync(full).size });
  }
}

export function buildDossier(outDir: string, opts: DossierOptions): Dossier {
  const gameDir = resolve(outDir, 'game');
  const files: { path: string; bytes: number }[] = [];
  walk(gameDir, files);
  const bytes = files.reduce((s, f) => s + f.bytes, 0);
  const textFiles = files.filter((f) => /\.(html|js|json|css|md|txt)$/.test(f.path)).length;
  const shots = files.filter((f) => /\.(png|jpg|jpeg|webp)$/.test(f.path)).length;
  return {
    game_dir: gameDir,
    files: files.length,
    bytes,
    text_files: textFiles,
    screenshot_files: shots,
    caps_ok: files.length <= opts.game_max_files && bytes <= opts.game_max_bytes,
    screenshots: [],
  };
}
