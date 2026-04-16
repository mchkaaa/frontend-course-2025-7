import { useState, useEffect } from 'react';

export const useFavorites = () => {
  // При завантаженні читаємо дані з localStorage (якщо вони там є)
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites');
    return saved ? JSON.parse(saved) : [];
  });

  // Щоразу, коли масив favorites змінюється, автоматично записуємо його в localStorage
  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Функція для додавання/видалення ID з улюблених
  const toggleFavorite = (id) => {
    setFavorites((prev) => 
      prev.includes(id) 
        ? prev.filter((favId) => favId !== id) // Якщо вже є - видаляємо
        : [...prev, id]                        // Якщо немає - додаємо
    );
  };

  return { favorites, toggleFavorite };
};