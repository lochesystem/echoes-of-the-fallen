// Original character sheets. Cell 128 × 112, feet at (58, 108).
const bestiary = new Image()
bestiary.src = 'assets/Bestiario.png?v=012'
function drawFoe(e) {
  const facing = cos(e.face)
  if (Math.abs(facing) > 0.13 || e.left === undefined) e.left = facing < 0
  const attack = e.run > 0 || e.air > 0 || e.swing > 0
  const f = attack ? 3 : e.wind > 0 ? 2 : e.step >= 1 ? 1 : 0
  const float = e.type === 2 ? 4 + round(2 * sin(time * 3)) : 0
  const jump = e.air > 0 ? round(sin((PI * e.air) / 0.52) * 42) : 0
  if (!bestiary.naturalWidth) return
  ctx.save()
  ctx.translate(round(e.x), round(e.y) - float - jump)
  if (e.left) ctx.scale(-1, 1)
  if (e.hit > 0.04) ctx.filter = 'brightness(1.8)'
  ctx.drawImage(bestiary, f * 128, e.type * 112, 128, 112, -58, -108, 128, 112)
  ctx.restore()
}
const columnArt = sprite((B, L, D) =>
  D(
    -9,
    -27,
    '...jl......ll..j../.jjllj..jjljj.jlj./kssjjljlljjsjljssk/kawwwaasaaassssbbk/kssabssssbbbbbbbbk/.kbbbbbbbbbbvvvk../.kgggggggggggook../..kbsbssbbbbbvk.../..kbsbbkkkbbbvk.../..kbsbktwtkbbvk.../..kbsbktwtkbbvk.../..kbsbbktkbbbvk.../..kbsbbktkbbbvk.../..kbsbbktkbbbvk.../..kbsbbkkkbbbvk.../..kbsbbbbbbvbvk.../..kbsvbbvbbvbvk.../..kbsvbvvbbvvvk.../..kbbvvvbbvvvvk.../.ksaasassbbbbbsk../.kbbbbbbvvvvvvvk../kssaaassssbbbbbbk./kbbbbsbbbvvvvvvvk./kbbvvbbvvvjjvvvvk./kbbvvvvvjjjjjvvvk./kjljvvjlljjjvjljk./kkkkkkkkkkkkkkkkk.',
  ),
)
