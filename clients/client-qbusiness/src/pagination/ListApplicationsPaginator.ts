// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListApplicationsCommand,
  ListApplicationsCommandInput,
  ListApplicationsCommandOutput,
} from "../commands/ListApplicationsCommand";
import { QBusinessClient } from "../QBusinessClient";
import type { QBusinessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApplications: (
  config: QBusinessPaginationConfiguration,
  input: ListApplicationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListApplicationsCommandOutput, NonNullable<ListApplicationsCommandOutput["applications"]>[number]> = createPaginator<
  QBusinessPaginationConfiguration,
  ListApplicationsCommandInput,
  ListApplicationsCommandOutput,
  NonNullable<ListApplicationsCommandOutput["applications"]>[number]
>(QBusinessClient, ListApplicationsCommand, "nextToken", "nextToken", "maxResults", "applications");
