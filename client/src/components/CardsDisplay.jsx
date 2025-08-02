export default function CardsDisplay({ title, cards, score }) {
  return (
    <div className="text-center my-4">
      <h2 className="text-xl font-semibold mb-2">{title} (Score: {score})</h2>
      <div className="flex justify-center space-x-2">
        {cards.map((card, index) => (
          <div key={index} className="w-16 h-24 bg-white border rounded shadow flex items-center justify-center text-lg font-bold">
            {card}
          </div>
        ))}
      </div>
    </div>
  );
}

