import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import './App.css';

// --- 1. ГОЛОВНА СТОРІНКА ---
const HomePage = ({ books, addToCart }: any) => {
  const [searchQuery, setSearchQuery] = useState('');
  const filteredBooks = books.filter((b: any) =>
    b.title.toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 4);

  return (
    <div className="home-wrapper">
      <section className="hero-minimal">
        <h1 className="hero-title-mini">The Book Lover's Dreamland</h1>
        <p className="hero-subtitle">Знайдіть свою наступну історію тут.</p>
        <div className="search-bar-mini">
          <input 
            type="text" 
            placeholder="Яку книгу шукаєте?" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button>Search</button>
        </div>
      </section>

      <section className="trending-compact">
        <h3 className="label-gold">ЗАРАЗ У ТРЕНДІ</h3>
        <div className="book-grid-layout">
          {filteredBooks.map((book: any) => (
            <div key={book.id || book._id} className="book-card-classic">
              <div className="card-img-area"></div>
              <h4 className="card-title">{book.title}</h4>
              <p className="card-author">{book.authorName || "Невідомий автор"}</p>
              <div className="card-genre-tag">{book.genre || "Книги"}</div>
              <p className="card-price">{parseFloat(book.price).toFixed(2)} грн</p>
              <button className="card-buy-btn" onClick={() => addToCart(book)}>У КОШИК</button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

// --- 2. СТОРІНКА МАГАЗИНУ ---
const ShopPage = ({ books, addToCart, deleteBook, handleAddBook, adminFields, user }: any) => {
  const [genreFilter, setGenreFilter] = useState('Всі');
  const [priceFilter, setPriceFilter] = useState(10000);
  const genres = ['Всі', 'Фентезі', 'Детектив', 'Роман', 'Класика', 'Психологія'];
  const isAdmin = user && user.email === 'admin@gmail.com';

  const filteredBooks = books.filter((b: any) => 
    (genreFilter === 'Всі' || b.genre === genreFilter) && parseFloat(b.price) <= priceFilter
  );

  return (
    <div className="shop-container">
      {isAdmin && (
        <section className="admin-zone">
          <h4 className="admin-label">АДМІНІСТРУВАННЯ ТОВАРІВ</h4>
          <form className="admin-inline-form" onSubmit={handleAddBook}>
            <input placeholder="Назва" value={adminFields.title} onChange={e => adminFields.setTitle(e.target.value)} required />
            <input placeholder="Автор" value={adminFields.author} onChange={e => adminFields.setAuthor(e.target.value)} required />
            <input type="number" placeholder="Ціна" value={adminFields.price} onChange={e => adminFields.setPrice(e.target.value)} required />
            <select className="admin-select" value={adminFields.genre} onChange={e => adminFields.setGenre(e.target.value)}>
              {genres.filter(g => g !== 'Всі').map(g => (<option key={g} value={g}>{g}</option>))}
            </select>
            <button type="submit" className="admin-save-btn">ЗБЕРЕГТИ КНИГУ</button>
          </form>
        </section>
      )}

      <div className="horizontal-filter-shop">
        <div className="chips-row">
          {genres.map(g => (
            <button key={g} className={`chip-btn ${genreFilter === g ? 'active' : ''}`} onClick={() => setGenreFilter(g)}>{g}</button>
          ))}
        </div>
        <div className="slider-row">
          <span>Ціна до: <strong>{priceFilter} грн</strong></span>
          <input type="range" min="0" max="10000" step="50" value={priceFilter} onChange={e => setPriceFilter(Number(e.target.value))} />
        </div>
      </div>

      <div className="book-grid-layout">
        {filteredBooks.map((book: any) => (
          <div key={book.id || book._id} className="book-card-classic">
            {isAdmin && <button className="delete-x" onClick={() => deleteBook(book.id || book._id)}>×</button>}
            <div className="card-img-area"></div>
            <h4 className="card-title">{book.title}</h4>
            <p className="card-author">{book.authorName}</p>
            <div className="card-genre-tag">{book.genre || "Інше"}</div>
            <p className="card-price">{parseFloat(book.price).toFixed(2)} грн</p>
            <button className="card-buy-btn" onClick={() => addToCart(book)}>У КОШИК</button>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- 3. СТОРІНКА ЗАМОВЛЕНЬ ---
const OrdersPage = ({ orders, updateStatus, deleteOrder, user }: any) => {
  if (!user || user.email !== 'admin@gmail.com') return <div className="cart-container"><h2>Доступ заборонено</h2></div>;

  return (
    <div className="orders-container">
      <h2 className="cart-title">Керування замовленнями</h2>
      <div className="orders-table-wrapper">
        <table className="orders-table">
          <thead>
            <tr>
              <th>Клієнт</th>
              <th>Контакти</th>
              <th>Товари</th>
              <th>Сума</th>
              <th>Статус</th>
              <th>Дії</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order: any) => (
              <tr key={order._id || order.id}>
                <td>{order.customer?.firstName} {order.customer?.lastName}</td>
                <td>{order.customer?.phone}<br/><small>{order.customer?.region}, Відд. {order.customer?.npBranch}</small></td>
                <td>{order.items?.map((i: any) => <div key={i.id || i._id}>{i.title} (x{i.quantity})</div>)}</td>
                <td className="gold-text">{order.totalPrice} грн</td>
                <td><span className={`status-badge ${order.status?.toLowerCase()}`}>{order.status}</span></td>
                <td className="order-actions">
                  <button onClick={() => updateStatus(order._id || order.id, 'Confirmed')} className="confirm-btn">✓</button>
                  <button onClick={() => deleteOrder(order._id || order.id)} className="delete-btn-small">✕</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

// --- 4. СТОРІНКА КОШИКА ---
const CartPage = ({ cart, updateQuantity, removeFromCart, clearCart }: any) => {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [region, setRegion] = useState('');
  const [npBranch, setNpBranch] = useState('');
  // НОВЕ: Стан для номера карти
  const [cardNumber, setCardNumber] = useState('');

  const total = cart.reduce((sum: number, item: any) => sum + item.price * item.quantity, 0);

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    const orderData = {
      customer: { 
        firstName, 
        lastName, 
        phone, 
        region, 
        npBranch,
        cardNumber // Додаємо номер карти в об'єкт замовлення
      },
      items: cart,
      totalPrice: total,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };

    try {
      const res = await fetch('http://localhost:5000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });
      if (res.ok) {
        alert('Замовлення успішно оформлено!');
        clearCart();
        setIsCheckoutOpen(false);
      } else {
        alert('Помилка оформлення');
      }
    } catch (err) {
      alert('Сервер недоступний');
    }
  };

  if (cart.length === 0) return (
    <div className="cart-container">
      <h2 className="cart-title">Ваш кошик порожній</h2>
      <Link to="/shop" className="proceed-btn" style={{textDecoration: 'none'}}>Перейти до магазину</Link>
    </div>
  );

  return (
    <div className="cart-container">
      <h2 className="cart-title">Деталі вашого замовлення</h2>
      <div className="cart-items-list">
        {cart.map((item: any) => {
          const itemId = item.id || item._id;
          return (
            <div key={itemId} className="cart-item-card">
              <div className="item-img-placeholder"></div>
              <div className="item-info">
                <h4>{item.title}</h4>
                <p>{item.authorName}</p>
                <p className="item-price">{item.price} грн</p>
                <div className="quantity-control">
                  <button onClick={() => updateQuantity(itemId, -1)}>-</button>
                  <input type="text" value={item.quantity} readOnly />
                  <button onClick={() => updateQuantity(itemId, 1)}>+</button>
                </div>
              </div>
              <button className="remove-item" onClick={() => removeFromCart(itemId)}>×</button>
            </div>
          );
        })}
      </div>

      <div className="cart-summary">
        <h3>Загальна сума: {total.toFixed(2)} грн</h3>
        <button className="proceed-btn" onClick={() => setIsCheckoutOpen(true)}>Оформити замовлення</button>
      </div>

      {isCheckoutOpen && (
        <div className="checkout-overlay">
          <div className="checkout-card">
            <h3 className="gold-text">Дані для доставки</h3>
            <form className="checkout-form" onSubmit={handleSubmitOrder}>
              <div className="input-grid">
                <input type="text" placeholder="Ім'я" value={firstName} onChange={e => setFirstName(e.target.value)} required />
                <input type="text" placeholder="Прізвище" value={lastName} onChange={e => setLastName(e.target.value)} required />
                <input type="text" placeholder="Номер телефону" value={phone} onChange={e => setPhone(e.target.value)} required />
                <select value={region} onChange={e => setRegion(e.target.value)} required>
                  <option value="">Виберіть область</option>
                  <option value="Kyiv">Київська</option>
                  <option value="Lviv">Львівська</option>
                  <option value="Odesa">Одеська</option>
                  <option value="Dnipro">Дніпропетровська</option>
                  <option value="Kharkiv">Харківська</option>
                </select>
                <input type="text" placeholder="№ відділення Нової Пошти" value={npBranch} onChange={e => setNpBranch(e.target.value)} required />
                
                {/* НОВЕ ПОЛЕ: Номер карти */}
                <input 
                  type="text" 
                  placeholder="💳 Номер карти (16 цифр)" 
                  value={cardNumber} 
                  onChange={e => setCardNumber(e.target.value.replace(/\D/g, '').slice(0, 16))} 
                  required 
                  className="full-width-input"
                />
              </div>
              <div className="modal-buttons">
                <button type="submit" className="pay-now-btn">Оплатити зараз</button>
                <button type="button" className="close-modal-btn" onClick={() => setIsCheckoutOpen(false)}>Скасувати</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// --- 5. СТОРІНКА ВХОДУ ---
const AuthPage = ({ setUser }: any) => {
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    const endpoint = isRegister ? '/api/auth/register' : '/api/auth/login';
    const res = await fetch(`http://localhost:5000${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (res.ok) {
      if (!isRegister) {
        setUser({ email: data.email });
        localStorage.setItem('userEmail', data.email);
        navigate('/shop');
      } else {
        alert("Успіх!");
        setIsRegister(false);
      }
    } else { alert(data.message); }
  };

  return (
    <div className="auth-wrapper">
      <div className="auth-card-gold">
        <h2>{isRegister ? "РЕЄСТРАЦІЯ" : "ВХІД"}</h2>
        <form onSubmit={handleAuth}>
          <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} required />
          <input type="password" placeholder="Пароль" value={password} onChange={e => setPassword(e.target.value)} required />
          <button type="submit" className="gold-submit">{isRegister ? "СТВОРИТИ" : "УВІЙТИ"}</button>
        </form>
        <p onClick={() => setIsRegister(!isRegister)} className="toggle-auth">
          {isRegister ? "Вже є акаунт? Увійти" : "Немає акаунту? Реєстрація"}
        </p>
      </div>
    </div>
  );
};

// --- 6. APP ---
function App() {
  const [books, setBooks] = useState<any[]>([]);
  const [cart, setCart] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [user, setUser] = useState<any>(null);
  
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [price, setPrice] = useState('');
  const [genre, setGenre] = useState('Фентезі');

  useEffect(() => {
    fetchBooks();
    const saved = localStorage.getItem('userEmail');
    if (saved) setUser({ email: saved });
  }, []);

  useEffect(() => {
    if (user?.email === 'admin@gmail.com') fetchOrders();
  }, [user]);

  const fetchBooks = () => fetch('http://localhost:5000/api/books').then(res => res.json()).then(setBooks);
  const fetchOrders = () => fetch('http://localhost:5000/api/orders').then(res => res.json()).then(setOrders);

  const addToCart = (book: any) => {
    const id = book.id || book._id;
    setCart(prev => {
      const existing = prev.find(item => (item.id || item._id) === id);
      if (existing) return prev.map(item => (item.id || item._id) === id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { ...book, quantity: 1 }];
    });
  };

  return (
    <Router>
      <div className="app-dark">
        <header className="navbar-fixed">
          <Link to="/" className="brand">NETH <span>BOOKPOINT</span></Link>
          <nav>
            <Link to="/">HOME</Link>
            {user?.email === 'admin@gmail.com' && <Link to="/orders" className="gold-text">ORDERS</Link>}
            <Link to="/shop">SHOP</Link>
            <Link to="/cart">🛒 <span className="cart-badge">{cart.reduce((a,b)=>a+b.quantity, 0)}</span></Link>
            <Link to="/auth">{user ? user.email.split('@')[0].toUpperCase() : "LOGIN"}</Link>
          </nav>
        </header>

        <Routes>
          <Route path="/" element={<HomePage books={books} addToCart={addToCart} />} />
          <Route path="/auth" element={<AuthPage setUser={setUser} />} />
          <Route path="/orders" element={
  <OrdersPage 
    orders={orders} 
    updateStatus={async (id: any, status: string) => {
      // Запит іде на /api/orders/ID
      await fetch(`http://localhost:5000/api/orders/${id}`, {
        method: 'PATCH', 
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      fetchOrders(); // Оновлюємо список після зміни
    }} 
    deleteOrder={async (id: any) => {
      if (window.confirm("Видалити замовлення?")) {
        // Запит іде на /api/orders/ID
        await fetch(`http://localhost:5000/api/orders/${id}`, { 
          method: 'DELETE' 
        });
        fetchOrders(); // Оновлюємо список після видалення
      }
    }} 
    user={user} 
  />
} />
          <Route path="/shop" element={
            <ShopPage 
              books={books} addToCart={addToCart} 
              deleteBook={(id:any)=> fetch(`http://localhost:5000/api/books/${id}`, {method:'DELETE'}).then(fetchBooks)} 
              handleAddBook={async (e:any)=>{
                e.preventDefault(); 
                await fetch('http://localhost:5000/api/books', {
                  method: 'POST', 
                  headers: {'Content-Type':'application/json'}, 
                  body: JSON.stringify({title, authorName:author, price:parseFloat(price), genre})
                }); 
                setTitle(''); setAuthor(''); setPrice(''); fetchBooks();
              }}
              adminFields={{ title, setTitle, author, setAuthor, price, setPrice, genre, setGenre }}
              user={user}
            />
          } />
          <Route path="/cart" element={
            <CartPage 
              cart={cart} 
              updateQuantity={(id:any, d:any) => setCart(prev => prev.map(i => (i.id || i._id) === id ? { ...i, quantity: Math.max(1, i.quantity + d) } : i))} 
              removeFromCart={(id:any) => setCart(prev => prev.filter(i => (i.id || i._id) !== id))} 
              clearCart={() => setCart([])} 
            />
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;