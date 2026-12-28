// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeartifactClient } from "../CodeartifactClient";
import { ListDomainsCommand, ListDomainsCommandInput, ListDomainsCommandOutput } from "../commands/ListDomainsCommand";
import type { CodeartifactPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDomains: (
  config: CodeartifactPaginationConfiguration,
  input: ListDomainsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDomainsCommandOutput, NonNullable<ListDomainsCommandOutput["domains"]>[number]> = createPaginator<
  CodeartifactPaginationConfiguration,
  ListDomainsCommandInput,
  ListDomainsCommandOutput,
  NonNullable<ListDomainsCommandOutput["domains"]>[number]
>(CodeartifactClient, ListDomainsCommand, "nextToken", "nextToken", "maxResults", "domains");
