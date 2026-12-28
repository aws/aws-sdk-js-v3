// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInvitationsCommand,
  ListInvitationsCommandInput,
  ListInvitationsCommandOutput,
} from "../commands/ListInvitationsCommand";
import { GuardDutyClient } from "../GuardDutyClient";
import type { GuardDutyPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInvitations: (
  config: GuardDutyPaginationConfiguration,
  input: ListInvitationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInvitationsCommandOutput, NonNullable<ListInvitationsCommandOutput["Invitations"]>[number]> = createPaginator<
  GuardDutyPaginationConfiguration,
  ListInvitationsCommandInput,
  ListInvitationsCommandOutput,
  NonNullable<ListInvitationsCommandOutput["Invitations"]>[number]
>(GuardDutyClient, ListInvitationsCommand, "NextToken", "NextToken", "MaxResults", "Invitations");
