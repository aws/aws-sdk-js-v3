// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { SetImageStatusRequest, SetImageStatusResponse } from "../models/models_0";
import { SetImageStatus$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link SetImageStatusCommand}.
 */
export interface SetImageStatusCommandInput extends SetImageStatusRequest {}
/**
 * @public
 *
 * The output of {@link SetImageStatusCommand}.
 */
export interface SetImageStatusCommandOutput extends SetImageStatusResponse, __MetadataBearer {}

/**
 * <p>Sets the status of an image in a premium repository to <code>ACTIVE</code> or
 *          <code>DEPRECATED</code>. When you deprecate an image, Amazon ECR deletes it after the
 *          deprecation period ends. You can't use this operation while the repository is in the
 *          <code>DRAFT</code> state.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ECRPUBLICClient, SetImageStatusCommand } from "@aws-sdk/client-ecr-public"; // ES Modules import
 * // const { ECRPUBLICClient, SetImageStatusCommand } = require("@aws-sdk/client-ecr-public"); // CommonJS import
 * // import type { ECRPUBLICClientConfig } from "@aws-sdk/client-ecr-public";
 * const config = {}; // type is ECRPUBLICClientConfig
 * const client = new ECRPUBLICClient(config);
 * const input = { // SetImageStatusRequest
 *   registryId: "STRING_VALUE",
 *   repositoryName: "STRING_VALUE", // required
 *   repositoryType: "FREE" || "PREMIUM", // required
 *   imageId: { // ImageIdentifier
 *     imageDigest: "STRING_VALUE",
 *     imageTag: "STRING_VALUE",
 *   },
 *   status: "ACTIVE" || "DEPRECATED", // required
 *   deprecationPeriodDays: Number("int"),
 * };
 * const command = new SetImageStatusCommand(input);
 * const response = await client.send(command);
 * // { // SetImageStatusResponse
 * //   repositoryName: "STRING_VALUE",
 * //   repositoryType: "FREE" || "PREMIUM",
 * //   imageId: { // ImageIdentifier
 * //     imageDigest: "STRING_VALUE",
 * //     imageTag: "STRING_VALUE",
 * //   },
 * //   status: "ACTIVE" || "DEPRECATED",
 * //   scheduledDeletionAt: new Date("TIMESTAMP"),
 * // };
 *
 * ```
 *
 * @param SetImageStatusCommandInput - {@link SetImageStatusCommandInput}
 * @returns {@link SetImageStatusCommandOutput}
 * @see {@link SetImageStatusCommandInput} for command's `input` shape.
 * @see {@link SetImageStatusCommandOutput} for command's `response` shape.
 * @see {@link ECRPUBLICClientResolvedConfig | config} for ECRPUBLICClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>Another operation is in progress on the same resource. Wait and then retry the
 *          request.</p>
 *
 * @throws {@link ImageNotFoundException} (client fault)
 *  <p>The image requested doesn't exist in the specified repository. Check the image tag or
 *          digest. To list the images in a repository, use <code>DescribeImages</code> or
 *          <code>DescribeImageTags</code>, or for a premium repository that you're entitled to,
 *          <code>DescribeEntitledImages</code> or <code>DescribeEntitledImageTags</code>.</p>
 *
 * @throws {@link InvalidParameterException} (client fault)
 *  <p>The specified parameter is invalid. Review the available parameters for the API
 *          request.</p>
 *
 * @throws {@link RepositoryNotFoundException} (client fault)
 *  <p>The specified repository can't be found. Check the spelling of the specified repository
 *          and ensure that you're performing operations on the correct registry.</p>
 *
 * @throws {@link ServerException} (server fault)
 *  <p>These errors are usually caused by a server-side issue. Retry the request. If it
 *          continues to fail, contact Amazon Web Services Support.</p>
 *
 * @throws {@link UnsupportedCommandException} (client fault)
 *  <p>The action isn't supported in this Region. Check that the action is available in the
 *          Amazon Web Services Region that you're using, and try again in a supported Region.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>There was an error validating the request. Check the request parameters and try
 *          again.</p>
 *
 * @throws {@link ECRPUBLICServiceException}
 * <p>Base exception class for all service exceptions from ECRPUBLIC service.</p>
 *
 *
 * @example To deprecate an image in a premium repository
 * ```javascript
 * // This example deprecates an image in the premium repository my-premium-repository with a 90-day deprecation period. Amazon ECR deletes the image within 24 hours after the scheduled deletion time.
 * const input = {
 *   deprecationPeriodDays: 90,
 *   imageId: {
 *     imageDigest: "sha256:f5c12bd3e4b8b1a2a3a5d5d0e6c4b3a2f1e0d9c8b7a6f5e4d3c2b1a0f9e8d7c6"
 *   },
 *   repositoryName: "my-premium-repository",
 *   repositoryType: "PREMIUM",
 *   status: "DEPRECATED"
 * };
 * const command = new SetImageStatusCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   imageId: {
 *     imageDigest: "sha256:f5c12bd3e4b8b1a2a3a5d5d0e6c4b3a2f1e0d9c8b7a6f5e4d3c2b1a0f9e8d7c6"
 *   },
 *   repositoryName: "my-premium-repository",
 *   repositoryType: "PREMIUM",
 *   scheduledDeletionAt: "2027-02-01T17:42:10Z",
 *   status: "DEPRECATED"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class SetImageStatusCommand extends command<SetImageStatusCommandInput, SetImageStatusCommandOutput>(
  _ep0,
  _mw0,
  "SetImageStatus",
  SetImageStatus$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: SetImageStatusRequest;
      output: SetImageStatusResponse;
    };
    sdk: {
      input: SetImageStatusCommandInput;
      output: SetImageStatusCommandOutput;
    };
  };
}
