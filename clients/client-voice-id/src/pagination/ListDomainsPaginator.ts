// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListDomainsCommand, ListDomainsCommandInput, ListDomainsCommandOutput } from "../commands/ListDomainsCommand";
import { VoiceIDClient } from "../VoiceIDClient";
import type { VoiceIDPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDomains: (
  config: VoiceIDPaginationConfiguration,
  input: ListDomainsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDomainsCommandOutput, NonNullable<ListDomainsCommandOutput["DomainSummaries"]>[number]> = createPaginator<
  VoiceIDPaginationConfiguration,
  ListDomainsCommandInput,
  ListDomainsCommandOutput,
  NonNullable<ListDomainsCommandOutput["DomainSummaries"]>[number]
>(VoiceIDClient, ListDomainsCommand, "NextToken", "NextToken", "MaxResults", "DomainSummaries");
