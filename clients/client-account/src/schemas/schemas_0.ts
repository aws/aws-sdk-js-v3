const _AC = "AlternateContact";
const _ACD = "AccountCreatedDate";
const _ACT = "AlternateContactType";
const _ADE = "AccessDeniedException";
const _AI = "AccountId";
const _AL = "AddressLine";
const _ALd = "AddressLine1";
const _ALdd = "AddressLine2";
const _ALddr = "AddressLine3";
const _AN = "AccountName";
const _APEU = "AcceptPrimaryEmailUpdate";
const _APEUR = "AcceptPrimaryEmailUpdateRequest";
const _APEURc = "AcceptPrimaryEmailUpdateResponse";
const _AS = "AccountState";
const _C = "City";
const _CA = "CompletedAt";
const _CC = "CountryCode";
const _CE = "ConflictException";
const _CI = "ContactInformation";
const _CIPN = "ContactInformationPhoneNumber";
const _CN = "CompanyName";
const _CR = "ConfigurationRequest";
const _CRD = "ConfigurationRequestDetails";
const _CT = "ClientToken";
const _CTSA = "CurrentTeamSessionArn";
const _DAC = "DeleteAlternateContact";
const _DACR = "DeleteAlternateContactRequest";
const _DMC = "DeleteMpaConfiguration";
const _DMCR = "DeleteMpaConfigurationRequest";
const _DMCRe = "DeleteMpaConfigurationResponse";
const _DOC = "DistrictOrCounty";
const _DR = "DisableRegion";
const _DRR = "DisableRegionRequest";
const _EA = "EmailAddress";
const _ER = "EnableRegion";
const _ERR = "EnableRegionRequest";
const _FN = "FullName";
const _GAC = "GetAlternateContact";
const _GACR = "GetAlternateContactRequest";
const _GACRe = "GetAlternateContactResponse";
const _GAI = "GetAccountInformation";
const _GAIR = "GetAccountInformationRequest";
const _GAIRe = "GetAccountInformationResponse";
const _GCAI = "GovCloudAccountId";
const _GCI = "GetContactInformation";
const _GCIR = "GetContactInformationRequest";
const _GCIRe = "GetContactInformationResponse";
const _GGCAI = "GetGovCloudAccountInformation";
const _GGCAIR = "GetGovCloudAccountInformationRequest";
const _GGCAIRe = "GetGovCloudAccountInformationResponse";
const _GMC = "GetMpaConfiguration";
const _GMCR = "GetMpaConfigurationRequest";
const _GMCRe = "GetMpaConfigurationResponse";
const _GPE = "GetPrimaryEmail";
const _GPER = "GetPrimaryEmailRequest";
const _GPERe = "GetPrimaryEmailResponse";
const _GPEUS = "GetPrimaryEmailUpdateStatus";
const _GPEUSR = "GetPrimaryEmailUpdateStatusRequest";
const _GPEUSRe = "GetPrimaryEmailUpdateStatusResponse";
const _GROS = "GetRegionOptStatus";
const _GROSR = "GetRegionOptStatusRequest";
const _GROSRe = "GetRegionOptStatusResponse";
const _ISE = "InternalServerException";
const _LR = "ListRegions";
const _LRR = "ListRegionsRequest";
const _LRRi = "ListRegionsResponse";
const _MATA = "MpaApprovalTeamArn";
const _MR = "MaxResults";
const _MS = "MpaStatus";
const _MSA = "MpaSessionArn";
const _N = "Name";
const _NT = "NextToken";
const _NTSA = "NewTeamSessionArn";
const _O = "Otp";
const _Op = "Operation";
const _PAC = "PutAlternateContact";
const _PACR = "PutAlternateContactRequest";
const _PAN = "PutAccountName";
const _PANR = "PutAccountNameRequest";
const _PAV = "ProtectedActionsVersion";
const _PC = "PostalCode";
const _PCI = "PutContactInformation";
const _PCIR = "PutContactInformationRequest";
const _PE = "PrimaryEmail";
const _PEA = "PrimaryEmailAddress";
const _PEMS = "PrimaryEmailMpaStatus";
const _PMC = "PutMpaConfiguration";
const _PMCR = "PutMpaConfigurationRequest";
const _PMCRu = "PutMpaConfigurationResponse";
const _PN = "PhoneNumber";
const _R = "Regions";
const _RC = "RequesterComment";
const _RN = "RegionName";
const _RNFE = "ResourceNotFoundException";
const _ROL = "RegionOptList";
const _ROS = "RegionOptStatus";
const _ROSC = "RegionOptStatusContains";
const _RPAV = "RequestedProtectedActionsVersion";
const _RTA = "RequestedTeamArn";
const _RUE = "ResourceUnavailableException";
const _Re = "Region";
const _S = "Status";
const _SA = "StartedAt";
const _SAI = "StandardAccountId";
const _SAe = "SessionArn";
const _SOR = "StateOrRegion";
const _SPEU = "StartPrimaryEmailUpdate";
const _SPEUR = "StartPrimaryEmailUpdateRequest";
const _SPEURt = "StartPrimaryEmailUpdateResponse";
const _SPNV = "SendPhoneNumberVerification";
const _SPNVR = "SendPhoneNumberVerificationRequest";
const _SPNVRe = "SendPhoneNumberVerificationResponse";
const _SS = "SensitiveString";
const _T = "Title";
const _TMRE = "TooManyRequestsException";
const _UA = "UpdatedAt";
const _VE = "ValidationException";
const _VEF = "ValidationExceptionField";
const _VEFL = "ValidationExceptionFieldList";
const _VPN = "VerifyPhoneNumber";
const _VPNR = "VerifyPhoneNumberRequest";
const _VPNRe = "VerifyPhoneNumberResponse";
const _VS = "VerificationStatus";
const _WU = "WebsiteUrl";
const _c = "client";
const _e = "error";
const _eT = "errorType";
const _fL = "fieldList";
const _h = "http";
const _hE = "httpError";
const _hH = "httpHeader";
const _m = "message";
const _n = "name";
const _r = "reason";
const _s = "smithy.ts.sdk.synthetic.com.amazonaws.account";
const _se = "server";
const _xaE = "x-amzn-ErrorType";
const n0 = "com.amazonaws.account";

