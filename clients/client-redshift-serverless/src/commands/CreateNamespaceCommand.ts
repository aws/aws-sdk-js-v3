// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { CreateNamespaceRequest, CreateNamespaceResponse } from "../models/models_0";
import { CreateNamespace$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link CreateNamespaceCommand}.
 */
export interface CreateNamespaceCommandInput extends CreateNamespaceRequest {}
/**
 * @public
 *
 * The output of {@link CreateNamespaceCommand}.
 */
export interface CreateNamespaceCommandOutput extends CreateNamespaceResponse, __MetadataBearer {}

/**
 * <p>Creates a namespace in Amazon Redshift Serverless.</p>
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RedshiftServerlessClient, CreateNamespaceCommand } from "@aws-sdk/client-redshift-serverless"; // ES Modules import
 * // const { RedshiftServerlessClient, CreateNamespaceCommand } = require("@aws-sdk/client-redshift-serverless"); // CommonJS import
 * // import type { RedshiftServerlessClientConfig } from "@aws-sdk/client-redshift-serverless";
 * const config = {}; // type is RedshiftServerlessClientConfig
 * const client = new RedshiftServerlessClient(config);
 * const input = { // CreateNamespaceRequest
 *   namespaceName: "STRING_VALUE", // required
 *   adminUsername: "STRING_VALUE",
 *   adminUserPassword: "STRING_VALUE",
 *   dbName: "STRING_VALUE",
 *   kmsKeyId: "STRING_VALUE",
 *   defaultIamRoleArn: "STRING_VALUE",
 *   iamRoles: [ // IamRoleArnList
 *     "STRING_VALUE",
 *   ],
 *   logExports: [ // LogExportList
 *     "STRING_VALUE",
 *   ],
 *   tags: [ // TagList
 *     { // Tag
 *       key: "STRING_VALUE", // required
 *       value: "STRING_VALUE", // required
 *     },
 *   ],
 *   manageAdminPassword: true || false,
 *   adminPasswordSecretKmsKeyId: "STRING_VALUE",
 *   redshiftIdcApplicationArn: "STRING_VALUE",
 *   identityConfiguration: { // IdentityConfiguration
 *     identityFederation: { // IdentityFederationSetting
 *       mode: "STRING_VALUE",
 *       inherited: true || false,
 *     },
 *     systemRolesFederation: { // SystemRolesFederationSetting
 *       roles: [ // SystemRoleNameList
 *         "STRING_VALUE",
 *       ],
 *       inherited: true || false,
 *     },
 *   },
 * };
 * const command = new CreateNamespaceCommand(input);
 * const response = await client.send(command);
 * // { // CreateNamespaceResponse
 * //   namespace: { // Namespace
 * //     namespaceArn: "STRING_VALUE",
 * //     namespaceId: "STRING_VALUE",
 * //     namespaceName: "STRING_VALUE",
 * //     adminUsername: "STRING_VALUE",
 * //     dbName: "STRING_VALUE",
 * //     kmsKeyId: "STRING_VALUE",
 * //     defaultIamRoleArn: "STRING_VALUE",
 * //     iamRoles: [ // IamRoleArnList
 * //       "STRING_VALUE",
 * //     ],
 * //     logExports: [ // LogExportList
 * //       "STRING_VALUE",
 * //     ],
 * //     status: "STRING_VALUE",
 * //     creationDate: new Date("TIMESTAMP"),
 * //     adminPasswordSecretArn: "STRING_VALUE",
 * //     adminPasswordSecretKmsKeyId: "STRING_VALUE",
 * //     lakehouseRegistrationStatus: "STRING_VALUE",
 * //     catalogArn: "STRING_VALUE",
 * //     s3TablePublishStatus: { // S3TablePublishStatus
 * //       s3Tables: [ // S3TableNameList
 * //         "STRING_VALUE",
 * //       ],
 * //       s3TableNamespace: "STRING_VALUE",
 * //       s3TableGranularity: "STRING_VALUE",
 * //       enabledAll: true || false,
 * //       lastIngestionTimes: { // S3TableLastIngestionTimeMap
 * //         "<keys>": "STRING_VALUE",
 * //       },
 * //     },
 * //     identityConfiguration: { // IdentityConfiguration
 * //       identityFederation: { // IdentityFederationSetting
 * //         mode: "STRING_VALUE",
 * //         inherited: true || false,
 * //       },
 * //       systemRolesFederation: { // SystemRolesFederationSetting
 * //         roles: [ // SystemRoleNameList
 * //           "STRING_VALUE",
 * //         ],
 * //         inherited: true || false,
 * //       },
 * //     },
 * //   },
 * // };
 *
 * ```
 *
 * @param CreateNamespaceCommandInput - {@link CreateNamespaceCommandInput}
 * @returns {@link CreateNamespaceCommandOutput}
 * @see {@link CreateNamespaceCommandInput} for command's `input` shape.
 * @see {@link CreateNamespaceCommandOutput} for command's `response` shape.
 * @see {@link RedshiftServerlessClientResolvedConfig | config} for RedshiftServerlessClient's `config` shape.
 *
 * @throws {@link ConflictException} (client fault)
 *  <p>The submitted action has conflicts.</p>
 *
 * @throws {@link InternalServerException} (server fault)
 *  <p>The request processing has failed because of an unknown error, exception or failure.</p>
 *
 * @throws {@link TooManyTagsException} (client fault)
 *  <p>The request exceeded the number of tags allowed for a resource.</p>
 *
 * @throws {@link ValidationException} (client fault)
 *  <p>The input failed to satisfy the constraints specified by an Amazon Web Services service.</p>
 *
 * @throws {@link RedshiftServerlessServiceException}
 * <p>Base exception class for all service exceptions from RedshiftServerless service.</p>
 *
 *
 * @public
 */
export class CreateNamespaceCommand extends command<CreateNamespaceCommandInput, CreateNamespaceCommandOutput>(
  _ep0,
  _mw0,
  "CreateNamespace",
  CreateNamespace$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: CreateNamespaceRequest;
      output: CreateNamespaceResponse;
    };
    sdk: {
      input: CreateNamespaceCommandInput;
      output: CreateNamespaceCommandOutput;
    };
  };
}
