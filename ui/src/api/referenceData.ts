import { getJson, postJson, putJson } from './client';

/* Reference data endpoints. One block per resource: row type, list, get, create, update. */

export interface CustomerRecord {
  id: number;
  name: string | number | null;
  accountCode: string | number | null;
  region: string | number | null;
  billingEmail: string | number | null;
  phone: string | number | null;
  vatNumber: string | number | null;
  paymentTermsDays: string | number | null;
  creditLimit: string | number | null;
  accountManager: string | number | null;
  status: string | number | null;
}

export const listCustomers = (query = ''): Promise<CustomerRecord[]> =>
  getJson<CustomerRecord[]>(`/api/customers${query ? `?q=${encodeURIComponent(query)}` : ''}`);

export const getCustomer = (id: number): Promise<CustomerRecord> => getJson<CustomerRecord>(`/api/customers/${id}`);

export const createCustomer = (row: CustomerRecord): Promise<CustomerRecord> => postJson<CustomerRecord>('/api/customers', row);

export const updateCustomer = (row: CustomerRecord): Promise<CustomerRecord> =>
  putJson<CustomerRecord>(`/api/customers/${row.id}`, row);

export const blankCustomer = (): CustomerRecord => ({
  id: 0,
  name: '',
  accountCode: '',
  region: '',
  billingEmail: '',
  phone: '',
  vatNumber: '',
  paymentTermsDays: '',
  creditLimit: '',
  accountManager: '',
  status: '',
});

export interface SiteRecord {
  id: number;
  name: string | number | null;
  city: string | number | null;
  postcode: string | number | null;
  siteManager: string | number | null;
  addressLine1: string | number | null;
  addressLine2: string | number | null;
  region: string | number | null;
  customerAccount: string | number | null;
  accessNotes: string | number | null;
  openingHours: string | number | null;
  floorArea: string | number | null;
}

export const listSites = (query = ''): Promise<SiteRecord[]> =>
  getJson<SiteRecord[]>(`/api/sites${query ? `?q=${encodeURIComponent(query)}` : ''}`);

export const getSite = (id: number): Promise<SiteRecord> => getJson<SiteRecord>(`/api/sites/${id}`);

export const createSite = (row: SiteRecord): Promise<SiteRecord> => postJson<SiteRecord>('/api/sites', row);

export const updateSite = (row: SiteRecord): Promise<SiteRecord> =>
  putJson<SiteRecord>(`/api/sites/${row.id}`, row);

export const blankSite = (): SiteRecord => ({
  id: 0,
  name: '',
  city: '',
  postcode: '',
  siteManager: '',
  addressLine1: '',
  addressLine2: '',
  region: '',
  customerAccount: '',
  accessNotes: '',
  openingHours: '',
  floorArea: '',
});

export interface AssetRecord {
  id: number;
  assetTag: string | number | null;
  category: string | number | null;
  manufacturer: string | number | null;
  model: string | number | null;
  status: string | number | null;
  serialNumber: string | number | null;
  siteName: string | number | null;
  installedOn: string | number | null;
  warrantyUntil: string | number | null;
  lastServiceOn: string | number | null;
  criticality: string | number | null;
}

export const listAssets = (query = ''): Promise<AssetRecord[]> =>
  getJson<AssetRecord[]>(`/api/assets${query ? `?q=${encodeURIComponent(query)}` : ''}`);

export const getAsset = (id: number): Promise<AssetRecord> => getJson<AssetRecord>(`/api/assets/${id}`);

export const createAsset = (row: AssetRecord): Promise<AssetRecord> => postJson<AssetRecord>('/api/assets', row);

export const updateAsset = (row: AssetRecord): Promise<AssetRecord> =>
  putJson<AssetRecord>(`/api/assets/${row.id}`, row);

export const blankAsset = (): AssetRecord => ({
  id: 0,
  assetTag: '',
  category: '',
  manufacturer: '',
  model: '',
  status: '',
  serialNumber: '',
  siteName: '',
  installedOn: '',
  warrantyUntil: '',
  lastServiceOn: '',
  criticality: '',
});

