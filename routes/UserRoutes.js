// routes/UserRoutes.js
const express = require('express');
const router = express.Router();
const userController = require('../controllers/UserController');

// POST /api/users/register -> Реєстрація нового користувача
router.post('/register', userController.registerUser);

// POST /api/users/login -> Вхід (реалізуємо пізніше)
// router.post('/login', userController.loginUser); 

module.exports = router;