const express = require("express");
const { authorizeRole } = require("../middleware/roleMiddleware");

const {
    getNotes,
    getNoteById,
    createNote,
    updateNote,
    deleteNote
} = require("../controllers/noteController");

const { isAuthenticated } = require("../middleware/authMiddleware");

const router = express.Router();

// Get all notes
router.get("/notes", isAuthenticated, getNotes);

// Get one note
router.get("/notes/:id", isAuthenticated, getNoteById);

// Create note
router.post("/notes", isAuthenticated, createNote);

// Update note
router.put("/notes/:id", isAuthenticated, updateNote);

// Delete note
router.delete("/notes/:id", isAuthenticated, deleteNote);

// Admin-only route
router.get(
    "/admin",
    isAuthenticated,
    authorizeRole("admin"),
    (req, res) => {
        res.status(200).json({
            message: "Welcome Admin! Access granted."
        });
    }
);

module.exports = router;
