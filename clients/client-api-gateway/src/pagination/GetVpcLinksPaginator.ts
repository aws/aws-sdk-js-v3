// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { APIGatewayClient } from "../APIGatewayClient";
import { GetVpcLinksCommand, GetVpcLinksCommandInput, GetVpcLinksCommandOutput } from "../commands/GetVpcLinksCommand";
import type { APIGatewayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetVpcLinks: (
  config: APIGatewayPaginationConfiguration,
  input: GetVpcLinksCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetVpcLinksCommandOutput, NonNullable<GetVpcLinksCommandOutput["items"]>[number]> = createPaginator<
  APIGatewayPaginationConfiguration,
  GetVpcLinksCommandInput,
  GetVpcLinksCommandOutput,
  NonNullable<GetVpcLinksCommandOutput["items"]>[number]
>(APIGatewayClient, GetVpcLinksCommand, "position", "position", "limit", "items");
