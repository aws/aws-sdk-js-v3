// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CognitoIdentityProviderClient } from "../CognitoIdentityProviderClient";
import {
  ListUserPoolClientsCommand,
  ListUserPoolClientsCommandInput,
  ListUserPoolClientsCommandOutput,
} from "../commands/ListUserPoolClientsCommand";
import type { CognitoIdentityProviderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListUserPoolClients: (
  config: CognitoIdentityProviderPaginationConfiguration,
  input: ListUserPoolClientsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListUserPoolClientsCommandOutput, NonNullable<ListUserPoolClientsCommandOutput["UserPoolClients"]>[number]> = createPaginator<
  CognitoIdentityProviderPaginationConfiguration,
  ListUserPoolClientsCommandInput,
  ListUserPoolClientsCommandOutput,
  NonNullable<ListUserPoolClientsCommandOutput["UserPoolClients"]>[number]
>(CognitoIdentityProviderClient, ListUserPoolClientsCommand, "NextToken", "NextToken", "MaxResults", "UserPoolClients");
