// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AccountAccessClient } from "../AccountAccessClient";
import {
  ListApplicationsCommand,
  ListApplicationsCommandInput,
  ListApplicationsCommandOutput,
} from "../commands/ListApplicationsCommand";
import type { AccountAccessPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApplications: (
  config: AccountAccessPaginationConfiguration,
  input: ListApplicationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListApplicationsCommandOutput, NonNullable<ListApplicationsCommandOutput["applications"]>[number]> = createPaginator<
  AccountAccessPaginationConfiguration,
  ListApplicationsCommandInput,
  ListApplicationsCommandOutput,
  NonNullable<ListApplicationsCommandOutput["applications"]>[number]
>(AccountAccessClient, ListApplicationsCommand, "nextToken", "nextToken", "", "applications");
