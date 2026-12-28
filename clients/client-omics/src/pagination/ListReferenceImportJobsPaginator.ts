// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListReferenceImportJobsCommand,
  ListReferenceImportJobsCommandInput,
  ListReferenceImportJobsCommandOutput,
} from "../commands/ListReferenceImportJobsCommand";
import { OmicsClient } from "../OmicsClient";
import type { OmicsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListReferenceImportJobs: (
  config: OmicsPaginationConfiguration,
  input: ListReferenceImportJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListReferenceImportJobsCommandOutput, NonNullable<ListReferenceImportJobsCommandOutput["importJobs"]>[number]> = createPaginator<
  OmicsPaginationConfiguration,
  ListReferenceImportJobsCommandInput,
  ListReferenceImportJobsCommandOutput,
  NonNullable<ListReferenceImportJobsCommandOutput["importJobs"]>[number]
>(OmicsClient, ListReferenceImportJobsCommand, "nextToken", "nextToken", "maxResults", "importJobs");
