import type { EngineInterface, Register, ThemeSetArgs } from 'claude-code'

import { makeColors } from './make-colors.js'

// Paleta: gris carbón, turquesa y rosa magenta; globos de menú con placa turquesa y flecha rosa; franja borrosa al centro; se reaplica al conectar la ventana; fondo con nombre por contenido; vidrio sin desenfoque.
const { theme, problems } = makeColors({
  label: 'Negro cian',
  only: 'dark',
  roles: { accent: '#39c5bb', danger: '#e12885', success: '#86cecb', warning: '#e0b062', pro: '#c77dd8' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#0a0e0f',
        'surface-1': '#111718',
        'surface-2': '#172021',
        'surface-3': '#1d2729',
        'text-primary': '#eefcfb',
        'text-secondary': '#bfe0dd',
        'text-muted': '#90b3b0',
      },
    },
  },
})

// Agua: superficie que brilla arriba, rayos de luz, burbujas que suben.
// El personaje (si existe character.svg) va fijo abajo a la derecha.
const WATER = `
<defs>
<linearGradient id="mar" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#1d5a8c"/><stop offset="0.35" stop-color="#0b2a52"/><stop offset="1" stop-color="#020814"/>
</linearGradient>
<linearGradient id="rayo" x1="0" y1="0" x2="0" y2="1">
<stop offset="0" stop-color="#bfe9ff" stop-opacity="0.35"/><stop offset="1" stop-color="#bfe9ff" stop-opacity="0"/>
</linearGradient>
<radialGradient id="burbuja" cx="35%" cy="35%" r="65%">
<stop offset="0" stop-color="#ffffff" stop-opacity="0.8"/><stop offset="0.6" stop-color="#9fdcff" stop-opacity="0.25"/><stop offset="1" stop-color="#9fdcff" stop-opacity="0.05"/>
</radialGradient>
<radialGradient id="rosa" cx="50%" cy="50%" r="50%">
<stop offset="0" stop-color="#e3a9b6" stop-opacity="0.10"/><stop offset="1" stop-color="#e3a9b6" stop-opacity="0"/>
</radialGradient>
</defs>
<style>
.ray { animation: ray 11s ease-in-out infinite; transform-origin: 800px 0px; }
.ray.b { animation-duration: 15s; animation-delay: -5s; }
.ray.c { animation-duration: 19s; animation-delay: -9s; }
.surf { animation: surf 9s ease-in-out infinite; }
.bub { animation: sube 16s linear infinite; }
.bub.b { animation-duration: 21s; animation-delay: -7s; }
.bub.c { animation-duration: 26s; animation-delay: -13s; }
.bub.d { animation-duration: 19s; animation-delay: -3s; }
.pj { animation: flota 12s ease-in-out infinite; }
@keyframes ray { 0%,100% { opacity: 0.35; transform: skewX(-4deg); } 50% { opacity: 0.8; transform: skewX(4deg); } }
@keyframes surf { 0%,100% { transform: translateX(0px); } 50% { transform: translateX(-60px); } }
@keyframes sube { 0% { transform: translateY(0px); opacity: 0; } 10% { opacity: 1; } 90% { opacity: 1; } 100% { transform: translateY(-980px); opacity: 0; } }
@keyframes flota { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-14px); } }
</style>
<defs>
<radialGradient id="luzT" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#39c5bb" stop-opacity="0.9"/><stop offset="1" stop-color="#39c5bb" stop-opacity="0"/></radialGradient>
<radialGradient id="luzC" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#bff5f0" stop-opacity="0.8"/><stop offset="1" stop-color="#bff5f0" stop-opacity="0"/></radialGradient>
<radialGradient id="luzR" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#e12885" stop-opacity="0.7"/><stop offset="1" stop-color="#e12885" stop-opacity="0"/></radialGradient>
<radialGradient id="luzB" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#ffffff" stop-opacity="0.55"/><stop offset="0.45" stop-color="#e6fbf9" stop-opacity="0.28"/><stop offset="1" stop-color="#e6fbf9" stop-opacity="0"/></radialGradient>
</defs>
<style>
.luz { animation: deriva 30s ease-in-out infinite; }
.luz.b { animation-duration: 38s; animation-delay: -12s; }
.luz.c { animation-duration: 46s; animation-delay: -20s; }
@keyframes deriva { 0%,100% { transform: translate(0px,0px); } 50% { transform: translate(40px,-30px); } }
</style>
<rect width="1600" height="900" fill="#0a0e0f"/>
<!-- luces que el vidrio difumina: turquesa, celeste y rosa -->
<ellipse class="luz" cx="1250" cy="160" rx="420" ry="260" fill="url(#luzT)"/>
<ellipse class="luz b" cx="1420" cy="80" rx="220" ry="140" fill="url(#luzC)"/>
<ellipse class="luz c" cx="260" cy="760" rx="380" ry="240" fill="url(#luzT)" opacity="0.7"/>
<ellipse class="luz b" cx="180" cy="300" rx="260" ry="200" fill="url(#luzR)"/>
<ellipse class="luz" cx="900" cy="880" rx="300" ry="160" fill="url(#luzR)" opacity="0.6"/>
<!-- luz blanca al centro: el vidrio la vuelve un resplandor borroso -->
<ellipse class="luz c" cx="800" cy="430" rx="560" ry="360" fill="url(#luzB)"/>
<!-- formas nítidas: se ven definidas en los bordes y borrosas en la franja del centro -->
<g class="cinta">
<path d="M-60 640 C 380 520 980 780 1660 560" stroke="#39c5bb" stroke-width="14" fill="none" opacity="0.8"/>
<path d="M-60 680 C 420 580 1000 820 1660 610" stroke="#bff5f0" stroke-width="3" fill="none" opacity="0.9"/>
<path d="M-60 250 C 500 360 1100 120 1660 300" stroke="#e12885" stroke-width="8" fill="none" opacity="0.7"/>
<path d="M-60 210 C 520 320 1120 90 1660 250" stroke="#ffffff" stroke-width="2" fill="none" opacity="0.6"/>
</g>
<g fill="#cdf8f4" opacity="0.85">
<rect x="1180" y="70" width="320" height="12" rx="6" transform="rotate(-4 1340 76)"/>
<rect x="1250" y="110" width="260" height="8" rx="4" transform="rotate(3 1380 114)"/>
<rect x="1150" y="150" width="380" height="14" rx="7" transform="rotate(-2 1340 157)"/>
<rect x="1280" y="200" width="240" height="7" rx="3" transform="rotate(5 1400 203)"/>
<rect x="1200" y="240" width="300" height="10" rx="5" transform="rotate(-3 1350 245)"/>
<rect x="60" y="820" width="280" height="10" rx="5" transform="rotate(4 200 825)"/>
<rect x="120" y="860" width="220" height="7" rx="3" transform="rotate(-3 230 863)"/>
</g>
<g fill="none" stroke="#bff5f0" stroke-width="2.5" opacity="0.8">
<circle cx="1500" cy="420" r="16"/><circle cx="1540" cy="470" r="8"/><circle cx="1460" cy="510" r="11"/>
<circle cx="110" cy="420" r="14"/><circle cx="70" cy="470" r="7"/>
<circle cx="760" cy="300" r="18"/><circle cx="860" cy="520" r="12"/><circle cx="700" cy="640" r="9"/>
</g>
<!-- burbujas tenues en los bordes -->
<g opacity="0.35">
<circle class="bub" cx="90" cy="940" r="9" fill="url(#burbuja)"/>
<circle class="bub b" cx="160" cy="960" r="5" fill="url(#burbuja)"/>
<circle class="bub c" cx="230" cy="930" r="12" fill="url(#burbuja)"/>
<circle class="bub d" cx="1380" cy="950" r="7" fill="url(#burbuja)"/>
<circle class="bub" cx="1470" cy="935" r="4" fill="url(#burbuja)"/>
<circle class="bub c" cx="1530" cy="965" r="10" fill="url(#burbuja)"/>
<circle class="bub b" cx="40" cy="925" r="6" fill="url(#burbuja)"/>
</g>`

