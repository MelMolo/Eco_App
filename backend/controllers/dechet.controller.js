// controllers/dechet.controller.js

const Dechet = require('../models/Dechet');

// Créer un nouveau déchet
exports.createDechet = async (req, res) => {
  try {
    const dechet = await Dechet.create(req.body);
    res.status(201).json(dechet);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer tous les déchets
exports.getAllDechets = async (req, res) => {
  try {
    const dechets = await Dechet.findAll();
    res.status(200).json(dechets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer un déchet par ID
exports.getDechetById = async (req, res) => {
  try {
    const dechet = await Dechet.findByPk(req.params.id);
    if (!dechet) return res.status(404).json({ message: 'Déchet non trouvé' });
    res.status(200).json(dechet);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Mettre à jour un déchet
exports.updateDechet = async (req, res) => {
  try {
    const [updated] = await Dechet.update(req.body, { where: { id_dechet: req.params.id } });
    if (!updated) return res.status(404).json({ message: 'Déchet non trouvé' });
    res.status(200).json({ message: 'Déchet mis à jour avec succès' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Supprimer un déchet
exports.deleteDechet = async (req, res) => {
  try {
    const deleted = await Dechet.destroy({ where: { id_dechet: req.params.id } });
    if (!deleted) return res.status(404).json({ message: 'Déchet non trouvé' });
    res.status(200).json({ message: 'Déchet supprimé avec succès' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Déchets reçus
exports.getDechetsRecus = async (req, res) => {
  try {
    const count = await Dechet.count({ where: { status: "recu" } });
    console.log("Dechets recus:", count);
    res.json({ count });
  } catch (error) {
    console.error(error);
    console.error("Erreur getDechetsRecus:", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// Déchets non recyclés
exports.getDechetsNonRecycles = async (req, res) => {
  try {
    const count = await Dechet.count({ where: { recyclable: false } });
    res.json({ count });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};