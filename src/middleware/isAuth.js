const isAuth = (req, res, next) => {
  if (req.session.userId) {
    next();
  } else {
    res.status(401).send('Please login first');
  }
};

module.exports = isAuth;
