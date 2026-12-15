const _ADE = "AccessDeniedException";
const _AGA = "AccessGroupArn";
const _CA = "ContextAssertion";
const _CGA = "CapabilityGrantArn";
const _EA = "ExpiresAt";
const _GC = "GrantContext";
const _IGC = "IssueGrantContext";
const _IGCI = "IssueGrantContextInput";
const _IGCO = "IssueGrantContextOutput";
const _ISE = "InternalServerException";
const _M = "Message";
const _PA = "ProviderArn";
const _PC = "ProvidedContext";
const _RA = "RoleArn";
const _RI = "RequestId";
const _TE = "ThrottlingException";
const _VE = "ValidationException";
const _c = "client";
const _e = "error";
const _s = "smithy.ts.sdk.synthetic.com.amazonaws.codaaccess";
const _se = "server";
const n0 = "com.amazonaws.codaaccess";

// smithy-typescript generated code
import { TypeRegistry } from "@smithy/core/schema";
import type {
  StaticErrorSchema,
  StaticOperationSchema,
  StaticSimpleSchema,
  StaticStructureSchema,
} from "@smithy/types";

import { CODAAccessServiceException } from "../models/CODAAccessServiceException";
import {
  AccessDeniedException,
  InternalServerException,
  ThrottlingException,
  ValidationException,
} from "../models/errors";

/* eslint no-var: 0 */
const _s_registry = new TypeRegistry(_s);
export var CODAAccessServiceException$: StaticErrorSchema = [-3, _s, "CODAAccessServiceException", 0, [], []];
_s_registry.registerError(CODAAccessServiceException$, CODAAccessServiceException);
const n0_registry = new TypeRegistry(n0);
export var AccessDeniedException$: StaticErrorSchema = [-3, n0, _ADE,
  { [_e]: _c },
  [_M],
  [0], 1
];
n0_registry.registerError(AccessDeniedException$, AccessDeniedException);
export var InternalServerException$: StaticErrorSchema = [-3, n0, _ISE,
  { [_e]: _se },
  [_M],
  [0], 1
];
n0_registry.registerError(InternalServerException$, InternalServerException);
export var ThrottlingException$: StaticErrorSchema = [-3, n0, _TE,
  { [_e]: _c },
  [_M],
  [0], 1
];
n0_registry.registerError(ThrottlingException$, ThrottlingException);
export var ValidationException$: StaticErrorSchema = [-3, n0, _VE,
  { [_e]: _c },
  [_M],
  [0], 1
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
var ContextAssertion: StaticSimpleSchema = [0, n0, _CA, 8, 0];
export var GrantContext$: StaticStructureSchema = [3, n0, _GC,
  0,
  [_RA, _PC, _EA, _RI],
  [0, [() => ProvidedContext$, 0], 4, 0], 4
];
export var IssueGrantContextInput$: StaticStructureSchema = [3, n0, _IGCI,
  0,
  [_AGA, _CGA],
  [0, 0], 2
];
export var IssueGrantContextOutput$: StaticStructureSchema = [3, n0, _IGCO,
  0,
  [_GC],
  [[() => GrantContext$, 0]], 1
];
export var ProvidedContext$: StaticStructureSchema = [3, n0, _PC,
  0,
  [_PA, _CA],
  [0, [() => ContextAssertion, 0]], 2
];
export var IssueGrantContext$: StaticOperationSchema = [9, n0, _IGC,
  0, () => IssueGrantContextInput$, () => IssueGrantContextOutput$
];
