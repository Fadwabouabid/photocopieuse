const mongoose = require('mongoose');

// Définition du schéma User
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  age: Number
});

// Export du modèle
module.exports = mongoose.model('User', userSchema);
