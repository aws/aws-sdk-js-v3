// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

import { AmplifyGen3Client } from "../AmplifyGen3Client";
import {
  ListPlanViolationsCommand,
  ListPlanViolationsCommandInput,
  ListPlanViolationsCommandOutput,
} from "../commands/ListPlanViolationsCommand";
import type { AmplifyGen3PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPlanViolations: (
  config: AmplifyGen3PaginationConfiguration,
  input: ListPlanViolationsCommandInput,
  ...rest: any[]
) => Paginator<ListPlanViolationsCommandOutput> = createPaginator<
  AmplifyGen3PaginationConfiguration,
  ListPlanViolationsCommandInput,
  ListPlanViolationsCommandOutput
>(AmplifyGen3Client, ListPlanViolationsCommand, "NextToken", "NextToken", "MaxResults");
