// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CognitoIdentityProviderClient } from "../CognitoIdentityProviderClient";
import {
  AdminListUserAuthEventsCommand,
  AdminListUserAuthEventsCommandInput,
  AdminListUserAuthEventsCommandOutput,
} from "../commands/AdminListUserAuthEventsCommand";
import type { CognitoIdentityProviderPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateAdminListUserAuthEvents: (
  config: CognitoIdentityProviderPaginationConfiguration,
  input: AdminListUserAuthEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<AdminListUserAuthEventsCommandOutput, NonNullable<AdminListUserAuthEventsCommandOutput["AuthEvents"]>[number]> = createPaginator<
  CognitoIdentityProviderPaginationConfiguration,
  AdminListUserAuthEventsCommandInput,
  AdminListUserAuthEventsCommandOutput,
  NonNullable<AdminListUserAuthEventsCommandOutput["AuthEvents"]>[number]
>(CognitoIdentityProviderClient, AdminListUserAuthEventsCommand, "NextToken", "NextToken", "MaxResults", "AuthEvents");
