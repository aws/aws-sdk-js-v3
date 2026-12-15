// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ModifyDataGroupMessage, ModifyDataGroupResult } from "../models/models_1";
import { ModifyDataGroup$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ModifyDataGroupCommand}.
 */
export interface ModifyDataGroupCommandInput extends ModifyDataGroupMessage {}
/**
 * @public
 *
 * The output of {@link ModifyDataGroupCommand}.
 */
export interface ModifyDataGroupCommandOutput extends ModifyDataGroupResult, __MetadataBearer {}

/**
 * <p>Modifies the settings of a data group. You can enable the data group endpoint, rename it, or disable it.</p> <p>You can modify a data group only when its status is <code>active</code>. To move a data group to another DB cluster, use <code>MoveDataGroup</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RDSClient, ModifyDataGroupCommand } from "@aws-sdk/client-rds"; // ES Modules import
 * // const { RDSClient, ModifyDataGroupCommand } = require("@aws-sdk/client-rds"); // CommonJS import
 * // import type { RDSClientConfig } from "@aws-sdk/client-rds";
 * const config = {}; // type is RDSClientConfig
 * const client = new RDSClient(config);
 * const input = { // ModifyDataGroupMessage
 *   DataGroupIdentifier: "STRING_VALUE", // required
 *   EnableEndpoint: true || false,
 *   DataGroupEndpointName: "STRING_VALUE",
 * };
 * const command = new ModifyDataGroupCommand(input);
 * const response = await client.send(command);
 * // { // ModifyDataGroupResult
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
 * @param ModifyDataGroupCommandInput - {@link ModifyDataGroupCommandInput}
 * @returns {@link ModifyDataGroupCommandOutput}
 * @see {@link ModifyDataGroupCommandInput} for command's `input` shape.
 * @see {@link ModifyDataGroupCommandOutput} for command's `response` shape.
 * @see {@link RDSClientResolvedConfig | config} for RDSClient's `config` shape.
 *
 * @throws {@link DataGroupEndpointAlreadyExistsFault} (client fault)
 *  <p>The specified data group endpoint name is already in use in your Amazon Web Services account in the current Amazon Web Services Region. Specify a different name.</p>
 *
 * @throws {@link DataGroupEndpointNameRequiredFault} (client fault)
 *  <p>You must specify <code>DataGroupEndpointName</code> when you enable the data group endpoint.</p>
 *
 * @throws {@link DataGroupEndpointQuotaExceededFault} (client fault)
 *  <p>The request would result in you exceeding the allowed number of data group endpoints.</p>
 *
 * @throws {@link DataGroupNotFoundFault} (client fault)
 *  <p>Amazon RDS couldn't find the specified data group. Verify that the data group identifier is correct.</p>
 *
 * @throws {@link DBClusterNotFoundFault} (client fault)
 *  <p> <code>DBClusterIdentifier</code> doesn't refer to an existing DB cluster.</p>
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
 * @example To enable the endpoint of a data group
 * ```javascript
 * // The following AWS CLI example enables an endpoint named tenantaep for the data group dg-a1b2c3d4-5678-90ab-cdef-0123456789ab.
 * const input = {
 *   DataGroupEndpointName: "tenantaep",
 *   DataGroupIdentifier: "dg-a1b2c3d4-5678-90ab-cdef-0123456789ab",
 *   EnableEndpoint: true
 * };
 * const command = new ModifyDataGroupCommand(input);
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
 *     Status: "modifying",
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
export class ModifyDataGroupCommand extends command<ModifyDataGroupCommandInput, ModifyDataGroupCommandOutput>(
  _ep0,
  _mw0,
  "ModifyDataGroup",
  ModifyDataGroup$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ModifyDataGroupMessage;
      output: ModifyDataGroupResult;
    };
    sdk: {
      input: ModifyDataGroupCommandInput;
      output: ModifyDataGroupCommandOutput;
    };
  };
}
