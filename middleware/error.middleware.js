const errorHandler = (err, req, res, next) => {
    if (err.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            message: Object.values(err.errors)[0].message,
        });
    }

    res.status(500).json({
        success: false,
        message: err.message,
    });
};

module.exports = errorHandler;