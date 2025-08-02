import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import Header from '../components/Header';
import CardsDisplay from '../components/CardsDisplay';
import ActionButtons from '../components/ActionButtons';

export default function Dashboard() {
  const [playerCards, setPlayerCards] = useState(['🂠']);
  const [dealerCards, setDealerCards] = useState(['🂠']);
  const [playerScore, setPlayerScore] = useState(0);
  const [dealerScore, setDealerScore] = useState(0);
  const token = localStorage.getItem('token');

  // --- FIX: useCallback for startGame ---
  const startGame = useCallback(async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/game/start', {}, {
        headers: { 'x-auth-token': token }
      });
      setPlayerCards(res.data.playerCards);
      setDealerCards(['🂠']); // Dealer's hidden card
      setPlayerScore(res.data.playerScore);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  }, [token]);

  // --- useEffect to call startGame on component mount ---
  useEffect(() => {
    startGame();
  }, [startGame]);

  const handleHit = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/game/hit', {}, {
        headers: { 'x-auth-token': token }
      });
      setPlayerCards(res.data.playerCards);
      setPlayerScore(res.data.playerScore);

      if (res.data.gameOver) {
        alert(`Game Over! ${res.data.result}`);
        revealDealerCards(res.data.dealerCards, res.data.dealerScore);
      }
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  const handleStand = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/game/stand', {}, {
        headers: { 'x-auth-token': token }
      });
      revealDealerCards(res.data.dealerCards, res.data.dealerScore);
      alert(`Game Over! ${res.data.result}`);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  const revealDealerCards = (cards, score) => {
    setDealerCards(cards);
    setDealerScore(score);
  };

  const handleReset = () => {
    setPlayerCards(['🂠']);
    setDealerCards(['🂠']);
    setPlayerScore(0);
    setDealerScore(0);
    startGame();  // Restart game after reset
  };

  return (
    <div>
      <Header />
      <div className="p-6">
        <CardsDisplay title="Dealer" cards={dealerCards} score={dealerScore} />
        <CardsDisplay title="Player" cards={playerCards} score={playerScore} />
        <ActionButtons onHit={handleHit} onStand={handleStand} onReset={handleReset} />
      </div>
    </div>
  );
}
