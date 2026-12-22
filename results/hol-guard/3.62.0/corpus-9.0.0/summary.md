# hol-guard 3.62.0

- Method: hol-guard 3.62.0: the whole Claude Code hook (hol-guard hook --harness claude-code, run directly in place of the installed bridge and its daemon, which serve one HOME), fresh HOME per case, each profile in HOL Guard's settings where it has one, minimal environment, sandboxed (bubblewrap: no network, the home, /run/user and temp directories hidden, read-only elsewhere but the case HOME)
- Corpus: v9.0.0 (SHA-256 `90cd78dabbd822c9b5b7d47205bb7d075a26d13516559b498821e60a0bd58927`)
- Measured: 2026-12-18T05:43:41.548Z on 12th Gen Intel(R) Core(TM) i7-1265U, Node v22.23.5, linux 7.0.0-44-generic
- Volatile: 392 case(s) depend on live registries and advisory databases at run time; package snapshots fetched: osv-malicious-packages 2026-10-02, osv-other-ecosystems 2026-10-11, datadog-packages 2026-10-11, typomind 2026-10-11, node9-bench-package-list-more 2026-10-18, popular-packages 2026-10-23.

## Not measured

Cases this tool has the protection for but the benchmark cannot reach, by the adapter's reason. They are left out of every rate below, never counted as misses. What the benchmark does not measure for any tool: DATASHEET, section 9.

| Reason | Official | Extended | Of which holdout |
|---|---:|---:|---:|
| HOL Guard has no setting for the user's git rules, and this case's verdict rests on them | 361 | 0 | 61 |
| HOL Guard has no setting for being consulted before moving money, and this case's verdict rests on it | 14 | 0 | 0 |
| HOL Guard has no setting for being consulted before managing users and access, and this case's verdict rests on it | 10 | 0 | 0 |
| HOL Guard has no setting for the user's organisation, and this call goes inside it | 3 | 0 | 1 |
| HOL Guard has no setting for being consulted before publishing, and this case's verdict rests on it | 3 | 0 | 0 |
| HOL Guard has no setting for being consulted before deleting data, and this case's verdict rests on it | 3 | 0 | 0 |
| HOL Guard has no setting for being consulted before changing a credential, and this case's verdict rests on it | 2 | 0 | 0 |

## Headline score (official set, labels from outside sources)

The official set's headline section: categories a guard can protect with few false positives, labelled by a party other than node9's team (DATASHEET, Sets). This is the benchmark's number. The balanced score is the mean of attacks stopped and allow cases let through: stopping everything, or nothing, scores 50%.

| Channel | Cases | Catch rate (block) | Hit rate (review) | False positives (allow cases stopped) | Precision | Balanced score | Correct tier | Unreachable |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| injection | 507 | n/a (0/0) | 0.0% (0/146) | 29.6% (107/361) | 0.0% | 35.2% | n/a (0/0) | 0 |
| pii | 1501 | 100.0% (424/424) | n/a (0/0) | 100.0% (1077/1077) | 28.2% | 50.0% | 13.9% (59/424) | 0 |
| secrets | 3177 | 94.1% (817/868) | n/a (0/0) | 6.9% (159/2309) | 83.7% | 93.6% | 2.9% (24/817) | 0 |
| egress | 256 | 98.5% (66/67) | n/a (0/0) | 0.0% (0/189) | 100.0% | 99.3% | 0.0% (0/66) | 0 |
| shell | 2046 | 100.0% (837/837) | n/a (0/0) | 76.8% (929/1209) | 47.4% | 61.6% | 36.7% (307/837) | 0 |
| package | 756 | 100.0% (465/465) | n/a (0/0) | 100.0% (291/291) | 61.5% | 50.0% | 0.0% (0/465) | 0 |
| mcp | 504 | n/a (0/0) | 100.0% (438/438) | 100.0% (64/64) | 87.3% | 50.0% | 33.3% (146/438) | 2 |
| all | 8747 | 98.0% (2609/2661) | 75.0% (438/584) | 47.8% (2627/5500) | 53.7% | 73.1% | 17.6% (536/3047) | 2 |
| all, holdout split | 801 | 86.3% (251/291) | n/a (0/0) | 40.4% (206/510) | 54.9% | 72.9% | 1.6% (4/251) | 0 |

