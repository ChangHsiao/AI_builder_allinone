# 2026 Agent Skills 精選

> 查核日期 2026-12-16（台灣時間）。有縮圖、搜尋和分類的版本見 [Agent Skills 工具總覽](index.html)。

這份選集整理 56 個公開的 Agent Skills，分成 11 個領域。候選來自三處：[skills.sh 熱門榜](https://www.skills.sh/)、[晴晴子頻道](https://youtube.com/@qingqingwang-d4n)介紹的 GitHub Skill、[colaskill 精選](https://colaskill.com/zh/)。只收 repo 存在、找得到 `SKILL.md`、用途說得清楚的項目。

- **標籤**：必裝＝多數人都用得到；實用＝特定工作立刻省時間；特別＝別處少見的玩法。
- **連結**：名稱連到作者原始 `SKILL.md`（或 Skill 資料夾）的固定 commit。熱度欄是 skills.sh 安裝量或 GitHub 星數，連到來源頁或介紹影片。
- **安裝**：指令用 [Vercel Skills CLI](https://github.com/vercel-labs/skills)（需要 Node.js 22.20+）。只寫 `owner/repo` 的是合集，執行後再勾要裝的 Skill。

星數與安裝量只代表熱度。挑選時先看任務和它要的權限。

## Agent 工作習慣

| 標籤 | 原作者 repo 與 Skill | 用途 | 適合誰 | 怎麼裝 | 熱度與來源 |
| --- | --- | --- | --- | --- | ---: |
| **必裝** | [`vercel-labs/skills`](https://github.com/vercel-labs/skills/blob/5a6667828c196eb777dd1dc55189464b6f08a333/skills/find-skills/SKILL.md)<br>Skill：find-skills<br>Vercel · MIT | 依任務搜尋公開 Skill 目錄，把候選項目和維護來源整理成清單。 | 還不知道有哪些 Skill 可用、想先找現成方案再決定要不要自己寫的人。 | `npx skills add vercel-labs/skills --skill find-skills` | [約 480 萬次安裝](https://www.skills.sh/vercel-labs/skills/find-skills) |
| **必裝** | [`anthropics/skills`](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/skill-creator/SKILL.md)<br>Skill：skill-creator<br>Anthropic · Apache-2.0 | 把可重複的流程寫成 Skill，用測試案例比較有無 Skill 的輸出，迭代改進。 | 有一套重複流程想固定下來的人，例如講師、PM、資料分析師。 | `npx skills add anthropics/skills --skill skill-creator` | [約 46.2 萬次安裝](https://www.skills.sh/anthropics/skills/skill-creator) |
| **必裝** | [`mattpocock/skills`](https://github.com/mattpocock/skills/blob/665a2d04a818b88e57e5f535f958794134857c25/skills/productivity/grill-me/SKILL.md)<br>Skill：grill-me<br>Matt Pocock · MIT | 像產品經理一樣一題一題追問，把模糊想法逼成規格、限制和未定決策。 | 動手前想法還很模糊的人：要寫規格的 PM、接案者、做專題的學生。 | `npx skills add mattpocock/skills --skill grill-me` | [約 170 萬次安裝](https://www.skills.sh/mattpocock/skills/grill-me) |
| **必裝** | [`obra/superpowers`](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195/skills)<br>Skill：整個 repo（合集）<br>Jesse Vincent · MIT | 15 個互相串接的 Skill：brainstorming → 寫計畫 → TDD → 平行子代理 → code review → 收尾分支。 | 用 Claude Code 寫中大型專案、想要固定開發紀律的工程師。 | `npx skills add obra/superpowers` | [GitHub 約 33.9 萬星](https://colaskill.com/zh/brainstorming/) |
| **必裝** | [`multica-ai/andrej-karpathy-skills`](https://github.com/multica-ai/andrej-karpathy-skills/blob/2c606141936f1eeef17fa3043a72095b4765b9c2/skills/karpathy-guidelines/SKILL.md)<br>Skill：karpathy-guidelines<br>multica-ai · MIT（寫在 SKILL.md） | 一頁規則壓住 AI 的老毛病：先講假設、不過度設計、只動該動的行、定義可驗證的完成條件。 | 被 AI 亂改程式、過度設計困擾的所有寫程式的人。 | `npx skills add multica-ai/andrej-karpathy-skills --skill karpathy-guidelines` | [GitHub 約 24.1 萬星](https://www.youtube.com/shorts/G34yMoMQPpM) |
| **實用** | [`ayghri/i-have-adhd`](https://github.com/ayghri/i-have-adhd/blob/658a9d0ff51e087300d864d8fa3569426337f997/skills/i-have-adhd/SKILL.md)<br>Skill：i-have-adhd<br>ayghri · MIT | 第一行就給下一步、多步驟編號、跨回合重述狀態、砍掉離題與客套。 | 嫌 AI 回答太長、想第一行就拿到下一步的人。 | `npx skills add ayghri/i-have-adhd --skill i-have-adhd` | [GitHub 約 6.7 萬星](https://www.youtube.com/shorts/mNMyj1lIpyU) |
| **特別** | [`virgiliojr94/book-to-skill`](https://github.com/virgiliojr94/book-to-skill/blob/9b81bceb3ea9637e1aaadc600957753a462c0054/SKILL.md)<br>Skill：book-to-skill<br>virgiliojr94 · MIT | 讀 PDF／EPUB／DOCX 等書稿，抽出框架、心智模型與技巧，產出能隨叫隨用的 Skill。 | 想把手冊、品牌規範或一本方法書變成可重複套用規則的人。 | `npx skills add virgiliojr94/book-to-skill --skill book-to-skill` | [GitHub 約 4 萬星](https://www.youtube.com/shorts/ZerXuomYCu0) |
| **特別** | [`alchaincyf/nuwa-skill`](https://github.com/alchaincyf/nuwa-skill/blob/f6bd92f972c79cf40b967551170be16c8b2b0e51/SKILL.md)<br>Skill：huashu-nuwa<br>花叔 · MIT | 把人物的心智模型、決策啟發式與表達方式整理成可呼叫的視角；附賈伯斯、費曼、馬斯克等 15 個範例。 | 想借特定人物的思考框架檢查自己想法的創作者與決策者。 | `npx skills add alchaincyf/nuwa-skill --skill huashu-nuwa` | [GitHub 約 4.1 萬星](https://www.youtube.com/shorts/1oOTNXmoQJI) |

## 軟體工程

| 標籤 | 原作者 repo 與 Skill | 用途 | 適合誰 | 怎麼裝 | 熱度與來源 |
| --- | --- | --- | --- | --- | ---: |
| **必裝** | [`addyosmani/agent-skills`](https://github.com/addyosmani/agent-skills/tree/57d90c8b288b6d87787e6451f24af6e095ef4488/skills)<br>Skill：整個 repo（合集）<br>Addy Osmani · MIT | 需求、API 設計、測試、無障礙、CI/CD、code review、簡化程式碼……一個 repo 26 個 Skill。 | 想讓 AI 照資深工程師工序做事的開發團隊與工程師。 | `npx skills add addyosmani/agent-skills` | [GitHub 約 12.5 萬星](https://www.youtube.com/shorts/4pVqqKrxAak) |
| **實用** | [`Fission-AI/OpenSpec`](https://github.com/Fission-AI/OpenSpec/tree/3a369962f6b0345c59a553a38c7d1fe4ffe85aa0/skills)<br>Skill：整個 repo（合集）<br>Fission AI · MIT | Spec-driven development：提案 → 規格差異 → 實作 → 歸檔，每次改動都留下可審的規格。 | 需求常變、要讓 AI 改動留下可審查規格的團隊。 | `npx skills add Fission-AI/OpenSpec` | [GitHub 約 7.7 萬星](https://colaskill.com/zh/openspec/) |
| **特別** | [`tt-a1i/archify`](https://github.com/tt-a1i/archify/blob/694919b8b402137380e97b4f65f0f9ae244cf622/archify/SKILL.md)<br>Skill：archify<br>tt-a1i · Apache-2.0 | 產出架構、時序、資料流、狀態機、ERD 等互動 HTML 圖，可連回原始碼，匯出 SVG／WebM。 | 接手陌生程式庫、要跟別人解釋架構的工程師與技術講師。 | `npx skills add tt-a1i/archify --skill archify` | [GitHub 約 11.1 萬星](https://www.youtube.com/shorts/G54UWlb_6Zw) |
| **實用** | [`vercel-labs/agent-skills`](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/react-best-practices/SKILL.md)<br>Skill：vercel-react-best-practices<br>Vercel · 未標示 | 用 Vercel 工程團隊的準則檢查資料載入、套件大小和重複渲染。 | 維護 React 或 Next.js 專案、在意載入速度的前端工程師。 | `npx skills add vercel-labs/agent-skills --skill vercel-react-best-practices` | [約 98.9 萬次安裝](https://www.skills.sh/vercel-labs/agent-skills/vercel-react-best-practices) |
| **實用** | [`GoogleChrome/modern-web-guidance`](https://github.com/GoogleChrome/modern-web-guidance/blob/f86bda736bdb4cf7391e097b74adb0c2c8b700d0/skills/modern-web-guidance/SKILL.md)<br>Skill：modern-web-guidance<br>Google Chrome · Apache-2.0 | Chrome 團隊維護的現代 Web 能力索引；可掃描舊寫法並換成原生 API（popover、view transition 等）。 | 前端工程師，尤其是專案裡還有大量舊寫法的人。 | `npx skills add GoogleChrome/modern-web-guidance --skill modern-web-guidance` | [GitHub 約 3.1 萬星](https://colaskill.com/zh/modern-web-guidance/) |

## 網站與前端

| 標籤 | 原作者 repo 與 Skill | 用途 | 適合誰 | 怎麼裝 | 熱度與來源 |
| --- | --- | --- | --- | --- | ---: |
| **必裝** | [`anthropics/skills`](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/frontend-design/SKILL.md)<br>Skill：frontend-design<br>Anthropic · Apache-2.0 | 設計網頁、元件和應用介面，先決定版面、字體與視覺方向，再產出前端。 | 要做官網、作品集或產品頁、但不想要模板感的人。 | `npx skills add anthropics/skills --skill frontend-design` | [約 130 萬次安裝](https://www.skills.sh/anthropics/skills/frontend-design) |
| **實用** | [`vercel-labs/agent-skills`](https://github.com/vercel-labs/agent-skills/blob/18e8440f8e9eebe072fe1617bf19af957e942a97/skills/web-design-guidelines/SKILL.md)<br>Skill：web-design-guidelines<br>Vercel · 未標示 | 用 Vercel 網頁準則檢查焦點、鍵盤操作、表單、圖片和介面可讀性。 | 網站上線前要做 UX 與無障礙健檢的設計師和前端。 | `npx skills add vercel-labs/agent-skills --skill web-design-guidelines` | [約 98.2 萬次安裝](https://www.skills.sh/vercel-labs/agent-skills/web-design-guidelines) |
| **特別** | [`JCodesMore/ai-website-cloner-template`](https://github.com/JCodesMore/ai-website-cloner-template/blob/d0aa509f43e6f73a06ec391f88f8ab4c2a8aa79c/.agents/skills/clone-website/SKILL.md)<br>Skill：clone-website<br>JCodesMore · MIT | 把現有網頁重建成本機程式碼：內容、素材、RWD 與互動；要求建置成功且做過畫面比對才算完成。 | 要把舊站搬家、或把 Framer／Webflow 作品改成自有程式碼的人。 | `npx skills add JCodesMore/ai-website-cloner-template --skill clone-website` | [GitHub 約 4.1 萬星](https://colaskill.com/zh/clone-website/) |
| **特別** | [`QingYunA/answer-me-with-html`](https://github.com/QingYunA/answer-me-with-html/blob/954545c7b6b8fefb18890be5bc8dfe65ce8882e6/skills/answer-me-with-html/SKILL.md)<br>Skill：answer-me-with-html<br>QingYunA · MIT | 複雜問題不回一大段文字，改產出一頁有圖、有比較、有互動的 HTML 解說。 | 老師、技術寫作者，或任何覺得純文字解釋不清楚的人。 | `npx skills add QingYunA/answer-me-with-html --skill answer-me-with-html` | [GitHub 約 7 千星](https://colaskill.com/zh/answer-me-with-html/) |

## 設計審美

| 標籤 | 原作者 repo 與 Skill | 用途 | 適合誰 | 怎麼裝 | 熱度與來源 |
| --- | --- | --- | --- | --- | ---: |
| **必裝** | [`nextlevelbuilder/ui-ux-pro-max-skill`](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/blob/dc798091282c826f85948d65968ac75492e62b9d/.claude/skills/ui-ux-pro-max/SKILL.md)<br>Skill：ui-ux-pro-max<br>nextlevelbuilder · MIT | 依產品類型搜尋版面風格、配色、字體和元件建議，組成設計系統。 | 沒有設計師、需要一套完整色彩字體規格的開發者。 | `npx skills add nextlevelbuilder/ui-ux-pro-max-skill --skill ui-ux-pro-max` | [約 51.2 萬次安裝](https://www.skills.sh/nextlevelbuilder/ui-ux-pro-max-skill/ui-ux-pro-max) |
| **必裝** | [`Leonxlnx/taste-skill`](https://github.com/Leonxlnx/taste-skill/blob/952435f63acece7d2fcb4b4d3c1786c1c43603e0/skills/taste-skill/SKILL.md)<br>Skill：design-taste-frontend<br>Leonxlnx · MIT | 藝術指導 → 參考圖 → 實作 → 用瀏覽器截圖自我檢查，專治千篇一律的 AI 網頁。 | 會寫程式但對視覺沒把握、想讓 AI 做出有質感頁面的人。 | `npx skills add Leonxlnx/taste-skill --skill design-taste-frontend` | [GitHub 約 13 萬星](https://www.youtube.com/shorts/beuCBFN_78Q) |
| **實用** | [`Nutlope/hallmark`](https://github.com/Nutlope/hallmark/blob/04977e15f3dfd6ee4b74c887dac3eb52665d6c92/skills/hallmark/SKILL.md)<br>Skill：hallmark<br>Nutlope · MIT | 新頁面先鎖設計系統（讀 DESIGN.md），完成後跑 sloplint 抓出 AI 套路，FAIL 全修完才交件。 | 要從零做新頁面、而且專案已有或想建立 DESIGN.md 的人。 | `npx skills add Nutlope/hallmark --skill hallmark` | [GitHub 約 7.1 萬星](https://colaskill.com/zh/hallmark/) |
| **實用** | [`yetone/kill-ai-slop`](https://github.com/yetone/kill-ai-slop/blob/f6e2ae32b30443ec7bd0da4da971ee18d8f8ffcb/skill/SKILL.md)<br>Skill：kill-ai-slop<br>yetone · Apache-2.0 | 掃描原始碼，列出紫色漸層、無意義 emoji、套話標題等 AI 產品常見視覺與文案痕跡。 | 產品快上線、想快速掃出 AI 套路的設計師與開發者。 | `npx skills add yetone/kill-ai-slop --skill kill-ai-slop` | [GitHub 約 1.5 千星](https://colaskill.com/zh/skill/) |
| **特別** | [`ibelick/skills`](https://github.com/ibelick/skills/blob/9cbc21ecaadc099e4ba6478b051b615cbe9d066a/skills/extract-taste/SKILL.md)<br>Skill：extract-taste<br>ibelick · MIT | 把網站、圖片或影片拆成可用的程式碼畫布：色票、字體、字級、招牌效果與關鍵元件。 | 手上有喜歡的參考網站，想把風格轉成可用規格的設計師。 | `npx skills add ibelick/skills --skill extract-taste` | [GitHub 約 3.3 千星](https://colaskill.com/zh/extract-taste/) |
| **實用** | [`dickwu/apple-design-skill`](https://github.com/dickwu/apple-design-skill/blob/eb3fb3a0dccdd957c53a48a28c258cd9163d942b/SKILL.md)<br>Skill：apple-design<br>dickwu · MIT | 依 Apple 人機介面準則檢查字體、色彩、導覽、深色模式、液態玻璃與無障礙，可審截圖。 | 做 iOS／macOS App，或想要 Apple 風格介面的設計與開發者。 | `npx skills add dickwu/apple-design-skill --skill apple-design` | [GitHub 約 8.4 千星](https://colaskill.com/zh/apple-design-skill/) |

## 圖片與圖解

| 標籤 | 原作者 repo 與 Skill | 用途 | 適合誰 | 怎麼裝 | 熱度與來源 |
| --- | --- | --- | --- | --- | ---: |
| **實用** | [`openai/skills`](https://github.com/openai/skills/blob/49f948faa9258a0c61caceaf225e179651397431/skills/.system/imagegen/SKILL.md)<br>Skill：imagegen<br>OpenAI · 官方工具 · Apache-2.0 | 在支援的 Codex 環境生成或編修圖像，可做主視覺、照片、素材和示意圖。 | 使用 Codex、需要主視覺、素材或示意圖的人。 | `Codex 內建，不需另外安裝。` | [約 7.4 千次安裝](https://www.skills.sh/openai/skills/imagegen) |
| **實用** | [`JimLiu/baoyu-skills`](https://github.com/JimLiu/baoyu-skills/blob/bf1ff076e25f8da4a339eb1c8cf03361fea5ea4c/skills/baoyu-infographic/SKILL.md)<br>Skill：baoyu-infographic<br>寶玉 · Jim Liu · MIT | 把文章或資料拆成資訊結構，再搭配時間線、流程、比較等版型與視覺風格。 | 要把文章或報告做成社群圖卡的內容創作者與行銷。 | `npx skills add JimLiu/baoyu-skills --skill baoyu-infographic` | [約 3.5 萬次安裝](https://www.skills.sh/jimliu/baoyu-skills/baoyu-infographic) |
| **特別** | [`wheresryan22/anatomy`](https://github.com/wheresryan22/anatomy/blob/1482e8469b0a9e0d8cc18ea2740a01423d29ae80/SKILL.md)<br>Skill：anatomy<br>wheresryan22 · MIT | 把技術概念畫成真實物件的互動 SVG：零件可拆開、會動、四階陰影；附火箭引擎、街機等 8 個範例。 | 科普作者、技術講師、要解釋產品原理的產品團隊。 | `npx skills add wheresryan22/anatomy --skill anatomy` | [GitHub 約 3.2 萬星](https://www.youtube.com/shorts/gc2QVQugO6U) |
| **特別** | [`threerocks/hand-drawn-styles`](https://github.com/threerocks/hand-drawn-styles/blob/d46969e8d975f32644010df4917ef0313aac23c8/SKILL.md)<br>Skill：hand-drawn<br>threerocks · MIT | 內建 22 種編號手繪風格（蠟筆、水墨、吉卜力、像素等）與參考圖，用「編號＋主題」產出中英生圖提示詞。 | 要做繪本、親子內容、手繪風社群圖的創作者。 | `npx skills add threerocks/hand-drawn-styles --skill hand-drawn` | [GitHub 約 2.8 千星](https://www.youtube.com/shorts/4agy-QilGQQ) |
| **實用** | [`feichanggege/ecommerce-visual-copywriting-skill`](https://github.com/feichanggege/ecommerce-visual-copywriting-skill/blob/7fd4abaa5a280dddf414ccc1372d886bef702cba/SKILL.md)<br>Skill：ecommerce-visual-copywriting<br>feichanggege · MIT | 商品資料 → 轉換策略、主圖／詳情頁分鏡、圖內文案、設計說明與生圖提示詞，一次出整套。 | 電商賣家、電商美編，尤其是沒有資深設計經驗的人。 | `npx skills add feichanggege/ecommerce-visual-copywriting-skill --skill ecommerce-visual-copywriting` | [GitHub 約 1.8 千星](https://www.youtube.com/shorts/Jkri41HOnJM) |

## 影音與動畫

| 標籤 | 原作者 repo 與 Skill | 用途 | 適合誰 | 怎麼裝 | 熱度與來源 |
| --- | --- | --- | --- | --- | ---: |
| **必裝** | [`heygen-com/hyperframes`](https://github.com/heygen-com/hyperframes/blob/e0a4b0c22b87814ccaff510751074a779c33cd75/skills/hyperframes/SKILL.md)<br>Skill：hyperframes<br>HeyGen · Apache-2.0 | 把 HTML 場景、圖形、文字和動畫組成可預覽、可渲染的影片。 | 會寫 HTML、想用程式產出產品介紹或社群影片的人。 | `npx skills add heygen-com/hyperframes --skill hyperframes` | [約 190 萬次安裝](https://www.skills.sh/heygen-com/hyperframes/hyperframes) |
| **必裝** | [`remotion-dev/skills`](https://github.com/remotion-dev/skills/blob/5aa7ec5dea3e3f8dcb97345393b05a4f43648e1a/skills/remotion-best-practices/SKILL.md)<br>Skill：remotion-best-practices<br>Remotion · 未標示（Remotion 本身另有商用授權） | Remotion 的主要工作流入口，依任務導向畫面合成、動畫、素材與影片渲染。 | 熟 React、要做可套版數據影片或品牌影片的開發者。 | `npx skills add remotion-dev/skills --skill remotion-best-practices` | [約 110 萬次安裝](https://www.skills.sh/remotion-dev/skills/remotion-best-practices) |
| **實用** | [`remotion-dev/skills`](https://github.com/remotion-dev/skills/blob/5aa7ec5dea3e3f8dcb97345393b05a4f43648e1a/skills/remotion-captions/SKILL.md)<br>Skill：remotion-captions<br>Remotion · 未標示（Remotion 本身另有商用授權） | 在 Remotion 裡匯入字幕、調整顯示和文字動畫，也可接轉錄流程。 | 已用 Remotion 做短影音、要加動態字幕的人。 | `npx skills add remotion-dev/skills --skill remotion-captions` | [約 58.4 萬次安裝](https://www.skills.sh/remotion-dev/skills/remotion-captions) |
| **實用** | [`Vincentwei1021/video-shotcraft`](https://github.com/Vincentwei1021/video-shotcraft/blob/16e66b021d9d33096c06a45afcfe5615e581dc72/SKILL.md)<br>Skill：video-shotcraft<br>Vincentwei1021 · Apache-2.0 | 擷取真實頁面畫面，配鏡頭卡、Ink Press 模板、音樂卡點與音效，用 Remotion 渲染產品宣傳片。 | 要替自己的網站或 App 做宣傳片的獨立開發者與新創。 | `npx skills add Vincentwei1021/video-shotcraft --skill video-shotcraft` | [GitHub 約 2.7 萬星](https://www.youtube.com/shorts/xO1TFsJGjtA) |
| **特別** | [`doorlessai/stickman-video-director`](https://github.com/doorlessai/stickman-video-director/blob/8879e9bb50bbf00d5a36a6a3fc1f74263eb9039b/skills/directing-stickman-videos/SKILL.md)<br>Skill：directing-stickman-videos<br>doorlessai · MIT | 把主題、文章或腳本變成 2D 火柴人／白板動畫 MP4，含配音、字幕與音效，20 種畫風。 | 不想露臉、想做知識型短影音的 YouTuber 與講師。 | `npx skills add doorlessai/stickman-video-director --skill directing-stickman-videos` | [GitHub 約 1.2 萬星](https://www.youtube.com/shorts/hepqe3LEC2E) |
| **特別** | [`artemnovitckii/claude-animation-skills`](https://github.com/artemnovitckii/claude-animation-skills/tree/e225238a715e5533c0c8f1579eb159a2b849760a/skills)<br>Skill：整個 repo（合集）<br>artemnovitckii · MIT | 爆炸拆解、Kurzgesagt 風、低多邊形、圖表動畫等 16 個 Skill，全由程式碼畫出短影音動畫。 | 做 Reels／Shorts、手上沒有素材的科普與知識創作者。 | `npx skills add artemnovitckii/claude-animation-skills` | [GitHub 約 2.9 千星](https://colaskill.com/zh/breakdown/) |
| **特別** | [`JuneYaooo/rea-video`](https://github.com/JuneYaooo/rea-video/blob/bc8c88605503a65997d57ae0330900fdfd43c9d5/skills/rea-video/SKILL.md)<br>Skill：rea-video<br>JuneYaooo · Apache-2.0 | 逐鏡頭判斷是實拍、AI 生成、3D、2D 動畫或程式模板，以及是否經 AI 換臉加工。 | 想研究爆款影片怎麼做出來的剪輯師、廣告人與創作者。 | `npx skills add JuneYaooo/rea-video --skill rea-video` | [GitHub 約 1.9 萬星](https://colaskill.com/zh/rea-video/) |
| **實用** | [`bradautomates/claude-video`](https://github.com/bradautomates/claude-video/blob/03ceb42f7fa2c4439aca01752118044baabffb8f/skills/watch/SKILL.md)<br>Skill：watch<br>bradautomates · MIT | /watch 一個網址或本機檔：下載、抽影格、抓字幕（或 Whisper 轉錄），再回答影片內容問題。 | 要從長影片、講座或會議錄影抓重點的學生與研究者。 | `npx skills add bradautomates/claude-video --skill watch` | [GitHub 約 2.4 萬星](https://colaskill.com/zh/claude-video/) |
| **實用** | [`LearnPrompt/awesome-seedance`](https://github.com/LearnPrompt/awesome-seedance/tree/5b9115f8c2bcac856a3a1b24b82999cce9f1652f/agents/skills)<br>Skill：整個 repo（合集）<br>LearnPrompt · MIT | 1000+ 有出處的 Seedance 案例，拆成 15 個題材 Skill（3D 卡通、美食 ASMR、時尚、車輛…）。 | 使用 Seedance 生成影片、想少抽幾次卡的創作者。 | `npx skills add LearnPrompt/awesome-seedance` | [GitHub 約 2.9 千星](https://www.youtube.com/shorts/QGL8I4xWnBo) |

## 寫作與行銷

| 標籤 | 原作者 repo 與 Skill | 用途 | 適合誰 | 怎麼裝 | 熱度與來源 |
| --- | --- | --- | --- | --- | ---: |
| **必裝** | [`blader/humanizer`](https://github.com/blader/humanizer/blob/a7d8ee075f06e624024beac0d4485b179a5e16ab/SKILL.md)<br>Skill：humanizer<br>blader · MIT | 依維基百科整理的 AI 寫作特徵，抓出誇大象徵、三段式排比、空泛歸因等模式並改寫。 | 任何要交出 AI 協助寫成文字的人：行銷、學生、寫作者。 | `npx skills add blader/humanizer --skill humanizer` | [GitHub 約 8.1 萬星](https://colaskill.com/zh/humanize-writing/) |
| **實用** | [`MrGeDiao/shuorenhua`](https://github.com/MrGeDiao/shuorenhua/blob/7e4f6e6a0f9e5d2158091c0cc4cb2e3203edcf84/skills/shuorenhua/SKILL.md)<br>Skill：shuorenhua<br>MrGeDiao · MIT | 針對中文稿的套話與 AI 腔改寫，也能只列修訂清單；幾條筆記也能起草成初稿。 | 寫中文週報、新聞稿、文章，想去掉官腔與 AI 腔的人。 | `npx skills add MrGeDiao/shuorenhua --skill shuorenhua` | [GitHub 約 3.1 千星](https://colaskill.com/zh/shuorenhua/) |
| **實用** | [`coreyhaines31/marketingskills`](https://github.com/coreyhaines31/marketingskills/tree/913b9028f33948979784d5fe012f604d42eb9b7c/skills)<br>Skill：整個 repo（合集）<br>Corey Haines · MIT | 定位、文案、SEO、AI SEO、A/B 測試、廣告素材、轉換率、ASO……共用一份產品資料。 | 獨立開發者、新創行銷、要一人包辦成長工作的人。 | `npx skills add coreyhaines31/marketingskills` | [GitHub 約 6.7 萬星](https://www.youtube.com/shorts/aqTHvkFGhRk) |
| **特別** | [`alchaincyf/huashu-skills`](https://github.com/alchaincyf/huashu-skills/tree/5e7d943630c19dcd04ef19e243efcd5980c09e0b)<br>Skill：整個 repo（合集）<br>花叔 · MIT | 22 個內建 Skill：跨平台選題、寫稿配圖、改寫成 X 貼文、抖音腳本、封面、數據整理。 | 經營抖音、小紅書、X 等平台的自媒體創作者。 | `npx skills add alchaincyf/huashu-skills` | [GitHub 約 2.4 千星](https://www.youtube.com/shorts/PKrwzzPBE94) |

## 簡報與文件

| 標籤 | 原作者 repo 與 Skill | 用途 | 適合誰 | 怎麼裝 | 熱度與來源 |
| --- | --- | --- | --- | --- | ---: |
| **必裝** | [`anthropics/skills`](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/pptx/SKILL.md)<br>Skill：pptx<br>Anthropic · Apache-2.0 | 建立或修改可編輯的 PowerPoint，也能擷取現有簡報文字並整理頁面。 | 要交可編輯簡報的上班族、學生與講師。 | `npx skills add anthropics/skills --skill pptx` | [約 27.9 萬次安裝](https://www.skills.sh/anthropics/skills/pptx) |
| **必裝** | [`anthropics/skills`](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/docx/SKILL.md)<br>Skill：docx<br>Anthropic · Apache-2.0 | 建立、修改或重整 Word 文件，處理段落、表格、頁首與版面。 | 要產出正式報告、公文或合約草稿的人。 | `npx skills add anthropics/skills --skill docx` | [約 23.9 萬次安裝](https://www.skills.sh/anthropics/skills/docx) |
| **必裝** | [`anthropics/skills`](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/pdf/SKILL.md)<br>Skill：pdf<br>Anthropic · Apache-2.0 | 擷取文字、表格或頁面，組合與拆分 PDF，必要時對掃描件做 OCR。 | 常要從 PDF 抽表格、合併拆分或處理掃描件的人。 | `npx skills add anthropics/skills --skill pdf` | [約 25.1 萬次安裝](https://www.skills.sh/anthropics/skills/pdf) |

## 數據分析

| 標籤 | 原作者 repo 與 Skill | 用途 | 適合誰 | 怎麼裝 | 熱度與來源 |
| --- | --- | --- | --- | --- | ---: |
| **必裝** | [`anthropics/skills`](https://github.com/anthropics/skills/blob/c82f95bc9d46711013adb11f692bcd915f559ce0/skills/xlsx/SKILL.md)<br>Skill：xlsx<br>Anthropic · Apache-2.0 | 整理 CSV 或 Excel，製作含公式、圖表與格式的試算表。 | 常處理 CSV 與報表、需要保留公式的行政、財務與分析人員。 | `npx skills add anthropics/skills --skill xlsx` | [約 21.9 萬次安裝](https://www.skills.sh/anthropics/skills/xlsx) |
| **實用** | [`anthropics/knowledge-work-plugins`](https://github.com/anthropics/knowledge-work-plugins/blob/ac1fedc80c3113d3e2dee55b7c5a17ff887d0c25/data/skills/data-visualization/SKILL.md)<br>Skill：data-visualization<br>Anthropic · 官方工具 · Apache-2.0 | 依資料型態挑圖，用 Python 做靜態或互動圖表，兼顧易讀性和色彩。 | 要把數據做成清楚圖表的分析師、研究生與報告撰寫者。 | `npx skills add anthropics/knowledge-work-plugins --skill data-visualization` | [約 1.7 萬次安裝](https://www.skills.sh/anthropics/knowledge-work-plugins/data-visualization) |
| **實用** | [`anthropics/knowledge-work-plugins`](https://github.com/anthropics/knowledge-work-plugins/blob/ac1fedc80c3113d3e2dee55b7c5a17ff887d0c25/data/skills/explore-data/SKILL.md)<br>Skill：explore-data<br>Anthropic · 官方工具 · Apache-2.0 | 檢視欄位、缺值、重複值與分佈，也能透過已連接的資料倉儲分析資料表。 | 拿到一份新資料、要先摸清品質的分析師與研究者。 | `npx skills add anthropics/knowledge-work-plugins --skill explore-data` | [約 6.4 千次安裝](https://www.skills.sh/anthropics/knowledge-work-plugins/explore-data) |

## 研究與學習

| 標籤 | 原作者 repo 與 Skill | 用途 | 適合誰 | 怎麼裝 | 熱度與來源 |
| --- | --- | --- | --- | --- | ---: |
| **實用** | [`HKUSTDial/Supervisor-Skills`](https://github.com/HKUSTDial/Supervisor-Skills/tree/364d96236dab51eacbeb45bcfb56ebd7e3938d5c/skills)<br>Skill：整個 repo（合集）<br>HKUST DIAL · CC BY-NC-SA 4.0（禁止商用） | 港科大團隊整理：idea 評估、深度文獻研究、科研繪圖、benchmark 論文模板、審稿回覆。 | 研究生與青年研究者，尤其是電腦科學與資料領域。 | `npx skills add HKUSTDial/Supervisor-Skills` | [GitHub 約 1.5 萬星](https://www.youtube.com/shorts/P0Q0P2cV9b8) |
| **實用** | [`ganzhi-black/humanities-thesis-skill`](https://github.com/ganzhi-black/humanities-thesis-skill/blob/9f9c97162e250df8d6c214b828bb973828a2a780/SKILL.md)<br>Skill：humanities-thesis<br>ganzhi-black · MIT | 選題、理論框架、文獻綜述、論文結構、摘要翻譯，附文本檢查規則與術語對照。 | 文學、歷史、社會學、傳播等人文社科的碩博生。 | `npx skills add ganzhi-black/humanities-thesis-skill --skill humanities-thesis` | [GitHub 約 1 千星](https://www.youtube.com/shorts/Lrp2x6rDgDE) |
| **特別** | [`atomicstrata/llm-wiki-compiler`](https://github.com/atomicstrata/llm-wiki-compiler/blob/7901066cfa3a790b518e690394c07e768f77045e/skills/llmwiki/SKILL.md)<br>Skill：llmwiki<br>atomicstrata · MIT | Karpathy 提的 LLM Wiki 做法：原始資料進、互相連結的 wiki 出，每句都能追回出處。 | 資料量大、要反覆查詢並引用出處的研究者與知識工作者。 | `npx skills add atomicstrata/llm-wiki-compiler --skill llmwiki` | [GitHub 約 2.3 千星](https://colaskill.com/zh/llmwiki/) |
| **特別** | [`janestreet/agent_skills`](https://github.com/janestreet/agent_skills/blob/45a7e47ad18b692e0df94df5619bc38b482f3d51/socratic-tutor/SKILL.md)<br>Skill：socratic-tutor<br>Jane Street · MIT | 先做程度診斷，建 0–5 級技能地圖，用追問、間隔複習與期末測驗把你教到真的會。 | 想真正學會一個主題、而不只是拿答案的自學者。 | `npx skills add janestreet/agent_skills --skill socratic-tutor` | [GitHub 約 1.9 萬星](https://colaskill.com/zh/socratic-tutor/) |

## 遊戲、3D 與 CAD

| 標籤 | 原作者 repo 與 Skill | 用途 | 適合誰 | 怎麼裝 | 熱度與來源 |
| --- | --- | --- | --- | --- | ---: |
| **實用** | [`gamedev-skills/awesome-gamedev-agent-skills`](https://github.com/gamedev-skills/awesome-gamedev-agent-skills/blob/22f5f356cd94e1d3f52266131f6a80813c1fcc35/router/SKILL.md)<br>Skill：router<br>gamedev-skills · Apache-2.0 | 先偵測引擎（Godot、Unity、pygame 等 12 種），再挑兩三個相關 Skill：移動、戰鬥、背包、存檔、發布。 | 用 Godot、Unity 等引擎做遊戲的獨立開發者與學生。 | `npx skills add gamedev-skills/awesome-gamedev-agent-skills --skill router` | [GitHub 約 1.6 萬星](https://www.youtube.com/shorts/GfthkxxR7h8) |
| **實用** | [`CoplayDev/unity-mcp`](https://github.com/CoplayDev/unity-mcp/blob/e73e87feeb53013995d9c63f0227fc70765daaf8/unity-mcp-skill/SKILL.md)<br>Skill：unity-mcp-orchestrator<br>Coplay · MIT | 透過 MCP 改場景、物件、腳本與資源、跑測試；Skill 教代理先讀編輯器狀態再動手。 | 已在用 Unity、想用對話加快場景與腳本工作的開發者。 | `先依 repo README 裝 Unity 套件與 MCP 伺服器，再執行 npx skills add CoplayDev/unity-mcp --skill unity-mcp-orchestrator` | [GitHub 約 1.7 萬星](https://colaskill.com/zh/unity-mcp-skill/) |
| **特別** | [`0x0funky/agent-sprite-forge`](https://github.com/0x0funky/agent-sprite-forge/blob/7c9266a681eb78b0061fe3a497274b4576acf71a/skills/generate2dsprite/SKILL.md)<br>Skill：generate2dsprite<br>0x0funky · MIT | 做角色、道具、圖示與特效的定稿圖、sprite sheet 與動畫；同 repo 還有地圖與影片轉 sprite。 | 做 2D 遊戲、缺美術資源的獨立開發者。 | `npx skills add 0x0funky/agent-sprite-forge --skill generate2dsprite` | [GitHub 約 6.8 千星](https://colaskill.com/zh/generate2dsprite/) |
| **特別** | [`gokayfem/shader-skills`](https://github.com/gokayfem/shader-skills/blob/6b5b79a60355a65126fede68501b22306bfc43be/skills/shader-art-coding/SKILL.md)<br>Skill：shader-art-coding<br>gokayfem · MIT | 附 GLSL 範例搜尋、打包與檢查工具，讓代理寫、除錯、最佳化程序化畫面。 | 做網頁特效、生成藝術或遊戲畫面的創意工程師。 | `npx skills add gokayfem/shader-skills --skill shader-art-coding` | [GitHub 約 1.2 千星](https://colaskill.com/zh/shader-art-coding/) |
| **特別** | [`Haruhi764/OmniCAD-Skill`](https://github.com/Haruhi764/OmniCAD-Skill/blob/f717b5b64c79ae8d09d4aa793aac70e9698e6696/SKILL.md)<br>Skill：omnicad-skill<br>Haruhi764 · MIT | 從審過的尺寸產出可編輯 DXF／DWG：建築、土木、機械軸與法蘭圖，並檢查尺寸與圖層。 | 需要產出或檢查 2D 工程圖的機械、建築與土木從業者。 | `npx skills add Haruhi764/OmniCAD-Skill --skill omnicad-skill` | [GitHub 500 星](https://colaskill.com/zh/omnicad-skill/) |

## 試用前先確認

1. 確認作者和準備使用的版本，連同腳本、附檔、依賴與引用資源一起閱讀。
2. 釐清要讀寫哪些檔案、會連哪些服務、是否需要帳號、金鑰或資料上傳。
3. 用虛構、公開或去識別資料試跑。限制權限，先驗收成果，再決定是否保存或部署。

本頁查核的是來源與公開說明。請對自己要使用的版本和執行環境完成安裝前檢查。[來源與權限檢查](trust-levels.md) · [完整選用流程](workflow.md) · [OWASP 第三方 Agent Skills 指引](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html#10-third-party-agent-skills)
