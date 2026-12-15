// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateDataGroupMessage, CreateDataGroupResult } from "../models/models_0";
import { CreateDataGroup$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateDataGroupCommand}.
 */
export interface CreateDataGroupCommandInput extends CreateDataGroupMessage {}
/**
 * @public
 *
 * The output of {@link CreateDataGroupCommand}.
 */
export interface CreateDataGroupCommandOutput extends CreateDataGroupResult, __MetadataBearer {}

/**
 * <p>Creates a data group in an Aurora DB cluster. A data group is a container for one or more databases in an Aurora DB cluster that you manage as a single unit.</p> <p>Creating a data group is asynchronous. The data group has the status <code>creating</code> until it becomes <code>active</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RDSClient, CreateDataGroupCommand } from "@aws-sdk/client-rds"; // ES Modules import
 * // const { RDSClient, CreateDataGroupCommand } = require("@aws-sdk/client-rds"); // CommonJS import
 * // import type { RDSClientConfig } from "@aws-sdk/client-rds";
 * const config = {}; // type is RDSClientConfig
 * const client = new RDSClient(config);
 * const input = { // CreateDataGroupMessage
 *   DBClusterIdentifier: "STRING_VALUE", // required
 *   DataGroupName: "STRING_VALUE", // required
 *   KmsKeyId: "STRING_VALUE",
 *   AdditionalEncryptionContext: { // EncryptionContextMap
 *     "<keys>": "STRING_VALUE",
 *   },
 *   EnableEndpoint: true || false,
 *   DataGroupEndpointName: "STRING_VALUE",
 *   Tags: [ // TagList
 *     { // Tag
 *       Key: "STRING_VALUE",
 *       Value: "STRING_VALUE",
 *     },
 *   ],
 * };
 * const command = new CreateDataGroupCommand(input);
 * const response = await client.send(command);
 * // { // CreateDataGroupResult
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
 * @param CreateDataGroupCommandInput - {@link CreateDataGroupCommandInput}
 * @returns {@link CreateDataGroupCommandOutput}
 * @see {@link CreateDataGroupCommandInput} for command's `input` shape.
 * @see {@link CreateDataGroupCommandOutput} for command's `response` shape.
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
 * @throws {@link DataGroupNameInUseFault} (client fault)
 *  <p>The specified data group name is already in use on the DB cluster. For a move, the name is in use on the target DB cluster.</p>
 *
 * @throws {@link DataGroupQuotaExceededFault} (client fault)
 *  <p>The DB cluster already has the maximum number of data groups. For a move, the target DB cluster already has the maximum number of data groups.</p>
 *
 * @throws {@link DBClusterNotFoundFault} (client fault)
 *  <p> <code>DBClusterIdentifier</code> doesn't refer to an existing DB cluster.</p>
 *
 * @throws {@link InvalidDBClusterStateFault} (client fault)
 *  <p>The requested operation can't be performed while the cluster is in this state.</p>
 *
 * @throws {@link KMSKeyNotAccessibleFault} (client fault)
 *  <p>An error occurred accessing an Amazon Web Services KMS key.</p>
 *
 * @throws {@link RDSServiceException}
 * <p>Base exception class for all service exceptions from RDS service.</p>
 *
 *
 * @example To create a data group in a DB cluster
 * ```javascript
 * // The following AWS CLI example creates a data group named tenanta in the Aurora PostgreSQL DB cluster my-cluster. The data group is encrypted with its own AWS KMS key and has an endpoint named tenantaep.
 * const input = {
 *   AdditionalEncryptionContext: {
 *     team: "dev"
 *   },
 *   DBClusterIdentifier: "my-cluster",
 *   DataGroupEndpointName: "tenantaep",
 *   DataGroupName: "tenanta",
 *   EnableEndpoint: true,
 *   KmsKeyId: "arn:aws:kms:aa-example-1:111122223333:key/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   Tags: [
 *     {
 *       Key: "tenant",
 *       Value: "a"
 *     }
 *   ]
 * };
 * const command = new CreateDataGroupCommand(input);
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
 *     Status: "creating",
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
export class CreateDataGroupCommand extends command<CreateDataGroupCommandInput, CreateDataGroupCommandOutput>(
  _ep0,
  _mw0,
  "CreateDataGroup",
  CreateDataGroup$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateDataGroupMessage;
      output: CreateDataGroupResult;
    };
    sdk: {
      input: CreateDataGroupCommandInput;
      output: CreateDataGroupCommandOutput;
    };
  };
}
