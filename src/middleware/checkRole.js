const users = require('../data/users');

const checkRole = (roles) => {
  return (req, res, next) => {
    const user = users.find(u => u.id === req.session.userId);
    if (!user) return res.status(401).send('Please login first');
    if (roles.includes(user.role)) {
      next();
    } else {
      res.status(403).send('Access Denied: Insufficient Permissions');
    }
  };
};

module.exports = checkRole;
