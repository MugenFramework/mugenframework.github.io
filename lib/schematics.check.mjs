// node lib/schematics.check.mjs  — every schematic stays consistent with its notes
import assert from 'node:assert/strict'
import { sheets } from './schematics.ts'
import { schematicNotes } from './schematic-notes.ts'

for (const s of sheets) {
  const notes = schematicNotes[s.id]
  const ids = s.nodes.map((n) => n[0])
  const linked = new Set(s.edges.flatMap(([a, b]) => [`${a}>${b}`, `${b}>${a}`]))
  for (const id of ids) assert(notes.nodes[id], `${s.id}: no note for ${id}`)
  for (const path of s.flow) {
    for (const id of path) assert(ids.includes(id), `${s.id}: unknown node ${id}`)
    path.slice(1).forEach((id, i) => assert(linked.has(`${path[i]}>${id}`), `${s.id}: no edge ${path[i]}-${id}`))
  }
  if (notes.steps) assert.equal(s.flow.length, Object.keys(notes.steps).length, `${s.id}: steps`)
}
console.log(`ok: ${sheets.length} sheets`)
