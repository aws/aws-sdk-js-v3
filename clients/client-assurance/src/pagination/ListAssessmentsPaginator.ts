// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListAssessmentsCommandOutput> = createPaginator<
  AssurancePaginationConfiguration,
  ListAssessmentsCommandInput,
  ListAssessmentsCommandOutput
>(AssuranceClient, ListAssessmentsCommand, "nextToken", "nextToken", "maxResults");
