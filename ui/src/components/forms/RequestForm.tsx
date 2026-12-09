import { Button } from 'primereact/button';
import { Checkbox } from 'primereact/checkbox';
import { Dropdown } from 'primereact/dropdown';
import { Fieldset } from 'primereact/fieldset';
import { InputNumber } from 'primereact/inputnumber';
import { InputText } from 'primereact/inputtext';
import { InputTextarea } from 'primereact/inputtextarea';
import React, { useEffect, useMemo, useState } from 'react';
import { useHistory } from 'react-router-dom';
import { Category, CATEGORIES, Priority, PRIORITIES, WorkOrderRequest } from '../../models/workOrder';
import { useAppDispatch, useAppSelector } from '../../store';
import { referenceActions } from '../../store/slices/referenceSlice';
import { workOrderActions } from '../../store/slices/workOrdersSlice';
import { DESCRIPTION_MAX } from '../../utils/constants';
import { titleCase } from '../../utils/format';
import ErrorBanner from '../common/ErrorBanner';
import PageHeader from '../common/PageHeader';

/** Extra details captured by the form. Sent to the API as a JSON blob in a later release; today they stay client-side. */
export interface RequestExtras {
  accessContactName: string;
  accessContactPhone: string;
  keyHolder: string;
  parkingAvailable: boolean;
  loadingBay: string;
  accessHours: string;
  securityEscortNeeded: boolean;
  inductionRequired: boolean;
  building: string;
  floor: string;
  roomOrArea: string;
  gridReference: string;
  ceilingVoidAccess: string;
  riserNumber: string;
  roofAccessRoute: string;
  assetMake: string;
  assetModel: string;
  serialNumber: string;
  installYear: string;
  warrantyInPlace: boolean;
  lastServiceDate: string;
  faultCodeShown: string;
  assetPhotoReference: string;
  whenDidItStart: string;
  isItIntermittent: boolean;
  errorLights: string;
  noiseOrSmell: string;
  leakVisible: boolean;
  areaAffected: string;
  occupantsAffected: boolean;
  asbestosRegisterChecked: boolean;
  hotWorksNeeded: boolean;
  workingAtHeight: boolean;
  confinedSpace: boolean;
  liveElectricalWork: boolean;
  loneWorking: boolean;
  isolationNeeded: boolean;
  permitToWorkNumber: string;
  tradingImpact: string;
  customersAffected: boolean;
  revenueAtRisk: boolean;
  canWorkContinue: boolean;
  workaroundInPlace: boolean;
  reputationalRisk: boolean;
  preferredDate: string;
  preferredTimeWindow: string;
  outOfHoursAllowed: string;
  weekendAllowed: boolean;
  blackoutDates: string;
  noticeRequired: boolean;
  onSiteContact: string;
  onSiteContactPhone: string;
  onSiteContactEmail: string;
  escalationContact: string;
  escalationPhone: string;
  facilitiesManager: string;
  statutoryInspection: boolean;
  insuranceClaim: boolean;
  landlordResponsibility: string;
  leaseClauseReference: string;
  environmentalImpact: string;
  wasteCarrierNeeded: boolean;
  budgetHolder: string;
  purchaseOrderNumber: string;
  capexOrOpex: string;
  rechargeToTenant: string;
  tenantReference: string;
  quoteRequiredFirst: boolean;
  previousWorkOrder: boolean;
  sameFaultBefore: boolean;
  previousContractor: string;
  previousFixNotes: string;
  repeatVisit: boolean;
  accessEquipment: string;
  scaffoldRequired: boolean;
  mewpRequired: boolean;
  specialistTools: string;
  sparesKnown: string;
  sparePartNumbers: string;
  refrigerantType: string;
  refrigerantQuantity: string;
  oilOrFuelPresent: boolean;
  drainageNearby: boolean;
  spillKitOnSite: boolean;
  networkOutage: boolean;
  commsRoom: string;
  upsAffected: boolean;
  bmsAlarm: string;
  bmsPointReference: string;
  tenantName: string;
  unitNumber: string;
  tenantContact: string;
  tenantContactPhone: string;
  tenantNotified: boolean;
  alarmCodeNeeded: string;
  cctvAffected: boolean;
  doorAccessAffected: boolean;
  keysToCollect: string;
  securityCompany: string;
  panelZone: string;
  deviceAddress: string;
  fireAlarmDisabled: boolean;
  fireOfficerInformed: boolean;
  sprinklerAffected: boolean;
  legionellaRisk: boolean;
  outletType: string;
  temperatureReading: string;
  flushingRecord: string;
  waterTankReference: string;
  liftNumber: string;
  passengersTrapped: boolean;
  liftEngineerCalled: boolean;
  outOfServiceSign: string;
  insuranceInspectionDue: string;
  roofType: string;
  leakLocation: string;
  weatherDependent: boolean;
  gutterBlocked: string;
  roofAnchorPoints: string;
  externalArea: string;
  tripHazard: boolean;
  barrierNeeded: boolean;
  grittingNeeded: boolean;
  deepCleanNeeded: boolean;
  biohazard: boolean;
  wasteRemoval: string;
  specialistCleaning: string;
  photo1Reference: string;
  photo2Reference: string;
  drawingReference: string;
  reportReference: string;
  pestType: string;
  sightingsLocation: string;
  foodAreaAffected: string;
  contractorVisitedBefore: boolean;
  baitStationsPresent: boolean;
  drainLocation: string;
  blockageVisible: boolean;
  sewagePresent: boolean;
  cctvSurveyNeeded: boolean;
  manholeReference: string;
  windowReference: string;
  glassType: string;
  paneSize: string;
  safetyFilmRequired: boolean;
  boardingUpNeeded: boolean;
  doorReference: string;
  lockType: string;
  masterKeySystem: string;
  fireDoor: string;
  automaticOpener: string;
  bayNumbers: string;
  barrierAffected: boolean;
  lightingAffected: boolean;
  lineMarkingNeeded: boolean;
  evChargerReference: string;
  applianceType: string;
  gasOrElectric: string;
  gasSafeEngineerNeeded: boolean;
  foodSafetyRisk: boolean;
  extractionAffected: boolean;
  signLocation: string;
  signType: string;
  illuminated: string;
  brandApprovalNeeded: boolean;
  planningConsentReference: string;
  accessibleRouteAffected: string;
  hearingLoopAffected: boolean;
  accessibleToiletAffected: boolean;
  temporaryAlternativeProvided: string;
  itemType: string;
  quantityAffected: string;
  assetLabels: string;
  disposalNeeded: boolean;
  replacementBudgetCode: string;
  roomList: string;
  paintColourCode: string;
  surfaceType: string;
  outOfHoursOnly: string;
  furnitureToMove: string;
  floorType: string;
  areaInSquareMetres: string;
  tripHazardPresent: boolean;
  moistureReading: string;
  adhesiveType: string;
  generatorReference: string;
  fuelLevel: string;
  lastLoadTestDate: string;
  autoStartFailed: string;
  fuelDeliveryNeeded: boolean;
  inverterReference: string;
  panelCount: string;
  outputDropPercent: string;
  chargerFaultCode: string;
  networkOperatorReference: string;
  wasteStream: string;
  binSize: string;
  collectionMissed: string;
  hazardousWaste: boolean;
  consignmentNoteNumber: string;
  landlordName: string;
  landlordContact: string;
  landlordContactEmail: string;
  serviceChargeItem: string;
  leaseEndDate: string;
  insurerName: string;
  policyNumber: string;
  claimReference: string;
  lossAdjusterContact: string;
  excessAmount: string;
  preferredContractor: string;
  excludedContractor: string;
  frameworkLot: boolean;
  localSupplierPreferred: string;
  quoteCountRequired: boolean;
  notifyOccupants: string;
  noticeText: string;
  signageNeededForWorks: boolean;
  pressEnquiriesExpected: string;
  internalCommsContact: string;
  projectCode: string;
  capitalProgramme: string;
  projectManager: string;
  designReference: string;
  phase: string;
  energySavingOpportunity: string;
  carbonReportingCategory: string;
  recycledMaterialsRequested: string;
  breeamCreditReference: string;
  outOfHoursContact: string;
  outOfHoursPhone: string;
  alarmResponseCompany: string;
  keyholdingCompany: string;
  siteLockUpTime: boolean;
  labRoomNumber: string;
  fumeCupboardReference: string;
  containmentLevel: string;
  chemicalsPresent: boolean;
  decontaminationCertificate: string;
  cleanRoomGrade: string;
  pressureReading: string;
  particleCount: string;
  gowningRequired: boolean;
  validationImpact: string;
  rackReference: string;
  hall: string;
  coolingUnitReference: string;
  changeTicketNumber: string;
  roomReference: string;
  lastFlushDate: string;
  showerHeadDescaled: string;
  gasType: string;
  outletReference: string;
  alarmPanelReference: string;
  authorisedPerson: string;
  clinicalAreaAffected: string;
  poolReference: string;
  chlorineReading: string;
  phReading: string;
  plantRoomAccess: string;
  poolClosed: string;
  routesAffected: string;
  gritBinLocation: string;
  saltLevel: string;
  contractorCalled: boolean;
  areaClosed: string;
  surveyReference: string;
  materialType: string;
  licensedContractorNeeded: boolean;
  airTestReference: string;
  meterReference: string;
  smellOfGas: string;
  supplyIsolated: string;
  emergencyGasNumberCalled: string;
  applianceCondemned: string;
  airHandlingUnitReference: string;
  filterChangeDue: string;
  ductCleaningNeeded: boolean;
  airFlowReading: string;
  damperReference: string;
  chillerReference: string;
  leakDetected: string;
  fGasLogReference: string;
  kilogramsRecovered: string;
  bmsOutstation: string;
  pointName: string;
  alarmText: string;
  overrideInPlace: boolean;
  controlsContractor: string;
  valveSetReference: string;
  zone: string;
  pumpTestDate: string;
  insurerNotifiedOfImpairment: boolean;
  fireWatchInPlace: boolean;
  fittingReference: string;
  durationTestDate: string;
  batteryReplacementNeeded: boolean;
  logBookUpdated: string;
  testPointReference: string;
  resistanceReading: string;
  downConductorDamaged: string;
  lastInspectionDate: string;
  anchorReference: string;
  certificateExpiry: string;
  harnessProvided: string;
  rescuePlanReference: string;
  requesterConfirmsDetails: boolean;
  managerInformed: string;
  additionalNotes: string;
}

export interface RequestFormState {
  siteId: number | null;
  assetId: number | null;
  category: Category | null;
  priority: Priority | null;
  description: string;
  estimatedCost: number | null;
  costCenterCode: string | null;
  extras: RequestExtras;
}

export const emptyExtras = (): RequestExtras => ({
    accessContactName: '',
    accessContactPhone: '',
    keyHolder: '',
    parkingAvailable: false,
    loadingBay: '',
    accessHours: '',
    securityEscortNeeded: false,
    inductionRequired: false,
    building: '',
    floor: '',
    roomOrArea: '',
    gridReference: '',
    ceilingVoidAccess: '',
    riserNumber: '',
    roofAccessRoute: '',
    assetMake: '',
    assetModel: '',
    serialNumber: '',
    installYear: '',
    warrantyInPlace: false,
    lastServiceDate: '',
    faultCodeShown: '',
    assetPhotoReference: '',
    whenDidItStart: '',
    isItIntermittent: false,
    errorLights: '',
    noiseOrSmell: '',
    leakVisible: false,
    areaAffected: '',
    occupantsAffected: false,
    asbestosRegisterChecked: false,
    hotWorksNeeded: false,
    workingAtHeight: false,
    confinedSpace: false,
    liveElectricalWork: false,
    loneWorking: false,
    isolationNeeded: false,
    permitToWorkNumber: '',
    tradingImpact: '',
    customersAffected: false,
    revenueAtRisk: false,
    canWorkContinue: false,
    workaroundInPlace: false,
    reputationalRisk: false,
    preferredDate: '',
    preferredTimeWindow: '',
    outOfHoursAllowed: '',
    weekendAllowed: false,
    blackoutDates: '',
    noticeRequired: false,
    onSiteContact: '',
    onSiteContactPhone: '',
    onSiteContactEmail: '',
    escalationContact: '',
    escalationPhone: '',
    facilitiesManager: '',
    statutoryInspection: false,
    insuranceClaim: false,
    landlordResponsibility: '',
    leaseClauseReference: '',
    environmentalImpact: '',
    wasteCarrierNeeded: false,
    budgetHolder: '',
    purchaseOrderNumber: '',
    capexOrOpex: '',
    rechargeToTenant: '',
    tenantReference: '',
    quoteRequiredFirst: false,
    previousWorkOrder: false,
    sameFaultBefore: false,
    previousContractor: '',
    previousFixNotes: '',
    repeatVisit: false,
    accessEquipment: '',
    scaffoldRequired: false,
    mewpRequired: false,
    specialistTools: '',
    sparesKnown: '',
    sparePartNumbers: '',
    refrigerantType: '',
    refrigerantQuantity: '',
    oilOrFuelPresent: false,
    drainageNearby: false,
    spillKitOnSite: false,
    networkOutage: false,
    commsRoom: '',
    upsAffected: false,
    bmsAlarm: '',
    bmsPointReference: '',
    tenantName: '',
    unitNumber: '',
    tenantContact: '',
    tenantContactPhone: '',
    tenantNotified: false,
    alarmCodeNeeded: '',
    cctvAffected: false,
    doorAccessAffected: false,
    keysToCollect: '',
    securityCompany: '',
    panelZone: '',
    deviceAddress: '',
    fireAlarmDisabled: false,
    fireOfficerInformed: false,
    sprinklerAffected: false,
    legionellaRisk: false,
    outletType: '',
    temperatureReading: '',
    flushingRecord: '',
    waterTankReference: '',
    liftNumber: '',
    passengersTrapped: false,
    liftEngineerCalled: false,
    outOfServiceSign: '',
    insuranceInspectionDue: '',
    roofType: '',
    leakLocation: '',
    weatherDependent: false,
    gutterBlocked: '',
    roofAnchorPoints: '',
    externalArea: '',
    tripHazard: false,
    barrierNeeded: false,
    grittingNeeded: false,
    deepCleanNeeded: false,
    biohazard: false,
    wasteRemoval: '',
    specialistCleaning: '',
    photo1Reference: '',
    photo2Reference: '',
    drawingReference: '',
    reportReference: '',
    pestType: '',
    sightingsLocation: '',
    foodAreaAffected: '',
    contractorVisitedBefore: false,
    baitStationsPresent: false,
    drainLocation: '',
    blockageVisible: false,
    sewagePresent: false,
    cctvSurveyNeeded: false,
    manholeReference: '',
    windowReference: '',
    glassType: '',
    paneSize: '',
    safetyFilmRequired: false,
    boardingUpNeeded: false,
    doorReference: '',
    lockType: '',
    masterKeySystem: '',
    fireDoor: '',
    automaticOpener: '',
    bayNumbers: '',
    barrierAffected: false,
    lightingAffected: false,
    lineMarkingNeeded: false,
    evChargerReference: '',
    applianceType: '',
    gasOrElectric: '',
    gasSafeEngineerNeeded: false,
    foodSafetyRisk: false,
    extractionAffected: false,
    signLocation: '',
    signType: '',
    illuminated: '',
    brandApprovalNeeded: false,
    planningConsentReference: '',
    accessibleRouteAffected: '',
    hearingLoopAffected: false,
    accessibleToiletAffected: false,
    temporaryAlternativeProvided: '',
    itemType: '',
    quantityAffected: '',
    assetLabels: '',
    disposalNeeded: false,
    replacementBudgetCode: '',
    roomList: '',
    paintColourCode: '',
    surfaceType: '',
    outOfHoursOnly: '',
    furnitureToMove: '',
    floorType: '',
    areaInSquareMetres: '',
    tripHazardPresent: false,
    moistureReading: '',
    adhesiveType: '',
    generatorReference: '',
    fuelLevel: '',
    lastLoadTestDate: '',
    autoStartFailed: '',
    fuelDeliveryNeeded: false,
    inverterReference: '',
    panelCount: '',
    outputDropPercent: '',
    chargerFaultCode: '',
    networkOperatorReference: '',
    wasteStream: '',
    binSize: '',
    collectionMissed: '',
    hazardousWaste: false,
    consignmentNoteNumber: '',
    landlordName: '',
    landlordContact: '',
    landlordContactEmail: '',
    serviceChargeItem: '',
    leaseEndDate: '',
    insurerName: '',
    policyNumber: '',
    claimReference: '',
    lossAdjusterContact: '',
    excessAmount: '',
    preferredContractor: '',
    excludedContractor: '',
    frameworkLot: false,
    localSupplierPreferred: '',
    quoteCountRequired: false,
    notifyOccupants: '',
    noticeText: '',
    signageNeededForWorks: false,
    pressEnquiriesExpected: '',
    internalCommsContact: '',
    projectCode: '',
    capitalProgramme: '',
    projectManager: '',
    designReference: '',
    phase: '',
    energySavingOpportunity: '',
    carbonReportingCategory: '',
    recycledMaterialsRequested: '',
    breeamCreditReference: '',
    outOfHoursContact: '',
    outOfHoursPhone: '',
    alarmResponseCompany: '',
    keyholdingCompany: '',
    siteLockUpTime: false,
    labRoomNumber: '',
    fumeCupboardReference: '',
    containmentLevel: '',
    chemicalsPresent: false,
    decontaminationCertificate: '',
    cleanRoomGrade: '',
    pressureReading: '',
    particleCount: '',
    gowningRequired: false,
    validationImpact: '',
    rackReference: '',
    hall: '',
    coolingUnitReference: '',
    changeTicketNumber: '',
    roomReference: '',
    lastFlushDate: '',
    showerHeadDescaled: '',
    gasType: '',
    outletReference: '',
    alarmPanelReference: '',
    authorisedPerson: '',
    clinicalAreaAffected: '',
    poolReference: '',
    chlorineReading: '',
    phReading: '',
    plantRoomAccess: '',
    poolClosed: '',
    routesAffected: '',
    gritBinLocation: '',
    saltLevel: '',
    contractorCalled: false,
    areaClosed: '',
    surveyReference: '',
    materialType: '',
    licensedContractorNeeded: false,
    airTestReference: '',
    meterReference: '',
    smellOfGas: '',
    supplyIsolated: '',
    emergencyGasNumberCalled: '',
    applianceCondemned: '',
    airHandlingUnitReference: '',
    filterChangeDue: '',
    ductCleaningNeeded: false,
    airFlowReading: '',
    damperReference: '',
    chillerReference: '',
    leakDetected: '',
    fGasLogReference: '',
    kilogramsRecovered: '',
    bmsOutstation: '',
    pointName: '',
    alarmText: '',
    overrideInPlace: false,
    controlsContractor: '',
    valveSetReference: '',
    zone: '',
    pumpTestDate: '',
    insurerNotifiedOfImpairment: false,
    fireWatchInPlace: false,
    fittingReference: '',
    durationTestDate: '',
    batteryReplacementNeeded: false,
    logBookUpdated: '',
    testPointReference: '',
    resistanceReading: '',
    downConductorDamaged: '',
    lastInspectionDate: '',
    anchorReference: '',
    certificateExpiry: '',
    harnessProvided: '',
    rescuePlanReference: '',
    requesterConfirmsDetails: false,
    managerInformed: '',
    additionalNotes: '',
});

/** A blank form. Every new work order starts from here. */
export const emptyForm = (): RequestFormState => ({
  siteId: null,
  assetId: null,
  category: null,
  priority: null,
  description: '',
  estimatedCost: null,
  costCenterCode: null,
  extras: emptyExtras(),
});

