export function requestLogger(req, _res, next) {
  if (process.env.NODE_ENV === 'test') return next();
  next();
}