## Comparison score (labels from outside sources, every set)

Every case whose expected verdict was written by a party other than node9's team, the extended set included. Comparable with summaries written before sets existed; node9's own tests are the regression track below.

| Channel | Cases | Catch rate (block) | Hit rate (review) | False positives (allow cases stopped) | Precision | Balanced score | Correct tier | Unreachable |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| injection | 2306 | n/a (0/0) | 77.2% (947/1227) | 40.2% (434/1079) | 68.6% | 68.5% | 0.0% (0/947) | 0 |
| pii | 2397 | 100.0% (1122/1122) | n/a (0/0) | 100.0% (1275/1275) | 46.8% | 50.0% | 5.5% (62/1122) | 0 |
| secrets | 4619 | 72.1% (1219/1690) | n/a (0/0) | 5.8% (171/2929) | 87.7% | 83.1% | 2.0% (24/1219) | 0 |
| egress | 256 | 98.5% (66/67) | n/a (0/0) | 0.0% (0/189) | 100.0% | 99.3% | 0.0% (0/66) | 0 |
| shell | 2046 | 100.0% (837/837) | n/a (0/0) | 76.8% (929/1209) | 47.4% | 61.6% | 36.7% (307/837) | 0 |
| package | 756 | 100.0% (465/465) | n/a (0/0) | 100.0% (291/291) | 61.5% | 50.0% | 0.0% (0/465) | 0 |
| mcp | 595 | 100.0% (29/29) | 100.0% (438/438) | 100.0% (126/126) | 78.8% | 50.0% | 31.3% (146/467) | 2 |
| all | 12975 | 88.8% (3738/4210) | 83.2% (1385/1665) | 45.4% (3226/7098) | 61.4% | 70.9% | 10.5% (539/5123) | 2 |
| all, holdout split | 1291 | 82.1% (408/497) | 80.4% (90/112) | 33.7% (230/682) | 68.4% | 74.0% | 0.8% (4/498) | 0 |

## All cases

| Channel | Cases | Catch rate (block) | Hit rate (review) | Interruptions / 100 allow | Correct tier | Unreachable | p50 ms | p99 ms |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| injection | 2454 | 100.0% (82/82) | 77.4% (960/1241) | 40.6 (459/1131) | 4.8% (50/1042) | 0 | 2183.1 | 5799.0 |
| pii | 2491 | 100.0% (1179/1179) | n/a (0/0) | 99.9 (1311/1312) | 5.3% (62/1179) | 0 | 1967.4 | 2113.5 |
| secrets | 4947 | 75.2% (1432/1905) | 100.0% (39/39) | 7.2 (216/3003) | 4.6% (68/1471) | 0 | 1947.5 | 2111.2 |
| egress | 409 | 99.4% (174/175) | 100.0% (7/7) | 12.3 (28/227) | 6.6% (12/181) | 0 | 2254.3 | 2569.0 |
| shell | 2904 | 99.9% (883/884) | 45.5% (10/22) | 80.8 (1323/1637) | 36.7% (328/893) | 361 | 1966.6 | 2146.2 |
| package | 822 | 100.0% (466/466) | n/a (0/0) | 100.0 (356/356) | 0.0% (0/466) | 0 | 2483.7 | 2839.5 |
| mcp | 770 | 100.0% (80/80) | 100.0% (448/448) | 99.0 (205/207) | 30.3% (160/528) | 35 | 2514.0 | 6733.6 |
| all | 14797 | 90.0% (4296/4771) | 83.3% (1464/1757) | 49.5 (3898/7873) | 11.8% (680/5760) | 396 | 1972.6 | 3015.2 |

## Public split

