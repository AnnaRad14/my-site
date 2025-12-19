import Author from './Author.js';
import Category from './Category.js';
import Book from './Book.js';

// Зв'язки
Author.hasMany(Book, { as: 'books', foreignKey: 'AuthorId' });
Book.belongsTo(Author, { as: 'author', foreignKey: 'AuthorId' });

Category.hasMany(Book, { as: 'books', foreignKey: 'CategoryId' });
Book.belongsTo(Category, { as: 'category', foreignKey: 'CategoryId' });

export { Author, Category, Book };