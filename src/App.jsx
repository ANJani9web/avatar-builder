// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
// import AvatarDisplay from './components/AvatarDisplay'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div style={{ padding: "20px", textAlign: "center" }}>
//         <h1>Avatar Builder</h1>
//         {/* We will add avatar components here */}
//         <AvatarDisplay />
//       </div>
//     </>
//   )
// }

// export default App


import React, { useState } from "react";
import AvatarDisplay from "./components/AvatarDisplay";
import { genConfig } from "react-nice-avatar";
import AvatarControls from "./components/AvatarControls";

function App() {
  // State to store current avatar configuration
  const [avatarConfig, setAvatarConfig] = useState(genConfig());

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1>Avatar Builder</h1>

      {/* Display avatar */}
      <AvatarDisplay config={avatarConfig} />

      {/* Controls to customize avatar */}
      <AvatarControls
        avatarConfig={avatarConfig}
        setAvatarConfig={setAvatarConfig}
      />
    </div>
  );
}

export default App;
