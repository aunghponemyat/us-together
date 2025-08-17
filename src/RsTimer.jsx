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

  return <h1 style={{ marginTop: "10px", width: "1000px", alignContent: "center", alignItems: "center" }}>TOGETHER FOR {timeTogether}</h1>;
};

export default RelationshipTimer;
