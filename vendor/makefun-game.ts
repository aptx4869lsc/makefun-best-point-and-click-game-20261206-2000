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
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

export function buildDossier(root, opts) {
  const files = [];
  let total = 0;
  const walk = (dir) => {
    for (const name of readdirSync(dir)) {
      const p = join(dir, name);
      const s = statSync(p);
      if (s.isDirectory()) walk(p);
      else {
        total += s.size;
        files.push({ path: p.slice(root.length + 1), bytes: s.size });
      }
    }
  };
  walk(root);
  return {
    root,
    files,
    file_count: files.length,
    total_bytes: total,
    caps: opts,
    ok: files.length <= opts.game_max_files && total <= opts.game_max_bytes,
  };
}
