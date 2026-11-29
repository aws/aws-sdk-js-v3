// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateApplianceInput, CreateApplianceOutput } from "../models/models_0";
import { CreateAppliance$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateApplianceCommand}.
 */
export interface CreateApplianceCommandInput extends CreateApplianceInput {}
/**
 * @public
 *
 * The output of {@link CreateApplianceCommand}.
 */
export interface CreateApplianceCommandOutput extends CreateApplianceOutput, __MetadataBearer {}

/**
 * Creates an appliance with the specified network configuration and returns its activation information.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BackupExternalClient, CreateApplianceCommand } from "@aws-sdk/client-backup-external"; // ES Modules import
 * // const { BackupExternalClient, CreateApplianceCommand } = require("@aws-sdk/client-backup-external"); // CommonJS import
 * // import type { BackupExternalClientConfig } from "@aws-sdk/client-backup-external";
 * const config = {}; // type is BackupExternalClientConfig
 * const client = new BackupExternalClient(config);
 * const input = { // CreateApplianceInput
 *   ApplianceName: "STRING_VALUE", // required
 *   EnvironmentType: "EC2" || "VMWARE", // required
 *   ApplianceIamRoleArn: "STRING_VALUE", // required
 *   NodeFaultTolerance: Number("int"), // required
 *   NetworkConfiguration: { // ApplianceNetworkConfigurationForCreate
 *     SubnetGateway: "STRING_VALUE", // required
 *     SubnetMask: "STRING_VALUE", // required
 *     DnsServers: [ // StringList // required
 *       "STRING_VALUE",
 *     ],
 *     NtpServers: [ // required
 *       "STRING_VALUE",
 *     ],
 *     DomainName: "STRING_VALUE",
 *     SearchDomains: [
 *       "STRING_VALUE",
 *     ],
 *   },
 *   ClientToken: "STRING_VALUE",
 *   Tags: { // AwsTagMap
 *     "<keys>": "STRING_VALUE",
 *   },
 * };
 * const command = new CreateApplianceCommand(input);
 * const response = await client.send(command);
 * // { // CreateApplianceOutput
 * //   ApplianceArn: "STRING_VALUE", // required
 * //   CreatedAt: new Date("TIMESTAMP"), // required
 * //   Image: "STRING_VALUE",
 * //   AwsOvaImageRootCertificateDownloadUrl: "STRING_VALUE",
 * //   ActivationToken: "STRING_VALUE", // required
 * //   ActivationTokenExpiresAt: new Date("TIMESTAMP"), // required
 * // };
 *
 * ```
 *
 * @param CreateApplianceCommandInput - {@link CreateApplianceCommandInput}
 * @returns {@link CreateApplianceCommandOutput}
 * @see {@link CreateApplianceCommandInput} for command's `input` shape.
 * @see {@link CreateApplianceCommandOutput} for command's `response` shape.
 * @see {@link BackupExternalClientResolvedConfig | config} for BackupExternalClient's `config` shape.
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  The request would exceed a service quota.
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
export class CreateApplianceCommand extends command<CreateApplianceCommandInput, CreateApplianceCommandOutput>(
  _ep0,
  _mw0,
  "CreateAppliance",
  CreateAppliance$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateApplianceInput;
      output: CreateApplianceOutput;
    };
    sdk: {
      input: CreateApplianceCommandInput;
      output: CreateApplianceCommandOutput;
    };
  };
}
