import useSceneStore from '../store/sceneStore'
import BoxInspector from './BoxInspector'

export default function PropertiesPanel() {
  const { boxes, selectedId, setBoxProp, deleteBox } = useSceneStore()
  const box = boxes.find(b => b.id === selectedId)

  return (
    <div style={{
      width:      '220px',
      flexShrink: 0,
      borderLeft: '1px solid #1a1a1a',
      background: '#0a0a0a',
      display:    'flex',
      flexDirection: 'column',
      overflowY:  'auto',
    }}>
      <div style={{
        padding:      '12px 14px 8px',
        fontSize:     '10px',
        color:        '#444',
        letterSpacing:'0.1em',
        fontFamily:   'DM Mono, monospace',
        borderBottom: '1px solid #161616',
      }}>
        PROPERTIES
      </div>

      <div style={{ padding: '14px', flex: 1 }}>
        {!box ? (
          <p style={{ fontSize: '11px', color: '#444', fontFamily: 'DM Mono, monospace', lineHeight: 1.5 }}>
            select a box<br/>to edit its properties
          </p>
        ) : (
          <>
            <BoxInspector
              box={box}
              onChange={(key, value) => setBoxProp(box.id, key, value)}
            />
            <button
              onClick={() => deleteBox(box.id)}
              style={{
                marginTop:  '8px',
                width:      '100%',
                padding:    '7px',
                background: 'rgba(239,68,68,0.08)',
                border:     '1px solid rgba(239,68,68,0.25)',
                color:      '#f87171',
                borderRadius:'4px',
                cursor:     'pointer',
                fontSize:   '11px',
                fontFamily: 'DM Mono, monospace',
              }}
            >
              delete box
            </button>
          </>
        )}
      </div>

      <div style={{
        padding:    '10px 14px',
        fontSize:   '10px',
        color:      '#333',
        fontFamily: 'DM Mono, monospace',
        lineHeight: 1.8,
        borderTop:  '1px solid #161616',
      }}>
        <div>G — toggle grid</div>
        <div>Del — delete selected</div>
        <div>Ctrl+D — duplicate</div>
        <div>Ctrl+Z — undo</div>
        <div>Ctrl+E — export png</div>
        <div>Esc — deselect</div>
      </div>
    </div>
  )
}
