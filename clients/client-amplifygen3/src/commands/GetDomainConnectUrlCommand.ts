// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetDomainConnectUrlRequest, GetDomainConnectUrlResponse } from "../models/models_0";
import { GetDomainConnectUrl$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetDomainConnectUrlCommand}.
 */
export interface GetDomainConnectUrlCommandInput extends GetDomainConnectUrlRequest {}
/**
 * @public
 *
 * The output of {@link GetDomainConnectUrlCommand}.
 */
export interface GetDomainConnectUrlCommandOutput extends GetDomainConnectUrlResponse, __MetadataBearer {}

/**
 * <p>Retrieves a signed URL you can use to configure DNS for a custom domain through a supported registrar.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, GetDomainConnectUrlCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, GetDomainConnectUrlCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // GetDomainConnectUrlRequest
 *   AppName: "STRING_VALUE", // required
 *   DomainName: "STRING_VALUE", // required
 *   CallbackUrl: "STRING_VALUE",
 * };
 * const command = new GetDomainConnectUrlCommand(input);
 * const response = await client.send(command);
 * // { // GetDomainConnectUrlResponse
 * //   Status: "SUPPORTED" || "UNSUPPORTED", // required
 * //   SignedRedirectUrl: "STRING_VALUE",
 * //   ProviderId: "STRING_VALUE",
 * //   ProviderDisplayName: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param GetDomainConnectUrlCommandInput - {@link GetDomainConnectUrlCommandInput}
 * @returns {@link GetDomainConnectUrlCommandOutput}
 * @see {@link GetDomainConnectUrlCommandInput} for command's `input` shape.
 * @see {@link GetDomainConnectUrlCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient permissions to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal error occurred. Retry the request.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The requested resource was not found.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was denied because the request rate exceeds the allowed limit.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request contains invalid parameters or is otherwise malformed.</p>
 *
 * @throws {@link AmplifyGen3ServiceException}
 * <p>Base exception class for all service exceptions from AmplifyGen3 service.</p>
 *
 *
 * @public
 */
export class GetDomainConnectUrlCommand extends command<GetDomainConnectUrlCommandInput, GetDomainConnectUrlCommandOutput>(
  _ep0,
  _mw0,
  "GetDomainConnectUrl",
  GetDomainConnectUrl$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetDomainConnectUrlRequest;
      output: GetDomainConnectUrlResponse;
    };
    sdk: {
      input: GetDomainConnectUrlCommandInput;
      output: GetDomainConnectUrlCommandOutput;
    };
  };
}
