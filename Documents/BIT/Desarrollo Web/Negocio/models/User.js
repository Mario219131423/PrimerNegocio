const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  correo: { type: String, required: true, unique: true },
  contrasena: { type: String, required: true },
  fidelidadPuntos: { type: Number, default: 0 },
  direccionEnvio: { type: String, required: true }
}, { timestamps: true });

userSchema.pre('save', async function () {
  if (!this.isModified('contrasena')) return;

  this.contrasena = await bcrypt.hash(this.contrasena, 10);
});

module.exports = mongoose.model('User', userSchema);
