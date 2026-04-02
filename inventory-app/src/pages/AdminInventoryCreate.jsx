import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { createInventoryItem } from '../services/inventoryApi';
import InventoryForm from '../components/inventory/InventoryForm';

const AdminInventoryCreate = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ inventory_name: '', description: '' });
  const [photo, setPhoto] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handlePhotoChange = (e) => setPhoto(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.inventory_name) return setError('Назва є обов\'язковою!');
    setIsLoading(true);
    
    try {
      const data = new FormData();
      data.append('inventory_name', formData.inventory_name);
      data.append('description', formData.description);
      if (photo) data.append('photo', photo);

      await createInventoryItem(data);
      navigate('/admin');
    } catch (err) {
      setError('Помилка при створенні. Перевірте сервер.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto' }}>
      <Link to="/admin"><button style={{ marginBottom: '15px' }}>← Назад</button></Link>
      <h2>Додати новий інвентар</h2>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <InventoryForm 
        formData={formData} 
        onChange={handleChange} 
        onSubmit={handleSubmit} 
        isLoading={isLoading} 
        buttonText="Зареєструвати" 
        showPhotoInput={true} 
        onPhotoChange={handlePhotoChange} 
      />
    </div>
  );
};

export default AdminInventoryCreate;