// controllers/BookController.js
const { Book, Author, Category } = require('../models/associations'); 

exports.createBook = async (req, res) => {
  try {
    const { title, price, publicationYear, AuthorId, CategoryId } = req.body;
    
    const authorExists = await Author.findByPk(AuthorId);
    if (!authorExists) {
      return res.status(404).json({ error: `Author with ID ${AuthorId} not found.` });
    }

    const categoryExists = await Category.findByPk(CategoryId);
    if (!categoryExists) {
      return res.status(404).json({ error: `Category with ID ${CategoryId} not found.` });
    }

    const newBook = await Book.create({
      title,
      price,
      publicationYear,
      AuthorId,
      CategoryId
    });

    res.status(201).json({ message: 'Book created successfully', book: newBook });
  } catch (error) {
    console.error('Error creating book:', error);
    res.status(500).json({ error: 'Failed to create book' });
  }
};

exports.getBooks = async (req, res) => {
  try {
    const books = await Book.findAll({
      include: [{ model: Author, as: 'author', attributes: ['firstName', 'lastName'] }]
    });
    res.status(200).json(books);
  } catch (error) {
    console.error('Error fetching books:', error);
    res.status(500).json({ error: 'Failed to fetch books' });
  }
};