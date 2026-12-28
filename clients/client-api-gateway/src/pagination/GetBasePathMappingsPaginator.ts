// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { APIGatewayClient } from "../APIGatewayClient";
import {
  GetBasePathMappingsCommand,
  GetBasePathMappingsCommandInput,
  GetBasePathMappingsCommandOutput,
} from "../commands/GetBasePathMappingsCommand";
import type { APIGatewayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetBasePathMappings: (
  config: APIGatewayPaginationConfiguration,
  input: GetBasePathMappingsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetBasePathMappingsCommandOutput, NonNullable<GetBasePathMappingsCommandOutput["items"]>[number]> = createPaginator<
  APIGatewayPaginationConfiguration,
  GetBasePathMappingsCommandInput,
  GetBasePathMappingsCommandOutput,
  NonNullable<GetBasePathMappingsCommandOutput["items"]>[number]
>(APIGatewayClient, GetBasePathMappingsCommand, "position", "position", "limit", "items");
