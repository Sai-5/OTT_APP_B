const Review = require("../models/reviewModel");

// add review
module.exports.addReview = async (req, res) => {
  try {
    const { movieId, review, reviewId, datetime } = req.body;
    const user = req.user;

    if (!user || !user._id || !user.username) {
      console.error('User information is missing in request');
      return res.status(400).json({ 
        status: false, 
        msg: "User information is missing. Please log in again." 
      });
    }

    if (!movieId || !review || !reviewId) {
      return res.status(400).json({
        status: false,
        msg: "Missing required fields"
      });
    }

    const newReview = await Review.create({
      reviewId,
      review,
      username: user.username,
      userId: user._id,
      movieId,
      datetime: datetime || new Date(),
    });

    console.log('New review created:', newReview);
    return res.status(201).json({ 
      status: true, 
      reviewId,
      review: newReview
    });
  } catch (error) {
    console.error('Error in addReview:', error);
    return res.status(500).json({ 
      status: false, 
      msg: error.message || "Failed to add review. Please try again." 
    });
  }
};

//based on reviewid
module.exports.editReview = async (req, res) => {
  try {
    const { reviewId, review } = req.body;
    const userId = req.user._id;

    const existingReview = await Review.findOne({ reviewId, userId });
    if (!existingReview) {
      return res.status(404).json({ msg: "Review not found or not authorized", status: false });
    }

    await Review.updateOne(
      { reviewId, userId },
      {
        $set: {
          review,
          datetime: new Date(),
        },
      }
    );
    res.status(200).json({ status: true });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Server issue :(", status: false });
  }
};

module.exports.deleteReview = async (req, res) => {
  try {
    const { reviewId } = req.params;
    const userId = req.user._id;

    const existingReview = await Review.findOne({ reviewId, userId });
    if (!existingReview) {
      return res.status(404).json({ msg: "Review not found or not authorized", status: false });
    }

    await Review.deleteOne({ reviewId, userId });

    res.status(200).json({ status: true });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Server issue :(", status: false });
  }
};

module.exports.getReviews = async (req, res) => {
  try {
    const { movieId } = req.params;

    const reviews = await Review.find({ movieId });

    return res.status(200).json({ status: true, reviews });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ msg: "Server issue :(", status: false });
  }
};
