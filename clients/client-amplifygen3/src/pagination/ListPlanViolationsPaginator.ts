// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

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
) => ItemsPaginator<ListPlanViolationsCommandOutput, NonNullable<ListPlanViolationsCommandOutput["Violations"]>[number]> = createPaginator<
  AmplifyGen3PaginationConfiguration,
  ListPlanViolationsCommandInput,
  ListPlanViolationsCommandOutput,
  NonNullable<ListPlanViolationsCommandOutput["Violations"]>[number]
>(AmplifyGen3Client, ListPlanViolationsCommand, "NextToken", "NextToken", "MaxResults", "Violations");
