// controllers/declarationDechetNonTransforme.controller.js

const DeclarationDechetNonTransforme = require('../models/DeclarationDechetNonTransforme');

// Créer une nouvelle déclaration de déchet non transformé
exports.createDeclarationNonTransforme = async (req, res) => {
  try {
    const declaration = await DeclarationDechetNonTransforme.create(req.body);
    res.status(201).json(declaration);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer toutes les déclarations de déchets non transformés
exports.getAllDeclarationsNonTransforme = async (req, res) => {
  try {
    const declarations = await DeclarationDechetNonTransforme.findAll();
    res.status(200).json(declarations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Mettre à jour une déclaration
exports.updateDeclarationNonTransforme = async (req, res) => {
  try {
    const [updated] = await DeclarationDechetNonTransforme.update(req.body, { where: { id: req.params.id } });
    if (!updated) return res.status(404).json({ message: 'Déclaration non trouvée' });
    res.status(200).json({ message: 'Déclaration mise à jour avec succès' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Supprimer une déclaration
exports.deleteDeclarationNonTransforme = async (req, res) => {
  try {
    const deleted = await DeclarationDechetNonTransforme.destroy({ where: { id: req.params.id } });
    if (!deleted) return res.status(404).json({ message: 'Déclaration non trouvée' });
    res.status(200).json({ message: 'Déclaration supprimée avec succès' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
