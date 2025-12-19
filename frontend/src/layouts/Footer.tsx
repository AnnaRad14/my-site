import React from 'react';
// Тут можуть бути стилі для футера, але поки обійдемося inline стилями.

const Footer: React.FC = () => {
    return (
        <footer style={{ 
            backgroundColor: '#374151', 
            color: 'white', 
            padding: '1rem', 
            textAlign: 'center',
            marginTop: '20px'
        }}>
            <p>&copy; {new Date().getFullYear()} Book Store. Всі права захищені.</p>
        </footer>
    );
};

export default Footer;