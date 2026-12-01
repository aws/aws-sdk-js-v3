// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListOutboundInvitationsCommandOutput> = createPaginator<
  AssurancePaginationConfiguration,
  ListOutboundInvitationsCommandInput,
  ListOutboundInvitationsCommandOutput
>(AssuranceClient, ListOutboundInvitationsCommand, "nextToken", "nextToken", "maxResults");
