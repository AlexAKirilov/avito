import axios from 'axios';

const api = axios.create({
  baseURL: '/api/v1',
});

export const getAds = async (params: any) => {
  const res = await api.get('/ads', { params });
  return res.data;
};

export const getAd = async (id: number) => {
  const res = await api.get(`/ads/${id}`);
  return res.data;
};

export const approveAd = async (id: number) => {
  const res = await api.post(`/ads/${id}/approve`);
  return res.data;
};

export const rejectAd = async (id: number, data: { reason: string; comment?: string }) => {
  const res = await api.post(`/ads/${id}/reject`, data);
  return res.data;
};

export const requestChanges = async (id: number, data: { reason: string; comment?: string }) => {
  const res = await api.post(`/ads/${id}/request-changes`, data);
  return res.data;
};

export const getStats = async (period: string) => {
  const res = await api.get('/stats/summary', { params: { period } });
  return res.data;
};

export const getActivityChart = async (period: string) => {
  const res = await api.get('/stats/chart/activity', { params: { period } });
  return res.data;
};

export const getDecisionsChart = async (period: string) => {
  const res = await api.get('/stats/chart/decisions', { params: { period } });
  return res.data;
};

export const getCategoriesChart = async (period: string) => {
  const res = await api.get('/stats/chart/categories', { params: { period } });
  return res.data;
};


