# Resume Portal — 周暐倫 (Terry Chou) 履歷入口網站

> 🌐 線上:**https://terrychou.com**(主站)· **https://soulshard.terrychou.com**(Soulshard live demo)· **https://steam.terrychou.com**(SteamSaleChecker)
> ｜ 部署於 Oracle Cloud A1 (ARM64),經 Cloudflare Tunnel 對外(零入站);`portfolio` 與 `Soulshard-Hunter` 各有獨立 self-hosted runner 與 CI/CD pipeline,push 即自動部署。

把既有的 GitHub 專案重新包裝成一個**對外的履歷門面網站**:主站是履歷門面,底下掛多個可獨立訪問的專案子站(能跑的做 live demo、其餘做 showcase),部署在 Oracle Cloud Always Free A1 (ARM64),透過 Cloudflare Tunnel 對外,並以獨立 CI/CD 管線各自建置與部署。

> 這是一個 **monorepo**(單一倉庫裝下主站、所有子站與共用元件),用 **pnpm workspaces + Turborepo** 管理,並用 GitHub Actions 的 `paths:` 過濾器讓每個子站擁有彼此解耦的 pipeline。

## 架構總覽

```
使用者
  │  HTTPS
  ▼
Cloudflare 邊緣 (DNS / Proxy / CDN 快取 / WAF / TLS 終結)
  │  Cloudflare Tunnel(cloudflared,主機主動連出,免開 80/443 入站)
  ▼
Oracle Cloud A1 (ARM64) 上的 Caddy
  ├─ 你的網域            → /srv/main(apps/main:履歷門面 + /projects/[slug] showcase)
  ├─ soulshard.你的網域  → /srv/soulshard(Soulshard-Hunter,獨立 repo + 自有 pipeline 部署)
  └─ steam.你的網域      → /srv/steam(SteamSaleChecker,獨立 repo;api+worker 走 Docker、Caddy 同站代理 /api、/auth)
                           (未來 cyclepact 完成後比照新增子網域)
```

- **不暴露主機公網 IP、不開入站埠**:對外連線一律由 `cloudflared` 主動連出建立的 Tunnel 承載(zero-trust 思路)。
- **每個 live demo 一個子網域 + 一條獨立 CI/CD**;不便執行的專案(GPU/桌面/Discord bot)做成主站底下的 showcase 詳情頁,網址同樣可被外部直接訪問。

## Monorepo 結構

```
.
├─ apps/
│  └─ main/          # 主站:履歷門面、showcase 詳情頁、PDF 履歷、雙語;public/portfolio-appendix.pdf 為作品附件靜態檔(產生器在 Work 倉,見 PROGRESS 2026-09-02)
├─ packages/
│  └─ ui/            # 共用設計系統(主題、元件、雙語基礎)
├─ content/          # 專案資料(projects.json,22 筆雙語,內容單一真實來源)
├─ infra/            # cloudflared / Caddy / 部署腳本
├─ docs/             # 教學文件(Cloudflare / CI/CD,繁體中文)
├─ .github/workflows/# 主站 path-filtered CI/CD(各 demo 子站於自有 repo)
├─ turbo.json        # Turborepo 任務管線
└─ pnpm-workspace.yaml
```

> **Live demo 子站採「各自 repo + 各自 CI/CD」**(最徹底的解耦):主站只負責導覽到子網域。
> - `Soulshard-Hunter`(現有,已自帶 GitHub Actions 部署)→ `soulshard.你的網域`
> - `SteamSaleChecker`(現有,已自帶 GitHub Actions 部署)→ `steam.你的網域`
> - `cyclepact`(開發中)→ 未來完成後新增 `cyclepact.你的網域`

## 技術棧

- **前端**:Next.js 15(App Router、靜態匯出 `output: 'export'`)、React 19、TypeScript、Tailwind CSS
- **共用**:Turborepo、pnpm workspaces、`packages/ui` 設計系統
- **基礎設施**:Oracle Cloud A1 (ARM64)、Caddy、Cloudflare(DNS/CDN/WAF/Tunnel)
- **CI/CD**:GitHub Actions(path-filtered)、self-hosted ARM runner

## 開發指令

```bash
pnpm install          # 安裝相依
pnpm dev              # 本機開發(turbo 啟動各 app 的 dev)
pnpm build            # 建置所有 app(靜態匯出到各自 out/)
pnpm lint             # Lint
pnpm typecheck        # 型別檢查
```

## 首頁與作品呈現

