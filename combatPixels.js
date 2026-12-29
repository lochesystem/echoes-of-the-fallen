// Local pixel atlas. All polygons, rays and accents resolve onto a 1px grid.
// A separate strip per weapon, plus the shared contact and discharge strips.
const inks = [
  ['#123264', '#167aa9', '#20dacf', '#9cfff4', '#fbfff1'],
  ['#173c44', '#318855', '#8ce839', '#efff77', '#ffffe8'],
  ['#5c2345', '#c34331', '#ff8d29', '#ffda61', '#fff9ce'],
  ['#38205d', '#8638d6', '#e465ff', '#ffbaf3', '#fffaff'],
]
const pixelBank = new Map()
function inkFrame(id, f, variant = 0) {
  const key = id * 1000 + variant * 20 + f
  if (pixelBank.has(key)) return pixelBank.get(key)
  const size = 128,
    q = document.createElement('canvas')
  q.width = q.height = size
  const h = q.getContext('2d'),
    C = inks[id < 4 ? id : variant % 4]
  h.translate(64, 64)
  const px = (x, y, n, s = 1) => {
    h.fillStyle = typeof n === 'string' ? n : C[n]
    h.fillRect(round(x) - Math.floor(s / 2), round(y) - Math.floor(s / 2), s, s)
  }
  function stroke(x, y, X, Y, n, s = 1) {
    let l = max(1, Math.ceil(max(abs(X - x), abs(Y - y))))
    for (let i = 0; i <= l; i++)
      px(x + ((X - x) * i) / l, y + ((Y - y) * i) / l, n, s)
  }
  function star(x, y, r) {
    r = round(r)
    if (r < 1) return
    stroke(x - r, y, x + r, y, 2)
    stroke(x, y - r - 1, x, y + r + 1, 3)
    if (r > 2) {
      px(x, y, 3, 3)
      stroke(x - r * 0.7, y, x + r * 0.7, y, 4)
      stroke(x, y - r * 0.8, x, y + r * 0.8, 4)
    }
    px(x, y, 4)
  }
  function shard(x, y, a, len, width, n) {
    for (let i = 0; i < len; i++) {
      let k = i / len
      px(
        x + i * cos(a),
        y + i * sin(a),
        i < len * 0.65 ? n : min(4, n + 1),
        max(1, round(width * (1 - abs(k - 0.44) * 1.72))),
      )
    }
  }
  let z = f / 11
  if (id === 0 || id === 3) {
    // Three independent cutting edges. Width swells on contact and breaks up at the tip.
    let twin = id === 3,
      spin = variant === 2
    for (let band of twin ? [1, 0] : [0]) {
      let frame = f - band
      if (frame < 0) continue
      let end = [0.09, 0.3, 0.57, 0.81, 0.96, 1, 1, 1, 1, 1, 1, 1][frame],
        begin = [0, 0, 0, 0.02, 0.07, 0.14, 0.24, 0.4, 0.56, 0.7, 0.82, 0.95][
          frame
        ]
      let span = spin ? 5.95 : twin ? 2.3 : 2.97
      function point(u, r) {
        let a = (u - 0.5) * span * (band ? -1 : 1) + (band ? 0.19 : 0)
        return [cos(a) * r, sin(a) * r * (spin ? 0.86 : 1) + (band ? 5 : -2)]
      }
      for (let l = 2; l >= 0; l--) {
        for (let i = 0; i <= 230; i++) {
          let m = i / 230,
            u = begin + (end - begin) * m
          if (
            (l === 2 && (m < 0.3 || m > 0.77 || (m > 0.49 && m < 0.58))) ||
            (l === 1 && (m < 0.1 || m > 0.91 || (m > 0.3 && m < 0.41)))
          )
            continue
          let thick =
            (twin ? 6 : 10) *
            Math.pow(sin(m * PI), 0.72) *
            (0.32 + 1.12 * m) *
            (1 - z * z) *
            (l ? 0.29 : 1)
          let r =
            46 - 10 * band - (1 - m) ** 2 * 13 - l * 7 + sin(u * 14 + l) * l
          if (thick < 0.6) continue
          let [x, y] = point(u, r),
            [X, Y] = point(u, r - thick)
          stroke(x, y, X, Y, l ? 2 : 1)
          if (!l) {
            let [U, V] = point(u, r - thick * 0.68)
            stroke(x, y, U, V, 2)
            let [M, N] = point(u, r - thick * 0.39)
            stroke(x, y, M, N, 3)
            px(x, y, m > 0.28 ? 4 : 3)
          }
        }
      }
      if (f < 6) star(...point(end, 46 - 10 * band), [1, 3, 5, 4, 3, 1][f])
      for (let j = 0; j < 23; j++) {
        let u = (j * 0.471) % 1
        if (u > end || u < begin - 0.1) continue
        let [x, y] = point(u, 34 + (j % 5) * 3 + z * 11)
        if (j % 4 === 0) star(x, y, 2 - z * 2)
        else shard(x, y, (u - 0.5) * span + 1.3, 4 - z * 3, 2, 2 + (j % 2))
      }
    }
  } else if (id === 1) {
    // Recurve bow release, unfurling leaves of light
    for (let m of [-1, 1]) {
      let x0 = 6,
        y0 = 0
      for (let j = 1; j <= 18; j++) {
        let X = 6 - round(j * j * 0.029) + max(0, j - 15) * 2,
          Y = m * j
        stroke(x0, y0, X, Y, 0, 4)
        stroke(x0, y0, X, Y, j > 14 ? 3 : 1, 2)
        px(X + 1, Y, 3)
        x0 = X
        y0 = Y
      }
      stroke(x0, y0, [-10, -12, -11, 1, 4, 3, 1, 0, 1, 2, 2, 2][f], 0, 3)
      for (let i = 0; i < 4; i++)
        shard(
          6 + i * 3 + z * 12,
          m * (6 + i * 2 + z * 5),
          m * (0.45 + 0.18 * i),
          7 * (1 - z),
          3,
          2,
        )
    }
    star(8, 0, [1, 2, 4, 7, 5, 4, 2, 1, 0, 0, 0, 0][f])
  } else if (id === 2) {
    // Ember faults and fragments
    let radius = 5 + 42 * (1 - (1 - z) ** 3)
    for (let i = 0; i < 11; i++) {
      let dir = i * 2.4,
        x = 0,
        y = 0
      for (let j = 1; j < 6; j++) {
        let a = dir + 0.12 * (j % 2 ? 1 : -1),
          r = ((radius * j) / 5) * (0.68 + (i % 4) * 0.1)
        let X = cos(a) * r,
          Y = sin(a) * r * 0.75
        if (f < 10) {
          stroke(x, y, X, Y, 0, 3)
          stroke(x, y - 1, X, Y - 1, f < 6 ? 3 : 1)
        }
        x = X
        y = Y
      }
      if (f < 9) shard(x, y, dir, 5 - z * 4, 3, 2)
    }
    for (let j = 0; j < 370; j++) {
      let a = (j * tau) / 370,
        r = radius + sin(17 * a) * 1.7
      if (sin(a * 13) + sin(a * 5) < z * 2 - 1.6) continue
      px(r * cos(a), r * sin(a) * 0.75, 1, 4)
      px(r * cos(a), r * sin(a) * 0.75 - 2, f < 6 ? 3 : 2, 2)
    }
    for (let i = 0; i < 21; i++) {
      let a = i * 2.4,
        r = radius * (0.44 + (i % 6) * 0.125)
      let x = r * cos(a),
        y = r * sin(a) * 0.75 - 4 * z * (1 - z) * (8 + (i % 4) * 5)
      if (i % 3 === 0) star(x, y, 3 - 3 * z)
      else if (f < 10) {
        px(x, y, 0, 4)
        px(x, y - 1, 1, 3)
        px(x - 1, y - 2, 3, 2)
      }
    }
    star(0, 0, 10 - f * 1.6)
  } else if (id === 4) {
    for (let i = 0; i < 12; i++) {
      let a = i * 2.4 + 0.2,
        r = z * (11 + (i % 4) * 3)
      shard(
        cos(a) * r,
        sin(a) * r,
        a,
        (1 - z) * (i % 3 ? 8 : 17),
        i % 3 ? 2 : 4,
        i % 2 ? 2 : 3,
      )
    }
    star(0, 0, 8 - f * 1.5)
  } else if (id === 5) {
    for (let m of [-1, 1]) {
      for (let j = 0; j < 26; j++)
        px(
          -j,
          m * round(j * 0.16 * sin(j * 0.24 + f * 0.65)),
          j < 14 ? 2 : 1,
          j < 7 ? 3 : 1,
        )
      stroke(-9, 0, -14, m * 4, 2, 2)
      stroke(-7, m * 4, 2, 0, 3, 2)
    }
    stroke(-20, 0, 2, 0, 4)
    star(0, 0, 2 + (f % 3))
  } else if (id === 6) {
    for (let j = 0; j < 32; j++) {
      let ang = j * 2.4,
        d = 12 + sin(j * 3) * 3 + z * 17
      shard(cos(ang) * d, sin(ang) * d, ang + 1.3, 6 - 4 * z, 3, 2)
    }
    star(0, 0, 7 - f)
  }
  pixelBank.set(key, q)
  return q
}
function printCel(
  id,
  f,
  x,
  y,
  angle = 0,
  scale = 1,
  variant = 0,
  mirror = false,
) {
  let cel = inkFrame(id, clamp(Math.floor(f), 0, 11), variant)
  ctx.save()
  ctx.translate(round(x), round(y))
  ctx.rotate(angle)
  ctx.scale(scale, mirror ? -scale : scale)
  ctx.drawImage(cel, -64, -64)
  ctx.restore()
}
function effectSheet() {
  const c = document.createElement('canvas')
  c.width = 1536
  c.height = 128 * 10
  let h = c.getContext('2d')
  ;[
    [0, 0],
    [0, 2],
    [1, 0],
    [2, 0],
    [3, 0],
    [5, 1],
    [4, 0],
    [4, 1],
    [4, 2],
    [4, 3],
  ].forEach(([id, v], i) => {
    for (let j = 0; j < 12; j++)
      h.drawImage(inkFrame(id, j, v), 128 * j, i * 128)
  })
  return c.toDataURL()
}
// Equipment silhouettes, sampled on the same grid as the character.
const armsPixels = [
  '......g/.....gg/.....ogk..................wwwwwwwww/gkkkkggkwwwwwwwwwwwwwwwwwwwaaaaaak/owgogowgaaaaaaaaaaaaaaaaaatttttbk/gkkkkggkttttttttttttttttttttbbk/.....ogkbbbbbbbbbbbbbbbbbbbbkk/.....gg/......g',
  '',
  '...................kkgggggggkk/..................kogwgggggggok/..................krrcooooocrrk/..................kbbbgggggbbbk/...................kbvkgogkvbk/...................kbggkkkggbk/...................kggkogokggk/ogkkkkkkkkkkkkkkkkkkgkogwgokgk/gwoorrgrrgrrgrrggggggkgwwwgkgk/ogkkkkkkkkkkkkkkkkkkgkogwgokgk/...................kggkogokggk/...................kbggkkkggbk/...................kbvkgogkvbk/..................kbbbgggggbbbk/..................krrcooooocrrk/..................kogwgggggggok/...................kkgggggggkk',
  '......g............ww/.....ggk........wwak./gggggggwwwwwwwwaak.../okvkvggsssssssbbk..../.....ggkkkkkkk......./......g..............',
].map((rows) =>
  sprite((B, L, D) => D(-2, -Math.floor(rows.split('/').length / 2), rows)),
)
function armCel(id, x, y, a) {
  ctx.save()
  ctx.translate(round(x), round(y))
  ctx.rotate(a)
  ctx.drawImage(armsPixels[id], -32, -62)
  ctx.restore()
}
function wield(f, x, y, A) {
  const j = min(11, Math.floor(f * 12)),
    dir = p.combo === 1 ? -1 : 1
  if (weapon === 1) {
    printCel(1, j, x + cos(A) * 7, y + sin(A) * 7, A)
    return
  }
  const phase = [
    -0.52, -0.29, 0.07, 0.31, 0.46, 0.51, 0.52, 0.52, 0.5, 0.45, 0.39, 0.34,
  ][j]
  const angle =
    A +
    phase * dir * (p.spin && weapon !== 2 ? 5.95 : weapon === 3 ? 2.3 : 2.97)
  if (weapon === 2) {
    let a =
      A +
      [-1.8, -1.95, -1.6, -0.75, -0.1, 0, 0, 0.1, 0.16, 0.27, 0.42, 0.54][j] *
        (cos(A) < 0 ? -1 : 1)
    armCel(2, x + cos(a) * 5, y + sin(a) * 5, a)
  } else {
    printCel(weapon, j, x, y, A, p.range / 46, p.spin ? 2 : 0, dir < 0)
    armCel(weapon, x + cos(angle) * 6, y + sin(angle) * 6, angle)
    if (weapon === 3) armCel(3, x + cos(A) * 5, y + 5, A - (angle - A))
  }
}
function burst(x, y, id, variant, scale = 1, duration = 0.19) {
  fx.push({ x, y, dx: 0, dy: 0, life: duration, duration, id, variant, scale })
}
