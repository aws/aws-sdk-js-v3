import {
  AccessDeniedException,
  AccessDeniedException$,
  AmountBreakdown$,
  BatchGetInvoiceProfile$,
  BatchGetInvoiceProfileCommand,
  BatchGetInvoiceProfileRequest$,
  BatchGetInvoiceProfileResponse$,
  BillingEntity,
  BillingPeriod$,
  BillType,
  BuyerDomain,
  ConflictException,
  ConflictException$,
  ConnectionTestingMethod,
  Contact$,
  CreateInvoiceUnit$,
  CreateInvoiceUnitCommand,
  CreateInvoiceUnitRequest$,
  CreateInvoiceUnitResponse$,
  CreateProcurementPortalPreference$,
  CreateProcurementPortalPreferenceCommand,
  CreateProcurementPortalPreferenceRequest$,
  CreateProcurementPortalPreferenceResponse$,
  CurrencyExchangeDetails$,
  DateInterval$,
  DeleteInvoiceUnit$,
  DeleteInvoiceUnitCommand,
  DeleteInvoiceUnitRequest$,
  DeleteInvoiceUnitResponse$,
  DeleteProcurementPortalPreference$,
  DeleteProcurementPortalPreferenceCommand,
  DeleteProcurementPortalPreferenceRequest$,
  DeleteProcurementPortalPreferenceResponse$,
  DiscountsBreakdown$,
  DiscountsBreakdownAmount$,
  DocumentFormat,
  EinvoiceDeliveryAttachmentType,
  EinvoiceDeliveryDocumentType,
  EinvoiceDeliveryPreference$,
  EinvoiceDeliveryStatus,
  Entity$,
  FeatureConfigurations$,
  FeesBreakdown$,
  FeesBreakdownAmount$,
  Filters$,
  GetEinvoiceDocument$,
  GetEinvoiceDocumentCommand,
  GetEinvoiceDocumentRequest$,
  GetEinvoiceDocumentResponse$,
  GetInvoicePDF$,
  GetInvoicePDFCommand,
  GetInvoicePDFRequest$,
  GetInvoicePDFResponse$,
  GetInvoiceUnit$,
  GetInvoiceUnitCommand,
  GetInvoiceUnitRequest$,
  GetInvoiceUnitResponse$,
  GetProcurementPortalPreference$,
  GetProcurementPortalPreferenceCommand,
  GetProcurementPortalPreferenceRequest$,
  GetProcurementPortalPreferenceResponse$,
  InternalServerException,
  InternalServerException$,
  InvoiceConfiguration$,
  InvoiceCurrencyAmount$,
  InvoiceFrequency,
  InvoicePDF$,
  InvoiceProfile$,
  InvoiceSummariesFilter$,
  InvoiceSummariesSelector$,
  InvoiceSummary$,
  InvoiceType,
  InvoiceUnit$,
  InvoiceUnitRule$,
  Invoicing,
  InvoicingClient,
  InvoicingServiceException,
  ListInvoiceSummaries$,
  ListInvoiceSummariesCommand,
  ListInvoiceSummariesRequest$,
  ListInvoiceSummariesResourceType,
  ListInvoiceSummariesResponse$,
  ListInvoiceUnits$,
  ListInvoiceUnitsCommand,
  ListInvoiceUnitsRequest$,
  ListInvoiceUnitsResponse$,
  ListProcurementPortalPreferences$,
  ListProcurementPortalPreferencesCommand,
  ListProcurementPortalPreferencesRequest$,
  ListProcurementPortalPreferencesResponse$,
  ListProcurementPortals$,
  ListProcurementPortalsCommand,
  ListProcurementPortalsRequest$,
  ListProcurementPortalsResponse$,
  ListProcurementPortalSuppliers$,
  ListProcurementPortalSuppliersCommand,
  ListProcurementPortalSuppliersRequest$,
  ListProcurementPortalSuppliersResponse$,
  ListTagsForResource$,
  ListTagsForResourceCommand,
  ListTagsForResourceRequest$,
  ListTagsForResourceResponse$,
  MarketplacePunchOutPreference$,
  paginateListInvoiceSummaries,
  paginateListInvoiceUnits,
  paginateListProcurementPortalPreferences,
  paginateListProcurementPortals,
  paginateListProcurementPortalSuppliers,
  ProcurementPortal$,
  ProcurementPortalEnv,
  ProcurementPortalName,
  ProcurementPortalPreference$,
  ProcurementPortalPreferenceSelector$,
  ProcurementPortalPreferenceStatus,
  ProcurementPortalPreferenceSummary$,
  ProcurementPortalSupplier$,
  Protocol,
  PurchaseOrderDataSource$,
  PurchaseOrderDataSourceType,
  PutProcurementPortalPreference$,
  PutProcurementPortalPreferenceCommand,
  PutProcurementPortalPreferenceRequest$,
  PutProcurementPortalPreferenceResponse$,
  ReceiverAddress$,
  ReceiverRole,
  ResourceNotFoundException,
  ResourceNotFoundException$,
  ResourceTag$,
  SendProcurementPortalValidation$,
  SendProcurementPortalValidationCommand,
  SendProcurementPortalValidationRequest$,
  SendProcurementPortalValidationResponse$,
  ServiceQuotaExceededException,
  ServiceQuotaExceededException$,
  SupplementalDocument$,
  SupplementalDocumentType,
  SupplierDomain,
  TagResource$,
  TagResourceCommand,
  TagResourceRequest$,
  TagResourceResponse$,
  TaxAuthorityStatus,
  TaxesBreakdown$,
  TaxesBreakdownAmount$,
  TestEnvPreference$,
  TestEnvPreferenceInput$,
  ThrottlingException,
  ThrottlingException$,
  UntagResource$,
  UntagResourceCommand,
  UntagResourceRequest$,
  UntagResourceResponse$,
  UpdateInvoiceUnit$,
  UpdateInvoiceUnitCommand,
  UpdateInvoiceUnitRequest$,
  UpdateInvoiceUnitResponse$,
  UpdateProcurementPortalPreferenceStatus$,
  UpdateProcurementPortalPreferenceStatusCommand,
  UpdateProcurementPortalPreferenceStatusRequest$,
  UpdateProcurementPortalPreferenceStatusResponse$,
  ValidationException,
  ValidationException$,
  ValidationExceptionField$,
  ValidationExceptionReason,
  VerifyProcurementPortalValidation$,
  VerifyProcurementPortalValidationCommand,
  VerifyProcurementPortalValidationRequest$,
  VerifyProcurementPortalValidationResponse$,
} from "../dist-cjs/index.js";
import assert from "node:assert";
// clients
assert(typeof InvoicingClient === "function");
assert(typeof Invoicing === "function");
// commands
assert(typeof BatchGetInvoiceProfileCommand === "function");
assert(typeof BatchGetInvoiceProfile$ === "object");
assert(typeof CreateInvoiceUnitCommand === "function");
assert(typeof CreateInvoiceUnit$ === "object");
assert(typeof CreateProcurementPortalPreferenceCommand === "function");
assert(typeof CreateProcurementPortalPreference$ === "object");
assert(typeof DeleteInvoiceUnitCommand === "function");
assert(typeof DeleteInvoiceUnit$ === "object");
assert(typeof DeleteProcurementPortalPreferenceCommand === "function");
assert(typeof DeleteProcurementPortalPreference$ === "object");
assert(typeof GetEinvoiceDocumentCommand === "function");
assert(typeof GetEinvoiceDocument$ === "object");
assert(typeof GetInvoicePDFCommand === "function");
assert(typeof GetInvoicePDF$ === "object");
assert(typeof GetInvoiceUnitCommand === "function");
assert(typeof GetInvoiceUnit$ === "object");
assert(typeof GetProcurementPortalPreferenceCommand === "function");
assert(typeof GetProcurementPortalPreference$ === "object");
assert(typeof ListInvoiceSummariesCommand === "function");
assert(typeof ListInvoiceSummaries$ === "object");
assert(typeof ListInvoiceUnitsCommand === "function");
assert(typeof ListInvoiceUnits$ === "object");
assert(typeof ListProcurementPortalPreferencesCommand === "function");
assert(typeof ListProcurementPortalPreferences$ === "object");
assert(typeof ListProcurementPortalsCommand === "function");
assert(typeof ListProcurementPortals$ === "object");
assert(typeof ListProcurementPortalSuppliersCommand === "function");
assert(typeof ListProcurementPortalSuppliers$ === "object");
assert(typeof ListTagsForResourceCommand === "function");
assert(typeof ListTagsForResource$ === "object");
assert(typeof PutProcurementPortalPreferenceCommand === "function");
assert(typeof PutProcurementPortalPreference$ === "object");
assert(typeof SendProcurementPortalValidationCommand === "function");
assert(typeof SendProcurementPortalValidation$ === "object");
assert(typeof TagResourceCommand === "function");
assert(typeof TagResource$ === "object");
assert(typeof UntagResourceCommand === "function");
assert(typeof UntagResource$ === "object");
assert(typeof UpdateInvoiceUnitCommand === "function");
assert(typeof UpdateInvoiceUnit$ === "object");
assert(typeof UpdateProcurementPortalPreferenceStatusCommand === "function");
assert(typeof UpdateProcurementPortalPreferenceStatus$ === "object");
assert(typeof VerifyProcurementPortalValidationCommand === "function");
assert(typeof VerifyProcurementPortalValidation$ === "object");
// structural schemas
assert(typeof AmountBreakdown$ === "object");
assert(typeof BatchGetInvoiceProfileRequest$ === "object");
assert(typeof BatchGetInvoiceProfileResponse$ === "object");
assert(typeof BillingPeriod$ === "object");
assert(typeof Contact$ === "object");
assert(typeof CreateInvoiceUnitRequest$ === "object");
assert(typeof CreateInvoiceUnitResponse$ === "object");
assert(typeof CreateProcurementPortalPreferenceRequest$ === "object");
assert(typeof CreateProcurementPortalPreferenceResponse$ === "object");
assert(typeof CurrencyExchangeDetails$ === "object");
assert(typeof DateInterval$ === "object");
assert(typeof DeleteInvoiceUnitRequest$ === "object");
assert(typeof DeleteInvoiceUnitResponse$ === "object");
assert(typeof DeleteProcurementPortalPreferenceRequest$ === "object");
assert(typeof DeleteProcurementPortalPreferenceResponse$ === "object");
assert(typeof DiscountsBreakdown$ === "object");
assert(typeof DiscountsBreakdownAmount$ === "object");
assert(typeof EinvoiceDeliveryPreference$ === "object");
assert(typeof Entity$ === "object");
assert(typeof FeatureConfigurations$ === "object");
assert(typeof FeesBreakdown$ === "object");
assert(typeof FeesBreakdownAmount$ === "object");
assert(typeof Filters$ === "object");
assert(typeof GetEinvoiceDocumentRequest$ === "object");
assert(typeof GetEinvoiceDocumentResponse$ === "object");
assert(typeof GetInvoicePDFRequest$ === "object");
assert(typeof GetInvoicePDFResponse$ === "object");
assert(typeof GetInvoiceUnitRequest$ === "object");
assert(typeof GetInvoiceUnitResponse$ === "object");
assert(typeof GetProcurementPortalPreferenceRequest$ === "object");
assert(typeof GetProcurementPortalPreferenceResponse$ === "object");
assert(typeof InvoiceConfiguration$ === "object");
assert(typeof InvoiceCurrencyAmount$ === "object");
assert(typeof InvoicePDF$ === "object");
assert(typeof InvoiceProfile$ === "object");
assert(typeof InvoiceSummariesFilter$ === "object");
assert(typeof InvoiceSummariesSelector$ === "object");
assert(typeof InvoiceSummary$ === "object");
assert(typeof InvoiceUnit$ === "object");
assert(typeof InvoiceUnitRule$ === "object");
assert(typeof ListInvoiceSummariesRequest$ === "object");
assert(typeof ListInvoiceSummariesResponse$ === "object");
assert(typeof ListInvoiceUnitsRequest$ === "object");
assert(typeof ListInvoiceUnitsResponse$ === "object");
assert(typeof ListProcurementPortalPreferencesRequest$ === "object");
assert(typeof ListProcurementPortalPreferencesResponse$ === "object");
assert(typeof ListProcurementPortalsRequest$ === "object");
assert(typeof ListProcurementPortalsResponse$ === "object");
assert(typeof ListProcurementPortalSuppliersRequest$ === "object");
assert(typeof ListProcurementPortalSuppliersResponse$ === "object");
assert(typeof ListTagsForResourceRequest$ === "object");
assert(typeof ListTagsForResourceResponse$ === "object");
assert(typeof MarketplacePunchOutPreference$ === "object");
assert(typeof ProcurementPortal$ === "object");
assert(typeof ProcurementPortalPreference$ === "object");
assert(typeof ProcurementPortalPreferenceSelector$ === "object");
assert(typeof ProcurementPortalPreferenceSummary$ === "object");
assert(typeof ProcurementPortalSupplier$ === "object");
assert(typeof PurchaseOrderDataSource$ === "object");
assert(typeof PutProcurementPortalPreferenceRequest$ === "object");
assert(typeof PutProcurementPortalPreferenceResponse$ === "object");
assert(typeof ReceiverAddress$ === "object");
assert(typeof ResourceTag$ === "object");
assert(typeof SendProcurementPortalValidationRequest$ === "object");
assert(typeof SendProcurementPortalValidationResponse$ === "object");
assert(typeof SupplementalDocument$ === "object");
assert(typeof TagResourceRequest$ === "object");
assert(typeof TagResourceResponse$ === "object");
assert(typeof TaxesBreakdown$ === "object");
assert(typeof TaxesBreakdownAmount$ === "object");
assert(typeof TestEnvPreference$ === "object");
assert(typeof TestEnvPreferenceInput$ === "object");
assert(typeof UntagResourceRequest$ === "object");
assert(typeof UntagResourceResponse$ === "object");
assert(typeof UpdateInvoiceUnitRequest$ === "object");
assert(typeof UpdateInvoiceUnitResponse$ === "object");
assert(typeof UpdateProcurementPortalPreferenceStatusRequest$ === "object");
assert(typeof UpdateProcurementPortalPreferenceStatusResponse$ === "object");
assert(typeof ValidationExceptionField$ === "object");
assert(typeof VerifyProcurementPortalValidationRequest$ === "object");
assert(typeof VerifyProcurementPortalValidationResponse$ === "object");
// enums
assert(typeof BillingEntity === "object");
assert(typeof BillType === "object");
assert(typeof BuyerDomain === "object");
assert(typeof ConnectionTestingMethod === "object");
assert(typeof DocumentFormat === "object");
assert(typeof EinvoiceDeliveryAttachmentType === "object");
assert(typeof EinvoiceDeliveryDocumentType === "object");
assert(typeof EinvoiceDeliveryStatus === "object");
assert(typeof InvoiceFrequency === "object");
assert(typeof InvoiceType === "object");
assert(typeof ListInvoiceSummariesResourceType === "object");
assert(typeof ProcurementPortalEnv === "object");
assert(typeof ProcurementPortalName === "object");
assert(typeof ProcurementPortalPreferenceStatus === "object");
assert(typeof Protocol === "object");
assert(typeof PurchaseOrderDataSourceType === "object");
assert(typeof ReceiverRole === "object");
assert(typeof SupplementalDocumentType === "object");
assert(typeof SupplierDomain === "object");
assert(typeof TaxAuthorityStatus === "object");
assert(typeof ValidationExceptionReason === "object");
// errors
assert(AccessDeniedException.prototype instanceof InvoicingServiceException);
assert(typeof AccessDeniedException$ === "object");
assert(ConflictException.prototype instanceof InvoicingServiceException);
assert(typeof ConflictException$ === "object");
assert(InternalServerException.prototype instanceof InvoicingServiceException);
assert(typeof InternalServerException$ === "object");
assert(ResourceNotFoundException.prototype instanceof InvoicingServiceException);
assert(typeof ResourceNotFoundException$ === "object");
assert(ServiceQuotaExceededException.prototype instanceof InvoicingServiceException);
assert(typeof ServiceQuotaExceededException$ === "object");
assert(ThrottlingException.prototype instanceof InvoicingServiceException);
assert(typeof ThrottlingException$ === "object");
assert(ValidationException.prototype instanceof InvoicingServiceException);
assert(typeof ValidationException$ === "object");
assert(InvoicingServiceException.prototype instanceof Error);
// paginators
assert(typeof paginateListInvoiceSummaries === "function");
assert(typeof paginateListInvoiceUnits === "function");
assert(typeof paginateListProcurementPortalPreferences === "function");
assert(typeof paginateListProcurementPortalSuppliers === "function");
assert(typeof paginateListProcurementPortals === "function");
console.log(`Invoicing index test passed.`);
