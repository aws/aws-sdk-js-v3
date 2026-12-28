// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListProjectPoliciesCommand,
  ListProjectPoliciesCommandInput,
  ListProjectPoliciesCommandOutput,
} from "../commands/ListProjectPoliciesCommand";
import { RekognitionClient } from "../RekognitionClient";
import type { RekognitionPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListProjectPolicies: (
  config: RekognitionPaginationConfiguration,
  input: ListProjectPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListProjectPoliciesCommandOutput, NonNullable<ListProjectPoliciesCommandOutput["ProjectPolicies"]>[number]> = createPaginator<
  RekognitionPaginationConfiguration,
  ListProjectPoliciesCommandInput,
  ListProjectPoliciesCommandOutput,
  NonNullable<ListProjectPoliciesCommandOutput["ProjectPolicies"]>[number]
>(RekognitionClient, ListProjectPoliciesCommand, "NextToken", "NextToken", "MaxResults", "ProjectPolicies");
