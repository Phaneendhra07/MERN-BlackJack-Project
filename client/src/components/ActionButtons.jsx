export default function ActionButtons({ onHit, onStand, onReset }) {
  return (
    <div className="flex justify-center space-x-4 mt-6">
      <button onClick={onHit} className="bg-green-500 px-4 py-2 rounded hover:bg-green-600 text-white">Hit</button>
      <button onClick={onStand} className="bg-yellow-500 px-4 py-2 rounded hover:bg-yellow-600 text-white">Stand</button>
      <button onClick={onReset} className="bg-blue-500 px-4 py-2 rounded hover:bg-blue-600 text-white">Reset</button>
    </div>
  );
}
