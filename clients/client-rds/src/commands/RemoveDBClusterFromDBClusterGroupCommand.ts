// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { RemoveDBClusterFromDBClusterGroupMessage } from "../models/models_1";
import { RemoveDBClusterFromDBClusterGroup$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link RemoveDBClusterFromDBClusterGroupCommand}.
 */
export interface RemoveDBClusterFromDBClusterGroupCommandInput extends RemoveDBClusterFromDBClusterGroupMessage {}
/**
 * @public
 *
 * The output of {@link RemoveDBClusterFromDBClusterGroupCommand}.
 */
export interface RemoveDBClusterFromDBClusterGroupCommandOutput extends __MetadataBearer {}

/**
 * Removes a DB cluster from a DB cluster group. The DB cluster continues to run as a standalone DB cluster.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RDSClient, RemoveDBClusterFromDBClusterGroupCommand } from "@aws-sdk/client-rds"; // ES Modules import
 * // const { RDSClient, RemoveDBClusterFromDBClusterGroupCommand } = require("@aws-sdk/client-rds"); // CommonJS import
 * // import type { RDSClientConfig } from "@aws-sdk/client-rds";
 * const config = {}; // type is RDSClientConfig
 * const client = new RDSClient(config);
 * const input = { // RemoveDBClusterFromDBClusterGroupMessage
 *   DBClusterGroupIdentifier: "STRING_VALUE", // required
 *   DBClusterIdentifier: "STRING_VALUE", // required
 * };
 * const command = new RemoveDBClusterFromDBClusterGroupCommand(input);
 * const response = await client.send(command);
 * // {};
 *
 * ```
 *
 * @param RemoveDBClusterFromDBClusterGroupCommandInput - {@link RemoveDBClusterFromDBClusterGroupCommandInput}
 * @returns {@link RemoveDBClusterFromDBClusterGroupCommandOutput}
 * @see {@link RemoveDBClusterFromDBClusterGroupCommandInput} for command's `input` shape.
 * @see {@link RemoveDBClusterFromDBClusterGroupCommandOutput} for command's `response` shape.
 * @see {@link RDSClientResolvedConfig | config} for RDSClient's `config` shape.
 *
 * @throws {@link DBClusterGroupNotFoundFault} (client fault)
 *
 * The specified DB cluster group wasn't found. Verify that the DB cluster group identifier is correct.
 *
 * @throws {@link DBClusterNotFoundFault} (client fault)
 *
 * `DBClusterIdentifier` doesn't refer to an existing DB cluster.
 *
 * @throws {@link InvalidDBClusterGroupStateFault} (client fault)
 *
 * The DB cluster group isn't in a valid state.
 *
 * @throws {@link InvalidDBClusterStateFault} (client fault)
 *
 * The requested operation can't be performed while the cluster is in this state.
 *
 * @throws {@link RDSServiceException}
 *
 * Base exception class for all service exceptions from RDS service.
 *
 * @example To remove a DB cluster from a DB cluster group
 * ```javascript
 * // The following example removes a DB cluster from a DB cluster group.
 * const input = {
 *   DBClusterGroupIdentifier: "mydbclustergroup",
 *   DBClusterIdentifier: "mydbcluster3"
 * };
 * const command = new RemoveDBClusterFromDBClusterGroupCommand(input);
 * const response = await client.send(command);
 * /* response is
 * { /* metadata only *\/ }
 * *\/
 * ```
 *
 * @public
 */
export class RemoveDBClusterFromDBClusterGroupCommand extends command<RemoveDBClusterFromDBClusterGroupCommandInput, RemoveDBClusterFromDBClusterGroupCommandOutput>(
  _ep0,
  _mw0,
  "RemoveDBClusterFromDBClusterGroup",
  RemoveDBClusterFromDBClusterGroup$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: RemoveDBClusterFromDBClusterGroupMessage;
      output: {};
    };
    sdk: {
      input: RemoveDBClusterFromDBClusterGroupCommandInput;
      output: RemoveDBClusterFromDBClusterGroupCommandOutput;
    };
  };
}
