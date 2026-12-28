// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListInvitationsCommand,
  ListInvitationsCommandInput,
  ListInvitationsCommandOutput,
} from "../commands/ListInvitationsCommand";
import { Macie2Client } from "../Macie2Client";
import type { Macie2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInvitations: (
  config: Macie2PaginationConfiguration,
  input: ListInvitationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInvitationsCommandOutput, NonNullable<ListInvitationsCommandOutput["invitations"]>[number]> = createPaginator<
  Macie2PaginationConfiguration,
  ListInvitationsCommandInput,
  ListInvitationsCommandOutput,
  NonNullable<ListInvitationsCommandOutput["invitations"]>[number]
>(Macie2Client, ListInvitationsCommand, "nextToken", "nextToken", "maxResults", "invitations");
