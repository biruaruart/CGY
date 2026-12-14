/* =====================================================
   Biru 網站設定檔：平常只需要改這個檔案
   ===================================================== */

const SITE = {
  // 委託狀態：'open' 開放中 / 'waitlist' 候補中 / 'closed' 暫停
  status: 'open',
  statusNote: { zh: '目前接受來信來訊排單', en: 'Accepting requests via email' },

  email: 'biruaruart@gmail.com',

  // 社群連結（順序就是顯示順序）
  socials: [
    { name: 'Facebook',  url: 'https://www.facebook.com/biru.aru.2025' },
    { name: 'Instagram', url: 'https://www.instagram.com/fuzbrr/' },
    { name: 'X',         url: 'https://x.com/biruaruart' },
    { name: 'Bluesky',   url: 'https://bsky.app/profile/biruart.bsky.social' },
    { name: 'Ko-fi',     url: 'https://ko-fi.com/biruaruart' },
  ],

  // 排程表：貼上 Google 試算表「發布到網路」的 CSV 網址
  // 留空的話會顯示下面 QUEUE_SAMPLE 的範例資料
  queueCsvUrl: 'https://docs.google.com/spreadsheets/d/19LRborKxmRu-HKRAbmgRLcGyyAk9Uh6b8J5d0U4FCng/edit?usp=sharing',
};

/* ── 作品分類 ── */
const CATEGORIES = {
  illustration: { zh: '插畫', en: 'Illustration' },
  light:        { zh: '小品', en: 'Light Illust' },
  doodle:       { zh: '塗鴉', en: 'Doodle' },
  surprise:     { zh: '驚喜包', en: 'Surprise Box' },
  others:       { zh: '其他項目', en: 'Chibi & Ref' },
};

/* ── 作品列表 ──
   新增作品：把原圖放進資料夾、縮圖放進 thumbs/，再在這裡加一行
   w / h 是縮圖尺寸，用來避免載入時畫面跳動（不確定就填原圖尺寸也可以）
   排在越上面的越先顯示 */
