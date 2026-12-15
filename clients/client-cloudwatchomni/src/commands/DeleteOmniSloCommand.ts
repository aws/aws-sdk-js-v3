// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteOmniSloInput, DeleteOmniSloOutput } from "../models/models_0";
import { DeleteOmniSlo$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteOmniSloCommand}.
 */
export interface DeleteOmniSloCommandInput extends DeleteOmniSloInput {}
/**
 * @public
 *
 * The output of {@link DeleteOmniSloCommand}.
 */
export interface DeleteOmniSloCommandOutput extends DeleteOmniSloOutput, __MetadataBearer {}

/**
 * Deletes an SLO by its identifier and stops its evaluation.
 *
 * Idempotent: deleting an SLO that has already been removed succeeds without
 * error.
 *
 * An SLO that alerts reference is refused with a ConflictException
 * (conflictType RESOURCE_IN_USE) unless force is true. The error does not name
 * the alerts; ListAlerts with filterCriteria.sloIds lists them. With force, the
 * alerts are not changed: the SLO's metrics stop being published, so they
 * report their noData state (NODATA by default) until they are deleted or
 * pointed at another SLO.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudWatchOmniClient, DeleteOmniSloCommand } from "@aws-sdk/client-cloudwatchomni"; // ES Modules import
 * // const { CloudWatchOmniClient, DeleteOmniSloCommand } = require("@aws-sdk/client-cloudwatchomni"); // CommonJS import
 * // import type { CloudWatchOmniClientConfig } from "@aws-sdk/client-cloudwatchomni";
 * const config = {}; // type is CloudWatchOmniClientConfig
 * const client = new CloudWatchOmniClient(config);
 * const input = { // DeleteOmniSloInput
 *   spaceId: "STRING_VALUE", // required
 *   sloId: "STRING_VALUE", // required
 *   force: true || false,
 * };
 * const command = new DeleteOmniSloCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param DeleteOmniSloCommandInput - {@link DeleteOmniSloCommandInput}
 * @returns {@link DeleteOmniSloCommandOutput}
 * @see {@link DeleteOmniSloCommandInput} for command's `input` shape.
 * @see {@link DeleteOmniSloCommandOutput} for command's `response` shape.
 * @see {@link CloudWatchOmniClientResolvedConfig | config} for CloudWatchOmniClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller is not authorized to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *  The operation could not be completed because of a conflict with the current
 * state of the resource.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected error occurred while processing the request.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request was throttled due to exceeding the allowed request rate.
 *
 * @throws {@link ValidationException} (client fault)
 *  A parameter is specified incorrectly.
 *
 * @throws {@link CloudWatchOmniServiceException}
 * <p>Base exception class for all service exceptions from CloudWatchOmni service.</p>
 *
 *
 * @example Delete an SLO
 * ```javascript
 * // The following example deletes an SLO that no alert references. Deleting an SLO that has already been removed succeeds without error. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = {
 *   sloId: "9f8e7d6c5b4a49382716051a2b3c4d5e",
 *   spaceId: "a1b2c3d4-5e6f-4a3b-8c9d-0e1f2a3b4c5d"
 * };
 * const command = new DeleteOmniSloCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @example Delete an SLO that alerts reference
 * ```javascript
 * // The following example deletes an SLO even though alerts reference it. Because force is true, the delete succeeds; without force, it would fail with a ConflictException. The referencing alerts are not changed: they report their noData state until they are deleted or pointed at another SLO. Payloads are shown as JSON; on the wire they are CBOR-encoded.
 * const input = {
 *   force: true,
 *   sloId: "7a6b5c4d3e2f41a0b9c8d7e6f5a4b3c2",
 *   spaceId: "a1b2c3d4-5e6f-4a3b-8c9d-0e1f2a3b4c5d"
 * };
 * const command = new DeleteOmniSloCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* empty *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteOmniSloCommand extends command<DeleteOmniSloCommandInput, DeleteOmniSloCommandOutput>(
  _ep0,
  _mw0,
  "DeleteOmniSlo",
  DeleteOmniSlo$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteOmniSloInput;
      output: {};
    };
    sdk: {
      input: DeleteOmniSloCommandInput;
      output: DeleteOmniSloCommandOutput;
    };
  };
}
