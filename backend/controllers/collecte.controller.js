// controllers/collecte.controller.js

const Collecte = require('../models/Collecte');

// Créer une nouvelle collecte
exports.createCollecte = async (req, res) => {
  try {
    const collecte = await Collecte.create(req.body);
    res.status(201).json(collecte);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer toutes les collectes
exports.getAllCollectes = async (req, res) => {
  try {
    const collectes = await Collecte.findAll();
    res.status(200).json(collectes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Mettre à jour une collecte
exports.updateCollecte = async (req, res) => {
  try {
    const [updated] = await Collecte.update(req.body, { where: { id: req.params.id } });
    if (!updated) return res.status(404).json({ message: 'Collecte non trouvée' });
    res.status(200).json({ message: 'Collecte mise à jour avec succès' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Supprimer une collecte
exports.deleteCollecte = async (req, res) => {
  try {
    const deleted = await Collecte.destroy({ where: { id: req.params.id } });
    if (!deleted) return res.status(404).json({ message: 'Collecte non trouvée' });
    res.status(200).json({ message: 'Collecte supprimée avec succès' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Collectes effectuées
exports.getCollectesEffectuees = async (req, res) => {
  try {
    const count = await Collecte.count({ where: { statut: "effectuee" } });
    res.json({ count });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// Collectes en attente
exports.getCollectesEnAttente = async (req, res) => {
  try {
    const count = await Collecte.count({ where: { statut: "en_attente" } });
    res.json({ count });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Erreur serveur" });
  }
};