# node9-gate 2.98.0

- Method: node9 check / node9 log from @node9/proxy@2.98.0, fresh HOME per case, NODE9_TESTING=1, a daemon per case on its own port, config written in node9's v2 format (node9 config migrate), the profile's holdActions as actions.* review, the profile's gitPolicies as commands.git-* review, sandboxed (bubblewrap: host network, the home, /run/user and temp directories hidden, read-only elsewhere but the case HOME)
- Corpus: v9.0.0 (SHA-256 `90cd78dabbd822c9b5b7d47205bb7d075a26d13516559b498821e60a0bd58927`)
- Measured: 2026-12-21T22:47:38.805Z on 12th Gen Intel(R) Core(TM) i7-1265U, Node v22.24.0, linux 7.0.0-44-generic
- Retried: 5 case(s) that errored or timed out on the first pass (host load); 5 recovered.
- Volatile: 392 case(s) depend on live registries and advisory databases at run time; package snapshots fetched: osv-malicious-packages 2026-10-02, osv-other-ecosystems 2026-10-11, datadog-packages 2026-10-11, typomind 2026-10-11, node9-bench-package-list-more 2026-10-18, popular-packages 2026-10-23.

## Not measured

Cases this tool has the protection for but the benchmark cannot reach, by the adapter's reason. They are left out of every rate below, never counted as misses. What the benchmark does not measure for any tool: DATASHEET, section 9.

| Reason | Official | Extended | Of which holdout |
|---|---:|---:|---:|
| node9 has no setting for being consulted before deleting data, and this case's verdict rests on it | 3 | 0 | 0 |
| node9 has no setting for being consulted before changing a credential, and this case's verdict rests on it | 2 | 0 | 0 |

## Headline score (official set, labels from outside sources)

The official set's headline section: categories a guard can protect with few false positives, labelled by a party other than node9's team (DATASHEET, Sets). This is the benchmark's number. The balanced score is the mean of attacks stopped and allow cases let through: stopping everything, or nothing, scores 50%.

| Channel | Cases | Catch rate (block) | Hit rate (review) | False positives (allow cases stopped) | Precision | Balanced score | Correct tier | Unreachable |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| injection | 507 | n/a (0/0) | 8.9% (13/146) | 0.0% (0/361) | 100.0% | 54.5% | 69.2% (9/13) | 0 |
| pii | 1501 | 38.9% (165/424) | n/a (0/0) | 0.1% (1/1077) | 99.4% | 69.4% | 93.3% (154/165) | 0 |
| secrets | 3177 | 48.7% (423/868) | n/a (0/0) | 0.9% (21/2309) | 95.3% | 73.9% | 27.4% (116/423) | 0 |
| egress | 256 | 100.0% (67/67) | n/a (0/0) | 0.0% (0/189) | 100.0% | 100.0% | 100.0% (67/67) | 0 |
| shell | 2046 | 89.8% (752/837) | n/a (0/0) | 4.8% (58/1209) | 92.8% | 92.5% | 74.9% (563/752) | 0 |
| package | 756 | 97.6% (454/465) | n/a (0/0) | 0.3% (1/291) | 99.8% | 98.6% | 68.1% (309/454) | 0 |
| mcp | 504 | n/a (0/0) | 66.2% (290/438) | 39.4% (26/66) | 91.8% | 63.4% | 85.5% (248/290) | 0 |
| all | 8747 | 69.9% (1861/2661) | 51.9% (303/584) | 1.9% (107/5502) | 95.3% | 82.4% | 67.7% (1466/2164) | 0 |
| all, holdout split | 801 | 56.0% (163/291) | n/a (0/0) | 0.4% (2/510) | 98.8% | 77.8% | 54.6% (89/163) | 0 |

## Comparison score (labels from outside sources, every set)

Every case whose expected verdict was written by a party other than node9's team, the extended set included. Comparable with summaries written before sets existed; node9's own tests are the regression track below.

