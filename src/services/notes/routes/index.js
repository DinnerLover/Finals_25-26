import express from 'express';
import {
  createNote,
  getAllNotes,
  getNoteById,
  editNoteById,
  deleteNoteById
} from './controller/note-controller.js';
import {validate, validateQuery} from '../../../middlewares/validate.js';
import {notePayloadScheme, noteQueryScheme} from '../validator/scheme.js';
const notes = express.Router();
notes.post('/notes', validate(notePayloadScheme), createNote);
notes.get('/notes', validateQuery(noteQueryScheme), getAllNotes);
notes.get('/notes/:id', getNoteById);
notes.put('/notes/:id', validate(notePayloadScheme), editNoteById);
notes.delete('/notes/:id', deleteNoteById);
export default notes;