// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AmplifyGen3Client } from "../AmplifyGen3Client";
import {
  ListGitConnectionsCommand,
  ListGitConnectionsCommandInput,
  ListGitConnectionsCommandOutput,
} from "../commands/ListGitConnectionsCommand";
import type { AmplifyGen3PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListGitConnections: (
  config: AmplifyGen3PaginationConfiguration,
  input: ListGitConnectionsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListGitConnectionsCommandOutput, NonNullable<ListGitConnectionsCommandOutput["GitConnections"]>[number]> = createPaginator<
  AmplifyGen3PaginationConfiguration,
  ListGitConnectionsCommandInput,
  ListGitConnectionsCommandOutput,
  NonNullable<ListGitConnectionsCommandOutput["GitConnections"]>[number]
>(AmplifyGen3Client, ListGitConnectionsCommand, "NextToken", "NextToken", "MaxResults", "GitConnections");
