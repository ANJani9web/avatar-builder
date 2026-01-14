import React from 'react';

export default function Nose({ noseStyle, sex }) {
  const styles = {
    short: <ShortNose sex={sex} />,
    long: <LongNose sex={sex} />,
    round: <RoundNose sex={sex} />,
  };

  return <g id="nose">{styles[noseStyle] || styles.short}</g>;
}

function ShortNose({ sex }) {
  const noseY = sex === 'woman' ? 98 : 100;
  const nostrilY = sex === 'woman' ? 108 : 110;
  
  return (
    <>
      <path d={`M 100 ${noseY} Q 95 ${nostrilY}, 100 ${nostrilY + 5} Q 105 ${nostrilY}, 100 ${noseY}`} fill="none" stroke="#000000" strokeWidth={sex === 'woman' ? "1.2" : "1.5"} />
      <ellipse cx="95" cy={nostrilY} rx="3" ry="5" fill="rgba(0, 0, 0, 0.1)" />
      <ellipse cx="105" cy={nostrilY} rx="3" ry="5" fill="rgba(0, 0, 0, 0.1)" />
    </>
  );
}

function LongNose({ sex }) {
  const noseY = sex === 'woman' ? 93 : 95;
  const nostrilY = sex === 'woman' ? 118 : 120;
  
  return (
    <>
      <path d={`M 100 ${noseY} Q 95 ${nostrilY}, 100 ${nostrilY + 5} Q 105 ${nostrilY}, 100 ${noseY}`} fill="none" stroke="#000000" strokeWidth={sex === 'woman' ? "1.2" : "1.5"} />
      <ellipse cx="95" cy={nostrilY} rx="3" ry="6" fill="rgba(0, 0, 0, 0.1)" />
      <ellipse cx="105" cy={nostrilY} rx="3" ry="6" fill="rgba(0, 0, 0, 0.1)" />
    </>
  );
}

function RoundNose({ sex }) {
  const noseY = sex === 'woman' ? 108 : 110;
  
  return (
    <>
      <ellipse cx="100" cy={noseY} rx="8" ry="6" fill="none" stroke="#000000" strokeWidth={sex === 'woman' ? "1.2" : "1.5"} />
      <ellipse cx="95" cy={noseY} rx="2" ry="3" fill="rgba(0, 0, 0, 0.1)" />
      <ellipse cx="105" cy={noseY} rx="2" ry="3" fill="rgba(0, 0, 0, 0.1)" />
    </>
  );
}
