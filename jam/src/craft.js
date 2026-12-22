import * as THREE from 'three'
import wordmark from '../assets/psy-wordmark.svg'

// Build directly into one indexed mesh per finish. Each strip has continuous
// normals along the hull and a crisp seam where it meets its neighbour.
function meshBuilder() {
  const positions = [], colors = [], indices = []
  const paint = [[], [], []]
  const tint = new THREE.Color()
  function vertex(point, color) {
    const i = positions.length / 3
    positions.push(...point)
    tint.set(color)
    colors.push(tint.r, tint.g, tint.b)
    if (color === blue) paint[0].push(i)
    if (color === indigo) paint[1].push(i)
    if (color === orange) paint[2].push(i)
    return i
  }
  function strip(rows, color, reverse = false) {
    let a, b
    for (const [left, right, shade = color] of rows) {
      const c = vertex(left, shade), d = vertex(right, shade)
      if (a !== undefined) {
        if (reverse) indices.push(a, b, c, b, d, c)
        else indices.push(a, c, b, b, c, d)
      }
      a = c
      b = d
    }
  }
  function cap(outline, center, color, reverse) {
    const o = vertex(center, color)
    const ring = outline.map(p => vertex(p, color))
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length]
      if (reverse) indices.push(o, b, a)
      else indices.push(o, a, b)
    })
  }
  function finish(group, name, material) {
    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
    geometry.setIndex(indices)
    geometry.computeVertexNormals()
    const mesh = new THREE.Mesh(geometry, material)
    mesh.name = name
    group.add(mesh)
    return mesh
  }
  // Only the variable lacquer is repainted. Glass, metal, lights and the
  // white vector on the deck stay identical across every flight.
  function paintHull(mesh) {
    const colors = mesh.geometry.getAttribute('color')
    let last = 'azure'
    return skin => {
      if (skin === last) return
      last = skin
      const palette = finishes.get(skin) ?? finishes.get('azure')
      paint.forEach((indices, part) => {
        tint.setHex(palette[part])
        for (const i of indices) colors.setXYZ(i, tint.r, tint.g, tint.b)
      })
      colors.needsUpdate = true
    }
  }
  return { strip, cap, finish, paintHull }
}

// Stations run from the nose to the tail. A profile is a clockwise loop as
// seen from behind, with the paint colour of each successive panel.
function point([z, cx, cy, rx, ry, bank = 0], [u, v], side) {
  return [side * (cx + u * rx), cy + v * ry + bank * u, z]
}

function loft(target, stations, profile, side = 1, capColor = 0x182744) {
  const reverse = side < 0
  profile.forEach((p, i) => {
    const q = profile[(i + 1) % profile.length]
    target.strip(stations.map(s => [point(s, p, side), point(s, q, side)]), p[2], reverse)
  })
  if (capColor) {
    for (const s of [stations[0], stations.at(-1)]) {
      target.cap(profile.map(p => point(s, p, side)), point(s, [0, 0], side),
        capColor, (s === stations[0]) === reverse)
    }
  }
}

const white = 0xe0e8f5, ice = 0xbacff0, silver = 0x91a9cc
const blue = 0x124cf2, indigo = 0x0d2897, orange = 0xff6115
const steel = 0x455978, graphite = 0x1d2a46, black = 0x080f24
const cyan = 0x1eeaff, hot = 0xe1ffff
const finishes = new Map([
  ['azure', [blue, indigo, orange]], ['solar', [0xfa530c, 0x852118, 0xffdf56]],
  ['mint', [0x00ae8e, 0x005861, 0x8fffda]], ['nova', [0x8437ff, 0x410f97, 0xff7fad]],
  ['coral', [0xff688c, 0x9c1f57, 0xffdc91]], ['orbit', [0xffcf47, 0x553585, 0x83fff0]],
  ['explorer', [0x0084b9, 0x103255, 0xc8ff56]],
  ['comet', [0x172b70, 0x080e31, 0xffb835]]
])

function fuselage(hull, lights) {
  loft(hull, [
    // z, centre x/y, half width/height
    [-2.2, 0, -.085, .075, .052], [-2.02, 0, -.075, .225, .092],
    [-1.43, 0, -.055, .367, .159], [-.82, 0, -.034, .524, .215],
    [-.18, 0, -.025, .626, .256], [.5, 0, -.044, .607, .264],
    [.82, 0, -.068, .536, .252], [1.56, 0, -.22, .387, .161]
  ], [
    [-.57, 1, blue], [.57, 1, white], [.82, .79, ice], [1, .25, silver],
    [1, .07, black], [.95, -.08, indigo], [.82, -.6, graphite],
    [.53, -1, steel], [-.53, -1, graphite], [-.82, -.6, indigo],
    [-.95, -.08, black], [-1, .07, silver], [-1, .25, ice], [-.82, .79, white]
  ], 1, steel)
  loft(hull, [
    [1.548, 0, -.215, .359, .114],
    [1.592, 0, -.215, .332, .093]
  ], [
    [-.83, 1, graphite], [.83, 1, steel], [1, .075, graphite],
    [.68, -1, silver], [-.68, -1, graphite], [-1, .075, steel]
  ], 1, black)
  for (const side of [-1, 1]) {
    lights.strip([
      [[side * .022, -.173, 1.594], [side * .022, -.221, 1.594]],
      [[side * .284, -.183, 1.594], [side * .233, -.231, 1.594]]
    ], cyan, side > 0)
  }
}

