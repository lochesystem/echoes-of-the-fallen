const ctx = view.getContext('2d')
ctx.scale(2, 2)
ctx.imageSmoothingEnabled = false
function rect(x, y, width, height, color) {
  ctx.fillStyle = color
  ctx.fillRect(round(x), round(y), round(width), round(height))
}
function label(
  str,
  x,
  y,
  size = 9,
  color = w,
  align = 'center',
  font = 'monospace',
) {
  ctx.font = 'bold ' + size + 'px ' + font
  ctx.textAlign = align
  ctx.fillStyle = '#041023'
  ctx.fillText(str, x + 1, y + 1)
  ctx.fillStyle = color
  ctx.fillText(str, x, y)
}
function arc(x, y, r, color, start = 0, end = tau, width = 1, scale = 1) {
  ctx.beginPath()
  ctx.ellipse(x, y, r, r * scale, 0, start, end)
  ctx.strokeStyle = color
  ctx.lineWidth = width
  ctx.stroke()
}
function glow(x, y, r, col) {
  let gr = ctx.createRadialGradient(x, y, 0, x, y, r)
  gr.addColorStop(0, col)
  gr.addColorStop(1, col.slice(0, 7) + '00')
  rect(x - r, y - r, 2 * r, 2 * r, gr)
}
function drawSprite(z, x, y, size = 1, flip = false, flash = false) {
  ctx.save()
  ctx.translate(round(x), round(y))
  ctx.scale(flip ? -size : size, size)
  if (flash) ctx.filter = 'brightness(3)'
  ctx.drawImage(z, -32, -62)
  ctx.restore()
}
function shadow(x, y, r) {
  ctx.fillStyle = '#02142495'
  ctx.beginPath()
  ctx.ellipse(x, y, r, r * 0.35, 0, 0, tau)
  ctx.fill()
}
function seal(x, y, down = false) {
  let q = sin(time * 4) * 2
  glow(x, y, 27, '#5cffe889')
  arc(x, y, 14, t, 0, tau, 1, 0.32)
  for (let i = -5; i <= 5; i++)
    rect(x + i, y - 10 + q + (down ? -1 : 1) * abs(i), 2, 2, w)
  if (dist(p, { x, y }) < 39)
    label(touch || pad ? 'B' : 'E', x, y - 22, 10, gold)
}
function weaponArt(i, x, y, angle, n = 1) {
  ctx.save()
  ctx.translate(round(x), round(y))
  ctx.rotate(angle)
  ctx.scale(n, n)
  if (i === 1) {
    arc(-2, 0, 14, gold, -1.2, 1.2, 2)
    rect(3, -13, 1, 26, a)
    rect(0, 0, 20, 1, w)
  } else {
    rect(-3, -1, 17, 3, v)
    rect(0, -1, 16, 1, gold)
    if (i === 2) {
      rect(11, -8, 10, 17, k)
      rect(12, -7, 8, 15, s)
      rect(12, -5, 8, 3, gold)
      rect(12, 3, 8, 3, gold)
      rect(15, -2, 3, 5, t)
    } else {
      let l = i ? 10 : 18
      rect(5, -5, 2, 11, gold)
      rect(7, -2, l, 4, b)
      rect(7, -2, l, 2, w)
      rect(7, 0, l - 2, 1, t)
      rect(7 + l, -2, 2, 1, w)
    }
  }
  ctx.restore()
}
function kael() {
  let f = p.atk > 0 ? 1 - p.atk / p.duration : 0
  let row =
    p.dash > 0
      ? 5
      : p.atk > 0
        ? 4
        : p.walk
          ? p.dir
          : p.dir === 0
            ? 3
            : p.dir + 5
  let j =
    row === 5
      ? 7 - Math.floor(p.dash * 40)
      : row === 4
        ? Math.floor(f * 8)
        : Math.floor(p.walk || time * 8) % 8
  let x = p.x,
    y = p.y,
    A = p.face
  shadow(x, y, 11)
  if (fallen) {
    ctx.save()
    ctx.globalAlpha = min(1, fallen * 2)
    drawSprite(downFrames[min(7, Math.floor((1 - fallen) * 13))], x, y)
    ctx.restore()
    return
  }
  if (p.shield) arc(x, y - 12, 17, t)
  if (held > 0.45) glow(x, y - 12, 24, '#ffcc6999')
  if (p.dash > 0)
    for (let i = 3; i > 0; i--) {
      ctx.globalAlpha = 0.35 / i
      drawSprite(
        frames[row][j],
        x - i * cos(p.da) * 7,
        y - i * sin(p.da) * 7,
        1,
        cos(A) < 0,
      )
      ctx.globalAlpha = 1
    }
  drawSprite(
    row === 4 ? combos[p.ult ? 3 : p.heavy ? 4 : p.combo][j] : frames[row][j],
    x,
    y,
    1,
    (row === 2 || row === 7 || row === 4 || row === 5) && cos(A) < 0,
    p.flash > 0 && sin(time * 36) > 0,
  )
  if (p.atk > 0) {
    let dir = p.combo === 1 ? -1 : 1,
      theta =
        A +
        (weapon === 1
          ? 0
          : (min(1, f * 1.45) - 0.5) * (p.spin ? tau : 2.8) * dir)
    if (weapon !== 1) {
      let radius = p.range * (0.7 + 0.3 * sin(PI * f))
      for (let i = 0; i < 10; i++) {
        ctx.globalAlpha = (1 - f) * (0.9 - i * 0.085)
        let q = theta - i * 0.17 * dir
        arc(
          x,
          y - 10,
          radius - i * 0.65,
          i < 2 ? w : p.heavy ? gold : t,
          q - 0.18,
          q + 0.18,
          i < 2 ? 2 : 4,
        )
      }
      ctx.globalAlpha = 1
    }
    weaponArt(weapon, x + cos(theta) * 7, y - 10 + sin(theta) * 7, theta, 1.28)
    if (weapon === 3) weaponArt(3, x, y - 10, theta + PI)
  } else if (aim !== null)
    rect(x + cos(aim) * 20 - 1, y - 12 + sin(aim) * 20, 2, 2, t)
}
function danger(e) {
  let u = ['root', 'leap'].includes(e.kind) ? e.target : e,
    v = 1 - e.wind / e.total
  if (['slam', 'root', 'leap'].includes(e.kind)) {
    arc(u.x, u.y, e.rad, '#4e0a32', 0, tau, 3)
    arc(u.x, u.y, e.rad, '#ff795c', 0, tau, 1.5)
    arc(u.x, u.y, e.rad * v, '#ff434990', 0, tau, 3)
  } else
    for (let j = 0; j < (e.kind === 'ring' ? 12 : 1); j++) {
      let a = e.face + (j * PI) / 6
      for (
        let i = 6;
        i < (e.kind === 'dash' ? 106 : e.kind === 'ring' ? 42 : 130);
        i += 5
      )
        rect(e.x + cos(a) * i, e.y + sin(a) * i, 3, 2, i < 110 * v ? gold : cor)
    }
}
function creature(e) {
  let size = [1, 1, 1, 1.15, 1.32, 1.93][e.type]
  shadow(e.x, e.y, e.r * 1.5)
  if (e.air > 0) {
    arc(e.target.x, e.target.y, 48, o, 0, tau, 2)
    arc(e.target.x, e.target.y, 48 * (1 - e.air / 0.52), cor, 0, tau, 3)
  }
  let f =
    e.wind > 0
      ? 8
      : e.wait > 0.82 || e.run > 0
        ? 9
        : Math.floor(time * 10 + e.type) % 8
  drawSprite(
    beasts[e.type][f],
    e.x,
    e.y - (e.air > 0 ? sin((PI * e.air) / 0.52) * 50 : 0),
    size,
    cos(e.face) < 0,
    e.hit > 0,
  )
  bossEffect(e)
  if (e.phase) glow(e.x, e.y - 44, 25, '#ff413688')
  if (e.type === 5 && e.wind > 0) glow(e.x, e.y - 45, 27, '#ff4020bb')
  if (e.wind > 0)
    label('!', e.x, e.y - (e.type >= 4 ? 46 : 31) * size, 13, gold)
  if (e.type !== 5 && e.hp < e.max)
    bar(e.x - 11, e.y + 4, 22, 2, e.hp / e.max, cor)
}
function bar(x, y, l, h, f, color) {
  rect(x - 1, y - 1, l + 2, h + 2, k)
  rect(x, y, l, h, v)
  rect(x, y, l * clamp(f, 0, 1), h, color)
}
function environment(i) {
  if (bg[i].naturalWidth) ctx.drawImage(bg[i], 0, 0, 480, 270)
  rect(0, 0, 480, 270, '#02123529')
  if (i === 3 || i === 5 || i === 2) {
    for (let j = 0; j < 18; j++) {
      let px = (j * 81 + time * 12 + 12 * sin(j + time)) % 480,
        py = (j * 113 + time * (13 + (j % 7))) % 270
      rect(px, py, 3, 1, i === 5 ? gold : cor)
      rect(px + round(sin(time * 3 + j)), py + 1, 2, 1, i === 5 ? o : r)
    }
  }
  for (let j = 0; j < 68; j++) {
    let x = (j * 159 + time * 6 + 6 * sin(time + j)) % 480,
      y = 270 - ((j * 47 + time * (4 + (j % 6))) % 270)
    ctx.globalAlpha = 0.54 + 0.4 * sin(j + time * 2)
    rect(x, y, j % 3 ? 1 : 2, 1, i === 2 ? o : gold)
    if (j % 6 === 0) glow(x, y, 6, '#ffe67677')
  }
  ctx.globalAlpha = 1
}
function scene() {
  ctx.save()
  if (shake > 0)
    ctx.translate(
      round((random() - 0.5) * shake),
      round((random() - 0.5) * shake),
    )
  environment(rooms[room].art)
  if (!mobs.length && !victory) {
    if (room !== 11) seal(240, bridge() ? 100 : 82)
    if (room) seal(240, bridge() ? 180 : 223, true)
    if (room === 4) seal(50, 155)
  }
  for (let e of mobs) if (e.wind > 0) danger(e)
  for (let u of [...mobs, p, ...walls, ...rooms[room].objects].sort(
    (a, b) => a.y - b.y,
  )) {
    if (u.id != null) propDraw(u)
    else if (u === p) kael()
    else if (u.type != null) creature(u)
    else {
      shadow(u.x, u.y, 15)
      ctx.globalAlpha = p.y < u.y && dist(p, u) < 29 ? 0.48 : 1
      drawSprite(columnArt, u.x, u.y, 1.25)
      ctx.globalAlpha = 1
    }
  }
  trails()
  for (let z of shots) {
    glow(z.x, z.y - 6, 14, z.good ? '#55ffeeb0' : '#ff3e399f')
    if (z.good) {
      ctx.save()
      ctx.translate(z.x, z.y - 6)
      ctx.rotate(atan2(z.dy, z.dx))
      rect(-14, -1, 15, 2, t)
      rect(-7, -1, 9, 1, w)
      ctx.restore()
      continue
    }
    arc(z.x, z.y - 6, 3, z.good ? t : cor, 0, tau, 3)
    rect(z.x - 2, z.y - 8, 4, 4, w)
  }
  for (let f of fx) {
    ctx.globalAlpha = min(1, f.life * 7)
    if (f.r) arc(f.x, f.y, f.r * max(0, 1 - f.life * 4), f.color, 0, tau, 2)
    else rect(f.x, f.y, 2, 2, f.color)
  }
  ctx.globalAlpha = 1
  ctx.restore()
  if (transition > 0) {
    ctx.globalAlpha = transition / 0.26
    rect(0, 0, 480, 270, k)
    ctx.globalAlpha = 1
  }
  rect(7, 7, 123, 30, '#040d20df')
  weaponArt(weapon, 15, 30, -0.87, 0.83)
  bar(36, 13, 85, 5, p.hp / p.max, cor)
  bar(36, 22, 85, 3, 1 - special / (has(8) ? 4.5 : 7), t)
  bar(36, 29, 85, 2, 1 - max(0, p.cd) / 0.65, gold)
  for (let [j, i] of items.entries()) drawSprite(icons[i], 14 + j * 13, 51)
  if (!touch && room !== 10) label(names[room], 468, 18, 9, w, 'right')
  if (room === 10 && mobs.length) {
    bar(151, 254, 178, 4, mobs[0].hp / 630, cor)
    label('O R Y N N', 240, 250, 8)
  }
  if (ttl > 0 || victory) {
    let yy = room === 10 ? 157 : 40
    rect(117, yy, 246, 18, '#041427db')
    label(victory ? 'O último vigia descansa' : notice, 240, yy + 12, 10, gold)
  }
  for (let i = 0; i < 11; i++)
    rect(
      13 + 6 * i,
      room === i ? 56 : 57,
      4,
      room === i ? 4 : 2,
      room === i ? gold : rooms[i].visited ? t : s,
    )
  if (!touch && !room)
    label(
      pad
        ? 'X  Golpe    A  Esquiva    Y  Especial    B  Usar'
        : 'WASD  Mover    J  Golpe    Espaço  Esquiva    K  Especial    E  Usar',
      240,
      257,
      8,
    )
  if (touch) {
    for (let [x, y, id, key] of buttons) {
      arc(x, y, 16, '#06112499', 0, tau, 14)
      arc(x, y, 21, '#bdfbf69a')
      label(key, x, y + 4, 12)
    }
    let { x, y } = joystick || { x: 59, y: 209 }
    arc(x, y, 27, '#cbfffbaa', 0, tau, 2)
    arc(
      x + clamp(stick[0], -1, 1) * 15,
      y + clamp(stick[1], -1, 1) * 15,
      8,
      '#a7ede88a',
      0,
      tau,
      10,
    )
  }
}
function menuTop() {
  return (
    {
      home: 127,
      gallery: 93,
      arms: 93,
      config: 95,
      gift: 121,
      pause: 108,
      win: 150,
      dead: 150,
    }[mode] || 211
  )
}
function menus() {
  environment(3)
  if (mode === 'intro') {
    rect(0, 0, 480, 270, '#030a18')
    label('T W I N   T A I L S', 240, 132, 16, t)
    label('S T U D I O', 240, 151)
    return
  }
  if (mode === 'home') {
    rect(0, 0, 480, 270, '#03132626')
    glow(402, 39, 57, '#57ffd82b')
    glow(240, 150, 155, '#031325df')
    label('T W I N   T A I L S', 240, 24, 8, t)
    label('ECHOES', 240, 67, 40, '#fff7ce', 'center', 'serif')
    label('O F   T H E   F A L L E N', 240, 87, 10, gold)
    label('0.1.0', 464, 259, 8, a, 'right')
  } else {
    rect(0, 0, 480, 270, '#030c20a9')
    rect(75, 27, 330, 216, '#051425f5')
    rect(92, 34, 296, 1, s)
    rect(92, 236, 296, 1, s)
    label(
      {
        gallery: 'ARSENAL',
        arms: 'ESCOLHA SUA ARMA',
        book: 'COMPÊNDIO',
        credits: 'CRÉDITOS',
        gift: 'ESCOLHA UMA RELÍQUIA',
        pause: 'PAUSA',
        config: 'CONFIGURAÇÕES',
        dead: 'O ECO SE APAGA',
        win: 'SANTUÁRIO LIBERTO',
        map: 'MAPA DO SANTUÁRIO',
      }[mode],
      240,
      59,
      13,
      gold,
    )
    if ((mode === 'arms' || mode === 'gallery') && sel < 4) {
      weaponArt(sel, 115, 72, -0.8, 0.85)
      label(
        [
          '17 • Combo de três cortes | Cortes sucessivos',
          '18 • Longa distância | Chuva de flechas',
          '36 • Lento | Abalo sísmico',
          '11 • Rápidas | Passo espectral',
        ][sel],
        240,
        211,
        9,
        t,
      )
      label(
        !unlocked(sel)
          ? [
              '',
              'Elimine 30 inimigos',
              'Derrote o Guardião de Coral',
              'Derrote Orynn',
            ][sel]
          : mode === 'arms'
            ? 'Confirme a arma para entrar'
            : [
                'Rápida • alcance médio',
                'Média • alcance longo',
                'Lenta • alcance médio',
                'Muito rápidas • alcance curto',
              ][sel],
        240,
        226,
        8,
      )
    }
    if (mode === 'book' || mode === 'credits') {
      let lines =
        mode === 'book'
          ? [
              'Abates  ' + save.kills + '     Vitórias  ' + save.wins,
              'Sentinela  •  saia do círculo',
              'Espreitador  •  desvie da investida',
              'Oráculo  •  use as colunas como escudo',
              'Devorador  •  ataque pelas costas',
              'Segure o ataque e solte para carregar',
            ]
          : [
              'Echoes of the Fallen',
              'Twin Tails Studio',
              'Arte e programação com ChatGPT',
              'Trilha instrumental original • Sound',
            ]
      lines.forEach((l, i) => label(l, 240, 88 + i * 19, 9, i ? a : t))
    }
    if (mode === 'map') {
      for (let i = 0; i < 11; i++) {
        let x = 110 + i * 26
        rect(x, 117, 23, 2, b)
        rect(x - 6, 111, 14, 14, i === room ? gold : rooms[i].visited ? t : b)
        label(i + 1, x, 104, 8)
      }
      if (rooms[11].visited)
        label('Cripta', 214, 144, 9, room === 11 ? gold : t)
      label(names[room], 240, 83, 10)
      for (let [idx, id] of items.entries())
        drawSprite(icons[id], 240 + (idx - (items.length - 1) / 2) * 17, 193)
      label(
        'Vida ' + p.hp + '/' + p.max + '   •   Relíquias ' + items.length,
        240,
        173,
        9,
        a,
      )
    }
    if (['win', 'dead'].includes(mode))
      label(
        mode === 'win'
          ? 'Adagas Gêmeas liberadas'
          : 'As armas liberadas permanecem',
        240,
        106,
        11,
        t,
      )
  }
  options().forEach((l, i) => {
    let y = menuTop() + i * 23,
      active = sel === i,
      width = mode === 'home' ? 152 : 272
    if (active) {
      rect(240 - width / 2, y - 13, width, 20, '#12605c')
      rect(240 - width / 2, y - 13, 2, 20, t)
      rect(240 + width / 2 - 2, y - 13, 2, 20, t)
    }
    if (mode === 'gift') drawSprite(icons[choice[i]], 123, y + 2)
    label(
      l,
      240,
      y + 1,
      10,
      active
        ? w
        : (mode === 'arms' || mode === 'gallery') && i < 4 && !unlocked(i)
          ? s
          : a,
    )
  })
  if (mode === 'home')
    label(
      touch
        ? 'Toque para escolher'
        : pad
          ? 'A   Confirmar     B   Voltar'
          : '↑ ↓   Escolher     Enter   Confirmar',
      240,
      253,
      8,
      a,
    )
}
let prev = 0,
  acc = 0
function draw() {
  mode === 'play' ? scene() : menus()
}
function loop(ms) {
  poll()
  acc += min(0.08, (ms - prev) / 1000)
  prev = ms
  while (acc >= 1 / 120) {
    update(1 / 120)
    acc -= 1 / 120
  }
  draw()
  requestAnimationFrame(loop)
}
requestAnimationFrame(loop)
