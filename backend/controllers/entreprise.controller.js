const Entreprise = require('../models/Entreprise');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// -------------------- INSCRIPTION / SIGNUP --------------------
exports.signup = async (req, res) => {
  try {
    const { nom, email, phone, password, adresse } = req.body;

    // Vérifier si l'Entreprise existe déjà
    const existingEntreprise = await Entreprise.findOne({ where: { email } });
    if (existingEntreprise) {
      return res.status(400).json({ message: 'Cet email est déjà utilisé' });
    }

    // Hash du mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Création de l'Entreprise
    const entreprise = await Entreprise.create({
      nom,
      email,
      phone,
      adresse,
      password: hashedPassword
    });

    res.status(201).json({
      message: 'Entreprise créé avec succès ✅',
      entreprise: {
        id: entreprise.id,
        nom: entreprise.nom,
        email: entreprise.email,
        phone: entreprise.phone,
        adresse : entreprise.adresse
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// -------------------- CONNEXION / LOGIN --------------------
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const entreprise = await Entreprise.findOne({ where: { email } });
    if (!entreprise) {
      return res.status(404).json({ message: 'Entreprise non trouvé' });
    }

    const passwordValid = await bcrypt.compare(password, entreprise.password);
    if (!passwordValid) {
      return res.status(401).json({ message: 'Mot de passe incorrect' });
    }

    // Générer un token JWT
    const token = jwt.sign(
      { id: entreprise.id, email: entreprise.email },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.status(200).json({
      message: 'Connexion réussie ✅',
      token,
      entreprise: {
        id: entreprise.id,
        nom: entreprise.nom,
        email: entreprise.email,
        adresse: entreprise.adresse
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// -------------------- CHANGEMENT DE MOT DE PASSE --------------------
exports.changePassword = async (req, res) => {
  try {
    const entrepriseId = req.entreprise.id; // récupéré via middleware verifyToken
    const { oldPassword, newPassword } = req.body;

    const entreprise = await Entreprise.findByPk(entrepriseId);
    if (!entreprise) return res.status(404).json({ message: 'Entreprise non trouvé' });

    const passwordValid = await bcrypt.compare(oldPassword, entreprise.password);
    if (!passwordValid) return res.status(401).json({ message: 'Ancien mot de passe incorrect' });

    entreprise.password = await bcrypt.hash(newPassword, 10);
    await entreprise.save();

    res.status(200).json({ message: 'Mot de passe modifié avec succès ✅' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer toutes les entreprises
exports.getAllEntreprises = async (req, res) => {
    try {
        const entreprises = await Entreprise.findAll();
        res.status(200).json(entreprises);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Récupérer une entreprise par id
exports.getEntrepriseById = async (req, res) => {
    try {
        const entreprise = await Entreprise.findByPk(req.params.id);
        if (!entreprise) return res.status(404).json({ message: 'Entreprise non trouvée' });
        res.status(200).json(entreprise);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Mettre à jour une entreprise
exports.updateEntreprise = async (req, res) => {
    try {
        const entreprise = await Entreprise.findByPk(req.params.id);
        if (!entreprise) return res.status(404).json({ message: 'Entreprise non trouvée' });
        await entreprise.update(req.body);
        res.status(200).json(entreprise);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Supprimer une entreprise
exports.deleteEntreprise = async (req, res) => {
    try {
        const entreprise = await Entreprise.findByPk(req.params.id);
        if (!entreprise) return res.status(404).json({ message: 'Entreprise non trouvée' });
        await entreprise.destroy();
        res.status(200).json({ message: 'Entreprise supprimée avec succès' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