// Use the same vector as the header. Its two overlapping contours must
// stay together so the center stroke is solid where it crosses the bowl.
function deckMark() {
  const svg = new DOMParser().parseFromString(wordmark, 'image/svg+xml')
  const path = new Path2D(svg.querySelector('path').getAttribute('d'))
  const mask = document.createElement('canvas')
  // Tight SVG bounds (181 × 273), with a transparent margin on every edge.
  mask.width = 193 * 3
  mask.height = 285 * 3
  const ctx = mask.getContext('2d')
  ctx.scale(3, 3)
  ctx.translate(6, 6)
  ctx.fillStyle = 'white'
  ctx.fill(path, 'nonzero')
  const texture = new THREE.CanvasTexture(mask)
  const material = new THREE.MeshBasicMaterial({
    alphaMap: texture, transparent: true, depthWrite: false, toneMapped: false,
    polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1
  })
  // Follow the sloped blue panel. Compensate for foreshortening from the
  // chase camera so the projected mark keeps the proportions of the SVG.
  const slope = .243 / .74
  const depth = .658
  const height = depth * Math.hypot(1, slope)
  const width = depth * .77 * mask.width / mask.height
  const decal = new THREE.Mesh(new THREE.PlaneGeometry(width, height), material)
  decal.name = 'Psy deck mark'
  decal.rotation.x = -Math.atan2(1, slope)
  decal.position.set(0, .184 - slope * .37 + .002, 1.19)
  return decal
}

function cockpit(group, hull) {
  const glass = new THREE.BufferGeometry()
  const coords = [], indices = []
  const slices = [
    [-1.61, .038, .075, .026], [-1.34, .197, .113, .128],
    [-.95, .308, .151, .246], [-.58, .359, .2, .311],
    [-.28, .372, .215, .343], [-.03, .366, .22, .344],
    [.26, .332, .22, .284], [.55, .262, .214, .168],
    [.737, .151, .203, .067], [.819, .057, .19, .017]
  ]
  const segments = 20
  slices.forEach(([z, w, y, h], j) => {
    for (let i = 0; i <= segments; i++) {
      const angle = Math.PI * (i / segments - .5)
      const v = coords.length / 3
      coords.push(w * Math.sin(angle), y + h * Math.cos(angle), z)
      if (i && j) {
        const prev = v - segments - 1
        indices.push(prev - 1, v - 1, prev, prev, v - 1, v)
      }
    }
  })
  glass.setAttribute('position', new THREE.Float32BufferAttribute(coords, 3))
  glass.setIndex(indices)
  glass.computeVertexNormals()
  // Sky and a pair of long specular streaks, even without a cube map.
  const canopy = new THREE.Mesh(glass, new THREE.ShaderMaterial({
    vertexShader: `
      varying vec3 n, v;
      void main() {
        vec4 p = modelViewMatrix * vec4(position, 1.);
        n = normalMatrix * normal;
        v = -p.xyz;
        gl_Position = projectionMatrix * p;
      }`,
    fragmentShader: `
      varying vec3 n, v;
      void main() {
        vec3 N = normalize(n), V = normalize(v);
        vec3 r = reflect(-V, N);
        float fresnel = pow(1. - clamp(dot(N, V), 0., 1.), 3.);
        vec3 shade = mix(vec3(.001,.008,.036), vec3(.004,.19,.42),
          smoothstep(.26, 1., r.y) * (.55 - .43 * r.x));
        float glint = r.x - r.z * .38;
        float streak = smoothstep(.875,.985,1. - abs(glint + .42));
        float line = smoothstep(.945,.99,1. - abs(glint + .64));
        shade += vec3(.54,.91,1.) * (
          .56 * fresnel + .12 * smoothstep(.92,.995, r.y) +
          (streak + line * .68) * smoothstep(.36,.84,r.y));
        gl_FragColor = vec4(shade, 1.);
        #include <colorspace_fragment>
      }`
  }))
  canopy.name = 'Polarized canopy'
  group.add(canopy)
  loft(hull, slices.map(([z, w, y]) => [z, 0, y - .032, w + .056, .044]), [
    [-.89, 1, black], [.89, 1, white], [1, .27, ice], [.96, -1, graphite],
    [-.96, -1, ice], [-1, .27, white]
  ])
}

