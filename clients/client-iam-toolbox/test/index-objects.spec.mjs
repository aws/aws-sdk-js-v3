import {
  AccessDeniedException,
  AccessDeniedException$,
  AttachedTo$,
  Check$,
  CheckEffect,
  CheckType,
  EvaluatedEffect,
  Evaluation$,
  GetRequestAuthorizationDetails$,
  GetRequestAuthorizationDetailsCommand,
  GetRequestAuthorizationDetailsInput$,
  GetRequestAuthorizationDetailsOutput$,
  GetRequestAuthorizationPolicy$,
  GetRequestAuthorizationPolicyCommand,
  GetRequestAuthorizationPolicyInput$,
  GetRequestAuthorizationPolicyOutput$,
  IAMToolbox,
  IAMToolboxClient,
  IAMToolboxServiceException,
  InternalServerException,
  InternalServerException$,
  MatchedPolicy$,
  MatchedStatement$,
  paginateGetRequestAuthorizationDetails,
  PolicyInfo$,
  PolicyOverride$,
  PolicyType,
  ResourceNotFoundException,
  ResourceNotFoundException$,
  StatementEffect,
  TestRequestAuthorizationPolicies$,
  TestRequestAuthorizationPoliciesCommand,
  TestRequestAuthorizationPoliciesInput$,
  TestRequestAuthorizationPoliciesOutput$,
  ValidationException,
  ValidationException$,
} from "../dist-cjs/index.js";
import assert from "node:assert";
// clients
assert(typeof IAMToolboxClient === "function");
assert(typeof IAMToolbox === "function");
// commands
assert(typeof GetRequestAuthorizationDetailsCommand === "function");
assert(typeof GetRequestAuthorizationDetails$ === "object");
assert(typeof GetRequestAuthorizationPolicyCommand === "function");
assert(typeof GetRequestAuthorizationPolicy$ === "object");
assert(typeof TestRequestAuthorizationPoliciesCommand === "function");
assert(typeof TestRequestAuthorizationPolicies$ === "object");
// structural schemas
assert(typeof AttachedTo$ === "object");
assert(typeof Check$ === "object");
assert(typeof Evaluation$ === "object");
assert(typeof GetRequestAuthorizationDetailsInput$ === "object");
assert(typeof GetRequestAuthorizationDetailsOutput$ === "object");
assert(typeof GetRequestAuthorizationPolicyInput$ === "object");
assert(typeof GetRequestAuthorizationPolicyOutput$ === "object");
assert(typeof MatchedPolicy$ === "object");
assert(typeof MatchedStatement$ === "object");
assert(typeof PolicyInfo$ === "object");
assert(typeof PolicyOverride$ === "object");
assert(typeof TestRequestAuthorizationPoliciesInput$ === "object");
assert(typeof TestRequestAuthorizationPoliciesOutput$ === "object");
// enums
assert(typeof CheckEffect === "object");
assert(typeof CheckType === "object");
assert(typeof EvaluatedEffect === "object");
assert(typeof PolicyType === "object");
assert(typeof StatementEffect === "object");
// errors
assert(AccessDeniedException.prototype instanceof IAMToolboxServiceException);
assert(typeof AccessDeniedException$ === "object");
assert(InternalServerException.prototype instanceof IAMToolboxServiceException);
assert(typeof InternalServerException$ === "object");
assert(ResourceNotFoundException.prototype instanceof IAMToolboxServiceException);
assert(typeof ResourceNotFoundException$ === "object");
assert(ValidationException.prototype instanceof IAMToolboxServiceException);
assert(typeof ValidationException$ === "object");
assert(IAMToolboxServiceException.prototype instanceof Error);
// paginators
assert(typeof paginateGetRequestAuthorizationDetails === "function");
console.log(`IAMToolbox index test passed.`);
