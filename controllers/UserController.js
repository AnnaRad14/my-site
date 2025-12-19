// controllers/UserController.js
const { User } = require('../models/associations'); 

exports.registerUser = async (req, res) => {
  try {
    const { email, password, firstName, lastName } = req.body;
    
    // В реальному проекті тут потрібно хешувати пароль!

    const newUser = await User.create({ email, password, firstName, lastName });
    
    // Приховуємо пароль у відповіді
    const safeUser = { id: newUser.id, email: newUser.email, firstName: newUser.firstName };

    res.status(201).json({ 
      message: 'Registration successful. Please log in.', 
      user: safeUser 
    });
  } catch (error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ error: 'Email already exists.' });
    }
    console.error('Error registering user:', error);
    res.status(500).json({ error: 'Failed to register user' });
  }
};
// Ми додамо логіку входу (login) пізніше.