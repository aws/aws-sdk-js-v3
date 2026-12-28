const _ADE = "AccessDeniedException";
const _AS = "AssignmentSummary";
const _ASL = "AssignmentSummaryList";
const _BDG = "BatchDescribeGroups";
const _BDGE = "BatchDescribeGroupsError";
const _BDGEa = "BatchDescribeGroupsErrors";
const _BDGR = "BatchDescribeGroupsRequest";
const _BDGRa = "BatchDescribeGroupsResponse";
const _BDU = "BatchDescribeUsers";
const _BDUE = "BatchDescribeUsersError";
const _BDUEa = "BatchDescribeUsersErrors";
const _BDUR = "BatchDescribeUsersRequest";
const _BDURa = "BatchDescribeUsersResponse";
const _CA = "CreateAssignment";
const _CAR = "CreateAssignmentRequest";
const _CARr = "CreateAssignmentResponse";
const _CE = "ConflictException";
const _CI = "ClientId";
const _CK = "ClaimKey";
const _CP = "CreditPool";
const _CPL = "CreditPoolList";
const _CPLr = "CreditPurchaseList";
const _CPR = "CreateProfileRequest";
const _CPRr = "CreateProfileResponse";
const _CPr = "CreditPurchase";
const _CPre = "CreateProfile";
const _DA = "DeleteAssignment";
const _DAR = "DeleteAssignmentRequest";
const _DARe = "DeleteAssignmentResponse";
const _DP = "DeleteProfile";
const _DPR = "DeleteProfileRequest";
const _DPRe = "DeleteProfileResponse";
const _EID = "ExternalIdentityDetails";
const _EIS = "ExternalIdentitySource";
const _FN = "FamilyName";
const _G = "Group";
const _GN = "GivenName";
const _GPME = "GetPaymentModelEligibility";
const _GPMER = "GetPaymentModelEligibilityRequest";
const _GPMERe = "GetPaymentModelEligibilityResponse";
const _Gr = "Groups";
const _ID = "IdentityDetails";
const _IS = "IdentitySource";
const _ISE = "InternalServerException";
const _IU = "IssuerUrl";
const _LA = "ListAssignments";
const _LAR = "ListAssignmentsRequest";
const _LARi = "ListAssignmentsResponse";
const _LCP = "ListCreditPurchases";
const _LCPR = "ListCreditPurchasesRequest";
const _LCPRi = "ListCreditPurchasesResponse";
const _LG = "ListGroups";
const _LGR = "ListGroupsRequest";
const _LGRi = "ListGroupsResponse";
const _LP = "ListProfiles";
const _LPR = "ListProfilesRequest";
const _LPRi = "ListProfilesResponse";
const _LU = "ListUsers";
const _LUL = "ListUsageLimits";
const _LULR = "ListUsageLimitsRequest";
const _LULRi = "ListUsageLimitsResponse";
const _LUR = "ListUsersRequest";
const _LURi = "ListUsersResponse";
const _N = "Name";
const _OIDCCK = "OIDCClaimKeys";
const _P = "Profile";
const _PL = "ProfileList";
const _RNFE = "ResourceNotFoundException";
const _RTC = "ReferenceTrackerConfiguration";
const _SSOID = "SSOIdentityDetails";
const _SSOIS = "SSOIdentitySource";
const _SUL = "SetUsageLimit";
const _SULR = "SetUsageLimitRequest";
const _SULRe = "SetUsageLimitResponse";
const _T = "Tag";
const _TE = "ThrottlingException";
const _TL = "TagList";
const _U = "User";
const _UA = "UpdateAssignment";
const _UAR = "UpdateAssignmentRequest";
const _UARp = "UpdateAssignmentResponse";
const _ULL = "UsageLimitList";
const _ULS = "UsageLimitSummary";
const _UN = "UserName";
const _UP = "UpdateProfile";
const _UPR = "UpdateProfileRequest";
const _UPRp = "UpdateProfileResponse";
const _Us = "Users";
const _VE = "ValidationException";
const _a = "arn";
const _aC = "assignmentCategory";
const _aCK = "appClaimKey";
const _aT = "assignmentType";
const _as = "assignments";
const _c = "client";
const _cA = "createdAt";
const _cI = "clientId";
const _cP = "creditPurchases";
const _cPr = "creditPools";
const _cT = "clientToken";
const _co = "code";
const _d = "description";
const _dM = "deletionMode";
const _dS = "deletionScope";
const _e = "error";
const _eA = "expiresAt";
const _eF = "effectiveFrom";
const _eI = "entitlementId";
const _eID = "externalIdentityDetails";
const _eIS = "externalIdentitySource";
const _er = "errors";
const _fN = "familyName";
const _fNu = "fullName";
const _g = "groups";
const _gI = "groupId";
const _gIr = "groupIds";
const _gN = "givenName";
const _hE = "httpError";
const _iA = "instanceArn";
const _iD = "identityDetails";
const _iISA = "isIndividualSubscriptionAllowed";
const _iMA = "isMemberAccount";
const _iS = "identitySource";
const _iSS = "isSorSupported";
const _iU = "issuerUrl";
const _jSRA = "jitSubscriptionRoleArn";
const _k = "key";
const _kKA = "kmsKeyArn";
const _m = "message";
const _mR = "maxResults";
const _n = "name";
const _nT = "nextToken";
const _oCK = "oidcClaimKeys";
const _p = "profiles";
const _pA = "profileArn";
const _pI = "principalId";
const _pM = "paymentModel";
const _pN = "profileName";
const _pT = "principalType";
const _q = "quantity";
const _r = "reason";
const _rT = "resourceType";
const _rTC = "referenceTrackerConfiguration";
const _rWR = "recommendationsWithReferences";
const _s = "smithy.ts.sdk.synthetic.com.amazonaws.kiroadmin";
const _sCA = "scheduledChangeAt";
const _sE = "scimEndpoint";
const _sI = "scopeId";
const _sID = "ssoIdentityDetails";
const _sIS = "ssoIdentitySource";
const _sR = "ssoRegion";
const _sST = "scheduledSubscriptionType";
const _sSTu = "subscriptionStartType";
const _sT = "subscriptionType";
const _sc = "scope";
const _se = "server";
const _so = "source";
const _st = "status";
const _t = "tags";
const _tICK = "tokenIdClaimKey";
const _u = "users";
const _uI = "userId";
const _uICK = "userIdClaimKey";
const _uIs = "userIds";
const _uL = "usageLimits";
const _uLs = "usageLimit";
const _v = "value";
const n0 = "com.amazonaws.kiroadmin";

