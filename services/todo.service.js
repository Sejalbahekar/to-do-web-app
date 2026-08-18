const Todo = require("../models/todo.model");

const createTodo = async (data) => {
    return await Todo.create(data);
};

const getTodos = async (search, sort, page = 1, limit = 10) => {
     page = Number(page);
    limit = Number(limit);
    const query = {};
// $regex = Search for matching text.
// Empty query = all todos, filtered query = matching todos.
    if (search) {
        query.title = { $regex: search, $options: "i" };
    }

    let sortOption = { createdAt: -1 };

    if (sort === "oldest") {
        sortOption = { createdAt: 1 };
    }

    if (sort === "a-z") {
        sortOption = { title: 1 };
    }

    if (sort === "z-a") {
        sortOption = { title: -1 };
    }
    const skip = (page - 1) * limit;

  const total = await Todo.countDocuments(query);
// If search exists, add a search condition to query; otherwise query stays empty and returns all todos.
const todos = await Todo.find(query)
    .sort(sortOption)
    .skip(skip)
    .limit(limit);

return {
    todos,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit),
};
};


const updateTodo = async (id, data) => {
    return await Todo.findByIdAndUpdate(id, data, { new: true });
};


const deleteTodo = async (id) => {
    return await Todo.findByIdAndDelete(id);
};



const getTodoById = async (id) => {
    return await Todo.findById(id);
};



module.exports = {
    createTodo,
    getTodos,
    updateTodo,
    deleteTodo,
    getTodoById,
};