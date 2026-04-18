const VB_W = 1200
const VB_H = 700
const FAN_COUNT = 14

function fanLines(vp) {
  const lines = []
  for (let i = 0; i <= FAN_COUNT; i++) {
    const t = i / FAN_COUNT
    lines.push({ x2: t * VB_W, y2: 0   })
    lines.push({ x2: t * VB_W, y2: VB_H })
  }
  for (let i = 1; i < FAN_COUNT; i++) {
    const t = i / FAN_COUNT
    lines.push({ x2: 0,    y2: t * VB_H })
    lines.push({ x2: VB_W, y2: t * VB_H })
  }
  return lines.map(({ x2, y2 }) => ({ x1: vp.x, y1: vp.y, x2, y2 }))
}

export default function Grid({ vanishingPoints, mode, darkCanvas }) {
  const { vp1, vpL, vpR } = vanishingPoints
  const lineColor   = darkCanvas ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.18)'
  const horizColor  = darkCanvas ? 'rgba(255,255,255,0.45)' : 'rgba(0,0,0,0.35)'
  const labelColor  = darkCanvas ? 'rgba(255,255,255,0.50)' : 'rgba(0,0,0,0.40)'
  const horizonY    = vp1.y

  const vpsForLines = mode === '1pt' ? [vp1] : [vpL, vpR]
  const allLines    = vpsForLines.flatMap(fanLines)

  return (
    <g>
      {allLines.map((l, i) => (
        <line
          key={i}
          x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2}
          stroke={lineColor}
          strokeWidth={0.8}
          strokeDasharray="5 4"
        />
      ))}

      {/* Horizon line */}
      <line
        x1={0} y1={horizonY} x2={VB_W} y2={horizonY}
        stroke={horizColor}
        strokeWidth={1}
        strokeDasharray="8 5"
      />
      <text
        x={8} y={horizonY - 5}
        fontSize={10} fill={labelColor}
        fontFamily="DM Mono, monospace"
      >
        horizon
      </text>
    </g>
  )
}
