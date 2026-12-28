// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AssuranceClient } from "../AssuranceClient";
import {
  ListAssessmentsCommand,
  ListAssessmentsCommandInput,
  ListAssessmentsCommandOutput,
} from "../commands/ListAssessmentsCommand";
import type { AssurancePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssessments: (
  config: AssurancePaginationConfiguration,
  input: ListAssessmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssessmentsCommandOutput, NonNullable<ListAssessmentsCommandOutput["assessments"]>[number]> = createPaginator<
  AssurancePaginationConfiguration,
  ListAssessmentsCommandInput,
  ListAssessmentsCommandOutput,
  NonNullable<ListAssessmentsCommandOutput["assessments"]>[number]
>(AssuranceClient, ListAssessmentsCommand, "nextToken", "nextToken", "maxResults", "assessments");