- 首頁順序:首屏與統計 → 線上作品(桌機第一張為橫式大卡,其餘三張一列)→ 研究代表作 → 設計與互動 → 關於我(含退伍後獨立開發與兵役的歷程)→ 技術棧 → 其他作品(不重複列出已上線專案)→ 聯絡。既有專案分層與 PDF 收錄順序不變。
- 英文版可直接分享:`https://terrychou.com/?lang=en`(網址參數優先於 localStorage,套用後自網址移除)。
- 首屏右半為「本站部署架構」圖(子站由 `liveUrl` 衍生);線上作品順序由 `projects.ts` 的 `LIVE_ORDER` 決定,手機先露 2 張;小品預設 3 張可展開。
- 設計案例:`/design/ink-ledger/`(ERP 設計系統)、`/design/soulshard-art/`(遊戲美術改版);互動實驗室:`/lab/`(五個可操作元件)。頁面圖片在 `public/design/`。
- 專案詳情頁:亮點優先 → 概述(長段落自動分段)→ 挑戰與取捨,桌機右側黏性技術棧側欄;頁首顯示專案期間;社群分享圖為各專案封面(`public/og/<slug>.jpg`,`scripts/generate-project-og.py` 產生)。
- 導覽與品牌連結使用首頁絕對路徑錨點(如 `/#projects`),從專案詳情頁也能回到正確區塊;詳情頁提供依介面語言切換的履歷下載。
- 作品主標使用 `titleZh/titleEn`,repo 名留作次要資訊。`content/projects.json` 的 `cardSummaryZh/cardSummaryEn` 與 `cardTechStack` 控制精簡摘要及代表技術;詳情頁與 PDF 保留完整 `oneLiner` 與 `techStack`。首頁統計為「上線網站 / 主要作品(已完成的代表作 + Notable,不含 WIP)/ 程式語言」,不把課程作業與小工具算進作品數。

## CI/CD 與部署

- **`ci.yml`**(GitHub-hosted ubuntu):PR / push 時跑 `typecheck → lint → build → e2e smoke`,path-filtered,當作合併前的關卡。e2e 用 Playwright 對 build 出的靜態產物起本機伺服器,驗證首頁載入、專案連結、詳情頁返回導覽、雙語履歷入口、首頁區塊順序、設計案例與互動元件的操作,以及中英文跨尺寸不破版。
- **`deploy-main.yml`**(**兩段式**,push 到 `main` 且主站相關路徑 `apps/main`/`packages/ui`/`content` 變動時觸發):
  - **build(GitHub-hosted amd64)**:`pnpm build` + 產雙語 PDF → 上傳 artifact。PDF 的中文由 `generate-pdf.mjs` 自行處理:抓 google/fonts 釘定 commit 的 Noto Sans TC 可變 TTF(SHA-256 驗證),以 fontTools 實例化成 400/700 **glyf 靜態 TTF**(family 改名 `Resume CJK`,快取於 `apps/main/.fonts-cache/`);Linux(含 CI)裝成使用者系統字型(`~/.local/share/fonts` + `fc-cache`),Windows/macOS 以 `@font-face` 注入——Chrome 印 PDF 對可變字型、CFF 的 OTF、以及 Linux 上的網頁字型都只會輸出 Type3 點陣字,實測只有這條路徑會真正嵌入。系統 `fonts-noto-cjk` 只當保底。本機產 PDF 需 Python 3 + `pip install fonttools`。
  - **deploy(Oracle A1 上的 self-hosted ARM runner)**:下載 artifact → `infra/scripts/deploy-static.sh` rsync 到 `/srv/main` → health check。**零 secrets、零入站**(runner 主動連出);正式機不 build、不需 Chrome。
  - 為何兩段式:Chrome for Testing 無 Linux ARM64 版,PDF 在 amd64 產最穩;小台 ARM 正式機只做輕量部署。
- Live demo 子站(Soulshard 等)於**各自 repo** 擁有獨立 pipeline,主站只導覽到其子網域。
- 啟用步驟、runner 註冊與取捨:見 [`docs/20–22`](./docs/) 與 [`infra/`](./infra/)。

## 文件

- 進度:[`PROGRESS.md`](./PROGRESS.md)
- 開發約定:[`CLAUDE.md`](./CLAUDE.md)
- 教學(Cloudflare / CI/CD,可作面試講稿):[`docs/`](./docs/)

## 授權

本專案採用 MIT 授權,詳見 [`LICENSE`](./LICENSE)。

---

© 2026 周暐倫 (Terry Chou) · Built with Next.js, Turborepo, Caddy & Cloudflare
