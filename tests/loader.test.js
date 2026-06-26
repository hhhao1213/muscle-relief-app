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
