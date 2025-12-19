import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';

const Book = sequelize.define('Book', {
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    authorName: {
        type: DataTypes.STRING,
        allowNull: false
    },
    price: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    // НОВЕ ПОЛЕ: Жанр для фільтрації в магазині
    genre: {
        type: DataTypes.STRING,
        allowNull: false,
        defaultValue: 'Інше' // Значення за замовчуванням, якщо не вказано
    }
});

export default Book;