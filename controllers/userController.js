const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel');
const companyModel = require('../models/companyModel');

const JWT_SECRET = process.env.JWT_SECRET;

exports.register = async (req, res) => {
  const { type, password } = req.body;
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    if (type === 'company') {
      const { company_name, email } = req.body;
      await companyModel.create({ company_name, email, password: hashedPassword });
    } else {
      const { first_name, last_name, email, role, age, mobile } = req.body;
      await userModel.create({ first_name, last_name, email, password: hashedPassword, role, age, mobile });
    }
    res.status(201).json({ message: 'Compte créé avec succès ! Vous allez être redirigé.' });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).send('Cette adresse mail est déjà utilisée.');
    }
    console.error('Erreur lors de l’inscription :', err);
    res.status(500).send('Erreur serveur : ' + err.message);
  }
};

exports.login = async (req, res) => {
    const { email, password } = req.body;
    try {
        let account = await userModel.findByEmail(email);
        let accountType = 'user';
        if (!account) {
            account = await companyModel.findByEmail(email);
            accountType = 'company';
        }
        if (!account) {
            return res.status(400).send('Aucun compte trouvé avec cette adresse mail.');
        }
        const isMatch = await bcrypt.compare(password, account.Password);
        if (!isMatch) {
            return res.status(400).send('Mot de passe incorrect.');
        }
        const payload = accountType === 'user'
            ? { id: account.Id_User, email: account.Email, type: 'user' }
            : { id: account.Id_Company, email: account.Email, type: 'company' };
        const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' });
        res.cookie('jwt', token, { httpOnly: true, sameSite: 'Strict', maxAge: 3600000 });
        
        res.redirect('/dashboard');
    } catch (err) {
        console.error('Erreur lors de la connexion :', err);
        res.status(500).send('Erreur serveur.');
    }
};

exports.showDashboard = async (req, res) => {
    try {
        let accountData = null;
        const { id, type } = req.user;
        if (type === 'company') {
            accountData = await companyModel.findById(id);
        } else {
            accountData = await userModel.findById(id);
        }
        if (!accountData) {
            return res.status(404).send('Compte non trouvé.');
        }
        res.render('dashboard', { account: accountData, accountType: type });
    } catch (err) {
        console.error('Erreur lors de l’affichage du dashboard :', err);
        res.status(500).send('Erreur serveur.');
    }
};

exports.update = async (req, res) => {
    const { id, type } = req.user;
    try {
        if (type === 'company') {
            await companyModel.update(id, req.body);
        } else {
            await userModel.update(id, req.body);
        }
        res.redirect('/dashboard');
    } catch (err) {
        console.error('Erreur lors de la mise à jour :', err);
        res.status(500).send('Erreur serveur.');
    }
};

exports.delete = async (req, res) => {
    const { id, type } = req.user;
    try {
        if (type === 'company') {
            await companyModel.delete(id);
        } else {
            await userModel.delete(id);
        }
        res.clearCookie('jwt');
        res.redirect('/login');
    } catch (err) {
        console.error('Erreur lors de la suppression :', err);
        res.status(500).send('Erreur serveur.');
    }
};

exports.getCurrentUser = async (req, res) => {
  try {
    const user = await userModel.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé.' });
    }
    res.json({
      fullName: `${user.First_name} ${user.Last_name}`,
      email: user.Email
    });
  } catch (err) {
    res.status(500).json({ message: 'Erreur serveur.' });
  }
};