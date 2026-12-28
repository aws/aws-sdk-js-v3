// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListApplicationsCommand,
  ListApplicationsCommandInput,
  ListApplicationsCommandOutput,
} from "../commands/ListApplicationsCommand";
import { M2Client } from "../M2Client";
import type { M2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApplications: (
  config: M2PaginationConfiguration,
  input: ListApplicationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListApplicationsCommandOutput, NonNullable<ListApplicationsCommandOutput["applications"]>[number]> = createPaginator<
  M2PaginationConfiguration,
  ListApplicationsCommandInput,
  ListApplicationsCommandOutput,
  NonNullable<ListApplicationsCommandOutput["applications"]>[number]
>(M2Client, ListApplicationsCommand, "nextToken", "nextToken", "maxResults", "applications");
