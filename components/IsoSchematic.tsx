'use client'

// Line-art isometric board, drawn from lib/schematics.ts.
import type { Kind, Sheet } from '@/lib/schematics'

const C = Math.cos(Math.PI / 6)
type XY = [number, number]

/** Floor (x, y) and height z to screen. */
const iso = (x: number, y: number, z = 0): XY => [(x - y) * C, (x + y) / 2 - z]
/** Screen position of a floor point back to floor coordinates. */
const floor = (u: number, v: number): XY => [v + u / (2 * C), v - u / (2 * C)]
const pts = (list: XY[]) => list.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(' ')
const line = (list: XY[]) => `M${pts(list).replaceAll(' ', 'L')}`
/** Flat 2D drawing laid on the horizontal plane at height z. */
const onTop = (x: number, y: number, z: number) => `matrix(${C},0.5,${-C},0.5,${iso(x, y, z).join(',')})`

/** Box centred on (x, y), sitting at height z. */
function Box({ x = 0, y = 0, z = 0, w, d, h }: { x?: number; y?: number; z?: number; w: number; d: number; h: number }) {
  const [x0, x1, y0, y1] = [x - w / 2, x + w / 2, y - d / 2, y + d / 2]
  return (
    <g>
      <polygon className="left" points={pts([iso(x0, y1, z + h), iso(x1, y1, z + h), iso(x1, y1, z), iso(x0, y1, z)])} />
      <polygon className="right" points={pts([iso(x1, y0, z + h), iso(x1, y1, z + h), iso(x1, y1, z), iso(x1, y0, z)])} />
      <polygon className="top" points={pts([iso(x0, y0, z + h), iso(x1, y0, z + h), iso(x1, y1, z + h), iso(x0, y1, z + h)])} />
    </g>
  )
}

/** Vents on the left face and status lights on the right one. */
function Details({ w, d, h, z }: { w: number; d: number; h: number; z: number }) {
  return (
    <g>
      {[0, 1, 2, 3, 4].map((i) => (
        <path key={i} className="mark" d={line([iso(-w / 2 + 9 + i * 5, d / 2, z + h * 0.7), iso(-w / 2 + 9 + i * 5, d / 2, z + h * 0.3)])} />
      ))}
      {[0, 1, 2].map((i) => (
        <circle key={i} className="dot" r={1.8} cx={iso(w / 2, d / 2 - 14 - i * 8, z + h / 2)[0]} cy={iso(w / 2, d / 2 - 14 - i * 8, z + h / 2)[1]} />
      ))}
    </g>
  )
}

/** Icon drawn on the lid, in a -30..30 square. */
function Icon({ kind }: { kind: Kind }) {
  if (kind === 'server') return <>{[-1, 0, 1].flatMap((a) => [-1, 0, 1].map((b) => <rect key={`${a}${b}`} className={a || b ? 'mark' : 'dot'} x={a * 14 - 5} y={b * 14 - 5} width={10} height={10} />))}</>
  if (kind === 'console') return <><rect className="mark" x={-24} y={-18} width={48} height={36} /><path className="mark" d="M-15 -7l7 7-7 7M-2 8h15" /></>
  if (kind === 'operator') return <><circle className="mark" cy={-10} r={8} /><path className="mark" d="M-16 18c0-24 32-24 32 0" /></>
  if (kind === 'listener') return <path className="mark" d="M-20 -12H20M-20 0H10M-20 12H16" />
  if (kind === 'agent') return <><circle className="mark" r={14} /><circle className="dot" r={4} /><path className="mark" d="M0 -24v10M0 14v10M-24 0h10M14 0h10" /></>
  if (kind === 'payload') return <path className="mark" d="M-15 -21H6L16 -11V21H-15ZM6 -21V-11H16M-8 0H9M-8 9H9" />
  if (kind === 'module') return <path className="mark" d="M-22 -22h18v18h-18zM4 4h18v18H4zM-13 -4v17H4" />
  return null
}

const SIZE = 82

function Machine({ kind, hub, masked }: { kind: Kind; hub: boolean; masked: boolean }) {
  const w = hub ? 96 : SIZE
  const base = hub ? 14 : 0

  if (kind === 'database')
    return (
      <g className="solid">
        {[0, 1, 2].map((i) => {
          const y = -i * 17
          return (
            <g key={i}>
              <path className="left" d={`M-42 ${y - 17}V${y}A42 21 0 0 0 42 ${y}V${y - 17}Z`} />
              <ellipse className="top" cy={y - 17} rx={42} ry={21} />
            </g>
          )
        })}
      </g>
    )

  const h = kind === 'runtime' ? 6 : hub ? 36 : 28
  return (
    <g className="solid">
      {hub && (
        <>
          <path className="dashed" d={`${line([iso(-90, 90, -14), iso(90, 90, -14), iso(90, -90, -14)])}M${pts([iso(-90, 90, -14)])}L${pts([iso(-90, 90)])}M${pts([iso(90, -90, -14)])}L${pts([iso(90, -90)])}`} />
          <Box w={180} d={180} h={base} />
        </>
      )}
      {kind === 'runtime' ? (
        <>
          <Box w={w} d={w} h={h} />
          <path className="dashed" d={`${line([iso(-24, -24, 52), iso(24, -24, 52), iso(24, 24, 52), iso(-24, 24, 52), iso(-24, -24, 52)])}${[[-24, 24], [24, 24], [24, -24]].map(([a, b]) => line([iso(a, b, h), iso(a, b, 52)])).join('')}`} />
        </>
      ) : (
        <>
          <Box w={w} d={w} h={h} z={base} />
          <Details w={w} d={w} h={h} z={base} />
        </>
      )}
      {kind === 'memory' ? (
        <g className={masked ? 'masked' : ''}>
          {[-1, 0, 1].flatMap((a) => [-1, 0, 1].map((b) => (
            <g key={`${a}${b}`} className="cell">
              <Box x={a * 22} y={b * 22} z={base + h} w={17} d={17} h={masked ? 6 + ((a + 2) * (b + 3) * 7) % 22 : 8} />
            </g>
          )))}
        </g>
      ) : (
        <g transform={onTop(0, 0, base + h)}>
          <Icon kind={kind} />
        </g>
      )}
    </g>
  )
}

