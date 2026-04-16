const InventoryCard = ({ item, isFavorite, onToggleFavorite, onClick }) => {
  return (
    <div className="inventory-card" onClick={() => onClick(item)}>
      {/* Кнопка "Додати в улюблені" */}
      <button 
        className="favorite-btn" 
        onClick={(e) => {
          e.stopPropagation(); // Щоб клік на серце не відкривав модалку
          onToggleFavorite(item.id);
        }}
        title={isFavorite ? "Видалити з улюблених" : "Додати в улюблені"}
      >
        {isFavorite ? '❤️' : '🤍'}
      </button>

      <div className="card-image-wrapper">
        {item.photo_url ? (
          <img src={`http://localhost:3000${item.photo_url}`} alt={item.inventory_name} loading="lazy" />
        ) : (
          <span style={{ fontSize: '3rem' }}>📷</span>
        )}
      </div>
      <h3 className="card-title">{item.inventory_name}</h3>
    </div>
  );
};

export default InventoryCard;