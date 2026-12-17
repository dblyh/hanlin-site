// hanlin.jp — tiny dictionary i18n.
// Japanese is the source: it lives in the HTML and is read back from it.
// Elements opt in with  data-i18n="key" (text), data-i18n-html="key" (markup)
// or data-i18n-attr="attr:key;attr:key".  Strings used by scripts live in JS below.

export const LANGS = ["ja", "zh-Hant", "zh-Hans"];
const STORE = "hanlin-lang";

/* page text: [繁體, 简体] — the Japanese original is in the HTML */
const PAGE = {
  docTitle: ["翰林斉家株式会社｜大阪・中央區的不動產公司（買賣・租賃仲介・管理）", "翰林斉家株式会社｜大阪・中央区的不动产公司（买卖・租赁中介・管理）"],
  docDesc: ["位於大阪市中央區的不動產公司翰林斉家株式会社。以大阪市內為中心，用日語和中文提供不動產買賣、租賃仲介、不動產管理、投資物件介紹與在日生活支援。", "位于大阪市中央区的不动产公司翰林斉家株式会社。以大阪市内为中心，用日语和中文提供不动产买卖、租赁中介、不动产管理、投资房源介绍与在日生活支援。"],
  docTitleCo: ["公司資訊（公司概況・沿革・最新消息）｜翰林斉家株式会社", "公司信息（公司概况・沿革・最新消息）｜翰林斉家株式会社"],
  docDescCo: ["翰林斉家株式会社的公司概況、沿革與最新消息。位於大阪市中央區本町橋的不動產公司。", "翰林斉家株式会社的公司概况、沿革与最新消息。位于大阪市中央区本町桥的不动产公司。"],

  skip: ["跳到正文", "跳到正文"],
  brandHome: ["翰林斉家株式会社 首頁", "翰林斉家株式会社 首页"],
  navLabel: ["主選單", "主菜单"],
  navPhilosophy: ["理念", "理念"],
  navServices: ["業務內容", "业务内容"],
  navProperty: ["物件資訊", "房源信息"],
  navMedia: ["資訊發布", "资讯发布"],
  navCompany: ["公司資訊", "公司信息"],
  navContact: ["諮詢", "咨询"],
  navContactLong: ["聯絡我們", "联系我们"],
  menu: ["選單", "菜单"],

  heroEyebrow: ["大阪・中央區的不動產公司", "大阪・中央区的不动产公司"],
  heroL1: ["生意不必喧譁，", "生意不必喧哗，"],
  heroL2: ["一磚一瓦地築起來", "一砖一瓦地筑起来"],
  heroLead: ["在大阪，用心對待每一份緣分。<br>翰林斉家株式会社，專注不動產買賣、租賃仲介與管理。", "在大阪，用心对待每一份缘分。<br>翰林斉家株式会社，专注不动产买卖、租赁中介与管理。"],
  ctaProperty: ["查看物件", "查看房源"],
  ctaContact: ["聯絡諮詢", "联系咨询"],
  heroFig: ["一字成家 ——以一個「斉」字，築起一個家。", "一字成家 ——以一个「斉」字，筑起一个家。"],
  newsLabel: ["最新消息", "最新消息"],
  credLabel: ["執照與所屬團體", "执照与所属团体"],
  cred1: ["宅地建物交易業 大阪府知事（1）第66017號", "宅地建物交易业 大阪府知事（1）第66017号"],
  cred2: ["（公社）全日本不動產協會 會員", "（公社）全日本不动产协会 会员"],
  cred3: ["（公社）不動產保證協會 會員", "（公社）不动产保证协会 会员"],

  phTitle: ["理念", "理念"],
  phStatement: ["用五年的時間，<br>學語言，走街巷，<br>把信任一點一點地<br><em>積累起來</em>。", "用五年的时间，<br>学语言，走街巷，<br>把信任一点一点地<br><em>积累起来</em>。"],
  phCopy1: ["這是一位中國人在退休之後，花了五年時間從零開始學習日語，在大阪創立的不動產公司。", "这是一位中国人在退休之后，花了五年时间从零开始学习日语，在大阪创立的不动产公司。"],
  phCopy2: ["目前以條件單純的買賣與租賃為主。較複雜的諮詢，我們會在確認內容之後，坦誠告訴您<span class=\"nw\">「能做的」</span>與<span class=\"nw\">「做不到的」</span>。", "目前以条件简单明了的买卖与租赁为主。较复杂的咨询，我们会在确认内容之后，坦诚告诉您<span class=\"nw\">“能做的”</span>与<span class=\"nw\">“做不到的”</span>。"],
  phCopy3: ["沒有鋪天蓋地的廣告，也沒有強硬的推銷。有的，只是靜下心來，認真對待眼前每一份緣分的時間。", "没有铺天盖地的广告，也没有强硬的推销。有的，只是静下心来，认真对待眼前每一份缘分的时间。"],
  quote1: ["生意不是吆喝出來的，是一點一點築起來的。", "生意不是吆喝出来的，是一点一点筑起来的。"],
  quote2: ["多做好事，運氣自然會好。", "多做好事，运气自然会好。"],
  quoteCap: ["— 創業的信念", "— 创业的信念"],
  pr1t: ["坦誠", "坦诚"],
  pr1: ["<span class=\"nw\">「能做的」</span>與<span class=\"nw\">「做不到的」</span>，一開始就告訴您。", "<span class=\"nw\">“能做的”</span>和<span class=\"nw\">“做不到的”</span>，一开始就告诉您。"],
  pr2t: ["兩種語言", "两种语言"],
  pr2: ["用日語和中文（簡體・繁體），從諮詢到簽約，清楚易懂地為您說明。", "用日语和中文（简体・繁体），从咨询到签约，清楚易懂地为您说明。"],
  pr3t: ["不急不躁，細緻用心", "不急不躁，细致用心"],
  pr3: ["價格、條件、手續流程，都會陪您一起確認，直到您完全放心。", "价格、条件、手续流程，都会陪您一起确认，直到您完全放心。"],

  stTitle: ["以一個「斉」字，築起一個家。", "以一个「斉」字，筑起一个家。"],
  stLead: ["我們的標誌，是把公司名稱裡的「斉」字，像蓋房子一樣一筆一畫搭建起來。讀起來是「斉」，看上去是一個家——名字與事業，合而為一。", "我们的标志，是把公司名称里的「斉」字，像盖房子一样一笔一画搭建起来。读起来是「斉」，看上去是一个家——名字与事业，合而为一。"],
  stDot: ["屋頂上的朱紅一點。是太陽，也是印章。", "屋顶上的朱红一点。是太阳，也是印章。"],
  stRoof: ["寬大的屋頂。", "宽大的屋顶。"],
  stBrace: ["交叉的斜撐，中間是一扇方窗。", "交叉的斜撑，中间是一扇方窗。"],
  stPillar: ["兩根柱子。", "两根柱子。"],
  stFloor: ["地板與地基。", "地板与地基。"],
  stNote: ["「斉家」取自《大學》「修身、齊家、治國、平天下」。讓一個家安定、齊整——我們認為，這正是不動產公司的本分。", "“斉家”取自《大学》“修身、齐家、治国、平天下”。让一个家安定、齐整——我们认为，这正是不动产公司的本分。"],

  svTitle: ["業務內容", "业务内容"],
  svNote: ["五項業務，每一項都不急不躁、細緻用心。以大阪市內為中心為您服務。", "五项业务，每一项都不急不躁、细致用心。以大阪市内为中心为您服务。"],
  sv1t: ["不動產買賣", "不动产买卖"],
  sv1: ["以大阪市內為中心，經手住宅及小型物件的買賣。價格、條件、手續流程，陪您一起確認，直到滿意為止。", "以大阪市内为中心，经手住宅及小型物业的买卖。价格、条件、手续流程，陪您一起确认，直到满意为止。"],
  sv2t: ["租賃仲介", "租赁中介"],
  sv2: ["從整理需求、看房到簽約。住宅、店鋪、辦公室都可以，保證說明清楚易懂。", "从梳理需求、看房到签约。住宅、店铺、办公室都可以，保证说明清楚易懂。"],
  sv3t: ["不動產管理", "不动产管理"],
  sv3: ["從房客應對、招租到合約事務。依據物件狀況，與屋主一起規劃務實的管理方式。", "从租客对应、招租到合同事务。根据物业状况，与业主一起规划务实的管理方式。"],
  sv4t: ["投資・收益物件", "投资・收益房产"],
  sv4: ["地段、租金、管理狀況。把數字背後的資訊也整理清楚，連同風險在內，為您備齊判斷的依據。", "地段、租金、管理状况。把数字背后的信息也整理清楚，连同风险在内，为您备齐判断的依据。"],
  sv5t: ["在日生活支援", "在日生活支援"],
  sv5: ["語言不通、手續不熟，也不用擔心。在日本展開新生活，我們用中文陪您一起。", "语言不通、手续不熟，也不用担心。在日本开始新生活，我们用中文陪您一起。"],
  svCta: ["不確定該找哪一項？<br>直接問我們就好。", "不确定该找哪一项？<br>直接问我们就好。"],
  svCtaBtn: ["前往諮詢", "前往咨询"],

  prTitle: ["物件資訊", "房源信息"],
  prNote: ["以下是目前正在介紹的物件。最新狀況，歡迎隨時諮詢。", "以下是目前正在介绍的房源。最新情况，欢迎随时咨询。"],
  axoRoof: ["屋頂 約80㎡", "屋顶 约80㎡"],
  axoWall: ["外牆（廣告面）", "外墙（广告面）"],
  featTitle: ["屋頂空間＋外牆廣告", "屋顶空间＋外墙广告"],
  featLead: ["位於大阪市此花區，約80㎡的屋頂。離天空很近，還有可以整面使用的外牆。無論是廣告、拍攝，還是新企劃的起點——都可以從「怎麼呈現」開始，和我們一起構思。", "位于大阪市此花区，约80㎡的屋顶。离天空很近，还有可以整面使用的外墙。无论是广告、拍摄，还是新企划的起点——都可以从“怎么呈现”开始，和我们一起构思。"],
  spLoc: ["所在地", "所在地"],
  spArea: ["面積", "面积"],
  featArea: ["約80㎡可使用空間", "约80㎡可使用空间"],
  spRent: ["租金", "租金"],
  perMonth: ["／月", "／月"],
  spTerm: ["合約期間", "合同期限"],
  featTerm: ["面議", "面议"],
  askProperty: ["詢問此物件", "咨询此房源"],
  callUs: ["電話諮詢", "电话咨询"],
  residentsLead: ["致岩本マンション的住戶", "致岩本マンション的住户"],
  residentsPage: ["住戶專用頁面（日文）", "住户专用页面（日文）"],
  partnerKind: ["合作夥伴的待售物件", "合作伙伴的在售房源"],
  partnerDesc: ["依價格由低到高，查看大阪府・兵庫縣的待售物件", "按价格从低到高，查看大阪府・兵库县的在售房源"],

  mdTitle: ["資訊發布", "资讯发布"],
  mdNote: ["透過影片和文章，為您帶來大阪的物件與生活資訊。", "通过视频和文章，为您带来大阪的房源与生活资讯。"],
  ytOpen: ["開啟 YouTube 頻道「翰林斉家」", "打开 YouTube 频道「翰林斉家」"],
  ytDesc: ["用影片介紹大阪的物件與生活。", "用视频介绍大阪的房源与生活。"],
  ytLink: ["觀看頻道", "观看频道"],
  wxKind: ["微信服務號", "微信服务号"],
  wxDesc: ["用中文分享買房、租屋指南，以及在日本生活的實用資訊。", "用中文分享买房、租房指南，以及在日本生活的实用信息。"],

  coTitle: ["公司資訊", "公司信息"],
  coProfile: ["公司概況", "公司概况"],
  coProfileMore: ["查看完整公司概況", "查看完整公司概况"],
  coHistory: ["沿革", "沿革"],
  newsMore: ["全部消息", "全部消息"],

  ctL1: ["不妨，", "不妨，"],
  ctL2: ["先聊一聊", "先聊一聊"],
  ctLead: ["房子的事、居住的事、在日本生活的事，<br>再小的問題，也歡迎隨時來問。", "房子的事、居住的事、在日本生活的事，<br>再小的问题，也欢迎随时来问。"],
  hoursCaption: ["電話受理時間", "电话受理时间"],
  mailDesc: ["請簡單告訴我們您想諮詢的內容，確認後我們會與您聯絡。", "请简单告诉我们您想咨询的内容，确认后我们会与您联系。"],
  mailBtn: ["寄電子郵件諮詢", "发邮件咨询"],
  mailFine: ["※ 將開啟一封已列好諮詢項目的郵件草稿。", "※ 将打开一封已列好咨询项目的邮件草稿。"],
  lineDesc: ["請透過 ID 搜尋加入好友。", "请通过 ID 搜索添加好友。"],
  copyId: ["複製 ID", "复制 ID"],
  wxKindShort: ["微信（WeChat）", "微信（WeChat）"],
  wxCt: ["請在微信中搜尋服務號「翰林斉家」。", "请在微信中搜索服务号「翰林斉家」。"],
  mapLink: ["開啟地圖", "打开地图"],

  sitemap: ["網站導覽", "网站导航"],
  toTop: ["回到頂端", "返回顶部"],
  viewerLabel: ["圖片", "图片"],
  openOriginal: ["開啟原圖", "打开原图"],
  close: ["關閉", "关闭"],
  prev: ["上一張", "上一张"],
  next: ["下一張", "下一张"],

  /* company page */
  crumbHome: ["首頁", "首页"],
  coLead: ["我們在大阪市中央區本町橋，從事不動產買賣、租賃仲介與管理。", "我们在大阪市中央区本町桥，从事不动产买卖、租赁中介与管理。"],
  pageCta: ["有任何問題，歡迎諮詢。", "有任何问题，欢迎咨询。"],
  backHome: ["回到首頁", "回到首页"],
};

