const express = require("express");
const { getTodos, createTodo, updateTodo, deleteTodo } = require("../controllers/todoController");
const { protect } = require("../middleware/auth");

const router = express.Router();

// All todo routes require a logged-in user
router.use(protect);

router.get("/", getTodos);
router.post("/", createTodo);
router.put("/:id", updateTodo);
router.delete("/:id", deleteTodo);

module.exports = router;
//username:alexrengkat_db_user password: C9hivd8ZCf9yW3sB
// uri: mongodb+srv://alexrengkat_db_user:C9hivd8ZCf9yW3sB@todoapp.mdn2zpr.mongodb.net/?appName=todoApp
// uri2:mongodb+srv://alexrengkat_db_user:C9hivd8ZCf9yW3sB@todoapp.mdn2zpr.mongodb.net/
