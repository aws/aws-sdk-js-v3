// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AppFabricClient } from "../AppFabricClient";
import {
  ListAppAuthorizationsCommand,
  ListAppAuthorizationsCommandInput,
  ListAppAuthorizationsCommandOutput,
} from "../commands/ListAppAuthorizationsCommand";
import type { AppFabricPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAppAuthorizations: (
  config: AppFabricPaginationConfiguration,
  input: ListAppAuthorizationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAppAuthorizationsCommandOutput, NonNullable<ListAppAuthorizationsCommandOutput["appAuthorizationSummaryList"]>[number]> = createPaginator<
  AppFabricPaginationConfiguration,
  ListAppAuthorizationsCommandInput,
  ListAppAuthorizationsCommandOutput,
  NonNullable<ListAppAuthorizationsCommandOutput["appAuthorizationSummaryList"]>[number]
>(AppFabricClient, ListAppAuthorizationsCommand, "nextToken", "nextToken", "maxResults", "appAuthorizationSummaryList");
