import React from 'react';

export default function ColorPicker({ label, value, colors, onChange }) {
  return (
    <div style={{ marginBottom: '20px' }}>
      <div style={{ 
        fontSize: '14px', 
        fontWeight: '500', 
        marginBottom: '8px',
        color: '#333'
      }}>
        {label}
      </div>
      <div style={{ 
        display: 'flex', 
        gap: '8px', 
        flexWrap: 'wrap'
      }}>
        {colors.map((color) => (
          <button
            key={color}
            onClick={() => onChange(color)}
            style={{
              width: '36px',
              height: '36px',
              borderRadius: '8px',
              border: value === color ? '3px solid #646cff' : '2px solid #e0e0e0',
              backgroundColor: color,
              cursor: 'pointer',
              transition: 'all 0.2s',
              boxShadow: value === color ? '0 2px 8px rgba(100, 108, 255, 0.3)' : '0 1px 3px rgba(0, 0, 0, 0.1)',
              transform: value === color ? 'scale(1.1)' : 'scale(1)'
            }}
            title={color}
          />
        ))}
      </div>
    </div>
  );
}
