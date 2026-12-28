// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAccessControlApplicationsCommand,
  ListAccessControlApplicationsCommandInput,
  ListAccessControlApplicationsCommandOutput,
} from "../commands/ListAccessControlApplicationsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccessControlApplications: (
  config: QuickSightPaginationConfiguration,
  input: ListAccessControlApplicationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccessControlApplicationsCommandOutput, NonNullable<ListAccessControlApplicationsCommandOutput["AccessControlApplications"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListAccessControlApplicationsCommandInput,
  ListAccessControlApplicationsCommandOutput,
  NonNullable<ListAccessControlApplicationsCommandOutput["AccessControlApplications"]>[number]
>(QuickSightClient, ListAccessControlApplicationsCommand, "NextToken", "NextToken", "MaxResults", "AccessControlApplications");
