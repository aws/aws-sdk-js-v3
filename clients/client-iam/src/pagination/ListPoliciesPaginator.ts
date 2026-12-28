// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPoliciesCommand,
  ListPoliciesCommandInput,
  ListPoliciesCommandOutput,
} from "../commands/ListPoliciesCommand";
import { IAMClient } from "../IAMClient";
import type { IAMPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPolicies: (
  config: IAMPaginationConfiguration,
  input: ListPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPoliciesCommandOutput, NonNullable<ListPoliciesCommandOutput["Policies"]>[number]> = createPaginator<
  IAMPaginationConfiguration,
  ListPoliciesCommandInput,
  ListPoliciesCommandOutput,
  NonNullable<ListPoliciesCommandOutput["Policies"]>[number]
>(IAMClient, ListPoliciesCommand, "Marker", "Marker", "MaxItems", "Policies");
