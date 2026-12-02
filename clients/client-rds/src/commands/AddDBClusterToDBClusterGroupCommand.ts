// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { AddDBClusterToDBClusterGroupMessage } from "../models/models_0";
import { AddDBClusterToDBClusterGroup$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link AddDBClusterToDBClusterGroupCommand}.
 */
export interface AddDBClusterToDBClusterGroupCommandInput extends AddDBClusterToDBClusterGroupMessage {}
/**
 * @public
 *
 * The output of {@link AddDBClusterToDBClusterGroupCommand}.
 */
export interface AddDBClusterToDBClusterGroupCommandOutput extends __MetadataBearer {}

/**
 * <p>Adds an Aurora DB cluster to a DB cluster group.</p> <p>The DB cluster must use the same database engine as the DB cluster group. The DB cluster's maintenance window can't overlap the backup window of the DB cluster group, and its backup retention period must be at least the backup retention period of the DB cluster group.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RDSClient, AddDBClusterToDBClusterGroupCommand } from "@aws-sdk/client-rds"; // ES Modules import
 * // const { RDSClient, AddDBClusterToDBClusterGroupCommand } = require("@aws-sdk/client-rds"); // CommonJS import
 * // import type { RDSClientConfig } from "@aws-sdk/client-rds";
 * const config = {}; // type is RDSClientConfig
 * const client = new RDSClient(config);
 * const input = { // AddDBClusterToDBClusterGroupMessage
 *   DBClusterGroupIdentifier: "STRING_VALUE", // required
 *   DBClusterIdentifier: "STRING_VALUE", // required
 *   DBClusterGroupUpgradeWave: Number("int"),
 * };
 * const command = new AddDBClusterToDBClusterGroupCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param AddDBClusterToDBClusterGroupCommandInput - {@link AddDBClusterToDBClusterGroupCommandInput}
 * @returns {@link AddDBClusterToDBClusterGroupCommandOutput}
 * @see {@link AddDBClusterToDBClusterGroupCommandInput} for command's `input` shape.
 * @see {@link AddDBClusterToDBClusterGroupCommandOutput} for command's `response` shape.
 * @see {@link RDSClientResolvedConfig | config} for RDSClient's `config` shape.
 *
 * @throws {@link DBClusterGroupMemberQuotaExceededFault} (client fault)
 *  <p>The DB cluster group already has the maximum number of member DB clusters.</p>
 *
 * @throws {@link DBClusterGroupNotFoundFault} (client fault)
 *  <p>The specified DB cluster group wasn't found. Verify that the DB cluster group identifier is correct.</p>
 *
 * @throws {@link DBClusterNotFoundFault} (client fault)
 *  <p> <code>DBClusterIdentifier</code> doesn't refer to an existing DB cluster.</p>
 *
 * @throws {@link InvalidDBClusterGroupStateFault} (client fault)
 *  <p>The DB cluster group isn't in a valid state.</p>
 *
 * @throws {@link InvalidDBClusterStateFault} (client fault)
 *  <p>The requested operation can't be performed while the cluster is in this state.</p>
 *
 * @throws {@link RDSServiceException}
 * <p>Base exception class for all service exceptions from RDS service.</p>
 *
 *
 * @example To add a DB cluster to a DB cluster group
 * ```javascript
 * // The following example adds a DB cluster to a DB cluster group and assigns it to upgrade wave 2.
 * const input = {
 *   DBClusterGroupIdentifier: "mydbclustergroup",
 *   DBClusterGroupUpgradeWave: 2,
 *   DBClusterIdentifier: "mydbcluster3"
 * };
 * const command = new AddDBClusterToDBClusterGroupCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class AddDBClusterToDBClusterGroupCommand extends command<AddDBClusterToDBClusterGroupCommandInput, AddDBClusterToDBClusterGroupCommandOutput>(
  _ep0,
  _mw0,
  "AddDBClusterToDBClusterGroup",
  AddDBClusterToDBClusterGroup$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: AddDBClusterToDBClusterGroupMessage;
      output: {};
    };
    sdk: {
      input: AddDBClusterToDBClusterGroupCommandInput;
      output: AddDBClusterToDBClusterGroupCommandOutput;
    };
  };
}
