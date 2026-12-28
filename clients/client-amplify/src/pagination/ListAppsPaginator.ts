// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmplifyClient } from "../AmplifyClient";
import { ListAppsCommand, ListAppsCommandInput, ListAppsCommandOutput } from "../commands/ListAppsCommand";
import type { AmplifyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApps: (
  config: AmplifyPaginationConfiguration,
  input: ListAppsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAppsCommandOutput, NonNullable<ListAppsCommandOutput["apps"]>[number]> = createPaginator<
  AmplifyPaginationConfiguration,
  ListAppsCommandInput,
  ListAppsCommandOutput,
  NonNullable<ListAppsCommandOutput["apps"]>[number]
>(AmplifyClient, ListAppsCommand, "nextToken", "nextToken", "maxResults", "apps");
