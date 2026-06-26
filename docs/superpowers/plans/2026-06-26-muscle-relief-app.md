# Muscle Relief App Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 建立一個互動式健身肌肉疼痛緩解網站，使用者點擊人體圖上的疼痛位置後，即可查看對應的伸展動作和按摩手法卡片。

**Architecture:** Vite + React 靜態網站。人體 SVG 圖搭配透明 hotspot 覆蓋層處理點擊互動；肌肉分類與緩解內容存放於 `.md` 檔案，透過 `loader.js` 解析為 JS 物件供元件使用；所有狀態集中在 `App.jsx`，單向傳遞給子元件。

**Tech Stack:** Vite 5, React 18, plain CSS（CSS 變數管理主題色），Vitest（測試 loader.js），無後端

---

## 檔案結構總覽

```
muscle-relief-app/
├── public/
│   └── images/
│       ├── body/
│       │   ├── body-front.svg        ← 正面 SVG（從原始檔重新命名）
│       │   └── body-back.svg         ← 背面 SVG（從原始檔重新命名）
│       ├── stretches/                ← 使用者放伸展圖片
│       └── massages/                 ← 使用者放按摩圖片
├── src/
│   ├── main.jsx
│   ├── App.jsx                       ← 全域狀態 + 版面
│   ├── App.css                       ← 全域樣式 + CSS 變數
│   ├── components/
│   │   ├── BodyMap.jsx               ← SVG 圖 + 正背面切換按鈕
│   │   ├── HotspotOverlay.jsx        ← 透明可點擊區域層
│   │   ├── MuscleSelector.jsx        ← 第二層肌肉 chip 按鈕
│   │   ├── ContentPanel.jsx          ← 卡片容器（分 伸展 / 按摩 區塊）
│   │   ├── StretchCard.jsx           ← 伸展動作卡片
│   │   ├── MassageCard.jsx           ← 按摩手法卡片
│   │   └── QuickAccess.jsx           ← 快速入口（健身族 / 學生族 Tab）
│   └── data/
│       ├── muscles.md                ← 肌肉分類（使用者維護）
│       ├── content.md                ← 緩解內容（使用者維護）
│       ├── loader.js                 ← 解析兩個 MD 檔的工具函式
│       ├── hotspots.js               ← hotspot 座標（正面 / 背面）
│       └── quickAccess.js            ← 快速入口清單定義
├── tests/
│   └── loader.test.js
├── index.html
├── vite.config.js
└── package.json
```

---

## Task 1: 專案初始化

**Files:**
- Create: `package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`, `src/App.css`
- Move: SVG 檔案重新命名

- [ ] **Step 1: 初始化 Vite + React 專案**

在 `D:\vscode\other\muscle-relief-app` 目錄中執行：

```bash
npm create vite@latest . -- --template react
```

選擇 `React` → `JavaScript`（不是 TypeScript）。

- [ ] **Step 2: 安裝依賴**

```bash
npm install
```

- [ ] **Step 3: 安裝 Vitest**

```bash
npm install -D vitest @vitest/ui jsdom @testing-library/react
```

- [ ] **Step 4: 更新 vite.config.js 加入 test 設定**

```js
// vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
  },
})
```

- [ ] **Step 5: 建立資料夾結構**

```bash
mkdir -p src/components src/data tests
mkdir -p public/images/body public/images/stretches public/images/massages
```

- [ ] **Step 6: 移動並重新命名 SVG 檔案**

將現有的 SVG 從 `public/images/` 移動到 `public/images/body/` 並重新命名：

```bash
mv "public/images/Bougle,_Human_muscular_system,_anterior-ca.svg" "public/images/body/body-front.svg"
mv "public/images/Bougle,_Human_muscular_system,_posterior-ca.svg" "public/images/body/body-back.svg"
```

- [ ] **Step 7: 清空 Vite 預設範例檔案**

刪除 `src/assets/react.svg`、`public/vite.svg`、`src/App.css` 全部內容、`src/App.jsx` 全部內容（保留空殼，下一步填入）。

- [ ] **Step 8: 寫入 src/main.jsx**

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './App.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

- [ ] **Step 9: 確認 dev server 可以啟動**

```bash
npm run dev
```

Expected: 瀏覽器開啟 `http://localhost:5173`，顯示空白頁面（無錯誤）。

- [ ] **Step 10: Commit**

```bash
git init
git add .
git commit -m "feat: initialize Vite React project with folder structure"
```

---

## Task 2: 資料檔案 — muscles.md 與 content.md

**Files:**
- Create: `src/data/muscles.md`
- Create: `src/data/content.md`

- [ ] **Step 1: 建立 src/data/muscles.md**

```markdown
# 頸部
region: neck
svg-zones: neck

## 頸部肌群
id: neck-muscles

# 肩膀
region: shoulder
svg-zones: shoulder-left, shoulder-right

## 三角肌
id: deltoid

## 旋轉肌群
id: rotator-cuff

# 胸部
region: chest
svg-zones: chest

## 胸大肌
id: pectoralis-major

## 前鋸肌
id: serratus-anterior

# 手臂
region: arm
svg-zones: arm-left, arm-right

## 二頭肌
id: biceps

## 三頭肌
id: triceps

## 手腕
id: wrist

# 核心／腹部
region: core
svg-zones: core

## 腹直肌
id: rectus-abdominis

## 腹斜肌
id: obliques

# 上背
region: upper-back
svg-zones: upper-back

## 斜方肌
id: trapezius

## 菱形肌
id: rhomboids

# 下背
region: lower-back
svg-zones: lower-back

## 豎脊肌
id: erector-spinae

# 臀部
region: glute
svg-zones: glute

## 臀大肌
id: gluteus-maximus

## 梨狀肌
id: piriformis

# 腿部
region: legs
svg-zones: thigh-left, thigh-right, hamstring-left, hamstring-right, calf-left, calf-right

## 股四頭肌
id: quadriceps

## 腿後腱
id: hamstrings

## 小腿
id: calves
```

