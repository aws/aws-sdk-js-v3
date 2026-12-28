// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListApplicationAccessScopesCommand,
  ListApplicationAccessScopesCommandInput,
  ListApplicationAccessScopesCommandOutput,
} from "../commands/ListApplicationAccessScopesCommand";
import { SSOAdminClient } from "../SSOAdminClient";
import type { SSOAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApplicationAccessScopes: (
  config: SSOAdminPaginationConfiguration,
  input: ListApplicationAccessScopesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListApplicationAccessScopesCommandOutput, NonNullable<ListApplicationAccessScopesCommandOutput["Scopes"]>[number]> = createPaginator<
  SSOAdminPaginationConfiguration,
  ListApplicationAccessScopesCommandInput,
  ListApplicationAccessScopesCommandOutput,
  NonNullable<ListApplicationAccessScopesCommandOutput["Scopes"]>[number]
>(SSOAdminClient, ListApplicationAccessScopesCommand, "NextToken", "NextToken", "MaxResults", "Scopes");
