/**
 * Every piece of text shown on the request form and the reference data pages.
 * Keep keys stable: the help desk's how-to guides link to them.
 */

export interface FieldText {
  label: string;
  help: string;
  placeholder: string;
  required: string;
}

export interface SectionText {
  title: string;
  intro: string;
}

export const SECTION_TEXT: Record<string, SectionText> = {
  siteAccess: {
    title: 'Site access',
    intro: 'Fill this in only if it applies. Site access details help us send the right trade first time.',
  },
  locationInBuilding: {
    title: 'Location in building',
    intro: 'Fill this in only if it applies. Location in building details help us send the right trade first time.',
  },
  assetDetails: {
    title: 'Asset details',
    intro: 'Fill this in only if it applies. Asset details details help us send the right trade first time.',
  },
  faultDescription: {
    title: 'Fault description',
    intro: 'Fill this in only if it applies. Fault description details help us send the right trade first time.',
  },
  healthAndSafety: {
    title: 'Health and safety',
    intro: 'Fill this in only if it applies. Health and safety details help us send the right trade first time.',
  },
  businessImpact: {
    title: 'Business impact',
    intro: 'Fill this in only if it applies. Business impact details help us send the right trade first time.',
  },
  schedulingPreferences: {
    title: 'Scheduling preferences',
    intro: 'Fill this in only if it applies. Scheduling preferences details help us send the right trade first time.',
  },
  contacts: {
    title: 'Contacts',
    intro: 'Fill this in only if it applies. Contacts details help us send the right trade first time.',
  },
  compliance: {
    title: 'Compliance',
    intro: 'Fill this in only if it applies. Compliance details help us send the right trade first time.',
  },
  budgetAndApproval: {
    title: 'Budget and approval',
    intro: 'Fill this in only if it applies. Budget and approval details help us send the right trade first time.',
  },
  previousWork: {
    title: 'Previous work',
    intro: 'Fill this in only if it applies. Previous work details help us send the right trade first time.',
  },
  equipmentNeeded: {
    title: 'Equipment needed',
    intro: 'Fill this in only if it applies. Equipment needed details help us send the right trade first time.',
  },
  environmental: {
    title: 'Environmental',
    intro: 'Fill this in only if it applies. Environmental details help us send the right trade first time.',
  },
  itAndComms: {
    title: 'IT and comms',
    intro: 'Fill this in only if it applies. IT and comms details help us send the right trade first time.',
  },
  tenantDetails: {
    title: 'Tenant details',
    intro: 'Fill this in only if it applies. Tenant details details help us send the right trade first time.',
  },
  security: {
    title: 'Security',
    intro: 'Fill this in only if it applies. Security details help us send the right trade first time.',
  },
  fireSystems: {
    title: 'Fire systems',
    intro: 'Fill this in only if it applies. Fire systems details help us send the right trade first time.',
  },
  waterHygiene: {
    title: 'Water hygiene',
    intro: 'Fill this in only if it applies. Water hygiene details help us send the right trade first time.',
  },
  liftsAndEscalators: {
    title: 'Lifts and escalators',
    intro: 'Fill this in only if it applies. Lifts and escalators details help us send the right trade first time.',
  },
  roofing: {
    title: 'Roofing',
    intro: 'Fill this in only if it applies. Roofing details help us send the right trade first time.',
  },
  grounds: {
    title: 'Grounds',
    intro: 'Fill this in only if it applies. Grounds details help us send the right trade first time.',
  },
  cleaning: {
    title: 'Cleaning',
    intro: 'Fill this in only if it applies. Cleaning details help us send the right trade first time.',
  },
  attachments: {
    title: 'Attachments',
    intro: 'Fill this in only if it applies. Attachments details help us send the right trade first time.',
  },
  pestControl: {
    title: 'Pest control',
    intro: 'Fill this in only if it applies. Pest control details help us send the right trade first time.',
  },
  drainage: {
    title: 'Drainage',
    intro: 'Fill this in only if it applies. Drainage details help us send the right trade first time.',
  },
  glazing: {
    title: 'Glazing',
    intro: 'Fill this in only if it applies. Glazing details help us send the right trade first time.',
  },
  doorsAndLocks: {
    title: 'Doors and locks',
    intro: 'Fill this in only if it applies. Doors and locks details help us send the right trade first time.',
  },
  carPark: {
    title: 'Car park',
    intro: 'Fill this in only if it applies. Car park details help us send the right trade first time.',
  },
  cateringEquipment: {
    title: 'Catering equipment',
    intro: 'Fill this in only if it applies. Catering equipment details help us send the right trade first time.',
  },
  signage: {
    title: 'Signage',
    intro: 'Fill this in only if it applies. Signage details help us send the right trade first time.',
  },
  accessibility: {
    title: 'Accessibility',
    intro: 'Fill this in only if it applies. Accessibility details help us send the right trade first time.',
  },
  furniture: {
    title: 'Furniture',
    intro: 'Fill this in only if it applies. Furniture details help us send the right trade first time.',
  },
  decoration: {
    title: 'Decoration',
    intro: 'Fill this in only if it applies. Decoration details help us send the right trade first time.',
  },
  flooring: {
    title: 'Flooring',
    intro: 'Fill this in only if it applies. Flooring details help us send the right trade first time.',
  },
  generators: {
    title: 'Generators',
    intro: 'Fill this in only if it applies. Generators details help us send the right trade first time.',
  },
  solarAndEv: {
    title: 'Solar and EV',
    intro: 'Fill this in only if it applies. Solar and EV details help us send the right trade first time.',
  },
  waste: {
    title: 'Waste',
    intro: 'Fill this in only if it applies. Waste details help us send the right trade first time.',
  },
  landlord: {
    title: 'Landlord',
    intro: 'Fill this in only if it applies. Landlord details help us send the right trade first time.',
  },
  insurance: {
    title: 'Insurance',
    intro: 'Fill this in only if it applies. Insurance details help us send the right trade first time.',
  },
  contractorPreferences: {
    title: 'Contractor preferences',
    intro: 'Fill this in only if it applies. Contractor preferences details help us send the right trade first time.',
  },
  communications: {
    title: 'Communications',
    intro: 'Fill this in only if it applies. Communications details help us send the right trade first time.',
  },
  projectLink: {
    title: 'Project link',
    intro: 'Fill this in only if it applies. Project link details help us send the right trade first time.',
  },
  sustainability: {
    title: 'Sustainability',
    intro: 'Fill this in only if it applies. Sustainability details help us send the right trade first time.',
  },
  outOfHours: {
    title: 'Out of hours',
    intro: 'Fill this in only if it applies. Out of hours details help us send the right trade first time.',
  },
  laboratory: {
    title: 'Laboratory',
    intro: 'Fill this in only if it applies. Laboratory details help us send the right trade first time.',
  },
  cleanRooms: {
    title: 'Clean rooms',
    intro: 'Fill this in only if it applies. Clean rooms details help us send the right trade first time.',
  },
  dataCentre: {
    title: 'Data centre',
    intro: 'Fill this in only if it applies. Data centre details help us send the right trade first time.',
  },
  kitchensAndShowers: {
    title: 'Kitchens and showers',
    intro: 'Fill this in only if it applies. Kitchens and showers details help us send the right trade first time.',
  },
  medicalGases: {
    title: 'Medical gases',
    intro: 'Fill this in only if it applies. Medical gases details help us send the right trade first time.',
  },
  swimmingPool: {
    title: 'Swimming pool',
    intro: 'Fill this in only if it applies. Swimming pool details help us send the right trade first time.',
  },
  snowAndIce: {
    title: 'Snow and ice',
    intro: 'Fill this in only if it applies. Snow and ice details help us send the right trade first time.',
  },
  asbestos: {
    title: 'Asbestos',
    intro: 'Fill this in only if it applies. Asbestos details help us send the right trade first time.',
  },
  gas: {
    title: 'Gas',
    intro: 'Fill this in only if it applies. Gas details help us send the right trade first time.',
  },
  ventilation: {
    title: 'Ventilation',
    intro: 'Fill this in only if it applies. Ventilation details help us send the right trade first time.',
  },
  chillers: {
    title: 'Chillers',
    intro: 'Fill this in only if it applies. Chillers details help us send the right trade first time.',
  },
  bms: {
    title: 'BMS',
    intro: 'Fill this in only if it applies. BMS details help us send the right trade first time.',
  },
  sprinklers: {
    title: 'Sprinklers',
    intro: 'Fill this in only if it applies. Sprinklers details help us send the right trade first time.',
  },
  emergencyLighting: {
    title: 'Emergency lighting',
    intro: 'Fill this in only if it applies. Emergency lighting details help us send the right trade first time.',
  },
  lightningProtection: {
    title: 'Lightning protection',
    intro: 'Fill this in only if it applies. Lightning protection details help us send the right trade first time.',
  },
  fallArrest: {
    title: 'Fall arrest',
    intro: 'Fill this in only if it applies. Fall arrest details help us send the right trade first time.',
  },
  signOff: {
    title: 'Sign-off',
    intro: 'Fill this in only if it applies. Sign-off details help us send the right trade first time.',
  },
};

