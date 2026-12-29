import '@fontsource-variable/google-sans/wght.css'
import './style.css'
import { calcular, estaAbierto } from './calc.js'

const $ = (q) => document.querySelector(q)
const WHATSAPP = '5492613015980'
const num = (n) => n.toLocaleString('es-AR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })
const contenedores = (n) => `${n} ${n === 1 ? 'contenedor' : 'contenedores'}`

/* Cálculo de escombro */
const calc = $('#calculo')
let estimado = null
function actualizar() {
  const ok = calc.checkValidity()
  estimado = ok ? calcular(calc.largo.valueAsNumber, calc.alto.valueAsNumber, calc.espesor.valueAsNumber) : null
  $('#cantidad').textContent = ok ? contenedores(estimado.cantidad) : 'Revisá las medidas'
  $('#volumen').textContent = ok ? `Son unos ${num(estimado.m3)} m³ de escombro suelto.` : 'Completá largo, alto y espesor con números mayores a cero.'
  $('#usar').hidden = !ok
}
calc.addEventListener('input', actualizar)
calc.addEventListener('submit', (e) => e.preventDefault())
actualizar()

/* Pedido por WhatsApp */
const pedido = $('#pedido')
$('#usar').addEventListener('click', () => {
  pedido.residuo.value = 'Escombros'
  pedido.detalle.value = `Calculé ${num(estimado.m3)} m³ de escombro: ${contenedores(estimado.cantidad)}.`
})
const rapido = $('#rapido')
rapido.fecha.min = pedido.fecha.min = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Argentina/Mendoza' }).format(new Date())
pedido.addEventListener('submit', (e) => {
  e.preventDefault()
  const v = Object.fromEntries(new FormData(pedido))
  const texto = [
    `Hola, soy ${v.nombre.trim()} (${v.tipo}). Quiero alquilar un contenedor.`,
    `Dirección: ${v.direccion.trim()}`,
    v.zona && `Departamento: ${v.zona}`,
    `Residuo: ${v.residuo}`,
    v.fecha && `Fecha de entrega: ${v.fecha.split('-').reverse().join('/')}`,
    v.detalle.trim(),
  ].filter(Boolean).join('\n')
  // Misma pestaña: evita bloqueos de pop-ups y abre la app en el celular.
  location.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`
})

/* Pedido rápido de la portada: completa el formulario y sigue ahí */
rapido.addEventListener('submit', (e) => {
  e.preventDefault()
  for (const n of ['residuo', 'direccion', 'fecha']) pedido[n].value = rapido[n].value
  $('#pedir').scrollIntoView()
  pedido.nombre.focus({ preventScroll: true })
})

/* Flechas de la galería y de las reseñas */
document.querySelectorAll('.flechas button').forEach((b) => b.addEventListener('click', () => {
  b.closest('section').querySelector('.tira').scrollBy({ left: b.dataset.dir * innerWidth * 0.6 })
}))

/* Horario */
const abierto = estaAbierto()
document.querySelectorAll('.estado').forEach((e) => {
  e.textContent = abierto ? 'Abierto ahora' : 'Cerrado ahora'
  e.classList.toggle('si', abierto)
})

/* Menú celular */
$('#menu').addEventListener('click', (e) => e.target.closest('a') && $('#menu').hidePopover())
