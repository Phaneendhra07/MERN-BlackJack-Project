const mongoose = require('mongoose');

const gameSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  playerCards: [String],
  dealerCards: [String],
  isFinished: { type: Boolean, default: false }
});

module.exports = mongoose.model('Game', gameSchema);
