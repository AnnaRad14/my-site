import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import sequelize from './database.js'; 
import Book from '../models/Book.js'; 
import User from '../models/User.js'; 

const app = express();
const SECRET_KEY = 'my_super_secret_key';

app.use(cors());
app.use(express.json());

// АВТОРИЗАЦІЯ
app.post('/api/auth/register', async (req, res) => {
    try {
        const { email, password } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        await User.create({ email, password: hashedPassword });
        res.status(201).json({ message: "Створено" });
    } catch (e) { res.status(400).json({ message: "Помилка" }); }
});

app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ where: { email } });
    if (user && await bcrypt.compare(password, user.password)) {
        const token = jwt.sign({ id: user.id }, SECRET_KEY, { expiresIn: '1h' });
        res.json({ token, email: user.email });
    } else { res.status(401).json({ message: "Помилка" }); }
});

// КНИГИ
app.get('/api/books', async (req, res) => {
    res.json(await Book.findAll());
});

app.post('/api/books', async (req, res) => {
    const { title, price, authorName, genre } = req.body;
    const newBook = await Book.create({ title, price, authorName, genre });
    res.status(201).json(newBook);
});

app.delete('/api/books/:id', async (req, res) => {
    await Book.destroy({ where: { id: req.params.id } });
    res.sendStatus(204);
});

// Оновлення статусу замовлення
app.patch('/api/orders/:id', (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    // Шукаємо замовлення в масиві
    // Використовуємо == щоб порівняти рядок "173..." з числом 173...
    const orderIndex = orders.findIndex(o => o.id == id);

    if (orderIndex !== -1) {
        orders[orderIndex].status = status; // Змінюємо статус на 'Confirmed'
        console.log(`Замовлення ${id} підтверджено`);
        res.json(orders[orderIndex]);
    } else {
        console.log(`Замовлення ${id} не знайдено`);
        res.status(404).json({ message: "Замовлення не знайдено" });
    }
});

// ЗАМОВЛЕННЯ
let orders = [];
app.get('/api/orders', (req, res) => res.json(orders));
app.post('/api/orders', (req, res) => {
    const order = { id: Date.now(), ...req.body, status: 'Pending' };
    orders.push(order);
    res.status(201).json(order);
});

sequelize.sync().then(() => {
    app.listen(5000, () => console.log('🚀 Server running on 5000'));
});