export const FIELD_TEXT: Record<string, FieldText> = {
  accessContactName: {
    label: 'Access contact name',
    help: 'Access contact name (site access).',
    placeholder: 'Enter access contact name',
    required: 'Access contact name is required for this type of job.',
  },
  accessContactPhone: {
    label: 'Access contact phone',
    help: 'Access contact phone (site access).',
    placeholder: 'Enter access contact phone',
    required: 'Access contact phone is required for this type of job.',
  },
  keyHolder: {
    label: 'Key holder',
    help: 'Key holder (site access).',
    placeholder: 'Enter key holder',
    required: 'Key holder is required for this type of job.',
  },
  parkingAvailable: {
    label: 'Parking available',
    help: 'Parking available (site access).',
    placeholder: 'Enter parking available',
    required: 'Parking available is required for this type of job.',
  },
  loadingBay: {
    label: 'Loading bay',
    help: 'Loading bay (site access).',
    placeholder: 'Enter loading bay',
    required: 'Loading bay is required for this type of job.',
  },
  accessHours: {
    label: 'Access hours',
    help: 'Access hours (site access).',
    placeholder: 'Enter access hours',
    required: 'Access hours is required for this type of job.',
  },
  securityEscortNeeded: {
    label: 'Security escort needed',
    help: 'Security escort needed (site access).',
    placeholder: 'Enter security escort needed',
    required: 'Security escort needed is required for this type of job.',
  },
  inductionRequired: {
    label: 'Induction required',
    help: 'Induction required (site access).',
    placeholder: 'Enter induction required',
    required: 'Induction required is required for this type of job.',
  },
  building: {
    label: 'Building',
    help: 'Building (location in building).',
    placeholder: 'Enter building',
    required: 'Building is required for this type of job.',
  },
  floor: {
    label: 'Floor',
    help: 'Floor (location in building).',
    placeholder: 'Enter floor',
    required: 'Floor is required for this type of job.',
  },
  roomOrArea: {
    label: 'Room or area',
    help: 'Room or area (location in building).',
    placeholder: 'Enter room or area',
    required: 'Room or area is required for this type of job.',
  },
  gridReference: {
    label: 'Grid reference',
    help: 'Grid reference (location in building).',
    placeholder: 'Enter grid reference',
    required: 'Grid reference is required for this type of job.',
  },
  ceilingVoidAccess: {
    label: 'Ceiling void access',
    help: 'Ceiling void access (location in building).',
    placeholder: 'Enter ceiling void access',
    required: 'Ceiling void access is required for this type of job.',
  },
  riserNumber: {
    label: 'Riser number',
    help: 'Riser number (location in building).',
    placeholder: 'Enter riser number',
    required: 'Riser number is required for this type of job.',
  },
  roofAccessRoute: {
    label: 'Roof access route',
    help: 'Roof access route (location in building).',
    placeholder: 'Enter roof access route',
    required: 'Roof access route is required for this type of job.',
  },
  assetMake: {
    label: 'Asset make',
    help: 'Asset make (asset details).',
    placeholder: 'Enter asset make',
    required: 'Asset make is required for this type of job.',
  },
  assetModel: {
    label: 'Asset model',
    help: 'Asset model (asset details).',
    placeholder: 'Enter asset model',
    required: 'Asset model is required for this type of job.',
  },
  serialNumber: {
    label: 'Serial number',
    help: 'Serial number (asset details).',
    placeholder: 'Enter serial number',
    required: 'Serial number is required for this type of job.',
  },
  installYear: {
    label: 'Install year',
    help: 'Install year (asset details).',
    placeholder: 'Enter install year',
    required: 'Install year is required for this type of job.',
  },
  warrantyInPlace: {
    label: 'Warranty in place',
    help: 'Warranty in place (asset details).',
    placeholder: 'Enter warranty in place',
    required: 'Warranty in place is required for this type of job.',
  },
  lastServiceDate: {
    label: 'Last service date',
    help: 'Last service date (asset details).',
    placeholder: 'Enter last service date',
    required: 'Last service date is required for this type of job.',
  },
  faultCodeShown: {
    label: 'Fault code shown',
    help: 'Fault code shown (asset details).',
    placeholder: 'Enter fault code shown',
    required: 'Fault code shown is required for this type of job.',
  },
  assetPhotoReference: {
    label: 'Asset photo reference',
    help: 'Asset photo reference (asset details).',
    placeholder: 'Enter asset photo reference',
    required: 'Asset photo reference is required for this type of job.',
  },
  whenDidItStart: {
    label: 'When did it start',
    help: 'When did it start (fault description).',
    placeholder: 'Enter when did it start',
    required: 'When did it start is required for this type of job.',
  },
  isItIntermittent: {
    label: 'Is it intermittent',
    help: 'Is it intermittent (fault description).',
    placeholder: 'Enter is it intermittent',
    required: 'Is it intermittent is required for this type of job.',
  },
  errorLights: {
    label: 'Error lights',
    help: 'Error lights (fault description).',
    placeholder: 'Enter error lights',
    required: 'Error lights is required for this type of job.',
  },
  noiseOrSmell: {
    label: 'Noise or smell',
    help: 'Noise or smell (fault description).',
    placeholder: 'Enter noise or smell',
    required: 'Noise or smell is required for this type of job.',
  },
  leakVisible: {
    label: 'Leak visible',
    help: 'Leak visible (fault description).',
    placeholder: 'Enter leak visible',
    required: 'Leak visible is required for this type of job.',
  },
  areaAffected: {
    label: 'Area affected',
    help: 'Area affected (fault description).',
    placeholder: 'Enter area affected',
    required: 'Area affected is required for this type of job.',
  },
  occupantsAffected: {
    label: 'Occupants affected',
    help: 'Occupants affected (fault description).',
    placeholder: 'Enter occupants affected',
    required: 'Occupants affected is required for this type of job.',
  },
  asbestosRegisterChecked: {
    label: 'Asbestos register checked',
    help: 'Asbestos register checked (health and safety).',
    placeholder: 'Enter asbestos register checked',
    required: 'Asbestos register checked is required for this type of job.',
  },
  hotWorksNeeded: {
    label: 'Hot works needed',
    help: 'Hot works needed (health and safety).',
    placeholder: 'Enter hot works needed',
    required: 'Hot works needed is required for this type of job.',
  },
  workingAtHeight: {
    label: 'Working at height',
    help: 'Working at height (health and safety).',
    placeholder: 'Enter working at height',
    required: 'Working at height is required for this type of job.',
  },
  confinedSpace: {
    label: 'Confined space',
    help: 'Confined space (health and safety).',
    placeholder: 'Enter confined space',
    required: 'Confined space is required for this type of job.',
  },
  liveElectricalWork: {
    label: 'Live electrical work',
    help: 'Live electrical work (health and safety).',
    placeholder: 'Enter live electrical work',
    required: 'Live electrical work is required for this type of job.',
  },
  loneWorking: {
    label: 'Lone working',
    help: 'Lone working (health and safety).',
    placeholder: 'Enter lone working',
    required: 'Lone working is required for this type of job.',
  },
  isolationNeeded: {
    label: 'Isolation needed',
    help: 'Isolation needed (health and safety).',
    placeholder: 'Enter isolation needed',
    required: 'Isolation needed is required for this type of job.',
  },
  permitToWorkNumber: {
    label: 'Permit to work number',
    help: 'Permit to work number (health and safety).',
    placeholder: 'Enter permit to work number',
    required: 'Permit to work number is required for this type of job.',
  },
  tradingImpact: {
    label: 'Trading impact',
    help: 'Trading impact (business impact).',
    placeholder: 'Enter trading impact',
    required: 'Trading impact is required for this type of job.',
  },
  customersAffected: {
    label: 'Customers affected',
    help: 'Customers affected (business impact).',
    placeholder: 'Enter customers affected',
    required: 'Customers affected is required for this type of job.',
  },
  revenueAtRisk: {
    label: 'Revenue at risk',
    help: 'Revenue at risk (business impact).',
    placeholder: 'Enter revenue at risk',
    required: 'Revenue at risk is required for this type of job.',
  },
  canWorkContinue: {
    label: 'Can work continue',
    help: 'Can work continue (business impact).',
    placeholder: 'Enter can work continue',
    required: 'Can work continue is required for this type of job.',
  },
  workaroundInPlace: {
    label: 'Workaround in place',
    help: 'Workaround in place (business impact).',
    placeholder: 'Enter workaround in place',
    required: 'Workaround in place is required for this type of job.',
  },
  reputationalRisk: {
    label: 'Reputational risk',
    help: 'Reputational risk (business impact).',
    placeholder: 'Enter reputational risk',
    required: 'Reputational risk is required for this type of job.',
  },
  preferredDate: {
    label: 'Preferred date',
    help: 'Preferred date (scheduling preferences).',
    placeholder: 'Enter preferred date',
    required: 'Preferred date is required for this type of job.',
  },
  preferredTimeWindow: {
    label: 'Preferred time window',
    help: 'Preferred time window (scheduling preferences).',
    placeholder: 'Enter preferred time window',
    required: 'Preferred time window is required for this type of job.',
  },
  outOfHoursAllowed: {
    label: 'Out of hours allowed',
    help: 'Out of hours allowed (scheduling preferences).',
    placeholder: 'Enter out of hours allowed',
    required: 'Out of hours allowed is required for this type of job.',
  },
  weekendAllowed: {
    label: 'Weekend allowed',
    help: 'Weekend allowed (scheduling preferences).',
    placeholder: 'Enter weekend allowed',
    required: 'Weekend allowed is required for this type of job.',
  },
  blackoutDates: {
    label: 'Blackout dates',
    help: 'Blackout dates (scheduling preferences).',
    placeholder: 'Enter blackout dates',
    required: 'Blackout dates is required for this type of job.',
  },
  noticeRequired: {
    label: 'Notice required',
    help: 'Notice required (scheduling preferences).',
    placeholder: 'Enter notice required',
    required: 'Notice required is required for this type of job.',
  },
  onSiteContact: {
    label: 'On-site contact',
    help: 'On-site contact (contacts).',
    placeholder: 'Enter on-site contact',
    required: 'On-site contact is required for this type of job.',
  },
  onSiteContactPhone: {
    label: 'On-site contact phone',
    help: 'On-site contact phone (contacts).',
    placeholder: 'Enter on-site contact phone',
    required: 'On-site contact phone is required for this type of job.',
  },
  onSiteContactEmail: {
    label: 'On-site contact email',
    help: 'On-site contact email (contacts).',
    placeholder: 'Enter on-site contact email',
    required: 'On-site contact email is required for this type of job.',
  },
  escalationContact: {
    label: 'Escalation contact',
    help: 'Escalation contact (contacts).',
    placeholder: 'Enter escalation contact',
    required: 'Escalation contact is required for this type of job.',
  },
  escalationPhone: {
    label: 'Escalation phone',
    help: 'Escalation phone (contacts).',
    placeholder: 'Enter escalation phone',
    required: 'Escalation phone is required for this type of job.',
  },
  facilitiesManager: {
    label: 'Facilities manager',
    help: 'Facilities manager (contacts).',
    placeholder: 'Enter facilities manager',
    required: 'Facilities manager is required for this type of job.',
  },
  statutoryInspection: {
    label: 'Statutory inspection',
    help: 'Statutory inspection (compliance).',
    placeholder: 'Enter statutory inspection',
    required: 'Statutory inspection is required for this type of job.',
  },
  insuranceClaim: {
    label: 'Insurance claim',
    help: 'Insurance claim (compliance).',
    placeholder: 'Enter insurance claim',
    required: 'Insurance claim is required for this type of job.',
  },
  landlordResponsibility: {
    label: 'Landlord responsibility',
    help: 'Landlord responsibility (compliance).',
    placeholder: 'Enter landlord responsibility',
    required: 'Landlord responsibility is required for this type of job.',
  },
  leaseClauseReference: {
    label: 'Lease clause reference',
    help: 'Lease clause reference (compliance).',
    placeholder: 'Enter lease clause reference',
    required: 'Lease clause reference is required for this type of job.',
  },
  environmentalImpact: {
    label: 'Environmental impact',
    help: 'Environmental impact (compliance).',
    placeholder: 'Enter environmental impact',
    required: 'Environmental impact is required for this type of job.',
  },
  wasteCarrierNeeded: {
    label: 'Waste carrier needed',
    help: 'Waste carrier needed (compliance).',
    placeholder: 'Enter waste carrier needed',
    required: 'Waste carrier needed is required for this type of job.',
  },
  budgetHolder: {
    label: 'Budget holder',
    help: 'Budget holder (budget and approval).',
    placeholder: 'Enter budget holder',
    required: 'Budget holder is required for this type of job.',
  },
  purchaseOrderNumber: {
    label: 'Purchase order number',
    help: 'Purchase order number (budget and approval).',
    placeholder: 'Enter purchase order number',
    required: 'Purchase order number is required for this type of job.',
  },
  capexOrOpex: {
    label: 'Capex or opex',
    help: 'Capex or opex (budget and approval).',
    placeholder: 'Enter capex or opex',
    required: 'Capex or opex is required for this type of job.',
  },
  rechargeToTenant: {
    label: 'Recharge to tenant',
    help: 'Recharge to tenant (budget and approval).',
    placeholder: 'Enter recharge to tenant',
    required: 'Recharge to tenant is required for this type of job.',
  },
  tenantReference: {
    label: 'Tenant reference',
    help: 'Tenant reference (budget and approval).',
    placeholder: 'Enter tenant reference',
    required: 'Tenant reference is required for this type of job.',
  },
  quoteRequiredFirst: {
    label: 'Quote required first',
    help: 'Quote required first (budget and approval).',
    placeholder: 'Enter quote required first',
    required: 'Quote required first is required for this type of job.',
  },
  previousWorkOrder: {
    label: 'Previous work order',
    help: 'Previous work order (previous work).',
    placeholder: 'Enter previous work order',
    required: 'Previous work order is required for this type of job.',
  },
  sameFaultBefore: {
    label: 'Same fault before',
    help: 'Same fault before (previous work).',
    placeholder: 'Enter same fault before',
    required: 'Same fault before is required for this type of job.',
  },
  previousContractor: {
    label: 'Previous contractor',
    help: 'Previous contractor (previous work).',
    placeholder: 'Enter previous contractor',
    required: 'Previous contractor is required for this type of job.',
  },
  previousFixNotes: {
    label: 'Previous fix notes',
    help: 'Previous fix notes (previous work).',
    placeholder: 'Enter previous fix notes',
    required: 'Previous fix notes is required for this type of job.',
  },
  repeatVisit: {
    label: 'Repeat visit',
    help: 'Repeat visit (previous work).',
    placeholder: 'Enter repeat visit',
    required: 'Repeat visit is required for this type of job.',
  },
  accessEquipment: {
    label: 'Access equipment',
    help: 'Access equipment (equipment needed).',
    placeholder: 'Enter access equipment',
    required: 'Access equipment is required for this type of job.',
  },
  scaffoldRequired: {
    label: 'Scaffold required',
    help: 'Scaffold required (equipment needed).',
    placeholder: 'Enter scaffold required',
    required: 'Scaffold required is required for this type of job.',
  },
  mewpRequired: {
    label: 'MEWP required',
    help: 'MEWP required (equipment needed).',
    placeholder: 'Enter mewp required',
    required: 'MEWP required is required for this type of job.',
  },
  specialistTools: {
    label: 'Specialist tools',
    help: 'Specialist tools (equipment needed).',
    placeholder: 'Enter specialist tools',
    required: 'Specialist tools is required for this type of job.',
  },
  sparesKnown: {
    label: 'Spares known',
    help: 'Spares known (equipment needed).',
    placeholder: 'Enter spares known',
    required: 'Spares known is required for this type of job.',
  },
  sparePartNumbers: {
    label: 'Spare part numbers',
    help: 'Spare part numbers (equipment needed).',
    placeholder: 'Enter spare part numbers',
    required: 'Spare part numbers is required for this type of job.',
  },
  refrigerantType: {
    label: 'Refrigerant type',
    help: 'Refrigerant type (environmental).',
    placeholder: 'Enter refrigerant type',
    required: 'Refrigerant type is required for this type of job.',
  },
  refrigerantQuantity: {
    label: 'Refrigerant quantity',
    help: 'Refrigerant quantity (environmental).',
    placeholder: 'Enter refrigerant quantity',
    required: 'Refrigerant quantity is required for this type of job.',
  },
  oilOrFuelPresent: {
    label: 'Oil or fuel present',
    help: 'Oil or fuel present (environmental).',
    placeholder: 'Enter oil or fuel present',
    required: 'Oil or fuel present is required for this type of job.',
  },
  drainageNearby: {
    label: 'Drainage nearby',
    help: 'Drainage nearby (environmental).',
    placeholder: 'Enter drainage nearby',
    required: 'Drainage nearby is required for this type of job.',
  },
  spillKitOnSite: {
    label: 'Spill kit on site',
    help: 'Spill kit on site (environmental).',
    placeholder: 'Enter spill kit on site',
    required: 'Spill kit on site is required for this type of job.',
  },
  networkOutage: {
    label: 'Network outage',
    help: 'Network outage (it and comms).',
    placeholder: 'Enter network outage',
    required: 'Network outage is required for this type of job.',
  },
  commsRoom: {
    label: 'Comms room',
    help: 'Comms room (it and comms).',
    placeholder: 'Enter comms room',
    required: 'Comms room is required for this type of job.',
  },
  upsAffected: {
    label: 'UPS affected',
    help: 'UPS affected (it and comms).',
    placeholder: 'Enter ups affected',
    required: 'UPS affected is required for this type of job.',
  },
  bmsAlarm: {
    label: 'BMS alarm',
    help: 'BMS alarm (it and comms).',
    placeholder: 'Enter bms alarm',
    required: 'BMS alarm is required for this type of job.',
  },
  bmsPointReference: {
    label: 'BMS point reference',
    help: 'BMS point reference (it and comms).',
    placeholder: 'Enter bms point reference',
    required: 'BMS point reference is required for this type of job.',
  },
  tenantName: {
    label: 'Tenant name',
    help: 'Tenant name (tenant details).',
    placeholder: 'Enter tenant name',
    required: 'Tenant name is required for this type of job.',
  },
  unitNumber: {
    label: 'Unit number',
    help: 'Unit number (tenant details).',
    placeholder: 'Enter unit number',
    required: 'Unit number is required for this type of job.',
  },
  tenantContact: {
    label: 'Tenant contact',
    help: 'Tenant contact (tenant details).',
    placeholder: 'Enter tenant contact',
    required: 'Tenant contact is required for this type of job.',
  },
  tenantContactPhone: {
    label: 'Tenant contact phone',
    help: 'Tenant contact phone (tenant details).',
    placeholder: 'Enter tenant contact phone',
    required: 'Tenant contact phone is required for this type of job.',
  },
  tenantNotified: {
    label: 'Tenant notified',
    help: 'Tenant notified (tenant details).',
    placeholder: 'Enter tenant notified',
    required: 'Tenant notified is required for this type of job.',
  },
  alarmCodeNeeded: {
    label: 'Alarm code needed',
    help: 'Alarm code needed (security).',
    placeholder: 'Enter alarm code needed',
    required: 'Alarm code needed is required for this type of job.',
  },
  cctvAffected: {
    label: 'CCTV affected',
    help: 'CCTV affected (security).',
    placeholder: 'Enter cctv affected',
    required: 'CCTV affected is required for this type of job.',
  },
  doorAccessAffected: {
    label: 'Door access affected',
    help: 'Door access affected (security).',
    placeholder: 'Enter door access affected',
    required: 'Door access affected is required for this type of job.',
  },
  keysToCollect: {
    label: 'Keys to collect',
    help: 'Keys to collect (security).',
    placeholder: 'Enter keys to collect',
    required: 'Keys to collect is required for this type of job.',
  },
  securityCompany: {
    label: 'Security company',
    help: 'Security company (security).',
    placeholder: 'Enter security company',
    required: 'Security company is required for this type of job.',
  },
  panelZone: {
    label: 'Panel zone',
    help: 'Panel zone (fire systems).',
    placeholder: 'Enter panel zone',
    required: 'Panel zone is required for this type of job.',
  },
  deviceAddress: {
    label: 'Device address',
    help: 'Device address (fire systems).',
    placeholder: 'Enter device address',
    required: 'Device address is required for this type of job.',
  },
  fireAlarmDisabled: {
    label: 'Fire alarm disabled',
    help: 'Fire alarm disabled (fire systems).',
    placeholder: 'Enter fire alarm disabled',
    required: 'Fire alarm disabled is required for this type of job.',
  },
  fireOfficerInformed: {
    label: 'Fire officer informed',
    help: 'Fire officer informed (fire systems).',
    placeholder: 'Enter fire officer informed',
    required: 'Fire officer informed is required for this type of job.',
  },
  sprinklerAffected: {
    label: 'Sprinkler affected',
    help: 'Sprinkler affected (fire systems).',
    placeholder: 'Enter sprinkler affected',
    required: 'Sprinkler affected is required for this type of job.',
  },
  legionellaRisk: {
    label: 'Legionella risk',
    help: 'Legionella risk (water hygiene).',
    placeholder: 'Enter legionella risk',
    required: 'Legionella risk is required for this type of job.',
  },
  outletType: {
    label: 'Outlet type',
    help: 'Outlet type (water hygiene).',
    placeholder: 'Enter outlet type',
    required: 'Outlet type is required for this type of job.',
  },
  temperatureReading: {
    label: 'Temperature reading',
    help: 'Temperature reading (water hygiene).',
    placeholder: 'Enter temperature reading',
    required: 'Temperature reading is required for this type of job.',
  },
  flushingRecord: {
    label: 'Flushing record',
    help: 'Flushing record (water hygiene).',
    placeholder: 'Enter flushing record',
    required: 'Flushing record is required for this type of job.',
  },
  waterTankReference: {
    label: 'Water tank reference',
    help: 'Water tank reference (water hygiene).',
    placeholder: 'Enter water tank reference',
    required: 'Water tank reference is required for this type of job.',
  },
  liftNumber: {
    label: 'Lift number',
    help: 'Lift number (lifts and escalators).',
    placeholder: 'Enter lift number',
    required: 'Lift number is required for this type of job.',
  },
  passengersTrapped: {
    label: 'Passengers trapped',
    help: 'Passengers trapped (lifts and escalators).',
    placeholder: 'Enter passengers trapped',
    required: 'Passengers trapped is required for this type of job.',
  },
  liftEngineerCalled: {
    label: 'Lift engineer called',
    help: 'Lift engineer called (lifts and escalators).',
    placeholder: 'Enter lift engineer called',
    required: 'Lift engineer called is required for this type of job.',
  },
  outOfServiceSign: {
    label: 'Out of service sign',
    help: 'Out of service sign (lifts and escalators).',
    placeholder: 'Enter out of service sign',
    required: 'Out of service sign is required for this type of job.',
  },
  insuranceInspectionDue: {
    label: 'Insurance inspection due',
    help: 'Insurance inspection due (lifts and escalators).',
    placeholder: 'Enter insurance inspection due',
    required: 'Insurance inspection due is required for this type of job.',
  },
  roofType: {
    label: 'Roof type',
    help: 'Roof type (roofing).',
    placeholder: 'Enter roof type',
    required: 'Roof type is required for this type of job.',
  },
  leakLocation: {
    label: 'Leak location',
    help: 'Leak location (roofing).',
    placeholder: 'Enter leak location',
    required: 'Leak location is required for this type of job.',
  },
  weatherDependent: {
    label: 'Weather dependent',
    help: 'Weather dependent (roofing).',
    placeholder: 'Enter weather dependent',
    required: 'Weather dependent is required for this type of job.',
  },
  gutterBlocked: {
    label: 'Gutter blocked',
    help: 'Gutter blocked (roofing).',
    placeholder: 'Enter gutter blocked',
    required: 'Gutter blocked is required for this type of job.',
  },
  roofAnchorPoints: {
    label: 'Roof anchor points',
    help: 'Roof anchor points (roofing).',
    placeholder: 'Enter roof anchor points',
    required: 'Roof anchor points is required for this type of job.',
  },
  externalArea: {
    label: 'External area',
    help: 'External area (grounds).',
    placeholder: 'Enter external area',
    required: 'External area is required for this type of job.',
  },
  tripHazard: {
    label: 'Trip hazard',
    help: 'Trip hazard (grounds).',
    placeholder: 'Enter trip hazard',
    required: 'Trip hazard is required for this type of job.',
  },
  barrierNeeded: {
    label: 'Barrier needed',
    help: 'Barrier needed (grounds).',
    placeholder: 'Enter barrier needed',
    required: 'Barrier needed is required for this type of job.',
  },
  grittingNeeded: {
    label: 'Gritting needed',
    help: 'Gritting needed (grounds).',
    placeholder: 'Enter gritting needed',
    required: 'Gritting needed is required for this type of job.',
  },
  deepCleanNeeded: {
    label: 'Deep clean needed',
    help: 'Deep clean needed (cleaning).',
    placeholder: 'Enter deep clean needed',
    required: 'Deep clean needed is required for this type of job.',
  },
  biohazard: {
    label: 'Biohazard',
    help: 'Biohazard (cleaning).',
    placeholder: 'Enter biohazard',
    required: 'Biohazard is required for this type of job.',
  },
  wasteRemoval: {
    label: 'Waste removal',
    help: 'Waste removal (cleaning).',
    placeholder: 'Enter waste removal',
    required: 'Waste removal is required for this type of job.',
  },
  specialistCleaning: {
    label: 'Specialist cleaning',
    help: 'Specialist cleaning (cleaning).',
    placeholder: 'Enter specialist cleaning',
    required: 'Specialist cleaning is required for this type of job.',
  },
  photo1Reference: {
    label: 'Photo 1 reference',
    help: 'Photo 1 reference (attachments).',
    placeholder: 'Enter photo 1 reference',
    required: 'Photo 1 reference is required for this type of job.',
  },
  photo2Reference: {
    label: 'Photo 2 reference',
    help: 'Photo 2 reference (attachments).',
    placeholder: 'Enter photo 2 reference',
    required: 'Photo 2 reference is required for this type of job.',
  },
  drawingReference: {
    label: 'Drawing reference',
    help: 'Drawing reference (attachments).',
    placeholder: 'Enter drawing reference',
    required: 'Drawing reference is required for this type of job.',
  },
  reportReference: {
    label: 'Report reference',
    help: 'Report reference (attachments).',
    placeholder: 'Enter report reference',
    required: 'Report reference is required for this type of job.',
  },
  pestType: {
    label: 'Pest type',
    help: 'Pest type (pest control).',
    placeholder: 'Enter pest type',
    required: 'Pest type is required for this type of job.',
  },
  sightingsLocation: {
    label: 'Sightings location',
    help: 'Sightings location (pest control).',
    placeholder: 'Enter sightings location',
    required: 'Sightings location is required for this type of job.',
  },
  foodAreaAffected: {
    label: 'Food area affected',
    help: 'Food area affected (pest control).',
    placeholder: 'Enter food area affected',
    required: 'Food area affected is required for this type of job.',
  },
  contractorVisitedBefore: {
    label: 'Contractor visited before',
    help: 'Contractor visited before (pest control).',
    placeholder: 'Enter contractor visited before',
    required: 'Contractor visited before is required for this type of job.',
  },
  baitStationsPresent: {
    label: 'Bait stations present',
    help: 'Bait stations present (pest control).',
    placeholder: 'Enter bait stations present',
    required: 'Bait stations present is required for this type of job.',
  },
  drainLocation: {
    label: 'Drain location',
    help: 'Drain location (drainage).',
    placeholder: 'Enter drain location',
    required: 'Drain location is required for this type of job.',
  },
  blockageVisible: {
    label: 'Blockage visible',
    help: 'Blockage visible (drainage).',
    placeholder: 'Enter blockage visible',
    required: 'Blockage visible is required for this type of job.',
  },
  sewagePresent: {
    label: 'Sewage present',
    help: 'Sewage present (drainage).',
    placeholder: 'Enter sewage present',
    required: 'Sewage present is required for this type of job.',
  },
  cctvSurveyNeeded: {
    label: 'CCTV survey needed',
    help: 'CCTV survey needed (drainage).',
    placeholder: 'Enter cctv survey needed',
    required: 'CCTV survey needed is required for this type of job.',
  },
  manholeReference: {
    label: 'Manhole reference',
    help: 'Manhole reference (drainage).',
    placeholder: 'Enter manhole reference',
    required: 'Manhole reference is required for this type of job.',
  },
  windowReference: {
    label: 'Window reference',
    help: 'Window reference (glazing).',
    placeholder: 'Enter window reference',
    required: 'Window reference is required for this type of job.',
  },
  glassType: {
    label: 'Glass type',
    help: 'Glass type (glazing).',
    placeholder: 'Enter glass type',
    required: 'Glass type is required for this type of job.',
  },
  paneSize: {
    label: 'Pane size',
    help: 'Pane size (glazing).',
    placeholder: 'Enter pane size',
    required: 'Pane size is required for this type of job.',
  },
  safetyFilmRequired: {
    label: 'Safety film required',
    help: 'Safety film required (glazing).',
    placeholder: 'Enter safety film required',
    required: 'Safety film required is required for this type of job.',
  },
  boardingUpNeeded: {
    label: 'Boarding up needed',
    help: 'Boarding up needed (glazing).',
    placeholder: 'Enter boarding up needed',
    required: 'Boarding up needed is required for this type of job.',
  },
  doorReference: {
    label: 'Door reference',
    help: 'Door reference (doors and locks).',
    placeholder: 'Enter door reference',
    required: 'Door reference is required for this type of job.',
  },
  lockType: {
    label: 'Lock type',
    help: 'Lock type (doors and locks).',
    placeholder: 'Enter lock type',
    required: 'Lock type is required for this type of job.',
  },
  masterKeySystem: {
    label: 'Master key system',
    help: 'Master key system (doors and locks).',
    placeholder: 'Enter master key system',
    required: 'Master key system is required for this type of job.',
  },
  fireDoor: {
    label: 'Fire door',
    help: 'Fire door (doors and locks).',
    placeholder: 'Enter fire door',
    required: 'Fire door is required for this type of job.',
  },
  automaticOpener: {
    label: 'Automatic opener',
    help: 'Automatic opener (doors and locks).',
    placeholder: 'Enter automatic opener',
    required: 'Automatic opener is required for this type of job.',
  },
  bayNumbers: {
    label: 'Bay numbers',
    help: 'Bay numbers (car park).',
    placeholder: 'Enter bay numbers',
    required: 'Bay numbers is required for this type of job.',
  },
  barrierAffected: {
    label: 'Barrier affected',
    help: 'Barrier affected (car park).',
    placeholder: 'Enter barrier affected',
    required: 'Barrier affected is required for this type of job.',
  },
  lightingAffected: {
    label: 'Lighting affected',
    help: 'Lighting affected (car park).',
    placeholder: 'Enter lighting affected',
    required: 'Lighting affected is required for this type of job.',
  },
  lineMarkingNeeded: {
    label: 'Line marking needed',
    help: 'Line marking needed (car park).',
    placeholder: 'Enter line marking needed',
    required: 'Line marking needed is required for this type of job.',
  },
  evChargerReference: {
    label: 'EV charger reference',
    help: 'EV charger reference (car park).',
    placeholder: 'Enter ev charger reference',
    required: 'EV charger reference is required for this type of job.',
  },
  applianceType: {
    label: 'Appliance type',
    help: 'Appliance type (catering equipment).',
    placeholder: 'Enter appliance type',
    required: 'Appliance type is required for this type of job.',
  },
  gasOrElectric: {
    label: 'Gas or electric',
    help: 'Gas or electric (catering equipment).',
    placeholder: 'Enter gas or electric',
    required: 'Gas or electric is required for this type of job.',
  },
  gasSafeEngineerNeeded: {
    label: 'Gas safe engineer needed',
    help: 'Gas safe engineer needed (catering equipment).',
    placeholder: 'Enter gas safe engineer needed',
    required: 'Gas safe engineer needed is required for this type of job.',
  },
  foodSafetyRisk: {
    label: 'Food safety risk',
    help: 'Food safety risk (catering equipment).',
    placeholder: 'Enter food safety risk',
    required: 'Food safety risk is required for this type of job.',
  },
  extractionAffected: {
    label: 'Extraction affected',
    help: 'Extraction affected (catering equipment).',
    placeholder: 'Enter extraction affected',
    required: 'Extraction affected is required for this type of job.',
  },
  signLocation: {
    label: 'Sign location',
    help: 'Sign location (signage).',
    placeholder: 'Enter sign location',
    required: 'Sign location is required for this type of job.',
  },
  signType: {
    label: 'Sign type',
    help: 'Sign type (signage).',
    placeholder: 'Enter sign type',
    required: 'Sign type is required for this type of job.',
  },
  illuminated: {
    label: 'Illuminated',
    help: 'Illuminated (signage).',
    placeholder: 'Enter illuminated',
    required: 'Illuminated is required for this type of job.',
  },
  brandApprovalNeeded: {
    label: 'Brand approval needed',
    help: 'Brand approval needed (signage).',
    placeholder: 'Enter brand approval needed',
    required: 'Brand approval needed is required for this type of job.',
  },
  planningConsentReference: {
    label: 'Planning consent reference',
    help: 'Planning consent reference (signage).',
    placeholder: 'Enter planning consent reference',
    required: 'Planning consent reference is required for this type of job.',
  },
  accessibleRouteAffected: {
    label: 'Accessible route affected',
    help: 'Accessible route affected (accessibility).',
    placeholder: 'Enter accessible route affected',
    required: 'Accessible route affected is required for this type of job.',
  },
  hearingLoopAffected: {
    label: 'Hearing loop affected',
    help: 'Hearing loop affected (accessibility).',
    placeholder: 'Enter hearing loop affected',
    required: 'Hearing loop affected is required for this type of job.',
  },
  accessibleToiletAffected: {
    label: 'Accessible toilet affected',
    help: 'Accessible toilet affected (accessibility).',
    placeholder: 'Enter accessible toilet affected',
    required: 'Accessible toilet affected is required for this type of job.',
  },
  temporaryAlternativeProvided: {
    label: 'Temporary alternative provided',
    help: 'Temporary alternative provided (accessibility).',
    placeholder: 'Enter temporary alternative provided',
    required: 'Temporary alternative provided is required for this type of job.',
  },
  itemType: {
    label: 'Item type',
    help: 'Item type (furniture).',
    placeholder: 'Enter item type',
    required: 'Item type is required for this type of job.',
  },
  quantityAffected: {
    label: 'Quantity affected',
    help: 'Quantity affected (furniture).',
    placeholder: 'Enter quantity affected',
    required: 'Quantity affected is required for this type of job.',
  },
  assetLabels: {
    label: 'Asset labels',
    help: 'Asset labels (furniture).',
    placeholder: 'Enter asset labels',
    required: 'Asset labels is required for this type of job.',
  },
  disposalNeeded: {
    label: 'Disposal needed',
    help: 'Disposal needed (furniture).',
    placeholder: 'Enter disposal needed',
    required: 'Disposal needed is required for this type of job.',
  },
  replacementBudgetCode: {
    label: 'Replacement budget code',
    help: 'Replacement budget code (furniture).',
    placeholder: 'Enter replacement budget code',
    required: 'Replacement budget code is required for this type of job.',
  },
  roomList: {
    label: 'Room list',
    help: 'Room list (decoration).',
    placeholder: 'Enter room list',
    required: 'Room list is required for this type of job.',
  },
  paintColourCode: {
    label: 'Paint colour code',
    help: 'Paint colour code (decoration).',
    placeholder: 'Enter paint colour code',
    required: 'Paint colour code is required for this type of job.',
  },
  surfaceType: {
    label: 'Surface type',
    help: 'Surface type (decoration).',
    placeholder: 'Enter surface type',
    required: 'Surface type is required for this type of job.',
  },
  outOfHoursOnly: {
    label: 'Out of hours only',
    help: 'Out of hours only (decoration).',
    placeholder: 'Enter out of hours only',
    required: 'Out of hours only is required for this type of job.',
  },
  furnitureToMove: {
    label: 'Furniture to move',
    help: 'Furniture to move (decoration).',
    placeholder: 'Enter furniture to move',
    required: 'Furniture to move is required for this type of job.',
  },
  floorType: {
    label: 'Floor type',
    help: 'Floor type (flooring).',
    placeholder: 'Enter floor type',
    required: 'Floor type is required for this type of job.',
  },
  areaInSquareMetres: {
    label: 'Area in square metres',
    help: 'Area in square metres (flooring).',
    placeholder: 'Enter area in square metres',
    required: 'Area in square metres is required for this type of job.',
  },
  tripHazardPresent: {
    label: 'Trip hazard present',
    help: 'Trip hazard present (flooring).',
    placeholder: 'Enter trip hazard present',
    required: 'Trip hazard present is required for this type of job.',
  },
  moistureReading: {
    label: 'Moisture reading',
    help: 'Moisture reading (flooring).',
    placeholder: 'Enter moisture reading',
    required: 'Moisture reading is required for this type of job.',
  },
  adhesiveType: {
    label: 'Adhesive type',
    help: 'Adhesive type (flooring).',
    placeholder: 'Enter adhesive type',
    required: 'Adhesive type is required for this type of job.',
  },
  generatorReference: {
    label: 'Generator reference',
    help: 'Generator reference (generators).',
    placeholder: 'Enter generator reference',
    required: 'Generator reference is required for this type of job.',
  },
  fuelLevel: {
    label: 'Fuel level',
    help: 'Fuel level (generators).',
    placeholder: 'Enter fuel level',
    required: 'Fuel level is required for this type of job.',
  },
  lastLoadTestDate: {
    label: 'Last load test date',
    help: 'Last load test date (generators).',
    placeholder: 'Enter last load test date',
    required: 'Last load test date is required for this type of job.',
  },
  autoStartFailed: {
    label: 'Auto start failed',
    help: 'Auto start failed (generators).',
    placeholder: 'Enter auto start failed',
    required: 'Auto start failed is required for this type of job.',
  },
  fuelDeliveryNeeded: {
    label: 'Fuel delivery needed',
    help: 'Fuel delivery needed (generators).',
    placeholder: 'Enter fuel delivery needed',
    required: 'Fuel delivery needed is required for this type of job.',
  },
  inverterReference: {
    label: 'Inverter reference',
    help: 'Inverter reference (solar and ev).',
    placeholder: 'Enter inverter reference',
    required: 'Inverter reference is required for this type of job.',
  },
  panelCount: {
    label: 'Panel count',
    help: 'Panel count (solar and ev).',
    placeholder: 'Enter panel count',
    required: 'Panel count is required for this type of job.',
  },
  outputDropPercent: {
    label: 'Output drop percent',
    help: 'Output drop percent (solar and ev).',
    placeholder: 'Enter output drop percent',
    required: 'Output drop percent is required for this type of job.',
  },
  chargerFaultCode: {
    label: 'Charger fault code',
    help: 'Charger fault code (solar and ev).',
    placeholder: 'Enter charger fault code',
    required: 'Charger fault code is required for this type of job.',
  },
  networkOperatorReference: {
    label: 'Network operator reference',
    help: 'Network operator reference (solar and ev).',
    placeholder: 'Enter network operator reference',
    required: 'Network operator reference is required for this type of job.',
  },
  wasteStream: {
    label: 'Waste stream',
    help: 'Waste stream (waste).',
    placeholder: 'Enter waste stream',
    required: 'Waste stream is required for this type of job.',
  },
  binSize: {
    label: 'Bin size',
    help: 'Bin size (waste).',
    placeholder: 'Enter bin size',
    required: 'Bin size is required for this type of job.',
  },
  collectionMissed: {
    label: 'Collection missed',
    help: 'Collection missed (waste).',
    placeholder: 'Enter collection missed',
    required: 'Collection missed is required for this type of job.',
  },
  hazardousWaste: {
    label: 'Hazardous waste',
    help: 'Hazardous waste (waste).',
    placeholder: 'Enter hazardous waste',
    required: 'Hazardous waste is required for this type of job.',
  },
  consignmentNoteNumber: {
    label: 'Consignment note number',
    help: 'Consignment note number (waste).',
    placeholder: 'Enter consignment note number',
    required: 'Consignment note number is required for this type of job.',
  },
  landlordName: {
    label: 'Landlord name',
    help: 'Landlord name (landlord).',
    placeholder: 'Enter landlord name',
    required: 'Landlord name is required for this type of job.',
  },
  landlordContact: {
    label: 'Landlord contact',
    help: 'Landlord contact (landlord).',
    placeholder: 'Enter landlord contact',
    required: 'Landlord contact is required for this type of job.',
  },
  landlordContactEmail: {
    label: 'Landlord contact email',
    help: 'Landlord contact email (landlord).',
    placeholder: 'Enter landlord contact email',
    required: 'Landlord contact email is required for this type of job.',
  },
  serviceChargeItem: {
    label: 'Service charge item',
    help: 'Service charge item (landlord).',
    placeholder: 'Enter service charge item',
    required: 'Service charge item is required for this type of job.',
  },
  leaseEndDate: {
    label: 'Lease end date',
    help: 'Lease end date (landlord).',
    placeholder: 'Enter lease end date',
    required: 'Lease end date is required for this type of job.',
  },
  insurerName: {
    label: 'Insurer name',
    help: 'Insurer name (insurance).',
    placeholder: 'Enter insurer name',
    required: 'Insurer name is required for this type of job.',
  },
  policyNumber: {
    label: 'Policy number',
    help: 'Policy number (insurance).',
    placeholder: 'Enter policy number',
    required: 'Policy number is required for this type of job.',
  },
  claimReference: {
    label: 'Claim reference',
    help: 'Claim reference (insurance).',
    placeholder: 'Enter claim reference',
    required: 'Claim reference is required for this type of job.',
  },
  lossAdjusterContact: {
    label: 'Loss adjuster contact',
    help: 'Loss adjuster contact (insurance).',
    placeholder: 'Enter loss adjuster contact',
    required: 'Loss adjuster contact is required for this type of job.',
  },
  excessAmount: {
    label: 'Excess amount',
    help: 'Excess amount (insurance).',
    placeholder: 'Enter excess amount',
    required: 'Excess amount is required for this type of job.',
  },
  preferredContractor: {
    label: 'Preferred contractor',
    help: 'Preferred contractor (contractor preferences).',
    placeholder: 'Enter preferred contractor',
    required: 'Preferred contractor is required for this type of job.',
  },
  excludedContractor: {
    label: 'Excluded contractor',
    help: 'Excluded contractor (contractor preferences).',
    placeholder: 'Enter excluded contractor',
    required: 'Excluded contractor is required for this type of job.',
  },
  frameworkLot: {
    label: 'Framework lot',
    help: 'Framework lot (contractor preferences).',
    placeholder: 'Enter framework lot',
    required: 'Framework lot is required for this type of job.',
  },
  localSupplierPreferred: {
    label: 'Local supplier preferred',
    help: 'Local supplier preferred (contractor preferences).',
    placeholder: 'Enter local supplier preferred',
    required: 'Local supplier preferred is required for this type of job.',
  },
  quoteCountRequired: {
    label: 'Quote count required',
    help: 'Quote count required (contractor preferences).',
    placeholder: 'Enter quote count required',
    required: 'Quote count required is required for this type of job.',
  },
  notifyOccupants: {
    label: 'Notify occupants',
    help: 'Notify occupants (communications).',
    placeholder: 'Enter notify occupants',
    required: 'Notify occupants is required for this type of job.',
  },
  noticeText: {
    label: 'Notice text',
    help: 'Notice text (communications).',
    placeholder: 'Enter notice text',
    required: 'Notice text is required for this type of job.',
  },
  signageNeededForWorks: {
    label: 'Signage needed for works',
    help: 'Signage needed for works (communications).',
    placeholder: 'Enter signage needed for works',
    required: 'Signage needed for works is required for this type of job.',
  },
  pressEnquiriesExpected: {
    label: 'Press enquiries expected',
    help: 'Press enquiries expected (communications).',
    placeholder: 'Enter press enquiries expected',
    required: 'Press enquiries expected is required for this type of job.',
  },
  internalCommsContact: {
    label: 'Internal comms contact',
    help: 'Internal comms contact (communications).',
    placeholder: 'Enter internal comms contact',
    required: 'Internal comms contact is required for this type of job.',
  },
  projectCode: {
    label: 'Project code',
    help: 'Project code (project link).',
    placeholder: 'Enter project code',
    required: 'Project code is required for this type of job.',
  },
  capitalProgramme: {
    label: 'Capital programme',
    help: 'Capital programme (project link).',
    placeholder: 'Enter capital programme',
    required: 'Capital programme is required for this type of job.',
  },
  projectManager: {
    label: 'Project manager',
    help: 'Project manager (project link).',
    placeholder: 'Enter project manager',
    required: 'Project manager is required for this type of job.',
  },
  designReference: {
    label: 'Design reference',
    help: 'Design reference (project link).',
    placeholder: 'Enter design reference',
    required: 'Design reference is required for this type of job.',
  },
  phase: {
    label: 'Phase',
    help: 'Phase (project link).',
    placeholder: 'Enter phase',
    required: 'Phase is required for this type of job.',
  },
  energySavingOpportunity: {
    label: 'Energy saving opportunity',
    help: 'Energy saving opportunity (sustainability).',
    placeholder: 'Enter energy saving opportunity',
    required: 'Energy saving opportunity is required for this type of job.',
  },
  carbonReportingCategory: {
    label: 'Carbon reporting category',
    help: 'Carbon reporting category (sustainability).',
    placeholder: 'Enter carbon reporting category',
    required: 'Carbon reporting category is required for this type of job.',
  },
  recycledMaterialsRequested: {
    label: 'Recycled materials requested',
    help: 'Recycled materials requested (sustainability).',
    placeholder: 'Enter recycled materials requested',
    required: 'Recycled materials requested is required for this type of job.',
  },
  breeamCreditReference: {
    label: 'BREEAM credit reference',
    help: 'BREEAM credit reference (sustainability).',
    placeholder: 'Enter breeam credit reference',
    required: 'BREEAM credit reference is required for this type of job.',
  },
  outOfHoursContact: {
    label: 'Out of hours contact',
    help: 'Out of hours contact (out of hours).',
    placeholder: 'Enter out of hours contact',
    required: 'Out of hours contact is required for this type of job.',
  },
  outOfHoursPhone: {
    label: 'Out of hours phone',
    help: 'Out of hours phone (out of hours).',
    placeholder: 'Enter out of hours phone',
    required: 'Out of hours phone is required for this type of job.',
  },
  alarmResponseCompany: {
    label: 'Alarm response company',
    help: 'Alarm response company (out of hours).',
    placeholder: 'Enter alarm response company',
    required: 'Alarm response company is required for this type of job.',
  },
  keyholdingCompany: {
    label: 'Keyholding company',
    help: 'Keyholding company (out of hours).',
    placeholder: 'Enter keyholding company',
    required: 'Keyholding company is required for this type of job.',
  },
  siteLockUpTime: {
    label: 'Site lock-up time',
    help: 'Site lock-up time (out of hours).',
    placeholder: 'Enter site lock-up time',
    required: 'Site lock-up time is required for this type of job.',
  },
  labRoomNumber: {
    label: 'Lab room number',
    help: 'Lab room number (laboratory).',
    placeholder: 'Enter lab room number',
    required: 'Lab room number is required for this type of job.',
  },
  fumeCupboardReference: {
    label: 'Fume cupboard reference',
    help: 'Fume cupboard reference (laboratory).',
    placeholder: 'Enter fume cupboard reference',
    required: 'Fume cupboard reference is required for this type of job.',
  },
  containmentLevel: {
    label: 'Containment level',
    help: 'Containment level (laboratory).',
    placeholder: 'Enter containment level',
    required: 'Containment level is required for this type of job.',
  },
  chemicalsPresent: {
    label: 'Chemicals present',
    help: 'Chemicals present (laboratory).',
    placeholder: 'Enter chemicals present',
    required: 'Chemicals present is required for this type of job.',
  },
  decontaminationCertificate: {
    label: 'Decontamination certificate',
    help: 'Decontamination certificate (laboratory).',
    placeholder: 'Enter decontamination certificate',
    required: 'Decontamination certificate is required for this type of job.',
  },
  cleanRoomGrade: {
    label: 'Clean room grade',
    help: 'Clean room grade (clean rooms).',
    placeholder: 'Enter clean room grade',
    required: 'Clean room grade is required for this type of job.',
  },
  pressureReading: {
    label: 'Pressure reading',
    help: 'Pressure reading (clean rooms).',
    placeholder: 'Enter pressure reading',
    required: 'Pressure reading is required for this type of job.',
  },
  particleCount: {
    label: 'Particle count',
    help: 'Particle count (clean rooms).',
    placeholder: 'Enter particle count',
    required: 'Particle count is required for this type of job.',
  },
  gowningRequired: {
    label: 'Gowning required',
    help: 'Gowning required (clean rooms).',
    placeholder: 'Enter gowning required',
    required: 'Gowning required is required for this type of job.',
  },
  validationImpact: {
    label: 'Validation impact',
    help: 'Validation impact (clean rooms).',
    placeholder: 'Enter validation impact',
    required: 'Validation impact is required for this type of job.',
  },
  rackReference: {
    label: 'Rack reference',
    help: 'Rack reference (data centre).',
    placeholder: 'Enter rack reference',
    required: 'Rack reference is required for this type of job.',
  },
  hall: {
    label: 'Hall',
    help: 'Hall (data centre).',
    placeholder: 'Enter hall',
    required: 'Hall is required for this type of job.',
  },
  coolingUnitReference: {
    label: 'Cooling unit reference',
    help: 'Cooling unit reference (data centre).',
    placeholder: 'Enter cooling unit reference',
    required: 'Cooling unit reference is required for this type of job.',
  },
  changeTicketNumber: {
    label: 'Change ticket number',
    help: 'Change ticket number (data centre).',
    placeholder: 'Enter change ticket number',
    required: 'Change ticket number is required for this type of job.',
  },
  roomReference: {
    label: 'Room reference',
    help: 'Room reference (kitchens and showers).',
    placeholder: 'Enter room reference',
    required: 'Room reference is required for this type of job.',
  },
  lastFlushDate: {
    label: 'Last flush date',
    help: 'Last flush date (kitchens and showers).',
    placeholder: 'Enter last flush date',
    required: 'Last flush date is required for this type of job.',
  },
  showerHeadDescaled: {
    label: 'Shower head descaled',
    help: 'Shower head descaled (kitchens and showers).',
    placeholder: 'Enter shower head descaled',
    required: 'Shower head descaled is required for this type of job.',
  },
  gasType: {
    label: 'Gas type',
    help: 'Gas type (medical gases).',
    placeholder: 'Enter gas type',
    required: 'Gas type is required for this type of job.',
  },
  outletReference: {
    label: 'Outlet reference',
    help: 'Outlet reference (medical gases).',
    placeholder: 'Enter outlet reference',
    required: 'Outlet reference is required for this type of job.',
  },
  alarmPanelReference: {
    label: 'Alarm panel reference',
    help: 'Alarm panel reference (medical gases).',
    placeholder: 'Enter alarm panel reference',
    required: 'Alarm panel reference is required for this type of job.',
  },
  authorisedPerson: {
    label: 'Authorised person',
    help: 'Authorised person (medical gases).',
    placeholder: 'Enter authorised person',
    required: 'Authorised person is required for this type of job.',
  },
  clinicalAreaAffected: {
    label: 'Clinical area affected',
    help: 'Clinical area affected (medical gases).',
    placeholder: 'Enter clinical area affected',
    required: 'Clinical area affected is required for this type of job.',
  },
  poolReference: {
    label: 'Pool reference',
    help: 'Pool reference (swimming pool).',
    placeholder: 'Enter pool reference',
    required: 'Pool reference is required for this type of job.',
  },
  chlorineReading: {
    label: 'Chlorine reading',
    help: 'Chlorine reading (swimming pool).',
    placeholder: 'Enter chlorine reading',
    required: 'Chlorine reading is required for this type of job.',
  },
  phReading: {
    label: 'pH reading',
    help: 'pH reading (swimming pool).',
    placeholder: 'Enter ph reading',
    required: 'pH reading is required for this type of job.',
  },
  plantRoomAccess: {
    label: 'Plant room access',
    help: 'Plant room access (swimming pool).',
    placeholder: 'Enter plant room access',
    required: 'Plant room access is required for this type of job.',
  },
  poolClosed: {
    label: 'Pool closed',
    help: 'Pool closed (swimming pool).',
    placeholder: 'Enter pool closed',
    required: 'Pool closed is required for this type of job.',
  },
  routesAffected: {
    label: 'Routes affected',
    help: 'Routes affected (snow and ice).',
    placeholder: 'Enter routes affected',
    required: 'Routes affected is required for this type of job.',
  },
  gritBinLocation: {
    label: 'Grit bin location',
    help: 'Grit bin location (snow and ice).',
    placeholder: 'Enter grit bin location',
    required: 'Grit bin location is required for this type of job.',
  },
  saltLevel: {
    label: 'Salt level',
    help: 'Salt level (snow and ice).',
    placeholder: 'Enter salt level',
    required: 'Salt level is required for this type of job.',
  },
  contractorCalled: {
    label: 'Contractor called',
    help: 'Contractor called (snow and ice).',
    placeholder: 'Enter contractor called',
    required: 'Contractor called is required for this type of job.',
  },
  areaClosed: {
    label: 'Area closed',
    help: 'Area closed (snow and ice).',
    placeholder: 'Enter area closed',
    required: 'Area closed is required for this type of job.',
  },
  surveyReference: {
    label: 'Survey reference',
    help: 'Survey reference (asbestos).',
    placeholder: 'Enter survey reference',
    required: 'Survey reference is required for this type of job.',
  },
  materialType: {
    label: 'Material type',
    help: 'Material type (asbestos).',
    placeholder: 'Enter material type',
    required: 'Material type is required for this type of job.',
  },
  licensedContractorNeeded: {
    label: 'Licensed contractor needed',
    help: 'Licensed contractor needed (asbestos).',
    placeholder: 'Enter licensed contractor needed',
    required: 'Licensed contractor needed is required for this type of job.',
  },
  airTestReference: {
    label: 'Air test reference',
    help: 'Air test reference (asbestos).',
    placeholder: 'Enter air test reference',
    required: 'Air test reference is required for this type of job.',
  },
  meterReference: {
    label: 'Meter reference',
    help: 'Meter reference (gas).',
    placeholder: 'Enter meter reference',
    required: 'Meter reference is required for this type of job.',
  },
  smellOfGas: {
    label: 'Smell of gas',
    help: 'Smell of gas (gas).',
    placeholder: 'Enter smell of gas',
    required: 'Smell of gas is required for this type of job.',
  },
  supplyIsolated: {
    label: 'Supply isolated',
    help: 'Supply isolated (gas).',
    placeholder: 'Enter supply isolated',
    required: 'Supply isolated is required for this type of job.',
  },
  emergencyGasNumberCalled: {
    label: 'Emergency gas number called',
    help: 'Emergency gas number called (gas).',
    placeholder: 'Enter emergency gas number called',
    required: 'Emergency gas number called is required for this type of job.',
  },
  applianceCondemned: {
    label: 'Appliance condemned',
    help: 'Appliance condemned (gas).',
    placeholder: 'Enter appliance condemned',
    required: 'Appliance condemned is required for this type of job.',
  },
  airHandlingUnitReference: {
    label: 'Air handling unit reference',
    help: 'Air handling unit reference (ventilation).',
    placeholder: 'Enter air handling unit reference',
    required: 'Air handling unit reference is required for this type of job.',
  },
  filterChangeDue: {
    label: 'Filter change due',
    help: 'Filter change due (ventilation).',
    placeholder: 'Enter filter change due',
    required: 'Filter change due is required for this type of job.',
  },
  ductCleaningNeeded: {
    label: 'Duct cleaning needed',
    help: 'Duct cleaning needed (ventilation).',
    placeholder: 'Enter duct cleaning needed',
    required: 'Duct cleaning needed is required for this type of job.',
  },
  airFlowReading: {
    label: 'Air flow reading',
    help: 'Air flow reading (ventilation).',
    placeholder: 'Enter air flow reading',
    required: 'Air flow reading is required for this type of job.',
  },
  damperReference: {
    label: 'Damper reference',
    help: 'Damper reference (ventilation).',
    placeholder: 'Enter damper reference',
    required: 'Damper reference is required for this type of job.',
  },
  chillerReference: {
    label: 'Chiller reference',
    help: 'Chiller reference (chillers).',
    placeholder: 'Enter chiller reference',
    required: 'Chiller reference is required for this type of job.',
  },
  leakDetected: {
    label: 'Leak detected',
    help: 'Leak detected (chillers).',
    placeholder: 'Enter leak detected',
    required: 'Leak detected is required for this type of job.',
  },
  fGasLogReference: {
    label: 'F-gas log reference',
    help: 'F-gas log reference (chillers).',
    placeholder: 'Enter f-gas log reference',
    required: 'F-gas log reference is required for this type of job.',
  },
  kilogramsRecovered: {
    label: 'Kilograms recovered',
    help: 'Kilograms recovered (chillers).',
    placeholder: 'Enter kilograms recovered',
    required: 'Kilograms recovered is required for this type of job.',
  },
  bmsOutstation: {
    label: 'BMS outstation',
    help: 'BMS outstation (bms).',
    placeholder: 'Enter bms outstation',
    required: 'BMS outstation is required for this type of job.',
  },
  pointName: {
    label: 'Point name',
    help: 'Point name (bms).',
    placeholder: 'Enter point name',
    required: 'Point name is required for this type of job.',
  },
  alarmText: {
    label: 'Alarm text',
    help: 'Alarm text (bms).',
    placeholder: 'Enter alarm text',
    required: 'Alarm text is required for this type of job.',
  },
  overrideInPlace: {
    label: 'Override in place',
    help: 'Override in place (bms).',
    placeholder: 'Enter override in place',
    required: 'Override in place is required for this type of job.',
  },
  controlsContractor: {
    label: 'Controls contractor',
    help: 'Controls contractor (bms).',
    placeholder: 'Enter controls contractor',
    required: 'Controls contractor is required for this type of job.',
  },
  valveSetReference: {
    label: 'Valve set reference',
    help: 'Valve set reference (sprinklers).',
    placeholder: 'Enter valve set reference',
    required: 'Valve set reference is required for this type of job.',
  },
  zone: {
    label: 'Zone',
    help: 'Zone (sprinklers).',
    placeholder: 'Enter zone',
    required: 'Zone is required for this type of job.',
  },
  pumpTestDate: {
    label: 'Pump test date',
    help: 'Pump test date (sprinklers).',
    placeholder: 'Enter pump test date',
    required: 'Pump test date is required for this type of job.',
  },
  insurerNotifiedOfImpairment: {
    label: 'Insurer notified of impairment',
    help: 'Insurer notified of impairment (sprinklers).',
    placeholder: 'Enter insurer notified of impairment',
    required: 'Insurer notified of impairment is required for this type of job.',
  },
  fireWatchInPlace: {
    label: 'Fire watch in place',
    help: 'Fire watch in place (sprinklers).',
    placeholder: 'Enter fire watch in place',
    required: 'Fire watch in place is required for this type of job.',
  },
  fittingReference: {
    label: 'Fitting reference',
    help: 'Fitting reference (emergency lighting).',
    placeholder: 'Enter fitting reference',
    required: 'Fitting reference is required for this type of job.',
  },
  durationTestDate: {
    label: 'Duration test date',
    help: 'Duration test date (emergency lighting).',
    placeholder: 'Enter duration test date',
    required: 'Duration test date is required for this type of job.',
  },
  batteryReplacementNeeded: {
    label: 'Battery replacement needed',
    help: 'Battery replacement needed (emergency lighting).',
    placeholder: 'Enter battery replacement needed',
    required: 'Battery replacement needed is required for this type of job.',
  },
  logBookUpdated: {
    label: 'Log book updated',
    help: 'Log book updated (emergency lighting).',
    placeholder: 'Enter log book updated',
    required: 'Log book updated is required for this type of job.',
  },
  testPointReference: {
    label: 'Test point reference',
    help: 'Test point reference (lightning protection).',
    placeholder: 'Enter test point reference',
    required: 'Test point reference is required for this type of job.',
  },
  resistanceReading: {
    label: 'Resistance reading',
    help: 'Resistance reading (lightning protection).',
    placeholder: 'Enter resistance reading',
    required: 'Resistance reading is required for this type of job.',
  },
  downConductorDamaged: {
    label: 'Down conductor damaged',
    help: 'Down conductor damaged (lightning protection).',
    placeholder: 'Enter down conductor damaged',
    required: 'Down conductor damaged is required for this type of job.',
  },
  lastInspectionDate: {
    label: 'Last inspection date',
    help: 'Last inspection date (lightning protection).',
    placeholder: 'Enter last inspection date',
    required: 'Last inspection date is required for this type of job.',
  },
  anchorReference: {
    label: 'Anchor reference',
    help: 'Anchor reference (fall arrest).',
    placeholder: 'Enter anchor reference',
    required: 'Anchor reference is required for this type of job.',
  },
  certificateExpiry: {
    label: 'Certificate expiry',
    help: 'Certificate expiry (fall arrest).',
    placeholder: 'Enter certificate expiry',
    required: 'Certificate expiry is required for this type of job.',
  },
  harnessProvided: {
    label: 'Harness provided',
    help: 'Harness provided (fall arrest).',
    placeholder: 'Enter harness provided',
    required: 'Harness provided is required for this type of job.',
  },
  rescuePlanReference: {
    label: 'Rescue plan reference',
    help: 'Rescue plan reference (fall arrest).',
    placeholder: 'Enter rescue plan reference',
    required: 'Rescue plan reference is required for this type of job.',
  },
  requesterConfirmsDetails: {
    label: 'Requester confirms details',
    help: 'Requester confirms details (sign-off).',
    placeholder: 'Enter requester confirms details',
    required: 'Requester confirms details is required for this type of job.',
  },
  managerInformed: {
    label: 'Manager informed',
    help: 'Manager informed (sign-off).',
    placeholder: 'Enter manager informed',
    required: 'Manager informed is required for this type of job.',
  },
  additionalNotes: {
    label: 'Additional notes',
    help: 'Additional notes (sign-off).',
    placeholder: 'Enter additional notes',
    required: 'Additional notes is required for this type of job.',
  },
};

