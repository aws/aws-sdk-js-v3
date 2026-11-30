// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListDisksInput, ListDisksOutput } from "../models/models_0";
import { ListDisks$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListDisksCommand}.
 */
export interface ListDisksCommandInput extends ListDisksInput {}
/**
 * @public
 *
 * The output of {@link ListDisksCommand}.
 */
export interface ListDisksCommandOutput extends ListDisksOutput, __MetadataBearer {}

/**
 * Returns a list of disks attached to the specified appliance node. Use the pagination token to retrieve
 * additional results.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { BackupExternalClient, ListDisksCommand } from "@aws-sdk/client-backup-external"; // ES Modules import
 * // const { BackupExternalClient, ListDisksCommand } = require("@aws-sdk/client-backup-external"); // CommonJS import
 * // import type { BackupExternalClientConfig } from "@aws-sdk/client-backup-external";
 * const config = {}; // type is BackupExternalClientConfig
 * const client = new BackupExternalClient(config);
 * const input = { // ListDisksInput
 *   ApplianceArn: "STRING_VALUE", // required
 *   NodeArn: "STRING_VALUE", // required
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListDisksCommand(input);
 * const response = await client.send(command);
 * // { // ListDisksOutput
 * //   Disks: [ // DiskSummaryList // required
 * //     { // ListDisksDiskSummary
 * //       DiskIdentifier: "STRING_VALUE", // required
 * //       DevicePath: "STRING_VALUE", // required
 * //       SizeInBytes: Number("long"), // required
 * //       Status: "AVAILABLE" || "ASSOCIATED", // required
 * //       AssociatedAt: new Date("TIMESTAMP"),
 * //       DiskType: "DATA" || "METADATA",
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListDisksCommandInput - {@link ListDisksCommandInput}
 * @returns {@link ListDisksCommandOutput}
 * @see {@link ListDisksCommandInput} for command's `input` shape.
 * @see {@link ListDisksCommandOutput} for command's `response` shape.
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
export class ListDisksCommand extends command<ListDisksCommandInput, ListDisksCommandOutput>(
  _ep0,
  _mw0,
  "ListDisks",
  ListDisks$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListDisksInput;
      output: ListDisksOutput;
    };
    sdk: {
      input: ListDisksCommandInput;
      output: ListDisksCommandOutput;
    };
  };
}
