// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw2, command } from "../commandBuilder";
import type { CreateHealthCheckSourceRequest, CreateHealthCheckSourceResponse } from "../models/models_0";
import { CreateHealthCheckSource$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateHealthCheckSourceCommand}.
 */
export interface CreateHealthCheckSourceCommandInput extends CreateHealthCheckSourceRequest {}
/**
 * @public
 *
 * The output of {@link CreateHealthCheckSourceCommand}.
 */
export interface CreateHealthCheckSourceCommandOutput extends CreateHealthCheckSourceResponse, __MetadataBearer {}

/**
 * Creates a health check source, which defines the virtual private cloud (VPC), subnets, and security groups from which Route 53 sends
 * private endpoint health check requests. To use this operation, you must have the `route53:CreateHealthCheckSource` permission. You must
 * also have permission to create a service-linked role.
 *
 * Specify a VPC, one subnet in each Availability Zone that Route 53 uses for private endpoint health checks in the Amazon Web Services
 * Region, and one or more security groups for each subnet. The security groups must allow outbound traffic to the endpoints that you want
 * to check.
 *
 * Route 53 creates a health check source asynchronously, and the initial `HealthCheckSourceStatus` is `CREATE_PENDING`. Call
 * `GetHealthCheckSource` until the status is `CREATE_COMPLETED` before you create health checks that use the source. You can't change the
 * configuration of a health check source after you create it.
 *
 * If AWS Identity and Access Management (IAM) is still deleting the Route 53 service-linked role for your account, the request fails with
 * `InvalidInput`. Retry after the deletion completes.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { Route53Client, CreateHealthCheckSourceCommand } from "@aws-sdk/client-route-53"; // ES Modules import
 * // const { Route53Client, CreateHealthCheckSourceCommand } = require("@aws-sdk/client-route-53"); // CommonJS import
 * // import type { Route53ClientConfig } from "@aws-sdk/client-route-53";
 * const config = {}; // type is Route53ClientConfig
 * const client = new Route53Client(config);
 * const input = { // CreateHealthCheckSourceRequest
 *   CallerReference: "STRING_VALUE",
 *   HealthCheckSourceConfig: { // HealthCheckSourceConfig
 *     VpcId: "STRING_VALUE", // required
 *     SubnetConfigurationList: [ // SubnetConfigurationList // required
 *       { // SubnetConfiguration
 *         SubnetId: "STRING_VALUE", // required
 *         AvailabilityZoneId: "STRING_VALUE", // required
 *         SecurityGroupIdList: [ // SecurityGroupIdList // required
 *           "STRING_VALUE",
 *         ],
 *       },
 *     ],
 *   },
 *   Tags: [ // TagList
 *     { // Tag
 *       Key: "STRING_VALUE",
 *       Value: "STRING_VALUE",
 *     },
 *   ],
 * };
 * const command = new CreateHealthCheckSourceCommand(input);
 * const response = await client.send(command);
 * // { // CreateHealthCheckSourceResponse
 * //   HealthCheckSourceId: "STRING_VALUE", // required
 * //   HealthCheckSourceStatus: "CREATE_PENDING" || "CREATE_IN_PROGRESS" || "CREATE_COMPLETED" || "CREATE_FAILED" || "DELETE_PENDING" || "DELETE_IN_PROGRESS" || "DELETE_COMPLETED" || "DELETE_FAILED", // required
 * //   Location: "STRING_VALUE", // required
 * // };
 *
 * ```
 *
 * @param CreateHealthCheckSourceCommandInput - {@link CreateHealthCheckSourceCommandInput}
 * @returns {@link CreateHealthCheckSourceCommandOutput}
 * @see {@link CreateHealthCheckSourceCommandInput} for command's `input` shape.
 * @see {@link CreateHealthCheckSourceCommandOutput} for command's `response` shape.
 * @see {@link Route53ClientResolvedConfig | config} for Route53Client's `config` shape.
 *
 * @throws {@link HealthCheckSourceAlreadyExists} (client fault)
 *
 * The health check source that you're attempting to create already exists. Route 53 returns this error when you submit a request that has
 * the same value for `CallerReference` as an existing health check source and one or more values that differ from the existing health
 * check source. To create another health check source, specify a new value for `CallerReference`. To find the existing health check
 * source, call `ListHealthCheckSources`.
 *
 * @throws {@link InvalidInput} (client fault)
 *
 * The input is not valid.
 *
 * @throws {@link InvalidVPCId} (client fault)
 *
 * The VPC ID that you specified either isn't a valid ID or the current account is not authorized to access this VPC.
 *
 * @throws {@link TooManyHealthCheckSources} (client fault)
 *
 * You can't create this health check source because the current account has reached its maximum number of health check sources. The
 * maximum includes every health check source that hasn't reached `DELETE_COMPLETED` status, including a health check source with a status
 * of `CREATE_FAILED`.
 *
 * For information about default limits, see [Limits](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/DNSLimitations.html) in
 * the *Amazon Route 53 Developer Guide*.
 *
 * For information about how to get the current limit for an account, see
 * [GetAccountLimit](https://docs.aws.amazon.com/Route53/latest/APIReference/API_GetAccountLimit.html). To request a higher limit, [create
 * a case](http://aws.amazon.com/route53-request) with the Amazon Web Services Support Center.
 *
 * @throws {@link Route53ServiceException}
 *
 * Base exception class for all service exceptions from Route53 service.
 *
 * @public
 */
export class CreateHealthCheckSourceCommand extends command<CreateHealthCheckSourceCommandInput, CreateHealthCheckSourceCommandOutput>(
  _ep0,
  _mw2,
  "CreateHealthCheckSource",
  CreateHealthCheckSource$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateHealthCheckSourceRequest;
      output: CreateHealthCheckSourceResponse;
    };
    sdk: {
      input: CreateHealthCheckSourceCommandInput;
      output: CreateHealthCheckSourceCommandOutput;
    };
  };
}
