// Local pixel coordinates, x=0 centered, y=0 ground.
function sprite(draw, w = 64, h = 64) {
  let c = document.createElement('canvas')
  c.width = w
  c.height = h
  let g = c.getContext('2d')
  g.translate(w / 2, h - 2)
  let box = (x, y, a, b, k) => {
    g.fillStyle = k
    g.fillRect(Math.round(x), Math.round(y), a, b)
  }
  function line(x, y, u, v, k, s = 1) {
    let n = Math.max(1, Math.abs(x - u), Math.abs(y - v))
    for (let j = 0; j <= n; j++)
      box(x + ((u - x) * j) / n, y + ((v - y) * j) / n, s, s, k)
  }
  function stamp(x, y, rows) {
    rows.split('/').forEach((r, i) =>
      [...r].forEach((k, j) => {
        if (pal[k]) box(x + j, y + i, 1, 1, pal[k])
      }),
    )
  }
  draw(box, line, stamp)
  return c
}
const pal = {
  k: '#101326',
  v: '#352545',
  b: '#395073',
  s: '#6697a4',
  a: '#a8ddd4',
  w: '#f8ffe3',
  t: '#22ffe1',
  r: '#9f2444',
  c: '#ed3949',
  o: '#ff8154',
  g: '#ffd580',
  j: '#228775',
  l: '#96e859',
}
const { k, v, b, s, a, w, t, r, c: cor, o, g: gold } = pal
function hero(row, f, pose = 0) {
  return sprite((B, L, D) => {
    let side = row === 2 || row === 7,
      back = row === 1 || row === 6,
      idle = row === 3 || row >= 6,
      act = row === 4 || row === 5,
      step = idle
        ? 0
        : act
          ? [0, -1, 1, 3, 4, 3, 2, 0][f]
          : [3, 2, 0, -2, -3, -2, 0, 2][f],
      lift = idle ? 0 : act ? 0 : [0, 1, 2, 1, 0, 0, 0, 0][f],
      breath = idle && f >= 2 && f <= 5 ? -1 : 0,
      x = act ? [0, -2, -1, 3, 5, 4, 2, 0][f] : 0,
      y = act ? [0, 1, 2, 0, 2, 2, 1, 0][f] : breath,
      wave = [0, 1, 1, 0, -1, -2, -1, 0][f]
    if (row === 4) {
      const offsets = [
        [0, -2, -1, 3, 5, 4, 2, 0],
        [0, 0, 3, 5, 4, 2, 1, 0],
        [-2, -3, -1, 2, 4, 2, 0, 0],
        [-2, 0, 4, 5, 3, 0, -1, 0],
        [-2, -2, -2, 0, 5, 6, 4, 0],
      ]
      x = offsets[pose][f]
      y = [
        [0, 1, 2, 0, 2, 2, 1, 0],
        [2, 2, 1, 0, -1, 0, 0, 0],
        [0, 1, 2, 1, 0, 1, 2, 1],
        [0, 1, 0, -1, 0, 1, 2, 0],
        [1, 2, 3, 3, 0, 2, 2, 1],
      ][pose][f]
    }
    if (row === 5) {
      x = [0, -1, 1, 4, 6, 6, 4, 2][f]
      y = 3
    }
    function boot(d) {
      let X = (side || act ? step * d : d * 2) - 1,
        Y = -(d === 1 ? lift : idle || act ? 0 : [0, 0, 0, 0, 0, 1, 2, 1][f])
      L(x + d - 1, -8, X, Y - 3, k, 3)
      D(
        X - 1,
        Y - 4,
        d === 1 ? 'kbbk./ksbk./kvvkk/kkkkk' : 'kvvk./kbvk./kkvkk/kkkkk',
      )
    }
    boot(-1)
    boot(1)
    if (!back)
      D(
        x - 7,
        y - 16,
        '..krrrrrrrrk../.krrcccrrvvrk./.krcccrrrvvrk./.kcccrrrrvvrk./krccrrrvvvrrk./kcrrrrvvvvrrrk/krvrvvvvvvvrck/kvvk..vv..krck/k..........kk.',
      )
    D(
      x - 5,
      y - 15,
      '..kkkkkk../.kbbbsbbk./kssbbvbbbk/ksbbvvvbvk/kbbvvvbbvk/.kgggggrk./.kvvbvbvk./.kvvkvvvk./..kk.kkk..',
    )
    for (let d of [-1, 1]) {
      let X =
          x + (side ? -step * d : 5 * d) + (act ? (d > 0 ? step + 2 : -2) : 0),
        Y = y - 10 + (side ? 0 : Math.round((step * d) / 2))
      if (act) {
        X = clampPose(X, -12, 13)
        Y += d * (pose === 1 ? 1 : -1) * [4, 5, 3, 0, -2, -3, -1, 0][f]
      }
      L(x + d * 3 - 1, y - 14, X - 1, Y, k, 3)
      D(X - 1, Y - 2, 'sbb/bvv/ggb/kvk/kkk')
    }
    if (back)
      D(
        x - 6,
        y - 15,
        '..rrrrrrrr../.rocccccccr./.rccrrrcccr./.rcrktkrccr./.rcktwtkccr./.rcrktkrccr./rrccrrrcccrr/rcccccccrrrr/rccrrrrrrvrr/rrocrrvvvrcr/rvrrvv..vror/r..r......rr',
      )
    let X = x + (side ? 1 : 0)
    D(
      X - 7,
      y - 26,
      '...kk..kkk..../..kawkkwwak.k./.kswwwwwwwaak./kawwaawawaaask/.kaaasaaaasbk./kassbssasbbssk/ksbkkkbskkkbk./.kbkkkbbkkkbk./.kbkkkkkkkkbk./..kkkkkkkkkk../...kvvvvvvk...',
    )
    if (row === 4 && pose === 2 && f >= 2 && f <= 4)
      D(
        X - 6,
        y - 21,
        'aasaaaaaasbb/sssaassaassb/bbssasssssbb/.bbbbssbbbk./..kbbbbbbk..',
      )
    if (side) D(X - 7, y - 20, 'ksssbbs/basbbbk/kbsbbkk/.kbbbk./..kkk..')
    if (back)
      D(
        X - 6,
        y - 21,
        'aasaaaaaasbb/sssaassaassb/bbssasssssbb/.bbbbssbbbk./..kbbbbbbk..',
      )
    else if (
      !(idle && f === 6) &&
      !(row === 4 && pose === 2 && f >= 2 && f <= 4)
    ) {
      B(X + (side ? 4 : -4), y - 18, 2, 2, t)
      if (!side) B(X + 2, y - 18, 2, 2, t)
    }
    for (let i = 0; i < (side || act ? 13 : 11); i++) {
      let h = y - 15 + Math.round(Math.sin(i * 0.35 - f * 0.8) * 1.5 + i * 0.16)
      B(x - 4 - i, h, 1, 3, r)
      B(x - 4 - i, h, 1, 1, cor)
    }
    D(x - 6, y - 16, 'krooccccccrk/.rccccccrrr./..rrrrogrr../....rrrk....')
    if (back) B(x - 1, y - 11, 2, 2, f === 2 || f === 3 ? w : t)
    if (!idle && wave < 0) B(x - 6, y - 7, 2, 1, o)
  })
}
function clampPose(x, m, n) {
  return Math.max(m, Math.min(x, n))
}
const combos = Array.from({ length: 5 }, (_, i) =>
  Array.from({ length: 8 }, (_, j) => hero(4, j, i)),
)
const frames = Array.from({ length: 8 }, (_, i) =>
  Array.from({ length: 8 }, (_, j) => hero(i, j)),
)
function sheet(start = 0, n = 4) {
  let z = document.createElement('canvas')
  z.width = 1536
  z.height = n * 256
  let h = z.getContext('2d')
  h.imageSmoothingEnabled = false
  for (let i = 0; i < n; i++)
    for (let j = 0; j < 8; j++)
      h.drawImage(
        i < 3 ? strides[i][2 * j] : rests[0][j],
        16,
        22,
        32,
        40,
        j * 192,
        i * 256,
        192,
        240,
      )
  return z.toDataURL()
}
const downFrames = Array.from({ length: 8 }, (_, f) =>
  sprite((B, L, D) => {
    const h = [24, 23, 21, 19, 16, 14, 12, 10][f],
      dx = [0, -1, 0, 2, 4, 5, 7, 8][f]
    D(
      -6,
      -6,
      'kkbkk..kkbkk/kssbk..kssbk/kbvvk..kvvbk/kvvvk..kvvvk/kkkkk..kkkkk',
    )
    for (let i = 0; i < 11 + f; i++)
      L(dx - 5, -h + 10, -6 - f + i, -2 - (i % 2), i % 3 === 0 ? cor : r, 2)
    D(
      dx - 6,
      -h,
      '...kwwaak.../.kawwwaawaak/kawaawaaasak/kassasssssbb/ksbbbssbbbkk/kkbkkkbkkkbk/.kbkkkkkkkbk/..kvvvvvvvk./..rocccccr../.rccrrrrrrr.',
    )
  }),
)
function actionSheet() {
  const rows = [...combos, frames[5], downFrames]
  const c = document.createElement('canvas')
  c.width = 1536
  c.height = rows.length * 256
  const h = c.getContext('2d')
  h.imageSmoothingEnabled = false
  rows.forEach((row, i) =>
    row.forEach((im, j) =>
      h.drawImage(im, 16, 22, 32, 40, j * 192, i * 256, 192, 240),
    ),
  )
  return c.toDataURL()
}
