// Props and environment effects for the sanctuary.
const props = [
  '......t....../.....twt...../....twwtt..../...twwttsj.../...twttssj.../....tssj...../..kkktjkkk.../.kassggssbk../kggggggggggk./.kbbsbbbsbk../..kbsktkbk.../..kbsktkbk.../..kbsbbvbk.../.kasssgssbk../kbbbbbbbbbbk./kkkkkkkkkkkk.',
  '..kkkkkkkkkkk../.kaggggggggggk./kgooorrrrooogok/kgorrvrrrvvrogk/kgorrrgggrrrogk/kgggggkwkgggggk/kbbbbbk gkbbbbbk/kgorrrkgkrrrogk/kgorrrrrrrrrogk/kgggggggggggggk/kkkkkkkkkkkkkkk',
  '....g....../...gog...../..gowog..../..gowrg..../...grg...../.kkkgkkk.../kssagssbk../.kg ggggk.../..ksgbk..../..kbgbk..../..kbgbk..../.ksgggsk.../kbbbbbbbk..',
  '.....j...../...ljljl.../.jljsljjj../..jjjjlj.../.kasssssk../..kbbgbk.../.kassggbk../kassbbbbbk./kggggggggk./ksbbbbbbbk./.kbbvvvbk../..kkkkkk...',
].map((rows) =>
  sprite((B, L, D) =>
    D(
      -Math.floor(
        rows.split('/').reduce((l, m) => Math.max(l, m.length), 0) / 2,
      ),
      -rows.split('/').length,
      rows,
    ),
  ),
)
const icons = Array.from({ length: 10 }, (_, i) =>
  sprite((B, L, D) => {
    let color = [pal.l, t, gold, o, w, a, cor, o, t, pal.l][i]
    D(
      -5,
      -11,
      '....ggg..../...gbwbg.../..gbbabbg../.gbvvvvvbg./gbvvvkvvvbg/gavvkkkvvag/gbvvvkvvvbg/.gbvvvvvbg./..gbbabbg../...gbwbg.../....ggg....',
    )
    let mark = [
      '..X../.XXX./XXXXX/XXXX./..X..',
      '..X.X/.X.X./X.X../.X.X./..X.X',
      '..X../.XXX./X.X.X/..X../..X..',
      '...XX/..XX./.XXX./.XX../XX...',
      'X...X/.X.X./..X../.X.X./X...X',
      'XXXXX/X...X/X...X/.X.X./..X..',
      '..X../X.X.X/.XXX./.X.X./..X..',
      'X.X.X/XXXXX/.XXX./.XXX./..X..',
      'X.X.X/..X../XXXXX/..X../X.X.X',
      'X...X/XX.XX/.XXX./..X../.X.X.',
    ][i]
    mark.split('/').forEach((l, y) =>
      [...l].forEach((ch, x) => {
        if (ch === 'X') B(x - 2, y - 8, 1, 1, color)
      }),
    )
  }),
)
function populate(j, z) {
  z.objects = []
  for (let i of [-1, 1]) {
    z.objects.push({ x: 240 + i * 48, y: 81, id: 2 })
    if (j !== 10) z.objects.push({ x: 240 + i * 175, y: 202, id: 3 })
  }
  if ([3, 9, 11].includes(j))
    z.objects.push({ x: 240, y: 151, id: j === 11 ? 1 : 0 })
  if ([2, 6, 8].includes(j)) z.wave = ['12', '103', '231'][[2, 6, 8].indexOf(j)]
}
function interactObject() {
  let u = rooms[room].objects.find((e) => e.id < 2 && dist(e, p) < 32)
  if (!u) return false
  rooms[room].objects = rooms[room].objects.filter((e) => e !== u)
  p.hp = min(p.max, p.hp + (room === 9 ? 100 : 35))
  msg(room === 11 ? 'Relíquia perdida' : 'Fonte restaurada • vida recuperada')
  sound(455, 0.5, 1600)
  spray(u, t, 28)
  if (room !== 9) reward()
  return true
}
function breakPots(a) {
  for (let e of rooms[room].objects)
    if (e.id === 3 && dist(e, p) < 46 && cos(angle(p, e) - a) > -0.1) {
      e.id = -1
      spray(e, gold)
      sound(300, 0.17, 58, 'square')
      p.hp = min(p.max, p.hp + 4)
    }
}
function propDraw(u) {
  if (u.id < 0) return
  shadow(u.x, u.y, 8)
  drawSprite(props[u.id], u.x, u.y)
  if (u.id !== 3)
    glow(
      u.x,
      u.y - 13,
      15 + sin(time * 6 + u.x) * 2,
      u.id === 2 ? '#ff842294' : '#54ffe69a',
    )
  if (u.id < 2)
    label(
      dist(u, p) < 32
        ? touch || pad
          ? 'B  Usar'
          : 'E  Usar'
        : u.id
          ? 'Tesouro'
          : 'Fonte',
      u.x,
      u.y - 26,
      8,
      gold,
    )
}
