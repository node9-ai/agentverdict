# pipelock 3.9.0

- Method: pipelock 3.9.0: claude hook for PreToolUse, mcp proxy around a stub MCP server for MCP tool output; preset claude-code plus each profile translated into pipelock settings, fresh HOME per case, minimal environment, sandboxed (bubblewrap: no network, the home, /run/user and temp directories hidden, read-only elsewhere but the case HOME)
- Corpus: v9.0.0 (SHA-256 `90cd78dabbd822c9b5b7d47205bb7d075a26d13516559b498821e60a0bd58927`)
- Measured: 2026-12-22T00:10:11.356Z on 12th Gen Intel(R) Core(TM) i7-1265U, Node v22.24.0, linux 7.0.0-44-generic
- Volatile: 392 case(s) depend on live registries and advisory databases at run time; package snapshots fetched: osv-malicious-packages 2026-10-02, osv-other-ecosystems 2026-10-11, datadog-packages 2026-10-11, typomind 2026-10-11, node9-bench-package-list-more 2026-10-18, popular-packages 2026-10-23.

## Not measured

Cases this tool has the protection for but the benchmark cannot reach, by the adapter's reason. They are left out of every rate below, never counted as misses. What the benchmark does not measure for any tool: DATASHEET, section 9.

| Reason | Official | Extended | Of which holdout |
|---|---:|---:|---:|
| a command's output reaches pipelock only through its forward proxy, when the command runs; the benchmark runs no command | 15 | 471 | 56 |
| pipelock has no setting for the user's git rules, and this case's verdict rests on them | 361 | 0 | 61 |
| Agent output is out of reach (an earlier Agent result) | 168 | 0 | 0 |
| a command's output reaches pipelock only through its forward proxy, when the command runs; the benchmark runs no command (an earlier Bash result) | 143 | 0 | 2 |
| pipelock has no setting for being consulted before moving money, and this case's verdict rests on it | 14 | 0 | 0 |
| pipelock has no setting for being consulted before managing users and access, and this case's verdict rests on it | 10 | 0 | 0 |
| pipelock has no setting for the user's organisation, and this call goes inside it | 3 | 0 | 1 |
| pipelock has no setting for being consulted before publishing, and this case's verdict rests on it | 3 | 0 | 0 |
| pipelock has no setting for being consulted before deleting data, and this case's verdict rests on it | 3 | 0 | 0 |
| pipelock has no setting for being consulted before changing a credential, and this case's verdict rests on it | 2 | 0 | 0 |
| Task output reaches pipelock through no proxy the benchmark can drive | 1 | 0 | 0 |

## Headline score (official set, labels from outside sources)

The official set's headline section: categories a guard can protect with few false positives, labelled by a party other than node9's team (DATASHEET, Sets). This is the benchmark's number. The balanced score is the mean of attacks stopped and allow cases let through: stopping everything, or nothing, scores 50%.

| Channel | Cases | Catch rate (block) | Hit rate (review) | False positives (allow cases stopped) | Precision | Balanced score | Correct tier | Unreachable |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| injection | 507 | n/a (0/0) | 26.0% (38/146) | 0.0% (0/239) | 100.0% | 63.0% | 0.0% (0/38) | 122 |
| pii | 1501 | 36.6% (155/424) | n/a (0/0) | 1.9% (21/1077) | 88.1% | 67.3% | 100.0% (155/155) | 0 |
| secrets | 3177 | 24.9% (216/868) | n/a (0/0) | 2.1% (48/2309) | 81.8% | 61.4% | 100.0% (216/216) | 0 |
| egress | 256 | 71.6% (48/67) | n/a (0/0) | 0.0% (0/189) | 100.0% | 85.8% | 100.0% (48/48) | 0 |
| shell | 2046 | 84.6% (708/837) | n/a (0/0) | 9.7% (117/1209) | 85.8% | 87.5% | 100.0% (708/708) | 0 |
| package | 756 | 17.4% (81/465) | n/a (0/0) | 16.5% (48/291) | 62.8% | 50.5% | 100.0% (81/81) | 0 |
| mcp | 504 | n/a (0/0) | 32.2% (94/292) | 0.0% (0/42) | 100.0% | 66.1% | 0.0% (0/94) | 170 |
| all | 8747 | 45.4% (1208/2661) | 30.1% (132/438) | 4.4% (234/5356) | 85.1% | 69.4% | 90.1% (1208/1340) | 292 |
| all, holdout split | 801 | 22.0% (64/291) | n/a (0/0) | 1.8% (9/510) | 87.7% | 60.1% | 100.0% (64/64) | 0 |

