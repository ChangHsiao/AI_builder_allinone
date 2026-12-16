# 備課筆記：用 AI 做網站的方法（為什麼是這 6 步）

| 項目 | 內容 |
|---|---|
| 適用範圍 | 講師備課。學生端教材在 [`02-website/guide/index.html`](../../../02-website/guide/index.html) |
| 相關文件 | 五層理論 [`process.md`](process.md)、參考答案 [`brief-example.md`](brief-example.md)、素材庫 [`02-website/starter/library/`](../../../02-website/starter/library/README.md) |
| 狀態 | 2026-12-15 初版，還沒在課堂實測；時間分配是暫定的 |

## 一句話

**做網站＝做簡報**：先想給誰看，再寫內容，然後選版型，最後套風格。每一步留下一個檔案當規格，學生只做「挑選」和「判斷」，不必自己寫長提示詞。

## 要解決的三個問題

1. **學生寫提示詞的能力差很多。** 解法：AI 該怎麼做全部寫進 `starter/CLAUDE.md`，學生每步只貼一句很短的話；骨架和風格改成用挑的。
2. **一次叫 AI 做完（one-shot），好壞看運氣，也改不動。** 解法：內容、骨架、風格拆開，各有自己的檔案（`content.md`、`index.html`、`tokens.css`、`DESIGN.md`）。修改時用區塊 id 指定範圍（「只改 #hero」），AI 就不會整頁重做。
3. **一直用對話來回修，很浪費 token。** 解法：換風格只換一個 `tokens.css`（大約 30 行），不必重新產生整頁 HTML；「做三版比較」只用在風格那一步。

## 6 步和道法術器、五層的對應

道法術器沿用 deck_v2 大綱第 27 頁的定義：道（為誰做）→ 術（先想、挑選）→ 法（驗收）→ 器（工具）。

| 步 | 學生端 | 道法術器 | 五層（Garrett） | 產出檔案 |
|---|---|---|---|---|
| 1 | 需求單 | 道 | 策略 | `brief.md`（6 格） |
| 2 | 內容 | 術 | 範圍 | `content.md` |
| 3 | 挑骨架 | 術 | 結構＋骨架 | 灰階 `index.html` |
| 4 | 挑風格（三選一） | 術 | 表面 | `tokens.css`、`DESIGN.md` |
| 5 | 一區一區修＋驗收 | 法 | 回頭檢查每一層 | 修好的網站 |
| 6 | 上線＋整理成 skill | 器 → 法 | | 網址、`SKILL.md` |

學生端不講五層。講師要解釋「為什麼要先寫內容」時，再拿五層出來說明。

## 關鍵設計：骨架和風格拆開

- **骨架**（6 個，`library/skeletons/`）：只管東西放哪裡。所有顏色、字體、圓角都寫成 CSS 變數，例如 `var(--accent)`。區塊 id 固定為 `#hero #story #products #how #info #cta #footer`。
- **風格**（8 個，`library/styles/`）：每個是一份 `tokens.css`（變數名稱都一樣）加一份 `DESIGN.md`（感覺、配色角色、字體、要做、不要做）。
- **預覽**：在任何骨架的網址後面加 `?style=代號`，就能看到兩者的組合，例如 `b-split.html?style=03-organic`。學生複製到自己專案時，AI 會依 `CLAUDE.md` 拿掉這段預覽程式。
- **重新產生**：骨架和 DESIGN.md 是用 [`tools/`](tools/) 裡的產生器做的（示範內容和共用樣式只寫一次）。要改時改產生器再重跑，不要只手改其中一份：`python tools/gen_skeletons.py ../../../02-website/starter/library/skeletons`、`python tools/gen_design_md.py ../../../02-website/starter/library/styles`。

## 研究整理：業界怎麼用 AI 做設計（2025–2026）

