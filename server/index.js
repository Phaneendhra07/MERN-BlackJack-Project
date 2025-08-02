const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const authRoutes = require('./routes/auth');  // ✅ Correct place
const gameRoutes = require('./routes/game');
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use('/api/game',gameRoutes);

// ✅ Mount routes after middlewares
app.use('/api/auth', authRoutes);

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.error(err));

// Default Route
app.get('/', (req, res) => res.send('BlackJack API Running...'));

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
