import React from 'react';
import Face from './avatar/Face';
import Ears from './avatar/Ears';
import Hair from './avatar/Hair';
import Eyes from './avatar/Eyes';
import Glasses from './avatar/Glasses';
import Nose from './avatar/Nose';
import Mouth from './avatar/Mouth';
import Hat from './avatar/Hat';
import Shirt from './avatar/Shirt';

/**
 * Main Avatar component that composes all SVG parts
 * Similar to react-nice-avatar's Avatar component
 */
export default function Avatar({
  sex = 'man',
  faceColor = '#fcd7b6',
  faceShape = 'round',
  earSize = 'small',
  hairStyle = 'normal',
  hairColor = '#000000',
  hatStyle = 'none',
  hatColor = '#000000',
  eyeStyle = 'circle',
  glassesStyle = 'none',
  noseStyle = 'short',
  mouthStyle = 'smile',
  shirtStyle = 'hoody',
  shirtColor = '#000000',
  bgColor = '#ffffff',
  isGradient = false,
  style = {},
  ...props
}) {
  return (
    <svg
      width="200"
      height="200"
      viewBox="0 0 200 200"
      style={style}
      {...props}
    >
      {/* Background */}
      <rect width="200" height="200" fill={bgColor} />
      
      {/* Render order matters - background to foreground */}
      <Shirt shirtStyle={shirtStyle} shirtColor={shirtColor} sex={sex} />
      <Face faceColor={faceColor} isGradient={isGradient} sex={sex} faceShape={faceShape} />
      <Ears earSize={earSize} faceColor={faceColor} sex={sex} />
      {/* Hair rendered before eyes so eyes appear on top */}
      <Hair hairStyle={hairStyle} hairColor={hairColor} sex={sex} />
      {/* Eyes rendered after hair to ensure they're visible */}
      <Eyes eyeStyle={eyeStyle} sex={sex} />
      <Glasses glassesStyle={glassesStyle} />
      <Nose noseStyle={noseStyle} sex={sex} />
      <Mouth mouthStyle={mouthStyle} sex={sex} />
      <Hat hatStyle={hatStyle} hatColor={hatColor} />
    </svg>
  );
}
