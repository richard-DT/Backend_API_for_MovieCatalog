const Movie = require("../models/Movie");
const mongoose = require("mongoose");

function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

// --------------------- Add Movie ---------------------
async function addMovie(req, res, next) {
  try {
    if (req.body.id || req.body._id) {
      return res.status(400).json({ message: "Do not include id in request body" });
    }

    const { title, director, year, description, genre } = req.body;
    if (!title) return res.status(400).json({ message: "Title is required" });

    const movie = new Movie({ title, director, year, description, genre });
    await movie.save();

    return res.status(201).json({
      _id: movie._id,
      title: movie.title,
      director: movie.director,
      year: movie.year,
      description: movie.description,
      genre: movie.genre,
      comments: movie.comments || [],
      __v: movie.__v
    });
  } catch (err) {
    next(err);
  }
}

// --------------------- Get All Movies ---------------------
async function getMovies(req, res, next) {
  try {
    const movies = await Movie.find();
    const moviesArray = movies.map(m => ({
      _id: m._id,
      title: m.title,
      director: m.director,
      year: m.year,
      description: m.description,
      genre: m.genre,
      comments: m.comments || [],
      __v: m.__v
    }));

    return res.status(200).json(moviesArray);
  } catch (err) {
    next(err);
  }
}

// --------------------- Get Movie By ID ---------------------
async function getMovieById(req, res, next) {
  try {
    const { movieId } = req.params;
    if (!isValidObjectId(movieId)) return res.status(400).json({ message: "Invalid movie id" });

    const movie = await Movie.findById(movieId);
    if (!movie) return res.status(404).json({ message: "Movie not found" });

    return res.status(200).json({
      _id: movie._id,
      title: movie.title,
      director: movie.director,
      year: movie.year,
      description: movie.description,
      genre: movie.genre,
      comments: movie.comments || [],
      __v: movie.__v
    });
  } catch (err) {
    next(err);
  }
}

// --------------------- Update Movie ---------------------
async function updateMovie(req, res, next) {
  try {
    const { movieId } = req.params;
    if (!isValidObjectId(movieId)) return res.status(400).json({ message: "Invalid movie id" });
    if (req.body.id || req.body._id) return res.status(400).json({ message: "Do not include id in request body" });

    const updateFields = {};
    ["title", "director", "year", "description", "genre"].forEach(field => {
      if (field in req.body) updateFields[field] = req.body[field];
    });

    const updated = await Movie.findByIdAndUpdate(movieId, updateFields, { new: true });
    if (!updated) return res.status(404).json({ message: "Movie not found" });

    return res.status(200).json({
      
        _id: updated._id,
        title: updated.title,
        director: updated.director,
        year: updated.year,
        description: updated.description,
        genre: updated.genre,
        comments: updated.comments || [],
        __v: updated.__v
      
    });
  } catch (err) {
    next(err);
  }
}

// --------------------- Delete Movie ---------------------
async function deleteMovie(req, res, next) {
  try {
    const { movieId } = req.params;
    if (!isValidObjectId(movieId)) return res.status(400).json({ message: "Invalid movie id" });

    const removed = await Movie.findByIdAndDelete(movieId);
    if (!removed) return res.status(404).json({ message: "Movie not found" });

    return res.status(200).json({ message: "Movie deleted successfully" });
  } catch (err) {
    next(err);
  }
}

// --------------------- Add Comment ---------------------
async function addComment(req, res, next) {
  try {
    const { movieId } = req.params;
    const { comment } = req.body;

    if (!isValidObjectId(movieId)) return res.status(400).json({ message: "Invalid movie id" });
    if (!comment || typeof comment !== "string") return res.status(400).json({ message: "Comment is required" });
    if (req.body.id || req.body._id) return res.status(400).json({ message: "Do not include id in request body" });

    const movie = await Movie.findById(movieId);
    if (!movie) return res.status(404).json({ message: "Movie not found" });

    movie.comments.push({ userId: req.user.id, comment });
    await movie.save();

    return res.status(200).json({
        _id: movie._id,
        title: movie.title,
        director: movie.director,
        year: movie.year,
        description: movie.description,
        genre: movie.genre,
        comments: movie.comments,
        __v: movie.__v
    });
  } catch (err) {
    next(err);
  }
}

// --------------------- Get Comments ---------------------
async function getComments(req, res, next) {
  try {
    const { movieId } = req.params;
    if (!isValidObjectId(movieId)) return res.status(400).json({ message: "Invalid movie id" });

    const movie = await Movie.findById(movieId).select("comments");
    if (!movie) return res.status(404).json({ message: "Movie not found" });

    const commentsArray = movie.comments.map(c => ({
      _id: c._id,
      userId: c.userId,
      comment: c.comment
    }));

    return res.status(200).json(commentsArray);
  } catch (err) {
    next(err);
  }
}

module.exports = {
  addMovie,
  getMovies,
  getMovieById,
  updateMovie,
  deleteMovie,
  addComment,
  getComments
};
