// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetNodeInput, GetNodeOutput } from "../models/models_0";
import { GetNode$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetNodeCommand}.
 */
export interface GetNodeCommandInput extends GetNodeInput {}
/**
 * @public
 *
 * The output of {@link GetNodeCommand}.
 */
export interface GetNodeCommandOutput extends GetNodeOutput, __MetadataBearer {}

/**
 * Returns information about the specified appliance node.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BackupExternalClient, GetNodeCommand } from "@aws-sdk/client-backup-external"; // ES Modules import
 * // const { BackupExternalClient, GetNodeCommand } = require("@aws-sdk/client-backup-external"); // CommonJS import
 * // import type { BackupExternalClientConfig } from "@aws-sdk/client-backup-external";
 * const config = {}; // type is BackupExternalClientConfig
 * const client = new BackupExternalClient(config);
 * const input = { // GetNodeInput
 *   ApplianceArn: "STRING_VALUE", // required
 *   NodeArn: "STRING_VALUE", // required
 * };
 * const command = new GetNodeCommand(input);
 * const response = await client.send(command);
 * // { // GetNodeOutput
 * //   ApplianceArn: "STRING_VALUE", // required
 * //   NodeArn: "STRING_VALUE", // required
 * //   IpAddress: "STRING_VALUE", // required
 * //   EnvironmentType: "EC2" || "VMWARE", // required
 * //   NodeManagementStatus: "PENDING_VERIFICATION" || "PENDING_NODE_ADDITION" || "AVAILABLE" || "FAILED" || "UPDATING" || "DELETING" || "DELETED", // required
 * //   HealthStatus: "UNKNOWN" || "HEALTHY" || "WARNING" || "CRITICAL",
 * //   Notifications: [ // NotificationList
 * //     { // Notification
 * //       Message: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   CreatedAt: new Date("TIMESTAMP"), // required
 * //   DeletedAt: new Date("TIMESTAMP"),
 * //   SoftwareVersion: "STRING_VALUE",
 * //   Tags: { // AwsTagMap
 * //     "<keys>": "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param GetNodeCommandInput - {@link GetNodeCommandInput}
 * @returns {@link GetNodeCommandOutput}
 * @see {@link GetNodeCommandInput} for command's `input` shape.
 * @see {@link GetNodeCommandOutput} for command's `response` shape.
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
export class GetNodeCommand extends command<GetNodeCommandInput, GetNodeCommandOutput>(
  _ep0,
  _mw0,
  "GetNode",
  GetNode$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetNodeInput;
      output: GetNodeOutput;
    };
    sdk: {
      input: GetNodeCommandInput;
      output: GetNodeCommandOutput;
    };
  };
}