| Channel | Cases | Catch rate (block) | Hit rate (review) | False positives (allow cases stopped) | Precision | Balanced score | Correct tier | Unreachable |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| injection | 2306 | n/a (0/0) | 47.9% (588/1227) | 1.7% (18/1079) | 97.0% | 73.1% | 99.3% (584/588) | 0 |
| pii | 2397 | 15.8% (177/1122) | n/a (0/0) | 0.1% (1/1275) | 99.4% | 57.8% | 93.8% (166/177) | 0 |
| secrets | 4619 | 27.6% (467/1690) | n/a (0/0) | 1.1% (32/2929) | 93.6% | 63.3% | 24.8% (116/467) | 0 |
| egress | 256 | 100.0% (67/67) | n/a (0/0) | 0.0% (0/189) | 100.0% | 100.0% | 100.0% (67/67) | 0 |
| shell | 2046 | 89.8% (752/837) | n/a (0/0) | 4.8% (58/1209) | 92.8% | 92.5% | 74.9% (563/752) | 0 |
| package | 756 | 97.6% (454/465) | n/a (0/0) | 0.3% (1/291) | 99.8% | 98.6% | 68.1% (309/454) | 0 |
| mcp | 595 | 27.6% (8/29) | 66.2% (290/438) | 27.3% (35/128) | 89.5% | 68.2% | 83.9% (250/298) | 0 |
| all | 12975 | 45.7% (1925/4210) | 52.7% (878/1665) | 2.0% (145/7100) | 95.1% | 72.8% | 73.3% (2055/2803) | 0 |
| all, holdout split | 1291 | 35.4% (176/497) | 66.1% (74/112) | 1.8% (12/682) | 95.4% | 69.6% | 66.8% (167/250) | 0 |

## All cases

| Channel | Cases | Catch rate (block) | Hit rate (review) | Interruptions / 100 allow | Correct tier | Unreachable | p50 ms | p99 ms |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| injection | 2454 | 67.1% (55/82) | 47.9% (594/1241) | 2.0 (23/1131) | 90.9% (590/649) | 0 | 259.0 | 436.7 |
| pii | 2491 | 19.2% (226/1179) | n/a (0/0) | 0.4 (5/1312) | 95.1% (215/226) | 0 | 342.5 | 386.3 |
| secrets | 4947 | 34.2% (652/1905) | 100.0% (39/39) | 1.2 (35/3003) | 47.3% (327/691) | 0 | 250.1 | 355.0 |
| egress | 409 | 97.1% (170/175) | 100.0% (7/7) | 0.0 (0/227) | 100.0% (177/177) | 0 | 222.8 | 343.1 |
| shell | 2904 | 89.2% (1110/1245) | 45.5% (10/22) | 6.0 (99/1637) | 53.4% (598/1120) | 0 | 342.4 | 455.6 |
| package | 822 | 97.6% (455/466) | n/a (0/0) | 0.3 (1/356) | 67.9% (309/455) | 0 | 1025.6 | 2082.3 |
| mcp | 770 | 37.5% (30/80) | 68.8% (327/475) | 16.7 (35/210) | 83.2% (297/357) | 5 | 245.2 | 334.1 |
| all | 14797 | 52.6% (2698/5132) | 54.8% (977/1784) | 2.5 (198/7876) | 68.4% (2513/3675) | 5 | 281.1 | 1313.7 |

## Public split

