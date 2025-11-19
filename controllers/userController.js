import users from '../models/userModel.js';

export const getAllUsers = (req, res) => {
// Check if users is empty
  if (users.length === 0) {
    return res.status(404).json({
      error: 'No users found',
      message: 'The users database is empty'
    });
  }
  
  res.json(users);
};

export const getUserById = (req, res) => {

// Check if users is empty first
  if (users.length === 0) {
    return res.status(404).json({
      error: 'No users found',
      message: 'The users database is empty'
    });
  }
  
  const userId = parseInt(req.params.id);
  
  if (isNaN(userId)) {
    return res.status(400).json({
      error: 'Invalid user ID',
      message: 'User ID must be a number'
    });
  }

  const user = users.find(u => u.id === userId);

  if (!user) {
    return res.status(404).json({
      error: 'User not found',
      message: `User with ID ${userId} does not exist`
    });
  }

  res.json(user);
};