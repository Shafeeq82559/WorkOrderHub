import { Asset, CostCenter, Site, Technician } from '../models/site';
import { getJson } from './client';

export const fetchSites = () => getJson<Site[]>('/api/sites');
export const fetchAssets = (q?: string) => getJson<Asset[]>(`/api/assets${q ? `?q=${encodeURIComponent(q)}` : ''}`);
export const fetchTechnicians = () => getJson<Technician[]>('/api/technicians');
export const fetchCostCenters = () => getJson<CostCenter[]>('/api/cost-centers');
