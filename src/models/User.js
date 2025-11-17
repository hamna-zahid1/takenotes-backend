import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
  email: {
  type: String,
  required: true,
  unique: true,
  lowercase: true,
  trim: true,
  match: [/^\S+@\S+\.\S+$/, "Invalid email"]
},
  name: { type: String, required: true, trim: true },
  passwordHash: {
  type: String,
  required: true,
  minlength: 60 
},
  avatar: { type: String },
}, { timestamps: true });

userSchema.index({ email: 1 }, { unique: true });

userSchema.methods.toPublic = function() {
  return {
    _id: this._id.toString(),
    email: this.email,
    name: this.name,
    avatar: this.avatar,
    createdAt: this.createdAt,
  };
};

export const User = mongoose.model('NotesUser', userSchema, 'notes_users');