// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPoliciesCommand,
  ListPoliciesCommandInput,
  ListPoliciesCommandOutput,
} from "../commands/ListPoliciesCommand";
import { NetworkSecurityManagerClient } from "../NetworkSecurityManagerClient";
import type { NetworkSecurityManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPolicies: (
  config: NetworkSecurityManagerPaginationConfiguration,
  input: ListPoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPoliciesCommandOutput, NonNullable<ListPoliciesCommandOutput["policies"]>[number]> = createPaginator<
  NetworkSecurityManagerPaginationConfiguration,
  ListPoliciesCommandInput,
  ListPoliciesCommandOutput,
  NonNullable<ListPoliciesCommandOutput["policies"]>[number]
>(NetworkSecurityManagerClient, ListPoliciesCommand, "nextToken", "nextToken", "maxResults", "policies");
