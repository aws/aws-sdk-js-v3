// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListDelegatedAdministratorsCommand,
  ListDelegatedAdministratorsCommandInput,
  ListDelegatedAdministratorsCommandOutput,
} from "../commands/ListDelegatedAdministratorsCommand";
import { OrganizationsClient } from "../OrganizationsClient";
import type { OrganizationsPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListDelegatedAdministrators: (
  config: OrganizationsPaginationConfiguration,
  input: ListDelegatedAdministratorsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListDelegatedAdministratorsCommandOutput, NonNullable<ListDelegatedAdministratorsCommandOutput["DelegatedAdministrators"]>[number]> = createPaginator<
  OrganizationsPaginationConfiguration,
  ListDelegatedAdministratorsCommandInput,
  ListDelegatedAdministratorsCommandOutput,
  NonNullable<ListDelegatedAdministratorsCommandOutput["DelegatedAdministrators"]>[number]
>(OrganizationsClient, ListDelegatedAdministratorsCommand, "NextToken", "NextToken", "MaxResults", "DelegatedAdministrators");
