// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetExpressConfigurationRequest, GetExpressConfigurationResponse } from "../models/models_0";
import { GetExpressConfiguration$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetExpressConfigurationCommand}.
 */
export interface GetExpressConfigurationCommandInput extends GetExpressConfigurationRequest {}
/**
 * @public
 *
 * The output of {@link GetExpressConfigurationCommand}.
 */
export interface GetExpressConfigurationCommandOutput extends GetExpressConfigurationResponse, __MetadataBearer {}

/**
 * <p>Returns the configuration of Amazon Redshift Serverless with express configuration. The first call in an Amazon Web Services account and Amazon Web Services Region activates Amazon Redshift Serverless with express configuration in that Region. To use this operation, you must have the <code>redshift-serverless:GetExpressConfiguration</code> permission, and the <code>iam:CreateServiceLinkedRole</code> permission if the account doesn't already have the Amazon Redshift service-linked role.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RedshiftServerlessClient, GetExpressConfigurationCommand } from "@aws-sdk/client-redshift-serverless"; // ES Modules import
 * // const { RedshiftServerlessClient, GetExpressConfigurationCommand } = require("@aws-sdk/client-redshift-serverless"); // CommonJS import
 * // import type { RedshiftServerlessClientConfig } from "@aws-sdk/client-redshift-serverless";
 * const config = {}; // type is RedshiftServerlessClientConfig
 * const client = new RedshiftServerlessClient(config);
 * const input = {};
 * const command = new GetExpressConfigurationCommand(input);
 * const response = await client.send(command);
 * // { // GetExpressConfigurationResponse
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
 * @param GetExpressConfigurationCommandInput - {@link GetExpressConfigurationCommandInput}
 * @returns {@link GetExpressConfigurationCommandOutput}
 * @see {@link GetExpressConfigurationCommandInput} for command's `input` shape.
 * @see {@link GetExpressConfigurationCommandOutput} for command's `response` shape.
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
export class GetExpressConfigurationCommand extends command<GetExpressConfigurationCommandInput, GetExpressConfigurationCommandOutput>(
  _ep0,
  _mw0,
  "GetExpressConfiguration",
  GetExpressConfiguration$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: {};
      output: GetExpressConfigurationResponse;
    };
    sdk: {
      input: GetExpressConfigurationCommandInput;
      output: GetExpressConfigurationCommandOutput;
    };
  };
}
