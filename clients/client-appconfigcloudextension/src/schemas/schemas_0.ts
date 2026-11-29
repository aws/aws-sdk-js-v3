const _ADE = "AccessDeniedException";
const _BGE = "BadGatewayException";
const _C = "Constraint";
const _EC = "EnumConstraint";
const _FA = "FlagAttributes";
const _FAV = "FlagAttributeValue";
const _FC = "FieldConstraint";
const _GC = "GetConfiguration";
const _GCR = "GetConfigurationRequest";
const _GCRe = "GetConfigurationResponse";
const _GF = "GetFlag";
const _GFR = "GetFlagRequest";
const _GFRe = "GetFlagResponse";
const _ISE = "InternalServerException";
const _LC = "LengthConstraint";
const _LDE = "LoopDetectedException";
const _PC = "PatternConstraint";
const _RA = "Retry-After";
const _RC = "RangeConstraint";
const _RETLE = "RequestEntityTooLargeException";
const _SE = "SemanticError";
const _SUE = "ServiceUnavailableException";
const _TC = "TypeConstraint";
const _TE = "ThrottlingException";
const _URE = "UpgradeRequiredException";
const _VE = "ValidationException";
const _VEa = "ValidationErrors";
const _VEal = "ValidationError";
const _a = "allowed";
const _ap = "application";
const _at = "attributes";
const _b = "boolean";
const _c = "client";
const _cT = "contentType";
const _co = "constraint";
const _con = "configuration";
const _cont = "content";
const _conte = "context";
const _e = "error";
const _en = "environment";
const _ena = "enabled";
const _enu = "enum";
const _er = "errors";
const _ex = "extension";
const _exp = "expected";
const _f = "field";
const _fC = "fieldConstraint";
const _fl = "flag";
const _hE = "httpError";
const _hH = "httpHeader";
const _i = "item";
const _l = "length";
const _m = "message";
const _ma = "max";
const _mi = "min";
const _n = "number";
const _nL = "numberList";
const _p = "pattern";
const _pr = "problem";
const _r = "reason";
const _rAS = "retryAfterSeconds";
const _ra = "range";
const _re = "revision";
const _req = "required";
const _s = "smithy.ts.sdk.synthetic.com.amazonaws.appconfigcloudextension";
const _sE = "semanticError";
const _sL = "stringList";
const _se = "server";
const _st = "string";
const _t = "tested";
const _ty = "type";
const _u = "union";
const _v = "version";
const _vL = "versionLabel";
const _va = "value";
const _var = "variant";
const n0 = "com.amazonaws.appconfigcloudextension";

// smithy-typescript generated code
import { TypeRegistry } from "@smithy/core/schema";
import type {
  StaticErrorSchema,
  StaticListSchema,
  StaticMapSchema,
  StaticOperationSchema,
  StaticStructureSchema,
  StaticUnionSchema,
} from "@smithy/types";

import { AppConfigCloudExtensionServiceException } from "../models/AppConfigCloudExtensionServiceException";
import {
  AccessDeniedException,
  BadGatewayException,
  InternalServerException,
  LoopDetectedException,
  RequestEntityTooLargeException,
  ServiceUnavailableException,
  ThrottlingException,
  UpgradeRequiredException,
  ValidationException,
} from "../models/errors";

