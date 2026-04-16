const InventoryQuickView = ({ item, isOpen, onClose }) => {
  if (!isOpen || !item) return null;

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex',
      justifyContent: 'center', alignItems: 'center', zIndex: 1000,
      padding: '20px'
    }} onClick={onClose}>
      
      {/* Модальне вікно */}
      <div style={{
        background: '#fff', borderRadius: '12px', padding: '20px',
        maxWidth: '600px', width: '100%', position: 'relative',
        display: 'flex', flexDirection: 'column', gap: '15px'
      }} onClick={e => e.stopPropagation()}>
        
        <button onClick={onClose} style={{
          position: 'absolute', top: '10px', right: '15px',
          background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer'
        }}>✖</button>

        <h2 style={{ margin: '0 20px 0 0' }}>{item.inventory_name}</h2>
        
        <div style={{ width: '100%', maxHeight: '300px', overflow: 'hidden', borderRadius: '8px', background: '#f5f5f5', display: 'flex', justifyContent: 'center' }}>
          {item.photo_url ? (
            <img src={`http://localhost:3000${item.photo_url}`} alt={item.inventory_name} style={{ height: '100%', objectFit: 'contain' }} />
          ) : (
            <span style={{ fontSize: '4rem', padding: '50px' }}>📷</span>
          )}
        </div>

        <p style={{ fontSize: '1.1rem', lineHeight: '1.5' }}>
          <strong>Опис:</strong><br/>
          {item.description || 'Опис відсутній'}
        </p>
      </div>
    </div>
  );
};

export default InventoryQuickView;