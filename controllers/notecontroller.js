const Note = require("../models/noteModel");

const getAllNotes = async (req, res ) => {
    try{
        const notes = await Note.find();
        res.status(200).json(notes);

    }catch(err){

        res.status(500).jason({message: "Error Fetching Notes", err});
    }

};

const createNotes  = async ( req, res)=> {
    try{
        const {title,content} = req.body;
        const newNote = new Note({title,content});
        const savedNote = await newNote.save();
        res.status(201).json(savedNote);

    }catch  (err){
        res.status(500).jason({message: "error cathing Notes", err});
    }
};

const updateNote = async (req, res)=> {
    try{
        console.log(req.params.id)
        const note = await Note.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
        });
        console.log("--------", note)
        if(!note){
            return res.status(404).json({message: "note not Found"});
        }
        res.status(200).json(note);

    }catch (err){
        res.status(500).json({message: "Error Updating Note"});
    }

};

const deleteNote = async (req, res) => {
    try{
        const note = await Note.findByIdAndDelete(req.params.id);
        if(!note)
            return res.status(404).json({message: "Note not found"});
            res.status(200).json({message: "Note Deleted Successfully"});
    }catch (err){
        res.status(500).json({message: "Error Deleting Note"});
    }
};


module.exports = {
    getAllNotes,
    createNotes,
    updateNote,
    deleteNote,
};