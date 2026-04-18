export const VP = { x: 400, y: 220 }

export function lerp(a, b, t) {
  return a + (b - a) * t
}

export function cubePoly(cx, cy, sz) {
  const hw = sz / 2
  const frac = 0.30
  const above = cy < VP.y

  const FTL = { x: cx - hw, y: above ? cy : cy - sz }
  const FTR = { x: cx + hw, y: above ? cy : cy - sz }
  const FBL = { x: cx - hw, y: above ? cy + sz : cy }
  const FBR = { x: cx + hw, y: above ? cy + sz : cy }

  function rec(px, py) {
    return {
      x: lerp(px, VP.x, frac),
      y: lerp(py, VP.y, frac),
    }
  }

  const RTL = rec(FTR.x, FTR.y)
  const RBL = rec(FBR.x, FBR.y)
  const LTR = rec(FTL.x, FTL.y)
  const LBR = rec(FBL.x, FBL.y)

  const allY = [FTL.y, FTR.y, FBL.y, FBR.y, RTL.y, RBL.y, LTR.y, LBR.y]
  const minY = Math.min(...allY)
  const maxY = Math.max(...allY)

  return { FTL, FTR, FBL, FBR, RTL, RBL, LTR, LBR, above, minY, maxY }
}

export function faceColors(cx) {
  const isRight = cx > VP.x + 20
  return {
    front: { fill: '#dbeafe', stroke: '#1e40af' },
    top:   { fill: '#93c5fd', stroke: '#1e40af' },
    side:  { fill: isRight ? '#bbf7d0' : '#60a5fa', stroke: isRight ? '#166534' : '#1e40af' },
    bottom:{ fill: '#6ee7b7', stroke: '#065f46' },
    isRight,
  }
}

export function polyPoints(arr) {
  return arr.map(p => `${p.x},${p.y}`).join(' ')
}

export function hitTest(cubes, px, py) {
  for (let i = cubes.length - 1; i >= 0; i--) {
    const c = cubes[i]
    const hw = c.sz / 2
    if (px >= c.x - hw - 8 && px <= c.x + hw + 8 &&
        py >= c.y - c.sz - 8 && py <= c.y + c.sz + 8) {
      return c
    }
  }
  return null
}

export function snapToNeighbor(cubes, cx, cy, sz, excludeId) {
  const threshold = sz * 0.45
  let best = null
  let bestD = Infinity

  cubes.forEach(c => {
    if (c.id === excludeId) return
    const hw = sz / 2
    const chw = c.sz / 2
    const candidates = [
      { x: c.x - chw - hw, y: cy },
      { x: c.x + chw + hw, y: cy },
      { x: cx, y: c.y - c.sz - sz },
      { x: cx, y: c.y + c.sz },
      { x: c.x, y: c.y - c.sz },
      { x: c.x, y: c.y + sz },
    ]
    candidates.forEach(p => {
      const d = Math.hypot(p.x - cx, p.y - cy)
      if (d < threshold && d < bestD) {
        bestD = d
        best = p
      }
    })
  })

  return best || { x: cx, y: cy }
}
