// routes/transaction.route.js

const express = require('express');
const router = express.Router();
const transactionController = require('../controllers/transaction.controller');

router.post('/', transactionController.createTransaction);
router.get('/', transactionController.getAllTransactions);
router.delete('/:id', transactionController.deleteTransaction);

module.exports = router;
