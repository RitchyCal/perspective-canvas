import { useRef, useEffect } from 'react'
import Toolbar from './components/Toolbar'
import Canvas from './components/Canvas'
import PropertiesPanel from './components/PropertiesPanel'
import useHistory from './hooks/useHistory'
import useExport from './hooks/useExport'
import useSceneStore from './store/sceneStore'

export default function App() {
  const svgRef = useRef(null)

  // Attach Ctrl+Z / Ctrl+Y
  useHistory()

  // Ctrl+E → export PNG
  const { exportPng } = useExport(svgRef)
  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'e') {
        e.preventDefault()
        exportPng()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [exportPng])

  return (
    <div style={{
      display:       'flex',
      flexDirection: 'column',
      height:        '100vh',
      background:    '#0e0e0e',
    }}>
      <header style={{
        padding:      '12px 20px 10px',
        borderBottom: '1px solid #1a1a1a',
        display:      'flex',
        alignItems:   'baseline',
        gap:          '14px',
        flexShrink:   0,
      }}>
        <h1 style={{
          fontFamily:    'Fraunces, serif',
          fontWeight:    300,
          fontSize:      '19px',
          color:         '#e8e2d4',
          letterSpacing: '-0.02em',
          margin:        0,
        }}>
          Perspective Canvas
        </h1>
        <span style={{
          fontSize:      '10px',
          color:         '#333',
          fontFamily:    'DM Mono, monospace',
          letterSpacing: '0.1em',
        }}>
          drawing reference tool
        </span>
      </header>

      <Toolbar svgRef={svgRef} />

      <div style={{ flex: 1, display: 'flex', overflow: 'hidden', minHeight: 0 }}>
        <Canvas svgRef={svgRef} />
        <PropertiesPanel />
      </div>
    </div>
  )
}
