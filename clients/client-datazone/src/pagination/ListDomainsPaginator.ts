// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListDomainsCommand, ListDomainsCommandInput, ListDomainsCommandOutput } from "../commands/ListDomainsCommand";
import { DataZoneClient } from "../DataZoneClient";
import type { DataZonePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDomains: (
  config: DataZonePaginationConfiguration,
  input: ListDomainsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDomainsCommandOutput, NonNullable<ListDomainsCommandOutput["items"]>[number]> = createPaginator<
  DataZonePaginationConfiguration,
  ListDomainsCommandInput,
  ListDomainsCommandOutput,
  NonNullable<ListDomainsCommandOutput["items"]>[number]
>(DataZoneClient, ListDomainsCommand, "nextToken", "nextToken", "maxResults", "items");
