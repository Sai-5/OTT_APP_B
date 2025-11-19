const router = require("express").Router();

const { register, login, getAllUsers, deleteUser } = require("../controllers/userController");
const fetchUser = require("../middlewares/fetchUser");

router.post("/register", register);
router.post("/login", login);
router.get("/users", fetchUser, getAllUsers);
router.delete("/users/:id", fetchUser, deleteUser);
module.exports = router;
