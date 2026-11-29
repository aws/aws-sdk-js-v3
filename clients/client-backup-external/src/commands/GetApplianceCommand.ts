// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetApplianceInput, GetApplianceOutput } from "../models/models_0";
import { GetAppliance$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetApplianceCommand}.
 */
export interface GetApplianceCommandInput extends GetApplianceInput {}
/**
 * @public
 *
 * The output of {@link GetApplianceCommand}.
 */
export interface GetApplianceCommandOutput extends GetApplianceOutput, __MetadataBearer {}

/**
 * Returns the configuration and status of the specified appliance. To retrieve the nodes belonging to the
 * appliance, use ListNodes.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BackupExternalClient, GetApplianceCommand } from "@aws-sdk/client-backup-external"; // ES Modules import
 * // const { BackupExternalClient, GetApplianceCommand } = require("@aws-sdk/client-backup-external"); // CommonJS import
 * // import type { BackupExternalClientConfig } from "@aws-sdk/client-backup-external";
 * const config = {}; // type is BackupExternalClientConfig
 * const client = new BackupExternalClient(config);
 * const input = { // GetApplianceInput
 *   ApplianceArn: "STRING_VALUE", // required
 * };
 * const command = new GetApplianceCommand(input);
 * const response = await client.send(command);
 * // { // GetApplianceOutput
 * //   ApplianceArn: "STRING_VALUE", // required
 * //   ApplianceName: "STRING_VALUE", // required
 * //   EnvironmentType: "EC2" || "VMWARE", // required
 * //   ApplianceIamRoleArn: "STRING_VALUE", // required
 * //   NodeFaultTolerance: Number("int"), // required
 * //   NetworkConfiguration: { // ApplianceNetworkConfigurationForGetAppliance
 * //     DomainName: "STRING_VALUE",
 * //     SearchDomains: [ // StringList
 * //       "STRING_VALUE",
 * //     ],
 * //     DnsServers: [
 * //       "STRING_VALUE",
 * //     ],
 * //     NtpServers: [
 * //       "STRING_VALUE",
 * //     ],
 * //     SubnetGateway: "STRING_VALUE", // required
 * //     SubnetMask: "STRING_VALUE", // required
 * //   },
 * //   ApplianceManagementStatus: "PENDING" || "AVAILABLE" || "DELETING" || "DELETED" || "UPDATING" || "DELETE_FAILED" || "DISCONNECTED" || "SUSPENDED", // required
 * //   ApplianceOperationMode: "PENDING" || "RUNNING" || "PAUSED", // required
 * //   HealthStatus: "UNKNOWN" || "HEALTHY" || "WARNING" || "CRITICAL",
 * //   Notifications: [ // NotificationList
 * //     { // Notification
 * //       Message: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   CreatedAt: new Date("TIMESTAMP"), // required
 * //   DeletedAt: new Date("TIMESTAMP"),
 * //   PatchedAt: new Date("TIMESTAMP"),
 * //   SoftwareVersion: "STRING_VALUE",
 * //   Tags: { // AwsTagMap
 * //     "<keys>": "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param GetApplianceCommandInput - {@link GetApplianceCommandInput}
 * @returns {@link GetApplianceCommandOutput}
 * @see {@link GetApplianceCommandInput} for command's `input` shape.
 * @see {@link GetApplianceCommandOutput} for command's `response` shape.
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
export class GetApplianceCommand extends command<GetApplianceCommandInput, GetApplianceCommandOutput>(
  _ep0,
  _mw0,
  "GetAppliance",
  GetAppliance$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetApplianceInput;
      output: GetApplianceOutput;
    };
    sdk: {
      input: GetApplianceCommandInput;
      output: GetApplianceCommandOutput;
    };
  };
}
