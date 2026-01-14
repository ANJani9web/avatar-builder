import React from 'react';

export default function Hat({ hatStyle, hatColor }) {
  if (hatStyle === 'none') return null;

  const styles = {
    beanie: <BeanieHat color={hatColor} />,
    turban: <TurbanHat color={hatColor} />,
  };

  return <g id="hat">{styles[hatStyle] || null}</g>;
}

function BeanieHat({ color }) {
  return (
    <>
      <ellipse cx="100" cy="35" rx="70" ry="25" fill={color} />
      <path
        d="M 30 35 Q 30 20, 50 15 Q 70 10, 100 12 Q 130 10, 150 15 Q 170 20, 170 35"
        fill={color}
      />
      <ellipse cx="100" cy="12" rx="5" ry="3" fill={darkenColor(color, 20)} />
    </>
  );
}

function TurbanHat({ color }) {
  return (
    <>
      <ellipse cx="100" cy="40" rx="75" ry="30" fill={color} />
      <path
        d="M 25 40 Q 30 25, 50 20 Q 70 15, 100 18 Q 130 15, 150 20 Q 170 25, 175 40"
        fill={darkenColor(color, 10)}
      />
      <ellipse cx="100" cy="18" rx="8" ry="5" fill={darkenColor(color, 30)} />
    </>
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
