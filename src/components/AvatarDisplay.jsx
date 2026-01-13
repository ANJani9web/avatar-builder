import React from "react";
import Avatar, { genConfig } from "react-nice-avatar";


export default function AvatarDisplay({ config }) {
    const avatarConfig = config || genConfig();
    return (
        <div style={{ display: "inline-block", marginTop: "20px" }}>
            <Avatar style={{ width: 200, height: 200 }} {...avatarConfig} />
        </div>
    );
}

