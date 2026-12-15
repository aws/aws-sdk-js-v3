// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { VerifyNodesInput, VerifyNodesOutput } from "../models/models_0";
import { VerifyNodes$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link VerifyNodesCommand}.
 */
export interface VerifyNodesCommandInput extends VerifyNodesInput {}
/**
 * @public
 *
 * The output of {@link VerifyNodesCommand}.
 */
export interface VerifyNodesCommandOutput extends VerifyNodesOutput, __MetadataBearer {}

/**
 * Verifies the specified nodes, which must have a status of `PENDING_VERIFICATION`, so that they can be
 * added to the appliance. Returns the updated management status of each node.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BackupExternalClient, VerifyNodesCommand } from "@aws-sdk/client-backup-external"; // ES Modules import
 * // const { BackupExternalClient, VerifyNodesCommand } = require("@aws-sdk/client-backup-external"); // CommonJS import
 * // import type { BackupExternalClientConfig } from "@aws-sdk/client-backup-external";
 * const config = {}; // type is BackupExternalClientConfig
 * const client = new BackupExternalClient(config);
 * const input = { // VerifyNodesInput
 *   ApplianceArn: "STRING_VALUE", // required
 *   NodeArns: [ // NodeArnList // required
 *     "STRING_VALUE",
 *   ],
 * };
 * const command = new VerifyNodesCommand(input);
 * const response = await client.send(command);
 * // { // VerifyNodesOutput
 * //   VerifiedNodes: [ // VerifiedApplianceNodeList // required
 * //     { // VerifiedApplianceNodeListMember
 * //       NodeArn: "STRING_VALUE", // required
 * //       NodeManagementStatus: "PENDING_VERIFICATION" || "PENDING_NODE_ADDITION" || "AVAILABLE" || "FAILED" || "UPDATING" || "DELETING" || "DELETED", // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param VerifyNodesCommandInput - {@link VerifyNodesCommandInput}
 * @returns {@link VerifyNodesCommandOutput}
 * @see {@link VerifyNodesCommandInput} for command's `input` shape.
 * @see {@link VerifyNodesCommandOutput} for command's `response` shape.
 * @see {@link BackupExternalClientResolvedConfig | config} for BackupExternalClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The request was denied because you do not have permission to perform the requested operation.
 *
 * @throws {@link ConflictException} (client fault)
 *  The request conflicts with the current state of the specified resource.
 *
 * @throws {@link InternalServerException} (server fault)
 *  The request failed because of an internal server error.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The specified resource was not found.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request was denied because the request rate is too high.
 *
 * @throws {@link ValidationException} (client fault)
 *  The request contains invalid parameters.
 *
 * @throws {@link BackupExternalServiceException}
 * <p>Base exception class for all service exceptions from BackupExternal service.</p>
 *
 *
 * @public
 */
export class VerifyNodesCommand extends command<VerifyNodesCommandInput, VerifyNodesCommandOutput>(
  _ep0,
  _mw0,
  "VerifyNodes",
  VerifyNodes$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: VerifyNodesInput;
      output: VerifyNodesOutput;
    };
    sdk: {
      input: VerifyNodesCommandInput;
      output: VerifyNodesCommandOutput;
    };
  };
}
