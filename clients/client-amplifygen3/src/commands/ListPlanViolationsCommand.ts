// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListPlanViolationsRequest, ListPlanViolationsResponse } from "../models/models_0";
import { ListPlanViolations$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListPlanViolationsCommand}.
 */
export interface ListPlanViolationsCommandInput extends ListPlanViolationsRequest {}
/**
 * @public
 *
 * The output of {@link ListPlanViolationsCommand}.
 */
export interface ListPlanViolationsCommandOutput extends ListPlanViolationsResponse, __MetadataBearer {}

/**
 * <p>List the violations preventing an account to change flat rate plans. An empty list means the account already fits the target plan. If you allow the ListPlanViolations permission for your account, any requestor can see all project names that violate a downgrade from all Regions.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AmplifyGen3Client, ListPlanViolationsCommand } from "@aws-sdk/client-amplifygen3"; // ES Modules import
 * // const { AmplifyGen3Client, ListPlanViolationsCommand } = require("@aws-sdk/client-amplifygen3"); // CommonJS import
 * // import type { AmplifyGen3ClientConfig } from "@aws-sdk/client-amplifygen3";
 * const config = {}; // type is AmplifyGen3ClientConfig
 * const client = new AmplifyGen3Client(config);
 * const input = { // ListPlanViolationsRequest
 *   TargetPlan: "BASIC" || "PRO", // required
 *   MaxResults: Number("int"),
 *   NextToken: "STRING_VALUE",
 * };
 * const command = new ListPlanViolationsCommand(input);
 * const response = await client.send(command);
 * // { // ListPlanViolationsResponse
 * //   Violations: [ // PlanViolationList // required
 * //     { // PlanViolation
 * //       Code: "APP_LIMIT" || "ENVIRONMENT_LIMIT" || "BACKEND_LIMIT" || "BRANCH_LIMIT" || "BRANCH_STORAGE_LIMIT" || "DATABASE_MAX_CAPACITY_LIMIT" || "DATABASE_BACKUP_RETENTION_LIMIT" || "GRADUAL_DEPLOY" || "VPC_BINDING" || "OIDC", // required
 * //       Message: "STRING_VALUE",
 * //       RegionLimits: [ // RegionLimitList
 * //         { // RegionLimit
 * //           Region: "STRING_VALUE", // required
 * //           Current: Number("int"), // required
 * //           TargetLimit: Number("int"), // required
 * //         },
 * //       ],
 * //       AppLimits: [ // AppLimitList
 * //         { // AppLimit
 * //           Arn: "STRING_VALUE", // required
 * //           Region: "STRING_VALUE", // required
 * //           Current: Number("int"), // required
 * //           TargetLimit: Number("int"), // required
 * //         },
 * //       ],
 * //       Resources: [ // ViolationResourceList
 * //         { // ViolationResource
 * //           Arn: "STRING_VALUE", // required
 * //         },
 * //       ],
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListPlanViolationsCommandInput - {@link ListPlanViolationsCommandInput}
 * @returns {@link ListPlanViolationsCommandOutput}
 * @see {@link ListPlanViolationsCommandInput} for command's `input` shape.
 * @see {@link ListPlanViolationsCommandOutput} for command's `response` shape.
 * @see {@link AmplifyGen3ClientResolvedConfig | config} for AmplifyGen3Client's `config` shape.
 *
 * @throws {@link AccessDeniedException} (client fault)
 *  <p>You do not have sufficient permissions to perform this action.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>An internal error occurred. Retry the request.</p>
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
export class ListPlanViolationsCommand extends command<ListPlanViolationsCommandInput, ListPlanViolationsCommandOutput>(
  _ep0,
  _mw0,
  "ListPlanViolations",
  ListPlanViolations$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListPlanViolationsRequest;
      output: ListPlanViolationsResponse;
    };
    sdk: {
      input: ListPlanViolationsCommandInput;
      output: ListPlanViolationsCommandOutput;
    };
  };
}
