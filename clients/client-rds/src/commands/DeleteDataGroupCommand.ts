// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DeleteDataGroupMessage, DeleteDataGroupResult } from "../models/models_0";
import { DeleteDataGroup$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteDataGroupCommand}.
 */
export interface DeleteDataGroupCommandInput extends DeleteDataGroupMessage {}
/**
 * @public
 *
 * The output of {@link DeleteDataGroupCommand}.
 */
export interface DeleteDataGroupCommandOutput extends DeleteDataGroupResult, __MetadataBearer {}

/**
 * <p>Deletes a data group. Before you delete a data group, drop the databases in it.</p> <p>You can delete a data group only when its status is <code>active</code>, <code>create-failed</code>, or <code>inaccessible-encryption-credentials</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RDSClient, DeleteDataGroupCommand } from "@aws-sdk/client-rds"; // ES Modules import
 * // const { RDSClient, DeleteDataGroupCommand } = require("@aws-sdk/client-rds"); // CommonJS import
 * // import type { RDSClientConfig } from "@aws-sdk/client-rds";
 * const config = {}; // type is RDSClientConfig
 * const client = new RDSClient(config);
 * const input = { // DeleteDataGroupMessage
 *   DataGroupIdentifier: "STRING_VALUE", // required
 * };
 * const command = new DeleteDataGroupCommand(input);
 * const response = await client.send(command);
 * // { // DeleteDataGroupResult
 * //   DataGroup: { // DataGroup
 * //     DBClusterIdentifier: "STRING_VALUE",
 * //     TargetDBClusterIdentifier: "STRING_VALUE",
 * //     DataGroupName: "STRING_VALUE",
 * //     DataGroupIdentifier: "STRING_VALUE",
 * //     DataGroupArn: "STRING_VALUE",
 * //     KmsKeyId: "STRING_VALUE",
 * //     AdditionalEncryptionContext: { // EncryptionContextMap
 * //       "<keys>": "STRING_VALUE",
 * //     },
 * //     Status: "creating" || "create-failed" || "active" || "inaccessible-encryption-credentials" || "preparing-for-move" || "cancelling-move" || "ready-to-move" || "move-in-progress" || "deleting" || "restoring" || "modifying",
 * //     Endpoint: "STRING_VALUE",
 * //     ReaderEndpoint: "STRING_VALUE",
 * //     HostedZoneId: "STRING_VALUE",
 * //     TagList: [ // TagList
 * //       { // Tag
 * //         Key: "STRING_VALUE",
 * //         Value: "STRING_VALUE",
 * //       },
 * //     ],
 * //     DataGroupCreateTime: new Date("TIMESTAMP"),
 * //     StorageEncryptionType: "none" || "sse-kms" || "sse-rds",
 * //   },
 * // };
 *
 * ```
 *
 * @param DeleteDataGroupCommandInput - {@link DeleteDataGroupCommandInput}
 * @returns {@link DeleteDataGroupCommandOutput}
 * @see {@link DeleteDataGroupCommandInput} for command's `input` shape.
 * @see {@link DeleteDataGroupCommandOutput} for command's `response` shape.
 * @see {@link RDSClientResolvedConfig | config} for RDSClient's `config` shape.
 *
 * @throws {@link DataGroupNotFoundFault} (client fault)
 *  <p>Amazon RDS couldn't find the specified data group. Verify that the data group identifier is correct.</p>
 *
 * @throws {@link InvalidDataGroupStateFault} (client fault)
 *  <p>The data group isn't in a valid state for the requested operation. Wait until the data group is in a valid state and try again.</p>
 *
 * @throws {@link InvalidDBClusterStateFault} (client fault)
 *  <p>The requested operation can't be performed while the cluster is in this state.</p>
 *
 * @throws {@link RDSServiceException}
 * <p>Base exception class for all service exceptions from RDS service.</p>
 *
 *
 * @example To delete a data group
 * ```javascript
 * // The following AWS CLI example deletes the data group dg-a1b2c3d4-5678-90ab-cdef-0123456789ab.
 * const input = {
 *   DataGroupIdentifier: "dg-a1b2c3d4-5678-90ab-cdef-0123456789ab"
 * };
 * const command = new DeleteDataGroupCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   DataGroup: {
 *     AdditionalEncryptionContext: {
 *       team: "dev"
 *     },
 *     DBClusterIdentifier: "my-cluster",
 *     DataGroupArn: "arn:aws:rds:aa-example-1:111122223333:data-group:dg-a1b2c3d4-5678-90ab-cdef-0123456789ab",
 *     DataGroupCreateTime: "2026-12-02T17:20:20.629Z",
 *     DataGroupIdentifier: "dg-a1b2c3d4-5678-90ab-cdef-0123456789ab",
 *     DataGroupName: "tenanta",
 *     Endpoint: "tenantaep.abcdefghijkl.data-group.aa-example-1.rds.amazonaws.com",
 *     HostedZoneId: "Z2R2ITUGPM61AM",
 *     KmsKeyId: "arn:aws:kms:aa-example-1:111122223333:key/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *     ReaderEndpoint: "tenantaep.ro-abcdefghijkl.data-group.aa-example-1.rds.amazonaws.com",
 *     Status: "deleting",
 *     StorageEncryptionType: "sse-kms",
 *     TagList: [
 *       {
 *         Key: "tenant",
 *         Value: "a"
 *       }
 *     ]
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class DeleteDataGroupCommand extends command<DeleteDataGroupCommandInput, DeleteDataGroupCommandOutput>(
  _ep0,
  _mw0,
  "DeleteDataGroup",
  DeleteDataGroup$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteDataGroupMessage;
      output: DeleteDataGroupResult;
    };
    sdk: {
      input: DeleteDataGroupCommandInput;
      output: DeleteDataGroupCommandOutput;
    };
  };
}
