import { Link } from 'react-router-dom';

const InventoryDetails = ({ item }) => {
  if (!item) return null;

  return (
    <div style={{ display: 'flex', gap: '30px', marginTop: '20px', background: '#f9f9f9', padding: '20px', borderRadius: '8px' }}>
      <div style={{ flex: '1' }}>
        {item.photo_url ? (
          <img src={`http://localhost:3000${item.photo_url}`} alt={item.inventory_name} style={{ width: '100%', maxWidth: '400px', borderRadius: '8px' }} />
        ) : (
          <div style={{ width: '100%', height: '300px', background: '#e0e0e0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Немає фотографії</div>
        )}
      </div>
      <div style={{ flex: '2', display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <h3 style={{ margin: '0 0 10px 0' }}>Основна інформація</h3>
        <p><strong>ID:</strong> {item.id}</p>
        <p><strong>Назва:</strong> {item.inventory_name}</p>
        <p><strong>Опис:</strong> {item.description || 'Опис відсутній'}</p>
        <p><strong>Дата реєстрації:</strong> {new Date(item.created_at).toLocaleString('uk-UA')}</p>
        
        <Link to={`/admin/edit/${item.id}`} style={{ marginTop: 'auto' }}>
          <button style={{ padding: '10px 20px', background: '#ff9800', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Редагувати</button>
        </Link>
      </div>
    </div>
  );
};

export default InventoryDetails;