export interface TechnicianRecord {
  id: number;
  fullName: string | number | null;
  email: string | number | null;
  homeRegion: string | number | null;
  mobile: string | number | null;
  employeeNumber: string | number | null;
  crewName: string | number | null;
  vanRegistration: string | number | null;
  hourlyCost: string | number | null;
  startDate: string | number | null;
  active: string | number | null;
}

export const listTechnicians = (query = ''): Promise<TechnicianRecord[]> =>
  getJson<TechnicianRecord[]>(`/api/technicians${query ? `?q=${encodeURIComponent(query)}` : ''}`);

export const getTechnician = (id: number): Promise<TechnicianRecord> => getJson<TechnicianRecord>(`/api/technicians/${id}`);

export const createTechnician = (row: TechnicianRecord): Promise<TechnicianRecord> => postJson<TechnicianRecord>('/api/technicians', row);

export const updateTechnician = (row: TechnicianRecord): Promise<TechnicianRecord> =>
  putJson<TechnicianRecord>(`/api/technicians/${row.id}`, row);

export const blankTechnician = (): TechnicianRecord => ({
  id: 0,
  fullName: '',
  email: '',
  homeRegion: '',
  mobile: '',
  employeeNumber: '',
  crewName: '',
  vanRegistration: '',
  hourlyCost: '',
  startDate: '',
  active: '',
});

export interface RateCardRecord {
  id: number;
  region: string | number | null;
  category: string | number | null;
  hourlyRate: string | number | null;
  calloutFee: string | number | null;
  overtimeRate: string | number | null;
  weekendRate: string | number | null;
  minimumCharge: string | number | null;
  validFrom: string | number | null;
  validTo: string | number | null;
}

export const listRateCards = (query = ''): Promise<RateCardRecord[]> =>
  getJson<RateCardRecord[]>(`/api/rate-cards${query ? `?q=${encodeURIComponent(query)}` : ''}`);

export const getRateCard = (id: number): Promise<RateCardRecord> => getJson<RateCardRecord>(`/api/rate-cards/${id}`);

export const createRateCard = (row: RateCardRecord): Promise<RateCardRecord> => postJson<RateCardRecord>('/api/rate-cards', row);

export const updateRateCard = (row: RateCardRecord): Promise<RateCardRecord> =>
  putJson<RateCardRecord>(`/api/rate-cards/${row.id}`, row);

export const blankRateCard = (): RateCardRecord => ({
  id: 0,
  region: '',
  category: '',
  hourlyRate: '',
  calloutFee: '',
  overtimeRate: '',
  weekendRate: '',
  minimumCharge: '',
  validFrom: '',
  validTo: '',
});

export interface CostCenterRecord {
  id: number;
  code: string | number | null;
  name: string | number | null;
  ownerEmail: string | number | null;
  deputyEmail: string | number | null;
  annualBudget: string | number | null;
  department: string | number | null;
  ledgerCode: string | number | null;
  active: string | number | null;
}

export const listCostCenters = (query = ''): Promise<CostCenterRecord[]> =>
  getJson<CostCenterRecord[]>(`/api/cost-centers${query ? `?q=${encodeURIComponent(query)}` : ''}`);

export const getCostCenter = (id: number): Promise<CostCenterRecord> => getJson<CostCenterRecord>(`/api/cost-centers/${id}`);

export const createCostCenter = (row: CostCenterRecord): Promise<CostCenterRecord> => postJson<CostCenterRecord>('/api/cost-centers', row);

export const updateCostCenter = (row: CostCenterRecord): Promise<CostCenterRecord> =>
  putJson<CostCenterRecord>(`/api/cost-centers/${row.id}`, row);

export const blankCostCenter = (): CostCenterRecord => ({
  id: 0,
  code: '',
  name: '',
  ownerEmail: '',
  deputyEmail: '',
  annualBudget: '',
  department: '',
  ledgerCode: '',
  active: '',
});

