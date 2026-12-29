// Native 32 × 40 cels. All measurements are whole pixels from the sole.
// The three head maps share a hairline and a chin height.
Object.assign(pal, {
  h: '#f7c997',
  d: '#b76e50',
  m: '#773f3d',
  n: '#191625',
  e: '#503243',
  u: '#126675',
  i: '#53d2cc',
  q: '#bddbd9',
  z: '#d59344',
})
const hair = [
  '....ak.ak../..kaawwak../.kawwwaawak/kawaaassask/.kasahashbk/.kshkkdhkk./..bhdhhhd../...mdhhm.../....kdm....',
  '....ak.ak../..kaawwak../.kawwwaawak/kawaaassask/kassaassabk/.kbsassbsbk/..kbssbsbk./...kbbbbk../....kvvk...',
  '....ak.ak../..kaawwak../.kawwwaawak/kawaaaassak/kasasshhsk./.kbsbhdkk../..kbsdhhhh./...kbmdhh../.....kmm...',
]
// Positive contact, recoil, passing and forward swing. Near and far legs
// have independent contours at each exposure, including the crossover.
const boots = [
  '...nbkn./..nbbkn./..nbvkn./.nbvvn../.nbsbn../.nvvn.../ngzn..../nbbn..../nvkn..../nvvkn.../nssbbk../kkkkkk..',
  '...nbkn./..nbbkn./..nbvkn./..nbvn../..nsbn../..kvvn../.ngzn.../.nbbn.../.nvkn.../.nvvkn../.nssbbk./.kkkkkk.',
  '...nbkn./...nbkn./...nbkn./...nvkn./...nskn./...nvkn./...ngzn./...nbbn./...nvkn./...nvkn./...nssbk/...kkkkk',
  '...nbkn../...nbbkn./....nbkn./....nbkn./....nsbn./....nvvn./....ngzn./....nbbn./....nvkn./....nvvn./....nssbk/....kkkkk',
]
function traveler(dir, frame, state = 'walk', pose = 0, guard = true) {
  return sprite((B, L, D) => {
    const act = state === 'attack',
      idle = state === 'idle',
      dash = state === 'dash',
      fall = state === 'fall'
    const j = frame % 8,
      side = dir === 2,
      back = dir === 1,
      cycle = frame % 16
    const reach = [-5, -4, -3, -1, 0, 2, 3, 4, 5, 4, 3, 2, 0, -2, -3, -4]
    const arm = idle ? 0 : reach[cycle]
    const lunge = act ? [0, -1, 1, 3, 4, 3, 2, 0][j] : dash ? 3 : 0
    const bend = act
      ? [1, 2, 2, 1, 2, 2, 1, 0][j]
      : dash
        ? 4
        : idle
          ? [0, 0, 0, 0, 1, 1, 1, 0][j]
          : [0, 1, 1, 1, 0, 0, 0, 0][j]
    const sx = back ? 0 : lunge + (side && !idle ? 1 : 0)
    if (fall && j >= 4) {
      D(
        -15,
        -9,
        '.................rrrcccoo...../..............rrcccccrrrr...../............rrccrrvvvkawwaak../......kggkkvbbvvvvvvkawaassak./kkbbbbkvvbbbsbvvvcckssbssbbbk./nssggvvbbvvvkzzrrccrkbbbbbbk../kkvvbbvvnnnnbbbrrrvvkkmddkk.../..kkkkkkknnkkkgzknnkkkkkk..../.............kkkk............',
      )
      return
    }
    function leg(near) {
      let u = (cycle + (near ? 0 : 8)) % 16
      let base = near ? 0 : -6
      let h =
        idle || act || dash
          ? 0
          : [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 2, 3, 4, 3, 2, 1][u]
      if (side || dash || act) {
        // Side gait. The toes roll up at release and trail behind the knee.
        let [ankle, knee, lift] = [
          [6, 4, 0],
          [5, 4, 0],
          [4, 3, 0],
          [3, 3, 0],
          [1, 2, 0],
          [0, 1, 0],
          [-2, 0, 0],
          [-4, -1, 0],
          [-5, -2, 0],
          [-6, -2, 1],
          [-6, -1, 2],
          [-5, 0, 3],
          [-3, 2, 3],
          [0, 3, 3],
          [3, 4, 2],
          [5, 4, 1],
        ][u]
        if (idle || act || dash) {
          ankle = (near ? -1 : 1) * (idle ? 3 : dash ? 7 : 5)
          knee = near ? -2 : 4
          lift = 0
        }
        let shade = near ? b : v
        L(-1, -13, knee - 1, -8, k, 4)
        L(0, -12, knee, -8, shade, 2)
        L(knee - 1, -8, ankle - 1, -4 - lift, k, 3)
        L(knee, -8, ankle, -4 - lift, shade, 2)
        D(
          ankle - 1,
          -5 - lift,
          near
            ? 'gzn.../bbn.../vvkn../nssbbk/kkkkkk'
            : 'zzn.../vvn.../vvkn../nbbbbk/kkkkkk',
        )
      } else {
        let lift =
          back && !idle
            ? [0, 1, 2, 3, 4, 3, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0][u]
            : h
        let shape = idle
          ? near
            ? 3
            : 0
          : near
            ? lift > 0
              ? 2
              : 3
            : lift > 0
              ? 1
              : 0
        let pixels = boots[shape].split('/')
        if (lift) pixels.splice(2, lift)
        D(base - 1, -12, pixels.join('/').replaceAll('s', lift ? 'b' : 's'))
      }
    }
    leg(false)
    leg(true)
    let Y = -26 + bend
    if (fall) Y += j * 2
    if (!back)
      D(
        sx - 7,
        Y + 3,
        '..nrrrrrrrrnn./.nrccrrrrrrrn./.nrcvvrvvvrvn./nrcrvvvvvvvrn./nrcvvvvvvvvvrn/nrrvvvnnvvvrrn/nnrvnn..nnnvnn/n.nn.......nn.',
      )
    D(
      sx - 5,
      Y,
      '..nnnnnn../.nsbbbbsbn/nsbbvvvbvn/nbbvvbvvvn/.nbvgbvvn./.nvvvgvvn./.nvvvgvvn./.nbvvvgvn./.ngzzgggn./.nvvvgvvn./nbbvvgvvvn/nbvvvrvvvn/nvvnnrvvnn/nn...nnnn.',
    )
    if (bend === 0) D(-4, -13, 'nbbvvvbn/nvnnnvnn')
    if (back)
      D(
        -6,
        Y,
        '..orrrrrrr../.rocccccccr./.cccrrrrccr./rccrggggrccr/rccgkttkgccr/rcrgkwwkgrcr/rrcrgttgrrcr/rccrrggrrccr/rcrrrccrrrcr/rcrrcrrcrrcr/rcrrcrrcrrcr/rogccccccgor/rvroggggorvr/r.vrrrrrrv.r',
      )
    let wave = [0, 1, 1, 2, 2, 1, 0, -1, -2, -2, -1, 0, 1, 1, 0, 0][
      idle ? j * 2 : cycle
    ]
    let tail = side || act || dash ? 12 : 9
    for (let q = 0; q < tail; q++) {
      let n =
        Y +
        1 +
        Math.round(
          (idle ? 0.58 : 0.2) * q +
            Math.sin(q * 0.5 - frame * 0.43) * 1.1 +
            (wave * q) / tail,
        )
      B(sx - 4 - q, n, 1, 3, r)
      B(sx - 4 - q, n, 1, 1, cor)
    }
    let handX = side ? arm - 1 : -6,
      handY =
        Y +
        10 +
        (side ? -Math.floor(Math.abs(arm) / 2) : Math.round(arm * 0.48))
    if (act) {
      handX = [-5, -4, 2, 6, 7, 6, 2, -3][j]
      handY = Y + [9, 5, 3, 6, 9, 10, 11, 10][j]
      if (pose === 1) handY = Y + [10, 11, 10, 8, 6, 4, 6, 9][j]
      if (pose === 2 && j >= 2 && j < 5) dir = 1
    } else if (dash) {
      handX = -6
      handY = Y + 7
    }
    function sleeve(x, y, X, Y, front) {
      let xx = Math.round((x + X) / 2) + (front ? -1 : 1),
        yy = Math.round((y + Y) / 2) + 1
      L(x - 1, y, xx - 1, yy, k, 3)
      L(xx - 1, yy, X - 1, Y - 1, k, 3)
      L(x, y, xx, yy, front ? s : b, 2)
      L(xx, yy, X, Y - 1, front ? pal.d : pal.m, 2)
      D(X - 1, Y - 2, 'ggk/bvk/hdk/mkn')
    }
    if (!back) sleeve(sx + 3, Y + 3, side ? 6 : 5, Y + 8, true)
    if (!act || !back) sleeve(sx - 3, Y + 3, handX, handY, true)
    if (!act && !dash && guard) {
      let X = handX - 1,
        Y0 = handY
      L(X - 1, Y0 + 1, X - 9, Y0 + 6, k, 2)
      L(X - 1, Y0 + 1, X - 9, Y0 + 6, pal.i)
      L(X - 2, Y0, X - 8, Y0 + 5, pal.q)
      L(X - 2, Y0 - 1, X, Y0 + 3, gold)
    }
    if (!act && !back && guard) {
      let xx = side ? 7 : 5
      D(
        xx,
        Y + 3,
        '..iii../.itbbi./itubvbi/ibuvvbi/ibvvvbi/ibvgvbi/ibgwigi/ibvgvbi/ibvvvbi/.iuubi./.iubi../..ii...',
      )
    }
    D(sx - 5, Y - 8, hair[dir])
    D(sx - 5, Y, 'roooocccccr/rccrrrcccrr/.rrrccrggk./...rrr.....')
    if (idle && j === 5 && dir === 0) B(sx - 1, Y - 3, 5, 1, pal.d)
  })
}
const strides = Array.from({ length: 3 }, (_, d) =>
  Array.from({ length: 16 }, (_, i) => traveler(d, i)),
)
const rests = Array.from({ length: 3 }, (_, d) =>
  Array.from({ length: 8 }, (_, i) => traveler(d, i, 'idle')),
)
const unguarded = [0, 1, 2].map((d) => [
  Array.from({ length: 16 }, (_, i) => traveler(d, i, 'walk', 0, false)),
  Array.from({ length: 8 }, (_, i) => traveler(d, i, 'idle', 0, false)),
])
const combos = Array.from({ length: 5 }, (_, q) =>
  Array.from({ length: 8 }, (_, i) => traveler(2, i, 'attack', q)),
)
const upward = Array.from({ length: 8 }, (_, i) => traveler(1, i, 'attack'))
const dashFrames = Array.from({ length: 8 }, (_, i) =>
  traveler(2, i, 'dash', 0, false),
)
const downFrames = Array.from({ length: 8 }, (_, i) =>
  traveler(0, i, 'fall', 0, false),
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
  p.stride = (p.stride + distance / 3.65) % 16
  if (Math.floor(before / 8) !== Math.floor(p.stride / 8)) sound(88, 0.034, 36)
}
