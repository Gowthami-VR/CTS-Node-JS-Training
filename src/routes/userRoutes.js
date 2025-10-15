const express = require('express');
const router = express.Router();
const { getUsers, createUser, getUserByID } = require('../controllers/userController');

router.get('/', getUsers);
router.get('/:id', getUserByID);
router.post('/', createUser);

module.exports = router;
