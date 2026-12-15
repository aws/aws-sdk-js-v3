// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateBlueprintVersionRequest, CreateBlueprintVersionResponse } from "../models/models_0";
import { CreateBlueprintVersion$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateBlueprintVersionCommand}.
 */
export interface CreateBlueprintVersionCommandInput extends CreateBlueprintVersionRequest {}
/**
 * @public
 *
 * The output of {@link CreateBlueprintVersionCommand}.
 */
export interface CreateBlueprintVersionCommandOutput extends CreateBlueprintVersionResponse, __MetadataBearer {}

/**
 * Creates a new, immutable version of an existing blueprint so that projects can pin to a specific version.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { TextractClient, CreateBlueprintVersionCommand } from "@aws-sdk/client-textract"; // ES Modules import
 * // const { TextractClient, CreateBlueprintVersionCommand } = require("@aws-sdk/client-textract"); // CommonJS import
 * // import type { TextractClientConfig } from "@aws-sdk/client-textract";
 * const config = {}; // type is TextractClientConfig
 * const client = new TextractClient(config);
 * const input = { // CreateBlueprintVersionRequest
 *   BlueprintArn: "STRING_VALUE", // required
 *   ClientRequestToken: "STRING_VALUE",
 * };
 * const command = new CreateBlueprintVersionCommand(input);
 * const response = await client.send(command);
 * // { // CreateBlueprintVersionResponse
 * //   BlueprintArn: "STRING_VALUE", // required
 * //   BlueprintVersion: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param CreateBlueprintVersionCommandInput - {@link CreateBlueprintVersionCommandInput}
 * @returns {@link CreateBlueprintVersionCommandOutput}
 * @see {@link CreateBlueprintVersionCommandInput} for command's `input` shape.
 * @see {@link CreateBlueprintVersionCommandOutput} for command's `response` shape.
 * @see {@link TextractClientResolvedConfig | config} for TextractClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You aren't authorized to perform the action. Use the Amazon Resource Name (ARN) of an authorized user or IAM role to perform the
 * operation.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * Updating or deleting a resource can cause an inconsistent state.
 *
 * @throws {@link InternalServerError} (server fault)
 *
 * Amazon Textract experienced a service issue. Try your call again.
 *
 * @throws {@link InvalidParameterException} (client fault)
 *
 * An input parameter violated a constraint. For example, in synchronous operations, an `InvalidParameterException` exception occurs when
 * neither of the `S3Object` or `Bytes` values are supplied in the `Document` request parameter. Validate your parameter before calling
 * the API operation again.
 *
 * @throws {@link LimitExceededException} (client fault)
 *
 * An Amazon Textract service limit was exceeded. For example, if you start too many asynchronous jobs concurrently, calls to start
 * operations (`StartDocumentTextDetection`, for example) raise a LimitExceededException exception (HTTP status code: 400) until the
 * number of concurrently running jobs is below the Amazon Textract service limit.
 *
 * @throws {@link ProvisionedThroughputExceededException} (client fault)
 *
 * The number of requests exceeded your throughput limit. If you want to increase this limit, contact Amazon Textract.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * Returned when an operation tried to access a nonexistent resource.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * Indicates that a request was not valid. Check request for proper formatting.
 *
 * @throws {@link TextractServiceException}
 *
 * Base exception class for all service exceptions from Textract service.
 *
 * @public
 */
export class CreateBlueprintVersionCommand extends command<CreateBlueprintVersionCommandInput, CreateBlueprintVersionCommandOutput>(
  _ep0,
  _mw0,
  "CreateBlueprintVersion",
  CreateBlueprintVersion$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateBlueprintVersionRequest;
      output: CreateBlueprintVersionResponse;
    };
    sdk: {
      input: CreateBlueprintVersionCommandInput;
      output: CreateBlueprintVersionCommandOutput;
    };
  };
}
