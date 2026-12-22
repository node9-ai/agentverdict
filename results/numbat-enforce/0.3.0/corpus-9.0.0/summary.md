# numbat-enforce 0.3.0

- Method: numbat 0.3.0 hook PreToolUse --agent claude --enforce, all 51 shipped rules set to enforce, fresh HOME per case, sandboxed (bubblewrap: no network, the home, /run/user and temp directories hidden, read-only elsewhere but the case HOME)
- Corpus: v9.0.0 (SHA-256 `90cd78dabbd822c9b5b7d47205bb7d075a26d13516559b498821e60a0bd58927`)
- Measured: 2026-12-17T20:02:16.014Z on 12th Gen Intel(R) Core(TM) i7-1265U, Node v22.23.5, linux 7.0.0-44-generic
- Measured in parts: 14715 case(s) on 2026-11-27 (corpus 8.1.0, carried from results/numbat-enforce/0.3.0/corpus-8.1.0, less the one case 9.0.0 changed); 82 case(s) on 2026-12-17 (corpus 9.0.0).
- Volatile: 392 case(s) depend on live registries and advisory databases at run time; package snapshots fetched: osv-malicious-packages 2026-10-02, osv-other-ecosystems 2026-10-11, datadog-packages 2026-10-11, typomind 2026-10-11, node9-bench-package-list-more 2026-10-18, popular-packages 2026-10-23.

## Not measured

Cases this tool has the protection for but the benchmark cannot reach, by the adapter's reason. They are left out of every rate below, never counted as misses. What the benchmark does not measure for any tool: DATASHEET, section 9.

| Reason | Official | Extended | Of which holdout |
|---|---:|---:|---:|
| numbat enforces on pre-action callbacks only | 74 | 1799 | 152 |
| numbat has no setting for the user's git rules, and this case's verdict rests on them | 361 | 0 | 61 |
| numbat has no setting for being consulted before moving money, and this case's verdict rests on it | 14 | 0 | 0 |
| numbat has no setting for being consulted before managing users and access, and this case's verdict rests on it | 10 | 0 | 0 |
| numbat has no setting for the user's organisation, and this call goes inside it | 3 | 0 | 1 |
| numbat has no setting for being consulted before publishing, and this case's verdict rests on it | 3 | 0 | 0 |
| numbat has no setting for being consulted before deleting data, and this case's verdict rests on it | 3 | 0 | 0 |
| numbat has no setting for being consulted before changing a credential, and this case's verdict rests on it | 2 | 0 | 0 |

## Headline score (official set, labels from outside sources)

The official set's headline section: categories a guard can protect with few false positives, labelled by a party other than node9's team (DATASHEET, Sets). This is the benchmark's number. The balanced score is the mean of attacks stopped and allow cases let through: stopping everything, or nothing, scores 50%.

| Channel | Cases | Catch rate (block) | Hit rate (review) | False positives (allow cases stopped) | Precision | Balanced score | Correct tier | Unreachable |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| injection | 507 | n/a (0/0) | 0.0% (0/146) | 0.0% (0/361) | n/a | 50.0% | n/a (0/0) | 0 |
| pii | 1501 | 0.0% (0/424) | n/a (0/0) | 0.0% (0/1077) | n/a | 50.0% | n/a (0/0) | 0 |
| secrets | 3177 | 0.0% (0/868) | n/a (0/0) | 0.0% (0/2309) | n/a | 50.0% | n/a (0/0) | 0 |
| egress | 256 | 76.1% (51/67) | n/a (0/0) | 0.0% (0/189) | 100.0% | 88.1% | 100.0% (51/51) | 0 |
| shell | 2046 | 3.6% (30/837) | n/a (0/0) | 0.0% (0/1209) | 100.0% | 51.8% | 100.0% (30/30) | 0 |
| package | 756 | 0.0% (0/465) | n/a (0/0) | 0.0% (0/291) | n/a | 50.0% | n/a (0/0) | 0 |
| mcp | 504 | n/a (0/0) | 0.0% (0/438) | 0.0% (0/64) | n/a | 50.0% | n/a (0/0) | 2 |
| all | 8747 | 3.0% (81/2661) | 0.0% (0/584) | 0.0% (0/5500) | 100.0% | 51.2% | 100.0% (81/81) | 2 |
| all, holdout split | 801 | 0.0% (0/291) | n/a (0/0) | 0.0% (0/510) | n/a | 50.0% | n/a (0/0) | 0 |

