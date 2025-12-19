// routes/AuthorRoutes.js
const express = require('express');
const router = express.Router();
const authorController = require('../controllers/AuthorController');

// POST /api/authors -> Створити нового автора
router.post('/', authorController.createAuthor);

// GET /api/authors -> Отримати всіх авторів
router.get('/', authorController.getAuthors);

module.exports = router;