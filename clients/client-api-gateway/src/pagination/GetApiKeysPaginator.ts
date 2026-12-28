// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { APIGatewayClient } from "../APIGatewayClient";
import { GetApiKeysCommand, GetApiKeysCommandInput, GetApiKeysCommandOutput } from "../commands/GetApiKeysCommand";
import type { APIGatewayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetApiKeys: (
  config: APIGatewayPaginationConfiguration,
  input: GetApiKeysCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetApiKeysCommandOutput, NonNullable<GetApiKeysCommandOutput["items"]>[number]> = createPaginator<
  APIGatewayPaginationConfiguration,
  GetApiKeysCommandInput,
  GetApiKeysCommandOutput,
  NonNullable<GetApiKeysCommandOutput["items"]>[number]
>(APIGatewayClient, GetApiKeysCommand, "position", "position", "limit", "items");
