import { useDrag } from '@use-gesture/react'
import useSceneStore from '../store/sceneStore'
import useSvgCoords from '../hooks/useSvgCoords'
import usePerspectiveMath from '../hooks/usePerspectiveMath'
import BoxFaces from './BoxFaces'
import DragHandles from './DragHandles'

export default function PerspectiveBox({ box, isSelected, vanishingPoints, svgRef }) {
  const { moveBox, selectBox } = useSceneStore()
  const { deltaToSvg }         = useSvgCoords(svgRef)

  const pts = usePerspectiveMath(box, vanishingPoints)
  if (!pts) return null

  const moveBind = useDrag(
    ({ delta: [dx, dy], first, event }) => {
      if (first) {
        event.stopPropagation()
        selectBox(box.id)
      }
      const { dx: sdx, dy: sdy } = deltaToSvg(dx, dy)
      moveBox(box.id, sdx, sdy)
    },
    { filterTaps: true }
  )

  const vp = box.mode === '1pt' ? vanishingPoints.vp1 : vanishingPoints.vpL

  return (
    <g
      {...moveBind()}
      style={{
        cursor:      isSelected ? 'grabbing' : 'grab',
        touchAction: 'none',
      }}
    >
      <BoxFaces
        pts={pts}
        stroke={box.stroke}
        opacity={box.opacity}
        isSelected={isSelected}
        vpX={vp.x}
        vpY={vp.y}
        mode={box.mode}
      />
      {isSelected && (
        <DragHandles
          boxId={box.id}
          pts={pts}
          stroke={box.stroke}
          svgRef={svgRef}
        />
      )}
    </g>
  )
}