export function IsoSchematic({ sheet, title, focus, flow, onPick }: {
  sheet: Sheet
  title: string
  focus: string
  flow: string[]
  onPick: (id: string) => void
}) {
  const at = (id: string) => sheet.nodes.find((n) => n[0] === id)!
  /** Right-angled trace along the floor axes; identical in both directions. */
  const trace = (a: string, b: string): XY[] => {
    const [x1, y1] = floor(at(a)[1], at(a)[2])
    const [x2, y2] = floor(at(b)[1], at(b)[2])
    const mx = (x1 + x2) / 2
    return [iso(x1, y1), iso(mx, y1), iso(mx, y2), iso(x2, y2)]
  }
  const route = flow.length > 1 ? line(flow.slice(1).flatMap((id, i) => trace(flow[i], id))) : null
  const live = (a: string, b: string) => flow.some((id, i) => (id === a && flow[i + 1] === b) || (id === b && flow[i + 1] === a))

  // Floor grid, faded towards the edges.
  const grid = Array.from({ length: 41 }, (_, i) => -1000 + i * 50)
    .map((k) => line([iso(k + 280, -720), iso(k + 280, 1280)]) + line([iso(-720, k + 280), iso(1280, k + 280)]))
    .join('')

  // Frame the sheet tightly: machine half-size and label height around the outermost nodes.
  const us = sheet.nodes.map((n) => n[1])
  const vs = sheet.nodes.map((n) => n[2])
  const width = Math.max(760, Math.max(...us) - Math.min(...us) + 220)
  const height = Math.max(...vs) - Math.min(...vs) + 295
  const left = (Math.min(...us) + Math.max(...us) - width) / 2
  const top = Math.min(...vs) - 175
  const frame = { x: left, y: top, width, height }

  // Back to front.
  const nodes = [...sheet.nodes].sort((a, b) => a[2] - b[2])

  return (
    <svg className="iso" viewBox={`${left} ${top} ${width} ${height}`} role="group" aria-label={title}>
      <defs>
        <radialGradient id="iso-fade">
          <stop offset="0.35" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </radialGradient>
        <mask id="iso-mask" maskUnits="userSpaceOnUse" {...frame}>
          <rect {...frame} fill="url(#iso-fade)" />
        </mask>
      </defs>
      <g mask="url(#iso-mask)">
        {/* iso() of floor(500, 280) is (500, 280): the grid is centred on the board */}
        <path className="grid" d={grid} transform="translate(500 0)" />
      </g>

      {sheet.edges.map(([a, b]) => (
        <path key={a + b} className={`wire${live(a, b) ? ' is-live' : ''}`} d={line(trace(a, b))} />
      ))}
      {route && (
        <g key={flow.join()} aria-hidden="true">
          {[0, 1].map((i) => (
            <rect key={i} className="packet" x={-4} y={-4} width={8} height={8}>
              <animateMotion dur={`${1.2 * (flow.length - 1) + 0.8}s`} begin={`${-i * 0.14}s`} repeatCount="indefinite" path={route} />
            </rect>
          ))}
        </g>
      )}

      {nodes.map(([id, u, v, kind, label, sub]) => {
        const hub = id === sheet.hub
        const chip = label.length * 7.4 + 22
        // Leader starts at the back corner of the lid, clear of the icon.
        const lid = kind === 'database' ? 70 : kind === 'runtime' ? 70 : (hub ? 98 : 69) + (kind === 'memory' ? 10 : 0)
        return (
          <g key={id} transform={`translate(${u} ${v})`}>
            <g
              className={`node${id === focus ? ' is-focus' : flow.includes(id) ? ' is-live' : ''}`}
              role="button"
              tabIndex={0}
              aria-label={`${label}, ${sub}`}
              onClick={() => onPick(id)}
              onKeyDown={(e) => {
                if (e.key !== 'Enter' && e.key !== ' ') return
                e.preventDefault()
                onPick(id)
              }}
            >
              <Machine kind={kind} hub={hub} masked={id === 'sleep' && id === focus} />
              <path className="leader" d={`M0 ${-lid}v-16`} />
              <rect className="port" x={-2.5} y={-lid - 2.5} width={5} height={5} />
              {id === focus && <rect className="chip" x={-chip / 2} y={-lid - 35} width={chip} height={19} />}
              <text className="name" y={-lid - 21}>{label}</text>
              <text className="kicker" y={-lid - (id === focus ? 40 : 36)}>{sub}</text>
            </g>
          </g>
        )
      })}
    </svg>
  )
}
