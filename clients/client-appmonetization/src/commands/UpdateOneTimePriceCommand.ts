// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateOneTimePriceRequest, UpdateOneTimePriceResponse } from "../models/models_0";
import { UpdateOneTimePrice$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateOneTimePriceCommand}.
 */
export interface UpdateOneTimePriceCommandInput extends UpdateOneTimePriceRequest {}
/**
 * @public
 *
 * The output of {@link UpdateOneTimePriceCommand}.
 */
export interface UpdateOneTimePriceCommandOutput extends UpdateOneTimePriceResponse, __MetadataBearer {}

/**
 * Updates the definition of a one-time price. This operation is idempotent.
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AppMonetizationClient, UpdateOneTimePriceCommand } from "@aws-sdk/client-appmonetization"; // ES Modules import
 * // const { AppMonetizationClient, UpdateOneTimePriceCommand } = require("@aws-sdk/client-appmonetization"); // CommonJS import
 * // import type { AppMonetizationClientConfig } from "@aws-sdk/client-appmonetization";
 * const config = {}; // type is AppMonetizationClientConfig
 * const client = new AppMonetizationClient(config);
 * const input = { // UpdateOneTimePriceRequest
 *   appId: "STRING_VALUE", // required
 *   oneTimePriceId: "STRING_VALUE", // required
 *   definition: { // OneTimePriceDefinition
 *     name: "STRING_VALUE", // required
 *     price: { // Price
 *       currencyCode: "STRING_VALUE", // required
 *       amount: "STRING_VALUE", // required
 *     },
 *     metricId: "STRING_VALUE", // required
 *     capacity: Number("long"), // required
 *   },
 *   clientToken: "STRING_VALUE",
 * };
 * const command = new UpdateOneTimePriceCommand(input);
 * const response = await client.send(command);
 * // { // UpdateOneTimePriceResponse
 * //   oneTimePrice: { // OneTimePrice
 * //     arn: "STRING_VALUE",
 * //     appId: "STRING_VALUE", // required
 * //     oneTimePriceId: "STRING_VALUE", // required
 * //     definition: { // OneTimePriceDefinition
 * //       name: "STRING_VALUE", // required
 * //       price: { // Price
 * //         currencyCode: "STRING_VALUE", // required
 * //         amount: "STRING_VALUE", // required
 * //       },
 * //       metricId: "STRING_VALUE", // required
 * //       capacity: Number("long"), // required
 * //     },
 * //     stage: "DRAFT" || "PUBLISHED",
 * //   },
 * // };
 *
 * ```
 *
 * @param UpdateOneTimePriceCommandInput - {@link UpdateOneTimePriceCommandInput}
 * @returns {@link UpdateOneTimePriceCommandOutput}
 * @see {@link UpdateOneTimePriceCommandInput} for command's `input` shape.
 * @see {@link UpdateOneTimePriceCommandOutput} for command's `response` shape.
 * @see {@link AppMonetizationClientResolvedConfig | config} for AppMonetizationClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  The caller does not have sufficient permission to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *  The request conflicts with the current state of the resource, such as a duplicate identifier or a version mismatch. Retrieve the current state of the resource and retry the request.
 *
 * @throws {@link IdempotencyConflictException} (client fault)
 *  The clientToken was reused with a request that differs from the original request. Retry the operation with a new clientToken.
 *
 * @throws {@link InternalServerException} (server fault)
 *  An unexpected error occurred while processing the request.
 *
 * @throws {@link InvalidConfigurationException} (client fault)
 *  The requested configuration is not valid.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  The referenced resource does not exist.
 *
 * @throws {@link RevisionConflictException} (client fault)
 *  The request's revision does not match the resource's current revision. Retry with the current revision.
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *  The request would cause a service quota to be exceeded.
 *
 * @throws {@link ThrottlingException} (client fault)
 *  The request was denied due to request throttling.
 *
 * @throws {@link ValidationException} (client fault)
 *  The request failed input validation.
 *
 * @throws {@link AppMonetizationServiceException}
 * <p>Base exception class for all service exceptions from AppMonetization service.</p>
 *
 *
 * @public
 */
export class UpdateOneTimePriceCommand extends command<UpdateOneTimePriceCommandInput, UpdateOneTimePriceCommandOutput>(
  _ep0,
  _mw0,
  "UpdateOneTimePrice",
  UpdateOneTimePrice$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateOneTimePriceRequest;
      output: UpdateOneTimePriceResponse;
    };
    sdk: {
      input: UpdateOneTimePriceCommandInput;
      output: UpdateOneTimePriceCommandOutput;
    };
  };
}