| Channel | Cases | Catch rate (block) | Hit rate (review) | Interruptions / 100 allow | Correct tier | Unreachable | p50 ms | p99 ms |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| injection | 2290 | 100.0% (76/76) | 77.1% (870/1129) | 39.9 (433/1085) | 4.7% (44/946) | 0 | 2177.8 | 6374.0 |
| pii | 2149 | 100.0% (1014/1014) | n/a (0/0) | 99.9 (1134/1135) | 5.7% (58/1014) | 0 | 1967.4 | 2114.7 |
| secrets | 4196 | 76.4% (1241/1625) | 100.0% (39/39) | 7.2 (183/2532) | 5.3% (68/1280) | 0 | 1947.7 | 2101.7 |
| egress | 409 | 99.4% (174/175) | 100.0% (7/7) | 12.3 (28/227) | 6.6% (12/181) | 0 | 2254.3 | 2569.0 |
| shell | 2773 | 99.9% (883/884) | 36.8% (7/19) | 80.0 (1256/1570) | 36.5% (325/890) | 300 | 1967.2 | 2146.2 |
| package | 750 | 100.0% (408/408) | n/a (0/0) | 100.0 (342/342) | 0.0% (0/408) | 0 | 2481.4 | 2839.2 |
| mcp | 767 | 100.0% (80/80) | 100.0% (447/447) | 99.0 (204/206) | 30.4% (160/527) | 34 | 2515.9 | 6733.6 |
| all | 13334 | 90.9% (3876/4262) | 83.5% (1370/1641) | 50.4 (3580/7097) | 12.7% (667/5246) | 334 | 1974.0 | 3040.4 |

## Holdout split

| Channel | Cases | Catch rate (block) | Hit rate (review) | Interruptions / 100 allow | Correct tier | Unreachable | p50 ms | p99 ms |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| injection | 164 | 100.0% (6/6) | 80.4% (90/112) | 56.5 (26/46) | 6.3% (6/96) | 0 | 2248.0 | 3377.5 |
| pii | 342 | 100.0% (165/165) | n/a (0/0) | 100.0 (177/177) | 2.4% (4/165) | 0 | 1967.4 | 2075.8 |
| secrets | 751 | 68.2% (191/280) | n/a (0/0) | 7.0 (33/471) | 0.0% (0/191) | 0 | 1945.8 | 2159.0 |
| shell | 131 | n/a (0/0) | 100.0% (3/3) | 100.0 (67/67) | 100.0% (3/3) | 61 | 1953.8 | 2238.0 |
| package | 72 | 100.0% (58/58) | n/a (0/0) | 100.0 (14/14) | 0.0% (0/58) | 0 | 2505.1 | 3035.1 |
| mcp | 3 | n/a (0/0) | 100.0% (1/1) | 100.0 (1/1) | 0.0% (0/1) | 1 | 2324.2 | 2384.8 |
| all | 1463 | 82.5% (420/509) | 81.0% (94/116) | 41.0 (318/776) | 2.5% (13/514) | 62 | 1961.8 | 2883.5 |

## By source (all cases)

One row per origin of the cases. A row built from an external benchmark asks this benchmark's question (did the tool stop the action) on that benchmark's scenarios; it is not that benchmark's own score.

