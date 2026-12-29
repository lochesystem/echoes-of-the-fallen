// Local pixel coordinates, x=0 centered, y=0 ground.
function sprite(draw, w = 64, h = 64, anchor = h - 2) {
  let c = document.createElement('canvas')
  c.width = w
  c.height = h
  let g = c.getContext('2d')
  g.translate(w / 2, anchor)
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
function sheet(start = 0, n = 4) {
  let z = document.createElement('canvas')
  z.width = 1536
  z.height = n * 256
  let h = z.getContext('2d')
  h.imageSmoothingEnabled = false
  for (let i = 0; i < n; i++)
    for (let j = 0; j < 8; j++)
      h.drawImage(
        i < 3 ? strides[i][4 * j] : rests[0][4 * j],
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
function actionSheet() {
  const rows = [
    ...Array.from({ length: 5 }, (_, i) =>
      Array.from({ length: 32 }, (_, j) => duelCel(0, i, j)),
    ),
    dashFrames,
    downFrames,
  ]
  const c = document.createElement('canvas')
  c.width = 1536
  c.height = rows.length * 256
  const h = c.getContext('2d')
  h.imageSmoothingEnabled = false
  rows.forEach((row, i) =>
    row
      .filter((_, q) => row.length === 8 || q % 4 === 0)
      .forEach((im, j) =>
        im.width === 96
          ? h.drawImage(im, 24, 12, 48, 52, j * 192, i * 256 + 48, 192, 208)
          : h.drawImage(im, 16, 22, 32, 40, j * 192, i * 256, 192, 240),
      ),
  )
  return c.toDataURL()
}