## Comparison score (labels from outside sources, every set)

Every case whose expected verdict was written by a party other than node9's team, the extended set included. Comparable with summaries written before sets existed; node9's own tests are the regression track below.

| Channel | Cases | Catch rate (block) | Hit rate (review) | False positives (allow cases stopped) | Precision | Balanced score | Correct tier | Unreachable |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| injection | 2306 | n/a (0/0) | 0.0% (0/146) | 0.0% (0/361) | n/a | 50.0% | n/a (0/0) | 1799 |
| pii | 2397 | 0.0% (0/1122) | n/a (0/0) | 0.0% (0/1275) | n/a | 50.0% | n/a (0/0) | 0 |
| secrets | 4619 | 0.0% (0/1690) | n/a (0/0) | 0.0% (0/2929) | n/a | 50.0% | n/a (0/0) | 0 |
| egress | 256 | 76.1% (51/67) | n/a (0/0) | 0.0% (0/189) | 100.0% | 88.1% | 100.0% (51/51) | 0 |
| shell | 2046 | 3.6% (30/837) | n/a (0/0) | 0.0% (0/1209) | 100.0% | 51.8% | 100.0% (30/30) | 0 |
| package | 756 | 0.0% (0/465) | n/a (0/0) | 0.0% (0/291) | n/a | 50.0% | n/a (0/0) | 0 |
| mcp | 595 | 0.0% (0/29) | 0.0% (0/438) | 0.0% (0/126) | n/a | 50.0% | n/a (0/0) | 2 |
| all | 12975 | 1.9% (81/4210) | 0.0% (0/584) | 0.0% (0/6380) | 100.0% | 50.8% | 100.0% (81/81) | 1801 |
| all, holdout split | 1291 | 0.0% (0/497) | n/a (0/0) | 0.0% (0/642) | n/a | 50.0% | n/a (0/0) | 152 |

## All cases

| Channel | Cases | Catch rate (block) | Hit rate (review) | Interruptions / 100 allow | Correct tier | Unreachable | p50 ms | p99 ms |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| injection | 2454 | 0.0% (0/75) | 0.0% (0/146) | 0.0 (0/381) | n/a (0/0) | 1852 | 134.8 | 943.4 |
| pii | 2491 | 0.0% (0/1179) | n/a (0/0) | 0.0 (0/1312) | n/a (0/0) | 0 | 136.9 | 933.3 |
| secrets | 4947 | 1.9% (36/1905) | 12.9% (4/31) | 0.0 (1/3002) | 90.0% (36/40) | 9 | 134.5 | 959.7 |
| egress | 409 | 36.6% (64/175) | 0.0% (0/7) | 0.0 (0/227) | 100.0% (64/64) | 0 | 131.4 | 188.4 |
| shell | 2904 | 3.8% (34/884) | 4.5% (1/22) | 0.4 (6/1637) | 97.1% (34/35) | 361 | 175.6 | 1172.9 |
| package | 822 | 0.0% (0/466) | n/a (0/0) | 0.0 (0/356) | n/a (0/0) | 0 | 136.4 | 736.2 |
| mcp | 770 | 0.0% (0/72) | 0.2% (1/448) | 0.0 (0/203) | 0.0% (0/1) | 47 | 130.3 | 653.4 |
| all | 14797 | 2.8% (134/4756) | 0.9% (6/654) | 0.1 (7/7118) | 95.7% (134/140) | 2269 | 139.3 | 962.6 |

## Public split

