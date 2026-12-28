// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { APIGatewayClient } from "../APIGatewayClient";
import {
  GetUsagePlansCommand,
  GetUsagePlansCommandInput,
  GetUsagePlansCommandOutput,
} from "../commands/GetUsagePlansCommand";
import type { APIGatewayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetUsagePlans: (
  config: APIGatewayPaginationConfiguration,
  input: GetUsagePlansCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetUsagePlansCommandOutput, NonNullable<GetUsagePlansCommandOutput["items"]>[number]> = createPaginator<
  APIGatewayPaginationConfiguration,
  GetUsagePlansCommandInput,
  GetUsagePlansCommandOutput,
  NonNullable<GetUsagePlansCommandOutput["items"]>[number]
>(APIGatewayClient, GetUsagePlansCommand, "position", "position", "limit", "items");
