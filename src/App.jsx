import React from "react";
import { useEffect } from "react";
import AnniversaryMessage from "./AnniMessage";
import leavesFall from "./assets/leavesFall.mp4"

function App() {
  const startDate = "2025-04-28T00:00:00";
  useEffect(() => {
    const handleContextMenu = (e) => e.preventDefault();
    document.addEventListener("contextmenu", handleContextMenu);
  
    return () => document.removeEventListener("contextmenu", handleContextMenu);
  }, []);  
  return (
    <div className="main">
      <div className="overlay"></div>
      <video className="background-video" src={leavesFall} autoPlay muted loop playsInline preload="auto" />
      <div className="message-container">
        <AnniversaryMessage startDate={startDate} />
      </div>
    </div>
  );
}

export default App;
