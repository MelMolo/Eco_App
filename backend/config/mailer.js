// config/mailer.js
const nodemailer = require("nodemailer");

let transporter;

if (process.env.NODE_ENV === "development") {
  // ⚡ En dev → MailDev
  transporter = nodemailer.createTransport({
    host: "localhost",
    port: 1025,
    ignoreTLS: true,
  });
  console.log("Transporteur MailDev activé (dev)");
} else {
  // ⚡ En prod → Gmail / SMTP
  transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER, // ton email Gmail
      pass: process.env.EMAIL_PASS, // ton mot de passe ou app password
    },
  });
  console.log("Transporteur Gmail activé (prod)");
}

// Test rapide pour vérifier la connexion au serveur SMTP
transporter.verify(function (error, success) {
  if (error) {
    console.error("Erreur transporteur SMTP:", error);
  } else {
    console.log("Transporteur SMTP prêt à envoyer les mails !");
  }
});

module.exports = transporter;