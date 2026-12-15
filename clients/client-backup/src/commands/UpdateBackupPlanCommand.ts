// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateBackupPlanInput, UpdateBackupPlanOutput } from "../models/models_0";
import { UpdateBackupPlan$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateBackupPlanCommand}.
 */
export interface UpdateBackupPlanCommandInput extends UpdateBackupPlanInput {}
/**
 * @public
 *
 * The output of {@link UpdateBackupPlanCommand}.
 */
export interface UpdateBackupPlanCommandOutput extends UpdateBackupPlanOutput, __MetadataBearer {}

/**
 * <p>Updates the specified backup plan. The new version is uniquely identified by its ID.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BackupClient, UpdateBackupPlanCommand } from "@aws-sdk/client-backup"; // ES Modules import
 * // const { BackupClient, UpdateBackupPlanCommand } = require("@aws-sdk/client-backup"); // CommonJS import
 * // import type { BackupClientConfig } from "@aws-sdk/client-backup";
 * const config = {}; // type is BackupClientConfig
 * const client = new BackupClient(config);
 * const input = { // UpdateBackupPlanInput
 *   BackupPlanId: "STRING_VALUE", // required
 *   BackupPlan: { // BackupPlanInput
 *     BackupPlanName: "STRING_VALUE", // required
 *     Rules: [ // BackupRulesInput // required
 *       { // BackupRuleInput
 *         RuleName: "STRING_VALUE", // required
 *         TargetBackupVaultName: "STRING_VALUE", // required
 *         TargetLogicallyAirGappedBackupVaultArn: "STRING_VALUE",
 *         ScheduleExpression: "STRING_VALUE",
 *         StartWindowMinutes: Number("long"),
 *         CompletionWindowMinutes: Number("long"),
 *         Lifecycle: { // Lifecycle
 *           MoveToColdStorageAfterDays: Number("long"),
 *           DeleteAfterDays: Number("long"),
 *           OptInToArchiveForSupportedResources: true || false,
 *           DeleteAfterEvent: "DELETE_AFTER_COPY" || "DELETE_AFTER_NEXT_BACKUP",
 *         },
 *         RecoveryPointTags: { // Tags
 *           "<keys>": "STRING_VALUE",
 *         },
 *         CopyActions: [ // CopyActions
 *           { // CopyAction
 *             Lifecycle: {
 *               MoveToColdStorageAfterDays: Number("long"),
 *               DeleteAfterDays: Number("long"),
 *               OptInToArchiveForSupportedResources: true || false,
 *               DeleteAfterEvent: "DELETE_AFTER_COPY" || "DELETE_AFTER_NEXT_BACKUP",
 *             },
 *             DestinationBackupVaultArn: "STRING_VALUE", // required
 *           },
 *         ],
 *         EnableContinuousBackup: true || false,
 *         ScheduleExpressionTimezone: "STRING_VALUE",
 *         IndexActions: [ // IndexActions
 *           { // IndexAction
 *             ResourceTypes: [ // ResourceTypes
 *               "STRING_VALUE",
 *             ],
 *           },
 *         ],
 *         ScanActions: [ // ScanActions
 *           { // ScanAction
 *             MalwareScanner: "GUARDDUTY",
 *             ScanMode: "FULL_SCAN" || "INCREMENTAL_SCAN",
 *           },
 *         ],
 *         LocalBackupConfiguration: { // LocalBackupConfiguration
 *           BackupToLocalVaultOnly: true || false,
 *           DeleteAfterDays: Number("long"), // required
 *           DeleteAfterNextBackup: true || false,
 *         },
 *       },
 *     ],
 *     AdvancedBackupSettings: [ // AdvancedBackupSettings
 *       { // AdvancedBackupSetting
 *         ResourceType: "STRING_VALUE",
 *         BackupOptions: { // BackupOptions
 *           "<keys>": "STRING_VALUE",
 *         },
 *       },
 *     ],
 *     ScanSettings: [ // ScanSettings
 *       { // ScanSetting
 *         MalwareScanner: "GUARDDUTY",
 *         ResourceTypes: [
 *           "STRING_VALUE",
 *         ],
 *         ScannerRoleArn: "STRING_VALUE",
 *       },
 *     ],
 *   },
 * };
 * const command = new UpdateBackupPlanCommand(input);
 * const response = await client.send(command);
 * // { // UpdateBackupPlanOutput
 * //   BackupPlanId: "STRING_VALUE",
 * //   BackupPlanArn: "STRING_VALUE",
 * //   CreationDate: new Date("TIMESTAMP"),
 * //   VersionId: "STRING_VALUE",
 * //   AdvancedBackupSettings: [ // AdvancedBackupSettings
 * //     { // AdvancedBackupSetting
 * //       ResourceType: "STRING_VALUE",
 * //       BackupOptions: { // BackupOptions
 * //         "<keys>": "STRING_VALUE",
 * //       },
 * //     },
 * //   ],
 * //   ScanSettings: [ // ScanSettings
 * //     { // ScanSetting
 * //       MalwareScanner: "GUARDDUTY",
 * //       ResourceTypes: [ // ResourceTypes
 * //         "STRING_VALUE",
 * //       ],
 * //       ScannerRoleArn: "STRING_VALUE",
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param UpdateBackupPlanCommandInput - {@link UpdateBackupPlanCommandInput}
 * @returns {@link UpdateBackupPlanCommandOutput}
 * @see {@link UpdateBackupPlanCommandInput} for command's `input` shape.
 * @see {@link UpdateBackupPlanCommandOutput} for command's `response` shape.
 * @see {@link BackupClientResolvedConfig | config} for BackupClient's `config` shape.
 *
 * @throws {@link InvalidParameterValueException} (client fault)
 *  <p>Indicates that something is wrong with a parameter's value. For example, the value is
 *          out of range.</p>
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
export class UpdateBackupPlanCommand extends command<UpdateBackupPlanCommandInput, UpdateBackupPlanCommandOutput>(
  _ep0,
  _mw0,
  "UpdateBackupPlan",
  UpdateBackupPlan$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateBackupPlanInput;
      output: UpdateBackupPlanOutput;
    };
    sdk: {
      input: UpdateBackupPlanCommandInput;
      output: UpdateBackupPlanCommandOutput;
    };
  };
}
