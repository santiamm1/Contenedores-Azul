import assert from 'node:assert/strict'
import { calcular, estaAbierto } from './calc.js'

assert.ok(Math.abs(calcular(6, 2.6, 15).m3 - 3.042) < 1e-9)
assert.equal(calcular(6, 2.6, 15).cantidad, 1)
assert.equal(calcular(10, 2.6, 20).cantidad, 2)
assert.equal(calcular(1, 1, 10).cantidad, 1)
assert.equal(calcular(12.5, 2, 20 / 1.3).cantidad, 1) // justo 5 m³

// Mendoza es UTC-3
assert.equal(estaAbierto(new Date('2026-12-28T10:29:00Z')), false) // lun 07:29
assert.equal(estaAbierto(new Date('2026-12-28T10:30:00Z')), true) // lun 07:30
assert.equal(estaAbierto(new Date('2026-12-28T20:30:00Z')), false) // lun 17:30
assert.equal(estaAbierto(new Date('2026-12-26T15:59:00Z')), true) // sáb 12:59
assert.equal(estaAbierto(new Date('2026-12-26T16:00:00Z')), false) // sáb 13:00
assert.equal(estaAbierto(new Date('2026-12-27T15:00:00Z')), false) // dom
console.log('ok')
