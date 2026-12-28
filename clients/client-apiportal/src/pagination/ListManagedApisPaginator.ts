// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { APIPortalClient } from "../APIPortalClient";
import {
  ListManagedApisCommand,
  ListManagedApisCommandInput,
  ListManagedApisCommandOutput,
} from "../commands/ListManagedApisCommand";
import type { APIPortalPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListManagedApis: (
  config: APIPortalPaginationConfiguration,
  input: ListManagedApisCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListManagedApisCommandOutput, NonNullable<ListManagedApisCommandOutput["items"]>[number]> = createPaginator<
  APIPortalPaginationConfiguration,
  ListManagedApisCommandInput,
  ListManagedApisCommandOutput,
  NonNullable<ListManagedApisCommandOutput["items"]>[number]
>(APIPortalClient, ListManagedApisCommand, "nextToken", "nextToken", "maxResults", "items");
