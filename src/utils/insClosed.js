// 外貨保険の「解約済み（受け取り済み）」の印。保険名ごとに { closedYM, receivedJPY } を持つ。
// 印を付けた保険は、資産の合計とライフプランからは外す（受け取ったお金は預金に入っているため）。
// 契約情報・年払い記録・解約返戻金表は消さずに残す（保険の損益で見られる）。
// 保険マスタのシートの列は増やさず、PJデータに保存する
import { gasApi, isGasReady } from './gasApi'

export const INS_CLOSED_TYPE = '外貨保険の解約済み'

export async function loadInsClosed() {
  if (!isGasReady()) return {}
  try {
    const r = await gasApi.getPJData(INS_CLOSED_TYPE)
    return r?.data && typeof r.data === 'object' ? r.data : {}
  } catch {
    return {}
  }
}

export const saveInsClosed = (map) => gasApi.savePJData(INS_CLOSED_TYPE, map)

export const isClosed = (map, name) => Boolean(name && map?.[name])
