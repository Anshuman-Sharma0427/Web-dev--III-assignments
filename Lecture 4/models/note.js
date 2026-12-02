
const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
        minlength: 3
    },

    description: {
        type: String
    },

    notes: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    referenceLink: {
        type: String
    },

    authorName: {
        type: String
    },

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }

}, { timestamps: true });

module.exports = mongoose.model("Note", noteSchema);
