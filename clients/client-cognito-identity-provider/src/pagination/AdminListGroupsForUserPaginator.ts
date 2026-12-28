// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CognitoIdentityProviderClient } from "../CognitoIdentityProviderClient";
import {
  AdminListGroupsForUserCommand,
  AdminListGroupsForUserCommandInput,
  AdminListGroupsForUserCommandOutput,
} from "../commands/AdminListGroupsForUserCommand";
import type { CognitoIdentityProviderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateAdminListGroupsForUser: (
  config: CognitoIdentityProviderPaginationConfiguration,
  input: AdminListGroupsForUserCommandInput,
  ...rest: any[]
) => ItemsPaginator<AdminListGroupsForUserCommandOutput, NonNullable<AdminListGroupsForUserCommandOutput["Groups"]>[number]> = createPaginator<
  CognitoIdentityProviderPaginationConfiguration,
  AdminListGroupsForUserCommandInput,
  AdminListGroupsForUserCommandOutput,
  NonNullable<AdminListGroupsForUserCommandOutput["Groups"]>[number]
>(CognitoIdentityProviderClient, AdminListGroupsForUserCommand, "NextToken", "NextToken", "Limit", "Groups");
