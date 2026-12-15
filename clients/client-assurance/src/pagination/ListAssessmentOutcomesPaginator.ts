// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListAssessmentOutcomesCommandOutput> = createPaginator<
  AssurancePaginationConfiguration,
  ListAssessmentOutcomesCommandInput,
  ListAssessmentOutcomesCommandOutput
>(AssuranceClient, ListAssessmentOutcomesCommand, "nextToken", "nextToken", "maxResults");
