// import React from "react";
// import Avatar from "./Avatar";
// import { genConfig } from "../utils/genConfig";

// export default function AvatarDisplay({ config }) {
//     const avatarConfig = config || genConfig();
//     return (
//         <div style={{ display: "inline-block", marginTop: "20px" }}>
//             <Avatar style={{ width: 200, height: 200 }} {...avatarConfig} />
//         </div>
//     );
// }

import { useRef } from "react";
import Avatar from "./Avatar";
import domtoimage from "dom-to-image";

export default function AvatarDisplay({ config }) {
    const avatarRef = useRef(null);

    const download = async (type) => {
        if (!avatarRef.current) return;

        if (type === "svg") {
            const svg = avatarRef.current.querySelector("svg");
            const blob = new Blob([svg.outerHTML], {
                type: "image/svg+xml;charset=utf-8",
            });
            triggerDownload(URL.createObjectURL(blob), "avatar.svg");
            return;
        }

        const options = { bgcolor: "#ffffff", quality: 0.95 };
        const dataUrl =
            type === "png"
                ? await domtoimage.toPng(avatarRef.current, options)
                : await domtoimage.toJpeg(avatarRef.current, options);

        triggerDownload(dataUrl, `avatar.${type}`);
    };

    const triggerDownload = (url, filename) => {
        const link = document.createElement("a");
        link.href = url;
        link.download = filename;
        link.click();
    };

    return (
        <div style={{ textAlign: "center" }}>
            <div ref={avatarRef}>
                <Avatar style={{ width: 240, height: 240 }} {...config} />
            </div>

            {/* Download Buttons */}
            <div style={{
                marginTop: 20,
                display: "flex",
                gap: 12,
                justifyContent: "center",
                flexWrap: "wrap"
            }}>
                <button
                    onClick={() => download("png")}
                    style={{
                        padding: "10px 20px",
                        backgroundColor: "#4CAF50",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        fontSize: "14px",
                        fontWeight: "500",
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                        minWidth: "80px"
                    }}
                    onMouseOver={(e) => e.target.style.backgroundColor = "#45a049"}
                    onMouseOut={(e) => e.target.style.backgroundColor = "#4CAF50"}
                >
                    PNG
                </button>
                <button
                    onClick={() => download("jpeg")}
                    style={{
                        padding: "10px 20px",
                        backgroundColor: "#2196F3",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        fontSize: "14px",
                        fontWeight: "500",
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                        minWidth: "80px"
                    }}
                    onMouseOver={(e) => e.target.style.backgroundColor = "#1976D2"}
                    onMouseOut={(e) => e.target.style.backgroundColor = "#2196F3"}
                >
                    JPEG
                </button>
                <button
                    onClick={() => download("svg")}
                    style={{
                        padding: "10px 20px",
                        backgroundColor: "#FF9800",
                        color: "white",
                        border: "none",
                        borderRadius: "6px",
                        fontSize: "14px",
                        fontWeight: "500",
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                        minWidth: "80px"
                    }}
                    onMouseOver={(e) => e.target.style.backgroundColor = "#F57C00"}
                    onMouseOut={(e) => e.target.style.backgroundColor = "#FF9800"}
                >
                    SVG
                </button>
            </div>
        </div>
    );
}
