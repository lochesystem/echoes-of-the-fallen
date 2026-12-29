function beast(type, f) {
  return sprite((B, L, D) => {
    let q = [0, 1, 2, 1, 0, -1, -2, -1, 0, 3][f],
      y = f === 8 ? 3 : f === 9 ? -2 : Math.abs(q)
    if (type === 1) {
      for (let d of [-1, 1]) {
        L(-9, -10 + y, -12 + q * d, -3, k, 3)
        L(6, -9 + y, 6 - q * d, -3, k, 3)
        D(-14 + q * d, -3, 'jlbk/sskk/kkk.')
        D(5 - q * d, -3, 'jbbk/sskk/kkk.')
      }
      L(-9, -10 + y, -17, -18 + q, k, 2)
      L(-17, -18 + q, -20, -15 + q, pal.l)
      D(
        -13,
        -19 + y,
        '....l..j...l.....j...k.....k/....jl.jl.jl...jlj..kbk...kb/..kkjjljlljjkkjljkkkksbk.ksk/.kssjjjjjjjssjjjbbkksasbksbk/kbsbbjsbbsssbbbbbvkbssaasbk./kbbssbbssbbvvbbvvvbbkkbbkkk./kvvvbbbbbvvvvvvvvvbkookkrrok/.kvvvvvvvkvvkkkkvvvkkvkkvkkk/..kkkkkkk.......kkkvbbsssbk./...................kkwkkwk..',
      )
      return
    }
    if (type === 2) {
      y = q - 4
      for (let d of [-1, 1]) {
        L(d * 6, -17 + y, d * 12, -21 + y + q, gold, 2)
        L(d * 12, -21 + y + q, d * 10, -10 + y, b, 2)
        L(d * 3, -10 + y, d * 6 + q, -3 + y, t)
      }
      D(
        -8,
        -24 + y,
        '.......g......../......gog......./.....gooog....../...kkgkkkgkk..../..ksabbvbbask.../.ksabvvvvvbas k../.kbbkkkkkkkbbk../ksbkkroggorkksk./kgbkkrgwwgrkkgk./.kbkkroggorkbk../.ksbkkkkkkkbsk../..ksbbvvvbbsk.../...kgssbssgk..../....kkgtgkk...../......ktk......./.......t........',
      )
      return
    }
    let big = type >= 4
    for (let d of [-1, 1]) {
      let X = d * (big ? 8 : 5)
      L(X - 2, -11 + y, X - 2 + q * d, -5, k, 5)
      D(
        X - 3 + q * d,
        -8,
        'kssbbk./kabvvk./kgogok./kbvvvk./kssbbbk/ksbbvvk/kbvvvvk/kkkkkkk',
      )
    }
    if (big) {
      D(
        -13,
        -32 + y,
        '....kkssssssssssskkkk...../..kkasssssbssbbbbbbsskk.../.kaggbbbvvvvvvvvvbbbggak../ksggbbkkgggggggggkkbbggsk/kagbbkgosssssssssogkbbgak/kgbbkgosbkkkkkkkbsogkbbgk/ksbkgosbkkrroorrkkbsogkbk/kbbkgsbkkrroggorrkkbsgkbk/.kbkgabkrogwwwgorkkbagkk./.kvkgsbkkrroggorrkkbsgk../.kvkgosbkkrroorrkkbsogk../..kvkgosbkkkkkkkbsogkk.../...kvkggsssssssssogkk..../....kvvkkggggggggkkk...../.....kbsbbvvvvvbbsk....../....kkgsssbbbsssgkkk...../...kbbvvvbbggbbvvvbbk..../..kssbvrvvoggovvrvbssk.../.kssbvrrrvvggvvr rrvvbsk../.kbbvrrvrvvrrvvrvrrvvbk../.kvvrvvvrvvr rvvrvvvrvk../.kvrv..rv.r..r.vr..vrk...',
      )
      for (let d of [-1, 1]) {
        let X = 16 * d - 6,
          Y = -30 + y + d * q
        L(X + 3, Y + 6, X + 3, Y + 14, k, 7)
        D(
          X,
          Y,
          '....kssssk.../..kkawwaaskk./.ksasagsbbssk/kasggsggbbbbk/kgbbgggbbbbvk/ksbbbgbbbvvvk/kbbbsbbvvvvrk/.kbbvvvvrvrk./..kgggggggk../...kssbbbk...',
        )
        D(
          X + 1,
          Y + 11,
          'kkgssbbbgkk/kagggggggbk/kasbsbsbsbk/ksbbbbbbvvk/kbvvbvbvvvk/.kkkkkkkkk.',
        )
      }
      for (let d of [-1, 1]) {
        L(5 * d, -31 + y, 12 * d, -39 + y, k, 3)
        L(12 * d, -39 + y, 13 * d, -45 + y, gold, 2)
        L(6 * d, -31 + y, 13 * d, -39 + y, gold)
      }
      D(
        -8,
        -42 + y,
        '......kggk....../...kkkgaagkkk.../..kassgssgssak../.kasssgbbgsssak./kassbbgbbgbbssak/ksbbbbggggbbbbsk/kbbsbbbbbbbbbsbk/kbbkkkkkkkkkkbbk/.kskrrroorrrksk./.kbvkoowwookvbk./.kbaskkkkkksabk./..ksagbbbkgask../..kbsgbsbbgsbk../...kbgbsbbgbk.../....kkbssbkk..../......kbbk......',
      )
    } else {
      D(
        -9,
        -21 + y,
        '...kkbbbbbbkk..../.kkssggggggsskk../kssbbssbbssbbssk./kbbvvbkggkbvvbbk./kvvkbkgwwgkbkvvk./kbbkvbko okbv kbbk./kggkvvbbbbvvkggk./kbbkggggggggkbbk./kvvkvvrccrvvkvvk./.kkvvrrccrrvvkk../..kvrrrvvrrrvk...',
      )
      D(
        -6,
        -28 + y,
        '.....gg...../..kkkggkkk../.kasaggsbbk./kasssggsbbbk/kssbbbbbbbbk/kbkkkkkkkkbk/kbkrooggrkbk/.kbkkookkbk./.ksbsggbsbk./..kbsggsbk../...kkbbkk...',
      )
    }
    if (type === 3 || type === 4)
      for (let i = -1; i < 2; i++)
        D(
          i * 6 - 3,
          -34 + y - Math.abs(i) * 2,
          '...t.../..tws../..was../.twass./.waasb./twaasbb/taassbb/taasbbb/.asbbb./..bbb..',
        )
    let X = big ? 18 : 9,
      Y = (big ? -15 : -10) + y
    L(X, Y, X + (f === 8 ? 0 : 10), Y + (f === 8 ? -21 : 6), k, 3)
    L(X, Y, X + (f === 8 ? 0 : 10), Y + (f === 8 ? -21 : 6), big ? o : gold, 2)
    if (big) {
      L(-16, -19 + y, -26, -28 + y + q, pal.j, 2)
      L(-26, -28 + y + q, -24, -36 + y, pal.l)
    }
  })
}
const beasts = Array.from({ length: 6 }, (_, i) =>
  Array.from({ length: 10 }, (_, j) => beast(i, j)),
)
const columnArt = sprite((B, L, D) =>
  D(
    -9,
    -27,
    '...jl......ll..j../.jjllj..jjljj.jlj./kssjjljlljjsjljssk/kawwwaasaaassssbbk/kssabssssbbbbbbbbk/.kbbbbbbbbbbvvvk../.kgggggggggggook../..kbsbssbbbbbvk.../..kbsbbkkkbbbvk.../..kbsbktwtkbbvk.../..kbsbktwtkbbvk.../..kbsbbktkbbbvk.../..kbsbbktkbbbvk.../..kbsbbktkbbbvk.../..kbsbbkkkbbbvk.../..kbsbbbbbbvbvk.../..kbsvbbvbbvbvk.../..kbsvbvvbbvvvk.../..kbbvvvbbvvvvk.../.ksaasassbbbbbsk../.kbbbbbbvvvvvvvk../kssaaassssbbbbbbk./kbbbbsbbbvvvvvvvk./kbbvvbbvvvjjvvvvk./kbbvvvvvjjjjjvvvk./kjljvvjlljjjvjljk./kkkkkkkkkkkkkkkkk.',
  ),
)
