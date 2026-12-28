// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListIdentityStoresCommand,
  ListIdentityStoresCommandInput,
  ListIdentityStoresCommandOutput,
} from "../commands/ListIdentityStoresCommand";
import { IdentitystoreClient } from "../IdentitystoreClient";
import type { IdentitystorePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListIdentityStores: (
  config: IdentitystorePaginationConfiguration,
  input: ListIdentityStoresCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListIdentityStoresCommandOutput, NonNullable<ListIdentityStoresCommandOutput["IdentityStores"]>[number]> = createPaginator<
  IdentitystorePaginationConfiguration,
  ListIdentityStoresCommandInput,
  ListIdentityStoresCommandOutput,
  NonNullable<ListIdentityStoresCommandOutput["IdentityStores"]>[number]
>(IdentitystoreClient, ListIdentityStoresCommand, "NextToken", "NextToken", "MaxResults", "IdentityStores");