const WORKS = [
  // ── 插畫委託 ──
  { file: "ill_01.jpg", cat: "illustration", w: 720, h: 860, client: "Li_Tobai", tags: [["胸像", "Bust"], ["自由發揮", "Artist Freedom"], ["委託", "Commission"]] },
  { file: "ill_02.jpg", cat: "illustration", w: 720, h: 1005, client: "胡言", tags: [["半身", "Half-body"], ["自由發揮", "Artist Freedom"], ["委託", "Commission"]] },
  { file: "ill_03.png", cat: "illustration", w: 629, h: 1024, client: "", tags: [["半身", "Half-body"], ["自由發揮", "Artist Freedom"], ["噗幣轉蛋", "Plurk Gacha"]] },
  { file: "ill_04.jpg", cat: "illustration", w: 720, h: 460, client: "", tags: [["胸像", "Bust"], ["自由發揮", "Artist Freedom"], ["無償", "Probono"]] },
  { file: "ill_05.jpg", cat: "illustration", w: 720, h: 812, client: "", tags: [["頭像", "Headshot"], ["自由發揮", "Artist Freedom"], ["無償", "Probono"]] },
  { file: "ill_06.jpg", cat: "illustration", w: 720, h: 601, client: "", tags: [["半身", "Half-body"], ["自由發揮", "Artist Freedom"], ["無償", "Probono"]] },
  { file: "ill_07.png", cat: "illustration", w: 720, h: 405, client: "雷奧", tags: [["全身", "Full-body"], ["自由發揮", "Artist Freedom"], ["精緻背景", "Complex Backgrounds"], ["委託", "Commission"]] },
  { file: "ill_08.png", cat: "illustration", w: 720, h: 1195, client: "OrrSchak", tags: [["全身", "Full-body"], ["自由發揮", "Artist Freedom"], ["精緻背景", "Complex Backgrounds"], ["委託", "Commission"]] },
  { file: "ill_09.png", cat: "illustration", w: 675, h: 1200, client: "穀雜", tags: [["全身", "Full-body"], ["自由發揮", "Artist Freedom"], ["精緻背景", "Complex Backgrounds"], ["委託", "Commission"]] },
  { file: 'ill_10.png', cat: 'illustration', client: '櫻犬', tags: [['全身', 'Full-body'], ["自由發揮", "Artist Freedom"], ["精緻背景", "Complex Backgrounds"], ["委託", "Commission"]] },
   

  // ── 小品委託 ──
  { file: "light_01.jpg", cat: "light", w: 720, h: 674, client: "", tags: [["至胸", "Chest-up"], ["自由發揮", "Artist Freedom"], ["無償", "Probono"]] },
  { file: "light_02.jpg", cat: "light", w: 720, h: 966, client: "", tags: [["半身", "Half-body"], ["自由發揮", "Artist Freedom"], ["無償", "Probono"]] },
  { file: "light_03.jpg", cat: "light", w: 720, h: 911, client: "", tags: [["頭像", "Headshot"], ["自由發揮", "Artist Freedom"], ["無償", "Probono"]] },
  { file: "light_04.jpg", cat: "light", w: 720, h: 727, client: "", tags: [["半身", "Half-body"], ["自由發揮", "Artist Freedom"], ["無償", "Probono"]] },
  { file: "light_05.jpg", cat: "light", w: 720, h: 697, client: "", tags: [["至胸", "Chest-up"], ["自由發揮", "Artist Freedom"], ["無償", "Probono"]] },
  { file: "light_06.png", cat: "light", w: 720, h: 1187, client: "OrrSchak", tags: [["至胸", "Chest-up"], ["自由發揮", "Artist Freedom"], ["委託", "Commission"]] },

  // ── 塗鴉 ──
  { file: "doo_01.jpg", cat: "doodle", w: 720, h: 735, client: "", tags: [["頭像/胸像", "Headshot/Bust"], ["無償", "Probono"], ["自由發揮", "Artist Freedom"]] },
  { file: "doo_02.jpg", cat: "doodle", w: 720, h: 823, client: "", tags: [["頭像/胸像", "Headshot/Bust"], ["無償", "Probono"], ["自由發揮", "Artist Freedom"]] },
  { file: "doo_03.jpg", cat: "doodle", w: 720, h: 898, client: "", tags: [["頭像/胸像", "Headshot/Bust"], ["無償", "Probono"], ["自由發揮", "Artist Freedom"]] },
  { file: "doo_04.png", cat: "doodle", w: 720, h: 1044, client: "OrrSchak", tags: [["全身", "Full-body"], ["自由發揮", "Artist Freedom"], ["委託", "Commission"]] },

  // ── 驚喜包 ──
  { file: "sur_01.png", cat: "surprise", w: 720, h: 1143, client: "Asreil Furry", tags: [["全身", "Full-body"], ["新藝術風", "Art Nouveau"], ["自由發揮", "Artist Freedom"]] },
  { file: "sur_02.png", cat: "surprise", w: 720, h: 1333, client: "", tags: [["半身", "Half-body"], ["新藝術風", "Art Nouveau"], ["自由發揮", "Artist Freedom"]] },
  { file: "surF_01.png", cat: "surprise", w: 720, h: 880, client: "", tags: [["半身", "Half-body"], ["花卉", "Floral"], ["時序", "Seasonal"], ["自由發揮", "Artist Freedom"], ["噗幣轉蛋", "Plurk Gacha"]] },
  { file: "surF_02.png", cat: "surprise", w: 720, h: 838, client: "", tags: [["半身", "Half-body"], ["花卉", "Floral"], ["時序", "Seasonal"], ["自由發揮", "Artist Freedom"], ["噗幣轉蛋", "Plurk Gacha"]] },
  { file: "surF_03.png", cat: "surprise", w: 720, h: 957, client: "", tags: [["半身", "Half-body"], ["花卉", "Floral"], ["時序", "Seasonal"], ["自由發揮", "Artist Freedom"], ["噗幣轉蛋", "Plurk Gacha"]] },
  { file: "surF_04.png", cat: "surprise", w: 658, h: 1208, client: "", tags: [["半身", "Half-body"], ["花卉", "Floral"], ["時序", "Seasonal"], ["自由發揮", "Artist Freedom"], ["噗幣轉蛋", "Plurk Gacha"]] },
  { file: "sur_BM01.png", cat: "surprise", w: 512, h: 1689, client: "阿甫", tags: [["半身", "Half-body"], ["書籤", "Bookmark"], ["自由發揮", "Artist Freedom"], ["委託", "Commission"]] },
  { file: "sur_Tarot01.png", cat: "surprise", w: 676, h: 1301, client: "宗介", tags: [["半身", "Half-body"], ["塔羅", "Tarot"], ["自由發揮", "Artist Freedom"], ["委託", "Commission"]] },
  { file: "sur_Tarot02.png", cat: "surprise", w: 676, h: 1301, client: "宗介", tags: [["半身", "Half-body"], ["塔羅", "Tarot"], ["自由發揮", "Artist Freedom"], ["委託", "Commission"]] },
  { file: "sur_Tarot03.png", cat: "surprise", w: 676, h: 1301, client: "宗介", tags: [["半身", "Half-body"], ["塔羅", "Tarot"], ["自由發揮", "Artist Freedom"], ["委託", "Commission"]] },

  // ── 其他項目 ──
  { file: "charaD_01.jpg", cat: "others", w: 720, h: 432, client: "", tags: [["角色立繪", "Character Ref sheet"], ["自由發揮", "Artist Freedom"], ["設定包", "Settings Pkg"], ["無償", "Probono"]] },
  { file: "chibi_01.jpg", cat: "others", w: 391, h: 540, client: "", tags: [["Q版雙人", "Chibi 2-chars"], ["自由發揮", "Artist Freedom"], ["FF14", "FF14"], ["二創", "Fan art"]] },
  { file: "chibi_03.jpg", cat: "others", w: 600, h: 800, client: "", tags: [["Q版角色卡", "Chibi Card"], ["自由發揮", "Artist Freedom"], ["進巨", "SnK"], ["二創", "Fan art"]] },
  { file: "chibi_04.jpg", cat: "others", w: 600, h: 536, client: "", tags: [["Q版雙人", "Chibi 2-chars"], ["自由發揮", "Artist Freedom"], ["寶可夢", "Pokémon"], ["二創", "Fan art"]] },
  { file: "chibi_05.jpg", cat: "others", w: 720, h: 514, client: "文文", tags: [["Q版雙人", "Chibi 2-chars"], ["委託", "Commission"]] },
  { file: "chibi_06.jpg", cat: "others", w: 720, h: 445, client: "文文", tags: [["Q版雙人", "Chibi 2-chars"], ["委託", "Commission"]] },
];

