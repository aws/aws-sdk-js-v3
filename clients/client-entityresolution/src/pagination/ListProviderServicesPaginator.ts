// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProviderServicesCommand,
  ListProviderServicesCommandInput,
  ListProviderServicesCommandOutput,
} from "../commands/ListProviderServicesCommand";
import { EntityResolutionClient } from "../EntityResolutionClient";
import type { EntityResolutionPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProviderServices: (
  config: EntityResolutionPaginationConfiguration,
  input: ListProviderServicesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProviderServicesCommandOutput, NonNullable<ListProviderServicesCommandOutput["providerServiceSummaries"]>[number]> = createPaginator<
  EntityResolutionPaginationConfiguration,
  ListProviderServicesCommandInput,
  ListProviderServicesCommandOutput,
  NonNullable<ListProviderServicesCommandOutput["providerServiceSummaries"]>[number]
>(EntityResolutionClient, ListProviderServicesCommand, "nextToken", "nextToken", "maxResults", "providerServiceSummaries");
