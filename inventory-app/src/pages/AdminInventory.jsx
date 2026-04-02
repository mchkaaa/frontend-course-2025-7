import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getInventory, deleteInventoryItem } from '../services/inventoryApi';
import InventoryTable from '../components/inventory/InventoryTable';
import ConfirmModal from '../components/ConfirmModal';

const AdminInventory = () => {
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  useEffect(() => { fetchData(); }, []);

  const fetchData = async () => {
    try {
      setIsLoading(true);
      const data = await getInventory();
      setItems(data);
    } catch (err) {
      setError('Не вдалося завантажити дані.');
    } finally {
      setIsLoading(false);
    }
  };

  const openDeleteModal = (id) => {
    setItemToDelete(id);
    setIsModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    try {
      await deleteInventoryItem(itemToDelete);
      setItems(items.filter((item) => item.id !== itemToDelete));
    } catch (err) {
      alert('Помилка при видаленні');
    } finally {
      setIsModalOpen(false);
      setItemToDelete(null);
    }
  };

  if (isLoading) return <div>Завантаження... ⏳</div>;
  if (error) return <div style={{ color: 'red' }}>Помилка: {error} ❌</div>;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h2>Адмін-панель: Інвентар</h2>
        <Link to="/admin/create">
          <button style={{ padding: '10px', background: 'blue', color: 'white', border: 'none', cursor: 'pointer' }}>+ Створити нову позицію</button>
        </Link>
      </div>
      
      <InventoryTable items={items} onDelete={openDeleteModal} />
      
      <ConfirmModal 
        isOpen={isModalOpen}
        title="Підтвердження видалення"
        message="Ви впевнені, що хочете видалити цю позицію інвентарю?"
        onConfirm={handleConfirmDelete}
        onCancel={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default AdminInventory;