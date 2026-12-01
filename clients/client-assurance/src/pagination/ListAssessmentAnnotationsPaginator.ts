// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { AssuranceClient } from "../AssuranceClient";
import {
  ListAssessmentAnnotationsCommand,
  ListAssessmentAnnotationsCommandInput,
  ListAssessmentAnnotationsCommandOutput,
} from "../commands/ListAssessmentAnnotationsCommand";
import type { AssurancePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAssessmentAnnotations: (
  config: AssurancePaginationConfiguration,
  input: ListAssessmentAnnotationsCommandInput,
  ...rest: any[]
) => Paginator<ListAssessmentAnnotationsCommandOutput> = createPaginator<
  AssurancePaginationConfiguration,
  ListAssessmentAnnotationsCommandInput,
  ListAssessmentAnnotationsCommandOutput
>(AssuranceClient, ListAssessmentAnnotationsCommand, "nextToken", "nextToken", "maxResults");
