export function errorHandler(err, req, res, next) {
  console.error(`[${req.method}] ${req.originalUrl}`, err);
  const status = err.status || 500;
  res.status(status).json({
    error: err.message || 'Something went wrong',
    ...(process.env.NODE_ENV !== 'production' && { stack: err.stack }),
  });
}