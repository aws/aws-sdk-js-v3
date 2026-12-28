// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListConnectionInvitationsCommand,
  ListConnectionInvitationsCommandInput,
  ListConnectionInvitationsCommandOutput,
} from "../commands/ListConnectionInvitationsCommand";
import { PartnerCentralAccountClient } from "../PartnerCentralAccountClient";
import type { PartnerCentralAccountPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListConnectionInvitations: (
  config: PartnerCentralAccountPaginationConfiguration,
  input: ListConnectionInvitationsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListConnectionInvitationsCommandOutput, NonNullable<ListConnectionInvitationsCommandOutput["ConnectionInvitationSummaries"]>[number]> = createPaginator<
  PartnerCentralAccountPaginationConfiguration,
  ListConnectionInvitationsCommandInput,
  ListConnectionInvitationsCommandOutput,
  NonNullable<ListConnectionInvitationsCommandOutput["ConnectionInvitationSummaries"]>[number]
>(PartnerCentralAccountClient, ListConnectionInvitationsCommand, "NextToken", "NextToken", "MaxResults", "ConnectionInvitationSummaries");
