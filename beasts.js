// All poses use integer pixel clusters, including the blade and the antlers.
// First 32 cels are locomotion. The next 32 cover anticipation and release.
function foePose(type, id) {
  return sprite(
    (B, L, D) => {
      const { sin, cos, PI, round, max } = Math,
        attack = id >= 32,
        n = id % 32,
        q = (n * PI) / 16
      const wind = attack
        ? Math.min(1, n / 19) * Math.min(1, max(0, (23 - n) / 4))
        : 0
      const hit = attack ? max(0, 1 - Math.abs(n - 23) / (n < 23 ? 4 : 9)) : 0
      const stride = attack ? 0 : cos(q)
      const black = '#181221',
        dark = '#332032',
        red = '#a02c32',
        rust = '#782835',
        amber = '#f29c48',
        sun = '#ffe398',
        bone = '#e7c392',
        steel = '#595065',
        blue = '#246062',
        aqua = '#56dcca'
      const x = round(6 * hit - 3 * wind),
        y = round(3 * wind + hit + (attack ? 0 : sin(q * 2)))
      function disc(cx, cy, rx, ry, c) {
        for (let i = -ry; i <= ry; i++) {
          let r = round(rx * Math.sqrt(1 - (i * i) / (ry * ry)))
          B(cx - r, cy + i, 2 * r + 1, 1, c)
        }
      }
      if (type === 2) {
        let h = -19 + round(sin(q) * 2)
        if (attack)
          disc(
            7 + round(6 * hit),
            h,
            2 + round(3 * wind),
            2 + round(3 * wind),
            sun,
          )
        for (let i of [-1, 1]) {
          for (let j = 0; j < 12; j++)
            B(i * round(3 + sin(j * 0.42 - q) * 2), h + 4 + j, 2, 1, rust)
          let dx = i * (10 + round(wind * 3)),
            dy = h + round(cos(q) * 3) * i
          L(dx, dy - 5, dx + i * 2, dy, amber, 2)
          L(dx + i * 2, dy, dx, dy + 5, amber, 2)
        }
        disc(0, h, 8, 7, black)
        disc(0, h, 6, 5, rust)
        disc(0, h, 5, 3, black)
        disc(0, h, 2, 2, wind > 0.5 ? sun : aqua)
        B(round(4 * cos(q)), h - 6 + round(sin(q)), 2, 2, sun)
        L(-6, h - 4, 0, h - 10, amber, 2)
        L(0, h - 10, 6, h - 4, amber, 2)
        B(0, h - 12, 1, 4, sun)
        return
      }
      if (type === 1 || type === 3) {
        let shell = type === 3,
          col = shell ? blue : '#697238'
        for (let i of [-1, 1])
          for (let j of [-1, 1]) {
            let t = q + (i === j ? PI : 0),
              dx = i * 9 + (attack ? i * round(4 * hit) : round(5 * cos(t))),
              dy = -3 + (attack ? 0 : round(Math.min(0, sin(t)) * 4))
            L(i * 7, -12, dx - 2, dy - 4, j === 1 ? black : dark, 4)
            B(dx - 2, dy, 6, 3, black)
          }
        disc(x, -13 + y, 14, 8, black)
        if (shell) {
          disc(x - 1, -16 + y, 13, 9, blue)
          for (let i = -2; i <= 2; i++) {
            let h = -30 + Math.abs(i) * 3 + y
            L(x + i * 5, -19 + y, x + i * 6, h, blue, 4)
            L(x + i * 5, -20 + y, x + i * 6, h, aqua, 2)
          }
          B(x - 13, -15 + y, 23, 2, aqua)
          for (let j = -1; j <= 1; j++)
            B(x + 5 * j, -23 + y + round(3 * sin(q + j * 1.3)), 2, 2, sun)
        } else {
          for (let i = 0; i < 17; i++)
            B(
              x - 13 - i,
              -14 + y - round(sin(q - i * 0.21) * 3) - round(i * 0.43),
              1,
              4,
              black,
            )
          for (let i = 0; i < 4; i++)
            L(
              x - 11 + i * 5,
              -23 + y + (i % 2) * 3,
              x - 6 + i * 5,
              -18 + y,
              col,
              4,
            )
          L(x + 7, -18 + y, x + 10, -26 + y, black, 4)
        }
        disc(x + 12, -14 + y, 6, 6, black)
        if (shell) {
          D(
            x - 11,
            y - 19,
            '..ii...ii...ii...ii../.iIIi.iIIi.iIIi.iIIi./iIIIIiIIIIiIIIIiIIIIi/.iIIi.iIIi.iIIi.iIIi./..ii...ii...ii...ii..'.replaceAll(
              'i',
              'J',
            ),
          )
        } else {
          D(
            x - 6,
            y - 20,
            '....HHHHHH.../..HHMMMMMHHH./.HMMHHHMMHHHH/HMHHHHHHMMHHH/...HHHHHHMHH./..HHHHHHHHH../..HHHHH.HH.../.HHH.........',
          )
          L(x + 10, y - 24, x + 11, y - 21, amber)
        }
        B(x + 14, -14 + y, 7, 4, dark)
        B(x + 14, -16 + y, 3, 1, sun)
        B(x + 18, -10 + y, 1, 2, bone)
        return
      }
      const king = type === 5,
        giant = type === 4,
        big = king || giant
      const mass = king ? 22 : giant ? 18 : 12,
        H = y - (king ? 57 : giant ? 43 : 26)
      for (let i of [-1, 1]) {
        let dx = round(i * (big ? 10 : 5) + i * stride * (big ? 5 : 4)),
          dy = attack ? 0 : round(Math.min(0, i * sin(q)) * (big ? 5 : 3))
        let r = big ? 7 : 4
        let knee = round(dx * 0.78) + 2
        L(i * 3 - r / 2, -mass, knee - r / 2, dy - r - 5, black, r)
        L(knee - r / 2, dy - r - 5, dx - r / 2, dy - r, dark, r)
        B(dx - r / 2, dy - 3, r + 2, 3, black)
        if (big) B(dx - r / 2, dy - 8, r, 2, hide)
      }
      if (!big) {
        L(x - 4, H, -5, -16, rust, 9)
        B(-6, -15, 12, 4, black)
        for (let j = 0; j < 14; j++)
          B(
            x - 4 - j,
            H + round(sin(q - j * 0.35) * 2) + round(j * 0.32),
            1,
            3,
            red,
          )
        disc(x, H - 2, 5, 5, black)
        B(x + 2, H - 3, 3, 1, sun)
        D(
          x - 6,
          H,
          '..rrr...rr../.rnrrr.rrn../.nnbrrrnnn../.nnbbrrnnn../.nnnbbrnnn../.nnnnnbnnn../..ggggggg.../..nnbrrnnn../.nnnb.rrnnn./nnnbb..rrnnn',
        )
        L(x - 6, H - 7, x, H - 10, amber)
        B(x - 8, H - 5, 2, 7, red)
        B(x - 8, H + 2, 2, 2, bone)
        for (let i = 0; i <= 6; i++)
          B(x - i * 2, H - 10 + i, 1 + i * 4, 1, i < 5 ? hide : bone)
        let hx = x + round(3 + 6 * hit - 7 * wind + stride * 2),
          hy = H + round(9 - 12 * wind)
        L(x - 4, H + 1, hx - 1, hy, black, 3)
        let ang = 0.98 - 3 * wind - 1.35 * hit
        L(hx, hy, hx + round(cos(ang) * 14), hy + round(sin(ang) * 14), bone, 2)
        B(hx - 1, hy, 4, 2, amber)
        return
      }
      if (king) {
        for (let i = 0; i < 38; i++)
          B(
            x - 8 - round(i * 0.37 + sin(i * 0.26 - q) * 2),
            H + i,
            17 + round(i * 0.38),
            1,
            i < 8 ? red : rust,
          )
        for (let i of [-1, 1]) {
          L(x + i * 4, H - 5, x + i * 12, H - 14, amber, 3)
          L(x + i * 12, H - 14, x + i * 12, H - 21, amber, 2)
          L(x + i * 8, H - 10, x + i * 7, H - 18, amber, 2)
          L(x + i * 12, H - 14, x + i * 17, H - 17, bone, 2)
        }
      } else {
        for (let i of [-1, 1]) {
          L(x + 9 * i, H, x + 15 * i, H - 14, red, 4)
          L(x + 13 * i, H - 8, x + 22 * i, H - 11, red, 3)
          B(x + 19 * i, H - 16, 3, 7, red)
        }
      }
      L(x - 10, H, -10, -mass - 7, black, 20)
      B(-10, -mass, 21, 3, hide)
      for (let i of [-1, 1]) {
        L(x + i * 9, H + 10, i * 5, -mass - 3, giant ? hide : dark, 3)
        L(x + i * 8, H + 10, x + i * 3, H + 16, giant ? amber : steel, 2)
        if (king) {
          L(i * 7, -mass, i * 10, -mass + 8, rust, 4)
          L(i * 8, -mass, i * 11, -mass + 7, red)
          L(x + i * 12, H - 16, x + i * 14, H - 19, bone)
        }
      }
      B(-2, -mass - 1, 5, 4, amber)
      B(-1, -mass, 3, 2, black)
      disc(x, H - 2, giant ? 12 : 8, giant ? 12 : 9, giant ? hide : black)
      if (giant) {
        disc(x + 2, H - 2, 8, 8, amber)
        disc(x + 2, H - 2, 7, 7, blue)
        B(x - 2, H - 5, 5, 2, aqua)
        B(x + 2, H, 5, 1, aqua)
        B(x + 3, H + 1, 3, 1, aqua)
        B(x - 3, H + 10, 8, 2, amber)
        B(x, H + 12, 2, 3, blue)
      } else {
        B(x - 4, H - 4, 11, 2, amber)
        B(x + 1, H - 5, 2, 7, bone)
        L(x - 4, H + 7, x, H + 13, red, 3)
        L(x, H + 13, x + 5, H + 7, red, 3)
        B(x, H + 10, 3, 4, sun)
      }
      for (let i of [-1, 1]) {
        let hx = x + round(i * 18 + stride * i * 4 + hit * 12),
          hy = H + round(20 - wind * 19 - hit * 13)
        L(x + i * 13 - 5, H + 3, hx - 5, hy - 4, black, 10)
        disc(x + i * 16, H + 5, 9, 7, giant ? hide : steel)
        B(x + i * 16 - 7, H + 8, 15, 2, amber)
        L(
          x + i * 16 - 6,
          H + 2,
          x + i * 16 - 1,
          H - 1,
          giant ? amber : linen,
          2,
        )
        B(x + i * 16 + 4, H + 4, 2, 2, bone)
        B(x + i * 16 - 5, H + 10, 12, 2, hide)
        disc(hx, hy, giant ? 9 : 6, giant ? 9 : 6, dark)
        B(hx - 5, hy - 3, 11, 2, giant ? amber : steel)
        B(hx - 3, hy + 1, 1, 4, black)
        B(hx, hy + 1, 1, 4, black)
        if (king && i === 1) {
          let ang = 0.91 - wind * 2.5 - hit * 1.25
          let tx = hx + round(28 * cos(ang)),
            ty = hy + round(28 * sin(ang))
          L(hx - 2, hy - 2, tx - 2, ty - 2, red, 5)
          L(hx, hy, tx, ty, amber, 3)
          L(hx, hy, tx, ty, sun)
          L(hx - 4, hy + 4, hx + 4, hy - 4, hide, 3)
        }
      }
    },
    144,
    112,
  )
}
const foeCels = Array.from({ length: 6 }, (_, t) =>
  Array.from({ length: 64 }, (_, i) => foePose(t, i)),
)
function foeSheet() {
  const c = document.createElement('canvas')
  c.width = 144 * 8
  c.height = 112 * 6
  foeCels.forEach((row, y) =>
    [0, 8, 16, 24, 42, 51, 55, 60].forEach((j, x) =>
      c.getContext('2d').drawImage(row[j], 144 * x, 112 * y),
    ),
  )
  return c.toDataURL()
}
function drawFoe(e) {
  const facing = cos(e.face)
  if (abs(facing) > 0.13 || e.left === undefined) e.left = facing < 0
  const f =
    e.wind > 0
      ? 32 + Math.floor(23 * (1 - e.wind / e.total))
      : e.run > 0 || e.air > 0
        ? 55
        : e.swing > 0
          ? 55 + min(8, Math.floor((0.235 - e.swing) * 38))
          : Math.floor((e.type === 2 ? time * 19 : e.step * 16) % 32)
  const jump = e.air > 0 ? round(sin((PI * e.air) / 0.52) * 42) : 0
  ctx.save()
  ctx.translate(round(e.x), round(e.y) - jump)
  if (e.left) ctx.scale(-1, 1)
  if (e.hit > 0.04) ctx.filter = 'brightness(1.8)'
  ctx.drawImage(foeCels[e.type][f], -72, -110)
  ctx.restore()
}
const columnArt = sprite((B, L, D) =>
  D(
    -9,
    -27,
    '...jl......ll..j../.jjllj..jjljj.jlj./kssjjljlljjsjljssk/kawwwaasaaassssbbk/kssabssssbbbbbbbbk/.kbbbbbbbbbbvvvk../.kgggggggggggook../..kbsbssbbbbbvk.../..kbsbbkkkbbbvk.../..kbsbktwtkbbvk.../..kbsbktwtkbbvk.../..kbsbbktkbbbvk.../..kbsbbktkbbbvk.../..kbsbbktkbbbvk.../..kbsbbkkkbbbvk.../..kbsbbbbbbvbvk.../..kbsvbbvbbvbvk.../..kbsvbvvbbvvvk.../..kbbvvvbbvvvvk.../.ksaasassbbbbbsk../.kbbbbbbvvvvvvvk../kssaaassssbbbbbbk./kbbbbsbbbvvvvvvvk./kbbvvbbvvvjjvvvvk./kbbvvvvvjjjjjvvvk./kjljvvjlljjjvjljk./kkkkkkkkkkkkkkkkk.',
  ),
)
