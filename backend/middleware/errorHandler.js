/**
 * Global error handling middleware
 */
function errorHandler(err, req, res, next) {
    console.error('Error:', err.message);
    console.error('Stack:', err.stack);

    // Mongoose validation error
    if (err.name === 'ValidationError') {
        const messages = Object.values(err.errors).map((e) => e.message);
        return res.status(400).json({
            error: true,
            message: messages.join('. '),
            statusCode: 400,
        });
    }

    // Mongoose cast error (invalid ObjectId)
    if (err.name === 'CastError') {
        return res.status(400).json({
            error: true,
            message: 'Invalid record ID format',
            statusCode: 400,
        });
    }

    // Custom API errors
    if (err.statusCode) {
        return res.status(err.statusCode).json({
            error: true,
            message: err.message,
            statusCode: err.statusCode,
        });
    }

    // Default 500
    res.status(500).json({
        error: true,
        message: 'Internal server error. Please try again later.',
        statusCode: 500,
    });
}

module.exports = errorHandler;
