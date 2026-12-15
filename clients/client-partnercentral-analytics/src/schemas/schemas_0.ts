const _ADE = "AccessDeniedException";
const _BRE = "BadRequestException";
const _CDS = "CreateDataSubscription";
const _CDSI = "CreateDataSubscriptionInput";
const _CDSO = "CreateDataSubscriptionOutput";
const _CE = "ConflictException";
const _DDS = "DeleteDataSubscription";
const _DDSI = "DeleteDataSubscriptionInput";
const _DDSO = "DeleteDataSubscriptionOutput";
const _DSS = "DataSubscriptionSummary";
const _DSSL = "DataSubscriptionSummaryList";
const _GDS = "GetDataSubscription";
const _GDSI = "GetDataSubscriptionInput";
const _GDSO = "GetDataSubscriptionOutput";
const _IDP = "InitialDeliveryProgress";
const _IPME = "IdempotentParameterMismatchException";
const _ISE = "InternalServerException";
const _KKAE = "KmsKeyAccessException";
const _LDS = "ListDataSubscriptions";
const _LDSI = "ListDataSubscriptionsInput";
const _LDSO = "ListDataSubscriptionsOutput";
const _LTFR = "ListTagsForResource";
const _LTFRI = "ListTagsForResourceInput";
const _LTFRO = "ListTagsForResourceOutput";
const _RNFE = "ResourceNotFoundException";
const _SAE = "S3AccessException";
const _SQEE = "ServiceQuotaExceededException";
const _TMRE = "TooManyRequestsException";
const _TR = "TagResource";
const _TRI = "TagResourceInput";
const _TRO = "TagResourceOutput";
const _UR = "UntagResource";
const _URI = "UntagResourceInput";
const _URO = "UntagResourceOutput";
const _c = "client";
const _cT = "clientToken";
const _cTr = "createTimestamp";
const _ca = "catalog";
const _dC = "deliveryCompleteness";
const _dD = "daysDelivered";
const _dM = "deliveryMethod";
const _dN = "datasetName";
const _dS = "deliveryState";
const _dSI = "dataSubscriptionIdentifier";
const _dSM = "deliveryStateMessage";
const _dSMe = "deliveryStatusMessage";
const _dSa = "dataSubscriptions";
const _dSe = "deliveryStatus";
const _dT = "deliveredThrough";
const _dTa = "daysTotal";
const _dTe = "deleteTimestamp";
const _e = "error";
const _h = "http";
const _hE = "httpError";
const _iDP = "initialDeliveryProgress";
const _kKA = "kmsKeyArn";
const _lDT = "lastDeliveryTime";
const _m = "message";
const _mR = "maxResults";
const _nT = "nextToken";
const _rA = "resourceArn";
const _s = "smithy.ts.sdk.synthetic.com.amazonaws.partnercentralanalytics";
const _sA = "s3Arn";
const _se = "server";
const _t = "tags";
const _tK = "tagKeys";
const n0 = "com.amazonaws.partnercentralanalytics";

// smithy-typescript generated code
import { TypeRegistry } from "@smithy/core/schema";
import type {
  StaticErrorSchema,
  StaticListSchema,
  StaticMapSchema,
  StaticOperationSchema,
  StaticStructureSchema,
} from "@smithy/types";

import {
  AccessDeniedException,
  BadRequestException,
  ConflictException,
  IdempotentParameterMismatchException,
  InternalServerException,
  KmsKeyAccessException,
  ResourceNotFoundException,
  S3AccessException,
  ServiceQuotaExceededException,
  TooManyRequestsException,
} from "../models/errors";
import { PartnerCentralAnalyticsServiceException } from "../models/PartnerCentralAnalyticsServiceException";

