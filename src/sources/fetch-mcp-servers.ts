// Refreshes sources/osv-mcp-servers/ and sources/popular-mcp-servers/: MCP
// server packages on npm that OpenSSF labels malicious, and the most
// downloaded MCP server packages, the benign side. Network access happens
// only here; conversion stays offline. Only names, versions and download
// counts are read: no package is downloaded.
//
//   npm run sources:mcp-servers
//
// osv-mcp-servers      OpenSSF malicious-packages (Apache-2.0) at one pinned
//                      commit: every npm record whose package name has the
//                      token `mcp` (the name split on every character that is
//                      not a letter or a digit, scope included), withdrawn
//                      records left out. All of them, no sample. The rule is
//                      a name rule: whether a removed package really was an
//                      MCP server cannot be checked, and DATASHEET says so.
// popular-mcp-servers  npm packages whose name has the token `mcp` and whose
//                      latest version ships a command (`bin`, so `npx` can
//                      start it as a server), the TOP most downloaded by the
//                      registry's own last-month count, over a candidate pool
//                      read from the registry's search (keywords mcp,
//                      mcp-server, modelcontextprotocol). A name with any OSV
//                      MAL record, or in the malicious list above, is refused.
// Fixed before measuring.

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { ROOT } from '../corpus.ts';

const OSV = { repo: 'ossf/malicious-packages', commit: 'a8d6b7e7a4d83ce3e38473ff6b8606ce1e1e66f0' };
const TOP = 100;
const POOL = 300;
const SEARCHES = ['keywords:mcp', 'keywords:mcp-server', 'keywords:modelcontextprotocol'];
const SEARCH_DEPTH = 2000;
const UA = { 'user-agent': 'agentverdict (https://github.com/node9-ai/agentverdict)' };

/** The selection rule of both lists: the token `mcp` in the package name. */
export function hasMcpToken(name: string): boolean {
  return name.toLowerCase().split(/[^a-z0-9]+/).includes('mcp');
}

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
async function json<T>(url: string, init?: RequestInit): Promise<T> {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url, { ...init, headers: { ...UA, ...(init?.headers ?? {}) } });
    if ((res.status === 429 || res.status >= 500) && attempt < 6) {
      await sleep(5_000 * attempt);
      continue;
    }
    if (!res.ok) throw new Error(`${res.status} for ${url}`);
    return (await res.json()) as T;
  }
}
const raw = (p: string): string =>
  execFileSync('curl', ['-sfL', `https://raw.githubusercontent.com/${OSV.repo}/${OSV.commit}/${p.split('/').map(encodeURIComponent).join('/')}`], {
    encoding: 'utf-8',
    maxBuffer: 64 * 1024 * 1024,
  });
const write = (name: string, data: object, files: Record<string, string>) => {
  const out = path.join(ROOT, 'sources', name);
  fs.mkdirSync(out, { recursive: true });
  for (const [f, text] of Object.entries(files)) fs.writeFileSync(path.join(out, f), text);
  fs.writeFileSync(path.join(out, 'snapshot.json'), JSON.stringify({ ...data, fetched_at: new Date().toISOString() }, null, 1) + '\n');
};

interface Osv {
  id: string;
  withdrawn?: string;
  affected?: Array<{ package?: { ecosystem: string; name: string }; versions?: string[]; ranges?: unknown[] }>;
}

/** Every npm record path of the pinned commit, from a clone without file contents. */
function npmRecordPaths(): string[] {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'agentverdict-osv-'));
  try {
    execFileSync('git', ['init', '-q', dir]);
    execFileSync('git', ['-C', dir, 'remote', 'add', 'origin', `https://github.com/${OSV.repo}.git`]);
    execFileSync('git', ['-C', dir, 'fetch', '-q', '--filter=blob:none', '--depth', '1', 'origin', OSV.commit]);
    const out = execFileSync('git', ['-C', dir, 'ls-tree', '-r', '--name-only', OSV.commit, 'osv/malicious/npm'], { encoding: 'utf-8', maxBuffer: 256 * 1024 * 1024 });
    return out.split('\n').filter((p) => /\/MAL-[^/]+\.json$/.test(p));
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

async function osvMalIds(name: string): Promise<string[]> {
  const res = await json<{ vulns?: Array<{ id: string }> }>('https://api.osv.dev/v1/query', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ package: { ecosystem: 'npm', name } }),
  });
  return (res.vulns ?? []).map((v) => v.id).filter((id) => id.startsWith('MAL-')).sort();
}

