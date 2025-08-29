const Departement = require('../models/Departement');

// Créer un département
exports.createDepartement = async (req, res) => {
    try {
        const departement = await Departement.create(req.body);
        res.status(201).json(departement);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Récupérer tous les départements
exports.getAllDepartements = async (req, res) => {
    try {
        const departements = await Departement.findAll();
        res.status(200).json(departements);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Récupérer un département par id
exports.getDepartementById = async (req, res) => {
    try {
        const departement = await Departement.findByPk(req.params.id);
        if (!departement) return res.status(404).json({ message: 'Département non trouvé' });
        res.status(200).json(departement);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Mettre à jour un département
exports.updateDepartement = async (req, res) => {
    try {
        const departement = await Departement.findByPk(req.params.id);
        if (!departement) return res.status(404).json({ message: 'Département non trouvé' });
        await departement.update(req.body);
        res.status(200).json(departement);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Supprimer un département
exports.deleteDepartement = async (req, res) => {
    try {
        const departement = await Departement.findByPk(req.params.id);
        if (!departement) return res.status(404).json({ message: 'Département non trouvé' });
        await departement.destroy();
        res.status(200).json({ message: 'Département supprimé avec succès' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
