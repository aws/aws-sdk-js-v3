// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetBusinessPlanItemSchemaRequest, GetBusinessPlanItemSchemaResponse } from "../models/models_0";
import { GetBusinessPlanItemSchema$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetBusinessPlanItemSchemaCommand}.
 */
export interface GetBusinessPlanItemSchemaCommandInput extends GetBusinessPlanItemSchemaRequest {}
/**
 * @public
 *
 * The output of {@link GetBusinessPlanItemSchemaCommand}.
 */
export interface GetBusinessPlanItemSchemaCommandOutput extends GetBusinessPlanItemSchemaResponse, __MetadataBearer {}

/**
 * <p>Returns the JSON Schema (draft-07) that the items of a business plan must follow. Use the schema to build the <code>Detail</code> of each item. A plan keeps the schema that it was created with.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { PartnerCentralAccountClient, GetBusinessPlanItemSchemaCommand } from "@aws-sdk/client-partnercentral-account"; // ES Modules import
 * // const { PartnerCentralAccountClient, GetBusinessPlanItemSchemaCommand } = require("@aws-sdk/client-partnercentral-account"); // CommonJS import
 * // import type { PartnerCentralAccountClientConfig } from "@aws-sdk/client-partnercentral-account";
 * const config = {}; // type is PartnerCentralAccountClientConfig
 * const client = new PartnerCentralAccountClient(config);
 * const input = { // GetBusinessPlanItemSchemaRequest
 *   Catalog: "STRING_VALUE", // required
 *   PlanIdentifier: "STRING_VALUE", // required
 * };
 * const command = new GetBusinessPlanItemSchemaCommand(input);
 * const response = await client.send(command);
 * // { // GetBusinessPlanItemSchemaResponse
 * //   PlanId: "STRING_VALUE", // required
 * //   PlanArn: "STRING_VALUE", // required
 * //   Catalog: "STRING_VALUE", // required
 * //   Schema: "DOCUMENT_VALUE", // required
 * // };
 *
 * ```
 *
 * @param GetBusinessPlanItemSchemaCommandInput - {@link GetBusinessPlanItemSchemaCommandInput}
 * @returns {@link GetBusinessPlanItemSchemaCommandOutput}
 * @see {@link GetBusinessPlanItemSchemaCommandInput} for command's `input` shape.
 * @see {@link GetBusinessPlanItemSchemaCommandOutput} for command's `response` shape.
 * @see {@link PartnerCentralAccountClientResolvedConfig | config} for PartnerCentralAccountClient's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>The request was denied due to insufficient permissions. The caller does not have the required permissions to perform this operation.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal server error occurred while processing the request. This is typically a temporary condition and the request may be retried.</p>
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *  <p>The specified resource could not be found. This may occur when referencing a resource that does not exist or has been deleted.</p>
 *
 * @throws {@link ThrottlingException} (client fault)
 *  <p>The request was throttled due to too many requests being sent in a short period of time. The client should implement exponential backoff and retry the request.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The request failed validation. One or more input parameters are invalid, missing, or do not meet the required format or constraints.</p>
 *
 * @throws {@link PartnerCentralAccountServiceException}
 * <p>Base exception class for all service exceptions from PartnerCentralAccount service.</p>
 *
 *
 * @example Get the item schema a business plan is bound to
 * ```javascript
 * //
 * const input = {
 *   Catalog: "AWS",
 *   PlanIdentifier: "bp-7fkq2mxd4hzna"
 * };
 * const command = new GetBusinessPlanItemSchemaCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   Catalog: "AWS",
 *   PlanArn: "arn:aws:partnercentral:us-east-1:123456789012:catalog/AWS/business-plan/bp-7fkq2mxd4hzna",
 *   PlanId: "bp-7fkq2mxd4hzna",
 *   Schema: {
 *     ItemSchemas: {
 *       GOAL: {
 *         $ref: "#/definitions/goalDetail"
 *       }
 *     },
 *     definitions: {
 *       goalDetail: {
 *         additionalProperties: false,
 *         properties: {
 *           MetricName: {
 *             $ref: "#/definitions/goalMetricType"
 *           },
 *           PathToGreen: {
 *             $ref: "#/definitions/itemDescription"
 *           },
 *           Programs: {
 *             $ref: "#/definitions/programs"
 *           },
 *           SuccessMetric: {
 *             $ref: "#/definitions/itemDescription"
 *           },
 *           Targets: {
 *             $ref: "#/definitions/targets"
 *           }
 *         },
 *         required: [
 *           "MetricName",
 *           "Targets"
 *         ],
 *         type: "object"
 *       },
 *       goalMetricType: {
 *         enum: [
 *           "TOTAL_LAUNCHED_ARR",
 *           "AWS_ORIGINATED_LAUNCHED_ARR",
 *           "PARTNER_ORIGINATED_LAUNCHED_ARR",
 *           "LAUNCHED_ARR_GENAI",
 *           "TOTAL_CUSTOMER_WINS",
 *           "AWS_ORIGINATED_CUSTOMER_WINS",
 *           "PARTNER_ORIGINATED_CUSTOMER_WINS",
 *           "CUSTOMER_WINS_GENAI",
 *           "DESIGN_WINS",
 *           "TOTAL_AWS_RESELL_REVENUE",
 *           "AWS_MARKETPLACE_TOTAL_CONTRACT_VALUE",
 *           "AWS_MARKETPLACE_WINS",
 *           "MARKETPLACE_TCV_MPPO",
 *           "AWS_MARKETPLACE_PRIVATE_OFFER_WINS",
 *           "MARKETPLACE_TCV_CPPO_SPPO",
 *           "MARKETPLACE_WINS_CPPO_SPPO"
 *         ],
 *         type: "string"
 *       },
 *       itemDescription: {
 *         maxLength: 1000,
 *         minLength: 1,
 *         type: "string"
 *       },
 *       program: {
 *         enum: [
 *           "GREENFIELD",
 *           "ISV_ACCELERATE",
 *           "MAP",
 *           "CPPO",
 *           "CO_SELL",
 *           "MARKETPLACE",
 *           "SAAS",
 *           "TRAINING_AND_CERTIFICATION"
 *         ],
 *         type: "string"
 *       },
 *       programs: {
 *         items: {
 *           $ref: "#/definitions/program"
 *         },
 *         type: "array",
 *         uniqueItems: true
 *       },
 *       targetValue: {
 *         exclusiveMinimum: 0,
 *         type: "number"
 *       },
 *       targetYear: {
 *         maximum: 9999,
 *         minimum: 1000,
 *         type: "integer"
 *       },
 *       targets: {
 *         items: {
 *           $ref: "#/definitions/yearTarget"
 *         },
 *         maxItems: 3,
 *         minItems: 1,
 *         type: "array"
 *       },
 *       yearTarget: {
 *         additionalProperties: false,
 *         properties: {
 *           TargetValue: {
 *             $ref: "#/definitions/targetValue"
 *           },
 *           Year: {
 *             $ref: "#/definitions/targetYear"
 *           }
 *         },
 *         required: [
 *           "Year",
 *           "TargetValue"
 *         ],
 *         type: "object"
 *       }
 *     },
 *     description: "Describes the Detail payload accepted by CreateBusinessPlanItem and UpdateBusinessPlanItem for each item Type."
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetBusinessPlanItemSchemaCommand extends command<GetBusinessPlanItemSchemaCommandInput, GetBusinessPlanItemSchemaCommandOutput>(
  _ep0,
  _mw0,
  "GetBusinessPlanItemSchema",
  GetBusinessPlanItemSchema$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetBusinessPlanItemSchemaRequest;
      output: GetBusinessPlanItemSchemaResponse;
    };
    sdk: {
      input: GetBusinessPlanItemSchemaCommandInput;
      output: GetBusinessPlanItemSchemaCommandOutput;
    };
  };
}
