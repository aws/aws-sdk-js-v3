// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  GetResourcePoliciesCommand,
  GetResourcePoliciesCommandInput,
  GetResourcePoliciesCommandOutput,
} from "../commands/GetResourcePoliciesCommand";
import { GlueClient } from "../GlueClient";
import type { GluePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateGetResourcePolicies: (
  config: GluePaginationConfiguration,
  input: GetResourcePoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<GetResourcePoliciesCommandOutput, NonNullable<GetResourcePoliciesCommandOutput["GetResourcePoliciesResponseList"]>[number]> = createPaginator<
  GluePaginationConfiguration,
  GetResourcePoliciesCommandInput,
  GetResourcePoliciesCommandOutput,
  NonNullable<GetResourcePoliciesCommandOutput["GetResourcePoliciesResponseList"]>[number]
>(GlueClient, GetResourcePoliciesCommand, "NextToken", "NextToken", "MaxResults", "GetResourcePoliciesResponseList");
