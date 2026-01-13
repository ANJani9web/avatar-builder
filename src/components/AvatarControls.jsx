import React from "react";
import { genConfig } from "react-nice-avatar";

export default function AvatarControls({ avatarConfig, setAvatarConfig }) {
    const hairStyles = ["normal", "mohawk", "bun", "short"]; // example options
    const skinColors = ["#fcd7b6", "#d2a679", "#8d5524"];
    const hairColors = ["#000000", "#774936", "#ff0000", "#ffffff"];

    return (
        <div style={{ marginTop: "20px" }}>
            {/* Hair style selector */}
            <label>
                Hair Style:{" "}
                <select
                    value={avatarConfig.hairStyle || ""}
                    onChange={(e) =>
                        setAvatarConfig({ ...avatarConfig, hairStyle: e.target.value })
                    }
                >
                    {hairStyles.map((style) => (
                        <option key={style} value={style}>
                            {style}
                        </option>
                    ))}
                </select>
            </label>
            <br /><br />

            {/* Hair color selector */}
            <label>
                Hair Color:{" "}
                <select
                    value={avatarConfig.hairColor || ""}
                    onChange={(e) =>
                        setAvatarConfig({ ...avatarConfig, hairColor: e.target.value })
                    }
                >
                    {hairColors.map((color) => (
                        <option key={color} value={color}>
                            {color}
                        </option>
                    ))}
                </select>
            </label>
            <br /><br />

            {/* Skin color selector */}
            <label>
                Skin Color:{" "}
                <select
                    value={avatarConfig.skinColor || ""}
                    onChange={(e) =>
                        setAvatarConfig({ ...avatarConfig, skinColor: e.target.value })
                    }
                >
                    {skinColors.map((color) => (
                        <option key={color} value={color}>
                            {color}
                        </option>
                    ))}
                </select>
            </label>
            <br /><br />

            {/* Random avatar button */}
            <button
                onClick={() => setAvatarConfig(genConfig())}
                style={{ marginTop: "10px", padding: "5px 10px" }}
            >
                Random Avatar
            </button>
        </div>
    );
}
