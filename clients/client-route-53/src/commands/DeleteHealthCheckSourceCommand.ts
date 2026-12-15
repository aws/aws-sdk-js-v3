// smithy-typescript generated code
import type { MetadataBearer as __MetadataBearer } from "@smithy/types";

import { _ep0, _mw2, command } from "../commandBuilder";
import type { DeleteHealthCheckSourceRequest, DeleteHealthCheckSourceResponse } from "../models/models_0";
import { DeleteHealthCheckSource$ } from "../schemas/schemas_0";

/**
 * @public
 */
export type { __MetadataBearer };
/**
 * @public
 *
 * The input for {@link DeleteHealthCheckSourceCommand}.
 */
export interface DeleteHealthCheckSourceCommandInput extends DeleteHealthCheckSourceRequest {}
/**
 * @public
 *
 * The output of {@link DeleteHealthCheckSourceCommand}.
 */
export interface DeleteHealthCheckSourceCommandOutput extends DeleteHealthCheckSourceResponse, __MetadataBearer {}

/**
 * Deletes a health check source. Before you delete a health check source, delete or update any health checks that reference it.
 * Otherwise, the request fails with `InvalidInput`. The request also fails with `InvalidInput` if the status of the health check source
 * is `CREATE_PENDING` or `CREATE_IN_PROGRESS`. Wait until the status is `CREATE_COMPLETED` or `CREATE_FAILED`, and then try again.
 *
 * Route 53 deletes a health check source asynchronously, and the initial `HealthCheckSourceStatus` is `DELETE_PENDING`. Call
 * `GetHealthCheckSource` to track progress. After the deletion completes, `GetHealthCheckSource` returns `NoSuchHealthCheckSource` and
 * the health check source no longer appears in the results of `ListHealthCheckSources`. If you delete a health check source that is
 * already deleted, the request fails with `NoSuchHealthCheckSource`.
 *
 * To use this operation, you must have the `route53:DeleteHealthCheckSource` permission. You must also have permission to create a
 * service-linked role.
 *
 * @example
 * Use a bare-bones client and the command you need to make an API call.
 * ```javascript
 * import { Route53Client, DeleteHealthCheckSourceCommand } from "@aws-sdk/client-route-53"; // ES Modules import
 * // const { Route53Client, DeleteHealthCheckSourceCommand } = require("@aws-sdk/client-route-53"); // CommonJS import
 * // import type { Route53ClientConfig } from "@aws-sdk/client-route-53";
 * const config = {}; // type is Route53ClientConfig
 * const client = new Route53Client(config);
 * const input = { // DeleteHealthCheckSourceRequest
 *   HealthCheckSourceId: "STRING_VALUE", // required
 * };
 * const command = new DeleteHealthCheckSourceCommand(input);
 * const response = await client.send(command);
 * // { // DeleteHealthCheckSourceResponse
 * //   HealthCheckSourceId: "STRING_VALUE", // required
 * //   HealthCheckSourceStatus: "CREATE_PENDING" || "CREATE_IN_PROGRESS" || "CREATE_COMPLETED" || "CREATE_FAILED" || "DELETE_PENDING" || "DELETE_IN_PROGRESS" || "DELETE_COMPLETED" || "DELETE_FAILED", // required
 * // };
 *
 * ```
 *
 * @param DeleteHealthCheckSourceCommandInput - {@link DeleteHealthCheckSourceCommandInput}
 * @returns {@link DeleteHealthCheckSourceCommandOutput}
 * @see {@link DeleteHealthCheckSourceCommandInput} for command's `input` shape.
 * @see {@link DeleteHealthCheckSourceCommandOutput} for command's `response` shape.
 * @see {@link Route53ClientResolvedConfig | config} for Route53Client's `config` shape.
 *
 * @throws {@link InvalidInput} (client fault)
 *
 * The input is not valid.
 *
 * @throws {@link NoSuchHealthCheckSource} (client fault)
 *
 * No health check source exists with the specified ID. Verify that the ID is correct and that the health check source hasn't been
 * deleted.
 *
 * @throws {@link PriorRequestNotComplete} (client fault)
 *
 * If Amazon Route 53 can't process a request before the next request arrives, it will reject subsequent requests for the same hosted zone
 * and return an `HTTP 400 error` (`Bad request`). If Route 53 returns this error repeatedly for the same request, we recommend that you
 * wait, in intervals of increasing duration, before you try the request again.
 *
 * @throws {@link Route53ServiceException}
 *
 * Base exception class for all service exceptions from Route53 service.
 *
 * @public
 */
export class DeleteHealthCheckSourceCommand extends command<DeleteHealthCheckSourceCommandInput, DeleteHealthCheckSourceCommandOutput>(
  _ep0,
  _mw2,
  "DeleteHealthCheckSource",
  DeleteHealthCheckSource$
) {
  /** @internal type navigation helper, not in runtime. */
  protected declare static __types: {
    api: {
      input: DeleteHealthCheckSourceRequest;
      output: DeleteHealthCheckSourceResponse;
    };
    sdk: {
      input: DeleteHealthCheckSourceCommandInput;
      output: DeleteHealthCheckSourceCommandOutput;
    };
  };
}
