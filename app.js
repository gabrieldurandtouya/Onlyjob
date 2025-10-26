require('dotenv').config();
const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const cookieParser = require('cookie-parser');
const userRoutes = require('./routes/userRoutes');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 3000;
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
const limiter = rateLimit ({
  windowMs : 15 * 60 * 1000,
  max : 10,
  message : 'Too much request, try later',
})

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/', userRoutes);

// 404
app.use((req, res) => {
  res.status(404).send('Page non trouvée');
});

// 500
app.use((err, req, res, next) => {
  console.error('Erreur serveur:', err);
  res.status(500).send('Erreur serveur');
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log("ENV TEST:", process.env.DB_USER, process.env.DB_PASSWORD);

});

app.use('/login', limiter);
app.use('/register', limiter);
app.use('/profile', limiter);