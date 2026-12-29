// Pixel cels in foot coordinates. Each half-stride starts at contact.
// [hip, knee, ankle, lift, toe, arm reach, elbow, scarf tip]
const steps = [
  [0, 3, 6, 0, 1, -5, 1, 0],
  [1, 3, 5, 0, 1, -5, 2, 1],
  [1, 3, 3, 0, 0, -4, 2, 2],
  [1, 2, 1, 0, 0, -2, 1, 2],
  [0, 1, 0, 0, 0, 0, 0, 1],
  [0, 0, -2, 0, 0, 2, -1, 0],
  [0, -1, -4, 0, 0, 4, -2, -1],
  [0, -2, -5, 0, 1, 5, -3, -2],
  [0, -3, -6, 0, 2, 6, -3, -1],
  [1, -2, -7, 1, 2, 5, -3, 0],
  [1, -1, -6, 2, 2, 4, -2, 1],
  [1, 1, -5, 3, 1, 2, -1, 2],
  [0, 2, -2, 4, 1, 0, 0, 2],
  [0, 3, 0, 4, 1, -2, 1, 1],
  [0, 4, 3, 3, 0, -4, 2, 0],
  [0, 4, 5, 1, 0, -5, 1, -1],
]
const masks = [
  '....kk..kkk..../..kkawkkwwak.k./.kswwwwwwwaakk./kawwaawawaaask./.kaaasaaaasbbk./kassbssasbbssk./ksbkkkbskkkkbk./.kbkkkkkkkkkbk./.kbkttkkkttkbk./..kkttkkkttkk../...kbvvvvvbk...',
  '....kk..kkk..../..kkawkkwwak.k./.kswwwwwwwaakk./kawwaawawaaask./.kaaasaaaasbbk./kassaaaaasassk./ksbaassaaassbk./.kbssassssbbsk./..kbsbbbsbbbk../...kkbbvbbkk.../....kkkkkkk....',
  '.....kk..kkk..../...kkawkkwwak.../..kswwwwwwwaakk./kkawaawawwaaaask/.kaasaaaasaassk./kassbsassbsskk../.ksbbssbbskkkk../..kbbsbbskkkkk../.kkbbsbbkkkttk../...kkbbvkkkttk../.....kkvvvvkk...',
]
function gaitCel(dir, f, idle = false) {
  return sprite((B, L, D) => {
    let side = dir === 2,
      back = dir === 1,
      H = idle ? (f > 1 && f < 6 ? -1 : 0) : steps[f][0]
    let phase = (f + 8) % 16
    let tail = steps[f][7],
      lead = idle ? 0 : steps[f][5]
    function leg(i, near) {
      let [, knee, ankle, lift, toe] = steps[i]
      if (idle) {
        knee = ankle = near ? 2 : -3
        lift = toe = 0
      }
      let x = side ? ankle : near ? 2 : -3
      let kneeX = side ? knee : x + (idle ? 0 : Math.sign(knee))
      let y = -lift
      if (!side && !idle)
        y = -[0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 3, 4, 4, 3, 1][
          back ? (i + 8) % 16 : i
        ]
      let legX = side ? 0 : x
      L(legX - 1, -9 + H, kneeX - 1, -6 + H, k, 3)
      L(kneeX - 1, -6 + H, x - 1, y - 3, k, 3)
      L(legX, -8 + H, kneeX, -5 + H, near ? b : v, 2)
      L(kneeX, -5 + H, x, y - 3, near ? s : b)
      let foot = side
        ? toe === 2
          ? 'kbbk./ksbk./.kvkk/..kkk'
          : toe
            ? 'kbbk../ksbk../kvbssk/kkkkkk'
            : 'ksbk../kgbk../kvbbsk/kkkkkk'
        : 'kbbk/ksbk/kvbsk/kkkkk'
      D(
        x - 1,
        y - 4,
        near ? foot : foot.replaceAll('s', 'b').replaceAll('g', 'v'),
      )
    }
    leg(phase, false)
    leg(f, true)
    let sweep = idle ? 0 : Math.round(lead / 3)
    if (side) {
      D(
        -10,
        -15 + H,
        '.....krrrrrk/....krocccrk/...krcccrrvk/..krccrrvvvk/.krccrrvvvk./krcorrrvvk../krrvvvkkk.../kvvkkk......',
      )
    } else if (!back) {
      D(
        -7,
        -15 + H,
        '..krrrrrrrrk../.kroccccccrrk./.kcccrrrrccrk./krcbvvvvvvcrrk/krcvvvvvvvvcrk/krcvvkkkkvvcrk/kocvk....kvcck/krrk......krck/krk........krk',
      )
    }
    D(
      -5,
      -15 + H,
      '..kkkkkk../.ksaasbbk./ksbbbsgbbk/kbbvbgvvvk/.kvvbgbvk./.kggggggk./.kbvvbvbk./.kkvkkvkk.',
    )
    for (let n of [-1, 1]) {
      let i = n === 1 ? f : phase,
        reach = idle ? 0 : steps[i][5],
        rise = idle ? 0 : steps[i][6]
      let X = side ? reach : n * 5,
        Y =
          -10 +
          H +
          (side ? -Math.floor(Math.abs(reach) / 2) : back ? -rise : rise)
      L((side ? 0 : 4 * n) - 1, -14 + H, X - 1, Y - 1, k, 3)
      L(side ? 0 : 4 * n, -13 + H, X, Y - 1, n < 0 ? b : s, 2)
      D(X - 1, Y - 2, n < 0 ? 'bbk/ggk/vvk/kkk' : 'ask/ggk/bvk/kkk')
    }
    if (back) {
      D(
        -6,
        -15 + H,
        '..roooooor../.rocccccccr./.cccgggcccr./rccgktkgcccr/rccktwtkcccr/rcrgktkgcrcr/rcrrgggrrrcr/rccrrcrrrccr/roccrrcrccor',
      )
      D(-6 + sweep, -6 + H, 'rrgoccccogrr/rvrrggggrrvr/v..rvrrvr..v')
    }
    let X = side ? 2 : 0
    D(X - 7, -26, masks[dir])
    if (idle && f === 6 && !back) B(side ? 6 : -3, -18, side ? 2 : 7, 1, k)
    let streamer = [
      '.........rrr/....rooooccc/..roocccrrr./.rccrrr...../rrr.........',
      '.......roccc/....roocccrr/...rccrrr.../.rccrr....../rrr.........',
      '.....roocccc/....rcccrrr./...rcrr...../..rcr......./rrr.........',
      'roor.....rcc/.rcooorroccr/..rrcccccrr/....rrrrr...',
    ]
    D(
      -16,
      -16 + H,
      streamer[tail === 2 ? 2 : tail === 1 ? 1 : tail < 0 ? 3 : 0],
    )
    D(-6 + X, -16 + H, 'krooccccccrk/.rccccccrrr./..rrrrogrr..')
    if (back) D(-2, -13 + H, '.ggg./gktkg/ktwtk/gktkg/.ggg.')
  })
}
const strides = Array.from({ length: 3 }, (_, i) =>
  Array.from({ length: 16 }, (_, f) => gaitCel(i, f)),
)
const rests = Array.from({ length: 3 }, (_, i) =>
  Array.from({ length: 8 }, (_, f) => gaitCel(i, f, true)),
)
function strideSheet() {
  const sheet = document.createElement('canvas')
  sheet.width = 16 * 32
  sheet.height = 3 * 40
  const pen = sheet.getContext('2d')
  strides.forEach((row, y) =>
    row.forEach((frame, x) =>
      pen.drawImage(frame, 16, 22, 32, 40, x * 32, y * 40, 32, 40),
    ),
  )
  return sheet.toDataURL()
}
function pace(distance, x, y) {
  if (distance < 0.001) {
    p.walk = 0
    return
  }
  if (!p.walk) p.stride = 0
  p.walk = 1
  // Diagonal hysteresis keeps the same facing when the stick jitters.
  let horizontal = abs(x) > abs(y) * (p.dir === 2 ? 0.84 : 1.12)
  p.dir = horizontal ? 2 : y < 0 ? 1 : 0
  p.left = x < 0
  let before = p.stride
  p.stride = (p.stride + distance / 1.6) % 16
  if (Math.floor(before / 8) !== Math.floor(p.stride / 8)) sound(88, 0.034, 36)
}
