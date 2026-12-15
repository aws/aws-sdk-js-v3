const _ADE = "AccessDeniedException";
const _AK = "ApiKey";
const _AT = "AccessToken";
const _CE = "ConflictException";
const _COASB = "CompleteOAuthSessionBinding";
const _COASBR = "CompleteOAuthSessionBindingRequest";
const _COASBRo = "CompleteOAuthSessionBindingResponse";
const _CP = "CustomParameters";
const _CPV = "CustomParameterValue";
const _CS = "CustomState";
const _GAK = "GetApiKey";
const _GAKR = "GetApiKeyRequest";
const _GAKRe = "GetApiKeyResponse";
const _GOAT = "GetOAuthToken";
const _GOATR = "GetOAuthTokenRequest";
const _GOATRe = "GetOAuthTokenResponse";
const _ISE = "InternalServerException";
const _RA = "Retry-After";
const _RNFE = "ResourceNotFoundException";
const _SOAS = "StartOAuthSession";
const _SOASR = "StartOAuthSessionRequest";
const _SOASRt = "StartOAuthSessionResponse";
const _SQEE = "ServiceQuotaExceededException";
const _SUE = "ServiceUnavailableException";
const _TE = "ThrottlingException";
const _VE = "ValidationException";
const _a = "audiences";
const _aK = "apiKey";
const _aT = "accessToken";
const _aU = "authorizationUrl";
const _c = "client";
const _cP = "customParameters";
const _cPA = "credentialProviderArn";
const _cS = "customState";
const _e = "error";
const _eA = "expiresAt";
const _fA = "forceAuthentication";
const _gT = "grantType";
const _h = "http";
const _hE = "httpError";
const _hH = "httpHeader";
const _m = "message";
const _qC = "quotaCode";
const _r = "reason";
const _rAS = "retryAfterSeconds";
const _rI = "resourceId";
const _rT = "resourceType";
const _re = "resources";
const _s = "smithy.ts.sdk.synthetic.com.amazonaws.credentialbroker";
const _sBU = "sessionBindingUrl";
const _sC = "serviceCode";
const _sS = "sessionStatus";
const _sU = "sessionUri";
const _sc = "scopes";
const _se = "server";
const n0 = "com.amazonaws.credentialbroker";

// smithy-typescript generated code
import { TypeRegistry } from "@smithy/core/schema";
import type {
  StaticErrorSchema,
  StaticListSchema,
  StaticMapSchema,
  StaticOperationSchema,
  StaticSimpleSchema,
  StaticStructureSchema,
} from "@smithy/types";

import { CredentialBrokerServiceException } from "../models/CredentialBrokerServiceException";
import {
  AccessDeniedException,
  ConflictException,
  InternalServerException,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  ServiceUnavailableException,
  ThrottlingException,
  ValidationException,
} from "../models/errors";

