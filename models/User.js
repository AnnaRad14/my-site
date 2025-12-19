import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js'; // Виправляємо шлях і додаємо .js

const User = sequelize.define('User', {
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    },
    firstName: {
        type: DataTypes.STRING,
    },
    lastName: {
        type: DataTypes.STRING,
    }
});

export default User; // Замість module.exports