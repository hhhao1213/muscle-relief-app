# Muscle Relief App — 設計規格

**日期**：2026-06-26  
**專案**：通識課期末專案 — 健身肌肉疼痛緩解網站

---

## 1. 專案目標

建立一個互動式網站，讓使用者在健身時快速查詢肌肉疼痛的緩解方式。使用者不需要知道肌肉名稱，只需在人體圖上點擊疼痛位置，即可找到對應的伸展動作和按摩手法。

---

## 2. 技術選型c:\Users\hao92\Downloads\Bougle,_Human_muscular_system,_posterior-ca.svg c:\Users\hao92\Downloads\Bougle,_Human_muscular_system,_anterior-ca.svg

| 項目 | 選擇 |
|------|------|
| 框架 | React（Vite） |
| 樣式 | CSS / Tailwind（實作時決定） |
| 資料管理 | Markdown 檔案（.md） |
| 部署 | 靜態網站，可放 GitHub Pages |

---

## 3. 使用者流程

**路徑 A：人體圖**
```
首頁（人體圖）
  │
  ▼ 點擊身體區域（hotspot 覆蓋層）
  │
  ├─ 人體圖高亮點擊區域
  ▼
選擇具體肌肉（Chip 按鈕）
  │  例：腿部 → [股四頭肌] [腿後腱] [小腿]
  ▼
顯示緩解卡片
  │  伸展卡片 × N + 按摩卡片 × N
  ▼
（使用者可返回重選）
```

**路徑 B：快速入口（人體圖正下方）**
```
快速入口區
  │  [健身族] [學生族]  ← 兩個分頁 Tab
  ▼ 選擇 Tab
  │
  ├─ 健身族：[胸肌] [肩膀] [腿部] [下背] [手臂] ...
  ├─ 學生族：[頸部] [肩膀] [下背] [手腕] [眼睛疲勞] ...
  ▼ 點選任一部位
  │
顯示緩解卡片（同路徑 A 的結果面板）
```

兩條路徑最終都進入同一個 ContentPanel，快速入口只是跳過人體圖直接選定肌肉群。

---

## 4. 人體圖設計

### SVG 來源
- **正面**：`public/images/Bougle,_Human_muscular_system,_anterior-ca.svg`
- **背面**：`public/images/Bougle,_Human_muscular_system,_posterior-ca.svg`
- 授權：CC BY-SA（需標註來源）

### 實作方式：Hotspot 覆蓋層
SVG 以 `<img>` 顯示，上層疊透明可點擊的 `<div>` 區塊（絕對定位，百分比座標）。點擊區域對應到第一層的身體區域（大區域），不需要對應到單一肌肉路徑。

### 正面 / 背面切換
頁面頂部提供切換按鈕，切換時更換 SVG 圖片與對應的 hotspot 定義。

### Hotspot 區域（正面，初始定義，可調整）

| 區域 ID | 中文名稱 | 大略位置 |
|---------|---------|---------|
| neck | 頸部 | 頭部下方中央 |
| shoulder-left / shoulder-right | 肩膀 | 兩側上方 |
| chest | 胸部 | 中央上段 |
| arm-left / arm-right | 手臂 | 兩側中段 |
| core | 核心／腹部 | 中央中段 |
| thigh-left / thigh-right | 大腿 | 兩側下段 |
| calf-left / calf-right | 小腿 | 兩側底部 |

---

## 5. 元件結構

```
src/
├── App.jsx                  ← 路由與整體狀態
├── components/
│   ├── BodyMap.jsx          ← SVG 圖 + hotspot 覆蓋層，管理正背面切換
│   ├── HotspotOverlay.jsx   ← 可點擊的透明區域層
│   ├── MuscleSelector.jsx   ← 第二層：顯示該區域的肌肉 chip 按鈕
│   ├── ContentPanel.jsx     ← 卡片列表容器
│   ├── StretchCard.jsx      ← 伸展動作卡片（圖片 + 說明）
│   ├── MassageCard.jsx      ← 按摩手法卡片（圖片 + 說明）
│   └── QuickAccess.jsx      ← 快速入口區（健身族 / 學生族 Tab）
├── data/
│   ├── muscles.md           ← 肌肉分類層級（你維護）
│   ├── content.md           ← 緩解內容（你維護）
│   ├── loader.js            ← 解析 muscles.md 與 content.md 的工具函式
│   ├── hotspots.js          ← hotspot 座標定義（正面 / 背面，百分比）
│   └── quickAccess.js       ← 快速入口分類定義（健身族 / 學生族）
└── assets/
    └── （SVG 若需 inline 匯入時放此處）
```

