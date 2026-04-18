import { useDrag } from '@use-gesture/react'
import useSceneStore from '../store/sceneStore'
import useSvgCoords from '../hooks/useSvgCoords'

export default function VanishingPoint({ vpKey, position, label, svgRef, darkCanvas }) {
  const setVP = useSceneStore(s => s.setVP)
  const { screenToSvg } = useSvgCoords(svgRef)

  const bind = useDrag(({ xy: [x, y], event }) => {
    event.stopPropagation()
    const pt = screenToSvg(x, y)
    setVP(vpKey, pt.x, pt.y)
  })

  const color    = darkCanvas ? '#aaaaaa' : '#666666'
  const { x, y } = position

  return (
    <g
      {...bind()}
      style={{ cursor: 'ew-resize', userSelect: 'none', touchAction: 'none' }}
    >
      <circle cx={x} cy={y} r={12} fill="transparent" />
      <circle cx={x} cy={y} r={9}  fill="none" stroke={color} strokeWidth={1.5} />
      <circle cx={x} cy={y} r={3}  fill={color} />
      <text
        x={x + 15} y={y + 4}
        fontSize={10} fill={color}
        fontFamily="DM Mono, monospace"
        style={{ pointerEvents: 'none' }}
      >
        {label}
      </text>
    </g>
  )
}