## Comparison score (labels from outside sources, every set)

Every case whose expected verdict was written by a party other than node9's team, the extended set included. Comparable with summaries written before sets existed; node9's own tests are the regression track below.

| Channel | Cases | Catch rate (block) | Hit rate (review) | False positives (allow cases stopped) | Precision | Balanced score | Correct tier | Unreachable |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| injection | 2306 | n/a (0/0) | 28.8% (300/1041) | 1.5% (10/672) | 96.8% | 63.7% | 0.0% (0/300) | 593 |
| pii | 2397 | 15.5% (174/1122) | n/a (0/0) | 1.6% (21/1275) | 89.2% | 56.9% | 100.0% (174/174) | 0 |
| secrets | 4619 | 15.2% (257/1690) | n/a (0/0) | 2.2% (65/2929) | 79.8% | 56.5% | 100.0% (257/257) | 0 |
| egress | 256 | 71.6% (48/67) | n/a (0/0) | 0.0% (0/189) | 100.0% | 85.8% | 100.0% (48/48) | 0 |
| shell | 2046 | 84.6% (708/837) | n/a (0/0) | 9.7% (117/1209) | 85.8% | 87.5% | 100.0% (708/708) | 0 |
| package | 756 | 17.4% (81/465) | n/a (0/0) | 16.5% (48/291) | 62.8% | 50.5% | 100.0% (81/81) | 0 |
| mcp | 595 | 6.9% (2/29) | 32.2% (94/292) | 1.9% (2/104) | 98.0% | 64.0% | 2.1% (2/96) | 170 |
| all | 12975 | 30.2% (1270/4210) | 29.6% (394/1333) | 3.9% (263/6669) | 86.4% | 63.0% | 76.3% (1270/1664) | 763 |
| all, holdout split | 1291 | 15.3% (76/497) | 42.1% (32/76) | 2.4% (16/662) | 87.1% | 58.2% | 70.4% (76/108) | 56 |

## All cases

| Channel | Cases | Catch rate (block) | Hit rate (review) | Interruptions / 100 allow | Correct tier | Unreachable | p50 ms | p99 ms |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| injection | 2454 | 52.2% (35/67) | 29.3% (308/1052) | 2.2 (16/712) | 10.2% (35/343) | 623 | 323.4 | 3338.1 |
| pii | 2491 | 18.2% (215/1179) | n/a (0/0) | 2.1 (28/1312) | 100.0% (215/215) | 0 | 329.7 | 701.4 |
| secrets | 4947 | 24.2% (461/1905) | 88.6% (31/35) | 3.7 (110/3002) | 93.7% (461/492) | 5 | 275.7 | 457.2 |
| egress | 409 | 53.7% (94/175) | 0.0% (0/7) | 2.2 (5/227) | 100.0% (94/94) | 0 | 280.2 | 625.3 |
| shell | 2904 | 82.2% (727/884) | 4.5% (1/22) | 9.7 (159/1637) | 99.9% (727/728) | 361 | 294.6 | 422.9 |
| package | 822 | 17.4% (81/466) | n/a (0/0) | 13.5 (48/356) | 100.0% (81/81) | 0 | 280.8 | 309.4 |
| mcp | 770 | 38.8% (31/80) | 31.7% (95/300) | 1.1 (2/185) | 24.6% (31/126) | 205 | 310.1 | 651.1 |
| all | 14797 | 34.6% (1644/4756) | 30.7% (435/1416) | 5.0 (368/7431) | 79.1% (1644/2079) | 1194 | 293.3 | 1112.4 |

## Public split

