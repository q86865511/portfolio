# PROGRESS — 履歷入口網站

## 目前狀態
**主站與四個 live demo 子站運作中**,採 Oracle Cloud ARM + Cloudflare Tunnel 與獨立 CI/CD。最新一輪(2026-12-30)為內容更新、美術重新審核、套件安全更新,以及新增設計案例與互動實驗室,待 PR 合併部署。內容 22 筆、PDF 收錄 9 案的順序不變。

## 已完成
- [2026-12-30] **設計案例兩頁 + 互動實驗室**(展示 UI/UX,使用者同意「都試試看」):
  - **`/design/ink-ledger/`**:ERP「墨青帳房」設計系統案例。用該專案自己的色票與襯線字(CSS module 限定範圍),含用色比例、可操作的朱印、固定截圖的捲動講解(`ScreenTour`,IntersectionObserver 切換鏡頭)、深淺色拖曳對照、三個規範例外。內容依據 ERPSystem 的 `frontend/design.md` 與 README。
  - **`/design/soulshard-art/`**:魂晶獵手美術改版案例。圖示與角色前後對照(取自該 repo 的 contact sheet)、第一次整批退回的紀錄、色覺模擬光束;明寫尚未做真人測試。內容依據 ROUND28 / ROUND29 紀錄。
  - **`/lab/`**:五個可操作元件(借貸表單、朱印狀態、光束色覺模擬、用量雙環、部署路徑),每個寫問題與解法。
  - **共用**:`packages/ui` 新增 `CompareSlider`(原生 range,支援鍵盤);`SiteShell` 收攏首頁以外各頁的導覽與頁尾;首頁新增「設計與互動」區塊(`#design`)與導覽項;詳情頁依 `DESIGN_CASES` 顯示「看設計案例」;點卡片時封面放大成詳情頁大圖(MPA View Transitions)。
  - **修正**:導覽加一項後,英文版 768px 溢出 64px,平板的下載履歷改為 icon 鈕。
  - **驗證**:typecheck / lint / build 綠;e2e 21 passed(新增 `design-lab.spec.ts` 9 項)。
- [2026-12-30] **內容更新 + 美術重新審核 + 套件安全更新**:
  - **內容**:Cyclepact 依其 repo 現況改寫(八章主線可玩到結局、561 隻精靈、143 張地圖、20 屬性、HD-2D 3D 世界;原本還寫第一章可玩、500 隻、URP 2D、舊存檔可升級);魂晶獵手改為 V2.2,連線由「房主瀏覽器運算」更正為伺服器權威,並更正「無任何外部素材」(實際有 27 張肖像與 12 首實錄配樂);技能加 C# 與 Unity 6。
  - **封面**:9 張改成直接放產品畫面(ERP、ServerMonitor、mcpglass、AI 用量監控取自各 repo 截圖,魂晶獵手為本機執行 V2.2 的標題畫面,Steam 自舊封面裁出,Cyclepact 用遊戲主視覺,碩論用系統架構圖,專題用 2×2 示意圖並標明);分享圖重產;移除會蓋掉新封面的 `generate-covers.mjs`。
  - **版面**:線上作品桌機改為一張橫式大卡加三張;統計列去圖示底;技術棧由六張徽章卡改清單;關於我改左文字右歷程;移除 Showcase 徽章與 Notable / Mini / Academic 英文分層名;詳情頁拿掉裝飾圖形,「線上體驗」移到 GitHub 前;區塊間距縮小;架構圖箭頭加長。
  - **文字**:全站中文改全形標點(projects.json、site.ts、元件、PDF 摘要);修正 PostgreSQL / Redis / Vite / Canvas 被標成 DevOps 綠。
  - **套件**:Next 15.5.31、React 19.3.1 等同主版號內更新,`pnpm audit` 70 → 6(剩下的都在 puppeteer 23 的開發相依);主版號(Next 16、Tailwind 4、TypeScript 7、puppeteer 26)未動。
  - **測試**:修正 `navigation-projects.spec.ts` 仍比對 #38 已改掉的「多批次多精度」字樣(main 的 CI 自 2026-11-23 起因此失敗)。
  - **待辦**:作品附件 PDF 的產生器在 repo 外,Cyclepact 與魂晶獵手頁仍是舊內容,需在本機重產。
- [2026-11-24] **作品附件:專題與碩論頁換圖並加流程**:專題主圖改為面試簡報的 2×2 示意圖(說明照實寫「語音停車提示」,並註明非實機畫面),碩論主圖改為簡報的系統架構圖;兩頁各加 6 步驟流程條(碩論不寫批次數字,使用者裁決)。產生器在 repo 外 `gen_appendix.py`(`HERO_GRID`/`FLOW`);附件 11 頁、無溢出、無 Type3,約 9.1 MB。
- [2026-11-24] **履歷與作品附件:白話改寫＋黃色螢光筆重點**(使用者指定樣式 A「黃色螢光筆」、改原始碼):
  - `projects.json` 九個履歷專案的 `oneLinerZh/En` 與前 3–4 條 highlights 改白話(術語換成做了什麼、為什麼),事實與數字不變,仍守面試手冊勘誤口徑(Triton 不在量測路徑、批次預設 1/2/4/8/16、每組上限 10 次)。
  - 新增可選欄位 `resumeMarks: {zh,en}`:要畫螢光筆的詞句,必須逐字出現在 oneLiner 或印出的 highlights;`PrintView` 的 `assertMarksFound` 找不到就 throw(build 時炸,避免重點無聲消失)。摘要改白話並以 `SUMMARY_MARKS` 標三處。網站其他頁面不顯示螢光筆。
  - 作品附件產生器(repo 外 `Work\00-通用素材\作品附件-產生器\gen_appendix.py`)同步套螢光筆,規模欄術語改白話,頁尾改 2026-11;`public/portfolio-appendix.pdf` 已重產(11 頁、無溢出、無 Type3)。
  - 驗證:typecheck / lint / build 綠;本機產 PDF 中文 2 頁、英文 3 頁,截圖目視確認。
- [2026-11-24] **修正退伍月份 2026/2 → 2026/3**:`site.ts` 的 `serviceNote`(PDF 學歷段與首頁歷程時間軸共用)中英四處;使用者 2026-11-03 確認實際為 3 月退伍,原值是誤記。
- [2026-10-24] **首屏部署架構圖 + 外部審查修正**(同 PR,另請 Fable 獨立審查後處理):
  - **首屏**:右半由裝飾幾何圖改為 `packages/ui` 的 `InfraDiagram`「本站部署架構」(訪客 → Cloudflare → Tunnel 零入站 → Oracle ARM · Caddy → 主站與子站;GitHub Actions 部署);子站清單由 `liveUrl` 衍生(`liveHosts()`),圖上只留節點名稱,細節放 `<desc>`;移除 `HeroGraphic`。
  - **首頁卡片**:不再顯示 repo 名(改在詳情頁頁首);Mini 預設 3 張可展開;手機線上作品先露 2 張可展開;線上作品順序改由 `projects.ts` 的 `LIVE_ORDER`(ERP → Steam → 美食地圖 → 魂晶)。
  - **審查修正**:`?lang` 套用後以 `history.replaceState` 從網址移除(原本會蓋掉使用者之後的手動切換);`splitParagraphs` 中文句尾連收尾引號/括號、英文排除 e.g./i.e./vs./etc.(以 84 段真實文案驗證無遺失、無以標點開頭的段落);兵役時間軸改由 `site.ts` 的 `serviceNote` 衍生、上線站名由 `liveProjects()` 串出;統計「主要作品」排除 WIP(9→8);頁尾年份改由 `next.config.ts` 的 `NEXT_PUBLIC_BUILD_YEAR` 在 build 時內嵌(避免跨年 hydration 不一致);JSON-LD 改 `description` + `knowsAbout`(求職中不宜用 `jobTitle`);詳情頁亮點改為無卡片底的編號清單。
  - **動效回歸 DESIGN.md**:拿掉封面 hover 放大與 Tunnel 常駐流動動畫(違反「微浮不放大」「不加常駐動畫」);保留 MPA View Transitions(僅 `prefers-reduced-motion: no-preference`)。DESIGN.md 的 Signature / Shapes / Motion 段同步改寫為 InfraDiagram。
  - 驗證:typecheck / lint / build 綠;e2e 12 passed(navigation 9 + smoke 3);淺/深色、桌機/手機截圖目視確認,手機首頁全長 13,285px → 9,620px。
