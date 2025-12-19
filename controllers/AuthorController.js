// controllers/AuthorController.js
const { Author, Book } = require('../models/associations'); 

// Контролер для створення нового Автора
exports.createAuthor = async (req, res) => {
  try {
    // Вхідні дані: { firstName: 'Іван', lastName: 'Франко' }
    const newAuthor = await Author.create(req.body);
    res.status(201).json({ 
      message: 'Author created successfully', 
      author: newAuthor 
    });
  } catch (error) {
    console.error('Error creating author:', error);
    res.status(500).json({ error: 'Failed to create author' });
  }
};

// Контролер для отримання всіх Авторів
exports.getAuthors = async (req, res) => {
  try {
    const authors = await Author.findAll({
        // Включаємо список книг, написаних автором
        include: [{ model: Book, as: 'writtenBooks' }] 
    });
    res.status(200).json(authors);
  } catch (error) {
    console.error('Error fetching authors:', error);
    res.status(500).json({ error: 'Failed to fetch authors' });
  }
};