// FP（武藤さん）の「ライフプランのご提案」（2026年12月）の前提。
// LPタブの「FPプランの前提を入れる」で、今の設定に上書きする（上書き前の設定は控えとして保存する）。
// 入れるのは FP の資料に書いてある前提だけ。収入・生活費・資産の残高は資産タブ／年間タブの実データのまま。
//
// 物件の金額は homest（「家」タブ）の予算を使う。homest が読めないときだけ、FPのツールと同じく
//   ご両親からの住宅資金1,000万円を除いた約6,380万円（土地2,600万＋建物3,600万＋諸費用180万。頭金880万のうち440万は暦年贈与）→ 借入5,500万円
export const FP_PLAN_LABEL = 'FPのご提案（2026年12月）'
export const BACKUP_TYPE = 'LP設定（FP取込前の控え）'

export const FP_PLAN = {
  params: {
    lifeExpectancy: 90,
    // FPのキャッシュフロー表は物価・運用益を入れていない（投資信託は560万円のまま）
    inflationRate: 0,
    returnRate: 0,
    cashRate: 0,
    // 合格ラインは年末の預金600万円。FPと決めた「預金1,000万円」を下回る年は注意（⚠）を出す
    passCash: 6_000_000,
    minCash: 10_000_000,
    // 旅行 年20万＋余白 年80万を70歳まで
    yutoriFixed: 1_000_000,
    yutoriUntilAge: 70,
  },
  // 2027年に生まれる前提。高校から私立・大学まで。生活費は中学生（12歳）から月3万円増
  child1: {
    enabled: true, currentAge: -1, edu: '中学まで公立・高校以降私立',
    livingStages: [{ id: 'fp1', fromAge: 12, toAge: 22, monthly: 30_000 }],
  },
  ninkatsu: { enabled: true, yearsFromNow: 1, years: 1, annual: 1_500_000 },
  // 300万円を一括、15年ごとに買い替え（43〜70歳）。維持費：保険7千＋ガソリン9千/月、税4万/年、車検5万/2年 ≒ 月2.1万
  car: { enabled: true, yearsFromNow: 1, price: 3_000_000, monthlyFee: 21_000, replaceEvery: 15, sellAge: 71 },
  // 47歳でお迎え40万、47〜60歳まで年30万
  dog: { enabled: true, yearsFromNow: 5, initialCost: 400_000, annualCost: 300_000, years: 14 },
  // 土地・建物・頭金・贈与・諸経費は homest（「家」タブ）の予算を優先する。下の金額は homest が読めないときの控え（FPの数字）
  // FPから入れるのはローンの条件・繰上げ返済・控除
  home: {
    enabled: true, useHomest: true, yearsFromNow: 1,
    landPrice: 26_000_000, buildingPrice: 36_000_000, miscCost: 1_800_000,
    downPayment: 8_800_000, gift: 4_400_000,
    // ローンは JAいるま野（事前相談 2026-12-04）：借入5,500万円・35年・変動1.135%（手数料定率型）＋ 団信の特約0.1%
    //   借入額を決めるので、homest の総額との差は頭金（現金）になる
    loanAmount: 55_000_000, loanYears: 35, loanRate: 1.235, stopRent: true,
    // 長期優良住宅・子育て世帯（入居の年末に19歳未満の子）
    deductLimit: 50_000_000, deductYears: 13,
    // 繰上げ返済は預金からは出さない：57歳（2041年）に債券の1,400万円、60歳（2044年）に退職金（DC）の額
    prepays: [
      { id: 'fp-p1', age: 57, amount: 14_000_000, full: false, mode: 'shorten' },
      { id: 'fp-p2', age: 60, amount: 0, full: false, mode: 'shorten', source: 'dc' },
    ],
  },
  // 家具・家電（FP 300万）・引越し（FP 10万）は homest の「暮らしの準備」に入っているので、臨時の支出には入れない（二重に数えない）
  oneOffs: [],
  // 投資信託は積立も取り崩しもしない（560万円のまま）
  fundPlan: [],
  // 2027年に1,400万円を債券（年4%）で運用し、2040年に元本分を戻して繰上げ返済に使う
  bonds: [
    { id: 'fp-b1', name: '債券（FP案：PGF生命 米ドル建て一時払）', year: 2027, amount: 14_000_000, rate: 4,
      sells: [{ id: 'fp-s1', year: 2040, amount: 14_000_000, full: false }] },
  ],
  // プルデンシャル（外貨保険）は3契約とも2026年中に解約して受け取る（保険料はもう払わない）
  insPayEnd:  { 'プルデンシャル生命-kkr1': 2026, 'プルデンシャル生命-kkr2': 2026, 'プルデンシャル生命-acco': 2026 },
  insReceive: { 'プルデンシャル生命-kkr1': 2026, 'プルデンシャル生命-kkr2': 2026, 'プルデンシャル生命-acco': 2026 },
}

// FPのキャッシュフロー表の金融資産合計（万円）。照合用
export const FP_TARGETS = { 2027: 2984, 2044: 3047, 2064: 4249 }
