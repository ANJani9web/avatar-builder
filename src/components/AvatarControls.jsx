import React from "react";
import { genConfig } from "../utils/genConfig";
import ColorPicker from "./ColorPicker";
import OptionSelector from "./OptionSelector";

export default function AvatarControls({ avatarConfig, setAvatarConfig }) {
    const hairStyles = ["normal", "mohawk", "bun", "short", "curly"];
    const skinColors = ["#fcd7b6", "#d2a679", "#8d5524", "#c68642", "#e0ac69"];
    const faceShapes = ["round", "oval"];
    const hairColors = ["#000000", "#774936", "#ff0000", "#ffffff", "#8b4513", "#ffd700"];
    const hatStyles = ["none", "beanie", "turban"];
    const hatColors = ["#000000", "#ffffff", "#ff0000", "#0000ff"];
    const eyeStyles = ["circle", "oval", "smile"];
    const glassesStyles = ["none", "round", "square"];
    const noseStyles = ["short", "long", "round"];
    const mouthStyles = ["laugh", "smile", "peace"];
    const shirtStyles = ["hoody", "short", "polo"];
    const shirtColors = ["#000000", "#ffffff", "#ff0000", "#0000ff", "#00ff00"];
    const bgColors = ["#ffffff", "#f0f0f0", "#e0e0e0", "#d0d0d0", "#c0c0c0"];
    const sexes = ["man", "woman"];
    const earSizes = ["small", "big"];

    const updateConfig = (key, value) => {
        setAvatarConfig({ ...avatarConfig, [key]: value });
    };

    return (
        <div style={{ 
            maxWidth: "900px",
            margin: "0 auto",
            padding: "40px 20px"
        }}>
            {/* Main controls grid */}
            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "30px"
            }}>
                {/* Left Column */}
                <div>
                    <OptionSelector
                        label="Gender"
                        value={avatarConfig.sex || "man"}
                        options={sexes}
                        onChange={(val) => updateConfig("sex", val)}
                    />

                    <ColorPicker
                        label="Face Color"
                        value={avatarConfig.faceColor || "#fcd7b6"}
                        colors={skinColors}
                        onChange={(val) => updateConfig("faceColor", val)}
                    />

                    <OptionSelector
                        label="Face Shape"
                        value={avatarConfig.faceShape || "round"}
                        options={faceShapes}
                        onChange={(val) => updateConfig("faceShape", val)}
                    />

                    <OptionSelector
                        label="Ear Size"
                        value={avatarConfig.earSize || "small"}
                        options={earSizes}
                        onChange={(val) => updateConfig("earSize", val)}
                    />

                    <OptionSelector
                        label="Hair Style"
                        value={avatarConfig.hairStyle || "normal"}
                        options={hairStyles}
                        onChange={(val) => updateConfig("hairStyle", val)}
                    />

                    <ColorPicker
                        label="Hair Color"
                        value={avatarConfig.hairColor || "#000000"}
                        colors={hairColors}
                        onChange={(val) => updateConfig("hairColor", val)}
                    />

                    <OptionSelector
                        label="Hat Style"
                        value={avatarConfig.hatStyle || "none"}
                        options={hatStyles}
                        onChange={(val) => updateConfig("hatStyle", val)}
                    />

                    {avatarConfig.hatStyle !== "none" && (
                        <ColorPicker
                            label="Hat Color"
                            value={avatarConfig.hatColor || "#000000"}
                            colors={hatColors}
                            onChange={(val) => updateConfig("hatColor", val)}
                        />
                    )}
                </div>

                {/* Right Column */}
                <div>
                    <OptionSelector
                        label="Eye Style"
                        value={avatarConfig.eyeStyle || "circle"}
                        options={eyeStyles}
                        onChange={(val) => updateConfig("eyeStyle", val)}
                    />

                    <OptionSelector
                        label="Glasses"
                        value={avatarConfig.glassesStyle || "none"}
                        options={glassesStyles}
                        onChange={(val) => updateConfig("glassesStyle", val)}
                    />

                    <OptionSelector
                        label="Nose Style"
                        value={avatarConfig.noseStyle || "short"}
                        options={noseStyles}
                        onChange={(val) => updateConfig("noseStyle", val)}
                    />

                    <OptionSelector
                        label="Mouth Style"
                        value={avatarConfig.mouthStyle || "smile"}
                        options={mouthStyles}
                        onChange={(val) => updateConfig("mouthStyle", val)}
                    />

                    <OptionSelector
                        label="Shirt Style"
                        value={avatarConfig.shirtStyle || "hoody"}
                        options={shirtStyles}
                        onChange={(val) => updateConfig("shirtStyle", val)}
                    />

                    <ColorPicker
                        label="Shirt Color"
                        value={avatarConfig.shirtColor || "#000000"}
                        colors={shirtColors}
                        onChange={(val) => updateConfig("shirtColor", val)}
                    />

                    <ColorPicker
                        label="Background"
                        value={avatarConfig.bgColor || "#ffffff"}
                        colors={bgColors}
                        onChange={(val) => updateConfig("bgColor", val)}
                    />

                    {/* Gradient toggle */}
                </div>
            </div>

            {/* Action buttons */}
            <div style={{
                marginTop: "40px",
                paddingTop: "30px",
                borderTop: "1px solid #e0e0e0",
                display: "flex",
                gap: "15px",
                flexWrap: "wrap"
            }}>
                <button
                    onClick={() => setAvatarConfig(genConfig())}
                    style={{
                        flex: 1,
                        minWidth: "200px",
                        padding: "14px 28px",
                        fontSize: "16px",
                        fontWeight: "600",
                        backgroundColor: "#646cff",
                        color: "white",
                        border: "none",
                        borderRadius: "10px",
                        cursor: "pointer",
                        transition: "all 0.2s",
                        boxShadow: "0 4px 12px rgba(100, 108, 255, 0.3)"
                    }}
                    onMouseOver={(e) => {
                        e.target.style.backgroundColor = "#535bf2";
                        e.target.style.transform = "translateY(-2px)";
                        e.target.style.boxShadow = "0 6px 16px rgba(100, 108, 255, 0.4)";
                    }}
                    onMouseOut={(e) => {
                        e.target.style.backgroundColor = "#646cff";
                        e.target.style.transform = "translateY(0)";
                        e.target.style.boxShadow = "0 4px 12px rgba(100, 108, 255, 0.3)";
                    }}
                >
                    🎲 Random Avatar
                </button>

                <div style={{
                    flex: 2,
                    minWidth: "300px",
                    display: "flex",
                    gap: "10px"
                }}>
                    {/* <input
                        type="text"
                        placeholder="Enter seed (email, name, etc.)"
                        onKeyPress={(e) => {
                            if (e.key === "Enter" && e.target.value) {
                                setAvatarConfig(genConfig(e.target.value));
                                e.target.value = "";
                            }
                        }}
                        style={{
                            flex: 1,
                            padding: "14px 18px",
                            borderRadius: "10px",
                            border: "1px solid #e0e0e0",
                            fontSize: "14px",
                            outline: "none",
                            transition: "border-color 0.2s"
                        }}
                        onFocus={(e) => e.target.style.borderColor = "#646cff"}
                        onBlur={(e) => e.target.style.borderColor = "#e0e0e0"}
                    />
                    <button
                        onClick={(e) => {
                            const input = e.target.previousElementSibling;
                            if (input.value) {
                                setAvatarConfig(genConfig(input.value));
                                input.value = "";
                            }
                        }}
                        style={{
                            padding: "14px 24px",
                            backgroundColor: "#646cff",
                            color: "white",
                            border: "none",
                            borderRadius: "10px",
                            cursor: "pointer",
                            fontSize: "14px",
                            fontWeight: "600",
                            transition: "all 0.2s",
                            whiteSpace: "nowrap"
                        }}
                        onMouseOver={(e) => e.target.style.backgroundColor = "#535bf2"}
                        onMouseOut={(e) => e.target.style.backgroundColor = "#646cff"}
                    >
                        Generate
                    </button> */}
                </div>
            </div>
        </div>
    );
}
