const router = require("express").Router();
const { createSubscription, getSubscription, getAllSubscriptions, deleteSubscription } = require("../controllers/subscriptionController");
const fetchUser = require("../middlewares/fetchUser");

router.post("/create", fetchUser, createSubscription);
router.get("/get", fetchUser, getSubscription);
router.get("/all", fetchUser, getAllSubscriptions);
router.delete("/delete/:id", fetchUser, deleteSubscription);

module.exports = router;
