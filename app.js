const express = require("express");
const cors = require("cors"); // <-- Add this line
const errorHandler = require("./middleware/error.middleware");
const app = express();
app.use(express.json());
const todoRoutes = require("./routes/todo.routes");
app.use(cors());

app.use("/todos", todoRoutes);

module.exports = app;
app.use((req, res, next) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
    });
});
app.use(errorHandler);