// smithy-typescript generated code
import { TypeRegistry } from "@smithy/core/schema";
import type {
  StaticErrorSchema,
  StaticListSchema,
  StaticOperationSchema,
  StaticSimpleSchema,
  StaticStructureSchema,
} from "@smithy/types";

import { AccountServiceException } from "../models/AccountServiceException";
import {
  AccessDeniedException,
  ConflictException,
  InternalServerException,
  ResourceNotFoundException,
  ResourceUnavailableException,
  TooManyRequestsException,
  ValidationException,
} from "../models/errors";

/* eslint no-var: 0 */
const _s_registry = new TypeRegistry(_s);
export var AccountServiceException$: StaticErrorSchema = [-3, _s, "AccountServiceException", 0, [], []];
_s_registry.registerError(AccountServiceException$, AccountServiceException);
const n0_registry = new TypeRegistry(n0);
export var AccessDeniedException$: StaticErrorSchema = [-3, n0, _ADE,
  { [_e]: _c, [_hE]: 403 },
  [_m, _eT],
  [0, [0, { [_hH]: _xaE }]], 1
];
n0_registry.registerError(AccessDeniedException$, AccessDeniedException);
export var ConflictException$: StaticErrorSchema = [-3, n0, _CE,
  { [_e]: _c, [_hE]: 409 },
  [_m, _eT],
  [0, [0, { [_hH]: _xaE }]], 1
];
n0_registry.registerError(ConflictException$, ConflictException);
export var InternalServerException$: StaticErrorSchema = [-3, n0, _ISE,
  { [_e]: _se, [_hE]: 500 },
  [_m, _eT],
  [0, [0, { [_hH]: _xaE }]], 1
];
n0_registry.registerError(InternalServerException$, InternalServerException);
export var ResourceNotFoundException$: StaticErrorSchema = [-3, n0, _RNFE,
  { [_e]: _c, [_hE]: 404 },
  [_m, _eT],
  [0, [0, { [_hH]: _xaE }]], 1
];
n0_registry.registerError(ResourceNotFoundException$, ResourceNotFoundException);
export var ResourceUnavailableException$: StaticErrorSchema = [-3, n0, _RUE,
  { [_e]: _c, [_hE]: 424 },
  [_m, _eT],
  [0, [0, { [_hH]: _xaE }]], 1
];
n0_registry.registerError(ResourceUnavailableException$, ResourceUnavailableException);
export var TooManyRequestsException$: StaticErrorSchema = [-3, n0, _TMRE,
  { [_e]: _c, [_hE]: 429 },
  [_m, _eT],
  [0, [0, { [_hH]: _xaE }]], 1
];
n0_registry.registerError(TooManyRequestsException$, TooManyRequestsException);
export var ValidationException$: StaticErrorSchema = [-3, n0, _VE,
  { [_e]: _c, [_hE]: 400 },
  [_m, _r, _fL],
  [[() => SensitiveString, 0], 0, [() => ValidationExceptionFieldList, 0]], 1
];
n0_registry.registerError(ValidationException$, ValidationException);
/**
 * TypeRegistry instances containing modeled errors.
 * @internal
 *
 */