### MD 解析方式

Vite 支援以 `?raw` 匯入文字檔案：

```js
import musclesRaw from './muscles.md?raw'
import contentRaw from './content.md?raw'
```

`loader.js` 用正規表達式解析這兩個字串，轉為 JavaScript 物件，在應用程式啟動時執行一次。不需要任何額外套件。

---

## 6. 資料檔案格式

### `data/muscles.md` — 肌肉分類層級

```markdown
# 腿部
region: legs
svg-zones: thigh-left, thigh-right, calf-left, calf-right

## 股四頭肌
id: quadriceps

## 腿後腱
id: hamstrings

## 小腿
id: calves

# 胸部
region: chest
svg-zones: chest

## 胸大肌
id: pectoralis-major

## 前鋸肌
id: serratus-anterior
```

**說明**：
- `# 大區域` 對應 hotspot 的 region
- `svg-zones` 列出點擊哪些 hotspot 會觸發此區域
- `## 肌肉名稱` 為第二層選項，`id` 為程式內部識別碼

---

### `data/content.md` — 緩解內容

```markdown
# quadriceps

## [伸展] 站姿股四頭肌拉伸
image: stretches/quad-standing.jpg
單腳站立，將另一腳腳踝往臀部方向拉，膝蓋保持朝下，
維持 30 秒。感受大腿前側明顯伸展。

## [伸展] 跪姿弓箭步拉伸
image: stretches/quad-lunge.jpg
單膝跪地，前腳踩穩，重心緩慢前移直到感受到後腳大腿前側伸展，
維持 30 秒。

## [按摩] 滾筒放鬆大腿前側
image: massages/quad-roller.jpg
俯臥，將滾筒置於大腿前側，手肘撐地，身體緩慢前後移動，
找到痠痛點後停留 20-30 秒加壓。

# hamstrings

## [伸展] 坐姿前彎
image: stretches/hamstring-seated.jpg
雙腳伸直坐地，緩慢向前彎曲，手指盡量碰腳尖，
維持 30 秒。感受大腿後側伸展。
```

**說明**：
- `# muscle-id` 開頭一個肌肉區塊（id 對應 muscles.md 的 id）
- `## [伸展]` / `## [按摩]` 開頭一筆內容
- `image:` 後接圖片相對路徑（相對於 `public/images/`）
- 圖片下方為文字說明（支援多行）

---

## 7. 圖片管理

```
public/images/
├── body/
│   ├── Bougle,_Human_muscular_system,_anterior-ca.svg  ← 正面
│   └── Bougle,_Human_muscular_system,_posterior-ca.svg ← 背面
├── stretches/
│   ├── quad-standing.jpg
│   └── ...
└── massages/
    ├── quad-roller.jpg
    └── ...
```

圖片由使用者自行準備並放入對應資料夾，`content.md` 中以相對路徑引用。

---

## 8. RWD 版面設計

| 裝置 | 版面 |
|------|------|
| 桌機（≥768px） | 左欄：人體圖 + 快速入口區 / 右欄：Muscle Selector + 卡片 |
| 手機（<768px） | 上方人體圖（縮小）→ 快速入口區 → Muscle Selector → 卡片垂直堆疊 |

### 快速入口區內容定義

| Tab | 預設顯示部位 |
|-----|------------|
| 健身族 | 胸肌、肩膀、手臂、下背、股四頭肌、腿後腱、小腿 |
| 學生族 | 頸部、肩膀（斜方肌）、上背、下背、手腕 |

快速入口的部位清單可在 `data/quickAccess.js` 中維護，每個項目直接引用 `muscles.md` 的 muscle id。

---

## 9. 視覺風格

- **背景色**：待確認（A 米白暖色 / B 深森林綠 / C 淺灰藍），實作初期先以 C 淺灰藍為預設，容易抽換
- 伸展卡片：藍色左側邊框
- 按摩卡片：粉色左側邊框
- 選中的肌肉 chip 顯示強調色；未選中為灰色
- 字型：系統預設字型，中文優先 `"Noto Sans TC", sans-serif`

---

## 10. 版權標註

頁面底部需標註 SVG 來源：
> 人體圖來源：Bougé / Wikimedia Commons，授權 CC BY-SA

---

## 11. 不在範圍內

- 後端 / 資料庫
- 使用者帳號系統
- 影片嵌入（只有圖片）
- 3D 旋轉
- 管理介面（直接編輯 MD 檔案）
