// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPolicyStoreAliasesCommand,
  ListPolicyStoreAliasesCommandInput,
  ListPolicyStoreAliasesCommandOutput,
} from "../commands/ListPolicyStoreAliasesCommand";
import { VerifiedPermissionsClient } from "../VerifiedPermissionsClient";
import type { VerifiedPermissionsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPolicyStoreAliases: (
  config: VerifiedPermissionsPaginationConfiguration,
  input: ListPolicyStoreAliasesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPolicyStoreAliasesCommandOutput, NonNullable<ListPolicyStoreAliasesCommandOutput["policyStoreAliases"]>[number]> = createPaginator<
  VerifiedPermissionsPaginationConfiguration,
  ListPolicyStoreAliasesCommandInput,
  ListPolicyStoreAliasesCommandOutput,
  NonNullable<ListPolicyStoreAliasesCommandOutput["policyStoreAliases"]>[number]
>(VerifiedPermissionsClient, ListPolicyStoreAliasesCommand, "nextToken", "nextToken", "maxResults", "policyStoreAliases");
