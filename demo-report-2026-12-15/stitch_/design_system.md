---
name: "巷口烘豆所 — 清爽通透編輯風"
description: "為巷口烘豆所打造的清爽、通透、帶有詩意留白的一頁式設計系統。"
---

## Overview

巷口烘豆所面向住在店附近、25 歲以上在家或辦公室自己沖咖啡的上班族。整體設計採取極簡編輯誌（Editorial Minimalism）風格：近白底色與大量留白營造「清爽」呼吸感，照片覆蓋清晨般的淡白霧呈現「通透」光感，直書細黑體與寬字距帶來「有詩意」的閱讀節奏；按鈕與下單步驟則維持直白清楚的橫書，確保手機與電腦皆能一眼看見並點擊「加 LINE 訂豆」。

## Colors

本系統嚴格依循需求單第 5 段指定的色彩：近白底 `#fbfcfa`、深灰綠字 `#2f3a36`、淡灰綠分隔線 `#dfe6e1`、灰綠主按鈕 `#5a7a69` 配純白文字 `#ffffff`，以及第 4 區加 LINE 下單專用的淡灰綠底帶 `#eef2ef`。不使用暖棕色或任何不在規範內的色彩。

```yaml
colors:
  primary: "#5a7a69"
  on-primary: "#ffffff"
  primary-hover: "#466555"
  surface: "#fbfcfa"
  on-surface: "#2f3a36"
  surface-container: "#eef2ef"
  on-surface-variant: "#52605b"
  outline: "#dfe6e1"
  watermark: "#d3ddd7"
```

## Typography

標題採用 Google Fonts 的 `Noto Sans TC` 細體（300）搭配寬字距與直書排版（`writing-mode: vertical-rl`），讓詩意短句有呼吸的停頓；內文與操作按鈕則採用一般粗細（400 / 500）的 `Noto Sans TC` 橫書，確保手機與桌機的可讀性。

```yaml
typography:
  display-lg:
    fontFamily: "Noto Sans TC"
    fontSize: 40px
    fontWeight: 300
    lineHeight: 56px
    letterSpacing: 6px
  display-lg-mobile:
    fontFamily: "Noto Sans TC"
    fontSize: 28px
    fontWeight: 300
    lineHeight: 40px
    letterSpacing: 4px
  headline-md:
    fontFamily: "Noto Sans TC"
    fontSize: 24px
    fontWeight: 300
    lineHeight: 36px
    letterSpacing: 3px
  body-lg:
    fontFamily: "Noto Sans TC"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0.5px
  body-md:
    fontFamily: "Noto Sans TC"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 26px
    letterSpacing: 0.3px
  label-lg:
    fontFamily: "Noto Sans TC"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 1px
  label-sm:
    fontFamily: "Noto Sans TC"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.5px
  numeral-display:
    fontFamily: "Noto Sans TC"
    fontSize: 112px
    fontWeight: 300
    lineHeight: 112px
    letterSpacing: 0px
  numeral-display-mobile:
    fontFamily: "Noto Sans TC"
    fontSize: 32px
    fontWeight: 300
    lineHeight: 36px
    letterSpacing: 0px
```

## Layout & Spacing

採用 12 欄流體網格搭配最大寬度 `1200px` 容器與大量留白。桌機版第一屏右側約 60% 擺放帶有淡白霧的烘豆照片，左側留白放直書主標與下方橫書按鈕；手機版第一屏上半部為陽光咖啡照片，下半部右側直書主標、左側橫書說明與按鈕，確保無需捲動即可看見「加 LINE 訂豆」按鈕。所有區段皆不可產生水平捲動。

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section-sm: 64px
  section-lg: 112px
  page-margin: 24px
```

## Elevation & Depth

採用扁平化與微弱色階分層（Tonal Layers），不使用陰影或玻璃擬態模糊，僅以 `#fbfcfa` 近白底與 `#eef2ef` 淡灰綠底帶、以及 `#dfe6e1` 細分隔線區隔區塊。照片上疊加半透明近白霧層（`bg-surface/35` 至 `bg-surface/45`），呈現清晨通透感。

## Shapes

克制俐落的微圓角語彙，照片保持直切邊緣（`0px`）以維持雜誌跨頁感，主要行動按鈕採用微圓角（`4px`）呈現沉穩手作溫度。

```yaml
rounded:
  none: 0px
  sm: 2px
  DEFAULT: 4px
  md: 6px
  full: 9999px
```

## Motion & Micro-interaction

過渡輕柔克制，僅在按鈕懸停時於 150ms 內改變背景色，不作多餘動畫或循環特效。

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
```

## Voice & Content Strategy

- **語氣**：詩意、畫面感、短句有節奏，用於標題與情境說明；按鈕與下單指引則直白明確。
- **內容來源**：所有文案僅取自需求單第 2 段，不自行編造價格、產區或故事；尚未提供的資訊（如回覆速度、付款與取貨方式、LINE 連結）明確標示「【待提供】」。
- **禁忌**：不將圖庫照片寫成「我們的烘豆機」或「我們店裡」；不額外增設品項價格表區塊。

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
