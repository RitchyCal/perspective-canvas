import { useDrag } from '@use-gesture/react'
import useSceneStore from '../store/sceneStore'
import useSvgCoords from '../hooks/useSvgCoords'

export default function DragHandles({ boxId, pts, stroke, svgRef }) {
  const { resizeBox, setDepth } = useSceneStore()
  const { deltaToSvg }          = useSvgCoords(svgRef)

  const resizeBind = useDrag(({ delta: [dx, dy], event }) => {
    event.stopPropagation()
    const { dx: sdx, dy: sdy } = deltaToSvg(dx, dy)
    resizeBox(boxId, sdx, sdy)
  })

  const depthBind = useDrag(({ delta: [dx], event }) => {
    event.stopPropagation()
    const { dx: sdx } = deltaToSvg(dx, 0)
    const box = useSceneStore.getState().boxes.find(b => b.id === boxId)
    if (box) setDepth(boxId, box.depth + sdx * 1.5)
  })

  // For 2pt boxes the front bottom is FC_bot; for 1pt it's BR
  const resizeAnchor = pts.FC_bot ?? pts.BR
  const depthAnchor  = pts.BRb

  return (
    <g>
      {/* Resize handle: 12×12 square */}
      <rect
        {...resizeBind()}
        x={resizeAnchor.x - 6} y={resizeAnchor.y - 6}
        width={12} height={12}
        fill={stroke}
        style={{ cursor: 'nwse-resize', touchAction: 'none' }}
      />
      {/* Depth handle: circle on back corner */}
      <circle
        {...depthBind()}
        cx={depthAnchor.x} cy={depthAnchor.y} r={5}
        fill={stroke}
        style={{ cursor: 'ew-resize', touchAction: 'none' }}
      />
    </g>
  )
}
