// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListAccountsWithInvalidEffectivePolicyCommand,
  ListAccountsWithInvalidEffectivePolicyCommandInput,
  ListAccountsWithInvalidEffectivePolicyCommandOutput,
} from "../commands/ListAccountsWithInvalidEffectivePolicyCommand";
import { OrganizationsClient } from "../OrganizationsClient";
import type { OrganizationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListAccountsWithInvalidEffectivePolicy: (
  config: OrganizationsPaginationConfiguration,
  input: ListAccountsWithInvalidEffectivePolicyCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListAccountsWithInvalidEffectivePolicyCommandOutput, NonNullable<ListAccountsWithInvalidEffectivePolicyCommandOutput["Accounts"]>[number]> = createPaginator<
  OrganizationsPaginationConfiguration,
  ListAccountsWithInvalidEffectivePolicyCommandInput,
  ListAccountsWithInvalidEffectivePolicyCommandOutput,
  NonNullable<ListAccountsWithInvalidEffectivePolicyCommandOutput["Accounts"]>[number]
>(OrganizationsClient, ListAccountsWithInvalidEffectivePolicyCommand, "NextToken", "NextToken", "MaxResults", "Accounts");
