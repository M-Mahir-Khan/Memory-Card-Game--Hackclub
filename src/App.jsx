import { useState, useEffect } from "react";

export default function App() {
  const initialCards = [
    { id: 1, value: "🐶" },
    { id: 2, value: "🐱" },
    { id: 3, value: "🐰" },
    { id: 4, value: "🦊" },
    { id: 5, value: "🐼" },
    { id: 6, value: "🐸" },
    { id: 7, value: "🐨" },
    { id: 8, value: "🐯" },
    { id: 9, value: "🦁" },

  ];

  // Duplicate + shuffle cards
  const shuffledCards = () => {
    const doubled = [...initialCards, ...initialCards].map((card, index) => ({
      ...card,
      uniqueId: index,
    }));
    return doubled.sort(() => Math.random() - 0.5);
  };

  const [cards, setCards] = useState(shuffledCards());
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);

  const handleFlip = (index) => {
    if (flipped.length === 2 || flipped.includes(index) || matched.includes(cards[index].id)) {
      return;
    }
    setFlipped((prev) => [...prev, index]);
  };

  // Match checking
  useEffect(() => {
    if (flipped.length === 2) {
      const [first, second] = flipped;
      if (cards[first].id === cards[second].id) {
        setMatched((prev) => [...prev, cards[first].id]);
      }
      setTimeout(() => setFlipped([]), 800);
    }
  }, [flipped, cards]);

  // Win check
  useEffect(() => {
    if (matched.length === initialCards.length) {
      setTimeout(() => {
        alert("🎉 You Win!");
        resetGame();
      }, 500);
    }
  }, [matched]);

  // Restart game
  const resetGame = () => {
    setCards(shuffledCards());
    setMatched([]);
    setFlipped([]);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-100 via-pink-100 to-blue-100 p-6">
      <h1 className="text-4xl font-extrabold mb-8 text-purple-700 drop-shadow-md">
        Memory Card Game
      </h1>

      {/* Restart Button */}
      <button
        onClick={resetGame}
        className="mb-6 px-4 py-2 bg-purple-600 text-white rounded-lg shadow-md hover:bg-purple-700 transition-colors duration-200"
      >
        🔄 Restart
      </button>

      {/* Cards grid */}
      <div className="grid grid-cols-6 gap-5">
        {cards.map((card, index) => {
          const isFlipped = flipped.includes(index) || matched.includes(card.id);
          return (
            <div
              key={card.uniqueId}
              onClick={() => handleFlip(index)}
              className={`w-24 h-32 rounded-xl shadow-lg flex items-center justify-center text-4xl cursor-pointer transition-transform duration-500 transform ${
                isFlipped ? "rotate-y-180 bg-white" : "bg-white"
              }`}
              style={{
                transformStyle: "preserve-3d",
              }}
            >
              <div
                className="absolute w-24 h-32 flex items-center justify-center backface-hidden"
                style={{
                  transform: "rotateY(0deg)",
                }}
              >
                ❓
              </div>
              <div
                className="absolute w-24 h-32 flex items-center justify-center backface-hidden"
                style={{
                  transform: "rotateY(180deg)",
                }}
              >
                {card.value}
              </div>
            </div>
          );
        })}
      </div>

      {/* Extra CSS for flip effect */}

    </div>
  );
}
