import React from "react";

function Header({ shuffleCards, turns }) {
  return (
    <div className="flex justify-between w-full max-w-4xl items-center">
      <h1 className="text-3xl font-bold">Memory Game</h1>
      <div className="flex items-center gap-4">
        <span className="text-lg">Turns: {turns}</span>
        <button
          onClick={shuffleCards}
          className="bg-[#38BDF8] hover:bg-[#0EA5E9] text-white px-4 py-2 rounded-lg"
        >
          New Game
        </button>
      </div>
    </div>
  );
}
export default Header;