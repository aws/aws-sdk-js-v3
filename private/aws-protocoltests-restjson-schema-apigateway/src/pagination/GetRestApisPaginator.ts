// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { APIGatewayClient } from "../APIGatewayClient";
import { GetRestApisCommand, GetRestApisCommandInput, GetRestApisCommandOutput } from "../commands/GetRestApisCommand";
import type { APIGatewayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetRestApis: (
  config: APIGatewayPaginationConfiguration,
  input: GetRestApisCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetRestApisCommandOutput, NonNullable<GetRestApisCommandOutput["items"]>[number]> = createPaginator<
  APIGatewayPaginationConfiguration,
  GetRestApisCommandInput,
  GetRestApisCommandOutput,
  NonNullable<GetRestApisCommandOutput["items"]>[number]
>(APIGatewayClient, GetRestApisCommand, "position", "position", "limit", "items");
