// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListApprovalTeamsCommand,
  ListApprovalTeamsCommandInput,
  ListApprovalTeamsCommandOutput,
} from "../commands/ListApprovalTeamsCommand";
import { MPAClient } from "../MPAClient";
import type { MPAPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListApprovalTeams: (
  config: MPAPaginationConfiguration,
  input: ListApprovalTeamsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListApprovalTeamsCommandOutput, NonNullable<ListApprovalTeamsCommandOutput["ApprovalTeams"]>[number]> = createPaginator<
  MPAPaginationConfiguration,
  ListApprovalTeamsCommandInput,
  ListApprovalTeamsCommandOutput,
  NonNullable<ListApprovalTeamsCommandOutput["ApprovalTeams"]>[number]
>(MPAClient, ListApprovalTeamsCommand, "NextToken", "NextToken", "MaxResults", "ApprovalTeams");
