// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { APIPortalClient } from "../APIPortalClient";
import {
  ListManagedApiEventsCommand,
  ListManagedApiEventsCommandInput,
  ListManagedApiEventsCommandOutput,
} from "../commands/ListManagedApiEventsCommand";
import type { APIPortalPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListManagedApiEvents: (
  config: APIPortalPaginationConfiguration,
  input: ListManagedApiEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListManagedApiEventsCommandOutput, NonNullable<ListManagedApiEventsCommandOutput["items"]>[number]> = createPaginator<
  APIPortalPaginationConfiguration,
  ListManagedApiEventsCommandInput,
  ListManagedApiEventsCommandOutput,
  NonNullable<ListManagedApiEventsCommandOutput["items"]>[number]
>(APIPortalClient, ListManagedApiEventsCommand, "nextToken", "nextToken", "maxResults", "items");