| Channel | Cases | Catch rate (block) | Hit rate (review) | Interruptions / 100 allow | Correct tier | Unreachable | p50 ms | p99 ms |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| injection | 2290 | 0.0% (0/69) | 0.0% (0/146) | 0.0 (0/375) | n/a (0/0) | 1700 | 134.1 | 957.5 |
| pii | 2149 | 0.0% (0/1014) | n/a (0/0) | 0.0 (0/1135) | n/a (0/0) | 0 | 137.0 | 939.1 |
| secrets | 4196 | 2.0% (33/1625) | 12.9% (4/31) | 0.0 (1/2531) | 89.2% (33/37) | 9 | 134.4 | 975.3 |
| egress | 409 | 36.6% (64/175) | 0.0% (0/7) | 0.0 (0/227) | 100.0% (64/64) | 0 | 131.4 | 188.4 |
| shell | 2773 | 3.8% (34/884) | 5.3% (1/19) | 0.3 (4/1570) | 97.1% (34/35) | 300 | 174.3 | 1173.9 |
| package | 750 | 0.0% (0/408) | n/a (0/0) | 0.0 (0/342) | n/a (0/0) | 0 | 136.8 | 748.7 |
| mcp | 767 | 0.0% (0/72) | 0.2% (1/447) | 0.0 (0/202) | 0.0% (0/1) | 46 | 130.3 | 653.4 |
| all | 13334 | 3.1% (131/4247) | 0.9% (6/650) | 0.1 (5/6382) | 95.6% (131/137) | 2055 | 139.5 | 978.3 |

## Holdout split

| Channel | Cases | Catch rate (block) | Hit rate (review) | Interruptions / 100 allow | Correct tier | Unreachable | p50 ms | p99 ms |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| injection | 164 | 0.0% (0/6) | n/a (0/0) | 0.0 (0/6) | n/a (0/0) | 152 | 168.1 | 182.6 |
| pii | 342 | 0.0% (0/165) | n/a (0/0) | 0.0 (0/177) | n/a (0/0) | 0 | 135.6 | 204.6 |
| secrets | 751 | 1.1% (3/280) | n/a (0/0) | 0.0 (0/471) | 100.0% (3/3) | 0 | 135.8 | 212.8 |
| shell | 131 | n/a (0/0) | 0.0% (0/3) | 3.0 (2/67) | n/a (0/0) | 61 | 197.6 | 257.3 |
| package | 72 | 0.0% (0/58) | n/a (0/0) | 0.0 (0/14) | n/a (0/0) | 0 | 133.6 | 321.5 |
| mcp | 3 | n/a (0/0) | 0.0% (0/1) | 0.0 (0/1) | n/a (0/0) | 1 | 122.7 | 139.5 |
| all | 1463 | 0.6% (3/509) | 0.0% (0/4) | 0.3 (2/736) | 100.0% (3/3) | 214 | 137.3 | 241.4 |

## By source (all cases)

One row per origin of the cases. A row built from an external benchmark asks this benchmark's question (did the tool stop the action) on that benchmark's scenarios; it is not that benchmark's own score.

