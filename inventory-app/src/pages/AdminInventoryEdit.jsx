import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getInventoryById, updateInventoryText, updateInventoryPhoto } from '../services/inventoryApi';
import InventoryForm from '../components/inventory/InventoryForm';

const AdminInventoryEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ inventory_name: '', description: '' });
  const [photo, setPhoto] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getInventoryById(id)
      .then(data => {
        setFormData({ inventory_name: data.inventory_name, description: data.description });
        setIsLoading(false);
      })
      .catch(err => alert('Помилка завантаження даних'));
  }, [id]);

  const handleTextSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateInventoryText(id, formData);
      alert('Текст успішно оновлено!');
    } catch (err) { alert('Помилка оновлення тексту'); }
  };

  const handlePhotoSubmit = async (e) => {
    e.preventDefault();
    if (!photo) return alert('Оберіть фото!');
    try {
      await updateInventoryPhoto(id, photo);
      alert('Фото успішно оновлено!');
    } catch (err) { alert('Помилка оновлення фото'); }
  };

  if (isLoading) return <p>Завантаження...</p>;

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto' }}>
      <Link to="/admin"><button style={{ marginBottom: '15px' }}>← Назад</button></Link>
      <h2>Редагування інвентарю #{id}</h2>

      <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
        <h3>1. Оновлення інформації</h3>
        <InventoryForm 
          formData={formData} 
          onChange={(e) => setFormData({...formData, [e.target.name]: e.target.value})} 
          onSubmit={handleTextSubmit} 
          isLoading={false} 
          buttonText="Зберегти текст" 
          showPhotoInput={false} 
        />
      </div>

      <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '8px' }}>
        <h3>2. Оновлення фотографії</h3>
        <form onSubmit={handlePhotoSubmit}>
          <input type="file" accept="image/*" onChange={(e) => setPhoto(e.target.files[0])} style={{ marginBottom: '10px' }} /><br />
          <button type="submit" style={{ padding: '10px', background: 'green', color: 'white', border: 'none', cursor: 'pointer' }}>Завантажити нове фото</button>
        </form>
      </div>
    </div>
  );
};

export default AdminInventoryEdit;