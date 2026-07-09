const mongoose = require('mongoose');
const crypto = require('crypto');

function hashPassword(password) {
  return crypto.createHash('sha256').update(password).digest('hex');
}

const userSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true }
}, { timestamps: true });

userSchema.methods.comparePassword = function (candidatePassword) {
  return hashPassword(candidatePassword) === this.password;
};

userSchema.statics.hashPassword = hashPassword;

module.exports = mongoose.model('User', userSchema);