import React, { useState, useEffect } from "react";

const RelationshipTimer = ({ startDate }) => {
  const [timeTogether, setTimeTogether] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const start = new Date(startDate);
      const diff = now - start;

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTimeTogether(
        `${days} Day${days !== 1 ? "s" : ""} ` +
        `${hours} Hour${hours !== 1 ? "s" : ""} ` +
        `${minutes} Minute${minutes !== 1 ? "s" : ""} And ` +
        `${seconds} Second${seconds !== 1 ? "s" : ""}`
      );
    }, 1000);

    return () => clearInterval(interval);
  }, [startDate]);

  return <p className="relationship-timer">Together for <span>{timeTogether}</span></p>;
};

export default RelationshipTimer;
