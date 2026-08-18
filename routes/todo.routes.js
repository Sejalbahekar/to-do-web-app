
const express = require("express");
const router = express.Router();

const { getTodos, createTodo,deleteTodo, updateTodo ,getTodoById } = require("../controllers/todo.controller");

router.get("/", getTodos);
router.post("/", createTodo);
router.delete("/:id", deleteTodo);
router.put("/:id",updateTodo);
router.get("/:id", getTodoById);


module.exports = router;