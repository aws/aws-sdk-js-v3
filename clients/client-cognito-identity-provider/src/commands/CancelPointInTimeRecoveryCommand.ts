// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CancelPointInTimeRecoveryRequest, CancelPointInTimeRecoveryResponse } from "../models/models_0";
import { CancelPointInTimeRecovery$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CancelPointInTimeRecoveryCommand}.
 */
export interface CancelPointInTimeRecoveryCommandInput extends CancelPointInTimeRecoveryRequest {}
/**
 * @public
 *
 * The output of {@link CancelPointInTimeRecoveryCommand}.
 */
export interface CancelPointInTimeRecoveryCommandOutput extends CancelPointInTimeRecoveryResponse, __MetadataBearer {}

/**
 * Cancels a point-in-time recovery of a user pool before Amazon Cognito applies any changes. You can cancel a recovery when its status is
 * `PREVIEW_GENERATING` or `PREVIEW_GENERATED`. When you cancel a recovery, Amazon Cognito discards the recovery preview, resumes write
 * operations in the user pool, and sets the status of the recovery to `PREVIEW_CANCELLED`. Your user pool data doesn't change.
 *
 * You can't cancel a recovery after you start it with a request.
 *
 * > **Note:**
 * >
 * > Amazon Cognito evaluates Identity and Access Management (IAM) policies in requests for this API operation. For this operation, you
 * > must use IAM credentials to authorize requests, and you must grant yourself the corresponding IAM permission in a policy.
 * >
 * > **Learn more**
 * >
 * > - [Signing Amazon Web Services API Requests](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_aws-signing.html)
 * > - [Using the Amazon Cognito user pools API and user pool
 * >   endpoints](https://docs.aws.amazon.com/cognito/latest/developerguide/user-pools-API-operations.html)
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CognitoIdentityProviderClient, CancelPointInTimeRecoveryCommand } from "@aws-sdk/client-cognito-identity-provider"; // ES Modules import
 * // const { CognitoIdentityProviderClient, CancelPointInTimeRecoveryCommand } = require("@aws-sdk/client-cognito-identity-provider"); // CommonJS import
 * // import type { CognitoIdentityProviderClientConfig } from "@aws-sdk/client-cognito-identity-provider";
 * const config = {}; // type is CognitoIdentityProviderClientConfig
 * const client = new CognitoIdentityProviderClient(config);
 * const input = { // CancelPointInTimeRecoveryRequest
 *   UserPoolId: "STRING_VALUE", // required
 *   RestoreId: "STRING_VALUE", // required
 * };
 * const command = new CancelPointInTimeRecoveryCommand(input);
 * const response = await client.send(command);
 * // { // CancelPointInTimeRecoveryResponse
 * //   Restoration: { // RestorationType
 * //     RestoreId: "STRING_VALUE",
 * //     RestoreStatus: "PREVIEW_GENERATING" || "PREVIEW_GENERATED" || "PREVIEW_CANCELLED" || "PREVIEW_GENERATION_FAILED" || "PREVIEW_EXPIRED" || "RESTORING" || "RESTORE_COMPLETED" || "TEMPORARY_INTERNAL_ERROR_SEE_SUPPORT_CASE" || "AWS_ABORTED",
 * //     RestoreTimestamp: new Date("TIMESTAMP"),
 * //     TriggerTimestamp: new Date("TIMESTAMP"),
 * //     RestorePreview: [ // RestorePreviewListType
 * //       { // RestorePreviewType
 * //         Entity: "STRING_VALUE",
 * //         CreateCount: Number("long"),
 * //         UpdateCount: Number("long"),
 * //         DeleteCount: Number("long"),
 * //       },
 * //     ],
 * //   },
 * // };
 *
 * ```
 *
 * @param CancelPointInTimeRecoveryCommandInput - {@link CancelPointInTimeRecoveryCommandInput}
 * @returns {@link CancelPointInTimeRecoveryCommandOutput}
 * @see {@link CancelPointInTimeRecoveryCommandInput} for command's `input` shape.
 * @see {@link CancelPointInTimeRecoveryCommandOutput} for command's `response` shape.
 * @see {@link CognitoIdentityProviderClientResolvedConfig | config} for CognitoIdentityProviderClient's `config` shape.
 *
 * @throws {@link ConcurrentModificationException} (client fault)
 *
 * This exception is thrown if two or more modifications are happening concurrently.
 *
 * @throws {@link FeatureUnavailableInTierException} (client fault)
 *
 * This exception is thrown when a feature that you attempted to use or configure isn't included in your user pool's current feature plan.
 * This can occur when:
 *
 * - You configure a feature that your feature plan doesn't support.
 * - You make a request that uses a feature that requires a higher feature plan.
 *
 * To resolve this issue, upgrade your user pool to a feature plan that includes the feature.
 *
 * @throws {@link InternalErrorException} (server fault)
 *
 * This exception is thrown when Amazon Cognito encounters an internal error.
 *
 * @throws {@link InvalidParameterException} (client fault)
 *
 * This exception is thrown when the Amazon Cognito service encounters an invalid parameter.
 *
 * @throws {@link NotAuthorizedException} (client fault)
 *
 * This exception is thrown when a user isn't authorized.
 *
 * @throws {@link OperationNotEnabledException} (client fault)
 *
 * This exception is thrown when an operation is not available in the current region or for the current user pool configuration. This can
 * occur when attempting to perform operations that are not supported in secondary replica regions.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * This exception is thrown when the Amazon Cognito service can't find the requested resource.
 *
 * @throws {@link TooManyRequestsException} (client fault)
 *
 * This exception is thrown when the user has made too many requests for a given operation.
 *
 * @throws {@link CognitoIdentityProviderServiceException}
 *
 * Base exception class for all service exceptions from CognitoIdentityProvider service.
 *
 * @public
 */
export class CancelPointInTimeRecoveryCommand extends command<CancelPointInTimeRecoveryCommandInput, CancelPointInTimeRecoveryCommandOutput>(
  _ep0,
  _mw0,
  "CancelPointInTimeRecovery",
  CancelPointInTimeRecovery$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CancelPointInTimeRecoveryRequest;
      output: CancelPointInTimeRecoveryResponse;
    };
    sdk: {
      input: CancelPointInTimeRecoveryCommandInput;
      output: CancelPointInTimeRecoveryCommandOutput;
    };
  };
}
