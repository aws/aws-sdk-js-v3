// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetApplianceSizingRecommendationInput, GetApplianceSizingRecommendationOutput } from "../models/models_0";
import { GetApplianceSizingRecommendation$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetApplianceSizingRecommendationCommand}.
 */
export interface GetApplianceSizingRecommendationCommandInput extends GetApplianceSizingRecommendationInput {}
/**
 * @public
 *
 * The output of {@link GetApplianceSizingRecommendationCommand}.
 */
export interface GetApplianceSizingRecommendationCommandOutput extends GetApplianceSizingRecommendationOutput, __MetadataBearer {}

/**
 * Returns appliance sizing recommendations for the specified workloads and projection period.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BackupExternalClient, GetApplianceSizingRecommendationCommand } from "@aws-sdk/client-backup-external"; // ES Modules import
 * // const { BackupExternalClient, GetApplianceSizingRecommendationCommand } = require("@aws-sdk/client-backup-external"); // CommonJS import
 * // import type { BackupExternalClientConfig } from "@aws-sdk/client-backup-external";
 * const config = {}; // type is BackupExternalClientConfig
 * const client = new BackupExternalClient(config);
 * const input = { // GetApplianceSizingRecommendationInput
 *   Workloads: [ // SizingWorkloadList // required
 *     { // SizingWorkload
 *       InitialSizeTiB: Number("double"), // required
 *       ChangeRatePercent: Number("double"), // required
 *       AnnualGrowthRatePercent: Number("double"), // required
 *       CompletionWindowMinutes: Number("int"),
 *       EnableCopyToCloud: true || false,
 *       BackupConfiguration: { // SizingBackupConfiguration Union: only one key present
 *         VmwareVm: { // SizingStandardBackupConfiguration
 *           BackupRules: [ // SizingBackupRuleList // required
 *             { // SizingBackupRule
 *               Frequency: Number("int"),
 *               FrequencyUnit: "HOURS" || "DAYS" || "WEEKS" || "MONTHS" || "YEARS",
 *               DeleteAfterDays: Number("long"),
 *               EnableContinuousBackup: true || false,
 *               LogBackupFrequencyInMinutes: Number("int"),
 *             },
 *           ],
 *         },
 *         MssqlDatabase: { // SizingDatabaseBackupConfiguration
 *           BackupRules: [ // required
 *             {
 *               Frequency: Number("int"),
 *               FrequencyUnit: "HOURS" || "DAYS" || "WEEKS" || "MONTHS" || "YEARS",
 *               DeleteAfterDays: Number("long"),
 *               EnableContinuousBackup: true || false,
 *               LogBackupFrequencyInMinutes: Number("int"),
 *             },
 *           ],
 *           FullBackupAfterDays: Number("int"), // required
 *           LogChangeRatePercent: Number("double"),
 *         },
 *         OracleDatabase: {
 *           BackupRules: [ // required
 *             {
 *               Frequency: Number("int"),
 *               FrequencyUnit: "HOURS" || "DAYS" || "WEEKS" || "MONTHS" || "YEARS",
 *               DeleteAfterDays: Number("long"),
 *               EnableContinuousBackup: true || false,
 *               LogBackupFrequencyInMinutes: Number("int"),
 *             },
 *           ],
 *           FullBackupAfterDays: Number("int"), // required
 *           LogChangeRatePercent: Number("double"),
 *         },
 *         Nas: { // SizingNasBackupConfiguration
 *           DataProfile: "STANDARD" || "STRUCTURED" || "NON_DEDUPABLE", // required
 *           InitialFileCountInMillions: Number("double"), // required
 *           BackupRules: [ // required
 *             {
 *               Frequency: Number("int"),
 *               FrequencyUnit: "HOURS" || "DAYS" || "WEEKS" || "MONTHS" || "YEARS",
 *               DeleteAfterDays: Number("long"),
 *               EnableContinuousBackup: true || false,
 *               LogBackupFrequencyInMinutes: Number("int"),
 *             },
 *           ],
 *         },
 *         PhysicalServer: {
 *           BackupRules: [ // required
 *             {
 *               Frequency: Number("int"),
 *               FrequencyUnit: "HOURS" || "DAYS" || "WEEKS" || "MONTHS" || "YEARS",
 *               DeleteAfterDays: Number("long"),
 *               EnableContinuousBackup: true || false,
 *               LogBackupFrequencyInMinutes: Number("int"),
 *             },
 *           ],
 *         },
 *       },
 *     },
 *   ],
 *   ProjectionYears: Number("int"), // required
 *   NodeFaultTolerance: Number("int"),
 *   NodeType: "EC2" || "VMWARE", // required
 * };
 * const command = new GetApplianceSizingRecommendationCommand(input);
 * const response = await client.send(command);
 * // { // GetApplianceSizingRecommendationOutput
 * //   Projections: [ // SizingProjectionList // required
 * //     { // SizingProjection
 * //       Year: Number("int"), // required
 * //       RequiredNodeCount: Number("long"), // required
 * //       DataStorageSizeTiBPerNode: Number("double"), // required
 * //       MetadataStorageSizeTiBPerNode: Number("double"), // required
 * //     },
 * //   ],
 * // };
 *
 * ```
 *
 * @param GetApplianceSizingRecommendationCommandInput - {@link GetApplianceSizingRecommendationCommandInput}
 * @returns {@link GetApplianceSizingRecommendationCommandOutput}
 * @see {@link GetApplianceSizingRecommendationCommandInput} for command's `input` shape.
 * @see {@link GetApplianceSizingRecommendationCommandOutput} for command's `response` shape.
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
export class GetApplianceSizingRecommendationCommand extends command<GetApplianceSizingRecommendationCommandInput, GetApplianceSizingRecommendationCommandOutput>(
  _ep0,
  _mw0,
  "GetApplianceSizingRecommendation",
  GetApplianceSizingRecommendation$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetApplianceSizingRecommendationInput;
      output: GetApplianceSizingRecommendationOutput;
    };
    sdk: {
      input: GetApplianceSizingRecommendationCommandInput;
      output: GetApplianceSizingRecommendationCommandOutput;
    };
  };
}
