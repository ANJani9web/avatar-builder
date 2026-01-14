import React, { useState } from "react";
import AvatarDisplay from "./components/AvatarDisplay";
import { genConfig } from "./utils/genConfig";
import AvatarControls from "./components/AvatarControls";

function App() {
  // State to store current avatar configuration
  const [avatarConfig, setAvatarConfig] = useState(genConfig());

  return (
    <div style={{ 
      minHeight: "100vh", 
      backgroundColor: "#f5f5f5",
      padding: "40px 20px"
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto"
      }}>
        {/* Header */}
        <div style={{
          textAlign: "center",
          marginBottom: "50px"
        }}>
          <h1 style={{ 
            marginBottom: "10px",
            fontSize: "2.5em",
            fontWeight: "700",
            color: "#1a1a1a",
            letterSpacing: "-0.02em"
          }}>
            Nice Avatar
          </h1>
          <p style={{ 
            color: "#666", 
            fontSize: "16px",
            margin: 0
          }}>
            Create your perfect avatar
          </p>
        </div>

        {/* Avatar Display */}
        <div style={{
          display: "flex",
          justifyContent: "center",
          marginBottom: "60px"
        }}>
          <div style={{
            backgroundColor: "#ffffff",
            borderRadius: "20px",
            padding: "40px",
            boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
            display: "inline-block"
          }}>
            <AvatarDisplay config={avatarConfig} />
          </div>
        </div>

        {/* Controls */}
        <div style={{
          backgroundColor: "#ffffff",
          borderRadius: "20px",
          padding: "40px",
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)"
        }}>
          <AvatarControls
            avatarConfig={avatarConfig}
            setAvatarConfig={setAvatarConfig}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
