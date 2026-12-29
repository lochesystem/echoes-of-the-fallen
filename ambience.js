// Coordinates match the pools, falls, wall lamps and tree canopies in each room.
const lightsAt = [
  [
    [101, 37],
    [171, 50],
    [308, 50],
    [379, 37],
    [17, 130],
    [464, 130],
  ],
  [
    [143, 43],
    [337, 43],
    [34, 96],
    [446, 96],
  ],
  [
    [85, 60],
    [201, 61],
    [275, 61],
    [394, 60],
    [41, 186],
    [439, 186],
  ],
  [],
  [
    [188, 50],
    [292, 50],
    [64, 84],
    [412, 84],
  ],
  [
    [170, 49],
    [310, 49],
    [14, 139],
    [467, 139],
  ],
]
function waterDrop(x, y, w, h, n) {
  const t = time * 51 + n * 7
  for (let j = 0; j < 14; j++) {
    let u = (j * 39 + t * (1 + (j % 3) * 0.2)) % h,
      dx = x + ((j * 17 + n) % w)
    rect(dx, y + u, 1, min(h - u, 3 + (j % 5)), '#95ffff77')
  }
  for (let j = 0; j < 6; j++) {
    let f = (time * 1.65 + j * 0.267) % 1,
      r = round(2 + f * 6),
      dx = x + ((j * 13) % w)
    ctx.globalAlpha = 1 - f
    rect(dx - r, y + h + f * 4, r * 2, 1, '#bbfff5')
    rect(dx + (j % 2 ? 1 : -1) * r, y + h - 14 * f * (1 - f), 2, 1, '#e4ffff')
  }
  ctx.globalAlpha = 1
}
function atmosphere(i) {
  if (i === 4) {
    for (let [x, y, w, h] of [
      [30, 6, 16, 60],
      [65, 20, 21, 48],
      [395, 20, 19, 47],
      [432, 6, 18, 59],
    ])
      waterDrop(x, y, w, h, x)
    for (let k = 0; k < 42; k++) {
      let x = (k * 47 + time * 9) % 480,
        y = 188 + ((k * 29) % 80)
      if (abs(x - 240) < 44 && y < 224) continue
      rect(x, y, 5 + round(4 * sin(time * 3 + k)), 1, '#8dfffc66')
    }
  } else if (i === 1) {
    for (let x of [60, 399]) waterDrop(x, 14, 21, 43, x)
    for (let [x, y] of [
      [71, 58],
      [410, 58],
      [241, 22],
    ]) {
      ctx.globalAlpha = 0.58 + 0.2 * sin(time * 3 + x)
      glow(x, y, 32, '#61ffeca1')
    }
    ctx.globalAlpha = 1
  }
  for (let [x, y] of lightsAt[i]) {
    const h = 4 + round(sin(time * 7 + x) + sin(time * 11 - y))
    const dx = round(sin(6 * time + x))
    glow(x, y, 14 + h, '#ff9c3e83')
    rect(x - 2, y - h, 4, h, '#f07127')
    rect(x + dx - 1, y - h - 2, 2, h, '#ffca54')
    rect(x - 1, y - 3, 2, 3, '#fff7b2')
  }
  if (i === 2) {
    let hot = 0.5 + 0.4 * sin(time * 2)
    ctx.globalAlpha = hot
    glow(262, 21, 25, '#ff500ac9')
    ctx.globalAlpha = 1
  }
  for (let j = 0; j < (i === 5 ? 17 : 12); j++) {
    let t = time + j * 7.2,
      leaf = i === 5 || i === 2
    let x = (j * 137 + time * 9 + 12 * sin(t * 1.6)) % 480
    let y = (j * 59 + t * (leaf ? 12 : 5)) % 270
    if (!leaf) y = 270 - y
    if (abs(x - 240) < 150 && y > 75 && y < 202) continue
    ctx.globalAlpha = 0.65 + 0.25 * cos(t * 2)
    if (leaf) {
      rect(x, y, 2 + round(sin(t * 4)), 2, i === 2 ? '#b32348' : '#de8532')
      rect(x + round(sin(t * 3)), y, 2, 1, i === 2 ? '#ff5d45' : '#ffe47b')
    } else {
      rect(x, y, 2, 1, '#e6ffa0')
      glow(x, y, 5, '#d8ff5966')
    }
  }
  ctx.globalAlpha = 1
}
