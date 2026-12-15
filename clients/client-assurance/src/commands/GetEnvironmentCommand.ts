// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { GetEnvironmentInput, GetEnvironmentOutput } from "../models/models_0";
import { GetEnvironment$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link GetEnvironmentCommand}.
 */
export interface GetEnvironmentCommandInput extends GetEnvironmentInput {}
/**
 * @public
 *
 * The output of {@link GetEnvironmentCommand}.
 */
export interface GetEnvironmentCommandOutput extends GetEnvironmentOutput, __MetadataBearer {}

/**
 * <p>Retrieves a governance environment by ARN or domain. Provide exactly one of <code>environmentArn</code> or <code>domain</code>.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { AssuranceClient, GetEnvironmentCommand } from "@aws-sdk/client-assurance"; // ES Modules import
 * // const { AssuranceClient, GetEnvironmentCommand } = require("@aws-sdk/client-assurance"); // CommonJS import
 * // import type { AssuranceClientConfig } from "@aws-sdk/client-assurance";
 * const config = {}; // type is AssuranceClientConfig
 * const client = new AssuranceClient(config);
 * const input = { // GetEnvironmentInput
 *   lookup: { // EnvironmentLookup Union: only one key present
 *     environmentArn: "STRING_VALUE",
 *     domain: "STRING_VALUE",
 *   },
 * };
 * const command = new GetEnvironmentCommand(input);
 * const response = await client.send(command);
 * // { // GetEnvironmentOutput
 * //   environment: { // Environment
 * //     environmentId: "STRING_VALUE", // required
 * //     environmentName: "STRING_VALUE",
 * //     environmentArn: "STRING_VALUE", // required
 * //     description: "STRING_VALUE",
 * //     identityStore: { // IdentityStoreInfo
 * //       applicationArn: "STRING_VALUE",
 * //       instanceArn: "STRING_VALUE",
 * //       region: "STRING_VALUE",
 * //       identityCenterRole: "STRING_VALUE",
 * //     },
 * //     domainPrefix: "STRING_VALUE",
 * //     serviceRole: "STRING_VALUE",
 * //     operatorRole: "STRING_VALUE",
 * //     kmsKeyArn: "STRING_VALUE",
 * //     status: "CREATED", // required
 * //     regions: [ // RegionList
 * //       "STRING_VALUE",
 * //     ],
 * //     environmentScope: "ORGANIZATION" || "SINGLE_ACCOUNT",
 * //     organizationalUnitIds: [ // OrganizationalUnitIdList
 * //       "STRING_VALUE",
 * //     ],
 * //     evidenceLocation: "STRING_VALUE",
 * //     tags: [ // TagList
 * //       { // Tag
 * //         key: "STRING_VALUE", // required
 * //         value: "STRING_VALUE", // required
 * //       },
 * //     ],
 * //     createdAt: new Date("TIMESTAMP"),
 * //     updatedAt: new Date("TIMESTAMP"),
 * //   },
 * // };
 *
 * ```
 *
 * @param GetEnvironmentCommandInput - {@link GetEnvironmentCommandInput}
 * @returns {@link GetEnvironmentCommandOutput}
 * @see {@link GetEnvironmentCommandInput} for command's `input` shape.
 * @see {@link GetEnvironmentCommandOutput} for command's `response` shape.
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
 * @example Get a governance environment
 * ```javascript
 * // Retrieves the payments team's governance environment by ARN to review its PCI-DSS assessment configuration.
 * const input = {
 *   lookup: {
 *     environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111"
 *   }
 * };
 * const command = new GetEnvironmentCommand(input);
 * const response = await client.send(command);
 * /* response is
 * {
 *   environment: {
 *     createdAt: "2026-03-14T09:30:00Z",
 *     description: "Governance environment for the payments team's PCI-DSS assessment (Q1 scope).",
 *     environmentArn: "arn:aws:assurance:us-east-1:111122223333:environment/a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *     environmentId: "a1b2c3d4-5678-90ab-cdef-EXAMPLE11111",
 *     environmentName: "payments-governance",
 *     environmentScope: "SINGLE_ACCOUNT",
 *     status: "CREATED",
 *     updatedAt: "2026-03-14T10:15:00Z"
 *   }
 * }
 * *\/
 * ```
 *
 * @public
 */
export class GetEnvironmentCommand extends command<GetEnvironmentCommandInput, GetEnvironmentCommandOutput>(
  _ep0,
  _mw0,
  "GetEnvironment",
  GetEnvironment$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: GetEnvironmentInput;
      output: GetEnvironmentOutput;
    };
    sdk: {
      input: GetEnvironmentCommandInput;
      output: GetEnvironmentCommandOutput;
    };
  };
}