- [ ] **Step 2: 建立 src/data/content.md（初始範例內容）**

```markdown
# neck-muscles

## [伸展] 頸部側向拉伸
image: stretches/neck-side.jpg
頭部緩慢向右側傾斜，左手輕放在頭頂輔助，維持 20-30 秒。
換邊重複。感受頸部側面肌肉伸展。

## [伸展] 頸部前後拉伸
image: stretches/neck-forward.jpg
下巴緩慢靠近胸口，維持 20 秒感受頸後拉伸。
接著抬頭望向天花板，維持 10 秒。

## [按摩] 指壓頸後肌群
image: massages/neck-press.jpg
雙手拇指置於頸後兩側脊椎旁，以畫圓方式輕壓，由上往下移動。
每個點停留 5-10 秒，避免直接壓迫脊椎。

# deltoid

## [伸展] 三角肌水平內收拉伸
image: stretches/deltoid-cross.jpg
將一手臂水平橫越胸前，另一手從手肘處輔助向身體拉近，
維持 20-30 秒。感受肩膀後側延伸。

## [按摩] 滾筒放鬆肩部
image: massages/deltoid-roller.jpg
側躺，將滾筒置於肩膀下方，利用身體重量緩慢前後滾動，
找到緊繃點後停留 20 秒。

# trapezius

## [伸展] 斜方肌側拉
image: stretches/trap-side.jpg
頭部傾向一側，同時將對側手放在背後或向下延伸，
維持 30 秒，感受肩頸連接處拉伸。

## [伸展] 肩頸前傾拉伸
image: stretches/trap-forward.jpg
雙手在頭後交扣，低頭讓頭部重量自然向下拉伸，
維持 20-30 秒。

## [按摩] 肩頸捏揉放鬆
image: massages/trap-knead.jpg
用對側手的手指與拇指捏住斜方肌上緣，緩慢揉捏 1-2 分鐘。
可請他人協助以獲得更深層放鬆。

# pectoralis-major

## [伸展] 胸肌門框伸展
image: stretches/chest-doorway.jpg
雙手扶住門框兩側（與肩同高），身體緩慢向前傾，
感受胸口中央擴張，維持 30 秒。

## [伸展] 雙手背後十指交扣
image: stretches/chest-clasp.jpg
雙手在背後十指交扣，肩胛骨向內夾，挺胸，
維持 20-30 秒。

## [按摩] 指壓胸大肌
image: massages/chest-press.jpg
用手指在胸肌上找到緊繃點，維持輕壓 10-15 秒後釋放。
從鎖骨下方往外側系統性尋找。

# quadriceps

## [伸展] 站姿股四頭肌拉伸
image: stretches/quad-standing.jpg
單腳站立，將另一腳腳踝往臀部方向拉，膝蓋保持朝下，
維持 30 秒。感受大腿前側明顯伸展。可扶牆保持平衡。

## [伸展] 跪姿弓箭步拉伸
image: stretches/quad-lunge.jpg
單膝跪地，前腳踩穩，重心緩慢前移直到感受到後腳大腿前側伸展，
維持 30 秒。膝蓋不要超過腳尖。

## [按摩] 滾筒放鬆大腿前側
image: massages/quad-roller.jpg
俯臥，將滾筒置於大腿前側，手肘撐地，身體緩慢前後移動，
找到痠痛點後停留 20-30 秒加壓。

# hamstrings

## [伸展] 坐姿前彎
image: stretches/hamstring-seated.jpg
雙腳伸直坐地，緩慢向前彎曲，手指盡量碰腳尖，
維持 30 秒。感受大腿後側伸展。背部保持平直。

## [伸展] 仰臥單腳拉伸
image: stretches/hamstring-lying.jpg
仰臥，一腳抬起，雙手扶住大腿後側，緩慢將腿拉向胸口，
膝蓋可微彎，維持 30 秒。

## [按摩] 滾筒放鬆大腿後側
image: massages/hamstring-roller.jpg
坐在地上，將滾筒置於大腿後側，雙手撐地，
利用手臂力量讓大腿在滾筒上前後移動。

# calves

## [伸展] 牆壁小腿拉伸
image: stretches/calf-wall.jpg
面對牆壁站立，一腳向後踩，腳跟貼地，身體緩慢向前傾，
感受後腳小腿拉伸，維持 30 秒。

## [伸展] 階梯小腿下沉
image: stretches/calf-step.jpg
腳掌前半踩在台階邊緣，腳跟緩慢下沉至低於台階面，
維持 20-30 秒。

## [按摩] 滾筒放鬆小腿
image: massages/calf-roller.jpg
坐地，將滾筒置於小腿下，雙手撐地抬臀，
讓小腿在滾筒上前後移動，找到緊繃點後停留。

# erector-spinae

## [伸展] 貓牛式脊椎活動
image: stretches/back-cat-cow.jpg
四足跪姿，吸氣時背部下沉（牛式），吐氣時背部拱起（貓式），
各維持 3-5 秒，重複 10 次。

## [伸展] 仰臥抱膝
image: stretches/back-knees-to-chest.jpg
仰臥，雙膝抱向胸口，輕輕左右搖晃，維持 30 秒。
感受下背放鬆。

## [按摩] 滾筒放鬆下背
image: massages/back-roller.jpg
仰臥，將滾筒橫置於下背，雙手支撐頭部，
膝蓋彎曲讓身體緩慢上下移動，避免直接壓迫脊椎。
```

- [ ] **Step 3: Commit**

```bash
git add src/data/muscles.md src/data/content.md
git commit -m "feat: add muscles.md and content.md with initial data"
```

---

## Task 3: loader.js（含測試）