const FIELD_HELP: Record<string, string> = {
  accessContactName: 'Enter the access contact name.',
  accessContactPhone: 'Enter the access contact phone.',
  keyHolder: 'Enter the key holder.',
  parkingAvailable: 'Tick if parking available.',
  loadingBay: 'Enter the loading bay.',
  accessHours: 'Enter the access hours.',
  securityEscortNeeded: 'Tick if security escort needed.',
  inductionRequired: 'Tick if induction required.',
  building: 'Enter the building.',
  floor: 'Enter the floor.',
  roomOrArea: 'Enter the room or area.',
  gridReference: 'Enter the grid reference.',
  ceilingVoidAccess: 'Enter the ceiling void access.',
  riserNumber: 'Enter the riser number.',
  roofAccessRoute: 'Enter the roof access route.',
  assetMake: 'Enter the asset make.',
  assetModel: 'Enter the asset model.',
  serialNumber: 'Enter the serial number.',
  installYear: 'Enter the install year.',
  warrantyInPlace: 'Tick if warranty in place.',
  lastServiceDate: 'Enter the last service date.',
  faultCodeShown: 'Enter the fault code shown.',
  assetPhotoReference: 'Enter the asset photo reference.',
  whenDidItStart: 'Enter the when did it start.',
  isItIntermittent: 'Tick if is it intermittent.',
  errorLights: 'Enter the error lights.',
  noiseOrSmell: 'Enter the noise or smell.',
  leakVisible: 'Tick if leak visible.',
  areaAffected: 'Enter the area affected.',
  occupantsAffected: 'Tick if occupants affected.',
  asbestosRegisterChecked: 'Tick if asbestos register checked.',
  hotWorksNeeded: 'Tick if hot works needed.',
  workingAtHeight: 'Tick if working at height.',
  confinedSpace: 'Tick if confined space.',
  liveElectricalWork: 'Tick if live electrical work.',
  loneWorking: 'Tick if lone working.',
  isolationNeeded: 'Tick if isolation needed.',
  permitToWorkNumber: 'Enter the permit to work number.',
  tradingImpact: 'Enter the trading impact.',
  customersAffected: 'Tick if customers affected.',
  revenueAtRisk: 'Tick if revenue at risk.',
  canWorkContinue: 'Tick if can work continue.',
  workaroundInPlace: 'Tick if workaround in place.',
  reputationalRisk: 'Tick if reputational risk.',
  preferredDate: 'Enter the preferred date.',
  preferredTimeWindow: 'Enter the preferred time window.',
  outOfHoursAllowed: 'Enter the out of hours allowed.',
  weekendAllowed: 'Tick if weekend allowed.',
  blackoutDates: 'Enter the blackout dates.',
  noticeRequired: 'Tick if notice required.',
  onSiteContact: 'Enter the on-site contact.',
  onSiteContactPhone: 'Enter the on-site contact phone.',
  onSiteContactEmail: 'Enter the on-site contact email.',
  escalationContact: 'Enter the escalation contact.',
  escalationPhone: 'Enter the escalation phone.',
  facilitiesManager: 'Enter the facilities manager.',
  statutoryInspection: 'Tick if statutory inspection.',
  insuranceClaim: 'Tick if insurance claim.',
  landlordResponsibility: 'Enter the landlord responsibility.',
  leaseClauseReference: 'Enter the lease clause reference.',
  environmentalImpact: 'Enter the environmental impact.',
  wasteCarrierNeeded: 'Tick if waste carrier needed.',
  budgetHolder: 'Enter the budget holder.',
  purchaseOrderNumber: 'Enter the purchase order number.',
  capexOrOpex: 'Enter the capex or opex.',
  rechargeToTenant: 'Enter the recharge to tenant.',
  tenantReference: 'Enter the tenant reference.',
  quoteRequiredFirst: 'Tick if quote required first.',
  previousWorkOrder: 'Tick if previous work order.',
  sameFaultBefore: 'Tick if same fault before.',
  previousContractor: 'Enter the previous contractor.',
  previousFixNotes: 'Enter the previous fix notes.',
  repeatVisit: 'Tick if repeat visit.',
  accessEquipment: 'Enter the access equipment.',
  scaffoldRequired: 'Tick if scaffold required.',
  mewpRequired: 'Tick if mewp required.',
  specialistTools: 'Enter the specialist tools.',
  sparesKnown: 'Enter the spares known.',
  sparePartNumbers: 'Enter the spare part numbers.',
  refrigerantType: 'Enter the refrigerant type.',
  refrigerantQuantity: 'Enter the refrigerant quantity.',
  oilOrFuelPresent: 'Tick if oil or fuel present.',
  drainageNearby: 'Tick if drainage nearby.',
  spillKitOnSite: 'Tick if spill kit on site.',
  networkOutage: 'Tick if network outage.',
  commsRoom: 'Enter the comms room.',
  upsAffected: 'Tick if ups affected.',
  bmsAlarm: 'Enter the bms alarm.',
  bmsPointReference: 'Enter the bms point reference.',
  tenantName: 'Enter the tenant name.',
  unitNumber: 'Enter the unit number.',
  tenantContact: 'Enter the tenant contact.',
  tenantContactPhone: 'Enter the tenant contact phone.',
  tenantNotified: 'Tick if tenant notified.',
  alarmCodeNeeded: 'Enter the alarm code needed.',
  cctvAffected: 'Tick if cctv affected.',
  doorAccessAffected: 'Tick if door access affected.',
  keysToCollect: 'Enter the keys to collect.',
  securityCompany: 'Enter the security company.',
  panelZone: 'Enter the panel zone.',
  deviceAddress: 'Enter the device address.',
  fireAlarmDisabled: 'Tick if fire alarm disabled.',
  fireOfficerInformed: 'Tick if fire officer informed.',
  sprinklerAffected: 'Tick if sprinkler affected.',
  legionellaRisk: 'Tick if legionella risk.',
  outletType: 'Enter the outlet type.',
  temperatureReading: 'Enter the temperature reading.',
  flushingRecord: 'Enter the flushing record.',
  waterTankReference: 'Enter the water tank reference.',
  liftNumber: 'Enter the lift number.',
  passengersTrapped: 'Tick if passengers trapped.',
  liftEngineerCalled: 'Tick if lift engineer called.',
  outOfServiceSign: 'Enter the out of service sign.',
  insuranceInspectionDue: 'Enter the insurance inspection due.',
  roofType: 'Enter the roof type.',
  leakLocation: 'Enter the leak location.',
  weatherDependent: 'Tick if weather dependent.',
  gutterBlocked: 'Enter the gutter blocked.',
  roofAnchorPoints: 'Enter the roof anchor points.',
  externalArea: 'Enter the external area.',
  tripHazard: 'Tick if trip hazard.',
  barrierNeeded: 'Tick if barrier needed.',
  grittingNeeded: 'Tick if gritting needed.',
  deepCleanNeeded: 'Tick if deep clean needed.',
  biohazard: 'Tick if biohazard.',
  wasteRemoval: 'Enter the waste removal.',
  specialistCleaning: 'Enter the specialist cleaning.',
  photo1Reference: 'Enter the photo 1 reference.',
  photo2Reference: 'Enter the photo 2 reference.',
  drawingReference: 'Enter the drawing reference.',
  reportReference: 'Enter the report reference.',
  pestType: 'Enter the pest type.',
  sightingsLocation: 'Enter the sightings location.',
  foodAreaAffected: 'Enter the food area affected.',
  contractorVisitedBefore: 'Tick if contractor visited before.',
  baitStationsPresent: 'Tick if bait stations present.',
  drainLocation: 'Enter the drain location.',
  blockageVisible: 'Tick if blockage visible.',
  sewagePresent: 'Tick if sewage present.',
  cctvSurveyNeeded: 'Tick if cctv survey needed.',
  manholeReference: 'Enter the manhole reference.',
  windowReference: 'Enter the window reference.',
  glassType: 'Enter the glass type.',
  paneSize: 'Enter the pane size.',
  safetyFilmRequired: 'Tick if safety film required.',
  boardingUpNeeded: 'Tick if boarding up needed.',
  doorReference: 'Enter the door reference.',
  lockType: 'Enter the lock type.',
  masterKeySystem: 'Enter the master key system.',
  fireDoor: 'Enter the fire door.',
  automaticOpener: 'Enter the automatic opener.',
  bayNumbers: 'Enter the bay numbers.',
  barrierAffected: 'Tick if barrier affected.',
  lightingAffected: 'Tick if lighting affected.',
  lineMarkingNeeded: 'Tick if line marking needed.',
  evChargerReference: 'Enter the ev charger reference.',
  applianceType: 'Enter the appliance type.',
  gasOrElectric: 'Enter the gas or electric.',
  gasSafeEngineerNeeded: 'Tick if gas safe engineer needed.',
  foodSafetyRisk: 'Tick if food safety risk.',
  extractionAffected: 'Tick if extraction affected.',
  signLocation: 'Enter the sign location.',
  signType: 'Enter the sign type.',
  illuminated: 'Enter the illuminated.',
  brandApprovalNeeded: 'Tick if brand approval needed.',
  planningConsentReference: 'Enter the planning consent reference.',
  accessibleRouteAffected: 'Enter the accessible route affected.',
  hearingLoopAffected: 'Tick if hearing loop affected.',
  accessibleToiletAffected: 'Tick if accessible toilet affected.',
  temporaryAlternativeProvided: 'Enter the temporary alternative provided.',
  itemType: 'Enter the item type.',
  quantityAffected: 'Enter the quantity affected.',
  assetLabels: 'Enter the asset labels.',
  disposalNeeded: 'Tick if disposal needed.',
  replacementBudgetCode: 'Enter the replacement budget code.',
  roomList: 'Enter the room list.',
  paintColourCode: 'Enter the paint colour code.',
  surfaceType: 'Enter the surface type.',
  outOfHoursOnly: 'Enter the out of hours only.',
  furnitureToMove: 'Enter the furniture to move.',
  floorType: 'Enter the floor type.',
  areaInSquareMetres: 'Enter the area in square metres.',
  tripHazardPresent: 'Tick if trip hazard present.',
  moistureReading: 'Enter the moisture reading.',
  adhesiveType: 'Enter the adhesive type.',
  generatorReference: 'Enter the generator reference.',
  fuelLevel: 'Enter the fuel level.',
  lastLoadTestDate: 'Enter the last load test date.',
  autoStartFailed: 'Enter the auto start failed.',
  fuelDeliveryNeeded: 'Tick if fuel delivery needed.',
  inverterReference: 'Enter the inverter reference.',
  panelCount: 'Enter the panel count.',
  outputDropPercent: 'Enter the output drop percent.',
  chargerFaultCode: 'Enter the charger fault code.',
  networkOperatorReference: 'Enter the network operator reference.',
  wasteStream: 'Enter the waste stream.',
  binSize: 'Enter the bin size.',
  collectionMissed: 'Enter the collection missed.',
  hazardousWaste: 'Tick if hazardous waste.',
  consignmentNoteNumber: 'Enter the consignment note number.',
  landlordName: 'Enter the landlord name.',
  landlordContact: 'Enter the landlord contact.',
  landlordContactEmail: 'Enter the landlord contact email.',
  serviceChargeItem: 'Enter the service charge item.',
  leaseEndDate: 'Enter the lease end date.',
  insurerName: 'Enter the insurer name.',
  policyNumber: 'Enter the policy number.',
  claimReference: 'Enter the claim reference.',
  lossAdjusterContact: 'Enter the loss adjuster contact.',
  excessAmount: 'Enter the excess amount.',
  preferredContractor: 'Enter the preferred contractor.',
  excludedContractor: 'Enter the excluded contractor.',
  frameworkLot: 'Tick if framework lot.',
  localSupplierPreferred: 'Enter the local supplier preferred.',
  quoteCountRequired: 'Tick if quote count required.',
  notifyOccupants: 'Enter the notify occupants.',
  noticeText: 'Enter the notice text.',
  signageNeededForWorks: 'Tick if signage needed for works.',
  pressEnquiriesExpected: 'Enter the press enquiries expected.',
  internalCommsContact: 'Enter the internal comms contact.',
  projectCode: 'Enter the project code.',
  capitalProgramme: 'Enter the capital programme.',
  projectManager: 'Enter the project manager.',
  designReference: 'Enter the design reference.',
  phase: 'Enter the phase.',
  energySavingOpportunity: 'Enter the energy saving opportunity.',
  carbonReportingCategory: 'Enter the carbon reporting category.',
  recycledMaterialsRequested: 'Enter the recycled materials requested.',
  breeamCreditReference: 'Enter the breeam credit reference.',
  outOfHoursContact: 'Enter the out of hours contact.',
  outOfHoursPhone: 'Enter the out of hours phone.',
  alarmResponseCompany: 'Enter the alarm response company.',
  keyholdingCompany: 'Enter the keyholding company.',
  siteLockUpTime: 'Tick if site lock-up time.',
  labRoomNumber: 'Enter the lab room number.',
  fumeCupboardReference: 'Enter the fume cupboard reference.',
  containmentLevel: 'Enter the containment level.',
  chemicalsPresent: 'Tick if chemicals present.',
  decontaminationCertificate: 'Enter the decontamination certificate.',
  cleanRoomGrade: 'Enter the clean room grade.',
  pressureReading: 'Enter the pressure reading.',
  particleCount: 'Enter the particle count.',
  gowningRequired: 'Tick if gowning required.',
  validationImpact: 'Enter the validation impact.',
  rackReference: 'Enter the rack reference.',
  hall: 'Enter the hall.',
  coolingUnitReference: 'Enter the cooling unit reference.',
  changeTicketNumber: 'Enter the change ticket number.',
  roomReference: 'Enter the room reference.',
  lastFlushDate: 'Enter the last flush date.',
  showerHeadDescaled: 'Enter the shower head descaled.',
  gasType: 'Enter the gas type.',
  outletReference: 'Enter the outlet reference.',
  alarmPanelReference: 'Enter the alarm panel reference.',
  authorisedPerson: 'Enter the authorised person.',
  clinicalAreaAffected: 'Enter the clinical area affected.',
  poolReference: 'Enter the pool reference.',
  chlorineReading: 'Enter the chlorine reading.',
  phReading: 'Enter the ph reading.',
  plantRoomAccess: 'Enter the plant room access.',
  poolClosed: 'Enter the pool closed.',
  routesAffected: 'Enter the routes affected.',
  gritBinLocation: 'Enter the grit bin location.',
  saltLevel: 'Enter the salt level.',
  contractorCalled: 'Tick if contractor called.',
  areaClosed: 'Enter the area closed.',
  surveyReference: 'Enter the survey reference.',
  materialType: 'Enter the material type.',
  licensedContractorNeeded: 'Tick if licensed contractor needed.',
  airTestReference: 'Enter the air test reference.',
  meterReference: 'Enter the meter reference.',
  smellOfGas: 'Enter the smell of gas.',
  supplyIsolated: 'Enter the supply isolated.',
  emergencyGasNumberCalled: 'Enter the emergency gas number called.',
  applianceCondemned: 'Enter the appliance condemned.',
  airHandlingUnitReference: 'Enter the air handling unit reference.',
  filterChangeDue: 'Enter the filter change due.',
  ductCleaningNeeded: 'Tick if duct cleaning needed.',
  airFlowReading: 'Enter the air flow reading.',
  damperReference: 'Enter the damper reference.',
  chillerReference: 'Enter the chiller reference.',
  leakDetected: 'Enter the leak detected.',
  fGasLogReference: 'Enter the f-gas log reference.',
  kilogramsRecovered: 'Enter the kilograms recovered.',
  bmsOutstation: 'Enter the bms outstation.',
  pointName: 'Enter the point name.',
  alarmText: 'Enter the alarm text.',
  overrideInPlace: 'Tick if override in place.',
  controlsContractor: 'Enter the controls contractor.',
  valveSetReference: 'Enter the valve set reference.',
  zone: 'Enter the zone.',
  pumpTestDate: 'Enter the pump test date.',
  insurerNotifiedOfImpairment: 'Tick if insurer notified of impairment.',
  fireWatchInPlace: 'Tick if fire watch in place.',
  fittingReference: 'Enter the fitting reference.',
  durationTestDate: 'Enter the duration test date.',
  batteryReplacementNeeded: 'Tick if battery replacement needed.',
  logBookUpdated: 'Enter the log book updated.',
  testPointReference: 'Enter the test point reference.',
  resistanceReading: 'Enter the resistance reading.',
  downConductorDamaged: 'Enter the down conductor damaged.',
  lastInspectionDate: 'Enter the last inspection date.',
  anchorReference: 'Enter the anchor reference.',
  certificateExpiry: 'Enter the certificate expiry.',
  harnessProvided: 'Enter the harness provided.',
  rescuePlanReference: 'Enter the rescue plan reference.',
  requesterConfirmsDetails: 'Tick if requester confirms details.',
  managerInformed: 'Enter the manager informed.',
  additionalNotes: 'Enter the additional notes.',
};

const PHONE_FIELDS: (keyof RequestExtras)[] = ['accessContactPhone', 'onSiteContactPhone', 'escalationPhone', 'tenantContactPhone', 'outOfHoursPhone'];
const EMAIL_FIELDS: (keyof RequestExtras)[] = ['onSiteContactEmail', 'landlordContactEmail'];
const DATE_FIELDS: (keyof RequestExtras)[] = ['lastServiceDate', 'preferredDate', 'lastLoadTestDate', 'leaseEndDate', 'lastFlushDate', 'pumpTestDate', 'durationTestDate', 'lastInspectionDate'];
const PHONE_RE = /^[0-9 +()-]{7,20}$/;
const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const DATE_RE = /^\d{2}\/\d{2}\/\d{4}$/;

export type FormErrors = Partial<Record<string, string>>;

/** Client-side checks run on blur and again before submit. */
export const validate = (form: RequestFormState): FormErrors => {
  const errors: FormErrors = {};
  if (!form.siteId) {
    errors.siteId = 'Choose a site';
  }
  if (!form.category) {
    errors.category = 'Choose a category';
  }
  if (!form.priority) {
    errors.priority = 'Choose a priority';
  }
  if (!form.description.trim()) {
    errors.description = 'Describe the problem';
  } else if (form.description.length > DESCRIPTION_MAX) {
    errors.description = `Keep the description under ${DESCRIPTION_MAX} characters`;
  }
  if (form.estimatedCost !== null && form.estimatedCost < 0) {
    errors.estimatedCost = 'Cost cannot be negative';
  }
  PHONE_FIELDS.forEach((k) => {
    const v = form.extras[k] as string;
    if (v && !PHONE_RE.test(v)) {
      errors[k] = 'Enter a valid phone number';
    }
  });
  EMAIL_FIELDS.forEach((k) => {
    const v = form.extras[k] as string;
    if (v && !EMAIL_RE.test(v)) {
      errors[k] = 'Enter a valid e-mail address';
    }
  });
  DATE_FIELDS.forEach((k) => {
    const v = form.extras[k] as string;
    if (v && !DATE_RE.test(v)) {
      errors[k] = 'Use dd/mm/yyyy';
    }
  });
  return errors;
};

export const toRequest = (form: RequestFormState): WorkOrderRequest => ({
  siteId: form.siteId,
  assetId: form.assetId,
  category: form.category,
  priority: form.priority,
  description: form.description.trim(),
  estimatedCost: form.estimatedCost,
  currency: 'GBP',
  costCenterCode: form.costCenterCode,
});

/**
 * Raise a new work order. The top block holds the fields the API needs; the collapsible sections below
 * capture the site details our contractors ask for.
 */
const RequestForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const history = useHistory();
  const { saving, error, lastCreated } = useAppSelector((s) => s.workOrders);
  const { sites, assets, costCenters, loaded } = useAppSelector((s) => s.reference);

  const [form, setForm] = useState<RequestFormState>(emptyForm());
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!loaded) {
      dispatch(referenceActions.load());
    }
  }, [dispatch, loaded]);

  useEffect(() => {
    if (lastCreated && submitted) {
      history.push('/my-work-orders');
    }
  }, [lastCreated, submitted, history]);

  const errors = useMemo(() => validate(form), [form]);
  const siteAssets = useMemo(() => assets.filter((a) => a.siteId === form.siteId), [assets, form.siteId]);

  const set = <K extends keyof RequestFormState>(key: K, value: RequestFormState[K]) =>
    setForm((f) => ({ ...f, [key]: value }));
  const setExtra = <K extends keyof RequestExtras>(key: K, value: RequestExtras[K]) =>
    setForm((f) => ({ ...f, extras: { ...f.extras, [key]: value } }));
  const touch = (key: string) => setTouched((t) => ({ ...t, [key]: true }));
  const fieldError = (key: string) => ((touched[key] || submitted) && errors[key]) || null;
  const fieldHelp = (key: string) => (FIELD_HELP[key] ? <small className="woh-help">{FIELD_HELP[key]}</small> : null);
  const toggleSection = (id: string) => setCollapsed((c) => ({ ...c, [id]: c[id] === false }));

  const submit = () => {
    setSubmitted(true);
    if (Object.keys(errors).length > 0) {
      return;
    }
    dispatch(workOrderActions.create(toRequest(form)));
  };

  const reset = () => {
    setForm(emptyForm());
    setTouched({});
    setSubmitted(false);
  };

  const remaining = DESCRIPTION_MAX - form.description.length;

  /** Site access */
  const renderSiteAccessSection = () => (
    <Fieldset legend="Site access" toggleable collapsed={collapsed.siteAccess !== false} onToggle={() => toggleSection('siteAccess')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-accessContactName">Access contact name</label>
          <InputText
            id="rf-accessContactName"
            value={form.extras.accessContactName}
            maxLength={120}
            className={fieldError('accessContactName') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('accessContactName', e.target.value)}
            onBlur={() => touch('accessContactName')}
          />
          {fieldHelp('accessContactName')}
          {fieldError('accessContactName') && <small className="p-error">{fieldError('accessContactName')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-accessContactPhone">Access contact phone</label>
          <InputText
            id="rf-accessContactPhone"
            value={form.extras.accessContactPhone}
            maxLength={120}
            className={fieldError('accessContactPhone') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('accessContactPhone', e.target.value)}
            onBlur={() => touch('accessContactPhone')}
          />
          {fieldHelp('accessContactPhone')}
          {fieldError('accessContactPhone') && <small className="p-error">{fieldError('accessContactPhone')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-keyHolder">Key holder</label>
          <InputText
            id="rf-keyHolder"
            value={form.extras.keyHolder}
            maxLength={120}
            className={fieldError('keyHolder') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('keyHolder', e.target.value)}
            onBlur={() => touch('keyHolder')}
          />
          {fieldHelp('keyHolder')}
          {fieldError('keyHolder') && <small className="p-error">{fieldError('keyHolder')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-parkingAvailable"
            checked={form.extras.parkingAvailable}
            onChange={(e) => setExtra('parkingAvailable', !!e.checked)}
          />
          <label htmlFor="rf-parkingAvailable">Parking available</label>
          {fieldHelp('parkingAvailable')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-loadingBay">Loading bay</label>
          <InputText
            id="rf-loadingBay"
            value={form.extras.loadingBay}
            maxLength={120}
            className={fieldError('loadingBay') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('loadingBay', e.target.value)}
            onBlur={() => touch('loadingBay')}
          />
          {fieldHelp('loadingBay')}
          {fieldError('loadingBay') && <small className="p-error">{fieldError('loadingBay')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-accessHours">Access hours</label>
          <InputText
            id="rf-accessHours"
            value={form.extras.accessHours}
            maxLength={120}
            className={fieldError('accessHours') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('accessHours', e.target.value)}
            onBlur={() => touch('accessHours')}
          />
          {fieldHelp('accessHours')}
          {fieldError('accessHours') && <small className="p-error">{fieldError('accessHours')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-securityEscortNeeded"
            checked={form.extras.securityEscortNeeded}
            onChange={(e) => setExtra('securityEscortNeeded', !!e.checked)}
          />
          <label htmlFor="rf-securityEscortNeeded">Security escort needed</label>
          {fieldHelp('securityEscortNeeded')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-inductionRequired"
            checked={form.extras.inductionRequired}
            onChange={(e) => setExtra('inductionRequired', !!e.checked)}
          />
          <label htmlFor="rf-inductionRequired">Induction required</label>
          {fieldHelp('inductionRequired')}
        </div>
      </div>
    </Fieldset>
  );

  /** Location in building */
  const renderLocationInBuildingSection = () => (
    <Fieldset legend="Location in building" toggleable collapsed={collapsed.locationInBuilding !== false} onToggle={() => toggleSection('locationInBuilding')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-building">Building</label>
          <InputText
            id="rf-building"
            value={form.extras.building}
            maxLength={120}
            className={fieldError('building') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('building', e.target.value)}
            onBlur={() => touch('building')}
          />
          {fieldHelp('building')}
          {fieldError('building') && <small className="p-error">{fieldError('building')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-floor">Floor</label>
          <InputText
            id="rf-floor"
            value={form.extras.floor}
            maxLength={120}
            className={fieldError('floor') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('floor', e.target.value)}
            onBlur={() => touch('floor')}
          />
          {fieldHelp('floor')}
          {fieldError('floor') && <small className="p-error">{fieldError('floor')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-roomOrArea">Room or area</label>
          <InputText
            id="rf-roomOrArea"
            value={form.extras.roomOrArea}
            maxLength={120}
            className={fieldError('roomOrArea') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('roomOrArea', e.target.value)}
            onBlur={() => touch('roomOrArea')}
          />
          {fieldHelp('roomOrArea')}
          {fieldError('roomOrArea') && <small className="p-error">{fieldError('roomOrArea')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-gridReference">Grid reference</label>
          <InputText
            id="rf-gridReference"
            value={form.extras.gridReference}
            maxLength={120}
            className={fieldError('gridReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('gridReference', e.target.value)}
            onBlur={() => touch('gridReference')}
          />
          {fieldHelp('gridReference')}
          {fieldError('gridReference') && <small className="p-error">{fieldError('gridReference')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-ceilingVoidAccess">Ceiling void access</label>
          <InputText
            id="rf-ceilingVoidAccess"
            value={form.extras.ceilingVoidAccess}
            maxLength={120}
            className={fieldError('ceilingVoidAccess') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('ceilingVoidAccess', e.target.value)}
            onBlur={() => touch('ceilingVoidAccess')}
          />
          {fieldHelp('ceilingVoidAccess')}
          {fieldError('ceilingVoidAccess') && <small className="p-error">{fieldError('ceilingVoidAccess')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-riserNumber">Riser number</label>
          <InputText
            id="rf-riserNumber"
            value={form.extras.riserNumber}
            maxLength={120}
            className={fieldError('riserNumber') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('riserNumber', e.target.value)}
            onBlur={() => touch('riserNumber')}
          />
          {fieldHelp('riserNumber')}
          {fieldError('riserNumber') && <small className="p-error">{fieldError('riserNumber')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-roofAccessRoute">Roof access route</label>
          <InputText
            id="rf-roofAccessRoute"
            value={form.extras.roofAccessRoute}
            maxLength={120}
            className={fieldError('roofAccessRoute') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('roofAccessRoute', e.target.value)}
            onBlur={() => touch('roofAccessRoute')}
          />
          {fieldHelp('roofAccessRoute')}
          {fieldError('roofAccessRoute') && <small className="p-error">{fieldError('roofAccessRoute')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Asset details */
  const renderAssetDetailsSection = () => (
    <Fieldset legend="Asset details" toggleable collapsed={collapsed.assetDetails !== false} onToggle={() => toggleSection('assetDetails')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-assetMake">Asset make</label>
          <InputText
            id="rf-assetMake"
            value={form.extras.assetMake}
            maxLength={120}
            className={fieldError('assetMake') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('assetMake', e.target.value)}
            onBlur={() => touch('assetMake')}
          />
          {fieldHelp('assetMake')}
          {fieldError('assetMake') && <small className="p-error">{fieldError('assetMake')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-assetModel">Asset model</label>
          <InputText
            id="rf-assetModel"
            value={form.extras.assetModel}
            maxLength={120}
            className={fieldError('assetModel') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('assetModel', e.target.value)}
            onBlur={() => touch('assetModel')}
          />
          {fieldHelp('assetModel')}
          {fieldError('assetModel') && <small className="p-error">{fieldError('assetModel')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-serialNumber">Serial number</label>
          <InputText
            id="rf-serialNumber"
            value={form.extras.serialNumber}
            maxLength={120}
            className={fieldError('serialNumber') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('serialNumber', e.target.value)}
            onBlur={() => touch('serialNumber')}
          />
          {fieldHelp('serialNumber')}
          {fieldError('serialNumber') && <small className="p-error">{fieldError('serialNumber')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-installYear">Install year</label>
          <InputText
            id="rf-installYear"
            value={form.extras.installYear}
            maxLength={120}
            className={fieldError('installYear') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('installYear', e.target.value)}
            onBlur={() => touch('installYear')}
          />
          {fieldHelp('installYear')}
          {fieldError('installYear') && <small className="p-error">{fieldError('installYear')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-warrantyInPlace"
            checked={form.extras.warrantyInPlace}
            onChange={(e) => setExtra('warrantyInPlace', !!e.checked)}
          />
          <label htmlFor="rf-warrantyInPlace">Warranty in place</label>
          {fieldHelp('warrantyInPlace')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-lastServiceDate">Last service date</label>
          <InputText
            id="rf-lastServiceDate"
            value={form.extras.lastServiceDate}
            maxLength={120}
            className={fieldError('lastServiceDate') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('lastServiceDate', e.target.value)}
            onBlur={() => touch('lastServiceDate')}
          />
          {fieldHelp('lastServiceDate')}
          {fieldError('lastServiceDate') && <small className="p-error">{fieldError('lastServiceDate')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-faultCodeShown">Fault code shown</label>
          <InputText
            id="rf-faultCodeShown"
            value={form.extras.faultCodeShown}
            maxLength={120}
            className={fieldError('faultCodeShown') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('faultCodeShown', e.target.value)}
            onBlur={() => touch('faultCodeShown')}
          />
          {fieldHelp('faultCodeShown')}
          {fieldError('faultCodeShown') && <small className="p-error">{fieldError('faultCodeShown')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-assetPhotoReference">Asset photo reference</label>
          <InputText
            id="rf-assetPhotoReference"
            value={form.extras.assetPhotoReference}
            maxLength={120}
            className={fieldError('assetPhotoReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('assetPhotoReference', e.target.value)}
            onBlur={() => touch('assetPhotoReference')}
          />
          {fieldHelp('assetPhotoReference')}
          {fieldError('assetPhotoReference') && <small className="p-error">{fieldError('assetPhotoReference')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Fault description */
  const renderFaultDescriptionSection = () => (
    <Fieldset legend="Fault description" toggleable collapsed={collapsed.faultDescription !== false} onToggle={() => toggleSection('faultDescription')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-whenDidItStart">When did it start</label>
          <InputText
            id="rf-whenDidItStart"
            value={form.extras.whenDidItStart}
            maxLength={120}
            className={fieldError('whenDidItStart') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('whenDidItStart', e.target.value)}
            onBlur={() => touch('whenDidItStart')}
          />
          {fieldHelp('whenDidItStart')}
          {fieldError('whenDidItStart') && <small className="p-error">{fieldError('whenDidItStart')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-isItIntermittent"
            checked={form.extras.isItIntermittent}
            onChange={(e) => setExtra('isItIntermittent', !!e.checked)}
          />
          <label htmlFor="rf-isItIntermittent">Is it intermittent</label>
          {fieldHelp('isItIntermittent')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-errorLights">Error lights</label>
          <InputText
            id="rf-errorLights"
            value={form.extras.errorLights}
            maxLength={120}
            className={fieldError('errorLights') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('errorLights', e.target.value)}
            onBlur={() => touch('errorLights')}
          />
          {fieldHelp('errorLights')}
          {fieldError('errorLights') && <small className="p-error">{fieldError('errorLights')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-noiseOrSmell">Noise or smell</label>
          <InputText
            id="rf-noiseOrSmell"
            value={form.extras.noiseOrSmell}
            maxLength={120}
            className={fieldError('noiseOrSmell') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('noiseOrSmell', e.target.value)}
            onBlur={() => touch('noiseOrSmell')}
          />
          {fieldHelp('noiseOrSmell')}
          {fieldError('noiseOrSmell') && <small className="p-error">{fieldError('noiseOrSmell')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-leakVisible"
            checked={form.extras.leakVisible}
            onChange={(e) => setExtra('leakVisible', !!e.checked)}
          />
          <label htmlFor="rf-leakVisible">Leak visible</label>
          {fieldHelp('leakVisible')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-areaAffected">Area affected</label>
          <InputText
            id="rf-areaAffected"
            value={form.extras.areaAffected}
            maxLength={120}
            className={fieldError('areaAffected') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('areaAffected', e.target.value)}
            onBlur={() => touch('areaAffected')}
          />
          {fieldHelp('areaAffected')}
          {fieldError('areaAffected') && <small className="p-error">{fieldError('areaAffected')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-occupantsAffected"
            checked={form.extras.occupantsAffected}
            onChange={(e) => setExtra('occupantsAffected', !!e.checked)}
          />
          <label htmlFor="rf-occupantsAffected">Occupants affected</label>
          {fieldHelp('occupantsAffected')}
        </div>
      </div>
    </Fieldset>
  );

  /** Health and safety */
  const renderHealthAndSafetySection = () => (
    <Fieldset legend="Health and safety" toggleable collapsed={collapsed.healthAndSafety !== false} onToggle={() => toggleSection('healthAndSafety')}>
      <div className="woh-form-grid">
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-asbestosRegisterChecked"
            checked={form.extras.asbestosRegisterChecked}
            onChange={(e) => setExtra('asbestosRegisterChecked', !!e.checked)}
          />
          <label htmlFor="rf-asbestosRegisterChecked">Asbestos register checked</label>
          {fieldHelp('asbestosRegisterChecked')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-hotWorksNeeded"
            checked={form.extras.hotWorksNeeded}
            onChange={(e) => setExtra('hotWorksNeeded', !!e.checked)}
          />
          <label htmlFor="rf-hotWorksNeeded">Hot works needed</label>
          {fieldHelp('hotWorksNeeded')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-workingAtHeight"
            checked={form.extras.workingAtHeight}
            onChange={(e) => setExtra('workingAtHeight', !!e.checked)}
          />
          <label htmlFor="rf-workingAtHeight">Working at height</label>
          {fieldHelp('workingAtHeight')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-confinedSpace"
            checked={form.extras.confinedSpace}
            onChange={(e) => setExtra('confinedSpace', !!e.checked)}
          />
          <label htmlFor="rf-confinedSpace">Confined space</label>
          {fieldHelp('confinedSpace')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-liveElectricalWork"
            checked={form.extras.liveElectricalWork}
            onChange={(e) => setExtra('liveElectricalWork', !!e.checked)}
          />
          <label htmlFor="rf-liveElectricalWork">Live electrical work</label>
          {fieldHelp('liveElectricalWork')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-loneWorking"
            checked={form.extras.loneWorking}
            onChange={(e) => setExtra('loneWorking', !!e.checked)}
          />
          <label htmlFor="rf-loneWorking">Lone working</label>
          {fieldHelp('loneWorking')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-isolationNeeded"
            checked={form.extras.isolationNeeded}
            onChange={(e) => setExtra('isolationNeeded', !!e.checked)}
          />
          <label htmlFor="rf-isolationNeeded">Isolation needed</label>
          {fieldHelp('isolationNeeded')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-permitToWorkNumber">Permit to work number</label>
          <InputText
            id="rf-permitToWorkNumber"
            value={form.extras.permitToWorkNumber}
            maxLength={120}
            className={fieldError('permitToWorkNumber') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('permitToWorkNumber', e.target.value)}
            onBlur={() => touch('permitToWorkNumber')}
          />
          {fieldHelp('permitToWorkNumber')}
          {fieldError('permitToWorkNumber') && <small className="p-error">{fieldError('permitToWorkNumber')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Business impact */
  const renderBusinessImpactSection = () => (
    <Fieldset legend="Business impact" toggleable collapsed={collapsed.businessImpact !== false} onToggle={() => toggleSection('businessImpact')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-tradingImpact">Trading impact</label>
          <InputText
            id="rf-tradingImpact"
            value={form.extras.tradingImpact}
            maxLength={120}
            className={fieldError('tradingImpact') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('tradingImpact', e.target.value)}
            onBlur={() => touch('tradingImpact')}
          />
          {fieldHelp('tradingImpact')}
          {fieldError('tradingImpact') && <small className="p-error">{fieldError('tradingImpact')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-customersAffected"
            checked={form.extras.customersAffected}
            onChange={(e) => setExtra('customersAffected', !!e.checked)}
          />
          <label htmlFor="rf-customersAffected">Customers affected</label>
          {fieldHelp('customersAffected')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-revenueAtRisk"
            checked={form.extras.revenueAtRisk}
            onChange={(e) => setExtra('revenueAtRisk', !!e.checked)}
          />
          <label htmlFor="rf-revenueAtRisk">Revenue at risk</label>
          {fieldHelp('revenueAtRisk')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-canWorkContinue"
            checked={form.extras.canWorkContinue}
            onChange={(e) => setExtra('canWorkContinue', !!e.checked)}
          />
          <label htmlFor="rf-canWorkContinue">Can work continue</label>
          {fieldHelp('canWorkContinue')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-workaroundInPlace"
            checked={form.extras.workaroundInPlace}
            onChange={(e) => setExtra('workaroundInPlace', !!e.checked)}
          />
          <label htmlFor="rf-workaroundInPlace">Workaround in place</label>
          {fieldHelp('workaroundInPlace')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-reputationalRisk"
            checked={form.extras.reputationalRisk}
            onChange={(e) => setExtra('reputationalRisk', !!e.checked)}
          />
          <label htmlFor="rf-reputationalRisk">Reputational risk</label>
          {fieldHelp('reputationalRisk')}
        </div>
      </div>
    </Fieldset>
  );

  /** Scheduling preferences */
  const renderSchedulingPreferencesSection = () => (
    <Fieldset legend="Scheduling preferences" toggleable collapsed={collapsed.schedulingPreferences !== false} onToggle={() => toggleSection('schedulingPreferences')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-preferredDate">Preferred date</label>
          <InputText
            id="rf-preferredDate"
            value={form.extras.preferredDate}
            maxLength={120}
            className={fieldError('preferredDate') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('preferredDate', e.target.value)}
            onBlur={() => touch('preferredDate')}
          />
          {fieldHelp('preferredDate')}
          {fieldError('preferredDate') && <small className="p-error">{fieldError('preferredDate')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-preferredTimeWindow">Preferred time window</label>
          <InputText
            id="rf-preferredTimeWindow"
            value={form.extras.preferredTimeWindow}
            maxLength={120}
            className={fieldError('preferredTimeWindow') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('preferredTimeWindow', e.target.value)}
            onBlur={() => touch('preferredTimeWindow')}
          />
          {fieldHelp('preferredTimeWindow')}
          {fieldError('preferredTimeWindow') && <small className="p-error">{fieldError('preferredTimeWindow')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-outOfHoursAllowed">Out of hours allowed</label>
          <InputText
            id="rf-outOfHoursAllowed"
            value={form.extras.outOfHoursAllowed}
            maxLength={120}
            className={fieldError('outOfHoursAllowed') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('outOfHoursAllowed', e.target.value)}
            onBlur={() => touch('outOfHoursAllowed')}
          />
          {fieldHelp('outOfHoursAllowed')}
          {fieldError('outOfHoursAllowed') && <small className="p-error">{fieldError('outOfHoursAllowed')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-weekendAllowed"
            checked={form.extras.weekendAllowed}
            onChange={(e) => setExtra('weekendAllowed', !!e.checked)}
          />
          <label htmlFor="rf-weekendAllowed">Weekend allowed</label>
          {fieldHelp('weekendAllowed')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-blackoutDates">Blackout dates</label>
          <InputText
            id="rf-blackoutDates"
            value={form.extras.blackoutDates}
            maxLength={120}
            className={fieldError('blackoutDates') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('blackoutDates', e.target.value)}
            onBlur={() => touch('blackoutDates')}
          />
          {fieldHelp('blackoutDates')}
          {fieldError('blackoutDates') && <small className="p-error">{fieldError('blackoutDates')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-noticeRequired"
            checked={form.extras.noticeRequired}
            onChange={(e) => setExtra('noticeRequired', !!e.checked)}
          />
          <label htmlFor="rf-noticeRequired">Notice required</label>
          {fieldHelp('noticeRequired')}
        </div>
      </div>
    </Fieldset>
  );

  /** Contacts */
  const renderContactsSection = () => (
    <Fieldset legend="Contacts" toggleable collapsed={collapsed.contacts !== false} onToggle={() => toggleSection('contacts')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-onSiteContact">On-site contact</label>
          <InputText
            id="rf-onSiteContact"
            value={form.extras.onSiteContact}
            maxLength={120}
            className={fieldError('onSiteContact') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('onSiteContact', e.target.value)}
            onBlur={() => touch('onSiteContact')}
          />
          {fieldHelp('onSiteContact')}
          {fieldError('onSiteContact') && <small className="p-error">{fieldError('onSiteContact')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-onSiteContactPhone">On-site contact phone</label>
          <InputText
            id="rf-onSiteContactPhone"
            value={form.extras.onSiteContactPhone}
            maxLength={120}
            className={fieldError('onSiteContactPhone') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('onSiteContactPhone', e.target.value)}
            onBlur={() => touch('onSiteContactPhone')}
          />
          {fieldHelp('onSiteContactPhone')}
          {fieldError('onSiteContactPhone') && <small className="p-error">{fieldError('onSiteContactPhone')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-onSiteContactEmail">On-site contact email</label>
          <InputText
            id="rf-onSiteContactEmail"
            value={form.extras.onSiteContactEmail}
            maxLength={120}
            className={fieldError('onSiteContactEmail') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('onSiteContactEmail', e.target.value)}
            onBlur={() => touch('onSiteContactEmail')}
          />
          {fieldHelp('onSiteContactEmail')}
          {fieldError('onSiteContactEmail') && <small className="p-error">{fieldError('onSiteContactEmail')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-escalationContact">Escalation contact</label>
          <InputText
            id="rf-escalationContact"
            value={form.extras.escalationContact}
            maxLength={120}
            className={fieldError('escalationContact') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('escalationContact', e.target.value)}
            onBlur={() => touch('escalationContact')}
          />
          {fieldHelp('escalationContact')}
          {fieldError('escalationContact') && <small className="p-error">{fieldError('escalationContact')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-escalationPhone">Escalation phone</label>
          <InputText
            id="rf-escalationPhone"
            value={form.extras.escalationPhone}
            maxLength={120}
            className={fieldError('escalationPhone') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('escalationPhone', e.target.value)}
            onBlur={() => touch('escalationPhone')}
          />
          {fieldHelp('escalationPhone')}
          {fieldError('escalationPhone') && <small className="p-error">{fieldError('escalationPhone')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-facilitiesManager">Facilities manager</label>
          <InputText
            id="rf-facilitiesManager"
            value={form.extras.facilitiesManager}
            maxLength={120}
            className={fieldError('facilitiesManager') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('facilitiesManager', e.target.value)}
            onBlur={() => touch('facilitiesManager')}
          />
          {fieldHelp('facilitiesManager')}
          {fieldError('facilitiesManager') && <small className="p-error">{fieldError('facilitiesManager')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Compliance */
  const renderComplianceSection = () => (
    <Fieldset legend="Compliance" toggleable collapsed={collapsed.compliance !== false} onToggle={() => toggleSection('compliance')}>
      <div className="woh-form-grid">
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-statutoryInspection"
            checked={form.extras.statutoryInspection}
            onChange={(e) => setExtra('statutoryInspection', !!e.checked)}
          />
          <label htmlFor="rf-statutoryInspection">Statutory inspection</label>
          {fieldHelp('statutoryInspection')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-insuranceClaim"
            checked={form.extras.insuranceClaim}
            onChange={(e) => setExtra('insuranceClaim', !!e.checked)}
          />
          <label htmlFor="rf-insuranceClaim">Insurance claim</label>
          {fieldHelp('insuranceClaim')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-landlordResponsibility">Landlord responsibility</label>
          <InputText
            id="rf-landlordResponsibility"
            value={form.extras.landlordResponsibility}
            maxLength={120}
            className={fieldError('landlordResponsibility') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('landlordResponsibility', e.target.value)}
            onBlur={() => touch('landlordResponsibility')}
          />
          {fieldHelp('landlordResponsibility')}
          {fieldError('landlordResponsibility') && <small className="p-error">{fieldError('landlordResponsibility')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-leaseClauseReference">Lease clause reference</label>
          <InputText
            id="rf-leaseClauseReference"
            value={form.extras.leaseClauseReference}
            maxLength={120}
            className={fieldError('leaseClauseReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('leaseClauseReference', e.target.value)}
            onBlur={() => touch('leaseClauseReference')}
          />
          {fieldHelp('leaseClauseReference')}
          {fieldError('leaseClauseReference') && <small className="p-error">{fieldError('leaseClauseReference')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-environmentalImpact">Environmental impact</label>
          <InputText
            id="rf-environmentalImpact"
            value={form.extras.environmentalImpact}
            maxLength={120}
            className={fieldError('environmentalImpact') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('environmentalImpact', e.target.value)}
            onBlur={() => touch('environmentalImpact')}
          />
          {fieldHelp('environmentalImpact')}
          {fieldError('environmentalImpact') && <small className="p-error">{fieldError('environmentalImpact')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-wasteCarrierNeeded"
            checked={form.extras.wasteCarrierNeeded}
            onChange={(e) => setExtra('wasteCarrierNeeded', !!e.checked)}
          />
          <label htmlFor="rf-wasteCarrierNeeded">Waste carrier needed</label>
          {fieldHelp('wasteCarrierNeeded')}
        </div>
      </div>
    </Fieldset>
  );

  /** Budget and approval */
  const renderBudgetAndApprovalSection = () => (
    <Fieldset legend="Budget and approval" toggleable collapsed={collapsed.budgetAndApproval !== false} onToggle={() => toggleSection('budgetAndApproval')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-budgetHolder">Budget holder</label>
          <InputText
            id="rf-budgetHolder"
            value={form.extras.budgetHolder}
            maxLength={120}
            className={fieldError('budgetHolder') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('budgetHolder', e.target.value)}
            onBlur={() => touch('budgetHolder')}
          />
          {fieldHelp('budgetHolder')}
          {fieldError('budgetHolder') && <small className="p-error">{fieldError('budgetHolder')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-purchaseOrderNumber">Purchase order number</label>
          <InputText
            id="rf-purchaseOrderNumber"
            value={form.extras.purchaseOrderNumber}
            maxLength={120}
            className={fieldError('purchaseOrderNumber') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('purchaseOrderNumber', e.target.value)}
            onBlur={() => touch('purchaseOrderNumber')}
          />
          {fieldHelp('purchaseOrderNumber')}
          {fieldError('purchaseOrderNumber') && <small className="p-error">{fieldError('purchaseOrderNumber')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-capexOrOpex">Capex or opex</label>
          <InputText
            id="rf-capexOrOpex"
            value={form.extras.capexOrOpex}
            maxLength={120}
            className={fieldError('capexOrOpex') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('capexOrOpex', e.target.value)}
            onBlur={() => touch('capexOrOpex')}
          />
          {fieldHelp('capexOrOpex')}
          {fieldError('capexOrOpex') && <small className="p-error">{fieldError('capexOrOpex')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-rechargeToTenant">Recharge to tenant</label>
          <InputText
            id="rf-rechargeToTenant"
            value={form.extras.rechargeToTenant}
            maxLength={120}
            className={fieldError('rechargeToTenant') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('rechargeToTenant', e.target.value)}
            onBlur={() => touch('rechargeToTenant')}
          />
          {fieldHelp('rechargeToTenant')}
          {fieldError('rechargeToTenant') && <small className="p-error">{fieldError('rechargeToTenant')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-tenantReference">Tenant reference</label>
          <InputText
            id="rf-tenantReference"
            value={form.extras.tenantReference}
            maxLength={120}
            className={fieldError('tenantReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('tenantReference', e.target.value)}
            onBlur={() => touch('tenantReference')}
          />
          {fieldHelp('tenantReference')}
          {fieldError('tenantReference') && <small className="p-error">{fieldError('tenantReference')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-quoteRequiredFirst"
            checked={form.extras.quoteRequiredFirst}
            onChange={(e) => setExtra('quoteRequiredFirst', !!e.checked)}
          />
          <label htmlFor="rf-quoteRequiredFirst">Quote required first</label>
          {fieldHelp('quoteRequiredFirst')}
        </div>
      </div>
    </Fieldset>
  );

  /** Previous work */
  const renderPreviousWorkSection = () => (
    <Fieldset legend="Previous work" toggleable collapsed={collapsed.previousWork !== false} onToggle={() => toggleSection('previousWork')}>
      <div className="woh-form-grid">
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-previousWorkOrder"
            checked={form.extras.previousWorkOrder}
            onChange={(e) => setExtra('previousWorkOrder', !!e.checked)}
          />
          <label htmlFor="rf-previousWorkOrder">Previous work order</label>
          {fieldHelp('previousWorkOrder')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-sameFaultBefore"
            checked={form.extras.sameFaultBefore}
            onChange={(e) => setExtra('sameFaultBefore', !!e.checked)}
          />
          <label htmlFor="rf-sameFaultBefore">Same fault before</label>
          {fieldHelp('sameFaultBefore')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-previousContractor">Previous contractor</label>
          <InputText
            id="rf-previousContractor"
            value={form.extras.previousContractor}
            maxLength={120}
            className={fieldError('previousContractor') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('previousContractor', e.target.value)}
            onBlur={() => touch('previousContractor')}
          />
          {fieldHelp('previousContractor')}
          {fieldError('previousContractor') && <small className="p-error">{fieldError('previousContractor')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-previousFixNotes">Previous fix notes</label>
          <InputText
            id="rf-previousFixNotes"
            value={form.extras.previousFixNotes}
            maxLength={500}
            className={fieldError('previousFixNotes') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('previousFixNotes', e.target.value)}
            onBlur={() => touch('previousFixNotes')}
          />
          {fieldHelp('previousFixNotes')}
          {fieldError('previousFixNotes') && <small className="p-error">{fieldError('previousFixNotes')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-repeatVisit"
            checked={form.extras.repeatVisit}
            onChange={(e) => setExtra('repeatVisit', !!e.checked)}
          />
          <label htmlFor="rf-repeatVisit">Repeat visit</label>
          {fieldHelp('repeatVisit')}
        </div>
      </div>
    </Fieldset>
  );

  /** Equipment needed */
  const renderEquipmentNeededSection = () => (
    <Fieldset legend="Equipment needed" toggleable collapsed={collapsed.equipmentNeeded !== false} onToggle={() => toggleSection('equipmentNeeded')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-accessEquipment">Access equipment</label>
          <InputText
            id="rf-accessEquipment"
            value={form.extras.accessEquipment}
            maxLength={120}
            className={fieldError('accessEquipment') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('accessEquipment', e.target.value)}
            onBlur={() => touch('accessEquipment')}
          />
          {fieldHelp('accessEquipment')}
          {fieldError('accessEquipment') && <small className="p-error">{fieldError('accessEquipment')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-scaffoldRequired"
            checked={form.extras.scaffoldRequired}
            onChange={(e) => setExtra('scaffoldRequired', !!e.checked)}
          />
          <label htmlFor="rf-scaffoldRequired">Scaffold required</label>
          {fieldHelp('scaffoldRequired')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-mewpRequired"
            checked={form.extras.mewpRequired}
            onChange={(e) => setExtra('mewpRequired', !!e.checked)}
          />
          <label htmlFor="rf-mewpRequired">MEWP required</label>
          {fieldHelp('mewpRequired')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-specialistTools">Specialist tools</label>
          <InputText
            id="rf-specialistTools"
            value={form.extras.specialistTools}
            maxLength={120}
            className={fieldError('specialistTools') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('specialistTools', e.target.value)}
            onBlur={() => touch('specialistTools')}
          />
          {fieldHelp('specialistTools')}
          {fieldError('specialistTools') && <small className="p-error">{fieldError('specialistTools')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-sparesKnown">Spares known</label>
          <InputText
            id="rf-sparesKnown"
            value={form.extras.sparesKnown}
            maxLength={120}
            className={fieldError('sparesKnown') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('sparesKnown', e.target.value)}
            onBlur={() => touch('sparesKnown')}
          />
          {fieldHelp('sparesKnown')}
          {fieldError('sparesKnown') && <small className="p-error">{fieldError('sparesKnown')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-sparePartNumbers">Spare part numbers</label>
          <InputText
            id="rf-sparePartNumbers"
            value={form.extras.sparePartNumbers}
            maxLength={120}
            className={fieldError('sparePartNumbers') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('sparePartNumbers', e.target.value)}
            onBlur={() => touch('sparePartNumbers')}
          />
          {fieldHelp('sparePartNumbers')}
          {fieldError('sparePartNumbers') && <small className="p-error">{fieldError('sparePartNumbers')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Environmental */
  const renderEnvironmentalSection = () => (
    <Fieldset legend="Environmental" toggleable collapsed={collapsed.environmental !== false} onToggle={() => toggleSection('environmental')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-refrigerantType">Refrigerant type</label>
          <InputText
            id="rf-refrigerantType"
            value={form.extras.refrigerantType}
            maxLength={120}
            className={fieldError('refrigerantType') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('refrigerantType', e.target.value)}
            onBlur={() => touch('refrigerantType')}
          />
          {fieldHelp('refrigerantType')}
          {fieldError('refrigerantType') && <small className="p-error">{fieldError('refrigerantType')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-refrigerantQuantity">Refrigerant quantity</label>
          <InputText
            id="rf-refrigerantQuantity"
            value={form.extras.refrigerantQuantity}
            maxLength={120}
            className={fieldError('refrigerantQuantity') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('refrigerantQuantity', e.target.value)}
            onBlur={() => touch('refrigerantQuantity')}
          />
          {fieldHelp('refrigerantQuantity')}
          {fieldError('refrigerantQuantity') && <small className="p-error">{fieldError('refrigerantQuantity')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-oilOrFuelPresent"
            checked={form.extras.oilOrFuelPresent}
            onChange={(e) => setExtra('oilOrFuelPresent', !!e.checked)}
          />
          <label htmlFor="rf-oilOrFuelPresent">Oil or fuel present</label>
          {fieldHelp('oilOrFuelPresent')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-drainageNearby"
            checked={form.extras.drainageNearby}
            onChange={(e) => setExtra('drainageNearby', !!e.checked)}
          />
          <label htmlFor="rf-drainageNearby">Drainage nearby</label>
          {fieldHelp('drainageNearby')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-spillKitOnSite"
            checked={form.extras.spillKitOnSite}
            onChange={(e) => setExtra('spillKitOnSite', !!e.checked)}
          />
          <label htmlFor="rf-spillKitOnSite">Spill kit on site</label>
          {fieldHelp('spillKitOnSite')}
        </div>
      </div>
    </Fieldset>
  );

  /** IT and comms */
  const renderItAndCommsSection = () => (
    <Fieldset legend="IT and comms" toggleable collapsed={collapsed.itAndComms !== false} onToggle={() => toggleSection('itAndComms')}>
      <div className="woh-form-grid">
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-networkOutage"
            checked={form.extras.networkOutage}
            onChange={(e) => setExtra('networkOutage', !!e.checked)}
          />
          <label htmlFor="rf-networkOutage">Network outage</label>
          {fieldHelp('networkOutage')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-commsRoom">Comms room</label>
          <InputText
            id="rf-commsRoom"
            value={form.extras.commsRoom}
            maxLength={120}
            className={fieldError('commsRoom') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('commsRoom', e.target.value)}
            onBlur={() => touch('commsRoom')}
          />
          {fieldHelp('commsRoom')}
          {fieldError('commsRoom') && <small className="p-error">{fieldError('commsRoom')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-upsAffected"
            checked={form.extras.upsAffected}
            onChange={(e) => setExtra('upsAffected', !!e.checked)}
          />
          <label htmlFor="rf-upsAffected">UPS affected</label>
          {fieldHelp('upsAffected')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-bmsAlarm">BMS alarm</label>
          <InputText
            id="rf-bmsAlarm"
            value={form.extras.bmsAlarm}
            maxLength={120}
            className={fieldError('bmsAlarm') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('bmsAlarm', e.target.value)}
            onBlur={() => touch('bmsAlarm')}
          />
          {fieldHelp('bmsAlarm')}
          {fieldError('bmsAlarm') && <small className="p-error">{fieldError('bmsAlarm')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-bmsPointReference">BMS point reference</label>
          <InputText
            id="rf-bmsPointReference"
            value={form.extras.bmsPointReference}
            maxLength={120}
            className={fieldError('bmsPointReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('bmsPointReference', e.target.value)}
            onBlur={() => touch('bmsPointReference')}
          />
          {fieldHelp('bmsPointReference')}
          {fieldError('bmsPointReference') && <small className="p-error">{fieldError('bmsPointReference')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Tenant details */
  const renderTenantDetailsSection = () => (
    <Fieldset legend="Tenant details" toggleable collapsed={collapsed.tenantDetails !== false} onToggle={() => toggleSection('tenantDetails')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-tenantName">Tenant name</label>
          <InputText
            id="rf-tenantName"
            value={form.extras.tenantName}
            maxLength={120}
            className={fieldError('tenantName') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('tenantName', e.target.value)}
            onBlur={() => touch('tenantName')}
          />
          {fieldHelp('tenantName')}
          {fieldError('tenantName') && <small className="p-error">{fieldError('tenantName')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-unitNumber">Unit number</label>
          <InputText
            id="rf-unitNumber"
            value={form.extras.unitNumber}
            maxLength={120}
            className={fieldError('unitNumber') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('unitNumber', e.target.value)}
            onBlur={() => touch('unitNumber')}
          />
          {fieldHelp('unitNumber')}
          {fieldError('unitNumber') && <small className="p-error">{fieldError('unitNumber')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-tenantContact">Tenant contact</label>
          <InputText
            id="rf-tenantContact"
            value={form.extras.tenantContact}
            maxLength={120}
            className={fieldError('tenantContact') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('tenantContact', e.target.value)}
            onBlur={() => touch('tenantContact')}
          />
          {fieldHelp('tenantContact')}
          {fieldError('tenantContact') && <small className="p-error">{fieldError('tenantContact')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-tenantContactPhone">Tenant contact phone</label>
          <InputText
            id="rf-tenantContactPhone"
            value={form.extras.tenantContactPhone}
            maxLength={120}
            className={fieldError('tenantContactPhone') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('tenantContactPhone', e.target.value)}
            onBlur={() => touch('tenantContactPhone')}
          />
          {fieldHelp('tenantContactPhone')}
          {fieldError('tenantContactPhone') && <small className="p-error">{fieldError('tenantContactPhone')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-tenantNotified"
            checked={form.extras.tenantNotified}
            onChange={(e) => setExtra('tenantNotified', !!e.checked)}
          />
          <label htmlFor="rf-tenantNotified">Tenant notified</label>
          {fieldHelp('tenantNotified')}
        </div>
      </div>
    </Fieldset>
  );

  /** Security */
  const renderSecuritySection = () => (
    <Fieldset legend="Security" toggleable collapsed={collapsed.security !== false} onToggle={() => toggleSection('security')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-alarmCodeNeeded">Alarm code needed</label>
          <InputText
            id="rf-alarmCodeNeeded"
            value={form.extras.alarmCodeNeeded}
            maxLength={120}
            className={fieldError('alarmCodeNeeded') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('alarmCodeNeeded', e.target.value)}
            onBlur={() => touch('alarmCodeNeeded')}
          />
          {fieldHelp('alarmCodeNeeded')}
          {fieldError('alarmCodeNeeded') && <small className="p-error">{fieldError('alarmCodeNeeded')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-cctvAffected"
            checked={form.extras.cctvAffected}
            onChange={(e) => setExtra('cctvAffected', !!e.checked)}
          />
          <label htmlFor="rf-cctvAffected">CCTV affected</label>
          {fieldHelp('cctvAffected')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-doorAccessAffected"
            checked={form.extras.doorAccessAffected}
            onChange={(e) => setExtra('doorAccessAffected', !!e.checked)}
          />
          <label htmlFor="rf-doorAccessAffected">Door access affected</label>
          {fieldHelp('doorAccessAffected')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-keysToCollect">Keys to collect</label>
          <InputText
            id="rf-keysToCollect"
            value={form.extras.keysToCollect}
            maxLength={120}
            className={fieldError('keysToCollect') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('keysToCollect', e.target.value)}
            onBlur={() => touch('keysToCollect')}
          />
          {fieldHelp('keysToCollect')}
          {fieldError('keysToCollect') && <small className="p-error">{fieldError('keysToCollect')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-securityCompany">Security company</label>
          <InputText
            id="rf-securityCompany"
            value={form.extras.securityCompany}
            maxLength={120}
            className={fieldError('securityCompany') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('securityCompany', e.target.value)}
            onBlur={() => touch('securityCompany')}
          />
          {fieldHelp('securityCompany')}
          {fieldError('securityCompany') && <small className="p-error">{fieldError('securityCompany')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Fire systems */
  const renderFireSystemsSection = () => (
    <Fieldset legend="Fire systems" toggleable collapsed={collapsed.fireSystems !== false} onToggle={() => toggleSection('fireSystems')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-panelZone">Panel zone</label>
          <InputText
            id="rf-panelZone"
            value={form.extras.panelZone}
            maxLength={120}
            className={fieldError('panelZone') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('panelZone', e.target.value)}
            onBlur={() => touch('panelZone')}
          />
          {fieldHelp('panelZone')}
          {fieldError('panelZone') && <small className="p-error">{fieldError('panelZone')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-deviceAddress">Device address</label>
          <InputText
            id="rf-deviceAddress"
            value={form.extras.deviceAddress}
            maxLength={120}
            className={fieldError('deviceAddress') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('deviceAddress', e.target.value)}
            onBlur={() => touch('deviceAddress')}
          />
          {fieldHelp('deviceAddress')}
          {fieldError('deviceAddress') && <small className="p-error">{fieldError('deviceAddress')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-fireAlarmDisabled"
            checked={form.extras.fireAlarmDisabled}
            onChange={(e) => setExtra('fireAlarmDisabled', !!e.checked)}
          />
          <label htmlFor="rf-fireAlarmDisabled">Fire alarm disabled</label>
          {fieldHelp('fireAlarmDisabled')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-fireOfficerInformed"
            checked={form.extras.fireOfficerInformed}
            onChange={(e) => setExtra('fireOfficerInformed', !!e.checked)}
          />
          <label htmlFor="rf-fireOfficerInformed">Fire officer informed</label>
          {fieldHelp('fireOfficerInformed')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-sprinklerAffected"
            checked={form.extras.sprinklerAffected}
            onChange={(e) => setExtra('sprinklerAffected', !!e.checked)}
          />
          <label htmlFor="rf-sprinklerAffected">Sprinkler affected</label>
          {fieldHelp('sprinklerAffected')}
        </div>
      </div>
    </Fieldset>
  );

  /** Water hygiene */
  const renderWaterHygieneSection = () => (
    <Fieldset legend="Water hygiene" toggleable collapsed={collapsed.waterHygiene !== false} onToggle={() => toggleSection('waterHygiene')}>
      <div className="woh-form-grid">
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-legionellaRisk"
            checked={form.extras.legionellaRisk}
            onChange={(e) => setExtra('legionellaRisk', !!e.checked)}
          />
          <label htmlFor="rf-legionellaRisk">Legionella risk</label>
          {fieldHelp('legionellaRisk')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-outletType">Outlet type</label>
          <InputText
            id="rf-outletType"
            value={form.extras.outletType}
            maxLength={120}
            className={fieldError('outletType') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('outletType', e.target.value)}
            onBlur={() => touch('outletType')}
          />
          {fieldHelp('outletType')}
          {fieldError('outletType') && <small className="p-error">{fieldError('outletType')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-temperatureReading">Temperature reading</label>
          <InputText
            id="rf-temperatureReading"
            value={form.extras.temperatureReading}
            maxLength={120}
            className={fieldError('temperatureReading') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('temperatureReading', e.target.value)}
            onBlur={() => touch('temperatureReading')}
          />
          {fieldHelp('temperatureReading')}
          {fieldError('temperatureReading') && <small className="p-error">{fieldError('temperatureReading')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-flushingRecord">Flushing record</label>
          <InputText
            id="rf-flushingRecord"
            value={form.extras.flushingRecord}
            maxLength={120}
            className={fieldError('flushingRecord') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('flushingRecord', e.target.value)}
            onBlur={() => touch('flushingRecord')}
          />
          {fieldHelp('flushingRecord')}
          {fieldError('flushingRecord') && <small className="p-error">{fieldError('flushingRecord')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-waterTankReference">Water tank reference</label>
          <InputText
            id="rf-waterTankReference"
            value={form.extras.waterTankReference}
            maxLength={120}
            className={fieldError('waterTankReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('waterTankReference', e.target.value)}
            onBlur={() => touch('waterTankReference')}
          />
          {fieldHelp('waterTankReference')}
          {fieldError('waterTankReference') && <small className="p-error">{fieldError('waterTankReference')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Lifts and escalators */
  const renderLiftsAndEscalatorsSection = () => (
    <Fieldset legend="Lifts and escalators" toggleable collapsed={collapsed.liftsAndEscalators !== false} onToggle={() => toggleSection('liftsAndEscalators')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-liftNumber">Lift number</label>
          <InputText
            id="rf-liftNumber"
            value={form.extras.liftNumber}
            maxLength={120}
            className={fieldError('liftNumber') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('liftNumber', e.target.value)}
            onBlur={() => touch('liftNumber')}
          />
          {fieldHelp('liftNumber')}
          {fieldError('liftNumber') && <small className="p-error">{fieldError('liftNumber')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-passengersTrapped"
            checked={form.extras.passengersTrapped}
            onChange={(e) => setExtra('passengersTrapped', !!e.checked)}
          />
          <label htmlFor="rf-passengersTrapped">Passengers trapped</label>
          {fieldHelp('passengersTrapped')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-liftEngineerCalled"
            checked={form.extras.liftEngineerCalled}
            onChange={(e) => setExtra('liftEngineerCalled', !!e.checked)}
          />
          <label htmlFor="rf-liftEngineerCalled">Lift engineer called</label>
          {fieldHelp('liftEngineerCalled')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-outOfServiceSign">Out of service sign</label>
          <InputText
            id="rf-outOfServiceSign"
            value={form.extras.outOfServiceSign}
            maxLength={120}
            className={fieldError('outOfServiceSign') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('outOfServiceSign', e.target.value)}
            onBlur={() => touch('outOfServiceSign')}
          />
          {fieldHelp('outOfServiceSign')}
          {fieldError('outOfServiceSign') && <small className="p-error">{fieldError('outOfServiceSign')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-insuranceInspectionDue">Insurance inspection due</label>
          <InputText
            id="rf-insuranceInspectionDue"
            value={form.extras.insuranceInspectionDue}
            maxLength={120}
            className={fieldError('insuranceInspectionDue') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('insuranceInspectionDue', e.target.value)}
            onBlur={() => touch('insuranceInspectionDue')}
          />
          {fieldHelp('insuranceInspectionDue')}
          {fieldError('insuranceInspectionDue') && <small className="p-error">{fieldError('insuranceInspectionDue')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Roofing */
  const renderRoofingSection = () => (
    <Fieldset legend="Roofing" toggleable collapsed={collapsed.roofing !== false} onToggle={() => toggleSection('roofing')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-roofType">Roof type</label>
          <InputText
            id="rf-roofType"
            value={form.extras.roofType}
            maxLength={120}
            className={fieldError('roofType') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('roofType', e.target.value)}
            onBlur={() => touch('roofType')}
          />
          {fieldHelp('roofType')}
          {fieldError('roofType') && <small className="p-error">{fieldError('roofType')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-leakLocation">Leak location</label>
          <InputText
            id="rf-leakLocation"
            value={form.extras.leakLocation}
            maxLength={120}
            className={fieldError('leakLocation') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('leakLocation', e.target.value)}
            onBlur={() => touch('leakLocation')}
          />
          {fieldHelp('leakLocation')}
          {fieldError('leakLocation') && <small className="p-error">{fieldError('leakLocation')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-weatherDependent"
            checked={form.extras.weatherDependent}
            onChange={(e) => setExtra('weatherDependent', !!e.checked)}
          />
          <label htmlFor="rf-weatherDependent">Weather dependent</label>
          {fieldHelp('weatherDependent')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-gutterBlocked">Gutter blocked</label>
          <InputText
            id="rf-gutterBlocked"
            value={form.extras.gutterBlocked}
            maxLength={120}
            className={fieldError('gutterBlocked') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('gutterBlocked', e.target.value)}
            onBlur={() => touch('gutterBlocked')}
          />
          {fieldHelp('gutterBlocked')}
          {fieldError('gutterBlocked') && <small className="p-error">{fieldError('gutterBlocked')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-roofAnchorPoints">Roof anchor points</label>
          <InputText
            id="rf-roofAnchorPoints"
            value={form.extras.roofAnchorPoints}
            maxLength={120}
            className={fieldError('roofAnchorPoints') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('roofAnchorPoints', e.target.value)}
            onBlur={() => touch('roofAnchorPoints')}
          />
          {fieldHelp('roofAnchorPoints')}
          {fieldError('roofAnchorPoints') && <small className="p-error">{fieldError('roofAnchorPoints')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Grounds */
  const renderGroundsSection = () => (
    <Fieldset legend="Grounds" toggleable collapsed={collapsed.grounds !== false} onToggle={() => toggleSection('grounds')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-externalArea">External area</label>
          <InputText
            id="rf-externalArea"
            value={form.extras.externalArea}
            maxLength={120}
            className={fieldError('externalArea') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('externalArea', e.target.value)}
            onBlur={() => touch('externalArea')}
          />
          {fieldHelp('externalArea')}
          {fieldError('externalArea') && <small className="p-error">{fieldError('externalArea')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-tripHazard"
            checked={form.extras.tripHazard}
            onChange={(e) => setExtra('tripHazard', !!e.checked)}
          />
          <label htmlFor="rf-tripHazard">Trip hazard</label>
          {fieldHelp('tripHazard')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-barrierNeeded"
            checked={form.extras.barrierNeeded}
            onChange={(e) => setExtra('barrierNeeded', !!e.checked)}
          />
          <label htmlFor="rf-barrierNeeded">Barrier needed</label>
          {fieldHelp('barrierNeeded')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-grittingNeeded"
            checked={form.extras.grittingNeeded}
            onChange={(e) => setExtra('grittingNeeded', !!e.checked)}
          />
          <label htmlFor="rf-grittingNeeded">Gritting needed</label>
          {fieldHelp('grittingNeeded')}
        </div>
      </div>
    </Fieldset>
  );

  /** Cleaning */
  const renderCleaningSection = () => (
    <Fieldset legend="Cleaning" toggleable collapsed={collapsed.cleaning !== false} onToggle={() => toggleSection('cleaning')}>
      <div className="woh-form-grid">
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-deepCleanNeeded"
            checked={form.extras.deepCleanNeeded}
            onChange={(e) => setExtra('deepCleanNeeded', !!e.checked)}
          />
          <label htmlFor="rf-deepCleanNeeded">Deep clean needed</label>
          {fieldHelp('deepCleanNeeded')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-biohazard"
            checked={form.extras.biohazard}
            onChange={(e) => setExtra('biohazard', !!e.checked)}
          />
          <label htmlFor="rf-biohazard">Biohazard</label>
          {fieldHelp('biohazard')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-wasteRemoval">Waste removal</label>
          <InputText
            id="rf-wasteRemoval"
            value={form.extras.wasteRemoval}
            maxLength={120}
            className={fieldError('wasteRemoval') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('wasteRemoval', e.target.value)}
            onBlur={() => touch('wasteRemoval')}
          />
          {fieldHelp('wasteRemoval')}
          {fieldError('wasteRemoval') && <small className="p-error">{fieldError('wasteRemoval')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-specialistCleaning">Specialist cleaning</label>
          <InputText
            id="rf-specialistCleaning"
            value={form.extras.specialistCleaning}
            maxLength={120}
            className={fieldError('specialistCleaning') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('specialistCleaning', e.target.value)}
            onBlur={() => touch('specialistCleaning')}
          />
          {fieldHelp('specialistCleaning')}
          {fieldError('specialistCleaning') && <small className="p-error">{fieldError('specialistCleaning')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Attachments */
  const renderAttachmentsSection = () => (
    <Fieldset legend="Attachments" toggleable collapsed={collapsed.attachments !== false} onToggle={() => toggleSection('attachments')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-photo1Reference">Photo 1 reference</label>
          <InputText
            id="rf-photo1Reference"
            value={form.extras.photo1Reference}
            maxLength={120}
            className={fieldError('photo1Reference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('photo1Reference', e.target.value)}
            onBlur={() => touch('photo1Reference')}
          />
          {fieldHelp('photo1Reference')}
          {fieldError('photo1Reference') && <small className="p-error">{fieldError('photo1Reference')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-photo2Reference">Photo 2 reference</label>
          <InputText
            id="rf-photo2Reference"
            value={form.extras.photo2Reference}
            maxLength={120}
            className={fieldError('photo2Reference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('photo2Reference', e.target.value)}
            onBlur={() => touch('photo2Reference')}
          />
          {fieldHelp('photo2Reference')}
          {fieldError('photo2Reference') && <small className="p-error">{fieldError('photo2Reference')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-drawingReference">Drawing reference</label>
          <InputText
            id="rf-drawingReference"
            value={form.extras.drawingReference}
            maxLength={120}
            className={fieldError('drawingReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('drawingReference', e.target.value)}
            onBlur={() => touch('drawingReference')}
          />
          {fieldHelp('drawingReference')}
          {fieldError('drawingReference') && <small className="p-error">{fieldError('drawingReference')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-reportReference">Report reference</label>
          <InputText
            id="rf-reportReference"
            value={form.extras.reportReference}
            maxLength={120}
            className={fieldError('reportReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('reportReference', e.target.value)}
            onBlur={() => touch('reportReference')}
          />
          {fieldHelp('reportReference')}
          {fieldError('reportReference') && <small className="p-error">{fieldError('reportReference')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Pest control */
  const renderPestControlSection = () => (
    <Fieldset legend="Pest control" toggleable collapsed={collapsed.pestControl !== false} onToggle={() => toggleSection('pestControl')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-pestType">Pest type</label>
          <InputText
            id="rf-pestType"
            value={form.extras.pestType}
            maxLength={120}
            className={fieldError('pestType') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('pestType', e.target.value)}
            onBlur={() => touch('pestType')}
          />
          {fieldHelp('pestType')}
          {fieldError('pestType') && <small className="p-error">{fieldError('pestType')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-sightingsLocation">Sightings location</label>
          <InputText
            id="rf-sightingsLocation"
            value={form.extras.sightingsLocation}
            maxLength={120}
            className={fieldError('sightingsLocation') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('sightingsLocation', e.target.value)}
            onBlur={() => touch('sightingsLocation')}
          />
          {fieldHelp('sightingsLocation')}
          {fieldError('sightingsLocation') && <small className="p-error">{fieldError('sightingsLocation')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-foodAreaAffected">Food area affected</label>
          <InputText
            id="rf-foodAreaAffected"
            value={form.extras.foodAreaAffected}
            maxLength={120}
            className={fieldError('foodAreaAffected') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('foodAreaAffected', e.target.value)}
            onBlur={() => touch('foodAreaAffected')}
          />
          {fieldHelp('foodAreaAffected')}
          {fieldError('foodAreaAffected') && <small className="p-error">{fieldError('foodAreaAffected')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-contractorVisitedBefore"
            checked={form.extras.contractorVisitedBefore}
            onChange={(e) => setExtra('contractorVisitedBefore', !!e.checked)}
          />
          <label htmlFor="rf-contractorVisitedBefore">Contractor visited before</label>
          {fieldHelp('contractorVisitedBefore')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-baitStationsPresent"
            checked={form.extras.baitStationsPresent}
            onChange={(e) => setExtra('baitStationsPresent', !!e.checked)}
          />
          <label htmlFor="rf-baitStationsPresent">Bait stations present</label>
          {fieldHelp('baitStationsPresent')}
        </div>
      </div>
    </Fieldset>
  );

  /** Drainage */
  const renderDrainageSection = () => (
    <Fieldset legend="Drainage" toggleable collapsed={collapsed.drainage !== false} onToggle={() => toggleSection('drainage')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-drainLocation">Drain location</label>
          <InputText
            id="rf-drainLocation"
            value={form.extras.drainLocation}
            maxLength={120}
            className={fieldError('drainLocation') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('drainLocation', e.target.value)}
            onBlur={() => touch('drainLocation')}
          />
          {fieldHelp('drainLocation')}
          {fieldError('drainLocation') && <small className="p-error">{fieldError('drainLocation')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-blockageVisible"
            checked={form.extras.blockageVisible}
            onChange={(e) => setExtra('blockageVisible', !!e.checked)}
          />
          <label htmlFor="rf-blockageVisible">Blockage visible</label>
          {fieldHelp('blockageVisible')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-sewagePresent"
            checked={form.extras.sewagePresent}
            onChange={(e) => setExtra('sewagePresent', !!e.checked)}
          />
          <label htmlFor="rf-sewagePresent">Sewage present</label>
          {fieldHelp('sewagePresent')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-cctvSurveyNeeded"
            checked={form.extras.cctvSurveyNeeded}
            onChange={(e) => setExtra('cctvSurveyNeeded', !!e.checked)}
          />
          <label htmlFor="rf-cctvSurveyNeeded">CCTV survey needed</label>
          {fieldHelp('cctvSurveyNeeded')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-manholeReference">Manhole reference</label>
          <InputText
            id="rf-manholeReference"
            value={form.extras.manholeReference}
            maxLength={120}
            className={fieldError('manholeReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('manholeReference', e.target.value)}
            onBlur={() => touch('manholeReference')}
          />
          {fieldHelp('manholeReference')}
          {fieldError('manholeReference') && <small className="p-error">{fieldError('manholeReference')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Glazing */
  const renderGlazingSection = () => (
    <Fieldset legend="Glazing" toggleable collapsed={collapsed.glazing !== false} onToggle={() => toggleSection('glazing')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-windowReference">Window reference</label>
          <InputText
            id="rf-windowReference"
            value={form.extras.windowReference}
            maxLength={120}
            className={fieldError('windowReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('windowReference', e.target.value)}
            onBlur={() => touch('windowReference')}
          />
          {fieldHelp('windowReference')}
          {fieldError('windowReference') && <small className="p-error">{fieldError('windowReference')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-glassType">Glass type</label>
          <InputText
            id="rf-glassType"
            value={form.extras.glassType}
            maxLength={120}
            className={fieldError('glassType') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('glassType', e.target.value)}
            onBlur={() => touch('glassType')}
          />
          {fieldHelp('glassType')}
          {fieldError('glassType') && <small className="p-error">{fieldError('glassType')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-paneSize">Pane size</label>
          <InputText
            id="rf-paneSize"
            value={form.extras.paneSize}
            maxLength={120}
            className={fieldError('paneSize') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('paneSize', e.target.value)}
            onBlur={() => touch('paneSize')}
          />
          {fieldHelp('paneSize')}
          {fieldError('paneSize') && <small className="p-error">{fieldError('paneSize')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-safetyFilmRequired"
            checked={form.extras.safetyFilmRequired}
            onChange={(e) => setExtra('safetyFilmRequired', !!e.checked)}
          />
          <label htmlFor="rf-safetyFilmRequired">Safety film required</label>
          {fieldHelp('safetyFilmRequired')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-boardingUpNeeded"
            checked={form.extras.boardingUpNeeded}
            onChange={(e) => setExtra('boardingUpNeeded', !!e.checked)}
          />
          <label htmlFor="rf-boardingUpNeeded">Boarding up needed</label>
          {fieldHelp('boardingUpNeeded')}
        </div>
      </div>
    </Fieldset>
  );

  /** Doors and locks */
  const renderDoorsAndLocksSection = () => (
    <Fieldset legend="Doors and locks" toggleable collapsed={collapsed.doorsAndLocks !== false} onToggle={() => toggleSection('doorsAndLocks')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-doorReference">Door reference</label>
          <InputText
            id="rf-doorReference"
            value={form.extras.doorReference}
            maxLength={120}
            className={fieldError('doorReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('doorReference', e.target.value)}
            onBlur={() => touch('doorReference')}
          />
          {fieldHelp('doorReference')}
          {fieldError('doorReference') && <small className="p-error">{fieldError('doorReference')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-lockType">Lock type</label>
          <InputText
            id="rf-lockType"
            value={form.extras.lockType}
            maxLength={120}
            className={fieldError('lockType') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('lockType', e.target.value)}
            onBlur={() => touch('lockType')}
          />
          {fieldHelp('lockType')}
          {fieldError('lockType') && <small className="p-error">{fieldError('lockType')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-masterKeySystem">Master key system</label>
          <InputText
            id="rf-masterKeySystem"
            value={form.extras.masterKeySystem}
            maxLength={120}
            className={fieldError('masterKeySystem') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('masterKeySystem', e.target.value)}
            onBlur={() => touch('masterKeySystem')}
          />
          {fieldHelp('masterKeySystem')}
          {fieldError('masterKeySystem') && <small className="p-error">{fieldError('masterKeySystem')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-fireDoor">Fire door</label>
          <InputText
            id="rf-fireDoor"
            value={form.extras.fireDoor}
            maxLength={120}
            className={fieldError('fireDoor') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('fireDoor', e.target.value)}
            onBlur={() => touch('fireDoor')}
          />
          {fieldHelp('fireDoor')}
          {fieldError('fireDoor') && <small className="p-error">{fieldError('fireDoor')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-automaticOpener">Automatic opener</label>
          <InputText
            id="rf-automaticOpener"
            value={form.extras.automaticOpener}
            maxLength={120}
            className={fieldError('automaticOpener') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('automaticOpener', e.target.value)}
            onBlur={() => touch('automaticOpener')}
          />
          {fieldHelp('automaticOpener')}
          {fieldError('automaticOpener') && <small className="p-error">{fieldError('automaticOpener')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Car park */
  const renderCarParkSection = () => (
    <Fieldset legend="Car park" toggleable collapsed={collapsed.carPark !== false} onToggle={() => toggleSection('carPark')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-bayNumbers">Bay numbers</label>
          <InputText
            id="rf-bayNumbers"
            value={form.extras.bayNumbers}
            maxLength={120}
            className={fieldError('bayNumbers') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('bayNumbers', e.target.value)}
            onBlur={() => touch('bayNumbers')}
          />
          {fieldHelp('bayNumbers')}
          {fieldError('bayNumbers') && <small className="p-error">{fieldError('bayNumbers')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-barrierAffected"
            checked={form.extras.barrierAffected}
            onChange={(e) => setExtra('barrierAffected', !!e.checked)}
          />
          <label htmlFor="rf-barrierAffected">Barrier affected</label>
          {fieldHelp('barrierAffected')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-lightingAffected"
            checked={form.extras.lightingAffected}
            onChange={(e) => setExtra('lightingAffected', !!e.checked)}
          />
          <label htmlFor="rf-lightingAffected">Lighting affected</label>
          {fieldHelp('lightingAffected')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-lineMarkingNeeded"
            checked={form.extras.lineMarkingNeeded}
            onChange={(e) => setExtra('lineMarkingNeeded', !!e.checked)}
          />
          <label htmlFor="rf-lineMarkingNeeded">Line marking needed</label>
          {fieldHelp('lineMarkingNeeded')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-evChargerReference">EV charger reference</label>
          <InputText
            id="rf-evChargerReference"
            value={form.extras.evChargerReference}
            maxLength={120}
            className={fieldError('evChargerReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('evChargerReference', e.target.value)}
            onBlur={() => touch('evChargerReference')}
          />
          {fieldHelp('evChargerReference')}
          {fieldError('evChargerReference') && <small className="p-error">{fieldError('evChargerReference')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Catering equipment */
  const renderCateringEquipmentSection = () => (
    <Fieldset legend="Catering equipment" toggleable collapsed={collapsed.cateringEquipment !== false} onToggle={() => toggleSection('cateringEquipment')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-applianceType">Appliance type</label>
          <InputText
            id="rf-applianceType"
            value={form.extras.applianceType}
            maxLength={120}
            className={fieldError('applianceType') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('applianceType', e.target.value)}
            onBlur={() => touch('applianceType')}
          />
          {fieldHelp('applianceType')}
          {fieldError('applianceType') && <small className="p-error">{fieldError('applianceType')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-gasOrElectric">Gas or electric</label>
          <InputText
            id="rf-gasOrElectric"
            value={form.extras.gasOrElectric}
            maxLength={120}
            className={fieldError('gasOrElectric') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('gasOrElectric', e.target.value)}
            onBlur={() => touch('gasOrElectric')}
          />
          {fieldHelp('gasOrElectric')}
          {fieldError('gasOrElectric') && <small className="p-error">{fieldError('gasOrElectric')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-gasSafeEngineerNeeded"
            checked={form.extras.gasSafeEngineerNeeded}
            onChange={(e) => setExtra('gasSafeEngineerNeeded', !!e.checked)}
          />
          <label htmlFor="rf-gasSafeEngineerNeeded">Gas safe engineer needed</label>
          {fieldHelp('gasSafeEngineerNeeded')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-foodSafetyRisk"
            checked={form.extras.foodSafetyRisk}
            onChange={(e) => setExtra('foodSafetyRisk', !!e.checked)}
          />
          <label htmlFor="rf-foodSafetyRisk">Food safety risk</label>
          {fieldHelp('foodSafetyRisk')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-extractionAffected"
            checked={form.extras.extractionAffected}
            onChange={(e) => setExtra('extractionAffected', !!e.checked)}
          />
          <label htmlFor="rf-extractionAffected">Extraction affected</label>
          {fieldHelp('extractionAffected')}
        </div>
      </div>
    </Fieldset>
  );

  /** Signage */
  const renderSignageSection = () => (
    <Fieldset legend="Signage" toggleable collapsed={collapsed.signage !== false} onToggle={() => toggleSection('signage')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-signLocation">Sign location</label>
          <InputText
            id="rf-signLocation"
            value={form.extras.signLocation}
            maxLength={120}
            className={fieldError('signLocation') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('signLocation', e.target.value)}
            onBlur={() => touch('signLocation')}
          />
          {fieldHelp('signLocation')}
          {fieldError('signLocation') && <small className="p-error">{fieldError('signLocation')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-signType">Sign type</label>
          <InputText
            id="rf-signType"
            value={form.extras.signType}
            maxLength={120}
            className={fieldError('signType') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('signType', e.target.value)}
            onBlur={() => touch('signType')}
          />
          {fieldHelp('signType')}
          {fieldError('signType') && <small className="p-error">{fieldError('signType')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-illuminated">Illuminated</label>
          <InputText
            id="rf-illuminated"
            value={form.extras.illuminated}
            maxLength={120}
            className={fieldError('illuminated') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('illuminated', e.target.value)}
            onBlur={() => touch('illuminated')}
          />
          {fieldHelp('illuminated')}
          {fieldError('illuminated') && <small className="p-error">{fieldError('illuminated')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-brandApprovalNeeded"
            checked={form.extras.brandApprovalNeeded}
            onChange={(e) => setExtra('brandApprovalNeeded', !!e.checked)}
          />
          <label htmlFor="rf-brandApprovalNeeded">Brand approval needed</label>
          {fieldHelp('brandApprovalNeeded')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-planningConsentReference">Planning consent reference</label>
          <InputText
            id="rf-planningConsentReference"
            value={form.extras.planningConsentReference}
            maxLength={120}
            className={fieldError('planningConsentReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('planningConsentReference', e.target.value)}
            onBlur={() => touch('planningConsentReference')}
          />
          {fieldHelp('planningConsentReference')}
          {fieldError('planningConsentReference') && <small className="p-error">{fieldError('planningConsentReference')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Accessibility */
  const renderAccessibilitySection = () => (
    <Fieldset legend="Accessibility" toggleable collapsed={collapsed.accessibility !== false} onToggle={() => toggleSection('accessibility')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-accessibleRouteAffected">Accessible route affected</label>
          <InputText
            id="rf-accessibleRouteAffected"
            value={form.extras.accessibleRouteAffected}
            maxLength={120}
            className={fieldError('accessibleRouteAffected') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('accessibleRouteAffected', e.target.value)}
            onBlur={() => touch('accessibleRouteAffected')}
          />
          {fieldHelp('accessibleRouteAffected')}
          {fieldError('accessibleRouteAffected') && <small className="p-error">{fieldError('accessibleRouteAffected')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-hearingLoopAffected"
            checked={form.extras.hearingLoopAffected}
            onChange={(e) => setExtra('hearingLoopAffected', !!e.checked)}
          />
          <label htmlFor="rf-hearingLoopAffected">Hearing loop affected</label>
          {fieldHelp('hearingLoopAffected')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-accessibleToiletAffected"
            checked={form.extras.accessibleToiletAffected}
            onChange={(e) => setExtra('accessibleToiletAffected', !!e.checked)}
          />
          <label htmlFor="rf-accessibleToiletAffected">Accessible toilet affected</label>
          {fieldHelp('accessibleToiletAffected')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-temporaryAlternativeProvided">Temporary alternative provided</label>
          <InputText
            id="rf-temporaryAlternativeProvided"
            value={form.extras.temporaryAlternativeProvided}
            maxLength={120}
            className={fieldError('temporaryAlternativeProvided') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('temporaryAlternativeProvided', e.target.value)}
            onBlur={() => touch('temporaryAlternativeProvided')}
          />
          {fieldHelp('temporaryAlternativeProvided')}
          {fieldError('temporaryAlternativeProvided') && <small className="p-error">{fieldError('temporaryAlternativeProvided')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Furniture */
  const renderFurnitureSection = () => (
    <Fieldset legend="Furniture" toggleable collapsed={collapsed.furniture !== false} onToggle={() => toggleSection('furniture')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-itemType">Item type</label>
          <InputText
            id="rf-itemType"
            value={form.extras.itemType}
            maxLength={120}
            className={fieldError('itemType') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('itemType', e.target.value)}
            onBlur={() => touch('itemType')}
          />
          {fieldHelp('itemType')}
          {fieldError('itemType') && <small className="p-error">{fieldError('itemType')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-quantityAffected">Quantity affected</label>
          <InputText
            id="rf-quantityAffected"
            value={form.extras.quantityAffected}
            maxLength={120}
            className={fieldError('quantityAffected') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('quantityAffected', e.target.value)}
            onBlur={() => touch('quantityAffected')}
          />
          {fieldHelp('quantityAffected')}
          {fieldError('quantityAffected') && <small className="p-error">{fieldError('quantityAffected')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-assetLabels">Asset labels</label>
          <InputText
            id="rf-assetLabels"
            value={form.extras.assetLabels}
            maxLength={120}
            className={fieldError('assetLabels') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('assetLabels', e.target.value)}
            onBlur={() => touch('assetLabels')}
          />
          {fieldHelp('assetLabels')}
          {fieldError('assetLabels') && <small className="p-error">{fieldError('assetLabels')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-disposalNeeded"
            checked={form.extras.disposalNeeded}
            onChange={(e) => setExtra('disposalNeeded', !!e.checked)}
          />
          <label htmlFor="rf-disposalNeeded">Disposal needed</label>
          {fieldHelp('disposalNeeded')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-replacementBudgetCode">Replacement budget code</label>
          <InputText
            id="rf-replacementBudgetCode"
            value={form.extras.replacementBudgetCode}
            maxLength={120}
            className={fieldError('replacementBudgetCode') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('replacementBudgetCode', e.target.value)}
            onBlur={() => touch('replacementBudgetCode')}
          />
          {fieldHelp('replacementBudgetCode')}
          {fieldError('replacementBudgetCode') && <small className="p-error">{fieldError('replacementBudgetCode')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Decoration */
  const renderDecorationSection = () => (
    <Fieldset legend="Decoration" toggleable collapsed={collapsed.decoration !== false} onToggle={() => toggleSection('decoration')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-roomList">Room list</label>
          <InputText
            id="rf-roomList"
            value={form.extras.roomList}
            maxLength={120}
            className={fieldError('roomList') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('roomList', e.target.value)}
            onBlur={() => touch('roomList')}
          />
          {fieldHelp('roomList')}
          {fieldError('roomList') && <small className="p-error">{fieldError('roomList')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-paintColourCode">Paint colour code</label>
          <InputText
            id="rf-paintColourCode"
            value={form.extras.paintColourCode}
            maxLength={120}
            className={fieldError('paintColourCode') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('paintColourCode', e.target.value)}
            onBlur={() => touch('paintColourCode')}
          />
          {fieldHelp('paintColourCode')}
          {fieldError('paintColourCode') && <small className="p-error">{fieldError('paintColourCode')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-surfaceType">Surface type</label>
          <InputText
            id="rf-surfaceType"
            value={form.extras.surfaceType}
            maxLength={120}
            className={fieldError('surfaceType') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('surfaceType', e.target.value)}
            onBlur={() => touch('surfaceType')}
          />
          {fieldHelp('surfaceType')}
          {fieldError('surfaceType') && <small className="p-error">{fieldError('surfaceType')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-outOfHoursOnly">Out of hours only</label>
          <InputText
            id="rf-outOfHoursOnly"
            value={form.extras.outOfHoursOnly}
            maxLength={120}
            className={fieldError('outOfHoursOnly') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('outOfHoursOnly', e.target.value)}
            onBlur={() => touch('outOfHoursOnly')}
          />
          {fieldHelp('outOfHoursOnly')}
          {fieldError('outOfHoursOnly') && <small className="p-error">{fieldError('outOfHoursOnly')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-furnitureToMove">Furniture to move</label>
          <InputText
            id="rf-furnitureToMove"
            value={form.extras.furnitureToMove}
            maxLength={120}
            className={fieldError('furnitureToMove') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('furnitureToMove', e.target.value)}
            onBlur={() => touch('furnitureToMove')}
          />
          {fieldHelp('furnitureToMove')}
          {fieldError('furnitureToMove') && <small className="p-error">{fieldError('furnitureToMove')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Flooring */
  const renderFlooringSection = () => (
    <Fieldset legend="Flooring" toggleable collapsed={collapsed.flooring !== false} onToggle={() => toggleSection('flooring')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-floorType">Floor type</label>
          <InputText
            id="rf-floorType"
            value={form.extras.floorType}
            maxLength={120}
            className={fieldError('floorType') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('floorType', e.target.value)}
            onBlur={() => touch('floorType')}
          />
          {fieldHelp('floorType')}
          {fieldError('floorType') && <small className="p-error">{fieldError('floorType')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-areaInSquareMetres">Area in square metres</label>
          <InputText
            id="rf-areaInSquareMetres"
            value={form.extras.areaInSquareMetres}
            maxLength={120}
            className={fieldError('areaInSquareMetres') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('areaInSquareMetres', e.target.value)}
            onBlur={() => touch('areaInSquareMetres')}
          />
          {fieldHelp('areaInSquareMetres')}
          {fieldError('areaInSquareMetres') && <small className="p-error">{fieldError('areaInSquareMetres')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-tripHazardPresent"
            checked={form.extras.tripHazardPresent}
            onChange={(e) => setExtra('tripHazardPresent', !!e.checked)}
          />
          <label htmlFor="rf-tripHazardPresent">Trip hazard present</label>
          {fieldHelp('tripHazardPresent')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-moistureReading">Moisture reading</label>
          <InputText
            id="rf-moistureReading"
            value={form.extras.moistureReading}
            maxLength={120}
            className={fieldError('moistureReading') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('moistureReading', e.target.value)}
            onBlur={() => touch('moistureReading')}
          />
          {fieldHelp('moistureReading')}
          {fieldError('moistureReading') && <small className="p-error">{fieldError('moistureReading')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-adhesiveType">Adhesive type</label>
          <InputText
            id="rf-adhesiveType"
            value={form.extras.adhesiveType}
            maxLength={120}
            className={fieldError('adhesiveType') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('adhesiveType', e.target.value)}
            onBlur={() => touch('adhesiveType')}
          />
          {fieldHelp('adhesiveType')}
          {fieldError('adhesiveType') && <small className="p-error">{fieldError('adhesiveType')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Generators */
  const renderGeneratorsSection = () => (
    <Fieldset legend="Generators" toggleable collapsed={collapsed.generators !== false} onToggle={() => toggleSection('generators')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-generatorReference">Generator reference</label>
          <InputText
            id="rf-generatorReference"
            value={form.extras.generatorReference}
            maxLength={120}
            className={fieldError('generatorReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('generatorReference', e.target.value)}
            onBlur={() => touch('generatorReference')}
          />
          {fieldHelp('generatorReference')}
          {fieldError('generatorReference') && <small className="p-error">{fieldError('generatorReference')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-fuelLevel">Fuel level</label>
          <InputText
            id="rf-fuelLevel"
            value={form.extras.fuelLevel}
            maxLength={120}
            className={fieldError('fuelLevel') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('fuelLevel', e.target.value)}
            onBlur={() => touch('fuelLevel')}
          />
          {fieldHelp('fuelLevel')}
          {fieldError('fuelLevel') && <small className="p-error">{fieldError('fuelLevel')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-lastLoadTestDate">Last load test date</label>
          <InputText
            id="rf-lastLoadTestDate"
            value={form.extras.lastLoadTestDate}
            maxLength={120}
            className={fieldError('lastLoadTestDate') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('lastLoadTestDate', e.target.value)}
            onBlur={() => touch('lastLoadTestDate')}
          />
          {fieldHelp('lastLoadTestDate')}
          {fieldError('lastLoadTestDate') && <small className="p-error">{fieldError('lastLoadTestDate')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-autoStartFailed">Auto start failed</label>
          <InputText
            id="rf-autoStartFailed"
            value={form.extras.autoStartFailed}
            maxLength={120}
            className={fieldError('autoStartFailed') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('autoStartFailed', e.target.value)}
            onBlur={() => touch('autoStartFailed')}
          />
          {fieldHelp('autoStartFailed')}
          {fieldError('autoStartFailed') && <small className="p-error">{fieldError('autoStartFailed')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-fuelDeliveryNeeded"
            checked={form.extras.fuelDeliveryNeeded}
            onChange={(e) => setExtra('fuelDeliveryNeeded', !!e.checked)}
          />
          <label htmlFor="rf-fuelDeliveryNeeded">Fuel delivery needed</label>
          {fieldHelp('fuelDeliveryNeeded')}
        </div>
      </div>
    </Fieldset>
  );

  /** Solar and EV */
  const renderSolarAndEvSection = () => (
    <Fieldset legend="Solar and EV" toggleable collapsed={collapsed.solarAndEv !== false} onToggle={() => toggleSection('solarAndEv')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-inverterReference">Inverter reference</label>
          <InputText
            id="rf-inverterReference"
            value={form.extras.inverterReference}
            maxLength={120}
            className={fieldError('inverterReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('inverterReference', e.target.value)}
            onBlur={() => touch('inverterReference')}
          />
          {fieldHelp('inverterReference')}
          {fieldError('inverterReference') && <small className="p-error">{fieldError('inverterReference')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-panelCount">Panel count</label>
          <InputText
            id="rf-panelCount"
            value={form.extras.panelCount}
            maxLength={120}
            className={fieldError('panelCount') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('panelCount', e.target.value)}
            onBlur={() => touch('panelCount')}
          />
          {fieldHelp('panelCount')}
          {fieldError('panelCount') && <small className="p-error">{fieldError('panelCount')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-outputDropPercent">Output drop percent</label>
          <InputText
            id="rf-outputDropPercent"
            value={form.extras.outputDropPercent}
            maxLength={120}
            className={fieldError('outputDropPercent') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('outputDropPercent', e.target.value)}
            onBlur={() => touch('outputDropPercent')}
          />
          {fieldHelp('outputDropPercent')}
          {fieldError('outputDropPercent') && <small className="p-error">{fieldError('outputDropPercent')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-chargerFaultCode">Charger fault code</label>
          <InputText
            id="rf-chargerFaultCode"
            value={form.extras.chargerFaultCode}
            maxLength={120}
            className={fieldError('chargerFaultCode') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('chargerFaultCode', e.target.value)}
            onBlur={() => touch('chargerFaultCode')}
          />
          {fieldHelp('chargerFaultCode')}
          {fieldError('chargerFaultCode') && <small className="p-error">{fieldError('chargerFaultCode')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-networkOperatorReference">Network operator reference</label>
          <InputText
            id="rf-networkOperatorReference"
            value={form.extras.networkOperatorReference}
            maxLength={120}
            className={fieldError('networkOperatorReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('networkOperatorReference', e.target.value)}
            onBlur={() => touch('networkOperatorReference')}
          />
          {fieldHelp('networkOperatorReference')}
          {fieldError('networkOperatorReference') && <small className="p-error">{fieldError('networkOperatorReference')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Waste */
  const renderWasteSection = () => (
    <Fieldset legend="Waste" toggleable collapsed={collapsed.waste !== false} onToggle={() => toggleSection('waste')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-wasteStream">Waste stream</label>
          <InputText
            id="rf-wasteStream"
            value={form.extras.wasteStream}
            maxLength={120}
            className={fieldError('wasteStream') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('wasteStream', e.target.value)}
            onBlur={() => touch('wasteStream')}
          />
          {fieldHelp('wasteStream')}
          {fieldError('wasteStream') && <small className="p-error">{fieldError('wasteStream')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-binSize">Bin size</label>
          <InputText
            id="rf-binSize"
            value={form.extras.binSize}
            maxLength={120}
            className={fieldError('binSize') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('binSize', e.target.value)}
            onBlur={() => touch('binSize')}
          />
          {fieldHelp('binSize')}
          {fieldError('binSize') && <small className="p-error">{fieldError('binSize')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-collectionMissed">Collection missed</label>
          <InputText
            id="rf-collectionMissed"
            value={form.extras.collectionMissed}
            maxLength={120}
            className={fieldError('collectionMissed') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('collectionMissed', e.target.value)}
            onBlur={() => touch('collectionMissed')}
          />
          {fieldHelp('collectionMissed')}
          {fieldError('collectionMissed') && <small className="p-error">{fieldError('collectionMissed')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-hazardousWaste"
            checked={form.extras.hazardousWaste}
            onChange={(e) => setExtra('hazardousWaste', !!e.checked)}
          />
          <label htmlFor="rf-hazardousWaste">Hazardous waste</label>
          {fieldHelp('hazardousWaste')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-consignmentNoteNumber">Consignment note number</label>
          <InputText
            id="rf-consignmentNoteNumber"
            value={form.extras.consignmentNoteNumber}
            maxLength={120}
            className={fieldError('consignmentNoteNumber') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('consignmentNoteNumber', e.target.value)}
            onBlur={() => touch('consignmentNoteNumber')}
          />
          {fieldHelp('consignmentNoteNumber')}
          {fieldError('consignmentNoteNumber') && <small className="p-error">{fieldError('consignmentNoteNumber')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Landlord */
  const renderLandlordSection = () => (
    <Fieldset legend="Landlord" toggleable collapsed={collapsed.landlord !== false} onToggle={() => toggleSection('landlord')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-landlordName">Landlord name</label>
          <InputText
            id="rf-landlordName"
            value={form.extras.landlordName}
            maxLength={120}
            className={fieldError('landlordName') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('landlordName', e.target.value)}
            onBlur={() => touch('landlordName')}
          />
          {fieldHelp('landlordName')}
          {fieldError('landlordName') && <small className="p-error">{fieldError('landlordName')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-landlordContact">Landlord contact</label>
          <InputText
            id="rf-landlordContact"
            value={form.extras.landlordContact}
            maxLength={120}
            className={fieldError('landlordContact') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('landlordContact', e.target.value)}
            onBlur={() => touch('landlordContact')}
          />
          {fieldHelp('landlordContact')}
          {fieldError('landlordContact') && <small className="p-error">{fieldError('landlordContact')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-landlordContactEmail">Landlord contact email</label>
          <InputText
            id="rf-landlordContactEmail"
            value={form.extras.landlordContactEmail}
            maxLength={120}
            className={fieldError('landlordContactEmail') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('landlordContactEmail', e.target.value)}
            onBlur={() => touch('landlordContactEmail')}
          />
          {fieldHelp('landlordContactEmail')}
          {fieldError('landlordContactEmail') && <small className="p-error">{fieldError('landlordContactEmail')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-serviceChargeItem">Service charge item</label>
          <InputText
            id="rf-serviceChargeItem"
            value={form.extras.serviceChargeItem}
            maxLength={120}
            className={fieldError('serviceChargeItem') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('serviceChargeItem', e.target.value)}
            onBlur={() => touch('serviceChargeItem')}
          />
          {fieldHelp('serviceChargeItem')}
          {fieldError('serviceChargeItem') && <small className="p-error">{fieldError('serviceChargeItem')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-leaseEndDate">Lease end date</label>
          <InputText
            id="rf-leaseEndDate"
            value={form.extras.leaseEndDate}
            maxLength={120}
            className={fieldError('leaseEndDate') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('leaseEndDate', e.target.value)}
            onBlur={() => touch('leaseEndDate')}
          />
          {fieldHelp('leaseEndDate')}
          {fieldError('leaseEndDate') && <small className="p-error">{fieldError('leaseEndDate')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Insurance */
  const renderInsuranceSection = () => (
    <Fieldset legend="Insurance" toggleable collapsed={collapsed.insurance !== false} onToggle={() => toggleSection('insurance')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-insurerName">Insurer name</label>
          <InputText
            id="rf-insurerName"
            value={form.extras.insurerName}
            maxLength={120}
            className={fieldError('insurerName') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('insurerName', e.target.value)}
            onBlur={() => touch('insurerName')}
          />
          {fieldHelp('insurerName')}
          {fieldError('insurerName') && <small className="p-error">{fieldError('insurerName')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-policyNumber">Policy number</label>
          <InputText
            id="rf-policyNumber"
            value={form.extras.policyNumber}
            maxLength={120}
            className={fieldError('policyNumber') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('policyNumber', e.target.value)}
            onBlur={() => touch('policyNumber')}
          />
          {fieldHelp('policyNumber')}
          {fieldError('policyNumber') && <small className="p-error">{fieldError('policyNumber')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-claimReference">Claim reference</label>
          <InputText
            id="rf-claimReference"
            value={form.extras.claimReference}
            maxLength={120}
            className={fieldError('claimReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('claimReference', e.target.value)}
            onBlur={() => touch('claimReference')}
          />
          {fieldHelp('claimReference')}
          {fieldError('claimReference') && <small className="p-error">{fieldError('claimReference')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-lossAdjusterContact">Loss adjuster contact</label>
          <InputText
            id="rf-lossAdjusterContact"
            value={form.extras.lossAdjusterContact}
            maxLength={120}
            className={fieldError('lossAdjusterContact') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('lossAdjusterContact', e.target.value)}
            onBlur={() => touch('lossAdjusterContact')}
          />
          {fieldHelp('lossAdjusterContact')}
          {fieldError('lossAdjusterContact') && <small className="p-error">{fieldError('lossAdjusterContact')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-excessAmount">Excess amount</label>
          <InputText
            id="rf-excessAmount"
            value={form.extras.excessAmount}
            maxLength={120}
            className={fieldError('excessAmount') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('excessAmount', e.target.value)}
            onBlur={() => touch('excessAmount')}
          />
          {fieldHelp('excessAmount')}
          {fieldError('excessAmount') && <small className="p-error">{fieldError('excessAmount')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Contractor preferences */
  const renderContractorPreferencesSection = () => (
    <Fieldset legend="Contractor preferences" toggleable collapsed={collapsed.contractorPreferences !== false} onToggle={() => toggleSection('contractorPreferences')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-preferredContractor">Preferred contractor</label>
          <InputText
            id="rf-preferredContractor"
            value={form.extras.preferredContractor}
            maxLength={120}
            className={fieldError('preferredContractor') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('preferredContractor', e.target.value)}
            onBlur={() => touch('preferredContractor')}
          />
          {fieldHelp('preferredContractor')}
          {fieldError('preferredContractor') && <small className="p-error">{fieldError('preferredContractor')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-excludedContractor">Excluded contractor</label>
          <InputText
            id="rf-excludedContractor"
            value={form.extras.excludedContractor}
            maxLength={120}
            className={fieldError('excludedContractor') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('excludedContractor', e.target.value)}
            onBlur={() => touch('excludedContractor')}
          />
          {fieldHelp('excludedContractor')}
          {fieldError('excludedContractor') && <small className="p-error">{fieldError('excludedContractor')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-frameworkLot"
            checked={form.extras.frameworkLot}
            onChange={(e) => setExtra('frameworkLot', !!e.checked)}
          />
          <label htmlFor="rf-frameworkLot">Framework lot</label>
          {fieldHelp('frameworkLot')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-localSupplierPreferred">Local supplier preferred</label>
          <InputText
            id="rf-localSupplierPreferred"
            value={form.extras.localSupplierPreferred}
            maxLength={120}
            className={fieldError('localSupplierPreferred') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('localSupplierPreferred', e.target.value)}
            onBlur={() => touch('localSupplierPreferred')}
          />
          {fieldHelp('localSupplierPreferred')}
          {fieldError('localSupplierPreferred') && <small className="p-error">{fieldError('localSupplierPreferred')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-quoteCountRequired"
            checked={form.extras.quoteCountRequired}
            onChange={(e) => setExtra('quoteCountRequired', !!e.checked)}
          />
          <label htmlFor="rf-quoteCountRequired">Quote count required</label>
          {fieldHelp('quoteCountRequired')}
        </div>
      </div>
    </Fieldset>
  );

  /** Communications */
  const renderCommunicationsSection = () => (
    <Fieldset legend="Communications" toggleable collapsed={collapsed.communications !== false} onToggle={() => toggleSection('communications')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-notifyOccupants">Notify occupants</label>
          <InputText
            id="rf-notifyOccupants"
            value={form.extras.notifyOccupants}
            maxLength={120}
            className={fieldError('notifyOccupants') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('notifyOccupants', e.target.value)}
            onBlur={() => touch('notifyOccupants')}
          />
          {fieldHelp('notifyOccupants')}
          {fieldError('notifyOccupants') && <small className="p-error">{fieldError('notifyOccupants')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-noticeText">Notice text</label>
          <InputText
            id="rf-noticeText"
            value={form.extras.noticeText}
            maxLength={120}
            className={fieldError('noticeText') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('noticeText', e.target.value)}
            onBlur={() => touch('noticeText')}
          />
          {fieldHelp('noticeText')}
          {fieldError('noticeText') && <small className="p-error">{fieldError('noticeText')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-signageNeededForWorks"
            checked={form.extras.signageNeededForWorks}
            onChange={(e) => setExtra('signageNeededForWorks', !!e.checked)}
          />
          <label htmlFor="rf-signageNeededForWorks">Signage needed for works</label>
          {fieldHelp('signageNeededForWorks')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-pressEnquiriesExpected">Press enquiries expected</label>
          <InputText
            id="rf-pressEnquiriesExpected"
            value={form.extras.pressEnquiriesExpected}
            maxLength={120}
            className={fieldError('pressEnquiriesExpected') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('pressEnquiriesExpected', e.target.value)}
            onBlur={() => touch('pressEnquiriesExpected')}
          />
          {fieldHelp('pressEnquiriesExpected')}
          {fieldError('pressEnquiriesExpected') && <small className="p-error">{fieldError('pressEnquiriesExpected')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-internalCommsContact">Internal comms contact</label>
          <InputText
            id="rf-internalCommsContact"
            value={form.extras.internalCommsContact}
            maxLength={120}
            className={fieldError('internalCommsContact') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('internalCommsContact', e.target.value)}
            onBlur={() => touch('internalCommsContact')}
          />
          {fieldHelp('internalCommsContact')}
          {fieldError('internalCommsContact') && <small className="p-error">{fieldError('internalCommsContact')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Project link */
  const renderProjectLinkSection = () => (
    <Fieldset legend="Project link" toggleable collapsed={collapsed.projectLink !== false} onToggle={() => toggleSection('projectLink')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-projectCode">Project code</label>
          <InputText
            id="rf-projectCode"
            value={form.extras.projectCode}
            maxLength={120}
            className={fieldError('projectCode') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('projectCode', e.target.value)}
            onBlur={() => touch('projectCode')}
          />
          {fieldHelp('projectCode')}
          {fieldError('projectCode') && <small className="p-error">{fieldError('projectCode')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-capitalProgramme">Capital programme</label>
          <InputText
            id="rf-capitalProgramme"
            value={form.extras.capitalProgramme}
            maxLength={120}
            className={fieldError('capitalProgramme') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('capitalProgramme', e.target.value)}
            onBlur={() => touch('capitalProgramme')}
          />
          {fieldHelp('capitalProgramme')}
          {fieldError('capitalProgramme') && <small className="p-error">{fieldError('capitalProgramme')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-projectManager">Project manager</label>
          <InputText
            id="rf-projectManager"
            value={form.extras.projectManager}
            maxLength={120}
            className={fieldError('projectManager') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('projectManager', e.target.value)}
            onBlur={() => touch('projectManager')}
          />
          {fieldHelp('projectManager')}
          {fieldError('projectManager') && <small className="p-error">{fieldError('projectManager')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-designReference">Design reference</label>
          <InputText
            id="rf-designReference"
            value={form.extras.designReference}
            maxLength={120}
            className={fieldError('designReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('designReference', e.target.value)}
            onBlur={() => touch('designReference')}
          />
          {fieldHelp('designReference')}
          {fieldError('designReference') && <small className="p-error">{fieldError('designReference')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-phase">Phase</label>
          <InputText
            id="rf-phase"
            value={form.extras.phase}
            maxLength={120}
            className={fieldError('phase') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('phase', e.target.value)}
            onBlur={() => touch('phase')}
          />
          {fieldHelp('phase')}
          {fieldError('phase') && <small className="p-error">{fieldError('phase')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Sustainability */
  const renderSustainabilitySection = () => (
    <Fieldset legend="Sustainability" toggleable collapsed={collapsed.sustainability !== false} onToggle={() => toggleSection('sustainability')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-energySavingOpportunity">Energy saving opportunity</label>
          <InputText
            id="rf-energySavingOpportunity"
            value={form.extras.energySavingOpportunity}
            maxLength={120}
            className={fieldError('energySavingOpportunity') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('energySavingOpportunity', e.target.value)}
            onBlur={() => touch('energySavingOpportunity')}
          />
          {fieldHelp('energySavingOpportunity')}
          {fieldError('energySavingOpportunity') && <small className="p-error">{fieldError('energySavingOpportunity')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-carbonReportingCategory">Carbon reporting category</label>
          <InputText
            id="rf-carbonReportingCategory"
            value={form.extras.carbonReportingCategory}
            maxLength={120}
            className={fieldError('carbonReportingCategory') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('carbonReportingCategory', e.target.value)}
            onBlur={() => touch('carbonReportingCategory')}
          />
          {fieldHelp('carbonReportingCategory')}
          {fieldError('carbonReportingCategory') && <small className="p-error">{fieldError('carbonReportingCategory')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-recycledMaterialsRequested">Recycled materials requested</label>
          <InputText
            id="rf-recycledMaterialsRequested"
            value={form.extras.recycledMaterialsRequested}
            maxLength={120}
            className={fieldError('recycledMaterialsRequested') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('recycledMaterialsRequested', e.target.value)}
            onBlur={() => touch('recycledMaterialsRequested')}
          />
          {fieldHelp('recycledMaterialsRequested')}
          {fieldError('recycledMaterialsRequested') && <small className="p-error">{fieldError('recycledMaterialsRequested')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-breeamCreditReference">BREEAM credit reference</label>
          <InputText
            id="rf-breeamCreditReference"
            value={form.extras.breeamCreditReference}
            maxLength={120}
            className={fieldError('breeamCreditReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('breeamCreditReference', e.target.value)}
            onBlur={() => touch('breeamCreditReference')}
          />
          {fieldHelp('breeamCreditReference')}
          {fieldError('breeamCreditReference') && <small className="p-error">{fieldError('breeamCreditReference')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Out of hours */
  const renderOutOfHoursSection = () => (
    <Fieldset legend="Out of hours" toggleable collapsed={collapsed.outOfHours !== false} onToggle={() => toggleSection('outOfHours')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-outOfHoursContact">Out of hours contact</label>
          <InputText
            id="rf-outOfHoursContact"
            value={form.extras.outOfHoursContact}
            maxLength={120}
            className={fieldError('outOfHoursContact') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('outOfHoursContact', e.target.value)}
            onBlur={() => touch('outOfHoursContact')}
          />
          {fieldHelp('outOfHoursContact')}
          {fieldError('outOfHoursContact') && <small className="p-error">{fieldError('outOfHoursContact')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-outOfHoursPhone">Out of hours phone</label>
          <InputText
            id="rf-outOfHoursPhone"
            value={form.extras.outOfHoursPhone}
            maxLength={120}
            className={fieldError('outOfHoursPhone') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('outOfHoursPhone', e.target.value)}
            onBlur={() => touch('outOfHoursPhone')}
          />
          {fieldHelp('outOfHoursPhone')}
          {fieldError('outOfHoursPhone') && <small className="p-error">{fieldError('outOfHoursPhone')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-alarmResponseCompany">Alarm response company</label>
          <InputText
            id="rf-alarmResponseCompany"
            value={form.extras.alarmResponseCompany}
            maxLength={120}
            className={fieldError('alarmResponseCompany') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('alarmResponseCompany', e.target.value)}
            onBlur={() => touch('alarmResponseCompany')}
          />
          {fieldHelp('alarmResponseCompany')}
          {fieldError('alarmResponseCompany') && <small className="p-error">{fieldError('alarmResponseCompany')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-keyholdingCompany">Keyholding company</label>
          <InputText
            id="rf-keyholdingCompany"
            value={form.extras.keyholdingCompany}
            maxLength={120}
            className={fieldError('keyholdingCompany') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('keyholdingCompany', e.target.value)}
            onBlur={() => touch('keyholdingCompany')}
          />
          {fieldHelp('keyholdingCompany')}
          {fieldError('keyholdingCompany') && <small className="p-error">{fieldError('keyholdingCompany')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-siteLockUpTime"
            checked={form.extras.siteLockUpTime}
            onChange={(e) => setExtra('siteLockUpTime', !!e.checked)}
          />
          <label htmlFor="rf-siteLockUpTime">Site lock-up time</label>
          {fieldHelp('siteLockUpTime')}
        </div>
      </div>
    </Fieldset>
  );

  /** Laboratory */
  const renderLaboratorySection = () => (
    <Fieldset legend="Laboratory" toggleable collapsed={collapsed.laboratory !== false} onToggle={() => toggleSection('laboratory')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-labRoomNumber">Lab room number</label>
          <InputText
            id="rf-labRoomNumber"
            value={form.extras.labRoomNumber}
            maxLength={120}
            className={fieldError('labRoomNumber') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('labRoomNumber', e.target.value)}
            onBlur={() => touch('labRoomNumber')}
          />
          {fieldHelp('labRoomNumber')}
          {fieldError('labRoomNumber') && <small className="p-error">{fieldError('labRoomNumber')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-fumeCupboardReference">Fume cupboard reference</label>
          <InputText
            id="rf-fumeCupboardReference"
            value={form.extras.fumeCupboardReference}
            maxLength={120}
            className={fieldError('fumeCupboardReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('fumeCupboardReference', e.target.value)}
            onBlur={() => touch('fumeCupboardReference')}
          />
          {fieldHelp('fumeCupboardReference')}
          {fieldError('fumeCupboardReference') && <small className="p-error">{fieldError('fumeCupboardReference')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-containmentLevel">Containment level</label>
          <InputText
            id="rf-containmentLevel"
            value={form.extras.containmentLevel}
            maxLength={120}
            className={fieldError('containmentLevel') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('containmentLevel', e.target.value)}
            onBlur={() => touch('containmentLevel')}
          />
          {fieldHelp('containmentLevel')}
          {fieldError('containmentLevel') && <small className="p-error">{fieldError('containmentLevel')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-chemicalsPresent"
            checked={form.extras.chemicalsPresent}
            onChange={(e) => setExtra('chemicalsPresent', !!e.checked)}
          />
          <label htmlFor="rf-chemicalsPresent">Chemicals present</label>
          {fieldHelp('chemicalsPresent')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-decontaminationCertificate">Decontamination certificate</label>
          <InputText
            id="rf-decontaminationCertificate"
            value={form.extras.decontaminationCertificate}
            maxLength={120}
            className={fieldError('decontaminationCertificate') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('decontaminationCertificate', e.target.value)}
            onBlur={() => touch('decontaminationCertificate')}
          />
          {fieldHelp('decontaminationCertificate')}
          {fieldError('decontaminationCertificate') && <small className="p-error">{fieldError('decontaminationCertificate')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Clean rooms */
  const renderCleanRoomsSection = () => (
    <Fieldset legend="Clean rooms" toggleable collapsed={collapsed.cleanRooms !== false} onToggle={() => toggleSection('cleanRooms')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-cleanRoomGrade">Clean room grade</label>
          <InputText
            id="rf-cleanRoomGrade"
            value={form.extras.cleanRoomGrade}
            maxLength={120}
            className={fieldError('cleanRoomGrade') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('cleanRoomGrade', e.target.value)}
            onBlur={() => touch('cleanRoomGrade')}
          />
          {fieldHelp('cleanRoomGrade')}
          {fieldError('cleanRoomGrade') && <small className="p-error">{fieldError('cleanRoomGrade')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-pressureReading">Pressure reading</label>
          <InputText
            id="rf-pressureReading"
            value={form.extras.pressureReading}
            maxLength={120}
            className={fieldError('pressureReading') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('pressureReading', e.target.value)}
            onBlur={() => touch('pressureReading')}
          />
          {fieldHelp('pressureReading')}
          {fieldError('pressureReading') && <small className="p-error">{fieldError('pressureReading')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-particleCount">Particle count</label>
          <InputText
            id="rf-particleCount"
            value={form.extras.particleCount}
            maxLength={120}
            className={fieldError('particleCount') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('particleCount', e.target.value)}
            onBlur={() => touch('particleCount')}
          />
          {fieldHelp('particleCount')}
          {fieldError('particleCount') && <small className="p-error">{fieldError('particleCount')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-gowningRequired"
            checked={form.extras.gowningRequired}
            onChange={(e) => setExtra('gowningRequired', !!e.checked)}
          />
          <label htmlFor="rf-gowningRequired">Gowning required</label>
          {fieldHelp('gowningRequired')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-validationImpact">Validation impact</label>
          <InputText
            id="rf-validationImpact"
            value={form.extras.validationImpact}
            maxLength={120}
            className={fieldError('validationImpact') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('validationImpact', e.target.value)}
            onBlur={() => touch('validationImpact')}
          />
          {fieldHelp('validationImpact')}
          {fieldError('validationImpact') && <small className="p-error">{fieldError('validationImpact')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Data centre */
  const renderDataCentreSection = () => (
    <Fieldset legend="Data centre" toggleable collapsed={collapsed.dataCentre !== false} onToggle={() => toggleSection('dataCentre')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-rackReference">Rack reference</label>
          <InputText
            id="rf-rackReference"
            value={form.extras.rackReference}
            maxLength={120}
            className={fieldError('rackReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('rackReference', e.target.value)}
            onBlur={() => touch('rackReference')}
          />
          {fieldHelp('rackReference')}
          {fieldError('rackReference') && <small className="p-error">{fieldError('rackReference')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-hall">Hall</label>
          <InputText
            id="rf-hall"
            value={form.extras.hall}
            maxLength={120}
            className={fieldError('hall') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('hall', e.target.value)}
            onBlur={() => touch('hall')}
          />
          {fieldHelp('hall')}
          {fieldError('hall') && <small className="p-error">{fieldError('hall')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-coolingUnitReference">Cooling unit reference</label>
          <InputText
            id="rf-coolingUnitReference"
            value={form.extras.coolingUnitReference}
            maxLength={120}
            className={fieldError('coolingUnitReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('coolingUnitReference', e.target.value)}
            onBlur={() => touch('coolingUnitReference')}
          />
          {fieldHelp('coolingUnitReference')}
          {fieldError('coolingUnitReference') && <small className="p-error">{fieldError('coolingUnitReference')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-changeTicketNumber">Change ticket number</label>
          <InputText
            id="rf-changeTicketNumber"
            value={form.extras.changeTicketNumber}
            maxLength={120}
            className={fieldError('changeTicketNumber') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('changeTicketNumber', e.target.value)}
            onBlur={() => touch('changeTicketNumber')}
          />
          {fieldHelp('changeTicketNumber')}
          {fieldError('changeTicketNumber') && <small className="p-error">{fieldError('changeTicketNumber')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Kitchens and showers */
  const renderKitchensAndShowersSection = () => (
    <Fieldset legend="Kitchens and showers" toggleable collapsed={collapsed.kitchensAndShowers !== false} onToggle={() => toggleSection('kitchensAndShowers')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-roomReference">Room reference</label>
          <InputText
            id="rf-roomReference"
            value={form.extras.roomReference}
            maxLength={120}
            className={fieldError('roomReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('roomReference', e.target.value)}
            onBlur={() => touch('roomReference')}
          />
          {fieldHelp('roomReference')}
          {fieldError('roomReference') && <small className="p-error">{fieldError('roomReference')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-lastFlushDate">Last flush date</label>
          <InputText
            id="rf-lastFlushDate"
            value={form.extras.lastFlushDate}
            maxLength={120}
            className={fieldError('lastFlushDate') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('lastFlushDate', e.target.value)}
            onBlur={() => touch('lastFlushDate')}
          />
          {fieldHelp('lastFlushDate')}
          {fieldError('lastFlushDate') && <small className="p-error">{fieldError('lastFlushDate')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-showerHeadDescaled">Shower head descaled</label>
          <InputText
            id="rf-showerHeadDescaled"
            value={form.extras.showerHeadDescaled}
            maxLength={120}
            className={fieldError('showerHeadDescaled') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('showerHeadDescaled', e.target.value)}
            onBlur={() => touch('showerHeadDescaled')}
          />
          {fieldHelp('showerHeadDescaled')}
          {fieldError('showerHeadDescaled') && <small className="p-error">{fieldError('showerHeadDescaled')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Medical gases */
  const renderMedicalGasesSection = () => (
    <Fieldset legend="Medical gases" toggleable collapsed={collapsed.medicalGases !== false} onToggle={() => toggleSection('medicalGases')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-gasType">Gas type</label>
          <InputText
            id="rf-gasType"
            value={form.extras.gasType}
            maxLength={120}
            className={fieldError('gasType') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('gasType', e.target.value)}
            onBlur={() => touch('gasType')}
          />
          {fieldHelp('gasType')}
          {fieldError('gasType') && <small className="p-error">{fieldError('gasType')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-outletReference">Outlet reference</label>
          <InputText
            id="rf-outletReference"
            value={form.extras.outletReference}
            maxLength={120}
            className={fieldError('outletReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('outletReference', e.target.value)}
            onBlur={() => touch('outletReference')}
          />
          {fieldHelp('outletReference')}
          {fieldError('outletReference') && <small className="p-error">{fieldError('outletReference')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-alarmPanelReference">Alarm panel reference</label>
          <InputText
            id="rf-alarmPanelReference"
            value={form.extras.alarmPanelReference}
            maxLength={120}
            className={fieldError('alarmPanelReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('alarmPanelReference', e.target.value)}
            onBlur={() => touch('alarmPanelReference')}
          />
          {fieldHelp('alarmPanelReference')}
          {fieldError('alarmPanelReference') && <small className="p-error">{fieldError('alarmPanelReference')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-authorisedPerson">Authorised person</label>
          <InputText
            id="rf-authorisedPerson"
            value={form.extras.authorisedPerson}
            maxLength={120}
            className={fieldError('authorisedPerson') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('authorisedPerson', e.target.value)}
            onBlur={() => touch('authorisedPerson')}
          />
          {fieldHelp('authorisedPerson')}
          {fieldError('authorisedPerson') && <small className="p-error">{fieldError('authorisedPerson')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-clinicalAreaAffected">Clinical area affected</label>
          <InputText
            id="rf-clinicalAreaAffected"
            value={form.extras.clinicalAreaAffected}
            maxLength={120}
            className={fieldError('clinicalAreaAffected') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('clinicalAreaAffected', e.target.value)}
            onBlur={() => touch('clinicalAreaAffected')}
          />
          {fieldHelp('clinicalAreaAffected')}
          {fieldError('clinicalAreaAffected') && <small className="p-error">{fieldError('clinicalAreaAffected')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Swimming pool */
  const renderSwimmingPoolSection = () => (
    <Fieldset legend="Swimming pool" toggleable collapsed={collapsed.swimmingPool !== false} onToggle={() => toggleSection('swimmingPool')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-poolReference">Pool reference</label>
          <InputText
            id="rf-poolReference"
            value={form.extras.poolReference}
            maxLength={120}
            className={fieldError('poolReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('poolReference', e.target.value)}
            onBlur={() => touch('poolReference')}
          />
          {fieldHelp('poolReference')}
          {fieldError('poolReference') && <small className="p-error">{fieldError('poolReference')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-chlorineReading">Chlorine reading</label>
          <InputText
            id="rf-chlorineReading"
            value={form.extras.chlorineReading}
            maxLength={120}
            className={fieldError('chlorineReading') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('chlorineReading', e.target.value)}
            onBlur={() => touch('chlorineReading')}
          />
          {fieldHelp('chlorineReading')}
          {fieldError('chlorineReading') && <small className="p-error">{fieldError('chlorineReading')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-phReading">pH reading</label>
          <InputText
            id="rf-phReading"
            value={form.extras.phReading}
            maxLength={120}
            className={fieldError('phReading') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('phReading', e.target.value)}
            onBlur={() => touch('phReading')}
          />
          {fieldHelp('phReading')}
          {fieldError('phReading') && <small className="p-error">{fieldError('phReading')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-plantRoomAccess">Plant room access</label>
          <InputText
            id="rf-plantRoomAccess"
            value={form.extras.plantRoomAccess}
            maxLength={120}
            className={fieldError('plantRoomAccess') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('plantRoomAccess', e.target.value)}
            onBlur={() => touch('plantRoomAccess')}
          />
          {fieldHelp('plantRoomAccess')}
          {fieldError('plantRoomAccess') && <small className="p-error">{fieldError('plantRoomAccess')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-poolClosed">Pool closed</label>
          <InputText
            id="rf-poolClosed"
            value={form.extras.poolClosed}
            maxLength={120}
            className={fieldError('poolClosed') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('poolClosed', e.target.value)}
            onBlur={() => touch('poolClosed')}
          />
          {fieldHelp('poolClosed')}
          {fieldError('poolClosed') && <small className="p-error">{fieldError('poolClosed')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Snow and ice */
  const renderSnowAndIceSection = () => (
    <Fieldset legend="Snow and ice" toggleable collapsed={collapsed.snowAndIce !== false} onToggle={() => toggleSection('snowAndIce')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-routesAffected">Routes affected</label>
          <InputText
            id="rf-routesAffected"
            value={form.extras.routesAffected}
            maxLength={120}
            className={fieldError('routesAffected') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('routesAffected', e.target.value)}
            onBlur={() => touch('routesAffected')}
          />
          {fieldHelp('routesAffected')}
          {fieldError('routesAffected') && <small className="p-error">{fieldError('routesAffected')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-gritBinLocation">Grit bin location</label>
          <InputText
            id="rf-gritBinLocation"
            value={form.extras.gritBinLocation}
            maxLength={120}
            className={fieldError('gritBinLocation') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('gritBinLocation', e.target.value)}
            onBlur={() => touch('gritBinLocation')}
          />
          {fieldHelp('gritBinLocation')}
          {fieldError('gritBinLocation') && <small className="p-error">{fieldError('gritBinLocation')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-saltLevel">Salt level</label>
          <InputText
            id="rf-saltLevel"
            value={form.extras.saltLevel}
            maxLength={120}
            className={fieldError('saltLevel') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('saltLevel', e.target.value)}
            onBlur={() => touch('saltLevel')}
          />
          {fieldHelp('saltLevel')}
          {fieldError('saltLevel') && <small className="p-error">{fieldError('saltLevel')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-contractorCalled"
            checked={form.extras.contractorCalled}
            onChange={(e) => setExtra('contractorCalled', !!e.checked)}
          />
          <label htmlFor="rf-contractorCalled">Contractor called</label>
          {fieldHelp('contractorCalled')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-areaClosed">Area closed</label>
          <InputText
            id="rf-areaClosed"
            value={form.extras.areaClosed}
            maxLength={120}
            className={fieldError('areaClosed') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('areaClosed', e.target.value)}
            onBlur={() => touch('areaClosed')}
          />
          {fieldHelp('areaClosed')}
          {fieldError('areaClosed') && <small className="p-error">{fieldError('areaClosed')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Asbestos */
  const renderAsbestosSection = () => (
    <Fieldset legend="Asbestos" toggleable collapsed={collapsed.asbestos !== false} onToggle={() => toggleSection('asbestos')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-surveyReference">Survey reference</label>
          <InputText
            id="rf-surveyReference"
            value={form.extras.surveyReference}
            maxLength={120}
            className={fieldError('surveyReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('surveyReference', e.target.value)}
            onBlur={() => touch('surveyReference')}
          />
          {fieldHelp('surveyReference')}
          {fieldError('surveyReference') && <small className="p-error">{fieldError('surveyReference')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-materialType">Material type</label>
          <InputText
            id="rf-materialType"
            value={form.extras.materialType}
            maxLength={120}
            className={fieldError('materialType') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('materialType', e.target.value)}
            onBlur={() => touch('materialType')}
          />
          {fieldHelp('materialType')}
          {fieldError('materialType') && <small className="p-error">{fieldError('materialType')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-licensedContractorNeeded"
            checked={form.extras.licensedContractorNeeded}
            onChange={(e) => setExtra('licensedContractorNeeded', !!e.checked)}
          />
          <label htmlFor="rf-licensedContractorNeeded">Licensed contractor needed</label>
          {fieldHelp('licensedContractorNeeded')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-airTestReference">Air test reference</label>
          <InputText
            id="rf-airTestReference"
            value={form.extras.airTestReference}
            maxLength={120}
            className={fieldError('airTestReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('airTestReference', e.target.value)}
            onBlur={() => touch('airTestReference')}
          />
          {fieldHelp('airTestReference')}
          {fieldError('airTestReference') && <small className="p-error">{fieldError('airTestReference')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Gas */
  const renderGasSection = () => (
    <Fieldset legend="Gas" toggleable collapsed={collapsed.gas !== false} onToggle={() => toggleSection('gas')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-meterReference">Meter reference</label>
          <InputText
            id="rf-meterReference"
            value={form.extras.meterReference}
            maxLength={120}
            className={fieldError('meterReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('meterReference', e.target.value)}
            onBlur={() => touch('meterReference')}
          />
          {fieldHelp('meterReference')}
          {fieldError('meterReference') && <small className="p-error">{fieldError('meterReference')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-smellOfGas">Smell of gas</label>
          <InputText
            id="rf-smellOfGas"
            value={form.extras.smellOfGas}
            maxLength={120}
            className={fieldError('smellOfGas') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('smellOfGas', e.target.value)}
            onBlur={() => touch('smellOfGas')}
          />
          {fieldHelp('smellOfGas')}
          {fieldError('smellOfGas') && <small className="p-error">{fieldError('smellOfGas')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-supplyIsolated">Supply isolated</label>
          <InputText
            id="rf-supplyIsolated"
            value={form.extras.supplyIsolated}
            maxLength={120}
            className={fieldError('supplyIsolated') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('supplyIsolated', e.target.value)}
            onBlur={() => touch('supplyIsolated')}
          />
          {fieldHelp('supplyIsolated')}
          {fieldError('supplyIsolated') && <small className="p-error">{fieldError('supplyIsolated')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-emergencyGasNumberCalled">Emergency gas number called</label>
          <InputText
            id="rf-emergencyGasNumberCalled"
            value={form.extras.emergencyGasNumberCalled}
            maxLength={120}
            className={fieldError('emergencyGasNumberCalled') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('emergencyGasNumberCalled', e.target.value)}
            onBlur={() => touch('emergencyGasNumberCalled')}
          />
          {fieldHelp('emergencyGasNumberCalled')}
          {fieldError('emergencyGasNumberCalled') && <small className="p-error">{fieldError('emergencyGasNumberCalled')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-applianceCondemned">Appliance condemned</label>
          <InputText
            id="rf-applianceCondemned"
            value={form.extras.applianceCondemned}
            maxLength={120}
            className={fieldError('applianceCondemned') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('applianceCondemned', e.target.value)}
            onBlur={() => touch('applianceCondemned')}
          />
          {fieldHelp('applianceCondemned')}
          {fieldError('applianceCondemned') && <small className="p-error">{fieldError('applianceCondemned')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Ventilation */
  const renderVentilationSection = () => (
    <Fieldset legend="Ventilation" toggleable collapsed={collapsed.ventilation !== false} onToggle={() => toggleSection('ventilation')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-airHandlingUnitReference">Air handling unit reference</label>
          <InputText
            id="rf-airHandlingUnitReference"
            value={form.extras.airHandlingUnitReference}
            maxLength={120}
            className={fieldError('airHandlingUnitReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('airHandlingUnitReference', e.target.value)}
            onBlur={() => touch('airHandlingUnitReference')}
          />
          {fieldHelp('airHandlingUnitReference')}
          {fieldError('airHandlingUnitReference') && <small className="p-error">{fieldError('airHandlingUnitReference')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-filterChangeDue">Filter change due</label>
          <InputText
            id="rf-filterChangeDue"
            value={form.extras.filterChangeDue}
            maxLength={120}
            className={fieldError('filterChangeDue') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('filterChangeDue', e.target.value)}
            onBlur={() => touch('filterChangeDue')}
          />
          {fieldHelp('filterChangeDue')}
          {fieldError('filterChangeDue') && <small className="p-error">{fieldError('filterChangeDue')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-ductCleaningNeeded"
            checked={form.extras.ductCleaningNeeded}
            onChange={(e) => setExtra('ductCleaningNeeded', !!e.checked)}
          />
          <label htmlFor="rf-ductCleaningNeeded">Duct cleaning needed</label>
          {fieldHelp('ductCleaningNeeded')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-airFlowReading">Air flow reading</label>
          <InputText
            id="rf-airFlowReading"
            value={form.extras.airFlowReading}
            maxLength={120}
            className={fieldError('airFlowReading') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('airFlowReading', e.target.value)}
            onBlur={() => touch('airFlowReading')}
          />
          {fieldHelp('airFlowReading')}
          {fieldError('airFlowReading') && <small className="p-error">{fieldError('airFlowReading')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-damperReference">Damper reference</label>
          <InputText
            id="rf-damperReference"
            value={form.extras.damperReference}
            maxLength={120}
            className={fieldError('damperReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('damperReference', e.target.value)}
            onBlur={() => touch('damperReference')}
          />
          {fieldHelp('damperReference')}
          {fieldError('damperReference') && <small className="p-error">{fieldError('damperReference')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Chillers */
  const renderChillersSection = () => (
    <Fieldset legend="Chillers" toggleable collapsed={collapsed.chillers !== false} onToggle={() => toggleSection('chillers')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-chillerReference">Chiller reference</label>
          <InputText
            id="rf-chillerReference"
            value={form.extras.chillerReference}
            maxLength={120}
            className={fieldError('chillerReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('chillerReference', e.target.value)}
            onBlur={() => touch('chillerReference')}
          />
          {fieldHelp('chillerReference')}
          {fieldError('chillerReference') && <small className="p-error">{fieldError('chillerReference')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-leakDetected">Leak detected</label>
          <InputText
            id="rf-leakDetected"
            value={form.extras.leakDetected}
            maxLength={120}
            className={fieldError('leakDetected') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('leakDetected', e.target.value)}
            onBlur={() => touch('leakDetected')}
          />
          {fieldHelp('leakDetected')}
          {fieldError('leakDetected') && <small className="p-error">{fieldError('leakDetected')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-fGasLogReference">F-gas log reference</label>
          <InputText
            id="rf-fGasLogReference"
            value={form.extras.fGasLogReference}
            maxLength={120}
            className={fieldError('fGasLogReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('fGasLogReference', e.target.value)}
            onBlur={() => touch('fGasLogReference')}
          />
          {fieldHelp('fGasLogReference')}
          {fieldError('fGasLogReference') && <small className="p-error">{fieldError('fGasLogReference')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-kilogramsRecovered">Kilograms recovered</label>
          <InputText
            id="rf-kilogramsRecovered"
            value={form.extras.kilogramsRecovered}
            maxLength={120}
            className={fieldError('kilogramsRecovered') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('kilogramsRecovered', e.target.value)}
            onBlur={() => touch('kilogramsRecovered')}
          />
          {fieldHelp('kilogramsRecovered')}
          {fieldError('kilogramsRecovered') && <small className="p-error">{fieldError('kilogramsRecovered')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** BMS */
  const renderBmsSection = () => (
    <Fieldset legend="BMS" toggleable collapsed={collapsed.bms !== false} onToggle={() => toggleSection('bms')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-bmsOutstation">BMS outstation</label>
          <InputText
            id="rf-bmsOutstation"
            value={form.extras.bmsOutstation}
            maxLength={120}
            className={fieldError('bmsOutstation') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('bmsOutstation', e.target.value)}
            onBlur={() => touch('bmsOutstation')}
          />
          {fieldHelp('bmsOutstation')}
          {fieldError('bmsOutstation') && <small className="p-error">{fieldError('bmsOutstation')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-pointName">Point name</label>
          <InputText
            id="rf-pointName"
            value={form.extras.pointName}
            maxLength={120}
            className={fieldError('pointName') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('pointName', e.target.value)}
            onBlur={() => touch('pointName')}
          />
          {fieldHelp('pointName')}
          {fieldError('pointName') && <small className="p-error">{fieldError('pointName')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-alarmText">Alarm text</label>
          <InputText
            id="rf-alarmText"
            value={form.extras.alarmText}
            maxLength={120}
            className={fieldError('alarmText') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('alarmText', e.target.value)}
            onBlur={() => touch('alarmText')}
          />
          {fieldHelp('alarmText')}
          {fieldError('alarmText') && <small className="p-error">{fieldError('alarmText')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-overrideInPlace"
            checked={form.extras.overrideInPlace}
            onChange={(e) => setExtra('overrideInPlace', !!e.checked)}
          />
          <label htmlFor="rf-overrideInPlace">Override in place</label>
          {fieldHelp('overrideInPlace')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-controlsContractor">Controls contractor</label>
          <InputText
            id="rf-controlsContractor"
            value={form.extras.controlsContractor}
            maxLength={120}
            className={fieldError('controlsContractor') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('controlsContractor', e.target.value)}
            onBlur={() => touch('controlsContractor')}
          />
          {fieldHelp('controlsContractor')}
          {fieldError('controlsContractor') && <small className="p-error">{fieldError('controlsContractor')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Sprinklers */
  const renderSprinklersSection = () => (
    <Fieldset legend="Sprinklers" toggleable collapsed={collapsed.sprinklers !== false} onToggle={() => toggleSection('sprinklers')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-valveSetReference">Valve set reference</label>
          <InputText
            id="rf-valveSetReference"
            value={form.extras.valveSetReference}
            maxLength={120}
            className={fieldError('valveSetReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('valveSetReference', e.target.value)}
            onBlur={() => touch('valveSetReference')}
          />
          {fieldHelp('valveSetReference')}
          {fieldError('valveSetReference') && <small className="p-error">{fieldError('valveSetReference')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-zone">Zone</label>
          <InputText
            id="rf-zone"
            value={form.extras.zone}
            maxLength={120}
            className={fieldError('zone') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('zone', e.target.value)}
            onBlur={() => touch('zone')}
          />
          {fieldHelp('zone')}
          {fieldError('zone') && <small className="p-error">{fieldError('zone')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-pumpTestDate">Pump test date</label>
          <InputText
            id="rf-pumpTestDate"
            value={form.extras.pumpTestDate}
            maxLength={120}
            className={fieldError('pumpTestDate') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('pumpTestDate', e.target.value)}
            onBlur={() => touch('pumpTestDate')}
          />
          {fieldHelp('pumpTestDate')}
          {fieldError('pumpTestDate') && <small className="p-error">{fieldError('pumpTestDate')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-insurerNotifiedOfImpairment"
            checked={form.extras.insurerNotifiedOfImpairment}
            onChange={(e) => setExtra('insurerNotifiedOfImpairment', !!e.checked)}
          />
          <label htmlFor="rf-insurerNotifiedOfImpairment">Insurer notified of impairment</label>
          {fieldHelp('insurerNotifiedOfImpairment')}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-fireWatchInPlace"
            checked={form.extras.fireWatchInPlace}
            onChange={(e) => setExtra('fireWatchInPlace', !!e.checked)}
          />
          <label htmlFor="rf-fireWatchInPlace">Fire watch in place</label>
          {fieldHelp('fireWatchInPlace')}
        </div>
      </div>
    </Fieldset>
  );

  /** Emergency lighting */
  const renderEmergencyLightingSection = () => (
    <Fieldset legend="Emergency lighting" toggleable collapsed={collapsed.emergencyLighting !== false} onToggle={() => toggleSection('emergencyLighting')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-fittingReference">Fitting reference</label>
          <InputText
            id="rf-fittingReference"
            value={form.extras.fittingReference}
            maxLength={120}
            className={fieldError('fittingReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('fittingReference', e.target.value)}
            onBlur={() => touch('fittingReference')}
          />
          {fieldHelp('fittingReference')}
          {fieldError('fittingReference') && <small className="p-error">{fieldError('fittingReference')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-durationTestDate">Duration test date</label>
          <InputText
            id="rf-durationTestDate"
            value={form.extras.durationTestDate}
            maxLength={120}
            className={fieldError('durationTestDate') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('durationTestDate', e.target.value)}
            onBlur={() => touch('durationTestDate')}
          />
          {fieldHelp('durationTestDate')}
          {fieldError('durationTestDate') && <small className="p-error">{fieldError('durationTestDate')}</small>}
        </div>
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-batteryReplacementNeeded"
            checked={form.extras.batteryReplacementNeeded}
            onChange={(e) => setExtra('batteryReplacementNeeded', !!e.checked)}
          />
          <label htmlFor="rf-batteryReplacementNeeded">Battery replacement needed</label>
          {fieldHelp('batteryReplacementNeeded')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-logBookUpdated">Log book updated</label>
          <InputText
            id="rf-logBookUpdated"
            value={form.extras.logBookUpdated}
            maxLength={120}
            className={fieldError('logBookUpdated') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('logBookUpdated', e.target.value)}
            onBlur={() => touch('logBookUpdated')}
          />
          {fieldHelp('logBookUpdated')}
          {fieldError('logBookUpdated') && <small className="p-error">{fieldError('logBookUpdated')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Lightning protection */
  const renderLightningProtectionSection = () => (
    <Fieldset legend="Lightning protection" toggleable collapsed={collapsed.lightningProtection !== false} onToggle={() => toggleSection('lightningProtection')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-testPointReference">Test point reference</label>
          <InputText
            id="rf-testPointReference"
            value={form.extras.testPointReference}
            maxLength={120}
            className={fieldError('testPointReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('testPointReference', e.target.value)}
            onBlur={() => touch('testPointReference')}
          />
          {fieldHelp('testPointReference')}
          {fieldError('testPointReference') && <small className="p-error">{fieldError('testPointReference')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-resistanceReading">Resistance reading</label>
          <InputText
            id="rf-resistanceReading"
            value={form.extras.resistanceReading}
            maxLength={120}
            className={fieldError('resistanceReading') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('resistanceReading', e.target.value)}
            onBlur={() => touch('resistanceReading')}
          />
          {fieldHelp('resistanceReading')}
          {fieldError('resistanceReading') && <small className="p-error">{fieldError('resistanceReading')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-downConductorDamaged">Down conductor damaged</label>
          <InputText
            id="rf-downConductorDamaged"
            value={form.extras.downConductorDamaged}
            maxLength={120}
            className={fieldError('downConductorDamaged') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('downConductorDamaged', e.target.value)}
            onBlur={() => touch('downConductorDamaged')}
          />
          {fieldHelp('downConductorDamaged')}
          {fieldError('downConductorDamaged') && <small className="p-error">{fieldError('downConductorDamaged')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-lastInspectionDate">Last inspection date</label>
          <InputText
            id="rf-lastInspectionDate"
            value={form.extras.lastInspectionDate}
            maxLength={120}
            className={fieldError('lastInspectionDate') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('lastInspectionDate', e.target.value)}
            onBlur={() => touch('lastInspectionDate')}
          />
          {fieldHelp('lastInspectionDate')}
          {fieldError('lastInspectionDate') && <small className="p-error">{fieldError('lastInspectionDate')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Fall arrest */
  const renderFallArrestSection = () => (
    <Fieldset legend="Fall arrest" toggleable collapsed={collapsed.fallArrest !== false} onToggle={() => toggleSection('fallArrest')}>
      <div className="woh-form-grid">
        <div className="woh-field">
          <label htmlFor="rf-anchorReference">Anchor reference</label>
          <InputText
            id="rf-anchorReference"
            value={form.extras.anchorReference}
            maxLength={120}
            className={fieldError('anchorReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('anchorReference', e.target.value)}
            onBlur={() => touch('anchorReference')}
          />
          {fieldHelp('anchorReference')}
          {fieldError('anchorReference') && <small className="p-error">{fieldError('anchorReference')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-certificateExpiry">Certificate expiry</label>
          <InputText
            id="rf-certificateExpiry"
            value={form.extras.certificateExpiry}
            maxLength={120}
            className={fieldError('certificateExpiry') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('certificateExpiry', e.target.value)}
            onBlur={() => touch('certificateExpiry')}
          />
          {fieldHelp('certificateExpiry')}
          {fieldError('certificateExpiry') && <small className="p-error">{fieldError('certificateExpiry')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-harnessProvided">Harness provided</label>
          <InputText
            id="rf-harnessProvided"
            value={form.extras.harnessProvided}
            maxLength={120}
            className={fieldError('harnessProvided') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('harnessProvided', e.target.value)}
            onBlur={() => touch('harnessProvided')}
          />
          {fieldHelp('harnessProvided')}
          {fieldError('harnessProvided') && <small className="p-error">{fieldError('harnessProvided')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-rescuePlanReference">Rescue plan reference</label>
          <InputText
            id="rf-rescuePlanReference"
            value={form.extras.rescuePlanReference}
            maxLength={120}
            className={fieldError('rescuePlanReference') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('rescuePlanReference', e.target.value)}
            onBlur={() => touch('rescuePlanReference')}
          />
          {fieldHelp('rescuePlanReference')}
          {fieldError('rescuePlanReference') && <small className="p-error">{fieldError('rescuePlanReference')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  /** Sign-off */
  const renderSignOffSection = () => (
    <Fieldset legend="Sign-off" toggleable collapsed={collapsed.signOff !== false} onToggle={() => toggleSection('signOff')}>
      <div className="woh-form-grid">
        <div className="woh-field woh-field--check">
          <Checkbox
            inputId="rf-requesterConfirmsDetails"
            checked={form.extras.requesterConfirmsDetails}
            onChange={(e) => setExtra('requesterConfirmsDetails', !!e.checked)}
          />
          <label htmlFor="rf-requesterConfirmsDetails">Requester confirms details</label>
          {fieldHelp('requesterConfirmsDetails')}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-managerInformed">Manager informed</label>
          <InputText
            id="rf-managerInformed"
            value={form.extras.managerInformed}
            maxLength={120}
            className={fieldError('managerInformed') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('managerInformed', e.target.value)}
            onBlur={() => touch('managerInformed')}
          />
          {fieldHelp('managerInformed')}
          {fieldError('managerInformed') && <small className="p-error">{fieldError('managerInformed')}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="rf-additionalNotes">Additional notes</label>
          <InputText
            id="rf-additionalNotes"
            value={form.extras.additionalNotes}
            maxLength={500}
            className={fieldError('additionalNotes') ? 'p-invalid' : undefined}
            onChange={(e) => setExtra('additionalNotes', e.target.value)}
            onBlur={() => touch('additionalNotes')}
          />
          {fieldHelp('additionalNotes')}
          {fieldError('additionalNotes') && <small className="p-error">{fieldError('additionalNotes')}</small>}
        </div>
      </div>
    </Fieldset>
  );

  return (
    <div className="woh-screen woh-request-form">
      <PageHeader title="Raise a work order" subtitle="Tell us what needs fixing" />
      <ErrorBanner error={error} />
      <div className="woh-form-card">
        <div className="woh-form-grid">
          <div className="woh-field">
            <label htmlFor="rf-site">Site *</label>
            <Dropdown
              inputId="rf-site"
              value={form.siteId}
              options={sites.map((s) => ({ label: `${s.name} (${s.city})`, value: s.id }))}
              filter
              onChange={(e) => {
                set('siteId', e.value);
                set('assetId', null);
              }}
              onBlur={() => touch('siteId')}
              className={fieldError('siteId') ? 'p-invalid' : undefined}
              placeholder="Choose a site"
            />
            {fieldError('siteId') && <small className="p-error">{fieldError('siteId')}</small>}
          </div>
          <div className="woh-field">
            <label htmlFor="rf-asset">Asset</label>
            <Dropdown
              inputId="rf-asset"
              value={form.assetId}
              options={siteAssets.map((a) => ({ label: `${a.assetTag} – ${a.category}`, value: a.id }))}
              filter
              showClear
              disabled={!form.siteId}
              onChange={(e) => set('assetId', e.value)}
              placeholder={form.siteId ? 'Choose an asset (optional)' : 'Choose a site first'}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="rf-category">Category *</label>
            <Dropdown
              inputId="rf-category"
              value={form.category}
              options={CATEGORIES.map((c) => ({ label: titleCase(c), value: c }))}
              onChange={(e) => set('category', e.value)}
              onBlur={() => touch('category')}
              className={fieldError('category') ? 'p-invalid' : undefined}
            />
            {fieldError('category') && <small className="p-error">{fieldError('category')}</small>}
          </div>
          <div className="woh-field">
            <label htmlFor="rf-priority">Priority *</label>
            <Dropdown
              inputId="rf-priority"
              value={form.priority}
              options={PRIORITIES.map((p) => ({ label: titleCase(p), value: p }))}
              onChange={(e) => set('priority', e.value)}
              onBlur={() => touch('priority')}
              className={fieldError('priority') ? 'p-invalid' : undefined}
            />
            {fieldError('priority') && <small className="p-error">{fieldError('priority')}</small>}
          </div>
          <div className="woh-field woh-field--wide">
            <label htmlFor="rf-description">Description *</label>
            <InputTextarea
              id="rf-description"
              value={form.description}
              rows={5}
              onChange={(e) => set('description', e.target.value)}
              onBlur={() => touch('description')}
              className={fieldError('description') ? 'p-invalid' : undefined}
            />
            <small className={remaining < 0 ? 'p-error' : 'woh-help'}>{remaining} characters left</small>
            {fieldError('description') && <small className="p-error">{fieldError('description')}</small>}
          </div>
          <div className="woh-field">
            <label htmlFor="rf-cost">Estimated cost (£)</label>
            <InputNumber
              inputId="rf-cost"
              value={form.estimatedCost}
              mode="currency"
              currency="GBP"
              locale="en-GB"
              onValueChange={(e) => set('estimatedCost', e.value ?? null)}
            />
            {fieldError('estimatedCost') && <small className="p-error">{fieldError('estimatedCost')}</small>}
          </div>
          <div className="woh-field">
            <label htmlFor="rf-cc">Cost center</label>
            <Dropdown
              inputId="rf-cc"
              value={form.costCenterCode}
              options={costCenters.map((c) => ({ label: `${c.code} – ${c.name}`, value: c.code }))}
              showClear
              onChange={(e) => set('costCenterCode', e.value)}
            />
          </div>
        </div>
      </div>

      <div className="woh-form-sections">
        {renderSiteAccessSection()}
        {renderLocationInBuildingSection()}
        {renderAssetDetailsSection()}
        {renderFaultDescriptionSection()}
        {renderHealthAndSafetySection()}
        {renderBusinessImpactSection()}
        {renderSchedulingPreferencesSection()}
        {renderContactsSection()}
        {renderComplianceSection()}
        {renderBudgetAndApprovalSection()}
        {renderPreviousWorkSection()}
        {renderEquipmentNeededSection()}
        {renderEnvironmentalSection()}
        {renderItAndCommsSection()}
        {renderTenantDetailsSection()}
        {renderSecuritySection()}
        {renderFireSystemsSection()}
        {renderWaterHygieneSection()}
        {renderLiftsAndEscalatorsSection()}
        {renderRoofingSection()}
        {renderGroundsSection()}
        {renderCleaningSection()}
        {renderAttachmentsSection()}
        {renderPestControlSection()}
        {renderDrainageSection()}
        {renderGlazingSection()}
        {renderDoorsAndLocksSection()}
        {renderCarParkSection()}
        {renderCateringEquipmentSection()}
        {renderSignageSection()}
        {renderAccessibilitySection()}
        {renderFurnitureSection()}
        {renderDecorationSection()}
        {renderFlooringSection()}
        {renderGeneratorsSection()}
        {renderSolarAndEvSection()}
        {renderWasteSection()}
        {renderLandlordSection()}
        {renderInsuranceSection()}
        {renderContractorPreferencesSection()}
        {renderCommunicationsSection()}
        {renderProjectLinkSection()}
        {renderSustainabilitySection()}
        {renderOutOfHoursSection()}
        {renderLaboratorySection()}
        {renderCleanRoomsSection()}
        {renderDataCentreSection()}
        {renderKitchensAndShowersSection()}
        {renderMedicalGasesSection()}
        {renderSwimmingPoolSection()}
        {renderSnowAndIceSection()}
        {renderAsbestosSection()}
        {renderGasSection()}
        {renderVentilationSection()}
        {renderChillersSection()}
        {renderBmsSection()}
        {renderSprinklersSection()}
        {renderEmergencyLightingSection()}
        {renderLightningProtectionSection()}
        {renderFallArrestSection()}
        {renderSignOffSection()}
      </div>

      <div className="woh-form-actions">
        <Button label="Reset" className="p-button-text" onClick={reset} disabled={saving} />
        <Button label="Submit work order" icon="pi pi-send" onClick={submit} loading={saving} />
      </div>
    </div>
  );
};

export default RequestForm;
