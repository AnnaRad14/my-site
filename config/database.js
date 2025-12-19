import { Sequelize } from 'sequelize';
import dotenv from 'dotenv';

dotenv.config();

const sequelize = new Sequelize('bookstore_db', 'postgres', 'anya136002', {
    host: 'localhost',
    port: 5432, 
    dialect: 'postgres',
    logging: false,
    dialectOptions: {
        ssl: false,
    },
    pool: {
        max: 5,
        min: 0,
        acquire: 30000,
        idle: 10000
    }
});

export default sequelize;