// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResourcePoliciesCommand,
  ListResourcePoliciesCommandInput,
  ListResourcePoliciesCommandOutput,
} from "../commands/ListResourcePoliciesCommand";
import { XRayClient } from "../XRayClient";
import type { XRayPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourcePolicies: (
  config: XRayPaginationConfiguration,
  input: ListResourcePoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourcePoliciesCommandOutput, NonNullable<ListResourcePoliciesCommandOutput["ResourcePolicies"]>[number]> = createPaginator<
  XRayPaginationConfiguration,
  ListResourcePoliciesCommandInput,
  ListResourcePoliciesCommandOutput,
  NonNullable<ListResourcePoliciesCommandOutput["ResourcePolicies"]>[number]
>(XRayClient, ListResourcePoliciesCommand, "NextToken", "NextToken", "", "ResourcePolicies");