export interface ColumnText {
  header: string;
  tooltip: string;
}

export const ADMIN_TEXT: Record<string, { title: string; subtitle: string; columns: Record<string, ColumnText> }> = {
  'customers': {
    title: 'Customers',
    subtitle: 'Reference data',
    columns: {
      name: {
        header: 'Name',
        tooltip: 'Name as held in the master record.',
      },
      accountCode: {
        header: 'Account code',
        tooltip: 'Account code as held in the master record.',
      },
      region: {
        header: 'Region',
        tooltip: 'Region as held in the master record.',
      },
      billingEmail: {
        header: 'Billing e-mail',
        tooltip: 'Billing e-mail as held in the master record.',
      },
      phone: {
        header: 'Phone',
        tooltip: 'Phone as held in the master record.',
      },
      vatNumber: {
        header: 'VAT number',
        tooltip: 'VAT number as held in the master record.',
      },
      paymentTermsDays: {
        header: 'Payment terms (days)',
        tooltip: 'Payment terms (days) as held in the master record.',
      },
      creditLimit: {
        header: 'Credit limit',
        tooltip: 'Credit limit as held in the master record.',
      },
      accountManager: {
        header: 'Account manager',
        tooltip: 'Account manager as held in the master record.',
      },
      status: {
        header: 'Status',
        tooltip: 'Status as held in the master record.',
      },
    },
  },
  'sites': {
    title: 'Sites',
    subtitle: 'Reference data',
    columns: {
      name: {
        header: 'Name',
        tooltip: 'Name as held in the master record.',
      },
      city: {
        header: 'City',
        tooltip: 'City as held in the master record.',
      },
      postcode: {
        header: 'Postcode',
        tooltip: 'Postcode as held in the master record.',
      },
      siteManager: {
        header: 'Site manager',
        tooltip: 'Site manager as held in the master record.',
      },
      addressLine1: {
        header: 'Address line 1',
        tooltip: 'Address line 1 as held in the master record.',
      },
      addressLine2: {
        header: 'Address line 2',
        tooltip: 'Address line 2 as held in the master record.',
      },
      region: {
        header: 'Region',
        tooltip: 'Region as held in the master record.',
      },
      customerAccount: {
        header: 'Customer account',
        tooltip: 'Customer account as held in the master record.',
      },
      accessNotes: {
        header: 'Access notes',
        tooltip: 'Access notes as held in the master record.',
      },
      openingHours: {
        header: 'Opening hours',
        tooltip: 'Opening hours as held in the master record.',
      },
      floorArea: {
        header: 'Floor area (m²)',
        tooltip: 'Floor area (m²) as held in the master record.',
      },
    },
  },
  'assets': {
    title: 'Assets',
    subtitle: 'Reference data',
    columns: {
      assetTag: {
        header: 'Asset tag',
        tooltip: 'Asset tag as held in the master record.',
      },
      category: {
        header: 'Category',
        tooltip: 'Category as held in the master record.',
      },
      manufacturer: {
        header: 'Manufacturer',
        tooltip: 'Manufacturer as held in the master record.',
      },
      model: {
        header: 'Model',
        tooltip: 'Model as held in the master record.',
      },
      status: {
        header: 'Status',
        tooltip: 'Status as held in the master record.',
      },
      serialNumber: {
        header: 'Serial number',
        tooltip: 'Serial number as held in the master record.',
      },
      siteName: {
        header: 'Site',
        tooltip: 'Site as held in the master record.',
      },
      installedOn: {
        header: 'Installed on',
        tooltip: 'Installed on as held in the master record.',
      },
      warrantyUntil: {
        header: 'Warranty until',
        tooltip: 'Warranty until as held in the master record.',
      },
      lastServiceOn: {
        header: 'Last service',
        tooltip: 'Last service as held in the master record.',
      },
      criticality: {
        header: 'Criticality',
        tooltip: 'Criticality as held in the master record.',
      },
    },
  },
  'technicians': {
    title: 'Technicians',
    subtitle: 'Reference data',
    columns: {
      fullName: {
        header: 'Name',
        tooltip: 'Name as held in the master record.',
      },
      email: {
        header: 'E-mail',
        tooltip: 'E-mail as held in the master record.',
      },
      homeRegion: {
        header: 'Region',
        tooltip: 'Region as held in the master record.',
      },
      mobile: {
        header: 'Mobile',
        tooltip: 'Mobile as held in the master record.',
      },
      employeeNumber: {
        header: 'Employee number',
        tooltip: 'Employee number as held in the master record.',
      },
      crewName: {
        header: 'Crew',
        tooltip: 'Crew as held in the master record.',
      },
      vanRegistration: {
        header: 'Van',
        tooltip: 'Van as held in the master record.',
      },
      hourlyCost: {
        header: 'Hourly cost',
        tooltip: 'Hourly cost as held in the master record.',
      },
      startDate: {
        header: 'Start date',
        tooltip: 'Start date as held in the master record.',
      },
      active: {
        header: 'Active',
        tooltip: 'Active as held in the master record.',
      },
    },
  },
  'rate-cards': {
    title: 'Rate Cards',
    subtitle: 'Reference data',
    columns: {
      region: {
        header: 'Region',
        tooltip: 'Region as held in the master record.',
      },
      category: {
        header: 'Category',
        tooltip: 'Category as held in the master record.',
      },
      hourlyRate: {
        header: 'Hourly rate',
        tooltip: 'Hourly rate as held in the master record.',
      },
      calloutFee: {
        header: 'Call-out fee',
        tooltip: 'Call-out fee as held in the master record.',
      },
      overtimeRate: {
        header: 'Overtime rate',
        tooltip: 'Overtime rate as held in the master record.',
      },
      weekendRate: {
        header: 'Weekend rate',
        tooltip: 'Weekend rate as held in the master record.',
      },
      minimumCharge: {
        header: 'Minimum charge',
        tooltip: 'Minimum charge as held in the master record.',
      },
      validFrom: {
        header: 'Valid from',
        tooltip: 'Valid from as held in the master record.',
      },
      validTo: {
        header: 'Valid to',
        tooltip: 'Valid to as held in the master record.',
      },
    },
  },
  'cost-centers': {
    title: 'Cost Centers',
    subtitle: 'Reference data',
    columns: {
      code: {
        header: 'Code',
        tooltip: 'Code as held in the master record.',
      },
      name: {
        header: 'Name',
        tooltip: 'Name as held in the master record.',
      },
      ownerEmail: {
        header: 'Owner',
        tooltip: 'Owner as held in the master record.',
      },
      deputyEmail: {
        header: 'Deputy',
        tooltip: 'Deputy as held in the master record.',
      },
      annualBudget: {
        header: 'Annual budget',
        tooltip: 'Annual budget as held in the master record.',
      },
      department: {
        header: 'Department',
        tooltip: 'Department as held in the master record.',
      },
      ledgerCode: {
        header: 'Ledger code',
        tooltip: 'Ledger code as held in the master record.',
      },
      active: {
        header: 'Active',
        tooltip: 'Active as held in the master record.',
      },
    },
  },
  'holidays': {
    title: 'Holidays',
    subtitle: 'Reference data',
    columns: {
      region: {
        header: 'Region',
        tooltip: 'Region as held in the master record.',
      },
      holidayDate: {
        header: 'Date',
        tooltip: 'Date as held in the master record.',
      },
      name: {
        header: 'Name',
        tooltip: 'Name as held in the master record.',
      },
      halfDay: {
        header: 'Half day',
        tooltip: 'Half day as held in the master record.',
      },
      source: {
        header: 'Source',
        tooltip: 'Source as held in the master record.',
      },
    },
  },
  'crews': {
    title: 'Crews',
    subtitle: 'Reference data',
    columns: {
      name: {
        header: 'Name',
        tooltip: 'Name as held in the master record.',
      },
      supervisorEmail: {
        header: 'Supervisor',
        tooltip: 'Supervisor as held in the master record.',
      },
      region: {
        header: 'Region',
        tooltip: 'Region as held in the master record.',
      },
      shiftPattern: {
        header: 'Shift pattern',
        tooltip: 'Shift pattern as held in the master record.',
      },
      size: {
        header: 'Size',
        tooltip: 'Size as held in the master record.',
      },
      baseDepot: {
        header: 'Base depot',
        tooltip: 'Base depot as held in the master record.',
      },
      onCallRota: {
        header: 'On-call rota',
        tooltip: 'On-call rota as held in the master record.',
      },
    },
  },
  'sla-policies': {
    title: 'Sla Policies',
    subtitle: 'Reference data',
    columns: {
      priority: {
        header: 'Priority',
        tooltip: 'Priority as held in the master record.',
      },
      responseHours: {
        header: 'Response hours',
        tooltip: 'Response hours as held in the master record.',
      },
      resolutionHours: {
        header: 'Resolution hours',
        tooltip: 'Resolution hours as held in the master record.',
      },
      businessHoursOnly: {
        header: 'Business hours only',
        tooltip: 'Business hours only as held in the master record.',
      },
      escalationEmail: {
        header: 'Escalation e-mail',
        tooltip: 'Escalation e-mail as held in the master record.',
      },
      customerAccount: {
        header: 'Customer account',
        tooltip: 'Customer account as held in the master record.',
      },
    },
  },
  'skills': {
    title: 'Skills',
    subtitle: 'Reference data',
    columns: {
      code: {
        header: 'Code',
        tooltip: 'Code as held in the master record.',
      },
      skillLevel: {
        header: 'Level',
        tooltip: 'Level as held in the master record.',
      },
      certifiedUntil: {
        header: 'Certified until',
        tooltip: 'Certified until as held in the master record.',
      },
      name: {
        header: 'Name',
        tooltip: 'Name as held in the master record.',
      },
      certifyingBody: {
        header: 'Certifying body',
        tooltip: 'Certifying body as held in the master record.',
      },
      renewalMonths: {
        header: 'Renewal (months)',
        tooltip: 'Renewal (months) as held in the master record.',
      },
    },
  },
  'suppliers': {
    title: 'Suppliers',
    subtitle: 'Reference data',
    columns: {
      name: {
        header: 'Name',
        tooltip: 'Name as held in the master record.',
      },
      accountCode: {
        header: 'Account code',
        tooltip: 'Account code as held in the master record.',
      },
      contactName: {
        header: 'Contact',
        tooltip: 'Contact as held in the master record.',
      },
      contactEmail: {
        header: 'Contact e-mail',
        tooltip: 'Contact e-mail as held in the master record.',
      },
      phone: {
        header: 'Phone',
        tooltip: 'Phone as held in the master record.',
      },
      leadTimeDays: {
        header: 'Lead time (days)',
        tooltip: 'Lead time (days) as held in the master record.',
      },
      preferred: {
        header: 'Preferred',
        tooltip: 'Preferred as held in the master record.',
      },
      paymentTermsDays: {
        header: 'Payment terms (days)',
        tooltip: 'Payment terms (days) as held in the master record.',
      },
      rating: {
        header: 'Rating',
        tooltip: 'Rating as held in the master record.',
      },
    },
  },
  'contracts': {
    title: 'Contracts',
    subtitle: 'Reference data',
    columns: {
      reference: {
        header: 'Reference',
        tooltip: 'Reference as held in the master record.',
      },
      customerAccount: {
        header: 'Customer account',
        tooltip: 'Customer account as held in the master record.',
      },
      startDate: {
        header: 'Start',
        tooltip: 'Start as held in the master record.',
      },
      endDate: {
        header: 'End',
        tooltip: 'End as held in the master record.',
      },
      annualValue: {
        header: 'Annual value',
        tooltip: 'Annual value as held in the master record.',
      },
      noticeDays: {
        header: 'Notice (days)',
        tooltip: 'Notice (days) as held in the master record.',
      },
      autoRenew: {
        header: 'Auto renew',
        tooltip: 'Auto renew as held in the master record.',
      },
      slaPolicy: {
        header: 'SLA policy',
        tooltip: 'SLA policy as held in the master record.',
      },
      accountManager: {
        header: 'Account manager',
        tooltip: 'Account manager as held in the master record.',
      },
    },
  },
  'regions': {
    title: 'Regions',
    subtitle: 'Reference data',
    columns: {
      code: {
        header: 'Code',
        tooltip: 'Code as held in the master record.',
      },
      name: {
        header: 'Name',
        tooltip: 'Name as held in the master record.',
      },
      managerEmail: {
        header: 'Manager',
        tooltip: 'Manager as held in the master record.',
      },
      timeZone: {
        header: 'Time zone',
        tooltip: 'Time zone as held in the master record.',
      },
      calendarCode: {
        header: 'Holiday calendar',
        tooltip: 'Holiday calendar as held in the master record.',
      },
    },
  },
  'categories': {
    title: 'Categories',
    subtitle: 'Reference data',
    columns: {
      code: {
        header: 'Code',
        tooltip: 'Code as held in the master record.',
      },
      name: {
        header: 'Name',
        tooltip: 'Name as held in the master record.',
      },
      defaultSkill: {
        header: 'Default skill',
        tooltip: 'Default skill as held in the master record.',
      },
      defaultPriority: {
        header: 'Default priority',
        tooltip: 'Default priority as held in the master record.',
      },
      needsPermit: {
        header: 'Needs permit',
        tooltip: 'Needs permit as held in the master record.',
      },
      statutory: {
        header: 'Statutory',
        tooltip: 'Statutory as held in the master record.',
      },
    },
  },
  'users': {
    title: 'Users',
    subtitle: 'Reference data',
    columns: {
      email: {
        header: 'E-mail',
        tooltip: 'E-mail as held in the master record.',
      },
      displayName: {
        header: 'Name',
        tooltip: 'Name as held in the master record.',
      },
      role: {
        header: 'Role',
        tooltip: 'Role as held in the master record.',
      },
      costCenterCode: {
        header: 'Cost center',
        tooltip: 'Cost center as held in the master record.',
      },
      region: {
        header: 'Region',
        tooltip: 'Region as held in the master record.',
      },
      lastLogin: {
        header: 'Last login',
        tooltip: 'Last login as held in the master record.',
      },
      active: {
        header: 'Active',
        tooltip: 'Active as held in the master record.',
      },
    },
  },
  'notification-templates': {
    title: 'Notification Templates',
    subtitle: 'Reference data',
    columns: {
      code: {
        header: 'Code',
        tooltip: 'Code as held in the master record.',
      },
      channel: {
        header: 'Channel',
        tooltip: 'Channel as held in the master record.',
      },
      subject: {
        header: 'Subject',
        tooltip: 'Subject as held in the master record.',
      },
      bodyTemplate: {
        header: 'Body',
        tooltip: 'Body as held in the master record.',
      },
      locale: {
        header: 'Locale',
        tooltip: 'Locale as held in the master record.',
      },
      active: {
        header: 'Active',
        tooltip: 'Active as held in the master record.',
      },
    },
  },
  'depots': {
    title: 'Depots',
    subtitle: 'Reference data',
    columns: {
      code: {
        header: 'Code',
        tooltip: 'Code as held in the master record.',
      },
      name: {
        header: 'Name',
        tooltip: 'Name as held in the master record.',
      },
      city: {
        header: 'City',
        tooltip: 'City as held in the master record.',
      },
      postcode: {
        header: 'Postcode',
        tooltip: 'Postcode as held in the master record.',
      },
      managerEmail: {
        header: 'Manager',
        tooltip: 'Manager as held in the master record.',
      },
      vanCount: {
        header: 'Vans',
        tooltip: 'Vans as held in the master record.',
      },
    },
  },
  'vehicles': {
    title: 'Vehicles',
    subtitle: 'Reference data',
    columns: {
      registration: {
        header: 'Registration',
        tooltip: 'Registration as held in the master record.',
      },
      make: {
        header: 'Make',
        tooltip: 'Make as held in the master record.',
      },
      model: {
        header: 'Model',
        tooltip: 'Model as held in the master record.',
      },
      depotCode: {
        header: 'Depot',
        tooltip: 'Depot as held in the master record.',
      },
      motDue: {
        header: 'MOT due',
        tooltip: 'MOT due as held in the master record.',
      },
      serviceDue: {
        header: 'Service due',
        tooltip: 'Service due as held in the master record.',
      },
      assignedTo: {
        header: 'Assigned to',
        tooltip: 'Assigned to as held in the master record.',
      },
      mileage: {
        header: 'Mileage',
        tooltip: 'Mileage as held in the master record.',
      },
    },
  },
  'permits': {
    title: 'Permits',
    subtitle: 'Reference data',
    columns: {
      code: {
        header: 'Code',
        tooltip: 'Code as held in the master record.',
      },
      name: {
        header: 'Name',
        tooltip: 'Name as held in the master record.',
      },
      validHours: {
        header: 'Valid hours',
        tooltip: 'Valid hours as held in the master record.',
      },
      issuerRole: {
        header: 'Issued by',
        tooltip: 'Issued by as held in the master record.',
      },
      requiresIsolation: {
        header: 'Requires isolation',
        tooltip: 'Requires isolation as held in the master record.',
      },
      formReference: {
        header: 'Form reference',
        tooltip: 'Form reference as held in the master record.',
      },
    },
  },
  'failure-codes': {
    title: 'Failure Codes',
    subtitle: 'Reference data',
    columns: {
      code: {
        header: 'Code',
        tooltip: 'Code as held in the master record.',
      },
      description: {
        header: 'Description',
        tooltip: 'Description as held in the master record.',
      },
      category: {
        header: 'Category',
        tooltip: 'Category as held in the master record.',
      },
      rootCause: {
        header: 'Root cause',
        tooltip: 'Root cause as held in the master record.',
      },
      reportable: {
        header: 'Reportable',
        tooltip: 'Reportable as held in the master record.',
      },
    },
  },
};

export const fieldText = (key: string): FieldText =>
  FIELD_TEXT[key] || { label: key, help: '', placeholder: '', required: `${key} is required.` };

export const sectionText = (key: string): SectionText => SECTION_TEXT[key] || { title: key, intro: '' };
