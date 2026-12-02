
const Note = require("../models/note");

// Get all notes of logged-in user
const getNotes = async (req, res) => {
    try {
        const notes = await Note.find({
            user: req.user
        }).sort({ createdAt: -1 });

        res.status(200).json(notes);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get one note by ID
const getNoteById = async (req, res) => {
    try {
        const note = await Note.findOne({
            _id: req.params.id,
            user: req.user
        });

        if (!note) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json(note);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create a note
const createNote = async (req, res) => {
    try {
        const {
            title,
            description,
            notes,
            category,
            referenceLink,
            authorName
        } = req.body;

        if (!title || !notes || !category) {
            return res.status(400).json({
                message: "Title, notes and category are required"
            });
        }

        const newNote = await Note.create({
            title,
            description,
            notes,
            category,
            referenceLink,
            authorName,
            user: req.user
        });

        res.status(201).json({
            message: "Note created successfully",
            note: newNote
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};


const updateNote = async (req, res) => {
    try {
        const {
            title,
            description,
            notes,
            category,
            referenceLink,
            authorName
        } = req.body;

        const updatedNote = await Note.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user
            },
            {
                $set: {
                    title,
                    description,
                    notes,
                    category,
                    referenceLink,
                    authorName
                }
            },
            {
                returnDocument: "after",
                runValidators: true
            }
        );

        if (!updatedNote) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json({
            message: "Note updated successfully",
            note: updatedNote
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


const deleteNote = async (req, res) => {
    try {
        const deletedNote = await Note.findOneAndDelete({
            _id: req.params.id,
            user: req.user
        });

        if (!deletedNote) {
            return res.status(404).json({
                message: "Note not found"
            });
        }

        res.status(200).json({
            message: "Note deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getNotes,
    getNoteById,
    createNote,
    updateNote,
    deleteNote
};
