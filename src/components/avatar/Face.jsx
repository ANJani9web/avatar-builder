import React from 'react';

export default function Face({ faceColor, isGradient, sex, faceShape = 'round' }) {
  const gradientId = `faceGradient-${faceColor.replace('#', '')}`;
  
  const shapes = {
    round: <RoundFace faceColor={faceColor} isGradient={isGradient} sex={sex} gradientId={gradientId} />,
    oval: <OvalFace faceColor={faceColor} isGradient={isGradient} sex={sex} gradientId={gradientId} />,
  };

  return (
    <g id="face">
      {shapes[faceShape] || shapes.round}
    </g>
  );
}

function RoundFace({ faceColor, isGradient, sex, gradientId }) {
  // Round face - similar for both genders, slightly softer for women
  const radius = sex === 'woman' ? 85 : 82;
  const cy = sex === 'woman' ? 98 : 100;
  
  if (isGradient) {
    return (
      <>
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={faceColor} stopOpacity="1" />
            <stop offset="100%" stopColor={darkenColor(faceColor, 20)} stopOpacity="1" />
          </linearGradient>
        </defs>
        <circle cx="100" cy={cy} r={radius} fill={`url(#${gradientId})`} />
      </>
    );
  }
  return <circle cx="100" cy={cy} r={radius} fill={faceColor} />;
}

function OvalFace({ faceColor, isGradient, sex, gradientId }) {
  // Oval face - more elongated
  const faceShape = sex === 'woman' 
    ? { rx: 75, ry: 100 }  // More elongated for women
    : { rx: 72, ry: 95 };  // Slightly less elongated for men
  const cy = sex === 'woman' ? 98 : 100;
  
  if (isGradient) {
    return (
      <>
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={faceColor} stopOpacity="1" />
            <stop offset="100%" stopColor={darkenColor(faceColor, 20)} stopOpacity="1" />
          </linearGradient>
        </defs>
        <ellipse cx="100" cy={cy} rx={faceShape.rx} ry={faceShape.ry} fill={`url(#${gradientId})`} />
      </>
    );
  }
  return <ellipse cx="100" cy={cy} rx={faceShape.rx} ry={faceShape.ry} fill={faceColor} />;
}

function darkenColor(color, percent) {
  const num = parseInt(color.replace('#', ''), 16);
  const amt = Math.round(2.55 * percent);
  const R = Math.max(0, Math.min(255, (num >> 16) + -amt));
  const G = Math.max(0, Math.min(255, ((num >> 8) & 0x00FF) + -amt));
  const B = Math.max(0, Math.min(255, (num & 0x0000FF) + -amt));
  return '#' + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
}
