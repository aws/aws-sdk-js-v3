// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { APIGatewayClient } from "../APIGatewayClient";
import {
  GetResourcesCommand,
  GetResourcesCommandInput,
  GetResourcesCommandOutput,
} from "../commands/GetResourcesCommand";
import type { APIGatewayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetResources: (
  config: APIGatewayPaginationConfiguration,
  input: GetResourcesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetResourcesCommandOutput, NonNullable<GetResourcesCommandOutput["items"]>[number]> = createPaginator<
  APIGatewayPaginationConfiguration,
  GetResourcesCommandInput,
  GetResourcesCommandOutput,
  NonNullable<GetResourcesCommandOutput["items"]>[number]
>(APIGatewayClient, GetResourcesCommand, "position", "position", "limit", "items");
