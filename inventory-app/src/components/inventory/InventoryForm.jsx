const InventoryForm = ({ formData, onChange, onSubmit, isLoading, buttonText, showPhotoInput, onPhotoChange }) => {
  return (
    <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
      <div>
        <label>Назва інвентарю *:</label><br />
        <input type="text" name="inventory_name" value={formData.inventory_name || ''} onChange={onChange} required style={{ width: '100%', padding: '8px' }} />
      </div>
      <div>
        <label>Опис:</label><br />
        <textarea name="description" value={formData.description || ''} onChange={onChange} rows="4" style={{ width: '100%', padding: '8px' }} />
      </div>
      {showPhotoInput && (
        <div>
          <label>Фото:</label><br />
          <input type="file" accept="image/*" onChange={onPhotoChange} />
        </div>
      )}
      <button type="submit" disabled={isLoading} style={{ padding: '10px', background: 'green', color: 'white', border: 'none', cursor: 'pointer' }}>
        {isLoading ? 'Зачекайте...' : buttonText}
      </button>
    </form>
  );
};

export default InventoryForm;