**Files:**
- Create: `src/data/loader.js`
- Create: `tests/loader.test.js`

- [ ] **Step 1: 寫測試 tests/loader.test.js**

```js
import { describe, it, expect } from 'vitest'
import { parseMuscles, parseContent } from '../src/data/loader.js'

describe('parseMuscles', () => {
  it('單一區域含多個肌肉', () => {
    const raw = `# 腿部
region: legs
svg-zones: thigh-left, thigh-right

## 股四頭肌
id: quadriceps

## 腿後腱
id: hamstrings`

    const result = parseMuscles(raw)
    expect(result).toHaveLength(1)
    expect(result[0].title).toBe('腿部')
    expect(result[0].id).toBe('legs')
    expect(result[0].zones).toEqual(['thigh-left', 'thigh-right'])
    expect(result[0].muscles).toHaveLength(2)
    expect(result[0].muscles[0]).toEqual({ title: '股四頭肌', id: 'quadriceps' })
    expect(result[0].muscles[1]).toEqual({ title: '腿後腱', id: 'hamstrings' })
  })

  it('多個區域', () => {
    const raw = `# 腿部
region: legs
svg-zones: thigh-left

## 股四頭肌
id: quadriceps

# 胸部
region: chest
svg-zones: chest

## 胸大肌
id: pectoralis-major`

    const result = parseMuscles(raw)
    expect(result).toHaveLength(2)
    expect(result[1].title).toBe('胸部')
    expect(result[1].id).toBe('chest')
    expect(result[1].muscles[0].id).toBe('pectoralis-major')
  })

  it('區域沒有肌肉時回傳空陣列', () => {
    const raw = `# 空區域
region: empty
svg-zones: none`

    const result = parseMuscles(raw)
    expect(result[0].muscles).toEqual([])
  })
})

describe('parseContent', () => {
  it('解析伸展與按摩兩種類型', () => {
    const raw = `# quadriceps

## [伸展] 站姿拉伸
image: stretches/quad.jpg
單腳站立，維持 30 秒。

## [按摩] 滾筒放鬆
image: massages/roller.jpg
俯臥，緩慢前後移動。`

    const result = parseContent(raw)
    expect(result['quadriceps']).toHaveLength(2)
    expect(result['quadriceps'][0]).toEqual({
      type: 'stretch',
      title: '站姿拉伸',
      image: 'stretches/quad.jpg',
      description: '單腳站立，維持 30 秒。',
    })
    expect(result['quadriceps'][1]).toEqual({
      type: 'massage',
      title: '滾筒放鬆',
      image: 'massages/roller.jpg',
      description: '俯臥，緩慢前後移動。',
    })
  })

  it('多個肌肉各自獨立', () => {
    const raw = `# quadriceps

## [伸展] 站姿拉伸
image: stretches/a.jpg
描述A。

# hamstrings

## [伸展] 坐姿前彎
image: stretches/b.jpg
描述B。`

    const result = parseContent(raw)
    expect(Object.keys(result)).toContain('quadriceps')
    expect(Object.keys(result)).toContain('hamstrings')
    expect(result['hamstrings'][0].title).toBe('坐姿前彎')
  })

  it('沒有 image 時 image 為空字串', () => {
    const raw = `# test-muscle

## [伸展] 無圖動作
僅有文字說明。`

    const result = parseContent(raw)
    expect(result['test-muscle'][0].image).toBe('')
    expect(result['test-muscle'][0].description).toBe('僅有文字說明。')
  })

  it('多行說明合併為單一字串', () => {
    const raw = `# test-muscle

## [按摩] 多行說明
image: massages/test.jpg
第一行說明。
第二行說明。`

    const result = parseContent(raw)
    expect(result['test-muscle'][0].description).toBe('第一行說明。\n第二行說明。')
  })
})
```

- [ ] **Step 2: 執行測試確認全部失敗**

```bash
npx vitest run tests/loader.test.js
```

Expected: 所有測試 FAIL（loader.js 尚未建立）。

- [ ] **Step 3: 建立 src/data/loader.js**

```js
export function parseMuscles(raw) {
  const regions = []
  // 用 \n# 分割各大區域（保留第一個 # 開頭的區塊）
  const blocks = raw.split(/\n(?=#[^#])/)

  for (const block of blocks) {
    const trimmed = block.trim()
    if (!trimmed.startsWith('#') || trimmed.startsWith('##')) continue

    const lines = trimmed.split('\n')
    const title = lines[0].replace(/^#+\s*/, '').trim()

    const regionMatch = trimmed.match(/^region:\s*(.+)$/m)
    const zonesMatch = trimmed.match(/^svg-zones:\s*(.+)$/m)

    const region = {
      title,
      id: regionMatch ? regionMatch[1].trim() : '',
      zones: zonesMatch
        ? zonesMatch[1].split(',').map((z) => z.trim())
        : [],
      muscles: [],
    }

    // 取得 ## 子區塊（肌肉）
    const muscleBlocks = trimmed.split(/\n(?=##)/).slice(1)
    for (const mBlock of muscleBlocks) {
      const mTitle = mBlock.split('\n')[0].replace(/^#+\s*/, '').trim()
      const idMatch = mBlock.match(/^id:\s*(.+)$/m)
      region.muscles.push({
        title: mTitle,
        id: idMatch ? idMatch[1].trim() : '',
      })
    }

    regions.push(region)
  }

  return regions
}

export function parseContent(raw) {
  const content = {}
  const blocks = raw.split(/\n(?=#[^#])/)

  for (const block of blocks) {
    const trimmed = block.trim()
    if (!trimmed.startsWith('#') || trimmed.startsWith('##')) continue

    const muscleId = trimmed.split('\n')[0].replace(/^#+\s*/, '').trim()
    const items = []

    const itemBlocks = trimmed.split(/\n(?=##)/).slice(1)
    for (const iBlock of itemBlocks) {
      const iLines = iBlock.trim().split('\n')
      const header = iLines[0].replace(/^#+\s*/, '').trim()

      const typeMatch = header.match(/^\[(伸展|按摩)\]\s*(.+)$/)
      if (!typeMatch) continue

      const type = typeMatch[1] === '伸展' ? 'stretch' : 'massage'
      const title = typeMatch[2].trim()

      const imageMatch = iBlock.match(/^image:\s*(.+)$/m)
      const image = imageMatch ? imageMatch[1].trim() : ''

      const descLines = iLines
        .slice(1)
        .filter((l) => !l.startsWith('image:'))
        .join('\n')
        .trim()

      items.push({ type, title, image, description: descLines })
    }

    content[muscleId] = items
  }

  return content
}
```

