import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000',
  timeout: 10000,
});

export const codeNote = async (note, language = 'de') => {
  const response = await api.post('/api/code', { note, language });
  return response.data;
};

export const validateCode = async (code) => {
  const response = await api.post('/api/validate', { code });
  return response.data;
};

export const fetchStats = async () => {
  const response = await api.get('/api/stats');
  return response.data;
};

export default api;
