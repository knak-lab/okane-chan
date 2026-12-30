// 将来タブの中身をテキストに書き出す（Claude などに貼って相談するため）
// 判定 → LPチェック → 主な数字 → 年ごとの表（詳細の列も全部）→ 設定（JSON）の順
import { DETAIL } from '../components/LPYearTable'

const man = (v) => Math.round((Number(v) || 0) / 10_000)
const manS = (v) => man(v).toLocaleString()

export function buildLpExport({ sim, wifeAge, kids, judgeLines, checks, settings, vals, homeLine }) {
  const now = new Date()
  const thisYear = now.getFullYear()
  const date = `${thisYear}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
  const rows = sim.filter(d => d.flow)
  const startAge = sim[0]?.age ?? 0
  const firstKid = (kids || []).find(c => c?.enabled)
  const out = []

  out.push(`# お金ちゃん 将来タブの書き出し（${date}）`, '')

  out.push('## 判定', ...judgeLines.map(s => `- ${s}`), '')

  const items = [...(checks?.plan || []), ...(checks?.data || [])]
  if (items.length) {
    const mark = { ng: '❌', warn: '⚠', info: 'ℹ' }
    out.push('## LPチェック', ...items.map(c => `- ${mark[c.level] || '・'} ${c.text}`), '')
  }

  // 主な数字（一番少ない年など、表を読まなくても分かるもの）
  if (rows.length) {
    const minBy = (key) => rows.reduce((m, d) => (d.flow[key] < m.flow[key] ? d : m), rows[0])
    const minCash = minBy('endCash')
    const minUse = minBy('endUsable')
    const yr = (d) => thisYear + d.age - startAge
    out.push('## 主な数字（万円）',
      `- 預金が一番少ない年：${yr(minCash)}年（${minCash.age}歳） ${manS(minCash.flow.endCash)}`,
      `- 使えるお金が一番少ない年：${yr(minUse)}年（${minUse.age}歳） ${manS(minUse.flow.endUsable)}`)
    for (const a of [60, 65, 70, 80, 90]) {
      const d = rows.find(x => x.age === a)
      if (d) out.push(`- ${a}歳：預金 ${manS(d.flow.endCash)}／使えるお金 ${manS(d.flow.endUsable)}／使えないお金 ${manS(d.flow.endLocked)}`)
    }
    if (homeLine) out.push(`- ${homeLine}`)
    out.push('')
  }

  // 年ごとの表（タブ区切り：表計算に貼っても列がそろう）
  const cols = DETAIL.flatMap(g => g.cols)
  const head = ['年', 'あなた歳', '妻歳', ...(firstKid ? ['子歳'] : []), '収入', '支出', '収支', '使えるお金', '使えないお金', ...cols.map(([, l]) => l)]
  out.push('## 年ごとの表（万円・タブ区切り）', head.join('\t'))
  for (const d of rows) {
    const f = d.flow
    const t = d.age - startAge
    const kid = firstKid ? Number(firstKid.currentAge) + t : null
    out.push([
      thisYear + t, d.age, Number(wifeAge) + t, ...(firstKid ? [kid >= 0 ? kid : ''] : []),
      man(f.income), man(f.expense), man(f.balance), man(f.endUsable), man(f.endLocked),
      ...cols.map(([k]) => man(f[k])),
    ].join('\t'))
  }
  out.push('')

  // 設定（そのまま再現できるように JSON で）
  out.push('## 取得した数字（JSON）', '```json', JSON.stringify(vals), '```', '')
  out.push('## 前提の設定（JSON）', '```json', JSON.stringify(settings), '```')
  return out.join('\n')
}

// クリップボードにコピー。だめなら false（画面に出して手でコピーしてもらう）
export async function copyText(text) {
  try {
    if (navigator.clipboard?.writeText) { await navigator.clipboard.writeText(text); return true }
  } catch { /* 下の方法を試す */ }
  try {
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(ta)
    return ok
  } catch { return false }
}