/* strings used by scripts: [日本語, 繁體, 简体] */
const JS = {
  statusOpen: ["募集中", "招租中", "招租中"],
  statusPaused: ["募集停止中", "暫停招租", "暂停招租"],
  propsEmpty: ["現在公開中の物件はありません。物件探しのご相談は、お気軽にどうぞ。", "目前沒有公開的物件。找房的需求，歡迎直接諮詢。", "目前没有公开的房源。找房的需求，欢迎直接咨询。"],
  propAsk: ["この物件について問い合わせる", "詢問此物件", "咨询此房源"],
  propCall: ["電話で問い合わせる", "電話諮詢", "电话咨询"],
  propPhoto: ["{title} 物件資料 {n}", "{title} 物件資料 {n}", "{title} 房源资料 {n}"],
  propZoom: ["拡大して見る", "放大查看", "放大查看"],
  propNoPhoto: ["画像を準備中です", "圖片準備中", "图片准备中"],
  priceLabel: ["価格", "價格", "价格"],
  loadError: ["情報を読み込めませんでした。時間をおいて、もう一度お試しください。", "無法讀取資料，請稍後再試。", "无法读取资料，请稍后再试。"],
  newsEmpty: ["現在公開中のお知らせはありません。", "目前沒有消息。", "目前没有消息。"],
  businessAreas: ["事業分野", "業務領域", "业务领域"],
  originalNote: ["", "※ 以下內容為日文原文。", "※ 以下内容为日文原文。"],

  f_name: ["商号", "公司名稱", "公司名称"],
  f_englishName: ["英文表記", "英文名稱", "英文名称"],
  f_established: ["設立", "成立日期", "成立日期"],
  f_capital: ["資本金", "資本額", "注册资本"],
  f_representative: ["代表者", "公司代表", "公司代表"],
  f_address: ["本店所在地", "公司地址", "公司地址"],
  f_license: ["宅地建物取引業免許", "宅地建物交易業執照", "宅地建物交易业执照"],
  f_licenseDate: ["免許取得日", "執照取得日期", "执照取得日期"],
  f_association: ["所属団体", "所屬團體", "所属团体"],
  f_guarantee: ["保証協会", "保證協會", "保证协会"],
  f_business: ["主な事業内容", "主要業務", "主要业务"],
  f_phone: ["TEL・FAX", "電話・傳真", "电话・传真"],
  f_email: ["E-mail", "電子郵件", "电子邮件"],
  f_languages: ["対応言語", "服務語言", "服务语言"],

  capitalMan: ["{n}万円", "{n}萬日圓", "{n}万日元"],
  capitalYen: ["{n}円", "{n}日圓", "{n}日元"],
  date: ["{y}年{m}月{d}日", "{y}年{m}月{d}日", "{y}年{m}月{d}日"],
  yearMonth: ["{y}年{m}月", "{y}年{m}月", "{y}年{m}月"],
  month: ["{m}月", "{m}月", "{m}月"],

  wdShort: ["日月火水木金土", "日一二三四五六", "日一二三四五六"],
  wdLong: ["{d}曜日", "週{d}", "周{d}"],
  closedCell: ["休", "休", "休"],
  closedDay: ["{d} 定休", "{d} 公休", "{d} 休息"],
  hoursAria: ["{d} {range}", "{d} {range}", "{d} {range}"],
  hoursOpen: ["ただいま受付中 · {end}まで（日本時間）", "現在可來電 · 至 {end}（日本時間）", "现在可来电 · 至 {end}（日本时间）"],
  hoursBefore: ["本日は {start} から受付（日本時間）", "今日 {start} 開始受理（日本時間）", "今日 {start} 开始受理（日本时间）"],
  hoursAfter: ["本日の受付は終了しました · 次回 {next}", "今日受理已結束 · 下次 {next}", "今日受理已结束 · 下次 {next}"],
  hoursClosed: ["本日は定休日です · 次回 {next}", "今日公休 · 下次 {next}", "今日休息 · 下次 {next}"],
  nextTomorrow: ["明日 {start}〜", "明天 {start} 起", "明天 {start} 起"],
  nextDay: ["{day} {start}〜", "{day} {start} 起", "{day} {start} 起"],

  copied: ["IDをコピーしました", "已複製 ID", "已复制 ID"],
  copyFail: ["コピーできませんでした。IDを選択してコピーしてください", "無法複製，請手動選取 ID", "无法复制，请手动选择 ID"],
  viewerCount: ["{i} / {n}", "{i} / {n}", "{i} / {n}"],

  mailSubjGeneral: ["【ホームページより】ご相談", "【官網諮詢】", "【官网咨询】"],
  mailBodyGeneral: [
    "翰林斉家株式会社 御中\n\n■ お名前：\n■ ご連絡先（電話・メール）：\n■ ご相談の種類（売買・賃貸・管理・投資・生活サポート・その他）：\n■ ご希望のエリア・ご予算：\n■ ご相談内容：\n\n",
    "翰林斉家株式会社 您好：\n\n■ 姓名：\n■ 聯絡方式（電話・電子郵件・微信）：\n■ 諮詢類別（買賣・租賃・管理・投資・生活支援・其他）：\n■ 希望區域・預算：\n■ 諮詢內容：\n\n",
    "翰林斉家株式会社 您好：\n\n■ 姓名：\n■ 联系方式（电话・邮箱・微信）：\n■ 咨询类别（买卖・租赁・管理・投资・生活支援・其他）：\n■ 希望区域・预算：\n■ 咨询内容：\n\n",
  ],
  mailSubjProp: ["【物件のお問い合わせ】{name}", "【物件詢問】{name}", "【房源咨询】{name}"],
  mailBodyFeat: [
    "翰林斉家株式会社 御中\n\n下記の物件について問い合わせます。\n■ 物件：{name}\n■ お名前：\n■ ご連絡先（電話・メール）：\n■ ご利用の目的・時期：\n■ ご質問・ご要望：\n\n",
    "翰林斉家株式会社 您好：\n\n我想詢問以下物件。\n■ 物件：{name}\n■ 姓名：\n■ 聯絡方式（電話・電子郵件・微信）：\n■ 用途・希望時間：\n■ 問題・需求：\n\n",
    "翰林斉家株式会社 您好：\n\n我想咨询以下房源。\n■ 房源：{name}\n■ 姓名：\n■ 联系方式（电话・邮箱・微信）：\n■ 用途・希望时间：\n■ 问题・需求：\n\n",
  ],
  mailBodyProp: [
    "翰林斉家株式会社 御中\n\n下記の物件について問い合わせます。\n■ 物件：{name}\n■ お名前：\n■ ご連絡先（電話・メール）：\n■ ご希望（内見・資料請求など）：\n■ ご質問・ご要望：\n\n",
    "翰林斉家株式会社 您好：\n\n我想詢問以下物件。\n■ 物件：{name}\n■ 姓名：\n■ 聯絡方式（電話・電子郵件・微信）：\n■ 希望（看房・索取資料等）：\n■ 問題・需求：\n\n",
    "翰林斉家株式会社 您好：\n\n我想咨询以下房源。\n■ 房源：{name}\n■ 姓名：\n■ 联系方式（电话・邮箱・微信）：\n■ 希望（看房・索取资料等）：\n■ 问题・需求：\n\n",
  ],
};

