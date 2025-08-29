// controllers/transformationDechet.controller.js

const TransformationDechet = require('../models/TransformationDechet');

// Créer une transformation de déchet
exports.createTransformation = async (req, res) => {
  try {
    const transformation = await TransformationDechet.create(req.body);
    res.status(201).json(transformation);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer toutes les transformations
exports.getAllTransformations = async (req, res) => {
  try {
    const transformations = await TransformationDechet.findAll();
    res.status(200).json(transformations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Supprimer une transformation
exports.deleteTransformation = async (req, res) => {
  try {
    const deleted = await TransformationDechet.destroy({ where: { id: req.params.id } });
    if (!deleted) return res.status(404).json({ message: 'Transformation non trouvée' });
    res.status(200).json({ message: 'Transformation supprimée avec succès' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