- [2026-10-24] **首頁與詳情頁 UX 改版 + 小修**(使用者同意建議清單後實作):
  - **首頁重排**:「線上作品」(4 個上線站,含封面卡 2×2)移到第一區(`#projects`),「研究代表作」(碩論、大學專題,`#featured`)接在後面;「其他作品」不再重複列出已上線專案(原本 4 站各出現兩次)。
  - **統計列**:「22 展示專案」(含 6 個課程作業)改為「上線網站 4 / 主要作品 9(代表作 + Notable)/ 程式語言 8」;手機維持三欄、不再堆三列。
  - **手機首屏**:< lg 隱藏裝飾幾何圖形(原本佔掉一整屏)。
  - **歷程**:加入「2026 – 現在 獨立開發 · 開放工作機會」與「2025/11 – 2026/2 義務役」,補上原本網站看不到的退伍後時間軸。
  - **頁尾**:聯絡(Email / GitHub / LinkedIn)與下載(中英履歷、作品附件)分兩列;移除寫死的 `year={2026}`(改用元件預設的 build 年份)。
  - **詳情頁**:亮點(編號卡)→ 概述 → 挑戰與取捨,長段落依句號自動分段;桌機右側黏性技術棧側欄;頁首顯示 kind 與專案期間;上一個/下一個改依首頁順序(`homeOrder()`)。
  - **英文版可分享**:`LangProvider` 支援 `?lang=zh|en`(優先於 localStorage);英文 PDF 的網址印成 `terrychou.com/?lang=en`。
  - **SEO**:詳情頁 og:image 改用各專案封面(`public/og/<slug>.jpg`,新增 `scripts/generate-project-og.py`);首頁加 schema.org `Person` JSON-LD。
  - **修正**:`site.ts` 的 `bioZh` 原為英文,改成中文。
  - 驗證:typecheck / lint / build 綠;e2e 9 passed(navigation 6 + smoke 3;更新區塊順序斷言、新增 `?lang`、詳情頁導覽與 og:image 測試);桌機/手機/深色截圖目視確認。
- [2026-10-23] **跨頁導覽修復、內容一致性與作品呈現改善**:
  - 主導覽、頁尾與品牌改用 `/#區塊` / `/#main`,從任一專案詳情頁可回首頁正確位置;詳情頁補上依介面語言切換的 PDF 履歷下載,標題與前後專案導覽改用 `titleZh/titleEn`。
  - 首頁「公開專案」改為「展示專案」(包含私有 repo showcase);智慧導航中英標題改為「智慧導航系統 / Smart Navigation System」,移除未實作的燈號辨識宣稱。既有 repo 名稱與網址保留,避免破壞真實連結。
  - 首頁順序調為首屏與統計 → 代表作品 → 線上體驗 → 關於我 → 技術棧 → 其他作品 → 聯絡;線上入口直接由所有真實 `liveUrl` 產生,保留其餘作品與課程摺疊區。
  - `projects.json` 新增 16 案成對的 `cardSummaryZh/cardSummaryEn` 與 `cardTechStack`;三階卡片主標改用易讀名稱,repo 名為次要單行資訊,摘要最多三行,Mini 補用途描述。完整 oneLiner、描述、技術棧、成果數字、分層與 PDF 收錄順序未改。
  - 雙語履歷重產(中文 2 頁 / 英文 3 頁),並以既有 Work 產生器唯讀輸入重產 11 頁作品附件;三份 PDF 均確認新標題與零 Type3。PrintView 加 `breakAfter: avoid`,避免區段標題單獨落在頁尾;作品附件各頁剩餘空間皆為正值(最少 6mm),Poppler 渲染目視確認。
  - 驗證:main / UI TypeScript 檢查、lint、最終 build(23/23 靜態頁)通過;Playwright 9/9(原 smoke 3 + 新回歸 6),涵蓋跨頁導覽、品牌、頁尾、手機選單、雙語履歷入口、卡片內容、首頁順序、中英文 375/768/1280px 無水平溢出。另做內容差異核對與中英文/深淺色頁面走查。
  - 文件同步:README 的首頁與作品呈現/測試範圍、CLAUDE 的跨頁錨點與卡片欄位約定、PRODUCT 的專案/封面數與設計權威、DESIGN 的閱讀順序與卡片內容規則。
