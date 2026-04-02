import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

import AdminInventory from './pages/AdminInventory';
import AdminInventoryCreate from './pages/AdminInventoryCreate';
import AdminInventoryEdit from './pages/AdminInventoryEdit';
import AdminInventoryDetails from './pages/AdminInventoryDetails';
import './App.css'; 

const Gallery = () => (
  <div style={{ padding: '20px' }}>
    <h2>Користувацька галерея 🎨</h2>
    <p>Тут скоро буде красива сітка інвентарю з Лабораторної 8.</p>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <nav style={{ padding: '15px 20px', background: '#333', color: 'white', display: 'flex', gap: '20px', marginBottom: '20px' }}>
          <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Галерея</Link>
          <Link to="/admin" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Адмін-панель</Link>
        </nav>

        <main style={{ padding: '0 20px' }}>
          <Routes>
            <Route path="/" element={<Gallery />} />
            <Route path="/admin" element={<AdminInventory />} />
            <Route path="/admin/create" element={<AdminInventoryCreate />} />
            <Route path="/admin/edit/:id" element={<AdminInventoryEdit />} />
            <Route path="/admin/details/:id" element={<AdminInventoryDetails />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;