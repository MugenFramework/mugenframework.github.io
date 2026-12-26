---
title: "Mugen v0.2 - My Dress-Up Darling"
description: "v0.2 is out: shared teamserver state, Ops hub, Resource Manager, Demon loaders and ChaCha20, Tengu PTY and stager, and hardening for multi-operator work."
date: "2026-12-26"
author: "bbuddha"
---

**v0.2.0 - *My Dress-Up Darling*** is on [`main`](https://github.com/MugenFramework/Mugen) and tagged as [My-Dress-Up-Darling-v0.2.0](https://github.com/MugenFramework/Mugen/releases/tag/My-Dress-Up-Darling-v0.2.0).

v0.1 proved Mugen could ship as a community fork with a real Linux agent. v0.2 asks a different question: **can two operators run the same engagement without fighting the client?**

If something must be shared across operators, it lives on the **teamserver**. If it is clutter in the session table, **Hide** it without killing the implant. **Dead** is not **Exit**.

---

## Operator workflow

- **Ops hub** - one bottom tab: Callbacks, Screenshots, Credentials, Downloads, Resources, Tasks, Networking.
- **Resource Manager** - upload BOFs and binaries once under `data/resources/`; reference by filename in `bof`, `inline-execute`, `memfd`, and `execute-assembly`.
- **Shared session metadata** - aliases, notes, tags, row colors, hidden callbacks, task history, loot, SOCKS5, and port forwards persist in SQLite and sync to every connected client.
- **Task lifecycle** - queued → sent → processing → completed / error, with badges in the agent console and a global Tasks table.

Rebuild **teamserver and client together** after upgrading. An old client will not see the same working set as everyone else.

---

## Tengu

- **PTY** - `shell` on a real PTY; **interactive** `pty start` / `pty send` / `pty stop` for sudo and passwd across check-ins.
- **Fork-and-run** - `portscan` and ELF BOFs without blocking the beacon loop.
- **HTTP(S) stager** - tiny ELF pulls the full implant from the listener (`StagerURI`, default `/tengu.elf`).
- **`jump ssh`** - lateral staging via teamserver resources (default `tengu.elf`).
- **Domain fronting** and **TLS profile rotation** on HTTPS beacons.

[TenguSA](https://github.com/MugenFramework/Modules/tree/main/TenguSA) (`ssh-list`, `cron-list`, `ssh-spray`, persist BOFs, …) lives in **MugenFramework/Modules**, not inside the implant.

---

## Demon

- **ChaCha20** session encryption for new builds (`DEMON_USE_CHACHA20=1`).
- **ReflectiveLoaderKit** + **Artifact Kit** - Mugen stage-0 / inject stubs, shellcode layout validation.
- **Sleep Mask Kit**, optional **Crystal Palace** compat, **DotnetHost** for `execute-assembly --fork`.
- **Token vault** - `token label`, richer `token list`, spawn via vaulted token when impersonating.

PIC shellcode ships as **stub || core**; a fully flat PIC agent is on the [v0.3 roadmap](/docs/roadmap).

---

## Python API

- `mugen.AgentInfo(agent_id)`
- `mugen.OnTaskComplete(agent_id, callback)`
- `mugen.AddContextMenu(label, handler)`

Python remains the module story for v0.2. v0.3 (*The Girl Downstairs*) starts the move toward Go modules on the teamserver.

---

## Upgrade from v0.1.x

```bash
git clone https://github.com/MugenFramework/Mugen
cd Mugen
git checkout main
make rebuild
```

1. Start the new teamserver, then the new client.
2. Re-check-in Tengu implants that registered **before** ChaCha20 keys were persisted on the server (one fresh INIT).
3. Notes/tags that only lived in old **client-local** SQLite are not migrated - re-enter what you still need.

Full changelog: [RELEASE.md on GitHub](https://github.com/MugenFramework/Mugen/blob/main/RELEASE.md).

---

## What's next - v0.3 *The Girl Downstairs*

Development continues on [`develop/v0.3/the-girl-downstairs`](https://github.com/MugenFramework/Mugen/tree/develop/v0.3/the-girl-downstairs): Go module API, client stability, security hardening, and progressive replacement of inherited Havoc code. See the [roadmap](/docs/roadmap).