export const errorTypeRegistries = [
  _s_registry,
  n0_registry,
]
var AccountName: StaticSimpleSchema = [0, n0, _AN, 8, 0];
var AddressLine: StaticSimpleSchema = [0, n0, _AL, 8, 0];
var City: StaticSimpleSchema = [0, n0, _C, 8, 0];
var CompanyName: StaticSimpleSchema = [0, n0, _CN, 8, 0];
var ContactInformationPhoneNumber: StaticSimpleSchema = [0, n0, _CIPN, 8, 0];
var CountryCode: StaticSimpleSchema = [0, n0, _CC, 8, 0];
var DistrictOrCounty: StaticSimpleSchema = [0, n0, _DOC, 8, 0];
var EmailAddress: StaticSimpleSchema = [0, n0, _EA, 8, 0];
var FullName: StaticSimpleSchema = [0, n0, _FN, 8, 0];
var Name: StaticSimpleSchema = [0, n0, _N, 8, 0];
var Otp: StaticSimpleSchema = [0, n0, _O, 8, 0];
var PhoneNumber: StaticSimpleSchema = [0, n0, _PN, 8, 0];
var PostalCode: StaticSimpleSchema = [0, n0, _PC, 8, 0];
var PrimaryEmailAddress: StaticSimpleSchema = [0, n0, _PEA, 8, 0];
var RequesterComment: StaticSimpleSchema = [0, n0, _RC, 8, 0];
var SensitiveString: StaticSimpleSchema = [0, n0, _SS, 8, 0];
var StateOrRegion: StaticSimpleSchema = [0, n0, _SOR, 8, 0];
var Title: StaticSimpleSchema = [0, n0, _T, 8, 0];
var WebsiteUrl: StaticSimpleSchema = [0, n0, _WU, 8, 0];
export var AcceptPrimaryEmailUpdateRequest$: StaticStructureSchema = [3, n0, _APEUR,
  0,
  [_PE, _O, _AI, _RC],
  [[() => PrimaryEmailAddress, 0], [() => Otp, 0], 0, [() => RequesterComment, 0]], 2
];
export var AcceptPrimaryEmailUpdateResponse$: StaticStructureSchema = [3, n0, _APEURc,
  0,
  [_S, _MSA],
  [0, 0]
];
export var AlternateContact$: StaticStructureSchema = [3, n0, _AC,
  0,
  [_N, _T, _EA, _PN, _ACT],
  [[() => Name, 0], [() => Title, 0], [() => EmailAddress, 0], [() => PhoneNumber, 0], 0]
];
export var ConfigurationRequestDetails$: StaticStructureSchema = [3, n0, _CRD,
  0,
  [_CTSA, _NTSA, _Op, _S, _RTA, _RPAV, _SA, _CA],
  [0, 0, 0, 0, 0, 0, 5, 5]
];
export var ContactInformation$: StaticStructureSchema = [3, n0, _CI,
  0,
  [_FN, _ALd, _C, _PC, _CC, _PN, _ALdd, _ALddr, _SOR, _DOC, _CN, _WU],
  [[() => FullName, 0], [() => AddressLine, 0], [() => City, 0], [() => PostalCode, 0], [() => CountryCode, 0], [() => ContactInformationPhoneNumber, 0], [() => AddressLine, 0], [() => AddressLine, 0], [() => StateOrRegion, 0], [() => DistrictOrCounty, 0], [() => CompanyName, 0], [() => WebsiteUrl, 0]], 6
];
export var DeleteAlternateContactRequest$: StaticStructureSchema = [3, n0, _DACR,
  0,
  [_ACT, _AI],
  [0, 0], 1
];
export var DeleteMpaConfigurationRequest$: StaticStructureSchema = [3, n0, _DMCR,
  0,
  [_CT, _RC],
  [[0, 4], [() => RequesterComment, 0]]
];
export var DeleteMpaConfigurationResponse$: StaticStructureSchema = [3, n0, _DMCRe,
  0,
  [_MSA],
  [0]
];
export var DisableRegionRequest$: StaticStructureSchema = [3, n0, _DRR,
  0,
  [_RN, _AI],
  [0, 0], 1
];
export var EnableRegionRequest$: StaticStructureSchema = [3, n0, _ERR,
  0,
  [_RN, _AI],
  [0, 0], 1
];
export var GetAccountInformationRequest$: StaticStructureSchema = [3, n0, _GAIR,
  0,
  [_AI],
  [0]
];
export var GetAccountInformationResponse$: StaticStructureSchema = [3, n0, _GAIRe,
  0,
  [_AI, _AN, _ACD, _AS],
  [0, [() => AccountName, 0], 5, 0]
];
export var GetAlternateContactRequest$: StaticStructureSchema = [3, n0, _GACR,
  0,
  [_ACT, _AI],
  [0, 0], 1
];
export var GetAlternateContactResponse$: StaticStructureSchema = [3, n0, _GACRe,
  0,
  [_AC],
  [[() => AlternateContact$, 0]]
];
export var GetContactInformationRequest$: StaticStructureSchema = [3, n0, _GCIR,
  0,
  [_AI],
  [0]
];
export var GetContactInformationResponse$: StaticStructureSchema = [3, n0, _GCIRe,
  0,
  [_CI, _VS],
  [[() => ContactInformation$, 0], 0]
];
export var GetGovCloudAccountInformationRequest$: StaticStructureSchema = [3, n0, _GGCAIR,
  0,
  [_SAI],
  [0]
];
export var GetGovCloudAccountInformationResponse$: StaticStructureSchema = [3, n0, _GGCAIRe,
  0,
  [_GCAI, _AS],
  [0, 0], 2
];
export var GetMpaConfigurationRequest$: StaticStructureSchema = [3, n0, _GMCR,
  0,
  [],
  []
];
export var GetMpaConfigurationResponse$: StaticStructureSchema = [3, n0, _GMCRe,
  0,
  [_MATA, _PAV, _CR],
  [0, 0, () => ConfigurationRequestDetails$]
];
export var GetPrimaryEmailRequest$: StaticStructureSchema = [3, n0, _GPER,
  0,
  [_AI],
  [0]
];
export var GetPrimaryEmailResponse$: StaticStructureSchema = [3, n0, _GPERe,
  0,
  [_PE],
  [[() => PrimaryEmailAddress, 0]]
];
export var GetPrimaryEmailUpdateStatusRequest$: StaticStructureSchema = [3, n0, _GPEUSR,
  0,
  [_AI],
  [0]
];
export var GetPrimaryEmailUpdateStatusResponse$: StaticStructureSchema = [3, n0, _GPEUSRe,
  0,
  [_S, _UA, _MS],
  [0, 4, () => PrimaryEmailMpaStatus$], 1
];
export var GetRegionOptStatusRequest$: StaticStructureSchema = [3, n0, _GROSR,
  0,
  [_RN, _AI],
  [0, 0], 1
];
export var GetRegionOptStatusResponse$: StaticStructureSchema = [3, n0, _GROSRe,
  0,
  [_RN, _ROS],
  [0, 0]
];
export var ListRegionsRequest$: StaticStructureSchema = [3, n0, _LRR,
  0,
  [_AI, _MR, _NT, _ROSC],
  [0, 1, 0, 64 | 0]
];
export var ListRegionsResponse$: StaticStructureSchema = [3, n0, _LRRi,
  0,
  [_NT, _R],
  [0, () => RegionOptList]
];
export var PrimaryEmailMpaStatus$: StaticStructureSchema = [3, n0, _PEMS,
  0,
  [_SAe, _S],
  [0, 0]
];
export var PutAccountNameRequest$: StaticStructureSchema = [3, n0, _PANR,
  0,
  [_AN, _AI],
  [[() => AccountName, 0], 0], 1
];
export var PutAlternateContactRequest$: StaticStructureSchema = [3, n0, _PACR,
  0,
  [_N, _T, _EA, _PN, _ACT, _AI],
  [[() => Name, 0], [() => Title, 0], [() => EmailAddress, 0], [() => PhoneNumber, 0], 0, 0], 5
];
export var PutContactInformationRequest$: StaticStructureSchema = [3, n0, _PCIR,
  0,
  [_CI, _AI],
  [[() => ContactInformation$, 0], 0], 1
];
export var PutMpaConfigurationRequest$: StaticStructureSchema = [3, n0, _PMCR,
  0,
  [_MATA, _PAV, _CT, _RC],
  [0, 0, [0, 4], [() => RequesterComment, 0]], 2
];
export var PutMpaConfigurationResponse$: StaticStructureSchema = [3, n0, _PMCRu,
  0,
  [_CTSA, _NTSA],
  [0, 0]
];
export var Region$: StaticStructureSchema = [3, n0, _Re,
  0,
  [_RN, _ROS],
  [0, 0]
];
export var SendPhoneNumberVerificationRequest$: StaticStructureSchema = [3, n0, _SPNVR,
  0,
  [_AI],
  [0]
];
export var SendPhoneNumberVerificationResponse$: StaticStructureSchema = [3, n0, _SPNVRe,
  0,
  [_S],
  [0]
];
export var StartPrimaryEmailUpdateRequest$: StaticStructureSchema = [3, n0, _SPEUR,
  0,
  [_PE, _AI],
  [[() => PrimaryEmailAddress, 0], 0], 1
];
export var StartPrimaryEmailUpdateResponse$: StaticStructureSchema = [3, n0, _SPEURt,
  0,
  [_S],
  [0]
];
export var ValidationExceptionField$: StaticStructureSchema = [3, n0, _VEF,
  0,
  [_n, _m],
  [0, [() => SensitiveString, 0]], 2
];
export var VerifyPhoneNumberRequest$: StaticStructureSchema = [3, n0, _VPNR,
  0,
  [_O, _AI],
  [[() => Otp, 0], 0], 1
];
export var VerifyPhoneNumberResponse$: StaticStructureSchema = [3, n0, _VPNRe,
  0,
  [_S],
  [0]
];
var __Unit = "unit" as const;
var RegionOptList: StaticListSchema = [1, n0, _ROL,
  0, () => Region$
];
var RegionOptStatusList = 64 | 0;
var ValidationExceptionFieldList: StaticListSchema = [1, n0, _VEFL,
  0, [() => ValidationExceptionField$,
    0]
];
export var AcceptPrimaryEmailUpdate$: StaticOperationSchema = [9, n0, _APEU,
  { [_h]: ["POST", "/acceptPrimaryEmailUpdate", 200] }, () => AcceptPrimaryEmailUpdateRequest$, () => AcceptPrimaryEmailUpdateResponse$
];
export var DeleteAlternateContact$: StaticOperationSchema = [9, n0, _DAC,
  { [_h]: ["POST", "/deleteAlternateContact", 200] }, () => DeleteAlternateContactRequest$, () => __Unit
];
export var DeleteMpaConfiguration$: StaticOperationSchema = [9, n0, _DMC,
  { [_h]: ["POST", "/deleteMpaConfiguration", 202] }, () => DeleteMpaConfigurationRequest$, () => DeleteMpaConfigurationResponse$
];
export var DisableRegion$: StaticOperationSchema = [9, n0, _DR,
  { [_h]: ["POST", "/disableRegion", 200] }, () => DisableRegionRequest$, () => __Unit
];
export var EnableRegion$: StaticOperationSchema = [9, n0, _ER,
  { [_h]: ["POST", "/enableRegion", 200] }, () => EnableRegionRequest$, () => __Unit
];
export var GetAccountInformation$: StaticOperationSchema = [9, n0, _GAI,
  { [_h]: ["POST", "/getAccountInformation", 200] }, () => GetAccountInformationRequest$, () => GetAccountInformationResponse$
];
export var GetAlternateContact$: StaticOperationSchema = [9, n0, _GAC,
  { [_h]: ["POST", "/getAlternateContact", 200] }, () => GetAlternateContactRequest$, () => GetAlternateContactResponse$
];
export var GetContactInformation$: StaticOperationSchema = [9, n0, _GCI,
  { [_h]: ["POST", "/getContactInformation", 200] }, () => GetContactInformationRequest$, () => GetContactInformationResponse$
];
export var GetGovCloudAccountInformation$: StaticOperationSchema = [9, n0, _GGCAI,
  { [_h]: ["POST", "/getGovCloudAccountInformation", 200] }, () => GetGovCloudAccountInformationRequest$, () => GetGovCloudAccountInformationResponse$
];
export var GetMpaConfiguration$: StaticOperationSchema = [9, n0, _GMC,
  { [_h]: ["POST", "/getMpaConfiguration", 200] }, () => GetMpaConfigurationRequest$, () => GetMpaConfigurationResponse$
];
export var GetPrimaryEmail$: StaticOperationSchema = [9, n0, _GPE,
  { [_h]: ["POST", "/getPrimaryEmail", 200] }, () => GetPrimaryEmailRequest$, () => GetPrimaryEmailResponse$
];
export var GetPrimaryEmailUpdateStatus$: StaticOperationSchema = [9, n0, _GPEUS,
  { [_h]: ["POST", "/getPrimaryEmailUpdateStatus", 200] }, () => GetPrimaryEmailUpdateStatusRequest$, () => GetPrimaryEmailUpdateStatusResponse$
];
export var GetRegionOptStatus$: StaticOperationSchema = [9, n0, _GROS,
  { [_h]: ["POST", "/getRegionOptStatus", 200] }, () => GetRegionOptStatusRequest$, () => GetRegionOptStatusResponse$
];
export var ListRegions$: StaticOperationSchema = [9, n0, _LR,
  { [_h]: ["POST", "/listRegions", 200] }, () => ListRegionsRequest$, () => ListRegionsResponse$
];
export var PutAccountName$: StaticOperationSchema = [9, n0, _PAN,
  { [_h]: ["POST", "/putAccountName", 200] }, () => PutAccountNameRequest$, () => __Unit
];
export var PutAlternateContact$: StaticOperationSchema = [9, n0, _PAC,
  { [_h]: ["POST", "/putAlternateContact", 200] }, () => PutAlternateContactRequest$, () => __Unit
];
export var PutContactInformation$: StaticOperationSchema = [9, n0, _PCI,
  { [_h]: ["POST", "/putContactInformation", 200] }, () => PutContactInformationRequest$, () => __Unit
];
export var PutMpaConfiguration$: StaticOperationSchema = [9, n0, _PMC,
  { [_h]: ["POST", "/putMpaConfiguration", 202] }, () => PutMpaConfigurationRequest$, () => PutMpaConfigurationResponse$
];
export var SendPhoneNumberVerification$: StaticOperationSchema = [9, n0, _SPNV,
  { [_h]: ["POST", "/sendPhoneNumberVerification", 200] }, () => SendPhoneNumberVerificationRequest$, () => SendPhoneNumberVerificationResponse$
];
export var StartPrimaryEmailUpdate$: StaticOperationSchema = [9, n0, _SPEU,
  { [_h]: ["POST", "/startPrimaryEmailUpdate", 200] }, () => StartPrimaryEmailUpdateRequest$, () => StartPrimaryEmailUpdateResponse$
];
export var VerifyPhoneNumber$: StaticOperationSchema = [9, n0, _VPN,
  { [_h]: ["POST", "/verifyPhoneNumber", 200] }, () => VerifyPhoneNumberRequest$, () => VerifyPhoneNumberResponse$
];
