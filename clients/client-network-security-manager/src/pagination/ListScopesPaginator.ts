// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { ListScopesCommand, ListScopesCommandInput, ListScopesCommandOutput } from "../commands/ListScopesCommand";
import { NetworkSecurityManagerClient } from "../NetworkSecurityManagerClient";
import type { NetworkSecurityManagerPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListScopes: (
  config: NetworkSecurityManagerPaginationConfiguration,
  input: ListScopesCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListScopesCommandOutput, NonNullable<ListScopesCommandOutput["scopes"]>[number]> = createPaginator<
  NetworkSecurityManagerPaginationConfiguration,
  ListScopesCommandInput,
  ListScopesCommandOutput,
  NonNullable<ListScopesCommandOutput["scopes"]>[number]
>(NetworkSecurityManagerClient, ListScopesCommand, "nextToken", "nextToken", "maxResults", "scopes");
