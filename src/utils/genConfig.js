/**
 * Generate avatar configuration
 * Similar to react-nice-avatar's genConfig function
 * @param {string|object} seed - Seed string or partial config object
 * @returns {object} Avatar configuration
 */
export function genConfig(seed = null) {
  // If seed is an object, use it as base config
  if (seed && typeof seed === 'object') {
    return {
      sex: seed.sex || randomChoice(['man', 'woman']),
      faceColor: seed.faceColor || randomColor(['#fcd7b6', '#d2a679', '#8d5524', '#c68642', '#e0ac69']),
      faceShape: seed.faceShape || randomChoice(['round', 'oval']),
      earSize: seed.earSize || randomChoice(['small', 'big']),
      hairStyle: seed.hairStyle || randomChoice(['normal', 'mohawk', 'bun', 'short', 'curly']),
      hairColor: seed.hairColor || randomColor(['#000000', '#774936', '#ff0000', '#ffffff', '#8b4513', '#ffd700']),
      hatStyle: seed.hatStyle || randomChoice(['none', 'beanie', 'turban']),
      hatColor: seed.hatColor || randomColor(['#000000', '#ffffff', '#ff0000', '#0000ff']),
      eyeStyle: seed.eyeStyle || randomChoice(['circle', 'oval', 'smile']),
      glassesStyle: seed.glassesStyle || randomChoice(['none', 'round', 'square']),
      noseStyle: seed.noseStyle || randomChoice(['short', 'long', 'round']),
      mouthStyle: seed.mouthStyle || randomChoice(['laugh', 'smile', 'peace']),
      shirtStyle: seed.shirtStyle || randomChoice(['hoody', 'short', 'polo']),
      shirtColor: seed.shirtColor || randomColor(['#000000', '#ffffff', '#ff0000', '#0000ff', '#00ff00']),
      bgColor: seed.bgColor || randomColor(['#ffffff', '#f0f0f0', '#e0e0e0', '#d0d0d0']),
      isGradient: seed.isGradient !== undefined ? seed.isGradient : Math.random() > 0.7,
    };
  }

  // If seed is a string, use it to generate deterministic config
  if (seed && typeof seed === 'string') {
    return generateFromSeed(seed);
  }

  // Random config
  return {
    sex: randomChoice(['man', 'woman']),
    faceColor: randomColor(['#fcd7b6', '#d2a679', '#8d5524', '#c68642', '#e0ac69']),
    faceShape: randomChoice(['round', 'oval']),
    earSize: randomChoice(['small', 'big']),
    hairStyle: randomChoice(['normal', 'mohawk', 'bun', 'short', 'curly']),
    hairColor: randomColor(['#000000', '#774936', '#ff0000', '#ffffff', '#8b4513', '#ffd700']),
    hatStyle: randomChoice(['none', 'beanie', 'turban']),
    hatColor: randomColor(['#000000', '#ffffff', '#ff0000', '#0000ff']),
    eyeStyle: randomChoice(['circle', 'oval', 'smile']),
    glassesStyle: randomChoice(['none', 'round', 'square']),
    noseStyle: randomChoice(['short', 'long', 'round']),
    mouthStyle: randomChoice(['laugh', 'smile', 'peace']),
    shirtStyle: randomChoice(['hoody', 'short', 'polo']),
    shirtColor: randomColor(['#000000', '#ffffff', '#ff0000', '#0000ff', '#00ff00']),
    bgColor: randomColor(['#ffffff', '#f0f0f0', '#e0e0e0', '#d0d0d0']),
    isGradient: Math.random() > 0.7,
  };
}

/**
 * Generate deterministic config from seed string
 */
function generateFromSeed(seed) {
  // Simple hash function
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    const char = seed.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32bit integer
  }

  const options = {
    sex: ['man', 'woman'],
    faceColor: ['#fcd7b6', '#d2a679', '#8d5524', '#c68642', '#e0ac69'],
    faceShape: ['round', 'oval'],
    earSize: ['small', 'big'],
    hairStyle: ['normal', 'mohawk', 'bun', 'short', 'curly'],
    hairColor: ['#000000', '#774936', '#ff0000', '#ffffff', '#8b4513', '#ffd700'],
    hatStyle: ['none', 'beanie', 'turban'],
    hatColor: ['#000000', '#ffffff', '#ff0000', '#0000ff'],
    eyeStyle: ['circle', 'oval', 'smile'],
    glassesStyle: ['none', 'round', 'square'],
    noseStyle: ['short', 'long', 'round'],
    mouthStyle: ['laugh', 'smile', 'peace'],
    shirtStyle: ['hoody', 'short', 'polo'],
    shirtColor: ['#000000', '#ffffff', '#ff0000', '#0000ff', '#00ff00'],
    bgColor: ['#ffffff', '#f0f0f0', '#e0e0e0', '#d0d0d0'],
  };

  const config = {};
  let currentHash = hash;

  Object.keys(options).forEach((key) => {
    const arr = options[key];
    const index = Math.abs(currentHash) % arr.length;
    config[key] = arr[index];
    currentHash = currentHash * 31 + index; // Update hash for next choice
  });

  config.isGradient = Math.abs(currentHash) % 10 < 3;

  return config;
}

function randomChoice(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomColor(arr) {
  return randomChoice(arr);
}
