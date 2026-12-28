// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPolicyStoresCommand,
  ListPolicyStoresCommandInput,
  ListPolicyStoresCommandOutput,
} from "../commands/ListPolicyStoresCommand";
import { VerifiedPermissionsClient } from "../VerifiedPermissionsClient";
import type { VerifiedPermissionsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPolicyStores: (
  config: VerifiedPermissionsPaginationConfiguration,
  input: ListPolicyStoresCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPolicyStoresCommandOutput, NonNullable<ListPolicyStoresCommandOutput["policyStores"]>[number]> = createPaginator<
  VerifiedPermissionsPaginationConfiguration,
  ListPolicyStoresCommandInput,
  ListPolicyStoresCommandOutput,
  NonNullable<ListPolicyStoresCommandOutput["policyStores"]>[number]
>(VerifiedPermissionsClient, ListPolicyStoresCommand, "nextToken", "nextToken", "maxResults", "policyStores");
