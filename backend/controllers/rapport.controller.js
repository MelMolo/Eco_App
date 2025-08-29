// controllers/rapport.controller.js

const Rapport = require('../models/Rapport');

// Créer un rapport
exports.createRapport = async (req, res) => {
  try {
    const rapport = await Rapport.create(req.body);
    res.status(201).json(rapport);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer tous les rapports
exports.getAllRapports = async (req, res) => {
  try {
    const rapports = await Rapport.findAll();
    res.status(200).json(rapports);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Supprimer un rapport
exports.deleteRapport = async (req, res) => {
  try {
    const deleted = await Rapport.destroy({ where: { id: req.params.id } });
    if (!deleted) return res.status(404).json({ message: 'Rapport non trouvé' });
    res.status(200).json({ message: 'Rapport supprimé avec succès' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
