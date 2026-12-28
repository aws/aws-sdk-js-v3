// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListDomainsCommand, ListDomainsCommandInput, ListDomainsCommandOutput } from "../commands/ListDomainsCommand";
import { ControlCatalogClient } from "../ControlCatalogClient";
import type { ControlCatalogPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDomains: (
  config: ControlCatalogPaginationConfiguration,
  input: ListDomainsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDomainsCommandOutput, NonNullable<ListDomainsCommandOutput["Domains"]>[number]> = createPaginator<
  ControlCatalogPaginationConfiguration,
  ListDomainsCommandInput,
  ListDomainsCommandOutput,
  NonNullable<ListDomainsCommandOutput["Domains"]>[number]
>(ControlCatalogClient, ListDomainsCommand, "NextToken", "NextToken", "MaxResults", "Domains");
