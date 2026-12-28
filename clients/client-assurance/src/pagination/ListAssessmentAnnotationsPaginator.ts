// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<ListAssessmentAnnotationsCommandOutput, NonNullable<ListAssessmentAnnotationsCommandOutput["annotations"]>[number]> = createPaginator<
  AssurancePaginationConfiguration,
  ListAssessmentAnnotationsCommandInput,
  ListAssessmentAnnotationsCommandOutput,
  NonNullable<ListAssessmentAnnotationsCommandOutput["annotations"]>[number]
>(AssuranceClient, ListAssessmentAnnotationsCommand, "nextToken", "nextToken", "maxResults", "annotations");
