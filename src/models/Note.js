import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  content: { type: String, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  tags: { type: [String], default: [] },
}, { timestamps: true });

noteSchema.methods.toPublic = function() {
  return {
    _id: this._id.toString(),
    title: this.title,
    content: this.content,
    userId: this.userId?.toString(),
    tags: this.tags,
    createdAt: this.createdAt,
    updatedAt: this.updatedAt,
  };
};

export const Note = mongoose.model('Note', noteSchema);