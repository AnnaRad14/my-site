// frontend/src/pages/Home.tsx

import React, { useState, useEffect } from 'react';
import axios from 'axios';

interface Author { // Додаємо інтерфейс для автора
    firstName: string;
    lastName: string;
}
// Визначаємо інтерфейс для книги (для TypeScript)
interface Book {
    id: number;
    title: string;
    author: Author;
    publication_year: number;
    isbn: string;
}

const Home: React.FC = () => {
    const [books, setBooks] = useState<Book[]>([]); 
    const [loading, setLoading] = useState<boolean>(true); 
    const [error, setError] = useState<string | null>(null); // Додаємо стан для помилок

    useEffect(() => {
        // Виконуємо GET-запит до нашого API
        axios.get('/api/books') // Проксі перенаправить на http://localhost:5000/api/books
            .then(response => {
                setBooks(response.data);
                setLoading(false);
            })
            .catch(err => {
                console.error("Помилка отримання даних:", err);
                // Встановлюємо повідомлення про помилку для відображення користувачу
                setError("Не вдалося завантажити книги. Перевірте, чи працює бекенд (порт 5000).");
                setLoading(false);
            });
    }, []);

    return (
        <div className="home-page">
            <h1 style={{ marginBottom: '20px', fontSize: '1.8rem', color: '#1f2937' }}>
                Каталог Книг
            </h1>

            {loading ? (
                <p style={{ color: '#007bff' }}>Завантаження книг...</p>
            ) : error ? (
                <p style={{ color: 'red', fontWeight: 'bold' }}>{error}</p>
            ) : (
                <div style={{ marginTop: '30px' }}>
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '15px' }}>Знайдено книг: ({books.length})</h2>
                    
                    {books.length === 0 ? (
                        <p>Наразі жодної книги не знайдено в базі даних.</p>
                    ) : (
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            {books.map(book => (
                                <li key={book.id} style={{ 
                                    padding: '15px 10px', 
                                    borderBottom: '1px solid #e5e7eb',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    backgroundColor: '#f9fafb'
                                }}>
                                    <div>
                                        <span style={{ fontWeight: 'bold', color: '#1f2937' }}>{book.title}</span>
                                        <span style={{ marginLeft: '15px', color: '#6b7280' }}>
                                            — {book.author.firstName} {book.author.lastName}
                                        </span>
                                    </div>
                                    <span style={{ marginLeft: '15px', color: '#6b7280' }}>
                                        {book.author.firstName} {book.author.lastName}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            )}
        </div>
    );
};

export default Home;