| 來源 | 重點 |
|---|---|
| [Anthropic：Improving frontend design through Skills](https://claude.com/blog/improving-frontend-design-through-skills) | AI 預設會做出「Inter 字＋紫色漸層」這種通用長相。對策是挑有個性的字、主色加一個強調色、用 CSS 變數、背景有層次。這就是 `avoid/purple-gradient.html` 要示範的反例 |
| [frontend-design plugin](https://github.com/anthropics/claude-code/tree/main/plugins/frontend-design) | 上面那份指引的 Claude Code plugin 版。新流程不強制安裝，學有餘力的學生可以在步驟 5 試 |
| [Claude Code 最佳實踐](https://code.claude.com/docs/en/best-practices) | 給設計稿或截圖，並要求 AI 交出瀏覽器截圖當證據。這就是 CLAUDE.md 規定「改完要截 1280 和 375」的依據 |
| [Anthropic：Harness design for long-running apps](https://www.anthropic.com/engineering/harness-design-long-running-apps) | 讓 AI 自己評自己的作品不可靠，製作和評分要分開。這就是驗收要照檢查表、還要請同學看 5 秒的原因 |
| [Introducing Claude Design](https://www.anthropic.com/news/claude-design-anthropic-labs) | 有畫布、可以在元素上留言、用滑桿調整，也能交給 Claude Code 繼續做。目前是研究預覽、需要付費方案，所以不列入主線 |
| [Google Stitch](https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-ai-ui-design/) | 無限畫布，可以同時試好幾個方向；能從網址抓出設計系統 |
| [Stitch DESIGN.md](https://blog.google/innovation-and-ai/models-and-research/google-labs/stitch-design-md/)、[規格草案](https://github.com/google-labs-code/design.md) | 用一個檔案記下設計規則，可以跨工具帶著走。素材庫的 `DESIGN.md` 照這個概念寫 |
| [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) | 從知名網站整理出來的 DESIGN.md 合集，可以當作進階風格來源 |
| 社群做法：先骨架再風格、一次出三版讓人挑、一區一區改 | 官方沒有把這套順序寫成正式流程，這是綜合社群做法和工具功能整理出來的 |

**沒查證完的地方**
- Stitch 的匯出（包括到 Figma）有人回報不穩，課前要先實測。
- Claude Design 是研究預覽，功能還會變。

## 課前要做

- [x] 用新的 Claude Code session（sonnet）從 starter 走完 6 步，結果見下面的「實測紀錄」。
- [ ] 找一位真的學生在 VS Code 裡走一次，記下每步實際花的時間（AI 的部分很快，時間主要花在學生思考）。
- [ ] 實測 Stitch：從網址抓設計系統、匯出 DESIGN.md。
- [ ] deck_v2 第 27～38 頁改成跟 6 步一致，至少要改這幾頁：
  - P27：任務卡
  - P27b：五層改成 6 步
  - P28：「先答四題」改成需求單 6 格
  - P30：提示詞
  - P31～P33：三輪比較改成骨架和風格的挑選
  - P35：驗收
  - P38：skill 格式

## 實測紀錄（2026-12-15，`claude -p` 模擬學生，模型 sonnet）

扮演學生做「小坡烘豆室」（跟範例店故意不同），照引導頁的提示詞原文走完 6 步。

| 步 | 對話輪數 | AI 時間 | 結果 |
|---|---|---|---|
| 1 需求單 | 7 | 約 1 分 | 一次一題、每題給選項；學生答「加 LINE 也追 IG」時擋下來，要求只選一個 |
| 2 內容 | 9 | 約 1.5 分 | 沒有編造事實：學生沒說自己烘，就不寫「新鮮烘焙」；自己推論的地方會標出來請學生確認 |
| 3 骨架 | 1 | 約 1 分 | 樣式區塊跟骨架完全一樣；範例文字殘留 0；預覽 script 拿掉、路徑改對 |
| 4 風格 | 2 | 約 40 秒 | v1～v3 除了 `<link>` 一行之外完全相同；選定後 link 一度沒改回，AI 自己發現並修正 |
| 5 修改＋驗收 | 5 | 約 1.5 分 | 「只改 #hero」的 diff 只有 #hero 的 2 行；「整站：按鈕換色」只改 `tokens.css`；驗收會分清楚哪些是讀檔確認、哪些是推估 |
| 6 上線＋skill | 3 | 約 1 分 | `deploy/` 只放用到的檔案；寫入 `.claude/skills/` 被權限擋下（已改成 `skill/website/`） |

合計 25 輪，AI 實際花大約 5.6 分鐘，API 等值費用約 US$1.35（訂閱制學生不會被另外收費，但會占用額度）。

**因為這次實測做的修正**
- skill 改寫到 `starter/skill/website/`，不寫進 `.claude/`（那裡要另外允許權限，學生會卡住）。
- 步驟 3：骨架原本的小標和照片也算示範內容，`content.md` 沒寫的要問學生或拿掉。
- 步驟 4：AI 沒辦法看畫面，所以改成直接引用 `DESIGN.md` 的「感覺」來介紹三個版本。
- 07-dark 的「不要細小的灰字」跟頁尾的規定文字衝突，改成「不要對比太低的灰字」。

**還沒驗證**
- 互動模式（VS Code 擴充套件）下的權限確認視窗，學生會不會卡住。
- 真實學生的思考時間；100 分鐘的分配還是估計值。
