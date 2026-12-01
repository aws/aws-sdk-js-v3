// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { Paginator } from "@smithy/types";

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
) => Paginator<ListInboundInvitationsCommandOutput> = createPaginator<
  AssurancePaginationConfiguration,
  ListInboundInvitationsCommandInput,
  ListInboundInvitationsCommandOutput
>(AssuranceClient, ListInboundInvitationsCommand, "nextToken", "nextToken", "maxResults");
