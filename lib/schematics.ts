// Layout and choreography of the schematics. Wording lives in schematic-notes.ts.
// flow: one entry per step, the chain of nodes the packet crosses; the last one gets focus.
// x, y: screen position on a 1000x560 board, projected on the isometric floor.
export type Kind = 'console' | 'operator' | 'server' | 'database' | 'listener' | 'agent' | 'payload' | 'module' | 'runtime' | 'memory'
export type Node = [id: string, x: number, y: number, kind: Kind, label: string, sub: string]
export type Sheet = {
  id: string
  hub: string
  tab: string
  nodes: Node[]
  edges: [string, string][]
  flow: string[][]
}

export const sheets: Sheet[] = [
  {
    id: 'fig1', hub: 'ts', tab: 'Control',
    nodes: [
      ['qta', 120, 140, 'console', 'Qt client A', 'OP-A'], ['qtb', 120, 420, 'console', 'Qt client B', 'OP-B'],
      ['ts', 400, 280, 'server', 'Teamserver', 'Go'], ['sql', 400, 490, 'database', 'SQLite', 'teamserver.db'],
      ['http', 640, 110, 'listener', 'HTTP', 'listener'], ['dns', 640, 280, 'listener', 'DNS', 'listener'], ['smb', 640, 450, 'listener', 'SMB', 'listener'],
      ['demon', 880, 170, 'agent', 'Demon', 'Win x64'], ['tengu', 880, 390, 'agent', 'Tengu', 'ELF64'],
    ],
    edges: [['qta', 'ts'], ['qtb', 'ts'], ['ts', 'sql'], ['ts', 'http'], ['ts', 'dns'], ['ts', 'smb'], ['http', 'demon'], ['dns', 'tengu'], ['smb', 'demon']],
    flow: [['qta', 'ts'], ['qtb'], ['qtb', 'ts'], ['ts', 'sql'], ['demon', 'http'], ['tengu', 'dns'], ['demon', 'smb'], ['ts', 'http', 'demon'], ['ts', 'dns', 'tengu'], ['ts', 'qta']],
  },
  {
    id: 'fig2', hub: 'ts', tab: 'Tasks',
    nodes: [
      ['op', 120, 280, 'operator', 'Operator', 'console'], ['qt', 370, 280, 'console', 'Qt client', 'dispatch'],
      ['ts', 620, 280, 'server', 'Teamserver', 'queue'], ['imp', 870, 280, 'agent', 'Implant', 'check-in'],
    ],
    edges: [['op', 'qt'], ['qt', 'ts'], ['ts', 'imp']],
    flow: [['op'], ['op', 'qt', 'ts'], ['ts'], ['imp', 'ts'], ['ts', 'imp'], ['imp', 'ts'], ['ts', 'qt', 'op']],
  },
  {
    id: 'fig3', hub: 'demon', tab: 'Demon',
    nodes: [
      ['dll', 250, 80, 'payload', 'Reflective DLL', 'payload'], ['exe', 110, 280, 'payload', 'Standalone EXE', 'payload'], ['svc', 250, 480, 'payload', 'Service EXE', 'payload'],
      ['demon', 500, 280, 'agent', 'Demon host', 'Win x64'],
      ['bof', 850, 160, 'module', 'CoffeeLdr', 'BOF'], ['asm', 850, 400, 'module', 'Assembly', '.NET'],
    ],
    edges: [['dll', 'demon'], ['exe', 'demon'], ['svc', 'demon'], ['demon', 'bof'], ['demon', 'asm']],
    flow: [['dll', 'demon', 'dll'], ['exe', 'demon', 'exe'], ['svc', 'demon', 'svc'], ['dll', 'demon'], ['demon', 'bof'], ['demon', 'asm']],
  },
  {
    id: 'fig4', hub: 'sleep', tab: 'Sleep',
    nodes: [
      ['awake', 180, 150, 'memory', 'Awake', 'RX valid'], ['sleep', 500, 150, 'memory', 'Sleep', 'masked'], ['wake', 820, 150, 'memory', 'Wake', 'restored'],
    ],
    edges: [['awake', 'sleep'], ['sleep', 'wake']],
    flow: [['awake'], ['awake', 'sleep'], ['sleep', 'wake']],
  },
  {
    id: 'fig5', hub: 'tengu', tab: 'Tengu',
    nodes: [
      ['tengu', 190, 280, 'agent', 'Tengu', 'static ELF64'],
      ['http', 680, 60, 'listener', 'HTTP', 'ID 0'], ['dns', 850, 190, 'listener', 'DNS', 'ID 1'], ['doh', 850, 370, 'listener', 'DoH', 'ID 2'], ['tcp', 680, 500, 'listener', 'TCP', 'ID 3'],
    ],
    edges: [['tengu', 'http'], ['tengu', 'dns'], ['tengu', 'doh'], ['tengu', 'tcp']],
    flow: [['tengu'], ['tengu', 'http'], ['tengu', 'dns'], ['tengu', 'doh'], ['tengu', 'tcp']],
  },
  {
    id: 'fig6', hub: 'tengu', tab: 'memfd',
    nodes: [
      ['op', 120, 150, 'operator', 'Operator', 'local ELF'], ['ts', 400, 150, 'server', 'Teamserver', 'task + blob'],
      ['tengu', 620, 400, 'agent', 'Tengu', 'memfd'], ['runtime', 880, 400, 'runtime', 'Runtime', 'in RAM'],
    ],
    edges: [['op', 'ts'], ['ts', 'tengu'], ['tengu', 'runtime']],
    flow: [['op'], ['op', 'ts'], ['ts', 'tengu'], ['tengu'], ['tengu', 'runtime'], ['runtime', 'tengu', 'ts', 'op']],
  },
  {
    id: 'fig7', hub: 'demona', tab: 'Relay',
    nodes: [
      ['ts', 150, 280, 'server', 'Teamserver', 'HTTP'], ['demona', 500, 280, 'agent', 'Demon A', 'pivot'],
      ['demonb', 850, 140, 'agent', 'Demon B', 'SMB child'], ['tengu', 850, 420, 'agent', 'Tengu', 'TCP child'],
    ],
    edges: [['ts', 'demona'], ['demona', 'demonb'], ['demona', 'tengu']],
    flow: [['demona', 'ts'], ['ts', 'demona'], ['demonb', 'demona', 'ts'], ['tengu', 'demona', 'ts', 'demona', 'tengu']],
  },
  {
    id: 'fig8', hub: 'ts', tab: 'Modules',
    nodes: [
      ['qt', 160, 280, 'console', 'Qt client', 'Python 3.10'], ['ts', 500, 280, 'server', 'Teamserver', 'API'],
      ['demon', 850, 150, 'agent', 'Demon', 'job'], ['tengu', 850, 410, 'agent', 'Tengu', 'job'],
    ],
    edges: [['qt', 'ts'], ['ts', 'demon'], ['ts', 'tengu']],
    flow: [['qt'], ['qt', 'ts'], ['ts', 'demon'], ['ts', 'tengu']],
  },
]
