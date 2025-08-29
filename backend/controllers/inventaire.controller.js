// controllers/inventaire.controller.js

const Inventaire = require('../models/Inventaire');

// Créer un inventaire pour un point de dépôt
exports.createInventaire = async (req, res) => {
  try {
    const inventaire = await Inventaire.create(req.body);
    res.status(201).json(inventaire);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer tous les inventaires
exports.getAllInventaires = async (req, res) => {
  try {
    const inventaires = await Inventaire.findAll();
    res.status(200).json(inventaires);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Mettre à jour un inventaire
exports.updateInventaire = async (req, res) => {
  try {
    const [updated] = await Inventaire.update(req.body, { where: { id: req.params.id } });
    if (!updated) return res.status(404).json({ message: 'Inventaire non trouvé' });
    res.status(200).json({ message: 'Inventaire mis à jour avec succès' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Supprimer un inventaire
exports.deleteInventaire = async (req, res) => {
  try {
    const deleted = await Inventaire.destroy({ where: { id: req.params.id } });
    if (!deleted) return res.status(404).json({ message: 'Inventaire non trouvé' });
    res.status(200).json({ message: 'Inventaire supprimé avec succès' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
