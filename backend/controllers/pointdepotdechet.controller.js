// controllers/pointDepotDechet.controller.js

const PointDepotDechet = require('../models/PointDepotDechet');

// Ajouter un déchet à un point de dépôt
exports.createPointDepotDechet = async (req, res) => {
  try {
    const pointDepotDechet = await PointDepotDechet.create(req.body);
    res.status(201).json(pointDepotDechet);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer tous les déchets dans tous les points de dépôt
exports.getAllPointDepotDechet = async (req, res) => {
  try {
    const pointsDepotDechet = await PointDepotDechet.findAll();
    res.status(200).json(pointsDepotDechet);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Mettre à jour un déchet dans un point de dépôt
exports.updatePointDepotDechet = async (req, res) => {
  try {
    const [updated] = await PointDepotDechet.update(req.body, { where: { id: req.params.id } });
    if (!updated) return res.status(404).json({ message: 'Déchet non trouvé dans le point de dépôt' });
    res.status(200).json({ message: 'Déchet mis à jour dans le point de dépôt avec succès' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Supprimer un déchet d'un point de dépôt
exports.deletePointDepotDechet = async (req, res) => {
  try {
    const deleted = await PointDepotDechet.destroy({ where: { id: req.params.id } });
    if (!deleted) return res.status(404).json({ message: 'Déchet non trouvé dans le point de dépôt' });
    res.status(200).json({ message: 'Déchet supprimé du point de dépôt avec succès' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
