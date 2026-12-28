// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetResourcePoliciesCommand,
  GetResourcePoliciesCommandInput,
  GetResourcePoliciesCommandOutput,
} from "../commands/GetResourcePoliciesCommand";
import { SSMClient } from "../SSMClient";
import type { SSMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetResourcePolicies: (
  config: SSMPaginationConfiguration,
  input: GetResourcePoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetResourcePoliciesCommandOutput, NonNullable<GetResourcePoliciesCommandOutput["Policies"]>[number]> = createPaginator<
  SSMPaginationConfiguration,
  GetResourcePoliciesCommandInput,
  GetResourcePoliciesCommandOutput,
  NonNullable<GetResourcePoliciesCommandOutput["Policies"]>[number]
>(SSMClient, GetResourcePoliciesCommand, "NextToken", "NextToken", "MaxResults", "Policies");
