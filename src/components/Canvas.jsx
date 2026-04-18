import { useEffect } from 'react'
import useSceneStore from '../store/sceneStore'
import Grid from './Grid'
import VanishingPoint from './VanishingPoint'
import PerspectiveBox from './PerspectiveBox'

const VB_W = 1200
const VB_H = 700

export default function Canvas({ svgRef }) {
  const {
    boxes, vanishingPoints, selectedId, mode,
    showGrid, darkCanvas,
    selectBox, deleteBox, duplicateBox, toggleGrid,
  } = useSceneStore()

  useEffect(() => {
    const handler = (e) => {
      // Don't intercept while typing in an input
      if (document.activeElement.tagName === 'INPUT') return

      if ((e.key === 'Delete' || e.key === 'Backspace') && selectedId) {
        deleteBox(selectedId)
      }
      if (e.key === 'Escape') selectBox(null)
      if ((e.ctrlKey || e.metaKey) && e.key === 'd') {
        e.preventDefault()
        if (selectedId) duplicateBox(selectedId)
      }
      if (e.key === 'g' || e.key === 'G') toggleGrid()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [selectedId, deleteBox, selectBox, duplicateBox, toggleGrid])

  const bgColor = darkCanvas ? '#1E1E28' : '#F5F3EE'

  const visibleVPs = mode === '1pt'
    ? [{ key: 'vp1', pos: vanishingPoints.vp1, label: 'VP'  }]
    : [
        { key: 'vpL', pos: vanishingPoints.vpL, label: 'VPL' },
        { key: 'vpR', pos: vanishingPoints.vpR, label: 'VPR' },
      ]

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      style={{
        flex:        1,
        width:       '100%',
        height:      '100%',
        display:     'block',
        background:  bgColor,
        touchAction: 'none',
      }}
      onClick={() => selectBox(null)}
    >
      {showGrid && (
        <Grid
          vanishingPoints={vanishingPoints}
          mode={mode}
          darkCanvas={darkCanvas}
        />
      )}

      {visibleVPs.map(({ key, pos, label }) => (
        <VanishingPoint
          key={key}
          vpKey={key}
          position={pos}
          label={label}
          svgRef={svgRef}
          darkCanvas={darkCanvas}
        />
      ))}

      {boxes.map(box => (
        <PerspectiveBox
          key={box.id}
          box={box}
          isSelected={box.id === selectedId}
          vanishingPoints={vanishingPoints}
          svgRef={svgRef}
        />
      ))}
    </svg>
  )
}
