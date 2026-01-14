import React from 'react';

export default function Shirt({ shirtStyle, shirtColor, sex }) {
  const styles = {
    hoody: <HoodyShirt color={shirtColor} sex={sex} />,
    short: <ShortShirt color={shirtColor} sex={sex} />,
    polo: <PoloShirt color={shirtColor} sex={sex} />,
  };

  return <g id="shirt">{styles[shirtStyle] || styles.hoody}</g>;
}

function HoodyShirt({ color, sex }) {
  // Adjust shirt width for women (slightly narrower)
  const widthAdjust = sex === 'woman' ? 5 : 0;
  
  return (
    <>
      {/* Main shirt */}
      <path
        d={`M ${40 + widthAdjust} 180 Q ${50 + widthAdjust} 200, ${60 + widthAdjust} 220 Q 80 240, 100 240 Q 120 240, ${140 - widthAdjust} 220 Q ${150 - widthAdjust} 200, ${160 - widthAdjust} 180 L ${160 - widthAdjust} 170 L ${40 + widthAdjust} 170 Z`}
        fill={color}
      />
      {/* Hood */}
      <path
        d={`M ${40 + widthAdjust} 170 Q ${30 + widthAdjust} 160, ${35 + widthAdjust} 150 Q ${40 + widthAdjust} 140, ${50 + widthAdjust} 145 Q ${60 + widthAdjust} 140, ${70 + widthAdjust} 145 Q ${80 + widthAdjust} 140, ${90 + widthAdjust} 145 Q 100 140, ${110 - widthAdjust} 145 Q ${120 - widthAdjust} 140, ${130 - widthAdjust} 145 Q ${140 - widthAdjust} 140, ${150 - widthAdjust} 145 Q ${160 - widthAdjust} 150, ${155 - widthAdjust} 160 L ${160 - widthAdjust} 170 Z`}
        fill={darkenColor(color, 15)}
      />
      {/* Hood opening */}
      <path
        d={`M ${60 + widthAdjust} 160 Q ${70 + widthAdjust} 155, ${80 + widthAdjust} 160 Q 90 155, 100 160 Q ${110 - widthAdjust} 155, ${120 - widthAdjust} 160 Q ${130 - widthAdjust} 155, ${140 - widthAdjust} 160`}
        stroke={darkenColor(color, 25)}
        strokeWidth="2"
        fill="none"
      />
    </>
  );
}

function ShortShirt({ color, sex }) {
  const widthAdjust = sex === 'woman' ? 5 : 0;
  
  return (
    <>
      {/* Main shirt */}
      <path
        d={`M ${40 + widthAdjust} 180 Q ${50 + widthAdjust} 200, ${60 + widthAdjust} 220 Q 80 240, 100 240 Q 120 240, ${140 - widthAdjust} 220 Q ${150 - widthAdjust} 200, ${160 - widthAdjust} 180 L ${160 - widthAdjust} 170 L ${40 + widthAdjust} 170 Z`}
        fill={color}
      />
      {/* Collar */}
      <path
        d={`M ${60 + widthAdjust} 170 Q ${70 + widthAdjust} 175, ${80 + widthAdjust} 170 Q 90 175, 100 170 Q ${110 - widthAdjust} 175, ${120 - widthAdjust} 170 Q ${130 - widthAdjust} 175, ${140 - widthAdjust} 170`}
        stroke={darkenColor(color, 20)}
        strokeWidth="2"
        fill="none"
      />
    </>
  );
}

function PoloShirt({ color, sex }) {
  const widthAdjust = sex === 'woman' ? 5 : 0;
  
  return (
    <>
      {/* Main shirt */}
      <path
        d={`M ${40 + widthAdjust} 180 Q ${50 + widthAdjust} 200, ${60 + widthAdjust} 220 Q 80 240, 100 240 Q 120 240, ${140 - widthAdjust} 220 Q ${150 - widthAdjust} 200, ${160 - widthAdjust} 180 L ${160 - widthAdjust} 170 L ${40 + widthAdjust} 170 Z`}
        fill={color}
      />
      {/* Collar */}
      <path
        d={`M ${60 + widthAdjust} 170 L ${70 + widthAdjust} 175 L ${80 + widthAdjust} 170 L 90 175 L 100 170 L ${110 - widthAdjust} 175 L ${120 - widthAdjust} 170 L ${130 - widthAdjust} 175 L ${140 - widthAdjust} 170`}
        stroke={darkenColor(color, 25)}
        strokeWidth="2"
        fill="none"
      />
      {/* Buttons */}
      <circle cx="100" cy="195" r="2" fill={darkenColor(color, 30)} />
      <circle cx="100" cy="210" r="2" fill={darkenColor(color, 30)} />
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