export interface HolidayRecord {
  id: number;
  region: string | number | null;
  holidayDate: string | number | null;
  name: string | number | null;
  halfDay: string | number | null;
  source: string | number | null;
}

export const listHolidays = (query = ''): Promise<HolidayRecord[]> =>
  getJson<HolidayRecord[]>(`/api/holidays${query ? `?q=${encodeURIComponent(query)}` : ''}`);

export const getHoliday = (id: number): Promise<HolidayRecord> => getJson<HolidayRecord>(`/api/holidays/${id}`);

export const createHoliday = (row: HolidayRecord): Promise<HolidayRecord> => postJson<HolidayRecord>('/api/holidays', row);

export const updateHoliday = (row: HolidayRecord): Promise<HolidayRecord> =>
  putJson<HolidayRecord>(`/api/holidays/${row.id}`, row);

export const blankHoliday = (): HolidayRecord => ({
  id: 0,
  region: '',
  holidayDate: '',
  name: '',
  halfDay: '',
  source: '',
});

export interface CrewRecord {
  id: number;
  name: string | number | null;
  supervisorEmail: string | number | null;
  region: string | number | null;
  shiftPattern: string | number | null;
  size: string | number | null;
  baseDepot: string | number | null;
  onCallRota: string | number | null;
}

export const listCrews = (query = ''): Promise<CrewRecord[]> =>
  getJson<CrewRecord[]>(`/api/crews${query ? `?q=${encodeURIComponent(query)}` : ''}`);

export const getCrew = (id: number): Promise<CrewRecord> => getJson<CrewRecord>(`/api/crews/${id}`);

export const createCrew = (row: CrewRecord): Promise<CrewRecord> => postJson<CrewRecord>('/api/crews', row);

export const updateCrew = (row: CrewRecord): Promise<CrewRecord> =>
  putJson<CrewRecord>(`/api/crews/${row.id}`, row);

export const blankCrew = (): CrewRecord => ({
  id: 0,
  name: '',
  supervisorEmail: '',
  region: '',
  shiftPattern: '',
  size: '',
  baseDepot: '',
  onCallRota: '',
});

export interface SlaPolicieRecord {
  id: number;
  priority: string | number | null;
  responseHours: string | number | null;
  resolutionHours: string | number | null;
  businessHoursOnly: string | number | null;
  escalationEmail: string | number | null;
  customerAccount: string | number | null;
}

export const listSlaPolicies = (query = ''): Promise<SlaPolicieRecord[]> =>
  getJson<SlaPolicieRecord[]>(`/api/sla-policies${query ? `?q=${encodeURIComponent(query)}` : ''}`);

export const getSlaPolicie = (id: number): Promise<SlaPolicieRecord> => getJson<SlaPolicieRecord>(`/api/sla-policies/${id}`);

export const createSlaPolicie = (row: SlaPolicieRecord): Promise<SlaPolicieRecord> => postJson<SlaPolicieRecord>('/api/sla-policies', row);

export const updateSlaPolicie = (row: SlaPolicieRecord): Promise<SlaPolicieRecord> =>
  putJson<SlaPolicieRecord>(`/api/sla-policies/${row.id}`, row);

export const blankSlaPolicie = (): SlaPolicieRecord => ({
  id: 0,
  priority: '',
  responseHours: '',
  resolutionHours: '',
  businessHoursOnly: '',
  escalationEmail: '',
  customerAccount: '',
});

export interface SkillRecord {
  id: number;
  code: string | number | null;
  skillLevel: string | number | null;
  certifiedUntil: string | number | null;
  name: string | number | null;
  certifyingBody: string | number | null;
  renewalMonths: string | number | null;
}

export const listSkills = (query = ''): Promise<SkillRecord[]> =>
  getJson<SkillRecord[]>(`/api/skills${query ? `?q=${encodeURIComponent(query)}` : ''}`);