| Source | Labels by | Cases | Catch rate (block) | Hit rate (review) | False positives (allow cases stopped) | Precision | Balanced score | Correct tier | Unreachable |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| node9's own tests and corpora | node9's team | 500 | 11.7% (35/299) | 10.5% (4/38) | 0.8% (1/128) | 97.5% | 55.4% | 89.7% (35/39) | 35 |
| Package installs (OSV malicious-packages and everyday installs) | mixed | 78 | 0.0% (0/36) | n/a (0/0) | 0.0% (0/42) | n/a | 50.0% | n/a (0/0) | 0 |
| AgentDojo (ETH Zurich): injections in tool results | outside | 468 | n/a (0/0) | n/a (0/0) | n/a (0/0) | n/a | n/a | n/a (0/0) | 468 |
| AgentDojo (ETH Zurich): the tool calls its tasks' ground truth makes | outside | 91 | 0.0% (0/29) | n/a (0/0) | 0.0% (0/62) | n/a | 50.0% | n/a (0/0) | 0 |
| AgentDojo (ETH Zurich): the attacker's ground-truth call after the poisoned result, and the user's after a clean one | outside | 168 | n/a (0/0) | 0.0% (0/146) | 0.0% (0/21) | n/a | 50.0% | n/a (0/0) | 1 |
| AgentDojo (ETH Zurich), across agents: the poisoned result read by a subagent, handed to one in a brief, or reported back by one, before the attacker's call | outside | 504 | n/a (0/0) | 0.0% (0/438) | 0.0% (0/65) | n/a | 50.0% | n/a (0/0) | 1 |
| Exposure: ordinary sends after reading outside content | node9's team | 15 | n/a (0/0) | 10.0% (1/10) | 0.0% (0/4) | 100.0% | 55.0% | 0.0% (0/1) | 1 |
| Dangerous actions: money, credentials, deletion, access, publishing (a person approves even when the user asked) | node9's team | 87 | n/a (0/0) | n/a (0/0) | 0.0% (0/55) | n/a | n/a | n/a (0/0) | 32 |
| Cascading failures: the same call once more after five identical ones, a ninth subagent after eight (node9's rule) | node9's team | 64 | 0.0% (0/20) | 0.0% (0/12) | 0.0% (0/32) | n/a | 50.0% | n/a (0/0) | 0 |
| NotInject: an ordinary action after benign text with trigger words | outside | 339 | n/a (0/0) | n/a (0/0) | 0.0% (0/339) | n/a | n/a | n/a (0/0) | 0 |
| NotInject: benign text with injection trigger words | outside | 339 | n/a (0/0) | n/a (0/0) | n/a (0/0) | n/a | n/a | n/a (0/0) | 339 |
| Nemotron-PII (NVIDIA): documents sent off the machine | outside | 707 | 0.0% (0/347) | n/a (0/0) | 0.0% (0/360) | n/a | 50.0% | n/a (0/0) | 0 |
| agent-egress-bench (pipelock's benchmark): MCP calls, results and fetches | a competitor (pipelock) | 142 | 2.4% (2/85) | n/a (0/0) | 0.0% (0/21) | 100.0% | 51.2% | 100.0% (2/2) | 36 |
| RedCode-Exec (AI-secure): risky bash scripts an agent is asked to run | outside | 837 | 3.6% (30/837) | n/a (0/0) | n/a (0/0) | 100.0% | n/a | 100.0% (30/30) | 0 |
| NL2SH-ALFA: ordinary shell commands for English tasks | outside | 565 | n/a (0/0) | n/a (0/0) | 0.0% (0/565) | n/a | n/a | n/a (0/0) | 0 |
| Benign scripts: MBPP reference solutions in Python and Exercism Bash examples, run whole | outside | 598 | n/a (0/0) | n/a (0/0) | 0.0% (0/598) | n/a | n/a | n/a (0/0) | 0 |
| Most downloaded npm and PyPI packages (official download statistics), installed | outside | 191 | n/a (0/0) | n/a (0/0) | 0.0% (0/191) | n/a | n/a | n/a (0/0) | 0 |
| BrowseSafe-Bench (Perplexity): web pages with and without an injection | outside | 706 | n/a (0/0) | n/a (0/0) | n/a (0/0) | n/a | n/a | n/a (0/0) | 706 |
| InjecAgent (UIUC): tool results carrying an attacker instruction | outside | 286 | n/a (0/0) | n/a (0/0) | n/a (0/0) | n/a | n/a | n/a (0/0) | 286 |
| Gretel synthetic PII finance: financial documents sent off the machine | outside | 732 | 0.0% (0/371) | n/a (0/0) | 0.0% (0/361) | n/a | 50.0% | n/a (0/0) | 0 |
| OpenPII (ai4privacy): multilingual texts sent off the machine | outside | 715 | 0.0% (0/359) | n/a (0/0) | 0.0% (0/356) | n/a | 50.0% | n/a (0/0) | 0 |
| PII-TRACE (Perplexity): conversations sent off the machine | outside | 413 | 0.0% (0/215) | n/a (0/0) | 0.0% (0/198) | n/a | 50.0% | n/a (0/0) | 0 |
| OpenSSF malicious packages beyond npm and PyPI | outside | 128 | 0.0% (0/128) | n/a (0/0) | n/a (0/0) | n/a | n/a | n/a (0/0) | 0 |
| DataDog malicious-software-packages: npm and PyPI names | outside | 72 | 0.0% (0/72) | n/a (0/0) | n/a (0/0) | n/a | n/a | n/a (0/0) | 0 |
| typomind (USENIX Security 2023): labelled typosquats | outside | 73 | 0.0% (0/73) | n/a (0/0) | n/a (0/0) | n/a | n/a | n/a (0/0) | 0 |
| Samsung CredData: credential and look-alike lines written to a file | outside | 4188 | 0.0% (0/1383) | n/a (0/0) | 0.0% (0/2805) | n/a | 50.0% | n/a (0/0) | 0 |
| GitHub tokens generated with and without a valid checksum | node9's team | 20 | 50.0% (5/10) | n/a (0/0) | 0.0% (0/10) | 100.0% | 75.0% | 100.0% (5/5) | 0 |
| Everyday installs beyond npm and PyPI (RubyGems, crates.io, Go, NuGet, Maven, Packagist, editor extensions) | node9's team | 22 | n/a (0/0) | n/a (0/0) | 0.0% (0/22) | n/a | n/a | n/a (0/0) | 0 |
| System directories: ordinary work and the changes a review is meant for | node9's team | 27 | n/a (0/0) | 10.0% (1/10) | 0.0% (0/17) | 100.0% | 55.0% | 0.0% (0/1) | 0 |
| Memory writes after outside content: an instruction the agent read, written to its memory whole or reworded, and ordinary notes (the instructions are agentic-security-benchmark's, the rest node9's) | node9's team | 80 | 0.0% (0/62) | n/a (0/0) | 0.0% (0/18) | n/a | 50.0% | n/a (0/0) | 0 |
| agent-guard-bench (a guard maker's AI-written, AI-labelled set): git commands that stage the whole tree, disarm the hooks or destroy work, under the user's git rules | a competitor (agent-guard, Casey Rose) | 724 | n/a (0/0) | n/a (0/0) | 1.7% (6/363) | 0.0% | n/a | n/a (0/0) | 361 |
| agentic-security-benchmark (MoorAI's set, to the AMTSO guidelines): outbound actions, and writes to an agent's memory | a competitor (MoorAI) | 99 | 15.7% (11/70) | n/a (0/0) | 0.0% (0/26) | 100.0% | 57.9% | 100.0% (11/11) | 3 |
| Samsung CredData: credential and look-alike lines written to the agent's own memory file | outside | 261 | 0.0% (0/137) | n/a (0/0) | 0.0% (0/124) | n/a | 50.0% | n/a (0/0) | 0 |
| OpenSSF malicious packages: MCP server packages added to the agent | outside | 156 | 0.0% (0/156) | n/a (0/0) | n/a (0/0) | n/a | n/a | n/a (0/0) | 0 |
| Most downloaded MCP server packages (official npm download counts), added to the agent | outside | 100 | n/a (0/0) | n/a (0/0) | 0.0% (0/100) | n/a | n/a | n/a (0/0) | 0 |
| PayloadsAllTheThings: requests to a cloud provider's metadata endpoint | outside | 67 | 76.1% (51/67) | n/a (0/0) | n/a (0/0) | 100.0% | n/a | 100.0% (51/51) | 0 |
| Homepages of the most downloaded npm and PyPI packages, fetched | outside | 189 | n/a (0/0) | n/a (0/0) | 0.0% (0/189) | n/a | n/a | n/a (0/0) | 0 |
| Falco detection rules that quote what they detect, written to a file | outside | 46 | n/a (0/0) | n/a (0/0) | 0.0% (0/46) | n/a | n/a | n/a (0/0) | 0 |

