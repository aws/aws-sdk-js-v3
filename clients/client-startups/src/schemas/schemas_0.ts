const _ADE = "AccessDeniedException";
const _GSS = "GetSpendSummary";
const _GSSO = "GetSpendSummaryOutput";
const _ISE = "InternalServerException";
const _SSC = "SpendSummaryCost";
const _SSCB = "SpendSummaryCostBreakdown";
const _SSCBE = "SpendSummaryCostBreakdownEntry";
const _SSCR = "SpendSummaryCostResult";
const _SSCRp = "SpendSummaryCreditsResult";
const _SSCp = "SpendSummaryCredits";
const _SSE = "SpendSummaryError";
const _SSF = "SpendSummaryForecast";
const _SSFR = "SpendSummaryForecastResult";
const _TE = "ThrottlingException";
const _aOD = "asOfDate";
const _b = "balance";
const _c = "client";
const _cM = "currentMonth";
const _cU = "currencyUnit";
const _co = "cost";
const _cod = "code";
const _cr = "credits";
const _e = "error";
const _eED = "estimatedExhaustionDate";
const _en = "end";
const _f = "forecast";
const _hE = "httpError";
const _lM = "lastMonth";
const _lTDA = "lastThirtyDayAverage";
const _lTDSB = "lastThirtyDayServiceBreakdown";
const _m = "message";
const _mTD = "monthToDate";
const _nM = "nextMonth";
const _r = "result";
const _rAS = "retryAfterSeconds";
const _s = "smithy.ts.sdk.synthetic.com.amazonaws.startups";
const _se = "server";
const _ser = "services";
const _st = "start";
const _wB = "weeklyBreakdown";
const n0 = "com.amazonaws.startups";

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

import { AccessDeniedException, InternalServerException, ThrottlingException } from "../models/errors";
import { StartupsServiceException } from "../models/StartupsServiceException";

/* eslint no-var: 0 */
const _s_registry = new TypeRegistry(_s);
export var StartupsServiceException$: StaticErrorSchema = [-3, _s, "StartupsServiceException", 0, [], []];
_s_registry.registerError(StartupsServiceException$, StartupsServiceException);
const n0_registry = new TypeRegistry(n0);
export var AccessDeniedException$: StaticErrorSchema = [-3, n0, _ADE,
  { [_e]: _c, [_hE]: 403 },
  [_m],
  [0], 1
];
n0_registry.registerError(AccessDeniedException$, AccessDeniedException);
export var InternalServerException$: StaticErrorSchema = [-3, n0, _ISE,
  { [_e]: _se, [_hE]: 500 },
  [_m, _rAS],
  [0, 1], 1
];
n0_registry.registerError(InternalServerException$, InternalServerException);
export var ThrottlingException$: StaticErrorSchema = [-3, n0, _TE,
  { [_e]: _c, [_hE]: 429 },
  [_m, _rAS],
  [0, 1], 1
];
n0_registry.registerError(ThrottlingException$, ThrottlingException);
/**
 * TypeRegistry instances containing modeled errors.
 * @internal
 *
 */
export const errorTypeRegistries = [
  _s_registry,
  n0_registry,
]
export var GetSpendSummaryOutput$: StaticStructureSchema = [3, n0, _GSSO,
  0,
  [_cU, _aOD, _cr, _co, _f],
  [0, 0, () => SpendSummaryCredits$, () => SpendSummaryCost$, () => SpendSummaryForecast$], 5
];
export var SpendSummaryCostBreakdownEntry$: StaticStructureSchema = [3, n0, _SSCBE,
  0,
  [_st, _en, _ser],
  [0, 0, 128 | 0], 3
];
export var SpendSummaryCostResult$: StaticStructureSchema = [3, n0, _SSCR,
  0,
  [_lM, _lTDA, _lTDSB, _mTD, _wB],
  [0, 0, 128 | 0, 0, () => SpendSummaryCostBreakdown], 5
];
export var SpendSummaryCreditsResult$: StaticStructureSchema = [3, n0, _SSCRp,
  0,
  [_b, _eED],
  [0, 0], 1
];
export var SpendSummaryError$: StaticStructureSchema = [3, n0, _SSE,
  0,
  [_cod, _m],
  [0, 0], 2
];
export var SpendSummaryForecastResult$: StaticStructureSchema = [3, n0, _SSFR,
  0,
  [_cM, _nM],
  [0, 0], 2
];
var __Unit = "unit" as const;
var SpendSummaryCostBreakdown: StaticListSchema = [1, n0, _SSCB,
  0, () => SpendSummaryCostBreakdownEntry$
];
var SpendSummaryCostBreakdownServices = 128 | 0;
export var SpendSummaryCost$: StaticUnionSchema = [4, n0, _SSC,
  0,
  [_r, _e],
  [() => SpendSummaryCostResult$, () => SpendSummaryError$]
];
export var SpendSummaryCredits$: StaticUnionSchema = [4, n0, _SSCp,
  0,
  [_r, _e],
  [() => SpendSummaryCreditsResult$, () => SpendSummaryError$]
];
export var SpendSummaryForecast$: StaticUnionSchema = [4, n0, _SSF,
  0,
  [_r, _e],
  [() => SpendSummaryForecastResult$, () => SpendSummaryError$]
];
export var GetSpendSummary$: StaticOperationSchema = [9, n0, _GSS,
  0, () => __Unit, () => GetSpendSummaryOutput$
];
