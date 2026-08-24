/**
 * Request Logger Middleware
 * Logs [METHOD] [PATH] [STATUS] [RESPONSE-TIME ms] for every request.
 * Uses res.on('finish') to capture the final status code after the response is sent.
 */
const requestLogger = (req, res, next) => {
  const startTime = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - startTime;
    console.log(
      `[${req.method}] ${req.originalUrl} [${res.statusCode}] [${duration}ms]`
    );
  });

  next();
};

module.exports = requestLogger;
