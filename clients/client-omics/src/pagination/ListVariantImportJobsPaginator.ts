// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListVariantImportJobsCommand,
  ListVariantImportJobsCommandInput,
  ListVariantImportJobsCommandOutput,
} from "../commands/ListVariantImportJobsCommand";
import { OmicsClient } from "../OmicsClient";
import type { OmicsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListVariantImportJobs: (
  config: OmicsPaginationConfiguration,
  input: ListVariantImportJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListVariantImportJobsCommandOutput, NonNullable<ListVariantImportJobsCommandOutput["variantImportJobs"]>[number]> = createPaginator<
  OmicsPaginationConfiguration,
  ListVariantImportJobsCommandInput,
  ListVariantImportJobsCommandOutput,
  NonNullable<ListVariantImportJobsCommandOutput["variantImportJobs"]>[number]
>(OmicsClient, ListVariantImportJobsCommand, "nextToken", "nextToken", "maxResults", "variantImportJobs");
