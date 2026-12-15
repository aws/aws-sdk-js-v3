// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateEnvironmentConnectionInput, CreateEnvironmentConnectionOutput } from "../models/models_0";
import { CreateEnvironmentConnection$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateEnvironmentConnectionCommand}.
 */
export interface CreateEnvironmentConnectionCommandInput extends CreateEnvironmentConnectionInput {}
/**
 * @public
 *
 * The output of {@link CreateEnvironmentConnectionCommand}.
 */
export interface CreateEnvironmentConnectionCommandOutput extends CreateEnvironmentConnectionOutput, __MetadataBearer {}

/**
 * <p>Creates a connection between a governance environment and an evidence source. Specify the source in <code>providerConfig</code>.</p> <p>If you call this operation again for a source that is already connected, AWS Assurance returns the current status of the connection and doesn't create a second one.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, CreateEnvironmentConnectionCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, CreateEnvironmentConnectionCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // CreateEnvironmentConnectionInput
 *   environmentArn: "STRING_VALUE", // required
 *   providerConfig: { // ConnectionProviderConfig Union: only one key present
 *     s3: { // S3ConnectionConfig
 *       sourceUri: "STRING_VALUE", // required
 *       expectedBucketOwner: "STRING_VALUE",
 *     },
 *     github: { // GitHubConnectionConfig
 *       account: "STRING_VALUE",
 *     },
 *     sharepoint: { // SharePointConnectionConfig
 *       tenantId: "STRING_VALUE",
 *       sites: [ // SiteUrlList // required
 *         "STRING_VALUE",
 *       ],
 *     },
 *   },
 * };
 * const command = new CreateEnvironmentConnectionCommand(input);
 * const response = await client.send(command);
 * // { // CreateEnvironmentConnectionOutput
 * //   status: "ACTIVE" || "PENDING", // required
 * //   authorizationUrl: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param CreateEnvironmentConnectionCommandInput - {@link CreateEnvironmentConnectionCommandInput}
 * @returns {@link CreateEnvironmentConnectionCommandOutput}
 * @see {@link CreateEnvironmentConnectionCommandInput} for command's `input` shape.
 * @see {@link CreateEnvironmentConnectionCommandOutput} for command's `response` shape.
 * @see {@link AssuranceClientResolvedConfig | config} for AssuranceClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient access to perform this action. This error occurs when the request is unauthenticated, or is authenticated but lacks permission to invoke the operation.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal server error occurred.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was throttled.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request failed validation.</p>
 *
 * @throws {@link AssuranceServiceException}
 * <p>Base exception class for all service exceptions from Assurance service.</p>
 *
 *
 * @example Create an S3 evidence connection
 * ```javascript
 * // Creates an Amazon S3 connection so the payments team can collect PCI-DSS evidence from a bucket into the governance environment.
 * const input = {
 *   environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *   providerConfig: {
 *     s3: {
 *       expectedBucketOwner: "111122223333",
 *       sourceUri: "s3://payments-prod-evidence/pci-dss/"
 *     }
 *   }
 * };
 * const command = new CreateEnvironmentConnectionCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   status: "ACTIVE"
 * }
 * *\/
 * ```
 *
 * @public
 */
export class CreateEnvironmentConnectionCommand extends command<CreateEnvironmentConnectionCommandInput, CreateEnvironmentConnectionCommandOutput>(
  _ep0,
  _mw0,
  "CreateEnvironmentConnection",
  CreateEnvironmentConnection$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateEnvironmentConnectionInput;
      output: CreateEnvironmentConnectionOutput;
    };
    sdk: {
      input: CreateEnvironmentConnectionCommandInput;
      output: CreateEnvironmentConnectionCommandOutput;
    };
  };
}
