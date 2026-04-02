import axios from 'axios';

const API_URL = 'http://localhost:3000';

export const getInventory = async () => {
  const response = await axios.get(`${API_URL}/inventory`);
  return response.data;
};

export const getInventoryById = async (id) => {
  const response = await axios.get(`${API_URL}/inventory/${id}`);
  return response.data;
};

export const createInventoryItem = async (formData) => {
  const response = await axios.post(`${API_URL}/register`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};

export const deleteInventoryItem = async (id) => {
  const response = await axios.delete(`${API_URL}/inventory/${id}`);
  return response.data;
};

export const updateInventoryText = async (id, data) => {
  const response = await axios.put(`${API_URL}/inventory/${id}`, data, {
    headers: { 'Content-Type': 'application/json' },
  });
  return response.data;
};

export const updateInventoryPhoto = async (id, photoFile) => {
  const formData = new FormData();
  formData.append('photo', photoFile);
  const response = await axios.put(`${API_URL}/inventory/${id}/photo`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};