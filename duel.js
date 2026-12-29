// Native pixel cels. Local origin at the feet. The lead foot stays planted
// through contact. The heel rolls off as the hips follow the shoulders.
Object.assign(pal, {
  N: '#311d20',
  M: '#76523a',
  S: '#506665',
  V: '#a3e9cb',
  P: '#b07cdd',
  T: '#eeb85f',
})
const feetArt = [
  '.....KKKKKKKK...../.....KKKKKKKK...../....NNNNKKKKK...../....NNNN.KKKKK..../....NNN..KKKKK..../...NNNN...KKKK..../...NNN.....KKK..../...NNN.....KKK..../...HHH.....HHH..../...HHH.....HHH..../...HHHH....HHHH.../...HHHHH....HHHHH..',
  '....KKKKKKKK....../....KKKKKKKKK...../...NNNNNKKKKKKK..../...NNNN..KKKKKK.../..NNNN....KKKKK.../..NNN......KKKK.../..NNN......KKK..../..HHH......HHH..../..HHH......HHH..../..HHHH.....HHHH.../..HHHHH....HHHHH..',
  '.....KKKKKKKK...../....NNKKKKKKKK..../...NNNNNKKKKKKKK../..NNNN....KKKKKK../.NNNN.......KKK.../.NNN........KKK.../.HHH........HHH.../.HHH........HHH.../.HHHH.......HHHH../.HHHH.......HHHHH.',
  '.......KKKKKKKK.../.....NNNKKKKKKKK../....NNNNNKKKKKKKK./...NNNN.....KKKKK./..NNNN.......KKK../.NNNN........KKK../.HHH.........HHH../HHH..........HHH../HH...........HHHH./.............HHHHH',
  '......KKKKKKKK..../.....NKKKKKKKKK.../....NNNN..KKKKK.../...NNNN....KKKK.../...NNN......KKK.../..NNNN......KKK.../..NNN.......KKK.../..HHH.......HHH.../..HHH.......HHH.../.HHH........HHHH../.HH.........HHHHH.',
]
const tunics = [
  '..HHHHHHH../.HHHHHHHHH./HHKKKKKKKHH/.KKKKKKKKK./.KKKKKKKKK./..KKKKKKK../..KKKKKKK../..KKKKKKK../..KKKKKKK../..KKKKKKK../..HHHHHHH../..KKKKKKK..',
  'HHHHHHH..../HHHHHHHHH../HKKKKKKKHH./KKKKKKKKKH./.KKKKKKKK../.KKKKKKKK../..KKKKKKK../..KKKKKKK../..KKKKKKKK./...KKKKKKK./...HHHHHHH./...KKKKKKK.',
  '...HHHHHHHH/..HHHHHHHHH/.HHKKKKKKKH/.HKKKKKKKK./.KKKKKKKKK./.KKKKKKKK../.KKKKKKKK../.KKKKKKKK../KKKKKKKK.../KKKKKKKK.../HHHHHHHH.../KKKKKKKK...',
  '..HHHHHHHH./.HHHHHHHHHH/HHHKKKKKKHH/.HKKKKKKKK./.KKKKKKKKK./.KKKKKKKKK./.NKKKKKKK../.NNKKKKKK../.NNKKKKKK../.NNKKKKKK../.HHHHHHHH../.NKKKKKKK..',
]
const shields = [
  '..JJJ../.JIIJJ./JIIIIJJ/IIIIIJJ/IIIIIJJ/IIIIIJJ/IIIIIJJ/IIIIIJJ/IIIIIJJ/IIIIIJJ/IIIIIJJ/IIIIIJ./IIIIJJ./IIIJJ../..JJ...',
  '.JJ./.IJJ/IIJJ/IIJJ/IIJJ/IIJJ/IIJJ/IIJJ/IIJJ/IIJJ/IIJJ/IIJJ/IIJ./IJ../J...',
  '...JJJJJ.../.JJIIIIIJJ./JJIIIIIIIJJ/JIIIIIIIIIJ/JIIIIIIIIIJ/JIIIIIIIIIJ/JIIIIIIIIIJ/JIIIIIIIIIJ/JIIIIIIIIIJ/JIIIIIIIIIJ/JIIIIIIIIIJ/.JIIIIIIIJ./.JJIIIIIJJ./..JJIIIJJ../....JJJ....',
  '..JJJ../.JJIIJ./JJIIIIJ/JJIIIII/JJIIIII/JJIIIII/JJIIIII/JJIIIII/JJIIIII/JJIIIII/JJIIIII/.JIIIII/.JJIIII/..JJIII/...JJ..',
]
// Frame, stance, trunk, sword wrist x/y, blade degrees, off hand x/y, shield.
// Angles are unwrapped so the follow-through takes the intended route.
const guardKey = [0, 0, 0, -3, -14, -198, 8, -18, 0]
const returnKey = [31, ...guardKey.slice(1)]
const cuts = [
  [
    guardKey,
    [4, 1, 1, -8, -18, -187, 7, -19, 0],
    [8, 2, 1, -7, -24, -158, 6, -20, 2],
    [10, 2, 0, 1, -29, -102, 3, -20, 1],
    [12, 3, 2, 12, -20, -4, -5, -19, 3],
    [15, 3, 2, 11, -16, 45, -5, -17, 3],
    [19, 3, 2, 8, -13, 76, -4, -16, 3],
    [24, 4, 0, 1, -13, 139, 4, -17, 1],
    returnKey,
  ],
  [
    guardKey.map((v, i) => (i === 5 ? 162 : v)),
    [5, 1, 1, -6, -13, 143, 8, -21, 2],
    [8, 2, 1, -2, -12, 99, 7, -21, 1],
    [10, 2, 0, 6, -13, 57, 2, -19, 1],
    [12, 3, 2, 12, -18, 0, -4, -17, 3],
    [16, 3, 2, 9, -26, -67, -5, -18, 3],
    [20, 4, 0, 2, -28, -99, -3, -17, 1],
    [25, 1, 0, -7, -23, -152, 6, -18, 0],
    returnKey,
  ],
  [
    guardKey,
    [4, 1, 1, -8, -19, -190, 7, -18, 2],
    [8, 2, 3, -6, -24, -148, 4, -20, 1],
    [10, 2, 3, 4, -26, -91, -5, -17, 3],
    [12, 3, 2, 12, -19, 0, -6, -17, 3],
    [16, 3, 2, 7, -12, 77, -4, -21, 1],
    [19, 2, 3, -7, -17, 155, 6, -21, 2],
    [23, 1, 3, -8, -21, 202, 8, -19, 0],
    returnKey.map((v, i) => (i === 5 ? 162 : v)),
  ],
  [
    guardKey,
    [4, 1, 1, -7, -24, -130, 7, -17, 2],
    [8, 2, 0, 0, -30, -104, 5, -17, 1],
    [10, 2, 2, 7, -26, -68, -3, -17, 3],
    [12, 3, 2, 12, -20, -5, -5, -18, 3],
    [15, 3, 2, 10, -13, 64, -5, -20, 3],
    [21, 3, 2, 8, -12, 75, -4, -18, 3],
    [26, 4, 0, 0, -13, 142, 6, -18, 1],
    returnKey,
  ],
  [
    guardKey,
    [5, 2, 1, -8, -17, -185, 7, -18, 2],
    [8, 2, 3, -8, -21, -169, 5, -22, 1],
    [10, 2, 3, 0, -27, -100, -4, -17, 3],
    [12, 3, 2, 12, -19, 0, -6, -18, 3],
    [16, 3, 2, 8, -14, 66, -6, -22, 3],
    [20, 2, 3, -7, -15, 146, 6, -22, 2],
    [24, 1, 3, -7, -23, 212, 7, -19, 0],
    returnKey.map((v, i) => (i === 5 ? 162 : v)),
  ],
]
const hammerKeys = [
  [0, 0, 0, -3, -15, -118],
  [5, 1, 1, -4, -22, -140],
  [10, 2, 1, -1, -27, -128],
  [13, 2, 0, 5, -28, -87],
  [15, 3, 2, 11, -22, -25],
  [16, 3, 2, 11, -17, 34],
  [19, 3, 2, 10, -16, 36],
  [23, 3, 2, 9, -16, 34],
  [27, 4, 0, 7, -19, -32],
  [31, 0, 0, -3, -15, -118],
]
const bowKeys = [
  [0, 0, 0, 2, -16, 0],
  [4, 1, 0, 5, -21, 0],
  [9, 2, 1, -2, -22, 0],
  [13, 2, 1, -4, -22, 0],
  [14, 2, 0, -5, -22, 0],
  [18, 4, 0, -7, -21, 0],
  [24, 4, 0, -2, -17, 0],
  [31, 0, 0, 2, -16, 0],
]
const contactFrame = [12, 14, 16, 12]
function sampleKeys(keys, j) {
  let n = keys.findIndex((k) => k[0] >= j)
  if (n <= 0) return keys[0]
  let a = keys[n - 1],
    b = keys[n],
    f = (j - a[0]) / (b[0] - a[0])
  return a.map((v, i) =>
    i === 1 || i === 2 || i === 8
      ? f < 0.5
        ? v
        : b[i]
      : Math.round(v + (b[i] - v) * f),
  )
}
const duelBank = new Map()
function duelCel(id, kind, j, tilt = 0) {
  const key = [id, kind, j, tilt].join('/')
  if (duelBank.has(key)) return duelBank.get(key)
  const pose = sprite(
    (B, L, D) => {
      const { round, sin, cos, hypot, PI, abs, min, max } = Math
      const bow = id === 1,
        hammer = id === 2,
        twin = id === 3
      const keys = bow ? bowKeys : hammer ? hammerKeys : cuts[kind]
      let [, leg, body, hx, hy, deg, off, oy, shield] = sampleKeys(keys, j)
      const c = contactFrame[id],
        force = max(0, 1 - abs(j - c) / 9)
      const y = -feetArt[leg].split('/').length - 11,
        x = [0, -1, 0, 2, 1][leg],
        lean = [0, -2, 2, 0][body]
      const back = tilt < 0 && j >= 4 && j < 27,
        front = tilt > 0 && j >= 4 && j < 27
      const axis = (tilt * PI) / 4,
        theta = axis * min(1, force * 1.7)
      let a = (deg * PI) / 180 + theta
      if (hammer && tilt === 2 && j >= 12 && j <= 24) a -= force * 0.55
      const point = (X, Y, angle, len) => [
        X + round(cos(angle) * len),
        Y + round(sin(angle) * len),
      ]
      if (tilt && !bow) {
        let dx = hx - x,
          dy = hy - (y + 2)
        hx = x + round(dx * cos(theta) - dy * sin(theta))
        hy = y + 2 + round(dy * cos(theta) + dx * sin(theta))
        if (!hammer) {
          off = tilt < 0 ? -8 : 8
          oy = y + 5
          shield = tilt < 0 ? 3 : 2
        }
      }
      if (hammer) {
        if (kind === 3 || kind === 4) {
          hx -= round(2 * sin((PI * j) / 16))
          hy -= round(2 * sin((PI * j) / 16))
        }
        ;[off, oy] = point(hx, hy, a, 4)
      }
      if (twin) {
        let stab = max(0, 1 - abs(j - 16) / 6)
        off = round(off * (1 - stab) + (x + 10 * cos(axis)) * stab)
        oy = round(oy * (1 - stab) + (y + 4 + 9 * sin(axis)) * stab)
      }
      if (bow) {
        let pull = min(1, j / 7, (31 - j) / 8)
        if (kind >= 3 && j < c) hx -= round(2 * pull)
        let reach = 6 + round(5 * pull)
        ;[off, oy] = point(0, y + 1, axis, reach)
        ;[hx, hy] = point(0, y + 1, axis, hx)
      }
      function arm(X, Y, U, V, elbow) {
        let dx = U - X,
          dy = V - Y,
          m = max(1, hypot(dx, dy)),
          bend = elbow * min(4, Math.sqrt(max(0, 30 - m * m * 0.25)))
        let ex = round((X + U) / 2 - (dy / m) * bend),
          ey = round((Y + V) / 2 + (dx / m) * bend)
        L(X - 1, Y - 1, ex - 1, ey - 1, linen, 3)
        L(ex - 1, ey - 1, U - 1, V - 1, hide, 3)
        B(U - 1, V - 1, 2, 2, skin)
      }
      function blade(X, Y, angle) {
        const len = twin ? 7 : 11,
          [u, v] = point(X, Y, angle, len)
        let [m, n] = point(X, Y, angle, 1)
        L(m - 1, n - 1, u - 1, v - 1, '#466260', 2)
        L(m, n, u, v, twin ? '#d9b1ff' : jade)
        B(X - 1, Y - 1, 2, 2, skin)
      }
      function other() {
        arm(x + lean + (off < x ? -3 : 3), y + 2, off, oy, 1)
        if (!id) {
          if (shield === 1 && abs(off - x) < 5) off = x + 5
          D(off - [1, 1, 5, 5][shield], oy - 7, shields[shield])
        }
        if (twin) blade(off, oy, axis + max(-0.65, min(0.85, (j - 16) * 0.15)))
      }
      function weaponHand() {
        arm(
          x + lean + (hx > x + 4 ? 3 : -3),
          y + 2,
          hx,
          hy,
          hy < y + 1 ? -1 : 1,
        )
        if (bow) {
          const tip = point(off, oy, axis, 1)
          for (let side of [-1, 1]) {
            let [u, v] = point(...tip, axis + PI / 2, side * 7)
            let [m, n] = point(u, v, axis, -3)
            let [tx, ty] = point(m, n, axis + PI / 2, side * 4)
            let [endX, endY] = point(tx, ty, axis, -3)
            L(...tip, u, v, hide, 2)
            L(u, v, tx, ty, '#bf8747', 2)
            L(tx, ty, endX, endY, gold)
            let origin = j < c ? [hx, hy] : point(off, oy, axis, -4)
            L(endX, endY, ...origin, '#f2dfb5')
          }
          if (j < c) {
            let tip = point(off, oy, axis, 5)
            L(hx, hy, ...tip, boneColor)
            B(tip[0] - 1, tip[1] - 1, 3, 3, '#bceb75')
          }
        } else if (hammer) {
          const [tx, ty] = point(hx, hy, a, 18)
          L(hx - 1, hy - 1, tx - 1, ty - 1, hide, 3)
          L(hx, hy, tx, ty, linen)
          for (let i = -6; i <= 6; i++) {
            const [u, v] = point(tx, ty, a + PI / 2, i)
            L(
              ...point(u, v, a, -4),
              ...point(u, v, a, 4),
              abs(i) > 4 ? '#e7a451' : abs(i) === 4 ? hide : iron,
              2,
            )
          }
          B(tx - 1, ty - 1, 3, 3, gold)
        } else blade(hx, hy, a)
      }
      const boneColor = '#f3dfb5'
      const behind = back || body === 3
      if (!behind && !(twin && j >= 12 && j <= 21)) other()
      if (behind) weaponHand()
      D(-9, y + 11, feetArt[leg])
      D(x - 5, y, tunics[body])
      let head = x + lean + 1
      D(head - 4, y - 8, faces[back || body === 3 ? 1 : front ? 0 : 2])
      D(head - 7, y - 5, 'KKKH/KHKK/KKKK/.KK.')
      for (let i = 1; i <= 9; i++)
        B(
          head - 5 - i,
          y -
            4 +
            round(
              i * (0.27 - force * 0.4) + sin(i * 0.55 - j * 0.36) * i * 0.23,
            ),
          1,
          2,
          i < 3 ? hide : ink,
        )
      if (!behind) weaponHand()
      if (behind || (twin && j >= 12 && j <= 21)) other()
    },
    96,
    96,
    60,
  )
  duelBank.set(key, pose)
  return pose
}
// A narrow, solid leading edge and one fading body, rasterized once per pose.
const edgeBank = new Map()
function edgeCanvas(id, j, spin, reverse, radius, direction) {
  const key = [id, j, spin, reverse, radius, direction].join('/')
  if (edgeBank.has(key)) return edgeBank.get(key)
  let size = 2 * radius + 6,
    c = document.createElement('canvas')
  c.width = c.height = size
  let g = c.getContext('2d')
  g.translate(size / 2, size / 2)
  let span = spin ? tau : 2.94,
    lead = min(1, (j - 8) / 8),
    tail = max(0, (j - 12) / 10)
  let col = id === 3 ? '#c696f0' : jade
  for (let i = 0; i <= 400; i++) {
    let u = tail + ((lead - tail) * i) / 400
    let a = direction + (u - 0.5) * span * (reverse ? -1 : 1)
    let width = round((id === 3 ? 5 : 10) * sin((i * PI) / 400) * (1 - tail))
    let r = radius - (spin ? 0 : round(9 * (u - 0.5) ** 2 * 4))
    for (let k = 0; k < width; k++) {
      g.fillStyle =
        k === 0 && i > 220 ? (id === 3 ? '#efd0f8' : '#97e7ce') : col
      g.fillRect(round((r - k) * cos(a)), round((r - k) * sin(a)), 1, 1)
    }
  }
  if (edgeBank.size > 220) edgeBank.clear()
  edgeBank.set(key, c)
  return c
}
function drawDuel(j, A, showEdge = true) {
  const flip = cos(A) < -0.001,
    tilt = round((atan2(sin(A), abs(cos(A))) * 4) / PI)
  const kind = p.ult ? 4 : p.heavy ? 3 : p.combo
  const cel = duelCel(weapon, kind, j, tilt)
  ctx.save()
  ctx.translate(round(p.x), round(p.y))
  if (flip) ctx.scale(-1, 1)
  if (showEdge && (weapon === 0 || weapon === 3) && j > 8 && j < 22) {
    let radius = p.range - (p.ult ? 9 : 3)
    let arc = edgeCanvas(weapon, j, p.spin, kind === 1, radius, (tilt * PI) / 4)
    ctx.globalAlpha = j > 16 ? (22 - j) / 6 : 0.94
    ctx.drawImage(arc, -arc.width / 2, -arc.height / 2 - 16)
    ctx.globalAlpha = 1
  }
  if (p.flash > 0 && sin(time * 36) > 0) ctx.filter = 'brightness(2)'
  ctx.drawImage(cel, -48, -60)
  ctx.restore()
}
function duelSheet(id) {
  const sheet = document.createElement('canvas')
  sheet.width = 32 * 80
  sheet.height = 5 * 80
  const g = sheet.getContext('2d')
  for (let i = 0; i < 5; i++)
    for (let j = 0; j < 32; j++)
      g.drawImage(duelCel(id, i, j), 8, 0, 80, 80, j * 80, i * 80, 80, 80)
  return sheet.toDataURL()
}
