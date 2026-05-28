import { useEffect, useState } from 'react';

export default function MemoryGame() {
  const [cards, setCards] = useState(generateNumber());
  const [isLock, setIsLock] = useState(false);
  const [flippedCard, setFlippedCard] = useState([]);

  const handleClick = (id) => {
    if (cards[id].isFlipped || isLock) {
      return;
    }
    const copyCard = [...cards];
    copyCard[id].isFlipped = true;
    setCards(copyCard);
    setFlippedCard([...flippedCard, id]);
  };

  useEffect(() => {
    if (flippedCard.length === 2) {
      setIsLock(true);
      setTimeout(() => {
        if (cards[flippedCard[0]].number != cards[flippedCard[1]].number) {
          setCards((prev) => {
            const copyCard = [...prev];
            copyCard[flippedCard[0]].isFlipped = false;
            copyCard[flippedCard[1]].isFlipped = false;
            return copyCard;
          });
        }
        setIsLock(false);
        setFlippedCard([]);
      }, 1000);
    }
  }, [flippedCard]);

  return (
    <div className="grid_container">
      {cards.map(({ id, number, isFlipped }) => {
        return (
          <button className="cards" onClick={() => handleClick(id)}>
            {isFlipped ? number : '?'}
          </button>
        );
      })}
    </div>
  );
}

function generateNumber() {
  let arr = Array.from({ length: 18 }, (_, index) => index + 1);
  let grid = [...arr, ...arr].sort(() => Math.random() - 0.5);
  let card = grid.map((item, index) => {
    return { id: index, number: item, isFlipped: false };
  });
  return card;
}
