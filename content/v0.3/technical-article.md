---
title: "v0.3 — The Girl Downstairs (technical article)"
description: "Living technical spine for Mugen v0.3 — phases, shipped work, architecture, and open items. Updated as the release evolves."
---

**Status:** living document · **Branch:** `develop/v0.3/the-girl-downstairs` · **Last updated:** 2026-12-28

This page is the **narrative + technical reference** for v0.3. The public [roadmap](/docs/roadmap) and the framework [ROADMAP](https://github.com/MugenFramework/Mugen/blob/develop/v0.3/the-girl-downstairs/ROADMAP.md) stay the task lists; this article explains *why*, *what shipped*, and *how it fits*. Extend the [changelog](#changelog-article) when you merge meaningful work — do not rely on chat history.

---

## 1. North star

v0.3 is not a feature dump. The guiding line:

> **Operational trust** — inherited Havoc-shaped architecture is acceptable only if it is **reliable and defensible**. Large rewrites and greenfield agents wait behind foundations (review, tests, crypto honesty, migrations).

Practically, v0.3 delivers:

1. **Stable operations** — multi-operator teamserver, task durability, DB migrations, WebSocket hardening, E2E smoke in CI.
2. **Honest C2 crypto** — published audit, AEAD v2 path (Tengu/Demon), INIT hardening options; no pretense that stream ChaCha20 alone is production AEAD.
3. **Multi-agent architecture (start)** — capabilities on the wire, UI gating, shared operator vocabulary, [Modules](https://github.com/MugenFramework/Modules) layout — without assuming every future agent is Demon or Tengu.

**Explicitly out of v0.3.0:** macOS agent; removing Python; replacing Havoc in one shot.

**Tag `v0.3.0` when:** no known P0 client crash paths; operator auth hardened; published C2 audit + plan; E2E demo script with check-in; reproducible Windows lab; DB/profile migration documented; Modules Python still works. Everything else can ship in **v0.3.x**.

---

## 2. Release map (phases)

```text
Phase 1 (core stability) → Phase 1b (C2 crypto) → Phase 2 (architecture)
       ↓                                              ↓
Phase 3 (operator UX)                    Phase 4 (extensibility) → Phase 5 (ecosystem)
```

| Phase | Theme | v0.3 focus |
|-------|--------|------------|
| 1 | Core stability | Client/operator WS, auth, persistence, E2E, SQLite migrations |
| 1b | C2 crypto audit | Integrity, replay, keys; AEAD v2 MVP |
| 2 | Architecture | Capabilities, core commands, Modules partition, task model (start) |
| 3 | Operator UX | Attribution, timeline, workspace (stretch → v0.3.1+ / v0.4) |
| 4 | Extensibility | Language-agnostic extension API; Go SDK reference |
| 5 | Ecosystem | Compose lab, contributor docs, multi-teamserver client (v0.4+) |

---

## 3. System context

```text
                    ┌─────────────────┐
                    │  Qt Mugen client │
                    │  WS + Packager   │
                    │  Capabilities    │
                    └────────┬────────┘
                             │ operator TLS + optional KEX (ChaCha20-Poly1305 envelopes)
                             ▼
                    ┌─────────────────┐
                    │   Teamserver     │
                    │   SQLite (v1+)   │
                    │   JobWire replay  │
                    └────────┬────────┘
           HTTP/S/DNS/DoH/TCP │ agent listeners (rate limit, body caps, fake 404)
                             ▼
              ┌──────────────┴──────────────┐
              ▼                             ▼
       ┌─────────────┐               ┌─────────────┐
       │ Demon (Win)  │               │ Tengu (Lin) │
       │ AES/ChaCha20 │               │ ChaCha20/AEAD│
       │ + Modules    │               │ + Modules    │
       └─────────────┘               └─────────────┘
              │                             │
              └───────────┬─────────────────┘
                          ▼
              MugenFramework/Modules
              demon/*  tengu/*  shared/template
```

**Trust domains (Phase 4):**

- **Operator client** — Python embedded; loads `MUGEN_MODULES`; not the same trust boundary as teamserver.
- **Teamserver** — authoritative sessions, tasks, keys in DB, listener surface.
- **Implant** — minimal core; SA/AD depth in Modules BOFs.

---

## 4. Phase 1 — core stability (largely shipped)

### 4.1 Operator WebSocket (client + teamserver)

**Problem:** stale connections, dispatch races, and panics on bad packages caused ghost UI state and crashes.

**Shipped:** client WS ping (~45s), Packager ready before dispatch, decode lifecycle guards, exception boundaries (PRs #62, #65); teamserver read deadlines, ping handling, invalid package handling, dispatch panic barrier (`ws_operator.go`, tests).

**Framework docs:** [operator reconnect](https://github.com/MugenFramework/Mugen/blob/develop/v0.3/the-girl-downstairs/docs/operations/operator-reconnect.md), [concurrent operators](https://github.com/MugenFramework/Mugen/blob/develop/v0.3/the-girl-downstairs/docs/operations/concurrent-operators.md).

### 4.2 Operator authentication and HTTP surface

**Shipped:**

- Per-IP login backoff (memory-only, decay).
- `PasswordKDF` (Argon2id over SHA3 login hash); legacy plaintext password still accepted; CLI `mugen operator hash-password`.
- Optional per-session operator KEX: X25519 + HKDF at login, ChaCha20-Poly1305 on WS envelopes when the profile requires it.
- Agent HTTP listener audit: body size caps, 180 POST/min/IP rate limit, embedded fake nginx 404.
- Reverse proxy notes: XFF / `BehindRedir`.

**Framework docs:** [operator WS KEX](https://github.com/MugenFramework/Mugen/blob/develop/v0.3/the-girl-downstairs/docs/security/operator-ws-kex.md), [HTTP listener audit](https://github.com/MugenFramework/Mugen/blob/develop/v0.3/the-girl-downstairs/docs/security/http-listener-audit.md), [reverse proxy](https://github.com/MugenFramework/Mugen/blob/develop/v0.3/the-girl-downstairs/docs/operations/reverse-proxy-agent.md).

### 4.3 Task durability and multi-operator concurrency

| State | Storage | Survives teamserver restart? |
|-------|---------|------------------------------|
| Pending jobs not yet delivered | `Agent.JobQueue` + `TS_TaskHistory.JobWire` (schema **v2**) | Yes if persisted as `queued` |
| Replay after restart | `JobWire` re-queue `queued`, rewind stuck `sent` | Yes |

Mutex on per-agent job queues; dead agent policy clears queue and fails open tasks.

**Framework docs:** [task durability](https://github.com/MugenFramework/Mugen/blob/develop/v0.3/the-girl-downstairs/docs/operations/task-durability.md), [dead agent policy](https://github.com/MugenFramework/Mugen/blob/develop/v0.3/the-girl-downstairs/docs/operations/dead-agent-policy.md).

### 4.4 SQLite migrations

- `TS_Meta.schema_version`, migrate legacy DB → **v1** with automatic `*.pre-migrate-*.bak`.
- **v0.2 → v0.3:** teamserver-side notes/tags on `TS_Agents`; `ChaCha20Key` — required for Tengu jobs after restart.

**Framework docs:** [UPGRADE v0.3](https://github.com/MugenFramework/Mugen/blob/develop/v0.3/the-girl-downstairs/docs/UPGRADE-v0.3.md), [db migrate](https://github.com/MugenFramework/Mugen/blob/develop/v0.3/the-girl-downstairs/docs/operations/db-migrate.md).

### 4.5 Quality gates

- CI: `scripts/e2e-smoke.sh` (teamserver tests, WS tasks, Tengu AEAD golden C).
- `make e2e-demo` wraps smoke; full binary lab documented in script (not CI).
- Client: MinGW Qt cross-compile workflow.

---

## 5. Phase 1b — C2 cryptography

### 5.1 Audit verdict (summary)

Full report: [c2-crypto-audit.md](https://github.com/MugenFramework/Mugen/blob/develop/v0.3/the-girl-downstairs/docs/security/c2-crypto-audit.md).

| Property | Pre-AEAD v0.3 baseline |
|----------|-------------------------|
| Confidentiality (passive) | Partial — stream ciphers if keys stay secret |
| Integrity / authenticity | **Weak** — unauthenticated ChaCha20 / AES-CTR |
| Key establishment | **Weak** — INIT / registration exposes key material in cleartext without transport |
| Replay | **Not** enforced at app layer |

**Design target:** ChaCha20-Poly1305 **v2 frame** with versioned handshake; legacy downgrade documented.

### 5.2 MVP hardening on branch

- **AEAD v2** wire for Tengu and Demon ([demon AEAD wire](https://github.com/MugenFramework/Mugen/blob/develop/v0.3/the-girl-downstairs/docs/security/demon-aead-v2-wire.md), [Tengu AEAD wire](https://github.com/MugenFramework/Mugen/blob/develop/v0.3/the-girl-downstairs/payloads/Tengu/docs/AEAD-v2-wire.md)).
- **INIT PSK** when configured; legacy cleartext when PSK absent.
- Golden vectors in tree; `scripts/verify-tengu-aead.sh`.

**Operator implication:** treat v0.3 C2 as **lab-grade** unless AEAD + PSK + TLS profile are configured together.

---

## 6. Phase 2 — architecture (in progress)

### 6.1 Agent capabilities (wire v1) — shipped

**Fields** on new session packages:

| Field | Example | Role |
|-------|---------|------|
| `AgentKind` | `demon`, `tengu`, `external` | Labels, explorer layout |
| `Capabilities` | `console,process_list,file_browser,networking,bof` | Comma-separated tokens |
| `ProtocolVersion` | `1` | Semantics version for this block |

`MagicValue` remains for protocol dispatch and legacy clients.

**Framework doc:** [agent-capabilities.md](https://github.com/MugenFramework/Mugen/blob/develop/v0.3/the-girl-downstairs/docs/architecture/agent-capabilities.md).

**Open:** strict `ProtocolVersion` compatibility checks.

### 6.2 Core operator commands (v1) — shipped

**Layers:** Core → Networking (capability-gated) → Platform (per OS) → Modules.

Shared core (both agents): `sleep`, `exit`, `shell`, `whoami`, `ps`, `pwd`, `cd`, `cat`, `download`, `upload`, `mkdir`, `cp`, `task`.

**Demon:** built-in lean `whoami`. **Tengu:** built-in `whoami` with session sync on euid change. Extended SA via Modules (`whoami-all`, etc.).

**Framework doc:** [core-operator-commands.md](https://github.com/MugenFramework/Mugen/blob/develop/v0.3/the-girl-downstairs/docs/architecture/core-operator-commands.md). See also [Writing Modules](/docs/python-api/modules).

### 6.3 Tengu slim-down + Modules — shipped (v0.3.1 slice)

Extended Linux SA lives in **Modules**, not in `tengu.h`. Fork-and-run via `bof` / `inline-execute` keeps the beacon loop alive.

**Moved to `tengu/situational-awareness` BOFs:** `netstat`, `arp`, `route`, `ifconfig`, `harvest`, `privesc`, `portscan`.

**Still in implant (for now):** `screenshot`, `keylog`, `procdump`.

**Modules layout:**

```text
Modules/
  demon/          # Windows packs
  tengu/situational-awareness/
  shared/template/
```

Set `MUGEN_MODULES` to the Modules repo root. Client loads `demon/<pack>/*.py` and `tengu/<pack>/*.py`.

### 6.4 Task / execution / event model — not shipped

Separate task vs execution vs event; idempotent completion; operator attribution; server timestamps; retention when agent row is removed.

### 6.5 External agents — not shipped

Documented wire + reference skeleton (Talon/Karasu). `AgentKind=external` exists in capability UX. See [Custom Agent API](/docs/advanced/custom-agent).

---

## 7. Phase 3–5 — preview

- **Phase 3:** presence, timeline, workspace, sidebar navigation, smarter graph.
- **Phase 4:** extension API, Go reference SDK, flat PIC Demon ([PIC.md](https://github.com/MugenFramework/Mugen/blob/develop/v0.3/the-girl-downstairs/payloads/Demon/docs/PIC.md)), cross-platform stager.
- **Phase 5:** Docker lab, reproducible releases, multi-teamserver client, optional gRPC automation.

---

## 8. Demon context (from v0.2)

Reflective loader kit, PIC stub+core shellcode, Crystal Palace compat, .NET fork host, token vault labels — underpin v0.3 Windows work but are not new Phase 2 items.

---

## 9. Operator checklist

1. Teamserver on `develop/v0.3/the-girl-downstairs` (or release tag when cut).
2. Migrate DB — backup created automatically; verify `schema_version`.
3. Tengu: one check-in after upgrade so `ChaCha20Key` repopulates.
4. Client ≥ 0.3.0 — optional `MinClientVersion`, TLS pin, session KEX per profile ([Operators](/docs/teamserver/operators), [Profiles](/docs/teamserver/profiles)).
5. Modules — clone [MugenFramework/Modules](https://github.com/MugenFramework/Modules) `main`, set `MUGEN_MODULES`.
6. Read the [crypto audit](https://github.com/MugenFramework/Mugen/blob/develop/v0.3/the-girl-downstairs/docs/security/c2-crypto-audit.md) before hardened-path testing.

---

## 10. Open items (article view)

**Phase 2:**

- [ ] `ProtocolVersion` compatibility enforcement
- [ ] External agent SDK MVP
- [ ] Demon protocol document
- [ ] Task / execution / event model

**Phase 3–5:** see [roadmap](/docs/roadmap) and framework [ROADMAP](https://github.com/MugenFramework/Mugen/blob/develop/v0.3/the-girl-downstairs/ROADMAP.md).

---

## 11. Source anchors (contributors)

| Topic | Path in Mugen repo |
|-------|-------------------|
| Capabilities | `teamserver/pkg/agent/capabilities.go` |
| Session wire fields | `teamserver/pkg/events/demons.go`, `client/src/Mugen/Packager.cc` |
| Client gating | `client/src/Util/AgentCapabilities.cc` |
| Core command help | `client/src/Util/CoreOperatorCommands.cc` |
| Module auto-load | `client/src/UserInterface/MugenUi.cc` |
| Tengu routing | `teamserver/pkg/agent/tengu.go` |
| DB schema | `teamserver/pkg/db/schema.go` |

---

## Changelog (article)

| Date | Change |
|------|--------|
| 2026-12-28 | Initial article on mugenframework.github.io. Phases 1–1b, Phase 2 capabilities/core/Modules offload; PR #71 merged. |

*Next:* task-model design; external agent wire MVP; v0.3.0 release notes excerpt when tagging.