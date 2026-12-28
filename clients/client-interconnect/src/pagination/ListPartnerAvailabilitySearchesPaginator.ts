// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPartnerAvailabilitySearchesCommand,
  ListPartnerAvailabilitySearchesCommandInput,
  ListPartnerAvailabilitySearchesCommandOutput,
} from "../commands/ListPartnerAvailabilitySearchesCommand";
import { InterconnectClient } from "../InterconnectClient";
import type { InterconnectPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPartnerAvailabilitySearches: (
  config: InterconnectPaginationConfiguration,
  input: ListPartnerAvailabilitySearchesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPartnerAvailabilitySearchesCommandOutput, NonNullable<ListPartnerAvailabilitySearchesCommandOutput["items"]>[number]> = createPaginator<
  InterconnectPaginationConfiguration,
  ListPartnerAvailabilitySearchesCommandInput,
  ListPartnerAvailabilitySearchesCommandOutput,
  NonNullable<ListPartnerAvailabilitySearchesCommandOutput["items"]>[number]
>(InterconnectClient, ListPartnerAvailabilitySearchesCommand, "nextToken", "nextToken", "maxResults", "items");
