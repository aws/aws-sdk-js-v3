// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListIntegrationsCommand,
  ListIntegrationsCommandInput,
  ListIntegrationsCommandOutput,
} from "../commands/ListIntegrationsCommand";
import { ContinuumClient } from "../ContinuumClient";
import type { ContinuumPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIntegrations: (
  config: ContinuumPaginationConfiguration,
  input: ListIntegrationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIntegrationsCommandOutput, NonNullable<ListIntegrationsCommandOutput["items"]>[number]> = createPaginator<
  ContinuumPaginationConfiguration,
  ListIntegrationsCommandInput,
  ListIntegrationsCommandOutput,
  NonNullable<ListIntegrationsCommandOutput["items"]>[number]
>(ContinuumClient, ListIntegrationsCommand, "nextToken", "nextToken", "maxResults", "items");
