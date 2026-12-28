// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { BatchClient } from "../BatchClient";
import {
  ListSchedulingPoliciesCommand,
  ListSchedulingPoliciesCommandInput,
  ListSchedulingPoliciesCommandOutput,
} from "../commands/ListSchedulingPoliciesCommand";
import type { BatchPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListSchedulingPolicies: (
  config: BatchPaginationConfiguration,
  input: ListSchedulingPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListSchedulingPoliciesCommandOutput, NonNullable<ListSchedulingPoliciesCommandOutput["schedulingPolicies"]>[number]> = createPaginator<
  BatchPaginationConfiguration,
  ListSchedulingPoliciesCommandInput,
  ListSchedulingPoliciesCommandOutput,
  NonNullable<ListSchedulingPoliciesCommandOutput["schedulingPolicies"]>[number]
>(BatchClient, ListSchedulingPoliciesCommand, "nextToken", "nextToken", "maxResults", "schedulingPolicies");
