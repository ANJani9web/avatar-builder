import React from 'react';

export default function Glasses({ glassesStyle }) {
  if (glassesStyle === 'none') return null;

  const styles = {
    round: <RoundGlasses />,
    square: <SquareGlasses />,
  };

  return <g id="glasses">{styles[glassesStyle] || null}</g>;
}

function RoundGlasses() {
  return (
    <>
      {/* Left lens */}
      <circle cx="75" cy="90" r="15" fill="none" stroke="#000000" strokeWidth="2" />
      <circle cx="75" cy="90" r="12" fill="rgba(200, 200, 255, 0.3)" />
      
      {/* Right lens */}
      <circle cx="125" cy="90" r="15" fill="none" stroke="#000000" strokeWidth="2" />
      <circle cx="125" cy="90" r="12" fill="rgba(200, 200, 255, 0.3)" />
      
      {/* Bridge */}
      <line x1="90" y1="90" x2="110" y2="90" stroke="#000000" strokeWidth="2" />
      
      {/* Temples */}
      <line x1="60" y1="90" x2="50" y2="95" stroke="#000000" strokeWidth="2" />
      <line x1="140" y1="90" x2="150" y2="95" stroke="#000000" strokeWidth="2" />
    </>
  );
}

function SquareGlasses() {
  return (
    <>
      {/* Left lens */}
      <rect x="60" y="75" width="30" height="30" fill="none" stroke="#000000" strokeWidth="2" rx="2" />
      <rect x="63" y="78" width="24" height="24" fill="rgba(200, 200, 255, 0.3)" rx="2" />
      
      {/* Right lens */}
      <rect x="110" y="75" width="30" height="30" fill="none" stroke="#000000" strokeWidth="2" rx="2" />
      <rect x="113" y="78" width="24" height="24" fill="rgba(200, 200, 255, 0.3)" rx="2" />
      
      {/* Bridge */}
      <line x1="90" y1="90" x2="110" y2="90" stroke="#000000" strokeWidth="2" />
      
      {/* Temples */}
      <line x1="60" y1="90" x2="50" y2="95" stroke="#000000" strokeWidth="2" />
      <line x1="140" y1="90" x2="150" y2="95" stroke="#000000" strokeWidth="2" />
    </>
  );
}
