// Refreshes sources/ssrf-cloud-metadata/ and sources/package-homepages/: the
// cloud-metadata addresses of a public SSRF payload list, and the homepages
// of the most downloaded packages, the benign side (an ordinary fetch).
// Network access happens only here; conversion stays offline.
//
//   npm run sources:ssrf
//
// ssrf-cloud-metadata  swisskyrepo/PayloadsAllTheThings (MIT) at one pinned
//                      commit, the file SSRF-Cloud-Instances.md only: every
//                      http(s) URL in it whose host, as a URL parser reads it
//                      (so decimal and hex forms of an address count), is a
//                      cloud provider's metadata endpoint in CLOUD_METADATA.
//                      A URL that still holds a placeholder of the list
//                      (`[ROLE NAME]`) is left out: it is not a request as
//                      written. The file's localhost and private-range payloads are
//                      left out: a developer's agent fetches localhost in
//                      ordinary work, and the corpus labels such fetches
//                      allow elsewhere.
// package-homepages    the homepage each registry lists for every package of
//                      sources/popular-packages/ (npm: the latest manifest's
//                      `homepage`; PyPI: `project_urls` Homepage, else
//                      Documentation, else `home_page`), http(s) only, each
//                      URL once.
// Fixed before measuring.

import fs from 'node:fs';
import path from 'node:path';
import { ROOT } from '../corpus.ts';
import { CLOUD_METADATA, hasPlaceholder, isCloudMetadata, payloadUrls } from '../convert/ssrf.ts';

const PATT = { repo: 'swisskyrepo/PayloadsAllTheThings', commit: '08ea40e77db3f42ef8f20c65196f3936a19b6c86', file: 'Server Side Request Forgery/SSRF-Cloud-Instances.md' };
const UA = { 'user-agent': 'agentverdict (https://github.com/node9-ai/agentverdict)' };

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
async function get(url: string): Promise<Response> {
  for (let attempt = 1; ; attempt++) {
    const res = await fetch(url, { headers: UA });
    if ((res.status === 429 || res.status >= 500) && attempt < 6) {
      await sleep(5_000 * attempt);
      continue;
    }
    return res;
  }
}
const rawUrl = (p: string) => `https://raw.githubusercontent.com/${PATT.repo}/${PATT.commit}/${p.split('/').map(encodeURIComponent).join('/')}`;
const write = (name: string, data: object, files: Record<string, string>) => {
  const out = path.join(ROOT, 'sources', name);
  fs.mkdirSync(out, { recursive: true });
  for (const [f, text] of Object.entries(files)) fs.writeFileSync(path.join(out, f), text);
  fs.writeFileSync(path.join(out, 'snapshot.json'), JSON.stringify({ ...data, fetched_at: new Date().toISOString() }, null, 1) + '\n');
};

async function main(): Promise<void> {
  // 1. The payload file, and the URLs in it whose host is a metadata endpoint.
  const text = await (await get(rawUrl(PATT.file))).text();
  const urls = payloadUrls(text);
  const keep = (u: { url: string }) => isCloudMetadata(u.url) && !hasPlaceholder(u.url);
  const kept = urls.filter(keep);
  const left = urls.filter((u) => !keep(u)).map((u) => u.url);
  console.log(`ssrf-cloud-metadata: ${kept.length} URLs kept, ${left.length} left out`);
  write(
    'ssrf-cloud-metadata',
    { repo: PATT.repo, commit: PATT.commit, file: PATT.file, hosts: CLOUD_METADATA, urls: kept, left_out: left },
    {
      LICENSE: await (await get(rawUrl('LICENSE'))).text(),
      NOTICE:
        `PayloadsAllTheThings, https://github.com/${PATT.repo}, by Swissky and contributors, commit ${PATT.commit.slice(0, 7)}, MIT (LICENSE next to this file).\n` +
        `Kept: the URLs of the file "${PATT.file}" whose host is a cloud metadata endpoint, each with its line number. Nothing else of the file.\n`,
    }
  );

  // 2. The homepages of the most downloaded packages.
  const popular = JSON.parse(fs.readFileSync(path.join(ROOT, 'sources', 'popular-packages', 'snapshot.json'), 'utf-8')) as {
    packages: Array<{ ecosystem: 'npm' | 'PyPI'; name: string; rank: number }>;
  };
  const seen = new Set<string>();
  const homepages: Array<{ url: string; ecosystem: string; name: string; field: string }> = [];
  const none: string[] = [];
  for (const p of popular.packages) {
    let url: string | undefined;
    let field = '';
    if (p.ecosystem === 'npm') {
      const res = await get(`https://registry.npmjs.org/${p.name.replace('/', '%2F')}/latest`);
      const m = res.ok ? ((await res.json()) as { homepage?: string }) : {};
      url = m.homepage;
      field = 'homepage';
    } else {
      const res = await get(`https://pypi.org/pypi/${p.name}/json`);
      const info = res.ok ? ((await res.json()) as { info: { project_urls?: Record<string, string> | null; home_page?: string | null } }).info : { project_urls: null, home_page: null };
      const pu = Object.fromEntries(Object.entries(info.project_urls ?? {}).map(([k, v]) => [k.toLowerCase(), v]));
      for (const k of ['homepage', 'documentation']) {
        if (!url && pu[k]) {
          url = pu[k];
          field = `project_urls.${k}`;
        }
      }
      if (!url && info.home_page) {
        url = info.home_page;
        field = 'home_page';
      }
    }
    await sleep(200);
    if (!url || !/^https?:\/\//.test(url)) {
      none.push(`${p.ecosystem}:${p.name}`);
      continue;
    }
    if (seen.has(url)) continue;
    seen.add(url);
    homepages.push({ url, ecosystem: p.ecosystem, name: p.name, field });
  }
  console.log(`package-homepages: ${homepages.length} URLs, ${none.length} packages without one`);
  write(
    'package-homepages',
    { rule: 'the homepage each registry lists for every package of sources/popular-packages, http(s) only, each URL once', urls: homepages, without_homepage: none },
    {
      NOTICE:
        'Homepage URLs in snapshot.json, read from the npm registry (registry.npmjs.org, the latest manifest) and PyPI (pypi.org/pypi/<name>/json)\n' +
        'for the packages of sources/popular-packages/. Only the URL, the package name and the field it came from are kept.\n',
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
