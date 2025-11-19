const mongoose = require("mongoose");

const commentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  comment: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const movieSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    director: { type: String, default: "" },
    year: { type: Number },
    description: { type: String, default: "" },
    genre: { type: String, default: "" },
    comments: { type: [commentSchema], default: [] }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Movie", movieSchema);
