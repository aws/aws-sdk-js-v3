// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListCurationPoliciesCommand,
  ListCurationPoliciesCommandInput,
  ListCurationPoliciesCommandOutput,
} from "../commands/ListCurationPoliciesCommand";
import { ContextClient } from "../ContextClient";
import type { ContextPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListCurationPolicies: (
  config: ContextPaginationConfiguration,
  input: ListCurationPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListCurationPoliciesCommandOutput, NonNullable<ListCurationPoliciesCommandOutput["items"]>[number]> = createPaginator<
  ContextPaginationConfiguration,
  ListCurationPoliciesCommandInput,
  ListCurationPoliciesCommandOutput,
  NonNullable<ListCurationPoliciesCommandOutput["items"]>[number]
>(ContextClient, ListCurationPoliciesCommand, "nextToken", "nextToken", "maxResults", "items");
