// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListCurationPoliciesCommandOutput> = createPaginator<
  ContextPaginationConfiguration,
  ListCurationPoliciesCommandInput,
  ListCurationPoliciesCommandOutput
>(ContextClient, ListCurationPoliciesCommand, "nextToken", "nextToken", "maxResults");
