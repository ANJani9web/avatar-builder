import React from 'react';

export default function OptionSelector({ label, value, options, onChange, displayTransform }) {
  const transform = displayTransform || ((val) => val.charAt(0).toUpperCase() + val.slice(1));
  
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
        {options.map((option) => (
          <button
            key={option}
            onClick={() => onChange(option)}
            style={{
              padding: '8px 16px',
              borderRadius: '8px',
              border: value === option ? '2px solid #646cff' : '1px solid #e0e0e0',
              backgroundColor: value === option ? '#646cff' : '#ffffff',
              color: value === option ? '#ffffff' : '#333',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: value === option ? '600' : '400',
              transition: 'all 0.2s',
              boxShadow: value === option ? '0 2px 8px rgba(100, 108, 255, 0.3)' : '0 1px 3px rgba(0, 0, 0, 0.1)'
            }}
          >
            {transform(option)}
          </button>
        ))}
      </div>
    </div>
  );
}