/* ---------- runtime ---------- */
const root = document.documentElement;
const originals = new Map();          // key -> Japanese text (first seen)
const textOrig = new WeakMap();       // element -> Japanese text / markup
const attrOrig = new WeakMap();       // element -> { attr: Japanese value }
const listeners = new Set();
let current = LANGS.includes(root.dataset.lang) ? root.dataset.lang : "ja";

export const getLang = () => current;
export const onLangChange = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };

function pick(key) {
  const i = LANGS.indexOf(current);
  if (i > 0 && PAGE[key]) return PAGE[key][i - 1];
  return null;
}

export function t(key, vars) {
  const i = LANGS.indexOf(current);
  let s;
  if (JS[key]) s = JS[key][i] ?? JS[key][0];
  else s = pick(key) ?? originals.get(key) ?? key;
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
  return s;
}

export function applyI18n(scope = document) {
  scope.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (!textOrig.has(el)) {
      textOrig.set(el, el.textContent);
      if (!originals.has(key)) originals.set(key, el.textContent);
    }
    const next = pick(key) ?? textOrig.get(el);
    if (el.textContent !== next) el.textContent = next;
  });
  scope.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.dataset.i18nHtml;
    if (!textOrig.has(el)) {
      textOrig.set(el, el.innerHTML);
      if (!originals.has(key)) originals.set(key, el.textContent);
    }
    const next = pick(key) ?? textOrig.get(el);
    if (el.innerHTML !== next) el.innerHTML = next;
  });
  scope.querySelectorAll("[data-i18n-attr]").forEach((el) => {
    let saved = attrOrig.get(el);
    if (!saved) attrOrig.set(el, (saved = {}));
    for (const pair of el.dataset.i18nAttr.split(";")) {
      const [attr, key] = pair.split(":").map((s) => s && s.trim());
      if (!attr || !key) continue;
      if (!(attr in saved)) {
        saved[attr] = el.getAttribute(attr) ?? "";
        if (!originals.has(key)) originals.set(key, saved[attr]);
      }
      el.setAttribute(attr, pick(key) ?? saved[attr]);
    }
  });
}

