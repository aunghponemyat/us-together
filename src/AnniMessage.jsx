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
      <p className="message-prompt">Click the heart</p>
      <h1 className="couple-names">
        <span>Reiner</span>
        <button
          className="heart-button"
          type="button"
          onClick={handleHeartClick}
          aria-label={isPlaying ? "Pause our song" : "Play our song"}
        >
          <img className="heart" src="/images/heart.png" alt="" />
        </button>
        <span>Eris</span>
      </h1>
      <p className="anniversary-date">Since April 28th, 2025</p>
      <RelationshipTimer startDate={startDate} />
    </div>
  );
};

export default AnniversaryMessage;