export const getSkill = (id: number): Promise<SkillRecord> => getJson<SkillRecord>(`/api/skills/${id}`);

export const createSkill = (row: SkillRecord): Promise<SkillRecord> => postJson<SkillRecord>('/api/skills', row);

export const updateSkill = (row: SkillRecord): Promise<SkillRecord> =>
  putJson<SkillRecord>(`/api/skills/${row.id}`, row);

export const blankSkill = (): SkillRecord => ({
  id: 0,
  code: '',
  skillLevel: '',
  certifiedUntil: '',
  name: '',
  certifyingBody: '',
  renewalMonths: '',
});

export interface SupplierRecord {
  id: number;
  name: string | number | null;
  accountCode: string | number | null;
  contactName: string | number | null;
  contactEmail: string | number | null;
  phone: string | number | null;
  leadTimeDays: string | number | null;
  preferred: string | number | null;
  paymentTermsDays: string | number | null;
  rating: string | number | null;
}

export const listSuppliers = (query = ''): Promise<SupplierRecord[]> =>
  getJson<SupplierRecord[]>(`/api/suppliers${query ? `?q=${encodeURIComponent(query)}` : ''}`);

export const getSupplier = (id: number): Promise<SupplierRecord> => getJson<SupplierRecord>(`/api/suppliers/${id}`);

export const createSupplier = (row: SupplierRecord): Promise<SupplierRecord> => postJson<SupplierRecord>('/api/suppliers', row);

export const updateSupplier = (row: SupplierRecord): Promise<SupplierRecord> =>
  putJson<SupplierRecord>(`/api/suppliers/${row.id}`, row);

export const blankSupplier = (): SupplierRecord => ({
  id: 0,
  name: '',
  accountCode: '',
  contactName: '',
  contactEmail: '',
  phone: '',
  leadTimeDays: '',
  preferred: '',
  paymentTermsDays: '',
  rating: '',
});

export interface ContractRecord {
  id: number;
  reference: string | number | null;
  customerAccount: string | number | null;
  startDate: string | number | null;
  endDate: string | number | null;
  annualValue: string | number | null;
  noticeDays: string | number | null;
  autoRenew: string | number | null;
  slaPolicy: string | number | null;
  accountManager: string | number | null;
}

export const listContracts = (query = ''): Promise<ContractRecord[]> =>
  getJson<ContractRecord[]>(`/api/contracts${query ? `?q=${encodeURIComponent(query)}` : ''}`);

export const getContract = (id: number): Promise<ContractRecord> => getJson<ContractRecord>(`/api/contracts/${id}`);

export const createContract = (row: ContractRecord): Promise<ContractRecord> => postJson<ContractRecord>('/api/contracts', row);

export const updateContract = (row: ContractRecord): Promise<ContractRecord> =>
  putJson<ContractRecord>(`/api/contracts/${row.id}`, row);

export const blankContract = (): ContractRecord => ({
  id: 0,
  reference: '',
  customerAccount: '',
  startDate: '',
  endDate: '',
  annualValue: '',
  noticeDays: '',
  autoRenew: '',
  slaPolicy: '',
  accountManager: '',
});

export interface RegionRecord {
  id: number;
  code: string | number | null;
  name: string | number | null;
  managerEmail: string | number | null;
  timeZone: string | number | null;
  calendarCode: string | number | null;
}

export const listRegions = (query = ''): Promise<RegionRecord[]> =>
  getJson<RegionRecord[]>(`/api/regions${query ? `?q=${encodeURIComponent(query)}` : ''}`);

export const getRegion = (id: number): Promise<RegionRecord> => getJson<RegionRecord>(`/api/regions/${id}`);

export const createRegion = (row: RegionRecord): Promise<RegionRecord> => postJson<RegionRecord>('/api/regions', row);

export const updateRegion = (row: RegionRecord): Promise<RegionRecord> =>
  putJson<RegionRecord>(`/api/regions/${row.id}`, row);

