// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPoliciesCommand,
  ListPoliciesCommandInput,
  ListPoliciesCommandOutput,
} from "../commands/ListPoliciesCommand";
import { FMSClient } from "../FMSClient";
import type { FMSPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPolicies: (
  config: FMSPaginationConfiguration,
  input: ListPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPoliciesCommandOutput, NonNullable<ListPoliciesCommandOutput["PolicyList"]>[number]> = createPaginator<
  FMSPaginationConfiguration,
  ListPoliciesCommandInput,
  ListPoliciesCommandOutput,
  NonNullable<ListPoliciesCommandOutput["PolicyList"]>[number]
>(FMSClient, ListPoliciesCommand, "NextToken", "NextToken", "MaxResults", "PolicyList");