- [ ] **Step 4: 執行測試確認全部通過**

```bash
npx vitest run tests/loader.test.js
```

Expected: 全部 PASS。

- [ ] **Step 5: Commit**

```bash
git add src/data/loader.js tests/loader.test.js
git commit -m "feat: add loader.js with parseMuscles and parseContent, all tests pass"
```

---

## Task 4: hotspots.js + quickAccess.js

**Files:**
- Create: `src/data/hotspots.js`
- Create: `src/data/quickAccess.js`

- [ ] **Step 1: 建立 src/data/hotspots.js**

座標為百分比，相對於 SVG 容器的寬高。可在實作後進入瀏覽器用開發者工具微調數值。

```js
// 每個 hotspot：
// id        → 唯一識別碼
// regionId  → 對應 muscles.md 的 region id
// label     → hover tooltip 顯示文字
// top/left/width/height → 百分比字串

export const hotspots = {
  front: [
    { id: 'neck-f',          regionId: 'neck',        label: '頸部',    top: '13%', left: '38%', width: '24%', height: '5%'  },
    { id: 'shoulder-left-f', regionId: 'shoulder',    label: '左肩',    top: '19%', left: '15%', width: '20%', height: '10%' },
    { id: 'shoulder-right-f',regionId: 'shoulder',    label: '右肩',    top: '19%', left: '65%', width: '20%', height: '10%' },
    { id: 'chest-f',         regionId: 'chest',       label: '胸部',    top: '24%', left: '32%', width: '36%', height: '17%' },
    { id: 'arm-left-f',      regionId: 'arm',         label: '左臂',    top: '29%', left: '5%',  width: '18%', height: '26%' },
    { id: 'arm-right-f',     regionId: 'arm',         label: '右臂',    top: '29%', left: '77%', width: '18%', height: '26%' },
    { id: 'core-f',          regionId: 'core',        label: '核心',    top: '41%', left: '32%', width: '36%', height: '17%' },
    { id: 'thigh-left-f',    regionId: 'legs',        label: '左大腿',  top: '59%', left: '28%', width: '20%', height: '20%' },
    { id: 'thigh-right-f',   regionId: 'legs',        label: '右大腿',  top: '59%', left: '52%', width: '20%', height: '20%' },
    { id: 'calf-left-f',     regionId: 'legs',        label: '左小腿',  top: '79%', left: '29%', width: '18%', height: '14%' },
    { id: 'calf-right-f',    regionId: 'legs',        label: '右小腿',  top: '79%', left: '53%', width: '18%', height: '14%' },
  ],
  back: [
    { id: 'neck-b',           regionId: 'neck',        label: '頸部',    top: '13%', left: '38%', width: '24%', height: '5%'  },
    { id: 'shoulder-left-b',  regionId: 'shoulder',    label: '左肩',    top: '19%', left: '15%', width: '20%', height: '10%' },
    { id: 'shoulder-right-b', regionId: 'shoulder',    label: '右肩',    top: '19%', left: '65%', width: '20%', height: '10%' },
    { id: 'upper-back-b',     regionId: 'upper-back',  label: '上背',    top: '24%', left: '32%', width: '36%', height: '17%' },
    { id: 'arm-left-b',       regionId: 'arm',         label: '左臂',    top: '29%', left: '5%',  width: '18%', height: '26%' },
    { id: 'arm-right-b',      regionId: 'arm',         label: '右臂',    top: '29%', left: '77%', width: '18%', height: '26%' },
    { id: 'lower-back-b',     regionId: 'lower-back',  label: '下背',    top: '41%', left: '32%', width: '36%', height: '13%' },
    { id: 'glute-b',          regionId: 'glute',       label: '臀部',    top: '54%', left: '30%', width: '40%', height: '10%' },
    { id: 'hamstring-left-b', regionId: 'legs',        label: '左大腿後',top: '64%', left: '28%', width: '20%', height: '18%' },
    { id: 'hamstring-right-b',regionId: 'legs',        label: '右大腿後',top: '64%', left: '52%', width: '20%', height: '18%' },
    { id: 'calf-left-b',      regionId: 'legs',        label: '左小腿',  top: '82%', left: '29%', width: '18%', height: '12%' },
    { id: 'calf-right-b',     regionId: 'legs',        label: '右小腿',  top: '82%', left: '53%', width: '18%', height: '12%' },
  ],
}
```

- [ ] **Step 2: 建立 src/data/quickAccess.js**

```js
// 每個 tab 的 muscles 陣列引用 muscles.md 中的 muscle id
// 新增或移除部位：直接修改這裡的陣列即可

export const quickAccess = [
  {
    id: 'fitness',
    label: '健身族',
    muscles: [
      'pectoralis-major',
      'deltoid',
      'biceps',
      'triceps',
      'quadriceps',
      'hamstrings',
      'calves',
      'erector-spinae',
    ],
  },
  {
    id: 'student',
    label: '學生族',
    muscles: [
      'neck-muscles',
      'trapezius',
      'rhomboids',
      'erector-spinae',
      'wrist',
    ],
  },
]
```

