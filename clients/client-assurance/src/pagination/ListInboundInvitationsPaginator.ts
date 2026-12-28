// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AssuranceClient } from "../AssuranceClient";
import {
  ListInboundInvitationsCommand,
  ListInboundInvitationsCommandInput,
  ListInboundInvitationsCommandOutput,
} from "../commands/ListInboundInvitationsCommand";
import type { AssurancePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListInboundInvitations: (
  config: AssurancePaginationConfiguration,
  input: ListInboundInvitationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListInboundInvitationsCommandOutput, NonNullable<ListInboundInvitationsCommandOutput["invitationSummaries"]>[number]> = createPaginator<
  AssurancePaginationConfiguration,
  ListInboundInvitationsCommandInput,
  ListInboundInvitationsCommandOutput,
  NonNullable<ListInboundInvitationsCommandOutput["invitationSummaries"]>[number]
>(AssuranceClient, ListInboundInvitationsCommand, "nextToken", "nextToken", "maxResults", "invitationSummaries");
