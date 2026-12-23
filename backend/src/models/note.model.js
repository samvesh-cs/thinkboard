import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true,
    },
    title: {
        type: String,
        required: true,
        trim: true,
        maxlength: 100,
    },
    content: {
        type: String,
        required: true,
        trim: true,
        maxlength: 10000,
    },
    isFavorite: {
        type: Boolean,
        default: false
    },
    isDeleted: {
        type: Boolean,
        default: false
    },
    deletedAt: {
        type: Date,
        default: null
    }
}, { timestamps: true })


noteSchema.index(
    { deletedAt: 1 },
    {
        expireAfterSeconds: 7 * 24 * 60 * 60,
        partialFilterExpression: {
            isDeleted: true
        }
    }
);

const Note = mongoose.model("Note", noteSchema)

export default Note