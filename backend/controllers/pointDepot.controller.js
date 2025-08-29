const PointDepot = require('../models/PointDepot');

// Créer un point de dépôt
exports.createPointDepot = async (req, res) => {
    try {
        const pointDepot = await PointDepot.create(req.body);
        res.status(201).json(pointDepot);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Récupérer tous les points de dépôt
exports.getAllPointDepot = async (req, res) => {
    try {
        const pointsDepot = await PointDepot.findAll();
        res.status(200).json(pointsDepot);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Récupérer un point de dépôt par ID
exports.getPointDepotById = async (req, res) => {
    try {
        const pointDepot = await PointDepot.findByPk(req.params.id);
        if (!pointDepot) return res.status(404).json({ message: 'PointDepot non trouvé' });
        res.status(200).json(pointDepot);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Mettre à jour un point de dépôt
exports.updatePointDepot = async (req, res) => {
    try {
        const pointDepot = await PointDepot.findByPk(req.params.id);
        if (!pointDepot) return res.status(404).json({ message: 'PointDepot non trouvé' });
        await pointDepot.update(req.body);
        res.status(200).json(pointDepot);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Supprimer un point de dépôt
exports.deletePointDepot = async (req, res) => {
    try {
        const pointDepot = await PointDepot.findByPk(req.params.id);
        if (!pointDepot) return res.status(404).json({ message: 'PointDepot non trouvé' });
        await pointDepot.destroy();
        res.status(200).json({ message: 'PointDepot supprimé avec succès' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
