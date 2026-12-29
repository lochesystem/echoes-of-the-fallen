// Sequence follow-up strikes on the simulation clock.
let sequence = [],
  echoes = []
function specialMove(a, d) {
  let count = [4, 8, 2, 5][weapon]
  sequence = Array.from({ length: count }, (_, i) => ({
    delay: 0.21 + i * (weapon === 2 ? 0.23 : 0.135),
    i,
    a,
    d,
  }))
}
function advanceMoves(h) {
  for (let e of echoes) e.life -= h
  echoes = echoes.filter((e) => e.life > 0)
  for (let event of sequence) {
    event.delay -= h
    if (event.delay > 0) continue
    let { a, d, i } = event
    let targets = mobs
      .filter((e) => e.hp > 0)
      .sort((u, v) => dist(p, u) - dist(p, v))
    if (!targets.length) break
    let e = targets[weapon === 3 ? i % targets.length : 0]
    if (weapon === 1) {
      let q = targets[i % targets.length]
      let x = q.x + (random() - 0.5) * 15
      shoot({ x, y: q.y - 68 }, PI / 2, 318, d * 0.19, true, true)
      sound(750, 0.07, 310)
      continue
    }
    if (weapon === 2) {
      let radius = 63 + i * 26
      burst(p.x, p.y, 2, 2, radius / 46, 0.32)
      shake = 5
      sound(115, 0.23, 25, 'sawtooth')
      for (let u of targets)
        if (dist(u, p) < radius + u.r) hit(u, d * 0.18, false)
      continue
    }
    if (weapon === 3 && dist(e, p) < 165 && !p.contact) {
      let x = p.x,
        y = p.y
      move(p, e.x - p.x + (i % 2 ? 1 : -1) * 16, e.y - p.y + 5)
      echoes.push({ x, y, tx: p.x, ty: p.y, life: 0.17, teleport: true })
      p.inv = max(p.inv, 0.17)
    }

    // The spectral follow-ups are separate hits, not new player actions.
    if (dist(e, p) >= (weapon === 3 ? 50 : 94)) continue
    echoes.push({ x: e.x, y: e.y - 13, theta: i % 2 ? 1 : -1, life: 0.12 })
    hit(e, d * 0.24, false)
    sound(950, 0.09, 96, 'sawtooth')
  }
  sequence = sequence.filter((evt) => evt.delay > 0)
}
function trails() {
  for (let e of echoes) {
    ctx.globalAlpha = clamp(e.life * 5, 0, 1)
    if (e.teleport) {
      drawSprite(evasions[3][2][3], e.x, e.y)
      printCel(6, 12 * (1 - e.life / 0.17), e.x, e.y - 10, 0, 0.72, 3)
    } else {
      let t = 1 - e.life / 0.12
      for (let j = 0; j < 21; j++) {
        let x = j - 10
        if (j > t * 42 || j < t * 42 - 22) continue
        rect(e.x + x, e.y + e.theta * x, 2, 3, weapon === 3 ? '#d9b1ff' : jade)
        rect(e.x + x, e.y + e.theta * x, 2, 1, '#e6ffef')
      }
    }
    ctx.globalAlpha = 1
  }
}
function bossEffect(e) {
  if (e.type !== 5) return
  if (intro > 0) {
    let y = round(90 + 20 * (2 - intro))
    glow(e.x, e.y - 44, 20 + 8 * sin(time * 5), '#ffa32fb0')
    for (let i = -1; i <= 1; i += 2)
      for (let j = 0; j < 14; j++)
        rect(e.x + i * (33 + j), y - j * 3, 2, 2, gold)
  }
  if (e.phase) {
    for (let j = 0; j < 12; j++) {
      let ang = time + (j * tau) / 12
      rect(e.x + cos(ang) * 27, e.y - 42 + sin(ang) * 25, 2, 2, gold)
    }
  }
}
