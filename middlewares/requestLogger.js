const requestLogger = (req, res, next) => {
    const {method, url} = req;
    const startTime = new Date().toISOString();
    console.log(`[${startTime}] Request: Method=${method}, URL=${url}`);
    next();
};

module.exports = requestLogger;