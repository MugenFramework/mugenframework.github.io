---
title: "Mugen v0.2 - My Dress-Up Darling"
description: "Full overview of v0.2.0: multi-operator teamserver state, Ops hub, resources, Demon kits and ChaCha20, Tengu PTY stager and lateral movement, Python API, and upgrade notes."
date: "2026-12-26"
author: "bbuddha"
---

**v0.2.0 - *My Dress-Up Darling*** ships on [`main`](https://github.com/MugenFramework/Mugen) with tag [My-Dress-Up-Darling-v0.2.0](https://github.com/MugenFramework/Mugen/releases/tag/My-Dress-Up-Darling-v0.2.0). Download the zip from GitHub Releases or build from source.

v0.1 established Mugen as a community continuation of Havoc with **Tengu**, a Linux implant written from scratch. v0.2 is an **operations release**: several operators, one teamserver, one shared picture of callbacks, loot, tunnels, and tasks.

If an artifact must be shared, it belongs on the **teamserver**. If a callback is noise in the session table, **Hide** it. The implant keeps running. **Dead** is not **Exit**.

Always rebuild **teamserver and client together** after upgrading. An outdated client will miss hidden agents, aliases, teamserver notes, or Ops loot that other operators already see.

---

## Upgrade

```bash
git clone https://github.com/MugenFramework/Mugen
cd Mugen
git checkout main
make rebuild
```

Run the teamserver:

```bash
./mugen server -f profiles/mugen.yaotl
```

Run the Qt client:

```bash
./mugen client
# or: client/Bin/Mugen after cmake build
```

**Tengu and ChaCha20:** implants that registered before session keys were persisted on the server need one successful check-in after upgrade so `TS_Agents.ChaCha20Key` is stored. Otherwise the UI may show a live session while jobs never decrypt after a teamserver restart.

**Notes and tags:** values that lived only in the old client-local SQLite are not migrated. Re-enter what you still need.

Line-by-line changelog in the framework repo: [RELEASE.md](https://github.com/MugenFramework/Mugen/blob/main/RELEASE.md). Release summary on GitHub mirrors [release-notes/v0.2.0-github.md](https://github.com/MugenFramework/Mugen/blob/main/release-notes/v0.2.0-github.md).

---

## Hide, Dead, Exit, and Callbacks

**Hide** removes a callback from the session table and graph without sending exit. **Show** restores it. **Dead** marks the row grey but keeps history. **Exit** kills the implant.

The session table is the working set. The full inventory, including hidden rows, lives under **View -> Ops -> Callbacks**.

Row **color** (right-click -> Color) is stored on the teamserver and synced to every operator.

---

## Ops hub

**View -> Ops** replaces separate menu entries for loot, resources, tasks, and networking. One bottom tab, internal navbar:

```
Callbacks | Screenshots | Credentials | Downloads | Resources | Tasks | Networking
```

Stable paths on disk:

```
data/loot/agents/<agent-id>/    screenshots, downloads (survive restart)
data/resources/                 uploaded BOFs, binaries, scripts
data/teamserver.db              agents, aliases, tunnels, task history, ChaCha20 keys
```

Reset operator data without deleting MinGW cross-compilers:

```bash
rm -rf data/loot data/teamserver.db data/resources
```

Opening the database creates `data/` if it is missing. Wiping the entire `data/` directory also removes `data/x86_64-w64-mingw32-cross`. Restore compilers with:

```bash
make ts-build
# or
./teamserver/Install.sh
```

**Loot:** screenshots and downloads persist on the server. **Download** (floating Mugen save dialog) sends the file only to the requester. **Delete** removes it for every operator. Tengu `download` shows in Ops like Demon.

**Credentials** tab unchanged in role: teamserver-backed loot with SQLite persistence.

Timestamped loot folders from older runs migrate into `data/loot/agents/<id>/` automatically.

---

## Resource Manager

**View -> Ops -> Resources** (or upload from the client). Kinds: `exe`, `bof`, `script`, `other` (from extension). Overwrite confirm, search, SHA-256 tooltip, uploader column, context menu Download/Delete.

Reference uploaded files by **filename only** in agent consoles:

```
bof who.x64.o
inline-execute gadget.o
memfd tool.elf
execute-assembly Rubeus.exe
dotnet inline-execute Seatbelt.exe
```

The teamserver resolves the name to `data/resources/` for Demon and Tengu. v0.2.0 rejects path traversal in upload names (`SafeFileName`).

---

## Tasks and task history

Every command gets a lifecycle:

```
queued -> sent -> processing -> completed | error
```

Badges appear on the agent console prompt (`[queued]`, `[sent]`, `[done]`, `[error]`). Duration is measured from queue time to completion.

**View -> Ops -> Tasks** is a live table across all agents. Filters:

```
status:queued
agent:TU-
user:alice
```

Double-click a row to open that agent's console. Per-agent history supports search, comment, and delete on stored output.

Teamserver task rows include `Status`, `SentAt`, and `CompletedAt`. Older rows migrate as `completed`.

---

## Client UI (sessions and consoles)

**Actions** (next to the session filter): Beacon Builder, Process List, File Explorer via hover submenu. **Bulk Dispatch** sends one command to many agents with checkboxes.

**Multi-select:** Ctrl/Shift-click, then bulk Shell, Sleep (delay + jitter), Set Alias, Set Tag, Hide, Mark Dead, Kill.

**Split console:** two **real** session panes in one tab (shared history, tasks, input), not a mirrored clone.

**Session table:** hide/reorder columns (persisted). Filter tokens include `alias:`, `tag:`, `notes:`, `type:`, `user:`, `ip:`, etc. **ALIAS** column; console tab title uses alias when set (`[dc01-system] user/host`).

**Beacon Builder:** live one-liner copy for Demon Exe/Dll/Shellcode and Tengu ELF / Linux Stager. **HostHeader** override for domain fronting per payload. TLS fingerprint of the teamserver cert is logged at **server** startup (pin viewer in connection dialog uses in-memory hash).

**Console output:** gutter (`│ `), monospace tables for Tengu `ls` / `ps`, clickable **Tasks** column on `ls` (directory rows send `ls <path>`). Upload/download progress bar in-console; Ops Downloads size column tracks the same numbers.

**Map view removed** (ip-api.com sent operator IPs to a third party). **Epic FIGlet `MUGEN`** splash on teamserver and client (`#ff6b9d`). Themed floating file dialogs.

Client compile defaults to four jobs:

```bash
make client-compile JOBS=$(nproc)
```

---

## Networking (SOCKS5 and port forward)

Per agent, right-click:

```
Networking -> SOCKS5 -> Start... / Stop
Networking -> Port Forward -> Add... / Remove...
```

SOCKS5 binds on the **teamserver** and tunnels through the agent. Rules persist in SQLite across restart.

Global views:

```
Actions -> SOCKS Manager
Actions -> Port Forward Manager
```

Marking an agent **Dead** tears down teamserver-side SOCKS listeners (v0.2.0 hardening). Demon jobs still queue `SOCKET_COMMAND_CLOSE` when you stop a proxy while the agent is alive.

TCP, DNS, and DoH **listeners** also persist correctly after restart (v0.2 fixes restore gaps from earlier builds).

---

## Teamserver fixes and hardening

Tunnel save no longer panics `json.Marshal` on function fields in `ToMap()`. Discord webhooks skip empty username/avatar and log errors.

Failed operator authentication no longer logs client password hashes. `make ts-test` and GitHub Actions run Go tests with the vendored `yaotl` HCL fork excluded.

---

## Tengu (Linux agent)

**Malleable HTTP:** URI rotation, custom headers, same profile knobs Demon already had. **HostHeader** for domain fronting in `.yaotl`, listener UI, and Beacon Builder (embedded `Host:` on the wire while connect target stays in `Hosts`).

**HTTPS:** `tls_profile.c` rotates cipher suites and curves per request to reduce static JA3 (not a full ClientHello impersonation stack).

**Shell on a real PTY** (`posix_openpt`), not `popen`. Hung commands SIGKILL after 120s.

Interactive PTY across check-ins (fast beacon while session open):

```
pty start [cmd]
pty send secret\n
pty stop
```

**Fork-and-run** for long work:

```
portscan 10.0.0.0/24 22,80,443
bof who.x64.o
inline-execute mymodule.o
```

The implant keeps beaconing; results post when the child exits. Only one async child at a time.

**Linux stager** in Beacon Builder: tiny ELF HTTP(S) GET, default path:

```
/tengu.elf
```

Override with **StagerURI** in builder JSON. `memfd_create`, no disk write.

**Lateral movement:**

```
jump ssh -i /path/to/key -p tengu.elf user@pivot
jump ssh -a user@target
```

Upload `tengu.elf` (or another ELF) to Resources first. Three queued tasks; new row when the remote implant checks in.

**TenguSA** ([MugenFramework/Modules/TenguSA](https://github.com/MugenFramework/Modules/tree/main/TenguSA)): Python commands + ELF BOFs, not duplicated as `TENGU_*` builtins in the implant.

Examples:

```
ssh-list
cron-list
ssh-spray 10.0.0.0/24
persist-ldpreload
persist-profiled
persist-xdg
escape-vectors
nsdetect
```

Cron/systemd/bash persist remain implant commands from v0.1 (`persist cron`, etc.).

---

## Demon (Windows agent)

**ChaCha20** application encryption for new builds (`DEMON_USE_CHACHA20=1`, IV marker `CH2`). Teamserver `DemonSessionXCrypt` on jobs/responses. Older AES-CTR payloads unchanged.

**ReflectiveLoaderKit** + **Artifact Kit:** Mugen stage-0, `MugenLoader` / `KaynLoader` exports, inject template `mugen-inject`. Rebuild stubs after kit changes:

```bash
./scripts/rebuild-loader-stubs.sh
```

Windows shellcode output is **stub || core PE**. Builder logs layout; sidecars `*.stub.bin`, `*.core.pe`, `*.layout.txt`. Helpers:

```bash
./scripts/split-shellcode-bin.sh payload.bin
./scripts/verify-shellcode-artifact.sh
```

Docs: [LOADERS.md](https://github.com/MugenFramework/Mugen/blob/main/payloads/Demon/docs/LOADERS.md), [PIC.md](https://github.com/MugenFramework/Mugen/blob/main/payloads/Demon/docs/PIC.md).

**Sleep Mask Kit:** `payloads/SleepMaskKit/`, builder `ParseSleepMaskTechnique` (Cronos maps to Ekko).

**Crystal Palace Kit:** optional companion `.core.dll`, `DEMON_CRYSTAL_PALACE_COMPAT` for Crystal-Havoc-style hooks. [README](https://github.com/MugenFramework/Mugen/blob/main/payloads/CrystalPalaceKit/README.md).

**.NET execution:**

```
execute-assembly Seatbelt.exe
dotnet inline-assembly Seatbelt.exe
execute-assembly --fork Seatbelt.exe
```

In-process CLR uses a named pipe. `--fork` loads `DotnetHost.x64.dll` in a sacrificial process ([DotnetHost README](https://github.com/MugenFramework/Mugen/blob/main/payloads/DotnetHost/README.md)).

**Token vault** (inherited from Havoc, polished in v0.2):

```
token list
token label 3 backup-admin
token impersonate 3
```

`token list` shows integrity RID and label. Child spawn can use vaulted token via `CreateProcessWithTokenW` when impersonating.

Fully flat PIC agent (single blob, no import table at rest) is planned for v0.3. v0.2 ships validated **stub + core** shellcode.

---

## Python API and modules

```python
import mugen

meta = mugen.AgentInfo("TU-deadbeef")   # or alias "dc01-system"

def on_done(agent_id, task_id, status, command):
    print(agent_id, status, command)

mugen.OnTaskComplete("*", on_done)

def my_menu(agent_id):
    print("clicked", mugen.AgentInfo(agent_id))

mugen.AddContextMenu("Lab: dump info", my_menu, agent="Tengu")
```

`import havoc` still works. Modules load from:

```
~/.mugen/modules/
```

Ship situational awareness and BOF commands via [MugenFramework/Modules](https://github.com/MugenFramework/Modules) (Demon SituationalAwareness, TenguSA, RemoteOps, etc.).

---

## What we deliberately dropped or deferred

Geolocation **map view** (privacy). Per-operator-only notes/tags (replaced by teamserver fields). **v0.3** (*The Girl Downstairs*) starts Go module API, client WebSocket hardening, and deeper Havoc code replacement.

Track progress:

```bash
git checkout develop/v0.3/the-girl-downstairs
```

[Roadmap on the docs site](/docs/roadmap) and [ROADMAP.md](https://github.com/MugenFramework/Mugen/blob/develop/v0.3/the-girl-downstairs/ROADMAP.md) on the develop branch.

---

## Pull requests

v0.2 landed through [#22](https://github.com/MugenFramework/Mugen/pull/22) (version bump) up to [#61](https://github.com/MugenFramework/Mugen/pull/61) (Tengu shell PTY) plus the v0.2.0 merge commit on `main`. Browse GitHub for per-feature diffs.

If you file bugs or feature ideas, use the Mugen issue templates on GitHub. For operator docs, stay on this site under [Getting started](/docs/getting-started/installation) and [Agents](/docs/agents).