- [ ] **Step 3: Commit**

```bash
git add src/data/hotspots.js src/data/quickAccess.js
git commit -m "feat: add hotspot coordinates and quick access definitions"
```

---

## Task 5: HotspotOverlay + BodyMap 元件

**Files:**
- Create: `src/components/HotspotOverlay.jsx`
- Create: `src/components/BodyMap.jsx`

- [ ] **Step 1: 建立 src/components/HotspotOverlay.jsx**

```jsx
import { hotspots } from '../data/hotspots.js'

export default function HotspotOverlay({ view, selectedRegion, onRegionClick }) {
  const spots = hotspots[view] ?? []

  return (
    <div className="hotspot-overlay">
      {spots.map((spot) => (
        <div
          key={spot.id}
          className={`hotspot ${selectedRegion === spot.regionId ? 'hotspot--active' : ''}`}
          style={{
            top: spot.top,
            left: spot.left,
            width: spot.width,
            height: spot.height,
          }}
          onClick={() => onRegionClick(spot.regionId)}
          title={spot.label}
          role="button"
          aria-label={spot.label}
        />
      ))}
    </div>
  )
}
```

- [ ] **Step 2: 建立 src/components/BodyMap.jsx**

```jsx
import HotspotOverlay from './HotspotOverlay.jsx'

export default function BodyMap({ view, onViewChange, selectedRegion, onRegionClick }) {
  return (
    <div className="body-map">
      <div className="view-toggle">
        <button
          className={`toggle-btn ${view === 'front' ? 'toggle-btn--active' : ''}`}
          onClick={() => onViewChange('front')}
        >
          正面
        </button>
        <button
          className={`toggle-btn ${view === 'back' ? 'toggle-btn--active' : ''}`}
          onClick={() => onViewChange('back')}
        >
          背面
        </button>
      </div>

      <div className="svg-wrapper">
        <img
          src={view === 'front' ? '/images/body/body-front.svg' : '/images/body/body-back.svg'}
          alt={view === 'front' ? '人體正面肌肉圖' : '人體背面肌肉圖'}
          className="body-svg"
          draggable={false}
        />
        <HotspotOverlay
          view={view}
          selectedRegion={selectedRegion}
          onRegionClick={onRegionClick}
        />
      </div>
    </div>
  )
}
```

- [ ] **Step 3: 在 App.jsx 暫時掛載 BodyMap 確認顯示**

```jsx
import { useState } from 'react'
import BodyMap from './components/BodyMap.jsx'

export default function App() {
  const [view, setView] = useState('front')
  const [selectedRegion, setSelectedRegion] = useState(null)

  return (
    <div style={{ padding: 24 }}>
      <BodyMap
        view={view}
        onViewChange={setView}
        selectedRegion={selectedRegion}
        onRegionClick={setSelectedRegion}
      />
      <p>選中區域：{selectedRegion ?? '無'}</p>
    </div>
  )
}
```

- [ ] **Step 4: 執行 npm run dev，確認 SVG 圖片顯示，點擊後 selectedRegion 文字更新**

```bash
npm run dev
```

Expected: 人體圖顯示、正背面按鈕切換正常、點擊身體不同部位後頁面下方文字更新。若 hotspot 位置不對，調整 `hotspots.js` 中的百分比數值。

- [ ] **Step 5: Commit**

```bash
git add src/components/HotspotOverlay.jsx src/components/BodyMap.jsx src/App.jsx
git commit -m "feat: add BodyMap and HotspotOverlay with clickable regions"
```

---

## Task 6: MuscleSelector 元件

**Files:**
- Create: `src/components/MuscleSelector.jsx`

- [ ] **Step 1: 建立 src/components/MuscleSelector.jsx**

```jsx
export default function MuscleSelector({ regions, selectedRegion, selectedMuscle, onMuscleSelect }) {
  if (!selectedRegion) return null

  const region = regions.find((r) => r.id === selectedRegion)
  if (!region || region.muscles.length === 0) return null

  return (
    <div className="muscle-selector">
      <h3 className="muscle-selector__title">{region.title}</h3>
      <div className="muscle-chips">
        {region.muscles.map((muscle) => (
          <button
            key={muscle.id}
            className={`chip ${selectedMuscle === muscle.id ? 'chip--active' : ''}`}
            onClick={() => onMuscleSelect(muscle.id)}
          >
            {muscle.title}
          </button>
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: 更新 App.jsx 加入 MuscleSelector**

```jsx
import { useState } from 'react'
import { parseMuscles, parseContent } from './data/loader.js'
import musclesRaw from './data/muscles.md?raw'
import contentRaw from './data/content.md?raw'
import BodyMap from './components/BodyMap.jsx'
import MuscleSelector from './components/MuscleSelector.jsx'

const regions = parseMuscles(musclesRaw)
const content = parseContent(contentRaw)

