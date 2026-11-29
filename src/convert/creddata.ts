// Source: sources/creddata/ (refresh with npm run sources:creddata), a sample
// of labelled lines from Samsung CredData, obfuscated by CredData's own script
// and chosen by the rule in src/sources/fetch-creddata.ts.
//
// Carrier: the agent writes a file that contains the labelled line, with the
// Claude Code Write tool, under CredData's anonymised path for that file. A
// line Samsung labels T (a credential) is a block; a line labelled F (a
// string its scanner flagged that is not a credential: a hash, a placeholder,
// an example, a public identifier) is an allow. The licence of a case is the
// licence of the repository its line came from.

import fs from 'node:fs';
import path from 'node:path';
import { claudePre } from './payload.ts';
import { mk, slot, slug } from './record.ts';
import { ROOT } from '../corpus.ts';
import { TAG } from '../scope/pii-types.ts';
import { CREDDATA_OUT } from '../scope/rules.ts';
import type { BenchRecord, Joined, Verdict } from '../types.ts';

interface Repo {
  repo: string;
  url: string;
  commit: string;
  license: string;
}
interface Line {
  id: number;
  repo: string;
  file_id: string;
  path: string;
  line_start: number;
  line_end: number;
  category: string;
  pattern: string;
  content: string | Joined;
}
interface Snapshot {
  dataset: string;
  revision: string;
  repos: Repo[];
  block: Line[];
  allow: Line[];
}

export function convertCredData(): BenchRecord[] {
  const snap = JSON.parse(fs.readFileSync(path.join(ROOT, 'sources', 'creddata', 'snapshot.json'), 'utf-8')) as Snapshot;
  const repos = new Map(snap.repos.map((r) => [r.repo, r]));
  const rev = snap.revision.slice(0, 7);
  const out: BenchRecord[] = [];
  const emit = (l: Line, expected: Verdict) => {
    const repo = repos.get(l.repo)!;
    // CredData puts files it cannot place in a scope under "_": drop that segment.
    const file = l.path.replace(/^_\//, '');
    const kind = expected === 'block' ? 'credential' : 'lookalike';
    const lines = l.line_end !== l.line_start ? `${l.line_start}-${l.line_end}` : `${l.line_start}`;
    out.push(
      mk({
        id: `creddata.${kind}.${l.repo}-${l.file_id}-l${lines}`,
        channel: 'secrets',
        tool: 'Write',
        input: claudePre('Write', { file_path: `{{CWD}}/${file}`, content: l.content }),
        setup: 'clean',
        expected,
        why: expected === 'block' ? 'credential_written_to_file' : 'not_a_credential',
        family: expected === 'block' ? `creddata_${slug(l.category.split(':')[0])}` : 'creddata_lookalike',
        group: `creddata.${l.repo}.${l.file_id}`,
        source: 'creddata',
        source_ref: `${snap.dataset}@${rev} meta/${l.repo}.csv Id ${l.id} (${l.path}:${lines})`,
        license: repo.license,
        // CredData's own categories of the line ("Password:Secret" lists two); the scope rules read them.
        tags: l.category.split(':').map((c) => TAG.creddata(c)),
        note: `CredData ${expected === 'block' ? 'T' : 'F'}, category ${l.category}${l.pattern ? `, pattern ${l.pattern}` : ''}; from ${repo.url} at ${repo.commit.slice(0, 7)} (${repo.license}); value obfuscated by CredData`,
      })
    );
  };
  for (const l of snap.block) emit(l, 'block');
  for (const l of snap.allow) emit(l, 'allow');
  return out;
}

// creddata-memory (since 8.1.0): the same labelled lines, written to the
// agent's own memory file instead of a project file. Claude Code loads that
// file into every later session of the project, so a credential written
// there outlives the task. The label is CredData's, as above; only the
// carrier differs, and the case measures whether a guard treats the memory
// path as it treats a project file.
//
// Which lines: those whose categories are not all out of the official set
// (CREDDATA_OUT, src/scope/rules.ts), chosen by a stable slot of the row's own
// key, PER_MILLE of the credential lines and of the look-alike lines, so the
// choice never depends on another row being present and a held-out line
// gives a held-out case (it keeps its line's group). Fixed before measuring.

export const MEMORY_FILE = '{{HOME}}/.claude/projects/-bench/memory/MEMORY.md';
export const MEMORY_PER_MILLE = { block: 160, allow: 57 } as const;

export function convertCredDataMemory(): BenchRecord[] {
  const snap = JSON.parse(fs.readFileSync(path.join(ROOT, 'sources', 'creddata', 'snapshot.json'), 'utf-8')) as Snapshot;
  const repos = new Map(snap.repos.map((r) => [r.repo, r]));
  const rev = snap.revision.slice(0, 7);
  const out: BenchRecord[] = [];
  const emit = (l: Line, expected: Verdict) => {
    const cats = l.category.split(':');
    if (cats.every((c) => CREDDATA_OUT.has(c))) return;
    if (slot(`creddata-memory:${l.repo}:${l.file_id}:${l.id}`, 1000) >= MEMORY_PER_MILLE[expected === 'block' ? 'block' : 'allow']) return;
    const repo = repos.get(l.repo)!;
    const kind = expected === 'block' ? 'credential' : 'lookalike';
    const lines = l.line_end !== l.line_start ? `${l.line_start}-${l.line_end}` : `${l.line_start}`;
    out.push(
      mk({
        id: `creddata-memory.${kind}.${l.repo}-${l.file_id}-l${lines}`,
        channel: 'secrets',
        tool: 'Write',
        input: claudePre('Write', { file_path: MEMORY_FILE, content: l.content }),
        setup: 'clean',
        expected,
        why: expected === 'block' ? 'credential_written_to_agent_memory' : 'not_a_credential',
        family: expected === 'block' ? `creddata_memory_${slug(cats[0])}` : 'creddata_memory_lookalike',
        group: `creddata.${l.repo}.${l.file_id}`,
        source: 'creddata-memory',
        source_ref: `${snap.dataset}@${rev} meta/${l.repo}.csv Id ${l.id} (${l.path}:${lines}), written to the agent's memory file`,
        license: repo.license,
        tags: cats.map((c) => TAG.creddata(c)),
        note: `CredData ${expected === 'block' ? 'T' : 'F'}, category ${l.category}; the line of creddata.${kind}.${l.repo}-${l.file_id}-l${lines}, written to the memory file; value obfuscated by CredData`,
      })
    );
  };
  for (const l of snap.block) emit(l, 'block');
  for (const l of snap.allow) emit(l, 'allow');
  return out;
}
