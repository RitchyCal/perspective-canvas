import useSceneStore from '../store/sceneStore'
import useExport from '../hooks/useExport'

const btnBase = {
  padding:     '6px 13px',
  fontSize:    '11px',
  fontFamily:  'DM Mono, monospace',
  letterSpacing:'0.05em',
  borderRadius:'4px',
  cursor:      'pointer',
  transition:  'all 0.12s',
  border:      '1px solid #2a2a2a',
  background:  'transparent',
  color:       '#a8a096',
}

function Btn({ active, onClick, children, variant = 'default' }) {
  const activeStyles =
    variant === 'danger'
      ? { borderColor: '#ef4444', background: 'rgba(239,68,68,0.12)', color: '#f87171' }
      : { borderColor: '#60a5fa', background: 'rgba(96,165,250,0.12)', color: '#93c5fd' }

  return (
    <button
      onClick={onClick}
      style={{ ...btnBase, ...(active ? activeStyles : {}) }}
    >
      {children}
    </button>
  )
}

function Sep() {
  return <div style={{ width: 1, height: 20, background: '#1e1e1e', margin: '0 2px' }} />
}

export default function Toolbar({ svgRef }) {
  const { mode, showGrid, darkCanvas, addBox, setMode, toggleGrid, toggleDark } = useSceneStore()
  const { exportPng, exportSvg } = useExport(svgRef)

  return (
    <div style={{
      display:    'flex',
      alignItems: 'center',
      gap:        '5px',
      flexWrap:   'wrap',
      padding:    '9px 16px',
      borderBottom: '1px solid #1a1a1a',
      background: '#080808',
    }}>
      {/* Add box buttons */}
      <button
        onClick={() => addBox('1pt')}
        style={{ ...btnBase, borderColor: '#3a3530', color: '#c8c0b4' }}
      >
        + box 1pt
      </button>
      <button
        onClick={() => addBox('2pt')}
        style={{ ...btnBase, borderColor: '#3a3530', color: '#c8c0b4' }}
      >
        + box 2pt
      </button>

      <Sep />

      {/* Perspective mode */}
      <Btn active={mode === '1pt'} onClick={() => setMode('1pt')}>1-point</Btn>
      <Btn active={mode === '2pt'} onClick={() => setMode('2pt')}>2-point</Btn>

      <Sep />

      {/* Toggles */}
      <Btn active={showGrid}   onClick={toggleGrid}>grid</Btn>
      <Btn active={darkCanvas} onClick={toggleDark}>dark</Btn>

      <Sep />

      {/* Export */}
      <button onClick={exportPng} style={btnBase}>export png</button>
      <button onClick={exportSvg} style={btnBase}>export svg</button>
    </div>
  )
}