- [2026-10-07] 修正:大學專題描述改為實際情境(使用者確認)——ROS 2 小車模擬車輛、人跟在後面、手機導航提供大方向;手勢是「路邊有人招手」當停車信號(另有語音提示);導航的距離、轉向、路名疊在畫面上。projects.json 的一句話、描述、四條重點、挑戰(中英)改寫,技術補 ROS 2;封面改為「智慧導航系統 · ROS 2 小車 · 招手停車 · 導航疊圖」(移除未實作的「燈號辨識」與「行人」字樣),作品附件 PDF 同步重產。
- [2026-10-07] 🆕 **作品集近況更新**:新增 **Cyclepact**(輪迴盟約,Unity 6 回合制收集 RPG,開發中,WIP 徽章)與 **FoodMap**(美食推薦地圖 eat.terrychou.com,已上線)兩筆至 Notable 最前(projects.json 22 筆);兩者皆私有 repo,`githubUrl` 留空,卡片與詳情頁改為有連結才顯示 GitHub 按鈕(`ProjectsSection.tsx`、`packages/ui` 的 `ProjectDetail.tsx`)。新封面:cyclepact 以 HTML 版型重製(原 repo 封面寫的是舊的 Godot 技術棧)、FoodMap 用上線首頁截圖。PDF 履歷只加 FoodMap(Side Projects 區,Steam 之後),摘要改「四個自架上線至今」;首頁「本站即證據」改取前四個 live 站,「現在」時間軸改寫為開發 Cyclepact 並維運四個子站。作品附件 PDF 同步重產為 10 案版(11 頁 A4,6.1 MB,無 Type3、各頁無溢出):產生器 `gen_appendix.py` 加入兩案(Cyclepact 用第一章實機截圖、FoodMap 避開地圖區塊——線上站地圖底圖目前顯示 CARTO「API KEY REQUIRED」),私有 repo 連結改顯示「私有 repo」,並補上 2026-09-03 只改了 PDF、沒改回產生器的 CamVid + BDD100K 勘誤。
- [2026-09-03] 修正:街景專題訓練資料改為「CamVid 與 BDD100K 1:1 混合」(使用者確認;原「自製補充資料集」有誤),履歷 PDF 由 CI 重產、作品附件 PDF 重產。
- [2026-09-02] 🖼️ **UsageMonitor 封面重製**:舊封面圖內烙著「96 項 Rust 測試 · 安裝檔 3.4MB」的過期數字(圖片無法隨 projects.json 更新)。`generate-covers.mjs` 補 `usageCover` 模板(墨底、藍/綠幾何雙環,不放任何數字)重產 `covers/usage-monitor.webp`;作品附件 PDF 的碩論主圖同步改用 portfolio 作品卡(repo docs 封面寫「Triton 推論」與誠實口徑衝突),`public/portfolio-appendix.pdf` 重產。
- [2026-09-02] 📎 **作品附件 PDF 上站**:`apps/main/public/portfolio-appendix.pdf`(9 頁 A4:索引 + 8 案各一頁,截圖/規模數字表/設計取捨,3.6 MB,真字型嵌入)以靜態檔進 repo,首頁聯絡區加「作品附件 PDF(圖表版)」連結。產生器不在本 repo:`E:\ClaudeWorkingPlace\Work\00-通用素材\作品附件-產生器\`(gen_appendix.py 讀本 repo 的 content/projects.json + 手冊實數 → HTML → render.mjs 以 Puppeteer 印 PDF,內建溢出與 Type3 檢查);內容改動後重跑並覆蓋此檔。
- [2026-09-02] 📄 **履歷 PDF 版面調整**:摘要精簡為三行;學歷區塊移到摘要下方;學術專案敘述加量(碩論 3 條、專題 2 條 highlight)、side projects 各 1 條;有 live 站的專案(ERP / Steam / Soulshard)標題列附可點網址。中文版 2 頁、英文版 2 頁,無 Type3。
- [2026-09-02] 📄 **履歷 PDF 分區 + 首頁英文履歷入口**:`projects.ts` 的 `RESUME_ORDER` 改為 `RESUME_SECTIONS`(學術專案=大學專題 → 碩士論文,依時間序;個人專案 (Side Projects)=其餘六案),`PrintView` 依區段各出一個 Block,中文版仍 2 頁。首頁聯絡區改為中文/英文兩個明確的 PDF 連結(Nav 按鈕維持依介面語言切換)。
- [2026-09-02] 📄 **履歷 PDF 內容同步 + 中文字型修復**(對照 `Work\00-通用素材\portfolio修改prompt.md` 六項與面試手冊第 0 章勘誤表):
  - **字型根因與修法**(`apps/main/scripts/generate-pdf.mjs`、`PrintView.tsx` 的 `FONT`):實測 Windows 與 Linux 容器(puppeteer 官方映像 + Chrome 131)結論一致——Chrome 印 PDF 對**可變字型**(CI 的 `fonts-noto-cjk`、next/font 抓的 Noto Sans TC)與 **CFF 輪廓的 OTF**(notofonts 靜態版)都只輸出 Type3 點陣字;只有 **glyf 靜態 TTF** 會以 CIDFontType2 嵌入。改為:抓 google/fonts 釘定 commit 的 `NotoSansTC[wght].ttf`(SHA-256 驗證)→ fontTools `varLib.instancer` 實例化 400/700 並把 family 改名 `Resume CJK` → 交給 Chrome 的方式分平台:**Linux(含 CI)裝成使用者系統字型**(`~/.local/share/fonts` + `fc-cache`,容器實測 Linux 上以 @font-face 注入的網頁字型仍是 Type3),Windows/macOS 以 data: URL `@font-face` 注入(字型不進 repo、不進 out/,快取於 `.fonts-cache/` 已 gitignore)。中文版 **1,380,865 B / 240 Type3 → Windows 255,741 B、Linux 容器 236,508 B,皆 0 Type3**,英文版維持無 Type3。CI(`deploy-main.yml`)加 `pip install fonttools`;`fonts-noto-cjk` 保留當保底。附帶修正:先前 8/11 診斷「中文文字層機器讀不到」有誤,線上版以 UTF-8 抽字其實可讀(1,713 字),真正問題是 Type3 與檔案大小。
  - **收錄與順序**(`apps/main/src/lib/projects.ts`):`resumeProjects()` 改以 `RESUME_ORDER` 為唯一真相(不再由 tier 推導),mcpglass 首頁仍是 mini 但進履歷;順序=碩論 → ERP → mcpglass → ServerMonitor → UsageMonitor → Steam → Soulshard → 街景專題。新增 `resumeHighlights()`:Soulshard 與街景專題只印 1 條,其餘 2 條。字級 12.5→12、頁邊 14→12mm,中文版守在 2 頁(英文版 3 頁,與先前相同)。
  - **內容**(`content/projects.json`、`site.ts`、`PrintView.tsx`):8 案加 `periodZh/periodEn`;Languages 補 Go(Go/Rust 前移);學歷下加役期一行(`serviceNote`,僅 PDF);摘要換成 104 素材版並修掉其錯誤數字。勘誤:碩論「批次 1–32 / 100 次」→「預設 1/2/4/8/16 / 每組上限 10 次」、「Triton 生產級推論」→「Triton 管上架/卸載/統計,量測走 in-process Ultralytics」;ERP 12→13 模組、測試 81+131→135+239(+前端 246,JaCoCo 77%);Steam 160+→374 測試;UsageMonitor 96→133 測試;ServerMonitor 改「agent 側 OOM/crash 分流」「備份格式兩後端互通」(不再寫互轉);街景專題移除 InceptionV4;mcpglass 標題改「mcpglass — MCP 流量觀測與安全代理」並補零遙測/Apache-2.0/CI;Soulshard 更新到 V2.0(內容規模、空間網格、誠信閘門、新增無障礙/品質輪 highlight、techStack 加 WebSocket)。desc/challenges 內同樣的舊數字一併修正(詳情頁同步)。
  - **驗證與審查**:本機(Windows)與 Linux 容器(puppeteer 官方映像,同 CI 流程)各產一次並以 pypdf/pdftotext 勾稽:8 案順序、月份、役期、Go、勘誤新字樣全中,舊字樣零殘留;fresh-context reviewer 對照 8/11 清單與勘誤表逐項審,補修 desc/challenges 殘留的 ERP 舊測試數與 JaCoCo、碩論英文 desc 的 production inference serving、UsageMonitor 安裝檔 3.4→4.7MB、ServerMonitor OOM 專屬告警字樣、mcpglass oneLiner 補 stdio/Streamable HTTP、titleEn 照清單小寫;程式面加入實例化 tmp+rename、PDF 含 `/Type3` 即中止、`RESUME_ORDER` slug 對不上即 build 失敗。刻意保留:Soulshard 期間寫「2026/4 – 至今」而非清單的 2026/6(repo 到 2026-09-01 仍在推進 R29)。
- [2026-08-12] 🎨 **全站視覺識別重設計(淺色現代招募版,取代 Engineer Dark)**:依使用者釘選參考圖執行 impeccable new-work 流程(三輪骰選後使用者以參考圖定案)。核心變更:
  - **Token 層**(`packages/ui/src/styles/globals.css`、`tailwind-preset.ts`):淺色 `#F6F7F9` 紙面為預設、深色改為衍生深藍墨世界(`[data-theme="dark"]`);三軸色系統=藍 `#2563EB` 全端 / 紫 `#7C3AED` AI-ML / 綠 `#047857` DevOps(新增 `--color-infra*` token);shadow 改走變數。ThemeProvider 預設翻轉為 light。
  - **字型首次真載入**(`apps/main/src/app/layout.tsx`):next/font 三槽位 Schibsted Grotesk / Noto Sans TC(CJK 以 unicode-range 分片按需載入,105 片註冊、首頁實載約 19 片)/ Chivo Mono,build 時自託管與靜態匯出相容;PrintView 原本就 inline 釘死 Arial 鏈,PDF 不受影響。
  - **元件換裝**:Nav(TC 字標+履歷下載鈕,行動版 icon 鈕)、Hero 重寫(終端機卡→`HeroGraphic` 三軸色幾何簽名圖形+一次編排進場動畫)、真數字統計列(20 專案/3 live demo/7 語言,全由資料計算)、About 兩欄(歷程時間軸+「本站就是證據」卡)、Footer 宣言列、三階卡片移除左色條/字符水印(無封面改幾何色面帶)、詳情頁 header 加三軸色面回聲。依 craft-floor 移除全部 eyebrow/區段編號(00/01/02)。
  - **動效**:新增 `Reveal`(IntersectionObserver+CSS,零依賴;初始 HTML 恆可見、reduced-motion 直接最終態、列印強制可見),僅用於專案卡 stagger;英雄圖形進場為唯一編排時刻。
  - **資產同步**:`generate-og.mjs` 改新視覺重產 og.png、`icon.svg` 換新 TC 標、新增 `generate-covers.mjs` 重製兩張代表作封面(舊封面為深色終端風與新世界衝突,經 finish-reviewer 指認後以 projects.json 真實文案重製)。
  - **驗證**:turbo typecheck+build 綠、Playwright smoke 3/3(含 375px 無水平溢出)、方向契約 HTML 註解存活於 out/(seed key 45830d90)、雙主題/雙語/行動版截圖走查、impeccable finish-reviewer 一輪批修(封面/行動履歷鈕/動效收斂/詳情頁回聲)。DESIGN.md 由 documenter 從建成品產出,取代 docs/01-design-system.md 的視覺權威地位。
