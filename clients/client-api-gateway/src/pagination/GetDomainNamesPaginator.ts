// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { APIGatewayClient } from "../APIGatewayClient";
import {
  GetDomainNamesCommand,
  GetDomainNamesCommandInput,
  GetDomainNamesCommandOutput,
} from "../commands/GetDomainNamesCommand";
import type { APIGatewayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetDomainNames: (
  config: APIGatewayPaginationConfiguration,
  input: GetDomainNamesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetDomainNamesCommandOutput, NonNullable<GetDomainNamesCommandOutput["items"]>[number]> = createPaginator<
  APIGatewayPaginationConfiguration,
  GetDomainNamesCommandInput,
  GetDomainNamesCommandOutput,
  NonNullable<GetDomainNamesCommandOutput["items"]>[number]
>(APIGatewayClient, GetDomainNamesCommand, "position", "position", "limit", "items");
