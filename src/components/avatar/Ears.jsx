import React from 'react';

export default function Ears({ earSize, faceColor, sex }) {
  const earWidth = earSize === 'big' ? 25 : 18;
  const earHeight = earSize === 'big' ? 35 : 28;
  // Slightly adjust ear position for women (softer, higher)
  const earY = sex === 'woman' ? 98 : 100;
  
  return (
    <g id="ears">
      {/* Left ear */}
      <ellipse cx="25" cy={earY} rx={earWidth} ry={earHeight} fill={faceColor} />
      <ellipse cx="25" cy={earY} rx={earWidth - 5} ry={earHeight - 5} fill={darkenColor(faceColor, 10)} />
      
      {/* Right ear */}
      <ellipse cx="175" cy={earY} rx={earWidth} ry={earHeight} fill={faceColor} />
      <ellipse cx="175" cy={earY} rx={earWidth - 5} ry={earHeight - 5} fill={darkenColor(faceColor, 10)} />
    </g>
  );
}

function darkenColor(color, percent) {
  const num = parseInt(color.replace('#', ''), 16);
  const amt = Math.round(2.55 * percent);
  const R = Math.max(0, Math.min(255, (num >> 16) + -amt));
  const G = Math.max(0, Math.min(255, ((num >> 8) & 0x00FF) + -amt));
  const B = Math.max(0, Math.min(255, (num & 0x0000FF) + -amt));
  return '#' + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
}