// smithy-typescript generated code
import { TypeRegistry } from "@smithy/core/schema";
import type {
  StaticErrorSchema,
  StaticListSchema,
  StaticOperationSchema,
  StaticSimpleSchema,
  StaticStructureSchema,
  StaticUnionSchema,
} from "@smithy/types";

import {
  AccessDeniedException,
  ConflictException,
  InternalServerException,
  ResourceNotFoundException,
  ThrottlingException,
  ValidationException,
} from "../models/errors";
import { KiroAdminServiceException } from "../models/KiroAdminServiceException";

/* eslint no-var: 0 */
const _s_registry = new TypeRegistry(_s);
export var KiroAdminServiceException$: StaticErrorSchema = [-3, _s, "KiroAdminServiceException", 0, [], []];
_s_registry.registerError(KiroAdminServiceException$, KiroAdminServiceException);
const n0_registry = new TypeRegistry(n0);
export var AccessDeniedException$: StaticErrorSchema = [-3, n0, _ADE,
  { [_e]: _c, [_hE]: 403 },
  [_m],
  [0], 1
];
n0_registry.registerError(AccessDeniedException$, AccessDeniedException);
export var ConflictException$: StaticErrorSchema = [-3, n0, _CE,
  { [_e]: _c, [_hE]: 409 },
  [_m],
  [0], 1
];
n0_registry.registerError(ConflictException$, ConflictException);
export var InternalServerException$: StaticErrorSchema = [-3, n0, _ISE,
  { [_e]: _se, [_hE]: 500 },
  [_m],
  [0], 1
];
n0_registry.registerError(InternalServerException$, InternalServerException);
export var ResourceNotFoundException$: StaticErrorSchema = [-3, n0, _RNFE,
  { [_e]: _c, [_hE]: 404 },
  [_m],
  [0], 1
];
n0_registry.registerError(ResourceNotFoundException$, ResourceNotFoundException);
export var ThrottlingException$: StaticErrorSchema = [-3, n0, _TE,
  { [_e]: _c, [_hE]: 429 },
  [_m],
  [0], 1
];
n0_registry.registerError(ThrottlingException$, ThrottlingException);
export var ValidationException$: StaticErrorSchema = [-3, n0, _VE,
  { [_e]: _c, [_hE]: 400 },
  [_m, _r],
  [0, 0], 2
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
var ClaimKey: StaticSimpleSchema = [0, n0, _CK, 8, 0];
var ClientId: StaticSimpleSchema = [0, n0, _CI, 8, 0];
var FamilyName: StaticSimpleSchema = [0, n0, _FN, 8, 0];
var GivenName: StaticSimpleSchema = [0, n0, _GN, 8, 0];
var IssuerUrl: StaticSimpleSchema = [0, n0, _IU, 8, 0];
var UserName: StaticSimpleSchema = [0, n0, _UN, 8, 0];
export var AssignmentSummary$: StaticStructureSchema = [3, n0, _AS,
  0,
  [_pI, _pT, _sT, _cA, _eA, _sST, _sCA],
  [0, 0, 0, 4, 4, 0, 4], 3
];
export var BatchDescribeGroupsError$: StaticStructureSchema = [3, n0, _BDGE,
  0,
  [_gI, _co, _m],
  [0, 0, 0], 3
];
export var BatchDescribeGroupsRequest$: StaticStructureSchema = [3, n0, _BDGR,
  0,
  [_pA, _gIr],
  [0, 64 | 0], 2
];
export var BatchDescribeGroupsResponse$: StaticStructureSchema = [3, n0, _BDGRa,
  0,
  [_g, _er],
  [() => Groups, () => BatchDescribeGroupsErrors], 1
];
export var BatchDescribeUsersError$: StaticStructureSchema = [3, n0, _BDUE,
  0,
  [_uI, _co, _m],
  [0, 0, 0], 3
];
export var BatchDescribeUsersRequest$: StaticStructureSchema = [3, n0, _BDUR,
  0,
  [_pA, _uIs],
  [0, 64 | 0], 2
];
export var BatchDescribeUsersResponse$: StaticStructureSchema = [3, n0, _BDURa,
  0,
  [_u, _er],
  [[() => Users, 0], () => BatchDescribeUsersErrors], 1
];
export var CreateAssignmentRequest$: StaticStructureSchema = [3, n0, _CAR,
  0,
  [_pI, _pT, _sT, _aT],
  [0, 0, 0, 0]
];
export var CreateAssignmentResponse$: StaticStructureSchema = [3, n0, _CARr,
  0,
  [],
  []
];
export var CreateProfileRequest$: StaticStructureSchema = [3, n0, _CPR,
  0,
  [_iS, _pN, _rTC, _d, _cT, _kKA, _t],
  [[() => IdentitySource$, 0], 0, () => ReferenceTrackerConfiguration$, 0, [0, 4], 0, () => TagList], 3
];
export var CreateProfileResponse$: StaticStructureSchema = [3, n0, _CPRr,
  0,
  [_pA],
  [0], 1
];
export var CreditPool$: StaticStructureSchema = [3, n0, _CP,
  0,
  [_a],
  [0], 1
];
export var CreditPurchase$: StaticStructureSchema = [3, n0, _CPr,
  0,
  [_eI, _q, _st, _so, _cA, _eA],
  [0, 1, 0, 0, 4, 4], 3
];
export var DeleteAssignmentRequest$: StaticStructureSchema = [3, n0, _DAR,
  0,
  [_pI, _pT, _dM, _sT, _dS],
  [0, 0, 0, 0, 0]
];
export var DeleteAssignmentResponse$: StaticStructureSchema = [3, n0, _DARe,
  0,
  [],
  []
];
export var DeleteProfileRequest$: StaticStructureSchema = [3, n0, _DPR,
  0,
  [_pA],
  [0], 1
];
export var DeleteProfileResponse$: StaticStructureSchema = [3, n0, _DPRe,
  0,
  [],
  []
];
export var ExternalIdentityDetails$: StaticStructureSchema = [3, n0, _EID,
  0,
  [_iU, _cI, _sE, _sSTu, _jSRA],
  [[() => IssuerUrl, 0], [() => ClientId, 0], 0, 0, 0]
];
export var ExternalIdentitySource$: StaticStructureSchema = [3, n0, _EIS,
  0,
  [_iU, _cI, _sSTu, _jSRA, _oCK],
  [[() => IssuerUrl, 0], [() => ClientId, 0], 0, 0, [() => OIDCClaimKeys$, 0]], 2
];
export var GetPaymentModelEligibilityRequest$: StaticStructureSchema = [3, n0, _GPMER,
  0,
  [],
  []
];
export var GetPaymentModelEligibilityResponse$: StaticStructureSchema = [3, n0, _GPMERe,
  0,
  [_pM, _iMA, _iSS, _iISA],
  [0, 2, 2, 2], 1
];
export var Group$: StaticStructureSchema = [3, n0, _G,
  0,
  [_gI, _n],
  [0, 0], 1
];
export var ListAssignmentsRequest$: StaticStructureSchema = [3, n0, _LAR,
  0,
  [_aC, _mR, _nT],
  [0, 1, 0], 1
];
export var ListAssignmentsResponse$: StaticStructureSchema = [3, n0, _LARi,
  0,
  [_as, _nT],
  [() => AssignmentSummaryList, 0], 1
];
export var ListCreditPurchasesRequest$: StaticStructureSchema = [3, n0, _LCPR,
  0,
  [_st, _mR, _nT],
  [0, 1, 0]
];
export var ListCreditPurchasesResponse$: StaticStructureSchema = [3, n0, _LCPRi,
  0,
  [_cP, _nT],
  [() => CreditPurchaseList, 0], 1
];
export var ListGroupsRequest$: StaticStructureSchema = [3, n0, _LGR,
  0,
  [_pA, _mR, _nT],
  [0, 1, 0], 1
];
export var ListGroupsResponse$: StaticStructureSchema = [3, n0, _LGRi,
  0,
  [_g, _nT],
  [() => Groups, 0], 1
];
export var ListProfilesRequest$: StaticStructureSchema = [3, n0, _LPR,
  0,
  [_mR, _nT],
  [1, 0]
];
export var ListProfilesResponse$: StaticStructureSchema = [3, n0, _LPRi,
  0,
  [_p, _nT],
  [[() => ProfileList, 0], 0], 1
];
export var ListUsageLimitsRequest$: StaticStructureSchema = [3, n0, _LULR,
  0,
  [_sc, _sI, _rT, _mR, _nT],
  [0, 0, 0, 1, 0]
];
export var ListUsageLimitsResponse$: StaticStructureSchema = [3, n0, _LULRi,
  0,
  [_uL, _nT],
  [() => UsageLimitList, 0], 1
];
export var ListUsersRequest$: StaticStructureSchema = [3, n0, _LUR,
  0,
  [_pA, _mR, _nT],
  [0, 1, 0], 1
];
export var ListUsersResponse$: StaticStructureSchema = [3, n0, _LURi,
  0,
  [_u, _nT],
  [[() => Users, 0], 0], 1
];
export var Name$: StaticStructureSchema = [3, n0, _N,
  0,
  [_fN, _gN],
  [[() => FamilyName, 0], [() => GivenName, 0]]
];
export var OIDCClaimKeys$: StaticStructureSchema = [3, n0, _OIDCCK,
  0,
  [_tICK, _uICK, _aCK],
  [[() => ClaimKey, 0], [() => ClaimKey, 0], [() => ClaimKey, 0]], 3
];
export var Profile$: StaticStructureSchema = [3, n0, _P,
  0,
  [_a, _pN, _iD, _d, _st, _cPr],
  [0, 0, [() => IdentityDetails$, 0], 0, 0, () => CreditPoolList], 2
];
export var ReferenceTrackerConfiguration$: StaticStructureSchema = [3, n0, _RTC,
  0,
  [_rWR],
  [0], 1
];
export var SetUsageLimitRequest$: StaticStructureSchema = [3, n0, _SULR,
  0,
  [_sc, _sI, _rT, _uLs, _cT],
  [0, 0, 0, 1, [0, 4]], 3
];
export var SetUsageLimitResponse$: StaticStructureSchema = [3, n0, _SULRe,
  0,
  [_sc, _sI, _rT, _eF, _uLs],
  [0, 0, 0, 4, 1], 4
];
export var SSOIdentityDetails$: StaticStructureSchema = [3, n0, _SSOID,
  0,
  [_iA, _sR],
  [0, 0], 1
];
export var SSOIdentitySource$: StaticStructureSchema = [3, n0, _SSOIS,
  0,
  [_iA, _sR],
  [0, 0], 1
];
export var Tag$: StaticStructureSchema = [3, n0, _T,
  0,
  [_k, _v],
  [0, 0], 2
];
export var UpdateAssignmentRequest$: StaticStructureSchema = [3, n0, _UAR,
  0,
  [_pI, _pT, _sT],
  [0, 0, 0], 2
];
export var UpdateAssignmentResponse$: StaticStructureSchema = [3, n0, _UARp,
  0,
  [],
  []
];
export var UpdateProfileRequest$: StaticStructureSchema = [3, n0, _UPR,
  0,
  [_pA, _pN, _d, _rTC, _kKA],
  [0, 0, 0, () => ReferenceTrackerConfiguration$, 0], 1
];
export var UpdateProfileResponse$: StaticStructureSchema = [3, n0, _UPRp,
  0,
  [_pA],
  [0], 1
];
export var UsageLimitSummary$: StaticStructureSchema = [3, n0, _ULS,
  0,
  [_sc, _sI, _rT, _eF, _uLs],
  [0, 0, 0, 4, 1], 4
];
export var User$: StaticStructureSchema = [3, n0, _U,
  0,
  [_uI, _n, _fNu],
  [0, [() => UserName, 0], [() => Name$, 0]], 1
];
var AssignmentSummaryList: StaticListSchema = [1, n0, _ASL,
  0, () => AssignmentSummary$
];
var BatchDescribeGroupsErrors: StaticListSchema = [1, n0, _BDGEa,
  0, () => BatchDescribeGroupsError$
];
var BatchDescribeUsersErrors: StaticListSchema = [1, n0, _BDUEa,
  0, () => BatchDescribeUsersError$
];
var CreditPoolList: StaticListSchema = [1, n0, _CPL,
  0, () => CreditPool$
];
var CreditPurchaseList: StaticListSchema = [1, n0, _CPLr,
  0, () => CreditPurchase$
];
var ExternalIds = 64 | 0;
var Groups: StaticListSchema = [1, n0, _Gr,
  0, () => Group$
];
var ProfileList: StaticListSchema = [1, n0, _PL,
  0, [() => Profile$,
    0]
];
var TagList: StaticListSchema = [1, n0, _TL,
  0, () => Tag$
];
var UsageLimitList: StaticListSchema = [1, n0, _ULL,
  0, () => UsageLimitSummary$
];
var Users: StaticListSchema = [1, n0, _Us,
  0, [() => User$,
    0]
];
export var IdentityDetails$: StaticUnionSchema = [4, n0, _ID,
  0,
  [_sID, _eID],
  [() => SSOIdentityDetails$, [() => ExternalIdentityDetails$, 0]]
];
export var IdentitySource$: StaticUnionSchema = [4, n0, _IS,
  0,
  [_sIS, _eIS],
  [() => SSOIdentitySource$, [() => ExternalIdentitySource$, 0]]
];
export var BatchDescribeGroups$: StaticOperationSchema = [9, n0, _BDG,
  2, () => BatchDescribeGroupsRequest$, () => BatchDescribeGroupsResponse$
];
export var BatchDescribeUsers$: StaticOperationSchema = [9, n0, _BDU,
  2, () => BatchDescribeUsersRequest$, () => BatchDescribeUsersResponse$
];
export var CreateAssignment$: StaticOperationSchema = [9, n0, _CA,
  0, () => CreateAssignmentRequest$, () => CreateAssignmentResponse$
];
export var CreateProfile$: StaticOperationSchema = [9, n0, _CPre,
  0, () => CreateProfileRequest$, () => CreateProfileResponse$
];
export var DeleteAssignment$: StaticOperationSchema = [9, n0, _DA,
  0, () => DeleteAssignmentRequest$, () => DeleteAssignmentResponse$
];
export var DeleteProfile$: StaticOperationSchema = [9, n0, _DP,
  0, () => DeleteProfileRequest$, () => DeleteProfileResponse$
];
export var GetPaymentModelEligibility$: StaticOperationSchema = [9, n0, _GPME,
  0, () => GetPaymentModelEligibilityRequest$, () => GetPaymentModelEligibilityResponse$
];
export var ListAssignments$: StaticOperationSchema = [9, n0, _LA,
  0, () => ListAssignmentsRequest$, () => ListAssignmentsResponse$
];
export var ListCreditPurchases$: StaticOperationSchema = [9, n0, _LCP,
  0, () => ListCreditPurchasesRequest$, () => ListCreditPurchasesResponse$
];
export var ListGroups$: StaticOperationSchema = [9, n0, _LG,
  0, () => ListGroupsRequest$, () => ListGroupsResponse$
];
export var ListProfiles$: StaticOperationSchema = [9, n0, _LP,
  0, () => ListProfilesRequest$, () => ListProfilesResponse$
];
export var ListUsageLimits$: StaticOperationSchema = [9, n0, _LUL,
  0, () => ListUsageLimitsRequest$, () => ListUsageLimitsResponse$
];
export var ListUsers$: StaticOperationSchema = [9, n0, _LU,
  0, () => ListUsersRequest$, () => ListUsersResponse$
];
export var SetUsageLimit$: StaticOperationSchema = [9, n0, _SUL,
  2, () => SetUsageLimitRequest$, () => SetUsageLimitResponse$
];
export var UpdateAssignment$: StaticOperationSchema = [9, n0, _UA,
  0, () => UpdateAssignmentRequest$, () => UpdateAssignmentResponse$
];
export var UpdateProfile$: StaticOperationSchema = [9, n0, _UP,
  0, () => UpdateProfileRequest$, () => UpdateProfileResponse$
];
