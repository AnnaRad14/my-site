export interface Author {
    id: number;
    firstName: string;
    lastName: string;
}

export interface Category {
    id: number;
    name: string;
}

export interface Book {
    id: number;
    title: string;
    price: number;
    publicationYear: number;
    AuthorId: number;
    CategoryId: number;
    // Включаємо об'єкти асоціацій, які API може повернути через populate (якщо ми їх налаштуємо)
    author?: Author; 
    category?: Category;
}