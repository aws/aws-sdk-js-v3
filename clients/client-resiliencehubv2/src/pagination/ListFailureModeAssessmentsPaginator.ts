// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListFailureModeAssessmentsCommand,
  ListFailureModeAssessmentsCommandInput,
  ListFailureModeAssessmentsCommandOutput,
} from "../commands/ListFailureModeAssessmentsCommand";
import { Resiliencehubv2Client } from "../Resiliencehubv2Client";
import type { Resiliencehubv2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListFailureModeAssessments: (
  config: Resiliencehubv2PaginationConfiguration,
  input: ListFailureModeAssessmentsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListFailureModeAssessmentsCommandOutput, NonNullable<ListFailureModeAssessmentsCommandOutput["assessmentSummaries"]>[number]> = createPaginator<
  Resiliencehubv2PaginationConfiguration,
  ListFailureModeAssessmentsCommandInput,
  ListFailureModeAssessmentsCommandOutput,
  NonNullable<ListFailureModeAssessmentsCommandOutput["assessmentSummaries"]>[number]
>(Resiliencehubv2Client, ListFailureModeAssessmentsCommand, "nextToken", "nextToken", "maxResults", "assessmentSummaries");
