// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { DescribeHubContentRequest, DescribeHubContentResponse } from "../models/models_3";
import { DescribeHubContent$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DescribeHubContentCommand}.
 */
export interface DescribeHubContentCommandInput extends DescribeHubContentRequest {}
/**
 * @public
 *
 * The output of {@link DescribeHubContentCommand}.
 */
export interface DescribeHubContentCommandOutput extends DescribeHubContentResponse, __MetadataBearer {}

/**
 * Describe the content of a hub.
 *
 * > **Important:** To read hub content metadata without `kms:Decrypt` permission on the hub's customer managed key in KMS, set
 * > `IncludedData` to `MetadataOnly`. The default is `AllData`, which returns the full hub content. If the hub uses a customer managed
 * > key, you need `kms:Decrypt` permission on the key for `AllData`.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { SageMakerClient, DescribeHubContentCommand } from "@aws-sdk/client-sagemaker"; // ES Modules import
 * // const { SageMakerClient, DescribeHubContentCommand } = require("@aws-sdk/client-sagemaker"); // CommonJS import
 * // import type { SageMakerClientConfig } from "@aws-sdk/client-sagemaker";
 * const config = {}; // type is SageMakerClientConfig
 * const client = new SageMakerClient(config);
 * const input = { // DescribeHubContentRequest
 *   HubName: "STRING_VALUE", // required
 *   HubContentType: "Model" || "Notebook" || "ModelReference" || "DataSet" || "JsonDoc", // required
 *   HubContentName: "STRING_VALUE", // required
 *   HubContentVersion: "STRING_VALUE",
 *   IncludedData: "AllData" || "MetadataOnly",
 * };
 * const command = new DescribeHubContentCommand(input);
 * const response = await client.send(command);
 * // { // DescribeHubContentResponse
 * //   HubContentName: "STRING_VALUE", // required
 * //   HubContentArn: "STRING_VALUE", // required
 * //   HubContentVersion: "STRING_VALUE", // required
 * //   HubContentType: "Model" || "Notebook" || "ModelReference" || "DataSet" || "JsonDoc", // required
 * //   DocumentSchemaVersion: "STRING_VALUE", // required
 * //   HubName: "STRING_VALUE", // required
 * //   HubArn: "STRING_VALUE", // required
 * //   HubContentDisplayName: "STRING_VALUE",
 * //   HubContentDescription: "STRING_VALUE",
 * //   HubContentMarkdown: "STRING_VALUE",
 * //   HubContentDocument: "STRING_VALUE", // required
 * //   SageMakerPublicHubContentArn: "STRING_VALUE",
 * //   ReferenceMinVersion: "STRING_VALUE",
 * //   SupportStatus: "Supported" || "Deprecated" || "Restricted",
 * //   HubContentSearchKeywords: [ // HubContentSearchKeywordList
 * //     "STRING_VALUE",
 * //   ],
 * //   HubContentDependencies: [ // HubContentDependencyList
 * //     { // HubContentDependency
 * //       DependencyOriginPath: "STRING_VALUE",
 * //       DependencyCopyPath: "STRING_VALUE",
 * //     },
 * //   ],
 * //   HubContentStatus: "Available" || "Importing" || "Deleting" || "ImportFailed" || "DeleteFailed" || "PendingImport" || "PendingDelete", // required
 * //   FailureReason: "STRING_VALUE",
 * //   CreationTime: new Date("TIMESTAMP"), // required
 * //   LastModifiedTime: new Date("TIMESTAMP"),
 * //   CreatedBy: { // UserContext
 * //     UserProfileArn: "STRING_VALUE",
 * //     UserProfileName: "STRING_VALUE",
 * //     DomainId: "STRING_VALUE",
 * //     IamIdentity: { // IamIdentity
 * //       Arn: "STRING_VALUE",
 * //       PrincipalId: "STRING_VALUE",
 * //       SourceIdentity: "STRING_VALUE",
 * //     },
 * //   },
 * //   LastModifiedBy: {
 * //     UserProfileArn: "STRING_VALUE",
 * //     UserProfileName: "STRING_VALUE",
 * //     DomainId: "STRING_VALUE",
 * //     IamIdentity: {
 * //       Arn: "STRING_VALUE",
 * //       PrincipalId: "STRING_VALUE",
 * //       SourceIdentity: "STRING_VALUE",
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param DescribeHubContentCommandInput - {@link DescribeHubContentCommandInput}
 * @returns {@link DescribeHubContentCommandOutput}
 * @see {@link DescribeHubContentCommandInput} for command's `input` shape.
 * @see {@link DescribeHubContentCommandOutput} for command's `response` shape.
 * @see {@link SageMakerClientResolvedConfig | config} for SageMakerClient's `config` shape.
 *
 * @throws {@link ResourceNotFound} (client fault)
 *
 * Resource being access is not found.
 *
 * @throws {@link SageMakerServiceException}
 *
 * Base exception class for all service exceptions from SageMaker service.
 *
 * @public
 */
export class DescribeHubContentCommand extends command<DescribeHubContentCommandInput, DescribeHubContentCommandOutput>(
  _ep0,
  _mw0,
  "DescribeHubContent",
  DescribeHubContent$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DescribeHubContentRequest;
      output: DescribeHubContentResponse;
    };
    sdk: {
      input: DescribeHubContentCommandInput;
      output: DescribeHubContentCommandOutput;
    };
  };
}
