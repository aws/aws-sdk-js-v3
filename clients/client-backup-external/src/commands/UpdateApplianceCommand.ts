// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateApplianceInput, UpdateApplianceOutput } from "../models/models_0";
import { UpdateAppliance$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateApplianceCommand}.
 */
export interface UpdateApplianceCommandInput extends UpdateApplianceInput {}
/**
 * @public
 *
 * The output of {@link UpdateApplianceCommand}.
 */
export interface UpdateApplianceCommandOutput extends UpdateApplianceOutput, __MetadataBearer {}

/**
 * Updates the name, configuration, or operation mode of the specified appliance.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BackupExternalClient, UpdateApplianceCommand } from "@aws-sdk/client-backup-external"; // ES Modules import
 * // const { BackupExternalClient, UpdateApplianceCommand } = require("@aws-sdk/client-backup-external"); // CommonJS import
 * // import type { BackupExternalClientConfig } from "@aws-sdk/client-backup-external";
 * const config = {}; // type is BackupExternalClientConfig
 * const client = new BackupExternalClient(config);
 * const input = { // UpdateApplianceInput
 *   ApplianceArn: "STRING_VALUE", // required
 *   ApplianceName: "STRING_VALUE",
 *   ApplianceIamRoleArn: "STRING_VALUE",
 *   NodeFaultTolerance: Number("int"),
 *   NetworkConfiguration: { // ApplianceNetworkConfigurationForUpdate
 *     DomainName: "STRING_VALUE",
 *     SearchDomains: [ // StringList
 *       "STRING_VALUE",
 *     ],
 *     DnsServers: [
 *       "STRING_VALUE",
 *     ],
 *     NtpServers: [
 *       "STRING_VALUE",
 *     ],
 *   },
 *   ApplianceOperationMode: "RUNNING" || "PAUSED",
 * };
 * const command = new UpdateApplianceCommand(input);
 * const response = await client.send(command);
 * // { // UpdateApplianceOutput
 * //   ApplianceArn: "STRING_VALUE", // required
 * //   ApplianceName: "STRING_VALUE",
 * //   ApplianceOperationMode: "PENDING" || "RUNNING" || "PAUSED",
 * // };
 *
 * ```
 *
 * @param UpdateApplianceCommandInput - {@link UpdateApplianceCommandInput}
 * @returns {@link UpdateApplianceCommandOutput}
 * @see {@link UpdateApplianceCommandInput} for command's `input` shape.
 * @see {@link UpdateApplianceCommandOutput} for command's `response` shape.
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
export class UpdateApplianceCommand extends command<UpdateApplianceCommandInput, UpdateApplianceCommandOutput>(
  _ep0,
  _mw0,
  "UpdateAppliance",
  UpdateAppliance$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateApplianceInput;
      output: UpdateApplianceOutput;
    };
    sdk: {
      input: UpdateApplianceCommandInput;
      output: UpdateApplianceCommandOutput;
    };
  };
}
