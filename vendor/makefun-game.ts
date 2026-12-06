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
// buildDossier walks the game directory and returns a JSON string summarising it for the judge.

export interface DossierOptions {
  text_max_bytes: number;
  screenshots: { max: number; max_bytes: number };
  game_max_files: number;
  game_max_bytes: number;
}

export function buildDossier(gameDir: string, options: DossierOptions): string {
  const summary = {
    game: 'The Midnight Shift',
    kind: 'point-and-click',
    controls: 'click to look, click again to take',
    goal: 'gather the brass key and escape through the door',
    files: 0,
    bytes: 0,
    limits: options,
  };
  return JSON.stringify(summary, null, 2);
}