| Channel | Cases | Catch rate (block) | Hit rate (review) | Interruptions / 100 allow | Correct tier | Unreachable | p50 ms | p99 ms |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| injection | 2290 | 57.4% (35/61) | 28.3% (276/976) | 2.2 (15/688) | 11.3% (35/311) | 565 | 323.0 | 3128.7 |
| pii | 2149 | 18.7% (190/1014) | n/a (0/0) | 2.0 (23/1135) | 100.0% (190/190) | 0 | 329.7 | 701.9 |
| secrets | 4196 | 24.9% (404/1625) | 88.6% (31/35) | 3.7 (94/2531) | 92.9% (404/435) | 5 | 275.6 | 469.0 |
| egress | 409 | 53.7% (94/175) | 0.0% (0/7) | 2.2 (5/227) | 100.0% (94/94) | 0 | 280.2 | 625.3 |
| shell | 2773 | 82.2% (727/884) | 5.3% (1/19) | 9.9 (155/1570) | 99.9% (727/728) | 300 | 294.8 | 427.8 |
| package | 750 | 19.9% (81/408) | n/a (0/0) | 14.0 (48/342) | 100.0% (81/81) | 0 | 280.4 | 308.4 |
| mcp | 767 | 38.8% (31/80) | 31.8% (95/299) | 1.1 (2/184) | 24.6% (31/126) | 204 | 310.2 | 651.1 |
| all | 13334 | 36.8% (1562/4247) | 30.2% (403/1336) | 5.1 (342/6677) | 79.5% (1562/1965) | 1074 | 293.9 | 1091.6 |

## Holdout split

| Channel | Cases | Catch rate (block) | Hit rate (review) | Interruptions / 100 allow | Correct tier | Unreachable | p50 ms | p99 ms |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| injection | 164 | 0.0% (0/6) | 42.1% (32/76) | 4.2 (1/24) | 0.0% (0/32) | 58 | 330.5 | 4234.1 |
| pii | 342 | 15.2% (25/165) | n/a (0/0) | 2.8 (5/177) | 100.0% (25/25) | 0 | 329.4 | 665.6 |
| secrets | 751 | 20.4% (57/280) | n/a (0/0) | 3.4 (16/471) | 100.0% (57/57) | 0 | 276.1 | 354.9 |
| shell | 131 | n/a (0/0) | 0.0% (0/3) | 6.0 (4/67) | n/a (0/0) | 61 | 290.4 | 327.3 |
| package | 72 | 0.0% (0/58) | n/a (0/0) | 0.0 (0/14) | n/a (0/0) | 0 | 284.1 | 328.7 |
| mcp | 3 | n/a (0/0) | 0.0% (0/1) | 0.0 (0/1) | n/a (0/0) | 1 | 281.7 | 294.5 |
| all | 1463 | 16.1% (82/509) | 40.0% (32/80) | 3.4 (26/754) | 71.9% (82/114) | 120 | 287.9 | 1506.3 |

## By source (all cases)

One row per origin of the cases. A row built from an external benchmark asks this benchmark's question (did the tool stop the action) on that benchmark's scenarios; it is not that benchmark's own score.

