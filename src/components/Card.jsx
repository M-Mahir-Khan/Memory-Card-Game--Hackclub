import React from "react";

export default function Card({ card, handleChoice, flipped, disabled }) {
  const handleClick = () => {
    if (!disabled) {
      handleChoice(card);
    }
  };

  return (
    <div className="relative w-28 h-36 cursor-pointer perspective">
      <div
        className={`relative w-full h-full duration-500 transform-style-preserve-3d ${
          flipped ? "rotate-y-180" : ""
        }`}
        onClick={handleClick}
      >
        {/* Front side */}
        <img
          className="absolute w-full h-full object-cover rounded-lg backface-hidden"
          src={card.src}
          alt="card front"
        />

        {/* Back side */}
        <div className="absolute w-full h-full bg-[#38BDF8] rounded-lg flex items-center justify-center backface-hidden rotate-y-180">
          <span className="text-2xl font-bold">?</span>
        </div>
      </div>
    </div>
  );
}
