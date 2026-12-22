// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { UpdateDataTableAttributeRequest, UpdateDataTableAttributeResponse } from "../models/models_4";
import { UpdateDataTableAttribute$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link UpdateDataTableAttributeCommand}.
 */
export interface UpdateDataTableAttributeCommandInput extends UpdateDataTableAttributeRequest {}
/**
 * @public
 *
 * The output of {@link UpdateDataTableAttributeCommand}.
 */
export interface UpdateDataTableAttributeCommandOutput extends UpdateDataTableAttributeResponse, __MetadataBearer {}

/**
 * Updates all properties for an attribute using all properties from CreateDataTableAttribute. There are no other granular update
 * endpoints. It does not act as a patch operation - all properties must be provided. System managed attributes are not mutable by
 * customers. Changing an attribute's validation does not invalidate existing values since validation only runs when values are created or
 * updated.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { ConnectClient, UpdateDataTableAttributeCommand } from "@aws-sdk/client-connect"; // ES Modules import
 * // const { ConnectClient, UpdateDataTableAttributeCommand } = require("@aws-sdk/client-connect"); // CommonJS import
 * // import type { ConnectClientConfig } from "@aws-sdk/client-connect";
 * const config = {}; // type is ConnectClientConfig
 * const client = new ConnectClient(config);
 * const input = { // UpdateDataTableAttributeRequest
 *   InstanceId: "STRING_VALUE", // required
 *   DataTableId: "STRING_VALUE", // required
 *   AttributeName: "STRING_VALUE", // required
 *   Name: "STRING_VALUE", // required
 *   ValueType: "TEXT" || "NUMBER" || "BOOLEAN" || "TEXT_LIST" || "NUMBER_LIST", // required
 *   Description: "STRING_VALUE",
 *   Primary: true || false,
 *   Validation: { // Validation
 *     MinLength: Number("int"),
 *     MaxLength: Number("int"),
 *     MinValues: Number("int"),
 *     MaxValues: Number("int"),
 *     IgnoreCase: true || false,
 *     Minimum: Number("double"),
 *     Maximum: Number("double"),
 *     ExclusiveMinimum: Number("double"),
 *     ExclusiveMaximum: Number("double"),
 *     MultipleOf: Number("double"),
 *     Enum: { // ValidationEnum
 *       Strict: true || false,
 *       Values: [ // ValidationEnumValues
 *         "STRING_VALUE",
 *       ],
 *     },
 *   },
 * };
 * const command = new UpdateDataTableAttributeCommand(input);
 * const response = await client.send(command);
 * // { // UpdateDataTableAttributeResponse
 * //   Name: "STRING_VALUE", // required
 * //   LockVersion: { // DataTableLockVersion
 * //     DataTable: "STRING_VALUE",
 * //     Attribute: "STRING_VALUE",
 * //     PrimaryValues: "STRING_VALUE",
 * //     Value: "STRING_VALUE",
 * //   },
 * // };
 *
 * ```
 *
 * @param UpdateDataTableAttributeCommandInput - {@link UpdateDataTableAttributeCommandInput}
 * @returns {@link UpdateDataTableAttributeCommandOutput}
 * @see {@link UpdateDataTableAttributeCommandInput} for command's `input` shape.
 * @see {@link UpdateDataTableAttributeCommandOutput} for command's `response` shape.
 * @see {@link ConnectClientResolvedConfig | config} for ConnectClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *
 * You do not have sufficient permissions to perform this action.
 *
 * @throws {@link ConflictException} (client fault)
 *
 * Operation cannot be performed at this time as there is a conflict with another operation or contact state.
 *
 * @throws {@link InternalServiceException} (server fault)
 *
 * Request processing failed because of an error or failure with the service.
 *
 * @throws {@link InvalidParameterException} (client fault)
 *
 * One or more of the specified parameters are not valid.
 *
 * @throws {@link InvalidRequestException} (client fault)
 *
 * The request is not valid.
 *
 * @throws {@link LimitExceededException} (client fault)
 *
 * The allowed limit for the resource has been exceeded.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The specified resource was not found.
 *
 * @throws {@link ServiceQuotaExceededException} (client fault)
 *
 * The service quota has been exceeded.
 *
 * @throws {@link ThrottlingException} (client fault)
 *
 * The throttling limit has been exceeded.
 *
 * @throws {@link ConnectServiceException}
 *
 * Base exception class for all service exceptions from Connect service.
 *
 * @public
 */
export class UpdateDataTableAttributeCommand extends command<UpdateDataTableAttributeCommandInput, UpdateDataTableAttributeCommandOutput>(
  _ep0,
  _mw0,
  "UpdateDataTableAttribute",
  UpdateDataTableAttribute$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: UpdateDataTableAttributeRequest;
      output: UpdateDataTableAttributeResponse;
    };
    sdk: {
      input: UpdateDataTableAttributeCommandInput;
      output: UpdateDataTableAttributeCommandOutput;
    };
  };
}
