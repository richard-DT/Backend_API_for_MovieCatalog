const express = require("express");
const router = express.Router();
const movieController = require("../controllers/movieController");
const { verify, verifyAdmin } = require("../middleware/auth");

// admin-only create movie
router.post("/", verify, verifyAdmin, movieController.addMovie);

// public get all movies
router.get("/", movieController.getMovies);

// public get movie by id
router.get("/:movieId", movieController.getMovieById);

// admin-only update movie
router.put("/:movieId", verify, verifyAdmin, movieController.updateMovie);

// admin-only delete movie
router.delete("/:movieId", verify, verifyAdmin, movieController.deleteMovie);

// comments
router.patch("/:movieId/comments", verify, movieController.addComment);
router.get("/:movieId/comments", verify, movieController.getComments);

module.exports = router;
