// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListApplicationsCommand,
  ListApplicationsCommandInput,
  ListApplicationsCommandOutput,
} from "../commands/ListApplicationsCommand";
import { OpenSearchClient } from "../OpenSearchClient";
import type { OpenSearchPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApplications: (
  config: OpenSearchPaginationConfiguration,
  input: ListApplicationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListApplicationsCommandOutput, NonNullable<ListApplicationsCommandOutput["ApplicationSummaries"]>[number]> = createPaginator<
  OpenSearchPaginationConfiguration,
  ListApplicationsCommandInput,
  ListApplicationsCommandOutput,
  NonNullable<ListApplicationsCommandOutput["ApplicationSummaries"]>[number]
>(OpenSearchClient, ListApplicationsCommand, "nextToken", "nextToken", "maxResults", "ApplicationSummaries");
