# Agent Skills 選用與收錄流程

從想交付的成果出發，例如網站、宣傳圖、短片、簡報、試算表或一份可以執行的計畫。

| 步驟 | 要做什麼 | 通過條件 |
| --- | --- | --- |
| 1. 先定成果 | 寫下使用者、可用的素材和要交的檔案 | 知道要帶什麼素材、最後要交什麼 |
| 2. 查來源和行為 | 找原作者和確切版本，讀完 `SKILL.md`、引用檔、腳本和依賴，列出會用到的工具、讀寫與連外動作 | 來源可追溯，行為符合任務，權限可限制 |
| 3. 用小樣本試跑 | 一次試一個 Skill，在隔離環境用虛構、公開或去識別資料 | 只處理指定資料，產生約定的輸出，連網、付費或上傳前清楚知道資料會去哪裡 |
| 4. 人工驗收再重用 | 照交付標準檢查時間碼、公式、資料來源、文件與頁面版面 | 能核對結果怎麼來的；更新 Skill 或依賴後再審查 |

貼到雲端 AI 的資料會交給該服務處理。有檔案工具時，另用沙箱限制讀寫範圍，並對外部操作保留人工確認。

## 2026 選集怎麼收錄

1. 以 [skills.sh 累計榜](https://www.skills.sh/) 和 [趨勢榜](https://www.skills.sh/trending) 找候選。用各作者目錄補齊不同類型的工作，包括榜單安裝量較少但用途明確的官方 Skill。
2. 逐項核對榜單名稱、作者、上游 `SKILL.md` 和用途。用有日期的約數呈現 skills.sh 平台信號。GitHub 星數、官方標誌和市場排名可幫助查找來源，安全判斷則要查完整內容與實際權限。
3. 優先選擇能說清楚輸入與產出的流程。記錄會用到的依賴、帳號與連外情況。以固定 commit 指向查閱的上游版本，方便後續比較更新。此選集提供查閱入口和使用前檢查，執行環境、整包依賴和資料流向需另行驗證。

## 維護網頁與 Markdown

- 在 [site/catalog.js](site/catalog.js) 更新項目、安裝量快照、回查日期和上游 commit。縮圖放在 `site/thumbnails/<skill-id>.webp`。
- 於專案根目錄執行 `node 04-skills/site/build-catalog.cjs`，同步產生 [catalog.md](catalog.md) 和 [index.html](index.html) 的靜態卡片。網頁同時附搜尋與篩選，保留可直接開啟的原始檔連結。
- 主圖與各 Skill 縮圖使用 ImageGen 生成。縮圖用黑白紙張、萊姆綠與小型靜物示意各用途，例如網頁框架、時間軸、簡報、表格和測試模組，並以對應描述協助辨認。

## 研究來源

- 技能包格式，以及可選的腳本、參考檔與素材。[Agent Skills 規格](https://agentskills.io/specification)
- 第三方套件的逐檔審查、鎖版、最小權限與重新審查。[OWASP 第三方 Agent Skills 指引](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html#10-third-party-agent-skills)
- 對外部連線、檔案範圍、金鑰、工具呼叫及沙箱測試的審查項目。[Anthropic Skill 審查指引](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/enterprise#review-checklist)
- 沙箱與核准政策如何限制工具的行為。[OpenAI 沙箱與核准說明](https://learn.chatgpt.com/docs/agent-approvals-security)
