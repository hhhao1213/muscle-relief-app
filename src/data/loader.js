export function parseMuscles(raw) {
  const regions = []
  const blocks = raw.replace(/\r\n/g, '\n').split(/\n(?=#[^#])/)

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
  const blocks = raw.replace(/\r\n/g, '\n').split(/\n(?=#[^#])/)

  for (const block of blocks) {
    const trimmed = block.trim()
    if (!trimmed.startsWith('#') || trimmed.startsWith('##')) continue

    const muscleId = trimmed.split('\n')[0].replace(/^#+\s*/, '').trim()
    const items = []

    const itemBlocks = trimmed.split(/\n(?=##)/).slice(1)
    for (const iBlock of itemBlocks) {
      const iLines = iBlock.trim().split('\n')
      const header = iLines[0].replace(/^#+\s*/, '').trim()

      const typeMatch = header.match(/^\[(拉筋|按摩|檢測)\]\s*(.+)$/)
      if (!typeMatch) continue

      const typeMap = { '拉筋': 'stretch', '按摩': 'massage', '檢測': 'check' }
      const type = typeMap[typeMatch[1]]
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
