// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListPartnerAvailabilitySearchesCommandOutput> = createPaginator<
  InterconnectPaginationConfiguration,
  ListPartnerAvailabilitySearchesCommandInput,
  ListPartnerAvailabilitySearchesCommandOutput
>(InterconnectClient, ListPartnerAvailabilitySearchesCommand, "nextToken", "nextToken", "maxResults");
