// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { APIGatewayClient } from "../APIGatewayClient";
import { GetUsageCommand, GetUsageCommandInput, GetUsageCommandOutput } from "../commands/GetUsageCommand";
import type { APIGatewayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetUsage: (
  config: APIGatewayPaginationConfiguration,
  input: GetUsageCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetUsageCommandOutput, [string, Exclude<NonNullable<GetUsageCommandOutput["items"]>[string], undefined>]> = createPaginator<
  APIGatewayPaginationConfiguration,
  GetUsageCommandInput,
  GetUsageCommandOutput,
  [string, Exclude<NonNullable<GetUsageCommandOutput["items"]>[string], undefined>]
>(APIGatewayClient, GetUsageCommand, "position", "position", "limit", "items");
