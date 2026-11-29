// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateLocalBackupVaultInput, CreateLocalBackupVaultOutput } from "../models/models_0";
import { CreateLocalBackupVault$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateLocalBackupVaultCommand}.
 */
export interface CreateLocalBackupVaultCommandInput extends CreateLocalBackupVaultInput {}
/**
 * @public
 *
 * The output of {@link CreateLocalBackupVaultCommand}.
 */
export interface CreateLocalBackupVaultCommandOutput extends CreateLocalBackupVaultOutput, __MetadataBearer {}

/**
 * <p>Creates a local backup vault for a backup appliance. A local backup vault represents,
 *          in the Amazon Web Services Cloud, the backup storage on a backup appliance that runs in
 *          your own environment. Recovery points in a local backup vault are stored on the
 *          appliance.</p>
 *          <p>Resources that you register with a backup appliance always back up to the
 *          appliance's local backup vault. To store those recovery points in the
 *          Amazon Web Services Cloud, copy them to a backup vault or a logically air-gapped
 *          backup vault.</p>
 *          <p>Each backup appliance can have one local backup vault. A local backup vault must be
 *          encrypted with a customer managed KMS key, and you can't change the key after you
 *          create the vault.</p>
 *          <note>
 *             <p>Do not include sensitive data, such as passport numbers, in the name of a backup
 *          vault.</p>
 *          </note>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BackupClient, CreateLocalBackupVaultCommand } from "@aws-sdk/client-backup"; // ES Modules import
 * // const { BackupClient, CreateLocalBackupVaultCommand } = require("@aws-sdk/client-backup"); // CommonJS import
 * // import type { BackupClientConfig } from "@aws-sdk/client-backup";
 * const config = {}; // type is BackupClientConfig
 * const client = new BackupClient(config);
 * const input = { // CreateLocalBackupVaultInput
 *   ApplianceArn: "STRING_VALUE", // required
 *   BackupVaultName: "STRING_VALUE", // required
 *   BackupVaultTags: { // Tags
 *     "<keys>": "STRING_VALUE",
 *   },
 *   EncryptionKeyArn: "STRING_VALUE", // required
 *   CreatorRequestId: "STRING_VALUE",
 * };
 * const command = new CreateLocalBackupVaultCommand(input);
 * const response = await client.send(command);
 * // { // CreateLocalBackupVaultOutput
 * //   BackupVaultName: "STRING_VALUE",
 * //   BackupVaultArn: "STRING_VALUE",
 * //   CreationDate: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param CreateLocalBackupVaultCommandInput - {@link CreateLocalBackupVaultCommandInput}
 * @returns {@link CreateLocalBackupVaultCommandOutput}
 * @see {@link CreateLocalBackupVaultCommandInput} for command's `input` shape.
 * @see {@link CreateLocalBackupVaultCommandOutput} for command's `response` shape.
 * @see {@link BackupClientResolvedConfig | config} for BackupClient's `config` shape.
 *
 * @throws {@link AlreadyExistsException} (client fault)
 *  <p>The required resource already exists.</p>
 *
 * @throws {@link InvalidParameterValueException} (client fault)
 *  <p>Indicates that something is wrong with a parameter's value. For example, the value is
 *          out of range.</p>
 *
 * @throws {@link LimitExceededException} (client fault)
 *  <p>A limit in the request has been exceeded; for example, a maximum number of items allowed
 *          in a request.</p>
 *
 * @throws {@link MissingParameterValueException} (client fault)
 *  <p>Indicates that a required parameter is missing.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>A resource that is required for the action doesn't exist.</p>
 *
 * @throws {@link ServiceUnavailableException} (server fault)
 *  <p>The request failed due to a temporary failure of the server.</p>
 *
 * @throws {@link BackupServiceException}
 * <p>Base exception class for all service exceptions from Backup service.</p>
 *
 *
 * @public
 */
export class CreateLocalBackupVaultCommand extends command<CreateLocalBackupVaultCommandInput, CreateLocalBackupVaultCommandOutput>(
  _ep0,
  _mw0,
  "CreateLocalBackupVault",
  CreateLocalBackupVault$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateLocalBackupVaultInput;
      output: CreateLocalBackupVaultOutput;
    };
    sdk: {
      input: CreateLocalBackupVaultCommandInput;
      output: CreateLocalBackupVaultCommandOutput;
    };
  };
}
