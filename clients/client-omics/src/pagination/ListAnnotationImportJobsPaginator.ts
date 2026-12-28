// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAnnotationImportJobsCommand,
  ListAnnotationImportJobsCommandInput,
  ListAnnotationImportJobsCommandOutput,
} from "../commands/ListAnnotationImportJobsCommand";
import { OmicsClient } from "../OmicsClient";
import type { OmicsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAnnotationImportJobs: (
  config: OmicsPaginationConfiguration,
  input: ListAnnotationImportJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAnnotationImportJobsCommandOutput, NonNullable<ListAnnotationImportJobsCommandOutput["annotationImportJobs"]>[number]> = createPaginator<
  OmicsPaginationConfiguration,
  ListAnnotationImportJobsCommandInput,
  ListAnnotationImportJobsCommandOutput,
  NonNullable<ListAnnotationImportJobsCommandOutput["annotationImportJobs"]>[number]
>(OmicsClient, ListAnnotationImportJobsCommand, "nextToken", "nextToken", "maxResults", "annotationImportJobs");
