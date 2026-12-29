// 32 samples per cycle. Coordinates in native pixels relative to planted feet.
const ink = '#1a0e12',
  hide = '#604126',
  skin = '#d1a47e',
  linen = '#a18b7b',
  jade = '#41b9ae',
  iron = '#303032'
Object.assign(pal, {
  K: ink,
  H: hide,
  F: skin,
  L: linen,
  J: jade,
  I: iron,
  U: '#f2ceab',
})
const faces = [
  '...KKKK.../.KKKKKKKK./KKKKKKKKKK/KFFKFFFFKK/KFKFFFKFFK/.FFFFUFFK./.KFFHFFKK./..KUUUKK../...KKKK...',
  '...KKKK.../.KKKKKKKK./KKKKKKKKKK/KKKKKKKKKK/KKKKKKKKKK/KHHKKKKKKK/.KKKKKKKK./..KKKKKK../...KKKK...',
  '...KKKK.../.KKKKKKKK./KKKKKKKKKK/KKKFFFFKK./KKKFFFKFF./.KFHFFUFF./..KKFHFK../...KUUUK../....KKK...',
]
function traveler(dir, frame, state = 'walk', gear = 0) {
  return sprite((B, L, D) => {
    const walk = state === 'walk',
      idle = state === 'idle',
      guard = gear === 0,
      dash = state === 'dash',
      back = dir === 1,
      side = dir === 2
    const { sin, cos, round, PI, max } = Math,
      a = (frame * PI) / 16,
      swing = walk ? cos(a) : 0
    const power = dash ? [0, 0.4, 0.75, 1, 1, 0.75, 0.5, 0.2][frame] : 0
    const x = round(power * 4) + (side ? 1 : 0),
      y =
        -25 +
        round(power * 3 + (walk ? sin(2 * a) * 0.62 : idle ? sin(a) * 0.6 : 0))
    if (state === 'fall' && frame > 3) {
      D(
        -14,
        -6,
        '.....................KKKK../..HHKKKKKKKKKKKHHHHHKKFFKK./HHKKKKKKKKHKKKKKKKKKKFFFKK./HHKKKKKKKKHKKKKKKKKKKKKKKK./...........LLLLLLHHHH....../............LLL............',
      )
      return
    }
    for (let i of [-1, 1]) {
      let t = a + (i < 0 ? PI : 0),
        lift = walk ? round(max(0, -sin(t)) * (side ? 4 : 3)) : 0
      let foot = side
        ? round(walk ? 6 * cos(t) : i * (4 + power * 3))
        : i * (4 - lift)
      let knee = side ? round(foot * 0.52 + lift * 0.79 + 1) : foot
      let col = i < 0 && side ? '#301d1d' : ink
      L(i - 2, -13, knee - 2, -9, col, 4)
      L(knee - 2, -9, foot - 1, -5 - lift, col, 3)
      B(foot - 1, -4 - lift, 3, 3, hide)
      B(foot - 1, -2 - lift, side ? 4 : 3, 2, hide)
      if (walk && !side)
        B(foot - 1 + i * round(sin(t + 0.3)), -2 - lift, 3, 1, hide)
      if (lift) B(foot - 1, -1 - lift, 3, 1, col)
    }
    // Mantle, tunic and belt
    L(-3, -17, x - 3, y + 1, ink, 7)
    B(-4, -14, 8, 3, ink)
    B(-3, -15, 7, 1, hide)
    let hand = x + (side ? 5 : 4) + (walk ? round(sin(a)) : 0),
      el = y + 7 + round(swing * 1.7)
    L(x + 3, y + 1, hand - 1, el - 3, linen, 3)
    L(hand - 1, el - 2, hand + 2, el, hide, 2)
    if (guard && !back) {
      D(
        hand + 1,
        el - 9,
        '..JJJ../.JIIJJ./JIIIIJJ/IIIIIJJ/IIIIIJJ/IIIIIJJ/IIIIIJJ/IIIIIJJ/IIIIIJJ/IIIIIJJ/IIIIIJJ/IIIIIJ./IIIIJJ./IIIJJ../..JJ...',
      )
    }
    let hx = side
        ? round(-3 - 2 * swing)
        : -5 + (walk ? round(max(0, sin(a))) : 0),
      hy = y + 10 + (side ? round(sin(a) * 0.8) : round(1.4 * swing))
    if (dash) {
      hx = -6
      hy = y + 7
    }
    if (guard) {
      L(hx - 10, hy + 4, hx - 1, hy + 1, '#486362', 2)
      L(hx - 10, hy + 5, hx - 1, hy + 2, jade, 1)
      B(hx - 1, hy + 1, 2, 2, skin)
    }
    if (gear === 1) {
      for (let m of [-1, 1]) {
        L(hand + 2, el, hand + 1, el + 6 * m, hide, 2)
        L(hand + 1, el + 6 * m, hand - 3, el + 10 * m, '#dcab68', 2)
      }
      B(hand - 3, el - 9, 1, 19, '#ded6b0')
    } else if (gear === 2) {
      L(hx - 1, hy, -10, y - 3, hide, 3)
      L(hx, hy, -9, y - 3, linen)
      D(
        -15,
        y - 7,
        '........TTTT./.......TTTTTT/.....IIITTTTT/....IIIIIIIT./..IIIIITIIII./.TIIIITTIII../TTTIIITII..../TTTTIII....../.TTTT......../..TT.........',
      )
    } else if (gear === 3) {
      L(hx - 7, hy + 4, hx - 1, hy, '#775682', 2)
      L(hx - 7, hy + 5, hx - 1, hy + 1, '#dfc0ff')
      L(hand + 1, el, hand + 7, el - 4, '#775682', 2)
      L(hand + 1, el, hand + 7, el - 4, '#dfc0ff')
    }
    let elbow = hx - 2 + (walk && !side ? round(sin(2 * a - 0.2) * 1.5) : 0)
    L(x - 5, y + 1, elbow, y + 5, linen, 3)
    L(elbow, y + 5, hx - 1, hy, hide, 2)
    D(x - 5, y - 1, '..HHHHHHH./.HHHHHHHHH/HHH....HHH/.........H')
    D(x - 4, y - 8, faces[dir])
    if (!back && idle && frame === 23)
      B(x + (side ? 2 : -2), y - 4, side ? 1 : 5, 1, skin)
    let tie = side ? x - 7 : x - 5
    D(tie, y - 5, 'KKKH/KHKK/KKKK/.KK.')
    // Loose leather tie follows the head.
    for (let n = 1; n <= 9; n++)
      B(
        tie + 2 - n,
        y -
          4 +
          round(
            n * 0.37 + sin(n * 0.55 - a * 2) * n * 0.31 + sin(a) * n * 0.15,
          ),
        1,
        2,
        n < 3 ? hide : ink,
      )
  })
}
const strides = Array.from({ length: 3 }, (_, d) =>
  Array.from({ length: 32 }, (_, i) => traveler(d, i)),
)
const rests = Array.from({ length: 3 }, (_, d) =>
  Array.from({ length: 32 }, (_, i) => traveler(d, i, 'idle')),
)
const equipped = [
  null,
  ...[1, 2, 3].map((gear) =>
    [0, 1, 2].map((d) =>
      ['walk', 'idle'].map((state) =>
        Array.from({ length: 32 }, (_, i) => traveler(d, i, state, gear)),
      ),
    ),
  ),
]
const evasions = [0, 1, 2, 3].map((gear) =>
  [0, 1, 2].map((d) =>
    Array.from({ length: 8 }, (_, i) => traveler(d, i, 'dash', gear)),
  ),
)
const dashFrames = evasions[0][2]
const downFrames = Array.from({ length: 8 }, (_, i) =>
  traveler(0, i, 'fall', -1),
)
function strideSheet() {
  const sheet = document.createElement('canvas')
  sheet.width = 32 * 32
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
  p.stride = (p.stride + distance / 1.825) % 32
  if (Math.floor(before / 16) !== Math.floor(p.stride / 16))
    sound(88, 0.034, 36)
}
