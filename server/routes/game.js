const express = require('express');
const Game = require('../models/Game');
const jwt = require('jsonwebtoken');

const router = express.Router();

const deck = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];

const drawCard = () => deck[Math.floor(Math.random() * deck.length)];

const calculateScore = (cards) => {
  let score = 0;
  let aces = 0;

  cards.forEach(card => {
    if (['J', 'Q', 'K'].includes(card)) {
      score += 10;
    } else if (card === 'A') {
      aces += 1;
      score += 11;
    } else {
      score += parseInt(card);
    }
  });

  while (score > 21 && aces > 0) {
    score -= 10;
    aces -= 1;
  }

  return score;
};

const authMiddleware = (req, res, next) => {
  const token = req.headers['x-auth-token'];
  if (!token) return res.status(401).json({ msg: 'No token, authorization denied' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.id;
    next();
  } catch (err) {
    res.status(400).json({ msg: 'Token is not valid' });
  }
};

// Start New Game
router.post('/start', authMiddleware, async (req, res) => {
  const playerCards = [drawCard(), drawCard()];
  const dealerCards = [drawCard()];

  const playerScore = calculateScore(playerCards);

  const game = new Game({ userId: req.user, playerCards, dealerCards, isFinished: false });
  await game.save();

  res.json({ playerCards, dealerCards: ['🂠'], playerScore });
});

// Hit API
router.post('/hit', authMiddleware, async (req, res) => {
  const game = await Game.findOne({ userId: req.user, isFinished: false });
  if (!game) return res.status(404).json({ msg: 'No active game' });

  game.playerCards.push(drawCard());
  const playerScore = calculateScore(game.playerCards);

  let gameOver = false;
  let result = '';

  if (playerScore > 21) {
    gameOver = true;
    game.isFinished = true;
    result = 'Player Busts! Dealer Wins!';
  }

  await game.save();

  res.json({
    playerCards: game.playerCards,
    playerScore,
    gameOver,
    result,
    dealerCards: game.dealerCards
  });
});

// Stand API
router.post('/stand', authMiddleware, async (req, res) => {
  const game = await Game.findOne({ userId: req.user, isFinished: false });
  if (!game) return res.status(404).json({ msg: 'No active game' });

  // Dealer draws until score >= 17
  while (calculateScore(game.dealerCards) < 17) {
    game.dealerCards.push(drawCard());
  }

  const playerScore = calculateScore(game.playerCards);
  const dealerScore = calculateScore(game.dealerCards);

  game.isFinished = true;
  await game.save();

  let result = '';
  if (dealerScore > 21) {
    result = 'Dealer Busts! Player Wins!';
  } else if (dealerScore > playerScore) {
    result = 'Dealer Wins!';
  } else if (dealerScore < playerScore) {
    result = 'Player Wins!';
  } else {
    result = 'Draw!';
  }

  res.json({
    dealerCards: game.dealerCards,
    dealerScore,
    playerScore,
    result
  });
});

module.exports = router;
