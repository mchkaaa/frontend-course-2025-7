import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getInventoryById } from '../services/inventoryApi';
import InventoryDetails from '../components/inventory/InventoryDetails';

const AdminInventoryDetails = () => {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getInventoryById(id)
      .then(data => setItem(data))
      .catch(err => setError('Не вдалося завантажити деталі'));
  }, [id]);

  if (error) return <p style={{color: 'red'}}>{error}</p>;
  if (!item) return <p>Завантаження...</p>;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <Link to="/admin"><button style={{ marginBottom: '15px' }}>← Назад до списку</button></Link>
      <h2>Деталі інвентарю</h2>
      <InventoryDetails item={item} />
    </div>
  );
};

export default AdminInventoryDetails;