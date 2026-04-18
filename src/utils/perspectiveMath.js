function lerp(a, b, t) {
  return a + (b - a) * t
}

export function compute1pt(box, vp) {
  const { x, y, w, h, depth } = box
  const t = depth / 300

  const TL = { x,     y     }
  const TR = { x:x+w, y     }
  const BL = { x,     y:y+h }
  const BR = { x:x+w, y:y+h }

  return {
    TL, TR, BL, BR,
    TLb: { x:lerp(x,   vp.x, t), y:lerp(y,   vp.y, t) },
    TRb: { x:lerp(x+w, vp.x, t), y:lerp(y,   vp.y, t) },
    BLb: { x:lerp(x,   vp.x, t), y:lerp(y+h, vp.y, t) },
    BRb: { x:lerp(x+w, vp.x, t), y:lerp(y+h, vp.y, t) },
  }
}

// 2D line intersection: (p + s*d1) ∩ (q + u*d2), returns intersection point
function lineIntersect(p, d1, q, d2) {
  const denom = d1.x * d2.y - d1.y * d2.x
  if (Math.abs(denom) < 0.0001) return { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 }
  const t = ((q.x - p.x) * d2.y - (q.y - p.y) * d2.x) / denom
  return { x: p.x + t * d1.x, y: p.y + t * d1.y }
}

export function compute2pt(box, vpL, vpR) {
  const { x, y, w, h } = box
  const cx = x + w / 2

  // Front edge: the single vertical edge closest to the viewer
  const FC_top = { x: cx, y     }
  const FC_bot = { x: cx, y: y+h }

  // Width factor: how far along each VP ray the box extends laterally.
  // Based on box.w relative to the VP distance so the box looks proportional.
  const distL = Math.hypot(cx - vpL.x, FC_top.y - vpL.y) || 1
  const distR = Math.hypot(cx - vpR.x, FC_top.y - vpR.y) || 1
  const tL = Math.min(0.80, (w * 0.5) / distL)
  const tR = Math.min(0.80, (w * 0.5) / distR)

  // Left-face near corners: on rays FC_top/FC_bot → vpL
  const L_top = { x: lerp(cx, vpL.x, tL), y: lerp(y,   vpL.y, tL) }
  const L_bot = { x: lerp(cx, vpL.x, tL), y: lerp(y+h, vpL.y, tL) }

  // Right-face near corners: on rays FC_top/FC_bot → vpR
  const R_top = { x: lerp(cx, vpR.x, tR), y: lerp(y,   vpR.y, tR) }
  const R_bot = { x: lerp(cx, vpR.x, tR), y: lerp(y+h, vpR.y, tR) }

  // True back corners = intersection of (L_top → vpR) ∩ (R_top → vpL)
  const B_top = lineIntersect(
    L_top, { x: vpR.x - L_top.x, y: vpR.y - L_top.y },
    R_top, { x: vpL.x - R_top.x, y: vpL.y - R_top.y },
  )
  const B_bot = lineIntersect(
    L_bot, { x: vpR.x - L_bot.x, y: vpR.y - L_bot.y },
    R_bot, { x: vpL.x - R_bot.x, y: vpL.y - R_bot.y },
  )

  return {
    // Re-use the 8-point slot names BoxFaces/DragHandles expect
    TL: L_top, TR: R_top,
    BL: L_bot, BR: R_bot,
    TLb: B_top, TRb: B_top,   // single back-top corner
    BLb: B_bot, BRb: B_bot,   // single back-bottom corner
    // Front center edge (extra, only used in 2pt BoxFaces rendering)
    FC_top,
    FC_bot,
  }
}

export function screenToSvg(clientX, clientY, svgEl) {
  const rect = svgEl.getBoundingClientRect()
  const vb   = svgEl.viewBox.baseVal
  return {
    x: (clientX - rect.left) * (vb.width  / rect.width),
    y: (clientY - rect.top)  * (vb.height / rect.height),
  }
}

export function deltaToSvg(dx, dy, svgEl) {
  const rect = svgEl.getBoundingClientRect()
  const vb   = svgEl.viewBox.baseVal
  return {
    dx: dx * (vb.width  / rect.width),
    dy: dy * (vb.height / rect.height),
  }
}
