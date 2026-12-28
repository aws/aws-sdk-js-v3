// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { APIGatewayClient } from "../APIGatewayClient";
import {
  GetUsagePlanKeysCommand,
  GetUsagePlanKeysCommandInput,
  GetUsagePlanKeysCommandOutput,
} from "../commands/GetUsagePlanKeysCommand";
import type { APIGatewayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetUsagePlanKeys: (
  config: APIGatewayPaginationConfiguration,
  input: GetUsagePlanKeysCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetUsagePlanKeysCommandOutput, NonNullable<GetUsagePlanKeysCommandOutput["items"]>[number]> = createPaginator<
  APIGatewayPaginationConfiguration,
  GetUsagePlanKeysCommandInput,
  GetUsagePlanKeysCommandOutput,
  NonNullable<GetUsagePlanKeysCommandOutput["items"]>[number]
>(APIGatewayClient, GetUsagePlanKeysCommand, "position", "position", "limit", "items");
