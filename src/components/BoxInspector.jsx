const inputStyle = {
  width:       '100%',
  padding:     '4px 8px',
  background:  '#161616',
  border:      '1px solid #2a2a2a',
  color:       '#e8e2d4',
  borderRadius:'3px',
  fontSize:    '12px',
  fontFamily:  'DM Mono, monospace',
  boxSizing:   'border-box',
}

const labelStyle = {
  display:       'block',
  fontSize:      '10px',
  color:         '#666',
  letterSpacing: '0.08em',
  marginBottom:  '4px',
  fontFamily:    'DM Mono, monospace',
}

export default function BoxInspector({ box, onChange }) {
  const numField = (label, key, min, max, step = 1) => (
    <div style={{ marginBottom: '10px' }} key={key}>
      <label style={labelStyle}>{label}</label>
      <input
        type="number"
        value={Math.round(box[key])}
        min={min} max={max} step={step}
        onChange={e => onChange(key, Number(e.target.value))}
        style={inputStyle}
      />
    </div>
  )

  return (
    <div>
      {numField('width',  'w',     20, 800)}
      {numField('height', 'h',     15, 600)}
      {numField('depth',  'depth',  5, 300)}

      <div style={{ marginBottom: '10px' }}>
        <label style={labelStyle}>opacity</label>
        <input
          type="range"
          value={Math.round(box.opacity * 100)}
          min={10} max={100}
          onChange={e => onChange('opacity', Number(e.target.value) / 100)}
          style={{ width: '100%', accentColor: box.stroke }}
        />
        <span style={{ fontSize: '10px', color: '#666', fontFamily: 'DM Mono, monospace' }}>
          {Math.round(box.opacity * 100)}%
        </span>
      </div>

      <div style={{ marginBottom: '10px' }}>
        <label style={labelStyle}>stroke color</label>
        <input
          type="color"
          value={box.stroke}
          onChange={e => onChange('stroke', e.target.value)}
          style={{
            width: '100%', height: '32px', padding: '2px',
            border: '1px solid #2a2a2a', borderRadius: '3px',
            cursor: 'pointer', background: '#161616',
          }}
        />
      </div>
    </div>
  )
}
