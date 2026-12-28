// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudWatchOmniClient } from "../CloudWatchOmniClient";
import {
  ListIntegrationsCommand,
  ListIntegrationsCommandInput,
  ListIntegrationsCommandOutput,
} from "../commands/ListIntegrationsCommand";
import type { CloudWatchOmniPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIntegrations: (
  config: CloudWatchOmniPaginationConfiguration,
  input: ListIntegrationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIntegrationsCommandOutput, NonNullable<ListIntegrationsCommandOutput["items"]>[number]> = createPaginator<
  CloudWatchOmniPaginationConfiguration,
  ListIntegrationsCommandInput,
  ListIntegrationsCommandOutput,
  NonNullable<ListIntegrationsCommandOutput["items"]>[number]
>(CloudWatchOmniClient, ListIntegrationsCommand, "nextToken", "nextToken", "maxResults", "items");
