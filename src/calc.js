// Volumen de un contenedor, en m³ (dato publicado por Azul).
export const CAPACIDAD = 5
// El escombro ocupa más que el muro en pie. Estimación habitual de obra: +30 %.
// Ajustar acá si la experiencia de Azul indica otro valor.
export const ESPONJAMIENTO = 1.3

export function calcular(largoM, altoM, espesorCm) {
  const m3 = largoM * altoM * (espesorCm / 100) * ESPONJAMIENTO
  // Redondeo previo para que 5,0000001 no pida un segundo contenedor.
  const cantidad = Math.max(1, Math.ceil(Math.round((m3 / CAPACIDAD) * 1000) / 1000))
  return { m3, cantidad }
}

// Lun a vie 07:30 a 17:30, sáb 07:30 a 13:00, siempre en hora de Mendoza.
// ponytail: no contempla feriados; sumar una lista si hace falta.
export function estaAbierto(fecha = new Date()) {
  const p = Object.fromEntries(
    new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Argentina/Mendoza', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
    }).formatToParts(fecha).map((x) => [x.type, x.value]),
  )
  const min = +p.hour * 60 + +p.minute
  const cierre = p.weekday === 'Sun' ? 0 : p.weekday === 'Sat' ? 13 * 60 : 17 * 60 + 30
  return min >= 7 * 60 + 30 && min < cierre
}
