// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDelegatedServicesForAccountCommand,
  ListDelegatedServicesForAccountCommandInput,
  ListDelegatedServicesForAccountCommandOutput,
} from "../commands/ListDelegatedServicesForAccountCommand";
import { OrganizationsClient } from "../OrganizationsClient";
import type { OrganizationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDelegatedServicesForAccount: (
  config: OrganizationsPaginationConfiguration,
  input: ListDelegatedServicesForAccountCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDelegatedServicesForAccountCommandOutput, NonNullable<ListDelegatedServicesForAccountCommandOutput["DelegatedServices"]>[number]> = createPaginator<
  OrganizationsPaginationConfiguration,
  ListDelegatedServicesForAccountCommandInput,
  ListDelegatedServicesForAccountCommandOutput,
  NonNullable<ListDelegatedServicesForAccountCommandOutput["DelegatedServices"]>[number]
>(OrganizationsClient, ListDelegatedServicesForAccountCommand, "NextToken", "NextToken", "MaxResults", "DelegatedServices");
