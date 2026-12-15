// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateExpressConfigurationRequest, UpdateExpressConfigurationResponse } from "../models/models_0";
import { UpdateExpressConfiguration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateExpressConfigurationCommand}.
 */
export interface UpdateExpressConfigurationCommandInput extends UpdateExpressConfigurationRequest {}
/**
 * @public
 *
 * The output of {@link UpdateExpressConfigurationCommand}.
 */
export interface UpdateExpressConfigurationCommandOutput extends UpdateExpressConfigurationResponse, __MetadataBearer {}

/**
 * <p>Updates the configuration of Amazon Redshift Serverless with express configuration. Each request can update only one of <code>configParameters</code>, <code>maxCapacity</code>, or <code>loggingConfiguration</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RedshiftServerlessClient, UpdateExpressConfigurationCommand } from "@aws-sdk/client-redshift-serverless"; // ES Modules import
 * // const { RedshiftServerlessClient, UpdateExpressConfigurationCommand } = require("@aws-sdk/client-redshift-serverless"); // CommonJS import
 * // import type { RedshiftServerlessClientConfig } from "@aws-sdk/client-redshift-serverless";
 * const config = {}; // type is RedshiftServerlessClientConfig
 * const client = new RedshiftServerlessClient(config);
 * const input = { // UpdateExpressConfigurationRequest
 *   configParameters: [ // ConfigParameterList
 *     { // ConfigParameter
 *       parameterKey: "STRING_VALUE",
 *       parameterValue: "STRING_VALUE",
 *     },
 *   ],
 *   maxCapacity: Number("int"),
 *   loggingConfiguration: { // LoggingConfiguration
 *     logExports: [ // LogExportList
 *       "STRING_VALUE",
 *     ],
 *     logDestinationType: "STRING_VALUE",
 *     s3TableAction: "STRING_VALUE",
 *     s3TableNames: [ // S3TableNameList
 *       "STRING_VALUE",
 *     ],
 *     s3TableKmsKeyId: "STRING_VALUE",
 *     s3TableGranularity: "STRING_VALUE",
 *   },
 * };
 * const command = new UpdateExpressConfigurationCommand(input);
 * const response = await client.send(command);
 * // { // UpdateExpressConfigurationResponse
 * //   expressConfiguration: { // ExpressConfiguration
 * //     workgroupArn: "STRING_VALUE",
 * //     workgroupName: "STRING_VALUE",
 * //     configParameters: [ // ConfigParameterList
 * //       { // ConfigParameter
 * //         parameterKey: "STRING_VALUE",
 * //         parameterValue: "STRING_VALUE",
 * //       },
 * //     ],
 * //     maxCapacity: Number("int"),
 * //     endpoint: { // Endpoint
 * //       address: "STRING_VALUE",
 * //       port: Number("int"),
 * //       vpcEndpoints: [ // VpcEndpointList
 * //         { // VpcEndpoint
 * //           vpcEndpointId: "STRING_VALUE",
 * //           vpcId: "STRING_VALUE",
 * //           networkInterfaces: [ // NetworkInterfaceList
 * //             { // NetworkInterface
 * //               networkInterfaceId: "STRING_VALUE",
 * //               subnetId: "STRING_VALUE",
 * //               privateIpAddress: "STRING_VALUE",
 * //               availabilityZone: "STRING_VALUE",
 * //               ipv6Address: "STRING_VALUE",
 * //             },
 * //           ],
 * //         },
 * //       ],
 * //     },
 * //     dbName: "STRING_VALUE",
 * //     loggingConfiguration: { // LoggingConfigurationStatus
 * //       logExports: [ // LogExportList
 * //         "STRING_VALUE",
 * //       ],
 * //       s3TablePublishStatus: { // ExpressS3TablePublishStatus
 * //         s3Tables: [ // S3TableNameList
 * //           "STRING_VALUE",
 * //         ],
 * //         s3TableNamespace: "STRING_VALUE",
 * //         s3TableGranularity: "STRING_VALUE",
 * //         enabledAll: true || false,
 * //         lastIngestionTimes: { // S3TableLastIngestionTimeMap
 * //           "<keys>": "STRING_VALUE",
 * //         },
 * //       },
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param UpdateExpressConfigurationCommandInput - {@link UpdateExpressConfigurationCommandInput}
 * @returns {@link UpdateExpressConfigurationCommandOutput}
 * @see {@link UpdateExpressConfigurationCommandInput} for command's `input` shape.
 * @see {@link UpdateExpressConfigurationCommandOutput} for command's `response` shape.
 * @see {@link RedshiftServerlessClientResolvedConfig | config} for RedshiftServerlessClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action.</p>
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The submitted action has conflicts.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request processing has failed because of an unknown error, exception or failure.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The resource could not be found.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The input failed to satisfy the constraints specified by an Amazon Web Services service.</p>
 *
 * @throws {@link RedshiftServerlessServiceException}
 * <p>Base exception class for all service exceptions from RedshiftServerless service.</p>
 *
 *
 * @public
 */
export class UpdateExpressConfigurationCommand extends command<UpdateExpressConfigurationCommandInput, UpdateExpressConfigurationCommandOutput>(
  _ep0,
  _mw0,
  "UpdateExpressConfiguration",
  UpdateExpressConfiguration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateExpressConfigurationRequest;
      output: UpdateExpressConfigurationResponse;
    };
    sdk: {
      input: UpdateExpressConfigurationCommandInput;
      output: UpdateExpressConfigurationCommandOutput;
    };
  };
}
