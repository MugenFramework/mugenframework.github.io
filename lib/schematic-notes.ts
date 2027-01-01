export type Note = {
  title: string;
  body: string;
  href?: string;
  hrefLabel?: string;
};

export type SheetNotes = {
  kicker: string;
  title: string;
  body: string;
  href?: string;
  hrefLabel?: string;
  nodes: Record<string, Note>;
  steps?: Record<string, Note>;
};

export const schematicNotes: Record<string, SheetNotes> = {
  fig1: {
    kicker: '01  Control plane',
    title: 'Operators, teamserver, implants',
    body: 'Several Qt clients share one Go teamserver. Listeners terminate agent traffic. Sessions, tasks, and loot stay on the server so every operator sees the same picture.',
    href: '/docs/getting-started/quickstart/',
    hrefLabel: 'Quickstart',
    nodes: {
      qta: {
        title: 'Qt client A',
        body: 'Operator console. Talks to the teamserver over WebSocket JSON. Optional AEAD after key exchange.',
        href: '/docs/getting-started/installation/',
        hrefLabel: 'Install the client',
      },
      qtb: {
        title: 'Qt client B',
        body: 'A second operator on the same server. Sees the same sessions, tasks, and loot as client A.',
        href: '/docs/operator/sessions/',
        hrefLabel: 'Sessions',
      },
      ts: {
        title: 'Teamserver',
        body: 'Go process. Holds listeners, the agent registry, the task queue, and multi-operator sessions.',
        href: '/docs/teamserver/operators/',
        hrefLabel: 'Operators',
      },
      sql: {
        title: 'SQLite',
        body: 'Local store at data/teamserver.db. Keeps loot and resources on the teamserver host.',
        href: '/docs/operator/loot/',
        hrefLabel: 'Loot',
      },
      http: {
        title: 'HTTP listener',
        body: 'Terminates Demon or Tengu HTTP/S check-in. One of the listener types the teamserver can bind.',
        href: '/docs/teamserver/listeners/',
        hrefLabel: 'Listeners',
      },
      dns: {
        title: 'DNS listener',
        body: 'Agent traffic over DNS. Tengu can poll with TXT records and a base32 payload in the QNAME.',
        href: '/docs/teamserver/listeners/',
        hrefLabel: 'Listeners',
      },
      smb: {
        title: 'SMB listener',
        body: 'Named-pipe path used when an agent is reached through another implant rather than a direct egress.',
        href: '/docs/operator/pivoting/',
        hrefLabel: 'Pivoting',
      },
      demon: {
        title: 'Demon',
        body: 'Windows x64 implant. Checks in through a listener, then pulls jobs from the teamserver queue.',
        href: '/docs/agents/demon/',
        hrefLabel: 'Demon',
      },
      tengu: {
        title: 'Tengu',
        body: 'Linux static ELF64 implant. Same teamserver, same operator consoles, Linux transports.',
        href: '/docs/agents/tengu/',
        hrefLabel: 'Tengu',
      },
    },
  },
  fig2: {
    kicker: '02  Tasks',
    title: 'From console to implant output',
    body: 'An operator types a command. The client sends it to the teamserver, which queues a job for that agent. The implant picks the job up on check-in. Output returns to every console on the server.',
    href: '/docs/operator/sessions/',
    hrefLabel: 'Sessions',
    nodes: {
      op: {
        title: 'Operator',
        body: 'Types a command in the agent console. The same operator later reads the output there.',
      },
      qt: {
        title: 'Qt client',
        body: 'Dispatches the command to the teamserver over WebSocket and renders the returned output.',
      },
      ts: {
        title: 'Teamserver queue',
        body: 'Holds the job as queued, then sent, processing, completed, or error. Every operator sees those states.',
      },
      imp: {
        title: 'Implant',
        body: 'Demon or Tengu. Polls on check-in, runs the job, and posts output back through the listener.',
      },
    },
    steps: {
      '1': { title: 'Command line', body: 'The operator types a command in the agent console.' },
      '2': { title: 'Dispatch', body: 'The Qt client sends the command to the teamserver over WebSocket.' },
      '3': { title: 'Enqueue', body: 'The teamserver stores the job as queued for that agent.' },
      '4': { title: 'Check-in', body: 'The implant polls its listener and asks for pending work.' },
      '5': { title: 'Hand job', body: 'The teamserver marks the job sent and hands it to the implant.' },
      '6': { title: 'Output', body: 'The implant runs the job. The teamserver records processing, then done or error.' },
      '7': { title: 'Fan-out', body: 'Output is pushed to every Qt console connected to that teamserver.' },
    },
  },
  fig3: {
    kicker: '03  Demon',
    title: 'Windows x64 payloads and in-process work',
    body: 'The builder emits a reflective DLL, a standalone EXE, or a service EXE. Once running, Demon can load a BOF through CoffeeLdr or run a .NET assembly in process.',
    href: '/docs/agents/demon/',
    hrefLabel: 'Demon',
    nodes: {
      dll: {
        title: 'Reflective DLL',
        body: 'Payload format produced by the builder. Loaded reflectively on the Windows host.',
        href: '/docs/agents/demon/',
        hrefLabel: 'Demon',
      },
      exe: {
        title: 'Standalone EXE',
        body: 'Payload format produced by the builder. Runs as its own process.',
      },
      svc: {
        title: 'Service EXE',
        body: 'Payload format produced by the builder. Installed and started as a Windows service.',
      },
      demon: {
        title: 'Demon host',
        body: 'Windows x64 implant. Indirect syscalls. AMSI and ETW bypass options are selected at build time.',
        href: '/docs/agents/demon/',
        hrefLabel: 'Demon',
      },
      bof: {
        title: 'CoffeeLdr',
        body: 'Inline BOF execution inside the Demon process. No extra implant on disk for that job.',
      },
      asm: {
        title: 'execute-assembly',
        body: 'Runs a .NET assembly in the Demon process and returns the output to the console.',
      },
    },
  },
  fig4: {
    kicker: '04  Demon sleep',
    title: 'Mask the image while the implant sleeps',
    body: 'One sleep technique is chosen per build: Ekko, Zilean, or Foliage. The image is masked for the sleep interval, then restored before the next beacon.',
    href: '/docs/agents/demon/',
    hrefLabel: 'Demon',
    nodes: {
      awake: {
        title: 'Awake',
        body: 'Executable pages are valid. Demon can run jobs and talk to the listener.',
      },
      sleep: {
        title: 'Sleep',
        body: 'The image is masked for the sleep interval. Ekko is the default path and uses RtlCreateTimerQueue with SystemFunction032. Zilean is an Ekko variation. Foliage uses an APC path.',
      },
      wake: {
        title: 'Wake',
        body: 'Pages are restored before the next beacon so the implant can check in again.',
      },
    },
  },
  fig5: {
    kicker: '05  Tengu',
    title: 'One transport per Linux build',
    body: 'Tengu is a static ELF64 with no runtime dependencies. A build carries one transport id: HTTP, DNS, DoH, or TCP. HTTP, DNS, and DoH terminate on the teamserver.',
    href: '/docs/agents/tengu/',
    hrefLabel: 'Tengu',
    nodes: {
      tengu: {
        title: 'Tengu',
        body: 'Linux implant. After registration, traffic uses ChaCha20. Sleep XORs executable pages.',
        href: '/docs/agents/tengu/',
        hrefLabel: 'Tengu',
      },
      http: {
        title: 'HTTP · ID 0',
        body: 'POST beacon to the profile URI. Host rotation, User-Agent, optional proxy.',
        href: '/docs/teamserver/listeners/',
        hrefLabel: 'Listeners',
      },
      dns: {
        title: 'DNS · ID 1',
        body: 'TXT poll. Payload carried as base32 in the QNAME.',
        href: '/docs/teamserver/listeners/',
        hrefLabel: 'Listeners',
      },
      doh: {
        title: 'DoH · ID 2',
        body: 'DNS over HTTPS. POST to /dns-query.',
        href: '/docs/teamserver/listeners/',
        hrefLabel: 'Listeners',
      },
      tcp: {
        title: 'TCP · ID 3',
        body: 'Raw framing. A child Tengu connects to a parent Demon pivot port.',
        href: '/docs/operator/pivoting/',
        hrefLabel: 'Pivoting',
      },
    },
  },
  fig6: {
    kicker: '06  Tengu memfd',
    title: 'Run an ELF from memory',
    body: 'The operator supplies a local ELF and arguments. Tengu creates a memfd, writes the image, and executes /proc/self/fd/N. The payload is not written on the target disk.',
    href: '/docs/agents/tengu/',
    hrefLabel: 'Tengu',
    nodes: {
      op: {
        title: 'Operator',
        body: 'Picks a local ELF and arguments in the client. The file starts on the operator machine.',
      },
      ts: {
        title: 'Teamserver',
        body: 'Queues the task and the blob for that Tengu session.',
      },
      tengu: {
        title: 'Tengu',
        body: 'Calls memfd_create, writes the ELF into the descriptor, then executes it.',
      },
      runtime: {
        title: 'Runtime',
        body: 'The ELF runs from RAM. The process name shown is kworker/u:0. Stdout returns to the console.',
      },
    },
    steps: {
      '1': { title: 'Local ELF', body: 'The operator selects a local ELF and its arguments.' },
      '2': { title: 'Queue', body: 'The teamserver stores the task and the blob for that agent.' },
      '3': { title: 'memfd_create', body: 'Tengu creates an anonymous file descriptor in memory.' },
      '4': { title: 'Write ELF', body: 'The blob is written into that descriptor. Nothing is dropped on disk.' },
      '5': { title: 'Execute', body: 'Tengu executes /proc/self/fd/N. The process name is kworker/u:0.' },
      '6': { title: 'Stdout', body: 'Program output returns through the teamserver to the operator console.' },
    },
  },
  fig7: {
    kicker: '07  Relay',
    title: 'Pivot through the same agents',
    body: 'SMB named pipes link Demon to Demon. A TCP child dials a parent pivot port. SOCKS5 and reverse port forwarding ride the same implant path.',
    href: '/docs/operator/pivoting/',
    hrefLabel: 'Pivoting',
    nodes: {
      ts: {
        title: 'Teamserver',
        body: 'HTTP listener for Demon A. SOCKS5 can bind on the teamserver and tunnel through a chosen agent.',
        href: '/docs/operator/pivoting/',
        hrefLabel: 'Pivoting',
      },
      demona: {
        title: 'Demon A',
        body: 'Pivot host. Reaches the teamserver over HTTP, then relays SMB and TCP children.',
      },
      demonb: {
        title: 'Demon B',
        body: 'SMB child. Talks to Demon A over a named pipe, not directly to the teamserver.',
      },
      tengu: {
        title: 'Tengu child',
        body: 'TCP child. Connects to the parent Demon pivot port with raw framing.',
      },
    },
  },
  fig8: {
    kicker: '08  Modules',
    title: 'Python on top of the teamserver',
    body: 'Modules register commands from Python inside the Qt client. The API exposes sessions, loot, and the task queue. Packs live under demon/ and tengu/ in the Modules repo.',
    href: '/docs/python-api/overview/',
    hrefLabel: 'Python API',
    nodes: {
      qt: {
        title: 'Qt client',
        body: 'Hosts the Python 3.10 interpreter. import mugen and RegisterCommand live here.',
        href: '/docs/python-api/overview/',
        hrefLabel: 'Python API',
      },
      ts: {
        title: 'Teamserver API',
        body: 'A module command becomes a job on the existing queue. No implant patch is required.',
      },
      demon: {
        title: 'Demon job',
        body: 'Windows agent runs the job. Output returns to the module and the console.',
      },
      tengu: {
        title: 'Tengu job',
        body: 'Linux agent runs the job on the same queue path as Demon.',
      },
    },
  },
};
