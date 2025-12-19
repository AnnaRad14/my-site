// routes/BookRoutes.js
const express = require('express');
const router = express.Router();
const bookController = require('../controllers/BookController'); // <-- Переконайтеся, що BookController існує

// POST /api/books -> Створити нову книгу
router.post('/', bookController.createBook);

// GET /api/books -> Отримати всі книги
router.get('/', bookController.getBooks);

module.exports = router;