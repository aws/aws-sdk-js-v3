// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInvitationsCommand,
  ListInvitationsCommandInput,
  ListInvitationsCommandOutput,
} from "../commands/ListInvitationsCommand";
import { SecurityHubClient } from "../SecurityHubClient";
import type { SecurityHubPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInvitations: (
  config: SecurityHubPaginationConfiguration,
  input: ListInvitationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInvitationsCommandOutput, NonNullable<ListInvitationsCommandOutput["Invitations"]>[number]> = createPaginator<
  SecurityHubPaginationConfiguration,
  ListInvitationsCommandInput,
  ListInvitationsCommandOutput,
  NonNullable<ListInvitationsCommandOutput["Invitations"]>[number]
>(SecurityHubClient, ListInvitationsCommand, "NextToken", "NextToken", "MaxResults", "Invitations");