- [2026-07-28] 🩺 **外部審查修正批次(軟 404 / 英文履歷 / KindTag / IaC 同步 / PDF 閘門 / 文案誠實化 / next 升版)**:
  - **軟 404(高)**:`infra/caddy/Caddyfile` 主站 vhost 移除 SPA fallback `try_files … /index.html`(本站是 `output: 'export'`,out/ 內有真實 404.html,fallback 讓任意亂碼網址回 200 首頁)。改為 `handle` 區塊 + `try_files {path} {path}/index.html` + `handle_errors`(rewrite 到 /404.html、`file_server { status {err.status_code} }`);`/healthz` 拆成獨立 `handle`,不再被 rewrite 階段吃掉。實測(docker `caddy:2-alpine` 掛真實 out/):`/`200、`/healthz`200 且 body 0 bytes(原為 89KB 首頁)、`/this-path-does-not-exist-xyz`**404**、`/projects/cyclepact/`**404**(PROGRESS 第 10 行的宣稱現在才成立)、`/projects/soulshard-hunter/` 與 `/print/` 200;`caddy validate` 通過。
  - **部署健康檢查(中)**:`infra/scripts/deploy-static.sh` 由「只打 /healthz」改為四段——存活 / 首頁 / **來源清單挑一個真實 JS/CSS 資產回打** / **404.html 存在性**(後兩項對 SPA 子站自動略過)。資產清單刻意取自 `SRC_DIR` 而非 `DEST_DIR`,否則少同步的檔案本來就不會被挑到、等於自己驗自己。實測:正常部署全綠;人為刪掉目標的 `_next/` 或 `404.html` 後皆以非零退出並印出預期/實得狀態碼;對「尚未套用新 Caddyfile 的線上舊設定」也實測通過(不會因為先 push 就把 deploy job 弄紅)。
  - **英文履歷(高)**:`apps/main/src/components/HomeView.tsx` Hero `pdfHref` 與 Footer 聯絡連結改 `t("/resume-zh.pdf", "/resume-en.pdf")`(Hero prop 註解本就寫「依當前語言」,呼叫端沒實作)。build 後 `_next/static/chunks/app/page-*.js` 內兩處 `resume-en.pdf` 皆在。
  - **KindTag(中)**:`packages/ui/src/components/Card.tsx` FeaturedCard 原本只在「無封面」的 glyph 帶內渲染 KindTag,兩個 featured 專案都有 cover 故整個被吞掉。改為有封面時疊在封面左上角(位置與 glyph 帶版本一致)。build 後 `out/index.html` 首頁「碩士論文」「大學專題」各 1 次(原為 0)。
  - **IaC 同步(中)**:`Caddyfile` 補 `steam.terrychou.com`(靜態 + /api、/auth 反代)與 `erp.terrychou.com`(整站反代)vhost、`infra/cloudflared/config.yml` 補兩條 ingress。⚠️ 兩站上游埠號本 repo 無從得知,以環境變數 `STEAM_API_UPSTREAM` / `ERP_UPSTREAM` 表示並在檔內註明「需與線上實際設定核對」,未設定時 Caddy 會載入失敗而非靜默走錯。
  - **PDF 產線閘門(中)**:`.github/workflows/deploy-main.yml` 移除「裝字型+Chrome」與「產 PDF」兩步的 `continue-on-error`,合併步驟由 best-effort 改為找不到檔即 `exit 1`——否則 out/ 少了 resume-*.pdf 時 `rsync --delete` 會把線上舊 PDF 一併刪掉、還沒人看得出來。
  - **文案誠實化**:`content/projects.json` 五筆(zh/en 同步)——AI 部署平台「以 Triton …串起完整生命週期」→「以 Triton 完成模型上架與生命週期管理,效能量測走本機 Ultralytics 路徑」;智慧導航「單一即時管線」→「以檔案與 Socket 鬆耦合串接三個模組的原型管線」;魂晶「零依賴」→「零建置、零 npm 執行期相依」(oneLiner/highlight/challenges 共 6 處);lolhelper「Arena / Mayhem 統計平台」→「Arena 統計平台,含 Mayhem 群眾外包架構設計」(title/oneLiner/desc);DiscordGuildKeeper oneLiner 改為誠實描述(M0 骨架 + M1 基礎設施已交付、訂閱/問答/摘要開發中,移除部署宣稱)。
  - **相依升版**:`apps/main` next `^15.1.3`→`^15.5.21`(lockfile 15.5.19→**15.5.22**)、eslint-config-next 同步;`pnpm-workspace.yaml` 的 postcss override 8.5.10→8.5.18。`pnpm audit` 由 16 筆(5 moderate/11 high)降到 **8 筆(全 high,皆為 brace-expansion / js-yaml / fast-uri / sharp 等建置期傳遞相依)**,next 8 筆全清。
  - **驗證**:`pnpm install --frozen-lockfile` / `typecheck` / `lint` / `build`(21 靜態頁、Exporting 2/2)全 exit 0;Playwright e2e smoke 3/3 通過(未新增或修改測試)。
