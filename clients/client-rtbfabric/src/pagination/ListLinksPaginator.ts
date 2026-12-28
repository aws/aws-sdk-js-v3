// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListLinksCommand, ListLinksCommandInput, ListLinksCommandOutput } from "../commands/ListLinksCommand";
import { RTBFabricClient } from "../RTBFabricClient";
import type { RTBFabricPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListLinks: (
  config: RTBFabricPaginationConfiguration,
  input: ListLinksCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListLinksCommandOutput, NonNullable<ListLinksCommandOutput["links"]>[number]> = createPaginator<
  RTBFabricPaginationConfiguration,
  ListLinksCommandInput,
  ListLinksCommandOutput,
  NonNullable<ListLinksCommandOutput["links"]>[number]
>(RTBFabricClient, ListLinksCommand, "nextToken", "nextToken", "maxResults", "links");