function nacelle(hull, lights, side, comet) {
  // The graphite bridge peeks through the split behind the cockpit.
  loft(hull, [
    [-1.47, .33, -.046, .043, .039], [-.5, .596, -.076, .31, .102],
    [.46, .713, -.135, .46, .145], [1.205, .734, -.194, .39, .116]
  ], [
    [-.93, 1, steel], [.93, 1, blue], [1, .41, graphite],
    [.84, -1, black], [-.84, -1, graphite], [-1, .41, black]
  ], side)

  const shell = [
    [-1.34, .491, -.046, .06, .044], [-.91, .663, -.036, .164, .092],
    [-.23, .83, -.035, .298, .195], [.38, .927, -.05, .393, .292],
    [.77, .97, -.06, .446, .342], [1.34, .995, -.067, .456, .346],
    [1.724, 1.0, -.08, .403, .298], [1.79, 1, -.08, .38, .269]
  ]
  loft(hull, shell, [
    [-.59, 1, white], [-.21, 1.064, blue], [.212, 1.064, white], [.29, 1.05, blue],
    [.37, 1.038, white], [.59, 1, white], [.88, .76, ice], [1, .34, silver],
    [1, .056, black], [.983, -.078, blue], [.842, -.725, indigo],
    [.599, -1, graphite], [-.599, -1, steel], [-.842, -.725, graphite],
    [-.983, -.078, black], [-1, .056, silver], [-1, .34, steel], [-.88, .76, ice]
  ], side)
  // Cooling slots follow the camber of the outer shoulder.
  const slot = (u, z) => {
    const t = (z - .77) / .57
    const station = shell[4].map((v, i) => THREE.MathUtils.lerp(v, shell[5][i], t))
    const p = point(station, [u, 1 - (u - .59) * .24 / .29], side)
    p[1] += .005
    return p
  }
  for (let i = 0; i < 4; i++) {
    const z = .801 + .133 * i
    hull.strip([[slot(.61, z), slot(.854, z + .042)],
      [slot(.61, z + .073), slot(.854, z + .115)]], graphite, side < 0)
  }

  // The Comet has a broad delta planform and a pair of canted stabilizers.
  // Flight physics, collision checks and the engine spacing stay unchanged.
  const wing = comet ? [
    [-1.07, .58, -.04, .055, .04, .02],
    [-.52, .88, -.02, .19, .076, .02],
    [.04, 1.13, -.01, .31, .093, .03],
    [.71, 1.32, .04, .42, .096, .061],
    [1.23, 1.55, .071, .46, .086, .128],
    [1.68, 1.73, .126, .40, .06, .174],
    // Keep both tips inside the 2.35-unit ring even with vertical bob.
    [1.96, 2.076, .31, .088, .027, .062]
  ] : [
    [-.64, .802, -.045, .058, .054, .018],
    [.047, 1.065, -.046, .135, .085, .018],
    [.75, 1.29, -.035, .201, .114, .034],
    [1.26, 1.432, .04, .197, .132, .11],
    [1.8, 1.559, .117, .18, .115, .158],
    [2.124, 1.723, .386, .076, .062, .076],
    [2.2, 1.767, .495, .032, .033, .027]
  ]
  loft(hull, wing, [
    [-1, .3, graphite], [-.51, .84, blue], [-.14, 1, comet ? orange : white],
    [.65, 1, blue], [1, .26, indigo], [.87, -.61, steel],
    [.55, -1, graphite], [-.55, -1, black], [-1, -.38, black]
  ], side, blue)
  hull.strip([.34,.66].map(f => {
    const s = wing[4].map((v, i) => THREE.MathUtils.lerp(v, wing[5][i], f))
    s[2] += .005
    return [point(s, [-.14, 1], side), point(s, [.65, 1], side)]
  }), orange, side < 0)
  if (comet) {
    const fin = [
      [.15,.85,.09,.082,.058,.06],
      [.81,1.04,.27,.126,.185,.169],
      [1.47,1.258,.49,.188,.285,.222],
      [1.81,1.59,.929,.084,.083,.102],
      [1.89,1.644,1.044,.045,.025,.039]
    ]
    loft(hull,fin,[
      [-1,0,blue],[-.77,.96,orange],[.8,1,blue],[1,0,indigo],
      [.78,-1,steel],[-.77,-1,blue]
    ],side,orange)
    lights.strip(wing.slice(1).map(s=>[
      point(s,[.83,.63],side),point(s,[1,.27],side)
    ]),0xffef92,side<0)
  }

  // Recessed octagonal nozzles with a stepped outer lip and ion ring.
  const nozzle = [
    [-.643, 1], [.643, 1], [1, .507], [1, -.436],
    [.603, -1], [-.603, -1], [-1, -.436], [-1, .507]
  ]
  function lip(target, z0, r0, z1, r1, color) {
    loft(target, [[z0, 1, -.08, .381 * r0, .27 * r0], [z1, 1, -.08, .381 * r1, .27 * r1]],
      nozzle.map(p => [...p, color]), side, null)
  }
  lip(hull, 1.79, 1, 1.878, .974, graphite)
  lip(hull, 1.878, .974, 1.915, .967, silver)
  lip(hull, 1.915, .967, 2.023, .892, steel)
  lip(hull, 2.023, .892, 2.05, .832, graphite)
  lip(hull, 2.05, .832, 2.05, .711, black)
  lip(lights, 2.05, .711, 2.05, .598, cyan)
  lip(hull, 2.05, .598, 2.013, .542, indigo)
  lip(lights, 2.013, .542, 2.013, .456, 0x00acff)
  lights.cap(nozzle.map(([u, v]) => [side * (1 + u * .174), -.08 + v * .123, 2.013]),
    [side, -.08, 2.013], hot, side > 0)
}

