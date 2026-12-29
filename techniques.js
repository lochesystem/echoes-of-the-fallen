// Sequence follow-up strikes on the simulation clock.
let sequence = [],
  echoes = []
function specialMove(a, d) {
  let count = [4, 8, 2, 5][weapon]
  sequence = Array.from({ length: count }, (_, i) => ({
    delay: 0.09 + i * (weapon === 2 ? 0.17 : 0.085),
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
      pulse(p, gold, radius)
      shake = 5
      sound(115, 0.23, 25, 'sawtooth')
      for (let u of targets)
        if (dist(u, p) < radius + u.r) hit(u, d * 0.18, false)
      continue
    }
    if (weapon === 3 && dist(e, p) < 165) {
      let x = p.x,
        y = p.y
      move(p, e.x - p.x + (i % 2 ? 1 : -1) * 16, e.y - p.y + 5)
      echoes.push({ x, y, tx: p.x, ty: p.y, life: 0.17, teleport: true })
      p.inv = max(p.inv, 0.17)
    }
    a = angle(p, e)
    let theta = a + (i % 2 ? 1 : -1) * 0.7
    echoes.push({ x: p.x, y: p.y - 11, theta, life: 0.19 })
    p.face = a
    p.atk = p.duration = 0.13
    p.spin = false
    p.range = 47
    p.combo = i % 2
    if (dist(e, p) < (weapon === 3 ? 50 : 94)) hit(e, d * 0.24, false)
    sound(950, 0.09, 96, 'sawtooth')
  }
  sequence = sequence.filter((evt) => evt.delay > 0)
}
function trails() {
  for (let e of echoes) {
    ctx.globalAlpha = clamp(e.life * 5, 0, 1)
    if (e.teleport) {
      drawSprite(frames[5][3], e.x, e.y)
      ctx.beginPath()
      ctx.moveTo(e.x, e.y - 9)
      ctx.lineTo(e.tx, e.ty - 9)
      ctx.strokeStyle = t
      ctx.lineWidth = 2
      ctx.stroke()
    } else {
      for (let i = 0; i < 3; i++)
        arc(
          e.x,
          e.y,
          37 + (1 - e.life * 5) * 9 - i * 2,
          i === 0 ? w : t,
          e.theta - 1.38,
          e.theta + 1.38,
          2,
        )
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
