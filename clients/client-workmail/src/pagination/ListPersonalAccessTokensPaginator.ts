// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPersonalAccessTokensCommand,
  ListPersonalAccessTokensCommandInput,
  ListPersonalAccessTokensCommandOutput,
} from "../commands/ListPersonalAccessTokensCommand";
import { WorkMailClient } from "../WorkMailClient";
import type { WorkMailPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPersonalAccessTokens: (
  config: WorkMailPaginationConfiguration,
  input: ListPersonalAccessTokensCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPersonalAccessTokensCommandOutput, NonNullable<ListPersonalAccessTokensCommandOutput["PersonalAccessTokenSummaries"]>[number]> = createPaginator<
  WorkMailPaginationConfiguration,
  ListPersonalAccessTokensCommandInput,
  ListPersonalAccessTokensCommandOutput,
  NonNullable<ListPersonalAccessTokensCommandOutput["PersonalAccessTokenSummaries"]>[number]
>(WorkMailClient, ListPersonalAccessTokensCommand, "NextToken", "NextToken", "MaxResults", "PersonalAccessTokenSummaries");
