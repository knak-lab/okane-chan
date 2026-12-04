// 資産データ削除のフェールセーフ。
// 誤タップで口座・ファンド・記録などを消してしまわないよう、削除前に必ず確認する。
// target: 「〇〇」に入る名前（例: 'ゆうちょ銀行' / '2025-03 の評価額'）
// hint:   補足（例: '月ごとの残高履歴もすべて消えます'）
export function confirmDelete(target, hint = '') {
  const msg = `「${target}」を削除しますか？` + (hint ? `\n${hint}` : '')
  try {
    return window.confirm(msg)
  } catch {
    // confirm が使えない環境では安全側に倒して削除しない
    return false
  }
}

// 入力途中の空行など、消しても失うものがない行かどうか
export const isBlank = (...vals) => vals.every(v => v === '' || v == null)
