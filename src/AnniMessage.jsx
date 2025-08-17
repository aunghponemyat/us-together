import React from "react";
import { useState } from "react";
import RelationshipTimer from "./RsTimer";
import useSound from "use-sound";
import usSong from '../public/audio/us.MP3'

const AnniversaryMessage = ({ startDate }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [play, { stop }] = useSound(usSong, { loop: true, html5: true });

  const handleHeartClick = () => {
    if (isPlaying) {
      stop();
      setIsPlaying(false);
    } else {
      play();
      setIsPlaying(true);
    }
  };
  return (
    <div className="message">
      <h2 style={{ fontFamily: "Calibri", fontSize: "30px", marginLeft: "30px", marginBottom: "20px", alignContent: "center"}}>Click the Heart</h2>
      <h1 style={{ fontSize: "48px", marginBottom: "12px", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
        <span>Reiner</span>
        <img className="heart" src="/images/heart.png" alt="heart" onClick={handleHeartClick} style={
          {
            width: "100px",
            height: "100px",
            paddingLeft: "10px",
            paddingRight: "10px"
          }}
        />
        <span>Eris</span>
      </h1>
      <h1> Since April 28th 2025</h1>
      <RelationshipTimer startDate={startDate} />
    </div>
  );
};

export default AnniversaryMessage;
