// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { AssuranceClient } from "../AssuranceClient";
import {
  ListOutboundInvitationsCommand,
  ListOutboundInvitationsCommandInput,
  ListOutboundInvitationsCommandOutput,
} from "../commands/ListOutboundInvitationsCommand";
import type { AssurancePaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListOutboundInvitations: (
  config: AssurancePaginationConfiguration,
  input: ListOutboundInvitationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListOutboundInvitationsCommandOutput, NonNullable<ListOutboundInvitationsCommandOutput["invitationSummaries"]>[number]> = createPaginator<
  AssurancePaginationConfiguration,
  ListOutboundInvitationsCommandInput,
  ListOutboundInvitationsCommandOutput,
  NonNullable<ListOutboundInvitationsCommandOutput["invitationSummaries"]>[number]
>(AssuranceClient, ListOutboundInvitationsCommand, "nextToken", "nextToken", "maxResults", "invitationSummaries");
