// controllers/declaration.controller.js

const Declaration = require('../models/Declaration');

// Créer une nouvelle déclaration de déchet
exports.createDeclaration = async (req, res) => {
  try {
    const declaration = await Declaration.create(req.body);
    res.status(201).json(declaration);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer toutes les déclarations
exports.getAllDeclarations = async (req, res) => {
  try {
    const declarations = await Declaration.findAll();
    res.status(200).json(declarations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer une déclaration par ID
exports.getDeclarationById = async (req, res) => {
  try {
    const declaration = await Declaration.findByPk(req.params.id);
    if (!declaration) return res.status(404).json({ message: 'Déclaration non trouvée' });
    res.status(200).json(declaration);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Mettre à jour une déclaration
exports.updateDeclaration = async (req, res) => {
  try {
    const [updated] = await Declaration.update(req.body, { where: { id_declaration: req.params.id } });
    if (!updated) return res.status(404).json({ message: 'Déclaration non trouvée' });
    res.status(200).json({ message: 'Déclaration mise à jour avec succès' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Supprimer une déclaration
exports.deleteDeclaration = async (req, res) => {
  try {
    const deleted = await Declaration.destroy({ where: { id_declaration: req.params.id } });
    if (!deleted) return res.status(404).json({ message: 'Déclaration non trouvée' });
    res.status(200).json({ message: 'Déclaration supprimée avec succès' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
