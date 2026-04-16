import { useState, useEffect } from 'react';
import { getInventory } from '../services/inventoryApi';
import { useFavorites } from '../hooks/useFavorites';
import InventoryCard from '../components/gallery/InventoryCard';
import InventoryQuickView from '../components/gallery/InventoryQuickView';

const Gallery = () => {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const { favorites, toggleFavorite } = useFavorites();
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    getInventory()
      .then(data => { setItems(data); setError(null); })
      .catch(err => setError('Помилка завантаження галереї'))
      .finally(() => setIsLoading(false));
  }, []);

  if (error) return <div style={{ padding: '40px', textAlign: 'center', color: 'red' }}><h2>{error} ❌</h2></div>;

  return (
    <div>
      <h1 style={{ borderBottom: '2px solid #eee', paddingBottom: '10px' }}>Галерея інвентарю 🎨</h1>
      
      <div className="gallery-grid">
        {isLoading ? (
          // Малюємо 8 "скелетів" поки вантажаться реальні дані
          Array.from({ length: 8 }).map((_, i) => <div key={i} className="skeleton-card"></div>)
        ) : items.length === 0 ? (
          <h3 style={{ gridColumn: '1 / -1', textAlign: 'center', color: '#666' }}>Інвентар порожній 📭</h3>
        ) : (
          items.map(item => (
            <InventoryCard 
              key={item.id} 
              item={item} 
              isFavorite={favorites.includes(item.id)} 
              onToggleFavorite={toggleFavorite}
              onClick={setSelectedItem}
            />
          ))
        )}
      </div>

      <InventoryQuickView 
        item={selectedItem} 
        isOpen={!!selectedItem} 
        onClose={() => setSelectedItem(null)} 
      />
    </div>
  );
};

export default Gallery;