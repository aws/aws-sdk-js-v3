// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateDistributionTenantRequest, CreateDistributionTenantResult } from "../models/models_0";
import { CreateDistributionTenant$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateDistributionTenantCommand}.
 */
export interface CreateDistributionTenantCommandInput extends CreateDistributionTenantRequest {}
/**
 * @public
 *
 * The output of {@link CreateDistributionTenantCommand}.
 */
export interface CreateDistributionTenantCommandOutput extends CreateDistributionTenantResult, __MetadataBearer {}

/**
 * Creates a distribution tenant.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { CloudFrontClient, CreateDistributionTenantCommand } from "@aws-sdk/client-cloudfront"; // ES Modules import
 * // const { CloudFrontClient, CreateDistributionTenantCommand } = require("@aws-sdk/client-cloudfront"); // CommonJS import
 * // import type { CloudFrontClientConfig } from "@aws-sdk/client-cloudfront";
 * const config = {}; // type is CloudFrontClientConfig
 * const client = new CloudFrontClient(config);
 * const input = { // CreateDistributionTenantRequest
 *   DistributionId: "STRING_VALUE", // required
 *   Name: "STRING_VALUE", // required
 *   Domains: [ // DomainList // required
 *     { // DomainItem
 *       Domain: "STRING_VALUE", // required
 *       ServeOn: "any" || "anycast-ip-list-only",
 *     },
 *   ],
 *   Tags: { // Tags
 *     Items: [ // TagList
 *       { // Tag
 *         Key: "STRING_VALUE", // required
 *         Value: "STRING_VALUE",
 *       },
 *     ],
 *   },
 *   Customizations: { // Customizations
 *     WebAcl: { // WebAclCustomization
 *       Action: "override" || "disable", // required
 *       Arn: "STRING_VALUE",
 *     },
 *     Certificate: { // Certificate
 *       Arn: "STRING_VALUE", // required
 *     },
 *     GeoRestrictions: { // GeoRestrictionCustomization
 *       RestrictionType: "blacklist" || "whitelist" || "none", // required
 *       Locations: [ // LocationList
 *         "STRING_VALUE",
 *       ],
 *     },
 *   },
 *   Parameters: [ // Parameters
 *     { // Parameter
 *       Name: "STRING_VALUE", // required
 *       Value: "STRING_VALUE", // required
 *     },
 *   ],
 *   ConnectionGroupId: "STRING_VALUE",
 *   ManagedCertificateRequest: { // ManagedCertificateRequest
 *     ValidationTokenHost: "cloudfront" || "self-hosted", // required
 *     PrimaryDomainName: "STRING_VALUE",
 *     CertificateTransparencyLoggingPreference: "enabled" || "disabled",
 *   },
 *   Enabled: true || false,
 *   OnDomainTakeover: "allow" || "reject",
 * };
 * const command = new CreateDistributionTenantCommand(input);
 * const response = await client.send(command);
 * // { // CreateDistributionTenantResult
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
 * @param CreateDistributionTenantCommandInput - {@link CreateDistributionTenantCommandInput}
 * @returns {@link CreateDistributionTenantCommandOutput}
 * @see {@link CreateDistributionTenantCommandInput} for command's `input` shape.
 * @see {@link CreateDistributionTenantCommandOutput} for command's `response` shape.
 * @see {@link CloudFrontClientResolvedConfig | config} for CloudFrontClient's `config` shape.
 *
 * @throws {@link AccessDenied} (client fault)
 *
 * Access denied.
 *
 * @throws {@link CNAMEAlreadyExists} (client fault)
 *
 * The CNAME specified is already defined for CloudFront.
 *
 * @throws {@link EntityAlreadyExists} (client fault)
 *
 * The entity already exists. You must provide a unique entity.
 *
 * @throws {@link EntityLimitExceeded} (client fault)
 *
 * The entity limit has been exceeded.
 *
 * @throws {@link EntityNotFound} (client fault)
 *
 * The entity was not found.
 *
 * @throws {@link InvalidArgument} (client fault)
 *
 * An argument is invalid.
 *
 * @throws {@link InvalidAssociation} (client fault)
 *
 * The specified CloudFront resource can't be associated.
 *
 * @throws {@link InvalidTagging} (client fault)
 *
 * The tagging specified is not valid.
 *
 * @throws {@link CloudFrontServiceException}
 *
 * Base exception class for all service exceptions from CloudFront service.
 *
 * @public
 */
export class CreateDistributionTenantCommand extends command<CreateDistributionTenantCommandInput, CreateDistributionTenantCommandOutput>(
  _ep0,
  _mw0,
  "CreateDistributionTenant",
  CreateDistributionTenant$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateDistributionTenantRequest;
      output: CreateDistributionTenantResult;
    };
    sdk: {
      input: CreateDistributionTenantCommandInput;
      output: CreateDistributionTenantCommandOutput;
    };
  };
}
