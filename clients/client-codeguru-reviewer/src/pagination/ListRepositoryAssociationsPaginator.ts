// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CodeGuruReviewerClient } from "../CodeGuruReviewerClient";
import {
  ListRepositoryAssociationsCommand,
  ListRepositoryAssociationsCommandInput,
  ListRepositoryAssociationsCommandOutput,
} from "../commands/ListRepositoryAssociationsCommand";
import type { CodeGuruReviewerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListRepositoryAssociations: (
  config: CodeGuruReviewerPaginationConfiguration,
  input: ListRepositoryAssociationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListRepositoryAssociationsCommandOutput, NonNullable<ListRepositoryAssociationsCommandOutput["RepositoryAssociationSummaries"]>[number]> = createPaginator<
  CodeGuruReviewerPaginationConfiguration,
  ListRepositoryAssociationsCommandInput,
  ListRepositoryAssociationsCommandOutput,
  NonNullable<ListRepositoryAssociationsCommandOutput["RepositoryAssociationSummaries"]>[number]
>(CodeGuruReviewerClient, ListRepositoryAssociationsCommand, "NextToken", "NextToken", "MaxResults", "RepositoryAssociationSummaries");
