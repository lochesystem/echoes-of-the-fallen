const { sin, cos, atan2, hypot, random, PI, abs, round, min, max } = Math,
  tau = PI * 2
const bg = [
  'assets/0.webp',
  'assets/1.webp',
  'assets/2.webp',
  'assets/3.webp',
  'assets/4.webp',
  'assets/5.webp',
].map((src) => Object.assign(new Image(), { src }))
const tracks = [
  'assets/0.mp3',
  'assets/1.mp3',
  'assets/2.mp3',
  'assets/3.mp3',
  'assets/4.mp3',
].map((src) => Object.assign(new Audio(src), { loop: true }))
let ac,
  track,
  save = { kills: 0, mini: false, wins: 0, music: 5, fx: 6, dz: 2 }
try {
  Object.assign(save, JSON.parse(localStorage.echoes01 || '{}'))
} catch {}
function persist() {
  try {
    localStorage.echoes01 = JSON.stringify(save)
  } catch {}
}
function music() {
  let next =
    tracks[
      mode === 'win'
        ? 4
        : ['home', 'arms', 'gallery', 'book', 'intro', 'credits'].includes(mode)
          ? 3
          : mode === 'play' && mobs.length
            ? room === 10
              ? 2
              : 1
            : 0
    ]
  if (track !== next) {
    track?.pause()
    track = next
    if (track === tracks[4] || track === tracks[2]) track.currentTime = 0
    track.loop = track !== tracks[4]
  }
  track.volume = save.music * 0.065
  track.playbackRate = room === 10 && mode === 'play' ? 1.08 : 1
  if (ac && track.paused && !track.ended) track.play().catch(() => {})
}
function sound(freq = 600, len = 0.09, end = 120, wave = 'triangle') {
  if (!ac || !save.fx) return
  let osc = ac.createOscillator(),
    gain = ac.createGain(),
    now = ac.currentTime
  osc.type = wave
  osc.frequency.value = freq
  osc.frequency.exponentialRampToValueAtTime(end, now + len)
  gain.gain.value = 0.019 * save.fx
  gain.gain.exponentialRampToValueAtTime(0.0001, now + len)
  osc.connect(gain).connect(ac.destination)
  osc.start()
  osc.stop(now + len)
}
const weapons = [
  'Lâmina do Exílio',
  'Arco das Profundezas',
  'Martelo do Guardião',
  'Adagas Gêmeas',
]
const relics = [
  'Seiva • +5 vida por abate',
  'Vento • esquiva mais rápida',
  'Ímpeto • ataques 20% mais rápidos',
  'Raio • dano em cadeia',
  'Espinho • +35% de dano',
  'Lua • escudo a cada 9 s',
  'Cinza • explosão ao abater',
  'Fúria • dano duplo sob 40 PV',
  'Sol • especial mais frequente',
  'Raiz • +35 vida máxima',
]
const names = [
  'Santuário das Raízes',
  'Pátio das Folhas',
  'Galeria dos Vigias',
  'Fonte das Marés',
  'Claustro Submerso',
  'Guardião de Coral',
  'Ponte dos Ecos',
  'Jardim do Silêncio',
  'Câmara Rubra',
  'Última Vigília',
  'Orynn, o Último Vigia',
  'Cripta Oculta',
]
let fallen = 0,
  transition = 0
let mode = 'intro',
  sel = 0,
  room = 0,
  p = {},
  mobs = [],
  walls = [],
  shots = [],
  fx = [],
  time = 0,
  freeze = 0,
  shake = 0,
  choice = [],
  rooms = [],
  intro = 0,
  notice = '',
  ttl = 0,
  weapon = 0,
  items = [],
  special = 0,
  held = 0,
  buffer = 0,
  originMode = 'home',
  victory = 0
let dist = (u, v) => hypot(u.x - v.x, u.y - v.y),
  angle = (u, v) => atan2(v.y - u.y, v.x - u.x),
  clamp = (v, l, h) => max(l, min(h, v)),
  has = (i) => items.includes(i)
