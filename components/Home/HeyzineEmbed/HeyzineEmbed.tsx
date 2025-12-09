"use client";

import React from "react";

interface HeyzineProps {
  /** URL del flipbook de Heyzine */
  url: string;
  /** altura deseada en píxeles (o porcentaje) */
  height?: string;
}

const HeyzineEmbed: React.FC<HeyzineProps> = ({
  url,
  height = "600px",
}) => {
  return (
    <div style={{ width: "100%", position: "relative", paddingBottom: "56.25%" /* 16:9, ajustar si quieres */ }}>
      <iframe
        src={url}
        allowFullScreen
        allow="clipboard-write"
        scrolling="no"
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          border: "0",
        }}
      />
    </div>
  );
};

export default HeyzineEmbed;
