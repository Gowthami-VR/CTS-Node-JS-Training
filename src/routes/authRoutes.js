const express = require('express');
const bcrypt = require('bcryptjs');
const users = require('../data/users');
const isAuth = require('../middleware/isAuth');
const checkRole = require('../middleware/checkRole');

const router = express.Router();

router.get('/', (req, res) => {
  if (req.session.userId) {
    res.send(`Welcome back, ${req.session.username}!`);
  } else {
    res.send('Hello! Please log in.');
  }
});

router.post('/login', (req, res) => {
  const { username, password } = req.body;
  const user = users.find(u => u.username === username);

  if (user && bcrypt.compareSync(password, user.passwordHash)) {
    req.session.userId = user.id;
    req.session.username = user.username;
    res.send('Login successful!');
  } else {
    res.status(401).send('Invalid credentials');
  }
});

router.get('/logout', (req, res) => {
  req.session.destroy(err => {
    if (err) return res.status(500).send('Logout failed');
    res.send('Logged out successfully');
  });
});

router.get('/admindashboard', isAuth, checkRole(['admin']), (req, res) => {
  res.send('Welcome to the admin dashboard');
});

router.get('/moddashboard', isAuth, checkRole(['admin', 'moderator']), (req, res) => {
  res.send('Welcome to the moderator dashboard');
});

router.get('/userdashboard', isAuth, checkRole(['admin', 'moderator', 'user']), (req, res) => {
  res.send('Welcome to the user dashboard');
});

module.exports = router;