function exhaust(group) {
  // Both soft glows and both trails live in a single transparent draw.
  const coords = [], colors = [], indices = []
  function ribbon(side, z, y, halfWidth, height, color, opacity, connect) {
    const v = coords.length / 3
    const c = new THREE.Color(color)
    for (let i = -4; i <= 4; i++) {
      const u = i / 4
      coords.push(side + u * halfWidth, -.08 + y * height, z)
      colors.push(c.r, c.g, c.b, opacity * (1 - u * u) ** 3)
      if (connect && i > -4) {
        const k = v + i + 4
        indices.push(k - 10, k - 1, k, k - 10, k, k - 9)
      }
    }
  }
  for (const s of [-1, 1]) {
    for (let i = -4; i <= 4; i++) {
      const v = i / 4
      ribbon(s, 0, v, .675, .466, 0x00dbff, .49 * (1 - v * v) ** 3, i > -4)
    }
    ribbon(s, 0, 0, .245, 0, cyan, 0, false)
    ribbon(s, .1, 0, .269, 0, 0x72ffff, .94, true)
    ribbon(s, .196, 0, .31, 0, cyan, .907, true)
    ribbon(s, .535, 0, .223, 0, 0x01b7ff, .436, true)
    ribbon(s, 1, 0, .132, 0, 0x258dff, 0, true)
  }
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(coords, 3))
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 4))
  geometry.setIndex(indices)
  const jets = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({
    transparent: true, vertexColors: true, depthWrite: false, blending: THREE.AdditiveBlending,
    toneMapped: false, side: THREE.DoubleSide
  }))
  jets.material.forceSinglePass = true
  jets.name = 'Ion exhaust'
  jets.position.z = 2.058
  group.add(jets)
  return (seconds, speed01, boost = 0) => {
    const throttle = THREE.MathUtils.clamp(speed01, 0, 1)
    const pulse = Math.sin(seconds * 29) * .053 + Math.sin(seconds * 47) * .026
    jets.scale.z = (.138 + throttle * 1.37 + boost * 1.6) * (1 + pulse)
    jets.material.opacity = Math.min(1, .637 + throttle * .34 + pulse + boost * .21)
    jets.material.color.setRGB(1 + boost * 24, 1 + boost * .5, 1)
  }
}

function airframe(comet) {
  const group = new THREE.Group()
  group.name = comet ? 'Comet' : 'Relay'
  const hull = meshBuilder(), lights = meshBuilder()
  fuselage(hull, lights)
  cockpit(group, hull)
  for (const side of [-1, 1]) nacelle(hull, lights, side, comet)
  const shell = hull.finish(group, 'Ceramic fairings', new THREE.MeshPhongMaterial({
    vertexColors: true, specular: 0x243655, shininess: 38
  }))
  lights.finish(group, 'Running lights', new THREE.MeshBasicMaterial({
    vertexColors: true, toneMapped: false
  }))
  group.userData.setSkin = hull.paintHull(shell)
  return group
}

export function makeCraft() {
  const group = new THREE.Group()
  group.name = 'Sky Relay'
  const relay = airframe(false)
  group.add(relay,deckMark())
  group.userData.update = exhaust(group)
  // Allocate the second mesh only for pilots who equip the ship.
  let comet
  group.userData.setSkin = skin => {
    if (skin === 'comet' && !comet) {
      comet = airframe(true)
      comet.userData.setSkin('comet')
      group.add(comet)
    }
    relay.visible = skin !== 'comet'
    if (comet) comet.visible = !relay.visible
    if (relay.visible) relay.userData.setSkin(skin)
  }
  group.userData.update(0, 0)
  return group
}
