// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListApplicationAuthenticationMethodsCommand,
  ListApplicationAuthenticationMethodsCommandInput,
  ListApplicationAuthenticationMethodsCommandOutput,
} from "../commands/ListApplicationAuthenticationMethodsCommand";
import { SSOAdminClient } from "../SSOAdminClient";
import type { SSOAdminPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApplicationAuthenticationMethods: (
  config: SSOAdminPaginationConfiguration,
  input: ListApplicationAuthenticationMethodsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListApplicationAuthenticationMethodsCommandOutput, NonNullable<ListApplicationAuthenticationMethodsCommandOutput["AuthenticationMethods"]>[number]> = createPaginator<
  SSOAdminPaginationConfiguration,
  ListApplicationAuthenticationMethodsCommandInput,
  ListApplicationAuthenticationMethodsCommandOutput,
  NonNullable<ListApplicationAuthenticationMethodsCommandOutput["AuthenticationMethods"]>[number]
>(SSOAdminClient, ListApplicationAuthenticationMethodsCommand, "NextToken", "NextToken", "", "AuthenticationMethods");