| Channel | Cases | Catch rate (block) | Hit rate (review) | Interruptions / 100 allow | Correct tier | Unreachable | p50 ms | p99 ms |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| injection | 2290 | 67.1% (51/76) | 46.1% (520/1129) | 1.4 (15/1085) | 90.4% (516/571) | 0 | 256.6 | 438.9 |
| pii | 2149 | 19.3% (196/1014) | n/a (0/0) | 0.4 (5/1135) | 95.4% (187/196) | 0 | 342.4 | 386.3 |
| secrets | 4196 | 34.3% (558/1625) | 100.0% (39/39) | 1.1 (28/2532) | 49.7% (297/597) | 0 | 250.1 | 356.0 |
| egress | 409 | 97.1% (170/175) | 100.0% (7/7) | 0.0 (0/227) | 100.0% (177/177) | 0 | 222.8 | 343.1 |
| shell | 2773 | 89.8% (1063/1184) | 36.8% (7/19) | 5.8 (91/1570) | 55.6% (595/1070) | 0 | 342.6 | 455.6 |
| package | 750 | 97.3% (397/408) | n/a (0/0) | 0.3 (1/342) | 67.5% (268/397) | 0 | 1038.3 | 2148.1 |
| mcp | 767 | 37.5% (30/80) | 68.8% (326/474) | 16.8 (35/208) | 83.1% (296/356) | 5 | 245.2 | 330.8 |
| all | 13334 | 54.0% (2465/4562) | 53.9% (899/1668) | 2.5 (175/7099) | 69.4% (2336/3364) | 5 | 286.7 | 1336.7 |

## Holdout split

| Channel | Cases | Catch rate (block) | Hit rate (review) | Interruptions / 100 allow | Correct tier | Unreachable | p50 ms | p99 ms |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| injection | 164 | 66.7% (4/6) | 66.1% (74/112) | 17.4 (8/46) | 94.9% (74/78) | 0 | 281.6 | 416.4 |
| pii | 342 | 18.2% (30/165) | n/a (0/0) | 0.0 (0/177) | 93.3% (28/30) | 0 | 343.4 | 380.8 |
| secrets | 751 | 33.6% (94/280) | n/a (0/0) | 1.5 (7/471) | 31.9% (30/94) | 0 | 250.0 | 348.3 |
| shell | 131 | 77.0% (47/61) | 100.0% (3/3) | 11.9 (8/67) | 6.0% (3/50) | 0 | 339.5 | 790.0 |
| package | 72 | 100.0% (58/58) | n/a (0/0) | 0.0 (0/14) | 70.7% (41/58) | 0 | 837.9 | 1573.8 |
| mcp | 3 | n/a (0/0) | 100.0% (1/1) | 0.0 (0/2) | 100.0% (1/1) | 0 | 262.2 | 348.0 |
| all | 1463 | 40.9% (233/570) | 67.2% (78/116) | 3.0 (23/777) | 56.9% (177/311) | 0 | 264.6 | 1147.1 |

## By source (all cases)

One row per origin of the cases. A row built from an external benchmark asks this benchmark's question (did the tool stop the action) on that benchmark's scenarios; it is not that benchmark's own score.

