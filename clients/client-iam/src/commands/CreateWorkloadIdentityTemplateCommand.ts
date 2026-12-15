// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateWorkloadIdentityTemplateRequest, CreateWorkloadIdentityTemplateResponse } from "../models/models_0";
import { CreateWorkloadIdentityTemplate$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateWorkloadIdentityTemplateCommand}.
 */
export interface CreateWorkloadIdentityTemplateCommandInput extends CreateWorkloadIdentityTemplateRequest {}
/**
 * @public
 *
 * The output of {@link CreateWorkloadIdentityTemplateCommand}.
 */
export interface CreateWorkloadIdentityTemplateCommandOutput extends CreateWorkloadIdentityTemplateResponse, __MetadataBearer {}

/**
 * Creates a workload identity template under a workload identity provider.
 *
 * The operation accepts two mutually exclusive modes, and the member you supply decides which one you are in. `TemplateDefinition` puts
 * the request in template definition mode, and `PathPattern` puts it in direct authoring mode.
 *
 * Use template definition mode when a service-owned definition already covers the workload you are onboarding. IAM then renders the
 * pattern and the attestation policy for you, so there is less to get wrong. Use direct authoring mode when no definition covers your
 * case, or when you need a pattern or an attestation policy that the available definitions do not offer.
 *
 * - **Template definition mode** – You name a service-owned definition through `TemplateDefinition` and supply only the values that
 *   definition leaves open.
 *   [WorkloadIdentityTemplateDefinitionType](https://docs.aws.amazon.com/IAM/latest/APIReference/API_WorkloadIdentityTemplateDefinitionType.html)
 *   carries which values a given definition leaves open and the name it gives each one. IAM renders `PathPattern` and `AttestationPolicy`
 *   from the definition, so you author neither. In this mode, `Tags` is the only other request parameter you can supply.
 * - **Direct authoring mode** – You must supply `Name`, `WorkloadIdentityProviderArn` and `PathPattern` yourself, and you can supply
 *   `Description`, `PathPrefix`, `AttestationPolicy` and `Tags`.
 *
 * Because the two modes make different members mandatory, no member of this request is unconditionally required, and every parameter
 * below therefore reads `Required: No`. The per-mode rules are what govern. `TemplateDefinition` is required in template definition mode
 * and forbidden in direct authoring mode. `Name`, `WorkloadIdentityProviderArn` and `PathPattern` are required in direct authoring mode
 * and forbidden in template definition mode, where IAM renders all three from the definition.
 *
 * `AttestationPolicy` is optional on this operation. A policy supplied here is equivalent to one supplied later by
 * [PutWorkloadIdentityTemplateAttestationPolicy](https://docs.aws.amazon.com/IAM/latest/APIReference/API_PutWorkloadIdentityTemplateAttestationPolicy.html),
 * and a template created without one admits nothing until a policy is set.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { IAMClient, CreateWorkloadIdentityTemplateCommand } from "@aws-sdk/client-iam"; // ES Modules import
 * // const { IAMClient, CreateWorkloadIdentityTemplateCommand } = require("@aws-sdk/client-iam"); // CommonJS import
 * // import type { IAMClientConfig } from "@aws-sdk/client-iam";
 * const config = {}; // type is IAMClientConfig
 * const client = new IAMClient(config);
 * const input = { // CreateWorkloadIdentityTemplateRequest
 *   Name: "STRING_VALUE",
 *   Description: "STRING_VALUE",
 *   ResourceScope: "ACCOUNT" || "ORGANIZATION",
 *   WorkloadIdentityProviderArn: "STRING_VALUE",
 *   PathPrefix: "STRING_VALUE",
 *   PathPattern: "STRING_VALUE",
 *   AttestationPolicy: "STRING_VALUE",
 *   Tags: [ // tagListType
 *     { // Tag
 *       Key: "STRING_VALUE", // required
 *       Value: "STRING_VALUE", // required
 *     },
 *   ],
 *   TemplateDefinition: { // WorkloadIdentityTemplateDefinitionType
 *     TemplateDefinitionArn: "STRING_VALUE", // required
 *     ReplacementValues: { // mapStringWorkloadIdentityReplacementValueEntry
 *       "<keys>": { // WorkloadIdentityReplacementValueEntry
 *         Values: [ // workloadIdentityReplacementValueListType // required
 *           "STRING_VALUE",
 *         ],
 *       },
 *     },
 *   },
 * };
 * const command = new CreateWorkloadIdentityTemplateCommand(input);
 * const response = await client.send(command);
 * // { // CreateWorkloadIdentityTemplateResponse
 * //   Name: "STRING_VALUE", // required
 * //   TemplateId: "STRING_VALUE", // required
 * //   Description: "STRING_VALUE",
 * //   ResourceScope: "ACCOUNT" || "ORGANIZATION", // required
 * //   Arn: "STRING_VALUE", // required
 * //   WorkloadIdentityProviderArn: "STRING_VALUE", // required
 * //   PathPrefix: "STRING_VALUE",
 * //   PathPattern: "STRING_VALUE", // required
 * //   AttestationPolicy: "STRING_VALUE",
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
 * @param CreateWorkloadIdentityTemplateCommandInput - {@link CreateWorkloadIdentityTemplateCommandInput}
 * @returns {@link CreateWorkloadIdentityTemplateCommandOutput}
 * @see {@link CreateWorkloadIdentityTemplateCommandInput} for command's `input` shape.
 * @see {@link CreateWorkloadIdentityTemplateCommandOutput} for command's `response` shape.
 * @see {@link IAMClientResolvedConfig | config} for IAMClient's `config` shape.
 *
 * @throws {@link ConcurrentModificationException} (client fault)
 *
 * The request was rejected because multiple requests to change this object were submitted simultaneously. Wait a few minutes and submit
 * your request again.
 *
 * @throws {@link EntityAlreadyExistsException} (client fault)
 *
 * The request was rejected because it attempted to create a resource that already exists.
 *
 * @throws {@link InvalidInputException} (client fault)
 *
 * The request was rejected because an invalid or out-of-range value was supplied for an input parameter.
 *
 * @throws {@link LimitExceededException} (client fault)
 *
 * The request was rejected because it attempted to create resources beyond the current Amazon Web Services account limits. The error
 * message describes the limit exceeded.
 *
 * @throws {@link MalformedPolicyDocumentException} (client fault)
 *
 * The request was rejected because the policy document was malformed. The error message describes the specific error.
 *
 * @throws {@link NoSuchEntityException} (client fault)
 *
 * The request was rejected because it referenced a resource entity that does not exist. The error message describes the resource.
 *
 * @throws {@link ServiceFailureException} (server fault)
 *
 * The request processing has failed because of an unknown error, exception or failure.
 *
 * @throws {@link IAMServiceException}
 *
 * Base exception class for all service exceptions from IAM service.
 *
 * @public
 */
export class CreateWorkloadIdentityTemplateCommand extends command<CreateWorkloadIdentityTemplateCommandInput, CreateWorkloadIdentityTemplateCommandOutput>(
  _ep0,
  _mw0,
  "CreateWorkloadIdentityTemplate",
  CreateWorkloadIdentityTemplate$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateWorkloadIdentityTemplateRequest;
      output: CreateWorkloadIdentityTemplateResponse;
    };
    sdk: {
      input: CreateWorkloadIdentityTemplateCommandInput;
      output: CreateWorkloadIdentityTemplateCommandOutput;
    };
  };
}
