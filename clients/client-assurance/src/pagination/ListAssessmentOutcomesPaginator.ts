// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AssuranceClient } from "../AssuranceClient";
import {
  ListAssessmentOutcomesCommand,
  ListAssessmentOutcomesCommandInput,
  ListAssessmentOutcomesCommandOutput,
} from "../commands/ListAssessmentOutcomesCommand";
import type { AssurancePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssessmentOutcomes: (
  config: AssurancePaginationConfiguration,
  input: ListAssessmentOutcomesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAssessmentOutcomesCommandOutput, NonNullable<ListAssessmentOutcomesCommandOutput["assessmentOutcomes"]>[number]> = createPaginator<
  AssurancePaginationConfiguration,
  ListAssessmentOutcomesCommandInput,
  ListAssessmentOutcomesCommandOutput,
  NonNullable<ListAssessmentOutcomesCommandOutput["assessmentOutcomes"]>[number]
>(AssuranceClient, ListAssessmentOutcomesCommand, "nextToken", "nextToken", "maxResults", "assessmentOutcomes");