/* eslint no-var: 0 */
const _s_registry = new TypeRegistry(_s);
export var PartnerCentralAnalyticsServiceException$: StaticErrorSchema = [-3, _s, "PartnerCentralAnalyticsServiceException", 0, [], []];
_s_registry.registerError(PartnerCentralAnalyticsServiceException$, PartnerCentralAnalyticsServiceException);
const n0_registry = new TypeRegistry(n0);
export var AccessDeniedException$: StaticErrorSchema = [-3, n0, _ADE,
  { [_e]: _c, [_hE]: 403 },
  [_m],
  [0]
];
n0_registry.registerError(AccessDeniedException$, AccessDeniedException);
export var BadRequestException$: StaticErrorSchema = [-3, n0, _BRE,
  { [_e]: _c, [_hE]: 400 },
  [_m],
  [0]
];
n0_registry.registerError(BadRequestException$, BadRequestException);
export var ConflictException$: StaticErrorSchema = [-3, n0, _CE,
  { [_e]: _c, [_hE]: 409 },
  [_m],
  [0]
];
n0_registry.registerError(ConflictException$, ConflictException);
export var IdempotentParameterMismatchException$: StaticErrorSchema = [-3, n0, _IPME,
  { [_e]: _c, [_hE]: 409 },
  [_m],
  [0]
];
n0_registry.registerError(IdempotentParameterMismatchException$, IdempotentParameterMismatchException);
export var InternalServerException$: StaticErrorSchema = [-3, n0, _ISE,
  { [_e]: _se, [_hE]: 500 },
  [_m],
  [0]
];
n0_registry.registerError(InternalServerException$, InternalServerException);
export var KmsKeyAccessException$: StaticErrorSchema = [-3, n0, _KKAE,
  { [_e]: _c, [_hE]: 400 },
  [_m],
  [0]
];
n0_registry.registerError(KmsKeyAccessException$, KmsKeyAccessException);
export var ResourceNotFoundException$: StaticErrorSchema = [-3, n0, _RNFE,
  { [_e]: _c, [_hE]: 404 },
  [_m],
  [0]
];
n0_registry.registerError(ResourceNotFoundException$, ResourceNotFoundException);
export var S3AccessException$: StaticErrorSchema = [-3, n0, _SAE,
  { [_e]: _c, [_hE]: 400 },
  [_m],
  [0]
];
n0_registry.registerError(S3AccessException$, S3AccessException);
export var ServiceQuotaExceededException$: StaticErrorSchema = [-3, n0, _SQEE,
  { [_e]: _c, [_hE]: 402 },
  [_m],
  [0]
];
n0_registry.registerError(ServiceQuotaExceededException$, ServiceQuotaExceededException);
export var TooManyRequestsException$: StaticErrorSchema = [-3, n0, _TMRE,
  { [_e]: _c, [_hE]: 429 },
  [_m],
  [0]
];
n0_registry.registerError(TooManyRequestsException$, TooManyRequestsException);
/**
 * TypeRegistry instances containing modeled errors.
 * @internal
 *
 */
