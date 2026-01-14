import React from 'react';

export default function Hair({ hairStyle, hairColor, sex }) {
    const styles = {
        normal: <NormalHair color={hairColor} sex={sex} />,
        mohawk: <MohawkHair color={hairColor} sex={sex} />,
        bun: <BunHair color={hairColor} sex={sex} />,
        short: <ShortHair color={hairColor} sex={sex} />,
        curly: <CurlyHair color={hairColor} sex={sex} />,
    };

    // Clip path to ensure hair never goes below y=85 (eyes are at y=88-90)
    const clipId = `hairClip-${hairStyle}`;
    const topClipId = 'hairTopClip';

    return (
        <>
            <defs>
                {/* Clip for all hair styles to prevent covering eyes - eyes are at y=88-90, so clip at y=75 */}
                <clipPath id={clipId}>
                    <rect x="0" y="0" width="200" height="75" />
                </clipPath>
                {/* Separate clip for long hair top portion */}
                <clipPath id={topClipId}>
                    <rect x="0" y="0" width="200" height="75" />
                </clipPath>
            </defs>
            <g id="hair" clipPath={hairStyle !== 'long' ? `url(#${clipId})` : undefined}>
                {styles[hairStyle] || styles.normal}
            </g>
        </>
    );
}

function NormalHair({ color, sex }) {
    if (sex === 'woman') {
        // Softer, more flowing hair for women - stops at y=70 (eyes are at y=88-90)
        return (
            <>
                <path
                    d="M 25 45 Q 45 25, 65 35 Q 85 30, 100 40 Q 115 30, 135 35 Q 155 25, 175 45 Q 180 55, 178 62 Q 175 68, 165 70 Q 155 72, 145 70 Q 135 72, 125 70 Q 115 72, 105 70 Q 95 72, 85 70 Q 75 72, 65 70 Q 55 72, 45 70 Q 35 68, 32 62 Q 30 55, 25 45 Z"
                    fill={color}
                />
            </>
        );
    }
    // More structured hair for men - stops at y=70
    return (
        <>
            <path
                d="M 25 50 Q 45 30, 65 40 Q 85 35, 100 45 Q 115 35, 135 40 Q 155 30, 175 50 Q 180 60, 178 65 Q 175 70, 165 72 Q 155 73, 145 72 Q 135 73, 125 72 Q 115 73, 105 72 Q 95 73, 85 72 Q 75 73, 65 72 Q 55 73, 45 72 Q 35 70, 32 65 Q 30 60, 25 50 Z"
                fill={color}
            />
            <rect x="25" y="50" width="150" height="12" fill={color} />
            {/* Side hair for men - stops at y=70 */}
            <rect x="15" y="60" width="18" height="10" fill={color} rx="4" />
            <rect x="167" y="60" width="18" height="10" fill={color} rx="4" />
        </>
    );
}

function MohawkHair({ color, sex }) {
    return (
        <>
            <path
                d="M 65 25 L 100 5 L 135 25 L 135 70 L 65 70 Z"
                fill={color}
            />
            <path
                d="M 70 30 L 100 10 L 130 30 L 130 68 L 70 68 Z"
                fill={darkenColor(color, 20)}
            />
            {/* Side shaved areas - use face color, stops at y=70 */}
            <path
                d="M 25 50 Q 45 30, 60 40 L 60 70 L 25 70 Z"
                fill={sex === 'woman' ? '#fcd7b6' : '#d2a679'}
            />
            <path
                d="M 175 50 Q 155 30, 140 40 L 140 70 L 175 70 Z"
                fill={sex === 'woman' ? '#fcd7b6' : '#d2a679'}
            />
        </>
    );
}

function BunHair({ color, sex }) {
    if (sex === 'woman') {
        return (
            <>
                <path
                    d="M 25 45 Q 45 25, 65 35 Q 85 30, 100 40 Q 115 30, 135 35 Q 155 25, 175 45 Q 180 55, 178 62 Q 175 68, 165 70 Q 155 72, 145 70 Q 135 72, 125 70 Q 115 72, 105 70 Q 95 72, 85 70 Q 75 72, 65 70 Q 55 72, 45 70 Q 35 68, 32 62 Q 30 55, 25 45 Z"
                    fill={color}
                />
                {/* Bun on top - well above eyes */}
                <circle cx="100" cy="45" r="28" fill={color} />
                <circle cx="100" cy="45" r="22" fill={darkenColor(color, 15)} />
                <circle cx="100" cy="45" r="18" fill={color} />
            </>
        );
    }
    // For men, show normal hair
    return <NormalHair color={color} sex={sex} />;
}