/* ── 價目 ──（NTD / USD）*/
const PRICES = [
  {
    name: { zh: '精緻插畫', en: 'Detailed Illustration' },
    note: { zh: '精細完稿，可提供複雜近遠場景。作畫時間約 1 個月以上', en: 'Highly detailed finish, complex near/far backgrounds. TAT approx. 1 month+' },
    items: [
      [{ zh: '頭像', en: 'Headshot' }, 1500, 60],
      [{ zh: '胸像', en: 'Bust' }, 2200, 85],
      [{ zh: '半身', en: 'Half-body' }, 3000, 120],
      [{ zh: '全身：近景', en: 'Full-body (Near)' }, 4000, 160],
      [{ zh: '全身：遠景', en: 'Full-body (Far)' }, 6000, 250],
    ],
  },
  {
    name: { zh: '小品插畫', en: 'Light Illustration' },
    note: { zh: '有構圖與氛圍，不提供遠景。作畫時間約 3 週以上', en: 'Atmospheric, no far perspective. TAT approx. 3 weeks+' },
    items: [
      [{ zh: '頭像', en: 'Headshot' }, 1000, 40],
      [{ zh: '胸像', en: 'Bust' }, 1500, 60],
      [{ zh: '半身', en: 'Half-body' }, 2200, 85],
      [{ zh: '全身：近景', en: 'Full-body (Near)' }, 2800, 110],
    ],
  },
  {
    name: { zh: '塗鴉', en: 'Doodle' },
    note: { zh: '筆觸明顯、色塊感，背景僅簡單色塊。作畫時間約 1～2 週', en: 'Loose, expressive brushwork, simple color-block BG. TAT approx. 1–2 weeks' },
    items: [
      [{ zh: '頭像', en: 'Headshot' }, 600, 25],
      [{ zh: '胸像', en: 'Bust' }, 900, 35],
      [{ zh: '半身', en: 'Half-body' }, 1200, 50],
      [{ zh: '全身', en: 'Full-body' }, 1800, 75],
    ],
  },
  {
    name: { zh: '驚喜包', en: 'Surprise Box' },
    note: { zh: '完全交由比魯自由發揮，無法修改。作畫時間約 2 週～1 個月', en: 'Full creative freedom, no revisions. TAT approx. 2 weeks–1 month' },
    items: [
      [{ zh: '書籤', en: 'Bookmark' }, 1800, 75],
      [{ zh: '花與時分', en: 'Floral & Time' }, 2800, 110],
      [{ zh: '塔羅牌・新藝術系列', en: 'Tarot / Art Nouveau' }, 3500, 140],
    ],
  },
  {
    name: { zh: 'Q版', en: 'Chibi Card' },
    note: { zh: '2.5 | 4 頭身全身', en: 'Full-body chibi in a card frame with up to 3 small icons (job, race, etc.)' },
    items: [
      [{ zh: 'Q版角色卡', en: 'Chibi Card' }, 1000, 48],
      [{ zh: 'Q版插畫', en: 'Chibi ILLU' }, 1500, 48],
    ],
  },
   {
    name: { zh: '角色立繪', en: 'Reference Sheet' },
    note: { zh: '需提供外觀設定與參考圖，不接純文字設計。DND / COC / 一般角色皆可', en: 'Visual references required, no text-only designs. DND / COC / general OCs welcome' },
    items: [
      [{ zh: '基本立繪（正背面全身、色票、簡單標註）', en: 'Basic (front/back full-body, palette, simple notes)' }, 5000, 200],
      [{ zh: '標準立繪（基本＋表情×3、胸像）', en: 'Standard (Basic + 3 expressions, bust)' }, 6500, 280],
      [{ zh: '完整設定稿（標準＋情境插畫、隨身物品、細節標註）起', en: 'Full Design Sheet (Standard + scene illust, items, detailed notes) from' }, 10000, 400],
    ],
  },
];

const PRICE_EXTRAS = [
  [{ zh: '複雜背景', en: 'Complex background' }, { zh: '插畫 +NTD 1,000 起／Q版 +NTD 800', en: 'Illust. +USD 40~ / Chibi +USD 30' }],
  [{ zh: '追加角色、複雜服飾道具、寵物、追加小插畫、配件拆解', en: 'Extra characters, complex outfits/props, pets, small extra illust., item breakdown' }, { zh: '另行報價', en: 'Quoted separately' }],
];

/* ── 排程範例（沒設定試算表時顯示）──
   階段請用：排隊中 / 草稿 / 上色 / 完成 */
const QUEUE_SAMPLE = `暱稱,項目,階段,預計完成
OrrSchak,精緻插畫・全身,上色,2027-01
宗介,驚喜包・塔羅,草稿,2027-01
匿名,塗鴉・胸像,排隊中,2027-02
文文,Q版・雙人,完成,2026-12`;
