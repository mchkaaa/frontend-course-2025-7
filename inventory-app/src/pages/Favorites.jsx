import { useState, useEffect } from 'react';
import { getInventory } from '../services/inventoryApi';
import { useFavorites } from '../hooks/useFavorites';
import InventoryCard from '../components/gallery/InventoryCard';
import InventoryQuickView from '../components/gallery/InventoryQuickView';

const Favorites = () => {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const { favorites, toggleFavorite } = useFavorites();
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    getInventory()
      .then(data => setItems(data))
      .catch(err => console.error(err))
      .finally(() => setIsLoading(false));
  }, []);

  // Фільтруємо ТІЛЬКИ ті елементи, ID яких є в масиві favorites
  const favoriteItems = items.filter(item => favorites.includes(item.id));

  return (
    <div>
      <h1 style={{ borderBottom: '2px solid #eee', paddingBottom: '10px' }}>Мої улюблені ❤️</h1>
      
      <div className="gallery-grid">
        {isLoading ? (
          Array.from({ length: 4 }).map((_, i) => <div key={i} className="skeleton-card"></div>)
        ) : favoriteItems.length === 0 ? (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '40px', background: '#f9f9f9', borderRadius: '12px' }}>
            <h3 style={{ color: '#666' }}>У вас ще немає улюблених позицій 🥺</h3>
            <p>Перейдіть в Галерею, щоб додати щось до цього списку.</p>
          </div>
        ) : (
          favoriteItems.map(item => (
            <InventoryCard 
              key={item.id} 
              item={item} 
              isFavorite={true} 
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

export default Favorites;