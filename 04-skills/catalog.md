# 2026 熱門 Agent Skills

> 查核日期 2026-12-15（台灣時間）。有縮圖、搜尋和分類的版本見 [Agent Skills 工具總覽](index.html)。

這份選集整理 18 個已公開的 Agent Skills，涵蓋網站、圖片、影音、文件、數據與工作流程。候選來自 [skills.sh 熱門榜](https://www.skills.sh/)、[趨勢榜](https://www.skills.sh/trending)與維護者的公開目錄。表內名稱連到作者原始 `SKILL.md` 的固定 commit；安裝量連到各項訊號來源。標「官方工具」的是補充特定用途的官方 Skill。

安裝量是查核時看見的 skills.sh 約數。它反映該平台記錄的安裝活動，會隨時間變動。挑選時請先看任務和所需權限。

## 網站與前端

| 原始 Skill 與維護者 | 能做什麼 | 適用情境 | skills.sh 安裝量 |
| --- | --- | --- | ---: |
| [`frontend-design`](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/frontend-design/SKILL.md) · Anthropic | 設計網頁、元件和應用介面，先決定版面、字體與視覺方向，再產出前端。 | 做一頁產品官網，先定義視覺方向，再製作桌機與手機版。 | [約 130 萬](https://www.skills.sh/anthropics/skills/frontend-design) |
| [`web-design-guidelines`](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/web-design-guidelines/SKILL.md) · Vercel | 用 Vercel 網頁準則檢查焦點、鍵盤操作、表單、圖片和介面可讀性。 | 檢查報名頁的標籤、焦點和觸控區，輸出可定位到程式碼的問題。 | [約 98.2 萬](https://www.skills.sh/vercel-labs/agent-skills/web-design-guidelines) |
| [`vercel-react-best-practices`](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/react-best-practices/SKILL.md) · Vercel | 用 Vercel 工程團隊的準則檢查資料載入、套件大小和重複渲染。 | 檢查 Next.js 首頁為何載入慢，優先找不必要的等待與客戶端資源。 | [約 98.9 萬](https://www.skills.sh/vercel-labs/agent-skills/vercel-react-best-practices) |

## 圖片與設計

| 原始 Skill 與維護者 | 能做什麼 | 適用情境 | skills.sh 安裝量 |
| --- | --- | --- | ---: |
| [`ui-ux-pro-max`](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/dc798091282c826f85948d65968ac75492e62b9d/.claude/skills/ui-ux-pro-max/SKILL.md) · nextlevelbuilder | 依產品類型搜尋版面風格、配色、字體和元件建議，組成設計系統。 | 替 SaaS 儀表板定出色盤、字級、區塊結構與無障礙規則。 | [約 51.2 萬](https://www.skills.sh/nextlevelbuilder/ui-ux-pro-max-skill/ui-ux-pro-max) |
| [`imagegen`](https://github.com/openai/skills/blob/49f948faa9258a0c61caceaf225e179651397431/skills/.system/imagegen/SKILL.md) · OpenAI · 官方工具 | 在支援的 Codex 環境生成或編修圖像，可做主視覺、照片、素材和示意圖。 | 替商品介紹頁做一張主視覺，對現有素材做裁切構圖與背景變體。 | [約 7.4 千](https://www.skills.sh/openai/skills/imagegen) |
| [`baoyu-infographic`](https://github.com/JimLiu/baoyu-skills/blob/bf1ff076e25f8da4a339eb1c8cf03361fea5ea4c/skills/baoyu-infographic/SKILL.md) · 寶玉 · Jim Liu | 把文章或資料拆成資訊結構，再搭配時間線、流程、比較等版型與視覺風格。 | 把一份訪談或專案更新做成一張可分享的視覺摘要。 | [約 3.5 萬](https://www.skills.sh/jimliu/baoyu-skills/baoyu-infographic) |

## 影音剪輯

| 原始 Skill 與維護者 | 能做什麼 | 適用情境 | skills.sh 安裝量 |
| --- | --- | --- | ---: |
| [`hyperframes`](https://github.com/heygen-com/hyperframes/blob/e0a4b0c22b87814ccaff510751074a779c33cd75/skills/hyperframes/SKILL.md) · HeyGen | 把 HTML 場景、圖形、文字和動畫組成可預覽、可渲染的影片。 | 把產品截圖、字幕與動畫轉成直式產品介紹 MP4。 | [約 190 萬](https://www.skills.sh/heygen-com/hyperframes/hyperframes) |
| [`remotion-best-practices`](https://github.com/remotion-dev/skills/blob/5aa7ec5dea3e3f8dcb97345393b05a4f43648e1a/skills/remotion-best-practices/SKILL.md) · Remotion | Remotion 的主要工作流入口，依任務導向畫面合成、動畫、素材與影片渲染。 | 用 React 組出可替換數字與品牌色的動畫報表影片。 | [約 110 萬](https://www.skills.sh/remotion-dev/skills/remotion-best-practices) |
| [`remotion-captions`](https://github.com/remotion-dev/skills/blob/5aa7ec5dea3e3f8dcb97345393b05a4f43648e1a/skills/remotion-captions/SKILL.md) · Remotion | 在 Remotion 裡匯入字幕、調整顯示和文字動畫，也可接轉錄流程。 | 用既有 SRT 做短影音的動態字幕，抽查頭尾是否與語音同步。 | [約 58.4 萬](https://www.skills.sh/remotion-dev/skills/remotion-captions) |

## 簡報與文件

| 原始 Skill 與維護者 | 能做什麼 | 適用情境 | skills.sh 安裝量 |
| --- | --- | --- | ---: |
| [`pptx`](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/pptx/SKILL.md) · Anthropic | 建立或修改可編輯的 PowerPoint，也能擷取現有簡報文字並整理頁面。 | 用提案大綱做一份可再改標題、圖表與講者備註的簡報。 | [約 27.9 萬](https://www.skills.sh/anthropics/skills/pptx) |
| [`docx`](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/docx/SKILL.md) · Anthropic | 建立、修改或重整 Word 文件，處理段落、表格、頁首與版面。 | 把會議摘要整理成可編輯的正式 Word 報告。 | [約 23.9 萬](https://www.skills.sh/anthropics/skills/docx) |
| [`pdf`](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/pdf/SKILL.md) · Anthropic | 擷取文字、表格或頁面，組合與拆分 PDF，必要時對掃描件做 OCR。 | 把公開手冊的表格整理成可查閱的資料，再抽查結果。 | [約 25.1 萬](https://www.skills.sh/anthropics/skills/pdf) |

## 試算表與數據

| 原始 Skill 與維護者 | 能做什麼 | 適用情境 | skills.sh 安裝量 |
| --- | --- | --- | ---: |
| [`xlsx`](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/xlsx/SKILL.md) · Anthropic | 整理 CSV 或 Excel，製作含公式、圖表與格式的試算表。 | 把月度銷售 CSV 轉成按類別彙總的 XLSX，留下可修改的公式。 | [約 21.9 萬](https://www.skills.sh/anthropics/skills/xlsx) |
| [`data-visualization`](https://github.com/anthropics/knowledge-work-plugins/blob/ac1fedc80c3113d3e2dee55b7c5a17ff887d0c25/data/skills/data-visualization/SKILL.md) · Anthropic · 官方工具 | 依資料型態挑圖，用 Python 做靜態或互動圖表，兼顧易讀性和色彩。 | 把留存數據做成趨勢圖與分組比較圖，標清楚單位和資料範圍。 | [約 1.7 萬](https://www.skills.sh/anthropics/knowledge-work-plugins/data-visualization) |
| [`explore-data`](https://github.com/anthropics/knowledge-work-plugins/blob/ac1fedc80c3113d3e2dee55b7c5a17ff887d0c25/data/skills/explore-data/SKILL.md) · Anthropic · 官方工具 | 檢視欄位、缺值、重複值與分佈，也能透過已連接的資料倉儲分析資料表。 | 先從匿名問卷 CSV 做欄位摘要，找出缺值與異常選項。 | [約 6.4 千](https://www.skills.sh/anthropics/knowledge-work-plugins/explore-data) |

## 工作流程

| 原始 Skill 與維護者 | 能做什麼 | 適用情境 | skills.sh 安裝量 |
| --- | --- | --- | ---: |
| [`find-skills`](https://github.com/vercel-labs/skills/blob/5a6667828c196eb777dd1dc55189464b6f08a333/skills/find-skills/SKILL.md) · Vercel | 依任務搜尋公開 Skill 目錄，把候選項目和維護來源整理成清單。 | 找能處理試算表的 Skill，比較官方來源、輸出格式和依賴。 | [約 480 萬](https://www.skills.sh/vercel-labs/skills/find-skills) |
| [`grill-me`](https://github.com/mattpocock/skills/blob/665a2d04a818b88e57e5f535f958794134857c25/skills/productivity/grill-me/SKILL.md) · Matt Pocock | 透過作者的 grilling 流程有順序地追問，找出規格、限制和未定決策。 | 在做網站或影片前，把目標、決策和驗收方式談清楚。 | [約 170 萬](https://www.skills.sh/mattpocock/skills/grill-me) |
| [`skill-creator`](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/skill-creator/SKILL.md) · Anthropic | 把可重複的流程寫成 Skill，用測試案例比較有無 Skill 的輸出，迭代改進。 | 把每週報告流程寫成 Skill，再用虛構案例驗證是否正確觸發和交付。 | [約 46.2 萬](https://www.skills.sh/anthropics/skills/skill-creator) |

## 試用前先確認

1. 確認作者和準備使用的版本，連同腳本、附檔、依賴與引用資源一起閱讀。
2. 釐清要讀寫哪些檔案、會連哪些服務、是否需要帳號、金鑰或資料上傳。
3. 用虛構、公開或去識別資料試跑。限制權限，先驗收成果，再決定是否保存或部署。

本頁查核的是來源與公開說明。請對自己要使用的版本和執行環境完成安裝前檢查。[來源與權限檢查](trust-levels.md) · [完整選用流程](workflow.md) · [OWASP 第三方 Agent Skills 指引](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html#10-third-party-agent-skills)
