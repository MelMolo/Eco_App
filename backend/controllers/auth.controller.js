// controllers/auth.controller.js

const db = require('../models');
const Utilisateur = db.Utilisateur;
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

// -------------------- INSCRIPTION / SIGNUP --------------------
exports.signup = async (req, res) => {
  try {
    const { fullName, email, phone, password, userType, departementId, entrepriseId } = req.body;

    // Vérifier si l'utilisateur existe déjà
    const existingUser = await Utilisateur.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: 'Cet email est déjà utilisé' });
    }

    // Hash du mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Création de l'utilisateur
    const user = await Utilisateur.create({
      fullName,
      email,
      phone,
      password: hashedPassword,
      userType,
      departementId: departementId || null,
      entrepriseId: entrepriseId || null
    });

    res.status(201).json({
      message: 'Utilisateur créé avec succès ✅',
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        userType: user.userType,
        departementId: user.departementId,
        entrepriseId: user.entrepriseId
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

    const user = await Utilisateur.findOne({ where: { email } });
    if (!user) {
      return res.status(404).json({ message: 'Utilisateur non trouvé' });
    }

    const passwordValid = await bcrypt.compare(password, user.password);
    if (!passwordValid) {
      return res.status(401).json({ message: 'Mot de passe incorrect' });
    }

    // Générer un token JWT
    const token = jwt.sign(
      { id: user.id, email: user.email, userType: user.userType },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.status(200).json({
      message: 'Connexion réussie ✅',
      token,
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        userType: user.userType,
        departementId: user.departementId,
        entrepriseId: user.entrepriseId
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// -------------------- CHANGEMENT DE MOT DE PASSE --------------------
exports.changePassword = async (req, res) => {
  try {
    const userId = req.user.id; // récupéré via middleware verifyToken
    const { oldPassword, newPassword } = req.body;

    const user = await Utilisateur.findByPk(userId);
    if (!user) return res.status(404).json({ message: 'Utilisateur non trouvé' });

    const passwordValid = await bcrypt.compare(oldPassword, user.password);
    if (!passwordValid) return res.status(401).json({ message: 'Ancien mot de passe incorrect' });

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    res.status(200).json({ message: 'Mot de passe modifié avec succès ✅' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// -------------------- CREATION UTILISATEUR PAR ADMIN / GESTIONNAIRE --------------------
exports.createUser = async (req, res) => {
  try {
    const { fullName, email, phone, password, userType, departementId, entrepriseId } = req.body;

    // Vérifier si l'utilisateur existe déjà
    const existingUser = await Utilisateur.findOne({ where: { email } });
    if (existingUser) {
      return res.status(400).json({ message: 'Cet email est déjà utilisé' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await Utilisateur.create({
      fullName,
      email,
      phone,
      password: hashedPassword,
      userType,
      departementId,
      entrepriseId
    });

    res.status(201).json({
      message: 'Utilisateur créé avec succès par admin/gestionnaire ✅',
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        userType: user.userType,
        departementId: user.departementId,
        entrepriseId: user.entrepriseId
      }
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
