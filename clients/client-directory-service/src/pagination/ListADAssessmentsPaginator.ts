// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListADAssessmentsCommand,
  ListADAssessmentsCommandInput,
  ListADAssessmentsCommandOutput,
} from "../commands/ListADAssessmentsCommand";
import { DirectoryServiceClient } from "../DirectoryServiceClient";
import type { DirectoryServicePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListADAssessments: (
  config: DirectoryServicePaginationConfiguration,
  input: ListADAssessmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListADAssessmentsCommandOutput, NonNullable<ListADAssessmentsCommandOutput["Assessments"]>[number]> = createPaginator<
  DirectoryServicePaginationConfiguration,
  ListADAssessmentsCommandInput,
  ListADAssessmentsCommandOutput,
  NonNullable<ListADAssessmentsCommandOutput["Assessments"]>[number]
>(DirectoryServiceClient, ListADAssessmentsCommand, "NextToken", "NextToken", "Limit", "Assessments");
