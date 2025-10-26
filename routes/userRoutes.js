const express = require('express');
const router = express.Router();
const path = require('path');
const userController = require('../controllers/userController');
const advertisementController = require('../controllers/advertisementController');
const jwt = require('jsonwebtoken');
const { validateRegisterIndividual, validateRegisterCompany, validateLogin, checkErrors } = require('../validators/userValidator');

const JWT_SECRET = process.env.JWT_SECRET;

const authenticateToken = (req, res, next) => {
  const token = req.cookies.jwt;
  if (!token) return res.status(401).redirect('/login');
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).redirect('/login');
    req.user = user;
    next();
  });
};

router.get('/', advertisementController.showHomePage);

router.get('/dashboard', authenticateToken, userController.showDashboard);

router.get('/register', (req, res) => {
  res.sendFile(path.join(__dirname, '../views/register.html'));
});

router.post('/register', 
  (req, res, next) => {
    const chain = req.body.type === 'company' ? validateRegisterCompany : validateRegisterIndividual;
    Promise.all(chain.map(validation => validation.run(req))).then(() => next());
  }, 
  checkErrors, 
  userController.register
);

router.get('/login', (req, res) => {
  res.sendFile(path.join(__dirname, '../views/login.html'));
});

router.post('/login', 
  validateLogin,
  checkErrors,
  userController.login
);

router.get('/api/me', authenticateToken, userController.getCurrentUser);

router.post('/account/update', authenticateToken, userController.update);
router.post('/account/delete', authenticateToken, userController.delete);

module.exports = router;