const LIMIT = 131072

// Limpia un SVG del usuario para incrustarlo: sin prólogo XML, doctype ni comentarios.
// shortcut: no se convierte a vector una foto; si el archivo trae <image> se avisa y no se usa.
function cleanCharacter(raw: string): string | { problem: string } {
  const svg = raw
    .replace(/<\?xml[\s\S]*?\?>/g, '')
    .replace(/<!DOCTYPE[\s\S]*?>/gi, '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .trim()

  if (!svg.startsWith('<svg')) {
    return { problem: 'character.svg no empieza con <svg>.' }
  }
  if (/<image[\s>]/i.test(svg)) {
    return { problem: 'character.svg trae una imagen incrustada; tiene que ser solo vectores.' }
  }

  // Lo fija abajo a la derecha, lejos del texto del centro.
  // Quita el tamaño y posición propios de la etiqueta raíz para no duplicar atributos.
  const pinned = svg.replace(/^<svg\b[^>]*>/, root =>
    root
      .replace(/\s(x|y|width|height|preserveAspectRatio)="[^"]*"/g, '')
      .replace(/^<svg/, '<svg x="980" y="260" width="600" height="640" preserveAspectRatio="xMaxYMax meet"'),
  )

  return pinned
}

// El fondo se parte en cabecera (defs y estilos) y cuerpo (luces), para poder repetir
// el cuerpo difuminado sin repetir los id.
const WATER_SPLIT = WATER.indexOf('<rect width="1600"')
const WATER_HEAD = WATER.slice(0, WATER_SPLIT)
const WATER_BODY = WATER.slice(WATER_SPLIT)

// Franja central borrosa detrás de la columna del chat: los bordes de la pantalla
// quedan nítidos y el centro se difumina, con una transición suave a cada lado.
const BLUR_BAND = `
<defs>
<filter id="desenfoque" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="26"/></filter>
<linearGradient id="bandaG" x1="0" y1="0" x2="1" y2="0">
<stop offset="0.24" stop-color="#ffffff" stop-opacity="0"/>
<stop offset="0.31" stop-color="#ffffff" stop-opacity="1"/>
<stop offset="0.69" stop-color="#ffffff" stop-opacity="1"/>
<stop offset="0.76" stop-color="#ffffff" stop-opacity="0"/>
</linearGradient>
<mask id="banda" maskUnits="userSpaceOnUse" x="0" y="0" width="1600" height="900">
<rect width="1600" height="900" fill="url(#bandaG)"/>
</mask>
</defs>
<g mask="url(#banda)">
<g filter="url(#desenfoque)">${WATER_BODY}</g>
<rect width="1600" height="900" fill="#ffffff" opacity="0.12"/>
</g>`

function buildScene(character: string): string {
  const pj = character === '' ? '' : `<g class="pj">${character}</g>`

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice">${WATER_HEAD}${WATER_BODY}${pj}${BLUR_BAND}</svg>`
}

// Huella corta del texto (djb2 en base 36) para nombrar el fondo.
function hashText(text: string): string {
  let h = 5381
  for (let i = 0; i < text.length; i++) {
    h = ((h * 33) ^ text.charCodeAt(i)) >>> 0
  }
  return h.toString(36)
}

let scene = buildScene('')
let showcase = false
let version = 0

// Globos en una caja de 100x100 cortada en nueve: las esquinas de 30 quedan fijas
// y el centro se estira al tamaño de cada mensaje.
// Globo de diálogo de menú: caja azul marino, placa celeste inclinada detrás que
// asoma arriba en una esquina y abajo en la contraria, y una flecha azul en punta.
// Colores: gris carbón, turquesa y rosa magenta.
const NAVY = '#1d2326'
const PLATE = '#39c5bb'
const ARROW = '#e12885'
const MARK = '#86cecb'

// Cortes [arriba, derecha, abajo, izquierda]: la flecha y el triangulito quedan en
// esquinas fijas; arriba y abajo son bajos para que el globo sea compacto.
const BUBBLE_CLAUDE = {
  viewBox: 100,
  slice: [24, 26, 16, 40],
  paths: [
    // placa: asoma arriba a la derecha y como franja fina abajo a la izquierda
    { d: 'M18 12 L100 0 L98 86 L12 97 Z', color: PLATE },
    { d: 'M18 8 H96 V90 H18 Z', color: NAVY },
    // flecha grande hacia la izquierda, arriba, saliendo del globo
    { d: 'M0 15 L40 3 L32 24 Z', color: ARROW },
    // triangulito abajo a la derecha, montado en el borde
    { d: 'M80 85 H96 L88 96 Z', color: NAVY },
    { d: 'M80 85 H96 L88 96 Z', color: MARK, strokeWidth: 2 },
  ],
} as const

const BUBBLE_USER = {
  viewBox: 100,
  slice: [24, 40, 16, 26],
  paths: [
    // placa: asoma arriba a la izquierda y como franja fina abajo a la derecha
    { d: 'M0 0 L82 12 L88 97 L2 86 Z', color: PLATE },
    { d: 'M4 8 H82 V90 H4 Z', color: NAVY },
    // flecha grande hacia la derecha, arriba, saliendo del globo
    { d: 'M100 15 L60 3 L68 24 Z', color: ARROW },
  ],
} as const

function look(): ThemeSetArgs {
  return {
    colors: theme,
    overrideColorScheme: 'dark',
    // El nombre sale del contenido: si el dibujo cambia, la app no reusa uno viejo guardado.
    backdrop: {
      scene: `agua-${hashText(scene)}-${version}`,
      glass: showcase
        ? { blur: 0, tint: '#0a0e0f', opacity: 0 }
        // Sin desenfoque en el vidrio: difuminaba toda la ventana y borraba los bordes nítidos.
        // El borroso del centro lo dibuja la franja del propio fondo (BLUR_BAND).
        : { blur: 0, tint: '#0a0e0f', opacity: 0.15 },
    },
    style: {
      // Globos dibujados como relleno vectorial (la app atenúa las sombras, el relleno no).
      // El texto va dentro de la caja azul marino: el padding salta la flecha y la placa.
      Text: { fontWeight: 'bold' },
      UserMessage: {
        backgroundColor: NAVY,
        fill: { vector: BUBBLE_USER },
        rotate: 2,
        paddingLeft: 18,
        paddingRight: 40,
        paddingTop: 16,
        paddingBottom: 16,
        color: '#ffffff',
        fontWeight: 'bold',
      },
      AssistantMessage: {
        backgroundColor: NAVY,
        fill: { vector: BUBBLE_CLAUDE },
        rotate: -1,
        paddingLeft: 36,
        paddingRight: 32,
        paddingTop: 16,
        paddingBottom: 18,
        color: '#ffffff',
      },
      Heading: { color: '#39c5bb', fontWeight: 'bold', italic: true, letterSpacing: 1 },
    },
  }
}

// Al nivel del archivo: la app solo deja pasar $ a funciones declaradas aquí.
  async function loadCharacter($: EngineInterface): Promise<string> {
    let raw: string

    try {
      raw = await $.fs.read(`${$.plugin.root}/character.svg`)
    } catch {
      scene = buildScene('')
      return 'Sin character.svg: se ve solo el agua.'
    }

    const cleaned = cleanCharacter(raw)
    if (typeof cleaned !== 'string') {
      scene = buildScene('')
      return cleaned.problem
    }

    const next = buildScene(cleaned)
    if (next.length > LIMIT) {
      scene = buildScene('')
      return `character.svg es muy grande (${next.length} de ${LIMIT} caracteres). Simplifícalo.`
    }

    scene = next
    return 'Personaje cargado.'
  }

  async function apply($: EngineInterface): Promise<void> {
    version += 1
    const full = look()
    let set
    try {
      set = await $.theme.set(full)
    } catch (err) {
      // Si el estilo de las burbujas es rechazado, el fondo y los colores igual se aplican.
      $.ui.toast(`Tema: estilo rechazado (${String(err)})`)
      const { style: _omit, ...rest } = full
      set = await $.theme.set(rest)
    }
    $.ui.status(set.isDrawn ? `Agua profunda v${version}` : `Tema no dibujado: ${set.reason}`)
  }

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    const unpainted = problems.find(line => line.startsWith("Desktop won't paint"))
    if (unpainted !== undefined) {
      $.ui.toast(unpainted)
    }

    // El tema va primero: un fallo en los comandos no debe dejarlo sin aplicar.
    try {
      // El personaje solo se carga cuando la persona usa /personaje.
      await apply($)
    } catch (err) {
      $.ui.toast(`Tema no aplicado: ${String(err)}`)
    }

    try {
      await $.command.register({ name: 'personaje', description: 'Recarga character.svg en el fondo de agua' })
      await $.command.register({ name: 'vitrina', description: 'Vuelve los paneles casi transparentes para lucir el fondo, o los devuelve' })
    } catch (err) {
      $.ui.toast(`Comandos no registrados: ${String(err)}`)
    }

    return next(e)
  })

  // Al reanudar una sesión el tema se aplica antes de que se conecte la ventana
  // ("no attached desktop"); se vuelve a aplicar cuando la ventana se conecta.
  on('session.attach', async ($, e, next) => {
    const joined = await next(e)
    await apply($)

    return joined
  })

  on('command.run', { command: 'personaje' }, async $ => {
    const text = await loadCharacter($)
    await apply($)

    return { text }
  })

  on('command.run', { command: 'vitrina' }, async $ => {
    showcase = !showcase
    await apply($)

    return { text: showcase ? 'Vitrina activada.' : 'Paneles normales.' }
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if (e.surface !== 'desktop' && e.surface !== 'mobile') {
      return next(e)
    }
    const { Svg } = $.ui.resolve(e)

    return <Svg source={scene} alt="Fondo de agua profunda con rayos de luz y burbujas" />
  })
}
