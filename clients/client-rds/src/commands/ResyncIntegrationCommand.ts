// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { Integration } from "../models/models_0";
import type { ResyncIntegrationMessage } from "../models/models_1";
import { ResyncIntegration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ResyncIntegrationCommand}.
 */
export interface ResyncIntegrationCommandInput extends ResyncIntegrationMessage {}
/**
 * @public
 *
 * The output of {@link ResyncIntegrationCommand}.
 */
export interface ResyncIntegrationCommandOutput extends Integration, __MetadataBearer {}

/**
 * <p>Resynchronizes the data in an integration with an Amazon S3 Tables target. You can resynchronize all tables in the integration, or specify individual tables to resynchronize.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RDSClient, ResyncIntegrationCommand } from "@aws-sdk/client-rds"; // ES Modules import
 * // const { RDSClient, ResyncIntegrationCommand } = require("@aws-sdk/client-rds"); // CommonJS import
 * // import type { RDSClientConfig } from "@aws-sdk/client-rds";
 * const config = {}; // type is RDSClientConfig
 * const client = new RDSClient(config);
 * const input = { // ResyncIntegrationMessage
 *   IntegrationIdentifier: "STRING_VALUE", // required
 *   Tables: [ // TableIdentifierList
 *     "STRING_VALUE",
 *   ],
 *   FullResync: true || false,
 * };
 * const command = new ResyncIntegrationCommand(input);
 * const response = await client.send(command);
 * // { // Integration
 * //   SourceArn: "STRING_VALUE",
 * //   TargetArn: "STRING_VALUE",
 * //   IntegrationName: "STRING_VALUE",
 * //   IntegrationArn: "STRING_VALUE",
 * //   KMSKeyId: "STRING_VALUE",
 * //   AdditionalEncryptionContext: { // EncryptionContextMap
 * //     "<keys>": "STRING_VALUE",
 * //   },
 * //   Status: "creating" || "active" || "modifying" || "failed" || "deleting" || "syncing" || "needs_attention",
 * //   Tags: [ // TagList
 * //     { // Tag
 * //       Key: "STRING_VALUE",
 * //       Value: "STRING_VALUE",
 * //     },
 * //   ],
 * //   ErrorMessage: "STRING_VALUE",
 * //   IntegrationCreateTime: new Date("TIMESTAMP"),
 * //   DataFilter: "STRING_VALUE",
 * //   Description: "STRING_VALUE",
 * //   DataRules: "STRING_VALUE",
 * //   CreateTime: new Date("TIMESTAMP"),
 * //   Errors: [ // IntegrationErrorList
 * //     { // IntegrationError
 * //       ErrorCode: "STRING_VALUE", // required
 * //       ErrorMessage: "STRING_VALUE",
 * //     },
 * //   ],
 * //   Statistics: { // IntegrationStatistics
 * //     ReplicationLagMilliseconds: Number("long"),
 * //     TablesReplicating: Number("long"),
 * //     TablesErrored: Number("long"),
 * //     TablesDropped: Number("long"),
 * //   },
 * // };
 *
 * ```
 *
 * @param ResyncIntegrationCommandInput - {@link ResyncIntegrationCommandInput}
 * @returns {@link ResyncIntegrationCommandOutput}
 * @see {@link ResyncIntegrationCommandInput} for command's `input` shape.
 * @see {@link ResyncIntegrationCommandOutput} for command's `response` shape.
 * @see {@link RDSClientResolvedConfig | config} for RDSClient's `config` shape.
 *
 * @throws {@link IntegrationConflictOperationFault} (client fault)
 *  <p>A conflicting conditional operation is currently in progress against this resource. Typically occurs when there are multiple requests being made to the same resource at the same time, and these requests conflict with each other.</p>
 *
 * @throws {@link IntegrationNotFoundFault} (client fault)
 *  <p>The specified integration could not be found.</p>
 *
 * @throws {@link InvalidIntegrationStateFault} (client fault)
 *  <p>The integration is in an invalid state and can't perform the requested operation.</p>
 *
 * @throws {@link RDSServiceException}
 * <p>Base exception class for all service exceptions from RDS service.</p>
 *
 *
 * @example Example – To resync tables in an integration
 * ```javascript
 * // The following AWS CLI example resyncs two tables in an integration with Amazon S3 Tables:
 * const input = {
 *   IntegrationIdentifier: "5b9f3d79-7392-4a3e-EXAMPLE-58eaa1b53231",
 *   Tables: [
 *     "mydb.public.orders",
 *     "mydb.public.customers"
 *   ]
 * };
 * const command = new ResyncIntegrationCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   CreateTime: "2023-12-28T17:20:20.629Z",
 *   IntegrationArn: "arn:aws:rds:aa-example-1:111122223333:integration:5b9f3d79-7392-4a3e-896c-58eaa1b53231",
 *   IntegrationCreateTime: "2023-12-28T17:20:20.629Z",
 *   IntegrationName: "my-integration",
 *   KMSKeyId: "arn:aws:kms:aa-example-1:111122223333:key/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   SourceArn: "arn:aws:rds:aa-example-1:111122223333:cluster:my-cluster",
 *   Status: "syncing",
 *   TargetArn: "arn:aws:s3tables:aa-example-1:111122223333:bucket/amzn-s3-demo-table-bucket"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class ResyncIntegrationCommand extends command<ResyncIntegrationCommandInput, ResyncIntegrationCommandOutput>(
  _ep0,
  _mw0,
  "ResyncIntegration",
  ResyncIntegration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ResyncIntegrationMessage;
      output: Integration;
    };
    sdk: {
      input: ResyncIntegrationCommandInput;
      output: ResyncIntegrationCommandOutput;
    };
  };
}