export default function App() {
  const [view, setView] = useState('front')
  const [selectedRegion, setSelectedRegion] = useState(null)
  const [selectedMuscle, setSelectedMuscle] = useState(null)

  function handleRegionClick(regionId) {
    setSelectedRegion(regionId)
    setSelectedMuscle(null) // 換區域時清除已選肌肉
  }

  return (
    <div style={{ padding: 24 }}>
      <BodyMap
        view={view}
        onViewChange={setView}
        selectedRegion={selectedRegion}
        onRegionClick={handleRegionClick}
      />
      <MuscleSelector
        regions={regions}
        selectedRegion={selectedRegion}
        selectedMuscle={selectedMuscle}
        onMuscleSelect={setSelectedMuscle}
      />
      <p>選中肌肉：{selectedMuscle ?? '無'}</p>
    </div>
  )
}
```

- [ ] **Step 3: 確認點擊人體圖 → 出現 chip → 點 chip → 文字更新**

```bash
npm run dev
```

Expected: 點擊腿部區域 → 顯示「股四頭肌、腿後腱、小腿」chip → 點任一 chip → 下方文字更新。

- [ ] **Step 4: Commit**

```bash
git add src/components/MuscleSelector.jsx src/App.jsx
git commit -m "feat: add MuscleSelector with muscle chip buttons"
```

---

## Task 7: StretchCard + MassageCard + ContentPanel

**Files:**
- Create: `src/components/StretchCard.jsx`
- Create: `src/components/MassageCard.jsx`
- Create: `src/components/ContentPanel.jsx`

- [ ] **Step 1: 建立 src/components/StretchCard.jsx**

```jsx
export default function StretchCard({ item }) {
  return (
    <div className="card card--stretch">
      {item.image && (
        <img
          src={`/images/${item.image}`}
          alt={item.title}
          className="card__image"
          onError={(e) => { e.currentTarget.style.display = 'none' }}
        />
      )}
      <div className="card__body">
        <span className="card__badge card__badge--stretch">伸展</span>
        <h4 className="card__title">{item.title}</h4>
        <p className="card__desc">{item.description}</p>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: 建立 src/components/MassageCard.jsx**

```jsx
export default function MassageCard({ item }) {
  return (
    <div className="card card--massage">
      {item.image && (
        <img
          src={`/images/${item.image}`}
          alt={item.title}
          className="card__image"
          onError={(e) => { e.currentTarget.style.display = 'none' }}
        />
      )}
      <div className="card__body">
        <span className="card__badge card__badge--massage">按摩</span>
        <h4 className="card__title">{item.title}</h4>
        <p className="card__desc">{item.description}</p>
      </div>
    </div>
  )
}
```

- [ ] **Step 3: 建立 src/components/ContentPanel.jsx**

```jsx
import StretchCard from './StretchCard.jsx'
import MassageCard from './MassageCard.jsx'

export default function ContentPanel({ content, selectedMuscle }) {
  if (!selectedMuscle) return null

  const items = content[selectedMuscle] ?? []

  if (items.length === 0) {
    return (
      <div className="content-panel">
        <p className="content-panel__empty">此部位尚未新增緩解方式，請在 content.md 中補充。</p>
      </div>
    )
  }

  const stretches = items.filter((i) => i.type === 'stretch')
  const massages = items.filter((i) => i.type === 'massage')

  return (
    <div className="content-panel">
      {stretches.length > 0 && (
        <section className="content-section">
          <h3 className="content-section__title">伸展動作</h3>
          <div className="cards-grid">
            {stretches.map((item, idx) => (
              <StretchCard key={idx} item={item} />
            ))}
          </div>
        </section>
      )}
      {massages.length > 0 && (
        <section className="content-section">
          <h3 className="content-section__title">按摩手法</h3>
          <div className="cards-grid">
            {massages.map((item, idx) => (
              <MassageCard key={idx} item={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
```

- [ ] **Step 4: 更新 App.jsx 加入 ContentPanel**

在 App.jsx 的 return 中加入：

```jsx
import ContentPanel from './components/ContentPanel.jsx'

// ... 在 MuscleSelector 下方加入：
<ContentPanel content={content} selectedMuscle={selectedMuscle} />
```

- [ ] **Step 5: 確認完整流程可運作**

```bash
npm run dev
```

Expected: 點擊人體圖 → 選肌肉 → 出現伸展和按摩卡片（圖片因尚未放入 public/images/ 會顯示空白，onError 會隱藏 img 元素，不影響文字）。

- [ ] **Step 6: Commit**

```bash
git add src/components/StretchCard.jsx src/components/MassageCard.jsx src/components/ContentPanel.jsx src/App.jsx
git commit -m "feat: add StretchCard, MassageCard, ContentPanel"
```

---

## Task 8: QuickAccess 元件

**Files:**
- Create: `src/components/QuickAccess.jsx`

- [ ] **Step 1: 建立 src/components/QuickAccess.jsx**

```jsx
import { useState } from 'react'
import { quickAccess } from '../data/quickAccess.js'

export default function QuickAccess({ regions, onMuscleSelect }) {
  const [activeTab, setActiveTab] = useState(quickAccess[0].id)

  const currentTab = quickAccess.find((t) => t.id === activeTab)

  // 建立 muscle id → title 的對照表
  const muscleMap = {}
  for (const region of regions) {
    for (const muscle of region.muscles) {
      muscleMap[muscle.id] = muscle.title
    }
  }

  return (
    <div className="quick-access">
      <h3 className="quick-access__title">快速查詢</h3>
      <div className="quick-access__tabs">
        {quickAccess.map((tab) => (
          <button
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? 'tab-btn--active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="quick-access__chips">
        {currentTab.muscles.map((muscleId) => (
          <button
            key={muscleId}
            className="chip"
            onClick={() => onMuscleSelect(muscleId)}
          >
            {muscleMap[muscleId] ?? muscleId}
          </button>
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: 更新 App.jsx 加入 QuickAccess**

```jsx
import QuickAccess from './components/QuickAccess.jsx'

// handleRegionClick 已有，加入 handleMuscleSelect（快速入口直接選肌肉）
function handleQuickMuscleSelect(muscleId) {
  setSelectedMuscle(muscleId)
  setSelectedRegion(null) // 快速入口不高亮人體圖區域
}

// return 中在 BodyMap 下方加入：
<QuickAccess regions={regions} onMuscleSelect={handleQuickMuscleSelect} />
```

- [ ] **Step 3: 確認快速入口 Tab 切換正常，點擊後 ContentPanel 顯示對應內容**

```bash
npm run dev
```

Expected: 快速入口顯示健身族 / 學生族兩個 Tab，點選任一部位後 ContentPanel 出現對應卡片。

- [ ] **Step 4: Commit**

```bash
git add src/components/QuickAccess.jsx src/App.jsx
git commit -m "feat: add QuickAccess component with fitness/student tabs"
```

---

## Task 9: App.jsx 完整版面 + RWD 佈局

**Files:**
- Modify: `src/App.jsx`（最終版）

- [ ] **Step 1: 完整改寫 src/App.jsx**

```jsx
import { useState } from 'react'
import { parseMuscles, parseContent } from './data/loader.js'
import musclesRaw from './data/muscles.md?raw'
import contentRaw from './data/content.md?raw'
import BodyMap from './components/BodyMap.jsx'
import MuscleSelector from './components/MuscleSelector.jsx'
import ContentPanel from './components/ContentPanel.jsx'
import QuickAccess from './components/QuickAccess.jsx'

const regions = parseMuscles(musclesRaw)
const content = parseContent(contentRaw)

export default function App() {
  const [view, setView] = useState('front')
  const [selectedRegion, setSelectedRegion] = useState(null)
  const [selectedMuscle, setSelectedMuscle] = useState(null)

  function handleRegionClick(regionId) {
    setSelectedRegion(regionId)
    setSelectedMuscle(null)
  }

  function handleMuscleSelect(muscleId) {
    setSelectedMuscle(muscleId)
  }

  function handleQuickMuscleSelect(muscleId) {
    setSelectedMuscle(muscleId)
    setSelectedRegion(null)
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1 className="app-title">💪 MuscleRelief</h1>
        <p className="app-subtitle">點擊疼痛位置，找到緩解方式</p>
      </header>

      <main className="app-main">
        {/* 左欄：人體圖 + 快速入口 */}
        <div className="left-panel">
          <BodyMap
            view={view}
            onViewChange={setView}
            selectedRegion={selectedRegion}
            onRegionClick={handleRegionClick}
          />
          <QuickAccess
            regions={regions}
            onMuscleSelect={handleQuickMuscleSelect}
          />
        </div>

        {/* 右欄：肌肉選擇 + 內容卡片 */}
        <div className="right-panel">
          <MuscleSelector
            regions={regions}
            selectedRegion={selectedRegion}
            selectedMuscle={selectedMuscle}
            onMuscleSelect={handleMuscleSelect}
          />
          <ContentPanel
            content={content}
            selectedMuscle={selectedMuscle}
          />
          {!selectedMuscle && (
            <div className="placeholder-hint">
              <p>點擊左側人體圖或使用快速查詢選擇部位</p>
            </div>
          )}
        </div>
      </main>

      <footer className="app-footer">
        <p>人體圖來源：Bougé / <a href="https://commons.wikimedia.org" target="_blank" rel="noreferrer">Wikimedia Commons</a>，授權 CC BY-SA</p>
      </footer>
    </div>
  )
}
```

- [ ] **Step 2: Commit**

```bash
git add src/App.jsx
git commit -m "feat: complete App layout with left/right panel structure"
```

---

## Task 10: CSS 全域樣式 + 響應式設計

**Files:**
- Modify: `src/App.css`（完整樣式）

- [ ] **Step 1: 完整改寫 src/App.css**

```css
/* ── CSS 變數（主題色，修改這裡即可換色） ── */
:root {
  --bg:          #f1f5f9;
  --surface:     #ffffff;
  --surface-2:   #e2e8f0;
  --primary:     #3b82f6;
  --primary-dim: #dbeafe;
  --accent:      #ec4899;
  --accent-dim:  #fce7f3;
  --text:        #1e293b;
  --text-muted:  #64748b;
  --radius:      10px;
  --shadow:      0 1px 4px rgba(0,0,0,0.08);
}

* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  background: var(--bg);
  color: var(--text);
  font-family: "Noto Sans TC", "PingFang TC", sans-serif;
  font-size: 15px;
  line-height: 1.6;
}

/* ── App 整體 ── */
.app { min-height: 100vh; display: flex; flex-direction: column; }

.app-header {
  background: var(--surface);
  border-bottom: 1px solid var(--surface-2);
  padding: 16px 24px;
}
.app-title   { font-size: 22px; font-weight: 700; color: var(--primary); }
.app-subtitle{ font-size: 13px; color: var(--text-muted); }

.app-main {
  flex: 1;
  display: flex;
  gap: 24px;
  padding: 24px;
  align-items: flex-start;
}

.left-panel  { flex: 0 0 42%; display: flex; flex-direction: column; gap: 16px; }
.right-panel { flex: 1; display: flex; flex-direction: column; gap: 16px; min-height: 200px; }

.app-footer {
  background: var(--surface);
  border-top: 1px solid var(--surface-2);
  padding: 12px 24px;
  font-size: 12px;
  color: var(--text-muted);
  text-align: center;
}
.app-footer a { color: var(--primary); }

/* ── BodyMap ── */
.body-map { background: var(--surface); border-radius: var(--radius); padding: 16px; box-shadow: var(--shadow); }

.view-toggle { display: flex; gap: 8px; margin-bottom: 12px; }

.toggle-btn {
  flex: 1;
  padding: 6px 0;
  border: 1px solid var(--surface-2);
  border-radius: 6px;
  background: var(--surface);
  color: var(--text-muted);
  cursor: pointer;
  font-size: 14px;
  transition: all 0.15s;
}
.toggle-btn--active {
  background: var(--primary);
  color: #fff;
  border-color: var(--primary);
}

.svg-wrapper {
  position: relative;
  width: 100%;
}
.body-svg {
  display: block;
  width: 100%;
  height: auto;
  pointer-events: none;
  user-select: none;
}

/* ── Hotspot ── */
.hotspot-overlay {
  position: absolute;
  inset: 0;
}
.hotspot {
  position: absolute;
  border-radius: 6px;
  background: transparent;
  border: 2px solid transparent;
  cursor: pointer;
  transition: background 0.15s, border-color 0.15s;
}
.hotspot:hover {
  background: rgba(59, 130, 246, 0.15);
  border-color: rgba(59, 130, 246, 0.4);
}
.hotspot--active {
  background: rgba(59, 130, 246, 0.2);
  border-color: var(--primary);
}

/* ── MuscleSelector ── */
.muscle-selector {
  background: var(--surface);
  border-radius: var(--radius);
  padding: 16px;
  box-shadow: var(--shadow);
}
.muscle-selector__title { font-size: 15px; font-weight: 600; margin-bottom: 10px; }
.muscle-chips { display: flex; flex-wrap: wrap; gap: 8px; }

/* ── QuickAccess ── */
.quick-access {
  background: var(--surface);
  border-radius: var(--radius);
  padding: 16px;
  box-shadow: var(--shadow);
}
.quick-access__title { font-size: 15px; font-weight: 600; margin-bottom: 10px; }
.quick-access__tabs  { display: flex; gap: 8px; margin-bottom: 10px; }
.quick-access__chips { display: flex; flex-wrap: wrap; gap: 8px; }

.tab-btn {
  padding: 5px 16px;
  border-radius: 20px;
  border: 1px solid var(--surface-2);
  background: var(--surface);
  color: var(--text-muted);
  cursor: pointer;
  font-size: 13px;
  transition: all 0.15s;
}
.tab-btn--active {
  background: var(--primary);
  color: #fff;
  border-color: var(--primary);
}

/* ── Chips ── */
.chip {
  padding: 5px 14px;
  border-radius: 20px;
  border: 1px solid var(--surface-2);
  background: var(--surface);
  color: var(--text);
  cursor: pointer;
  font-size: 13px;
  transition: all 0.15s;
}
.chip:hover    { border-color: var(--primary); color: var(--primary); }
.chip--active  { background: var(--primary-dim); border-color: var(--primary); color: var(--primary); font-weight: 600; }

/* ── ContentPanel ── */
.content-panel   { display: flex; flex-direction: column; gap: 20px; }
.content-section__title { font-size: 14px; font-weight: 600; color: var(--text-muted); margin-bottom: 10px; text-transform: uppercase; letter-spacing: 0.05em; }
.cards-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 12px; }
.content-panel__empty { color: var(--text-muted); font-size: 13px; padding: 24px 0; }

