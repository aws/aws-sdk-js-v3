// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { B2biClient } from "../B2biClient";
import {
  ListCapabilitiesCommand,
  ListCapabilitiesCommandInput,
  ListCapabilitiesCommandOutput,
} from "../commands/ListCapabilitiesCommand";
import type { B2biPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCapabilities: (
  config: B2biPaginationConfiguration,
  input: ListCapabilitiesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCapabilitiesCommandOutput, NonNullable<ListCapabilitiesCommandOutput["capabilities"]>[number]> = createPaginator<
  B2biPaginationConfiguration,
  ListCapabilitiesCommandInput,
  ListCapabilitiesCommandOutput,
  NonNullable<ListCapabilitiesCommandOutput["capabilities"]>[number]
>(B2biClient, ListCapabilitiesCommand, "nextToken", "nextToken", "maxResults", "capabilities");
