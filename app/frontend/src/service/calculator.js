import api from './api';

export async function simular(formData) {
  const response = await api.post('/simular', formData, {
    responseType: 'blob'
  });

  return response.data;
}
