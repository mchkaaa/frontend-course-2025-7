import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

import Gallery from './pages/Gallery';
import Favorites from './pages/Favorites';
import AdminInventory from './pages/AdminInventory';
import AdminInventoryCreate from './pages/AdminInventoryCreate';
import AdminInventoryEdit from './pages/AdminInventoryEdit';
import AdminInventoryDetails from './pages/AdminInventoryDetails';
import './App.css'; 

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <nav style={{ padding: '15px 20px', background: '#333', color: 'white', display: 'flex', gap: '20px', marginBottom: '20px', alignItems: 'center' }}>
          <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Галерея</Link>
          <Link to="/favorites" style={{ color: '#ff4d4d', textDecoration: 'none', fontWeight: 'bold' }}>Улюблені ❤️</Link>
          <span style={{ borderLeft: '1px solid #666', height: '20px', margin: '0 10px' }}></span>
          <Link to="/admin" style={{ color: 'white', textDecoration: 'none', fontWeight: 'bold' }}>Адмін-панель</Link>
        </nav>

        <main style={{ padding: '0 20px' }}>
          <Routes>
            <Route path="/" element={<Gallery />} />
            <Route path="/favorites" element={<Favorites />} />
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