const fs = require('fs');
const path = require('path');
// const AppError = require('../../utils/AppError');



// Load users from local JSON file
const usersFilePath = path.join(__dirname, '../data/users.json');
const getUsersFromFile = () => {
  const data = fs.readFileSync(usersFilePath, 'utf-8');
  return JSON.parse(data);
};

exports.getUsers = async (req, res, next) => {
  const users = getUsersFromFile();
  res.json(users);
};

exports.getUserByID = async (req, res, next) => {
  const users = getUsersFromFile();
  const user = users.find(u => u.userId === parseInt(req.params.id));
  if (!user) {
    return next(new AppError('User not found', 404));

  }
  res.json(user);
};

exports.createUser = async (req, res, next) => {
  const users = getUsersFromFile();
  const { name, email } = req.body;
  const newUser = {
    userId: users.length ? users[users.length - 1].userId + 1 : 101,
    name,
    email
  };
  users.push(newUser);
  fs.writeFileSync(usersFilePath, JSON.stringify(users, null, 2));
  res.status(201).json(newUser);
};
