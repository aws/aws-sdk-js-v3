// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDICOMImportJobsCommand,
  ListDICOMImportJobsCommandInput,
  ListDICOMImportJobsCommandOutput,
} from "../commands/ListDICOMImportJobsCommand";
import { MedicalImagingClient } from "../MedicalImagingClient";
import type { MedicalImagingPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDICOMImportJobs: (
  config: MedicalImagingPaginationConfiguration,
  input: ListDICOMImportJobsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDICOMImportJobsCommandOutput, NonNullable<ListDICOMImportJobsCommandOutput["jobSummaries"]>[number]> = createPaginator<
  MedicalImagingPaginationConfiguration,
  ListDICOMImportJobsCommandInput,
  ListDICOMImportJobsCommandOutput,
  NonNullable<ListDICOMImportJobsCommandOutput["jobSummaries"]>[number]
>(MedicalImagingClient, ListDICOMImportJobsCommand, "nextToken", "nextToken", "maxResults", "jobSummaries");
