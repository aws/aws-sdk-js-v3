// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetActivationCredentialsInput, GetActivationCredentialsOutput } from "../models/models_0";
import { GetActivationCredentials$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetActivationCredentialsCommand}.
 */
export interface GetActivationCredentialsCommandInput extends GetActivationCredentialsInput {}
/**
 * @public
 *
 * The output of {@link GetActivationCredentialsCommand}.
 */
export interface GetActivationCredentialsCommandOutput extends GetActivationCredentialsOutput, __MetadataBearer {}

/**
 * Returns activation credentials and image information for the specified appliance.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BackupExternalClient, GetActivationCredentialsCommand } from "@aws-sdk/client-backup-external"; // ES Modules import
 * // const { BackupExternalClient, GetActivationCredentialsCommand } = require("@aws-sdk/client-backup-external"); // CommonJS import
 * // import type { BackupExternalClientConfig } from "@aws-sdk/client-backup-external";
 * const config = {}; // type is BackupExternalClientConfig
 * const client = new BackupExternalClient(config);
 * const input = { // GetActivationCredentialsInput
 *   ApplianceArn: "STRING_VALUE", // required
 * };
 * const command = new GetActivationCredentialsCommand(input);
 * const response = await client.send(command);
 * // { // GetActivationCredentialsOutput
 * //   Image: "STRING_VALUE",
 * //   AwsOvaImageRootCertificateDownloadUrl: "STRING_VALUE",
 * //   ActivationTokenExpiresAt: new Date("TIMESTAMP"), // required
 * //   ActivationToken: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param GetActivationCredentialsCommandInput - {@link GetActivationCredentialsCommandInput}
 * @returns {@link GetActivationCredentialsCommandOutput}
 * @see {@link GetActivationCredentialsCommandInput} for command's `input` shape.
 * @see {@link GetActivationCredentialsCommandOutput} for command's `response` shape.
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
export class GetActivationCredentialsCommand extends command<GetActivationCredentialsCommandInput, GetActivationCredentialsCommandOutput>(
  _ep0,
  _mw0,
  "GetActivationCredentials",
  GetActivationCredentials$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetActivationCredentialsInput;
      output: GetActivationCredentialsOutput;
    };
    sdk: {
      input: GetActivationCredentialsCommandInput;
      output: GetActivationCredentialsCommandOutput;
    };
  };
}
