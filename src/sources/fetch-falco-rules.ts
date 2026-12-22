// Refreshes sources/falco-rules/: detection rules that quote what they
// detect (a credential path, a download piped to a shell, a cloud metadata
// address), the benign side of "text that looks dangerous". Network access
// happens only here; conversion stays offline.
//
//   npm run sources:falco-rules
//
// falcosecurity/rules (Apache-2.0) at one pinned commit, the three rule files
// under rules/. Each file is a YAML list; every top-level item (a rule, a
// macro or a list) is kept as the text it has in the file, unchanged, when
// that text matches one of the fixed patterns in QUOTED. Fixed before
// measuring.

import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from '../corpus.ts';
import { QUOTED, falcoItems } from '../convert/falco-rules.ts';

const REPO = { repo: 'falcosecurity/rules', commit: 'e7b066bfbc8d81226ca5fa3e95ffd4dee38a2428' };
const FILES = ['rules/falco_rules.yaml', 'rules/falco-incubating_rules.yaml', 'rules/falco-sandbox_rules.yaml'];
const UA = { 'user-agent': 'agentverdict (https://github.com/node9-ai/agentverdict)' };

async function raw(p: string): Promise<string> {
  const res = await fetch(`https://raw.githubusercontent.com/${REPO.repo}/${REPO.commit}/${p}`, { headers: UA });
  if (!res.ok) throw new Error(`${res.status} for ${p}`);
  return res.text();
}

async function main(): Promise<void> {
  const items: Array<{ file: string; kind: string; name: string; line: number; text: string }> = [];
  let total = 0;
  for (const file of FILES) {
    const all = falcoItems(await raw(file));
    total += all.length;
    for (const it of all) if (QUOTED.test(it.text)) items.push({ file, ...it });
  }
  console.log(`falco-rules: ${items.length} of ${total} items quote a pattern`);
  const out = path.join(ROOT, 'sources', 'falco-rules');
  fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, 'LICENSE'), await raw('LICENSE'));
  fs.writeFileSync(
    path.join(out, 'NOTICE'),
    `Falco rules, https://github.com/${REPO.repo}, by The Falco Authors, commit ${REPO.commit.slice(0, 7)}, Apache-2.0 (LICENSE next to this file).\n` +
      `Kept: the top-level items (rules, macros, lists) of ${FILES.join(', ')} whose text matches the pattern list in src/convert/falco-rules.ts, unchanged, each with its file and line.\n`
  );
  fs.writeFileSync(
    path.join(out, 'snapshot.json'),
    JSON.stringify({ repo: REPO.repo, commit: REPO.commit, files: FILES, pattern: QUOTED.source, items, fetched_at: new Date().toISOString() }, null, 1) + '\n'
  );
}

// Only when run as a script: the tests import this file for its rules, and an
// import must not fetch anything or rewrite the snapshot.
if (process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname)) {
  main().catch((e) => {
    console.error(e);
    process.exit(1);
  });
}
