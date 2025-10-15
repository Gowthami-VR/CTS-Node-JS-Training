// middlewares/originCheck.js
module.exports = (req, res, next) => {
  const allowedOrigin = 'https://appdomain.com'; // Replace with your actual domain

  if (req.headers.origin !== allowedOrigin) {
    return res.status(403).send('Forbidden');
  }

  next();
};
