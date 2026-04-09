/**
 * SpiralBinding Component
 * CSS-rendered spiral binding effect at the top of the calendar
 */

import React from "react";

interface SpiralBindingProps {
  backgroundColor: string;
}

/**
 * Renders the decorative spiral binding effect commonly seen on wall calendars
 */
export const SpiralBinding: React.FC<SpiralBindingProps> = ({
  backgroundColor,
}) => {
  const spirals = Array.from({ length: 12 }, (_, i) => i);

  return (
    <div
      className="flex justify-center items-center gap-2 py-3 relative"
      style={{
        background: `linear-gradient(to bottom, ${backgroundColor}, transparent)`,
      }}
    >
      {spirals.map((i) => (
        <div
          key={i}
          className="rounded-full border-2"
          style={{
            width: "20px",
            height: "20px",
            borderColor: "#999",
            backgroundColor: "white",
            boxShadow: "inset 0 2px 4px rgba(0,0,0,0.1)",
          }}
        />
      ))}
    </div>
  );
};