export const errorTypeRegistries = [
  _s_registry,
  n0_registry,
]
export var CreateDataSubscriptionInput$: StaticStructureSchema = [3, n0, _CDSI,
  0,
  [_ca, _dN, _dM, _sA, _kKA, _cT, _t],
  [0, 0, 0, 0, 0, 0, 128 | 0], 5
];
export var CreateDataSubscriptionOutput$: StaticStructureSchema = [3, n0, _CDSO,
  0,
  [_dSI],
  [0], 1
];
export var DataSubscriptionSummary$: StaticStructureSchema = [3, n0, _DSS,
  0,
  [_dSI, _dN, _dS, _dT, _lDT, _dSM, _iDP],
  [0, 0, 0, 4, 4, 0, () => InitialDeliveryProgress$], 2
];
export var DeleteDataSubscriptionInput$: StaticStructureSchema = [3, n0, _DDSI,
  0,
  [_ca, _dSI],
  [0, 0], 2
];
export var DeleteDataSubscriptionOutput$: StaticStructureSchema = [3, n0, _DDSO,
  0,
  [],
  []
];
export var GetDataSubscriptionInput$: StaticStructureSchema = [3, n0, _GDSI,
  0,
  [_ca, _dSI],
  [0, 0], 2
];
export var GetDataSubscriptionOutput$: StaticStructureSchema = [3, n0, _GDSO,
  0,
  [_dSI, _ca, _dN, _dM, _sA, _kKA, _cTr, _dSe, _dC, _dSMe, _dTe, _dS, _dT, _lDT, _dSM, _iDP],
  [0, 0, 0, 0, 0, 0, 4, 0, 4, 0, 4, 0, 4, 4, 0, () => InitialDeliveryProgress$], 8
];
export var InitialDeliveryProgress$: StaticStructureSchema = [3, n0, _IDP,
  0,
  [_dD, _dTa],
  [1, 1]
];
export var ListDataSubscriptionsInput$: StaticStructureSchema = [3, n0, _LDSI,
  0,
  [_ca, _mR, _nT],
  [0, 1, 0], 1
];
export var ListDataSubscriptionsOutput$: StaticStructureSchema = [3, n0, _LDSO,
  0,
  [_dSa, _nT],
  [() => DataSubscriptionSummaryList, 0], 1
];
export var ListTagsForResourceInput$: StaticStructureSchema = [3, n0, _LTFRI,
  0,
  [_rA, _ca],
  [0, 0], 2
];
export var ListTagsForResourceOutput$: StaticStructureSchema = [3, n0, _LTFRO,
  0,
  [_t],
  [128 | 0], 1
];
export var TagResourceInput$: StaticStructureSchema = [3, n0, _TRI,
  0,
  [_rA, _ca, _t],
  [0, 0, 128 | 0], 3
];
export var TagResourceOutput$: StaticStructureSchema = [3, n0, _TRO,
  0,
  [],
  []
];
export var UntagResourceInput$: StaticStructureSchema = [3, n0, _URI,
  0,
  [_rA, _ca, _tK],
  [0, 0, 64 | 0], 3
];
export var UntagResourceOutput$: StaticStructureSchema = [3, n0, _URO,
  0,
  [],
  []
];
var DataSubscriptionSummaryList: StaticListSchema = [1, n0, _DSSL,
  0, () => DataSubscriptionSummary$
];
var TagKeyList = 64 | 0;
var TagMap = 128 | 0;
export var CreateDataSubscription$: StaticOperationSchema = [9, n0, _CDS,
  { [_h]: ["POST", "/CreateDataSubscription", 200] }, () => CreateDataSubscriptionInput$, () => CreateDataSubscriptionOutput$
];
export var DeleteDataSubscription$: StaticOperationSchema = [9, n0, _DDS,
  { [_h]: ["POST", "/DeleteDataSubscription", 200] }, () => DeleteDataSubscriptionInput$, () => DeleteDataSubscriptionOutput$
];
export var GetDataSubscription$: StaticOperationSchema = [9, n0, _GDS,
  { [_h]: ["POST", "/GetDataSubscription", 200] }, () => GetDataSubscriptionInput$, () => GetDataSubscriptionOutput$
];
export var ListDataSubscriptions$: StaticOperationSchema = [9, n0, _LDS,
  { [_h]: ["POST", "/ListDataSubscriptions", 200] }, () => ListDataSubscriptionsInput$, () => ListDataSubscriptionsOutput$
];
export var ListTagsForResource$: StaticOperationSchema = [9, n0, _LTFR,
  { [_h]: ["POST", "/ListTagsForResource", 200] }, () => ListTagsForResourceInput$, () => ListTagsForResourceOutput$
];
export var TagResource$: StaticOperationSchema = [9, n0, _TR,
  { [_h]: ["POST", "/TagResource", 200] }, () => TagResourceInput$, () => TagResourceOutput$
];
export var UntagResource$: StaticOperationSchema = [9, n0, _UR,
  { [_h]: ["POST", "/UntagResource", 200] }, () => UntagResourceInput$, () => UntagResourceOutput$
];
