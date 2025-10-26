const advertisementModel = require('../models/advertisementModel');

exports.showHomePage = async (req, res) => {
    try {
        const advertisements = await advertisementModel.getAll();
        res.render('index', { advertisements: advertisements });
    } catch (err) {
        console.error("Erreur lors de la récupération des annonces :", err);
        res.status(500).send("Erreur serveur.");
    }
};