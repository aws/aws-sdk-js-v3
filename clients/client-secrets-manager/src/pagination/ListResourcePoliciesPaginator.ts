// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListResourcePoliciesCommand,
  ListResourcePoliciesCommandInput,
  ListResourcePoliciesCommandOutput,
} from "../commands/ListResourcePoliciesCommand";
import { SecretsManagerClient } from "../SecretsManagerClient";
import type { SecretsManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourcePolicies: (
  config: SecretsManagerPaginationConfiguration,
  input: ListResourcePoliciesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourcePoliciesCommandOutput, NonNullable<ListResourcePoliciesCommandOutput["ResourcePolicies"]>[number]> = createPaginator<
  SecretsManagerPaginationConfiguration,
  ListResourcePoliciesCommandInput,
  ListResourcePoliciesCommandOutput,
  NonNullable<ListResourcePoliciesCommandOutput["ResourcePolicies"]>[number]
>(SecretsManagerClient, ListResourcePoliciesCommand, "NextToken", "NextToken", "MaxResults", "ResourcePolicies");