export const blankRegion = (): RegionRecord => ({
  id: 0,
  code: '',
  name: '',
  managerEmail: '',
  timeZone: '',
  calendarCode: '',
});

export interface CategorieRecord {
  id: number;
  code: string | number | null;
  name: string | number | null;
  defaultSkill: string | number | null;
  defaultPriority: string | number | null;
  needsPermit: string | number | null;
  statutory: string | number | null;
}

export const listCategories = (query = ''): Promise<CategorieRecord[]> =>
  getJson<CategorieRecord[]>(`/api/categories${query ? `?q=${encodeURIComponent(query)}` : ''}`);

export const getCategorie = (id: number): Promise<CategorieRecord> => getJson<CategorieRecord>(`/api/categories/${id}`);

export const createCategorie = (row: CategorieRecord): Promise<CategorieRecord> => postJson<CategorieRecord>('/api/categories', row);

export const updateCategorie = (row: CategorieRecord): Promise<CategorieRecord> =>
  putJson<CategorieRecord>(`/api/categories/${row.id}`, row);

export const blankCategorie = (): CategorieRecord => ({
  id: 0,
  code: '',
  name: '',
  defaultSkill: '',
  defaultPriority: '',
  needsPermit: '',
  statutory: '',
});

export interface UserRecord {
  id: number;
  email: string | number | null;
  displayName: string | number | null;
  role: string | number | null;
  costCenterCode: string | number | null;
  region: string | number | null;
  lastLogin: string | number | null;
  active: string | number | null;
}

export const listUsers = (query = ''): Promise<UserRecord[]> =>
  getJson<UserRecord[]>(`/api/users${query ? `?q=${encodeURIComponent(query)}` : ''}`);

export const getUser = (id: number): Promise<UserRecord> => getJson<UserRecord>(`/api/users/${id}`);

export const createUser = (row: UserRecord): Promise<UserRecord> => postJson<UserRecord>('/api/users', row);

export const updateUser = (row: UserRecord): Promise<UserRecord> =>
  putJson<UserRecord>(`/api/users/${row.id}`, row);

export const blankUser = (): UserRecord => ({
  id: 0,
  email: '',
  displayName: '',
  role: '',
  costCenterCode: '',
  region: '',
  lastLogin: '',
  active: '',
});

export interface NotificationTemplateRecord {
  id: number;
  code: string | number | null;
  channel: string | number | null;
  subject: string | number | null;
  bodyTemplate: string | number | null;
  locale: string | number | null;
  active: string | number | null;
}

export const listNotificationTemplates = (query = ''): Promise<NotificationTemplateRecord[]> =>
  getJson<NotificationTemplateRecord[]>(`/api/notification-templates${query ? `?q=${encodeURIComponent(query)}` : ''}`);

export const getNotificationTemplate = (id: number): Promise<NotificationTemplateRecord> => getJson<NotificationTemplateRecord>(`/api/notification-templates/${id}`);

export const createNotificationTemplate = (row: NotificationTemplateRecord): Promise<NotificationTemplateRecord> => postJson<NotificationTemplateRecord>('/api/notification-templates', row);

export const updateNotificationTemplate = (row: NotificationTemplateRecord): Promise<NotificationTemplateRecord> =>
  putJson<NotificationTemplateRecord>(`/api/notification-templates/${row.id}`, row);

export const blankNotificationTemplate = (): NotificationTemplateRecord => ({
  id: 0,
  code: '',
  channel: '',
  subject: '',
  bodyTemplate: '',
  locale: '',
  active: '',
});

export interface DepotRecord {
  id: number;
  code: string | number | null;
  name: string | number | null;
  city: string | number | null;
  postcode: string | number | null;
  managerEmail: string | number | null;
  vanCount: string | number | null;
}

export const listDepots = (query = ''): Promise<DepotRecord[]> =>
  getJson<DepotRecord[]>(`/api/depots${query ? `?q=${encodeURIComponent(query)}` : ''}`);

