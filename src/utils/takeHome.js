// 額面年収（給与）→ 手取りの目安。会社員・1人分・扶養控除などは考えない簡易計算
//   社会保険料：額面の15%（健康保険・厚生年金・雇用保険・介護保険のおおよそ）
//   給与所得控除：令和7年分からの表（最低65万円）
//   所得税：基礎控除48万円・復興特別所得税（×1.021）込み、住民税：基礎控除43万円・10%＋均等割5千円
//   額面が少ない（年100万円以下）ときは税・社会保険料なし
export function netOf(gross) {
  const g = Number(gross) || 0
  if (g <= 1_000_000) return g
  const social = g * 0.15
  const kyuyo = g <= 1_900_000 ? 650_000
    : g <= 3_600_000 ? g * 0.3 + 80_000
    : g <= 6_600_000 ? g * 0.2 + 440_000
    : g <= 8_500_000 ? g * 0.1 + 1_100_000
    : 1_950_000
  const base = Math.max(0, g - kyuyo - social)
  const ti = Math.max(0, base - 480_000)
  const itax = (ti <= 1_950_000 ? ti * 0.05
    : ti <= 3_300_000 ? ti * 0.1 - 97_500
    : ti <= 6_950_000 ? ti * 0.2 - 427_500
    : ti <= 9_000_000 ? ti * 0.23 - 636_000
    : ti <= 18_000_000 ? ti * 0.33 - 1_536_000
    : ti * 0.4 - 2_796_000) * 1.021
  const rtax = Math.max(0, base - 430_000) * 0.1 + 5_000
  return Math.max(0, g - social - itax - rtax)
}

// 手取り → 額面の目安（netOf の逆）
export function grossOf(net) {
  const n = Number(net) || 0
  if (n <= 0) return 0
  let lo = n, hi = n * 2
  for (let i = 0; i < 50; i++) {
    const mid = (lo + hi) / 2
    netOf(mid) < n ? (lo = mid) : (hi = mid)
  }
  return hi
}