- [2026-07-22] 🔽 **Mcpglass 降級至 Mini 區段並移出 PDF 履歷**(使用者指定):`apps/main/src/lib/projects.ts` 三處——TIER_MAP 的 mcpglass 由 `notable` 改 `mini`(移到 mini 段落)、RESUME_ORDER 移除 `"mcpglass"`(`resumeProjects()` 只收 featured/notable,PDF 自動排除)、tier 註解同步。`content/projects.json` 不動(Mini 區組內順序沿用 JSON 原始序,mcpglass 排 lolhelper 之後)。驗證:`turbo build --filter=main` 綠;grep 靜態輸出確認 `/print` 頁 0 次出現 mcpglass、首頁 mcpglass 首次出現位置落在 Mini 區標題之後、Academic 之前。
- [2026-07-21] 🎮 **新增 ServerMonitor(遊戲伺服器管理工具)至 Notable 與 PDF 履歷**:新 repo(Go + Wails v2 + Svelte 5 的 Windows 遊戲伺服器管理與監控桌面工具)以 showcase 收入作品集,排 Notable 第 4(三個 Live 專案 soulshard/steam/erp 之後;初版排第 2,依使用者指定調整)。① `content/projects.json` 新增 server-monitor 條目(count 19→20;zh/en 雙語 oneLiner/desc/4 highlights(範本驅動、RuntimeBackend 雙後端+備份互轉、多節點 TLS TOFU、路徑拘束三層防禦)/challenges,文案以 repo 新版 README 為準;`canRunInBrowser: false`,Wails 桌面應用以截圖 showcase 呈現);② `projects.ts` TIER_MAP 加 notable、RESUME_ORDER 於 erp-system 之後插入、tier 註解同步;③ 新封面 `apps/main/public/covers/server-monitor.webp`(1200×675 webp,套 notable 統一分類框架:「桌面應用 DESKTOP」青色 pill + app icon + 中文主標「遊戲伺服器管理工具」+ 右上 repo 連結 + 圓角框住實機儀表板截圖(wails dev + 真 Docker Minecraft 實例運行中拍攝)+ 技術 chips;puppeteer 一次性腳本產出、不進 repo);④ `pnpm --filter main build` 綠(21 靜態頁,含 server-monitor 詳情頁)、generate-pdf 重產 resume-zh/en.pdf(肉眼確認 ServerMonitor 於第 2 頁、ERP 之後,版面正常)、dev server 實測首頁 Notable 卡片(含封面)與 `/projects/server-monitor/` 詳情頁渲染正確。註:repo 目前 private,使用者將自行轉 public。
- [2026-07-09] 🔠 **Mcpglass 條目移位 + 名稱首字大寫 + 封面改套分類框架**(使用者指定):① `content/projects.json` 把 mcpglass 條目移到 usage-monitor 之後——首頁 Notable 顯示順序改為 soulshard→steam→erp→usage-monitor→**Mcpglass**(順序由陣列位置決定,`projectsByTier` 保留 JSON 原始序);② 顯示標題三欄 `repoName`/`titleEn`/`titleZh` 的 mcpglass→**Mcpglass**,內文 CLI 指令 `mcpglass attach`、`githubUrl`、`cover` 路徑、`slug` 一律保持小寫(改大寫會壞掉真實指令與路由/檔名);③ 重製封面 `apps/main/public/covers/mcpglass.webp`(1200×675 webp):從光禿 dashboard 截圖改套其他 notable 同款框架——實心青「開源工具 · OPEN SOURCE」分類 pill + 中文主標「MCP 觀測與安全代理」+ 右上 `github.com/q86865511/mcpglass` + 「Mcpglass」品牌名 + 中間圓角框住原截圖 + 底部技術 chips(Rust/Tokio/axum/React/TypeScript/SQLite);puppeteer 一次性腳本產出、不進 repo。RESUME_ORDER(PDF 履歷順序)本就把 mcpglass 排最後,未受影響。驗證:`tsc --noEmit` 通過、`next build` 綠(20 靜態頁含 mcpglass 詳情頁、Exporting 2/2)、grep 確認三標題大寫且內文指令小寫、肉眼確認封面版式與 usage-monitor/erp 一致。
- [2026-07-08] 📟 **新增 UsageMonitor(AI 用量監控)至 Notable 與 PDF 履歷**:新 repo(Tauri 2/Rust+React 的 Windows 系統匣 AI CLI 用量監控)以 showcase 收入作品集,排 Notable 最後(erp 之後)。① `content/projects.json` 新增 usage-monitor 條目(count 17→18;zh/en 雙語 oneLiner/desc/4 highlights/challenges,文案以 repo README 為準;`canRunInBrowser: false`,notes 指 Releases 下載);② `projects.ts` TIER_MAP 加 notable、RESUME_ORDER 末尾加入、tier 註解同步;③ `site.ts` 技能區程式語言加 Rust、前端加 Tauri(首頁與 PDF 同步生效);④ 新封面 `apps/main/public/covers/usage-monitor.webp`(1200×675 webp,套既有卡片版式:「桌面應用 DESKTOP」青色徽章 + 中英標題 + repo 連結 + 左側雙環量表呼應托盤圖示 + 右側直式截圖(取自 repo docs/screenshot.png)+ 技術 chips;sharp 一次性腳本產出,不進 repo)。驗證:turbo build 綠(19 頁、詳情頁 11 條含 usage-monitor)、Playwright e2e 3/3 過、dev server 實測首頁 Notable 04 卡/詳情頁/`/print?lang=zh|en` 逐項字串全過、generate-pdf 重產後肉眼確認 zh PDF 條目在 ERP 之後且維持兩頁。
- [2026-07-07] 🗑️ **移除 cyclepact(輪迴盟約)——列為廢棄案(等哪天再做)**:使用者決定暫時下架此 WIP Godot 專案。從履歷網站與 PDF 履歷完整移除:① `content/projects.json` 刪除整個 cyclepact 條目、`count` 18→17;② `apps/main/src/lib/projects.ts` 移除 4 處引用(TIER_MAP、`WIP_SLUGS`(現為空 Set)、`RESUME_ORDER`、tier 註解);③ 刪除孤兒封面圖 `apps/main/public/covers/cyclepact.webp`。因網站(首頁 notable 卡、`/projects/[slug]` 詳情頁、sitemap)與 PDF(`resumeProjects()`)皆由 `projects.json` 衍生,一併同步移除。驗證:`tsc --noEmit` 通過;dev server 首頁已無 cyclepact 卡片/`輪迴盟約`標題/`/projects/cyclepact` 連結,`generateStaticParams()` 不再產出該頁(`dynamicParams=false` → 靜態匯出下 404)。infra(cloudflared/caddy 的「預留:未來啟用」註解)與 docs 教學範例未動——它們本就標示為「未來」,與「廢棄、等哪天再做」定位一致,保留以便日後復用。
- [2026-07-03] ✏️ **PDF 全 6 專案敘述體檢 + 潤飾(續 ERP 潤飾,同 PR #27)**:逐一檢視 PDF 收錄 6 專案的「oneLiner + 前 2 條 highlights」組合後修 4 處(zh/en 對稱):① **SteamSaleChecker** 同 ERP 模式——oneLiner 原是 h1+h2+h3 的濃縮造成重複,改為講定位(SteamDB 風特價榜 + 自建價格歷史 + Discord 通知;免登入瀏覽/登入解鎖),機制細節留 highlights;② **智慧導航** 修主題矛盾(使用者確認以行人為主)——oneLiner「輔助駕駛/driver-assist」→「行人導航輔助/pedestrian-navigation assistant」、「可行駛區域」→「可通行區域」(含 highlight 2);③ **魂晶** highlight 1 尾巴「零外部圖片素材、零前端框架、零建置流程」與 oneLiner 重複,改為引擎層新資訊(WebAudio 即時合成音效);④ **AI 部署平台** highlights 重排(管線 → Triton → 架構分層 → 可觀測性),讓 PDF 露出的前 2 條更有力(原第 1 條「清晰分層架構」最泛)。cyclepact 檢視後不動(重疊可接受、WIP 標示誠實)。dev server 實測 /print?lang=zh|en 逐項字串驗證全過。
- [2026-07-03] ✏️ **ERP 條目 PDF 敘述潤飾(主題更明確)**:PDF 履歷的 ERP 段落原本 oneLiner 與第 1 條 highlight 重複講「同一筆交易內過帳成借貸平衡分錄」,且「已上線全端 ERP」的定位被機制細節淹沒。改法(`content/projects.json` erp-system,zh/en 對稱):oneLiner 改為講定位——「從零打造、已上線的全端 ERP + 採購/生產/銷售/付款/人資完整流程」,機制細節收斂到 highlight 1(原子過帳 + DB 約束);highlight 2 補上「12 個後端模組(具名舉例)+ published port」讓主題更具體。dev server 實測 /print?lang=zh|en 兩版渲染正確。
- [2026-07-03] 🖋️ **ERPSystem 條目全面更新(墨青帳房 Ink Ledger + ERP Copilot)**。ERP repo 近一週大幅進展(UI 改版為墨青帳房、新增 Claude Copilot 等),作品集條目同步:
  - **`content/projects.json` erp-system**:descZh/En 全面改寫——後端 12 模組 / 前端 13 功能模組(具名列滿)、測試更新為後端 81 單元 + 131 整合 = 212(JaCoCo 72%/60%)+ 前端 239 Vitest、RBAC 5 角色 + guest、年度結帳與分錄沖正、「Blue Enterprise」→「墨青帳房(Ink Ledger)」(朱印 SealBadge / 自架 Noto Serif TC 216 分片 / 52 條 WCAG AA 對比測試)、新增 ERP Copilot 段(agent loop、12 工具、HITL 確認卡、以本人 JWT 回打 REST、append-only 稽核、stdio MCP server),並誠實註明 Copilot 於線上 demo 預設關閉(desc 與 demoFeasibility.notes 皆標註)。highlights 第 3 支帶入測試數、第 4 支重寫納入 Copilot + 設計系統;challenges 結尾現況段同步;techStack +3(Vitest / Playwright / Claude API / MCP);oneLiner 刻意不動。
  - **新封面 `apps/main/public/covers/erp-system.webp`**:改用墨青帳房淺色儀表板截圖(取自 ERP repo docs/screenshots/01-dashboard.png),套 soulshard/steam 同款卡片版式,1200×675 webp、38.6KB;肉眼比對版式一致。
  - **流程**:/pipeline 分層派工(architect 改文案、implementer 產封面)+ 雙重審查(Opus reviewer + Codex)共 5 條 findings,裁決後修 4 條(13 模組列舉補齊、highlight 英文語意錯置、Copilot caveat 前移至 desc、英文語感微調)、1 條不修(註解順序屬風格)。Codex 的 Windows sandbox 無法讀檔,第二審以貼 diff 方式完成。
  - **驗證**:typecheck / build(19 頁)/ e2e 3 條全綠;詳情頁與 /print 產物字串驗證、dev server 肉眼確認。
- [2026-07-03] 📦 **discord-auto-bot 移至 Mini(小品與工具)並移出 PDF 履歷**(使用者指定):`projects.ts` TIER_MAP notable→mini、RESUME_ORDER 移除、註解同步。首頁 Notable 剩 4 張、Mini 6 張;MiniCard 標題仍連 `/projects/discord-auto-bot/` 詳情頁(showcase 不變),封面與 sitemap 不受影響;/print(PDF 履歷)驗證已無此專案。
- [2026-07-03] 🛠️ **修 turbo build 快取漏算根目錄 `content/projects.json`**:`apps/main` 匯入套件目錄外的 `content/projects.json`,但 turbo 預設輸入 hash 只含套件內檔案,導致「只改內容 JSON」時 build 吃到過期快取(本次驗證時實際踩到)。`turbo.json` 加 `globalDependencies: ["content/projects.json"]` 修正。
- [2026-07-01] 🔵 **ERPSystem 改藍色(Blue Enterprise):換封面 + 描述文字同步**。ERP 前端已由 Warm Terracotta 換成藍色企業風(#2563EB)並上線,故更新作品集這一側:
  - **封面 `public/covers/erp-system.webp`**:重拍為**藍色版** ERP 總覽儀表板(KPI + 訂單漏斗 + 庫存甜甜圈),沿用 soulshard/steam 同款卡片版式(已上線 LIVE 徽章 + 中英標題 + URL + 圓角框住的截圖 + 技術 chips),1200×675 webp。作法:以本機 ERP build(dist)+ Playwright 攔 `/api` mock 出藍色儀表板圖、Chromium canvas 轉 webp;肉眼確認版式與其他封面一致。
  - **`content/projects.json` erp-system**:`descZh` / `descEn` 的「Warm Terracotta 設計系統」改「Blue Enterprise 設計系統」(其餘描述不動)。
  - `out/` 為 Next.js 靜態輸出產物(不進版控),由下次 build 重生;不需手動改。
- [2026-07-01] 🏭 **ERPSystem:WIP → 已完成全端 live app(內容 / 封面 / 呈現全面更新)**。ERPSystem 已全數完成並上線(後端 Phase 0–7 全端化 + 「Warm Terracotta」UI 重設計,https://erp.terrychou.com),故把作品集中嚴重過時的條目全面更新:
  - **`content/projects.json` erp-system**:`descZh/En` 重寫為「Java 21 + Spring Boot 4 + PostgreSQL 16 後端 + React 19 + Mantine 9 + Vite + TypeScript 前端」的**已上線全端產品**(刪除「Phase 0 走骨架 / 15 測試 / React 為後續階段」);`techStack` 補齊前端與全端項(React 19 / Mantine 9 / Vite / TanStack Query / springdoc-openapi / Micrometer / nginx …,共 19 項);第 4 條 highlight 由「Phase 0 藍圖」改為「全端交付並上線」;`challenges` 移除「仍屬早期」結尾;`demoFeasibility.canRunInBrowser` false→true、notes 改寫為線上 demo + 一鍵 docker compose。
  - **呈現改為 steam 同款**(刻意不用 `live-demo`——那會給遊戲味的「線上遊玩 / Play」CTA):`presentation:"showcase"` + `liveUrl:"https://erp.terrychou.com"` → 卡片得 **Live 徽章 + 「線上體驗」**(語意正確)、卡片主連結進 `/projects/erp-system` 故事頁,詳情頁另有「線上體驗 / Live demo」外連。與 SteamSaleChecker(同為非遊戲 live app)一致。
  - **`projects.ts`**:從 `WIP_SLUGS` 移除 erp-system(不再顯示 WIP 徽章);`TIER_MAP`(notable)、`RESUME_ORDER`(進 PDF)不動。
  - **換新封面**:以 headless Chrome 對線上 demo 的暖陶土**深色**儀表板截圖(登入 admin、略過導覽、`data-onboarding="reconciliation-hero"` 為準),套 soulshard/steam 同款版式(LIVE 徽章 + 中英標題 + URL + 圓角框住的截圖 + 技術 chips)以 sharp 輸出 1200×675 webp,覆蓋舊「後端工程 · WIP」設計款。
  - **技能小補**:`site.ts` 後端加 `Spring Boot`、前端加 `Mantine`(ERP 現為旗艦 Spring Boot + Mantine 專案,原清單缺漏 Java/Spring 生態)。
  - **驗證**:typecheck + build(19 靜態頁)綠;肉眼確認中/英 ATS PDF 的 ERP 段(oneLiner + 完整 techStack + 前 2 亮點、技能 Spring Boot/Mantine)、首頁 ERP 卡片(新封面、Live 徽章、「線上體驗」)、`/projects/erp-system` 詳情頁皆正確。
  - **順帶修**:`ProjectDetailView` 對有 `liveUrl` 專案的詳情頁 `aria-label` 由 zh「可線上遊玩」改「可線上使用」,與 `ProjectsSection`(首頁)既有中性用詞一致(亦影響 steam 詳情頁;僅螢幕報讀)。
  - **待確認 / 未動**:`cyclepact` 仍標 WIP —— 其整筆條目(oneLiner/desc/highlights/challenges)全數描述為「開發中 / work in progress / 後續軌」、`canRunInBrowser:false`、無 liveUrl,README 亦記其子網域「未來完成後新增」,故**未**移除其 WIP(移除會與內文矛盾、且無據可證已完成),留待使用者確認實際狀態後再一併改內文。README 未動(本次僅更新單筆專案內容 + 封面 + 呈現,monorepo 架構 / 部署拓撲 / 筆數 18 均未變;erp.terrychou.com 由 ERP 專案自有 repo/infra 部署,不屬本 monorepo 拓撲)。
- **2026-06-29** 🔒 依賴稽核 + e2e smoke + LICENSE:`pnpm audit --prod` 修掉 next 內嵌的 `postcss <8.5.10`(GHSA-qx2v-qp2m-jg93)——於 `pnpm-workspace.yaml` 加 `overrides: postcss>=8.5.10`(此版 pnpm 由 workspace yaml 讀設定,非 package.json),audit 歸零;新增 **Playwright 最小 smoke**(`apps/main/e2e/smoke.spec.ts`:首頁載入有實質內容 / 至少一個 `/projects/` 連結 / 行動版無水平溢出),對 build 出的 `out/` 起本機 `serve` 驗證,並納入 `ci.yml`(build 後跑、含 `playwright install`);補根目錄 `LICENSE`(MIT)。typecheck / lint / build / smoke(3 passed)全綠。
- [2026-06-26] 🖼️ 作品集卡片/詳情頁嵌入封面圖:7 個有封面的專案(2 featured + 5 notable)於卡片頂部與 `/projects/[slug]` 詳情頁顯示 16:9 封面(WebP,`apps/main/public/covers/<slug>.webp`,1200×675、各 33–50KB)。`packages/ui` Card 新增 `CoverImage`——FeaturedCard 以封面取代 glyph 帶、NotableCard 加頂圖;ProjectDetail 加 cover hero。`content/projects.json` 7 筆加 `cover` 欄、`Project` 介面加 `cover?`;mini/academic 無封面者版面不變。圖以 sharp 由 1408×792 PNG 轉 WebP。typecheck/lint/build 綠(out/ 已含 7 張 webp 與引用,靜態頁仍 19)。
- [2026-06-26] 🎨 7 專案封面圖 + ERPSystem 納入作品集:為 A~F 六個專案 + ERPSystem 各製作 16:9 深色工程風封面(設計款以 SVG→PNG via Puppeteer 渲染、魂晶/Steam 用實站截圖以 sharp 框制),PR 進各 repo README 頂部並 merge(AI-Deployment #5、Smart-Pedestrian #4、Soulshard #75、SteamSaleChecker #21、discord-auto-bot #3、cyclepact #23、ERPSystem #2;檔放 `docs/cover.png`,已有 architecture.svg 的保留)。ERPSystem(Java 21 / Spring Boot 4 / PostgreSQL 16,手寫複式記帳總帳 + DB 強制借貸平衡 + ArchUnit 邊界 + Testcontainers,Phase 0 走骨架)以 **Notable + WIP** 收入:`content/projects.json` +1 筆雙語(count 17→18,排 steam 後)、`projects.ts` 設 notable + 加入 `RESUME_ORDER`(steam 後)與 `WIP_SLUGS`。typecheck/build 綠(靜態頁 18→19,新增 `/projects/erp-system`)。封面 704×396 版另供 104 履歷「專案成就」上傳。
- [2026-06-26] 🖥️ R3.1 修 Soulshard 看詳情頁:既有 bug——`generateStaticParams` 只為 showcase 產 `/projects/[slug]` 詳情頁,但 `ProjectsSection` 的 live-demo 卡片仍 push「看詳情」,線上被 Caddy `try_files` fallback 成首頁。改法:`projects.ts` 新增 `hasDetailPage`(showcase + live-demo)與 `detailProjects()`,`page.tsx`(generateStaticParams + 守門)、`ProjectDetailView`(上/下一個導覽)、`sitemap.ts` 統一改用之 → Soulshard 也有故事頁(Live 徽章 + GitHub/線上體驗)。build 17→18 頁、入 sitemap;typecheck/lint/build 綠、詳情頁截圖 0 console error。PR #18 merged。
- [2026-06-26] 🖥️ R3 新增 SteamSaleChecker 子站:已上線 https://steam.terrychou.com(獨立 repo,Docker + GitHub Actions 部署,與 soulshard 同模式),以 metadata 收入作品集——`content/projects.json` +1 筆雙語(count 16→17,排 soulshard 後)、`projects.ts` 設 **Notable** + 加入 `RESUME_ORDER`(進 PDF,位於 soulshard 後)。`presentation:"showcase"` + `liveUrl`:`ProjectsSection` 讓「有 `liveUrl` 的 showcase」卡片顯示 **Live 徽章 + 一鍵『線上體驗』**(外加 看詳情/GitHub),`ProjectDetail` live 文案中性化「線上體驗 / Live demo」。README 同步(線上清單 + 拓撲 + 子站列表 + 筆數 16→17)。typecheck/lint/build 綠、重產 zh/en PDF、卡片與詳情頁截圖驗證(0 console error)。PR #18 merged。
- **2026-06-24** 履歷 PDF 微調:① 專案順序固定為 碩士(AI 部署)→ 大學專題(智慧導航)→ 魂晶 → Discord 自動化機器人 → 輪迴盟約(`projects.ts` 加 `RESUME_ORDER` 排序;只影響 PDF,不動首頁分層);② `discord-auto-bot` 標題去掉「斜線指令 / Slash-Command」→「Discord 自動化機器人 / Discord Automation Bot」(連帶詳情頁標題;首頁卡用 repoName 不受影響)。pdftotext 驗證順序與去名皆正確。
- **2026-06-24** 子站 favicon:Soulshard-Hunter 新增遊戲專屬「魂晶」切割寶石 SVG favicon(`icon.svg`,深底圓角框 + 金色四面切割,配色取自遊戲 loading)+ `theme-color`,`index.html` 引用;`deploy.yml` rsync 根層檔故自動部署為 `/icon.svg`(已驗證 200 image/svg+xml)。Soulshard-Hunter PR #69。
- **2026-06-24** 修正(重要):履歷 PDF 產線渲染到「首頁」而非 /print——CI 的 `serve --single`(SPA fallback)把無副檔名的 `/print/` 改寫成 index.html,導致線上 `resume-zh/en.pdf` 其實是首頁截圖。移除 `--single`(靜態匯出有真實 `/print/index.html`)。另修 client-side 語言競態:`PrintView` 設 `data-print-lang`,`generate-pdf` 等該屬性套用後才截圖,確保 en 為英文。實測:zh 819KB(中文)/ en 82KB(英文),內容為 ATS /print。
- **2026-06-24** 履歷 PDF 改 **ATS 格式**:重寫 `PrintView` 為嚴格 ATS-safe——單欄、純黑、標準無襯線字體(Arial/Helvetica + CJK fallback)、線性排版、零圖示/色塊/分欄;專案改用**可讀標題** + 學術標籤(碩士論文/大學專題)+ **完整技術關鍵字**(利於 ATS 比對);聯絡資訊純文字置於內文(含 terrychou.com)。`site.ts` 加 `website` 欄位。zh/en 兩版皆產出且為可選取文字(實測 innerText 3008/5790 字、PDF 非圖片)。沿用既有 `/print` + `generate-pdf` 產線,站上 `resume-zh.pdf` 連結不變。
- **2026-06-24** 前端微調(併入 PR #13):① 小品卡(MiniCard)改用技術徽章(techStack 前 4 個),取代單行語言+色點,與 featured/notable 一致;② Discord 公會管家改標 **Showcase**(自 WIP 清單移除);③ 學歷改 **2 欄**(桌機左右各一);④ 技術棧新增第六類「**遊戲 / 圖形**」(Godot 4 / GDScript / C# / raylib / HTML5 Canvas,3×2 排列),`SkillGroup.icon` 加 `game`(Gamepad2)。build/lint/typecheck 綠、深色+手機截圖驗證。
- **2026-06-24** 微調:`lolhelper` 由 notable 再降為 **mini**(小品工具);notable 剩 3、mini 增為 5。注意:mini 不入 PDF 履歷(僅 featured+notable),故 lolhelper 隨之移出 PDF。
- **2026-06-24** 專案重分類(依使用者指定):代表作(featured)= AI 模型部署平台(碩士論文)+ 智慧導航系統(大學專題);lolhelper 由 featured 降為 notable;Discord 公會管家由 notable 降為 mini;移除 pay-the-money(僅為 fork);ros-ball 標註課程專案。卡片新增中性 `kind` 標籤(碩士論文/大學專題/課程專案),代表作水印字標改 slug 對應(AI / CV)。`projects.json` count 17→16、README 同步。build/lint/typecheck 綠,深/淺色+手機截圖驗證。
- **2026-06-24** 前端美化上線(PR #11):Engineer Dark「立體層次」——卡片提亮表面 + teal/violet 左強調條 + 頂部高光;互動元件觸控目標 ≥44px、文字連結加底線(WCAG)、間距改 8px 柵格 token、Hero CTA 收齊、Mini 卡 3 欄、Section clamp 衝突修正;新增 `card-surface`/`card-accent-bar`/`link-underline` 與 `Button xl`。已 merge 並自動部署生效。
- **2026-06-23** 收尾:移除 Soulshard Postgres 5432 主機映射(Soulshard PR #68);Postgres 每日備份 cron(04:30 / 保留 14 天);UptimeRobot uptime 監控(terrychou.com + soulshard)。5a/5c 決定不做。
- **2026-06-23** Polish:`docs/30` 面試講稿;`docs/20–22` 改成反映兩段式+雙 runner+auto-purge 現況;主站 SEO/分享優化(layout 與 /projects/[slug] 完整 metadata、OG 圖 `public/og.png`、`icon.svg`、`sitemap.ts`、`robots.ts`)。build/lint/typecheck 綠。Web Analytics 確認運作(邊緣自動注入;CWV 全綠、LCP P90 ~856ms)。
- **2026-06-23** Item 3a 自動 purge:`deploy-main` 部署後呼叫 Cloudflare API purge(secret `CF_API_TOKEN` + var `CF_ZONE_ID`),實測 `{"success":true}`。
- **2026-06-23** Item 2 Soulshard 子站:soulshard.terrychou.com(靜態 + 後端 Node+Fastify+Postgres via docker compose,`/api`+`/rt` 經 Caddy handle 反代);**子站獨立 pipeline**(Soulshard-Hunter repo 自己的 runner `cfwebsite-soulshard`,取代舊 duckdns SSH 部署)。
- **2026-06-23** Phase 4/5 上線:cloudflared tunnel + Caddy(:8080)+ self-hosted ARM runner 兩段式部署(hosted amd64 build+PDF → artifact → ARM 部署);PDF 修正鏈(PR #1–#4)。
- **2026-06-23** Phase 1/3:Engineer Dark 設計系統 + `apps/main`(雙語/深淺色/showcase/PDF)。
- **2026-06-22~23** Phase 2 內容研究、monorepo 骨架、首次 push、教學 `docs/00–22`。

## 進行中
- (無)

## 已完成(2026-07-28 追加)
- **新版 Caddyfile 已套用到 Oracle A1 並驗證**:ssh 實查後以線上實際埠定稿(steam api=127.0.0.1:8788、erp=127.0.0.1:8081,取代原環境變數佔位——已非臆測,故直接寫值),備份舊檔(`Caddyfile.bak.1785236015`)後 reload。內外網複驗:隨機路徑與已下架頁回 **404**(軟 404 修復)、`/healthz` 回空 body 200、四個 vhost 與子站 API 正常、無尾斜線路徑無回歸。cloudflared ingress 經核對與線上一致,未動。

## 待辦
- `cyclepact` 完成後接 `cyclepact.terrychou.com`(Caddy/ingress 已預留)。
- (可選)PDF 瀏覽器快取改即時更新(`Cache-Control: must-revalidate` + ETag),免每次手動清快取才看到新版;待使用者決定(需動主機 Caddy 設定)。

> 已決定**不做**:DB 帳密移到 env / 改密碼、runner 改獨立低權限使用者(5432 已移除、DB 僅 docker 內網,風險低)。

## 已知問題
- 本機跑 `generate-pdf` 需 Python 3 + `pip install fonttools`(CI 已自動安裝);缺少時腳本會直接以明確錯誤中止,不會產出 Type3 版。
- `.pdf` 等被 Cloudflare 快取的副檔名,更新後靠部署後 auto-purge 即時生效(已驗證)。
- 兩段式後主站部署不需主機端 Node/Chrome(只 rsync);Soulshard runner 需 Docker(已裝)。
- 舊 duckdns 機器已關閉退役。

## 重要決策紀錄
- **Monorepo + path-filtered + 每個子站各自 repo/runner/pipeline**(彼此解耦)。
- **對外 Cloudflare Tunnel → Caddy**(`handle` 區塊分流靜態 vs `/api`+`/rt` 反代);零入站、邊緣 TLS。
- **CI/CD 兩段式**(hosted build+PDF → artifact → ARM 部署):繞開 Chrome 無 ARM64;正式機輕量。
- **部署後 auto-purge** 解 CDN 陳舊快取;**OG 圖用靜態 `og.png`**(`next/og` 的 `ImageResponse` 不相容 `output:export`)。
- **既有 scaffold 全部重做**,保留舊雙語文案作素材。