function ShortHair({ color, sex }) {
    if (sex === 'woman') {
        // Short bob for women - stops at y=70
        return (
            <>
                <path
                    d="M 25 45 Q 45 25, 65 35 Q 85 30, 100 40 Q 115 30, 135 35 Q 155 25, 175 45 Q 180 55, 178 62 Q 175 68, 165 70 Q 155 72, 145 70 Q 135 72, 125 70 Q 115 72, 105 70 Q 95 72, 85 70 Q 75 72, 65 70 Q 55 72, 45 70 Q 35 68, 32 62 Q 30 55, 25 45 Z"
                    fill={color}
                />
                {/* Bob cut - shorter at sides, stops at y=70 */}
                <path
                    d="M 25 45 L 25 62 Q 35 65, 45 62 L 45 45 Z"
                    fill={color}
                />
                <path
                    d="M 155 45 L 155 62 Q 165 65, 175 62 L 175 45 Z"
                    fill={color}
                />
            </>
        );
    }
    // Very short hair for men - stops at y=70
    return (
        <>
            <path
                d="M 25 50 Q 45 30, 65 40 Q 85 35, 100 45 Q 115 35, 135 40 Q 155 30, 175 50 Q 180 60, 178 65 Q 175 70, 165 72 Q 155 73, 145 72 Q 135 73, 125 72 Q 115 73, 105 72 Q 95 73, 85 72 Q 75 73, 65 72 Q 55 73, 45 72 Q 35 70, 32 65 Q 30 60, 25 50 Z"
                fill={color}
            />
            <rect x="25" y="50" width="150" height="10" fill={color} />
        </>
    );
}

function CurlyHair({ color, sex }) {
    const basePath = sex === 'woman'
        ? "M 25 45 Q 45 25, 65 35 Q 85 30, 100 40 Q 115 30, 135 35 Q 155 25, 175 45 Q 180 55, 178 62 Q 175 68, 165 70 Q 155 72, 145 70 Q 135 72, 125 70 Q 115 72, 105 70 Q 95 72, 85 70 Q 75 72, 65 70 Q 55 72, 45 70 Q 35 68, 32 62 Q 30 55, 25 45 Z"
        : "M 25 50 Q 45 30, 65 40 Q 85 35, 100 45 Q 115 35, 135 40 Q 155 30, 175 50 Q 180 60, 178 65 Q 175 70, 165 72 Q 155 73, 145 72 Q 135 73, 125 72 Q 115 73, 105 72 Q 95 73, 85 72 Q 75 73, 65 72 Q 55 73, 45 72 Q 35 70, 32 65 Q 30 60, 25 50 Z";

    return (
        <>
            <path d={basePath} fill={color} />
            {/* Curly details - well above eye level (eyes at y=88-90), curls stop at y=65 */}
            <circle cx="50" cy="55" r="10" fill={darkenColor(color, 12)} />
            <circle cx="75" cy="50" r="9" fill={darkenColor(color, 12)} />
            <circle cx="100" cy="45" r="8" fill={darkenColor(color, 12)} />
            <circle cx="125" cy="50" r="9" fill={darkenColor(color, 12)} />
            <circle cx="150" cy="55" r="10" fill={darkenColor(color, 12)} />
            {/* Additional curls - stop at y=65 */}
            <circle cx="60" cy="62" r="7" fill={darkenColor(color, 10)} />
            <circle cx="140" cy="62" r="7" fill={darkenColor(color, 10)} />
        </>
    );
}

function LongHair({ color, sex }) {
    if (sex === 'woman') {
        return (
            <>
                {/* Hair on top of head - well above eyes (stops at y=82) - this part is clipped */}
                <g clipPath="url(#hairTopClip)">
                    <path
                        d="M 25 45 Q 45 25, 65 35 Q 85 30, 100 40 Q 115 30, 135 35 Q 155 25, 175 45 Q 180 55, 178 68 Q 175 78, 165 82 Q 155 85, 145 82 Q 135 85, 125 82 Q 115 85, 105 82 Q 95 85, 85 82 Q 75 85, 65 82 Q 55 85, 45 82 Q 35 78, 32 68 Q 30 55, 25 45 Z"
                        fill={color}
                    />
                </g>
                {/* Long hair flowing down from sides - starts below eye level (y=92) - not clipped */}
                <path
                    d="M 40 92 Q 30 120, 20 175 Q 25 185, 35 180 Q 30 150, 40 125 Z"
                    fill={color}
                />
                <path
                    d="M 160 92 Q 170 120, 180 175 Q 175 185, 165 180 Q 170 150, 160 125 Z"
                    fill={color}
                />
                {/* Center hair - behind face, starts below eyes - not clipped */}
                <path
                    d="M 80 92 Q 70 130, 60 180 Q 65 190, 75 185 Q 70 160, 80 135 Z"
                    fill={color}
                    opacity="0.9"
                />
                <path
                    d="M 120 92 Q 130 130, 140 180 Q 135 190, 125 185 Q 130 160, 120 135 Z"
                    fill={color}
                    opacity="0.9"
                />
            </>
        );
    }
    // For men, show normal hair
    return <NormalHair color={color} sex={sex} />;
}

function darkenColor(color, percent) {
    const num = parseInt(color.replace('#', ''), 16);
    const amt = Math.round(2.55 * percent);
    const R = Math.max(0, Math.min(255, (num >> 16) + -amt));
    const G = Math.max(0, Math.min(255, ((num >> 8) & 0x00FF) + -amt));
    const B = Math.max(0, Math.min(255, (num & 0x0000FF) + -amt));
    return '#' + (0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1);
}
