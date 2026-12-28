// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { APIGatewayClient } from "../APIGatewayClient";
import {
  GetDeploymentsCommand,
  GetDeploymentsCommandInput,
  GetDeploymentsCommandOutput,
} from "../commands/GetDeploymentsCommand";
import type { APIGatewayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetDeployments: (
  config: APIGatewayPaginationConfiguration,
  input: GetDeploymentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetDeploymentsCommandOutput, NonNullable<GetDeploymentsCommandOutput["items"]>[number]> = createPaginator<
  APIGatewayPaginationConfiguration,
  GetDeploymentsCommandInput,
  GetDeploymentsCommandOutput,
  NonNullable<GetDeploymentsCommandOutput["items"]>[number]
>(APIGatewayClient, GetDeploymentsCommand, "position", "position", "limit", "items");
