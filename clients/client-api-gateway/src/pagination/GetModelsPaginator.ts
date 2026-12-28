// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { APIGatewayClient } from "../APIGatewayClient";
import { GetModelsCommand, GetModelsCommandInput, GetModelsCommandOutput } from "../commands/GetModelsCommand";
import type { APIGatewayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetModels: (
  config: APIGatewayPaginationConfiguration,
  input: GetModelsCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetModelsCommandOutput, NonNullable<GetModelsCommandOutput["items"]>[number]> = createPaginator<
  APIGatewayPaginationConfiguration,
  GetModelsCommandInput,
  GetModelsCommandOutput,
  NonNullable<GetModelsCommandOutput["items"]>[number]
>(APIGatewayClient, GetModelsCommand, "position", "position", "limit", "items");