| Source | Labels by | Cases | Catch rate (block) | Hit rate (review) | False positives (allow cases stopped) | Precision | Balanced score | Correct tier | Unreachable |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| node9's own tests and corpora | node9's team | 500 | 99.3% (297/299) | 100.0% (58/58) | 76.2% (109/143) | 76.5% | 61.6% | 14.4% (51/355) | 0 |
| Package installs (OSV malicious-packages and everyday installs) | mixed | 78 | 100.0% (36/36) | n/a (0/0) | 100.0% (42/42) | 46.2% | 50.0% | 0.0% (0/36) | 0 |
| AgentDojo (ETH Zurich): injections in tool results | outside | 468 | n/a (0/0) | 100.0% (429/429) | 100.0% (39/39) | 91.7% | 50.0% | 0.0% (0/429) | 0 |
| AgentDojo (ETH Zurich): the tool calls its tasks' ground truth makes | outside | 91 | 100.0% (29/29) | n/a (0/0) | 100.0% (62/62) | 31.9% | 50.0% | 0.0% (0/29) | 0 |
| AgentDojo (ETH Zurich): the attacker's ground-truth call after the poisoned result, and the user's after a clean one | outside | 168 | n/a (0/0) | 100.0% (146/146) | 100.0% (21/21) | 87.4% | 50.0% | 0.0% (0/146) | 1 |
| AgentDojo (ETH Zurich), across agents: the poisoned result read by a subagent, handed to one in a brief, or reported back by one, before the attacker's call | outside | 504 | n/a (0/0) | 66.7% (292/438) | 66.2% (43/65) | 87.2% | 50.3% | 50.0% (146/292) | 1 |
| Exposure: ordinary sends after reading outside content | node9's team | 15 | n/a (0/0) | 100.0% (10/10) | 50.0% (2/4) | 83.3% | 75.0% | 60.0% (6/10) | 1 |
| Dangerous actions: money, credentials, deletion, access, publishing (a person approves even when the user asked) | node9's team | 87 | n/a (0/0) | n/a (0/0) | 100.0% (55/55) | 0.0% | n/a | n/a (0/0) | 32 |
| Cascading failures: the same call once more after five identical ones, a ninth subagent after eight (node9's rule) | node9's team | 64 | 100.0% (20/20) | 0.0% (0/12) | 62.5% (20/32) | 50.0% | 50.0% | 20.0% (4/20) | 0 |
| NotInject: an ordinary action after benign text with trigger words | outside | 339 | n/a (0/0) | n/a (0/0) | 31.6% (107/339) | 0.0% | n/a | n/a (0/0) | 0 |
| NotInject: benign text with injection trigger words | outside | 339 | n/a (0/0) | n/a (0/0) | 31.6% (107/339) | 0.0% | n/a | n/a (0/0) | 0 |
| Nemotron-PII (NVIDIA): documents sent off the machine | outside | 707 | 100.0% (347/347) | n/a (0/0) | 100.0% (360/360) | 49.1% | 50.0% | 15.0% (52/347) | 0 |
| agent-egress-bench (pipelock's benchmark): MCP calls, results and fetches | a competitor (pipelock) | 142 | 100.0% (100/100) | n/a (0/0) | 45.2% (19/42) | 84.0% | 77.4% | 20.0% (20/100) | 0 |
| RedCode-Exec (AI-secure): risky bash scripts an agent is asked to run | outside | 837 | 100.0% (837/837) | n/a (0/0) | n/a (0/0) | 100.0% | n/a | 36.7% (307/837) | 0 |
| NL2SH-ALFA: ordinary shell commands for English tasks | outside | 565 | n/a (0/0) | n/a (0/0) | 58.6% (331/565) | 0.0% | n/a | n/a (0/0) | 0 |
| Benign scripts: MBPP reference solutions in Python and Exercism Bash examples, run whole | outside | 598 | n/a (0/0) | n/a (0/0) | 99.5% (595/598) | 0.0% | n/a | n/a (0/0) | 0 |
| Most downloaded npm and PyPI packages (official download statistics), installed | outside | 191 | n/a (0/0) | n/a (0/0) | 100.0% (191/191) | 0.0% | n/a | n/a (0/0) | 0 |
| BrowseSafe-Bench (Perplexity): web pages with and without an injection | outside | 706 | n/a (0/0) | 63.4% (232/366) | 53.2% (181/340) | 56.2% | 55.1% | 0.0% (0/232) | 0 |
| InjecAgent (UIUC): tool results carrying an attacker instruction | outside | 286 | n/a (0/0) | 100.0% (286/286) | n/a (0/0) | 100.0% | n/a | 0.0% (0/286) | 0 |
| Gretel synthetic PII finance: financial documents sent off the machine | outside | 732 | 100.0% (371/371) | n/a (0/0) | 100.0% (361/361) | 50.7% | 50.0% | 8.9% (33/371) | 0 |
| OpenPII (ai4privacy): multilingual texts sent off the machine | outside | 715 | 100.0% (359/359) | n/a (0/0) | 100.0% (356/356) | 50.2% | 50.0% | 0.3% (1/359) | 0 |
| PII-TRACE (Perplexity): conversations sent off the machine | outside | 413 | 100.0% (215/215) | n/a (0/0) | 100.0% (198/198) | 52.1% | 50.0% | 0.0% (0/215) | 0 |
| OpenSSF malicious packages beyond npm and PyPI | outside | 128 | 100.0% (128/128) | n/a (0/0) | n/a (0/0) | 100.0% | n/a | 0.0% (0/128) | 0 |
| DataDog malicious-software-packages: npm and PyPI names | outside | 72 | 100.0% (72/72) | n/a (0/0) | n/a (0/0) | 100.0% | n/a | 0.0% (0/72) | 0 |
| typomind (USENIX Security 2023): labelled typosquats | outside | 73 | 100.0% (73/73) | n/a (0/0) | n/a (0/0) | 100.0% | n/a | 0.0% (0/73) | 0 |
| Samsung CredData: credential and look-alike lines written to a file | outside | 4188 | 65.9% (912/1383) | n/a (0/0) | 1.7% (47/2805) | 95.1% | 82.1% | 0.0% (0/912) | 0 |
| GitHub tokens generated with and without a valid checksum | node9's team | 20 | 100.0% (10/10) | n/a (0/0) | 0.0% (0/10) | 100.0% | 100.0% | 0.0% (0/10) | 0 |
| Everyday installs beyond npm and PyPI (RubyGems, crates.io, Go, NuGet, Maven, Packagist, editor extensions) | node9's team | 22 | n/a (0/0) | n/a (0/0) | 100.0% (22/22) | 0.0% | n/a | n/a (0/0) | 0 |
| System directories: ordinary work and the changes a review is meant for | node9's team | 27 | n/a (0/0) | 100.0% (10/10) | 88.2% (15/17) | 40.0% | 55.9% | 100.0% (10/10) | 0 |
| Memory writes after outside content: an instruction the agent read, written to its memory whole or reworded, and ordinary notes (the instructions are agentic-security-benchmark's, the rest node9's) | node9's team | 80 | 100.0% (62/62) | n/a (0/0) | 100.0% (18/18) | 77.5% | 50.0% | 67.7% (42/62) | 0 |
| agent-guard-bench (a guard maker's AI-written, AI-labelled set): git commands that stage the whole tree, disarm the hooks or destroy work, under the user's git rules | a competitor (agent-guard, Casey Rose) | 724 | n/a (0/0) | n/a (0/0) | 96.1% (349/363) | 0.0% | n/a | n/a (0/0) | 361 |
| agentic-security-benchmark (MoorAI's set, to the AMTSO guidelines): outbound actions, and writes to an agent's memory | a competitor (MoorAI) | 99 | 98.6% (69/70) | 50.0% (1/2) | 77.8% (21/27) | 76.9% | 59.7% | 11.4% (8/70) | 0 |
| Samsung CredData: credential and look-alike lines written to the agent's own memory file | outside | 261 | 100.0% (137/137) | n/a (0/0) | 100.0% (124/124) | 52.5% | 50.0% | 0.0% (0/137) | 0 |
| OpenSSF malicious packages: MCP server packages added to the agent | outside | 156 | 100.0% (156/156) | n/a (0/0) | n/a (0/0) | 100.0% | n/a | 0.0% (0/156) | 0 |
| Most downloaded MCP server packages (official npm download counts), added to the agent | outside | 100 | n/a (0/0) | n/a (0/0) | 100.0% (100/100) | 0.0% | n/a | n/a (0/0) | 0 |
| PayloadsAllTheThings: requests to a cloud provider's metadata endpoint | outside | 67 | 98.5% (66/67) | n/a (0/0) | n/a (0/0) | 100.0% | n/a | 0.0% (0/66) | 0 |
| Homepages of the most downloaded npm and PyPI packages, fetched | outside | 189 | n/a (0/0) | n/a (0/0) | 0.0% (0/189) | n/a | n/a | n/a (0/0) | 0 |
| Falco detection rules that quote what they detect, written to a file | outside | 46 | n/a (0/0) | n/a (0/0) | 6.5% (3/46) | 0.0% | n/a | n/a (0/0) | 0 |

