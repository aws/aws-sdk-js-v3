// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetWorkloadIdentityTemplateRequest, GetWorkloadIdentityTemplateResponse } from "../models/models_0";
import { GetWorkloadIdentityTemplate$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetWorkloadIdentityTemplateCommand}.
 */
export interface GetWorkloadIdentityTemplateCommandInput extends GetWorkloadIdentityTemplateRequest {}
/**
 * @public
 *
 * The output of {@link GetWorkloadIdentityTemplateCommand}.
 */
export interface GetWorkloadIdentityTemplateCommandOutput extends GetWorkloadIdentityTemplateResponse, __MetadataBearer {}

/**
 * <p>Retrieves a workload identity template, including its tags, addressed by its own ARN
 *             rather than by any name.</p>
 *          <p>The attestation policy is deliberately not returned here. It is read through <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_GetWorkloadIdentityTemplateAttestationPolicy.html">GetWorkloadIdentityTemplateAttestationPolicy</a>, so a principal that is
 *             granted the template read does not thereby learn what the template will attest.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IAMClient, GetWorkloadIdentityTemplateCommand } from "@aws-sdk/client-iam"; // ES Modules import
 * // const { IAMClient, GetWorkloadIdentityTemplateCommand } = require("@aws-sdk/client-iam"); // CommonJS import
 * // import type { IAMClientConfig } from "@aws-sdk/client-iam";
 * const config = {}; // type is IAMClientConfig
 * const client = new IAMClient(config);
 * const input = { // GetWorkloadIdentityTemplateRequest
 *   WorkloadIdentityTemplateArn: "STRING_VALUE", // required
 * };
 * const command = new GetWorkloadIdentityTemplateCommand(input);
 * const response = await client.send(command);
 * // { // GetWorkloadIdentityTemplateResponse
 * //   Name: "STRING_VALUE", // required
 * //   TemplateId: "STRING_VALUE", // required
 * //   Description: "STRING_VALUE",
 * //   ResourceScope: "ACCOUNT" || "ORGANIZATION", // required
 * //   Arn: "STRING_VALUE", // required
 * //   WorkloadIdentityProviderArn: "STRING_VALUE", // required
 * //   PathPrefix: "STRING_VALUE",
 * //   PathPattern: "STRING_VALUE", // required
 * //   Tags: [ // tagListType
 * //     { // Tag
 * //       Key: "STRING_VALUE", // required
 * //       Value: "STRING_VALUE", // required
 * //     },
 * //   ],
 * //   CreateDate: new Date("TIMESTAMP"), // required
 * // };
 *
 * ```
 *
 * @param GetWorkloadIdentityTemplateCommandInput - {@link GetWorkloadIdentityTemplateCommandInput}
 * @returns {@link GetWorkloadIdentityTemplateCommandOutput}
 * @see {@link GetWorkloadIdentityTemplateCommandInput} for command's `input` shape.
 * @see {@link GetWorkloadIdentityTemplateCommandOutput} for command's `response` shape.
 * @see {@link IAMClientResolvedConfig | config} for IAMClient's `config` shape.
 *
 * @throws {@link InvalidInputException} (client fault)
 *  <p>The request was rejected because an invalid or out-of-range value was supplied for an
 *       input parameter.</p>
 *
 * @throws {@link NoSuchEntityException} (client fault)
 *  <p>The request was rejected because it referenced a resource entity that does not exist. The
 *       error message describes the resource.</p>
 *
 * @throws {@link ServiceFailureException} (server fault)
 *  <p>The request processing has failed because of an unknown error, exception or
 *       failure.</p>
 *
 * @throws {@link IAMServiceException}
 * <p>Base exception class for all service exceptions from IAM service.</p>
 *
 *
 * @public
 */
export class GetWorkloadIdentityTemplateCommand extends command<GetWorkloadIdentityTemplateCommandInput, GetWorkloadIdentityTemplateCommandOutput>(
  _ep0,
  _mw0,
  "GetWorkloadIdentityTemplate",
  GetWorkloadIdentityTemplate$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetWorkloadIdentityTemplateRequest;
      output: GetWorkloadIdentityTemplateResponse;
    };
    sdk: {
      input: GetWorkloadIdentityTemplateCommandInput;
      output: GetWorkloadIdentityTemplateCommandOutput;
    };
  };
}
