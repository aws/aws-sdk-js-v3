// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw0, command } from "../commandBuilder";
import type { ListTablesRequest, ListTablesResponse } from "../models/models_0";
import { ListTables$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link ListTablesCommand}.
 */
export interface ListTablesCommandInput extends ListTablesRequest {}
/**
 * @public
 *
 * The output of {@link ListTablesCommand}.
 */
export interface ListTablesCommandOutput extends ListTablesResponse, __MetadataBearer {}

/**
 * List the tables in a database. If neither `SchemaPattern` nor `TablePattern` are specified, then all tables in the database are
 * returned. A token is returned to page through the table list. Depending on the authorization method, use one of the following
 * combinations of request parameters:
 *
 * - Secrets Manager - when connecting to a cluster, provide the `secret-arn` of a secret stored in Secrets Manager which has `username`
 *   and `password`. The specified secret contains credentials to connect to the `database` you specify. When you are connecting to a
 *   cluster, you also supply the database name, If you provide a cluster identifier (`dbClusterIdentifier`), it must match the cluster
 *   identifier stored in the secret. When you are connecting to a serverless workgroup, you also supply the database name.
 * - Temporary credentials - when connecting to your data warehouse, choose one of the following options:
 *
 *   - When connecting to a serverless workgroup, specify the workgroup name and database name. The database user name is derived from the
 *     IAM identity. For example, `arn:iam::123456789012:user:foo` has the database user name `IAM:foo`. Also, permission to call the
 *     `redshift-serverless:GetCredentials` operation is required.
 *   - When connecting to a cluster as an IAM identity, specify the cluster identifier and the database name. The database user name is
 *     derived from the IAM identity. For example, `arn:iam::123456789012:user:foo` has the database user name `IAM:foo`. Also, permission
 *     to call the `redshift:GetClusterCredentialsWithIAM` operation is required.
 *   - When connecting to a cluster as a database user, specify the cluster identifier, the database name, and the database user name.
 *     Also, permission to call the `redshift:GetClusterCredentials` operation is required.
 * - Express configuration - to look up schemas, tables, or columns in Amazon Redshift Serverless with express configuration, set
 *   `Database` to the database that contains them, and omit `ClusterIdentifier` and `WorkgroupName` or set `WorkgroupName` to
 *   `express-default`. Access uses your IAM identity. Also, permission to call the `redshift-serverless:GetCredentials` operation is
 *   required. `SecretArn` and `ConnectedDatabase` aren't supported.
 *
 * For more information about the Amazon Redshift Data API and CLI usage examples, see [Using the Amazon Redshift Data
 * API](https://docs.aws.amazon.com/redshift/latest/mgmt/data-api.html) in the *Amazon Redshift Management Guide*.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { RedshiftDataClient, ListTablesCommand } from "@aws-sdk/client-redshift-data"; // ES Modules import
 * // const { RedshiftDataClient, ListTablesCommand } = require("@aws-sdk/client-redshift-data"); // CommonJS import
 * // import type { RedshiftDataClientConfig } from "@aws-sdk/client-redshift-data";
 * const config = {}; // type is RedshiftDataClientConfig
 * const client = new RedshiftDataClient(config);
 * const input = { // ListTablesRequest
 *   ClusterIdentifier: "STRING_VALUE",
 *   SecretArn: "STRING_VALUE",
 *   DbUser: "STRING_VALUE",
 *   Database: "STRING_VALUE", // required
 *   ConnectedDatabase: "STRING_VALUE",
 *   SchemaPattern: "STRING_VALUE",
 *   TablePattern: "STRING_VALUE",
 *   NextToken: "STRING_VALUE",
 *   MaxResults: Number("int"),
 *   WorkgroupName: "STRING_VALUE",
 * };
 * const command = new ListTablesCommand(input);
 * const response = await client.send(command);
 * // { // ListTablesResponse
 * //   Tables: [ // TableList
 * //     { // TableMember
 * //       name: "STRING_VALUE",
 * //       type: "STRING_VALUE",
 * //       schema: "STRING_VALUE",
 * //     },
 * //   ],
 * //   NextToken: "STRING_VALUE",
 * // };
 *
 * ```
 *
 * @param ListTablesCommandInput - {@link ListTablesCommandInput}
 * @returns {@link ListTablesCommandOutput}
 * @see {@link ListTablesCommandInput} for command's `input` shape.
 * @see {@link ListTablesCommandOutput} for command's `response` shape.
 * @see {@link RedshiftDataClientResolvedConfig | config} for RedshiftDataClient's `config` shape.
 *
 * @throws {@link DatabaseConnectionException} (server fault)
 *
 * Connection to a database failed.
 *
 * @throws {@link InternalServerException} (server fault)
 *
 * The Amazon Redshift Data API operation failed due to invalid input.
 *
 * @throws {@link QueryTimeoutException} (client fault)
 *
 * The Amazon Redshift Data API operation failed due to timeout.
 *
 * @throws {@link ResourceNotFoundException} (client fault)
 *
 * The Amazon Redshift Data API operation failed due to a missing resource.
 *
 * @throws {@link ValidationException} (client fault)
 *
 * The Amazon Redshift Data API operation failed due to invalid input.
 *
 * @throws {@link RedshiftDataServiceException}
 *
 * Base exception class for all service exceptions from RedshiftData service.
 *
 * @public
 */
export class ListTablesCommand extends command<ListTablesCommandInput, ListTablesCommandOutput>(
  _ep0,
  _mw0,
  "ListTables",
  ListTables$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: ListTablesRequest;
      output: ListTablesResponse;
    };
    sdk: {
      input: ListTablesCommandInput;
      output: ListTablesCommandOutput;
    };
  };
}