function ensureFont(lang) {
  if (lang === "ja" || document.getElementById("font-" + lang)) return;
  const fam = lang === "zh-Hant"
    ? "Noto+Sans+TC:wght@400..700&family=Noto+Serif+TC:wght@400..700"
    : "Noto+Sans+SC:wght@400..700&family=Noto+Serif+SC:wght@400..700";
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.id = "font-" + lang;
  link.href = `https://fonts.googleapis.com/css2?family=${fam}&display=swap`;
  document.head.append(link);
}

export function langHref(href, lang = current) {
  const url = new URL(href, location.href);
  if (url.origin !== location.origin) return href;
  if (lang === "ja") url.searchParams.delete("lang");
  else url.searchParams.set("lang", lang);
  return url.pathname + url.search + url.hash;
}

function syncLinks() {
  document.querySelectorAll("a[data-keep-lang]").forEach((a) => {
    a.setAttribute("href", langHref(a.getAttribute("href")));
  });
}

export function setLang(lang, { persist = false, updateUrl = false } = {}) {
  if (!LANGS.includes(lang)) lang = "ja";
  const changed = lang !== current;
  current = lang;
  root.lang = lang;
  root.dataset.lang = lang;
  ensureFont(lang);
  applyI18n();
  document.querySelectorAll("button[data-lang]").forEach((b) => {
    b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
  });
  syncLinks();
  if (persist) { try { localStorage.setItem(STORE, lang); } catch (e) { /* private mode */ } }
  if (updateUrl) {
    const url = new URL(location.href);
    if (lang === "ja") url.searchParams.delete("lang");
    else url.searchParams.set("lang", lang);
    history.replaceState(history.state, "", url);
  }
  root.classList.remove("i18n-wait");
  if (changed || !initialised) listeners.forEach((fn) => fn(lang));
}

let initialised = false;
export function initI18n() {
  const fromQuery = new URLSearchParams(location.search).get("lang");
  const explicit = LANGS.includes(fromQuery);
  setLang(explicit ? fromQuery : current, { persist: explicit });
  initialised = true;
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-lang]");
    if (!btn) return;
    setLang(btn.dataset.lang, { persist: true, updateUrl: true });
  });
}
