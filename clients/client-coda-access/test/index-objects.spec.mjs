import {
  AccessDeniedException,
  AccessDeniedException$,
  CODAAccess,
  CODAAccessClient,
  CODAAccessServiceException,
  GrantContext$,
  InternalServerException,
  InternalServerException$,
  IssueGrantContext$,
  IssueGrantContextCommand,
  IssueGrantContextInput$,
  IssueGrantContextOutput$,
  ProvidedContext$,
  ThrottlingException,
  ThrottlingException$,
  ValidationException,
  ValidationException$,
} from "../dist-cjs/index.js";
import assert from "node:assert";
// clients
assert(typeof CODAAccessClient === "function");
assert(typeof CODAAccess === "function");
// commands
assert(typeof IssueGrantContextCommand === "function");
assert(typeof IssueGrantContext$ === "object");
// structural schemas
assert(typeof GrantContext$ === "object");
assert(typeof IssueGrantContextInput$ === "object");
assert(typeof IssueGrantContextOutput$ === "object");
assert(typeof ProvidedContext$ === "object");
// errors
assert(AccessDeniedException.prototype instanceof CODAAccessServiceException);
assert(typeof AccessDeniedException$ === "object");
assert(InternalServerException.prototype instanceof CODAAccessServiceException);
assert(typeof InternalServerException$ === "object");
assert(ThrottlingException.prototype instanceof CODAAccessServiceException);
assert(typeof ThrottlingException$ === "object");
assert(ValidationException.prototype instanceof CODAAccessServiceException);
assert(typeof ValidationException$ === "object");
assert(CODAAccessServiceException.prototype instanceof Error);
console.log(`CODAAccess index test passed.`);
