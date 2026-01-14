import React from 'react';

export default function Mouth({ mouthStyle, sex }) {
  const styles = {
    laugh: <LaughMouth sex={sex} />,
    smile: <SmileMouth sex={sex} />,
    peace: <PeaceMouth sex={sex} />,
  };

  return <g id="mouth">{styles[mouthStyle] || styles.smile}</g>;
}

function LaughMouth({
  sex,
  intensity = 1,       // controls how wide & deep the laugh is
  showTeeth = true,
  showTongue = true,
}) {
  const mouthY = sex === "woman" ? 136 : 138;

  const width = (sex === "woman" ? 22 : 26) * intensity;
  const height = (sex === "woman" ? 12 : 15) * intensity;

  return (
    <>
      {/* Mouth opening */}
      <ellipse
        cx="100"
        cy={mouthY}
        rx={width}
        ry={height}
        fill="#000"
      />

      {/* Upper teeth */}
      {showTeeth && (
        <path
          d={`
            M ${100 - width + 3} ${mouthY - 3}
            Q 100 ${mouthY - height},
              ${100 + width - 3} ${mouthY - 3}
          `}
          fill="#fff"
        />
      )}

      {/* Tongue */}
      {/* {showTongue && (
        <ellipse
          cx="100"
          cy={mouthY + height / 3}
          rx={width - 5}
          ry={height / 2}
          fill="#ff6b9d"
          opacity="0.9"
        />
      )} */}

      {/* Mouth shine (optional realism) */}
      <ellipse
        cx="100"
        cy={mouthY - height / 3}
        rx={width / 3}
        ry={height / 4}
        fill="#fff"
        opacity="0.08"
      />
    </>
  );
}


function SmileMouth({ sex }) {
  const mouthY = sex === 'woman' ? 132 : 134;
  const smileCurve = sex === 'woman' ? 148 : 150;
  const strokeWidth = sex === 'woman' ? "2.5" : "3";
  
  return (
    <path
      d={`M 75 ${mouthY} Q 100 ${smileCurve}, 125 ${mouthY}`}
      stroke="#000000"
      strokeWidth={strokeWidth}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  );
}

function PeaceMouth({ sex }) {
  const mouthY = sex === 'woman' ? 132 : 134;
  const smileCurve = sex === 'woman' ? 148 : 150;
  const strokeWidth = sex === 'woman' ? "2.5" : "3";
  
  return (
    <>
      <path
        d={`M 75 ${mouthY} Q 100 ${smileCurve}, 125 ${mouthY}`}
        stroke="#000000"
        strokeWidth={strokeWidth}
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Peace sign dots */}
      <circle cx="88" cy={mouthY + 6} r="3" fill="#000000" />
      <circle cx="112" cy={mouthY + 6} r="3" fill="#000000" />
    </>
  );
}
