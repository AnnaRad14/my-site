// models/associations.js
const sequelize = require('../config/database');
const Book = require('./Book');
const Author = require('./Author');
const Category = require('./Category'); // НОВИЙ ІМПОРТ
const User = require('./User');       // НОВИЙ ІМПОРТ
const Order = require('./Order');     // НОВИЙ ІМПОРТ

// --- Існуючі зв'язки ---
Author.hasMany(Book, {
    as: 'writtenBooks',
    foreignKey: 'AuthorId'
});
Book.belongsTo(Author, {
    as: 'author',
    foreignKey: 'AuthorId'
});

// --- НОВІ ЗВ'ЯЗКИ ---

// Зв'язок Книга <-> Категорія (Багато до Багатьох, якщо книга може бути в кількох категоріях)
// Або Простий (Один до Багатьох)
Category.hasMany(Book);
Book.belongsTo(Category);

// Зв'язок Користувач <-> Замовлення (Один до Багатьох)
User.hasMany(Order, {
    as: 'userOrders',
    foreignKey: 'UserId'
});
Order.belongsTo(User, {
    as: 'customer',
    foreignKey: 'UserId'
});

module.exports = {
    sequelize,
    Book,
    Author,
    Category,
    User,
    Order
};