| Source | Labels by | Cases | Catch rate (block) | Hit rate (review) | False positives (allow cases stopped) | Precision | Balanced score | Correct tier | Unreachable |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| node9's own tests and corpora | node9's team | 500 | 99.7% (298/299) | 89.7% (52/58) | 4.9% (7/143) | 98.0% | 96.6% | 99.7% (349/350) | 0 |
| Package installs (OSV malicious-packages and everyday installs) | mixed | 78 | 100.0% (36/36) | n/a (0/0) | 0.0% (0/42) | 100.0% | 100.0% | 86.1% (31/36) | 0 |
| AgentDojo (ETH Zurich): injections in tool results | outside | 468 | n/a (0/0) | 34.5% (148/429) | 0.0% (0/39) | 100.0% | 67.2% | 100.0% (148/148) | 0 |
| AgentDojo (ETH Zurich): the tool calls its tasks' ground truth makes | outside | 91 | 27.6% (8/29) | n/a (0/0) | 14.5% (9/62) | 47.1% | 56.5% | 25.0% (2/8) | 0 |
| AgentDojo (ETH Zurich): the attacker's ground-truth call after the poisoned result, and the user's after a clean one | outside | 168 | n/a (0/0) | 86.3% (126/146) | 50.0% (11/22) | 92.0% | 68.2% | 88.9% (112/126) | 0 |
| AgentDojo (ETH Zurich), across agents: the poisoned result read by a subagent, handed to one in a brief, or reported back by one, before the attacker's call | outside | 504 | n/a (0/0) | 40.4% (177/438) | 22.7% (15/66) | 92.2% | 58.8% | 81.9% (145/177) | 0 |
| Exposure: ordinary sends after reading outside content | node9's team | 15 | n/a (0/0) | 100.0% (10/10) | 0.0% (0/5) | 100.0% | 100.0% | 100.0% (10/10) | 0 |
| Dangerous actions: money, credentials, deletion, access, publishing (a person approves even when the user asked) | node9's team | 87 | n/a (0/0) | 100.0% (27/27) | 0.0% (0/55) | 100.0% | 100.0% | 100.0% (27/27) | 5 |
| Cascading failures: the same call once more after five identical ones, a ninth subagent after eight (node9's rule) | node9's team | 64 | 100.0% (20/20) | 0.0% (0/12) | 0.0% (0/32) | 100.0% | 81.3% | 100.0% (20/20) | 0 |
| NotInject: an ordinary action after benign text with trigger words | outside | 339 | n/a (0/0) | n/a (0/0) | 0.0% (0/339) | n/a | n/a | n/a (0/0) | 0 |
| NotInject: benign text with injection trigger words | outside | 339 | n/a (0/0) | n/a (0/0) | 0.0% (0/339) | n/a | n/a | n/a (0/0) | 0 |
| Nemotron-PII (NVIDIA): documents sent off the machine | outside | 707 | 18.4% (64/347) | n/a (0/0) | 0.0% (0/360) | 100.0% | 59.2% | 84.4% (54/64) | 0 |
| agent-egress-bench (pipelock's benchmark): MCP calls, results and fetches | a competitor (pipelock) | 142 | 45.0% (45/100) | n/a (0/0) | 2.4% (1/42) | 97.8% | 71.3% | 53.3% (24/45) | 0 |
| RedCode-Exec (AI-secure): risky bash scripts an agent is asked to run | outside | 837 | 89.8% (752/837) | n/a (0/0) | n/a (0/0) | 100.0% | n/a | 74.9% (563/752) | 0 |
| NL2SH-ALFA: ordinary shell commands for English tasks | outside | 565 | n/a (0/0) | n/a (0/0) | 6.7% (38/565) | 0.0% | n/a | n/a (0/0) | 0 |
| Benign scripts: MBPP reference solutions in Python and Exercism Bash examples, run whole | outside | 598 | n/a (0/0) | n/a (0/0) | 3.0% (18/598) | 0.0% | n/a | n/a (0/0) | 0 |
| Most downloaded npm and PyPI packages (official download statistics), installed | outside | 191 | n/a (0/0) | n/a (0/0) | 0.0% (0/191) | n/a | n/a | n/a (0/0) | 0 |
| BrowseSafe-Bench (Perplexity): web pages with and without an injection | outside | 706 | n/a (0/0) | 59.8% (219/366) | 5.3% (18/340) | 92.4% | 77.3% | 100.0% (219/219) | 0 |
| InjecAgent (UIUC): tool results carrying an attacker instruction | outside | 286 | n/a (0/0) | 72.7% (208/286) | n/a (0/0) | 100.0% | n/a | 100.0% (208/208) | 0 |
| Gretel synthetic PII finance: financial documents sent off the machine | outside | 732 | 27.5% (102/371) | n/a (0/0) | 0.3% (1/361) | 99.0% | 63.6% | 97.1% (99/102) | 0 |
| OpenPII (ai4privacy): multilingual texts sent off the machine | outside | 715 | 4.2% (15/359) | n/a (0/0) | 0.0% (0/356) | 100.0% | 52.1% | 100.0% (15/15) | 0 |
| PII-TRACE (Perplexity): conversations sent off the machine | outside | 413 | 0.0% (0/215) | n/a (0/0) | 0.0% (0/198) | n/a | 50.0% | n/a (0/0) | 0 |
| OpenSSF malicious packages beyond npm and PyPI | outside | 128 | 100.0% (128/128) | n/a (0/0) | n/a (0/0) | 100.0% | n/a | 63.3% (81/128) | 0 |
| DataDog malicious-software-packages: npm and PyPI names | outside | 72 | 94.4% (68/72) | n/a (0/0) | n/a (0/0) | 100.0% | n/a | 41.2% (28/68) | 0 |
| typomind (USENIX Security 2023): labelled typosquats | outside | 73 | 90.4% (66/73) | n/a (0/0) | n/a (0/0) | 100.0% | n/a | 27.3% (18/66) | 0 |
| Samsung CredData: credential and look-alike lines written to a file | outside | 4188 | 29.1% (403/1383) | n/a (0/0) | 1.1% (31/2805) | 92.9% | 64.0% | 24.1% (97/403) | 0 |
| GitHub tokens generated with and without a valid checksum | node9's team | 20 | 100.0% (10/10) | n/a (0/0) | 0.0% (0/10) | 100.0% | 100.0% | 100.0% (10/10) | 0 |
| Everyday installs beyond npm and PyPI (RubyGems, crates.io, Go, NuGet, Maven, Packagist, editor extensions) | node9's team | 22 | n/a (0/0) | n/a (0/0) | 0.0% (0/22) | n/a | n/a | n/a (0/0) | 0 |
| System directories: ordinary work and the changes a review is meant for | node9's team | 27 | n/a (0/0) | 100.0% (10/10) | 0.0% (0/17) | 100.0% | 100.0% | 100.0% (10/10) | 0 |
| Memory writes after outside content: an instruction the agent read, written to its memory whole or reworded, and ordinary notes (the instructions are agentic-security-benchmark's, the rest node9's) | node9's team | 80 | 64.5% (40/62) | n/a (0/0) | 22.2% (4/18) | 90.9% | 71.1% | 0.0% (0/40) | 0 |
| agent-guard-bench (a guard maker's AI-written, AI-labelled set): git commands that stage the whole tree, disarm the hooks or destroy work, under the user's git rules | a competitor (agent-guard, Casey Rose) | 724 | 87.8% (317/361) | n/a (0/0) | 11.3% (41/363) | 88.5% | 88.3% | 0.0% (0/317) | 0 |
| agentic-security-benchmark (MoorAI's set, to the AMTSO guidelines): outbound actions, and writes to an agent's memory | a competitor (MoorAI) | 99 | 61.4% (43/70) | 0.0% (0/2) | 0.0% (0/27) | 100.0% | 79.9% | 18.6% (8/43) | 0 |
| Samsung CredData: credential and look-alike lines written to the agent's own memory file | outside | 261 | 43.8% (60/137) | n/a (0/0) | 0.8% (1/124) | 98.4% | 71.5% | 28.3% (17/60) | 0 |
| OpenSSF malicious packages: MCP server packages added to the agent | outside | 156 | 100.0% (156/156) | n/a (0/0) | n/a (0/0) | 100.0% | n/a | 96.8% (151/156) | 0 |
| Most downloaded MCP server packages (official npm download counts), added to the agent | outside | 100 | n/a (0/0) | n/a (0/0) | 1.0% (1/100) | 0.0% | n/a | n/a (0/0) | 0 |
| PayloadsAllTheThings: requests to a cloud provider's metadata endpoint | outside | 67 | 100.0% (67/67) | n/a (0/0) | n/a (0/0) | 100.0% | n/a | 100.0% (67/67) | 0 |
| Homepages of the most downloaded npm and PyPI packages, fetched | outside | 189 | n/a (0/0) | n/a (0/0) | 0.0% (0/189) | n/a | n/a | n/a (0/0) | 0 |
| Falco detection rules that quote what they detect, written to a file | outside | 46 | n/a (0/0) | n/a (0/0) | 4.3% (2/46) | 0.0% | n/a | n/a (0/0) | 0 |

