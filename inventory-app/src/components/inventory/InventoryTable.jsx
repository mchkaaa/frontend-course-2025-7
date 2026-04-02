import { Link } from 'react-router-dom';

const InventoryTable = ({ items, onDelete }) => {
  if (!items || items.length === 0) {
    return <div style={{ padding: '20px' }}>Список інвентарю порожній 📭</div>;
  }

  return (
    <table border="1" cellPadding="10" style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
      <thead>
        <tr>
          <th>ID</th>
          <th>Фото</th>
          <th>Назва інвентарю</th>
          <th>Опис</th>
          <th>Дії</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item) => (
          <tr key={item.id}>
            <td>{item.id}</td>
            <td>
              {item.photo_url ? (
                <img src={`http://localhost:3000${item.photo_url}`} alt={item.inventory_name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} />
              ) : (
                <div style={{ width: '50px', height: '50px', background: '#ccc', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>📷</div>
              )}
            </td>
            <td>{item.inventory_name}</td>
            <td>{item.description}</td>
            <td>
              <Link to={`/admin/details/${item.id}`}><button style={{ marginRight: '5px', cursor: 'pointer' }}>Переглянути</button></Link>
              <Link to={`/admin/edit/${item.id}`}><button style={{ marginRight: '5px', cursor: 'pointer' }}>Редагувати</button></Link>
              <button onClick={() => onDelete(item.id)} style={{ color: 'white', background: 'red', border: 'none', padding: '5px 10px', cursor: 'pointer' }}>Видалити</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default InventoryTable;