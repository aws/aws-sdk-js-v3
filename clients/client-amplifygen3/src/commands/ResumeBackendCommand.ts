// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ResumeBackendRequest, ResumeBackendResponse } from "../models/models_0";
import { ResumeBackend$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ResumeBackendCommand}.
 */
export interface ResumeBackendCommandInput extends ResumeBackendRequest {}
/**
 * @public
 *
 * The output of {@link ResumeBackendCommand}.
 */
export interface ResumeBackendCommandOutput extends ResumeBackendResponse, __MetadataBearer {}

/**
 * <p>Resumes the paused backend of an app by restoring its database from a snapshot. The resume runs asynchronously. Call GetApp until the backend status is READY. You can resume only a backend that is PAUSED or PAUSING. For any other status, the request fails with a ConflictException. The operation isn't idempotent: repeating the request after the backend is RESUMING or READY fails with a ConflictException. A backend that was paused because a database reached its storage limit can't be resumed until the plan covers the size of the database or the database is deleted. A backend that used its plan's monthly allowance can't be resumed until the plan is upgraded or the allowance resets at the start of the next month (UTC). In both cases, the request fails with a ConflictException. If the account already has the maximum number of backends and the resume needs a new backend, the request fails with a ServiceQuotaExceededException.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, ResumeBackendCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, ResumeBackendCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // ResumeBackendRequest
 *   AppName: "STRING_VALUE", // required
 * };
 * const command = new ResumeBackendCommand(input);
 * const response = await client.send(command);
 * // { // ResumeBackendResponse
 * //   Status: "READY" || "CREATING" || "DELETING" || "PAUSING" || "PAUSED" || "RESUMING", // required
 * // };
 *
 * ```
 *
 * @param ResumeBackendCommandInput - {@link ResumeBackendCommandInput}
 * @returns {@link ResumeBackendCommandOutput}
 * @see {@link ResumeBackendCommandInput} for command's `input` shape.
 * @see {@link ResumeBackendCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient permissions to perform this action.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The request conflicts with the current state of the resource.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal error occurred. Retry the request.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  <p>The request would exceed a service quota for your account.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because the request rate exceeds the allowed limit.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request contains invalid parameters or is otherwise malformed.</p>
 *
 * @throws {@link AmplifyGen3ServiceException}
 * <p>Base exception class for all service exceptions from AmplifyGen3 service.</p>
 *
 *
 * @public
 */
export class ResumeBackendCommand extends command<ResumeBackendCommandInput, ResumeBackendCommandOutput>(
  _ep0,
  _mw0,
  "ResumeBackend",
  ResumeBackend$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ResumeBackendRequest;
      output: ResumeBackendResponse;
    };
    sdk: {
      input: ResumeBackendCommandInput;
      output: ResumeBackendCommandOutput;
    };
  };
}