function menu(m) {
  mode = m
  sel = held = buffer = 0
  music()
}
function msg(m, d = 2) {
  notice = m
  ttl = d
}
function startRun(i) {
  fallen = 0
  weapon = i
  items = []
  victory = special = freeze = shake = 0
  p = {
    hp: 100,
    max: 100,
    inv: 0,
    dash: 0,
    cd: 0,
    atk: 0,
    wait: 0,
    combo: -1,
    face: -PI / 2,
    dir: 1,
    walk: 0,
    shield: 0,
    regen: 0,
    r: 7,
  }
  rooms = [
    '',
    '00',
    '102',
    '',
    '1203',
    '4',
    '2210',
    '331',
    '20131',
    '',
    '5',
    '',
  ].map((pack, j) => {
    let walls = []
    if ([1, 2, 4, 6, 7, 8].includes(j)) {
      let u = 70 + random() * 50
      for (let m of [-1, 1])
        for (let n of [-1, 1])
          if (random() > 0.24)
            walls.push({ x: 240 + m * u, y: 155 + 39 * n, r: 13 })
    }
    return {
      pack,
      walls,
      visited: false,
      clear: false,
      art: [0, 5, 0, 1, 4, 1, 4, 5, 2, 0, 2, 2][j],
    }
  })
  if (random() < 0.5) [rooms[6], rooms[7]] = [rooms[7], rooms[6]]
  rooms.forEach((z, i) => populate(i, z))
  enter(0)
}
function bridge() {
  return rooms[room]?.art === 4
}
function enter(j, back = false) {
  sequence = []
  echoes = []
  room = j
  let z = rooms[j]
  z.visited = true
  walls = z.walls
  shots = []
  fx = []
  Object.assign(p, {
    x: 240,
    y: bridge() ? (back ? 119 : 171) : back ? 100 : 213,
    atk: 0,
    dash: 0,
    inv: 0.6,
  })
  mobs = z.clear ? [] : spawn(z.pack)
  if (bridge()) {
    for (let e of walls) e.y = e.y > 150 ? 164 : 115
    for (let e of z.objects) e.y = e.y > 150 ? 172 : 97
  }
  intro = j === 10 ? 2 : 0
  p.dir = back ? 0 : 1
  p.walk = p.stride = 0
  p.combo = -1
  p.wait = 0
  p.contact = null
  p.nextAction = null
  p.left = false
  p.face = back ? PI / 2 : -PI / 2
  p.flash = 0
  menu('play')
  msg(j === 0 ? 'Aproxime-se do selo ao norte' : names[j])
  if (z.objects.some((o) => o.id < 2 && o.id >= 0))
    msg(j === 11 ? 'Abra o baú' : 'Use a fonte para recuperar vida')
  if (!mobs.length) z.clear = true
  transition = 0.26
}
function move(u, dx, dy) {
  u.x += dx
  u.y += dy
  for (let h of walls) {
    let d = dist(u, h),
      r = u.r + h.r
    if (d < r) {
      let a = angle(h, u)
      u.x += cos(a) * (r - d)
      u.y += sin(a) * (r - d)
    }
  }
  u.x = clamp(u.x, 37, 443)
  u.y = clamp(u.y, bridge() ? 100 : 82, bridge() ? 180 : 225)
}
function interact() {
  if (interactObject() || mobs.length || victory) return
  if (room === 4 && p.x < 85 && abs(p.y - 155) < 40) return enter(11)
  if (abs(p.x - 240) > 45) return msg('Procure o selo luminoso', 1)
  if (p.y <= (bridge() ? 128 : 119) && room !== 11) enter(room + 1)
  else if (p.y >= (bridge() ? 156 : 189) && room)
    enter(room === 11 ? 4 : room - 1, true)
}
function reward() {
  let pool = relics.map((_, i) => i).filter((i) => !has(i))
  choice = []
  while (choice.length < 3 && pool.length)
    choice.push(pool.splice(Math.floor(random() * pool.length), 1)[0])
  if (choice.length) menu('gift')
}
function spray(u, color, n = 12) {
  for (let i = 0; i < n; i++) {
    let a = random() * tau,
      h = 20 + random() * 85
    fx.push({
      x: u.x,
      y: u.y - 9,
      dx: h * cos(a),
      dy: h * sin(a),
      life: 0.16 + random() * 0.22,
      color,
    })
  }
}
function pulse(u, color, r) {
  fx.push({ x: u.x, y: u.y, life: 0.25, r, color, dx: 0, dy: 0 })
}
function hurt(d) {
  if (p.inv > 0 || victory || fallen) return
  if (p.shield) {
    p.shield = 0
    p.regen = 9
    p.inv = 0.4
    return
  }
  p.hp -= d
  p.flash = 0.3
  p.inv = 0.78
  shake = 5
  spray(p, cor)
  sound(170, 0.32, 35, 'sawtooth')
  pad?.vibrationActuator
    ?.playEffect?.('dual-rumble', {
      duration: 85,
      strongMagnitude: 0.45,
      weakMagnitude: 0.55,
    })
    ?.catch(() => {})
  if (p.hp <= 0) {
    p.hp = 0
    p.contact = null
    p.atk = p.dash = 0
    fallen = 1
    spray(p, cor, 25)
  }
}
function hit(e, d, chain = true) {
  if (e.hp <= 0 || e.air > 0) return
  if (e.type === 3 && weapon !== 2 && cos(angle(e, p) - e.face) > 0.6) d *= 0.6
  if (weapon === 3 && cos(angle(e, p) - e.face) < -0.3) d *= 1.6
  e.hp -= d
  e.hit = 0.11
  burst(e.x, e.y - 10, 4, weapon, weapon === 2 ? 0.8 : 0.54, 0.125)

  shake = weapon === 2 ? 3 : 1
  freeze = 0.034
  sound(230, 0.11, 40, 'square')
  if (e.type < 4) move(e, cos(angle(p, e)) * 4, sin(angle(p, e)) * 4)
  if (chain && has(3)) {
    let z = mobs.find((z) => z !== e && z.hp > 0 && dist(z, e) < 90)
    if (z) hit(z, 9, false)
  }
  if (e.hp <= 0) {
    save.kills++
    if (e.type === 4) save.mini = true
    if (has(0)) p.hp = min(p.max, p.hp + 5)
    spray(e, gold, 10)
    pulse(e, o, has(6) ? 55 : 21)
    if (has(6))
      for (let z of mobs) if (dist(z, e) < 55 && z.hp > 0) hit(z, 20, false)
    persist()
  }
}
function shoot(e, a, v, d, good = false, pierce = false) {
  shots.push({
    x: e.x,
    y: e.y,
    dx: v * cos(a),
    dy: v * sin(a),
    d,
    good,
    pierce,
    seen: [],
    life: 3,
  })
}
function strike(charged = false, ult = false) {
  if (p.dash > 0 || intro || victory || fallen) return
  if (ult && special > 0) return
  if (p.contact && (charged || ult)) {
    p.contact.next = ult ? 'ult' : 'heavy'
    return
  }
  if (!ult && p.wait > 0 && !charged) {
    buffer = 0.12
    return
  }
  buffer = 0
  let target = mobs
    .filter((e) => e.hp > 0)
    .sort((e, h) => dist(e, p) - dist(h, p))[0]
  p.face = aim ?? (target ? angle(p, target) : p.face)
  let a = p.face

  if (ult) {
    special = has(8) ? 4.5 : 7
    p.inv = 0.35
  }
  p.combo = p.wait < -0.38 ? 0 : (p.combo + 1) % 3
  if (!p.walk) {
    p.dir = abs(sin(a)) > 0.72 ? (sin(a) > 0 ? 0 : 1) : 2
    p.left = p.dir === 2 && cos(a) < 0
  }
  p.wait = [0.42, 0.46, 0.65, 0.32][weapon] * (has(2) ? 0.8 : 1)
  if (ult) p.wait = max(p.wait, [0.76, 0.61, 0.82, 0.9][weapon])
  p.atk = p.duration = ult ? 0.52 : p.wait
  if (charged) p.atk = p.duration * (1 - (weapon === 2 ? 10 : 8) / 32)
  p.ult = ult
  p.heavy = charged
  p.spin = ult || weapon === 2 || (!weapon && p.combo === 2)
  let d =
    [17, 18, 36, 11][weapon] *
    (charged ? 2.2 : 1) *
    (ult ? 2.25 : 1) *
    (has(4) ? 1.35 : 1) *
    (has(7) && p.hp < 40 ? 2 : 1)

  p.range = [44, 0, 52, 32][weapon] + (ult ? 43 : charged ? 12 : 0)
  p.contact = {
    a,
    d,
    charged,
    ult,
    at: p.duration * (1 - contactFrame[weapon] / 32),
    combo: p.combo,
    spin: p.spin,
    range: p.range,
  }
}
function contact({ a, d, charged, ult, combo, spin, range }) {
  sound(ult ? 970 : 510, 0.105, 65, 'triangle')
  breakPots(a)
  if (ult) specialMove(a, d)
  if (weapon === 1) {
    for (let i = ult ? -5 : 0; i <= (ult ? 5 : 0); i++)
      shoot(p, a + i * 0.15, 335, d, true, charged || ult)
    return
  }

  if (weapon === 2) {
    burst(p.x, p.y, 2, 2, range / 46, 0.34)
    let head = { x: p.x + cos(a) * 28, y: p.y + sin(a) * 28 }
    burst(head.x, head.y - 7, 4, 2, 1.1)
    spray(head, gold, 8)
  }
  for (let e of mobs)
    if (dist(e, p) < range + e.r && (spin || cos(angle(p, e) - a) > 0.05))
      hit(e, d * (combo === 2 ? 1.3 : 1))
}
function enemy(e, h) {
  let d = dist(p, e),
    big = e.type >= 4,
    boss = e.type === 5
  e.hit -= h
  e.swing -= h
  e.wait -= h
  if (boss && !e.phase && e.hp <= e.max / 2) {
    e.phase = true
    e.cycle = 4
    msg('O núcleo despertou')
    spray(e, o, 60)
  }
  if (e.air > 0) {
    e.air -= h
    let f = 1 - max(0, e.air) / 0.52
    e.x = e.from.x + (e.target.x - e.from.x) * f
    e.y = e.from.y + (e.target.y - e.from.y) * f
    if (e.air <= 0) {
      shake = 6
      pulse(e, o, 48)
      spray(e, gold, 32)
      sound(135, 0.27, 33)
      if (dist(p, e) < 48) hurt(23)
    }
    return
  }
  if (e.run > 0) {
    e.run -= h
    move(e, cos(e.face) * 265 * h, sin(e.face) * 265 * h)
    if (dist(e, p) < e.r + 8) hurt(big ? 18 : 12)
    return
  }
  if (e.wind > 0) {
    e.wind -= h
    if (e.wind <= 0) {
      e.swing = 0.235
      sound(145, 0.23, 34)
      if (e.kind === 'leap') {
        e.from = { x: e.x, y: e.y }
        e.air = 0.52
      }
      if (e.kind === 'dash') e.run = 0.39
      if (e.kind === 'ring' || e.kind === 'shot') {
        let n = e.kind === 'ring' ? 12 : 1
        for (let j = 0; j < n; j++) shoot(e, e.face + (j * tau) / n, 108, 12)
      }
      if (e.kind === 'root')
        for (let i = 0; i < 6; i++) spray(e.target, pal.l, 4)
      if (e.kind === 'slam' || e.kind === 'root') {
        let u = e.kind === 'root' ? e.target : e
        pulse(u, o, e.rad)
        if (dist(u, p) < e.rad) hurt(big ? 20 : 13)
      }
      e.wait = e.phase ? 0.38 : big ? 0.68 : 1.1
    }
    return
  }
  if (e.swing > 0) return
  if (d < e.r + 4) move(p, cos(angle(e, p)) * h * 80, sin(angle(e, p)) * h * 80)
  e.face = angle(e, p)
  if (e.wait <= 0 && d < [31, 103, 350, 44, 145, 180][e.type]) {
    e.kind = big
      ? [
          'dash',
          'slam',
          'ring',
          'root',
          ...(e.phase ? ['leap', 'ring', 'dash'] : []),
        ][e.cycle++ % (e.phase ? 7 : 4)]
      : ['slam', 'dash', 'shot', 'slam'][e.type]
    e.rad =
      e.kind === 'leap'
        ? 48
        : big
          ? e.kind === 'root'
            ? 39
            : 66
          : e.type === 3
            ? 47
            : 33
    e.target = { x: p.x, y: p.y }
    e.wind = e.total = e.phase ? 0.57 : e.type === 0 ? 0.56 : 0.8
    return
  }
  let speed =
    e.speed * h * (e.type === 2 && d < 108 ? -1 : d < e.r + 10 ? 0 : 1)
  let a = e.face + (e.type === 1 ? 0.56 * sin(time * 4) : 0)
  if (speed > 0)
    for (let u of walls) {
      let toward = angle(e, u),
        diff = Math.atan2(sin(a - toward), cos(a - toward))
      if (dist(e, u) < u.r + e.r + 8 && abs(diff) < 1.3)
        a = toward + (diff >= 0 ? 1 : -1) * 1.58
    }
  let ox = e.x,
    oy = e.y
  move(e, cos(a) * speed, sin(a) * speed)
  e.step = (e.step + hypot(e.x - ox, e.y - oy) / (big ? 19 : 14)) % 2
  for (let z of mobs)
    if (z !== e && dist(e, z) < z.r + e.r)
      move(e, cos(angle(z, e)) * h * 45, sin(angle(z, e)) * h * 45)
}
function update(h) {
  time += h
  ttl -= h
  transition = max(0, transition - h)
  shake = max(0, shake - 34 * h)
  if (mode === 'intro' && time > 1.6) menu('home')
  if (mode !== 'play') return
  if (intro > 0) {
    intro = max(0, intro - h)
    if (!intro) {
      shake = 5
      sound(90, 0.5, 32)
    }
    return
  }
  if (freeze > 0) {
    freeze -= h
    return
  }
  for (let f of fx) {
    f.x += f.dx * h
    f.y += f.dy * h
    f.life -= h
  }
  fx = fx.filter((f) => f.life > 0)
  if (fallen > 0) {
    fallen -= h
    if (fallen <= 0) {
      fallen = 0
      menu('dead')
    }
    return
  }
  if (victory) {
    victory -= h
    if (victory <= 0) menu('win')
    return
  }
  for (let key of ['wait', 'atk', 'inv', 'flash', 'dash', 'cd', 'regen'])
    p[key] -= h
  if (has(5) && p.regen <= 0) p.shield = 1
  special = max(0, special - h)
  let [x, y] = movement(),
    len = hypot(x, y)
  if (p.dash > 0) {
    move(p, cos(p.da) * 363 * h, sin(p.da) * 363 * h)
    spray(p, t, 1)
  } else if (len > 0.08) {
    let speed =
      ((105 * h) / max(1, len)) * (p.atk > 0 && weapon !== 1 ? 0.52 : 1)
    let ox = p.x,
      oy = p.y
    move(p, x * speed, y * speed)
    let dx = p.x - ox,
      dy = p.y - oy
    pace(hypot(dx, dy), dx, dy)
    if (p.atk <= 0 && p.walk) p.face = atan2(dy, dx)
  } else p.walk = 0
  if (p.contact && weapon !== 1) {
    const e = p.contact
    const start =
      p.duration * (1 - (e.charged ? (weapon === 2 ? 10 : 8) : 0) / 32)
    const t = clamp((start - p.atk) / (start - e.at), 0, 1)
    const d = (e.charged ? 28 : e.ult && weapon === 3 ? 41 : 5) * t * t * t
    const delta = d - (e.travel || 0)
    move(p, cos(e.a) * delta, sin(e.a) * delta)
    e.travel = d
  }
  if (p.contact && p.atk <= p.contact.at) {
    let event = p.contact
    p.contact = null
    contact(event)
    if (event.next) p.nextAction = event.next
  }
  if (p.nextAction && p.atk <= 0) {
    let next = p.nextAction
    p.nextAction = null
    strike(next === 'heavy', next === 'ult')
  }
  if (held) held += h
  if (buffer > 0) {
    buffer -= h
    if (p.wait <= 0) {
      buffer = 0
      strike()
    }
  }
  advanceMoves(h)
  for (let e of mobs) if (e.hp > 0) enemy(e, h)
  for (let z of shots) {
    z.x += z.dx * h
    z.y += z.dy * h
    z.life -= h
    if (walls.some((u) => dist(z, u) < 12)) {
      z.life = 0
      continue
    }
    if (z.good) {
      for (let e of mobs)
        if (dist(z, e) < e.r + 4 && !z.seen.includes(e)) {
          hit(e, z.d)
          z.seen.push(e)
          if (!z.pierce) {
            z.life = 0
            break
          }
        }
    } else if (dist(z, p) < 10) {
      hurt(z.d)
      z.life = 0
    }
  }
  shots = shots.filter(
    (z) => z.life > 0 && z.x > 20 && z.x < 460 && z.y > 60 && z.y < 245,
  )
  mobs = mobs.filter((e) => e.hp > 0)
  if (mode !== 'play' || fallen) return
  if (!mobs.length && !rooms[room].clear) {
    let z = rooms[room]
    if (z.wave) {
      mobs = spawn(z.wave)
      z.wave = null
      shots = []
      msg('Reforços • segunda onda', 1.3)
      sound(110, 0.4, 55)
      for (let e of mobs) {
        if (dist(e, p) < 65) e.x = p.x < 240 ? 370 : 110
        spray(e, o, 18)
      }
      return
    }
    rooms[room].clear = true
    shots = []
    music()
    sound(390, 0.4, 1400)
    if (room === 10) {
      save.wins++
      persist()
      victory = 1.6
      shake = 8
      return
    }
    msg(room === 5 ? 'Martelo liberado no arsenal' : 'Selo aberto')
    p.hp = min(p.max, p.hp + 8)
    reward()
  }
  if (
    !mobs.length &&
    abs(p.x - 240) < 25 &&
    p.y < (bridge() ? 104 : 86) &&
    room !== 11 &&
    movement()[1] < -0.2
  )
    enter(room + 1)
}

function spawn(pack) {
  return [...pack].map((digit, i) => {
    let type = +digit,
      hp = [42, 34, 32, 74, 240, 630][type]
    return {
      x: [240, 85, 395, 70, 410][i],
      y: (bridge() ? [114, 118, 119, 153, 154] : [120, 137, 145, 190, 191])[i],
      hp,
      max: hp,
      type,
      r: [9, 9, 8, 11, 16, 22][type],
      speed: [36, 49, 32, 24, 34, 41][type],
      wait: 0.65 + i * 0.22,
      wind: 0,
      step: 0,
      swing: 0,
      hit: 0,
      face: 1,
      cycle: 0,
      run: 0,
      phase: false,
    }
  })
}
