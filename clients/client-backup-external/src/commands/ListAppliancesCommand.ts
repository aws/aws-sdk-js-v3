// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListAppliancesInput, ListAppliancesOutput } from "../models/models_0";
import { ListAppliances$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListAppliancesCommand}.
 */
export interface ListAppliancesCommandInput extends ListAppliancesInput {}
/**
 * @public
 *
 * The output of {@link ListAppliancesCommand}.
 */
export interface ListAppliancesCommandOutput extends ListAppliancesOutput, __MetadataBearer {}

/**
 * Returns a list of appliances. Use the pagination token to retrieve additional results.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BackupExternalClient, ListAppliancesCommand } from "@aws-sdk/client-backup-external"; // ES Modules import
 * // const { BackupExternalClient, ListAppliancesCommand } = require("@aws-sdk/client-backup-external"); // CommonJS import
 * // import type { BackupExternalClientConfig } from "@aws-sdk/client-backup-external";
 * const config = {}; // type is BackupExternalClientConfig
 * const client = new BackupExternalClient(config);
 * const input = { // ListAppliancesInput
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListAppliancesCommand(input);
 * const response = await client.send(command);
 * // { // ListAppliancesOutput
 * //   Appliances: [ // ApplianceListMemberList // required
 * //     { // ApplianceListMember
 * //       ApplianceArn: "STRING_VALUE", // required
 * //       ApplianceName: "STRING_VALUE", // required
 * //       EnvironmentType: "EC2" || "VMWARE", // required
 * //       ApplianceManagementStatus: "PENDING" || "AVAILABLE" || "DELETING" || "DELETED" || "UPDATING" || "DELETE_FAILED" || "DISCONNECTED" || "SUSPENDED", // required
 * //       ApplianceOperationMode: "PENDING" || "RUNNING" || "PAUSED", // required
 * //       HealthStatus: "UNKNOWN" || "HEALTHY" || "WARNING" || "CRITICAL",
 * //       Notifications: [ // NotificationList
 * //         { // Notification
 * //           Message: "STRING_VALUE", // required
 * //         },
 * //       ],
 * //       CreatedAt: new Date("TIMESTAMP"), // required
 * //       DeletedAt: new Date("TIMESTAMP"),
 * //       PatchedAt: new Date("TIMESTAMP"),
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListAppliancesCommandInput - {@link ListAppliancesCommandInput}
 * @returns {@link ListAppliancesCommandOutput}
 * @see {@link ListAppliancesCommandInput} for command's `input` shape.
 * @see {@link ListAppliancesCommandOutput} for command's `response` shape.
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
export class ListAppliancesCommand extends command<ListAppliancesCommandInput, ListAppliancesCommandOutput>(
  _ep0,
  _mw0,
  "ListAppliances",
  ListAppliances$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListAppliancesInput;
      output: ListAppliancesOutput;
    };
    sdk: {
      input: ListAppliancesCommandInput;
      output: ListAppliancesCommandOutput;
    };
  };
}
