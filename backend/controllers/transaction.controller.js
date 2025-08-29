// controllers/transaction.controller.js

const Transaction = require('../models/Transaction');

// Créer une transaction
exports.createTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.create(req.body);
    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer toutes les transactions
exports.getAllTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.findAll();
    res.status(200).json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Supprimer une transaction
exports.deleteTransaction = async (req, res) => {
  try {
    const deleted = await Transaction.destroy({ where: { id: req.params.id } });
    if (!deleted) return res.status(404).json({ message: 'Transaction non trouvée' });
    res.status(200).json({ message: 'Transaction supprimée avec succès' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