export const getDepot = (id: number): Promise<DepotRecord> => getJson<DepotRecord>(`/api/depots/${id}`);

export const createDepot = (row: DepotRecord): Promise<DepotRecord> => postJson<DepotRecord>('/api/depots', row);

export const updateDepot = (row: DepotRecord): Promise<DepotRecord> =>
  putJson<DepotRecord>(`/api/depots/${row.id}`, row);

export const blankDepot = (): DepotRecord => ({
  id: 0,
  code: '',
  name: '',
  city: '',
  postcode: '',
  managerEmail: '',
  vanCount: '',
});

export interface VehicleRecord {
  id: number;
  registration: string | number | null;
  make: string | number | null;
  model: string | number | null;
  depotCode: string | number | null;
  motDue: string | number | null;
  serviceDue: string | number | null;
  assignedTo: string | number | null;
  mileage: string | number | null;
}

export const listVehicles = (query = ''): Promise<VehicleRecord[]> =>
  getJson<VehicleRecord[]>(`/api/vehicles${query ? `?q=${encodeURIComponent(query)}` : ''}`);

export const getVehicle = (id: number): Promise<VehicleRecord> => getJson<VehicleRecord>(`/api/vehicles/${id}`);

export const createVehicle = (row: VehicleRecord): Promise<VehicleRecord> => postJson<VehicleRecord>('/api/vehicles', row);

export const updateVehicle = (row: VehicleRecord): Promise<VehicleRecord> =>
  putJson<VehicleRecord>(`/api/vehicles/${row.id}`, row);

export const blankVehicle = (): VehicleRecord => ({
  id: 0,
  registration: '',
  make: '',
  model: '',
  depotCode: '',
  motDue: '',
  serviceDue: '',
  assignedTo: '',
  mileage: '',
});

export interface PermitRecord {
  id: number;
  code: string | number | null;
  name: string | number | null;
  validHours: string | number | null;
  issuerRole: string | number | null;
  requiresIsolation: string | number | null;
  formReference: string | number | null;
}

export const listPermits = (query = ''): Promise<PermitRecord[]> =>
  getJson<PermitRecord[]>(`/api/permits${query ? `?q=${encodeURIComponent(query)}` : ''}`);

export const getPermit = (id: number): Promise<PermitRecord> => getJson<PermitRecord>(`/api/permits/${id}`);

export const createPermit = (row: PermitRecord): Promise<PermitRecord> => postJson<PermitRecord>('/api/permits', row);

export const updatePermit = (row: PermitRecord): Promise<PermitRecord> =>
  putJson<PermitRecord>(`/api/permits/${row.id}`, row);

export const blankPermit = (): PermitRecord => ({
  id: 0,
  code: '',
  name: '',
  validHours: '',
  issuerRole: '',
  requiresIsolation: '',
  formReference: '',
});

export interface FailureCodeRecord {
  id: number;
  code: string | number | null;
  description: string | number | null;
  category: string | number | null;
  rootCause: string | number | null;
  reportable: string | number | null;
}

export const listFailureCodes = (query = ''): Promise<FailureCodeRecord[]> =>
  getJson<FailureCodeRecord[]>(`/api/failure-codes${query ? `?q=${encodeURIComponent(query)}` : ''}`);

export const getFailureCode = (id: number): Promise<FailureCodeRecord> => getJson<FailureCodeRecord>(`/api/failure-codes/${id}`);

export const createFailureCode = (row: FailureCodeRecord): Promise<FailureCodeRecord> => postJson<FailureCodeRecord>('/api/failure-codes', row);

export const updateFailureCode = (row: FailureCodeRecord): Promise<FailureCodeRecord> =>
  putJson<FailureCodeRecord>(`/api/failure-codes/${row.id}`, row);

export const blankFailureCode = (): FailureCodeRecord => ({
  id: 0,
  code: '',
  description: '',
  category: '',
  rootCause: '',
  reportable: '',
});
