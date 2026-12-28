// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListDomainsCommand, ListDomainsCommandInput, ListDomainsCommandOutput } from "../commands/ListDomainsCommand";
import { ConnectHealthClient } from "../ConnectHealthClient";
import type { ConnectHealthPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDomains: (
  config: ConnectHealthPaginationConfiguration,
  input: ListDomainsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDomainsCommandOutput, NonNullable<ListDomainsCommandOutput["domains"]>[number]> = createPaginator<
  ConnectHealthPaginationConfiguration,
  ListDomainsCommandInput,
  ListDomainsCommandOutput,
  NonNullable<ListDomainsCommandOutput["domains"]>[number]
>(ConnectHealthClient, ListDomainsCommand, "nextToken", "nextToken", "maxResults", "domains");
