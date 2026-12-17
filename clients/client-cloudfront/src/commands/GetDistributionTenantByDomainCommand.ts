// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetDistributionTenantByDomainRequest, GetDistributionTenantByDomainResult } from "../models/models_0";
import { GetDistributionTenantByDomain$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetDistributionTenantByDomainCommand}.
 */
export interface GetDistributionTenantByDomainCommandInput extends GetDistributionTenantByDomainRequest {}
/**
 * @public
 *
 * The output of {@link GetDistributionTenantByDomainCommand}.
 */
export interface GetDistributionTenantByDomainCommandOutput extends GetDistributionTenantByDomainResult, __MetadataBearer {}

/**
 * Gets information about a distribution tenant by the associated domain.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudFrontClient, GetDistributionTenantByDomainCommand } from "@aws-sdk/client-cloudfront"; // ES Modules import
 * // const { CloudFrontClient, GetDistributionTenantByDomainCommand } = require("@aws-sdk/client-cloudfront"); // CommonJS import
 * // import type { CloudFrontClientConfig } from "@aws-sdk/client-cloudfront";
 * const config = {}; // type is CloudFrontClientConfig
 * const client = new CloudFrontClient(config);
 * const input = { // GetDistributionTenantByDomainRequest
 *   Domain: "STRING_VALUE", // required
 * };
 * const command = new GetDistributionTenantByDomainCommand(input);
 * const response = await client.send(command);
 * // { // GetDistributionTenantByDomainResult
 * //   DistributionTenant: { // DistributionTenant
 * //     Id: "STRING_VALUE",
 * //     DistributionId: "STRING_VALUE",
 * //     Name: "STRING_VALUE",
 * //     Arn: "STRING_VALUE",
 * //     Domains: [ // DomainResultList
 * //       { // DomainResult
 * //         Domain: "STRING_VALUE", // required
 * //         Status: "active" || "inactive",
 * //         StatusReasonCode: "domain-control-not-established" || "http-only-no-covering-certificate" || "http-only-expired-tenant-certificate" || "http-only-expired-distribution-certificate" || "https-distribution-certificate" || "https-tenant-certificate" || "not-evaluated",
 * //         StatusReason: "STRING_VALUE",
 * //         ServeOn: "any" || "anycast-ip-list-only",
 * //       },
 * //     ],
 * //     Tags: { // Tags
 * //       Items: [ // TagList
 * //         { // Tag
 * //           Key: "STRING_VALUE", // required
 * //           Value: "STRING_VALUE",
 * //         },
 * //       ],
 * //     },
 * //     Customizations: { // Customizations
 * //       WebAcl: { // WebAclCustomization
 * //         Action: "override" || "disable", // required
 * //         Arn: "STRING_VALUE",
 * //       },
 * //       Certificate: { // Certificate
 * //         Arn: "STRING_VALUE", // required
 * //       },
 * //       GeoRestrictions: { // GeoRestrictionCustomization
 * //         RestrictionType: "blacklist" || "whitelist" || "none", // required
 * //         Locations: [ // LocationList
 * //           "STRING_VALUE",
 * //         ],
 * //       },
 * //     },
 * //     Parameters: [ // Parameters
 * //       { // Parameter
 * //         Name: "STRING_VALUE", // required
 * //         Value: "STRING_VALUE", // required
 * //       },
 * //     ],
 * //     ConnectionGroupId: "STRING_VALUE",
 * //     CreatedTime: new Date("TIMESTAMP"),
 * //     LastModifiedTime: new Date("TIMESTAMP"),
 * //     Enabled: true || false,
 * //     Status: "STRING_VALUE",
 * //   },
 * //   ETag: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param GetDistributionTenantByDomainCommandInput - {@link GetDistributionTenantByDomainCommandInput}
 * @returns {@link GetDistributionTenantByDomainCommandOutput}
 * @see {@link GetDistributionTenantByDomainCommandInput} for command's `input` shape.
 * @see {@link GetDistributionTenantByDomainCommandOutput} for command's `response` shape.
 * @see {@link CloudFrontClientResolvedConfig | config} for CloudFrontClient's `config` shape.
 *
 * @throws {@link AccessDenied} (client fault)
 *
 * Access denied.
 *
 * @throws {@link EntityNotFound} (client fault)
 *
 * The entity was not found.
 *
 * @throws {@link CloudFrontServiceException}
 *
 * Base exception class for all service exceptions from CloudFront service.
 *
 * @public
 */
export class GetDistributionTenantByDomainCommand extends command<GetDistributionTenantByDomainCommandInput, GetDistributionTenantByDomainCommandOutput>(
  _ep0,
  _mw0,
  "GetDistributionTenantByDomain",
  GetDistributionTenantByDomain$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetDistributionTenantByDomainRequest;
      output: GetDistributionTenantByDomainResult;
    };
    sdk: {
      input: GetDistributionTenantByDomainCommandInput;
      output: GetDistributionTenantByDomainCommandOutput;
    };
  };
}