/* eslint no-var: 0 */
const _s_registry = new TypeRegistry(_s);
export var CredentialBrokerServiceException$: StaticErrorSchema = [-3, _s, "CredentialBrokerServiceException", 0, [], []];
_s_registry.registerError(CredentialBrokerServiceException$, CredentialBrokerServiceException);
const n0_registry = new TypeRegistry(n0);
export var AccessDeniedException$: StaticErrorSchema = [-3, n0, _ADE,
  { [_e]: _c, [_hE]: 403 },
  [_m, _r],
  [0, 0], 1
];
n0_registry.registerError(AccessDeniedException$, AccessDeniedException);
export var ConflictException$: StaticErrorSchema = [-3, n0, _CE,
  { [_e]: _c, [_hE]: 409 },
  [_m, _r, _rI, _rT],
  [0, 0, 0, 0], 2
];
n0_registry.registerError(ConflictException$, ConflictException);
export var InternalServerException$: StaticErrorSchema = [-3, n0, _ISE,
  { [_e]: _se, [_hE]: 500 },
  [_m, _rAS],
  [0, [1, { [_hH]: _RA }]], 1
];
n0_registry.registerError(InternalServerException$, InternalServerException);
export var ResourceNotFoundException$: StaticErrorSchema = [-3, n0, _RNFE,
  { [_e]: _c, [_hE]: 404 },
  [_m, _rI, _rT],
  [0, 0, 0], 1
];
n0_registry.registerError(ResourceNotFoundException$, ResourceNotFoundException);
export var ServiceQuotaExceededException$: StaticErrorSchema = [-3, n0, _SQEE,
  { [_e]: _c, [_hE]: 402 },
  [_m, _rI, _rT, _sC, _qC],
  [0, 0, 0, 0, 0], 1
];
n0_registry.registerError(ServiceQuotaExceededException$, ServiceQuotaExceededException);
export var ServiceUnavailableException$: StaticErrorSchema = [-3, n0, _SUE,
  { [_e]: _se, [_hE]: 503 },
  [_m, _rAS],
  [0, [1, { [_hH]: _RA }]], 1
];
n0_registry.registerError(ServiceUnavailableException$, ServiceUnavailableException);
export var ThrottlingException$: StaticErrorSchema = [-3, n0, _TE,
  { [_e]: _c, [_hE]: 429 },
  [_m, _rAS],
  [0, [1, { [_hH]: _RA }]], 1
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
var AccessToken: StaticSimpleSchema = [0, n0, _AT, 8, 0];
var ApiKey: StaticSimpleSchema = [0, n0, _AK, 8, 0];
var CustomParameterValue: StaticSimpleSchema = [0, n0, _CPV, 8, 0];
var CustomState: StaticSimpleSchema = [0, n0, _CS, 8, 0];
export var CompleteOAuthSessionBindingRequest$: StaticStructureSchema = [3, n0, _COASBR,
  0,
  [_sU],
  [0], 1
];
export var CompleteOAuthSessionBindingResponse$: StaticStructureSchema = [3, n0, _COASBRo,
  0,
  [_sU],
  [0], 1
];
export var GetApiKeyRequest$: StaticStructureSchema = [3, n0, _GAKR,
  0,
  [_cPA],
  [0], 1
];
export var GetApiKeyResponse$: StaticStructureSchema = [3, n0, _GAKRe,
  0,
  [_aK],
  [[() => ApiKey, 0]], 1
];
export var GetOAuthTokenRequest$: StaticStructureSchema = [3, n0, _GOATR,
  0,
  [_cPA, _gT, _sc, _re, _a, _cP, _fA, _sU],
  [0, 0, 64 | 0, 64 | 0, 64 | 0, [() => CustomParameters, 0], 2, 0], 2
];
export var GetOAuthTokenResponse$: StaticStructureSchema = [3, n0, _GOATRe,
  0,
  [_aT, _eA, _sS],
  [[() => AccessToken, 0], 4, 0]
];
export var StartOAuthSessionRequest$: StaticStructureSchema = [3, n0, _SOASR,
  0,
  [_cPA, _sBU, _sc, _re, _a, _cP, _cS],
  [0, 0, 64 | 0, 64 | 0, 64 | 0, [() => CustomParameters, 0], [() => CustomState, 0]], 2
];
export var StartOAuthSessionResponse$: StaticStructureSchema = [3, n0, _SOASRt,
  0,
  [_aU, _sU, _sS, _aT, _eA],
  [0, 0, 0, [() => AccessToken, 0], 4]
];
var Audiences = 64 | 0;
var Resources = 64 | 0;
var Scopes = 64 | 0;
var CustomParameters: StaticMapSchema = [2, n0, _CP,
  0, [0,
    0]
  , [() => CustomParameterValue,
    0]
];
export var CompleteOAuthSessionBinding$: StaticOperationSchema = [9, n0, _COASB,
  { [_h]: ["POST", "/CompleteOAuthSessionBinding", 200] }, () => CompleteOAuthSessionBindingRequest$, () => CompleteOAuthSessionBindingResponse$
];
export var GetApiKey$: StaticOperationSchema = [9, n0, _GAK,
  { [_h]: ["POST", "/GetApiKey", 200] }, () => GetApiKeyRequest$, () => GetApiKeyResponse$
];
export var GetOAuthToken$: StaticOperationSchema = [9, n0, _GOAT,
  { [_h]: ["POST", "/oauth2/token", 200] }, () => GetOAuthTokenRequest$, () => GetOAuthTokenResponse$
];
export var StartOAuthSession$: StaticOperationSchema = [9, n0, _SOAS,
  { [_h]: ["POST", "/StartOAuthSession", 200] }, () => StartOAuthSessionRequest$, () => StartOAuthSessionResponse$
];
