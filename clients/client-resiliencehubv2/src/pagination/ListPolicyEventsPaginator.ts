// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import {
  ListPolicyEventsCommand,
  ListPolicyEventsCommandInput,
  ListPolicyEventsCommandOutput,
} from "../commands/ListPolicyEventsCommand";
import { Resiliencehubv2Client } from "../Resiliencehubv2Client";
import type { Resiliencehubv2PaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListPolicyEvents: (
  config: Resiliencehubv2PaginationConfiguration,
  input: ListPolicyEventsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListPolicyEventsCommandOutput, NonNullable<ListPolicyEventsCommandOutput["events"]>[number]> = createPaginator<
  Resiliencehubv2PaginationConfiguration,
  ListPolicyEventsCommandInput,
  ListPolicyEventsCommandOutput,
  NonNullable<ListPolicyEventsCommandOutput["events"]>[number]
>(Resiliencehubv2Client, ListPolicyEventsCommand, "nextToken", "nextToken", "maxResults", "events");
