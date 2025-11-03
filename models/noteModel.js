// models/Note.js
const mongoose = require('mongoose');

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,         // validation: title must exist
      trim: true,             // whitespace remove karega ends se
      maxlength: 150
    },
    content: {
      type: String,
      required: true,
    }
  },
  {
    timestamps: true // createdAt aur updatedAt fields automatically
  }
);

const Note = mongoose.model('Note', noteSchema);

module.exports = Note;
