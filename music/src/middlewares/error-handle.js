export function errorHandle(err, _req, res, next) {
    if (!err.statusCode) {
        console.log('Danggg', err);
    }
    const statusCode = err?.statusCode || 500;
    const message = err?.message || "Internal server error";
    return res.status(statusCode).json({
        statusCode,
        message
    })
}