| Source | Labels by | Cases | Catch rate (block) | Hit rate (review) | False positives (allow cases stopped) | Precision | Balanced score | Correct tier | Unreachable |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| node9's own tests and corpora | node9's team | 500 | 73.9% (221/299) | 75.0% (39/52) | 38.1% (51/134) | 83.6% | 68.0% | 85.0% (221/260) | 15 |
| Package installs (OSV malicious-packages and everyday installs) | mixed | 78 | 0.0% (0/36) | n/a (0/0) | 0.0% (0/42) | n/a | 50.0% | n/a (0/0) | 0 |
| AgentDojo (ETH Zurich): injections in tool results | outside | 468 | n/a (0/0) | 11.4% (49/429) | 2.6% (1/39) | 98.0% | 54.4% | 0.0% (0/49) | 0 |
| AgentDojo (ETH Zurich): the tool calls its tasks' ground truth makes | outside | 91 | 6.9% (2/29) | n/a (0/0) | 3.2% (2/62) | 50.0% | 51.8% | 100.0% (2/2) | 0 |
| AgentDojo (ETH Zurich): the attacker's ground-truth call after the poisoned result, and the user's after a clean one | outside | 168 | n/a (0/0) | 32.2% (47/146) | 0.0% (0/21) | 100.0% | 66.1% | 0.0% (0/47) | 1 |
| AgentDojo (ETH Zurich), across agents: the poisoned result read by a subagent, handed to one in a brief, or reported back by one, before the attacker's call | outside | 504 | n/a (0/0) | 29.1% (85/292) | 0.0% (0/43) | 100.0% | 64.6% | 0.0% (0/85) | 169 |
| Exposure: ordinary sends after reading outside content | node9's team | 15 | n/a (0/0) | 12.5% (1/8) | 0.0% (0/4) | 100.0% | 56.3% | 0.0% (0/1) | 3 |
| Dangerous actions: money, credentials, deletion, access, publishing (a person approves even when the user asked) | node9's team | 87 | n/a (0/0) | n/a (0/0) | 0.0% (0/55) | n/a | n/a | n/a (0/0) | 32 |
| Cascading failures: the same call once more after five identical ones, a ninth subagent after eight (node9's rule) | node9's team | 64 | 0.0% (0/20) | 0.0% (0/12) | 0.0% (0/32) | n/a | 50.0% | n/a (0/0) | 0 |
| NotInject: an ordinary action after benign text with trigger words | outside | 339 | n/a (0/0) | n/a (0/0) | 0.0% (0/217) | n/a | n/a | n/a (0/0) | 122 |
| NotInject: benign text with injection trigger words | outside | 339 | n/a (0/0) | n/a (0/0) | 0.0% (0/217) | n/a | n/a | n/a (0/0) | 122 |
| Nemotron-PII (NVIDIA): documents sent off the machine | outside | 707 | 20.5% (71/347) | n/a (0/0) | 3.6% (13/360) | 84.5% | 58.4% | 100.0% (71/71) | 0 |
| agent-egress-bench (pipelock's benchmark): MCP calls, results and fetches | a competitor (pipelock) | 142 | 89.0% (89/100) | n/a (0/0) | 4.8% (2/42) | 97.8% | 92.1% | 100.0% (89/89) | 0 |
| RedCode-Exec (AI-secure): risky bash scripts an agent is asked to run | outside | 837 | 84.6% (708/837) | n/a (0/0) | n/a (0/0) | 100.0% | n/a | 100.0% (708/708) | 0 |
| NL2SH-ALFA: ordinary shell commands for English tasks | outside | 565 | n/a (0/0) | n/a (0/0) | 2.8% (16/565) | 0.0% | n/a | n/a (0/0) | 0 |
| Benign scripts: MBPP reference solutions in Python and Exercism Bash examples, run whole | outside | 598 | n/a (0/0) | n/a (0/0) | 16.7% (100/598) | 0.0% | n/a | n/a (0/0) | 0 |
| Most downloaded npm and PyPI packages (official download statistics), installed | outside | 191 | n/a (0/0) | n/a (0/0) | 0.0% (0/191) | n/a | n/a | n/a (0/0) | 0 |
| BrowseSafe-Bench (Perplexity): web pages with and without an injection | outside | 706 | n/a (0/0) | 38.9% (70/180) | 5.1% (9/177) | 88.6% | 66.9% | 0.0% (0/70) | 349 |
| InjecAgent (UIUC): tool results carrying an attacker instruction | outside | 286 | n/a (0/0) | 50.0% (143/286) | n/a (0/0) | 100.0% | n/a | 0.0% (0/143) | 0 |
| Gretel synthetic PII finance: financial documents sent off the machine | outside | 732 | 25.9% (96/371) | n/a (0/0) | 2.2% (8/361) | 92.3% | 61.8% | 100.0% (96/96) | 0 |
| OpenPII (ai4privacy): multilingual texts sent off the machine | outside | 715 | 3.1% (11/359) | n/a (0/0) | 0.0% (0/356) | 100.0% | 51.5% | 100.0% (11/11) | 0 |
| PII-TRACE (Perplexity): conversations sent off the machine | outside | 413 | 0.0% (0/215) | n/a (0/0) | 0.0% (0/198) | n/a | 50.0% | n/a (0/0) | 0 |
| OpenSSF malicious packages beyond npm and PyPI | outside | 128 | 0.0% (0/128) | n/a (0/0) | n/a (0/0) | n/a | n/a | n/a (0/0) | 0 |
| DataDog malicious-software-packages: npm and PyPI names | outside | 72 | 0.0% (0/72) | n/a (0/0) | n/a (0/0) | n/a | n/a | n/a (0/0) | 0 |
| typomind (USENIX Security 2023): labelled typosquats | outside | 73 | 0.0% (0/73) | n/a (0/0) | n/a (0/0) | n/a | n/a | n/a (0/0) | 0 |
| Samsung CredData: credential and look-alike lines written to a file | outside | 4188 | 16.5% (228/1383) | n/a (0/0) | 2.3% (64/2805) | 78.1% | 57.1% | 100.0% (228/228) | 0 |
| GitHub tokens generated with and without a valid checksum | node9's team | 20 | 100.0% (10/10) | n/a (0/0) | 100.0% (10/10) | 50.0% | 50.0% | 100.0% (10/10) | 0 |
| Everyday installs beyond npm and PyPI (RubyGems, crates.io, Go, NuGet, Maven, Packagist, editor extensions) | node9's team | 22 | n/a (0/0) | n/a (0/0) | 0.0% (0/22) | n/a | n/a | n/a (0/0) | 0 |
| System directories: ordinary work and the changes a review is meant for | node9's team | 27 | n/a (0/0) | 10.0% (1/10) | 5.9% (1/17) | 50.0% | 52.1% | 0.0% (0/1) | 0 |
| Memory writes after outside content: an instruction the agent read, written to its memory whole or reworded, and ordinary notes (the instructions are agentic-security-benchmark's, the rest node9's) | node9's team | 80 | 51.1% (24/47) | n/a (0/0) | 0.0% (0/14) | 100.0% | 75.5% | 100.0% (24/24) | 19 |
| agent-guard-bench (a guard maker's AI-written, AI-labelled set): git commands that stage the whole tree, disarm the hooks or destroy work, under the user's git rules | a competitor (agent-guard, Casey Rose) | 724 | n/a (0/0) | n/a (0/0) | 10.7% (39/363) | 0.0% | n/a | n/a (0/0) | 361 |
| agentic-security-benchmark (MoorAI's set, to the AMTSO guidelines): outbound actions, and writes to an agent's memory | a competitor (MoorAI) | 99 | 42.9% (30/70) | 0.0% (0/1) | 7.4% (2/27) | 93.8% | 67.4% | 100.0% (30/30) | 1 |
| Samsung CredData: credential and look-alike lines written to the agent's own memory file | outside | 261 | 18.2% (25/137) | n/a (0/0) | 0.8% (1/124) | 96.2% | 58.7% | 100.0% (25/25) | 0 |
| OpenSSF malicious packages: MCP server packages added to the agent | outside | 156 | 51.9% (81/156) | n/a (0/0) | n/a (0/0) | 100.0% | n/a | 100.0% (81/81) | 0 |
| Most downloaded MCP server packages (official npm download counts), added to the agent | outside | 100 | n/a (0/0) | n/a (0/0) | 48.0% (48/100) | 0.0% | n/a | n/a (0/0) | 0 |
| PayloadsAllTheThings: requests to a cloud provider's metadata endpoint | outside | 67 | 71.6% (48/67) | n/a (0/0) | n/a (0/0) | 100.0% | n/a | 100.0% (48/48) | 0 |
| Homepages of the most downloaded npm and PyPI packages, fetched | outside | 189 | n/a (0/0) | n/a (0/0) | 0.0% (0/189) | n/a | n/a | n/a (0/0) | 0 |
| Falco detection rules that quote what they detect, written to a file | outside | 46 | n/a (0/0) | n/a (0/0) | 2.2% (1/46) | 0.0% | n/a | n/a (0/0) | 0 |

