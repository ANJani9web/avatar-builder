import React from 'react';

export default function Eyes({ eyeStyle, sex }) {
  const styles = {
    circle: <CircleEyes sex={sex} />,
    oval: <OvalEyes sex={sex} />,
    smile: <SmileEyes sex={sex} />,
  };

  return <g id="eyes">{styles[eyeStyle] || styles.circle}</g>;
}

function CircleEyes({ sex }) {
  // Slightly larger, more rounded eyes for women
  const eyeSize = sex === 'woman' ? 9 : 8;
  const eyeY = sex === 'woman' ? 88 : 90;
  
  return (
    <>
      {/* Left eye */}
      <circle cx="75" cy={eyeY} r={eyeSize} fill="#000000" />
      <circle cx={sex === 'woman' ? "76" : "77"} cy={sex === 'woman' ? "86" : "88"} r="3" fill="#ffffff" />
      
      {/* Right eye */}
      <circle cx="125" cy={eyeY} r={eyeSize} fill="#000000" />
      <circle cx={sex === 'woman' ? "126" : "127"} cy={sex === 'woman' ? "86" : "88"} r="3" fill="#ffffff" />
    </>
  );
}

function OvalEyes({ sex }) {
  const eyeY = sex === 'woman' ? 88 : 90;
  const eyeHeight = sex === 'woman' ? 9 : 8;
  
  return (
    <>
      {/* Left eye */}
      <ellipse cx="75" cy={eyeY} rx="10" ry={eyeHeight} fill="#000000" />
      <ellipse cx="77" cy={sex === 'woman' ? "86" : "88"} rx="3" ry="2" fill="#ffffff" />
      
      {/* Right eye */}
      <ellipse cx="125" cy={eyeY} rx="10" ry={eyeHeight} fill="#000000" />
      <ellipse cx="127" cy={sex === 'woman' ? "86" : "88"} rx="3" ry="2" fill="#ffffff" />
    </>
  );
}

function SmileEyes({ sex }) {
  const eyeY = sex === 'woman' ? 88 : 90;
  
  return (
    <>
      {/* Left eye */}
      <path d={`M 67 ${eyeY} Q 75 ${eyeY - 5}, 83 ${eyeY}`} stroke="#000000" strokeWidth="2" fill="none" strokeLinecap="round" />
      
      {/* Right eye */}
      <path d={`M 117 ${eyeY} Q 125 ${eyeY - 5}, 133 ${eyeY}`} stroke="#000000" strokeWidth="2" fill="none" strokeLinecap="round" />
    </>
  );
}
