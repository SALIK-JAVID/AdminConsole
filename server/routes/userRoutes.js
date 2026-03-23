// api routes 
const express = require("express");
const router  = express.Router();

const {
  getUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  getUserStats,
} = require("../controllers/userController");

// Stats route must come BEFORE /:id to avoid "stats" being treated as an id
router.get("/stats", getUserStats);

router.route("/")
  .get(getUsers)      // GET  /api/users
  .post(createUser);  // POST /api/users

router.route("/:id")
  .get(getUserById)   // GET    /api/users/:id
  .put(updateUser)    // PUT    /api/users/:id
  .delete(deleteUser); // DELETE /api/users/:id

module.exports = router;