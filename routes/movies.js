const router = require("express").Router();
const fetchUser = require("../middlewares/fetchUser");

const {
  addMovie,
  getMovies,
  deleteMovie,
  markAsWatched,
} = require("../controllers/movieController");

router.post("/addmovie", fetchUser, addMovie);
router.get("/getmovies", fetchUser, getMovies);
router.delete("/deletemovie/:id", fetchUser, deleteMovie);
router.put("/watch/:id", fetchUser, markAsWatched);
module.exports = router;
