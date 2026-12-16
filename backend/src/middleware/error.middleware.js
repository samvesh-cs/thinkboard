function errorHandler(err, req, res, next) {
    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal Server Error";

    // invalid id
    if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid resource ID";
    }

    if (err.name === "ValidationError") {
        statusCode = 400;
        message = "Invalid data provided";
    }

    //duplicate
    if (err.code === 11000) {
        statusCode = 409;
        message = "Resource already exists";
    }

    console.error("API Error:", {
        method: req.method,
        url: req.originalUrl,
        message: err.message,
        stack: err.stack
    });

    res
        .status(statusCode)
        .json({
            success: false,
            message: statusCode === 500
                ? "Internal Server Error"
                : message
        });
}

export default errorHandler;