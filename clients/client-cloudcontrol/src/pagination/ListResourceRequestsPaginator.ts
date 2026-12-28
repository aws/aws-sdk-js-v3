// smithy-typescript generated code
import { createPaginator } from "@smithy/core";
import type { ItemsPaginator } from "@smithy/types";

import { CloudControlClient } from "../CloudControlClient";
import {
  ListResourceRequestsCommand,
  ListResourceRequestsCommandInput,
  ListResourceRequestsCommandOutput,
} from "../commands/ListResourceRequestsCommand";
import type { CloudControlPaginationConfiguration } from "./Interfaces";

/**
 * @public
 */
export const paginateListResourceRequests: (
  config: CloudControlPaginationConfiguration,
  input: ListResourceRequestsCommandInput,
  ...rest: any[]
) => ItemsPaginator<ListResourceRequestsCommandOutput, NonNullable<ListResourceRequestsCommandOutput["ResourceRequestStatusSummaries"]>[number]> = createPaginator<
  CloudControlPaginationConfiguration,
  ListResourceRequestsCommandInput,
  ListResourceRequestsCommandOutput,
  NonNullable<ListResourceRequestsCommandOutput["ResourceRequestStatusSummaries"]>[number]
>(CloudControlClient, ListResourceRequestsCommand, "NextToken", "NextToken", "MaxResults", "ResourceRequestStatusSummaries");
