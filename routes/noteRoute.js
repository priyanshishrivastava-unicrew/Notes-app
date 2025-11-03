const express = require("express");
const router = express.Router();
const { getAllNotes,
    createNotes,
    updateNote,
    deleteNote, } = require("../controllers/notecontroller");

    router.get('/', getAllNotes);
    router.post('/', createNotes);
    router.put('/:id', updateNote);
    router.delete('/:id', deleteNote);

    module.exports = router;