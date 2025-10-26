const { body, validationResult } = require('express-validator');

const mdpRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{10,}$/;
const nameRegex = /^[a-zA-ZÀ-ÿ\s'\-]+$/;
const companyRegex = /^[a-zA-Z0-9À-ÿ\s'\-&]+$/;
const phoneRegex = /^\+?[0-9\s\-]{7,15}$/;
const registrationRegex = /^\d{14}$/;

const validateRegisterIndividual = [
    body('first_name').matches(nameRegex).withMessage('Prénom invalide'),
    body('last_name').matches(nameRegex).withMessage('Nom de famille invalide'),
    body('email').isEmail().withMessage('Email invalide').normalizeEmail(),
    body('password').matches(mdpRegex).withMessage('Le mot de passe doit contenir au moins 10 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial'),
    body('role').isIn(['candidate', 'recruiter', 'admin']).withMessage('Rôle invalide'),
];

const validateRegisterCompany = [
    body('company_name').matches(companyRegex).withMessage('Nom d\'entreprise invalide'),
    body('registration').matches(registrationRegex).withMessage('Le numéro d\'enregistrement doit contenir 14 chiffres'),
    body('email').isEmail().withMessage('Email invalide').normalizeEmail(),
    body('password').matches(mdpRegex).withMessage('Le mot de passe doit contenir au moins 10 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial'),
    body('phone').matches(phoneRegex).withMessage('Numéro de téléphone invalide'),
];

const validateLogin = [
    body('email').isEmail().normalizeEmail().withMessage('Email invalide'),
    body('password').notEmpty().withMessage('Mot de passe requis'),
];

const checkErrors = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).send(errors.array()[0].msg);
    }
    next();
};

module.exports = {
    validateLogin,
    validateRegisterIndividual,
    validateRegisterCompany,
    checkErrors
};