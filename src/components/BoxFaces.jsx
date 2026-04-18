function toPoints(arr) {
  return arr.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')
}

function hexToRgb(hex) {
  if (!hex || hex.length < 7) return [42, 106, 173]
  return [
    parseInt(hex.slice(1, 3), 16),
    parseInt(hex.slice(3, 5), 16),
    parseInt(hex.slice(5, 7), 16),
  ]
}

export default function BoxFaces({ pts, stroke, opacity, isSelected, vpX = 600, vpY = 266, mode = '1pt' }) {
  const { TL, TR, BL, BR, TLb, TRb, BLb, BRb } = pts
  const sw        = isSelected ? 1.5 : 1
  const [r, g, b] = hexToRgb(stroke)

  const boxCy = (TL.y + BL.y) / 2
  const showTop = vpY <= boxCy

  const frontFill = `rgba(${r},${g},${b},${opacity * 0.10})`
  const topFill   = `rgba(${r},${g},${b},${opacity * 0.065})`
  const sideFill  = `rgba(${r},${g},${b},${opacity * 0.085})`
  const sideAlt   = `rgba(${r},${g},${b},${opacity * 0.065})`

  if (mode === '2pt') {
    // In 2pt there is ONE front vertical edge (FC_top → FC_bot).
    // TL = left near corner, TR = right near corner (both at VP-ray distance from cx).
    // TLb = TRb = back-top corner (line intersection), BLb = BRb = back-bottom.
    const { FC_top, FC_bot, TL: L_top, TR: R_top, BL: L_bot, BR: R_bot, TLb: B_top, BLb: B_bot } = pts

    return (
      <g>
        {/* Dashed back edges */}
        <line x1={L_top.x} y1={L_top.y} x2={B_top.x} y2={B_top.y}
          stroke={stroke} strokeWidth={sw * 0.7} strokeDasharray="4 3" opacity={0.4} />
        <line x1={R_top.x} y1={R_top.y} x2={B_top.x} y2={B_top.y}
          stroke={stroke} strokeWidth={sw * 0.7} strokeDasharray="4 3" opacity={0.4} />
        <line x1={L_bot.x} y1={L_bot.y} x2={B_bot.x} y2={B_bot.y}
          stroke={stroke} strokeWidth={sw * 0.7} strokeDasharray="4 3" opacity={0.4} />
        <line x1={R_bot.x} y1={R_bot.y} x2={B_bot.x} y2={B_bot.y}
          stroke={stroke} strokeWidth={sw * 0.7} strokeDasharray="4 3" opacity={0.4} />
        <line x1={B_top.x} y1={B_top.y} x2={B_bot.x} y2={B_bot.y}
          stroke={stroke} strokeWidth={sw * 0.7} strokeDasharray="4 3" opacity={0.4} />

        {/* Left face: FC_top → L_top → L_bot → FC_bot */}
        <polygon points={toPoints([FC_top, L_top, L_bot, FC_bot])}
          fill={sideAlt} stroke={stroke} strokeWidth={sw} />

        {/* Right face: FC_top → R_top → R_bot → FC_bot */}
        <polygon points={toPoints([FC_top, R_top, R_bot, FC_bot])}
          fill={sideFill} stroke={stroke} strokeWidth={sw} />

        {/* Top or bottom face */}
        {showTop
          ? <polygon points={toPoints([FC_top, R_top, B_top, L_top])}
              fill={topFill} stroke={stroke} strokeWidth={sw} />
          : <polygon points={toPoints([FC_bot, R_bot, B_bot, L_bot])}
              fill={topFill} stroke={stroke} strokeWidth={sw} />
        }

        {/* Front center vertical edge (drawn last, on top) */}
        <line x1={FC_top.x} y1={FC_top.y} x2={FC_bot.x} y2={FC_bot.y}
          stroke={stroke} strokeWidth={sw} />
      </g>
    )
  }

  // ── 1-point ──────────────────────────────────────────────────────────────
  const boxCx = (TL.x + TR.x) / 2
  const showRightSide = boxCx <= vpX

  return (
    <g>
      <polyline
        points={toPoints([TLb, TRb, BRb, BLb, TLb])}
        fill="none" stroke={stroke}
        strokeWidth={sw * 0.7} strokeDasharray="4 3" opacity={0.4}
      />

      {showRightSide
        ? <polygon points={toPoints([TR, TRb, BRb, BR])} fill={sideFill} stroke={stroke} strokeWidth={sw} />
        : <polygon points={toPoints([TL, TLb, BLb, BL])} fill={sideFill} stroke={stroke} strokeWidth={sw} />
      }

      {showTop
        ? <polygon points={toPoints([TL, TR, TRb, TLb])} fill={topFill}  stroke={stroke} strokeWidth={sw} />
        : <polygon points={toPoints([BL, BR, BRb, BLb])} fill={topFill}  stroke={stroke} strokeWidth={sw} />
      }

      <polygon points={toPoints([TL, TR, BR, BL])} fill={frontFill} stroke={stroke} strokeWidth={sw} />
    </g>
  )
}