/* eslint no-var: 0 */
const _s_registry = new TypeRegistry(_s);
export var AppConfigCloudExtensionServiceException$: StaticErrorSchema = [-3, _s, "AppConfigCloudExtensionServiceException", 0, [], []];
_s_registry.registerError(AppConfigCloudExtensionServiceException$, AppConfigCloudExtensionServiceException);
const n0_registry = new TypeRegistry(n0);
export var AccessDeniedException$: StaticErrorSchema = [-3, n0, _ADE,
  { [_e]: _c, [_hE]: 403 },
  [_m, _r],
  [0, 0], 2
];
n0_registry.registerError(AccessDeniedException$, AccessDeniedException);
export var BadGatewayException$: StaticErrorSchema = [-3, n0, _BGE,
  { [_e]: _se, [_hE]: 502 },
  [_m, _r, _ex, _v],
  [0, 0, 0, 0], 2
];
n0_registry.registerError(BadGatewayException$, BadGatewayException);
export var InternalServerException$: StaticErrorSchema = [-3, n0, _ISE,
  { [_e]: _se, [_hE]: 500 },
  [_m],
  [0], 1
];
n0_registry.registerError(InternalServerException$, InternalServerException);
export var LoopDetectedException$: StaticErrorSchema = [-3, n0, _LDE,
  { [_e]: _se, [_hE]: 508 },
  [_m],
  [0], 1
];
n0_registry.registerError(LoopDetectedException$, LoopDetectedException);
export var RequestEntityTooLargeException$: StaticErrorSchema = [-3, n0, _RETLE,
  { [_e]: _c, [_hE]: 413 },
  [_m],
  [0], 1
];
n0_registry.registerError(RequestEntityTooLargeException$, RequestEntityTooLargeException);
export var ServiceUnavailableException$: StaticErrorSchema = [-3, n0, _SUE,
  { [_e]: _se, [_hE]: 503 },
  [_m, _r, _ex],
  [0, 0, 0], 2
];
n0_registry.registerError(ServiceUnavailableException$, ServiceUnavailableException);
export var ThrottlingException$: StaticErrorSchema = [-3, n0, _TE,
  { [_e]: _c, [_hE]: 429 },
  [_m, _r, _ex, _rAS],
  [0, 0, 0, [1, { [_hH]: _RA }]], 3
];
n0_registry.registerError(ThrottlingException$, ThrottlingException);
export var UpgradeRequiredException$: StaticErrorSchema = [-3, n0, _URE,
  { [_e]: _c, [_hE]: 426 },
  [_m, _r, _ex, _v],
  [0, 0, 0, 0], 4
];
n0_registry.registerError(UpgradeRequiredException$, UpgradeRequiredException);
export var ValidationException$: StaticErrorSchema = [-3, n0, _VE,
  { [_e]: _c, [_hE]: 400 },
  [_m, _r, _er],
  [0, 0, () => ValidationErrors], 2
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
export var EnumConstraint$: StaticStructureSchema = [3, n0, _EC,
  0,
  [_a],
  [64 | 0], 1
];
export var FieldConstraint$: StaticStructureSchema = [3, n0, _FC,
  0,
  [_f, _co, _va],
  [0, () => Constraint$, 0], 2
];
export var GetConfigurationRequest$: StaticStructureSchema = [3, n0, _GCR,
  0,
  [_ap, _en, _con],
  [0, 0, 0], 3
];
export var GetConfigurationResponse$: StaticStructureSchema = [3, n0, _GCRe,
  0,
  [_cont, _cT, _re, _vL],
  [21, 0, 0, 0], 3
];
export var GetFlagRequest$: StaticStructureSchema = [3, n0, _GFR,
  0,
  [_ap, _en, _con, _fl, _conte],
  [0, 0, 0, 0, 128 | 0], 4
];
export var GetFlagResponse$: StaticStructureSchema = [3, n0, _GFRe,
  0,
  [_ena, _var, _at],
  [2, 0, () => FlagAttributes], 1
];
export var LengthConstraint$: StaticStructureSchema = [3, n0, _LC,
  0,
  [_t, _mi, _ma],
  [1, 1, 1], 1
];
export var PatternConstraint$: StaticStructureSchema = [3, n0, _PC,
  0,
  [_p],
  [0], 1
];
export var RangeConstraint$: StaticStructureSchema = [3, n0, _RC,
  0,
  [_mi, _ma],
  [1, 1]
];
export var SemanticError$: StaticStructureSchema = [3, n0, _SE,
  0,
  [_pr, _i, _va],
  [0, 0, 0], 1
];
export var TypeConstraint$: StaticStructureSchema = [3, n0, _TC,
  0,
  [_exp],
  [0], 1
];
var AllowedValues = 64 | 0;
var FlagAttributeNumberList = 64 | 1;
var FlagAttributeStringList = 64 | 0;
var ValidationErrors: StaticListSchema = [1, n0, _VEa,
  0, () => ValidationError$
];
var FlagAttributes: StaticMapSchema = [2, n0, _FA,
  0, 0, () => FlagAttributeValue$
];
var RequestContext = 128 | 0;
export var Constraint$: StaticUnionSchema = [4, n0, _C,
  0,
  [_req, _ty, _l, _ra, _p, _enu, _u],
  [2, () => TypeConstraint$, () => LengthConstraint$, () => RangeConstraint$, () => PatternConstraint$, () => EnumConstraint$, 2]
];
export var FlagAttributeValue$: StaticUnionSchema = [4, n0, _FAV,
  0,
  [_st, _n, _b, _sL, _nL],
  [0, 1, 2, 64 | 0, 64 | 1]
];
export var ValidationError$: StaticUnionSchema = [4, n0, _VEal,
  0,
  [_fC, _sE],
  [() => FieldConstraint$, () => SemanticError$]
];
export var GetConfiguration$: StaticOperationSchema = [9, n0, _GC,
  0, () => GetConfigurationRequest$, () => GetConfigurationResponse$
];
export var GetFlag$: StaticOperationSchema = [9, n0, _GF,
  0, () => GetFlagRequest$, () => GetFlagResponse$
];
