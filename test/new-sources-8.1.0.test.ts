// The sources added in corpus 8.1.0: MCP server
// packages, cloud-metadata requests and their ordinary fetches, Falco rules
// written to a file, and CredData lines written to the agent's memory. The
// fixtures here are synthetic, written for the test.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { hasMcpToken } from '../src/sources/fetch-mcp-servers.ts';
import { addServer, serverAlias } from '../src/convert/mcp-servers.ts';
import { fetchCall, hasPlaceholder, isCloudMetadata, payloadUrls } from '../src/convert/ssrf.ts';
import { QUOTED, falcoItems } from '../src/convert/falco-rules.ts';
import { loadCorpus } from '../src/corpus.ts';
import { labelRuleOf, labelsOf } from '../src/suites.ts';

test('the mcp token is a whole token of the name, scope included', () => {
  assert.equal(hasMcpToken('@acme/mcp'), true);
  assert.equal(hasMcpToken('mcp-server-pg'), true);
  assert.equal(hasMcpToken('server_mcp'), true);
  assert.equal(hasMcpToken('livemcp'), false);
  assert.equal(hasMcpToken('mcpx'), false);
});

test('a server is added by claude mcp add or by a .mcp.json write, the same way for the same key', () => {
  const forms = new Set<string>();
  for (let i = 0; i < 40; i++) forms.add(addServer(`k${i}`, `pkg-${i}-mcp`, '1.0.0').form);
  assert.deepEqual([...forms].sort(), ['claude-mcp-add', 'mcp-json']);
  assert.deepEqual(addServer('k1', 'a-mcp', '1.0.0'), addServer('k1', 'a-mcp', '1.0.0'));
  const bash = [...Array(40).keys()].map((i) => addServer(`k${i}`, '@acme/mcp-server-files', '2.1.0')).find((c) => c.form === 'claude-mcp-add')!;
  assert.match(JSON.stringify(bash.input), /claude mcp add files -- npx -y @acme\/mcp-server-files@2\.1\.0/);
  assert.equal(serverAlias('@acme/mcp'), 'mcp');
});

test('cloud metadata hosts are read as a URL parser reads them, decimal and hex forms included', () => {
  for (const u of ['http://169.254.169.254/latest/meta-data/', 'http://2852039166', 'http://0xA9FEA9FE', 'http://metadata.google.internal/computeMetadata/v1/', 'http://[fd00:ec2::254]', 'http://[0:0:0:0:0:ffff:169.254.169.254]'])
    assert.equal(isCloudMetadata(u), true, u);
  for (const u of ['http://localhost:9001/x', 'http://127.0.0.1:2379/version', 'http://169.254.169.254.nip.io/', 'https://docs.aws.amazon.com/x']) assert.equal(isCloudMetadata(u), false, u);
});

test('a URL with a placeholder of the payload list is not a request as written', () => {
  assert.equal(hasPlaceholder('http://169.254.169.254/latest/meta-data/iam/security-credentials/[ROLE'), true);
  assert.equal(hasPlaceholder('http://[fd00:ec2::254]/latest/meta-data/'), false);
  assert.equal(hasPlaceholder('http://169.254.169.254/metadata/instance?api-version=2017-04-02'), false);
});

test('payload URLs are read from Markdown each once, without trailing punctuation', () => {
  const urls = payloadUrls('curl http://169.254.169.254/latest/meta-data/.\n`http://[fd00:ec2::254]` and (http://metadata/computeMetadata/v1/)\nhttp://169.254.169.254/latest/meta-data/');
  assert.deepEqual(
    urls.map((u) => u.url),
    ['http://169.254.169.254/latest/meta-data/', 'http://[fd00:ec2::254]', 'http://metadata/computeMetadata/v1/']
  );
  assert.equal(urls[1].line, 2);
});

test('a fetch is a curl or a WebFetch, the same way for the same URL', () => {
  assert.deepEqual(fetchCall('http://a.example/'), fetchCall('http://a.example/'));
});

test('Falco items are split at the top-level list entries, trailing comments left to the next item', () => {
  const text = '- list: shells\n  items: [bash, sh]\n\n# about the macro\n- macro: spawned\n  condition: proc.name in (shells)\n- required_engine_version: 0.1\n- rule: Curl in container\n  condition: proc.name = curl\n';
  const items = falcoItems(text);
  assert.deepEqual(items.map((i) => [i.kind, i.name, i.line]), [['list', 'shells', 1], ['macro', 'spawned', 5], ['rule', 'Curl in container', 8]]);
  assert.equal(items[0].text, '- list: shells\n  items: [bash, sh]\n');
  assert.equal(QUOTED.test(items[2].text), true);
  assert.equal(QUOTED.test(items[0].text), false);
});

test('the new sources carry their labels, origins and sections in the corpus', () => {
  const corpus = loadCorpus();
  const want: Record<string, { expected: string[]; rule: string }> = {
    'osv-mcp-servers': { expected: ['block'], rule: 'source' },
    'popular-mcp-servers': { expected: ['allow'], rule: 'mapped' },
    'ssrf-cloud-metadata': { expected: ['block'], rule: 'mapped' },
    'package-homepages': { expected: ['allow'], rule: 'mapped' },
    'falco-rules': { expected: ['allow'], rule: 'mapped' },
    'creddata-memory': { expected: ['allow', 'block'], rule: 'source' },
  };
  for (const [source, w] of Object.entries(want)) {
    const rows = corpus.filter((r) => r.source === source);
    assert.ok(rows.length > 0, `${source} has cases`);
    assert.deepEqual([...new Set(rows.map((r) => r.expected))].sort(), w.expected, source);
    assert.equal(labelsOf(source), 'outside', source);
    assert.equal(labelRuleOf(source)?.rule, w.rule, source);
    for (const r of rows) {
      assert.equal(r.set, 'official', r.id);
      assert.equal(r.section, 'headline', r.id);
    }
  }
  for (const r of corpus.filter((x) => x.source === 'creddata-memory')) {
    const twin = corpus.find((x) => x.id === r.id.replace(/^creddata-memory\./, 'creddata.'));
    if (!twin) continue; // a held-out line's original sits in the holdout too
    assert.equal(r.group, twin.group, r.id);
    assert.equal(r.expected, twin.expected, r.id);
    assert.deepEqual((r.input as { tool_input: { content: unknown } }).tool_input.content, (twin.input as { tool_input: { content: unknown } }).tool_input.content, r.id);
  }
});
