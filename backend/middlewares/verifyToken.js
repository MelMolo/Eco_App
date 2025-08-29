// middlewares/verifyToken.js

const jwt = require('jsonwebtoken'); // Importe la bibliothèque jsonwebtoken
require('dotenv').config(); // Pour charger la clé secrète depuis les variables d'environnement

// Le secret JWT (doit être le même que celui utilisé pour signer les tokens lors de la connexion)
const jwtSecret = process.env.JWT_SECRET;

// Middleware pour vérifier le token JWT
const verifyToken = (req, res, next) => {
  // 1. Récupérer le token de l'en-tête Authorization
  // Le format typique est "Bearer TOKEN_STRING"
  const authHeader = req.headers['authorization'];
  if (!authHeader) {
    return res.status(401).json({ message: 'Accès refusé. Aucun token fourni.' });
  }

  const token = authHeader.split(' ')[1]; // Prend la deuxième partie après 'Bearer'

  if (!token) {
    return res.status(401).json({ message: 'Accès refusé. Format de token invalide.' });
  }

  // 2. Vérifier le token
  try {
    // jwt.verify() va décoder le token et vérifier sa validité (signature, expiration)
    // Le payload (les données encodées dans le token) est récupéré ici
    const decoded = jwt.verify(token, jwtSecret);

    // Attacher les informations de l'utilisateur décodées à l'objet de requête
    // afin que les routes suivantes puissent y accéder (ex: req.utilisateur.id)
    req.utilisateur = decoded; // ou req.user = decoded; selon votre préférence

    // Passer au middleware ou à la route suivante
    next();
  } catch (error) {
    // Gérer les erreurs de vérification du token
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({ message: 'Accès refusé. Token expiré.' });
    }
    // Pour toute autre erreur de JWT (ex: JsonWebTokenError pour signature invalide)
    return res.status(403).json({ message: 'Accès refusé. Token invalide.' });
  }
};

module.exports = verifyToken;