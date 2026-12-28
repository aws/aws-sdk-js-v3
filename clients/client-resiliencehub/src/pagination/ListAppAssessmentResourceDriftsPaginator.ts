// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAppAssessmentResourceDriftsCommand,
  ListAppAssessmentResourceDriftsCommandInput,
  ListAppAssessmentResourceDriftsCommandOutput,
} from "../commands/ListAppAssessmentResourceDriftsCommand";
import { ResiliencehubClient } from "../ResiliencehubClient";
import type { ResiliencehubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAppAssessmentResourceDrifts: (
  config: ResiliencehubPaginationConfiguration,
  input: ListAppAssessmentResourceDriftsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAppAssessmentResourceDriftsCommandOutput, NonNullable<ListAppAssessmentResourceDriftsCommandOutput["resourceDrifts"]>[number]> = createPaginator<
  ResiliencehubPaginationConfiguration,
  ListAppAssessmentResourceDriftsCommandInput,
  ListAppAssessmentResourceDriftsCommandOutput,
  NonNullable<ListAppAssessmentResourceDriftsCommandOutput["resourceDrifts"]>[number]
>(ResiliencehubClient, ListAppAssessmentResourceDriftsCommand, "nextToken", "nextToken", "maxResults", "resourceDrifts");
