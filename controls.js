let keys = {},
  pad,
  last = [],
  stick = [0, 0],
  aim = null,
  touches = {},
  touch = matchMedia('(pointer:coarse)').matches,
  mouse = false,
  joystick = null
const buttons = [
  [440, 200, 'atk', 'X'],
  [387, 224, 'dash', 'A'],
  [391, 165, 'ult', 'Y'],
  [446, 141, 'use', 'B'],
  [456, 20, 'pause', 'II'],
  [410, 20, 'map', 'M'],
]
function wake() {
  if (!ac) ac = new AudioContext()
  ac.resume()
  music()
}
function full() {
  if (document.fullscreenElement) {
    if (mode === 'config') document.exitFullscreen?.()
    return
  }
  document.documentElement
    .requestFullscreen?.()
    .then(() => screen.orientation?.lock?.('landscape'))
    .catch(() => {})
}
function movement() {
  return [
    (keys.KeyD || keys.ArrowRight ? 1 : 0) -
      (keys.KeyA || keys.ArrowLeft ? 1 : 0) +
      stick[0],
    (keys.KeyS || keys.ArrowDown ? 1 : 0) -
      (keys.KeyW || keys.ArrowUp ? 1 : 0) +
      stick[1],
  ]
}
function unlocked(i) {
  return [true, save.kills >= 30, save.mini, save.wins > 0][i]
}
function options() {
  switch (mode) {
    case 'home':
      return ['Jogar', 'Arsenal', 'Compêndio', 'Configurações', 'Créditos']
    case 'gallery':
    case 'arms':
      return weapons
        .map((n, i) =>
          unlocked(i)
            ? n
            : [
                '',
                n + '  ' + min(30, save.kills) + '/30',
                n + '  •  Miniboss',
                n + '  •  Orynn',
              ][i],
        )
        .concat('Voltar')
    case 'gift':
      return choice.map((i) => relics[i])
    case 'pause':
      return ['Retomar', 'Mapa', 'Configurações', 'Voltar ao título']
    case 'config':
      return [
        'Música   ' + save.music,
        'Efeitos   ' + save.fx,
        'Zona morta   ' + save.dz * 5 + '%',
        'Tela cheia',
        'Voltar',
      ]
    case 'dead':
    case 'win':
      return ['Nova expedição', 'Voltar ao título']
    default:
      return ['Voltar']
  }
}
function action(id, up = false) {
  if (up) {
    if (id === 'atk' && held) {
      if (mode === 'play' && held > 0.45) strike(true)
      held = 0
    }
    return
  }
  if (mode === 'play') {
    if (fallen || victory) return
    if (id === 'pause') return menu('pause')
    if (id === 'map') return menu('map')
    if (intro > 0 || victory || fallen) return
    if (id === 'atk') {
      held = 0.001
      strike()
    }
    if (id === 'ult') strike(false, true)
    if (id === 'use') interact()
    if (id === 'dash' && p.cd <= 0) {
      let [x, y] = movement()
      p.da = x || y ? atan2(y, x) : p.face
      p.dash = 0.18
      p.inv = max(0.15, p.inv)
      p.cd = has(1) ? 0.4 : 0.65
      p.contact = p.nextAction = null
      buffer = held = 0
      sequence = []
      p.atk = 0
      sound(350, 0.19, 58)
    }
    return
  }
  if (mode === 'intro') return menu('home')
  if (mode === 'map' && id === 'map') return menu('play')
  if (['back', 'pause', 'use'].includes(id)) {
    if (mode !== 'gift')
      menu(
        mode === 'config'
          ? originMode
          : ['pause', 'map'].includes(mode)
            ? 'play'
            : 'home',
      )
    return
  }
  let n = options().length
  if (['up', 'down', 'left', 'right'].includes(id)) {
    if (mode !== 'config' || !['left', 'right'].includes(id))
      sel = (sel + n + (['up', 'left'].includes(id) ? -1 : 1)) % n
    else if (sel < 3) setting(id === 'left' ? -1 : 1)
    sound(515, 0.07, 740)
    return
  }
  if (!['ok', 'dash', 'atk'].includes(id)) return
  sound(420, 0.14, 1000)
  switch (mode) {
    case 'home':
      originMode = 'home'
      menu(['arms', 'gallery', 'book', 'config', 'credits'][sel])
      break
    case 'gallery':
      if (sel === 4) menu('home')
      else if (unlocked(sel)) {
        let idx = sel
        menu('arms')
        sel = idx
      } else sound(100)
      break
    case 'arms':
      if (sel === 4) menu('home')
      else if (unlocked(sel)) startRun(sel)
      else sound(100)
      break
    case 'pause':
      originMode = 'pause'
      menu(['play', 'map', 'config', 'home'][sel])
      break
    case 'gift':
      items.push(choice[sel])
      if (choice[sel] === 9) {
        p.max += 35
        p.hp += 35
      }
      menu('play')
      break
    case 'config':
      if (sel < 3) setting(1)
      else if (sel === 3) full()
      else menu(originMode)
      break
    case 'map':
      menu('play')
      break
    case 'win':
    case 'dead':
      menu(sel ? 'home' : 'arms')
      break
    default:
      menu('home')
  }
}
function setting(delta) {
  let key = ['music', 'fx', 'dz'][sel]
  save[key] = (save[key] + delta + 11) % 11
  persist()
  music()
}
const bind = {
  ArrowUp: 'up',
  ArrowDown: 'down',
  KeyW: 'up',
  KeyS: 'down',
  ArrowLeft: 'left',
  ArrowRight: 'right',
  Enter: 'ok',
  KeyJ: 'atk',
  KeyK: 'ult',
  Space: 'dash',
  KeyE: 'use',
  Escape: 'pause',
  Tab: 'map',
}
onkeydown = (e) => {
  if (e.repeat) return
  wake()
  if (e.code === 'KeyJ' || e.code === 'KeyK') {
    aim = null
    mouse = false
  }
  keys[e.code] = 1
  if (bind[e.code]) {
    e.preventDefault()
    action(bind[e.code])
  }
}
onkeyup = (e) => {
  keys[e.code] = 0
  action(bind[e.code], true)
}
onblur = () => {
  keys = {}
  touches = {}
  joystick = null
  stick = [0, 0]
  held = 0
  if (mode === 'play') menu('pause')
}
function poll() {
  let prev = pad
  pad = Array.from(navigator.getGamepads?.() || []).find(Boolean)
  if (!pad) {
    if (prev) {
      stick = [0, 0]
      aim = null
      last = []
      touch = matchMedia('(pointer:coarse)').matches
      if (mode === 'play') menu('pause')
    }
    return
  }
  let [x, y, u, vv] = pad.axes,
    dead = save.dz * 0.05
  let cur = pad.buttons.map((btn) => btn.pressed)
  cur[12] ||= y < -0.65
  cur[13] ||= y > 0.65
  cur[14] ||= x < -0.65
  cur[15] ||= x > 0.65
  if (cur.some(Boolean) || hypot(x, y) > dead || hypot(u, vv) > dead) {
    touch = mouse = false
    joystick = null
    if (!ac) wake()
  }
  if (!touch && !mouse) {
    stick =
      hypot(x, y) > dead
        ? [x, y]
        : [
            +pad.buttons[15]?.pressed - +pad.buttons[14]?.pressed || 0,
            +pad.buttons[13]?.pressed - +pad.buttons[12]?.pressed || 0,
          ]
    aim = hypot(u, vv) > dead ? atan2(vv, u) : null
  }
  ;[
    'dash',
    'use',
    'atk',
    'ult',
    'map',
    'atk',
    null,
    null,
    null,
    'pause',
    null,
    null,
    'up',
    'down',
    'left',
    'right',
  ].forEach((id, i) => {
    if (id && !!cur[i] !== !!last[i]) action(id, !cur[i])
  })
  last = cur
}
function point(e) {
  let r = view.getBoundingClientRect()
  return [
    ((e.clientX - r.left) * 480) / r.width,
    ((e.clientY - r.top) * 270) / r.height,
  ]
}
view.oncontextmenu = (e) => e.preventDefault()
view.onpointerdown = (e) => {
  wake()
  view.setPointerCapture(e.pointerId)
  let [x, y] = point(e)
  touch = e.pointerType !== 'mouse'
  mouse = !touch
  if (touch) {
    aim = null
    if (mode === 'home' || mode === 'intro') full()
  }
  if (mode !== 'play') {
    if (mode === 'intro') return menu('home')
    let i = round((y - menuTop()) / 23)
    if (i >= 0 && i < options().length && abs(x - 240) < 145) {
      sel = i
      action('ok')
    }
    return
  }
  let id
  if (touch) {
    id = buttons.find(([u, v]) => hypot(u - x, v - y) < 23)?.[2]
    if (!id && x < 230) {
      joystick = { x, y, id: e.pointerId }
      return
    }
  } else {
    aim = atan2(y - p.y + 12, x - p.x)
    id = e.button === 2 ? 'ult' : 'atk'
  }
  touches[e.pointerId] = id
  action(id)
}
view.onpointermove = (e) => {
  let [x, y] = point(e)
  if (joystick?.id === e.pointerId)
    stick = [(x - joystick.x) / 25, (y - joystick.y) / 25]
  if (e.pointerType === 'mouse' && mode === 'play') {
    mouse = true
    aim = atan2(y - p.y + 12, x - p.x)
  }
}
view.onpointercancel = view.onpointerup = (e) => {
  if (joystick?.id === e.pointerId) {
    joystick = null
    stick = [0, 0]
  }
  action(touches[e.pointerId], true)
  delete touches[e.pointerId]
}
