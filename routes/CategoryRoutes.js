// routes/CategoryRoutes.js
const express = require('express');
const router = express.Router();
const categoryController = require('../controllers/CategoryController');

// POST /api/categories -> Створити нову категорію
router.post('/', categoryController.createCategory);

// GET /api/categories -> Отримати всі категорії
router.get('/', categoryController.getCategories);

module.exports = router;