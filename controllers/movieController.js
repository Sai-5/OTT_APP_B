const Movie = require("../models/movieModel");
const { v4 } = require("uuid");

module.exports.addMovie = async (req, res, next) => {
  try {
    const userId = req.user._id;
    console.log(req.user);
    const {
      id,
      mediaType,
      genre_ids,
      title,
      poster_path,
      release_date,
      vote_average,
    } = req.body;

    const findMovie = await Movie.findOne({ id, userId });

    if (findMovie) {
      return res.json({ status: false, msg: "Movie is already saved :)" });
    }

    const movie = await Movie.create({
      id,
      userId,
      mediaType,
      genre_ids,
      title,
      poster_path,
      release_date,
      vote_average,
      saveId: v4(),
    });
    return res.json({ status: true, msg: "Movie Saved successfully :)" });
  } catch (error) {
    console.log(error);
    return res.json({ status: false, msg: "Server issue :(" });
  }
};

module.exports.getMovies = async (req, res, next) => {
  try {
    const movie = await Movie.find({ userId: req.user._id });
    return res.json({ status: true, movies: movie });
  } catch (error) {
    return res.json({ status: false, msg: "Server issue :(" });
  }
};

module.exports.deleteMovie = async (req, res) => {
  try {
    const movieId = parseInt(req.params.id);
    const movie = await Movie.deleteOne({
      userId: req.user._id,
      id: movieId,
    });
    return res.json({ status: true, msg: "Movie is unsaved successfully" });
  } catch (error) {
    return res.json({ status: false, msg: "Server issue :(" });
  }
};

module.exports.markAsWatched = async (req, res) => {
  try {
    const userId = req.user._id;
    const movieId = parseInt(req.params.id);

    const movie = await Movie.findOneAndUpdate(
      { userId, id: movieId },
      { watched: true },
      { new: true }
    );

    if (!movie) {
      return res.json({ status: false, msg: "Movie not found in watchlist" });
    }

    return res.json({ status: true, msg: "Movie marked as watched" });
  } catch (error) {
    console.log(error);
    return res.json({ status: false, msg: "Server issue :(" });
  }
};
