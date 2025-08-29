// controllers/utilisateur.controller.js
const jwt = require('jsonwebtoken');
const transporter = require("../config/mailer");
const Utilisateur = require("../models/Utilisateur");
const bcrypt = require("bcryptjs");

// Créer un nouvel utilisateur
exports.createUtilisateur = async (req, res) => {
  let utilisateur;
  try {
    utilisateur = await Utilisateur.create(req.body);
    console.log("Utilisateur créé :", utilisateur.email);
  } catch (err) {
    console.error("Erreur lors de la création utilisateur :", err);
    return res.status(500).json({ message: "Erreur création utilisateur", error: err.message });
  }

  let token, resetLink;
  try {
    token = jwt.sign({ email: utilisateur.email }, process.env.JWT_SECRET, { expiresIn: "1h" });
    resetLink = `frontend://set-password?token=${token}&email=${encodeURIComponent(utilisateur.email)}`;
    console.log("Lien deeplink :", resetLink);
  } catch (err) {
    console.error("Erreur génération token :", err);
    return res.status(500).json({ message: "Erreur génération token", error: err.message });
  } 

  try {
    await transporter.sendMail({
      from: `"EcoApp" <${process.env.EMAIL_USER}>`,
      to: utilisateur.email,
      subject: "Bienvenue sur EcoApp - Définir votre mot de passe",
      html: `<p>Bonjour ${utilisateur.fullName},</p>
             <p>Pour vous connecter, voici vos informations :</p>
             <p> ${utilisateur.email} </p>
             <p> ${req.body.password} </p>
             <p> Si vous voulez modifier vos informations, aller sur votre profil </p>
             `
    });
    console.log("Email envoyé à :", utilisateur.email);
  } catch (err) {
    console.error("Erreur envoi email :", err);
    return res.status(500).json({ message: "Erreur envoi email", error: err.message });
  }
  res.status(201).json({ message: "Utilisateur créé et email envoyé", utilisateur, token, resetLink });
};



// Fonction forgotPassword
exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;
    const user = await Utilisateur.findOne({ where: { email } });
    if (!user) return res.status(404).json({ message: "Utilisateur non trouvé" });

    const token = jwt.sign({ email: user.email }, process.env.JWT_SECRET, { expiresIn: "1h" });
    const resetLink = `frontend://set-password?token=${token}&email=${encodeURIComponent(user.email)}`;

    await transporter.sendMail({
      from: '"EcoApp" <no-reply@ecoapp.com>',
      to: user.email,
      subject: "Réinitialisation de mot de passe",
      text: `Bonjour, cliquez sur ce lien pour réinitialiser votre mot de passe : ${resetLink}`,
      html: `<p>Bonjour,</p>
             <p>Cliquez sur le bouton ci-dessous pour réinitialiser votre mot de passe :</p>
             <a href="${resetLink}" style="padding:10px 20px; background:#007BFF; color:white; text-decoration:none; border-radius:5px;">Réinitialiser</a>
             <p>Ou copiez ce lien dans votre navigateur : <br/> ${resetLink}</p>`
    });

    console.log("Email de réinitialisation envoyé à :", user.email);
    res.json({ message: "Email envoyé !" });
  } catch (err) {
    console.error("Erreur forgotPassword :", err);
    res.status(500).json({ message: "Erreur serveur", error: err.message });
  }
};
// Récupérer tous les utilisateurs
exports.getAllUtilisateurs = async (req, res) => {
  try {
    const utilisateurs = await Utilisateur.findAll();
    res.status(200).json(utilisateurs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Récupérer un utilisateur par ID
exports.getUtilisateurById = async (req, res) => {
  try {
    const utilisateur = await Utilisateur.findByPk(req.params.id);
    if (!utilisateur) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }
    res.status(200).json(utilisateur);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Mettre à jour un utilisateur
exports.updateUtilisateur = async (req, res) => {
  try {
    const utilisateur = await Utilisateur.findByPk(req.params.id);
    if (!utilisateur) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }
    await utilisateur.update(req.body);
    res.status(200).json(utilisateur);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Supprimer un utilisateur
exports.deleteUtilisateur = async (req, res) => {
  try {
    const utilisateur = await Utilisateur.findByPk(req.params.id);
    if (!utilisateur) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }
    await utilisateur.destroy();
    res.status(200).json({ message: "Utilisateur supprimé avec succès" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.setPassword = async (req, res) => {
  try {
    const { token, email, password } = req.body;

    // Vérifier le token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (decoded.email !== email) {
      return res.status(400).json({ message: "Token invalide" });
    }

    // Hash du nouveau mot de passe
    const hashedPassword = await bcrypt.hash(password, 10);

    // Mise à jour en base
    const utilisateur = await Utilisateur.findOne({ where: { email } });
    if (!utilisateur) return res.status(404).json({ message: "Utilisateur non trouvé" });

    utilisateur.password = hashedPassword;
    await utilisateur.save();

    res.json({ message: "Mot de passe défini avec succès" });
  } catch (err) {
    res.status(500).json({ message: "Token invalide ou expiré" });
  }
};