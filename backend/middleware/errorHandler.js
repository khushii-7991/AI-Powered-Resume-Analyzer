import multer from 'multer';
export default function errorHandler(err, req, res, next) {

    if (res.headersSent) {
        return next(err);
    }

    if (err instanceof multer.MulterError) {

    if (err.code === 'LIMIT_FILE_SIZE') {

        return res.status(413).json({
            success: false,
            message: 'Resume size must not exceed 5 MiB'
        });

    }

    if (err.code === 'LIMIT_UNEXPECTED_FILE') {

        return res.status(400).json({
            success: false,
            message: 'Upload exactly one PDF using the resume field'
        });

    }

    return res.status(400).json({
        success: false,
        message: 'File upload limits exceeded or invalid upload'
    });
}

if (err.code === 'INVALID_FILE_TYPE') {

    return res.status(415).json({
        success: false,
        message: 'Only PDF files are allowed'
    });

}

if (
    err.code === 'AI_GENERATION_FAILED' ||
    err.code === 'INVALID_AI_RESPONSE'
) {

    return res.status(err.status).json({
        success: false,
        code: err.code,
        message: err.message
    });

}

    const errorStatus = err.status || err.statusCode;

    const statusCode =
        Number.isInteger(errorStatus) &&
        errorStatus >= 400 &&
        errorStatus <= 599
            ? errorStatus
            : 500;

    console.error('Request failed:', err.name);

    res.status(statusCode).json({
        success: false,
        message: statusCode === 400
            ? 'Invalid request'
            : statusCode === 413
                ? 'Request is too large'
                : statusCode >= 500
                    ? 'Internal server error'
                    : 'Request failed'
    });

}