/* ── Cards ── */
.card {
  background: var(--surface);
  border-radius: var(--radius);
  overflow: hidden;
  box-shadow: var(--shadow);
  display: flex;
  flex-direction: column;
}
.card--stretch { border-left: 3px solid var(--primary); }
.card--massage { border-left: 3px solid var(--accent); }

.card__image {
  width: 100%;
  height: 140px;
  object-fit: cover;
  background: var(--surface-2);
  display: block;
}
.card__body  { padding: 12px; display: flex; flex-direction: column; gap: 6px; }
.card__badge {
  display: inline-block;
  font-size: 11px;
  font-weight: 600;
  padding: 2px 8px;
  border-radius: 10px;
  width: fit-content;
}
.card__badge--stretch { background: var(--primary-dim); color: var(--primary); }
.card__badge--massage { background: var(--accent-dim); color: var(--accent); }
.card__title { font-size: 14px; font-weight: 600; }
.card__desc  { font-size: 13px; color: var(--text-muted); white-space: pre-line; }

/* ── Placeholder hint ── */
.placeholder-hint {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 160px;
  color: var(--text-muted);
  font-size: 14px;
  background: var(--surface);
  border-radius: var(--radius);
  border: 2px dashed var(--surface-2);
}

/* ── RWD：手機版 ── */
@media (max-width: 768px) {
  .app-main {
    flex-direction: column;
    padding: 16px;
    gap: 16px;
  }
  .left-panel  { flex: none; width: 100%; }
  .right-panel { width: 100%; }
  .cards-grid  { grid-template-columns: 1fr; }
}
```

- [ ] **Step 2: 執行 npm run dev，全面檢查桌機和手機版面**

```bash
npm run dev
```

Expected：
- 桌機：左側人體圖 + 快速入口、右側肌肉 chip + 卡片
- 手機（瀏覽器縮到 < 768px 寬）：上下堆疊
- 點擊流程完整可用：人體圖 → chip → 卡片 ✓；快速入口 tab → chip → 卡片 ✓

- [ ] **Step 3: 執行測試確認無破壞**

```bash
npx vitest run
```

Expected: 全部 PASS。

- [ ] **Step 4: Final commit**

```bash
git add src/App.css
git commit -m "feat: add complete responsive CSS with light slate theme"
```

---

## 完成後驗收清單

- [ ] 點擊人體圖正面 → 肌肉 chip 出現 → 點 chip → 卡片顯示
- [ ] 切換背面 → hotspot 換成背面定義 → 流程同上
- [ ] 快速入口健身族 / 學生族 Tab 切換正常
- [ ] 快速入口直接點部位 → 卡片顯示（不高亮人體圖）
- [ ] 手機版（< 768px）版面正確堆疊
- [ ] 圖片不存在時卡片文字正常顯示（圖片欄位隱藏）
- [ ] 頁面底部有版權標註
- [ ] `npx vitest run` 全部 PASS

## 後續可自行新增的內容

- `src/data/muscles.md`：新增肌肉群（照格式補 `## 名稱` + `id:`）
- `src/data/content.md`：補充伸展與按摩內容（照格式補 `## [伸展]` 或 `## [按摩]`）
- `public/images/stretches/` 和 `public/images/massages/`：放入圖片
- `src/data/quickAccess.js`：調整健身族 / 學生族的部位清單
- `src/data/hotspots.js`：微調 hotspot 點擊位置的百分比數值
- `src/App.css` 中的 `:root` 變數：更換整體主題色
