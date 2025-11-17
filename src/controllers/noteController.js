import { Note } from '../models/Note.js';

export async function listNotes(req, res) {
  const notes = await Note.find({ userId: req.user._id }).sort({ updatedAt: -1 });
  return res.json(notes.map(n => n.toPublic()));
}

export async function createNote(req, res) {
  try {
    const { title, content, tags } = req.body;
    if (!title || !content) return res.status(400).send('title and content are required');
    const note = await Note.create({ title, content, tags: Array.isArray(tags) ? tags : [], userId: req.user._id });
    return res.status(201).json(note.toPublic());
  } catch (e) {
    console.error(e);
    return res.status(500).send('Server error');
  }
}

export async function getNote(req, res) {
  const note = await Note.findOne({ _id: req.params.id, userId: req.user._id });
  if (!note) return res.status(404).send('Note not found');
  return res.json(note.toPublic());
}

export async function updateNote(req, res) {
  const { title, content, tags } = req.body;
  const note = await Note.findOneAndUpdate(
    { _id: req.params.id, userId: req.user._id },
    { $set: { ...(title !== undefined && { title }), ...(content !== undefined && { content }), ...(tags !== undefined && { tags }) } },
    { new: true }
  );
  if (!note) return res.status(404).send('Note not found');
  return res.json(note.toPublic());
}

export async function deleteNote(req, res) {
  const note = await Note.findOneAndDelete({ _id: req.params.id, userId: req.user._id });
  if (!note) return res.status(404).send('Note not found');
  return res.status(204).send();
}