// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CognitoIdentityProviderClient } from "../CognitoIdentityProviderClient";
import {
  ListResourceServersCommand,
  ListResourceServersCommandInput,
  ListResourceServersCommandOutput,
} from "../commands/ListResourceServersCommand";
import type { CognitoIdentityProviderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourceServers: (
  config: CognitoIdentityProviderPaginationConfiguration,
  input: ListResourceServersCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourceServersCommandOutput, NonNullable<ListResourceServersCommandOutput["ResourceServers"]>[number]> = createPaginator<
  CognitoIdentityProviderPaginationConfiguration,
  ListResourceServersCommandInput,
  ListResourceServersCommandOutput,
  NonNullable<ListResourceServersCommandOutput["ResourceServers"]>[number]
>(CognitoIdentityProviderClient, ListResourceServersCommand, "NextToken", "NextToken", "MaxResults", "ResourceServers");
