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
 * <p>Creates a workload identity template under a workload identity provider.</p>
 *          <p>The operation accepts two mutually exclusive modes, and the member you supply decides
 *             which one you are in. <code>TemplateDefinition</code> puts the request in template
 *             definition mode, and <code>PathPattern</code> puts it in direct authoring mode.</p>
 *          <p>Use template definition mode when a service-owned definition already covers the
 *             workload you are onboarding. IAM then renders the pattern and the attestation policy
 *             for you, so there is less to get wrong. Use direct authoring mode when no definition
 *             covers your case, or when you need a pattern or an attestation policy that the available
 *             definitions do not offer.</p>
 *          <ul>
 *             <li>
 *                <p>
 *                   <b>Template definition mode</b> – You name a
 *                     service-owned definition through <code>TemplateDefinition</code> and supply only
 *                     the values that definition leaves open. <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_WorkloadIdentityTemplateDefinitionType.html">WorkloadIdentityTemplateDefinitionType</a> carries which values a given
 *                     definition leaves open and the name it gives each one. IAM renders
 *                     <code>PathPattern</code> and <code>AttestationPolicy</code> from the definition,
 *                     so you author neither. In this mode, <code>Tags</code> is the only other request
 *                     parameter you can supply.</p>
 *             </li>
 *             <li>
 *                <p>
 *                   <b>Direct authoring mode</b> – You must
 *                     supply <code>Name</code>, <code>WorkloadIdentityProviderArn</code> and
 *                     <code>PathPattern</code> yourself, and you can supply <code>Description</code>,
 *                     <code>PathPrefix</code>, <code>AttestationPolicy</code> and
 *                     <code>Tags</code>.</p>
 *             </li>
 *          </ul>
 *          <p>Because the two modes make different members mandatory, no member of this request is
 *             unconditionally required, and every parameter below therefore reads <code>Required:
 *                 No</code>. The per-mode rules are what govern. <code>TemplateDefinition</code> is
 *             required in template definition mode and forbidden in direct authoring mode.
 *             <code>Name</code>, <code>WorkloadIdentityProviderArn</code> and <code>PathPattern</code>
 *             are required in direct authoring mode and forbidden in template definition mode, where
 *             IAM renders all three from the definition.</p>
 *          <p>
 *             <code>AttestationPolicy</code> is optional on this operation. A policy supplied here
 *             is equivalent to one supplied later by <a href="https://docs.aws.amazon.com/IAM/latest/APIReference/API_PutWorkloadIdentityTemplateAttestationPolicy.html">PutWorkloadIdentityTemplateAttestationPolicy</a>, and a template created
 *             without one admits nothing until a policy is set.</p>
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
 *  <p>The request was rejected because multiple requests to change this object were submitted
 *       simultaneously. Wait a few minutes and submit your request again.</p>
 *
 * @throws {@link EntityAlreadyExistsException} (client fault)
 *  <p>The request was rejected because it attempted to create a resource that already
 *       exists.</p>
 *
 * @throws {@link InvalidInputException} (client fault)
 *  <p>The request was rejected because an invalid or out-of-range value was supplied for an
 *       input parameter.</p>
 *
 * @throws {@link LimitExceededException} (client fault)
 *  <p>The request was rejected because it attempted to create resources beyond the current
 *       Amazon Web Services account limits. The error message describes the limit exceeded.</p>
 *
 * @throws {@link MalformedPolicyDocumentException} (client fault)
 *  <p>The request was rejected because the policy document was malformed. The error message
 *       describes the specific error.</p>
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
