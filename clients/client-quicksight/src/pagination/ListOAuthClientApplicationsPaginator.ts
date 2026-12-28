// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListOAuthClientApplicationsCommand,
  ListOAuthClientApplicationsCommandInput,
  ListOAuthClientApplicationsCommandOutput,
} from "../commands/ListOAuthClientApplicationsCommand";
import { QuickSightClient } from "../QuickSightClient";
import type { QuickSightPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOAuthClientApplications: (
  config: QuickSightPaginationConfiguration,
  input: ListOAuthClientApplicationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOAuthClientApplicationsCommandOutput, NonNullable<ListOAuthClientApplicationsCommandOutput["OAuthClientApplications"]>[number]> = createPaginator<
  QuickSightPaginationConfiguration,
  ListOAuthClientApplicationsCommandInput,
  ListOAuthClientApplicationsCommandOutput,
  NonNullable<ListOAuthClientApplicationsCommandOutput["OAuthClientApplications"]>[number]
>(QuickSightClient, ListOAuthClientApplicationsCommand, "NextToken", "NextToken", "MaxResults", "OAuthClientApplications");