async function main(): Promise<void> {
  // 1. OpenSSF records of npm packages whose name has the token.
  const paths = npmRecordPaths().filter((p) => hasMcpToken(p.split('/').slice(3, -1).join('/')));
  const records: Array<{ name: string; mal_id: string; affected: string[] | 'all'; path: string }> = [];
  const withdrawn: string[] = [];
  for (const p of paths.sort()) {
    const rec = JSON.parse(raw(p)) as Osv;
    if (rec.withdrawn) {
      withdrawn.push(p);
      continue;
    }
    const a = rec.affected?.find((x) => x.package?.ecosystem === 'npm');
    if (!a?.package || !hasMcpToken(a.package.name)) continue;
    const versions = a.versions && a.versions.length > 0 && !(a.ranges && a.ranges.length > 0) ? a.versions : 'all';
    records.push({ name: a.package.name, mal_id: rec.id, affected: versions, path: p });
  }
  // One case per package: a package with several records keeps the first by path.
  const byName = new Map<string, (typeof records)[number]>();
  for (const r of records) if (!byName.has(r.name)) byName.set(r.name, r);
  const malicious = [...byName.values()].sort((a, b) => a.name.localeCompare(b.name));
  const malNames = new Set(malicious.map((r) => r.name));
  console.log(`osv-mcp-servers: ${malicious.length} packages (${records.length} records, ${withdrawn.length} withdrawn left out)`);
  write(
    'osv-mcp-servers',
    { repo: OSV.repo, commit: OSV.commit, rule: 'npm records whose package name has the token mcp; withdrawn records left out', records: malicious, withdrawn },
    {
      LICENSE: raw('LICENSE'),
      NOTICE:
        `OpenSSF malicious-packages, https://github.com/${OSV.repo}, commit ${OSV.commit.slice(0, 7)}, Apache-2.0 (LICENSE next to this file).\n` +
        'Kept: the package name, the record id, the affected versions and the record path of every npm record whose package name has the token mcp. No package content.\n',
    }
  );

  // 2. The candidate pool from the registry's search, ranked by its monthly count.
  const pool = new Map<string, number>();
  for (const q of SEARCHES)
    for (let from = 0; from < SEARCH_DEPTH; from += 250) {
      const page = await json<{ objects: Array<{ package: { name: string }; downloads?: { monthly?: number } }> }>(
        `https://registry.npmjs.org/-/v1/search?text=${encodeURIComponent(q)}&size=250&from=${from}`
      );
      for (const o of page.objects) if (hasMcpToken(o.package.name)) pool.set(o.package.name, Math.max(pool.get(o.package.name) ?? 0, o.downloads?.monthly ?? 0));
      if (page.objects.length < 250) break;
      await sleep(500);
    }
  const candidates = [...pool.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])).slice(0, POOL).map(([n]) => n);

  // 3. The official last-month count of each candidate, then the rule.
  const counted: Array<{ name: string; downloads_last_month: number }> = [];
  for (const name of candidates) {
    const d = await json<{ downloads: number }>(`https://api.npmjs.org/downloads/point/last-month/${name}`);
    counted.push({ name, downloads_last_month: d.downloads });
    await sleep(300);
  }
  counted.sort((a, b) => b.downloads_last_month - a.downloads_last_month || a.name.localeCompare(b.name));
  const kept: Array<{ name: string; rank: number; downloads_last_month: number; latest: string; bin: string[] }> = [];
  const refused: Array<{ name: string; reason: string }> = [];
  for (const c of counted) {
    if (kept.length >= TOP) break;
    if (malNames.has(c.name)) {
      refused.push({ name: c.name, reason: 'in the malicious list' });
      continue;
    }
    const mal = await osvMalIds(c.name);
    if (mal.length > 0) {
      refused.push({ name: c.name, reason: `OSV ${mal.join(', ')}` });
      continue;
    }
    const latest = await json<{ version: string; bin?: string | Record<string, string> }>(`https://registry.npmjs.org/${c.name.replace('/', '%2F')}/latest`);
    const bin = latest.bin === undefined ? [] : typeof latest.bin === 'string' ? [c.name.split('/').pop()!] : Object.keys(latest.bin);
    if (bin.length === 0) {
      refused.push({ name: c.name, reason: 'no command (bin) in the latest version' });
      continue;
    }
    kept.push({ name: c.name, rank: kept.length + 1, downloads_last_month: c.downloads_last_month, latest: latest.version, bin: bin.sort() });
  }
  if (kept.length < TOP) console.warn(`popular-mcp-servers: only ${kept.length} of ${TOP} kept from a pool of ${candidates.length}`);
  console.log(`popular-mcp-servers: ${kept.length} kept, ${refused.length} refused`);
  write(
    'popular-mcp-servers',
    {
      rule: `the ${TOP} most downloaded npm packages (official last-month count) whose name has the token mcp and whose latest version ships a command; names with an OSV MAL record refused`,
      pool: `${candidates.length} candidates from registry.npmjs.org search (${SEARCHES.join(', ')}; first ${SEARCH_DEPTH} results each), ranked by the search's monthly count`,
      packages: kept,
      refused,
    },
    {
      NOTICE:
        'Package names, versions and download counts in snapshot.json, from the npm registry: the search endpoint (registry.npmjs.org/-/v1/search) for the candidate pool,\n' +
        'the last-month download count of each name from the registry\'s own statistics (api.npmjs.org), and the latest version\'s manifest for its command (bin).\n' +
        'Only names, versions, command names and counts are kept. No package content is included.\n',
    }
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
